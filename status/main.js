(()=>{var w="openchamber.sdk",N=1;var Tn=`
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
`;function Ir(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(n)=>{let r=n.target===e?t:n.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let i=o.get(r);if(i!==void 0)clearTimeout(i);o.set(r,setTimeout(()=>{o.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Gi=`(${Ir.toString()})(document);`;var Sn=128,mn=65536;var ko=128;var Io=65536;var yt=1024;var ro=1024;class m extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Oe=(e,t=1024)=>{if(!e.trim()||e.length>t)throw new m("HOST_REJECTED",`Identity must contain 1 to ${t} characters.`)};var yr=8000,Mr=192000,Cr=120000;var Di=(e)=>{let t=[],o=0,n=0;return{push:(r)=>{t.push(r),n+=r.length;while(n-o>e&&t.length>1){let i=t.shift();n-=i?.length??0,o=0}},pull:(r)=>{let i=0;while(i<r.length&&t.length>0){let c=t[0],d=Math.min(r.length-i,c.length-o);if(r.set(c.subarray(o,o+d),i),i+=d,o+=d,o>=c.length)t.shift(),n-=c.length,o=0}r.fill(0,i)},clear:()=>{t.length=0,o=0,n=0}}},wr=({isEnabled:e,envelope:t,nextId:o,send:n,postClose:r})=>{let i=null;return{open:async()=>{if(i)throw new m("HOST_REJECTED","The microphone is already open in this frame.");if(!e())throw new m("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let u=globalThis.AudioContext;if(!(u instanceof Function))throw new m("UNSUPPORTED","This frame has no Web Audio.");let p=new u;if(p.sampleRate<yr||p.sampleRate>Mr)throw p.close().catch(()=>{return}),new m("UNSUPPORTED",`Audio at ${p.sampleRate} Hz is not supported.`);let g=p.state==="suspended"?p.resume().catch(()=>{return}):void 0,P=Di(Math.round(p.sampleRate/4)),q=p.createScriptProcessor(1024,1,1);q.onaudioprocess=(J)=>P.pull(J.outputBuffer.getChannelData(0));let f=p.createMediaStreamDestination();q.connect(f);let B=new Set,H={queue:P,endedListeners:B,release:()=>{q.onaudioprocess=null,q.disconnect(),P.clear();for(let J of f.stream.getTracks())J.stop();p.close().catch(()=>{return})}};i=H;try{let J=await n({...t,type:"microphone-open",id:o(),payload:{sampleRate:p.sampleRate}},Cr);if(!J||!("opened"in J)||J.opened!==!0)throw new m("HOST_REJECTED","Host did not open the microphone.");if(await g,i!==H)throw new m("DISCONNECTED","The microphone closed while it was opening.")}catch(J){if(i===H)i=null;throw H.release(),r(),J}return{stream:f.stream,close:()=>{if(i!==H)return;i=null,H.release(),r()},onEnded:(J)=>(B.add(J),()=>{B.delete(J)})}},handleMessage:(u)=>{if(u.type==="microphone-audio"){i?.queue.push(u.payload.samples);return}let p=i;if(!p)return;i=null,p.release();for(let g of p.endedListeners)try{g(u.payload.reason)}catch(P){console.error(P)}},release:()=>{if(!i)return;r(),i.release(),i=null}}};var Pr=/^[a-z][a-z0-9-]{0,39}$/;var Nr=(e)=>Object(e)===e&&!Array.isArray(e),gn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Ur=(e)=>String(e)===e&&e.length>=1&&e.length<=60,vr=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Lr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!Nr(o)||!Pr.test(o.id)||!Ur(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!gn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!gn(o,["kind","id","label","value","options","disabled"]))return!1;if(!vr(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let r of o.options){if(!Nr(r)||!gn(r,["value","label"])||!vr(r.value)||!Ur(r.label)||n.has(r.value))return!1;n.add(r.value)}if(!n.has(o.value))return!1}return!0};var yo=60,Gr=(e)=>{if(e===null||e===void 0)return{ok:!0,summary:null};if(typeof e!=="string")return{ok:!1,message:`Status summary must be a string of 1 to ${yo} characters, or null.`};let t=e.trim();if(t.length===0)return{ok:!0,summary:null};if(t.length>yo)return{ok:!1,message:`Status summary must be at most ${yo} characters.`};return{ok:!0,summary:t}},Dr=(e,t,o,n)=>({setStatusSummary:(r)=>{let i=n();if(i===void 0)return o("UNSUPPORTED","This host does not support status summaries.");let c=Gr(r);if(!c.ok)return o("HOST_REJECTED",c.message);return e({channel:w,v:N,type:"status-summary",id:t(),payload:{summary:c.summary,scope:i}})}});var Hr=["{id}","{segment}","{segments+}"];var Hc=new Set(Hr);var $r=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Wc=new Set($r);var Mo=20000000,Co=256;var An=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Xr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Fr=128,Br=256,Wr=86400000,Vr=(e,t)=>String(e)===e&&e.length>0&&e.length<=t,On=(e)=>e!==null&&e!==void 0&&Object(e)===e&&Vr(e.providerID,Fr)&&Vr(e.modelID,Br),qi=(e)=>Boolean(e&&"model"in e&&(e.model===null||On(e.model))),Kr=(e,t,o,n)=>({pickModel:async(r={})=>{if(!n())return o("UNSUPPORTED","This OpenChamber cannot show its model picker to extensions.");let i=r.current;if(i!==void 0&&!On(i))return o("HOST_REJECTED","current needs a providerID and a modelID.");let c=await e({channel:w,v:N,type:"pick-model",id:t(),payload:i?{current:{providerID:i.providerID,modelID:i.modelID}}:{}},Wr);if(!qi(c))return o("HOST_REJECTED","Host did not return a model choice.");return c.model}});var Rn=120,bn=500,xn=128,jr=(e)=>Boolean(e&&"delivered"in e&&(e.delivered===!0||e.delivered===!1&&("reason"in e)&&e.reason==="extension-disabled")),zr=(e,t,o,n)=>({notify:async(r)=>{if(!n())return o("UNSUPPORTED","This host does not support extension notifications.");let i=r.title.trim();if(!i||i.length>Rn)return o("HOST_REJECTED",`Notification title must contain 1 to ${Rn} characters.`);let c={title:i};if(r.body!==void 0){let l=r.body.trim();if(!l||l.length>bn)return o("HOST_REJECTED",`Notification body must contain 1 to ${bn} characters.`);c.body=l}if(r.tag!==void 0){let l=r.tag.trim();if(!l||l.length>xn)return o("HOST_REJECTED",`Notification tag must contain 1 to ${xn} characters.`);c.tag=l}if(r.showWhenFocused!==void 0)c.showWhenFocused=r.showWhenFocused;let d=await e({channel:w,v:N,type:"notify",id:t(),payload:c});if(!jr(d))return o("HOST_REJECTED","Host did not return a notification result.");return d}});var Yr=/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;var Ji=new Set(["prototype","constructor"]),wo=(e)=>e!==null&&e!==void 0&&Object(e)!==e&&String(e)===e,kn=(e)=>e===!0||e===!1,Qi=(e)=>wo(e)||Number.isFinite(e)||kn(e);var Dt=(e)=>wo(e)&&Yr.test(e)&&!Ji.has(e);var qr=(e)=>{if(e===null||e===void 0||Array.isArray(e)||Object(e)!==e)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},Ht=(e)=>{if(!qr(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,o])=>o.enumerable);if(t.length>32)return!1;if(!t.every(([o,n])=>("value"in n)&&Dt(o)&&Qi(n.value)))return!1;return new TextEncoder().encode(JSON.stringify(e)).byteLength<=65536},In=(e)=>{if(!qr(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,o])=>o.enumerable);for(let[o,n]of t){if(!("value"in n))return!1;if(o==="options"){if(n.value!==void 0&&!Ht(n.value))return!1}else if(o==="unset"){if(n.value!==void 0){if(!Array.isArray(n.value)||n.value.length>32)return!1;if(!n.value.every((r)=>wo(r)&&Dt(r)))return!1}}else if(o==="replace"){if(n.value!==void 0&&!kn(n.value))return!1}else return!1}return!0},Zi=(e)=>Array.isArray(e)&&e.length<=32&&e.every((t)=>wo(t)&&Dt(t)),No=(e)=>Boolean(e&&"kind"in e&&e.kind==="opencode-plugin-options"&&Ht(e.options)&&Zi(e.secretsSet)&&(e.applied===void 0||kn(e.applied)));var Jr={channel:w,v:N},Qr=(e)=>e.applied===void 0?{options:e.options,secretsSet:e.secretsSet}:{options:e.options,secretsSet:e.secretsSet,applied:e.applied},ea=(e)=>{if(Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},ta=(e)=>Object(e)!==e&&String(e)===e,Zr=({send:e,nextId:t,refuse:o,hostSupportsOptions:n,emit:r})=>{let i=new Set,c=null;return{calls:{getOpenCodePluginOptions:async()=>{if(!n())return o("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");let l=await e({...Jr,type:"opencode-plugin-options-get",id:t()});if(!No(l))return o("HOST_REJECTED","Host did not return OpenCode plugin options.");return Qr(l)},setOpenCodePluginOptions:async(l,u)=>{if(!n())return o("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");if(!Ht(l))return o("HOST_REJECTED","Plugin options must be a bounded JSON object with safe keys.");let p={options:l};if(u!==void 0){if(u===null||Object(u)!==u||!ea(u))return o("HOST_REJECTED","Plugin options update settings must be a plain object.");let P=Object.entries(Object.getOwnPropertyDescriptors(u)).filter(([,q])=>q.enumerable);for(let[q,f]of P)if(!("value"in f)||q!=="unset"&&q!=="replace")return o("HOST_REJECTED","Plugin options update only supports unset and replace.");if(u.unset!==void 0)p.unset=u.unset;if(u.replace!==void 0)p.replace=u.replace}if(!In(p))return o("HOST_REJECTED","Plugin options update is invalid.");let g=await e({...Jr,type:"opencode-plugin-options-set",id:t(),payload:p});if(!No(g))return o("HOST_REJECTED","Host did not return updated OpenCode plugin options.");return Qr(g)},onOpenCodePluginOptions:(l)=>{if(i.add(l),c)l(c);return()=>{i.delete(l)}}},push:({payload:l})=>{if(!Ht(l.options)||!Array.isArray(l.secretsSet)||!l.secretsSet.every((p)=>ta(p)&&Dt(p)))return;let u=l.applied===void 0?{options:l.options,secretsSet:l.secretsSet}:{options:l.options,secretsSet:l.secretsSet,applied:l.applied};c=u,r(i,u)},dispose:()=>{i.clear(),c=null}}};var es=(e,t)=>{let o=(r)=>{e.add(r);let i=t();if(i)r(i);return()=>{e.delete(r)}};return{onReady:o,onLocale:(r)=>{let i=null;return o((c)=>{if(c.locale===i)return;i=c.locale,r(c.locale)})}}};var ts=/^[A-Za-z0-9_-]{1,80}$/;var os=["left","right","top","bottom"];var ns=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of n)if(!ns(r,t+1,o))return!1;return!0},yn=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(yn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(yn)}return String(e)===e||Number.isFinite(e)},Mn=(e)=>{try{if(String(e.id)!==e.id||!ts.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!os.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ns(e.data)||!yn(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}},Cn=(e)=>e?.surface==="block"&&e.block?.placement==="popover"?e.block.name:null,rs=(e,t)=>(o)=>{if(!("key"in o)||o.key!=="Escape")return;let n=e(),r=n?.surface==="popover"?n.popover?.id:Cn(n);if(!r)return;o.preventDefault(),t(r)};var ss=/^[0-9a-f]{7,64}$/i,is=(e)=>ss.test(e),wn=255,as=(e,t,o)=>({openSurface:(n,r)=>e({channel:w,v:N,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:n}:{surfaceId:n,options:r}}),openCommit:(n)=>is(n)?e({channel:w,v:N,type:"open-commit",id:t(),payload:{sha:n}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let r=n.trim();if(!r||r.length>wn)return o(`Base must contain 1 to ${wn} characters.`);return e({channel:w,v:N,type:"open-walkthrough",id:t(),payload:{base:r}})}});var oa=(e)=>e<=31||e>=127&&e<=159||e===1564||e===8206||e===8207||e>=8234&&e<=8238||e>=8294&&e<=8297,cs=(e)=>{if(e===void 0||String(e)!==e)return;let t="";for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);t+=oa(r)?" ":e[n]}let o=t.replace(/\s+/g," ").trim().slice(0,200).trim();return o.length>0?o:void 0},ls=(e)=>{if(!e.dirty)return{dirty:!1};let t=cs(e.reason);return t?{dirty:!0,reason:t}:{dirty:!0}},ds=(e)=>{let t=null,o=null,n=(r)=>{if(!e.canPost()||!e.isSupported())return;if(o&&o.dirty===r.dirty&&o.reason===r.reason)return;o={dirty:r.dirty,reason:r.reason},e.post({...e.envelope,type:"page-dirty",payload:r})};return{report:(r)=>{if(!e.canPost()||!r||r.dirty!==!0&&r.dirty!==!1)return;let i=ls(r);if(!e.hasReady()){t=i;return}n(i)},onReady:(r)=>{if(!r){t=null,o=null;return}if(t!==null){let i=t;t=null,n(i)}},dispose:()=>{t=null,o=null}}};var Un=2000;var ps=["file","directory","other","missing"],vn=(e)=>Boolean(e&&"sessionId"in e),Pn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Uo=500,vo=32000,_s=16000,Es=128,fs=200,Po=2000,hs=16000,Ts=80,Ss=200,ms=16000;var gs=2000;var Ln=20000,Lo=1024,Go=2000000;var Do=64000,Ho=8000,Gn=4000;var Dn=960000;var As=999,Os=1e4,so=500,$o=1024,Hn=512,Xo=2048,io=32,$n=120000,Rs=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","TOO_MANY_NOTIFICATIONS","UNSUPPORTED"],bs=["stopped","starting","ready","failed"],na=new Set(Rs),xs=(e)=>na.has(e),ks=(e)=>e&&xs(e)?e:"HOST_REJECTED",$t=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every($t);if(Object(e)===e)return Object.values(e).every($t);return!1},Is=(e)=>$t(e)&&JSON.stringify(e).length<=ms,us=(e)=>e?.trim().slice(0,Ss)??"",Nt=(e)=>{let t=e.id.trim().slice(0,Es),o=e.title.trim().slice(0,fs),n=e.url.trim().slice(0,Po),r=e.text?.trim().slice(0,hs),i=e.author?.trim().slice(0,Ts),c=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:c};if(r)d.text=r;if(i)d.author=i;if(c==="pull"){let l=us(e.branches?.head),u=us(e.branches?.base);if(l&&u)d.branches={head:l,base:u}}if(Is(e.data))d.data=e.data;return d},Xn=(e)=>{let t=Nt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Vn=(e)=>{let t={text:e.text.trim().slice(0,_s)};if(e.send)t.send=!0;return t},Fn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(As,Math.max(0,Math.round(e)))},Bn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Os,Math.max(0,Math.ceil(e)))};var Xt=(e)=>e.length>0&&e.length<=Lo&&!e.includes("\x00")&&!e.includes("\\");var ao=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>gs)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},ra=new Set(bs),Wn=(e)=>Boolean(e&&"status"in e&&ra.has(String(e.status))&&!("body"in e)),Kn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),jn=(e)=>Boolean(e&&"written"in e&&e.written===!0),zn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),sa=new Set(ps),Yn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&sa.has(String(e.kind))&&Number.isFinite(e.size)),qn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ia=new Set(["workspace","shells","knowledge","workflow-runs","ready","directory","session","connection","settings","opencode-plugin-options","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),aa=(e)=>Object(e)===e?e:null,Nn=(e)=>String(e)===e&&e.length>0,ca=(e)=>{if(!Nn(e.id))return null;if(e.ok===!0){let t={channel:w,v:N,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Nn(e.error))return{channel:w,v:N,type:"result",id:e.id,ok:!1,error:e.error,code:ks(Nn(e.code)?e.code:void 0)};return null},Jn=(e)=>{let t=aa(e);if(!t||t.channel!==w||t.v!==N)return null;if(t.type==="result")return ca(t);if(!ia.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ys=(e,t,o,n)=>{let r={channel:w,v:N},i=(d)=>d!==void 0&&(!d.trim()||d.length>1024),c=()=>o("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(i(d.sessionId))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return c();return e({...r,type:"session-link",id:t(),payload:{...Nt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:l})=>{if(i(l))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return c();let u=d.trim().slice(0,Po);if(!u)return o("BAD_PATH","A link URL is required.");return e({...r,type:"session-unlink",id:t(),payload:{url:u,sessionId:l}})}}};var Qn=67108864,Ms=300000,Vo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Cs=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),ws=(e,t,o,n,r)=>{async function i(c){if(!ao(c.path))return n();let d=c.responseType==="bytes",l=c.bytes!==void 0||d;if(l&&!r())return o("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(c.bytes!==void 0){if(!(c.bytes instanceof Uint8Array)||c.body!==void 0||c.method==="GET")return o("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(c.bytes.byteLength>Qn)return o("FILE_TOO_LARGE",`Bytes are over ${Qn}.`)}let u={channel:w,v:N,type:"service-request",id:t(),payload:c},p=await(l?e(u,Ms):e(u));if(d){if(Cs(p))return p}else if(Vo(p))return p;return o("HOST_REJECTED","Host service request result was empty.")}return i};var Ns=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let o=String(t.mime),n=String(t.dataUrl),r=t.background===null?null:String(t.background);return o===t.mime&&o.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let o=String(t.symbol),n=t.color===null?null:String(t.color);return o===t.symbol&&o.length>0&&(n===null||n===t.color)}return!1};var Us=(e,t,o,n)=>{let r={channel:w,v:N},i=async(c)=>{if(c.kind!=="projects")o(c.projectId);let d=await e({...r,type:"workspace-read",id:t(),payload:c});if(!d||!("kind"in d)||!("state"in d)||d.kind!==c.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let c=await i({kind:"projects"});if(c.kind!=="projects")return n("Expected projects.");return c},getProjectIcon:async(c)=>{o(c);let d=await e({...r,type:"project-icon",id:t(),payload:{projectId:c}});if(!Ns(d))return n("Host did not return a project icon.");return d},listWorktrees:async(c)=>{let d=await i({kind:"worktrees",projectId:c});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(c)=>{let d=await i({kind:"sessions",projectId:c});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var Vt={channel:w,v:N},Zn=(e)=>Number.isSafeInteger(e)&&e>=0,vs=(e)=>Array.isArray(e.plans)&&Array.isArray(e.todos)&&Zn(e.plansTotal)&&Zn(e.todosTotal)&&(e.complete===!0||e.complete===!1)&&["ready","loading","error"].includes(e.state),Ps=({send:e,post:t,nextId:o,isDisposed:n,emit:r})=>{let i=new Map;return{calls:{listKnowledge:async(d,l)=>{Oe(d,yt);let{plansOffset:u,todosOffset:p}=l??{};if([u,p].some((P)=>P!==void 0&&!Zn(P)))throw new m("HOST_REJECTED","Knowledge offsets must be non-negative safe integers.");let g=await e({...Vt,type:"knowledge-list",id:o(),payload:{projectId:d,plansOffset:u,todosOffset:p}});if(!g||!("kind"in g)||g.kind!=="knowledge"||g.projectId!==d||!vs(g))throw new m("HOST_REJECTED","Host did not return project knowledge.");return g},onKnowledge:async(d,l)=>{Oe(d,yt);let u=o(),p=()=>{if(!i.delete(u)||n())return;t({...Vt,type:"knowledge-unsubscribe",id:o(),payload:{subscriptionId:u}})};i.set(u,(g)=>{if(g?.kind==="knowledge"&&g.projectId===d&&vs(g))l(g)});try{await e({...Vt,type:"knowledge-subscribe",id:o(),payload:{subscriptionId:u,projectId:d}})}catch(g){throw p(),g}return p},readKnowledgePlan:async(d,l)=>{Oe(d,yt),Oe(l,yt);let u=await e({...Vt,type:"knowledge-read-plan",id:o(),payload:{projectId:d,planId:l}});if(!u||!("id"in u)||u.id!==l||!("title"in u)||String(u.title)!==u.title||!("body"in u)||String(u.body)!==u.body)throw new m("HOST_REJECTED","Host did not return a project plan.");return{id:u.id,title:u.title,body:u.body}},openKnowledgePlan:async(d,l)=>{Oe(d,yt),Oe(l,yt),await e({...Vt,type:"knowledge-open-plan",id:o(),payload:{projectId:d,planId:l}})}},push:({payload:d})=>{let l=i.get(d.subscriptionId);if(l)r([l],d.snapshot)},dispose:()=>{for(let d of i.keys())t({...Vt,type:"knowledge-unsubscribe",id:o(),payload:{subscriptionId:d}});i.clear()}}};var Fo={channel:w,v:N},Ls=(e,t)=>Boolean(e&&"kind"in e&&e.kind==="workflow-runs"&&e.sessionId===t&&Array.isArray(e.runs)&&Number.isSafeInteger(e.runsTotal)&&e.runsTotal>=0&&(e.complete===!0||e.complete===!1)&&["loading","ready","error","unavailable"].includes(e.state)),Gs=({send:e,post:t,nextId:o,isDisposed:n,emit:r})=>{let i=new Map,c=(l)=>t({...Fo,type:"workflow-runs-unsubscribe",id:o(),payload:{subscriptionId:l}});return{calls:{listWorkflowRuns:async(l,u)=>{Oe(l,ro);let{runsOffset:p}=u??{};if(p!==void 0&&(!Number.isSafeInteger(p)||p<0))throw new m("HOST_REJECTED","Workflow run offset must be a non-negative safe integer.");let g=await e({...Fo,type:"workflow-runs-list",id:o(),payload:{sessionId:l,runsOffset:p}});if(!Ls(g,l))throw new m("HOST_REJECTED","Host did not return workflow runs for that session.");return g},onWorkflowRuns:async(l,u)=>{Oe(l,ro);let p=o(),g=()=>{if(i.delete(p)&&!n())c(p)};i.set(p,{sessionId:l,listener:u});try{await e({...Fo,type:"workflow-runs-subscribe",id:o(),payload:{subscriptionId:p,sessionId:l}})}catch(P){throw g(),P}return g},openWorkflowRun:async(l,u)=>{Oe(l,ro),Oe(u,ro),await e({...Fo,type:"workflow-run-open",id:o(),payload:{sessionId:l,runId:u}})}},push:({payload:l})=>{let u=i.get(l.subscriptionId);if(!u||!Ls(l.snapshot,u.sessionId))return;if(l.terminal===!0)i.delete(l.subscriptionId);r([u.listener],l.snapshot)},dispose:()=>{for(let l of i.keys())c(l);i.clear()}}};var Ds=(e)=>{let t=Ps(e),o=Gs(e);return{calls:{...t.calls,...o.calls},push:(n)=>{if(n.type==="knowledge")t.push(n);else o.push(n)},dispose:()=>{t.dispose(),o.dispose()}}};var Ut=100,Hs=20,$s=128,Xs=1024;var la=(e)=>e==="any"||e==="me"||e==="created",da=(e)=>e==="all"||e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",tr=(e,t,o)=>{let n=e.trim();if(!n||n.length>t)throw new m("HOST_REJECTED",`${o} must contain 1 to ${t} characters.`);return n},er=(e,t,o)=>e===void 0?void 0:tr(e,t,o),ua=(e)=>{let t={},o=er(e.query,Hn,"Query");if(o!==void 0)t.query=o;let n=er(e.cursor,Xo,"Cursor");if(n!==void 0)t.cursor=n;let r=er(e.state,io,"State filter");if(r!==void 0)t.state=r;if(e.people!==void 0){if(!la(e.people))throw new m("HOST_REJECTED",`Unknown people filter: ${String(e.people)}`);t.people=e.people}if(e.priority!==void 0){if(!da(e.priority))throw new m("HOST_REJECTED",`Unknown priority filter: ${String(e.priority)}`);t.priority=e.priority}if(e.containerId===null)t.containerId=null;else if(e.containerId!==void 0)t.containerId=tr(e.containerId,$o,"Container id");return t},pa=(e)=>e==="triage"||e==="backlog"||e==="todo"||e==="in-progress"||e==="done"||e==="canceled",_a=(e)=>e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",Ea=(e)=>e==="project"||e==="board"||e==="sprint",Je=(e,t)=>String(e)===e&&e.length>=1&&e.length<=t,co=(e,t)=>String(e)===e&&e.length<=t,Ot=(e,t)=>e===null||e===void 0||co(e,t),fa=(e)=>Je(e,2048)&&/^https?:\/\//i.test(e)&&URL.canParse(e),Vs=(e)=>Object(e)===e&&!Array.isArray(e)&&Ot(e.name,256)&&Ot(e.avatarUrl,2048),ha=(e)=>Object(e)===e&&!Array.isArray(e)&&(e.id===null||Je(e.id,1024))&&co(e.name,256)&&(e.category===null||pa(e.category)),Ta=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.id,1024)&&Je(e.name,256)&&Ot(e.color,32),Sa=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.id,1024)&&Je(e.label,$s)&&co(e.value,Xs),ma=(e)=>Object(e)===e&&!Array.isArray(e)&&Number.isInteger(e.total)&&e.total>=0&&Number.isInteger(e.done)&&e.done>=0&&(e.more===!0||e.more===!1),ga=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.id,1024)&&Ot(e.key,64)&&Je(e.name,256),Aa=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.id,1024)&&Ot(e.key,64)&&Je(e.name,256)&&(e.kind===void 0||Ea(e.kind))&&(e.parent===void 0||e.parent===null||ga(e.parent)),Bo=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.provider,256)&&Je(e.id,1024)&&Je(e.identifier,128)&&co(e.title,4096)&&fa(e.url)&&(e.state===null||ha(e.state))&&(e.priority===void 0||e.priority===null||_a(e.priority))&&(e.labels===void 0||Array.isArray(e.labels)&&e.labels.length<=Ut&&e.labels.every(Ta))&&(e.fields===void 0||Array.isArray(e.fields)&&e.fields.length<=Hs&&e.fields.every(Sa))&&(e.assignee===void 0||e.assignee===null||Vs(e.assignee))&&(e.container===void 0||e.container===null||Aa(e.container))&&(e.progress===void 0||e.progress===null||ma(e.progress))&&Ot(e.updatedAt,64)&&(e.parent===void 0||e.parent===null||Bo(e.parent)),Oa=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.id,1024)&&co(e.body,65536)&&Ot(e.createdAt,64)&&(e.author===null||Vs(e.author)),Ra=(e)=>Bo(e)&&Ot(e.description,262144)&&(e.comments===void 0||Array.isArray(e.comments)&&e.comments.length<=Ut&&e.comments.every(Oa))&&(e.children===void 0||Array.isArray(e.children)&&e.children.length<=Ut&&e.children.every(Bo))&&(e.childrenMore===void 0||e.childrenMore===!0||e.childrenMore===!1),ba=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&Array.isArray(e.items)&&e.items.length<=Ut&&e.items.every(Bo)&&Ot(e.cursor,Xo)&&(e.hasMore===!0||e.hasMore===!1)},xa=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&(e.item===null||Ra(e.item))},ka=(e)=>Object(e)===e&&!Array.isArray(e)&&Je(e.name,256)&&Array.isArray(e.stateFilters)&&e.stateFilters.length<=io&&e.stateFilters.every((t)=>Je(t,io))&&(e.people===!0||e.people===!1)&&(e.priority===!0||e.priority===!1),Fs=(e,t)=>{if(!e||!("op"in e)||!("result"in e)||t!==void 0&&e.op!==t)return!1;if(e.op==="list")return ba(e.result);if(e.op==="get")return xa(e.result);if(e.op==="filters")return ka(e.result);return!1},or=({envelope:e,nextId:t,send:o})=>{let n=async(r)=>{let i=await o({...e,type:"tracker",id:t(),payload:r});if(!Fs(i,r.op))throw new m("HOST_REJECTED","Host did not return tracker data.");return i};return{list:async(r={})=>{let i=await n({op:"list",options:ua(r)});if(i.op!=="list")throw new m("HOST_REJECTED","Host did not return tracker items.");return i.result},get:async(r)=>{let i=await n({op:"get",id:tr(r,$o,"Item id")});if(i.op!=="get")throw new m("HOST_REJECTED","Host did not return the tracker item.");return i.result},filters:async()=>{let r=await n({op:"filters"});if(r.op!=="filters")throw new m("HOST_REJECTED","Host did not return tracker filters.");return r.result}}};var Ia=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ya=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",Bs=()=>Promise.reject(new m("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Wo=()=>Promise.reject(new m("BAD_PATH",`File path must be 1 to ${Lo} characters without NUL or backslash.`)),Ko=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new m("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},G=(e)=>(e.value+=1,`oc-${e.value}`),nr=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new m("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((s)=>s===t.parent),n=e.requestTimeoutMs??Ln,r=e.trackerTimeoutMs??$n,i=new Set,c=new Set,d=new Set,l=new Set,u=new Set,p=new Set,g=new Set,P=new Set,q=new Set,f=new Set,B=new Set,H=new Set,J=[],Ve=null,T=null,j=new Set,pe=new Set,ue=null,x=null,ne=!1,_e=new Map,Te=new Map,re=new Map,F=!1,b={value:0},A=null,se=null,Ee=!1,ye=!1,Ge=null,Ke=(s)=>{if(!s)return null;return{sessionId:s.id,phase:s.busy?"started":"completed"}},X=(s)=>{t.parent.postMessage(s,"*")},ct=()=>{if(F||t.parent===t||H.size===0||A?.features?.lateGenerateResults!==!0)return;X({channel:w,v:N,type:"generate-late-listen"})},z=(s,a)=>{for(let R of s)try{R(a)}catch(k){console.error(k)}},St=(s)=>{if(!(s instanceof MessageEvent))return;if(!o(s.source))return;let a=Jn(s.data);if(!a)return;if(a.type==="workspace"){let k=Te.get(a.payload.subscriptionId);if(k)z([k],a.payload.snapshot);return}if(a.type==="shells"){let k=re.get(a.payload.subscriptionId);if(k)z([k],a.payload.snapshot);return}if(a.type==="knowledge"||a.type==="workflow-runs")return Ce.push(a);if(a.type==="opencode-plugin-options")return Ne.push(a);if(a.type==="microphone-audio"||a.type==="microphone-ended"){Me.handleMessage(a);return}if(a.type==="ready"){if(A=a.payload,se=Ke(a.payload.session),v.onReady(a.payload.features?.pageDirtyGuard===!0),z(i,a.payload),z(c,a.payload.directory),z(d,a.payload.session),se)z(l,se);if(z(u,a.payload.connection),z(p,a.payload.settings),z(g,a.payload.item),a.payload.block)z(P,a.payload.block);ct();return}if(a.type==="service-event"){z(q,a.payload);return}if(a.type==="generate-late"){if(H.size===0)J.push(a.payload);else z(H,a.payload);return}if(a.type==="directory"){if(A)A={...A,directory:a.payload.directory};z(c,a.payload.directory);return}if(a.type==="session"){if(A)A={...A,session:a.payload.session};if(!a.payload.session)se=null;else if(se?.sessionId!==a.payload.session.id)se=Ke(a.payload.session);z(d,a.payload.session);return}if(a.type==="session-lifecycle"){se=a.payload,z(l,a.payload);return}if(a.type==="connection"){if(A)A={...A,connection:a.payload.connection};z(u,a.payload.connection);return}if(a.type==="settings"){if(A)A={...A,settings:a.payload.settings};z(p,a.payload.settings);return}if(a.type==="item"){if(A)A={...A,item:a.payload.item};z(g,a.payload.item);let k=s.ports[0];k?.postMessage(null),k?.close();return}if(a.type==="status-control-event"){z(f,a.payload);return}if(a.type==="popover-closed"){z(B,a.payload);return}if(a.type==="action"){let k=(ce)=>{if(!F)X({channel:w,v:N,type:"action-result",id:a.id,payload:ce})},ie=T;if(!ie){k({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ie(a.payload)).then(()=>k({ok:!0}),(ce)=>{let oe=(ce instanceof Error?ce.message:String(ce)).trim();k({ok:!1,error:(oe||"Action failed.").slice(0,so)})});return}if(a.type==="file-open"){let k=a.payload;if(x&&Xr(x,k))return;x=k,z(j,a.payload);return}if(a.type==="file-saved"){z(pe,a.payload.version);return}if(a.type==="file-snapshot"){let k=(oe)=>{if(!F)X({channel:w,v:N,type:"file-snapshot-result",id:a.id,payload:oe})},ie=(oe)=>k({error:(oe.trim()||"Could not read the edited file.").slice(0,so)}),ce=ue;if(!ce){ie("This extension does not edit files.");return}Promise.resolve().then(()=>ce(a.payload.purpose)).then((oe)=>{if(An(oe)>Mo){ie(`The file is over ${Mo} ${"bytes"in oe?"bytes":"characters"}.`);return}if(oe.version.length>Co){ie(`The snapshot version is over ${Co} characters.`);return}k({snapshot:"bytes"in oe?{bytes:oe.bytes,version:oe.version}:{content:oe.content,version:oe.version}})},(oe)=>ie(oe instanceof Error?oe.message:String(oe)));return}if(a.type==="resolve"){let k=(ce)=>{X({channel:w,v:N,type:"resolve-result",id:a.id,payload:ce})},ie=Ve;if(!ie){k({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ie(a.payload)).then((ce)=>k({item:ce?Nt(ce):null}),(ce)=>{let oe=(ce instanceof Error?ce.message:String(ce)).trim();k({error:(oe||"Command failed.").slice(0,so)})});return}let R=_e.get(a.id);if(!R)return;if(clearTimeout(R.timer),_e.delete(a.id),a.ok){R.resolve(a.payload);return}R.reject(new m(a.code,a.error))},Q=(s,a=n)=>{if(F||t.parent===t)return Promise.reject(new m("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((R,k)=>{let ie=setTimeout(()=>{_e.delete(s.id),k(new m("HOST_TIMEOUT","Host did not answer in time."))},a);_e.set(s.id,{resolve:R,reject:k,timer:ie}),X(s)})},Z=(s)=>Q(s).then(()=>{return}),S={channel:w,v:N},D=(s)=>{if(!F&&t.parent!==t)X(s)},v=ds({envelope:S,canPost:()=>!F&&t.parent!==t,hasReady:()=>A!==null,isSupported:()=>A?.features?.pageDirtyGuard===!0,post:D}),De=()=>D({...S,type:"file-save"}),Me=wr({isEnabled:()=>A?.features?.microphone===!0,envelope:S,nextId:()=>G(b),send:Q,postClose:()=>{if(!F&&t.parent!==t)X({...S,type:"microphone-close",id:G(b)})}}),ke=(s)=>{if(!Ia(s)||!ya(s))return;s.preventDefault(),De()},fe=rs(()=>A,(s)=>{L(s,"escape").catch(()=>{return})}),Re=()=>{let s=A?.surface==="popover"?A.popover:void 0;if(!s)return;let a=Ee||ye;if(Ge===a)return;Ge=a,ee(s.id,a).catch(()=>{return})},te=()=>{if(A?.surface!=="popover"||Ee)return;Ee=!0,Re()},je=(s)=>{if(A?.surface!=="popover"||s.relatedTarget!==null||!Ee)return;Ee=!1,Re()},ge=()=>{if(A?.surface!=="popover"||ye)return;ye=!0,Re()},be=()=>{if(A?.surface!=="popover"||!ye)return;ye=!1,Re()},He=async(s,a)=>{if(s.kind!=="projects")Oe(s.projectId);let R=G(b);Te.set(R,a);try{await Z({...S,type:"workspace-subscribe",id:G(b),payload:{subscriptionId:R,query:s}})}catch(k){if(Te.delete(R),!F)X({...S,type:"workspace-unsubscribe",id:G(b),payload:{subscriptionId:R}});throw k}return()=>{if(!Te.delete(R)||F)return;X({...S,type:"workspace-unsubscribe",id:G(b),payload:{subscriptionId:R}})}},Qe=async(s,a)=>{if(s.kind==="session")Oe(s.sessionId);if(s.kind==="project")Oe(s.projectId);let R=G(b);re.set(R,a);try{await Z({...S,type:"shells-subscribe",id:G(b),payload:{subscriptionId:R,scope:s}})}catch(k){if(re.delete(R),!F)X({...S,type:"shells-unsubscribe",id:G(b),payload:{subscriptionId:R}});throw k}return()=>{if(!re.delete(R)||F)return;X({...S,type:"shells-unsubscribe",id:G(b),payload:{subscriptionId:R}})}},Se=async(s)=>{if("key"in s&&(s.key.length===0||s.key.length>Sn))throw new m("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(s.op==="set"&&!$t(s.value))throw new m("HOST_REJECTED","Storage values must be JSON.");if(s.op==="set"&&new TextEncoder().encode(JSON.stringify(s.value)).length>mn)throw new m("HOST_REJECTED","Storage value exceeds 64 KiB.");if(s.scope==="device"&&A?.features?.deviceStorage!==!0)throw new m("UNSUPPORTED","This host does not support device storage.");let a=await Q({...S,type:"storage",id:G(b),payload:s});if(!a||!("storage"in a)||a.op!==s.op)throw new m("HOST_REJECTED","Host did not return storage data.");return a},L=(s,a)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===s)&&Cn(A)!==s?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):Z({...S,type:"popover-close",id:G(b),payload:a?{id:s,reason:a}:{id:s}}),ee=(s,a)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===s)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):Z({...S,type:"popover-anchor",id:G(b),payload:{id:s,active:a}}),Ce=Ds({send:Q,post:X,emit:z,nextId:()=>G(b),isDisposed:()=>F}),Ne=Zr({send:Q,emit:z,nextId:()=>G(b),refuse:(s,a)=>Promise.reject(new m(s,a)),hostSupportsOptions:()=>A?.features?.opencodePluginOptions===!0});return t.addEventListener("message",St),X({...S,type:"hello"}),t.addEventListener("keydown",fe,!0),t.addEventListener("pointerover",te),t.addEventListener("pointermove",te),t.addEventListener("pointerout",je),t.addEventListener("focus",ge),t.addEventListener("blur",be),{onAction:(s)=>(T=s,()=>{if(T===s)T=null}),...Us(Q,()=>G(b),Oe,(s)=>Promise.reject(new m("HOST_REJECTED",s))),onProjects:(s)=>He({kind:"projects"},(a)=>{if(a.kind==="projects")s(a)}),onWorktrees:(s,a)=>He({kind:"worktrees",projectId:s},(R)=>{if(R.kind==="worktrees")a(R)}),onSessions:(s,a)=>He({kind:"sessions",projectId:s},(R)=>{if(R.kind==="sessions")a(R)}),onRunningShells:(s,a)=>Qe(s,a),...Ce.calls,readShellOutput:async(s,a)=>{Oe(s,ko);let R=a?.cursor;if(R!==void 0&&(!Number.isInteger(R)||R<0))throw new m("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let k=a?.tailBytes;if(k!==void 0&&(!Number.isInteger(k)||k<1||k>Io))throw new m("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Io}.`);let ce=await Q({...S,type:"shell-output",id:G(b),payload:{shellId:s,cursor:R,tailBytes:k}});if(!ce||typeof ce.output!=="string"||!Number.isFinite(ce.cursor))throw new m("HOST_REJECTED","Host did not return shell output.");return ce},stopShell:async(s)=>{if(Oe(s,ko),(await Q({...S,type:"shell-stop",id:G(b),payload:{shellId:s}}))?.stopped!==!0)throw new m("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(s,a)=>{Oe(s),await Z({...S,type:"open-session",id:G(b),payload:{sessionId:s,messageId:a?.messageId}})},storage:{get:async(s,a)=>{let R=Ko(a),k={op:"get",key:s};if(R)k.scope=R;let ie=await Se(k);return ie.op==="get"&&ie.found?ie.value:void 0},set:async(s,a,R)=>{let k=Ko(R),ie={op:"set",key:s,value:a};if(k)ie.scope=k;await Se(ie)},delete:async(s,a)=>{let R=Ko(a),k={op:"delete",key:s};if(R)k.scope=R;await Se(k)},keys:async(s)=>{let a=Ko(s),R={op:"keys"};if(a)R.scope=a;let k=await Se(R);if(k.op!=="keys")throw new m("HOST_REJECTED","Expected storage keys.");return k.keys}},...es(i,()=>A),onDirectory:(s)=>{if(c.add(s),A)s(A.directory);return()=>{c.delete(s)}},onSession:(s)=>{if(d.add(s),A)s(A.session);return()=>{d.delete(s)}},onSessionLifecycle:(s)=>{if(l.add(s),se)s(se);return()=>{l.delete(s)}},onConnection:(s)=>{if(u.add(s),A)s(A.connection);return()=>{u.delete(s)}},onSettings:(s)=>{if(p.add(s),A)s(A.settings);return()=>{p.delete(s)}},onItem:(s)=>{if(g.add(s),A)s(A.item);return()=>{g.delete(s)}},onBlock:(s)=>{if(P.add(s),A?.block)s(A.block);return()=>{P.delete(s)}},onServiceEvent:(s)=>(q.add(s),()=>{q.delete(s)}),onStatusControl:(s)=>(f.add(s),()=>{f.delete(s)}),onPopoverClosed:(s)=>(B.add(s),()=>{B.delete(s)}),setStatusControls:(s)=>{if(A?.features?.statusControls!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support status controls."));if(!Lr(s))return Promise.reject(new m("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Z({...S,type:"status-controls",id:G(b),payload:{controls:s}})},openPopover:(s)=>{if(A?.features?.popovers!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support popovers."));if(!Mn(s))return Promise.reject(new m("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Z({...S,type:"popover-open",id:G(b),payload:s})},closePopover:L,setPopoverAnchorActive:ee,onResolve:(s)=>(Ve=s,()=>{if(Ve===s)Ve=null}),toast:(s)=>{let a=s.message.trim();if(!a||a.length>Uo)return Promise.reject(new m("HOST_REJECTED",`Toast message must contain 1 to ${Uo} characters.`));if(s.copy&&s.copy!==!0&&(!s.copy.text.length||s.copy.text.length>vo))return Promise.reject(new m("HOST_REJECTED",`Toast copy text must contain 1 to ${vo} characters.`));return Z({channel:w,v:N,type:"toast",id:G(b),payload:{...s,message:a}})},openUrl:(s)=>Z({channel:w,v:N,type:"open-url",id:G(b),payload:{url:s}}),...as(Z,()=>G(b),(s)=>Promise.reject(new m("HOST_REJECTED",s))),answerBlock:(s)=>Z({channel:w,v:N,type:"block-answer",id:G(b),payload:{text:s.trim().slice(0,Un)}}),writeClipboard:(s)=>Z({channel:w,v:N,type:"clipboard-write",id:G(b),payload:{text:s}}),compose:(s)=>Z({channel:w,v:N,type:"compose",id:G(b),payload:s}),attach:(s)=>Z({channel:w,v:N,type:"attach",id:G(b),payload:Nt(s)}),startSession:async(s)=>{if(s.projectId!==void 0)Oe(s.projectId);let a=s.worktree;if(a&&a!==!0)if(a.kind==="existing")Oe(a.directory);else{if(a.name!==void 0)Oe(a.name,200);if(a.baseBranch!==void 0)Oe(a.baseBranch,200)}let R=await Q({channel:w,v:N,type:"start-session",id:G(b),payload:Xn(s)},e.requestTimeoutMs??180000);if(!vn(R))throw new m("HOST_REJECTED","Host did not return a session.");return R},prompt:(s)=>Q({channel:w,v:N,type:"prompt",id:G(b),payload:Vn(s)}).then((a)=>{if(!Pn(a))throw new m("HOST_REJECTED","Host did not return a prompt result.");return a}),...ys(Z,()=>G(b),(s,a)=>Promise.reject(new m(s,a)),()=>A?.features?.sessionLinks===!0),...Kr(Q,()=>G(b),(s,a)=>Promise.reject(new m(s,a)),()=>A?.features?.modelPicker===!0),...zr(Q,()=>G(b),(s,a)=>Promise.reject(new m(s,a)),()=>A?.features?.notify===!0),...Dr(Z,()=>G(b),(s,a)=>Promise.reject(new m(s,a)),()=>A?.features?.statusSummary===!0?A.statusScope:void 0),...Ne.calls,close:()=>Z({channel:w,v:N,type:"close",id:G(b)}),oauthStart:()=>Z({channel:w,v:N,type:"oauth-start",id:G(b)}),oauthDisconnect:()=>Z({channel:w,v:N,type:"oauth-disconnect",id:G(b)}),request:(s)=>(ao(s.path)?Q({channel:w,v:N,type:"request",id:G(b),payload:s}):Bs()).then((a)=>{if(!Vo(a))throw new m("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:ws(Q,()=>G(b),(s,a)=>Promise.reject(new m(s,a)),Bs,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>Q({channel:w,v:N,type:"service-status",id:G(b)}).then((s)=>{if(!Wn(s))throw new m("HOST_REJECTED","Host did not return service status.");return s}),tracker:or({envelope:S,nextId:()=>G(b),send:(s)=>Q(s,r)}),readFile:(s)=>(Xt(s)?Q({channel:w,v:N,type:"file-read",id:G(b),payload:{path:s}}):Wo()).then((a)=>{if(!Kn(a))throw new m("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(s,a)=>{if(!Xt(s))return Wo();if(a.length>Go)return Promise.reject(new m("FILE_TOO_LARGE",`Content is over ${Go} characters.`));return Q({channel:w,v:N,type:"file-write",id:G(b),payload:{path:s,content:a}}).then((R)=>{if(!jn(R))throw new m("HOST_REJECTED","Host did not confirm the write.");return R})},listDir:(s)=>(Xt(s)?Q({channel:w,v:N,type:"file-list",id:G(b),payload:{path:s}}):Wo()).then((a)=>{if(!zn(a))throw new m("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(s)=>(Xt(s)?Q({channel:w,v:N,type:"file-stat",id:G(b),payload:{path:s}}):Wo()).then((a)=>{if(!Yn(a))throw new m("HOST_REJECTED","Host did not return file status.");return a}),generate:(s)=>{let a=s.prompt.trim(),R=s.system?.trim();if(a.length===0||a.length>Do)return Promise.reject(new m("HOST_REJECTED",`Prompt must be 1 to ${Do} characters.`));if(R!==void 0&&(R.length===0||R.length>Ho))return Promise.reject(new m("HOST_REJECTED",`System prompt must be 1 to ${Ho} characters.`));let k=s.maxOutputTokens===void 0?void 0:Math.min(Gn,Math.max(1,Math.floor(s.maxOutputTokens)));if(k!==void 0&&!Number.isFinite(k))return Promise.reject(new m("HOST_REJECTED","maxOutputTokens must be a number."));let ie={prompt:a};if(R!==void 0)ie.system=R;if(k!==void 0)ie.maxOutputTokens=k;return Q({channel:w,v:N,type:"generate",id:G(b),payload:ie},e.requestTimeoutMs??Dn).then((ce)=>{if(!qn(ce))throw new m("HOST_REJECTED","Host did not return generated text.");return ce})},onLateGenerateResult:(s)=>{H.add(s);for(let a of J.splice(0))z([s],a);return ct(),()=>{H.delete(s)}},openMicrophone:Me.open,setBadge:(s)=>Z({channel:w,v:N,type:"badge",id:G(b),payload:{count:Fn(s)}}),setHeight:(s)=>Z({channel:w,v:N,type:"resize",id:G(b),payload:{height:Bn(s)}}),onFileOpen:(s)=>{if(j.add(s),!ne)ne=!0,t.addEventListener("keydown",ke,!0);if(x)s(x);return()=>{j.delete(s)}},onFileSnapshot:(s)=>(ue=s,()=>{if(ue===s)ue=null}),onFileSaved:(s)=>(pe.add(s),()=>{pe.delete(s)}),reportFileChange:(s)=>D({...S,type:"file-change",payload:{dirty:s.dirty,edited:s.edited}}),requestFileSave:De,reportFileUnsupported:()=>D({...S,type:"file-unsupported"}),reportPageDirty:v.report,dispose:()=>{v.dispose();for(let s of Te.keys())X({...S,type:"workspace-unsubscribe",id:G(b),payload:{subscriptionId:s}});Te.clear();for(let s of re.keys())X({...S,type:"shells-unsubscribe",id:G(b),payload:{subscriptionId:s}});if(re.clear(),Ce.dispose(),Ne.dispose(),Me.release(),F=!0,Ve=null,T=null,ue=null,j.clear(),pe.clear(),ne)t.removeEventListener("keydown",ke,!0);t.removeEventListener("message",St),t.removeEventListener("keydown",fe,!0),t.removeEventListener("pointerover",te),t.removeEventListener("pointermove",te),t.removeEventListener("pointerout",je),t.removeEventListener("focus",ge),t.removeEventListener("blur",be);for(let s of _e.values())clearTimeout(s.timer),s.reject(new m("HOST_UNAVAILABLE","Host client was disposed."));_e.clear(),i.clear(),c.clear(),d.clear(),l.clear(),u.clear(),p.clear(),g.clear(),P.clear(),q.clear(),f.clear(),B.clear(),H.clear(),J.length=0}}};var Ws=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var _d=new Set(Ws);var Ks=["none","agent","user"];var Td=new Set(Ks);var Ma=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ca=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],js=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Ma)t.style.setProperty(o,e.tokens[n]);for(let[o,n,r]of Ca){let i=e.tokens[r]??"";t.style.setProperty(o,i),t.style.setProperty(n,i)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},rr=(e,t)=>{if(js(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var wa={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg",primary:"primary","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Le=(e,t)=>`var(--${e}, var(--oc-${wa[e]}, ${t}))`,vt=Le("surface-background","transparent"),lo=Le("surface-elevated","transparent"),lr=Le("surface-elevated-foreground","inherit"),K=Le("surface-foreground","inherit"),me=Le("surface-muted-foreground","gray"),jo=Le("interactive-border","currentColor"),zs=Le("interactive-hover","transparent"),sr=Le("interactive-selection","transparent"),ir=Le("interactive-selection-foreground","inherit"),Yo=Le("primary","currentColor"),Ys=Le("primary-text","inherit"),uo=Le("error-text","inherit"),Na=Le("font-sans","inherit"),ar=Le("font-mono","monospace"),Eo=Le("radius","9px"),Rt=`calc(${Eo} - 2px)`,qs=`calc(${Eo} - 4px)`,Js=(e)=>`calc(${Eo} * ${e} / 9)`,_o=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}, ${o})`,de=(e,t,o)=>_o(e,`${t}%`,o),po="var(--oc-sdk-ink)",Bt=Le("status-error","red"),cr=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e};`,Qs=`outline: 1.5px solid ${de(K,60)}; outline-offset: -1.5px;`,Ft="border-color: transparent; box-shadow: none;",Zs=(e)=>`color(from ${Bt} xyz-d65 calc(clamp(0, (${e}) * 99999, 1) * 0.9505) clamp(0, (${e}) * 99999, 1) calc(clamp(0, (${e}) * 99999, 1) * 1.089))`,Ua=`
:where(:root) { accent-color: ${K}; caret-color: ${Yo}; }
:root {
  --oc-sdk-ink: ${vt};
  --oc-sdk-danger-ink: ${vt};
  --oc-sdk-danger-away: ${Bt};
  --oc-sdk-edge: ${de(K,8)};
  --oc-sdk-field-bg: ${lo};
  --oc-sdk-raised-bg: ${vt};
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.07);
  --oc-sdk-trigger: 6%;
  --oc-sdk-trigger-hover: 9%;
  --oc-sdk-trigger-open: 11%;
  --oc-sdk-float-surface: ${vt};
  --oc-sdk-float-fg: ${K};
  --oc-sdk-float-muted: ${de(K,25,me)};
  --oc-sdk-float-opacity: 86%;
  --oc-sdk-float-filter: blur(22px) brightness(1.15) saturate(1.2);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.09);
  --oc-sdk-float: 0 2px 6px -2px rgb(0 0 0 / 0.07), 0 16px 36px -10px rgb(0 0 0 / 0.16);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${de(K,8)};
  --oc-sdk-field-bg: ${de(vt,50,lo)};
  --oc-sdk-raised-bg: ${lo};
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.2);
  --oc-sdk-trigger: 7%;
  --oc-sdk-trigger-hover: 10%;
  --oc-sdk-trigger-open: 12%;
  --oc-sdk-float-surface: ${lo};
  --oc-sdk-float-fg: ${lr};
  --oc-sdk-float-muted: ${de(lr,25,me)};
  --oc-sdk-float-opacity: 78%;
  --oc-sdk-float-filter: blur(26px) brightness(0.56) saturate(1.65);
  --oc-sdk-float-edge: rgb(255 255 255 / 0.07);
  --oc-sdk-float: 0 2px 6px 0 rgb(0 0 0 / 0.18), 0 18px 44px -10px rgb(0 0 0 / 0.5);
}
@supports (color: rgb(from red r g b / 1)) {
  :root { --oc-sdk-ink: rgb(from ${vt} r g b / 1); --oc-sdk-float-surface: rgb(from ${vt} r g b / 1); }
  :root[data-oc-theme="dark"] { --oc-sdk-float-surface: rgb(from ${lo} r g b / 1); }
}
@supports (color: color(from red xyz-d65 calc(x * 1) y z)) {
  :root { --oc-sdk-danger-ink: ${Zs("0.179 - y")}; --oc-sdk-danger-away: ${Zs("y - 0.179")}; }
}`,zo=(e)=>{let t=Le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Le(`${e}-text`,"inherit")}; }`},E=(e)=>`calc(${e}rem / 14)`,va=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
.oc-sdk [hidden] { display: none; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: ${E(8)}; height: ${E(32)}; padding: 0 ${E(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${E(4)}; height: ${E(24)}; padding: 0 ${E(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn .oc-sdk-spinner-ring { width: ${E(14)}; height: ${E(14)}; }
.oc-sdk-btn-state { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.oc-sdk-btn[data-feedback] > .oc-sdk-btn-label { opacity: 0; }
.oc-sdk-announcer { position: fixed; inset: 0 auto auto 0; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${E(32)}; padding: 0 ${E(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${E(8)} ${E(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-inline: ${E(34)}; }
.oc-sdk-search-icon { position: absolute; inset-inline-start: ${E(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; inset-inline-end: ${E(4)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${E(24)}; height: ${E(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${E(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: start; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; min-width: ${E(160)}; max-width: calc(100vw - ${E(16)}); max-height: min(${E(320)}, calc(100vh - ${E(16)})); overflow: auto; padding: ${E(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${E(2)} ${E(2)} ${E(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${E(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${E(8)}; width: 100%; min-height: ${E(28)}; padding: ${E(4)} ${E(8)}; font-size: 0.8125rem; text-align: start; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${E(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${E(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${E(8)}; width: 100%; text-align: start; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${E(14)}; height: ${E(14)}; margin-top: ${E(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${E(28)}; height: ${E(16)}; margin-top: ${E(2)}; --oc-sdk-thumb-travel: ${E(12)}; }
.oc-sdk-check-thumb:dir(rtl) { --oc-sdk-thumb-travel: ${E(-12)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${E(2)}; inset-inline-start: ${E(2)}; width: ${E(12)}; height: ${E(12)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { position: relative; display: inline-flex; gap: ${E(2)}; padding: ${E(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tabs[data-track="true"] > .oc-sdk-tab { position: relative; height: ${E(24)}; }
.oc-sdk-tabs-indicator { position: absolute; top: 0; left: 0; border: 1px solid transparent; pointer-events: none; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${E(1)} ${E(6)}; font-size: ${E(11)}; font-weight: 500; line-height: ${E(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${E(8)}; width: 100%; min-height: ${E(28)}; padding: ${E(4)} ${E(8)}; text-align: start; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${E(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${E(16)} ${E(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${E(4)}; padding: ${E(40)} ${E(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${E(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${E(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${E(16)}; height: ${E(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${E(12)}; height: ${E(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${E(10)}; padding: ${E(10)} ${E(12)}; border: 1px solid transparent; }
.oc-sdk-banner-icon { flex: 0 0 auto; margin-top: ${E(1.5)}; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${E(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${E(8)}; width: 100%; margin: ${E(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { width: auto; margin: ${E(2)} ${E(-4)}; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${E(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-fill:dir(rtl) { transform-origin: right; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${E(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${E(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${E(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-tabs[data-track="true"] > .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${E(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${E(36)}; height: ${E(36)}; inset-inline-end: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${E(44)}; }
  .oc-sdk-check { min-height: ${E(36)}; padding: ${E(8)} 0; }
  .oc-sdk-check-thumb { width: ${E(36)}; height: ${E(20)}; margin-top: 0; --oc-sdk-thumb-travel: ${E(16)}; }
  .oc-sdk-check-thumb:dir(rtl) { --oc-sdk-thumb-travel: ${E(-16)}; }
  .oc-sdk-check-thumb::after { width: ${E(16)}; height: ${E(16)}; }
}
`,ei=`${Ua}
.oc-sdk { color: ${K}; font-family: ${Na}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { background-image: none; ${Qs} }
.oc-sdk-mono { font-family: ${ar}; }
.oc-sdk-muted { color: ${me}; }
${zo("success")}${zo("warning")}${zo("error")}${zo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Yo}; --oc-sdk-tone-text: ${Ys}; }

.oc-sdk-btn { border-radius: ${Rt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${qs}; }
.oc-sdk-btn[data-variant="default"] { color: ${po}; background: ${K}; ${Ft} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${de(K,90,po)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${de(K,83,po)}; }
.oc-sdk-btn[data-variant="secondary"], .oc-sdk-btn[data-variant="outline"] { background: ${de(K,7)}; color: ${K}; ${Ft} }
.oc-sdk-btn[data-variant="outline"] { border-top-color: ${de(K,4)}; }
.oc-sdk-btn[data-variant="secondary"]:hover, .oc-sdk-btn[data-variant="outline"]:hover { background: ${de(K,11)}; }
.oc-sdk-btn[data-variant="secondary"]:active, .oc-sdk-btn[data-variant="outline"]:active, .oc-sdk-btn[data-variant="secondary"][aria-expanded="true"], .oc-sdk-btn[data-variant="outline"][aria-expanded="true"] { background: ${de(K,15)}; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; color: ${me}; }
.oc-sdk-btn[data-variant="ghost"]:hover, .oc-sdk-btn[data-variant="ghost"]:active, .oc-sdk-btn[data-variant="ghost"]:focus-visible, .oc-sdk-btn[data-variant="ghost"][aria-expanded="true"] { background: transparent; color: ${K}; }
.oc-sdk-btn[data-variant="destructive"] { background: transparent; color: ${uo}; ${Ft} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: transparent; color: ${de(uo,78,K)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: transparent; color: ${de(uo,65,K)}; }
.oc-sdk-btn[data-variant="destructive-confirm"] { color: var(--oc-sdk-danger-ink); background: ${Bt}; ${Ft} }
.oc-sdk-btn[data-variant="destructive-confirm"]:hover { background: ${de(Bt,90,"var(--oc-sdk-danger-away)")}; }
.oc-sdk-btn[data-variant="destructive-confirm"]:active { background: ${de(Bt,80,"var(--oc-sdk-danger-away)")}; }
.oc-sdk-btn[data-variant="default"]:focus-visible, .oc-sdk-btn[data-variant="destructive-confirm"]:focus-visible { outline-offset: 1.5px; }

.oc-sdk-field-note { color: ${me}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${uo}; }
.oc-sdk-input { border-radius: ${Rt}; background: var(--oc-sdk-field-bg); color: ${lr}; caret-color: ${Yo}; ${cr(de(K,16))} }
.oc-sdk-input::placeholder { color: ${me}; }
.oc-sdk-input:hover:not(:focus) { background-image: none; }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${cr(de(K,45),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${cr(Bt,"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${ar}; }

.oc-sdk-search-icon, .oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${me}; }
.oc-sdk-search-clear { border-radius: ${qs}; color: ${me}; transition: color 150ms ease-out; }
.oc-sdk-search-clear:hover { background: transparent; color: ${K}; }

.oc-sdk-trigger { border-radius: ${Rt}; background: ${_o(K,"var(--oc-sdk-trigger)")}; color: ${K}; ${Ft} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background: ${_o(K,"var(--oc-sdk-trigger-hover)")}; }
.oc-sdk-trigger[aria-expanded="true"] { background: ${_o(K,"var(--oc-sdk-trigger-open)")}; }
.oc-sdk-trigger-value[data-empty="true"] { color: ${me}; }
.oc-sdk-trigger-chevron { color: ${me}; }
.oc-sdk-popup { --surface-foreground: var(--oc-sdk-float-fg); --surface-muted-foreground: var(--oc-sdk-float-muted); border-color: var(--oc-sdk-float-edge); border-radius: ${Js(12)}; background: ${_o("var(--oc-sdk-float-surface)","var(--oc-sdk-float-opacity)")}; -webkit-backdrop-filter: var(--oc-sdk-float-filter); backdrop-filter: var(--oc-sdk-float-filter); color: var(--oc-sdk-float-fg); box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: ${Rt}; }
.oc-sdk-option[data-active="true"], .oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${zs}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${sr}; color: ${ir}; }
.oc-sdk-option-check { color: ${K}; }
.oc-sdk-option[data-destructive="true"] { color: ${uo}; }
.oc-sdk-option-hint { color: ${me}; }
.oc-sdk-popup-empty { color: ${me}; }

.oc-sdk-check-box { border-color: ${de(K,40,jo)}; border-radius: ${Js(4)}; color: ${po}; transition: background 150ms ease-out, border-color 150ms ease-out; }
.oc-sdk-check:hover .oc-sdk-check-box { border-color: ${de(K,65,jo)}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { background: ${K}; border-color: transparent; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${de(K,16)}; transition: background 150ms ease-out; }
.oc-sdk-check:hover .oc-sdk-check-thumb { background: ${de(K,22)}; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${me}; transition: transform 160ms ease-out, background 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${K}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { background: ${po}; transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
button.oc-sdk-check:focus-visible { box-shadow: none; outline: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { background-image: none; outline: 1.5px solid ${de(K,60)}; outline-offset: 1.5px; }
.oc-sdk-check-desc { color: ${me}; }

.oc-sdk-tabs { border-radius: ${Eo}; }
.oc-sdk-tabs[data-track="true"] { background: ${de(K,4)}; box-shadow: none; }
.oc-sdk-tab { border-radius: ${Rt}; color: ${me}; transition: color 150ms ease-out; }
.oc-sdk-tab:hover { color: ${K}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ir}; background: ${sr}; border-color: transparent; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${K}; background: var(--oc-sdk-raised-bg); border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift); }
.oc-sdk-tabs-indicator { border-radius: ${Rt}; background: var(--oc-sdk-raised-bg); border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift); transition: transform 160ms ease-out, width 160ms ease-out; }
.oc-sdk-tabs[data-track="true"] > .oc-sdk-tabs-indicator:not([hidden]) ~ .oc-sdk-tab[aria-selected="true"] { background: transparent; ${Ft} }
.oc-sdk-tab-count { color: ${me}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${de(K,6)}; color: ${me}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${de("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: ${Rt}; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${zs}; }
.oc-sdk-row[aria-selected="true"] { background: ${sr}; color: ${ir}; }
.oc-sdk-list { border-radius: ${Rt}; }
.oc-sdk-list:focus-visible:not(:has(> [data-active="true"])), .oc-sdk-list:focus-visible > .oc-sdk-row[data-active="true"] { ${Qs} }
.oc-sdk-row-lead { font-family: ${ar}; color: ${me}; }
.oc-sdk-row-sub { color: ${me}; }
.oc-sdk-row-meta { color: ${me}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${me}; }

.oc-sdk-empty-body { color: ${me}; }

.oc-sdk-spinner { color: ${me}; }
.oc-sdk-spinner-ring { border-color: ${de("currentColor",24)}; border-top-color: currentColor; border-radius: 9999px; }

.oc-sdk-banner { border-color: transparent; border-radius: ${Eo}; background: ${de("var(--oc-sdk-tone)",8)}; }
.oc-sdk-banner-icon { color: var(--oc-sdk-tone); }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-icon ~ .oc-sdk-banner-text > .oc-sdk-banner-title { color: ${K}; }
.oc-sdk-banner-body { color: ${me}; }

.oc-sdk-separator { color: ${me}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${de(jo,40)}; }

.oc-sdk-progress-label { color: ${me}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${de(K,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Yo}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Le("success-text","inherit")}; }

.oc-sdk-text a { color: ${Ys}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: ${Rt}; border: 1px solid ${de(jo,60)}; }

@supports not ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
  .oc-sdk-popup { background: var(--oc-sdk-float-surface); }
}
@media (prefers-reduced-transparency: reduce) {
  .oc-sdk-popup { background: var(--oc-sdk-float-surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@keyframes oc-sdk-breathe { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) {
  .oc-sdk, .oc-sdk *, .oc-sdk *::after { transition: none !important; }
  .oc-sdk-spinner-ring { animation: oc-sdk-breathe 1.6s ease-in-out infinite; }
}
@media (forced-colors: active) {
  .oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible, .oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { outline: 2px solid Highlight; }
  button.oc-sdk-check:focus-visible { outline: none; }
  .oc-sdk-popup { background: Canvas; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .oc-sdk-input { outline: 1px solid CanvasText; outline-offset: -1px; }
  .oc-sdk-input:focus, .oc-sdk-input:focus-visible { outline: 2px solid Highlight; }
  .oc-sdk-option[data-active="true"], .oc-sdk-row[aria-selected="true"], .oc-sdk-list:focus-visible > .oc-sdk-row[data-active="true"] { outline: 1px solid Highlight; outline-offset: -1px; }
  .oc-sdk-tabs .oc-sdk-tab[aria-selected="true"], .oc-sdk-tabs[data-track="true"] > .oc-sdk-tabs-indicator:not([hidden]) ~ .oc-sdk-tab[aria-selected="true"] { border-color: Highlight; }
  .oc-sdk-spinner-ring { border-top-color: Highlight; }
  .oc-sdk-check-thumb { outline: 1px solid ButtonText; outline-offset: -1px; }
  .oc-sdk-check-thumb::after { forced-color-adjust: none; background: ButtonText; }
  .oc-sdk-check[aria-checked="true"] :is(.oc-sdk-check-box, .oc-sdk-check-thumb) { forced-color-adjust: none; background: Highlight; border-color: Highlight; color: HighlightText; }
  .oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { background: HighlightText; }
  .oc-sdk-progress-track { outline: 1px solid CanvasText; }
  .oc-sdk-progress-fill { forced-color-adjust: none; background: Highlight; }
}
`,Ze=`
${Tn}
${va}
${ei}`;var ti=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
#root[data-phase="thinking"] .value { color: var(--g-write); }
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
.price-line { min-height: 32px; flex-wrap: wrap; gap: 0 .75rem; align-content: center; }
.price-line .v { flex: 1 0 auto; max-width: 100%; }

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

/* Keep the same canvas and counter windows through a change in height. The
   resting recap trades places with the second line, leaving the tap intact. */
#root.strip { padding: 2px 0 4px; }
.strip .hero { transition: min-height var(--fold), column-gap var(--fold), opacity .12s ease, transform .18s var(--e); }
.strip .dial-face { position: relative; width: 92px; transition: width var(--fold); }
.strip .dial {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transform-origin: left center;
  transition: transform var(--fold), opacity .2s ease;
}
.strip .value, .strip .previous::before { transition: font-size var(--fold), color .3s ease; }
.strip .state { contain: inline-size; max-height: 1.3em; transition: max-height var(--fold), opacity .16s ease; }
.recap {
  max-width: 0;
  visibility: hidden;
  opacity: 0;
  font-size: 12.5px;
  color: var(--oc-muted, #888);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  transition: opacity .14s ease, max-width var(--fold), visibility 0s .14s;
}
.recap::first-letter { text-transform: uppercase; }
#root[data-compact] .hero { min-height: 44px; }
[data-compact] .dial-face { width: 46px; }
[data-compact] .dial { transform: translateY(-50%) scale(.5); }
[data-compact] .value, [data-compact] .previous::before { font-size: 20px; }
[data-compact] .tx { flex: 1 0 auto; max-width: calc(100% - 77px); }
[data-compact] .state { max-height: 0; opacity: 0; }
[data-compact] .recap { max-width: calc(100% - 76px); opacity: 1; visibility: visible; transition-delay: .14s, 0s, 0s; }
/* With no receipt, give permission notices and empty states the whole gap. */
[data-compact] .recap[aria-hidden="true"] { white-space: normal; overflow-wrap: anywhere; text-align: end; }
/* Keep the time at the end of “Reading prompt · usually 12s” visible.
   Wider fonts and longer waits can use a second line inside the tap target. */
.strip[data-phase="reading"]:not([data-compact]) .state {
  white-space: normal;
  text-wrap: balance;
  line-height: 1.22;
  max-height: 2lh;
}
@container (width < 320px) {
  .strip:not([data-compact]) .hero { column-gap: 3px; }
  .strip .state { font-size: 11.5px; }
}
@container (width < 290px) {
  .strip .unit { font-size: 11px; }
  .strip .recap { font-size: 11.5px; }
  .strip:not([data-compact]) .dial-face { width: 84px; }
  .strip:not([data-compact]) .dial { transform: translateY(-50%) scale(.92); }
}
/* Mounting and switching sessions paint the current snapshot without an entrance. */
#root[data-still] *, #root[data-still] *::before, #root[data-still] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;var oi=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
   the receipt, shared by the Work Status strip and the rail hero. Dark or
   light comes from \`data-oc-theme\` on <html>; face.js mirrors that attribute
   onto the shadow host so a :host selector can see it from in here. The canvas
   code reads the resolved values once per theme change, never per frame.
   Error and warning stay the host's --oc-error / --oc-warning. */
:root, :host {
  --g-write: #0874ae;
  --g-step: #076694;
  --g-step-sub: #6041a8;
  --g-read: #a26000;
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
`;var zt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"回复及会话详情",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",working:"处理中",usually:"通常",slowStart:"比平时慢",billed:"已计费",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Reply and session details",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",working:"working",usually:"usually",slowStart:"Slower than usual",billed:"billed",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function ni(e,t=zt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Xa(e,t,o,n=160,r=0.4){let i=1-Math.exp(-Math.max(0,o)/n),c=e+(t-e)*i;return Math.abs(t-c)<r?t:c}function ri(){let e=new Map,t=null,o=null,n=null;return(r,i,c=!1)=>{if(!r.length)return e.clear(),t=o=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,i-t)),l=new Map,u=n,p=r.map((g)=>{let P=Number.isFinite(g.v)?Math.min(1,Math.max(0,g.v)):0,q=e.get(g.t)??(o!==null&&g.t>o?u??P:P),f=c?P:Xa(q,P,d,160,0.0001);return l.set(g.t,f),u=f,{t:g.t,v:f}});return e=l,t=i,o=r.at(-1).t,n=p.at(-1).v,p}}function si(e,t,o=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,o)/100))}function ii(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,r=o.step>0?o.step:n,i=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((c,d)=>({t:o.t0+(i?i[d]:d*r),v:c}))}function ai(e){let t=Array.isArray(e)?e:[],o=t.length;if(o<2)return[];let n=[],r=[];for(let c=0;c<o-1;c+=1)n[c]=t[c+1].x-t[c].x,r[c]=(t[c+1].y-t[c].y)/n[c];let i=Array(o);i[0]=r[0],i[o-1]=r[o-2];for(let c=1;c<o-1;c+=1)i[c]=r[c-1]*r[c]<=0?0:(r[c-1]+r[c])/2;for(let c=0;c<o-1;c+=1)if(r[c]===0)i[c]=0,i[c+1]=0;else{let d=i[c]/r[c],l=i[c+1]/r[c],u=d*d+l*l;if(u>9){let p=3/Math.sqrt(u);i[c]=p*d*r[c],i[c+1]=p*l*r[c]}}return t.slice(0,-1).map((c,d)=>({c1x:c.x+n[d]/3,c1y:c.y+i[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-i[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)"),ci=window.matchMedia("(prefers-reduced-motion: reduce)"),Qo=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function li(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,o=t-Date.now()%t;return o<25?o+t:o}function Zo(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var ae=(e,t,o)=>{let n=document.createElement(e);if(t)n.className=t;if(o!==void 0)n.textContent=o;return n};var Va="cubic-bezier(.16, 1, .3, 1)",pi="cubic-bezier(.4, 0, 1, 1)",pr="cubic-bezier(.2, .7, .2, 1)",en=180,Fa=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,Ba=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function di([e,t,o]){let[n,r,i]=[e,t,o].map((P)=>Ba(P/255)),c=Math.cbrt(0.4122214708*n+0.5363325363*r+0.0514459929*i),d=Math.cbrt(0.2119034982*n+0.6806995451*r+0.1073969566*i),l=Math.cbrt(0.0883024619*n+0.2817188376*r+0.6299787005*i),u=0.2104542553*c+0.793617785*d-0.0040720468*l,p=1.9779984951*c-2.428592205*d+0.4505937099*l,g=0.0259040371*c+0.7827717662*d-0.808675766*l;return[u,Math.hypot(p,g),(Math.atan2(g,p)*180/Math.PI+360)%360]}function ui([e,t,o]){let n=o*Math.PI/180,r=t*Math.cos(n),i=t*Math.sin(n),c=(e+0.3963377774*r+0.2158037573*i)**3,d=(e-0.1055613458*r-0.0638541728*i)**3,l=(e-0.0894841775*r-1.291485548*i)**3,u=(p)=>255*Math.min(1,Math.max(0,Fa(p)));return[u(4.0767416621*c-3.3077115913*d+0.2309699292*l),u(-1.2684380046*c+2.6097574011*d-0.3413193965*l),u(-0.0041960863*c-0.7034186147*d+1.707614701*l)]}function tn(e,t,o){let[n,r,i]=di(e),[c,d,l]=di(t);if(r<0.0001&&d<0.0001)return ui([n+(c-n)*o,0,i]);let u=l-i;if(u>180)u-=360;else if(u<-180)u+=360;return ui([n+(c-n)*o,r+(d-r)*o,i+u*o])}function _i(e,t,{move:o=!0,direction:n=1,stagger:r=0,all:i=!1}={}){let c=e.textContent;if(c===t&&!i)return;let d=[...c],l=[...t],u=d.length-l.length,p=l.map((g,P)=>{let q=ae("span","d");q.append(ae("span","g",g));let f=d[P+u]??"";if(!o||f===g&&(!i||g==="."))return q;if(q.style.setProperty("--i",String(P)),q.style.setProperty("--dir",String(n)),q.style.setProperty("--stagger",`${r}ms`),f)q.dataset.was=f;q.classList.add("roll");let B=(H)=>{if(H.animationName!=="roll-in")return;q.removeEventListener("animationend",B),q.classList.remove("roll"),delete q.dataset.was};return q.addEventListener("animationend",B),q});e.replaceChildren(...p)}var on=(e,{delay:t=0,distance:o=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${o}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Va,fill:"backwards"});var Ei=(e=0)=>({pos:e,vel:0,acc:0});function _r(e,t,o){e.acc+=Math.min(0.05,Math.max(0,o));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var Er=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function bt(e,t){e.pos=t,e.vel=0,e.acc=0}var Wa={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Ka={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function fo(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let o=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let d=getComputedStyle(t).color,l=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(l.length<3)return[128,128,128,1];let u=d.startsWith("color(srgb ")?255:1;return[l[0]*u,l[1]*u,l[2]*u,l[3]??1]},n=(i,c)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(i));return Number.isFinite(d)?d:c},r={write:o("--g-write","#62d0ff"),read:o("--g-read","#ffb547"),tool:o("--g-tool","#b48cff"),land:o("--g-land","#79e3a3"),render:o("--g-render","#ff8fc7"),tick:o("--g-tick","rgba(128,128,128,.12)"),peak:o("--g-peak","#f2f2f3"),bg:o("--oc-bg","#08090a"),muted:o("--oc-muted","#888"),warning:o("--oc-warning","#fb0"),error:o("--oc-error","#f66"),arc:{write:o("--g-arc-write","var(--g-write)"),read:o("--g-arc-read","var(--g-read)"),tool:o("--g-arc-tool","var(--g-tool)"),land:o("--g-arc-land","var(--g-land)"),render:o("--g-arc-render","var(--g-render)")},litFloor:n("--g-lit-floor",0.45),bandTint:n("--g-band-tint",0.28)};return t.remove(),r}var we=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,nn=(e,t,o)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*o)),Et=(e)=>Math.max(0,Math.min(1,e)),ja=(e)=>1-(1-e)**3,fr=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,hr=0.6,za=0.8,fi=1.0166666666666666;function hi(e,t,o){let n=e.getContext("2d"),r=fo(t),i=o?Ka:Wa,{width:c,height:d,cx:l,cy:u,radius:p,ticks:g}=i,P=g-1,q=Array.from({length:g},(h,O)=>{let M=O/P,C=Math.PI+M*Math.PI,Y=Math.cos(C),W=Math.sin(C),$e=p*(O%(P/4)===0?i.quarter:i.inner);return{f:M,x1:l+Y*$e,y1:u+W*$e,x2:l+Y*p,y2:u+W*p}}),f="idle",B=0,H=0,J=!1,Ve=0,T=0,j=0,pe=50,ue=50,x=Ei(),ne=1/0,_e=1/0,Te=1/0,re=1/0,F=0,b=0,A=[...r.arc.write],se=0,Ee=0,ye=0,Ge=new Float32Array(g),Ke=new Float32Array(g),X=0,ct="";function z(){let h=Math.min(2,window.devicePixelRatio||1),O=Math.round(c*h),M=Math.round(d*h);if(e.width!==O||e.height!==M)e.width=O,e.height=M;n.setTransform(h,0,0,h,0,0)}function St(){if(!Number.isFinite(ne))return 0;return ne<0.36?fr(ne/0.36):ne<1?1-fr((ne-0.36)/0.64):0}let Q=(h)=>Et(h/Math.max(1,pe));function Z(){if(f==="writing")return Ve/Math.max(1,pe);if(f==="reading"||f==="thinking")return H+(Re()?Qe():0);if(f==="render")return H;if(f==="idle")return Number.isFinite(_e)?b:0;return 0}let S=()=>f==="idle"&&!ee()&&T>0?1:0,D=()=>(f==="tool"||f==="chase-read")&&!Ie.matches,v=1800,De=250,Me=150,ke=0.05,fe=0.35,Re=()=>J&&!Ie.matches&&!ee(),te=null,je=(h)=>Math.max(0,h-(te??h))%(v+De),ge=(h)=>{let O=je(h);if(O>=v)return 1;let M=O/v;return M<0.5?2*M*M:1-(-2*M+2)**2/2},be=(h)=>{let O=je(h);if(O<Me)return O/Me;if(O<=v)return 1;return 1-(O-v)/De},He=4,Qe=()=>Math.min(Math.sin(Math.PI*Et(ge(X)))*(He/180),0.027777777777777776),Se=250,L=null,ee=()=>Number.isFinite(Te),Ce=()=>f==="reading"||f==="chase-read"?r.arc.read:f==="tool"?r.arc.tool:f==="render"?r.arc.render:f==="waiting"?r.warning:f==="failed"?r.error:r.arc.write,Ne=()=>ee()||f==="writing"||f==="reading"||f==="thinking"||f==="render"?1:0;function s(){if(ee())return Et(x.pos);if(f==="reading"||f==="render")return H;return f==="writing"?Et(x.pos):0}function a(h){if(L&&h-L.ts>=Se)L=null;let O=s(),M=f==="waiting"||f==="failed",C=f==="tool"||f==="chase-read",Y=Re(),W=Y?ge(h):0,$e=Y?be(h):0,ze=P/4,ut=Ie.matches?ze:h/1500%1*g,le=r.litFloor,Ae=r.bandTint,_=(y)=>O>0?Et((O-y)*P+1)*(le+(1-le)*Math.min(1,y/Math.max(O,0.01))**2):0;for(let y=0;y<g;y++){let V=y/P,I=0;if(M)I=0.4;else if(C&&!ee()){let U=(ut-y+g)%g;I=Ie.matches?U<=ze?1:0:U<ze?(1-U/ze)**1.3:U>g-1?U-(g-1):0}else if(Y){let U=(V-W)/ke;I=Math.max(Ae,Math.exp(-U*U)*$e)}else if(L){let U=Et((h-L.ts)/Se),he=(V-L.at)/ke;I=Math.max(_(V),Math.max(Ae,Math.exp(-he*he)*L.fade)*(1-U))}else if(O>0)I=_(V);else if(J)I=Ae;Ke[y]=I}}let R=()=>{for(let O=0;O<g;O++)if(Math.abs(Ge[O]-Ke[O])>0.004)return!0;let h=Ce();return Math.abs(s()-Ee)>0.002||Math.abs(Ne()-se)>0.01||Math.abs(S()-ye)>0.01||Math.abs(h[0]-A[0])+Math.abs(h[1]-A[1])+Math.abs(h[2]-A[2])>2};function k(h){let O=Ce(),M=Math.min(1,h*9);A=tn(A,O,M),se+=(Ne()-se)*Math.min(1,h*8),ye+=(S()-ye)*Math.min(1,h*9);let C=s();Ee+=(C-Ee)*Math.min(1,h*(C<Ee?11:28));let Y=Re()||L?8:2.8;for(let W=0;W<g;W++)Ge[W]=Ke[W]>=Ge[W]?Ge[W]+(Ke[W]-Ge[W])*Math.min(1,h*30):Math.max(Ke[W],Ge[W]-h*Y);if(!R())ie()}function ie(){A=[...Ce()],se=Ne(),ye=S(),Ee=s(),Ge.set(Ke)}let ce=()=>A.map(Math.round);function oe(){return Math.abs(x.vel)>0.001||Math.abs(Z()-x.pos)>0.001||Math.abs(B-H)>0.001||Number.isFinite(ne)||Number.isFinite(_e)||ee()||Number.isFinite(re)||F>0||pe!==ue||D()||Re()||Boolean(L)||R()}function dt(h,O,M,C,Y,W){if(M-O<=0.001)return;n.strokeStyle=we(C,Y),n.lineWidth=W,n.beginPath(),n.arc(l,u,h,Math.PI*(1+O),Math.PI*(1+M)),n.stroke()}function lt(h,O,M,C,Y){let W=Math.PI*(1+O);n.fillStyle=we(M,C),n.beginPath(),n.arc(l+Math.cos(W)*h,u+Math.sin(W)*h,Y,0,7),n.fill()}function Zt(h,O){n.strokeStyle=O,n.lineWidth=i.stroke,n.beginPath(),n.moveTo(h.x1,h.y1),n.lineTo(h.x2,h.y2),n.stroke()}function eo(h,O,M,C){let Y=p*(1-i.inner),W=i.orbit?10:2;n.lineCap="butt",dt(p-Y/2,h,O,M,0.07*C,Y+W),dt(p-Y/2,h,O,M,0.11*C,Y+2),n.lineCap="round"}function mo(h,O,M){let C=Math.PI*(1+h),Y=p*(1+i.inner)/2,W=l+Y*Math.cos(C),$e=u+Y*Math.sin(C),ze=-Math.sin(C)*Y*0.28,ut=Math.cos(C)*Y*0.28,le=n.createLinearGradient(W-ze,$e-ut,W+ze,$e+ut);for(let Ae of[0,0.25,0.5,0.75,1])le.addColorStop(Ae,we(O,fe*M*Math.sin(Math.PI*Ae)**2));n.lineCap="butt",n.lineWidth=p*(1-i.inner)+(i.orbit?8:2),n.strokeStyle=le,n.beginPath(),n.arc(l,u,Y,Math.PI*(1+Math.max(0,h-0.1)),Math.PI*(1+Math.min(1,h+0.1))),n.stroke(),n.lineCap="round"}function un(h,O,M){let C=Math.PI+Math.max(-0.04,Math.min(1.03,h))*Math.PI,Y=Math.cos(C),W=Math.sin(C),$e=(ze,ut)=>[l+Y*ze-W*ut,u+W*ze+Y*ut];n.fillStyle=we(O,M),n.beginPath(),n.moveTo(...$e(-p*i.tail,i.base*0.28)),n.lineTo(...$e(0,i.base/2)),n.lineTo(...$e(p*i.needle,0.6)),n.lineTo(...$e(p*i.needle,-0.6)),n.lineTo(...$e(0,-i.base/2)),n.lineTo(...$e(-p*i.tail,-i.base*0.28)),n.closePath(),n.fill()}function pn(h,O){let M=Math.max(-0.04,x.pos);un(M,h,1),n.fillStyle=we(r.bg,1),n.strokeStyle=we(h,1),n.lineWidth=i.stroke,n.beginPath(),n.arc(l,u,i.hub,0,7),n.fill(),n.stroke(),n.fillStyle=we(O,1),n.beginPath(),n.arc(l,u,i.hub*0.36,0,7),n.fill()}function go(){if(!o)return;let h=f==="reading"&&!J||f==="render"?"100%":f==="writing"||f==="idle"?String(ue):"";if(o.textContent!==h)o.textContent=h,o.parentElement.dataset.active=String(Boolean(h))}function xt(h){z(),n.clearRect(0,0,c,d),n.lineCap="round",go();let O=ce(),M=(f==="tool"||f==="chase-read")&&!ee(),C=p+i.orbit;if(i.orbit)dt(C,0,1,r.tick,r.tick[3],2);if(Ee>0.004)eo(0,Ee,O,1);if(Re())mo(ge(h),O,be(h));else if(L){let le=Et((h-L.ts)/Se);mo(L.at,O,L.fade*(1-le))}if(M&&!Ie.matches){let le=Math.min(1,h/1500%1*g/P);if(eo(Math.max(0,le-0.22),le,O,1),i.orbit)dt(C,Math.max(0,le-0.22),le,O,0.9,2.5),lt(C,le,O,0.22,8),lt(C,le,O,1,3)}let Y=s(),W=nn(O,r.peak,0.45);for(let le=0;le<g;le++){let Ae=q[le];if(Zt(Ae,we(r.tick,r.tick[3])),Ge[le]>0.004){let _=!M&&Y>0&&Ae.f<=Y+1/P&&Ae.f>Y-1/P;Zt(Ae,we(_?W:O,Ge[le]))}}let $e=Math.max(b,Q(T));if(F>0){let le=$e*fr(Number.isFinite(_e)?Et(_e):1);eo(0,le,r.arc.land,1.5*F);for(let Ae of q){if(Ae.f>le+0.001)break;let _=Number.isFinite(_e)&&le-Ae.f<2.5/P;Zt(Ae,we(_?nn(r.arc.land,r.peak,0.65):r.arc.land,F))}if(i.orbit)dt(C,0,le,r.arc.land,F,2.5)}let ze=Q(T);if(ye>0.004&&f==="idle"&&!ee()&&T>0){if(!(j>0&&Math.abs(ze-Q(j))*P<=2)){let Ae=Math.PI*(1+ze),_=Math.cos(Ae),y=Math.sin(Ae),V=i.orbit?C-5.5:p*i.inner-1,I=i.orbit?C+5.5:p+1;n.strokeStyle=we(r.arc.write,0.9*ye),n.lineWidth=i.stroke,n.beginPath(),n.moveTo(l+_*V,u+y*V),n.lineTo(l+_*I,u+y*I),n.stroke()}}if(i.orbit){if(Ee>0.004&&Y>0)dt(C,0,Ee,O,0.9,2.5),lt(C,Ee,O,0.22,8),lt(C,Ee,O,1,3);else if(Ee>0.004)dt(C,0,Ee,O,0.9-0.5*(1-se),2.5);if(j>0&&(f==="writing"||f==="idle")&&!ee())lt(C,Q(j),r.bg,1,4.5),lt(C,Q(j),r.error,1,2.6)}else if(Ee>0.004&&Y>0)lt(p,Ee,O,0.25,5);if(Number.isFinite(re)){let le=Math.PI*(1+$e),Ae=i.orbit?C:p,_=ja(re);n.strokeStyle=we(r.arc.land,0.8*(1-_)*(f==="idle"?1:F)),n.lineWidth=1.5,n.beginPath(),n.arc(l+Math.cos(le)*Ae,u+Math.sin(le)*Ae,2+_*(i.orbit?16:6),0,7),n.stroke()}let ut=nn(r.peak,r.bg,0.38);pn(nn(ut,r.peak,se),se>0.5?O:f==="idle"&&T>0?r.arc.write:r.muted)}function _n(h){let O=f;f=h.phase,J=Boolean(h.indeterminate),B=Number.isFinite(h.share)?Et(h.share):0,Ve=Number.isFinite(h.speed)?Math.max(0,h.speed):0,T=Number.isFinite(h.lastSpeed)?Math.max(0,h.lastSpeed):0,j=Number.isFinite(h.peak)?Math.max(0,h.peak):0;let M=Math.max(50,j,T,f==="writing"?Ve:0);if(ue=Math.ceil(M/50)*50,f!=="reading"||J||h.still||Ie.matches)L=null;else if(te!==null)L={at:ge(X),fade:be(X),ts:X};if(!Re())te=null;if(J||f!==O&&(f==="reading"||f==="render"))H=0;if(h.still||Ie.matches){if(pe=ue,H=B,ne=_e=re=1/0,F=0,!ee())bt(x,Z())}else if(f!=="writing")ne=1/0;if(a(X),(h.still||Ie.matches)&&!ee())ie();e.classList.toggle("dim",f==="dropped");let C=[f,B.toFixed(3),T,j,ue,Ie.matches,e.width].join("|");if(C!==ct||oe())ct=C,xt(X)}function mt(){if(f!=="idle"||Ie.matches)return;_e=0,re=1/0,F=1,b=Et(x.pos)}function Lt(){if(Ie.matches||f==="dropped")return;Te=0,bt(x,0),Ee=se=0,Ge.fill(0),a(X),xt(X)}function En(h,O){if(X=O,Re()&&te===null)te=O;let M=!1;if(pe!==ue){if(pe+=(ue-pe)*Math.min(1,h*2.5),Math.abs(ue-pe)<=0.5)pe=ue;M=!0}if(H!==B){if(H+=(B-H)*Math.min(1,h*7),Ie.matches||Math.abs(B-H)<=0.001)H=B;M=!0}let C=Z();if(ee()){Te+=h;let Y=Te<hr?1:C;if(_r(x,Y,h),x.pos>fi){if(x.pos=fi,x.vel>0)x.vel=0}if(Te>=hr+za||Te>=hr&&Er(x,Y))Te=1/0,bt(x,Z());M=!0}else if(Ie.matches){if(x.pos!==C||x.vel!==0)bt(x,C),M=!0}else if(Math.abs(x.vel)>0.001||Math.abs(C-x.pos)>0.001){if(_r(x,C,h),Er(x,C))bt(x,C);M=!0}else if(x.pos!==C||x.vel!==0)bt(x,C),M=!0;if(Number.isFinite(ne)){if(ne+=h,ne>=1)ne=1/0;M=!0}if(f!=="idle"&&F>0){if(F=Math.max(0,F-h/0.15),!F)_e=re=1/0;M=!0}else if(Number.isFinite(_e)){if(_e+=h/0.55,_e>=1)_e=1/0,re=0;M=!0}else if(F>0)F=Math.max(0,F-h*1.1),M=!0;if(Number.isFinite(re)){if(re+=h/0.7,re>=1)re=1/0;M=!0}if(D())M=!0;if(Re()||L)M=!0;if(a(O),R())k(h),M=!0;if(M)xt(O);return M}function fn(){f="idle",J=!1,B=H=Ve=T=j=0,L=null,te=null,bt(x,0),ne=_e=Te=re=1/0,F=0,pe=ue=50,ct="",e.classList.remove("dim"),a(X),ie(),xt(X)}function Ao(){r=fo(t),ct="",a(X),ie(),xt(X)}function Oo(){te=L=null,ne=_e=Te=re=1/0,F=0,pe=ue,H=B,bt(x,Z()),ct="",a(X),ie(),xt(X)}return e.__gaugeDial=()=>({phase:f,pos:x.pos,vel:x.vel,target:Z(),ceiling:pe,mark:ye,markAt:Q(T),landing:F,ig:Number.isFinite(ne)?ne:null,env:St(),lit:f==="writing"?Et(x.pos):null,colour:ce(),bandAt:Re()?ge(X):null,dissolve:L?Et((X-L.ts)/Se):null}),{set:_n,frame:En,busy:oe,land:mt,ignite:Lt,reset:fn,retheme:Ao,still:Oo}}var it=30,Ya=3,Yt=2;function Ti(e,t,o){let n=e.querySelector("canvas"),r=n.getContext("2d"),i=e.querySelector(".win"),c=fo(o),d=ri(),l=[30,300,3600],u=l[0],p=null,g=[],P=1,q=0,f=0,B=null,H,J="idle",Ve="",T=!1,j=null,pe=0,ue=!1,x=null,ne=1,_e=8,Te=()=>(j??F()).map(Math.round),re=(S)=>x===null?1:Math.min(1,Math.max(0,(S-x)/1000)),F=()=>J==="reading"||J==="chase-read"?c.read:J==="tool"?c.tool:J==="render"?c.render:c.write;function b(){ne=Math.max(1,n.getBoundingClientRect().width),_e=i.offsetWidth}function A(){let S=Math.min(2,window.devicePixelRatio||1),D=Math.round(ne*S),v=Math.round(it*S);if(n.width!==D||n.height!==v)n.width=D,n.height=v;return r.setTransform(S,0,0,S,0,0),ne}function se(S){r.moveTo(S[0].x,S[0].y);for(let D of ai(S))r.bezierCurveTo(D.c1x,D.c1y,D.c2x,D.c2y,D.x,D.y)}function Ee(S,D,v,De,Me,ke,fe,Re,te){if(r.clearRect(0,0,n.width,n.height),r.save(),te<1)r.beginPath(),r.rect(0,0,S*(1-(1-te)**3)+6,it),r.clip();Ge(S,D,v,De,Me,ke,fe,Re),r.restore()}function ye(S){let D=r.createLinearGradient(0,0,S*0.35,0);D.addColorStop(0,"rgba(0,0,0,1)"),D.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="destination-out",r.fillStyle=D,r.fillRect(0,0,S*0.35,it),r.globalCompositeOperation="source-over"}function Ge(S,D,v,De,Me,ke,fe,Re){for(let[L,ee]of ke??[]){if(ee<=D||L>=D+v)continue;let Ce=(Math.max(D,L)-D)*S/v,Ne=(Math.min(D+v,ee)-D)*S/v,s=Math.max(2,Ne-Ce);if(r.fillStyle=we(c.read,0.7),r.beginPath(),r.roundRect)r.roundRect(Ce,it-2,s,2,1);else r.rect(Ce,it-2,s,2);r.fill()}if(fe||De.length<2){r.beginPath(),r.moveTo(0,it-Yt),r.lineTo(S,it-Yt),r.strokeStyle=fe?we(c.muted,0.8):we(Te(),0.45),r.lineWidth=1.4,r.lineCap="round",r.stroke(),ye(S);return}let te=Me.map((L)=>({x:(L.t-D)*S/v,y:it-Yt-Math.min(1,Math.max(0,L.v))*(it-Ya-Yt)}));if(De[0].v===0&&te[0].x>0.5)te.unshift({x:0,y:it-Yt});if(De.at(-1).v===0)te.at(-1).y=it-Yt;let je=r.createLinearGradient(0,0,0,it);je.addColorStop(0,we(c.write,0.3)),je.addColorStop(1,we(c.write,0)),r.beginPath(),se(te),r.lineTo(te.at(-1).x,it),r.lineTo(te[0].x,it),r.closePath(),r.fillStyle=je,r.fill();let ge=r.createLinearGradient(0,0,S,0),be=[];for(let[L,ee]of ke??[]){let Ce=Math.max(D,L),Ne=Math.min(D+v,ee);if(Ne>Ce)be.push([(Ce-D)*S/v,"read"],[(Ne-D)*S/v,"write"])}let He=p?.doing;if(He?.kind==="tool"||He?.kind==="compaction"){let L=Math.max(D,D+v-He.ms);if(D+v>L)be.push([(L-D)*S/v,He.kind==="tool"?"tool":"read"],[S,"write"])}be.sort((L,ee)=>L[0]-ee[0]);let Qe="write",Se=(L,ee)=>ge.addColorStop(Math.max(0,Math.min(1,L/S)),we(c[ee],0.25+0.75*Math.min(1,L/S)));Se(0,Qe);for(let[L,ee]of be){if(ee===Qe)continue;Se(L,Qe),Se(L,ee),Qe=ee}if(Se(S,Qe),r.beginPath(),se(te),r.strokeStyle=fe?we(c.muted,0.8):ge,r.lineWidth=1.4,r.lineJoin="round",r.lineCap="round",r.stroke(),Re&&!fe){let L=te.at(-1),ee=Math.min(L.x,S-4),Ce=He?.kind==="tool"?c.tool:p?.gauge?.prompt||p?.gauge?.reading?c.read:p?.gauge?.render&&p?.status==="idle"?c.render:c.write;for(let[Ne,s]of[[5.5,0.22],[2.2,1]])r.fillStyle=we(Ce,s),r.beginPath(),r.arc(ee,L.y,Ne,0,7),r.fill()}ye(S)}let Ke=()=>B===null&&!Ie.matches&&(p?.status==="streaming"||Boolean(p?.turn?.active));function X(S,D=!1){if(!p||e.disabled)return;let v=Ke(),De=p.status==="streaming"&&u===30?0:200,Me=F();if(!j||Ie.matches)j=[...Me];else{let a=Math.min(0.3,Math.min(1,Math.max(0,S-pe)/1000*9));j=tn(j,Me,a)}if(pe=S,ue=Me.some((a,R)=>Math.abs(a-j[R])>2),!ue)j=[...Me];let ke=Ie.matches?1:re(S);if(ke>=1)x=null;let fe=ue||ke<1;if(v&&!D&&!fe&&S-f<De)return;let Re=!v&&T;T=v;let te=v?Math.min(1500,Math.max(0,S-q)):0,je=u*1000,ge=g.at(-1)?.t,be=B!==null?B:v?p.generatedAt+te:ge&&p.generatedAt-ge<je?ge:p.generatedAt,He=be-je,Qe=Math.max(40,A()-_e-8),Se=g.filter((a)=>a.t>=He&&a.t<=be),L=Math.max(1,...Se.map((a)=>a.v));P=v?si(P,[L],Math.min(200,S-f)):L,f=S;let ee=d(Se.map((a)=>({t:a.t,v:a.v/P})),S,!v),Ce=!Se.some((a)=>a.v>0),Ne=p.gauge?.bands,s=[u,B??"",Qe,n.width,n.height,J,Ce,Se.length,Se[0]?.t??0,Se.at(-1)?.t??0,Se.at(-1)?.v??0,Math.round(P*10),Ne?.length??0,Ne?.at(-1)?.[1]??0,p?.doing?.kind??"",Math.round((p?.doing?.ms??0)/1000)].join("|");if(!D&&!v&&!Re&&!fe&&s===Ve)return;Ve=s,Ee(Qe,He,je,Se,ee,Ne,Ce,v,ke)}function ct(S,D,v,De=!1){let Me=performance.now();if(v)J=v;if(p!==S)q=Me;p=S,H=D,B=S?Zo(S.recording,S.generatedAt):null;let ke=u===3600&&S?.seriesWide?.v?.length?"seriesWide":u>30?"seriesLong":"series";g=S?ii(S,S[ke]?.v?.length?ke:"series"):[];let fe=u===30?H.clock30:u===300?H.clock5:H.clock60;if(i.textContent=B===null?fe:`${fe} · ${H.ended}`,!e.disabled)b();e.setAttribute("aria-label",`${H.clockAria}: ${i.textContent}`),e.title=B===null?i.textContent:`${i.textContent} · ${new Date(B).toLocaleString()}`,X(Me,De)}function z(){u=l[0],P=1,p=null,J="idle",Ve="",T=!1,j=null,ue=!1,x=null,d([],0),r.clearRect(0,0,n.width,n.height)}function St(){c=fo(o),Ve="",j=null,X(performance.now(),!0)}e.addEventListener("click",()=>{u=l[(l.indexOf(u)+1)%l.length],P=1,d([],0),ct(p,H,void 0,!0),t?.()});function Q(){if(Ie.matches||!p)return;x=performance.now(),X(x)}function Z(){return Ke()||ue||x!==null}return{update:ct,paint:X,reset:z,retheme:St,reveal:Q,animating:Z,get seconds(){return u}}}function Pt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function qt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Si(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Tr(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function rn(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let n=Math.floor(o/60);if(n<60)return`${n}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var mi=`.totals-grid {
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
`;var gi=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Ai(e){let t=e.getRootNode();(t.head??t).append(ae("style","",mi));let o=new Map;e.textContent="";for(let n of gi){let r=ae("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),i=ae("span","cell-label",n.label),c=ae("span","cell-value","0"),d=ae("i","cell-share","");c.append(d),r.append(i,c),r.title=n.hint,e.append(r),o.set(n.key,{value:c,share:d})}return o}var Sr=new WeakMap;function Oi(e,t,o=!1){Ja(e,t);for(let{value:n}of e.values()){let r=n.textContent;if(o&&Sr.has(n)&&Sr.get(n)!==r)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Sr.set(n,r)}}function Ja(e,t){let o=t.totals??{},n=o.prompt||0,r=o.generated||0;for(let i of gi){let c=e.get(i.key);if(!c)continue;if(!t.totals){c.value.firstChild.textContent="—",c.share.textContent="";continue}let d=o[i.key]??0;if(i.key==="ttft"){c.value.firstChild.textContent=t.live?.ttftMs>0?Si(t.live.ttftMs):"—",c.share.textContent="";continue}if(i.key==="cacheHitRate"){c.value.firstChild.textContent=n>0?qt(d,0):"—",c.share.textContent="";continue}if(c.value.firstChild.textContent=Pt(d),i.key==="cacheRead"){c.share.textContent=o.cacheWrite>0?`write ${Pt(o.cacheWrite)}`:"";continue}let l=i.share==="prompt"?n:i.share==="generated"?r:0;c.share.textContent=l>0?qt(d/l,1):""}}var Ri=24;function xi(e){let t=Number(e?.total)||0,o=Number(e?.cache)||0,n=Number(e?.processed)||0,r=Number(e?.timeMs)||0,i=t-o;if(!(i>0))return{share:1,leftMs:null};let c=Math.min(i,Math.max(0,n-o)),d=c/i,l=c>0&&r>0&&d<1?(i-c)*r/c:null;return{share:d,leftMs:l}}var bi=(e,t)=>t?`${e} · ${t}`:e,Qa=(e)=>e.length>Ri?`${e.slice(0,Ri-1)}…`:e;function mr(e,t){if(!e)return null;let o=rn(e.ms);if(e.kind==="compaction")return bi(t.compactingNow,o);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Qa(e.name):"";return bi(n?`${t.runningTool} ${n}`:t.toolRunning,o)}return null}var ki=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},Ii=(e,t)=>{let o=ki(e),n=ki(t);if(!o||!n)return!1;if(o===n)return!0;return o.endsWith(`/${n}`)||n.endsWith(`/${o}`)};var ho=["read","wait","write","tool"],Mt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,yi=(e)=>{let t=null;for(let o of ho)if(Mt(e,o)>0&&(t===null||Mt(e,o)>Mt(e,t)))t=o;return t},Mi=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((r)=>typeof r==="number"&&Number.isFinite(r)&&r>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var at="—",Za=8000,gr=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):at,Ar=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:at,sn=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Jt=(e)=>{if(!Number.isFinite(e))return at;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return rn(t*1000)},We=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Ci(e,{onWindow:t,totals:o=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let r=e.attachShadow({mode:"open"}),i=ae("div");i.id="root",i.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dial-face" aria-hidden="true">
        <canvas class="dial"></canvas>
        ${n?'<span class="dial-scale"><span>0</span><span class="dial-limit"></span></span>':""}
      </span>
      <span class="tx">
        <span class="nm"><span class="value">—</span><span class="unit" hidden></span></span>
        <span class="state"></span>
      </span>
      ${o?'<span class="recap" aria-hidden="true"></span>':""}
      <svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5"/></svg>
    </button>
    <div class="slot clock-slot" inert><div>
      <button type="button" class="sparkrow" disabled>
        <canvas class="trace" aria-hidden="true"></canvas>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div></div>
    <div class="receipt" hidden><div class="receipt-in"></div></div>
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,r.append(ae("style","",`${oi}
${ti}`),i);let c=(_)=>i.querySelector(_),d=c(".hero"),l=c(".value"),u=c(".unit"),p=c(".state"),g=c(".recap");i.classList.toggle("strip",o);let P=c(".sparkrow"),q=c(".clock-slot"),f=c(".receipt"),B=hi(c(".dial"),i,c(".dial-limit")),H=Ti(P,t,i),J=c(".rows"),Ve=new Map,T=zt.en,j=!1,pe=null,ue=!0,x=null,ne="",_e="",Te=null,re=null,F=null,b=null,A=0,se=null,Ee=!1,ye=null,Ge=!1,Ke=0,X,ct=500,z=null,St=0,Q=0,Z=0,S=0,D=!1,v=()=>!ue&&!document.hidden&&!Ie.matches;function De(_=!1){let y=document.documentElement?.dataset?.ocTheme??"";if(!_&&(e.dataset.ocTheme??"")===y)return;e.dataset.ocTheme=y,B.retheme(),H.retheme()}new MutationObserver(()=>De()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function Me(){let _=x?.gauge?.mac,y=_?.pressure==="warning"||_?.pressure==="critical",V=0;if(d.setAttribute("aria-expanded",String(j)),dt)dt.inert=!j||!x?.totals;for(let[I,U]of Ve){let he=j;if(I==="memory"){let xe=x?.gauge?.chatModel?.local??x?.live?.lastStep?.provider==="splash";he=x?.gauge?.macSupported!==!1&&(j&&xe||y)}if(I==="tree")he=j&&x?.subagents?.running>0;if(!he&&pe===I)pe=null;let Fe=he&&pe===I;if(U.slot.inert=!he,he)U.row.style.setProperty("--i",String(V++));U.row.classList.toggle("open",Fe),U.button.setAttribute("aria-expanded",String(Fe)),U.detail.inert=!Fe}}d.addEventListener("click",()=>{if(j=!j,!j)pe=null;W(x,ne)});function ke(_){let y=ae("div","slot");y.inert=!0;let V=ae("div","row");V.dataset.fact=_,V.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${_}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${_}"></div></div>`;let I=V.querySelector("button"),U={slot:y,row:V,button:I,label:V.querySelector(".k"),value:V.querySelector(".v"),detail:V.querySelector(".in")};return I.addEventListener("click",()=>{pe=pe===_?null:_,Me()}),Ve.set(_,U),y.append(V),J.append(y),U}function fe(_){let y=ae("div","item"),V=ae("span","k"),I=ae("span","v");return y.append(V,I),_.append(y),(U,he,Fe=!1)=>{y.hidden=Fe,We(V,T[U]),We(I,he)}}function Re(_,y){let V=ae("div","meters"),I=Array.from({length:y},()=>{let U=ae("div","meter"),he=ae("i","fill");return U.append(he),V.append(U),he});return _.append(V),I}let te=ke("reply"),je=ke("tree"),ge=ke("model"),be=ke("memory"),He=ae("div","segs"),Qe=ae("div","sub"),Se=ho.map((_)=>ae("i",`seg ${_}`));He.append(...Se),te.detail.append(He,Qe);let L=fe(te.detail),ee=fe(te.detail),Ce=fe(te.detail),Ne=fe(ge.detail),s=fe(ge.detail),a=fe(ge.detail),[R,k]=Re(ge.detail,2),ie=fe(ge.detail),ce=ae("div","sub id");ge.detail.append(ce);let oe=o?ae("div","totals-grid"):null,dt=o?ae("div","slot usage-slot"):null,lt=o?ae("div","item price-line"):null;if(oe){oe.setAttribute("role","group");let _=ae("div");lt.append(ae("span","k"),ae("span","v")),_.append(lt,oe),dt.append(_),J.append(dt)}let Zt=oe&&Ai(oe),[eo]=Re(be.detail,1),mo=fe(be.detail),un=fe(be.detail),pn=fe(be.detail),go="";function xt(_,y){let V=_?.gauge,I=V?.lastTurn,U=Mi(I?.split),he=Qo(_),Fe=I?.askMs>=1000?I.askMs:0,xe=U?yi(U):null,Ye=Fe>0&&(!xe||Fe>Mt(U,xe));We(te.label,T.took);let Be=Number.isSafeInteger(I?.tokens)&&I.tokens>0?I.tokens:null,tt=U?Jt(U.totalMs+(Ye?Fe:0)):at;if(g&&i.hasAttribute("data-compact")){let Pe=!j&&U&&p.textContent===T.lastReply?[tt,Be&&`${Pt(Be)} ${T.tokens}`].filter(Boolean).join(" · "):"";We(g,Pe||p.textContent),g.title=[p.textContent,Pe].filter(Boolean).join(" · "),g.setAttribute("aria-hidden",String(!Pe))}else g?.setAttribute("aria-hidden","true");We(te.value,j&&Be!==null?`${tt} · ${Be.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${T.tokens}`:tt);let Gt=ho.filter((Pe)=>U&&Mt(U,Pe)>=50).map((Pe)=>`${Jt(Mt(U,Pe))} ${T[Pe]}`);if(Fe)Gt.push(`${Jt(Fe)} ${T.askYou}`);We(Qe,Gt.join(" · ")),He.hidden=!U,Se.forEach((Pe,no)=>{Pe.style.width=sn(U?Mt(U,ho[no])/U.totalMs:0)});let ft=!y&&!he&&I?.endedAt&&I.endedAt!==ye&&Ee;if(ft)B.land();if(ft&&v())F?.cancel(),F=He.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let pt=U?[`${T.took} <b>${tt}</b>`,Be!==null?`<b>${Be.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${T.tokens}`:""].filter(Boolean).join(" · "):"";if(En(he||j||i.hasAttribute("data-compact")?"":pt,Boolean(ft)),_)ye=I?.endedAt,Ee=he;L("mostly",Ye?T.askYou:xe?T[xe]:at);let to=I?.tokensPerSecond;ee("speed",Number.isFinite(to)?`${gr(to)} ${T.unit} · ${I.source==="estimate"?T.estimated:T.measured}`:at),Ce("firstWord",Jt(he?_.live?.ttftMs:I?.ttftMs??_?.live?.ttftMs));let _t=V?.chatModel,kt=V?.model,ot=_?.cost;We(ge.label,T.model),We(ge.value,_t?.name||at),We(ce,_t?.id||"");let Ct=[_t&&kt&&Ii(_t.id,kt.id)?T.thisModel:kt?.name,kt?.quant].filter(Boolean).join(" · ");ge.button.title=[_t?.id,kt&&_t?.local!==!1&&`${T.engineHolds}: ${Ct}`].filter(Boolean).join(" · "),ie("engineHolds",Ct||at,!Ct||_t?.local===!1);let Xe=ot?.billed?.total===0?"$0":Tr(ot?.billed?.total);Ne("cost",Xe,o);let qe=ot?.mode==="api"&&Number.isFinite(ot.total)&&(ot.coverage>0||!ot.lowerBound)?`${ot.lowerBound?"≥":"≈"} ${Tr(ot.total)}`:_?.totals?.steps?T.noPrice:at;if(s("listValue",qe,o),lt)We(lt.firstChild,T.listValue),We(lt.lastChild,`${qe} · ${Xe} ${T.billed}`);let gt=_?.live?.lastStep,ve=gt&&gt.total-gt.tokens+gt.cacheRead+gt.cacheWrite,ht=ve>0?gt.cacheRead/ve:null,wt=_?.totals?.prompt>0?_.totals.cacheHitRate:null;if(a("cacheHit",wt===null?at:`${ht===null?at:qt(ht,0)} ${T.step} · ${qt(wt,0)} ${T.total}`),R.style.width=sn(ht),k.style.width=sn(wt),oe){if(oe.hidden=!_?.totals,!oe.hidden)Oi(Zt,_,j&&v())}let nt=V?.mac;We(be.label,T.memory);let It=["warning","critical"].includes(nt?.pressure);We(be.value,`${Ar(nt?.usedBytes)}${It?` · ${T[nt.pressure]}`:""}`),be.row.classList.toggle("warning",nt?.pressure==="warning"),be.row.classList.toggle("critical",nt?.pressure==="critical"),mo("totalMemory",Ar(nt?.totalBytes)),un("swap",Ar(nt?.swapUsedBytes)),pn("pressure",T[nt?.pressure]??at),eo.style.width=sn(nt?.totalBytes>0?nt.usedBytes/nt.totalBytes:0);let At=_?.subagents?.active??[];We(je.label,T.tree),We(je.value,String(_?.subagents?.running??0));let oo=At.map((Pe,no)=>[Pe.title||`${T.subagent} ${no+1}`,`${gr(Pe.tps)} ${T.unit}`,Number.isFinite(Pe.generated)&&`${Pt(Pe.generated)} ${T.tokens}`].filter(Boolean).join(" · "));if(_?.subagents?.running>At.length)oo.push(`+${_.subagents.running-At.length}`);let bo=JSON.stringify(oo);if(bo!==go)go=bo,je.detail.replaceChildren(...oo.map((Pe)=>ae("div","sub",Pe)));return Me(),Boolean(ft)}let _n=f.querySelector(".receipt-in"),mt=0;function Lt(){clearTimeout(mt),mt=0,b=null,f.hidden=!0,f.removeAttribute("data-open"),f.dataset.body=""}function En(_,y){if(_){if(f.dataset.body!==_)f.dataset.body=_,_n.innerHTML=_;let V=Boolean(b);if(!f.hidden&&!V)return;if(clearTimeout(mt),mt=0,b=null,f.hidden=!1,f.removeAttribute("data-open"),f.getBoundingClientRect(),v()&&y)mt=setTimeout(()=>f.setAttribute("data-open",""),320);else f.setAttribute("data-open","")}else if(!f.hidden&&!b){if(!v()){Lt();return}f.removeAttribute("data-open"),b=!0,mt=setTimeout(Lt,340)}}function fn(_,y){if(p.title=y||"",y)p.hidden=!1,p.removeAttribute("aria-hidden"),We(p,y);if(_e===_&&(y&&Te===p||!y&&!Te))return;let V=Te;if(_e=_,re?.cancel(),re=null,!y){if(Te=null,V===p&&v())p.setAttribute("aria-hidden","true"),re=p.animate([{opacity:1},{opacity:0}],{duration:200,easing:pi}),re.onfinish=()=>{if(!Te)p.hidden=!0,We(p,""),re=null};else p.hidden=!0,We(p,"");return}if(Te=p,v())re=on(p)}function Ao(_){if(se=null,document.hidden)return;let y=Math.min(0.05,Math.max(0,(_-A)/1000)),V=B.frame(y,_);if(A=_,i.dataset.phase==="writing"){if(Q++,O||l.querySelector(".roll"))Z++}let I=_-St;if(z!==null&&I>=ct&&(Z<=Q*0.4||I>=1000))Y(z,!1),z=null;if(H.paint(_),v()&&(V||z!==null||!P.disabled&&h()))se=requestAnimationFrame(Ao)}let Oo=0,h=()=>performance.now()<Oo,O=null,M=null;function C(){O?.remove(),M?.cancel(),O=M=null}function Y(_,y,V=u.textContent){C();let I=l.textContent,U=Number(_)<Number(I)?-1:1,he=v(),Fe=he&&I!==at&&_!==at&&(I.length!==_.length||I.indexOf(".")!==_.indexOf("."));if(Fe){let xe=ae("span","previous");xe.setAttribute("aria-hidden","true"),xe.dataset.number=I,xe.dataset.unit=u.textContent,xe.style.color=getComputedStyle(l).color,l.parentNode.append(xe),O=xe;let Ye={duration:en,easing:pr,fill:"forwards"},Be=xe.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-U*100}%)`}],Ye);if(Be.onfinish=()=>{if(xe.remove(),O===xe)O=null},M=l.animate([{opacity:0,transform:`translateY(${U*100}%)`},{opacity:1,transform:"none"}],{duration:en,easing:pr}),u.textContent===V)on(u,{distance:4,duration:en})}_i(l,_,{move:he&&!Fe,direction:U,all:y,stagger:y?55:0}),St=performance.now(),Q=0,Z=he?1:0}function W(_,y=""){if(_!==x)S=performance.now();x=_,ne=y;let V=Boolean(Zo(_?.recording,_?.generatedAt)),I=_?.status,U=_?.gauge,he=_?.live?.lastStep,Fe=I==="idle",xe=I?.startsWith("waiting-"),Ye=!xe&&U?.prompt?.total>0?U.prompt:null,Be=Fe&&!Ye?U?.render:null,tt=_?.doing??null,Gt=!xe&&tt?.kind==="compaction",ft=Ye?xi(Ye):null,pt=!xe&&!Ye?_?.gauge?.reading??null:null,to=I==="streaming"&&!Ye&&!tt&&_.live?.thinkingSince,_t=(_?.generatedAt??Date.now())+Math.min(1500,performance.now()-S),kt=U?.engineTps??he?.tps,ot=ni(_?.stream,T),Ro=U?.lastTurn?.tokensPerSecond,Ct=!Qo(_)&&!Ye&&!pt&&!Gt&&!ot&&Number.isFinite(Ro),Xe=I,Ue="",qe=null;if(!_)Xe="notice",Ue=y||T.connecting;else if(ot&&!Ye&&!Be)Xe="connection",Ue=ot;else if(xe)Ue=I==="waiting-question"?T.waitingQuestion:T.waitingPermission;else if(Gt)Xe="compaction",qe=ft?ft.share:null,Ue=mr(qe===null?{...tt,ms:null}:tt,T);else if(Ye){if(Xe=Ye.kind,qe=ft.share,Ue=Xe==="compaction"?T.compacting:T.reading,ft.leftMs!==null)Ue+=` · ${Jt(ft.leftMs)} ${T.left}`}else if(to)Xe="thinking",Ue=T.thinking;else if(pt&&!tt){Xe="reading",qe=Number.isFinite(pt.share)?pt.share:null,Ue=T.reading;let rt=_.live?.start;if(pt.newTokens>0)Ue+=` · ${Pt(pt.newTokens)} ${T.newTokens}`;else if(qe===null&&rt&&!U.chatModel?.local)Ue=_t-pt.since>=rt.slowMs?T.slowStart:`${T.reading} · ${T.usually} ${Math.max(1,Math.round(rt.usualMs/1000))}s`}else if(tt?.kind==="tool")Xe="tool",Ue=mr({...tt,ms:null},T);else if(I==="tool")Ue=T.toolRunning;else if(I==="failed")Ue=T.failed;else if(Be){Xe="render";let rt=Be.step;if(rt?.max>0)qe=rt.value/rt.max;Ue=[rt?`${T.render} ${rt.value} / ${rt.max}`:T.render,Be.state!=="queued"&&Be.startedAt&&Jt(_.generatedAt-Be.startedAt),Be.queued>0&&`${Be.queued} ${T.queued}`].filter(Boolean).join(" · ")}else if(Fe&&Ct)Ue=he&&!Number.isFinite(kt)?T.tooShort:T.lastReply;else if(I==="streaming")Ue=_.live?.tps>0||_.live?.writing?T.write:T.working;else if(Fe)if(he&&!Number.isFinite(kt))Ue=T.tooShort;else Ue=U?.lastTurn||_.totals?.steps?T.lastReply:T.noReplyYet;let gt=g&&!_&&!ue;if(g&&!gt){let rt=Boolean(Qo(_)||xe||Ye||pt||tt||Be);if(rt||V)clearTimeout(X),Ke=0;else if(Ge){let hn=U?.lastTurn?.endedAt,Li=hn&&hn!==ye?Math.max(0,_t-hn):0,kr=Math.max(0,Za-Li);Ke=performance.now()+kr,X=setTimeout(()=>W(x,ne),kr+1)}Ge=rt;let Pi=!rt&&performance.now()>=Ke;i.toggleAttribute("data-compact",Pi)}fn(Xe,Ue);let ve=!_?"idle":ot?"dropped":xe?"waiting":Gt?qe!==null?"reading":"chase-read":Ye?"reading":Xe==="reading"||Xe==="thinking"?Xe:Xe==="tool"?"tool":I==="failed"?"failed":Xe==="render"?"render":I==="streaming"?"writing":"idle",ht=ve==="writing",wt=!ot&&Number.isFinite(_?.live?.tps)?Math.max(0,_.live.tps):null,nt=Ct?Ro:ht||wt===null?wt:0,It=gr(nt),At=`${T.unit}${Ct?` ${T.avg}`:ht?` ${T.now}`:""}`;u.hidden=nt===null;let oo=ht||ve==="reading"||ve==="thinking"||ve==="tool"||ve==="compaction"||ve==="chase-read"||ve==="render";l.classList.toggle("stale",!oo);let bo=i.dataset.phase==="writing";if(i.dataset.phase=ve,(ve==="reading"||ve==="render")&&qe!==null)It=String(Math.round(qe*100)),At="%",u.hidden=!1,l.classList.remove("stale");let Pe=Xe==="compaction"&&qe===null||ve==="tool"?tt?.ms:ve==="thinking"?_t-to:ve==="reading"&&qe===null&&pt?_t-pt.since:null;if(Number.isFinite(Pe))It=String(Math.max(0,Math.floor(Pe/1000))),At="s",u.hidden=!1;B.set({phase:ve,share:qe,indeterminate:(ve==="reading"||ve==="thinking")&&qe===null,speed:ht?wt:0,peak:_?.rates?.peak,lastSpeed:Ro,still:ue||V});let no=_&&(_.series?.v?.length||he||U?.lastTurn||ht),xr=Boolean(no)&&!n?.open&&!i.hasAttribute("data-compact");if(!gt)q.inert=!xr,P.disabled=!xr,H.update(_,T,ve);let xo=xt(_,V);if(ht&&bo&&!xo&&v()&&It!==l.textContent)z=It;else if(z=null,It!==l.textContent||xo)Y(It,xo&&v(),At);if(u.textContent!==At){if(u.textContent=At,v())on(u,{distance:4,duration:360})}if(_&&ue)i.getBoundingClientRect(),i.removeAttribute("data-still"),ue=!1;if(_&&!D&&!document.hidden){if(D=!0,!V&&!i.hasAttribute("data-compact"))$e()}return Oo=_?.series?.v?.length&&H.animating()?performance.now()+1500:0,ze(),xo}function $e(){if(Ie.matches)return;B.ignite(),H.reveal()}function ze(){if(se!==null||!v())return;if(!B.busy()&&z===null&&(P.disabled||!h()))return;A=performance.now(),se=requestAnimationFrame(Ao)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)ze()});function ut(){if(se!==null)cancelAnimationFrame(se);se=null,ue=!0,i.setAttribute("data-still","");for(let _ of[re,F])_?.cancel();re=F=null,pe=Te=ye=null,_e="",j=Ee=Ge=!1,clearTimeout(X),Ke=0,C(),z=null,Lt();for(let _ of i.getAnimations({subtree:!0}))_.cancel();B.reset(),H.reset(),W(null)}function le(_){T=_.locale?.toLowerCase().startsWith("zh")?zt.zh:zt.en,e.lang=T===zt.zh?"zh":"en",e.dataset.pointer=_.device?.pointer??"",d.title=T.facts,J.setAttribute("aria-label",T.facts),oe?.setAttribute("aria-label",T.sessionTotals),De(!0),W(x,ne)}ci.addEventListener("change",(_)=>{if(_.matches){if(C(),se!==null)cancelAnimationFrame(se);se=null;for(let y of i.getAnimations({subtree:!0}))y.cancel();for(let y of l.querySelectorAll(".roll"))y.classList.remove("roll"),delete y.dataset.was;if(re=F=null,b)Lt();else if(!f.hidden)clearTimeout(mt),f.setAttribute("data-open","");p.hidden=Te!==p,B.still()}W(x,ne)});let Ae=-1;return new ResizeObserver(([_])=>{let{width:y}=_.contentRect;if(y===Ae)return;if(Ae=y,!y)return;requestAnimationFrame(()=>W(x,ne))}).observe(e),n?.addEventListener("toggle",()=>W(x,ne)),De(),ut(),{render:W,reset:ut,configure:le,get seconds(){return H.seconds}}}var dn=nr(),Rr=document.querySelector("#root"),Qt=Ci(Rr,{totals:!0,onWindow:br}),So=null,Or="",To=0,wi,cn=0,an=0,ln=!1,Ni="Open a chat to read its usage.";new ResizeObserver(([e])=>{if(!e.contentRect.width)return;let t=Math.max(24,Math.ceil(e.contentRect.height)+2);if(!ln||t===an)return;an=t,dn.setHeight(t).catch(()=>{if(t===an)an=0})}).observe(Rr);async function Ui(e){if(e!==To||!So||document.hidden)return;let t;try{let o=await dn.serviceRequest({method:"GET",path:"/state",query:{session:So,model:Or,surface:"status",window:String(Qt.seconds)}});if(e!==To)return;let n=JSON.parse(o.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");Qt.render(n),cn=0,t=li(n)}catch(o){if(e!==To)return;cn++,t=Math.min(5000,500*2**cn);let n=o instanceof m&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(o.code);Qt.render(null,n?"Allow the local service in Settings → Extensions.":o.message||"Gauge could not read this session.")}if(e===To)wi=setTimeout(()=>void Ui(e),t)}function br(){clearTimeout(wi),Ui(++To)}function vi(e){let t=e?.id??null,o=typeof e?.model==="string"?e.model:"";if(So===t&&o===Or&&ln)return;if(!ln||So!==t)Qt.reset(),cn=0;if(ln=!0,So=t,Or=o,!t)Qt.render(null,Ni);br()}dn.onReady((e)=>{rr(e,document.documentElement),Qt.configure(e),Ni=Rr.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",vi(e.session)});dn.onSession(vi);document.addEventListener("visibilitychange",br);})();
