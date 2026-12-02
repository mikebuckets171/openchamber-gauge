(()=>{var L="openchamber.sdk",P=1;var pn=`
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
`;function fn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(n)=>{let c=n.target===e?t:n.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let r=o.get(c);if(r!==void 0)clearTimeout(r);o.set(c,setTimeout(()=>{o.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ui=`(${fn.toString()})(document);`;var _n=128,En=65536;var Eo=128;var ho=65536;var hn=8000,mn=192000,Sn=120000;var Ms=(e)=>{let t=[],o=0,n=0;return{push:(c)=>{t.push(c),n+=c.length;while(n-o>e&&t.length>1){let r=t.shift();n-=r?.length??0,o=0}},pull:(c)=>{let r=0;while(r<c.length&&t.length>0){let d=t[0],u=Math.min(c.length-r,d.length-o);if(c.set(d.subarray(o,o+u),r),r+=u,o+=u,o>=d.length)t.shift(),n-=d.length,o=0}c.fill(0,r)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var Us=/^[a-z][a-z0-9-]{0,39}$/;var Cs=(e)=>Object(e)===e&&!Array.isArray(e),Tn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Is=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ws=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ns=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!Cs(o)||!Us.test(o.id)||!Is(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!Tn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!Tn(o,["kind","id","label","value","options","disabled"]))return!1;if(!ws(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let c of o.options){if(!Cs(c)||!Tn(c,["value","label"])||!ws(c.value)||!Is(c.label)||n.has(c.value))return!1;n.add(c.value)}if(!n.has(o.value))return!1}return!0};var Ls=["{id}","{segment}","{segments+}"];var ua=new Set(Ls);var $s=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ea=new Set($s);var mo=20000000,So=256;var gn=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Ps=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Ds=/^[A-Za-z0-9_-]{1,80}$/;var Gs=["left","right","top","bottom"];var Hs=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of n)if(!Hs(c,t+1,o))return!1;return!0},An=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(An);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(An)}return String(e)===e||Number.isFinite(e)},bn=(e)=>{try{if(String(e.id)!==e.id||!Ds.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Gs.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Hs(e.data)||!An(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Fs=/^[0-9a-f]{7,64}$/i,Xs=(e)=>Fs.test(e),On=255,Vs=(e,t,o)=>({openCommit:(n)=>Xs(n)?e({channel:L,v:P,type:"open-commit",id:t(),payload:{sha:n}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let c=n.trim();if(!c||c.length>On)return o(`Base must contain 1 to ${On} characters.`);return e({channel:L,v:P,type:"open-walkthrough",id:t(),payload:{base:c}})}});var Rn=2000;var Ws=["file","directory","other","missing"],vn=(e)=>Boolean(e&&"sessionId"in e),yn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var To=500,go=32000,Ks=16000,zs=128,js=200,qs=2000,Ys=16000,Js=80,Qs=200,Zs=16000;var er=2000;var kn=20000,Ao=1024,bo=2000000;var Oo=64000,xo=8000,Mn=4000;var Cn=960000;var tr=999,or=1e4,to=500,nr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],sr=["stopped","starting","ready","failed"],_i=new Set(nr),rr=(e)=>_i.has(e),ir=(e)=>e&&rr(e)?e:"HOST_REJECTED",Dt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Dt);if(Object(e)===e)return Object.values(e).every(Dt);return!1},ar=(e)=>Dt(e)&&JSON.stringify(e).length<=Zs,Bs=(e)=>e?.trim().slice(0,Qs)??"",Gt=(e)=>{let t=e.id.trim().slice(0,zs),o=e.title.trim().slice(0,js),n=e.url.trim().slice(0,qs),c=e.text?.trim().slice(0,Ys),r=e.author?.trim().slice(0,Js),d=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:d};if(c)u.text=c;if(r)u.author=r;if(d==="pull"){let i=Bs(e.branches?.head),p=Bs(e.branches?.base);if(i&&p)u.branches={head:i,base:p}}if(ar(e.data))u.data=e.data;return u},In=(e)=>{let t=Gt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},wn=(e)=>{let t={text:e.text.trim().slice(0,Ks)};if(e.send)t.send=!0;return t},Un=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(tr,Math.max(0,Math.round(e)))},Nn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(or,Math.max(0,Math.ceil(e)))};var Ht=(e)=>e.length>0&&e.length<=Ao&&!e.includes("\x00")&&!e.includes("\\");var Ro=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>er)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},Ei=new Set(sr),Ln=(e)=>Boolean(e&&"status"in e&&Ei.has(String(e.status))&&!("body"in e)),vo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),$n=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Pn=(e)=>Boolean(e&&"written"in e&&e.written===!0),Dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),hi=new Set(Ws),Gn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&hi.has(String(e.kind))&&Number.isFinite(e.size)),Hn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),mi=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Si=(e)=>Object(e)===e?e:null,xn=(e)=>String(e)===e&&e.length>0,Ti=(e)=>{if(!xn(e.id))return null;if(e.ok===!0){let t={channel:L,v:P,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&xn(e.error))return{channel:L,v:P,type:"result",id:e.id,ok:!1,error:e.error,code:ir(xn(e.code)?e.code:void 0)};return null},Fn=(e)=>{let t=Si(e);if(!t||t.channel!==L||t.v!==P)return null;if(t.type==="result")return Ti(t);if(!mi.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var lr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),gi=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class v extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var cr=()=>Promise.reject(new v("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),yo=()=>Promise.reject(new v("BAD_PATH",`File path must be 1 to ${Ao} characters without NUL or backslash.`)),ko=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new v("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},I=(e)=>(e.value+=1,`oc-${e.value}`),Xn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new v("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((s)=>s===t.parent),n=e.requestTimeoutMs??kn,c=new Set,r=new Set,d=new Set,u=new Set,i=new Set,p=new Set,h=new Set,A=new Set,m=new Set,y=new Set,S=new Set,X=new Set,C=[],ne=null,W=null,U=new Set,D=new Set,Ee=null,_=null,se=!1,j=new Map,te=new Map,Z=new Map,re=!1,O={value:0},E=null,k=null,ie=!1,ee=!1,he=null,G=null,ye=(s)=>{if(!s)return null;return{sessionId:s.id,phase:s.busy?"started":"completed"}},V=(s)=>{t.parent.postMessage(s,"*")},Me=()=>{if(re||t.parent===t||X.size===0||E?.features?.lateGenerateResults!==!0)return;V({channel:L,v:P,type:"generate-late-listen"})},M=(s,a)=>{for(let R of s)try{R(a)}catch(x){console.error(x)}},be=(s)=>{if(!(s instanceof MessageEvent))return;if(!o(s.source))return;let a=Fn(s.data);if(!a)return;if(a.type==="workspace"){let x=te.get(a.payload.subscriptionId);if(x)M([x],a.payload.snapshot);return}if(a.type==="shells"){let x=Z.get(a.payload.subscriptionId);if(x)M([x],a.payload.snapshot);return}if(a.type==="microphone-audio"){G?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let x=G;if(!x)return;G=null,x.release(),M(x.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(E=a.payload,k=ye(a.payload.session),M(c,a.payload),M(r,a.payload.directory),M(d,a.payload.session),k)M(u,k);if(M(i,a.payload.connection),M(p,a.payload.settings),M(h,a.payload.item),a.payload.block)M(A,a.payload.block);Me();return}if(a.type==="service-event"){M(m,a.payload);return}if(a.type==="generate-late"){if(X.size===0)C.push(a.payload);else M(X,a.payload);return}if(a.type==="directory"){if(E)E={...E,directory:a.payload.directory};M(r,a.payload.directory);return}if(a.type==="session"){if(E)E={...E,session:a.payload.session};if(!a.payload.session)k=null;else if(k?.sessionId!==a.payload.session.id)k=ye(a.payload.session);M(d,a.payload.session);return}if(a.type==="session-lifecycle"){k=a.payload,M(u,a.payload);return}if(a.type==="connection"){if(E)E={...E,connection:a.payload.connection};M(i,a.payload.connection);return}if(a.type==="settings"){if(E)E={...E,settings:a.payload.settings};M(p,a.payload.settings);return}if(a.type==="item"){if(E)E={...E,item:a.payload.item};M(h,a.payload.item);return}if(a.type==="status-control-event"){M(y,a.payload);return}if(a.type==="popover-closed"){M(S,a.payload);return}if(a.type==="action"){let x=(z)=>{if(!re)V({channel:L,v:P,type:"action-result",id:a.id,payload:z})},K=W;if(!K){x({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>K(a.payload)).then(()=>x({ok:!0}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();x({ok:!1,error:(ae||"Action failed.").slice(0,to)})});return}if(a.type==="file-open"){let x=a.payload;if(_&&Ps(_,x))return;_=x,M(U,a.payload);return}if(a.type==="file-saved"){M(D,a.payload.version);return}if(a.type==="file-snapshot"){let x=(ae)=>{if(!re)V({channel:L,v:P,type:"file-snapshot-result",id:a.id,payload:ae})},K=(ae)=>x({error:(ae.trim()||"Could not read the edited file.").slice(0,to)}),z=Ee;if(!z){K("This extension does not edit files.");return}Promise.resolve().then(()=>z(a.payload.purpose)).then((ae)=>{if(gn(ae)>mo){K(`The file is over ${mo} ${"bytes"in ae?"bytes":"characters"}.`);return}if(ae.version.length>So){K(`The snapshot version is over ${So} characters.`);return}x({snapshot:"bytes"in ae?{bytes:ae.bytes,version:ae.version}:{content:ae.content,version:ae.version}})},(ae)=>K(ae instanceof Error?ae.message:String(ae)));return}if(a.type==="resolve"){let x=(z)=>{V({channel:L,v:P,type:"resolve-result",id:a.id,payload:z})},K=ne;if(!K){x({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>K(a.payload)).then((z)=>x({item:z?Gt(z):null}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();x({error:(ae||"Command failed.").slice(0,to)})});return}let R=j.get(a.id);if(!R)return;if(clearTimeout(R.timer),j.delete(a.id),a.ok){R.resolve(a.payload);return}R.reject(new v(a.code,a.error))};t.addEventListener("message",be),V({channel:L,v:P,type:"hello"});let ce=(s,a=n)=>{if(re||t.parent===t)return Promise.reject(new v("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((R,x)=>{let K=setTimeout(()=>{j.delete(s.id),x(new v("HOST_TIMEOUT","Host did not answer in time."))},a);j.set(s.id,{resolve:R,reject:x,timer:K}),V(s)})},Y=(s)=>ce(s).then(()=>{return}),H={channel:L,v:P},Oe=(s)=>{if(!re&&t.parent!==t)V(s)},Pe=()=>Oe({...H,type:"file-save"}),Qe=()=>{if(!re&&t.parent!==t)V({...H,type:"microphone-close",id:I(O)})},Ce=async()=>{if(G)throw new v("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new v("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let s=globalThis.AudioContext;if(typeof s!=="function")throw new v("UNSUPPORTED","This frame has no Web Audio.");let a=new s;if(a.sampleRate<hn||a.sampleRate>mn)throw a.close().catch(()=>{return}),new v("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let R=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,x=Ms(Math.round(a.sampleRate/4)),K=a.createScriptProcessor(1024,1,1);K.onaudioprocess=(we)=>x.pull(we.outputBuffer.getChannelData(0));let z=a.createMediaStreamDestination();K.connect(z);let ae=new Set,st={queue:x,endedListeners:ae,release:()=>{K.onaudioprocess=null,K.disconnect(),x.clear();for(let we of z.stream.getTracks())we.stop();a.close().catch(()=>{return})}};G=st;try{let we=await ce({...H,type:"microphone-open",id:I(O),payload:{sampleRate:a.sampleRate}},Sn);if(!we||!("opened"in we)||we.opened!==!0)throw new v("HOST_REJECTED","Host did not open the microphone.");if(await R,G!==st)throw new v("DISCONNECTED","The microphone closed while it was opening.")}catch(we){if(G===st)G=null;throw st.release(),Qe(),we}return{stream:z.stream,close:()=>{if(G!==st)return;G=null,st.release(),Qe()},onEnded:(we)=>(ae.add(we),()=>{ae.delete(we)})}},b=(s)=>{if(!lr(s)||!gi(s))return;s.preventDefault(),Pe()},J=(s)=>{if(!lr(s)||s.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;s.preventDefault(),fo(E.popover.id,"escape").catch(()=>{return})},ke=()=>{let s=E?.surface==="popover"?E.popover:void 0;if(!s)return;let a=ie||ee;if(he===a)return;he=a,_o(s.id,a).catch(()=>{return})},xe=()=>{if(E?.surface!=="popover"||ie)return;ie=!0,ke()},We=(s)=>{if(E?.surface!=="popover"||s.relatedTarget!==null||!ie)return;ie=!1,ke()},ht=()=>{if(E?.surface!=="popover"||ee)return;ee=!0,ke()},yt=()=>{if(E?.surface!=="popover"||!ee)return;ee=!1,ke()},Ie=(s,a=1024)=>{if(!s.trim()||s.length>a)throw new v("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},mt=async(s)=>{if(s.kind!=="projects")Ie(s.projectId);let a=await ce({...H,type:"workspace-read",id:I(O),payload:s});if(!a||!("kind"in a)||!("state"in a)||a.kind!==s.kind)throw new v("HOST_REJECTED","Host did not return workspace data.");return a},Qt=async(s,a)=>{if(s.kind!=="projects")Ie(s.projectId);let R=I(O);te.set(R,a);try{await Y({...H,type:"workspace-subscribe",id:I(O),payload:{subscriptionId:R,query:s}})}catch(x){if(te.delete(R),!re)V({...H,type:"workspace-unsubscribe",id:I(O),payload:{subscriptionId:R}});throw x}return()=>{if(!te.delete(R)||re)return;V({...H,type:"workspace-unsubscribe",id:I(O),payload:{subscriptionId:R}})}},rn=async(s,a)=>{if(s.kind==="session")Ie(s.sessionId);if(s.kind==="project")Ie(s.projectId);let R=I(O);Z.set(R,a);try{await Y({...H,type:"shells-subscribe",id:I(O),payload:{subscriptionId:R,scope:s}})}catch(x){if(Z.delete(R),!re)V({...H,type:"shells-unsubscribe",id:I(O),payload:{subscriptionId:R}});throw x}return()=>{if(!Z.delete(R)||re)return;V({...H,type:"shells-unsubscribe",id:I(O),payload:{subscriptionId:R}})}},Lt=async(s)=>{if("key"in s&&(s.key.length===0||s.key.length>_n))throw new v("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(s.op==="set"&&!Dt(s.value))throw new v("HOST_REJECTED","Storage values must be JSON.");if(s.op==="set"&&new TextEncoder().encode(JSON.stringify(s.value)).length>En)throw new v("HOST_REJECTED","Storage value exceeds 64 KiB.");if(s.scope==="device"&&E?.features?.deviceStorage!==!0)throw new v("UNSUPPORTED","This host does not support device storage.");let a=await ce({...H,type:"storage",id:I(O),payload:s});if(!a||!("storage"in a)||a.op!==s.op)throw new v("HOST_REJECTED","Host did not return storage data.");return a},fo=(s,a)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===s)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):Y({...H,type:"popover-close",id:I(O),payload:a?{id:s,reason:a}:{id:s}}),_o=(s,a)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===s)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):Y({...H,type:"popover-anchor",id:I(O),payload:{id:s,active:a}});return t.addEventListener("keydown",J,!0),t.addEventListener("pointerover",xe),t.addEventListener("pointermove",xe),t.addEventListener("pointerout",We),t.addEventListener("focus",ht),t.addEventListener("blur",yt),{onAction:(s)=>(W=s,()=>{if(W===s)W=null}),listProjects:async()=>{let s=await mt({kind:"projects"});if(s.kind!=="projects")throw new v("HOST_REJECTED","Expected projects.");return s},listWorktrees:async(s)=>{let a=await mt({kind:"worktrees",projectId:s});if(a.kind!=="worktrees")throw new v("HOST_REJECTED","Expected worktrees.");return a},listSessions:async(s)=>{let a=await mt({kind:"sessions",projectId:s});if(a.kind!=="sessions")throw new v("HOST_REJECTED","Expected sessions.");return a},onProjects:(s)=>Qt({kind:"projects"},(a)=>{if(a.kind==="projects")s(a)}),onWorktrees:(s,a)=>Qt({kind:"worktrees",projectId:s},(R)=>{if(R.kind==="worktrees")a(R)}),onSessions:(s,a)=>Qt({kind:"sessions",projectId:s},(R)=>{if(R.kind==="sessions")a(R)}),onRunningShells:(s,a)=>rn(s,a),readShellOutput:async(s,a)=>{Ie(s,Eo);let R=a?.cursor;if(R!==void 0&&(!Number.isInteger(R)||R<0))throw new v("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let x=a?.tailBytes;if(x!==void 0&&(!Number.isInteger(x)||x<1||x>ho))throw new v("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ho}.`);let z=await ce({...H,type:"shell-output",id:I(O),payload:{shellId:s,cursor:R,tailBytes:x}});if(!z||typeof z.output!=="string"||!Number.isFinite(z.cursor))throw new v("HOST_REJECTED","Host did not return shell output.");return z},stopShell:async(s)=>{if(Ie(s,Eo),(await ce({...H,type:"shell-stop",id:I(O),payload:{shellId:s}}))?.stopped!==!0)throw new v("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(s)=>{Ie(s),await Y({...H,type:"open-session",id:I(O),payload:{sessionId:s}})},storage:{get:async(s,a)=>{let R=ko(a),x={op:"get",key:s};if(R)x.scope=R;let K=await Lt(x);return K.op==="get"&&K.found?K.value:void 0},set:async(s,a,R)=>{let x=ko(R),K={op:"set",key:s,value:a};if(x)K.scope=x;await Lt(K)},delete:async(s,a)=>{let R=ko(a),x={op:"delete",key:s};if(R)x.scope=R;await Lt(x)},keys:async(s)=>{let a=ko(s),R={op:"keys"};if(a)R.scope=a;let x=await Lt(R);if(x.op!=="keys")throw new v("HOST_REJECTED","Expected storage keys.");return x.keys}},onReady:(s)=>{if(c.add(s),E)s(E);return()=>{c.delete(s)}},onDirectory:(s)=>{if(r.add(s),E)s(E.directory);return()=>{r.delete(s)}},onSession:(s)=>{if(d.add(s),E)s(E.session);return()=>{d.delete(s)}},onSessionLifecycle:(s)=>{if(u.add(s),k)s(k);return()=>{u.delete(s)}},onConnection:(s)=>{if(i.add(s),E)s(E.connection);return()=>{i.delete(s)}},onSettings:(s)=>{if(p.add(s),E)s(E.settings);return()=>{p.delete(s)}},onItem:(s)=>{if(h.add(s),E)s(E.item);return()=>{h.delete(s)}},onBlock:(s)=>{if(A.add(s),E?.block)s(E.block);return()=>{A.delete(s)}},onServiceEvent:(s)=>(m.add(s),()=>{m.delete(s)}),onStatusControl:(s)=>(y.add(s),()=>{y.delete(s)}),onPopoverClosed:(s)=>(S.add(s),()=>{S.delete(s)}),setStatusControls:(s)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support status controls."));if(!Ns(s))return Promise.reject(new v("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Y({...H,type:"status-controls",id:I(O),payload:{controls:s}})},openPopover:(s)=>{if(E?.features?.popovers!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support popovers."));if(!bn(s))return Promise.reject(new v("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Y({...H,type:"popover-open",id:I(O),payload:s})},closePopover:fo,setPopoverAnchorActive:_o,onResolve:(s)=>(ne=s,()=>{if(ne===s)ne=null}),toast:(s)=>{let a=s.message.trim();if(!a||a.length>To)return Promise.reject(new v("HOST_REJECTED",`Toast message must contain 1 to ${To} characters.`));if(s.copy&&s.copy!==!0&&(!s.copy.text.length||s.copy.text.length>go))return Promise.reject(new v("HOST_REJECTED",`Toast copy text must contain 1 to ${go} characters.`));return Y({channel:L,v:P,type:"toast",id:I(O),payload:{...s,message:a}})},openUrl:(s)=>Y({channel:L,v:P,type:"open-url",id:I(O),payload:{url:s}}),...Vs(Y,()=>I(O),(s)=>Promise.reject(new v("HOST_REJECTED",s))),answerBlock:(s)=>Y({channel:L,v:P,type:"block-answer",id:I(O),payload:{text:s.trim().slice(0,Rn)}}),openSurface:(s)=>Y({channel:L,v:P,type:"open-surface",id:I(O),payload:{surfaceId:s}}),writeClipboard:(s)=>Y({channel:L,v:P,type:"clipboard-write",id:I(O),payload:{text:s}}),compose:(s)=>Y({channel:L,v:P,type:"compose",id:I(O),payload:s}),attach:(s)=>Y({channel:L,v:P,type:"attach",id:I(O),payload:Gt(s)}),startSession:async(s)=>{if(s.projectId!==void 0)Ie(s.projectId);let a=s.worktree;if(a&&a!==!0)if(a.kind==="existing")Ie(a.directory);else{if(a.name!==void 0)Ie(a.name,200);if(a.baseBranch!==void 0)Ie(a.baseBranch,200)}let R=await ce({channel:L,v:P,type:"start-session",id:I(O),payload:In(s)},e.requestTimeoutMs??180000);if(!vn(R))throw new v("HOST_REJECTED","Host did not return a session.");return R},prompt:(s)=>ce({channel:L,v:P,type:"prompt",id:I(O),payload:wn(s)}).then((a)=>{if(!yn(a))throw new v("HOST_REJECTED","Host did not return a prompt result.");return a}),sessionLink:(s)=>Y({channel:L,v:P,type:"session-link",id:I(O),payload:Gt(s)}),close:()=>Y({channel:L,v:P,type:"close",id:I(O)}),oauthStart:()=>Y({channel:L,v:P,type:"oauth-start",id:I(O)}),oauthDisconnect:()=>Y({channel:L,v:P,type:"oauth-disconnect",id:I(O)}),request:(s)=>(Ro(s.path)?ce({channel:L,v:P,type:"request",id:I(O),payload:s}):cr()).then((a)=>{if(!vo(a))throw new v("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:(s)=>(Ro(s.path)?ce({channel:L,v:P,type:"service-request",id:I(O),payload:s}):cr()).then((a)=>{if(!vo(a))throw new v("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>ce({channel:L,v:P,type:"service-status",id:I(O)}).then((s)=>{if(!Ln(s))throw new v("HOST_REJECTED","Host did not return service status.");return s}),readFile:(s)=>(Ht(s)?ce({channel:L,v:P,type:"file-read",id:I(O),payload:{path:s}}):yo()).then((a)=>{if(!$n(a))throw new v("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(s,a)=>{if(!Ht(s))return yo();if(a.length>bo)return Promise.reject(new v("FILE_TOO_LARGE",`Content is over ${bo} characters.`));return ce({channel:L,v:P,type:"file-write",id:I(O),payload:{path:s,content:a}}).then((R)=>{if(!Pn(R))throw new v("HOST_REJECTED","Host did not confirm the write.");return R})},listDir:(s)=>(Ht(s)?ce({channel:L,v:P,type:"file-list",id:I(O),payload:{path:s}}):yo()).then((a)=>{if(!Dn(a))throw new v("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(s)=>(Ht(s)?ce({channel:L,v:P,type:"file-stat",id:I(O),payload:{path:s}}):yo()).then((a)=>{if(!Gn(a))throw new v("HOST_REJECTED","Host did not return file status.");return a}),generate:(s)=>{let a=s.prompt.trim(),R=s.system?.trim();if(a.length===0||a.length>Oo)return Promise.reject(new v("HOST_REJECTED",`Prompt must be 1 to ${Oo} characters.`));if(R!==void 0&&(R.length===0||R.length>xo))return Promise.reject(new v("HOST_REJECTED",`System prompt must be 1 to ${xo} characters.`));let x=s.maxOutputTokens===void 0?void 0:Math.min(Mn,Math.max(1,Math.floor(s.maxOutputTokens)));if(x!==void 0&&!Number.isFinite(x))return Promise.reject(new v("HOST_REJECTED","maxOutputTokens must be a number."));let K={prompt:a};if(R!==void 0)K.system=R;if(x!==void 0)K.maxOutputTokens=x;return ce({channel:L,v:P,type:"generate",id:I(O),payload:K},e.requestTimeoutMs??Cn).then((z)=>{if(!Hn(z))throw new v("HOST_REJECTED","Host did not return generated text.");return z})},onLateGenerateResult:(s)=>{X.add(s);for(let a of C.splice(0))M([s],a);return Me(),()=>{X.delete(s)}},openMicrophone:Ce,setBadge:(s)=>Y({channel:L,v:P,type:"badge",id:I(O),payload:{count:Un(s)}}),setHeight:(s)=>Y({channel:L,v:P,type:"resize",id:I(O),payload:{height:Nn(s)}}),onFileOpen:(s)=>{if(U.add(s),!se)se=!0,t.addEventListener("keydown",b,!0);if(_)s(_);return()=>{U.delete(s)}},onFileSnapshot:(s)=>(Ee=s,()=>{if(Ee===s)Ee=null}),onFileSaved:(s)=>(D.add(s),()=>{D.delete(s)}),reportFileChange:(s)=>Oe({...H,type:"file-change",payload:{dirty:s.dirty,edited:s.edited}}),requestFileSave:Pe,reportFileUnsupported:()=>Oe({...H,type:"file-unsupported"}),dispose:()=>{for(let s of te.keys())V({...H,type:"workspace-unsubscribe",id:I(O),payload:{subscriptionId:s}});te.clear();for(let s of Z.keys())V({...H,type:"shells-unsubscribe",id:I(O),payload:{subscriptionId:s}});if(Z.clear(),G)Qe(),G.release(),G=null;if(re=!0,ne=null,W=null,Ee=null,U.clear(),D.clear(),se)t.removeEventListener("keydown",b,!0);t.removeEventListener("message",be),t.removeEventListener("keydown",J,!0),t.removeEventListener("pointerover",xe),t.removeEventListener("pointermove",xe),t.removeEventListener("pointerout",We),t.removeEventListener("focus",ht),t.removeEventListener("blur",yt);for(let s of j.values())clearTimeout(s.timer),s.reject(new v("HOST_UNAVAILABLE","Host client was disposed."));j.clear(),c.clear(),r.clear(),d.clear(),u.clear(),i.clear(),p.clear(),h.clear(),A.clear(),m.clear(),y.clear(),S.clear(),X.clear(),C.length=0}}};var dr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var La=new Set(dr);var ur=["none","agent","user"];var Pa=new Set(ur);var Ai=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],bi=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],pr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Ai)t.style.setProperty(o,e.tokens[n]);for(let[o,n,c]of bi){let r=e.tokens[c]??"";t.style.setProperty(o,r),t.style.setProperty(n,r)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Vn=(e,t)=>{if(pr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Oi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},le=(e,t)=>`var(--${e}, var(--oc-${Oi[e]}, ${t}))`,lt=le("surface-background","transparent"),Co=le("surface-elevated","transparent"),Ft=le("surface-elevated-foreground","inherit"),Fe=le("surface-foreground","inherit"),ue=le("surface-muted-foreground","gray"),xi=le("surface-muted","transparent"),Mt=le("interactive-border","currentColor"),Ne=le("interactive-hover","transparent"),Ct=le("interactive-active","transparent"),Bn=le("interactive-selection","transparent"),Wn=le("interactive-selection-foreground","inherit"),at=le("primary","currentColor"),Kn=le("primary-text","inherit"),zn=le("error-text","inherit"),Ri=le("font-sans","inherit"),jn=le("font-mono","monospace"),hr=le("radius","9px"),qn=`calc(${hr} - 2px)`,fr=`calc(${hr} - 4px)`,pe=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,_r=`background-image: linear-gradient(${Ne}, ${Ne});`,Yn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Jn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Er="box-shadow: var(--oc-sdk-lit);",Qn=`inset 0 0.5px 0 0 ${pe(Fe,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,vi=`
:root {
  --oc-sdk-edge: ${pe(Fe,16)};
  --oc-sdk-field-bg: ${Co};
  --oc-sdk-raised-bg: ${lt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${pe(Fe,14)};
  --oc-sdk-field-bg: ${pe(lt,50,Co)};
  --oc-sdk-raised-bg: ${Co};
  --oc-sdk-field-lift: ${Qn};
  --oc-sdk-raised-lift: ${Qn};
  --oc-sdk-lit: ${Qn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Mo=(e)=>{let t=le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${le(`${e}-text`,"inherit")}; }`},f=(e)=>`calc(${e}rem / 14)`,yi=`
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
`,mr=`${vi}
.oc-sdk { color: ${Fe}; font-family: ${Ri}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${_r} }
.oc-sdk-mono { font-family: ${jn}; }
.oc-sdk-muted { color: ${ue}; }
${Mo("success")}${Mo("warning")}${Mo("error")}${Mo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${at}; --oc-sdk-tone-text: ${Kn}; }

.oc-sdk-btn { border-radius: ${qn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${fr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Kn}; background: ${pe(at,10,lt)}; border-color: ${pe(at,12)}; ${Er} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${pe(at,16,lt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${pe(at,22,lt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${xi}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ct}, ${Ct}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ft}; ${Jn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ct}, ${Ct}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ne}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ct}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${le("status-error","red")}; color: ${zn}; background: ${pe("var(--oc-sdk-tone)",7,lt)}; border-color: ${pe("var(--oc-sdk-tone)",12)}; ${Er} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${pe("var(--oc-sdk-tone)",9,lt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${pe("var(--oc-sdk-tone)",11,lt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ue}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${zn}; }
.oc-sdk-input { border-radius: ${qn}; background: var(--oc-sdk-field-bg); color: ${Ft}; ${Yn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ue}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Yn(pe(Fe,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Yn(le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${jn}; }

.oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${at}; }
.oc-sdk-search-clear { border-radius: ${fr}; color: ${ue}; }
.oc-sdk-search-clear:hover { background: ${Ne}; color: ${Fe}; }

.oc-sdk-trigger { border-radius: ${qn}; background: var(--oc-sdk-raised-bg); color: ${Ft}; ${Jn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ct}, ${Ct}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ue}; }
.oc-sdk-trigger-chevron { color: ${ue}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ft}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Co}; background-clip: padding-box; color: ${Ft}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ne}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Bn}; color: ${Wn}; }
.oc-sdk-option-check { color: ${Fe}; }
.oc-sdk-option[data-destructive="true"] { color: ${zn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${pe(le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ue}; }
.oc-sdk-popup-empty { color: ${ue}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Mt}; border-radius: 4px; color: ${Fe}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${pe(Fe,60,Mt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Mt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${lt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${at}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${_r} }
.oc-sdk-check-desc { color: ${ue}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${pe(Fe,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ue}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Fe}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Wn}; background: ${Bn}; border-color: ${Mt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ft}; background: var(--oc-sdk-raised-bg); ${Jn} }
.oc-sdk-tab-count { color: ${ue}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${pe(Fe,6)}; color: ${ue}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${pe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ne}; }
.oc-sdk-row[aria-selected="true"] { background: ${Bn}; color: ${Wn}; }
.oc-sdk-row-lead { font-family: ${jn}; color: ${ue}; }
.oc-sdk-row-sub { color: ${ue}; }
.oc-sdk-row-meta { color: ${ue}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ue}; }

.oc-sdk-empty-body { color: ${ue}; }

.oc-sdk-spinner { color: ${ue}; }
.oc-sdk-spinner-ring { border-color: ${Mt}; border-top-color: ${at}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${pe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ue}; }

.oc-sdk-separator { color: ${ue}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${pe(Mt,40)}; }

.oc-sdk-progress-label { color: ${ue}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${pe(Fe,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${at}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${le("success-text","inherit")}; }

.oc-sdk-text a { color: ${Kn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${pe(Mt,60)}; }
`,me=`
${pn}
${yi}
${mr}`;var Sr="oc-sdk-ui-style";var Se=(e)=>{let t=document.getElementById(Sr);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}fn(document);let o=document.createElement("style");o.id=Sr,o.textContent=e,document.head.appendChild(o)},q=(e,t)=>{let o=document.createElement(e);if(t)o.className=t;return o},St=(e)=>{let t=q("button",e);return t.type="button",t},Ae=(e,t)=>{let o=t??"";if(e.textContent!==o)e.textContent=o},It=(e,t,o)=>{if(o===void 0||o===null||o==="")e.removeAttribute(t);else if(e.getAttribute(t)!==o)e.setAttribute(t,o)};var ki=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ct=(e,t)=>{Se(me);let o=t,n=St("oc-sdk oc-sdk-btn"),c=ki(),r=document.createElement("span");n.append(r),e.append(n);let d=()=>{if(n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=Boolean(o.disabled)||Boolean(o.loading),n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&c.parentNode!==n)n.prepend(c);else if(!o.loading&&c.parentNode===n)c.remove();Ae(r,o.label)},u=()=>{if(o.disabled||o.loading)return;o.onClick()};return n.addEventListener("click",u),d(),{update:(i)=>{o={...o,...i},d()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var Io=(e,t)=>{Se(me);let o=t,n=q("label","oc-sdk oc-sdk-field"),c=q("span","oc-sdk-field-label"),r=o.multiline?q("textarea","oc-sdk-input"):q("input","oc-sdk-input"),d=q("span","oc-sdk-field-note");n.append(c,r,d),e.append(n);let u=()=>{if(Ae(c,o.label),c.hidden=!o.label,r instanceof HTMLInputElement)r.type=o.password?"password":"text";else r.rows=o.rows??3;if(r.value!==o.value)r.value=o.value;r.disabled=Boolean(o.disabled),It(r,"placeholder",o.placeholder),r.dataset.mono=o.mono?"true":"false";let p=Boolean(o.error);n.dataset.invalid=p?"true":"false",r.setAttribute("aria-invalid",p?"true":"false");let h=o.error??o.helper??"";Ae(d,h),d.hidden=h===""},i=()=>{o.onChange(r.value)};return r.addEventListener("input",i),u(),{update:(p)=>{o={...o,...p},u()},dispose:()=>{r.removeEventListener("input",i),n.remove()}}};var Zn=(e,t)=>{Se(me);let o=t,n=q("div","oc-sdk oc-sdk-empty"),c=q("h2","oc-sdk-empty-title"),r=q("p","oc-sdk-empty-body"),d=q("div","oc-sdk-empty-action");n.append(c,r,d),e.append(n);let u=null,i=()=>{if(Ae(c,o.title),Ae(r,o.body),r.hidden=!o.body,d.hidden=!o.action,!o.action){u?.dispose(),u=null;return}let p={label:o.action.label,onClick:o.action.onClick};if(u)u.update(p);else u=ct(d,{...p,variant:"outline",size:"sm"})};return i(),{update:(p)=>{o={...o,...p},i()},dispose:()=>{u?.dispose(),u=null,n.remove()}}};var es=(e,t)=>{Se(me);let o=t,n=q("div","oc-sdk oc-sdk-banner"),c=q("div","oc-sdk-banner-text"),r=q("div","oc-sdk-banner-title"),d=q("div","oc-sdk-banner-body"),u=q("div","oc-sdk-banner-action");c.append(r,d),n.append(c,u),e.append(n);let i=null,p=()=>{if(n.dataset.tone=o.tone,n.setAttribute("role",o.tone==="error"||o.tone==="warning"?"alert":"status"),Ae(r,o.title),Ae(d,o.body),d.hidden=!o.body,u.hidden=!o.action,!o.action){i?.dispose(),i=null;return}let h={label:o.action.label,onClick:o.action.onClick};if(i)i.update(h);else i=ct(u,{...h,variant:"outline",size:"xs"})};return p(),{update:(h)=>{o={...o,...h},p()},dispose:()=>{i?.dispose(),i=null,n.remove()}}};function oe(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function dt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Tt(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function je(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function $o(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let n=Math.floor(o/60);if(n<60)return`${n}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}function oo(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function Xt(e,t){let o=oo(t),n=Number.isFinite(e)?Math.min(o,Math.max(0,e)):0;if(o<=100)return n/o;return n<=100?0.35*n/100:0.35+0.65*Math.log10(n/100)/Math.log10(o/100)}function Tr(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function gr(e,t,o=22){let n=oo(e),c=new Set([0,10,20,25,50,75,100].filter((p)=>p<=n));for(let p=2;p<=Math.floor(Math.log10(n));p+=1)for(let h of[1,2,2.5,3,5]){let A=h*10**p;if(A>=250&&A<=n)c.add(A)}let r=[],d=1/0;for(let p of[...c].sort((h,A)=>h-A)){let h=Xt(p,n),A=t-h*t,m=A<10?A+10:A-3;if(!r.length||d-m>=o)r.push({value:p,share:h,label:Tr(p)}),d=m}let u={value:n,share:1,label:Tr(Math.round(n))},i=(p)=>{let h=t-p*t;return h<10?h+10:h-3};while(r.length&&i(r[r.length-1].share)-i(1)<o)r.pop();return r.push(u),r}function ts(e,t,o,n=160,c=0.4){let r=1-Math.exp(-Math.max(0,o)/n),d=e+(t-e)*r;return Math.abs(t-d)<c?t:d}function Po(){let e=new Map,t=null,o=null,n=null;return(c,r,d=!1)=>{if(!c.length)return e.clear(),t=o=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,r-t)),i=new Map,p=n,h=c.map((A)=>{let m=Number.isFinite(A.v)?Math.min(1,Math.max(0,A.v)):0,y=e.get(A.t)??(o!==null&&A.t>o?p??m:m),S=d?m:ts(y,m,u,160,0.0001);return i.set(A.t,S),p=S,{t:A.t,v:S}});return e=i,t=r,o=c.at(-1).t,n=h.at(-1).v,h}}function Ar(e,t,o=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,o)/100))}function Vt(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,c=o.step>0?o.step:n,r=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((d,u)=>({t:o.t0+(r?r[u]:u*c),v:d}))}function Do(e){let t=Array.isArray(e)?e:[],o=(i)=>i.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${o(t[0].x)},${o(t[0].y)}`;let n=t.length,c=[],r=[];for(let i=0;i<n-1;i+=1)c[i]=t[i+1].x-t[i].x,r[i]=(t[i+1].y-t[i].y)/c[i];let d=Array(n);d[0]=r[0],d[n-1]=r[n-2];for(let i=1;i<n-1;i+=1)d[i]=r[i-1]*r[i]<=0?0:(r[i-1]+r[i])/2;for(let i=0;i<n-1;i+=1)if(r[i]===0)d[i]=0,d[i+1]=0;else{let p=d[i]/r[i],h=d[i+1]/r[i],A=p*p+h*h;if(A>9){let m=3/Math.sqrt(A);d[i]=m*p*r[i],d[i+1]=m*h*r[i]}}let u=`M ${o(t[0].x)},${o(t[0].y)}`;for(let i=0;i<n-1;i+=1){let p=t[i].x,h=t[i].y,A=t[i+1].x,m=t[i+1].y,y=p+c[i]/3,S=h+d[i]*c[i]/3,X=A-c[i]/3,C=m-d[i+1]*c[i]/3;u+=` C ${o(y)},${o(S)} ${o(X)},${o(C)} ${o(A)},${o(m)}`}return u}function br(e,t,o,n){return e||o-t>=n}var g=(e,t,o)=>{let n=document.createElement(e);if(t)n.className=t;if(o!==void 0)n.textContent=o;return n};var Or=`.totals-grid {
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
`;var xr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],Ni={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},os=(e)=>Ni[e]??"idle";function Go(e){let t=e.getRootNode();(t.head??t).append(g("style","",Or));let o=new Map;e.textContent="";for(let n of xr){let c=g("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),r=g("span","cell-label",n.label),d=g("span","cell-value","0"),u=g("i","cell-share","");d.append(u),c.append(r,d),c.title=n.hint,e.append(c),o.set(n.key,{value:d,share:u})}return o}function no(e,t){let o=t.totals??{},n=o.prompt||0,c=o.generated||0;for(let r of xr){let d=e.get(r.key);if(!d)continue;if(!t.totals){d.value.firstChild.textContent="—",d.share.textContent="";continue}let u=o[r.key]??0;if(r.key==="ttft"){d.value.firstChild.textContent=t.live?.ttftMs>0?Tt(t.live.ttftMs):"—",d.share.textContent="";continue}if(r.key==="cacheHitRate"){d.value.firstChild.textContent=n>0?dt(u,2):"—",d.share.textContent="";continue}if(d.value.firstChild.textContent=oe(u),r.key==="cacheRead"){d.share.textContent=o.cacheWrite>0?`write ${oe(o.cacheWrite)}`:"";continue}let i=r.share==="prompt"?n:r.share==="generated"?c:0;d.share.textContent=i>0?dt(u/i,1):""}}var Rr=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
`;var Bt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Ho(e,t=Bt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var Xe=window.matchMedia("(prefers-reduced-motion: reduce)");function so(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Fo(e,t,o,n,c){let r=[];for(let[u,i]of t??[]){if(i<=o||u>=n)continue;let p=(h)=>((h-o)*c/(n-o)).toFixed(1);r.push(`M${p(Math.max(o,u))},2H${p(Math.min(n,i))}`)}let d=r.join(" ");if(e.getAttribute("d")!==d)e.setAttribute("d",d)}function vr(e,t){let o=e.querySelector("svg"),n=o.querySelector(".spark-line"),c=o.querySelector(".spark-area"),r=o.querySelector(".prompt-marks"),d=e.querySelector(".win"),u=Po(),i=[30,300,3600],p=i[0],h=null,A=[],m=1,y=0,S=0,X=null,C;function ne(D,Ee=!1){if(!h||e.disabled)return;let _=!Xe.matches&&X===null,se=h.status==="streaming"&&p===30?30:200;if(!Ee&&(!_||D-S<se))return;let j=_?Math.min(1500,Math.max(0,D-y)):0,te=p*1000,Z=A.at(-1)?.t,re=Xe.matches&&Z&&h.generatedAt-Z<te?Z:h.generatedAt,O=X??re+j,E=O-te,k=Math.max(1,o.clientWidth),ie=18;o.setAttribute("viewBox",`0 0 ${k} ${ie}`),Fo(r,h.gauge?.bands,E,O,k);let ee=A.filter((M)=>M.t>=E&&M.t<=O),he=Math.max(1,...ee.map((M)=>M.v));m=_?Ar(m,[he],Math.min(200,D-S)):he,S=D;let G=u(ee.map((M)=>({t:M.t,v:M.v/m})),D,!_),ye=!ee.some((M)=>M.v>0);e.toggleAttribute("data-resting",ye);let V=`M0,17 H${k}`,Me="";if(!ye){let M=G.map((be)=>({x:(be.t-E)*k/te,y:17-16*be.v}));if(ee.at(-1).v===0)M.at(-1).y=17;V=Do(M),Me=`${V} L${M.at(-1).x.toFixed(1)},18 L${M[0].x.toFixed(1)},18 Z`}if(n.getAttribute("d")!==V)n.setAttribute("d",V);if(c.getAttribute("d")!==Me)c.setAttribute("d",Me)}function W(D,Ee){let _=performance.now();if(h!==D)y=_;h=D,C=Ee,X=D?so(D.recording,D.generatedAt):null;let se=p===3600&&D?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";A=D?Vt(D,D[se]?.v?.length?se:"series"):[];let j=p===30?C.clock30:p===300?C.clock5:C.clock60;d.textContent=X===null?j:`${j} · ${C.ended}`,e.setAttribute("aria-label",`${C.clockAria}: ${d.textContent}`),e.title=X===null?d.textContent:`${d.textContent} · ${new Date(X).toLocaleString()}`,ne(_,!0)}function U(){p=i[0],m=1,h=null,u([],0);for(let D of[n,c,r])D.removeAttribute("d")}return e.addEventListener("click",()=>{p=i[(i.indexOf(p)+1)%i.length],m=1,u([],0),W(h,C),t?.()}),{update:W,paint:ne,reset:U,get seconds(){return p}}}var yr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},kr=(e,t)=>{let o=yr(e),n=yr(t);if(!o||!n)return!1;if(o===n)return!0;return o.endsWith(`/${n}`)||n.endsWith(`/${o}`)};var ro=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Mr=(e)=>{let t=null;for(let o of ro)if(gt(e,o)>0&&(t===null||gt(e,o)>gt(e,t)))t=o;return t},Cr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var Be="—",Wt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Be,ns=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Be,io=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Kt=(e)=>{if(!Number.isFinite(e))return Be;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},_e=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Ir(e,{onWindow:t,totals:o=!1,expandedClock:n}={}){let c=e.attachShadow({mode:"open"}),r=g("div");r.id="root",r.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,c.append(g("style","",Rr),r);let d=(T)=>r.querySelector(T),u=d(".hero"),i=d(".dot"),p=d(".value"),h=d(".unit"),A=d(".cap"),m=d(".state"),y=d(".notice"),S=d(".notice-slot"),X=d(".band"),C=d(".rule"),ne=d(".rule .fill"),W=d(".sparkrow"),U=vr(W,t),D=d(".rows"),Ee=new Map,_=Bt.en,se=!1,j=null,te=!0,Z=null,re="",O="",E=null,k=null,ie=null,ee=null,he=null,G=null,ye=0,V=null,Me=!1,M=null,be=()=>!te&&!document.hidden&&!Xe.matches;function ce(){let T=Z?.gauge?.mac,B=T?.pressure==="warning"||T?.pressure==="critical",N=0;u.setAttribute("aria-expanded",String(se));for(let[F,Q]of Ee){let de=se;if(F==="memory")de=Z?.gauge?.macSupported!==!1&&(se||B);if(F==="tree")de=se&&Z?.subagents?.running>0;if(!de&&j===F)j=null;let De=de&&j===F;if(Q.row.hidden=!de,Q.row.inert=!de,de)Q.row.style.setProperty("--row-delay",`${Math.min(N++,3)*40}ms`);Q.row.classList.toggle("open",De),Q.button.setAttribute("aria-expanded",String(De)),Q.detail.inert=!De}}u.addEventListener("click",()=>{if(se=!se,!se)j=null;ce()});function Y(T){let B=g("div","row");B.dataset.fact=T,B.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${T}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${T}"></div></div>`;let N=B.querySelector("button"),F={row:B,button:N,label:B.querySelector(".k"),value:B.querySelector(".v"),detail:B.querySelector(".in")};return N.addEventListener("click",()=>{j=j===T?null:T,ce()}),Ee.set(T,F),D.append(B),F}function H(T){let B=g("div","item"),N=g("span","k"),F=g("span","v");return B.append(N,F),T.append(B),(Q,de,De=!1)=>{B.hidden=De,_e(N,_[Q]),_e(F,de)}}function Oe(T,B){let N=g("div","meters"),F=Array.from({length:B},()=>{let Q=g("div","meter"),de=g("i","fill");return Q.append(de),N.append(Q),de});return T.append(N),F}let Pe=Y("reply"),Qe=Y("tree"),Ce=Y("model"),b=Y("memory"),J=g("div","segs"),ke=g("div","sub"),xe=ro.map((T)=>g("i",`seg ${T}`));J.append(...xe),Pe.detail.append(J,ke);let We=H(Pe.detail),ht=H(Pe.detail),yt=H(Pe.detail),Ie=H(Pe.detail),mt=H(Ce.detail),Qt=H(Ce.detail),rn=H(Ce.detail),[Lt,fo]=Oe(Ce.detail,2),_o=H(Ce.detail),s=g("div","sub id");Ce.detail.append(s);let a=o?g("div","totals-grid"):null;if(a)a.setAttribute("role","group"),D.after(a);let R=a&&Go(a),[x]=Oe(b.detail,1),K=H(b.detail),z=H(b.detail),ae=H(b.detail),st="";function we(T){let B=T?.gauge,N=B?.lastTurn,F=Cr(N?.split),Q=Boolean(T?.turn?.active||T?.status==="streaming"||T?.status==="tool"),de=N?.askMs>=1000?N.askMs:0,De=F?Mr(F):null,kt=de>0&&(!De||de>gt(F,De));_e(Pe.label,_.took),_e(Pe.value,F?Kt(F.totalMs+(kt?de:0)):Be);let ge=ro.filter((He)=>F&&gt(F,He)>=50).map((He)=>`${Kt(gt(F,He))} ${_[He]}`);if(de)ge.push(`${Kt(de)} ${_.askYou}`);if(_e(ke,ge.join(" · ")),J.hidden=!F,xe.forEach((He,un)=>{He.style.width=io(F?gt(F,ro[un])/F.totalMs:0)}),!Q&&N?.endedAt&&N.endedAt!==M&&Me&&be())ee?.cancel(),ee=J.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});M=N?.endedAt,Me=Q,We("mostly",kt?_.askYou:De?_[De]:Be);let Ke=N?.tokensPerSecond;ht("speed",Number.isFinite(Ke)?`${Wt(Ke)} ${_.unit} · ${N.source==="estimate"?_.estimated:_.measured}`:Be),yt("firstWord",Kt(Q?T.live?.ttftMs:N?.ttftMs??T?.live?.ttftMs));let Zt=B?.engineTps;Ie("engineSpeed",`${Wt(Zt)} ${_.unit}`,!(Zt>0));let Ze=B?.chatModel,et=B?.model,Ue=T?.cost;_e(Ce.label,_.model),_e(Ce.value,Ze?.name||Be),_e(s,Ze?.id||"");let rt=[Ze&&et&&kr(Ze.id,et.id)?_.thisModel:et?.name,et?.quant].filter(Boolean).join(" · ");Ce.button.title=[Ze?.id,et&&`${_.engineHolds}: ${rt}`].filter(Boolean).join(" · "),_o("engineHolds",rt||Be),mt("cost",je(Ue?.billed?.total));let ln=Ue?.mode==="api"&&Number.isFinite(Ue.total)&&(Ue.coverage>0||!Ue.lowerBound);Qt("listValue",ln?`${Ue.lowerBound?"≥ ":""}${je(Ue.total)}`:T?.totals?.steps?_.noPrice:Be);let it=T?.live?.lastStep,eo=it&&it.total-it.tokens+it.cacheRead+it.cacheWrite,Pt=eo>0?it.cacheRead/eo:null,tt=T?.totals?.prompt>0?T.totals.cacheHitRate:null;if(rn("cacheHit",tt===null?Be:`${Pt===null?Be:dt(Pt,1)} ${_.step} · ${dt(tt,1)} ${_.total}`),Lt.style.width=io(Pt),fo.style.width=io(tt),a){if(a.hidden=!T?.totals,!a.hidden)no(R,T)}let ze=B?.mac;_e(b.label,_.memory);let di=["warning","critical"].includes(ze?.pressure);_e(b.value,`${ns(ze?.usedBytes)}${di?` · ${_[ze.pressure]}`:""}`),b.row.classList.toggle("warning",ze?.pressure==="warning"),b.row.classList.toggle("critical",ze?.pressure==="critical"),K("totalMemory",ns(ze?.totalBytes)),z("swap",ns(ze?.swapUsedBytes)),ae("pressure",_[ze?.pressure]??Be),x.style.width=io(ze?.totalBytes>0?ze.usedBytes/ze.totalBytes:0);let cn=T?.subagents?.active??[];_e(Qe.label,_.tree),_e(Qe.value,String(T?.subagents?.running??0));let dn=cn.map((He,un)=>[He.title||`${_.subagent} ${un+1}`,`${Wt(He.tps)} ${_.unit}`,Number.isFinite(He.generated)&&`${oe(He.generated)} ${_.tokens}`].filter(Boolean).join(" · "));if(T?.subagents?.running>cn.length)dn.push(`+${T.subagents.running-cn.length}`);let ks=JSON.stringify(dn);if(ks!==st)st=ks,Qe.detail.replaceChildren(...dn.map((He)=>g("div","sub",He)));ce()}function an(T,B,N){return be()?T.animate([{opacity:B},{opacity:N}],{duration:200,easing:"ease-out"}):null}function li(T,B,N=!1){let F=E;if(!B&&!F&&k)return;if(B&&!N)m.hidden=!1,_e(m,B),N=m.scrollWidth>m.clientWidth+1;let Q=B?N?y:m:null;if(Q===y)m.hidden=!0,_e(m,"");if(y.hidden=Q!==y,_e(y,N?B:""),S.style.height=`${N?y.offsetHeight:0}px`,O===T&&F===Q)return;if(O=T,E=Q,k?.cancel(),k=null,!Q&&F===m&&be())m.setAttribute("aria-hidden","true"),k=an(m,1,0),k.onfinish=()=>{if(!E)m.hidden=!0,_e(m,""),k=null};else{if(m.hidden=Q!==m,m.removeAttribute("aria-hidden"),Q!==m)_e(m,"");if(Q)k=an(Q,0,1)}}function Os(T){if(V=null,document.hidden)return;if(he!==G)he=be()?ts(he,G,Math.min(250,T-ye),140,0.05):G,_e(p,Wt(he));if(ye=T,U.paint(T),be()&&(he!==G||!W.disabled&&Rs()))V=requestAnimationFrame(Os)}let xs=0,Rs=()=>performance.now()<xs;function $t(T,B=""){Z=T,re=B;let N=T?.status,F=T?.gauge,Q=T?.live?.lastStep,de=N==="streaming",De=N==="idle",kt=N?.startsWith("waiting-"),ge=!kt&&F?.prompt?.total>0?F.prompt:null,Ke=De&&!ge?F?.render:null,Zt=F?.engineTps??Q?.tps,Ze=Ho(T?.stream,_);if(G=null,!Ze&&Number.isFinite(T?.live?.tps))G=de?Math.max(0,T.live.tps):0;if(!be()||he===null||G===null||ge&&G===0)he=G;_e(p,Wt(he)),_e(h,_.unit),h.hidden=G===null,p.classList.toggle("stale",!de||!(G>0));let et=G===null?"":_.now;if(A.textContent!==et)_e(A,et),A.hidden=!et,ie?.cancel(),ie=et?an(A,0,1):null;i.className=`dot ${Ze||kt||N==="failed"?"wait":de||N==="tool"?"live":"idle"}`;let Ue=N,Ge="",rt=null;if(!T)Ue="notice",Ge=B||_.connecting;else if(Ze&&!ge&&!Ke)Ue="connection",Ge=Ze;else if(kt)Ge=N==="waiting-question"?_.waitingQuestion:_.waitingPermission;else if(ge){if(Ue=ge.kind,rt=Math.min(1,Math.max(0,ge.processed/ge.total)),Ge=`${Ue==="compaction"?_.compacting:_.reading} ${dt(rt)}`,ge.processed>0&&ge.timeMs>0&&rt<1)Ge+=` · ${Kt((ge.total-ge.processed)*ge.timeMs/ge.processed)} ${_.left}`}else if(N==="tool")Ge=_.toolRunning;else if(N==="failed")Ge=_.failed;else if(Ke){Ue="render";let tt=Ke.step;if(tt?.max>0)rt=tt.value/tt.max;Ge=[tt?`${_.render} ${tt.value} / ${tt.max}`:_.render,Ke.state!=="queued"&&Ke.startedAt&&Kt(T.generatedAt-Ke.startedAt),Ke.queued>0&&`${Ke.queued} ${_.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(Zt)){if(!n?.open)Ge=`${_.lastStep} ${Wt(Zt)} ${_.unit}`}else if(De)if(Q)Ge=_.tooShort;else Ge=F?.lastTurn||T.totals?.steps?_.lastReply:_.noReplyYet;li(Ue,Ge,Boolean(B));let ln=T&&(T.series?.v?.length||Q||F?.lastTurn||de),it=rt!==null&&!(ge&&G>0),eo=it?"progress":ln&&!kt&&!n?.open?"curve":"none";if(X.dataset.view=eo,W.disabled=eo!=="curve",W.classList.toggle("tight",W.disabled),C.hidden=!it,ne.style.width=io(rt),U.update(T,_),we(T),T&&te)r.getBoundingClientRect(),r.removeAttribute("data-still"),te=!1;let Pt=T?.recording;if(xs=T?.series?.v?.length&&!(Pt?.state==="saved"&&T.generatedAt-Pt.endedAt>=60000)?performance.now()+1500:0,V===null&&be()&&(G!==he||!W.disabled&&Rs()))ye=performance.now(),V=requestAnimationFrame(Os)}function vs(){if(V!==null)cancelAnimationFrame(V);V=null,te=!0,r.setAttribute("data-still","");for(let T of[k,ie,ee])T?.cancel();k=ie=ee=null,j=E=M=G=he=null,O="",se=Me=!1,U.reset(),$t(null)}function ci(T){_=T.locale?.toLowerCase().startsWith("zh")?Bt.zh:Bt.en,e.lang=_===Bt.zh?"zh":"en",e.dataset.pointer=T.device?.pointer??"",u.title=_.facts,D.setAttribute("aria-label",_.facts),a?.setAttribute("aria-label",_.sessionTotals),$t(Z,re)}Xe.addEventListener("change",()=>{if(Xe.matches){for(let T of[k,ie,ee])T?.cancel();k=null,m.hidden=E!==m}$t(Z,re)});let ys=-1;return new ResizeObserver(()=>{if(e.clientWidth===ys)return;ys=e.clientWidth,requestAnimationFrame(()=>$t(Z,re))}).observe(e),n?.addEventListener("toggle",()=>$t(Z,re)),vs(),{render:$t,reset:vs,configure:ci,get seconds(){return U.seconds}}}var Et=Xn(),ls=document.querySelector("#root");if(!ls)throw Error("Missing #root");var wr=250,Je=null,zr="",Yo=null,Jo=!1,cs=!1,Nt=null,en=null,l=null,w=null,Ss=new Map,jr=0,ds=[],us=-1,Ts=!1,Ve="",xt=null,vt=60000,$i=3600000,Ur=1.18,Nr=170,qr=200,ps=2,fs=0,wt=()=>Number(window.__zoomResetMs)||60000,$e=vt,pt=vt,Xo=!1,ss=0,Lr=20,At=0,ot=0,ft=0,Vo=!1,Bo=0,qe=0,ve=null,bt=null,Yt=null,lo="session",tn="",nt=!1,rs=0,Ut="",Ye=null,ao=null,Wo=null,Ko="",zo=0,jo=0,zt=null,$r=0,co=[],qt=0,jt=[],Le=null,Qo=null,Pr=-1/0,Yr=0,_s=0,Pi=Po();function gs(e){return so(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-jr)}var Es={streaming:"generating",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function Di(){Nt=g("div","notice"),ls.append(Nt);let e=g("div","meter");return e.innerHTML=`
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
  `,ls.append(e),{app:e,model:e.querySelector(".current-model"),face:Ir(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepsCount:e.querySelector(".steps-count"),stepsAvg:e.querySelector(".steps-avg"),stepsPeak:e.querySelector(".steps-peak"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function Jt(e){return`$${(Number(e)||0).toFixed(4)}`}function Jr(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return[o.getHours(),o.getMinutes(),o.getSeconds()].map((n)=>String(n).padStart(2,"0")).join(":")}var Gi=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Zo(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return`${o.getDate()} ${Gi[o.getMonth()]} ${Jr(t)}`}function Qr(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function Dr(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Te(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function is(e,t,o={}){let n=g("div","rate-row");if(o.tier)n.dataset.tier=o.tier,n.dataset.active=o.active?"true":"false";return n.append(g("span","rate-name",e),g("span","rate-num",Te(t.input)),g("span","rate-num",Te(t.output)),g("span","rate-num",Te(t.cacheRead)),g("span","rate-num",Te(t.cacheWrite))),n}function Gr(){let e=g("div","rate-row rate-head");return e.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","read"),g("span","rate-num","write")),e}function Hr(e,t){let o=g("div","rate-source"),n=[t??"published"];if(e.rates?.checkedAt)n.push(e.rates.checkedAt);let c=Array.isArray(e.models)?e.models:null;if(c&&c.length>1)n.push(`+${c.length-1} model${c.length===2?"":"s"}`);if(o.textContent=n.join(" · "),e.drift)o.append(g("span","rate-flag"," price drift"));return o}function Zr(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let o=Math.floor((Date.now()-t)/86400000);return o>30?`, ${o} days old`:""}function Hi(e,t){let o=[];if(t)o.push(t);if(e.rates?.checkedAt)o.push(`snapshot ${e.rates.checkedAt}${Zr(e)}`);if(e.rates?.match)o.push(`matched by ${e.rates.match}`);if(e.rates?.tier)o.push(`above ${oe(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)o.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let n=Array.isArray(e.models)?e.models:null;if(n&&n.length>1)o.push(`this total covers ${n.map((c)=>`${c.name??c.model} ${je(c.apiValue)}`).join(", ")}`);return o.join(" · ")}function ei(e){let t=e.cost??{},o=e.turn??{},n=t.mode==="api",c=typeof t.total==="number",r=t.lowerBound?"≥ ":"",d=t.models?.length?"published":t.rates?.source??null,u=n?je:Jt;l.costBilled.textContent=typeof t.billed?.total==="number"?je(t.billed.total):"—";let i=t.unpriced?.map((U)=>U.model||U.provider||"unknown model")??[];l.priceNote.textContent=i.length?`no published price · ${i.join(", ")}`:"",l.priceNote.hidden=!i.length;let p=t.customRates;l.customRates.textContent=p?`Manual comparison / 1M · in ${Te(p.input)} · out ${Te(p.output)} · read ${Te(p.cacheRead)} · write ${Te(p.cacheWrite)}`:"",l.customRates.hidden=!p,l.costTotal.textContent=n&&c?`${r}${u(t.total)}`:"—",l.costTotal.title=n?c?[`API value at ${d??"published"} rates`,`billed ${je(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((U)=>U.model??U.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${je(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",l.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${u(t.lastTurn)}`:"—",l.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":o.steps>0?`${o.steps} step${o.steps===1?"":"s"} · ${oe(o.tokens)} generated tokens${n?" · API value, not the bill":""}`:"",l.costModel.textContent=t.rates?.name||Ve||t.rates?.model||"—",l.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:Ve||"";let h=typeof t.perMillion==="number"?`${Dr(t.perMillion)} / 1M`:"—";l.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${h}`:h,l.costRate.title=n?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${Dr(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${oe(e.stepsKnown)} steps, ${oe(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let A=!t.rates||!Ve||t.rates.model===Ve,m=Boolean(n&&t.rates&&t.rates.match!=="recovered"),y=t.tariff&&(m||A)&&(!Ve||t.tariff.model===Ve)?t.tariff:null,S=t.rates&&(m||A)?t.rates:null,X=e.stepsKnown??e.totals?.steps??0,C=(e.totals?.consumed??0)>0;if(!n){Fi(t,S,y);return}if(X===0&&!C){let U=g("div","rate-source");U.textContent="waiting for the first step",l.costRates.replaceChildren(U),l.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!S&&!y){let U=g("div","rate-source");U.textContent=i.length?"":"no published price",l.costRates.replaceChildren(U),l.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&S){let U=g("div","rate-source");U.textContent=`free · in ${Te(0)} · out ${Te(0)} · read ${Te(0)} · write ${Te(0)}`,l.costRates.replaceChildren(U),l.costRates.title=`${S.provider}/${S.model} is published at zero; these tokens would cost nothing at list price`;return}if(y?.tiers){let U=Boolean(y.peak),D=U?y.tiers.peak:y.tiers.offPeak,Ee=U?y.tiers.offPeak:y.tiers.peak,_=y.source==="recovered"?"billed rates":S?.source??"published card";l.costRates.replaceChildren(Gr(),is(U?"peak now":"off-peak now",D,{active:!0,tier:U?"peak":"off-peak"}),is(U?"off-peak":"peak",Ee,{active:!1,tier:U?"off-peak":"peak"}),Hr({...t,rates:S??t.rates},_)),l.costRates.title=`${_} · ${y.provider==="opencode-go"?"OpenCode Go":y.provider} peak: ${y.window}; peak is ${y.multiplier}× off-peak. ${y.holidayYear?`Chinese public holidays are off-peak (${y.holidayYear} calendar${y.holidayStale?"; update it for the current year":""}). `:""}${y.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${S?.checkedAt?` Snapshot ${S.checkedAt}${Zr({rates:S})}.`:""}`;return}let ne=S.match==="recovered"?"billed":S.match==="override"?"manual":S.tier?`context >${oe(S.tier.minContext)}`:"list",W=S.tier?.rates?{...S,...S.tier.rates}:S;l.costRates.replaceChildren(Gr(),is(ne,W),Hr(t,S.source)),l.costRates.title=Hi(t,S.source)}function Fi(e,t,o){if(o?.tiers){let n=Boolean(o.peak),c=n?o.tiers.peak:o.tiers.offPeak,r=n?o.tiers.offPeak:o.tiers.peak,d=(i,p,h,A)=>{let m=g("div","rate-row");return m.dataset.tier=h,m.dataset.active=A?"true":"false",m.append(g("span","rate-name",i),g("span","rate-num",Te(p.input)),g("span","rate-num",Te(p.output)),g("span","rate-num",Te(p.cacheRead))),m},u=g("div","rate-row rate-head");u.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","cache")),l.costRates.replaceChildren(u,d(n?"peak now":"off-peak now",c,n?"peak":"off-peak",!0),d(n?"off-peak":"peak",r,n?"off-peak":"peak",!1)),l.costRates.title=`${o.provider==="opencode-go"?"OpenCode Go":o.provider} peak: ${o.window}; peak is ${o.multiplier}× off-peak. ${o.holidayYear?`Chinese public holidays are off-peak (${o.holidayYear} calendar${o.holidayStale?"; update it for the current year":""}). `:""}${o.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}l.costRates.replaceChildren(g("span","tier",t?`model rates / 1M · in ${Te(t.input)} · out ${Te(t.output)} · cache ${Te(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),l.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${Ve}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${Ve}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var hs="budget",fe={session:null,turn:null},Fr=new Set,po=!0;function ms(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function Xi(e){return{session:ms(e?.session),turn:ms(e?.turn)}}function Xr(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let o=Number(t);return ms(o)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:o}}function sn(e){let t=e?.cost??{},o=t.mode==="api"?je:Jt,n=typeof t.total==="number"?t.total:null,c=typeof t.lastTurn==="number"?t.lastTurn:null,r=fe.session!==null&&n!==null&&n>=fe.session,d=fe.turn!==null&&c!==null&&c>=fe.turn;if(l.costTotal.dataset.over=r?"true":"false",l.costTurn.dataset.over=d?"true":"false",r)l.costTotal.title=`${l.costTotal.title} · at or over your ${o(fe.session)} session budget`;if(d)l.costTurn.title=`${l.costTurn.title} · at or over your ${o(fe.turn)} turn budget`;let u=[],i=[];if(fe.session!==null){if(i.push(`session ${n===null?"—":o(n)} of ${o(fe.session)}`),n!==null)u.push(n/fe.session)}if(fe.turn!==null){if(i.push(`turn ${c===null?"—":o(c)} of ${o(fe.turn)}`),c!==null)u.push(c/fe.turn)}let p=l.budgetChip;if(!p.disabled)p.textContent=i.length===0?"set budget":u.length?`budget ${Math.round(Math.max(...u)*100)}%`:"budget set",p.title=i.length?`${i.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=r||d?"true":"false",!e||!Je)return;let h=[];if(r)h.push([`${Je}|session|${fe.session}`,`this session reached your ${o(fe.session)} budget (${o(n)})`]);if(d)h.push([`${Je}|turn|${e.turn?.startedAt??""}|${fe.turn}`,`this turn reached your ${o(fe.turn)} budget (${o(c)})`]);for(let[A,m]of h){if(Fr.has(A))continue;if(Fr.add(A),po)continue;Et.toast({kind:"info",message:`Gauge: ${m}`}).catch((y)=>{console.warn("gauge: the budget toast was refused",y)})}po=!1}function Vi(){let e=l.budgetForm,t={session:fe.session===null?"":String(fe.session),turn:fe.turn===null?"":String(fe.turn)},o=g("div","budget-fields"),n=g("div","budget-actions");e.replaceChildren(o,n);let c=Io(o,{label:"Session, $",value:t.session,placeholder:"no limit",onChange:(i)=>{t.session=i,c.update({error:void 0})}}),r=Io(o,{label:"Turn, $",value:t.turn,placeholder:"no limit",onChange:(i)=>{t.turn=i,r.update({error:void 0})}}),d=(i)=>(i.session===null&&i.turn===null?Et.storage.delete(hs):Et.storage.set(hs,i)).then(()=>{if(fe=i,po=!0,ti(),w)bs(w);else sn(null)}),u=(i)=>c.update({error:`not saved: ${i?.message??i}`});ct(n,{label:"Save",size:"xs",onClick:()=>{let i=Xr(t.session),p=Xr(t.turn);if(c.update({error:i.error}),r.update({error:p.error}),i.error||p.error)return;d({session:i.value,turn:p.value}).catch(u)}}),ct(n,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>d({session:null,turn:null}).catch(u)}),e.hidden=!1,l.budgetChip.setAttribute("aria-expanded","true")}function ti(){l.budgetForm.hidden=!0,l.budgetForm.replaceChildren(),l.budgetChip.setAttribute("aria-expanded","false")}var uo=null,Vr="";function Bi(e,t,o,n){let c=`${Math.round(t)}x${Math.round(o)}`;if(Vr===c&&uo)return uo;Vr=c;let r=[0.25,0.5,0.75].map((u)=>`<line data-n="time-${u}" x1="${(t*u).toFixed(1)}" y1="${n}" x2="${(t*u).toFixed(1)}" y2="${(o-n).toFixed(1)}" stroke="var(--oc-border)" stroke-width="1" opacity="0.5" data-role="time-grid" />`).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--oc-primary)" stop-opacity="0.38" /><stop offset="55%" stop-color="var(--oc-primary)" stop-opacity="0.12" /><stop offset="100%" stop-color="var(--oc-primary)" stop-opacity="0" /></linearGradient><clipPath id="tm-live-clip"><rect x="0" y="0" width="${t}" height="${o}" /></clipPath></defs><g data-n="scale"></g><path data-n="prefill" fill="none" stroke="var(--oc-muted)" stroke-width="3" opacity="0.55"><title>Reading prompt</title></path>`+r+`<line data-n="baseline" x1="0" x2="${t}" stroke="var(--oc-primary)" stroke-width="1.6" opacity="0.45" /><g data-n="scroll" clip-path="url(#tm-live-clip)"><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="var(--oc-primary)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /></g><circle data-n="dot" r="2.6" fill="var(--oc-primary)" /><line data-n="main-avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="1 4" opacity="0.5" data-role="live-main-avg" /><text data-n="main-avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.8"></text><line data-n="main-peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="1 4" opacity="0.45" data-role="live-main-peak" /><text data-n="main-peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.8"></text><line data-n="avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" data-role="live-avg" /><text data-n="avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.85"></text><line data-n="peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.65" data-role="live-peak" /><text data-n="peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.95"></text><line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />`;let d={};for(let u of e.querySelectorAll("[data-n]"))d[u.getAttribute("data-n")]=u;return uo=d,d}var Re=(e,t)=>e.setAttribute("visibility",t?"visible":"hidden"),qo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},Wi=(e,t,o)=>{e.setAttribute("y1",t.toFixed(1)),e.setAttribute("y2",t.toFixed(1)),e.setAttribute("x2",o)};function Ki(e,t,o,n){let c=[];for(let u of e){if(u.y===null){if(Re(u.line,!1),Re(u.label,!1),u.label.textContent!=="")u.label.textContent="";continue}if(Wi(u.line,u.y,t),u.label.textContent!==u.text)u.label.textContent=u.text;c.push(u)}c.sort((u,i)=>u.y-i.y);let r=-1/0;for(let u of c){let i=u.y<n+10?u.y+11:u.y-4;if(i<r+11)i=r+11;u.labelY=i,r=i}let d=r-(o-2);if(d>0)for(let u of c)u.labelY-=d;for(let u of c)u.label.setAttribute("y",u.labelY.toFixed(1)),Re(u.label,!0),Re(u.line,!0)}function oi(e,t,o,n){return gr(e,o-2*n).map((c)=>{let r=o-n-c.share*(o-2*n);return`<line x1="0" x2="${t}" y1="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="var(--oc-border)" stroke-dasharray="2 4" opacity="0.6" /><text x="2" y="${(r<n+10?r+10:r-3).toFixed(1)}" fill="var(--oc-muted)" font-size="8.5" data-role="grid-label">${c.label}</text>`}).join("")}function zi(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let o=null;for(let n of Array.isArray(e.steps)?e.steps:[])if(!n.aborted&&n.at>=t&&n.tps>(o?.tps??0))o=n;return o}function as(e,t,o,n,c){let r=Number.isFinite(o)?$o(n-o):"",d=c?` · ${oe(c.tokens)} tok in ${Tt(c.ms)}${c.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} t/s${d}${r?` · ${r} ago`:""}`}function Br(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function ji(e){let t=e.totals??{},o=e.cost??{},n=[`**Gauge — ${tn||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${tn||e.session||"—"} |`,`| In | ${oe(t.input)} |`,`| Out | ${oe(t.output)} |`,`| Think | ${oe(t.reasoning)} |`,`| Total out | ${oe((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${oe(t.cacheRead)} |`,`| Cache hit | ${dt(t.cacheHitRate??0,2)} |`,`| TTFT | ${Tt(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${oe(t.consumed??0)} |`];if(o.rates?.name)n.push(`| Model | ${o.rates.name} |`);if(o.mode==="api"&&typeof o.total==="number")n.push(`| At list price | ${o.lowerBound?"≥ ":""}$${o.total.toFixed(4)} |`);if(o.unpriced?.length)n.push(`| No published price | ${o.unpriced.map((c)=>c.model||c.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)n.push("| Note | history is partial |");if(n.push(`| At | ${Qr()} |`),typeof o.billed?.total==="number")n.push(`| Billed | $${o.billed.total.toFixed(4)} |`);return n.join(`
`)}function Ot(e){if(!l.output.open)return;let t=l.live,o=Math.max(140,t.clientWidth||300),n=Math.max(110,t.clientHeight||112),c=8;t.setAttribute("viewBox",`0 0 ${o} ${n}`);let r=Bi(t,o,n,c),d=$e>300500&&Array.isArray(e.pointsWide)?e.pointsWide:$e>vt+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,u=Array.isArray(d)?d:[],i=gs(e),p=i-$e,h=Math.round($e/1000);l.axisFrom.textContent=h>=3600?"1 h ago":h>=120?`${Math.floor(h/60)} min ago`:`${h} s ago`;let A=so(e.recording,e.generatedAt);l.axisTo.textContent=A?"ended":"now",l.axisTo.title=A?Jr(A):"",Fo(r.prefill,e.gauge?.bands,p,i,o);let m=u.filter((b)=>b.t>=p&&b.t<=i),y=m.reduce((b,J)=>Math.max(b,J.v),0),S=e.rates??{};S.avg=Number(S.avg)||0,S.peak=Number(S.peak)||0;let X=e.rates?.main??null,C=Number(X?.avg)||0,ne=Number(X?.peak)||0,W=lo==="turn"?zi(e):null,U=W?.tps??S.peak,D=W?.at??S.peakAt;if(m.length>0&&m.every((b)=>b.v===0)&&xt===null&&Yt===null){let J=`${e.session??Je??""}|${o}|${n}|${$e}|${lo}|${Boolean(W)}|${U}|${D??""}|${S.avg}|${C}|${ne}|${X?.peakAt??""}|${Math.floor(i/1000)}`;if(J===Qo)return;Qo=J}else Qo=null;Yr=i,_s=o,ps=Math.max(1,Math.ceil(qr/$e*o));let _=[];for(let b of m){let J=_[_.length-1],ke=J===void 0?b.v:J+(b.v-J)*0.3;_.push(ke)}let se=m[m.length-1];if(se&&se.v===0&&_.length)_[_.length-1]=0;let j=0,te=null;for(let b=0;b<_.length;b+=1){if(_[b]<=j)continue;j=_[b],te=m[b].t}let Z=Math.max(U,j),re=j>U,O=re?te:D,E=re?"live peak":W?"turn peak":"total peak",k=oo(Math.max(Z,S.avg,C)),ie=(b)=>Xt(b,k),ee=(b)=>n-c-ie(b)*(n-c*2),he=k!==$r;$r=k;let G=Pi(m.map((b,J)=>({t:b.t,v:ie(_[J])})),performance.now(),Xe.matches||he),ye=(b)=>n-c-G[b].v*(n-c*2),V=(b)=>(b.t-p)/$e*o,Me=n-c,M=j>0?`${k}|${o}|${n}`:"";if(r.scale.dataset.key!==M)r.scale.dataset.key=M,r.scale.innerHTML=M?oi(k,o,n,c):"";let be=o>=220,ce=ne>0&&ne<=k?ee(ne):null,Y=Z>0?ee(Z):null,H=[{line:r["main-avg"],label:r["main-avg-label"],y:C>0?ee(C):null,text:`main avg ${Math.round(C)} t/s`},{line:r["main-peak"],label:r["main-peak-label"],y:ce,text:as("main peak",ne,be?X?.peakAt:null,i)},{line:r.avg,label:r["avg-label"],y:S.avg>0&&S.avg<=k?ee(S.avg):null,text:`total avg ${Math.round(S.avg)} t/s`},{line:r.peak,label:r["peak-label"],y:Y,text:as(E,Z,be?O:null,i)}];Ki(H,o,n,c);let Oe=null;if(xt!==null&&_.length>1){let b=0;for(let J=1;J<m.length;J+=1)if(Math.abs(V(m[J])-xt)<Math.abs(V(m[b])-xt))b=J;Oe={x:V(m[b]),y:ye(b),value:m[b].v,at:m[b].t}}if(Oe){let b=r.cross;b.setAttribute("x1",Oe.x.toFixed(1)),b.setAttribute("x2",Oe.x.toFixed(1)),b.setAttribute("y1",String(c)),b.setAttribute("y2",Me.toFixed(1)),r["cross-dot"].setAttribute("cx",Oe.x.toFixed(1)),r["cross-dot"].setAttribute("cy",Oe.y.toFixed(1)),Re(b,!0),Re(r["cross-dot"],!0)}else Re(r.cross,!1),Re(r["cross-dot"],!1);if(_.length>1){let b=G.map((Ie,mt)=>({x:V(m[mt]),y:ye(mt)})),J=Do(b),ke=b[0],xe=b[b.length-1],We=xe.x<o?o:xe.x,ht=Math.max(xe.x,o+ps),yt=ht>xe.x?`${J} L ${ht.toFixed(1)},${xe.y.toFixed(1)}`:J;r.line.setAttribute("d",yt),r.fill.setAttribute("d",`${yt} L ${ht.toFixed(1)},${Me.toFixed(1)} L ${ke.x.toFixed(1)},${Me.toFixed(1)} Z`),r.dot.setAttribute("cx",We.toFixed(1)),r.dot.setAttribute("cy",xe.y.toFixed(1)),Re(r.line,!0),Re(r.fill,!0),Re(r.dot,!0),Re(r.baseline,!1)}else if(_.length===1)r.dot.setAttribute("cx",o.toFixed(1)),r.dot.setAttribute("cy",ye(0).toFixed(1)),Re(r.dot,!0),qo(r.line),qo(r.fill),Re(r.baseline,!1);else Re(r.dot,!1),qo(r.line),qo(r.fill),Re(r.baseline,!0);let Pe=(b)=>Yt===null||b===null?1/0:Math.abs(Yt-b),Qe=Pe(ce),Ce=Pe(Y);if(Math.min(Qe,Ce)<6){let b=Qe<Ce,J=b?ne:Z,ke=b?X?.peakAt:O,xe=!b&&re?null:!b&&W?W:(e.steps??[]).find((We)=>!We.aborted&&(!b||!We.sub)&&Math.abs(We.tps-J)<0.05&&(ke==null||We.at===ke));l.peak.textContent=as(b?"main peak":E,J,ke,i,xe)}else l.peak.textContent=Oe?`${Math.round(Oe.value)} t/s · ${Math.max(0,Math.round((i-Oe.at)/1000))} s ago`:y>0?`live peak ${oe(y)} t/s`:"";if(r.scroll)r.scroll.setAttribute("transform","translate(0 0)"),fs=0}function qi(e){let t=`${Math.round(e.tps)} t/s${Number.isFinite(e.in)?` · in ${oe(e.in)}`:""} · out ${oe(e.tokens)} in ${Tt(e.ms)}`,o=Zo(e.at);if(o)t+=` · ${o}`;if(e.cost>0)t+=` · ${Jt(e.cost)}`;if(e.sub)t+=" · subagent";return t}function _t(e){let t=Array.isArray(e.steps)?e.steps:[],o=e.stepsKnown??t.length;if(l.stepsCount.textContent=`${o} step${o===1?"":"s"}`,!l.history.open)return;let n=l.stepsChart,c=Math.max(140,n.clientWidth||300),r=Math.max(86,n.clientHeight||86),d=6;n.setAttribute("viewBox",`0 0 ${c} ${r}`);let u=t.filter((E)=>E.tps&&E.tps>0&&!E.aborted).filter((E)=>!ve||E.sub===ve),i=Math.max(0,u.length-ft);ot=ot===0?u.length:Math.min(u.length,ot+i),ft=u.length;let p=Math.min(u.length,Math.max(1,Math.round(ot))),h=p>=u.length?0:p,A=Math.max(0,u.length-p);qe=Math.min(A,Math.max(0,qe));let m=u.length-Math.round(qe),y=Math.max(0,m-p),S=u.slice(y,m),X=`${ve??""}|${y}|${m}`;if(ve)l.stepsCount.title="showing one subagent's steps";else l.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":h?qe>0?`zoomed in: ${h} of ${t.length} steps drawn, ending ${Math.round(qe)} back`:`zoomed in: the last ${h} of ${t.length} steps are drawn`:o>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Ye!==null&&Ye>=S.length)Ye=null;let C=Ye;if(S.length===0){if(l.stepsAvg.textContent="",l.stepsPeak.textContent="",l.stepsAxis.hidden=!0,l.stepsHover.hidden=!0,l.stepsHover.textContent="",co=[],qt=0,jt=[],Le=null,Ye=null,e.steps===ao&&h===Wo&&X===Ko&&c===zo&&r===jo)return;ao=e.steps,Wo=h,Ko=X,zo=c,jo=r,zt=null;let E=ve?"no rated steps for this subagent yet":t.length>0||o>0?"no rated steps yet":"no finished steps yet";n.innerHTML=`<text x="${(c/2).toFixed(1)}" y="${(r/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${E}</text>`;return}l.stepsAxis.hidden=!1;let ne=S[0]?.at??e.stepsFrom;l.stepsStart.textContent=ne?`start ${Zo(ne)}`:"",l.stepsStart.title="the first step on the chart";let W=S.at(-1)?.at??null,U=qe===0;l.stepsNow.textContent=U?`now ${Zo(Date.now())}`:`last ${Zo(W)}`,l.stepsNow.title=U?"the current time":"the newest step on the chart";let D=S.reduce((E,k)=>E+k.tokens,0),Ee=S.reduce((E,k)=>E+k.ms,0),_=Ee>0?D/Ee*1000:0,se=S.reduce((E,k)=>Math.max(E,k.tps),0),j=oo(se),te=c/S.length,Z=Math.max(1,Math.min(14,te-1));if(l.stepsAvg.textContent=_>0?`steps avg ${Math.round(_)} t/s`:"",l.stepsPeak.textContent=se>0?`steps peak ${Math.round(se)} t/s`:"",C===null)l.stepsHover.hidden=!0,l.stepsHover.textContent="",l.stepsStart.hidden=!1,l.stepsNow.hidden=!1;else l.stepsHover.hidden=!1,l.stepsHover.textContent=qi(S[C]),l.stepsStart.hidden=!0,l.stepsNow.hidden=!0;co=S,qt=te;let re=e.steps===ao&&h===Wo&&X===Ko&&c===zo&&r===jo;if(re&&C===zt)return;if(re&&jt.length===S.length){let E=(ie)=>ie===C?1:0.4+0.6*(ie/Math.max(1,jt.length-1)),k=(ie)=>{let ee=jt[ie];if(!ee)return;if(ee.setAttribute("opacity",E(ie).toFixed(2)),ie===C)ee.setAttribute("data-role","step-hover");else ee.removeAttribute("data-role")};if(zt!==null)k(zt);if(C===null)Le?.remove(),Le=null;else{if(k(C),!Le)Le=document.createElementNS("http://www.w3.org/2000/svg","rect"),Le.setAttribute("y","0"),Le.setAttribute("height",String(r)),Le.setAttribute("fill","var(--oc-fg)"),Le.setAttribute("opacity","0.08"),Le.setAttribute("data-role","step-hover-col"),n.insertBefore(Le,jt[0]??null);Le.setAttribute("x",(C*te).toFixed(1)),Le.setAttribute("width",te.toFixed(1))}zt=C;return}ao=e.steps,Wo=h,Ko=X,zo=c,jo=r,zt=C;let O=[oi(j,c,r,d)];if(C!==null)O.push(`<rect x="${(C*te).toFixed(1)}" y="0" width="${te.toFixed(1)}" height="${r}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(S.forEach((E,k)=>{let ie=Math.max(1.5,Xt(E.tps,j)*(r-d*2)),ee=k*te+(te-Z)/2,he=r-d-ie,G=E.sub?"var(--oc-info)":"var(--oc-primary)",ye=k===C?1:0.4+0.6*(k/Math.max(1,S.length-1)),V=k===C?' data-role="step-hover"':"";O.push(`<rect data-bar="step" x="${ee.toFixed(1)}" y="${he.toFixed(1)}" width="${Z.toFixed(1)}" height="${ie.toFixed(1)}" rx="1.5" fill="${G}" opacity="${ye.toFixed(2)}"${V} />`)}),_>0){let E=r-d-Xt(_,j)*(r-d*2);O.push(`<line data-role="step-avg" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.75" />`)}if(se>0){let E=r-d-Xt(se,j)*(r-d*2);O.push(`<line data-role="step-peak" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7" />`)}n.innerHTML=O.join(""),jt=[...n.querySelectorAll('rect[data-bar="step"]')],Le=n.querySelector('rect[data-role="step-hover-col"]')}var Yi={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function Ji(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} t/s`:"thinking";return Yi[e.status]??""}var ut=new Map;function Qi(){let e=l.subsDetail;e.hidden=!1,e.style.maxHeight="0px",e.style.opacity="0",requestAnimationFrame(()=>{e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1"}),setTimeout(()=>{if(!nt)return;e.style.maxHeight="none"},240)}function Wr(){let e=l.subsDetail;if(e.hidden)return;e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1",requestAnimationFrame(()=>{e.style.maxHeight="0px",e.style.opacity="0"}),setTimeout(()=>{if(nt)return;e.hidden=!0,e.style.maxHeight="",e.style.opacity=""},220)}function ni(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){l.models.hidden=!0;return}l.models.hidden=!1,l.modelsMeta.textContent=`${t.length} models`;let o=[];for(let n of t){let c=g("div","model-row"),r=g("span","model-name",n.name||n.model||"model");r.title=`${n.provider}/${n.model}`;let d=g("span","model-value",`$${(n.apiValue??0).toFixed(2)}`),u=g("span","model-meta"),i=n.drift?` · drift ${(n.drift*100).toFixed(1)}%`:"";u.textContent=`${oe(n.consumed??0)} tok · billed ${Jt(n.billed??0)}${i}`,c.append(r,d,u),o.push(c)}l.modelsList.replaceChildren(...o)}function As(e,t=0){let o=Array.isArray(e)?e:[];if(!nt||o.length===0){if(!nt&&l.subsDetail.hidden)l.subsDetailList.replaceChildren(),l.subsDetailMeta.textContent="",Ut="";return}l.subsDetail.hidden=!1,l.subsDetailMeta.textContent=`${Math.max(o.length,t)} in this tree`;let n=o.map((i)=>`${i.id}:${i.steps}:${i.lastAt}:${i.cost}:${i.status}:${i.consumed}`).join("|");if(n===Ut)return;Ut=n;let c=Date.now(),r=[],d=l.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,u=null;for(let i of o){let p=g("div","sub-detail");if(p.dataset.member=i.id,ve===i.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",ve===i.id?"true":"false"),d===i.id)u=p;let h=()=>{if(ve=ve===i.id?null:i.id,ve)l.history.open=!0;if(Ut="",w)As(w.subagents?.members??[]),_t(w)};p.addEventListener("click",h),p.addEventListener("keydown",(W)=>{if(W.key!=="Enter"&&W.key!==" ")return;W.preventDefault(),h()});let A=g("div","sub-detail-head"),m=g("i","dot");m.dataset.state=os(i.status);let y=g("span","sub-detail-title",i.title||i.id||"subagent");y.title=i.title||i.id||"";let S=i.lastAt?$o(c-i.lastAt):"",X=g("span","sub-detail-when",!i.lastAt?"never":S?`${S} ago`:"just now");A.append(m,y,X);let C=g("div","sub-detail-stats"),ne=i.steps>0?` · ${i.steps} step${i.steps===1?"":"s"}`:"";C.textContent=`${oe(i.consumed??0)} tokens · ${i.cost>0?Jt(i.cost):"$0"} billed · avg ${Math.round(i.avgTps??0)} t/s · peak ${Math.round(i.peakTps??0)} t/s${ne}`,p.append(A,C),r.push(p)}l.subsDetailList.replaceChildren(...r),u?.focus()}function si(e,t,o){if(l.legend.hidden=o===0,e.length===0){let d=ut.size;for(let[u,i]of ut)Kr(u,i.node),ut.delete(u);if(l.subsMore?.parentNode)l.subsMore.remove();if(!d)l.subsBlock.hidden=!0;else setTimeout(()=>{if(ut.size===0)l.subsBlock.hidden=!0},160);return}l.subsBlock.hidden=!1,l.subsMeta.textContent=t<o?`${t} running · ${o} total`:`${t} running`;let n=e.slice(0,6),c=new Set(n.map((d)=>d.id));for(let[d,u]of ut){if(c.has(d))continue;Kr(d,u.node),ut.delete(d)}for(let d of n){let u=l.subsList.querySelector(`[data-sub="${d.id}"]`),i=ut.get(d.id);if(i&&i.node!==u)i=void 0,ut.delete(d.id);if(u&&!i)u.remove();if(!i){let p=g("div","sub-row");p.dataset.sub=d.id;let h=g("i","dot"),A=g("span","sub-title"),m=g("span","sub-rate");p.append(h,A,m),i={dot:h,node:p,rate:m,title:A},ut.set(d.id,i),p.classList.add("sub-in"),p.addEventListener("animationend",()=>p.classList.remove("sub-in"),{once:!0}),setTimeout(()=>p.classList.remove("sub-in"),220)}i.dot.dataset.state=os(d.status),i.title.textContent=d.title||"subagent",i.title.title=d.title||d.id||"",i.rate.textContent=Ji(d),l.subsList.append(i.node)}let r=t>n.length?`+${t-n.length} more`:"";if(r){if(!l.subsMore)l.subsMore=g("div","sub-more");l.subsMore.textContent=r,l.subsList.append(l.subsMore)}else if(l.subsMore?.parentNode)l.subsMore.remove()}function Kr(e,t){if(t.dataset.leaving===e)return;t.dataset.leaving=e,t.classList.add("sub-out");let o=()=>t.remove();t.addEventListener("animationend",o,{once:!0}),setTimeout(o,200)}function ri(){if(en?.dispose(),en=null,Nt)Nt.textContent=""}function on(e,t,o,n){if(en)return;en=e==="empty"?Zn(Nt,{title:o,body:n}):es(Nt,{tone:t,title:o,body:n})}function bs(e){if(!l)return;if(e.ok===!1){l.app.hidden=!0,on("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}if(ri(),l.app.hidden=!1,l.face.render(e),!Ve&&e.cost?.rates?.model)Ve=e.cost.rates.model;l.model.textContent=e.gauge?.chatModel?.name||Ve;let t=(e.live?.charsPerSecond??0)<5,o=Ho(e.stream),n=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},c=Array.isArray(n.active)?n.active:[],r=n.running??c.length,d=n.loading??0,u=n.partial??0,i=Boolean(e.historyPartial);if(l.statusLabel.textContent=o||(e.gauge?.prompt&&t?"working":Es[e.status]??Es.idle),!o&&e.turn?.active&&e.turn.startedAt){let _=$o(gs(e)-e.turn.startedAt);if(_)l.statusLabel.textContent+=` · ${_}`}Ts=!o&&e.status==="streaming"&&!t,l.tpsSub.textContent=e.status==="streaming"?t?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${n.streaming>1?`${n.streaming} subagents are`:"a subagent is"} generating · ~${oe(e.live?.charsPerSecond??0)} chars/s`:`last 3 s · ~${oe(e.live?.charsPerSecond??0)} chars/s`:e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"no generation right now";let p=Array.isArray(n.members)?n.members:[];if(ve&&!p.some((_)=>_.id===ve))ve=null;Ot(e),_t(e),l.app.removeAttribute("data-still"),si(c,r,n.count??0);let h=Math.max(p.length,n.count??0);l.subsToggle.hidden=h===0,l.subsToggle.textContent=`${h} subagent${h===1?"":"s"}`,l.subsToggle.dataset.filtered=ve?"true":"false",l.subsToggle.title=ve?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",As(p,n.count??0);let A=e.live?.lastStep,m=Number.isFinite(e.turn?.consumed)?e.turn.consumed:null,y=m===null?"":` · ${oe(m)} tok`,S=A?.sub?" · subagent":(e.subagents?.count??0)>0?" · main":"",X=typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${Jt(e.cost.lastTurn)} at list`:"",C=e.gauge?.engineTps;if(C>0||Number.isFinite(A?.tps))l.lastRate.textContent=C>0?`engine ${C.toFixed(1)} t/s`:`last ${Math.round(A.tps)} t/s`,l.lastRest.textContent=` · ${Tt(A?.ms)}${y}${S}${X}`;else l.lastRate.textContent="",l.lastRest.textContent=A?`last step ${Tt(A.ms)}${y} · too short to rate${S}${X}`:"no finished step yet";if(no(Ss,e),e.gauge?.prompt&&t)l.tpsSub.textContent="reading the prompt · no output streaming";else if(o)l.tpsSub.textContent="live rate unavailable";l.sessionCount.textContent=`${oe(e.totals?.consumed)} tokens`,l.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${je(e.cost.billed.total)} billed`:"",ei(e),ni(e.cost),sn(e);let ne=e.totals??{},U=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":ne.source==="history"?"from history":"";l.source.textContent=U;let D=e.recording??null,Ee=!Array.isArray(e.points)||e.points.length===0;l.foot.textContent=e.error?`cannot read history: ${e.error}`:D?.error?`unable to save graph: ${D.error}`:d>0?`reading ${d} subagent histor${d===1?"y":"ies"}`:u>0?`${u} subagent histor${u===1?"y is":"ies are"} partial`:i?"history is partial":D?.state==="unrecorded"&&e.status==="idle"&&Ee?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function Zi(e){l.app.hidden=!0;let t=e instanceof v?e.code:"",o=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){on("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${o}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}on("banner","error","Gauge could not read the session",o)}var nn=0,Rt=0;function ii(){if(Rt+=1,Jo=!1,Yo)clearTimeout(Yo);Yo=null}function ea(){if(ii(),!Je)return;let e=Rt,t=async()=>{if(e!==Rt)return;if(await ai(),e!==Rt||!Je)return;let n=w&&(w.status==="streaming"||w.status==="tool")?wr:1000,c=nn>0?Math.min(5000,wr*2**Math.min(4,nn)):n;Yo=setTimeout(()=>void t(),c)};t()}async function ai(){if(!Je||Jo||document.hidden)return;let e=Je,t=Rt;Jo=!0;try{let o=await Et.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(us),model:zr}});if(t!==Rt)return;let n=JSON.parse(o.body);if(Array.isArray(n.steps))ds=n.steps,us=n.stepsSeq;else n.steps=ds;n.points=Vt(n),n.pointsWide=n.seriesWide?Vt(n,"seriesWide"):null,n.pointsLong=n.seriesLong?Vt(n,"seriesLong"):null,w=n,jr=performance.now(),nn=0,bs(n)}catch(o){if(t!==Rt)return;nn+=1,Zi(o)}finally{if(t===Rt)Jo=!1}}Et.onReady((e)=>{if(Vn(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",!cs){cs=!0,l=Di(),Ss=Go(l.grid),l.output.addEventListener("toggle",()=>{if(w)Ot(w)}),l.history.addEventListener("toggle",()=>{if(w)_t(w)});let t=new ResizeObserver(()=>{if(w)Ot(w),_t(w)});t.observe(l.live),t.observe(l.stepsChart),l.live.addEventListener("pointermove",(r)=>{let d=l.live.getScreenCTM();if(!d)return;let u=new DOMPoint(r.clientX,r.clientY).matrixTransform(d.inverse());if(xt=u.x,Yt=u.y,w)Ot(w)}),l.live.addEventListener("pointerleave",()=>{if(xt=null,Yt=null,w)Ot(w)}),l.live.addEventListener("wheel",(r)=>{if(!w)return;r.preventDefault(),Xo=!0;let d=r.deltaY>0?Ur:1/Ur;pt=Math.min($i,Math.max(vt,pt*d)),ss=performance.now()+wt()},{passive:!1}),l.live.addEventListener("pointerenter",()=>{Xo=!0}),l.live.addEventListener("pointerleave",()=>{Xo=!1,ss=performance.now()+wt()}),l.stepsChart.addEventListener("wheel",(r)=>{if(!w)return;r.preventDefault(),Vo=!0;let d=Math.min(Lr,ft||Lr),u=At>0?At:ft||d,i=r.deltaY<0?Math.max(d,u*0.8):Math.min(ft||d,u*1.25);At=i>=(ft||d)-0.5?0:i,Bo=performance.now()+wt()},{passive:!1}),l.stepsChart.addEventListener("pointerenter",()=>{Vo=!0}),l.stepsChart.addEventListener("pointerleave",()=>{Vo=!1,Bo=performance.now()+wt()}),l.subsDetail.addEventListener("focusin",()=>{rs=performance.now()+wt()}),l.subsToggle.addEventListener("click",()=>{if(nt=!nt,Ut="",rs=performance.now()+wt(),w)As(w.subagents?.members??[]);if(nt)Qi();else Wr()}),l.footCopy.addEventListener("click",async()=>{if(!w)return;let r=ji(w);try{if(typeof Et.writeClipboard==="function")await Et.writeClipboard(r);else await navigator.clipboard.writeText(r);Br(l.footCopy,"copied")}catch(d){l.footCopy.title=String(d?.message??d),Br(l.footCopy,"copy failed")}}),l.budgetChip.setAttribute("aria-expanded","false"),Et.storage.get(hs).then((r)=>{if(fe=Xi(r),po=!0,l.budgetChip.disabled=!1,w)bs(w);else sn(null)}).catch((r)=>{l.budgetChip.title=`budget unavailable: ${r?.message??r}`,console.warn("gauge: could not read the budget",r)}),l.budgetChip.addEventListener("click",()=>{if(l.budgetForm.hidden)Vi();else ti()}),l.footCeiling.addEventListener("click",()=>{if(lo=lo==="session"?"turn":"session",l.footCeiling.textContent=lo==="turn"?"turn peak":"tree peak",w)Ot(w)}),l.stepsChart.addEventListener("pointermove",(r)=>{if(co.length===0||!(qt>0))return;let d=r.clientX-l.stepsChart.getBoundingClientRect().left,u=Math.min(co.length-1,Math.max(0,Math.floor(d/qt)));if(u===Ye)return;if(Ye=u,w)_t(w)}),l.stepsChart.addEventListener("pointerleave",()=>{if(Ye===null)return;if(Ye=null,w)_t(w)}),l.stepsChart.addEventListener("pointerdown",(r)=>{if(!w||co.length===0||!(qt>0))return;bt={pan:qe,x:r.clientX,slot:qt},l.stepsChart.setPointerCapture?.(r.pointerId)}),l.stepsChart.addEventListener("pointermove",(r)=>{if(!bt)return;r.preventDefault();let d=(r.clientX-bt.x)/bt.slot;qe=Math.max(0,bt.pan+d),Ye=null,_t(w)});let o=()=>{if(!bt)return;bt=null,Bo=performance.now()+wt()};l.stepsChart.addEventListener("pointerup",o),l.stepsChart.addEventListener("pointercancel",o);let n=0,c=(r)=>{requestAnimationFrame(c);let d=n?Math.min(200,r-n):16;if(n=r,l&&!document.hidden){let u=performance.now();if(!Xo&&pt!==vt&&u>ss)pt=vt;let i=$e!==pt;if(i){let A=Xe.matches?1:1-Math.exp(-d/Nr);if($e+=(pt-$e)*A,Math.abs(pt-$e)<40)$e=pt}let p=Ts||i||xt!==null;if(w&&l.output.open&&(!Xe.matches||i)&&br(p,Pr,u,qr))Pr=u,Ot(w);if(!Xe.matches&&w&&l.output.open&&uo?.scroll){let A=gs(w)-Yr,m=_s>0?A/$e*_s:0,y=Math.round(Math.max(0,Math.min(ps,m))*100)/100;if(y!==fs)fs=y,uo.scroll.setAttribute("transform",`translate(${(-y).toFixed(2)} 0)`)}if(nt&&!l.subsDetail.matches(":hover")&&!l.subsDetail.contains(document.activeElement)&&u>rs)nt=!1,Ut="",Wr();if(!Vo&&(At!==0||qe>0)&&u>Bo)At=0,qe=0;let h=At>0?At:ft;if(ft>0&&Math.abs(ot-h)>0.5){let A=Xe.matches?1:1-Math.exp(-d/Nr);if(ot+=(h-ot)*A,Math.abs(ot-h)<0.5)ot=h;if(w)_t(w)}}};if(requestAnimationFrame(c),l.footClock){let r=Intl.DateTimeFormat().resolvedOptions().timeZone;l.footClock.title=r?`your time · ${r}`:"your time";let d=()=>{if(l&&!document.hidden)l.footClock.textContent=Qr()};d(),setInterval(d,1000)}}l.face.configure(e)});Et.onSession((e)=>{if(!cs)return;let t=e?.model;zr=typeof t==="string"?t:"",tn=typeof e?.title==="string"?e.title:"",Ve=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let o=e?.id??null;if(o===Je&&(o||Nt.childNodes.length))return;l.face.reset(),l.app.setAttribute("data-still","");for(let n of l.app.querySelectorAll(".rail-section"))n.open=Boolean(o)&&n.hasAttribute("data-default-open");if(l.model.textContent=Ve,l.model.title=tn,Ts=!1,l.lastRate.textContent="",l.lastRest.textContent="no finished step yet",ds=[],us=-1,$e=vt,pt=vt,At=0,ot=0,ft=0,qe=0,bt=null,ve=null,nt=!1,Ut="",l.subsDetail.hidden=!0,l.subsDetail.style.maxHeight="",l.subsDetail.style.opacity="",l.subsDetailList.replaceChildren(),l.subsDetailMeta.textContent="",l.subsToggle.hidden=!0,ao=null,Qo=null,Ye=null,xt=null,Yt=null,Je=o,w=null,ri(),no(Ss,{}),l.sessionCount.textContent="",l.costSummary.textContent="",ei({}),ni({}),po=!0,sn(null),l.statusLabel.textContent=Es.idle,l.tpsSub.textContent="no generation right now",si([],0,0),_t({steps:[],stepsKnown:0}),Ot({points:[],rates:{avg:0,peak:0}}),l.source.textContent="",l.foot.textContent="",!Je){l.app.style.display="none",ii(),on("empty","neutral","No session open","Open a chat and this panel follows it.");return}l.app.style.display="",ea()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)ai()});})();
