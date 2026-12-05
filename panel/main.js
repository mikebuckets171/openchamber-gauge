(()=>{var N="openchamber.sdk",L=1;var pn=`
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
`;function _n(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(n)=>{let c=n.target===e?t:n.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let s=o.get(c);if(s!==void 0)clearTimeout(s);o.set(c,setTimeout(()=>{o.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var fi=`(${_n.toString()})(document);`;var fn=128,En=65536;var fo=128;var Eo=65536;var hn=8000,mn=192000,Sn=120000;var Ms=(e)=>{let t=[],o=0,n=0;return{push:(c)=>{t.push(c),n+=c.length;while(n-o>e&&t.length>1){let s=t.shift();n-=s?.length??0,o=0}},pull:(c)=>{let s=0;while(s<c.length&&t.length>0){let l=t[0],d=Math.min(c.length-s,l.length-o);if(c.set(l.subarray(o,o+d),s),s+=d,o+=d,o>=l.length)t.shift(),n-=l.length,o=0}c.fill(0,s)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var Us=/^[a-z][a-z0-9-]{0,39}$/;var Cs=(e)=>Object(e)===e&&!Array.isArray(e),Tn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Is=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ws=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ns=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!Cs(o)||!Us.test(o.id)||!Is(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!Tn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!Tn(o,["kind","id","label","value","options","disabled"]))return!1;if(!ws(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let c of o.options){if(!Cs(c)||!Tn(c,["value","label"])||!ws(c.value)||!Is(c.label)||n.has(c.value))return!1;n.add(c.value)}if(!n.has(o.value))return!1}return!0};var Ls=["{id}","{segment}","{segments+}"];var ba=new Set(Ls);var $s=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ya=new Set($s);var ho=20000000,mo=256;var gn=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Ps=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Ds=/^[A-Za-z0-9_-]{1,80}$/;var Gs=["left","right","top","bottom"];var Hs=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of n)if(!Hs(c,t+1,o))return!1;return!0},An=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(An);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(An)}return String(e)===e||Number.isFinite(e)},bn=(e)=>{try{if(String(e.id)!==e.id||!Ds.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Gs.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Hs(e.data)||!An(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Xs=/^[0-9a-f]{7,64}$/i,Fs=(e)=>Xs.test(e),On=255,Vs=(e,t,o)=>({openSurface:(n,c)=>e({channel:N,v:L,type:"open-surface",id:t(),payload:c===void 0?{surfaceId:n}:{surfaceId:n,options:c}}),openCommit:(n)=>Fs(n)?e({channel:N,v:L,type:"open-commit",id:t(),payload:{sha:n}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let c=n.trim();if(!c||c.length>On)return o(`Base must contain 1 to ${On} characters.`);return e({channel:N,v:L,type:"open-walkthrough",id:t(),payload:{base:c}})}});var Rn=2000;var Ks=["file","directory","other","missing"],vn=(e)=>Boolean(e&&"sessionId"in e),yn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var So=500,To=32000,Ws=16000,zs=128,js=200,go=2000,qs=16000,Ys=80,Js=200,Qs=16000;var Zs=2000;var kn=20000,Ao=1024,bo=2000000;var Oo=64000,xo=8000,Mn=4000;var Cn=960000;var er=999,tr=1e4,eo=500,or=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],nr=["stopped","starting","ready","failed"],xi=new Set(or),sr=(e)=>xi.has(e),rr=(e)=>e&&sr(e)?e:"HOST_REJECTED",Gt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Gt);if(Object(e)===e)return Object.values(e).every(Gt);return!1},ir=(e)=>Gt(e)&&JSON.stringify(e).length<=Qs,Bs=(e)=>e?.trim().slice(0,Js)??"",Mt=(e)=>{let t=e.id.trim().slice(0,zs),o=e.title.trim().slice(0,js),n=e.url.trim().slice(0,go),c=e.text?.trim().slice(0,qs),s=e.author?.trim().slice(0,Ys),l=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:l};if(c)d.text=c;if(s)d.author=s;if(l==="pull"){let i=Bs(e.branches?.head),p=Bs(e.branches?.base);if(i&&p)d.branches={head:i,base:p}}if(ir(e.data))d.data=e.data;return d},In=(e)=>{let t=Mt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},wn=(e)=>{let t={text:e.text.trim().slice(0,Ws)};if(e.send)t.send=!0;return t},Un=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(er,Math.max(0,Math.round(e)))},Nn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(tr,Math.max(0,Math.ceil(e)))};var Ht=(e)=>e.length>0&&e.length<=Ao&&!e.includes("\x00")&&!e.includes("\\");var Ro=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Zs)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},Ri=new Set(nr),Ln=(e)=>Boolean(e&&"status"in e&&Ri.has(String(e.status))&&!("body"in e)),vo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),$n=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Pn=(e)=>Boolean(e&&"written"in e&&e.written===!0),Dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),vi=new Set(Ks),Gn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&vi.has(String(e.kind))&&Number.isFinite(e.size)),Hn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),yi=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ki=(e)=>Object(e)===e?e:null,xn=(e)=>String(e)===e&&e.length>0,Mi=(e)=>{if(!xn(e.id))return null;if(e.ok===!0){let t={channel:N,v:L,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&xn(e.error))return{channel:N,v:L,type:"result",id:e.id,ok:!1,error:e.error,code:rr(xn(e.code)?e.code:void 0)};return null},Xn=(e)=>{let t=ki(e);if(!t||t.channel!==N||t.v!==L)return null;if(t.type==="result")return Mi(t);if(!yi.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ar=(e,t,o,n)=>{let c={channel:N,v:L},s=(d)=>d!==void 0&&(!d.trim()||d.length>1024),l=()=>o("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(s(d.sessionId))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return l();return e({...c,type:"session-link",id:t(),payload:{...Mt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:i})=>{if(s(i))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return l();let p=d.trim().slice(0,go);if(!p)return o("BAD_PATH","A link URL is required.");return e({...c,type:"session-unlink",id:t(),payload:{url:p,sessionId:i}})}}};var lr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let o=String(t.mime),n=String(t.dataUrl),c=t.background===null?null:String(t.background);return o===t.mime&&o.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(c===null||c===t.background)}if(t.kind==="symbol"){let o=String(t.symbol),n=t.color===null?null:String(t.color);return o===t.symbol&&o.length>0&&(n===null||n===t.color)}return!1};var cr=(e,t,o,n)=>{let c={channel:N,v:L},s=async(l)=>{if(l.kind!=="projects")o(l.projectId);let d=await e({...c,type:"workspace-read",id:t(),payload:l});if(!d||!("kind"in d)||!("state"in d)||d.kind!==l.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let l=await s({kind:"projects"});if(l.kind!=="projects")return n("Expected projects.");return l},getProjectIcon:async(l)=>{o(l);let d=await e({...c,type:"project-icon",id:t(),payload:{projectId:l}});if(!lr(d))return n("Host did not return a project icon.");return d},listWorktrees:async(l)=>{let d=await s({kind:"worktrees",projectId:l});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(l)=>{let d=await s({kind:"sessions",projectId:l});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var dr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ci=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class y extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var ur=()=>Promise.reject(new y("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),yo=()=>Promise.reject(new y("BAD_PATH",`File path must be 1 to ${Ao} characters without NUL or backslash.`)),ko=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new y("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},I=(e)=>(e.value+=1,`oc-${e.value}`),Fn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new y("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((r)=>r===t.parent),n=e.requestTimeoutMs??kn,c=new Set,s=new Set,l=new Set,d=new Set,i=new Set,p=new Set,h=new Set,A=new Set,m=new Set,v=new Set,S=new Set,X=new Set,C=[],ne=null,K=null,U=new Set,D=new Set,Ee=null,f=null,se=!1,j=new Map,te=new Map,Q=new Map,re=!1,R={value:0},E=null,k=null,ie=!1,Z=!1,he=null,G=null,ye=(r)=>{if(!r)return null;return{sessionId:r.id,phase:r.busy?"started":"completed"}},V=(r)=>{t.parent.postMessage(r,"*")},Ce=()=>{if(re||t.parent===t||X.size===0||E?.features?.lateGenerateResults!==!0)return;V({channel:N,v:L,type:"generate-late-listen"})},M=(r,u)=>{for(let b of r)try{b(u)}catch(x){console.error(x)}},be=(r)=>{if(!(r instanceof MessageEvent))return;if(!o(r.source))return;let u=Xn(r.data);if(!u)return;if(u.type==="workspace"){let x=te.get(u.payload.subscriptionId);if(x)M([x],u.payload.snapshot);return}if(u.type==="shells"){let x=Q.get(u.payload.subscriptionId);if(x)M([x],u.payload.snapshot);return}if(u.type==="microphone-audio"){G?.queue.push(u.payload.samples);return}if(u.type==="microphone-ended"){let x=G;if(!x)return;G=null,x.release(),M(x.endedListeners,u.payload.reason);return}if(u.type==="ready"){if(E=u.payload,k=ye(u.payload.session),M(c,u.payload),M(s,u.payload.directory),M(l,u.payload.session),k)M(d,k);if(M(i,u.payload.connection),M(p,u.payload.settings),M(h,u.payload.item),u.payload.block)M(A,u.payload.block);Ce();return}if(u.type==="service-event"){M(m,u.payload);return}if(u.type==="generate-late"){if(X.size===0)C.push(u.payload);else M(X,u.payload);return}if(u.type==="directory"){if(E)E={...E,directory:u.payload.directory};M(s,u.payload.directory);return}if(u.type==="session"){if(E)E={...E,session:u.payload.session};if(!u.payload.session)k=null;else if(k?.sessionId!==u.payload.session.id)k=ye(u.payload.session);M(l,u.payload.session);return}if(u.type==="session-lifecycle"){k=u.payload,M(d,u.payload);return}if(u.type==="connection"){if(E)E={...E,connection:u.payload.connection};M(i,u.payload.connection);return}if(u.type==="settings"){if(E)E={...E,settings:u.payload.settings};M(p,u.payload.settings);return}if(u.type==="item"){if(E)E={...E,item:u.payload.item};M(h,u.payload.item);let x=r.ports[0];x?.postMessage(null),x?.close();return}if(u.type==="status-control-event"){M(v,u.payload);return}if(u.type==="popover-closed"){M(S,u.payload);return}if(u.type==="action"){let x=(z)=>{if(!re)V({channel:N,v:L,type:"action-result",id:u.id,payload:z})},W=K;if(!W){x({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>W(u.payload)).then(()=>x({ok:!0}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();x({ok:!1,error:(ae||"Action failed.").slice(0,eo)})});return}if(u.type==="file-open"){let x=u.payload;if(f&&Ps(f,x))return;f=x,M(U,u.payload);return}if(u.type==="file-saved"){M(D,u.payload.version);return}if(u.type==="file-snapshot"){let x=(ae)=>{if(!re)V({channel:N,v:L,type:"file-snapshot-result",id:u.id,payload:ae})},W=(ae)=>x({error:(ae.trim()||"Could not read the edited file.").slice(0,eo)}),z=Ee;if(!z){W("This extension does not edit files.");return}Promise.resolve().then(()=>z(u.payload.purpose)).then((ae)=>{if(gn(ae)>ho){W(`The file is over ${ho} ${"bytes"in ae?"bytes":"characters"}.`);return}if(ae.version.length>mo){W(`The snapshot version is over ${mo} characters.`);return}x({snapshot:"bytes"in ae?{bytes:ae.bytes,version:ae.version}:{content:ae.content,version:ae.version}})},(ae)=>W(ae instanceof Error?ae.message:String(ae)));return}if(u.type==="resolve"){let x=(z)=>{V({channel:N,v:L,type:"resolve-result",id:u.id,payload:z})},W=ne;if(!W){x({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>W(u.payload)).then((z)=>x({item:z?Mt(z):null}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();x({error:(ae||"Command failed.").slice(0,eo)})});return}let b=j.get(u.id);if(!b)return;if(clearTimeout(b.timer),j.delete(u.id),u.ok){b.resolve(u.payload);return}b.reject(new y(u.code,u.error))};t.addEventListener("message",be),V({channel:N,v:L,type:"hello"});let ce=(r,u=n)=>{if(re||t.parent===t)return Promise.reject(new y("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((b,x)=>{let W=setTimeout(()=>{j.delete(r.id),x(new y("HOST_TIMEOUT","Host did not answer in time."))},u);j.set(r.id,{resolve:b,reject:x,timer:W}),V(r)})},ee=(r)=>ce(r).then(()=>{return}),F={channel:N,v:L},Oe=(r)=>{if(!re&&t.parent!==t)V(r)},Pe=()=>Oe({...F,type:"file-save"}),Qe=()=>{if(!re&&t.parent!==t)V({...F,type:"microphone-close",id:I(R)})},Ie=async()=>{if(G)throw new y("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new y("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!=="function")throw new y("UNSUPPORTED","This frame has no Web Audio.");let u=new r;if(u.sampleRate<hn||u.sampleRate>mn)throw u.close().catch(()=>{return}),new y("UNSUPPORTED",`Audio at ${u.sampleRate} Hz is not supported.`);let b=u.state==="suspended"?u.resume().catch(()=>{return}):void 0,x=Ms(Math.round(u.sampleRate/4)),W=u.createScriptProcessor(1024,1,1);W.onaudioprocess=(Me)=>x.pull(Me.outputBuffer.getChannelData(0));let z=u.createMediaStreamDestination();W.connect(z);let ae=new Set,mt={queue:x,endedListeners:ae,release:()=>{W.onaudioprocess=null,W.disconnect(),x.clear();for(let Me of z.stream.getTracks())Me.stop();u.close().catch(()=>{return})}};G=mt;try{let Me=await ce({...F,type:"microphone-open",id:I(R),payload:{sampleRate:u.sampleRate}},Sn);if(!Me||!("opened"in Me)||Me.opened!==!0)throw new y("HOST_REJECTED","Host did not open the microphone.");if(await b,G!==mt)throw new y("DISCONNECTED","The microphone closed while it was opening.")}catch(Me){if(G===mt)G=null;throw mt.release(),Qe(),Me}return{stream:z.stream,close:()=>{if(G!==mt)return;G=null,mt.release(),Qe()},onEnded:(Me)=>(ae.add(Me),()=>{ae.delete(Me)})}},O=(r)=>{if(!dr(r)||!Ci(r))return;r.preventDefault(),Pe()},Y=(r)=>{if(!dr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;r.preventDefault(),po(E.popover.id,"escape").catch(()=>{return})},ke=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let u=ie||Z;if(he===u)return;he=u,_o(r.id,u).catch(()=>{return})},xe=()=>{if(E?.surface!=="popover"||ie)return;ie=!0,ke()},Ke=(r)=>{if(E?.surface!=="popover"||r.relatedTarget!==null||!ie)return;ie=!1,ke()},Et=()=>{if(E?.surface!=="popover"||Z)return;Z=!0,ke()},yt=()=>{if(E?.surface!=="popover"||!Z)return;Z=!1,ke()},we=(r,u=1024)=>{if(!r.trim()||r.length>u)throw new y("HOST_REJECTED",`Identity must contain 1 to ${u} characters.`)},ht=async(r,u)=>{if(r.kind!=="projects")we(r.projectId);let b=I(R);te.set(b,u);try{await ee({...F,type:"workspace-subscribe",id:I(R),payload:{subscriptionId:b,query:r}})}catch(x){if(te.delete(b),!re)V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:b}});throw x}return()=>{if(!te.delete(b)||re)return;V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:b}})}},rn=async(r,u)=>{if(r.kind==="session")we(r.sessionId);if(r.kind==="project")we(r.projectId);let b=I(R);Q.set(b,u);try{await ee({...F,type:"shells-subscribe",id:I(R),payload:{subscriptionId:b,scope:r}})}catch(x){if(Q.delete(b),!re)V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:b}});throw x}return()=>{if(!Q.delete(b)||re)return;V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:b}})}},$t=async(r)=>{if("key"in r&&(r.key.length===0||r.key.length>fn))throw new y("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Gt(r.value))throw new y("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>En)throw new y("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new y("UNSUPPORTED","This host does not support device storage.");let u=await ce({...F,type:"storage",id:I(R),payload:r});if(!u||!("storage"in u)||u.op!==r.op)throw new y("HOST_REJECTED","Host did not return storage data.");return u},po=(r,u)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):ee({...F,type:"popover-close",id:I(R),payload:u?{id:r,reason:u}:{id:r}}),_o=(r,u)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):ee({...F,type:"popover-anchor",id:I(R),payload:{id:r,active:u}});return t.addEventListener("keydown",Y,!0),t.addEventListener("pointerover",xe),t.addEventListener("pointermove",xe),t.addEventListener("pointerout",Ke),t.addEventListener("focus",Et),t.addEventListener("blur",yt),{onAction:(r)=>(K=r,()=>{if(K===r)K=null}),...cr(ce,()=>I(R),we,(r)=>Promise.reject(new y("HOST_REJECTED",r))),onProjects:(r)=>ht({kind:"projects"},(u)=>{if(u.kind==="projects")r(u)}),onWorktrees:(r,u)=>ht({kind:"worktrees",projectId:r},(b)=>{if(b.kind==="worktrees")u(b)}),onSessions:(r,u)=>ht({kind:"sessions",projectId:r},(b)=>{if(b.kind==="sessions")u(b)}),onRunningShells:(r,u)=>rn(r,u),readShellOutput:async(r,u)=>{we(r,fo);let b=u?.cursor;if(b!==void 0&&(!Number.isInteger(b)||b<0))throw new y("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let x=u?.tailBytes;if(x!==void 0&&(!Number.isInteger(x)||x<1||x>Eo))throw new y("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Eo}.`);let z=await ce({...F,type:"shell-output",id:I(R),payload:{shellId:r,cursor:b,tailBytes:x}});if(!z||typeof z.output!=="string"||!Number.isFinite(z.cursor))throw new y("HOST_REJECTED","Host did not return shell output.");return z},stopShell:async(r)=>{if(we(r,fo),(await ce({...F,type:"shell-stop",id:I(R),payload:{shellId:r}}))?.stopped!==!0)throw new y("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(r,u)=>{we(r),await ee({...F,type:"open-session",id:I(R),payload:{sessionId:r,messageId:u?.messageId}})},storage:{get:async(r,u)=>{let b=ko(u),x={op:"get",key:r};if(b)x.scope=b;let W=await $t(x);return W.op==="get"&&W.found?W.value:void 0},set:async(r,u,b)=>{let x=ko(b),W={op:"set",key:r,value:u};if(x)W.scope=x;await $t(W)},delete:async(r,u)=>{let b=ko(u),x={op:"delete",key:r};if(b)x.scope=b;await $t(x)},keys:async(r)=>{let u=ko(r),b={op:"keys"};if(u)b.scope=u;let x=await $t(b);if(x.op!=="keys")throw new y("HOST_REJECTED","Expected storage keys.");return x.keys}},onReady:(r)=>{if(c.add(r),E)r(E);return()=>{c.delete(r)}},onDirectory:(r)=>{if(s.add(r),E)r(E.directory);return()=>{s.delete(r)}},onSession:(r)=>{if(l.add(r),E)r(E.session);return()=>{l.delete(r)}},onSessionLifecycle:(r)=>{if(d.add(r),k)r(k);return()=>{d.delete(r)}},onConnection:(r)=>{if(i.add(r),E)r(E.connection);return()=>{i.delete(r)}},onSettings:(r)=>{if(p.add(r),E)r(E.settings);return()=>{p.delete(r)}},onItem:(r)=>{if(h.add(r),E)r(E.item);return()=>{h.delete(r)}},onBlock:(r)=>{if(A.add(r),E?.block)r(E.block);return()=>{A.delete(r)}},onServiceEvent:(r)=>(m.add(r),()=>{m.delete(r)}),onStatusControl:(r)=>(v.add(r),()=>{v.delete(r)}),onPopoverClosed:(r)=>(S.add(r),()=>{S.delete(r)}),setStatusControls:(r)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support status controls."));if(!Ns(r))return Promise.reject(new y("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ee({...F,type:"status-controls",id:I(R),payload:{controls:r}})},openPopover:(r)=>{if(E?.features?.popovers!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support popovers."));if(!bn(r))return Promise.reject(new y("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ee({...F,type:"popover-open",id:I(R),payload:r})},closePopover:po,setPopoverAnchorActive:_o,onResolve:(r)=>(ne=r,()=>{if(ne===r)ne=null}),toast:(r)=>{let u=r.message.trim();if(!u||u.length>So)return Promise.reject(new y("HOST_REJECTED",`Toast message must contain 1 to ${So} characters.`));if(r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>To))return Promise.reject(new y("HOST_REJECTED",`Toast copy text must contain 1 to ${To} characters.`));return ee({channel:N,v:L,type:"toast",id:I(R),payload:{...r,message:u}})},openUrl:(r)=>ee({channel:N,v:L,type:"open-url",id:I(R),payload:{url:r}}),...Vs(ee,()=>I(R),(r)=>Promise.reject(new y("HOST_REJECTED",r))),answerBlock:(r)=>ee({channel:N,v:L,type:"block-answer",id:I(R),payload:{text:r.trim().slice(0,Rn)}}),writeClipboard:(r)=>ee({channel:N,v:L,type:"clipboard-write",id:I(R),payload:{text:r}}),compose:(r)=>ee({channel:N,v:L,type:"compose",id:I(R),payload:r}),attach:(r)=>ee({channel:N,v:L,type:"attach",id:I(R),payload:Mt(r)}),startSession:async(r)=>{if(r.projectId!==void 0)we(r.projectId);let u=r.worktree;if(u&&u!==!0)if(u.kind==="existing")we(u.directory);else{if(u.name!==void 0)we(u.name,200);if(u.baseBranch!==void 0)we(u.baseBranch,200)}let b=await ce({channel:N,v:L,type:"start-session",id:I(R),payload:In(r)},e.requestTimeoutMs??180000);if(!vn(b))throw new y("HOST_REJECTED","Host did not return a session.");return b},prompt:(r)=>ce({channel:N,v:L,type:"prompt",id:I(R),payload:wn(r)}).then((u)=>{if(!yn(u))throw new y("HOST_REJECTED","Host did not return a prompt result.");return u}),...ar(ee,()=>I(R),(r,u)=>Promise.reject(new y(r,u)),()=>E?.features?.sessionLinks===!0),close:()=>ee({channel:N,v:L,type:"close",id:I(R)}),oauthStart:()=>ee({channel:N,v:L,type:"oauth-start",id:I(R)}),oauthDisconnect:()=>ee({channel:N,v:L,type:"oauth-disconnect",id:I(R)}),request:(r)=>(Ro(r.path)?ce({channel:N,v:L,type:"request",id:I(R),payload:r}):ur()).then((u)=>{if(!vo(u))throw new y("HOST_REJECTED","Host request result was empty.");return u}),serviceRequest:(r)=>(Ro(r.path)?ce({channel:N,v:L,type:"service-request",id:I(R),payload:r}):ur()).then((u)=>{if(!vo(u))throw new y("HOST_REJECTED","Host service request result was empty.");return u}),serviceStatus:()=>ce({channel:N,v:L,type:"service-status",id:I(R)}).then((r)=>{if(!Ln(r))throw new y("HOST_REJECTED","Host did not return service status.");return r}),readFile:(r)=>(Ht(r)?ce({channel:N,v:L,type:"file-read",id:I(R),payload:{path:r}}):yo()).then((u)=>{if(!$n(u))throw new y("HOST_REJECTED","Host did not return file content.");return u}),writeFile:(r,u)=>{if(!Ht(r))return yo();if(u.length>bo)return Promise.reject(new y("FILE_TOO_LARGE",`Content is over ${bo} characters.`));return ce({channel:N,v:L,type:"file-write",id:I(R),payload:{path:r,content:u}}).then((b)=>{if(!Pn(b))throw new y("HOST_REJECTED","Host did not confirm the write.");return b})},listDir:(r)=>(Ht(r)?ce({channel:N,v:L,type:"file-list",id:I(R),payload:{path:r}}):yo()).then((u)=>{if(!Dn(u))throw new y("HOST_REJECTED","Host did not return directory entries.");return u}),stat:(r)=>(Ht(r)?ce({channel:N,v:L,type:"file-stat",id:I(R),payload:{path:r}}):yo()).then((u)=>{if(!Gn(u))throw new y("HOST_REJECTED","Host did not return file status.");return u}),generate:(r)=>{let u=r.prompt.trim(),b=r.system?.trim();if(u.length===0||u.length>Oo)return Promise.reject(new y("HOST_REJECTED",`Prompt must be 1 to ${Oo} characters.`));if(b!==void 0&&(b.length===0||b.length>xo))return Promise.reject(new y("HOST_REJECTED",`System prompt must be 1 to ${xo} characters.`));let x=r.maxOutputTokens===void 0?void 0:Math.min(Mn,Math.max(1,Math.floor(r.maxOutputTokens)));if(x!==void 0&&!Number.isFinite(x))return Promise.reject(new y("HOST_REJECTED","maxOutputTokens must be a number."));let W={prompt:u};if(b!==void 0)W.system=b;if(x!==void 0)W.maxOutputTokens=x;return ce({channel:N,v:L,type:"generate",id:I(R),payload:W},e.requestTimeoutMs??Cn).then((z)=>{if(!Hn(z))throw new y("HOST_REJECTED","Host did not return generated text.");return z})},onLateGenerateResult:(r)=>{X.add(r);for(let u of C.splice(0))M([r],u);return Ce(),()=>{X.delete(r)}},openMicrophone:Ie,setBadge:(r)=>ee({channel:N,v:L,type:"badge",id:I(R),payload:{count:Un(r)}}),setHeight:(r)=>ee({channel:N,v:L,type:"resize",id:I(R),payload:{height:Nn(r)}}),onFileOpen:(r)=>{if(U.add(r),!se)se=!0,t.addEventListener("keydown",O,!0);if(f)r(f);return()=>{U.delete(r)}},onFileSnapshot:(r)=>(Ee=r,()=>{if(Ee===r)Ee=null}),onFileSaved:(r)=>(D.add(r),()=>{D.delete(r)}),reportFileChange:(r)=>Oe({...F,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:Pe,reportFileUnsupported:()=>Oe({...F,type:"file-unsupported"}),dispose:()=>{for(let r of te.keys())V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:r}});te.clear();for(let r of Q.keys())V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:r}});if(Q.clear(),G)Qe(),G.release(),G=null;if(re=!0,ne=null,K=null,Ee=null,U.clear(),D.clear(),se)t.removeEventListener("keydown",O,!0);t.removeEventListener("message",be),t.removeEventListener("keydown",Y,!0),t.removeEventListener("pointerover",xe),t.removeEventListener("pointermove",xe),t.removeEventListener("pointerout",Ke),t.removeEventListener("focus",Et),t.removeEventListener("blur",yt);for(let r of j.values())clearTimeout(r.timer),r.reject(new y("HOST_UNAVAILABLE","Host client was disposed."));j.clear(),c.clear(),s.clear(),l.clear(),d.clear(),i.clear(),p.clear(),h.clear(),A.clear(),m.clear(),v.clear(),S.clear(),X.clear(),C.length=0}}};var pr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ol=new Set(pr);var _r=["none","agent","user"];var sl=new Set(_r);var Ii=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],wi=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Ii)t.style.setProperty(o,e.tokens[n]);for(let[o,n,c]of wi){let s=e.tokens[c]??"";t.style.setProperty(o,s),t.style.setProperty(n,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Vn=(e,t)=>{if(fr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ui={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},le=(e,t)=>`var(--${e}, var(--oc-${Ui[e]}, ${t}))`,at=le("surface-background","transparent"),Co=le("surface-elevated","transparent"),Xt=le("surface-elevated-foreground","inherit"),Xe=le("surface-foreground","inherit"),ue=le("surface-muted-foreground","gray"),Ni=le("surface-muted","transparent"),Ct=le("interactive-border","currentColor"),Ne=le("interactive-hover","transparent"),It=le("interactive-active","transparent"),Bn=le("interactive-selection","transparent"),Kn=le("interactive-selection-foreground","inherit"),it=le("primary","currentColor"),Wn=le("primary-text","inherit"),zn=le("error-text","inherit"),Li=le("font-sans","inherit"),jn=le("font-mono","monospace"),Sr=le("radius","9px"),qn=`calc(${Sr} - 2px)`,Er=`calc(${Sr} - 4px)`,pe=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,hr=`background-image: linear-gradient(${Ne}, ${Ne});`,Yn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Jn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",mr="box-shadow: var(--oc-sdk-lit);",Qn=`inset 0 0.5px 0 0 ${pe(Xe,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,$i=`
:root {
  --oc-sdk-edge: ${pe(Xe,16)};
  --oc-sdk-field-bg: ${Co};
  --oc-sdk-raised-bg: ${at};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${pe(Xe,14)};
  --oc-sdk-field-bg: ${pe(at,50,Co)};
  --oc-sdk-raised-bg: ${Co};
  --oc-sdk-field-lift: ${Qn};
  --oc-sdk-raised-lift: ${Qn};
  --oc-sdk-lit: ${Qn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Mo=(e)=>{let t=le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${le(`${e}-text`,"inherit")}; }`},_=(e)=>`calc(${e}rem / 14)`,Pi=`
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
`,Tr=`${$i}
.oc-sdk { color: ${Xe}; font-family: ${Li}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${hr} }
.oc-sdk-mono { font-family: ${jn}; }
.oc-sdk-muted { color: ${ue}; }
${Mo("success")}${Mo("warning")}${Mo("error")}${Mo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${it}; --oc-sdk-tone-text: ${Wn}; }

.oc-sdk-btn { border-radius: ${qn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Er}; }
.oc-sdk-btn[data-variant="default"] { color: ${Wn}; background: ${pe(it,10,at)}; border-color: ${pe(it,12)}; ${mr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${pe(it,16,at)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${pe(it,22,at)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ni}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Xt}; ${Jn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${It}, ${It}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ne}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${It}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${le("status-error","red")}; color: ${zn}; background: ${pe("var(--oc-sdk-tone)",7,at)}; border-color: ${pe("var(--oc-sdk-tone)",12)}; ${mr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${pe("var(--oc-sdk-tone)",9,at)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${pe("var(--oc-sdk-tone)",11,at)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ue}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${zn}; }
.oc-sdk-input { border-radius: ${qn}; background: var(--oc-sdk-field-bg); color: ${Xt}; ${Yn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ue}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Yn(pe(Xe,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Yn(le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${jn}; }

.oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${it}; }
.oc-sdk-search-clear { border-radius: ${Er}; color: ${ue}; }
.oc-sdk-search-clear:hover { background: ${Ne}; color: ${Xe}; }

.oc-sdk-trigger { border-radius: ${qn}; background: var(--oc-sdk-raised-bg); color: ${Xt}; ${Jn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ue}; }
.oc-sdk-trigger-chevron { color: ${ue}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Xt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Co}; background-clip: padding-box; color: ${Xt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ne}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Bn}; color: ${Kn}; }
.oc-sdk-option-check { color: ${Xe}; }
.oc-sdk-option[data-destructive="true"] { color: ${zn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${pe(le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ue}; }
.oc-sdk-popup-empty { color: ${ue}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ct}; border-radius: 4px; color: ${Xe}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${pe(Xe,60,Ct)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ct}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${at}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${it}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${hr} }
.oc-sdk-check-desc { color: ${ue}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${pe(Xe,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ue}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Xe}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Kn}; background: ${Bn}; border-color: ${Ct}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Xt}; background: var(--oc-sdk-raised-bg); ${Jn} }
.oc-sdk-tab-count { color: ${ue}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${pe(Xe,6)}; color: ${ue}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${pe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ne}; }
.oc-sdk-row[aria-selected="true"] { background: ${Bn}; color: ${Kn}; }
.oc-sdk-row-lead { font-family: ${jn}; color: ${ue}; }
.oc-sdk-row-sub { color: ${ue}; }
.oc-sdk-row-meta { color: ${ue}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ue}; }

.oc-sdk-empty-body { color: ${ue}; }

.oc-sdk-spinner { color: ${ue}; }
.oc-sdk-spinner-ring { border-color: ${Ct}; border-top-color: ${it}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${pe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ue}; }

.oc-sdk-separator { color: ${ue}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${pe(Ct,40)}; }

.oc-sdk-progress-label { color: ${ue}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${pe(Xe,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${it}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${le("success-text","inherit")}; }

.oc-sdk-text a { color: ${Wn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${pe(Ct,60)}; }
`,me=`
${pn}
${Pi}
${Tr}`;var gr="oc-sdk-ui-style";var Se=(e)=>{let t=document.getElementById(gr);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}_n(document);let o=document.createElement("style");o.id=gr,o.textContent=e,document.head.appendChild(o)},q=(e,t)=>{let o=document.createElement(e);if(t)o.className=t;return o},St=(e)=>{let t=q("button",e);return t.type="button",t},Ae=(e,t)=>{let o=t??"";if(e.textContent!==o)e.textContent=o},wt=(e,t,o)=>{if(o===void 0||o===null||o==="")e.removeAttribute(t);else if(e.getAttribute(t)!==o)e.setAttribute(t,o)};var Di=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},lt=(e,t)=>{Se(me);let o=t,n=St("oc-sdk oc-sdk-btn"),c=Di(),s=document.createElement("span");n.append(s),e.append(n);let l=()=>{if(n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=Boolean(o.disabled)||Boolean(o.loading),n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&c.parentNode!==n)n.prepend(c);else if(!o.loading&&c.parentNode===n)c.remove();Ae(s,o.label)},d=()=>{if(o.disabled||o.loading)return;o.onClick()};return n.addEventListener("click",d),l(),{update:(i)=>{o={...o,...i},l()},dispose:()=>{n.removeEventListener("click",d),n.remove()}}};var Io=(e,t)=>{Se(me);let o=t,n=q("label","oc-sdk oc-sdk-field"),c=q("span","oc-sdk-field-label"),s=o.multiline?q("textarea","oc-sdk-input"):q("input","oc-sdk-input"),l=q("span","oc-sdk-field-note");n.append(c,s,l),e.append(n);let d=()=>{if(Ae(c,o.label),c.hidden=!o.label,s instanceof HTMLInputElement)s.type=o.password?"password":"text";else s.rows=o.rows??3;if(s.value!==o.value)s.value=o.value;s.disabled=Boolean(o.disabled),wt(s,"placeholder",o.placeholder),s.dataset.mono=o.mono?"true":"false";let p=Boolean(o.error);n.dataset.invalid=p?"true":"false",s.setAttribute("aria-invalid",p?"true":"false");let h=o.error??o.helper??"";Ae(l,h),l.hidden=h===""},i=()=>{o.onChange(s.value)};return s.addEventListener("input",i),d(),{update:(p)=>{o={...o,...p},d()},dispose:()=>{s.removeEventListener("input",i),n.remove()}}};var Zn=(e,t)=>{Se(me);let o=t,n=q("div","oc-sdk oc-sdk-empty"),c=q("h2","oc-sdk-empty-title"),s=q("p","oc-sdk-empty-body"),l=q("div","oc-sdk-empty-action");n.append(c,s,l),e.append(n);let d=null,i=()=>{if(Ae(c,o.title),Ae(s,o.body),s.hidden=!o.body,l.hidden=!o.action,!o.action){d?.dispose(),d=null;return}let p={label:o.action.label,onClick:o.action.onClick};if(d)d.update(p);else d=lt(l,{...p,variant:"outline",size:"sm"})};return i(),{update:(p)=>{o={...o,...p},i()},dispose:()=>{d?.dispose(),d=null,n.remove()}}};var es=(e,t)=>{Se(me);let o=t,n=q("div","oc-sdk oc-sdk-banner"),c=q("div","oc-sdk-banner-text"),s=q("div","oc-sdk-banner-title"),l=q("div","oc-sdk-banner-body"),d=q("div","oc-sdk-banner-action");c.append(s,l),n.append(c,d),e.append(n);let i=null,p=()=>{if(n.dataset.tone=o.tone,n.setAttribute("role",o.tone==="error"||o.tone==="warning"?"alert":"status"),Ae(s,o.title),Ae(l,o.body),l.hidden=!o.body,d.hidden=!o.action,!o.action){i?.dispose(),i=null;return}let h={label:o.action.label,onClick:o.action.onClick};if(i)i.update(h);else i=lt(d,{...h,variant:"outline",size:"xs"})};return p(),{update:(h)=>{o={...o,...h},p()},dispose:()=>{i?.dispose(),i=null,n.remove()}}};function oe(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function ct(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Tt(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function je(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function $o(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let n=Math.floor(o/60);if(n<60)return`${n}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}function to(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function Ft(e,t){let o=to(t),n=Number.isFinite(e)?Math.min(o,Math.max(0,e)):0;if(o<=100)return n/o;return n<=100?0.35*n/100:0.35+0.65*Math.log10(n/100)/Math.log10(o/100)}function Ar(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function br(e,t,o=22){let n=to(e),c=new Set([0,10,20,25,50,75,100].filter((p)=>p<=n));for(let p=2;p<=Math.floor(Math.log10(n));p+=1)for(let h of[1,2,2.5,3,5]){let A=h*10**p;if(A>=250&&A<=n)c.add(A)}let s=[],l=1/0;for(let p of[...c].sort((h,A)=>h-A)){let h=Ft(p,n),A=t-h*t,m=A<10?A+10:A-3;if(!s.length||l-m>=o)s.push({value:p,share:h,label:Ar(p)}),l=m}let d={value:n,share:1,label:Ar(Math.round(n))},i=(p)=>{let h=t-p*t;return h<10?h+10:h-3};while(s.length&&i(s[s.length-1].share)-i(1)<o)s.pop();return s.push(d),s}function ts(e,t,o,n=160,c=0.4){let s=1-Math.exp(-Math.max(0,o)/n),l=e+(t-e)*s;return Math.abs(t-l)<c?t:l}function Po(){let e=new Map,t=null,o=null,n=null;return(c,s,l=!1)=>{if(!c.length)return e.clear(),t=o=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,s-t)),i=new Map,p=n,h=c.map((A)=>{let m=Number.isFinite(A.v)?Math.min(1,Math.max(0,A.v)):0,v=e.get(A.t)??(o!==null&&A.t>o?p??m:m),S=l?m:ts(v,m,d,160,0.0001);return i.set(A.t,S),p=S,{t:A.t,v:S}});return e=i,t=s,o=c.at(-1).t,n=h.at(-1).v,h}}function Or(e,t,o=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,o)/100))}function Vt(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,c=o.step>0?o.step:n,s=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((l,d)=>({t:o.t0+(s?s[d]:d*c),v:l}))}function Do(e){let t=Array.isArray(e)?e:[],o=(i)=>i.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${o(t[0].x)},${o(t[0].y)}`;let n=t.length,c=[],s=[];for(let i=0;i<n-1;i+=1)c[i]=t[i+1].x-t[i].x,s[i]=(t[i+1].y-t[i].y)/c[i];let l=Array(n);l[0]=s[0],l[n-1]=s[n-2];for(let i=1;i<n-1;i+=1)l[i]=s[i-1]*s[i]<=0?0:(s[i-1]+s[i])/2;for(let i=0;i<n-1;i+=1)if(s[i]===0)l[i]=0,l[i+1]=0;else{let p=l[i]/s[i],h=l[i+1]/s[i],A=p*p+h*h;if(A>9){let m=3/Math.sqrt(A);l[i]=m*p*s[i],l[i+1]=m*h*s[i]}}let d=`M ${o(t[0].x)},${o(t[0].y)}`;for(let i=0;i<n-1;i+=1){let p=t[i].x,h=t[i].y,A=t[i+1].x,m=t[i+1].y,v=p+c[i]/3,S=h+l[i]*c[i]/3,X=A-c[i]/3,C=m-l[i+1]*c[i]/3;d+=` C ${o(v)},${o(S)} ${o(X)},${o(C)} ${o(A)},${o(m)}`}return d}function xr(e,t,o,n){return e||o-t>=n}var g=(e,t,o)=>{let n=document.createElement(e);if(t)n.className=t;if(o!==void 0)n.textContent=o;return n};var Rr=`.totals-grid {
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
`;var vr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],Bi={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},os=(e)=>Bi[e]??"idle";function Go(e){let t=e.getRootNode();(t.head??t).append(g("style","",Rr));let o=new Map;e.textContent="";for(let n of vr){let c=g("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),s=g("span","cell-label",n.label),l=g("span","cell-value","0"),d=g("i","cell-share","");l.append(d),c.append(s,l),c.title=n.hint,e.append(c),o.set(n.key,{value:l,share:d})}return o}function oo(e,t){let o=t.totals??{},n=o.prompt||0,c=o.generated||0;for(let s of vr){let l=e.get(s.key);if(!l)continue;if(!t.totals){l.value.firstChild.textContent="—",l.share.textContent="";continue}let d=o[s.key]??0;if(s.key==="ttft"){l.value.firstChild.textContent=t.live?.ttftMs>0?Tt(t.live.ttftMs):"—",l.share.textContent="";continue}if(s.key==="cacheHitRate"){l.value.firstChild.textContent=n>0?ct(d,2):"—",l.share.textContent="";continue}if(l.value.firstChild.textContent=oe(d),s.key==="cacheRead"){l.share.textContent=o.cacheWrite>0?`write ${oe(o.cacheWrite)}`:"";continue}let i=s.share==="prompt"?n:s.share==="generated"?c:0;l.share.textContent=i>0?ct(d/i,1):""}}var yr=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
`;var Bt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Ho(e,t=Bt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var Fe=window.matchMedia("(prefers-reduced-motion: reduce)");function no(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Xo(e,t,o,n,c){let s=[];for(let[d,i]of t??[]){if(i<=o||d>=n)continue;let p=(h)=>((h-o)*c/(n-o)).toFixed(1);s.push(`M${p(Math.max(o,d))},2H${p(Math.min(n,i))}`)}let l=s.join(" ");if(e.getAttribute("d")!==l)e.setAttribute("d",l)}function kr(e,t){let o=e.querySelector("svg"),n=o.querySelector(".spark-line"),c=o.querySelector(".spark-area"),s=o.querySelector(".prompt-marks"),l=e.querySelector(".win"),d=Po(),i=[30,300,3600],p=i[0],h=null,A=[],m=1,v=0,S=0,X=null,C;function ne(D,Ee=!1){if(!h||e.disabled)return;let f=!Fe.matches&&X===null,se=h.status==="streaming"&&p===30?30:200;if(!Ee&&(!f||D-S<se))return;let j=f?Math.min(1500,Math.max(0,D-v)):0,te=p*1000,Q=A.at(-1)?.t,re=Fe.matches&&Q&&h.generatedAt-Q<te?Q:h.generatedAt,R=X??re+j,E=R-te,k=Math.max(1,o.clientWidth),ie=18;o.setAttribute("viewBox",`0 0 ${k} ${ie}`),Xo(s,h.gauge?.bands,E,R,k);let Z=A.filter((M)=>M.t>=E&&M.t<=R),he=Math.max(1,...Z.map((M)=>M.v));m=f?Or(m,[he],Math.min(200,D-S)):he,S=D;let G=d(Z.map((M)=>({t:M.t,v:M.v/m})),D,!f),ye=!Z.some((M)=>M.v>0);e.toggleAttribute("data-resting",ye);let V=`M0,17 H${k}`,Ce="";if(!ye){let M=G.map((be)=>({x:(be.t-E)*k/te,y:17-16*be.v}));if(Z.at(-1).v===0)M.at(-1).y=17;V=Do(M),Ce=`${V} L${M.at(-1).x.toFixed(1)},18 L${M[0].x.toFixed(1)},18 Z`}if(n.getAttribute("d")!==V)n.setAttribute("d",V);if(c.getAttribute("d")!==Ce)c.setAttribute("d",Ce)}function K(D,Ee){let f=performance.now();if(h!==D)v=f;h=D,C=Ee,X=D?no(D.recording,D.generatedAt):null;let se=p===3600&&D?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";A=D?Vt(D,D[se]?.v?.length?se:"series"):[];let j=p===30?C.clock30:p===300?C.clock5:C.clock60;l.textContent=X===null?j:`${j} · ${C.ended}`,e.setAttribute("aria-label",`${C.clockAria}: ${l.textContent}`),e.title=X===null?l.textContent:`${l.textContent} · ${new Date(X).toLocaleString()}`,ne(f,!0)}function U(){p=i[0],m=1,h=null,d([],0);for(let D of[n,c,s])D.removeAttribute("d")}return e.addEventListener("click",()=>{p=i[(i.indexOf(p)+1)%i.length],m=1,d([],0),K(h,C),t?.()}),{update:K,paint:ne,reset:U,get seconds(){return p}}}var Mr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},Cr=(e,t)=>{let o=Mr(e),n=Mr(t);if(!o||!n)return!1;if(o===n)return!0;return o.endsWith(`/${n}`)||n.endsWith(`/${o}`)};var so=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Ir=(e)=>{let t=null;for(let o of so)if(gt(e,o)>0&&(t===null||gt(e,o)>gt(e,t)))t=o;return t},wr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var Be="—",Kt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Be,ns=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Be,ro=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Wt=(e)=>{if(!Number.isFinite(e))return Be;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},fe=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Ur(e,{onWindow:t,totals:o=!1,expandedClock:n}={}){let c=e.attachShadow({mode:"open"}),s=g("div");s.id="root",s.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,c.append(g("style","",yr),s);let l=(T)=>s.querySelector(T),d=l(".hero"),i=l(".dot"),p=l(".value"),h=l(".unit"),A=l(".cap"),m=l(".state"),v=l(".notice"),S=l(".notice-slot"),X=l(".band"),C=l(".rule"),ne=l(".rule .fill"),K=l(".sparkrow"),U=kr(K,t),D=l(".rows"),Ee=new Map,f=Bt.en,se=!1,j=null,te=!0,Q=null,re="",R="",E=null,k=null,ie=null,Z=null,he=null,G=null,ye=0,V=null,Ce=!1,M=null,be=()=>!te&&!document.hidden&&!Fe.matches;function ce(){let T=Q?.gauge?.mac,B=T?.pressure==="warning"||T?.pressure==="critical",P=0;d.setAttribute("aria-expanded",String(se));for(let[H,J]of Ee){let de=se;if(H==="memory")de=Q?.gauge?.macSupported!==!1&&(se||B);if(H==="tree")de=se&&Q?.subagents?.running>0;if(!de&&j===H)j=null;let De=de&&j===H;if(J.row.hidden=!de,J.row.inert=!de,de)J.row.style.setProperty("--row-delay",`${Math.min(P++,3)*40}ms`);J.row.classList.toggle("open",De),J.button.setAttribute("aria-expanded",String(De)),J.detail.inert=!De}}d.addEventListener("click",()=>{if(se=!se,!se)j=null;ce()});function ee(T){let B=g("div","row");B.dataset.fact=T,B.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${T}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${T}"></div></div>`;let P=B.querySelector("button"),H={row:B,button:P,label:B.querySelector(".k"),value:B.querySelector(".v"),detail:B.querySelector(".in")};return P.addEventListener("click",()=>{j=j===T?null:T,ce()}),Ee.set(T,H),D.append(B),H}function F(T){let B=g("div","item"),P=g("span","k"),H=g("span","v");return B.append(P,H),T.append(B),(J,de,De=!1)=>{B.hidden=De,fe(P,f[J]),fe(H,de)}}function Oe(T,B){let P=g("div","meters"),H=Array.from({length:B},()=>{let J=g("div","meter"),de=g("i","fill");return J.append(de),P.append(J),de});return T.append(P),H}let Pe=ee("reply"),Qe=ee("tree"),Ie=ee("model"),O=ee("memory"),Y=g("div","segs"),ke=g("div","sub"),xe=so.map((T)=>g("i",`seg ${T}`));Y.append(...xe),Pe.detail.append(Y,ke);let Ke=F(Pe.detail),Et=F(Pe.detail),yt=F(Pe.detail),we=F(Pe.detail),ht=F(Ie.detail),rn=F(Ie.detail),$t=F(Ie.detail),[po,_o]=Oe(Ie.detail,2),r=F(Ie.detail),u=g("div","sub id");Ie.detail.append(u);let b=o?g("div","totals-grid"):null;if(b)b.setAttribute("role","group"),D.after(b);let x=b&&Go(b),[W]=Oe(O.detail,1),z=F(O.detail),ae=F(O.detail),mt=F(O.detail),Me="";function di(T){let B=T?.gauge,P=B?.lastTurn,H=wr(P?.split),J=Boolean(T?.turn?.active||T?.status==="streaming"||T?.status==="tool"),de=P?.askMs>=1000?P.askMs:0,De=H?Ir(H):null,kt=de>0&&(!De||de>gt(H,De));fe(Pe.label,f.took),fe(Pe.value,H?Wt(H.totalMs+(kt?de:0)):Be);let ge=so.filter((He)=>H&&gt(H,He)>=50).map((He)=>`${Wt(gt(H,He))} ${f[He]}`);if(de)ge.push(`${Wt(de)} ${f.askYou}`);if(fe(ke,ge.join(" · ")),Y.hidden=!H,xe.forEach((He,un)=>{He.style.width=ro(H?gt(H,so[un])/H.totalMs:0)}),!J&&P?.endedAt&&P.endedAt!==M&&Ce&&be())Z?.cancel(),Z=Y.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});M=P?.endedAt,Ce=J,Ke("mostly",kt?f.askYou:De?f[De]:Be);let We=P?.tokensPerSecond;Et("speed",Number.isFinite(We)?`${Kt(We)} ${f.unit} · ${P.source==="estimate"?f.estimated:f.measured}`:Be),yt("firstWord",Wt(J?T.live?.ttftMs:P?.ttftMs??T?.live?.ttftMs));let Qt=B?.engineTps;we("engineSpeed",`${Kt(Qt)} ${f.unit}`,!(Qt>0));let Ze=B?.chatModel,et=B?.model,Ue=T?.cost;fe(Ie.label,f.model),fe(Ie.value,Ze?.name||Be),fe(u,Ze?.id||"");let st=[Ze&&et&&Cr(Ze.id,et.id)?f.thisModel:et?.name,et?.quant].filter(Boolean).join(" · ");Ie.button.title=[Ze?.id,et&&`${f.engineHolds}: ${st}`].filter(Boolean).join(" · "),r("engineHolds",st||Be),ht("cost",je(Ue?.billed?.total));let ln=Ue?.mode==="api"&&Number.isFinite(Ue.total)&&(Ue.coverage>0||!Ue.lowerBound);rn("listValue",ln?`${Ue.lowerBound?"≥ ":""}${je(Ue.total)}`:T?.totals?.steps?f.noPrice:Be);let rt=T?.live?.lastStep,Zt=rt&&rt.total-rt.tokens+rt.cacheRead+rt.cacheWrite,Dt=Zt>0?rt.cacheRead/Zt:null,tt=T?.totals?.prompt>0?T.totals.cacheHitRate:null;if($t("cacheHit",tt===null?Be:`${Dt===null?Be:ct(Dt,1)} ${f.step} · ${ct(tt,1)} ${f.total}`),po.style.width=ro(Dt),_o.style.width=ro(tt),b){if(b.hidden=!T?.totals,!b.hidden)oo(x,T)}let ze=B?.mac;fe(O.label,f.memory);let _i=["warning","critical"].includes(ze?.pressure);fe(O.value,`${ns(ze?.usedBytes)}${_i?` · ${f[ze.pressure]}`:""}`),O.row.classList.toggle("warning",ze?.pressure==="warning"),O.row.classList.toggle("critical",ze?.pressure==="critical"),z("totalMemory",ns(ze?.totalBytes)),ae("swap",ns(ze?.swapUsedBytes)),mt("pressure",f[ze?.pressure]??Be),W.style.width=ro(ze?.totalBytes>0?ze.usedBytes/ze.totalBytes:0);let cn=T?.subagents?.active??[];fe(Qe.label,f.tree),fe(Qe.value,String(T?.subagents?.running??0));let dn=cn.map((He,un)=>[He.title||`${f.subagent} ${un+1}`,`${Kt(He.tps)} ${f.unit}`,Number.isFinite(He.generated)&&`${oe(He.generated)} ${f.tokens}`].filter(Boolean).join(" · "));if(T?.subagents?.running>cn.length)dn.push(`+${T.subagents.running-cn.length}`);let ks=JSON.stringify(dn);if(ks!==Me)Me=ks,Qe.detail.replaceChildren(...dn.map((He)=>g("div","sub",He)));ce()}function an(T,B,P){return be()?T.animate([{opacity:B},{opacity:P}],{duration:200,easing:"ease-out"}):null}function ui(T,B,P=!1){let H=E;if(!B&&!H&&k)return;if(B&&!P)m.hidden=!1,fe(m,B),P=m.scrollWidth>m.clientWidth+1;let J=B?P?v:m:null;if(J===v)m.hidden=!0,fe(m,"");if(v.hidden=J!==v,fe(v,P?B:""),S.style.height=`${P?v.offsetHeight:0}px`,R===T&&H===J)return;if(R=T,E=J,k?.cancel(),k=null,!J&&H===m&&be())m.setAttribute("aria-hidden","true"),k=an(m,1,0),k.onfinish=()=>{if(!E)m.hidden=!0,fe(m,""),k=null};else{if(m.hidden=J!==m,m.removeAttribute("aria-hidden"),J!==m)fe(m,"");if(J)k=an(J,0,1)}}function Os(T){if(V=null,document.hidden)return;if(he!==G)he=be()?ts(he,G,Math.min(250,T-ye),140,0.05):G,fe(p,Kt(he));if(ye=T,U.paint(T),be()&&(he!==G||!K.disabled&&Rs()))V=requestAnimationFrame(Os)}let xs=0,Rs=()=>performance.now()<xs;function Pt(T,B=""){Q=T,re=B;let P=T?.status,H=T?.gauge,J=T?.live?.lastStep,de=P==="streaming",De=P==="idle",kt=P?.startsWith("waiting-"),ge=!kt&&H?.prompt?.total>0?H.prompt:null,We=De&&!ge?H?.render:null,Qt=H?.engineTps??J?.tps,Ze=Ho(T?.stream,f);if(G=null,!Ze&&Number.isFinite(T?.live?.tps))G=de?Math.max(0,T.live.tps):0;if(!be()||he===null||G===null||ge&&G===0)he=G;fe(p,Kt(he)),fe(h,f.unit),h.hidden=G===null,p.classList.toggle("stale",!de||!(G>0));let et=G===null?"":f.now;if(A.textContent!==et)fe(A,et),A.hidden=!et,ie?.cancel(),ie=et?an(A,0,1):null;i.className=`dot ${Ze||kt||P==="failed"?"wait":de||P==="tool"?"live":"idle"}`;let Ue=P,Ge="",st=null;if(!T)Ue="notice",Ge=B||f.connecting;else if(Ze&&!ge&&!We)Ue="connection",Ge=Ze;else if(kt)Ge=P==="waiting-question"?f.waitingQuestion:f.waitingPermission;else if(ge){if(Ue=ge.kind,st=Math.min(1,Math.max(0,ge.processed/ge.total)),Ge=`${Ue==="compaction"?f.compacting:f.reading} ${ct(st)}`,ge.processed>0&&ge.timeMs>0&&st<1)Ge+=` · ${Wt((ge.total-ge.processed)*ge.timeMs/ge.processed)} ${f.left}`}else if(P==="tool")Ge=f.toolRunning;else if(P==="failed")Ge=f.failed;else if(We){Ue="render";let tt=We.step;if(tt?.max>0)st=tt.value/tt.max;Ge=[tt?`${f.render} ${tt.value} / ${tt.max}`:f.render,We.state!=="queued"&&We.startedAt&&Wt(T.generatedAt-We.startedAt),We.queued>0&&`${We.queued} ${f.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(Qt)){if(!n?.open)Ge=`${f.lastStep} ${Kt(Qt)} ${f.unit}`}else if(De)if(J)Ge=f.tooShort;else Ge=H?.lastTurn||T.totals?.steps?f.lastReply:f.noReplyYet;ui(Ue,Ge,Boolean(B));let ln=T&&(T.series?.v?.length||J||H?.lastTurn||de),rt=st!==null&&!(ge&&G>0),Zt=rt?"progress":ln&&!kt&&!n?.open?"curve":"none";if(X.dataset.view=Zt,K.disabled=Zt!=="curve",K.classList.toggle("tight",K.disabled),C.hidden=!rt,ne.style.width=ro(st),U.update(T,f),di(T),T&&te)s.getBoundingClientRect(),s.removeAttribute("data-still"),te=!1;let Dt=T?.recording;if(xs=T?.series?.v?.length&&!(Dt?.state==="saved"&&T.generatedAt-Dt.endedAt>=60000)?performance.now()+1500:0,V===null&&be()&&(G!==he||!K.disabled&&Rs()))ye=performance.now(),V=requestAnimationFrame(Os)}function vs(){if(V!==null)cancelAnimationFrame(V);V=null,te=!0,s.setAttribute("data-still","");for(let T of[k,ie,Z])T?.cancel();k=ie=Z=null,j=E=M=G=he=null,R="",se=Ce=!1,U.reset(),Pt(null)}function pi(T){f=T.locale?.toLowerCase().startsWith("zh")?Bt.zh:Bt.en,e.lang=f===Bt.zh?"zh":"en",e.dataset.pointer=T.device?.pointer??"",d.title=f.facts,D.setAttribute("aria-label",f.facts),b?.setAttribute("aria-label",f.sessionTotals),Pt(Q,re)}Fe.addEventListener("change",()=>{if(Fe.matches){for(let T of[k,ie,Z])T?.cancel();k=null,m.hidden=E!==m}Pt(Q,re)});let ys=-1;return new ResizeObserver(()=>{if(e.clientWidth===ys)return;ys=e.clientWidth,requestAnimationFrame(()=>Pt(Q,re))}).observe(e),n?.addEventListener("toggle",()=>Pt(Q,re)),vs(),{render:Pt,reset:vs,configure:pi,get seconds(){return U.seconds}}}var ft=Fn(),ls=document.querySelector("#root");if(!ls)throw Error("Missing #root");var Nr=250,Je=null,qr="",Yo=null,Jo=!1,cs=!1,Lt=null,en=null,a=null,w=null,Ss=new Map,Yr=0,ds=[],us=-1,Ts=!1,Ve="",xt=null,vt=60000,Wi=3600000,Lr=1.18,$r=170,Jr=200,ps=2,_s=0,Ut=()=>Number(window.__zoomResetMs)||60000,$e=vt,ut=vt,Fo=!1,ss=0,Pr=20,At=0,ot=0,pt=0,Vo=!1,Bo=0,qe=0,ve=null,bt=null,Yt=null,ao="session",tn="",nt=!1,rs=0,Nt="",Ye=null,io=null,Ko=null,Wo="",zo=0,jo=0,zt=null,Dr=0,lo=[],qt=0,jt=[],Le=null,Qo=null,Gr=-1/0,Qr=0,fs=0,zi=Po();function gs(e){return no(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-Yr)}var Es={streaming:"generating",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function ji(){Lt=g("div","notice"),ls.append(Lt);let e=g("div","meter");return e.innerHTML=`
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
  `,ls.append(e),{app:e,model:e.querySelector(".current-model"),face:Ur(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepsCount:e.querySelector(".steps-count"),stepsAvg:e.querySelector(".steps-avg"),stepsPeak:e.querySelector(".steps-peak"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function Jt(e){return`$${(Number(e)||0).toFixed(4)}`}function Zr(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return[o.getHours(),o.getMinutes(),o.getSeconds()].map((n)=>String(n).padStart(2,"0")).join(":")}var qi=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Zo(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return`${o.getDate()} ${qi[o.getMonth()]} ${Zr(t)}`}function ei(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function Hr(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Te(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function is(e,t,o={}){let n=g("div","rate-row");if(o.tier)n.dataset.tier=o.tier,n.dataset.active=o.active?"true":"false";return n.append(g("span","rate-name",e),g("span","rate-num",Te(t.input)),g("span","rate-num",Te(t.output)),g("span","rate-num",Te(t.cacheRead)),g("span","rate-num",Te(t.cacheWrite))),n}function Xr(){let e=g("div","rate-row rate-head");return e.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","read"),g("span","rate-num","write")),e}function Fr(e,t){let o=g("div","rate-source"),n=[t??"published"];if(e.rates?.checkedAt)n.push(e.rates.checkedAt);let c=Array.isArray(e.models)?e.models:null;if(c&&c.length>1)n.push(`+${c.length-1} model${c.length===2?"":"s"}`);if(o.textContent=n.join(" · "),e.drift)o.append(g("span","rate-flag"," price drift"));return o}function ti(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let o=Math.floor((Date.now()-t)/86400000);return o>30?`, ${o} days old`:""}function Yi(e,t){let o=[];if(t)o.push(t);if(e.rates?.checkedAt)o.push(`snapshot ${e.rates.checkedAt}${ti(e)}`);if(e.rates?.match)o.push(`matched by ${e.rates.match}`);if(e.rates?.tier)o.push(`above ${oe(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)o.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let n=Array.isArray(e.models)?e.models:null;if(n&&n.length>1)o.push(`this total covers ${n.map((c)=>`${c.name??c.model} ${je(c.apiValue)}`).join(", ")}`);return o.join(" · ")}function oi(e){let t=e.cost??{},o=e.turn??{},n=t.mode==="api",c=typeof t.total==="number",s=t.lowerBound?"≥ ":"",l=t.models?.length?"published":t.rates?.source??null,d=n?je:Jt;a.costBilled.textContent=typeof t.billed?.total==="number"?je(t.billed.total):"—";let i=t.unpriced?.map((U)=>U.model||U.provider||"unknown model")??[];a.priceNote.textContent=i.length?`no published price · ${i.join(", ")}`:"",a.priceNote.hidden=!i.length;let p=t.customRates;a.customRates.textContent=p?`Manual comparison / 1M · in ${Te(p.input)} · out ${Te(p.output)} · read ${Te(p.cacheRead)} · write ${Te(p.cacheWrite)}`:"",a.customRates.hidden=!p,a.costTotal.textContent=n&&c?`${s}${d(t.total)}`:"—",a.costTotal.title=n?c?[`API value at ${l??"published"} rates`,`billed ${je(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((U)=>U.model??U.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${je(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",a.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${d(t.lastTurn)}`:"—",a.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":o.steps>0?`${o.steps} step${o.steps===1?"":"s"} · ${oe(o.tokens)} generated tokens${n?" · API value, not the bill":""}`:"",a.costModel.textContent=t.rates?.name||Ve||t.rates?.model||"—",a.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:Ve||"";let h=typeof t.perMillion==="number"?`${Hr(t.perMillion)} / 1M`:"—";a.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${h}`:h,a.costRate.title=n?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${Hr(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${oe(e.stepsKnown)} steps, ${oe(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let A=!t.rates||!Ve||t.rates.model===Ve,m=Boolean(n&&t.rates&&t.rates.match!=="recovered"),v=t.tariff&&(m||A)&&(!Ve||t.tariff.model===Ve)?t.tariff:null,S=t.rates&&(m||A)?t.rates:null,X=e.stepsKnown??e.totals?.steps??0,C=(e.totals?.consumed??0)>0;if(!n){Ji(t,S,v);return}if(X===0&&!C){let U=g("div","rate-source");U.textContent="waiting for the first step",a.costRates.replaceChildren(U),a.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!S&&!v){let U=g("div","rate-source");U.textContent=i.length?"":"no published price",a.costRates.replaceChildren(U),a.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&S){let U=g("div","rate-source");U.textContent=`free · in ${Te(0)} · out ${Te(0)} · read ${Te(0)} · write ${Te(0)}`,a.costRates.replaceChildren(U),a.costRates.title=`${S.provider}/${S.model} is published at zero; these tokens would cost nothing at list price`;return}if(v?.tiers){let U=Boolean(v.peak),D=U?v.tiers.peak:v.tiers.offPeak,Ee=U?v.tiers.offPeak:v.tiers.peak,f=v.source==="recovered"?"billed rates":S?.source??"published card";a.costRates.replaceChildren(Xr(),is(U?"peak now":"off-peak now",D,{active:!0,tier:U?"peak":"off-peak"}),is(U?"off-peak":"peak",Ee,{active:!1,tier:U?"off-peak":"peak"}),Fr({...t,rates:S??t.rates},f)),a.costRates.title=`${f} · ${v.provider==="opencode-go"?"OpenCode Go":v.provider} peak: ${v.window}; peak is ${v.multiplier}× off-peak. ${v.holidayYear?`Chinese public holidays are off-peak (${v.holidayYear} calendar${v.holidayStale?"; update it for the current year":""}). `:""}${v.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${S?.checkedAt?` Snapshot ${S.checkedAt}${ti({rates:S})}.`:""}`;return}let ne=S.match==="recovered"?"billed":S.match==="override"?"manual":S.tier?`context >${oe(S.tier.minContext)}`:"list",K=S.tier?.rates?{...S,...S.tier.rates}:S;a.costRates.replaceChildren(Xr(),is(ne,K),Fr(t,S.source)),a.costRates.title=Yi(t,S.source)}function Ji(e,t,o){if(o?.tiers){let n=Boolean(o.peak),c=n?o.tiers.peak:o.tiers.offPeak,s=n?o.tiers.offPeak:o.tiers.peak,l=(i,p,h,A)=>{let m=g("div","rate-row");return m.dataset.tier=h,m.dataset.active=A?"true":"false",m.append(g("span","rate-name",i),g("span","rate-num",Te(p.input)),g("span","rate-num",Te(p.output)),g("span","rate-num",Te(p.cacheRead))),m},d=g("div","rate-row rate-head");d.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","cache")),a.costRates.replaceChildren(d,l(n?"peak now":"off-peak now",c,n?"peak":"off-peak",!0),l(n?"off-peak":"peak",s,n?"off-peak":"peak",!1)),a.costRates.title=`${o.provider==="opencode-go"?"OpenCode Go":o.provider} peak: ${o.window}; peak is ${o.multiplier}× off-peak. ${o.holidayYear?`Chinese public holidays are off-peak (${o.holidayYear} calendar${o.holidayStale?"; update it for the current year":""}). `:""}${o.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}a.costRates.replaceChildren(g("span","tier",t?`model rates / 1M · in ${Te(t.input)} · out ${Te(t.output)} · cache ${Te(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),a.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${Ve}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${Ve}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var hs="budget",_e={session:null,turn:null},Vr=new Set,uo=!0;function ms(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function Qi(e){return{session:ms(e?.session),turn:ms(e?.turn)}}function Br(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let o=Number(t);return ms(o)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:o}}function sn(e){let t=e?.cost??{},o=t.mode==="api"?je:Jt,n=typeof t.total==="number"?t.total:null,c=typeof t.lastTurn==="number"?t.lastTurn:null,s=_e.session!==null&&n!==null&&n>=_e.session,l=_e.turn!==null&&c!==null&&c>=_e.turn;if(a.costTotal.dataset.over=s?"true":"false",a.costTurn.dataset.over=l?"true":"false",s)a.costTotal.title=`${a.costTotal.title} · at or over your ${o(_e.session)} session budget`;if(l)a.costTurn.title=`${a.costTurn.title} · at or over your ${o(_e.turn)} turn budget`;let d=[],i=[];if(_e.session!==null){if(i.push(`session ${n===null?"—":o(n)} of ${o(_e.session)}`),n!==null)d.push(n/_e.session)}if(_e.turn!==null){if(i.push(`turn ${c===null?"—":o(c)} of ${o(_e.turn)}`),c!==null)d.push(c/_e.turn)}let p=a.budgetChip;if(!p.disabled)p.textContent=i.length===0?"set budget":d.length?`budget ${Math.round(Math.max(...d)*100)}%`:"budget set",p.title=i.length?`${i.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=s||l?"true":"false",!e||!Je)return;let h=[];if(s)h.push([`${Je}|session|${_e.session}`,`this session reached your ${o(_e.session)} budget (${o(n)})`]);if(l)h.push([`${Je}|turn|${e.turn?.startedAt??""}|${_e.turn}`,`this turn reached your ${o(_e.turn)} budget (${o(c)})`]);for(let[A,m]of h){if(Vr.has(A))continue;if(Vr.add(A),uo)continue;ft.toast({kind:"info",message:`Gauge: ${m}`}).catch((v)=>{console.warn("gauge: the budget toast was refused",v)})}uo=!1}function Zi(){let e=a.budgetForm,t={session:_e.session===null?"":String(_e.session),turn:_e.turn===null?"":String(_e.turn)},o=g("div","budget-fields"),n=g("div","budget-actions");e.replaceChildren(o,n);let c=Io(o,{label:"Session, $",value:t.session,placeholder:"no limit",onChange:(i)=>{t.session=i,c.update({error:void 0})}}),s=Io(o,{label:"Turn, $",value:t.turn,placeholder:"no limit",onChange:(i)=>{t.turn=i,s.update({error:void 0})}}),l=(i)=>(i.session===null&&i.turn===null?ft.storage.delete(hs):ft.storage.set(hs,i)).then(()=>{if(_e=i,uo=!0,ni(),w)bs(w);else sn(null)}),d=(i)=>c.update({error:`not saved: ${i?.message??i}`});lt(n,{label:"Save",size:"xs",onClick:()=>{let i=Br(t.session),p=Br(t.turn);if(c.update({error:i.error}),s.update({error:p.error}),i.error||p.error)return;l({session:i.value,turn:p.value}).catch(d)}}),lt(n,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>l({session:null,turn:null}).catch(d)}),e.hidden=!1,a.budgetChip.setAttribute("aria-expanded","true")}function ni(){a.budgetForm.hidden=!0,a.budgetForm.replaceChildren(),a.budgetChip.setAttribute("aria-expanded","false")}var co=null,Kr="";function ea(e,t,o,n){let c=`${Math.round(t)}x${Math.round(o)}`;if(Kr===c&&co)return co;Kr=c;let s=[0.25,0.5,0.75].map((d)=>`<line data-n="time-${d}" x1="${(t*d).toFixed(1)}" y1="${n}" x2="${(t*d).toFixed(1)}" y2="${(o-n).toFixed(1)}" stroke="var(--oc-border)" stroke-width="1" opacity="0.5" data-role="time-grid" />`).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--oc-primary)" stop-opacity="0.38" /><stop offset="55%" stop-color="var(--oc-primary)" stop-opacity="0.12" /><stop offset="100%" stop-color="var(--oc-primary)" stop-opacity="0" /></linearGradient><clipPath id="tm-live-clip"><rect x="0" y="0" width="${t}" height="${o}" /></clipPath></defs><g data-n="scale"></g><path data-n="prefill" fill="none" stroke="var(--oc-muted)" stroke-width="3" opacity="0.55"><title>Reading prompt</title></path>`+s+`<line data-n="baseline" x1="0" x2="${t}" stroke="var(--oc-primary)" stroke-width="1.6" opacity="0.45" /><g data-n="scroll" clip-path="url(#tm-live-clip)"><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="var(--oc-primary)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /></g><circle data-n="dot" r="2.6" fill="var(--oc-primary)" /><line data-n="main-avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="1 4" opacity="0.5" data-role="live-main-avg" /><text data-n="main-avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.8"></text><line data-n="main-peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="1 4" opacity="0.45" data-role="live-main-peak" /><text data-n="main-peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.8"></text><line data-n="avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" data-role="live-avg" /><text data-n="avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.85"></text><line data-n="peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.65" data-role="live-peak" /><text data-n="peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.95"></text><line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />`;let l={};for(let d of e.querySelectorAll("[data-n]"))l[d.getAttribute("data-n")]=d;return co=l,l}var Re=(e,t)=>e.setAttribute("visibility",t?"visible":"hidden"),qo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},ta=(e,t,o)=>{e.setAttribute("y1",t.toFixed(1)),e.setAttribute("y2",t.toFixed(1)),e.setAttribute("x2",o)};function oa(e,t,o,n){let c=[];for(let d of e){if(d.y===null){if(Re(d.line,!1),Re(d.label,!1),d.label.textContent!=="")d.label.textContent="";continue}if(ta(d.line,d.y,t),d.label.textContent!==d.text)d.label.textContent=d.text;c.push(d)}c.sort((d,i)=>d.y-i.y);let s=-1/0;for(let d of c){let i=d.y<n+10?d.y+11:d.y-4;if(i<s+11)i=s+11;d.labelY=i,s=i}let l=s-(o-2);if(l>0)for(let d of c)d.labelY-=l;for(let d of c)d.label.setAttribute("y",d.labelY.toFixed(1)),Re(d.label,!0),Re(d.line,!0)}function si(e,t,o,n){return br(e,o-2*n).map((c)=>{let s=o-n-c.share*(o-2*n);return`<line x1="0" x2="${t}" y1="${s.toFixed(1)}" y2="${s.toFixed(1)}" stroke="var(--oc-border)" stroke-dasharray="2 4" opacity="0.6" /><text x="2" y="${(s<n+10?s+10:s-3).toFixed(1)}" fill="var(--oc-muted)" font-size="8.5" data-role="grid-label">${c.label}</text>`}).join("")}function na(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let o=null;for(let n of Array.isArray(e.steps)?e.steps:[])if(!n.aborted&&n.at>=t&&n.tps>(o?.tps??0))o=n;return o}function as(e,t,o,n,c){let s=Number.isFinite(o)?$o(n-o):"",l=c?` · ${oe(c.tokens)} tok in ${Tt(c.ms)}${c.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} t/s${l}${s?` · ${s} ago`:""}`}function Wr(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function sa(e){let t=e.totals??{},o=e.cost??{},n=[`**Gauge — ${tn||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${tn||e.session||"—"} |`,`| In | ${oe(t.input)} |`,`| Out | ${oe(t.output)} |`,`| Think | ${oe(t.reasoning)} |`,`| Total out | ${oe((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${oe(t.cacheRead)} |`,`| Cache hit | ${ct(t.cacheHitRate??0,2)} |`,`| TTFT | ${Tt(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${oe(t.consumed??0)} |`];if(o.rates?.name)n.push(`| Model | ${o.rates.name} |`);if(o.mode==="api"&&typeof o.total==="number")n.push(`| At list price | ${o.lowerBound?"≥ ":""}$${o.total.toFixed(4)} |`);if(o.unpriced?.length)n.push(`| No published price | ${o.unpriced.map((c)=>c.model||c.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)n.push("| Note | history is partial |");if(n.push(`| At | ${ei()} |`),typeof o.billed?.total==="number")n.push(`| Billed | $${o.billed.total.toFixed(4)} |`);return n.join(`
`)}function Ot(e){if(!a.output.open)return;let t=a.live,o=Math.max(140,t.clientWidth||300),n=Math.max(110,t.clientHeight||112),c=8;t.setAttribute("viewBox",`0 0 ${o} ${n}`);let s=ea(t,o,n,c),l=$e>300500&&Array.isArray(e.pointsWide)?e.pointsWide:$e>vt+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,d=Array.isArray(l)?l:[],i=gs(e),p=i-$e,h=Math.round($e/1000);a.axisFrom.textContent=h>=3600?"1 h ago":h>=120?`${Math.floor(h/60)} min ago`:`${h} s ago`;let A=no(e.recording,e.generatedAt);a.axisTo.textContent=A?"ended":"now",a.axisTo.title=A?Zr(A):"",Xo(s.prefill,e.gauge?.bands,p,i,o);let m=d.filter((O)=>O.t>=p&&O.t<=i),v=m.reduce((O,Y)=>Math.max(O,Y.v),0),S=e.rates??{};S.avg=Number(S.avg)||0,S.peak=Number(S.peak)||0;let X=e.rates?.main??null,C=Number(X?.avg)||0,ne=Number(X?.peak)||0,K=ao==="turn"?na(e):null,U=K?.tps??S.peak,D=K?.at??S.peakAt;if(m.length>0&&m.every((O)=>O.v===0)&&xt===null&&Yt===null){let Y=`${e.session??Je??""}|${o}|${n}|${$e}|${ao}|${Boolean(K)}|${U}|${D??""}|${S.avg}|${C}|${ne}|${X?.peakAt??""}|${Math.floor(i/1000)}`;if(Y===Qo)return;Qo=Y}else Qo=null;Qr=i,fs=o,ps=Math.max(1,Math.ceil(Jr/$e*o));let f=[];for(let O of m){let Y=f[f.length-1],ke=Y===void 0?O.v:Y+(O.v-Y)*0.3;f.push(ke)}let se=m[m.length-1];if(se&&se.v===0&&f.length)f[f.length-1]=0;let j=0,te=null;for(let O=0;O<f.length;O+=1){if(f[O]<=j)continue;j=f[O],te=m[O].t}let Q=Math.max(U,j),re=j>U,R=re?te:D,E=re?"live peak":K?"turn peak":"total peak",k=to(Math.max(Q,S.avg,C)),ie=(O)=>Ft(O,k),Z=(O)=>n-c-ie(O)*(n-c*2),he=k!==Dr;Dr=k;let G=zi(m.map((O,Y)=>({t:O.t,v:ie(f[Y])})),performance.now(),Fe.matches||he),ye=(O)=>n-c-G[O].v*(n-c*2),V=(O)=>(O.t-p)/$e*o,Ce=n-c,M=j>0?`${k}|${o}|${n}`:"";if(s.scale.dataset.key!==M)s.scale.dataset.key=M,s.scale.innerHTML=M?si(k,o,n,c):"";let be=o>=220,ce=ne>0&&ne<=k?Z(ne):null,ee=Q>0?Z(Q):null,F=[{line:s["main-avg"],label:s["main-avg-label"],y:C>0?Z(C):null,text:`main avg ${Math.round(C)} t/s`},{line:s["main-peak"],label:s["main-peak-label"],y:ce,text:as("main peak",ne,be?X?.peakAt:null,i)},{line:s.avg,label:s["avg-label"],y:S.avg>0&&S.avg<=k?Z(S.avg):null,text:`total avg ${Math.round(S.avg)} t/s`},{line:s.peak,label:s["peak-label"],y:ee,text:as(E,Q,be?R:null,i)}];oa(F,o,n,c);let Oe=null;if(xt!==null&&f.length>1){let O=0;for(let Y=1;Y<m.length;Y+=1)if(Math.abs(V(m[Y])-xt)<Math.abs(V(m[O])-xt))O=Y;Oe={x:V(m[O]),y:ye(O),value:m[O].v,at:m[O].t}}if(Oe){let O=s.cross;O.setAttribute("x1",Oe.x.toFixed(1)),O.setAttribute("x2",Oe.x.toFixed(1)),O.setAttribute("y1",String(c)),O.setAttribute("y2",Ce.toFixed(1)),s["cross-dot"].setAttribute("cx",Oe.x.toFixed(1)),s["cross-dot"].setAttribute("cy",Oe.y.toFixed(1)),Re(O,!0),Re(s["cross-dot"],!0)}else Re(s.cross,!1),Re(s["cross-dot"],!1);if(f.length>1){let O=G.map((we,ht)=>({x:V(m[ht]),y:ye(ht)})),Y=Do(O),ke=O[0],xe=O[O.length-1],Ke=xe.x<o?o:xe.x,Et=Math.max(xe.x,o+ps),yt=Et>xe.x?`${Y} L ${Et.toFixed(1)},${xe.y.toFixed(1)}`:Y;s.line.setAttribute("d",yt),s.fill.setAttribute("d",`${yt} L ${Et.toFixed(1)},${Ce.toFixed(1)} L ${ke.x.toFixed(1)},${Ce.toFixed(1)} Z`),s.dot.setAttribute("cx",Ke.toFixed(1)),s.dot.setAttribute("cy",xe.y.toFixed(1)),Re(s.line,!0),Re(s.fill,!0),Re(s.dot,!0),Re(s.baseline,!1)}else if(f.length===1)s.dot.setAttribute("cx",o.toFixed(1)),s.dot.setAttribute("cy",ye(0).toFixed(1)),Re(s.dot,!0),qo(s.line),qo(s.fill),Re(s.baseline,!1);else Re(s.dot,!1),qo(s.line),qo(s.fill),Re(s.baseline,!0);let Pe=(O)=>Yt===null||O===null?1/0:Math.abs(Yt-O),Qe=Pe(ce),Ie=Pe(ee);if(Math.min(Qe,Ie)<6){let O=Qe<Ie,Y=O?ne:Q,ke=O?X?.peakAt:R,xe=!O&&re?null:!O&&K?K:(e.steps??[]).find((Ke)=>!Ke.aborted&&(!O||!Ke.sub)&&Math.abs(Ke.tps-Y)<0.05&&(ke==null||Ke.at===ke));a.peak.textContent=as(O?"main peak":E,Y,ke,i,xe)}else a.peak.textContent=Oe?`${Math.round(Oe.value)} t/s · ${Math.max(0,Math.round((i-Oe.at)/1000))} s ago`:v>0?`live peak ${oe(v)} t/s`:"";if(s.scroll)s.scroll.setAttribute("transform","translate(0 0)"),_s=0}function ra(e){let t=`${Math.round(e.tps)} t/s${Number.isFinite(e.in)?` · in ${oe(e.in)}`:""} · out ${oe(e.tokens)} in ${Tt(e.ms)}`,o=Zo(e.at);if(o)t+=` · ${o}`;if(e.cost>0)t+=` · ${Jt(e.cost)}`;if(e.sub)t+=" · subagent";return t}function _t(e){let t=Array.isArray(e.steps)?e.steps:[],o=e.stepsKnown??t.length;if(a.stepsCount.textContent=`${o} step${o===1?"":"s"}`,!a.history.open)return;let n=a.stepsChart,c=Math.max(140,n.clientWidth||300),s=Math.max(86,n.clientHeight||86),l=6;n.setAttribute("viewBox",`0 0 ${c} ${s}`);let d=t.filter((E)=>E.tps&&E.tps>0&&!E.aborted).filter((E)=>!ve||E.sub===ve),i=Math.max(0,d.length-pt);ot=ot===0?d.length:Math.min(d.length,ot+i),pt=d.length;let p=Math.min(d.length,Math.max(1,Math.round(ot))),h=p>=d.length?0:p,A=Math.max(0,d.length-p);qe=Math.min(A,Math.max(0,qe));let m=d.length-Math.round(qe),v=Math.max(0,m-p),S=d.slice(v,m),X=`${ve??""}|${v}|${m}`;if(ve)a.stepsCount.title="showing one subagent's steps";else a.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":h?qe>0?`zoomed in: ${h} of ${t.length} steps drawn, ending ${Math.round(qe)} back`:`zoomed in: the last ${h} of ${t.length} steps are drawn`:o>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Ye!==null&&Ye>=S.length)Ye=null;let C=Ye;if(S.length===0){if(a.stepsAvg.textContent="",a.stepsPeak.textContent="",a.stepsAxis.hidden=!0,a.stepsHover.hidden=!0,a.stepsHover.textContent="",lo=[],qt=0,jt=[],Le=null,Ye=null,e.steps===io&&h===Ko&&X===Wo&&c===zo&&s===jo)return;io=e.steps,Ko=h,Wo=X,zo=c,jo=s,zt=null;let E=ve?"no rated steps for this subagent yet":t.length>0||o>0?"no rated steps yet":"no finished steps yet";n.innerHTML=`<text x="${(c/2).toFixed(1)}" y="${(s/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${E}</text>`;return}a.stepsAxis.hidden=!1;let ne=S[0]?.at??e.stepsFrom;a.stepsStart.textContent=ne?`start ${Zo(ne)}`:"",a.stepsStart.title="the first step on the chart";let K=S.at(-1)?.at??null,U=qe===0;a.stepsNow.textContent=U?`now ${Zo(Date.now())}`:`last ${Zo(K)}`,a.stepsNow.title=U?"the current time":"the newest step on the chart";let D=S.reduce((E,k)=>E+k.tokens,0),Ee=S.reduce((E,k)=>E+k.ms,0),f=Ee>0?D/Ee*1000:0,se=S.reduce((E,k)=>Math.max(E,k.tps),0),j=to(se),te=c/S.length,Q=Math.max(1,Math.min(14,te-1));if(a.stepsAvg.textContent=f>0?`steps avg ${Math.round(f)} t/s`:"",a.stepsPeak.textContent=se>0?`steps peak ${Math.round(se)} t/s`:"",C===null)a.stepsHover.hidden=!0,a.stepsHover.textContent="",a.stepsStart.hidden=!1,a.stepsNow.hidden=!1;else a.stepsHover.hidden=!1,a.stepsHover.textContent=ra(S[C]),a.stepsStart.hidden=!0,a.stepsNow.hidden=!0;lo=S,qt=te;let re=e.steps===io&&h===Ko&&X===Wo&&c===zo&&s===jo;if(re&&C===zt)return;if(re&&jt.length===S.length){let E=(ie)=>ie===C?1:0.4+0.6*(ie/Math.max(1,jt.length-1)),k=(ie)=>{let Z=jt[ie];if(!Z)return;if(Z.setAttribute("opacity",E(ie).toFixed(2)),ie===C)Z.setAttribute("data-role","step-hover");else Z.removeAttribute("data-role")};if(zt!==null)k(zt);if(C===null)Le?.remove(),Le=null;else{if(k(C),!Le)Le=document.createElementNS("http://www.w3.org/2000/svg","rect"),Le.setAttribute("y","0"),Le.setAttribute("height",String(s)),Le.setAttribute("fill","var(--oc-fg)"),Le.setAttribute("opacity","0.08"),Le.setAttribute("data-role","step-hover-col"),n.insertBefore(Le,jt[0]??null);Le.setAttribute("x",(C*te).toFixed(1)),Le.setAttribute("width",te.toFixed(1))}zt=C;return}io=e.steps,Ko=h,Wo=X,zo=c,jo=s,zt=C;let R=[si(j,c,s,l)];if(C!==null)R.push(`<rect x="${(C*te).toFixed(1)}" y="0" width="${te.toFixed(1)}" height="${s}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(S.forEach((E,k)=>{let ie=Math.max(1.5,Ft(E.tps,j)*(s-l*2)),Z=k*te+(te-Q)/2,he=s-l-ie,G=E.sub?"var(--oc-info)":"var(--oc-primary)",ye=k===C?1:0.4+0.6*(k/Math.max(1,S.length-1)),V=k===C?' data-role="step-hover"':"";R.push(`<rect data-bar="step" x="${Z.toFixed(1)}" y="${he.toFixed(1)}" width="${Q.toFixed(1)}" height="${ie.toFixed(1)}" rx="1.5" fill="${G}" opacity="${ye.toFixed(2)}"${V} />`)}),f>0){let E=s-l-Ft(f,j)*(s-l*2);R.push(`<line data-role="step-avg" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.75" />`)}if(se>0){let E=s-l-Ft(se,j)*(s-l*2);R.push(`<line data-role="step-peak" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7" />`)}n.innerHTML=R.join(""),jt=[...n.querySelectorAll('rect[data-bar="step"]')],Le=n.querySelector('rect[data-role="step-hover-col"]')}var ia={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function aa(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} t/s`:"thinking";return ia[e.status]??""}var dt=new Map;function la(){let e=a.subsDetail;e.hidden=!1,e.style.maxHeight="0px",e.style.opacity="0",requestAnimationFrame(()=>{e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1"}),setTimeout(()=>{if(!nt)return;e.style.maxHeight="none"},240)}function zr(){let e=a.subsDetail;if(e.hidden)return;e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1",requestAnimationFrame(()=>{e.style.maxHeight="0px",e.style.opacity="0"}),setTimeout(()=>{if(nt)return;e.hidden=!0,e.style.maxHeight="",e.style.opacity=""},220)}function ri(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){a.models.hidden=!0;return}a.models.hidden=!1,a.modelsMeta.textContent=`${t.length} models`;let o=[];for(let n of t){let c=g("div","model-row"),s=g("span","model-name",n.name||n.model||"model");s.title=`${n.provider}/${n.model}`;let l=g("span","model-value",`$${(n.apiValue??0).toFixed(2)}`),d=g("span","model-meta"),i=n.drift?` · drift ${(n.drift*100).toFixed(1)}%`:"";d.textContent=`${oe(n.consumed??0)} tok · billed ${Jt(n.billed??0)}${i}`,c.append(s,l,d),o.push(c)}a.modelsList.replaceChildren(...o)}function As(e,t=0){let o=Array.isArray(e)?e:[];if(!nt||o.length===0){if(!nt&&a.subsDetail.hidden)a.subsDetailList.replaceChildren(),a.subsDetailMeta.textContent="",Nt="";return}a.subsDetail.hidden=!1,a.subsDetailMeta.textContent=`${Math.max(o.length,t)} in this tree`;let n=o.map((i)=>`${i.id}:${i.steps}:${i.lastAt}:${i.cost}:${i.status}:${i.consumed}`).join("|");if(n===Nt)return;Nt=n;let c=Date.now(),s=[],l=a.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,d=null;for(let i of o){let p=g("div","sub-detail");if(p.dataset.member=i.id,ve===i.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",ve===i.id?"true":"false"),l===i.id)d=p;let h=()=>{if(ve=ve===i.id?null:i.id,ve)a.history.open=!0;if(Nt="",w)As(w.subagents?.members??[]),_t(w)};p.addEventListener("click",h),p.addEventListener("keydown",(K)=>{if(K.key!=="Enter"&&K.key!==" ")return;K.preventDefault(),h()});let A=g("div","sub-detail-head"),m=g("i","dot");m.dataset.state=os(i.status);let v=g("span","sub-detail-title",i.title||i.id||"subagent");v.title=i.title||i.id||"";let S=i.lastAt?$o(c-i.lastAt):"",X=g("span","sub-detail-when",!i.lastAt?"never":S?`${S} ago`:"just now");A.append(m,v,X);let C=g("div","sub-detail-stats"),ne=i.steps>0?` · ${i.steps} step${i.steps===1?"":"s"}`:"";C.textContent=`${oe(i.consumed??0)} tokens · ${i.cost>0?Jt(i.cost):"$0"} billed · avg ${Math.round(i.avgTps??0)} t/s · peak ${Math.round(i.peakTps??0)} t/s${ne}`,p.append(A,C),s.push(p)}a.subsDetailList.replaceChildren(...s),d?.focus()}function ii(e,t,o){if(a.legend.hidden=o===0,e.length===0){let l=dt.size;for(let[d,i]of dt)jr(d,i.node),dt.delete(d);if(a.subsMore?.parentNode)a.subsMore.remove();if(!l)a.subsBlock.hidden=!0;else setTimeout(()=>{if(dt.size===0)a.subsBlock.hidden=!0},160);return}a.subsBlock.hidden=!1,a.subsMeta.textContent=t<o?`${t} running · ${o} total`:`${t} running`;let n=e.slice(0,6),c=new Set(n.map((l)=>l.id));for(let[l,d]of dt){if(c.has(l))continue;jr(l,d.node),dt.delete(l)}for(let l of n){let d=a.subsList.querySelector(`[data-sub="${l.id}"]`),i=dt.get(l.id);if(i&&i.node!==d)i=void 0,dt.delete(l.id);if(d&&!i)d.remove();if(!i){let p=g("div","sub-row");p.dataset.sub=l.id;let h=g("i","dot"),A=g("span","sub-title"),m=g("span","sub-rate");p.append(h,A,m),i={dot:h,node:p,rate:m,title:A},dt.set(l.id,i),p.classList.add("sub-in"),p.addEventListener("animationend",()=>p.classList.remove("sub-in"),{once:!0}),setTimeout(()=>p.classList.remove("sub-in"),220)}i.dot.dataset.state=os(l.status),i.title.textContent=l.title||"subagent",i.title.title=l.title||l.id||"",i.rate.textContent=aa(l),a.subsList.append(i.node)}let s=t>n.length?`+${t-n.length} more`:"";if(s){if(!a.subsMore)a.subsMore=g("div","sub-more");a.subsMore.textContent=s,a.subsList.append(a.subsMore)}else if(a.subsMore?.parentNode)a.subsMore.remove()}function jr(e,t){if(t.dataset.leaving===e)return;t.dataset.leaving=e,t.classList.add("sub-out");let o=()=>t.remove();t.addEventListener("animationend",o,{once:!0}),setTimeout(o,200)}function ai(){if(en?.dispose(),en=null,Lt)Lt.textContent=""}function on(e,t,o,n){if(en)return;en=e==="empty"?Zn(Lt,{title:o,body:n}):es(Lt,{tone:t,title:o,body:n})}function bs(e){if(!a)return;if(e.ok===!1){a.app.hidden=!0,on("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}if(ai(),a.app.hidden=!1,a.face.render(e),!Ve&&e.cost?.rates?.model)Ve=e.cost.rates.model;a.model.textContent=e.gauge?.chatModel?.name||Ve;let t=(e.live?.charsPerSecond??0)<5,o=Ho(e.stream),n=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},c=Array.isArray(n.active)?n.active:[],s=n.running??c.length,l=n.loading??0,d=n.partial??0,i=Boolean(e.historyPartial);if(a.statusLabel.textContent=o||(e.gauge?.prompt&&t?"working":Es[e.status]??Es.idle),!o&&e.turn?.active&&e.turn.startedAt){let f=$o(gs(e)-e.turn.startedAt);if(f)a.statusLabel.textContent+=` · ${f}`}Ts=!o&&e.status==="streaming"&&!t,a.tpsSub.textContent=e.status==="streaming"?t?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${n.streaming>1?`${n.streaming} subagents are`:"a subagent is"} generating · ~${oe(e.live?.charsPerSecond??0)} chars/s`:`last 3 s · ~${oe(e.live?.charsPerSecond??0)} chars/s`:e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"no generation right now";let p=Array.isArray(n.members)?n.members:[];if(ve&&!p.some((f)=>f.id===ve))ve=null;Ot(e),_t(e),a.app.removeAttribute("data-still"),ii(c,s,n.count??0);let h=Math.max(p.length,n.count??0);a.subsToggle.hidden=h===0,a.subsToggle.textContent=`${h} subagent${h===1?"":"s"}`,a.subsToggle.dataset.filtered=ve?"true":"false",a.subsToggle.title=ve?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",As(p,n.count??0);let A=e.live?.lastStep,m=Number.isFinite(e.turn?.consumed)?e.turn.consumed:null,v=m===null?"":` · ${oe(m)} tok`,S=A?.sub?" · subagent":(e.subagents?.count??0)>0?" · main":"",X=typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${Jt(e.cost.lastTurn)} at list`:"",C=e.gauge?.engineTps;if(C>0||Number.isFinite(A?.tps))a.lastRate.textContent=C>0?`engine ${C.toFixed(1)} t/s`:`last ${Math.round(A.tps)} t/s`,a.lastRest.textContent=` · ${Tt(A?.ms)}${v}${S}${X}`;else a.lastRate.textContent="",a.lastRest.textContent=A?`last step ${Tt(A.ms)}${v} · too short to rate${S}${X}`:"no finished step yet";if(oo(Ss,e),e.gauge?.prompt&&t)a.tpsSub.textContent="reading the prompt · no output streaming";else if(o)a.tpsSub.textContent="live rate unavailable";a.sessionCount.textContent=`${oe(e.totals?.consumed)} tokens`,a.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${je(e.cost.billed.total)} billed`:"",oi(e),ri(e.cost),sn(e);let ne=e.totals??{},U=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":ne.source==="history"?"from history":"";a.source.textContent=U;let D=e.recording??null,Ee=!Array.isArray(e.points)||e.points.length===0;a.foot.textContent=e.error?`cannot read history: ${e.error}`:D?.error?`unable to save graph: ${D.error}`:l>0?`reading ${l} subagent histor${l===1?"y":"ies"}`:d>0?`${d} subagent histor${d===1?"y is":"ies are"} partial`:i?"history is partial":D?.state==="unrecorded"&&e.status==="idle"&&Ee?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function ca(e){a.app.hidden=!0;let t=e instanceof y?e.code:"",o=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){on("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${o}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}on("banner","error","Gauge could not read the session",o)}var nn=0,Rt=0;function li(){if(Rt+=1,Jo=!1,Yo)clearTimeout(Yo);Yo=null}function da(){if(li(),!Je)return;let e=Rt,t=async()=>{if(e!==Rt)return;if(await ci(),e!==Rt||!Je)return;let n=w&&(w.status==="streaming"||w.status==="tool")?Nr:1000,c=nn>0?Math.min(5000,Nr*2**Math.min(4,nn)):n;Yo=setTimeout(()=>void t(),c)};t()}async function ci(){if(!Je||Jo||document.hidden)return;let e=Je,t=Rt;Jo=!0;try{let o=await ft.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(us),model:qr}});if(t!==Rt)return;let n=JSON.parse(o.body);if(Array.isArray(n.steps))ds=n.steps,us=n.stepsSeq;else n.steps=ds;n.points=Vt(n),n.pointsWide=n.seriesWide?Vt(n,"seriesWide"):null,n.pointsLong=n.seriesLong?Vt(n,"seriesLong"):null,w=n,Yr=performance.now(),nn=0,bs(n)}catch(o){if(t!==Rt)return;nn+=1,ca(o)}finally{if(t===Rt)Jo=!1}}ft.onReady((e)=>{if(Vn(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",!cs){cs=!0,a=ji(),Ss=Go(a.grid),a.output.addEventListener("toggle",()=>{if(w)Ot(w)}),a.history.addEventListener("toggle",()=>{if(w)_t(w)});let t=new ResizeObserver(()=>{if(w)Ot(w),_t(w)});t.observe(a.live),t.observe(a.stepsChart),a.live.addEventListener("pointermove",(s)=>{let l=a.live.getScreenCTM();if(!l)return;let d=new DOMPoint(s.clientX,s.clientY).matrixTransform(l.inverse());if(xt=d.x,Yt=d.y,w)Ot(w)}),a.live.addEventListener("pointerleave",()=>{if(xt=null,Yt=null,w)Ot(w)}),a.live.addEventListener("wheel",(s)=>{if(!w)return;s.preventDefault(),Fo=!0;let l=s.deltaY>0?Lr:1/Lr;ut=Math.min(Wi,Math.max(vt,ut*l)),ss=performance.now()+Ut()},{passive:!1}),a.live.addEventListener("pointerenter",()=>{Fo=!0}),a.live.addEventListener("pointerleave",()=>{Fo=!1,ss=performance.now()+Ut()}),a.stepsChart.addEventListener("wheel",(s)=>{if(!w)return;s.preventDefault(),Vo=!0;let l=Math.min(Pr,pt||Pr),d=At>0?At:pt||l,i=s.deltaY<0?Math.max(l,d*0.8):Math.min(pt||l,d*1.25);At=i>=(pt||l)-0.5?0:i,Bo=performance.now()+Ut()},{passive:!1}),a.stepsChart.addEventListener("pointerenter",()=>{Vo=!0}),a.stepsChart.addEventListener("pointerleave",()=>{Vo=!1,Bo=performance.now()+Ut()}),a.subsDetail.addEventListener("focusin",()=>{rs=performance.now()+Ut()}),a.subsToggle.addEventListener("click",()=>{if(nt=!nt,Nt="",rs=performance.now()+Ut(),w)As(w.subagents?.members??[]);if(nt)la();else zr()}),a.footCopy.addEventListener("click",async()=>{if(!w)return;let s=sa(w);try{if(typeof ft.writeClipboard==="function")await ft.writeClipboard(s);else await navigator.clipboard.writeText(s);Wr(a.footCopy,"copied")}catch(l){a.footCopy.title=String(l?.message??l),Wr(a.footCopy,"copy failed")}}),a.budgetChip.setAttribute("aria-expanded","false"),ft.storage.get(hs).then((s)=>{if(_e=Qi(s),uo=!0,a.budgetChip.disabled=!1,w)bs(w);else sn(null)}).catch((s)=>{a.budgetChip.title=`budget unavailable: ${s?.message??s}`,console.warn("gauge: could not read the budget",s)}),a.budgetChip.addEventListener("click",()=>{if(a.budgetForm.hidden)Zi();else ni()}),a.footCeiling.addEventListener("click",()=>{if(ao=ao==="session"?"turn":"session",a.footCeiling.textContent=ao==="turn"?"turn peak":"tree peak",w)Ot(w)}),a.stepsChart.addEventListener("pointermove",(s)=>{if(lo.length===0||!(qt>0))return;let l=s.clientX-a.stepsChart.getBoundingClientRect().left,d=Math.min(lo.length-1,Math.max(0,Math.floor(l/qt)));if(d===Ye)return;if(Ye=d,w)_t(w)}),a.stepsChart.addEventListener("pointerleave",()=>{if(Ye===null)return;if(Ye=null,w)_t(w)}),a.stepsChart.addEventListener("pointerdown",(s)=>{if(!w||lo.length===0||!(qt>0))return;bt={pan:qe,x:s.clientX,slot:qt},a.stepsChart.setPointerCapture?.(s.pointerId)}),a.stepsChart.addEventListener("pointermove",(s)=>{if(!bt)return;s.preventDefault();let l=(s.clientX-bt.x)/bt.slot;qe=Math.max(0,bt.pan+l),Ye=null,_t(w)});let o=()=>{if(!bt)return;bt=null,Bo=performance.now()+Ut()};a.stepsChart.addEventListener("pointerup",o),a.stepsChart.addEventListener("pointercancel",o);let n=0,c=(s)=>{requestAnimationFrame(c);let l=n?Math.min(200,s-n):16;if(n=s,a&&!document.hidden){let d=performance.now();if(!Fo&&ut!==vt&&d>ss)ut=vt;let i=$e!==ut;if(i){let A=Fe.matches?1:1-Math.exp(-l/$r);if($e+=(ut-$e)*A,Math.abs(ut-$e)<40)$e=ut}let p=Ts||i||xt!==null;if(w&&a.output.open&&(!Fe.matches||i)&&xr(p,Gr,d,Jr))Gr=d,Ot(w);if(!Fe.matches&&w&&a.output.open&&co?.scroll){let A=gs(w)-Qr,m=fs>0?A/$e*fs:0,v=Math.round(Math.max(0,Math.min(ps,m))*100)/100;if(v!==_s)_s=v,co.scroll.setAttribute("transform",`translate(${(-v).toFixed(2)} 0)`)}if(nt&&!a.subsDetail.matches(":hover")&&!a.subsDetail.contains(document.activeElement)&&d>rs)nt=!1,Nt="",zr();if(!Vo&&(At!==0||qe>0)&&d>Bo)At=0,qe=0;let h=At>0?At:pt;if(pt>0&&Math.abs(ot-h)>0.5){let A=Fe.matches?1:1-Math.exp(-l/$r);if(ot+=(h-ot)*A,Math.abs(ot-h)<0.5)ot=h;if(w)_t(w)}}};if(requestAnimationFrame(c),a.footClock){let s=Intl.DateTimeFormat().resolvedOptions().timeZone;a.footClock.title=s?`your time · ${s}`:"your time";let l=()=>{if(a&&!document.hidden)a.footClock.textContent=ei()};l(),setInterval(l,1000)}}a.face.configure(e)});ft.onSession((e)=>{if(!cs)return;let t=e?.model;qr=typeof t==="string"?t:"",tn=typeof e?.title==="string"?e.title:"",Ve=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let o=e?.id??null;if(o===Je&&(o||Lt.childNodes.length))return;a.face.reset(),a.app.setAttribute("data-still","");for(let n of a.app.querySelectorAll(".rail-section"))n.open=Boolean(o)&&n.hasAttribute("data-default-open");if(a.model.textContent=Ve,a.model.title=tn,Ts=!1,a.lastRate.textContent="",a.lastRest.textContent="no finished step yet",ds=[],us=-1,$e=vt,ut=vt,At=0,ot=0,pt=0,qe=0,bt=null,ve=null,nt=!1,Nt="",a.subsDetail.hidden=!0,a.subsDetail.style.maxHeight="",a.subsDetail.style.opacity="",a.subsDetailList.replaceChildren(),a.subsDetailMeta.textContent="",a.subsToggle.hidden=!0,io=null,Qo=null,Ye=null,xt=null,Yt=null,Je=o,w=null,ai(),oo(Ss,{}),a.sessionCount.textContent="",a.costSummary.textContent="",oi({}),ri({}),uo=!0,sn(null),a.statusLabel.textContent=Es.idle,a.tpsSub.textContent="no generation right now",ii([],0,0),_t({steps:[],stepsKnown:0}),Ot({points:[],rates:{avg:0,peak:0}}),a.source.textContent="",a.foot.textContent="",!Je){a.app.style.display="none",li(),on("empty","neutral","No session open","Open a chat and this panel follows it.");return}a.app.style.display="",da()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)ci()});})();
