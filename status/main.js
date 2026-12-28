(()=>{var C="openchamber.sdk",N=1;var an=`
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
`;function Ar(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(r)=>{let s=r.target===e?t:r.target;if(!(s instanceof Element))return;if(!s.hasAttribute("data-oc-scrolling"))s.setAttribute("data-oc-scrolling","");let a=o.get(s);if(a!==void 0)clearTimeout(a);o.set(s,setTimeout(()=>{o.delete(s),s.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ci=`(${Ar.toString()})(document);`;var cn=128,ln=65536;var Oo=128;var Ro=65536;var Ot=1024;var Qt=1024;class g extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var be=(e,t=1024)=>{if(!e.trim()||e.length>t)throw new g("HOST_REJECTED",`Identity must contain 1 to ${t} characters.`)};var Or=8000,Rr=192000,br=120000;var Ni=(e)=>{let t=[],o=0,r=0;return{push:(s)=>{t.push(s),r+=s.length;while(r-o>e&&t.length>1){let a=t.shift();r-=a?.length??0,o=0}},pull:(s)=>{let a=0;while(a<s.length&&t.length>0){let c=t[0],u=Math.min(s.length-a,c.length-o);if(s.set(c.subarray(o,o+u),a),a+=u,o+=u,o>=c.length)t.shift(),r-=c.length,o=0}s.fill(0,a)},clear:()=>{t.length=0,o=0,r=0}}},xr=({isEnabled:e,envelope:t,nextId:o,send:r,postClose:s})=>{let a=null;return{open:async()=>{if(a)throw new g("HOST_REJECTED","The microphone is already open in this frame.");if(!e())throw new g("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let p=globalThis.AudioContext;if(!(p instanceof Function))throw new g("UNSUPPORTED","This frame has no Web Audio.");let _=new p;if(_.sampleRate<Or||_.sampleRate>Rr)throw _.close().catch(()=>{return}),new g("UNSUPPORTED",`Audio at ${_.sampleRate} Hz is not supported.`);let b=_.state==="suspended"?_.resume().catch(()=>{return}):void 0,B=Ni(Math.round(_.sampleRate/4)),T=_.createScriptProcessor(1024,1,1);T.onaudioprocess=(f)=>B.pull(f.outputBuffer.getChannelData(0));let X=_.createMediaStreamDestination();T.connect(X);let K=new Set,z={queue:B,endedListeners:K,release:()=>{T.onaudioprocess=null,T.disconnect(),B.clear();for(let f of X.stream.getTracks())f.stop();_.close().catch(()=>{return})}};a=z;try{let f=await r({...t,type:"microphone-open",id:o(),payload:{sampleRate:_.sampleRate}},br);if(!f||!("opened"in f)||f.opened!==!0)throw new g("HOST_REJECTED","Host did not open the microphone.");if(await b,a!==z)throw new g("DISCONNECTED","The microphone closed while it was opening.")}catch(f){if(a===z)a=null;throw z.release(),s(),f}return{stream:X.stream,close:()=>{if(a!==z)return;a=null,z.release(),s()},onEnded:(f)=>(K.add(f),()=>{K.delete(f)})}},handleMessage:(p)=>{if(p.type==="microphone-audio"){a?.queue.push(p.payload.samples);return}let _=a;if(!_)return;a=null,_.release();for(let b of _.endedListeners)try{b(p.payload.reason)}catch(B){console.error(B)}},release:()=>{if(!a)return;s(),a.release(),a=null}}};var yr=/^[a-z][a-z0-9-]{0,39}$/;var kr=(e)=>Object(e)===e&&!Array.isArray(e),dn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Ir=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Mr=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Cr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!kr(o)||!yr.test(o.id)||!Ir(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!dn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!dn(o,["kind","id","label","value","options","disabled"]))return!1;if(!Mr(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let r=new Set;for(let s of o.options){if(!kr(s)||!dn(s,["value","label"])||!Mr(s.value)||!Ir(s.label)||r.has(s.value))return!1;r.add(s.value)}if(!r.has(o.value))return!1}return!0};var bo=60,Nr=(e)=>{if(e===null||e===void 0)return{ok:!0,summary:null};if(typeof e!=="string")return{ok:!1,message:`Status summary must be a string of 1 to ${bo} characters, or null.`};let t=e.trim();if(t.length===0)return{ok:!0,summary:null};if(t.length>bo)return{ok:!1,message:`Status summary must be at most ${bo} characters.`};return{ok:!0,summary:t}},wr=(e,t,o,r)=>({setStatusSummary:(s)=>{let a=r();if(a===void 0)return o("UNSUPPORTED","This host does not support status summaries.");let c=Nr(s);if(!c.ok)return o("HOST_REJECTED",c.message);return e({channel:C,v:N,type:"status-summary",id:t(),payload:{summary:c.summary,scope:a}})}});var Ur=["{id}","{segment}","{segments+}"];var Cc=new Set(Ur);var vr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Lc=new Set(vr);var xo=20000000,ko=256;var un=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Pr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Gr=128,Dr=256,Hr=86400000,Lr=(e,t)=>String(e)===e&&e.length>0&&e.length<=t,pn=(e)=>e!==null&&e!==void 0&&Object(e)===e&&Lr(e.providerID,Gr)&&Lr(e.modelID,Dr),Fi=(e)=>Boolean(e&&"model"in e&&(e.model===null||pn(e.model))),$r=(e,t,o,r)=>({pickModel:async(s={})=>{if(!r())return o("UNSUPPORTED","This OpenChamber cannot show its model picker to extensions.");let a=s.current;if(a!==void 0&&!pn(a))return o("HOST_REJECTED","current needs a providerID and a modelID.");let c=await e({channel:C,v:N,type:"pick-model",id:t(),payload:a?{current:{providerID:a.providerID,modelID:a.modelID}}:{}},Hr);if(!Fi(c))return o("HOST_REJECTED","Host did not return a model choice.");return c.model}});var _n=120,En=500,fn=128,Xr=(e)=>Boolean(e&&"delivered"in e&&(e.delivered===!0||e.delivered===!1&&("reason"in e)&&e.reason==="extension-disabled")),Vr=(e,t,o,r)=>({notify:async(s)=>{if(!r())return o("UNSUPPORTED","This host does not support extension notifications.");let a=s.title.trim();if(!a||a.length>_n)return o("HOST_REJECTED",`Notification title must contain 1 to ${_n} characters.`);let c={title:a};if(s.body!==void 0){let l=s.body.trim();if(!l||l.length>En)return o("HOST_REJECTED",`Notification body must contain 1 to ${En} characters.`);c.body=l}if(s.tag!==void 0){let l=s.tag.trim();if(!l||l.length>fn)return o("HOST_REJECTED",`Notification tag must contain 1 to ${fn} characters.`);c.tag=l}if(s.showWhenFocused!==void 0)c.showWhenFocused=s.showWhenFocused;let u=await e({channel:C,v:N,type:"notify",id:t(),payload:c});if(!Xr(u))return o("HOST_REJECTED","Host did not return a notification result.");return u}});var Fr=/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;var Bi=new Set(["prototype","constructor"]),Io=(e)=>e!==null&&e!==void 0&&Object(e)!==e&&String(e)===e,Sn=(e)=>e===!0||e===!1,Wi=(e)=>Io(e)||Number.isFinite(e)||Sn(e);var Ut=(e)=>Io(e)&&Fr.test(e)&&!Bi.has(e);var Br=(e)=>{if(e===null||e===void 0||Array.isArray(e)||Object(e)!==e)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},vt=(e)=>{if(!Br(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,o])=>o.enumerable);if(t.length>32)return!1;if(!t.every(([o,r])=>("value"in r)&&Ut(o)&&Wi(r.value)))return!1;return new TextEncoder().encode(JSON.stringify(e)).byteLength<=65536},Tn=(e)=>{if(!Br(e))return!1;let t=Object.entries(Object.getOwnPropertyDescriptors(e)).filter(([,o])=>o.enumerable);for(let[o,r]of t){if(!("value"in r))return!1;if(o==="options"){if(r.value!==void 0&&!vt(r.value))return!1}else if(o==="unset"){if(r.value!==void 0){if(!Array.isArray(r.value)||r.value.length>32)return!1;if(!r.value.every((s)=>Io(s)&&Ut(s)))return!1}}else if(o==="replace"){if(r.value!==void 0&&!Sn(r.value))return!1}else return!1}return!0},Ki=(e)=>Array.isArray(e)&&e.length<=32&&e.every((t)=>Io(t)&&Ut(t)),Mo=(e)=>Boolean(e&&"kind"in e&&e.kind==="opencode-plugin-options"&&vt(e.options)&&Ki(e.secretsSet)&&(e.applied===void 0||Sn(e.applied)));var Wr={channel:C,v:N},Kr=(e)=>e.applied===void 0?{options:e.options,secretsSet:e.secretsSet}:{options:e.options,secretsSet:e.secretsSet,applied:e.applied},ji=(e)=>{if(Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype},zi=(e)=>Object(e)!==e&&String(e)===e,jr=({send:e,nextId:t,refuse:o,hostSupportsOptions:r,emit:s})=>{let a=new Set,c=null;return{calls:{getOpenCodePluginOptions:async()=>{if(!r())return o("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");let l=await e({...Wr,type:"opencode-plugin-options-get",id:t()});if(!Mo(l))return o("HOST_REJECTED","Host did not return OpenCode plugin options.");return Kr(l)},setOpenCodePluginOptions:async(l,p)=>{if(!r())return o("UNSUPPORTED","This OpenChamber does not support OpenCode plugin options.");if(!vt(l))return o("HOST_REJECTED","Plugin options must be a bounded JSON object with safe keys.");let _={options:l};if(p!==void 0){if(p===null||Object(p)!==p||!ji(p))return o("HOST_REJECTED","Plugin options update settings must be a plain object.");let B=Object.entries(Object.getOwnPropertyDescriptors(p)).filter(([,T])=>T.enumerable);for(let[T,X]of B)if(!("value"in X)||T!=="unset"&&T!=="replace")return o("HOST_REJECTED","Plugin options update only supports unset and replace.");if(p.unset!==void 0)_.unset=p.unset;if(p.replace!==void 0)_.replace=p.replace}if(!Tn(_))return o("HOST_REJECTED","Plugin options update is invalid.");let b=await e({...Wr,type:"opencode-plugin-options-set",id:t(),payload:_});if(!Mo(b))return o("HOST_REJECTED","Host did not return updated OpenCode plugin options.");return Kr(b)},onOpenCodePluginOptions:(l)=>{if(a.add(l),c)l(c);return()=>{a.delete(l)}}},push:({payload:l})=>{if(!vt(l.options)||!Array.isArray(l.secretsSet)||!l.secretsSet.every((_)=>zi(_)&&Ut(_)))return;let p=l.applied===void 0?{options:l.options,secretsSet:l.secretsSet}:{options:l.options,secretsSet:l.secretsSet,applied:l.applied};c=p,s(a,p)},dispose:()=>{a.clear(),c=null}}};var zr=(e,t)=>{let o=(s)=>{e.add(s);let a=t();if(a)s(a);return()=>{e.delete(s)}};return{onReady:o,onLocale:(s)=>{let a=null;return o((c)=>{if(c.locale===a)return;a=c.locale,s(c.locale)})}}};var qr=/^[A-Za-z0-9_-]{1,80}$/;var Yr=["left","right","top","bottom"];var Jr=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let r=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let s of r)if(!Jr(s,t+1,o))return!1;return!0},hn=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(hn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(hn)}return String(e)===e||Number.isFinite(e)},mn=(e)=>{try{if(String(e.id)!==e.id||!qr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Yr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Jr(e.data)||!hn(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}},gn=(e)=>e?.surface==="block"&&e.block?.placement==="popover"?e.block.name:null,Qr=(e,t)=>(o)=>{if(!("key"in o)||o.key!=="Escape")return;let r=e(),s=r?.surface==="popover"?r.popover?.id:gn(r);if(!s)return;o.preventDefault(),t(s)};var Zr=/^[0-9a-f]{7,64}$/i,es=(e)=>Zr.test(e),An=255,ts=(e,t,o)=>({openSurface:(r,s)=>e({channel:C,v:N,type:"open-surface",id:t(),payload:s===void 0?{surfaceId:r}:{surfaceId:r,options:s}}),openCommit:(r)=>es(r)?e({channel:C,v:N,type:"open-commit",id:t(),payload:{sha:r}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:r})=>{let s=r.trim();if(!s||s.length>An)return o(`Base must contain 1 to ${An} characters.`);return e({channel:C,v:N,type:"open-walkthrough",id:t(),payload:{base:s}})}});var qi=(e)=>e<=31||e>=127&&e<=159||e===1564||e===8206||e===8207||e>=8234&&e<=8238||e>=8294&&e<=8297,os=(e)=>{if(e===void 0||String(e)!==e)return;let t="";for(let r=0;r<e.length;r+=1){let s=e.charCodeAt(r);t+=qi(s)?" ":e[r]}let o=t.replace(/\s+/g," ").trim().slice(0,200).trim();return o.length>0?o:void 0},ns=(e)=>{if(!e.dirty)return{dirty:!1};let t=os(e.reason);return t?{dirty:!0,reason:t}:{dirty:!0}},rs=(e)=>{let t=null,o=null,r=(s)=>{if(!e.canPost()||!e.isSupported())return;if(o&&o.dirty===s.dirty&&o.reason===s.reason)return;o={dirty:s.dirty,reason:s.reason},e.post({...e.envelope,type:"page-dirty",payload:s})};return{report:(s)=>{if(!e.canPost()||!s||s.dirty!==!0&&s.dirty!==!1)return;let a=ns(s);if(!e.hasReady()){t=a;return}r(a)},onReady:(s)=>{if(!s){t=null,o=null;return}if(t!==null){let a=t;t=null,r(a)}},dispose:()=>{t=null,o=null}}};var Rn=2000;var is=["file","directory","other","missing"],bn=(e)=>Boolean(e&&"sessionId"in e),xn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var yo=500,Co=32000,as=16000,cs=128,ls=200,No=2000,ds=16000,us=80,ps=200,_s=16000;var Es=2000;var kn=20000,wo=1024,Uo=2000000;var vo=64000,Po=8000,In=4000;var Mn=960000;var fs=999,Ss=1e4,Zt=500,Lo=1024,yn=512,Go=2048,eo=32,Cn=120000,Ts=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","TOO_MANY_NOTIFICATIONS","UNSUPPORTED"],hs=["stopped","starting","ready","failed"],Yi=new Set(Ts),ms=(e)=>Yi.has(e),gs=(e)=>e&&ms(e)?e:"HOST_REJECTED",Pt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Pt);if(Object(e)===e)return Object.values(e).every(Pt);return!1},As=(e)=>Pt(e)&&JSON.stringify(e).length<=_s,ss=(e)=>e?.trim().slice(0,ps)??"",bt=(e)=>{let t=e.id.trim().slice(0,cs),o=e.title.trim().slice(0,ls),r=e.url.trim().slice(0,No),s=e.text?.trim().slice(0,ds),a=e.author?.trim().slice(0,us),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:r,kind:c};if(s)u.text=s;if(a)u.author=a;if(c==="pull"){let l=ss(e.branches?.head),p=ss(e.branches?.base);if(l&&p)u.branches={head:l,base:p}}if(As(e.data))u.data=e.data;return u},Nn=(e)=>{let t=bt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},wn=(e)=>{let t={text:e.text.trim().slice(0,as)};if(e.send)t.send=!0;return t},Un=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(fs,Math.max(0,Math.round(e)))},vn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ss,Math.max(0,Math.ceil(e)))};var Lt=(e)=>e.length>0&&e.length<=wo&&!e.includes("\x00")&&!e.includes("\\");var to=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Es)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},Ji=new Set(hs),Pn=(e)=>Boolean(e&&"status"in e&&Ji.has(String(e.status))&&!("body"in e)),Ln=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Gn=(e)=>Boolean(e&&"written"in e&&e.written===!0),Dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Qi=new Set(is),Hn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Qi.has(String(e.kind))&&Number.isFinite(e.size)),$n=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Zi=new Set(["workspace","shells","knowledge","workflow-runs","ready","directory","session","connection","settings","opencode-plugin-options","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ea=(e)=>Object(e)===e?e:null,On=(e)=>String(e)===e&&e.length>0,ta=(e)=>{if(!On(e.id))return null;if(e.ok===!0){let t={channel:C,v:N,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&On(e.error))return{channel:C,v:N,type:"result",id:e.id,ok:!1,error:e.error,code:gs(On(e.code)?e.code:void 0)};return null},Xn=(e)=>{let t=ea(e);if(!t||t.channel!==C||t.v!==N)return null;if(t.type==="result")return ta(t);if(!Zi.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Os=(e,t,o,r)=>{let s={channel:C,v:N},a=(u)=>u!==void 0&&(!u.trim()||u.length>1024),c=()=>o("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(u)=>{if(a(u.sessionId))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(u.sessionId!==void 0&&!r())return c();return e({...s,type:"session-link",id:t(),payload:{...bt(u),sessionId:u.sessionId}})},sessionUnlink:({url:u,sessionId:l})=>{if(a(l))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!r())return c();let p=u.trim().slice(0,No);if(!p)return o("BAD_PATH","A link URL is required.");return e({...s,type:"session-unlink",id:t(),payload:{url:p,sessionId:l}})}}};var Vn=67108864,Rs=300000,Do=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),bs=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),xs=(e,t,o,r,s)=>{async function a(c){if(!to(c.path))return r();let u=c.responseType==="bytes",l=c.bytes!==void 0||u;if(l&&!s())return o("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(c.bytes!==void 0){if(!(c.bytes instanceof Uint8Array)||c.body!==void 0||c.method==="GET")return o("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(c.bytes.byteLength>Vn)return o("FILE_TOO_LARGE",`Bytes are over ${Vn}.`)}let p={channel:C,v:N,type:"service-request",id:t(),payload:c},_=await(l?e(p,Rs):e(p));if(u){if(bs(_))return _}else if(Do(_))return _;return o("HOST_REJECTED","Host service request result was empty.")}return a};var ks=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let o=String(t.mime),r=String(t.dataUrl),s=t.background===null?null:String(t.background);return o===t.mime&&o.length>0&&r===t.dataUrl&&r.startsWith("data:")&&(s===null||s===t.background)}if(t.kind==="symbol"){let o=String(t.symbol),r=t.color===null?null:String(t.color);return o===t.symbol&&o.length>0&&(r===null||r===t.color)}return!1};var Is=(e,t,o,r)=>{let s={channel:C,v:N},a=async(c)=>{if(c.kind!=="projects")o(c.projectId);let u=await e({...s,type:"workspace-read",id:t(),payload:c});if(!u||!("kind"in u)||!("state"in u)||u.kind!==c.kind)return r("Host did not return workspace data.");return u};return{listProjects:async()=>{let c=await a({kind:"projects"});if(c.kind!=="projects")return r("Expected projects.");return c},getProjectIcon:async(c)=>{o(c);let u=await e({...s,type:"project-icon",id:t(),payload:{projectId:c}});if(!ks(u))return r("Host did not return a project icon.");return u},listWorktrees:async(c)=>{let u=await a({kind:"worktrees",projectId:c});if(u.kind!=="worktrees")return r("Expected worktrees.");return u},listSessions:async(c)=>{let u=await a({kind:"sessions",projectId:c});if(u.kind!=="sessions")return r("Expected sessions.");return u}}};var Gt={channel:C,v:N},Fn=(e)=>Number.isSafeInteger(e)&&e>=0,Ms=(e)=>Array.isArray(e.plans)&&Array.isArray(e.todos)&&Fn(e.plansTotal)&&Fn(e.todosTotal)&&(e.complete===!0||e.complete===!1)&&["ready","loading","error"].includes(e.state),ys=({send:e,post:t,nextId:o,isDisposed:r,emit:s})=>{let a=new Map;return{calls:{listKnowledge:async(u,l)=>{be(u,Ot);let{plansOffset:p,todosOffset:_}=l??{};if([p,_].some((B)=>B!==void 0&&!Fn(B)))throw new g("HOST_REJECTED","Knowledge offsets must be non-negative safe integers.");let b=await e({...Gt,type:"knowledge-list",id:o(),payload:{projectId:u,plansOffset:p,todosOffset:_}});if(!b||!("kind"in b)||b.kind!=="knowledge"||b.projectId!==u||!Ms(b))throw new g("HOST_REJECTED","Host did not return project knowledge.");return b},onKnowledge:async(u,l)=>{be(u,Ot);let p=o(),_=()=>{if(!a.delete(p)||r())return;t({...Gt,type:"knowledge-unsubscribe",id:o(),payload:{subscriptionId:p}})};a.set(p,(b)=>{if(b?.kind==="knowledge"&&b.projectId===u&&Ms(b))l(b)});try{await e({...Gt,type:"knowledge-subscribe",id:o(),payload:{subscriptionId:p,projectId:u}})}catch(b){throw _(),b}return _},readKnowledgePlan:async(u,l)=>{be(u,Ot),be(l,Ot);let p=await e({...Gt,type:"knowledge-read-plan",id:o(),payload:{projectId:u,planId:l}});if(!p||!("id"in p)||p.id!==l||!("title"in p)||String(p.title)!==p.title||!("body"in p)||String(p.body)!==p.body)throw new g("HOST_REJECTED","Host did not return a project plan.");return{id:p.id,title:p.title,body:p.body}},openKnowledgePlan:async(u,l)=>{be(u,Ot),be(l,Ot),await e({...Gt,type:"knowledge-open-plan",id:o(),payload:{projectId:u,planId:l}})}},push:({payload:u})=>{let l=a.get(u.subscriptionId);if(l)s([l],u.snapshot)},dispose:()=>{for(let u of a.keys())t({...Gt,type:"knowledge-unsubscribe",id:o(),payload:{subscriptionId:u}});a.clear()}}};var Ho={channel:C,v:N},Cs=(e,t)=>Boolean(e&&"kind"in e&&e.kind==="workflow-runs"&&e.sessionId===t&&Array.isArray(e.runs)&&Number.isSafeInteger(e.runsTotal)&&e.runsTotal>=0&&(e.complete===!0||e.complete===!1)&&["loading","ready","error","unavailable"].includes(e.state)),Ns=({send:e,post:t,nextId:o,isDisposed:r,emit:s})=>{let a=new Map,c=(l)=>t({...Ho,type:"workflow-runs-unsubscribe",id:o(),payload:{subscriptionId:l}});return{calls:{listWorkflowRuns:async(l,p)=>{be(l,Qt);let{runsOffset:_}=p??{};if(_!==void 0&&(!Number.isSafeInteger(_)||_<0))throw new g("HOST_REJECTED","Workflow run offset must be a non-negative safe integer.");let b=await e({...Ho,type:"workflow-runs-list",id:o(),payload:{sessionId:l,runsOffset:_}});if(!Cs(b,l))throw new g("HOST_REJECTED","Host did not return workflow runs for that session.");return b},onWorkflowRuns:async(l,p)=>{be(l,Qt);let _=o(),b=()=>{if(a.delete(_)&&!r())c(_)};a.set(_,{sessionId:l,listener:p});try{await e({...Ho,type:"workflow-runs-subscribe",id:o(),payload:{subscriptionId:_,sessionId:l}})}catch(B){throw b(),B}return b},openWorkflowRun:async(l,p)=>{be(l,Qt),be(p,Qt),await e({...Ho,type:"workflow-run-open",id:o(),payload:{sessionId:l,runId:p}})}},push:({payload:l})=>{let p=a.get(l.subscriptionId);if(!p||!Cs(l.snapshot,p.sessionId))return;if(l.terminal===!0)a.delete(l.subscriptionId);s([p.listener],l.snapshot)},dispose:()=>{for(let l of a.keys())c(l);a.clear()}}};var ws=(e)=>{let t=ys(e),o=Ns(e);return{calls:{...t.calls,...o.calls},push:(r)=>{if(r.type==="knowledge")t.push(r);else o.push(r)},dispose:()=>{t.dispose(),o.dispose()}}};var xt=100,Us=20,vs=128,Ps=1024;var oa=(e)=>e==="any"||e==="me"||e==="created",na=(e)=>e==="all"||e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",Wn=(e,t,o)=>{let r=e.trim();if(!r||r.length>t)throw new g("HOST_REJECTED",`${o} must contain 1 to ${t} characters.`);return r},Bn=(e,t,o)=>e===void 0?void 0:Wn(e,t,o),ra=(e)=>{let t={},o=Bn(e.query,yn,"Query");if(o!==void 0)t.query=o;let r=Bn(e.cursor,Go,"Cursor");if(r!==void 0)t.cursor=r;let s=Bn(e.state,eo,"State filter");if(s!==void 0)t.state=s;if(e.people!==void 0){if(!oa(e.people))throw new g("HOST_REJECTED",`Unknown people filter: ${String(e.people)}`);t.people=e.people}if(e.priority!==void 0){if(!na(e.priority))throw new g("HOST_REJECTED",`Unknown priority filter: ${String(e.priority)}`);t.priority=e.priority}if(e.containerId===null)t.containerId=null;else if(e.containerId!==void 0)t.containerId=Wn(e.containerId,Lo,"Container id");return t},sa=(e)=>e==="triage"||e==="backlog"||e==="todo"||e==="in-progress"||e==="done"||e==="canceled",ia=(e)=>e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",aa=(e)=>e==="project"||e==="board"||e==="sprint",ze=(e,t)=>String(e)===e&&e.length>=1&&e.length<=t,oo=(e,t)=>String(e)===e&&e.length<=t,Et=(e,t)=>e===null||e===void 0||oo(e,t),ca=(e)=>ze(e,2048)&&/^https?:\/\//i.test(e)&&URL.canParse(e),Ls=(e)=>Object(e)===e&&!Array.isArray(e)&&Et(e.name,256)&&Et(e.avatarUrl,2048),la=(e)=>Object(e)===e&&!Array.isArray(e)&&(e.id===null||ze(e.id,1024))&&oo(e.name,256)&&(e.category===null||sa(e.category)),da=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.id,1024)&&ze(e.name,256)&&Et(e.color,32),ua=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.id,1024)&&ze(e.label,vs)&&oo(e.value,Ps),pa=(e)=>Object(e)===e&&!Array.isArray(e)&&Number.isInteger(e.total)&&e.total>=0&&Number.isInteger(e.done)&&e.done>=0&&(e.more===!0||e.more===!1),_a=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.id,1024)&&Et(e.key,64)&&ze(e.name,256),Ea=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.id,1024)&&Et(e.key,64)&&ze(e.name,256)&&(e.kind===void 0||aa(e.kind))&&(e.parent===void 0||e.parent===null||_a(e.parent)),$o=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.provider,256)&&ze(e.id,1024)&&ze(e.identifier,128)&&oo(e.title,4096)&&ca(e.url)&&(e.state===null||la(e.state))&&(e.priority===void 0||e.priority===null||ia(e.priority))&&(e.labels===void 0||Array.isArray(e.labels)&&e.labels.length<=xt&&e.labels.every(da))&&(e.fields===void 0||Array.isArray(e.fields)&&e.fields.length<=Us&&e.fields.every(ua))&&(e.assignee===void 0||e.assignee===null||Ls(e.assignee))&&(e.container===void 0||e.container===null||Ea(e.container))&&(e.progress===void 0||e.progress===null||pa(e.progress))&&Et(e.updatedAt,64)&&(e.parent===void 0||e.parent===null||$o(e.parent)),fa=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.id,1024)&&oo(e.body,65536)&&Et(e.createdAt,64)&&(e.author===null||Ls(e.author)),Sa=(e)=>$o(e)&&Et(e.description,262144)&&(e.comments===void 0||Array.isArray(e.comments)&&e.comments.length<=xt&&e.comments.every(fa))&&(e.children===void 0||Array.isArray(e.children)&&e.children.length<=xt&&e.children.every($o))&&(e.childrenMore===void 0||e.childrenMore===!0||e.childrenMore===!1),Ta=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&Array.isArray(e.items)&&e.items.length<=xt&&e.items.every($o)&&Et(e.cursor,Go)&&(e.hasMore===!0||e.hasMore===!1)},ha=(e)=>{if(Object(e)!==e||Array.isArray(e))return!1;if(e.connected===!1)return!0;return e.connected===!0&&(e.item===null||Sa(e.item))},ma=(e)=>Object(e)===e&&!Array.isArray(e)&&ze(e.name,256)&&Array.isArray(e.stateFilters)&&e.stateFilters.length<=eo&&e.stateFilters.every((t)=>ze(t,eo))&&(e.people===!0||e.people===!1)&&(e.priority===!0||e.priority===!1),Gs=(e,t)=>{if(!e||!("op"in e)||!("result"in e)||t!==void 0&&e.op!==t)return!1;if(e.op==="list")return Ta(e.result);if(e.op==="get")return ha(e.result);if(e.op==="filters")return ma(e.result);return!1},Kn=({envelope:e,nextId:t,send:o})=>{let r=async(s)=>{let a=await o({...e,type:"tracker",id:t(),payload:s});if(!Gs(a,s.op))throw new g("HOST_REJECTED","Host did not return tracker data.");return a};return{list:async(s={})=>{let a=await r({op:"list",options:ra(s)});if(a.op!=="list")throw new g("HOST_REJECTED","Host did not return tracker items.");return a.result},get:async(s)=>{let a=await r({op:"get",id:Wn(s,Lo,"Item id")});if(a.op!=="get")throw new g("HOST_REJECTED","Host did not return the tracker item.");return a.result},filters:async()=>{let s=await r({op:"filters"});if(s.op!=="filters")throw new g("HOST_REJECTED","Host did not return tracker filters.");return s.result}}};var ga=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Aa=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",Ds=()=>Promise.reject(new g("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Xo=()=>Promise.reject(new g("BAD_PATH",`File path must be 1 to ${wo} characters without NUL or backslash.`)),Vo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new g("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},L=(e)=>(e.value+=1,`oc-${e.value}`),jn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new g("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((n)=>n===t.parent),r=e.requestTimeoutMs??kn,s=e.trackerTimeoutMs??Cn,a=new Set,c=new Set,u=new Set,l=new Set,p=new Set,_=new Set,b=new Set,B=new Set,T=new Set,X=new Set,K=new Set,z=new Set,f=[],J=null,le=null,re=new Set,M=new Set,q=null,oe=null,Se=!1,Q=new Map,Z=new Map,Be=new Map,Y=!1,R={value:0},A=null,ke=null,Ee=!1,De=!1,Te=null,qe=(n)=>{if(!n)return null;return{sessionId:n.id,phase:n.busy?"started":"completed"}},me=(n)=>{t.parent.postMessage(n,"*")},at=()=>{if(Y||t.parent===t||z.size===0||A?.features?.lateGenerateResults!==!0)return;me({channel:C,v:N,type:"generate-late-listen"})},D=(n,i)=>{for(let k of n)try{k(i)}catch(x){console.error(x)}},et=(n)=>{if(!(n instanceof MessageEvent))return;if(!o(n.source))return;let i=Xn(n.data);if(!i)return;if(i.type==="workspace"){let x=Z.get(i.payload.subscriptionId);if(x)D([x],i.payload.snapshot);return}if(i.type==="shells"){let x=Be.get(i.payload.subscriptionId);if(x)D([x],i.payload.snapshot);return}if(i.type==="knowledge"||i.type==="workflow-runs")return fe.push(i);if(i.type==="opencode-plugin-options")return Ie.push(i);if(i.type==="microphone-audio"||i.type==="microphone-ended"){de.handleMessage(i);return}if(i.type==="ready"){if(A=i.payload,ke=qe(i.payload.session),H.onReady(i.payload.features?.pageDirtyGuard===!0),D(a,i.payload),D(c,i.payload.directory),D(u,i.payload.session),ke)D(l,ke);if(D(p,i.payload.connection),D(_,i.payload.settings),D(b,i.payload.item),i.payload.block)D(B,i.payload.block);at();return}if(i.type==="service-event"){D(T,i.payload);return}if(i.type==="generate-late"){if(z.size===0)f.push(i.payload);else D(z,i.payload);return}if(i.type==="directory"){if(A)A={...A,directory:i.payload.directory};D(c,i.payload.directory);return}if(i.type==="session"){if(A)A={...A,session:i.payload.session};if(!i.payload.session)ke=null;else if(ke?.sessionId!==i.payload.session.id)ke=qe(i.payload.session);D(u,i.payload.session);return}if(i.type==="session-lifecycle"){ke=i.payload,D(l,i.payload);return}if(i.type==="connection"){if(A)A={...A,connection:i.payload.connection};D(p,i.payload.connection);return}if(i.type==="settings"){if(A)A={...A,settings:i.payload.settings};D(_,i.payload.settings);return}if(i.type==="item"){if(A)A={...A,item:i.payload.item};D(b,i.payload.item);let x=n.ports[0];x?.postMessage(null),x?.close();return}if(i.type==="status-control-event"){D(X,i.payload);return}if(i.type==="popover-closed"){D(K,i.payload);return}if(i.type==="action"){let x=(ae)=>{if(!Y)me({channel:C,v:N,type:"action-result",id:i.id,payload:ae})},ue=le;if(!ue){x({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ue(i.payload)).then(()=>x({ok:!0}),(ae)=>{let ce=(ae instanceof Error?ae.message:String(ae)).trim();x({ok:!1,error:(ce||"Action failed.").slice(0,Zt)})});return}if(i.type==="file-open"){let x=i.payload;if(oe&&Pr(oe,x))return;oe=x,D(re,i.payload);return}if(i.type==="file-saved"){D(M,i.payload.version);return}if(i.type==="file-snapshot"){let x=(ce)=>{if(!Y)me({channel:C,v:N,type:"file-snapshot-result",id:i.id,payload:ce})},ue=(ce)=>x({error:(ce.trim()||"Could not read the edited file.").slice(0,Zt)}),ae=q;if(!ae){ue("This extension does not edit files.");return}Promise.resolve().then(()=>ae(i.payload.purpose)).then((ce)=>{if(un(ce)>xo){ue(`The file is over ${xo} ${"bytes"in ce?"bytes":"characters"}.`);return}if(ce.version.length>ko){ue(`The snapshot version is over ${ko} characters.`);return}x({snapshot:"bytes"in ce?{bytes:ce.bytes,version:ce.version}:{content:ce.content,version:ce.version}})},(ce)=>ue(ce instanceof Error?ce.message:String(ce)));return}if(i.type==="resolve"){let x=(ae)=>{me({channel:C,v:N,type:"resolve-result",id:i.id,payload:ae})},ue=J;if(!ue){x({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ue(i.payload)).then((ae)=>x({item:ae?bt(ae):null}),(ae)=>{let ce=(ae instanceof Error?ae.message:String(ae)).trim();x({error:(ce||"Command failed.").slice(0,Zt)})});return}let k=Q.get(i.id);if(!k)return;if(clearTimeout(k.timer),Q.delete(i.id),i.ok){k.resolve(i.payload);return}k.reject(new g(i.code,i.error))},ee=(n,i=r)=>{if(Y||t.parent===t)return Promise.reject(new g("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((k,x)=>{let ue=setTimeout(()=>{Q.delete(n.id),x(new g("HOST_TIMEOUT","Host did not answer in time."))},i);Q.set(n.id,{resolve:k,reject:x,timer:ue}),me(n)})},ne=(n)=>ee(n).then(()=>{return}),S={channel:C,v:N},v=(n)=>{if(!Y&&t.parent!==t)me(n)},H=rs({envelope:S,canPost:()=>!Y&&t.parent!==t,hasReady:()=>A!==null,isSupported:()=>A?.features?.pageDirtyGuard===!0,post:v}),ve=()=>v({...S,type:"file-save"}),de=xr({isEnabled:()=>A?.features?.microphone===!0,envelope:S,nextId:()=>L(R),send:ee,postClose:()=>{if(!Y&&t.parent!==t)me({...S,type:"microphone-close",id:L(R)})}}),ge=(n)=>{if(!ga(n)||!Aa(n))return;n.preventDefault(),ve()},ie=Qr(()=>A,(n)=>{F(n,"escape").catch(()=>{return})}),ye=()=>{let n=A?.surface==="popover"?A.popover:void 0;if(!n)return;let i=Ee||De;if(Te===i)return;Te=i,Ae(n.id,i).catch(()=>{return})},Re=()=>{if(A?.surface!=="popover"||Ee)return;Ee=!0,ye()},He=(n)=>{if(A?.surface!=="popover"||n.relatedTarget!==null||!Ee)return;Ee=!1,ye()},Ye=()=>{if(A?.surface!=="popover"||De)return;De=!0,ye()},tt=()=>{if(A?.surface!=="popover"||!De)return;De=!1,ye()},We=async(n,i)=>{if(n.kind!=="projects")be(n.projectId);let k=L(R);Z.set(k,i);try{await ne({...S,type:"workspace-subscribe",id:L(R),payload:{subscriptionId:k,query:n}})}catch(x){if(Z.delete(k),!Y)me({...S,type:"workspace-unsubscribe",id:L(R),payload:{subscriptionId:k}});throw x}return()=>{if(!Z.delete(k)||Y)return;me({...S,type:"workspace-unsubscribe",id:L(R),payload:{subscriptionId:k}})}},$e=async(n,i)=>{if(n.kind==="session")be(n.sessionId);if(n.kind==="project")be(n.projectId);let k=L(R);Be.set(k,i);try{await ne({...S,type:"shells-subscribe",id:L(R),payload:{subscriptionId:k,scope:n}})}catch(x){if(Be.delete(k),!Y)me({...S,type:"shells-unsubscribe",id:L(R),payload:{subscriptionId:k}});throw x}return()=>{if(!Be.delete(k)||Y)return;me({...S,type:"shells-unsubscribe",id:L(R),payload:{subscriptionId:k}})}},V=async(n)=>{if("key"in n&&(n.key.length===0||n.key.length>cn))throw new g("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(n.op==="set"&&!Pt(n.value))throw new g("HOST_REJECTED","Storage values must be JSON.");if(n.op==="set"&&new TextEncoder().encode(JSON.stringify(n.value)).length>ln)throw new g("HOST_REJECTED","Storage value exceeds 64 KiB.");if(n.scope==="device"&&A?.features?.deviceStorage!==!0)throw new g("UNSUPPORTED","This host does not support device storage.");let i=await ee({...S,type:"storage",id:L(R),payload:n});if(!i||!("storage"in i)||i.op!==n.op)throw new g("HOST_REJECTED","Host did not return storage data.");return i},F=(n,i)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===n)&&gn(A)!==n?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):ne({...S,type:"popover-close",id:L(R),payload:i?{id:n,reason:i}:{id:n}}),Ae=(n,i)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===n)?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):ne({...S,type:"popover-anchor",id:L(R),payload:{id:n,active:i}}),fe=ws({send:ee,post:me,emit:D,nextId:()=>L(R),isDisposed:()=>Y}),Ie=jr({send:ee,emit:D,nextId:()=>L(R),refuse:(n,i)=>Promise.reject(new g(n,i)),hostSupportsOptions:()=>A?.features?.opencodePluginOptions===!0});return t.addEventListener("message",et),me({...S,type:"hello"}),t.addEventListener("keydown",ie,!0),t.addEventListener("pointerover",Re),t.addEventListener("pointermove",Re),t.addEventListener("pointerout",He),t.addEventListener("focus",Ye),t.addEventListener("blur",tt),{onAction:(n)=>(le=n,()=>{if(le===n)le=null}),...Is(ee,()=>L(R),be,(n)=>Promise.reject(new g("HOST_REJECTED",n))),onProjects:(n)=>We({kind:"projects"},(i)=>{if(i.kind==="projects")n(i)}),onWorktrees:(n,i)=>We({kind:"worktrees",projectId:n},(k)=>{if(k.kind==="worktrees")i(k)}),onSessions:(n,i)=>We({kind:"sessions",projectId:n},(k)=>{if(k.kind==="sessions")i(k)}),onRunningShells:(n,i)=>$e(n,i),...fe.calls,readShellOutput:async(n,i)=>{be(n,Oo);let k=i?.cursor;if(k!==void 0&&(!Number.isInteger(k)||k<0))throw new g("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let x=i?.tailBytes;if(x!==void 0&&(!Number.isInteger(x)||x<1||x>Ro))throw new g("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ro}.`);let ae=await ee({...S,type:"shell-output",id:L(R),payload:{shellId:n,cursor:k,tailBytes:x}});if(!ae||typeof ae.output!=="string"||!Number.isFinite(ae.cursor))throw new g("HOST_REJECTED","Host did not return shell output.");return ae},stopShell:async(n)=>{if(be(n,Oo),(await ee({...S,type:"shell-stop",id:L(R),payload:{shellId:n}}))?.stopped!==!0)throw new g("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(n,i)=>{be(n),await ne({...S,type:"open-session",id:L(R),payload:{sessionId:n,messageId:i?.messageId}})},storage:{get:async(n,i)=>{let k=Vo(i),x={op:"get",key:n};if(k)x.scope=k;let ue=await V(x);return ue.op==="get"&&ue.found?ue.value:void 0},set:async(n,i,k)=>{let x=Vo(k),ue={op:"set",key:n,value:i};if(x)ue.scope=x;await V(ue)},delete:async(n,i)=>{let k=Vo(i),x={op:"delete",key:n};if(k)x.scope=k;await V(x)},keys:async(n)=>{let i=Vo(n),k={op:"keys"};if(i)k.scope=i;let x=await V(k);if(x.op!=="keys")throw new g("HOST_REJECTED","Expected storage keys.");return x.keys}},...zr(a,()=>A),onDirectory:(n)=>{if(c.add(n),A)n(A.directory);return()=>{c.delete(n)}},onSession:(n)=>{if(u.add(n),A)n(A.session);return()=>{u.delete(n)}},onSessionLifecycle:(n)=>{if(l.add(n),ke)n(ke);return()=>{l.delete(n)}},onConnection:(n)=>{if(p.add(n),A)n(A.connection);return()=>{p.delete(n)}},onSettings:(n)=>{if(_.add(n),A)n(A.settings);return()=>{_.delete(n)}},onItem:(n)=>{if(b.add(n),A)n(A.item);return()=>{b.delete(n)}},onBlock:(n)=>{if(B.add(n),A?.block)n(A.block);return()=>{B.delete(n)}},onServiceEvent:(n)=>(T.add(n),()=>{T.delete(n)}),onStatusControl:(n)=>(X.add(n),()=>{X.delete(n)}),onPopoverClosed:(n)=>(K.add(n),()=>{K.delete(n)}),setStatusControls:(n)=>{if(A?.features?.statusControls!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support status controls."));if(!Cr(n))return Promise.reject(new g("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ne({...S,type:"status-controls",id:L(R),payload:{controls:n}})},openPopover:(n)=>{if(A?.features?.popovers!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support popovers."));if(!mn(n))return Promise.reject(new g("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ne({...S,type:"popover-open",id:L(R),payload:n})},closePopover:F,setPopoverAnchorActive:Ae,onResolve:(n)=>(J=n,()=>{if(J===n)J=null}),toast:(n)=>{let i=n.message.trim();if(!i||i.length>yo)return Promise.reject(new g("HOST_REJECTED",`Toast message must contain 1 to ${yo} characters.`));if(n.copy&&n.copy!==!0&&(!n.copy.text.length||n.copy.text.length>Co))return Promise.reject(new g("HOST_REJECTED",`Toast copy text must contain 1 to ${Co} characters.`));return ne({channel:C,v:N,type:"toast",id:L(R),payload:{...n,message:i}})},openUrl:(n)=>ne({channel:C,v:N,type:"open-url",id:L(R),payload:{url:n}}),...ts(ne,()=>L(R),(n)=>Promise.reject(new g("HOST_REJECTED",n))),answerBlock:(n)=>ne({channel:C,v:N,type:"block-answer",id:L(R),payload:{text:n.trim().slice(0,Rn)}}),writeClipboard:(n)=>ne({channel:C,v:N,type:"clipboard-write",id:L(R),payload:{text:n}}),compose:(n)=>ne({channel:C,v:N,type:"compose",id:L(R),payload:n}),attach:(n)=>ne({channel:C,v:N,type:"attach",id:L(R),payload:bt(n)}),startSession:async(n)=>{if(n.projectId!==void 0)be(n.projectId);let i=n.worktree;if(i&&i!==!0)if(i.kind==="existing")be(i.directory);else{if(i.name!==void 0)be(i.name,200);if(i.baseBranch!==void 0)be(i.baseBranch,200)}let k=await ee({channel:C,v:N,type:"start-session",id:L(R),payload:Nn(n)},e.requestTimeoutMs??180000);if(!bn(k))throw new g("HOST_REJECTED","Host did not return a session.");return k},prompt:(n)=>ee({channel:C,v:N,type:"prompt",id:L(R),payload:wn(n)}).then((i)=>{if(!xn(i))throw new g("HOST_REJECTED","Host did not return a prompt result.");return i}),...Os(ne,()=>L(R),(n,i)=>Promise.reject(new g(n,i)),()=>A?.features?.sessionLinks===!0),...$r(ee,()=>L(R),(n,i)=>Promise.reject(new g(n,i)),()=>A?.features?.modelPicker===!0),...Vr(ee,()=>L(R),(n,i)=>Promise.reject(new g(n,i)),()=>A?.features?.notify===!0),...wr(ne,()=>L(R),(n,i)=>Promise.reject(new g(n,i)),()=>A?.features?.statusSummary===!0?A.statusScope:void 0),...Ie.calls,close:()=>ne({channel:C,v:N,type:"close",id:L(R)}),oauthStart:()=>ne({channel:C,v:N,type:"oauth-start",id:L(R)}),oauthDisconnect:()=>ne({channel:C,v:N,type:"oauth-disconnect",id:L(R)}),request:(n)=>(to(n.path)?ee({channel:C,v:N,type:"request",id:L(R),payload:n}):Ds()).then((i)=>{if(!Do(i))throw new g("HOST_REJECTED","Host request result was empty.");return i}),serviceRequest:xs(ee,()=>L(R),(n,i)=>Promise.reject(new g(n,i)),Ds,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>ee({channel:C,v:N,type:"service-status",id:L(R)}).then((n)=>{if(!Pn(n))throw new g("HOST_REJECTED","Host did not return service status.");return n}),tracker:Kn({envelope:S,nextId:()=>L(R),send:(n)=>ee(n,s)}),readFile:(n)=>(Lt(n)?ee({channel:C,v:N,type:"file-read",id:L(R),payload:{path:n}}):Xo()).then((i)=>{if(!Ln(i))throw new g("HOST_REJECTED","Host did not return file content.");return i}),writeFile:(n,i)=>{if(!Lt(n))return Xo();if(i.length>Uo)return Promise.reject(new g("FILE_TOO_LARGE",`Content is over ${Uo} characters.`));return ee({channel:C,v:N,type:"file-write",id:L(R),payload:{path:n,content:i}}).then((k)=>{if(!Gn(k))throw new g("HOST_REJECTED","Host did not confirm the write.");return k})},listDir:(n)=>(Lt(n)?ee({channel:C,v:N,type:"file-list",id:L(R),payload:{path:n}}):Xo()).then((i)=>{if(!Dn(i))throw new g("HOST_REJECTED","Host did not return directory entries.");return i}),stat:(n)=>(Lt(n)?ee({channel:C,v:N,type:"file-stat",id:L(R),payload:{path:n}}):Xo()).then((i)=>{if(!Hn(i))throw new g("HOST_REJECTED","Host did not return file status.");return i}),generate:(n)=>{let i=n.prompt.trim(),k=n.system?.trim();if(i.length===0||i.length>vo)return Promise.reject(new g("HOST_REJECTED",`Prompt must be 1 to ${vo} characters.`));if(k!==void 0&&(k.length===0||k.length>Po))return Promise.reject(new g("HOST_REJECTED",`System prompt must be 1 to ${Po} characters.`));let x=n.maxOutputTokens===void 0?void 0:Math.min(In,Math.max(1,Math.floor(n.maxOutputTokens)));if(x!==void 0&&!Number.isFinite(x))return Promise.reject(new g("HOST_REJECTED","maxOutputTokens must be a number."));let ue={prompt:i};if(k!==void 0)ue.system=k;if(x!==void 0)ue.maxOutputTokens=x;return ee({channel:C,v:N,type:"generate",id:L(R),payload:ue},e.requestTimeoutMs??Mn).then((ae)=>{if(!$n(ae))throw new g("HOST_REJECTED","Host did not return generated text.");return ae})},onLateGenerateResult:(n)=>{z.add(n);for(let i of f.splice(0))D([n],i);return at(),()=>{z.delete(n)}},openMicrophone:de.open,setBadge:(n)=>ne({channel:C,v:N,type:"badge",id:L(R),payload:{count:Un(n)}}),setHeight:(n)=>ne({channel:C,v:N,type:"resize",id:L(R),payload:{height:vn(n)}}),onFileOpen:(n)=>{if(re.add(n),!Se)Se=!0,t.addEventListener("keydown",ge,!0);if(oe)n(oe);return()=>{re.delete(n)}},onFileSnapshot:(n)=>(q=n,()=>{if(q===n)q=null}),onFileSaved:(n)=>(M.add(n),()=>{M.delete(n)}),reportFileChange:(n)=>v({...S,type:"file-change",payload:{dirty:n.dirty,edited:n.edited}}),requestFileSave:ve,reportFileUnsupported:()=>v({...S,type:"file-unsupported"}),reportPageDirty:H.report,dispose:()=>{H.dispose();for(let n of Z.keys())me({...S,type:"workspace-unsubscribe",id:L(R),payload:{subscriptionId:n}});Z.clear();for(let n of Be.keys())me({...S,type:"shells-unsubscribe",id:L(R),payload:{subscriptionId:n}});if(Be.clear(),fe.dispose(),Ie.dispose(),de.release(),Y=!0,J=null,le=null,q=null,re.clear(),M.clear(),Se)t.removeEventListener("keydown",ge,!0);t.removeEventListener("message",et),t.removeEventListener("keydown",ie,!0),t.removeEventListener("pointerover",Re),t.removeEventListener("pointermove",Re),t.removeEventListener("pointerout",He),t.removeEventListener("focus",Ye),t.removeEventListener("blur",tt);for(let n of Q.values())clearTimeout(n.timer),n.reject(new g("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),a.clear(),c.clear(),u.clear(),l.clear(),p.clear(),_.clear(),b.clear(),B.clear(),T.clear(),X.clear(),K.clear(),z.clear(),f.length=0}}};var Hs=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var rd=new Set(Hs);var $s=["none","agent","user"];var cd=new Set($s);var Oa=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ra=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Xs=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,r]of Oa)t.style.setProperty(o,e.tokens[r]);for(let[o,r,s]of Ra){let a=e.tokens[s]??"";t.style.setProperty(o,a),t.style.setProperty(r,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},zn=(e,t)=>{if(Xs(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var ba={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg",primary:"primary","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Ue=(e,t)=>`var(--${e}, var(--oc-${ba[e]}, ${t}))`,kt=Ue("surface-background","transparent"),no=Ue("surface-elevated","transparent"),Zn=Ue("surface-elevated-foreground","inherit"),W=Ue("surface-foreground","inherit"),he=Ue("surface-muted-foreground","gray"),Fo=Ue("interactive-border","currentColor"),Vs=Ue("interactive-hover","transparent"),qn=Ue("interactive-selection","transparent"),Yn=Ue("interactive-selection-foreground","inherit"),Wo=Ue("primary","currentColor"),Fs=Ue("primary-text","inherit"),ro=Ue("error-text","inherit"),xa=Ue("font-sans","inherit"),Jn=Ue("font-mono","monospace"),ao=Ue("radius","9px"),ft=`calc(${ao} - 2px)`,Bs=`calc(${ao} - 4px)`,Ws=(e)=>`calc(${ao} * ${e} / 9)`,io=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}, ${o})`,se=(e,t,o)=>io(e,`${t}%`,o),so="var(--oc-sdk-ink)",Ht=Ue("status-error","red"),Qn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e};`,Ks=`outline: 1.5px solid ${se(W,60)}; outline-offset: -1.5px;`,Dt="border-color: transparent; box-shadow: none;",js=(e)=>`color(from ${Ht} xyz-d65 calc(clamp(0, (${e}) * 99999, 1) * 0.9505) clamp(0, (${e}) * 99999, 1) calc(clamp(0, (${e}) * 99999, 1) * 1.089))`,ka=`
:where(:root) { accent-color: ${W}; caret-color: ${Wo}; }
:root {
  --oc-sdk-ink: ${kt};
  --oc-sdk-danger-ink: ${kt};
  --oc-sdk-danger-away: ${Ht};
  --oc-sdk-edge: ${se(W,8)};
  --oc-sdk-field-bg: ${no};
  --oc-sdk-raised-bg: ${kt};
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.07);
  --oc-sdk-trigger: 6%;
  --oc-sdk-trigger-hover: 9%;
  --oc-sdk-trigger-open: 11%;
  --oc-sdk-float-surface: ${kt};
  --oc-sdk-float-fg: ${W};
  --oc-sdk-float-muted: ${se(W,25,he)};
  --oc-sdk-float-opacity: 86%;
  --oc-sdk-float-filter: blur(22px) brightness(1.15) saturate(1.2);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.09);
  --oc-sdk-float: 0 2px 6px -2px rgb(0 0 0 / 0.07), 0 16px 36px -10px rgb(0 0 0 / 0.16);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${se(W,8)};
  --oc-sdk-field-bg: ${se(kt,50,no)};
  --oc-sdk-raised-bg: ${no};
  --oc-sdk-raised-lift: 0 1px 2px 0 rgb(0 0 0 / 0.2);
  --oc-sdk-trigger: 7%;
  --oc-sdk-trigger-hover: 10%;
  --oc-sdk-trigger-open: 12%;
  --oc-sdk-float-surface: ${no};
  --oc-sdk-float-fg: ${Zn};
  --oc-sdk-float-muted: ${se(Zn,25,he)};
  --oc-sdk-float-opacity: 78%;
  --oc-sdk-float-filter: blur(26px) brightness(0.56) saturate(1.65);
  --oc-sdk-float-edge: rgb(255 255 255 / 0.07);
  --oc-sdk-float: 0 2px 6px 0 rgb(0 0 0 / 0.18), 0 18px 44px -10px rgb(0 0 0 / 0.5);
}
@supports (color: rgb(from red r g b / 1)) {
  :root { --oc-sdk-ink: rgb(from ${kt} r g b / 1); --oc-sdk-float-surface: rgb(from ${kt} r g b / 1); }
  :root[data-oc-theme="dark"] { --oc-sdk-float-surface: rgb(from ${no} r g b / 1); }
}
@supports (color: color(from red xyz-d65 calc(x * 1) y z)) {
  :root { --oc-sdk-danger-ink: ${js("0.179 - y")}; --oc-sdk-danger-away: ${js("y - 0.179")}; }
}`,Bo=(e)=>{let t=Ue(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Ue(`${e}-text`,"inherit")}; }`},E=(e)=>`calc(${e}rem / 14)`,Ia=`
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
`,zs=`${ka}
.oc-sdk { color: ${W}; font-family: ${xa}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { background-image: none; ${Ks} }
.oc-sdk-mono { font-family: ${Jn}; }
.oc-sdk-muted { color: ${he}; }
${Bo("success")}${Bo("warning")}${Bo("error")}${Bo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Wo}; --oc-sdk-tone-text: ${Fs}; }

.oc-sdk-btn { border-radius: ${ft}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Bs}; }
.oc-sdk-btn[data-variant="default"] { color: ${so}; background: ${W}; ${Dt} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${se(W,90,so)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${se(W,83,so)}; }
.oc-sdk-btn[data-variant="secondary"], .oc-sdk-btn[data-variant="outline"] { background: ${se(W,7)}; color: ${W}; ${Dt} }
.oc-sdk-btn[data-variant="outline"] { border-top-color: ${se(W,4)}; }
.oc-sdk-btn[data-variant="secondary"]:hover, .oc-sdk-btn[data-variant="outline"]:hover { background: ${se(W,11)}; }
.oc-sdk-btn[data-variant="secondary"]:active, .oc-sdk-btn[data-variant="outline"]:active, .oc-sdk-btn[data-variant="secondary"][aria-expanded="true"], .oc-sdk-btn[data-variant="outline"][aria-expanded="true"] { background: ${se(W,15)}; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; color: ${he}; }
.oc-sdk-btn[data-variant="ghost"]:hover, .oc-sdk-btn[data-variant="ghost"]:active, .oc-sdk-btn[data-variant="ghost"]:focus-visible, .oc-sdk-btn[data-variant="ghost"][aria-expanded="true"] { background: transparent; color: ${W}; }
.oc-sdk-btn[data-variant="destructive"] { background: transparent; color: ${ro}; ${Dt} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: transparent; color: ${se(ro,78,W)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: transparent; color: ${se(ro,65,W)}; }
.oc-sdk-btn[data-variant="destructive-confirm"] { color: var(--oc-sdk-danger-ink); background: ${Ht}; ${Dt} }
.oc-sdk-btn[data-variant="destructive-confirm"]:hover { background: ${se(Ht,90,"var(--oc-sdk-danger-away)")}; }
.oc-sdk-btn[data-variant="destructive-confirm"]:active { background: ${se(Ht,80,"var(--oc-sdk-danger-away)")}; }
.oc-sdk-btn[data-variant="default"]:focus-visible, .oc-sdk-btn[data-variant="destructive-confirm"]:focus-visible { outline-offset: 1.5px; }

.oc-sdk-field-note { color: ${he}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${ro}; }
.oc-sdk-input { border-radius: ${ft}; background: var(--oc-sdk-field-bg); color: ${Zn}; caret-color: ${Wo}; ${Qn(se(W,16))} }
.oc-sdk-input::placeholder { color: ${he}; }
.oc-sdk-input:hover:not(:focus) { background-image: none; }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Qn(se(W,45),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Qn(Ht,"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Jn}; }

.oc-sdk-search-icon, .oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${he}; }
.oc-sdk-search-clear { border-radius: ${Bs}; color: ${he}; transition: color 150ms ease-out; }
.oc-sdk-search-clear:hover { background: transparent; color: ${W}; }

.oc-sdk-trigger { border-radius: ${ft}; background: ${io(W,"var(--oc-sdk-trigger)")}; color: ${W}; ${Dt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background: ${io(W,"var(--oc-sdk-trigger-hover)")}; }
.oc-sdk-trigger[aria-expanded="true"] { background: ${io(W,"var(--oc-sdk-trigger-open)")}; }
.oc-sdk-trigger-value[data-empty="true"] { color: ${he}; }
.oc-sdk-trigger-chevron { color: ${he}; }
.oc-sdk-popup { --surface-foreground: var(--oc-sdk-float-fg); --surface-muted-foreground: var(--oc-sdk-float-muted); border-color: var(--oc-sdk-float-edge); border-radius: ${Ws(12)}; background: ${io("var(--oc-sdk-float-surface)","var(--oc-sdk-float-opacity)")}; -webkit-backdrop-filter: var(--oc-sdk-float-filter); backdrop-filter: var(--oc-sdk-float-filter); color: var(--oc-sdk-float-fg); box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: ${ft}; }
.oc-sdk-option[data-active="true"], .oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${Vs}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${qn}; color: ${Yn}; }
.oc-sdk-option-check { color: ${W}; }
.oc-sdk-option[data-destructive="true"] { color: ${ro}; }
.oc-sdk-option-hint { color: ${he}; }
.oc-sdk-popup-empty { color: ${he}; }

.oc-sdk-check-box { border-color: ${se(W,40,Fo)}; border-radius: ${Ws(4)}; color: ${so}; transition: background 150ms ease-out, border-color 150ms ease-out; }
.oc-sdk-check:hover .oc-sdk-check-box { border-color: ${se(W,65,Fo)}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { background: ${W}; border-color: transparent; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${se(W,16)}; transition: background 150ms ease-out; }
.oc-sdk-check:hover .oc-sdk-check-thumb { background: ${se(W,22)}; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${he}; transition: transform 160ms ease-out, background 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${W}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { background: ${so}; transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
button.oc-sdk-check:focus-visible { box-shadow: none; outline: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { background-image: none; outline: 1.5px solid ${se(W,60)}; outline-offset: 1.5px; }
.oc-sdk-check-desc { color: ${he}; }

.oc-sdk-tabs { border-radius: ${ao}; }
.oc-sdk-tabs[data-track="true"] { background: ${se(W,4)}; box-shadow: none; }
.oc-sdk-tab { border-radius: ${ft}; color: ${he}; transition: color 150ms ease-out; }
.oc-sdk-tab:hover { color: ${W}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Yn}; background: ${qn}; border-color: transparent; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${W}; background: var(--oc-sdk-raised-bg); border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift); }
.oc-sdk-tabs-indicator { border-radius: ${ft}; background: var(--oc-sdk-raised-bg); border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift); transition: transform 160ms ease-out, width 160ms ease-out; }
.oc-sdk-tabs[data-track="true"] > .oc-sdk-tabs-indicator:not([hidden]) ~ .oc-sdk-tab[aria-selected="true"] { background: transparent; ${Dt} }
.oc-sdk-tab-count { color: ${he}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${se(W,6)}; color: ${he}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${se("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: ${ft}; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Vs}; }
.oc-sdk-row[aria-selected="true"] { background: ${qn}; color: ${Yn}; }
.oc-sdk-list { border-radius: ${ft}; }
.oc-sdk-list:focus-visible:not(:has(> [data-active="true"])), .oc-sdk-list:focus-visible > .oc-sdk-row[data-active="true"] { ${Ks} }
.oc-sdk-row-lead { font-family: ${Jn}; color: ${he}; }
.oc-sdk-row-sub { color: ${he}; }
.oc-sdk-row-meta { color: ${he}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${he}; }

.oc-sdk-empty-body { color: ${he}; }

.oc-sdk-spinner { color: ${he}; }
.oc-sdk-spinner-ring { border-color: ${se("currentColor",24)}; border-top-color: currentColor; border-radius: 9999px; }

.oc-sdk-banner { border-color: transparent; border-radius: ${ao}; background: ${se("var(--oc-sdk-tone)",8)}; }
.oc-sdk-banner-icon { color: var(--oc-sdk-tone); }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-icon ~ .oc-sdk-banner-text > .oc-sdk-banner-title { color: ${W}; }
.oc-sdk-banner-body { color: ${he}; }

.oc-sdk-separator { color: ${he}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${se(Fo,40)}; }

.oc-sdk-progress-label { color: ${he}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${se(W,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Wo}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Ue("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Ue("success-text","inherit")}; }

.oc-sdk-text a { color: ${Fs}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: ${ft}; border: 1px solid ${se(Fo,60)}; }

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
`,Je=`
${an}
${Ia}
${zs}`;var qs=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
#root { container-type: inline-size; padding: 1px 0 3px; }

/* The entire dial opens the details. Scale the digits and the rim together. */
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: center;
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
.dial-face {
  position: relative;
  display: block;
  width: min(100%, clamp(184px, 71.13%, 289px));
  container-type: inline-size;
}
.hero .dial { display: block; width: 100%; height: auto; aspect-ratio: 280/178; transition: opacity .2s ease; }
/* Connection dropped: the whole face steps back to 40%. */
.hero .dial.dim { opacity: .4; }
.readout { position: absolute; inset: 34% 0 auto; }
.nm { display: flex; justify-content: center; white-space: nowrap; position: relative; overflow: clip; }
.value, .previous::before {
  font-size: 23cqi;
  font-weight: 680;
  letter-spacing: -.03em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--oc-fg, inherit);
  transition: color .3s ease;
  /* The digits roll inside their own windows, so the line needs no clip. */
  white-space: nowrap;
}
/* Keep the number inside the blade's path, even on a four-digit speed. */
.value.wide, .previous.wide::before { font-size: 19cqi; line-height: 23cqi; }
.value.long, .previous.long::before { font-size: 15cqi; line-height: 23cqi; }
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
.unit { display: block; color: var(--oc-muted, #888); font-size: 12.5px; line-height: 1.3; margin-top: 3px; }
/* Different formats roll as whole readings. A decimal point cannot share
   a counter window with a digit, nor should 45.9 turn into a lone 9. */
.previous {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: inherit;
  pointer-events: none;
}
.previous::before { content: attr(data-number); color: inherit; }
.state {
  position: relative;
  display: block;
  max-width: 100%;
  margin-top: -8px;
  /* Leave room for the rotated disclosure arrow's outer corner. */
  padding-inline: 16px 4px;
  color: var(--oc-fg, inherit);
  font-size: 12.5px;
  line-height: 1.3;
  text-wrap: balance;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}
.state::first-letter { text-transform: uppercase; }
.state::after {
  content: "";
  display: inline-block;
  width: .3125rem;
  height: .3125rem;
  margin-left: .5rem;
  border: solid currentColor;
  border-width: 1.5px 1.5px 0 0;
  color: var(--oc-muted, #888);
  transform: translateY(-1px) rotate(45deg);
  transition: transform .4s cubic-bezier(.2, .8, .2, 1);
}
.hero[aria-expanded="true"] .state::after { transform: translateY(-3px) rotate(135deg); }
@media (hover: hover) {
  .hero:hover .state::after, .line:hover .k, .sparkrow:hover .win { color: var(--oc-fg, inherit); }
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

/* The whole dial is tappable. Give the smaller targets finger room too. */
:host([data-pointer="coarse"]) .row:not([hidden]) .line { height: max(44px, 2.75rem); }
:host([data-pointer="coarse"]) .sparkrow { height: 44px; }
@media (pointer: coarse) {
  .row:not([hidden]) .line { height: max(44px, 2.75rem); }
  .sparkrow { height: 44px; }
}

@container (width < 310px) {
  .state { margin-top: -5px; font-size: 11.5px; }
}
/* Mounting and switching sessions paint the current snapshot without an entrance. */
#root[data-still] *, #root[data-still] *::before, #root[data-still] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;var Ys=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
  --g-arc-think: #3949ab;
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
  --g-tick: color-mix(in srgb, var(--oc-fg) 15%, transparent);
  --g-peak: #f2f2f3;
  --g-hot: #f2f2f3;
  /* And the arc keeps its own phase colours, the .45 floor it has always had
     and the 28% reading tint: nothing about the dark dial changes. */
  --g-arc-write: var(--g-write);
  --g-arc-think: #7b93ff;
  --g-arc-read: var(--g-read);
  --g-arc-tool: var(--g-tool);
  --g-arc-land: var(--g-land);
  --g-arc-render: var(--g-render);
  --g-lit-floor: .45;
  --g-band-tint: .28;
  /* Dark keeps the muted ink the charts have always used for references. */
  --g-ref: var(--oc-muted);
}
`;var It={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"最后一步",tooShort:"时长不足，无法测速",noEngineRate:"引擎未报告速度",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"回复及会话详情",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",stillWriting:"仍在生成",seconds:"秒",est:"估算",working:"处理中",usually:"通常",slowStart:"比平时慢",billed:"已计费",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",tooShort:"too short to rate",noEngineRate:"no engine reading",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Reply and session details",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",stillWriting:"still writing",seconds:"seconds",est:"est.",working:"working",usually:"usually",slowStart:"Slower than usual",billed:"billed",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Js(e,t=It.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Qs(e,t=It.en){let o=e?.live?.lastStep;if(!o||(e.gauge?.engineTps??o.tps)>0)return"";return e.gauge?.lastStepLocal?t.noEngineRate:t.tooShort}function va(e,t,o,r=160,s=0.4){let a=1-Math.exp(-Math.max(0,o)/r),c=e+(t-e)*a;return Math.abs(t-c)<s?t:c}function Zs(){let e=new Map,t=null,o=null,r=null;return(s,a,c=!1)=>{if(!s.length)return e.clear(),t=o=r=null,[];let u=t===null?0:Math.min(200,Math.max(0,a-t)),l=new Map,p=r,_=s.map((b)=>{let B=Number.isFinite(b.v)?Math.min(1,Math.max(0,b.v)):0,T=e.get(b.t)??(o!==null&&b.t>o?p??B:B),X=c?B:va(T,B,u,160,0.0001);return l.set(b.t,X),p=X,{t:b.t,v:X}});return e=l,t=a,o=s.at(-1).t,r=_.at(-1).v,_}}function ei(e,t,o=100){let r=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return r;if(r>=e)return r;return e+(r-e)*(1-0.94**(Math.max(0,o)/100))}function ti(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let r=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,s=o.step>0?o.step:r,a=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((c,u)=>({t:o.t0+(a?a[u]:u*s),v:c}))}function oi(e){let t=Array.isArray(e)?e:[],o=t.length;if(o<2)return[];let r=[],s=[];for(let c=0;c<o-1;c+=1)r[c]=t[c+1].x-t[c].x,s[c]=(t[c+1].y-t[c].y)/r[c];let a=Array(o);a[0]=s[0],a[o-1]=s[o-2];for(let c=1;c<o-1;c+=1)a[c]=s[c-1]*s[c]<=0?0:(s[c-1]+s[c])/2;for(let c=0;c<o-1;c+=1)if(s[c]===0)a[c]=0,a[c+1]=0;else{let u=a[c]/s[c],l=a[c+1]/s[c],p=u*u+l*l;if(p>9){let _=3/Math.sqrt(p);a[c]=_*u*s[c],a[c+1]=_*l*s[c]}}return t.slice(0,-1).map((c,u)=>({c1x:c.x+r[u]/3,c1y:c.y+a[u]*r[u]/3,c2x:t[u+1].x-r[u]/3,c2y:t[u+1].y-a[u+1]*r[u]/3,x:t[u+1].x,y:t[u+1].y}))}var Me=window.matchMedia("(prefers-reduced-motion: reduce)"),ni=window.matchMedia("(prefers-reduced-motion: reduce)"),or=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function ri(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,o=t-Date.now()%t;return o<25?o+t:o}function zo(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var te=(e,t,o)=>{let r=document.createElement(e);if(t)r.className=t;if(o!==void 0)r.textContent=o;return r};var Pa="cubic-bezier(.16, 1, .3, 1)",ai="cubic-bezier(.4, 0, 1, 1)",nr="cubic-bezier(.2, .7, .2, 1)",qo=180,La=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,Ga=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function si([e,t,o]){let[r,s,a]=[e,t,o].map((B)=>Ga(B/255)),c=Math.cbrt(0.4122214708*r+0.5363325363*s+0.0514459929*a),u=Math.cbrt(0.2119034982*r+0.6806995451*s+0.1073969566*a),l=Math.cbrt(0.0883024619*r+0.2817188376*s+0.6299787005*a),p=0.2104542553*c+0.793617785*u-0.0040720468*l,_=1.9779984951*c-2.428592205*u+0.4505937099*l,b=0.0259040371*c+0.7827717662*u-0.808675766*l;return[p,Math.hypot(_,b),(Math.atan2(b,_)*180/Math.PI+360)%360]}function ii([e,t,o]){let r=o*Math.PI/180,s=t*Math.cos(r),a=t*Math.sin(r),c=(e+0.3963377774*s+0.2158037573*a)**3,u=(e-0.1055613458*s-0.0638541728*a)**3,l=(e-0.0894841775*s-1.291485548*a)**3,p=(_)=>255*Math.min(1,Math.max(0,La(_)));return[p(4.0767416621*c-3.3077115913*u+0.2309699292*l),p(-1.2684380046*c+2.6097574011*u-0.3413193965*l),p(-0.0041960863*c-0.7034186147*u+1.707614701*l)]}function Yo(e,t,o){let[r,s,a]=si(e),[c,u,l]=si(t);if(s<0.0001&&u<0.0001)return ii([r+(c-r)*o,0,a]);let p=l-a;if(p>180)p-=360;else if(p<-180)p+=360;return ii([r+(c-r)*o,s+(u-s)*o,a+p*o])}function ci(e,t,{move:o=!0,direction:r=1,stagger:s=0,all:a=!1}={}){let c=e.textContent;if(c===t&&!a)return;let u=[...c],l=[...t],p=u.length-l.length,_=l.map((b,B)=>{let T=te("span","d");T.append(te("span","g",b));let X=u[B+p]??"";if(!o||X===b&&(!a||b==="."))return T;if(T.style.setProperty("--i",String(B)),T.style.setProperty("--dir",String(r)),T.style.setProperty("--stagger",`${s}ms`),X)T.dataset.was=X;T.classList.add("roll");let K=(z)=>{if(z.animationName!=="roll-in")return;T.removeEventListener("animationend",K),T.classList.remove("roll"),delete T.dataset.was};return T.addEventListener("animationend",K),T});e.replaceChildren(..._)}var Jo=(e,{delay:t=0,distance:o=6,duration:r=460}={})=>e.animate([{opacity:0,transform:`translateY(${o}px)`},{opacity:1,transform:"none"}],{duration:r,delay:t,easing:Pa,fill:"backwards"});var li=(e=0)=>({pos:e,vel:0,acc:0});function rr(e,t,o){e.acc+=Math.min(0.05,Math.max(0,o));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var sr=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function St(e,t){e.pos=t,e.vel=0,e.acc=0}var Da={width:280,height:178,cx:140,cy:136,radius:124,ticks:53,stroke:2.4,inner:0.905,quarter:0.87,orbit:7},lr=208,dt=(e)=>(270+(e-0.5)*lr)*Math.PI/180;function co(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let o=(a,c)=>{t.style.color=`var(${a}, ${c})`,t.style.color=`color-mix(in srgb, var(${a}, ${c}), transparent 0%)`;let u=getComputedStyle(t).color,l=(u.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(l.length<3)return[128,128,128,1];let p=u.startsWith("color(srgb ")?255:1;return[l[0]*p,l[1]*p,l[2]*p,l[3]??1]},r=(a,c)=>{let u=parseFloat(getComputedStyle(t).getPropertyValue(a));return Number.isFinite(u)?u:c},s={write:o("--g-write","#62d0ff"),read:o("--g-read","#ffb547"),tool:o("--g-tool","#b48cff"),land:o("--g-land","#79e3a3"),render:o("--g-render","#ff8fc7"),tick:o("--g-tick","rgba(128,128,128,.12)"),peak:o("--g-peak","#f2f2f3"),bg:o("--oc-bg","#08090a"),muted:o("--oc-muted","#888"),warning:o("--oc-warning","#fb0"),error:o("--oc-error","#f66"),arc:{write:o("--g-arc-write","var(--g-write)"),think:o("--g-arc-think","var(--g-write)"),read:o("--g-arc-read","var(--g-read)"),tool:o("--g-arc-tool","var(--g-tool)"),land:o("--g-arc-land","var(--g-land)"),render:o("--g-arc-render","var(--g-render)")},litFloor:r("--g-lit-floor",0.45),bandTint:r("--g-band-tint",0.28)};return t.remove(),s}var Ge=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,ir=(e,t,o)=>[0,1,2].map((r)=>Math.round(e[r]+(t[r]-e[r])*o)),st=(e)=>Math.max(0,Math.min(1,e)),Ha=(e)=>1-(1-e)**3,ar=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,cr=0.6,$a=0.8,Qo=1+3/lr;function di(e,t){let o=e.getContext("2d"),r=co(t),s=Da,{width:a,height:c,cx:u,cy:l,radius:p,ticks:_}=s,b=_-1,B=Array.from({length:_},(h,I)=>{let w=I/b,P=dt(w),d=Math.cos(P),O=Math.sin(P),G=p*(I%(b/4)===0?s.quarter:s.inner);return{f:w,x1:u+d*G,y1:l+O*G,x2:u+d*p,y2:l+O*p}}),T="idle",X=0,K=0,z=!1,f=0,J=0,le=50,re=50,M=li(),q=1/0,oe=1/0,Se=1/0,Q=1/0,Z=0,Be=0,Y=[...r.arc.write],R=0,A=0,ke=0,Ee=new Float32Array(_),De=new Float32Array(_),Te=0,qe="";function me(){let h=Math.min(2,window.devicePixelRatio||1),I=Math.round(a*h),w=Math.round(c*h);if(e.width!==I||e.height!==w)e.width=I,e.height=w;o.setTransform(h,0,0,h,0,0)}function at(){if(!Number.isFinite(q))return 0;return q<0.36?ar(q/0.36):q<1?1-ar((q-0.36)/0.64):0}let D=(h)=>st(h/Math.max(1,le)),et=()=>T==="writing"||T==="thinking"&&!z;function ee(){if(et())return D(f);if(T==="reading"||z)return K+(ie()?We():0);if(T==="render")return K;if(T==="idle")return Number.isFinite(oe)?Be:0;return 0}let ne=()=>T==="idle"&&!F()&&J>0?1:0,S=()=>(T==="tool"||T==="chase-read")&&!Me.matches,v=1800,H=250,ve=150,de=0.05,ge=0.35,ie=()=>z&&!Me.matches&&!F(),ye=null,Re=(h)=>Math.max(0,h-(ye??h))%(v+H),He=(h)=>{let I=Re(h);if(I>=v)return 1;let w=I/v;return w<0.5?2*w*w:1-(-2*w+2)**2/2},Ye=(h)=>{let I=Re(h);if(I<ve)return I/ve;if(I<=v)return 1;return 1-(I-v)/H},tt=4,We=()=>Math.sin(Math.PI*st(He(Te)))*tt/lr,$e=250,V=null,F=()=>Number.isFinite(Se),Ae=()=>T==="reading"||T==="chase-read"?r.arc.read:T==="thinking"?r.arc.think:T==="tool"?r.arc.tool:T==="render"?r.arc.render:T==="waiting"?r.warning:T==="failed"?r.error:r.arc.write,fe=()=>F()||et()||z||T==="reading"||T==="render"||S()?1:0;function Ie(){if(F())return st(M.pos);if(T==="reading"||T==="render")return K;return et()?st(M.pos):0}function n(h){if(V&&h-V.ts>=$e)V=null;let I=Ie(),w=T==="waiting"||T==="failed",P=T==="tool"||T==="chase-read",d=ie(),O=d?He(h):0,G=d?Ye(h):0,U=b/4,m=Me.matches?U:h/1500%1*_,y=r.litFloor,j=r.bandTint,pe=(Pe)=>I>0?st((I-Pe)*b+1)*(y+(1-y)*Math.min(1,Pe/Math.max(I,0.01))**2):0;for(let Pe=0;Pe<_;Pe++){let we=Pe/b,Le=0;if(w)Le=0.4;else if(P&&!F()){let xe=(m-Pe+_)%_;Le=Me.matches?xe<=U?1:0:xe<U?(1-xe/U)**1.3:xe>_-1?xe-(_-1):0}else if(d){let xe=(we-O)/de;Le=Math.max(j,Math.exp(-xe*xe)*G)}else if(V){let xe=st((h-V.ts)/$e),ct=(we-V.at)/de;Le=Math.max(pe(we),Math.max(j,Math.exp(-ct*ct)*V.fade)*(1-xe))}else if(I>0)Le=pe(we);else if(z)Le=j;De[Pe]=Le}}let i=()=>{for(let I=0;I<_;I++)if(Math.abs(Ee[I]-De[I])>0.004)return!0;let h=Ae();return Math.abs(Ie()-A)>0.002||Math.abs(fe()-R)>0.01||Math.abs(ne()-ke)>0.01||Math.abs(h[0]-Y[0])+Math.abs(h[1]-Y[1])+Math.abs(h[2]-Y[2])>2};function k(h){let I=Ae(),w=Math.min(1,h*9);Y=Yo(Y,I,w),R+=(fe()-R)*Math.min(1,h*8),ke+=(ne()-ke)*Math.min(1,h*9);let P=Ie();A+=(P-A)*Math.min(1,h*(P<A?11:28));let d=ie()||V?8:2.8;for(let O=0;O<_;O++)Ee[O]=De[O]>=Ee[O]?Ee[O]+(De[O]-Ee[O])*Math.min(1,h*30):Math.max(De[O],Ee[O]-h*d);if(!i())x()}function x(){Y=[...Ae()],R=fe(),ke=ne(),A=Ie(),Ee.set(De)}let ue=()=>Y.map(Math.round);function ae(){return Math.abs(M.vel)>0.001||Math.abs(ee()-M.pos)>0.001||Math.abs(X-K)>0.001||Number.isFinite(q)||Number.isFinite(oe)||F()||Number.isFinite(Q)||Z>0||le!==re||S()||ie()||Boolean(V)||i()}function ce(h,I,w,P,d,O){if(w-I<=0.001)return;o.strokeStyle=Ge(P,d),o.lineWidth=O,o.beginPath(),o.arc(u,l,h,dt(I),dt(w)),o.stroke()}function _o(h,I,w,P,d){let O=dt(I);o.fillStyle=Ge(w,P),o.beginPath(),o.arc(u+Math.cos(O)*h,l+Math.sin(O)*h,d,0,7),o.fill()}function Ct(h,I){o.strokeStyle=I,o.lineWidth=s.stroke,o.beginPath(),o.moveTo(h.x1,h.y1),o.lineTo(h.x2,h.y2),o.stroke()}function Kt(h,I,w,P){let d=p*(1-s.inner);o.lineCap="butt",ce(p-d/2,h,I,w,0.07*P,d+10),ce(p-d/2,h,I,w,0.11*P,d+2),o.lineCap="round"}function Eo(h,I,w){let P=dt(h),d=p*(1+s.inner)/2,O=u+d*Math.cos(P),G=l+d*Math.sin(P),U=-Math.sin(P)*d*0.28,m=Math.cos(P)*d*0.28,y=o.createLinearGradient(O-U,G-m,O+U,G+m);for(let j of[0,0.25,0.5,0.75,1])y.addColorStop(j,Ge(I,ge*w*Math.sin(Math.PI*j)**2));o.lineCap="butt",o.lineWidth=p*(1-s.inner)+8,o.strokeStyle=y,o.beginPath(),o.arc(u,l,d,dt(Math.max(0,h-0.1)),dt(Math.min(1,h+0.1))),o.stroke(),o.lineCap="round"}function Nt(h,I,w=0){let P=dt(Math.max(1-Qo,Math.min(Qo,M.pos))),d=Math.cos(P),O=Math.sin(P),G=(y,j)=>[u+d*y-O*j,l+O*y+d*j];o.fillStyle=Ge(h,I),o.beginPath();let U=2.6+w,m=1+w*0.8;o.moveTo(...G(p*0.74,U)),o.lineTo(...G(p*1.04,m)),o.lineTo(...G(p*1.04,-m)),o.lineTo(...G(p*0.74,-U)),o.closePath(),o.fill()}function ut(h){me(),o.clearRect(0,0,a,c),o.lineCap="round";let I=ue();if(R>0.01){let m=l-p*0.3,y=o.createRadialGradient(u,m,0,u,m,p*0.98),j=r.bg[0]<128?0.28:0.13;for(let pe of[0,0.2,0.4,0.6,0.8,1])y.addColorStop(pe,Ge(I,j*R*(1-pe)**1.7));o.fillStyle=y,o.fillRect(0,0,a,c)}let w=(T==="tool"||T==="chase-read")&&!F(),P=p+s.orbit;if(ce(P,0,1,r.tick,r.tick[3],1.8),A>0.004)Kt(0,A,I,1);if(ie())Eo(He(h),I,Ye(h));else if(V){let m=st((h-V.ts)/$e);Eo(V.at,I,V.fade*(1-m))}if(w&&!Me.matches){let m=Math.min(1,h/1500%1*_/b);Kt(Math.max(0,m-0.22),m,I,1),ce(P,Math.max(0,m-0.22),m,I,0.9,2.5),_o(P,m,I,0.22,7),_o(P,m,I,1,3)}let d=Ie(),O=ir(I,r.peak,0.45);for(let m=0;m<_;m++){let y=B[m];if(Ct(y,Ge(r.tick,r.tick[3])),Ee[m]>0.004){let j=!w&&d>0&&y.f<=d+1/b&&y.f>d-1/b;Ct(y,Ge(j?O:I,Ee[m]))}}let G=Math.max(Be,D(J));if(Z>0){let m=G*ar(Number.isFinite(oe)?st(oe):1);Kt(0,m,r.arc.land,1.5*Z);for(let y of B){if(y.f>m+0.001)break;let j=Number.isFinite(oe)&&m-y.f<2.5/b;Ct(y,Ge(j?ir(r.arc.land,r.peak,0.65):r.arc.land,Z))}ce(P,0,m,r.arc.land,Z,2.5)}let U=D(J);if(ke>0.004&&T==="idle"&&!F()&&J>0){let m=dt(U),y=Math.cos(m),j=Math.sin(m);o.strokeStyle=Ge(r.write,ke),o.lineWidth=3.5,o.beginPath(),o.moveTo(u+y*(P-5.5),l+j*(P-5.5)),o.lineTo(u+y*(P+5.5),l+j*(P+5.5)),o.stroke()}if(A>0.004)ce(P,0,A,I,0.2*R,7),ce(P,0,A,I,0.4+0.55*R,2.6);if(Number.isFinite(Q)){let m=dt(G),y=P,j=Ha(Q);o.strokeStyle=Ge(r.arc.land,0.8*(1-j)*(T==="idle"?1:Z)),o.lineWidth=1.5,o.beginPath(),o.arc(u+Math.cos(m)*y,l+Math.sin(m)*y,2+j*13,0,7),o.stroke()}if(R>0.01)Nt(I,0.12*R,5),Nt(I,0.26*R,2.4);Nt(ir(r.peak,r.bg,0.52*(1-R)),1)}function fo(h){let I=T;T=h.phase,z=Boolean(h.indeterminate),X=Number.isFinite(h.share)?st(h.share):0,f=Number.isFinite(h.speed)?Math.max(0,h.speed):0,J=Number.isFinite(h.lastSpeed)?Math.max(0,h.lastSpeed):0;let w=Number.isFinite(h.top)?h.top:0,P=Math.max(50,w*1.25,T==="idle"?J:0,et()?f:0);if(re=Math.ceil(P/50)*50,T!=="reading"||z||h.still||Me.matches)V=null;else if(ye!==null)V={at:He(Te),fade:Ye(Te),ts:Te};if(!ie())ye=null;if(z||T!==I&&(T==="reading"||T==="render"))K=0;if(h.still||Me.matches){if(le=re,K=X,q=oe=Q=1/0,Z=0,!F())St(M,ee())}else if(T!=="writing")q=1/0;if(n(Te),(h.still||Me.matches)&&!F())x();e.classList.toggle("dim",T==="dropped");let d=[T,X.toFixed(3),z,f,J,re,Me.matches,e.width].join("|");if(d!==qe||ae())qe=d,ut(Te)}function ht(){if(T!=="idle"||Me.matches)return;oe=0,Q=1/0,Z=1,Be=st(M.pos)}function jt(){if(Me.matches||T==="dropped")return;Se=0,St(M,0),A=R=0,Ee.fill(0),n(Te),ut(Te)}function zt(h,I){if(Te=I,ie()&&ye===null)ye=I;let w=!1;if(le!==re){if(le+=(re-le)*Math.min(1,h*2.5),Math.abs(re-le)<=0.5)le=re;w=!0}if(K!==X){if(K+=(X-K)*Math.min(1,h*7),Me.matches||Math.abs(X-K)<=0.001)K=X;w=!0}let P=ee();if(F()){Se+=h;let d=Se<cr?1:P;if(rr(M,d,h),M.pos>Qo){if(M.pos=Qo,M.vel>0)M.vel=0}if(Se>=cr+$a||Se>=cr&&sr(M,d))Se=1/0,St(M,ee());w=!0}else if(Me.matches){if(M.pos!==P||M.vel!==0)St(M,P),w=!0}else if(Math.abs(M.vel)>0.001||Math.abs(P-M.pos)>0.001){if(rr(M,P,h),sr(M,P))St(M,P);w=!0}else if(M.pos!==P||M.vel!==0)St(M,P),w=!0;if(Number.isFinite(q)){if(q+=h,q>=1)q=1/0;w=!0}if(T!=="idle"&&Z>0){if(Z=Math.max(0,Z-h/0.15),!Z)oe=Q=1/0;w=!0}else if(Number.isFinite(oe)){if(oe+=h/0.55,oe>=1)oe=1/0,Q=0;w=!0}else if(Z>0)Z=Math.max(0,Z-h*1.1),w=!0;if(Number.isFinite(Q)){if(Q+=h/0.7,Q>=1)Q=1/0;w=!0}if(S())w=!0;if(ie()||V)w=!0;if(n(I),i())k(h),w=!0;if(w)ut(I);return w}function So(){T="idle",z=!1,X=K=f=J=0,V=null,ye=null,St(M,0),q=oe=Se=Q=1/0,Z=0,le=re=50,qe="",e.classList.remove("dim"),n(Te),x(),ut(Te)}function pt(){r=co(t),qe="",n(Te),x(),ut(Te)}function sn(){ye=V=null,q=oe=Se=Q=1/0,Z=0,le=re,K=X,St(M,ee()),qe="",n(Te),x(),ut(Te)}return e.__gaugeDial=()=>({phase:T,pos:M.pos,vel:M.vel,target:ee(),ceiling:le,mark:ke,markAt:D(J),landing:Z,ig:Number.isFinite(q)?q:null,env:at(),lit:et()?st(M.pos):null,colour:ue(),bandAt:ie()?He(Te):null,dissolve:V?st((Te-V.ts)/$e):null}),{set:fo,frame:zt,busy:ae,land:ht,ignite:jt,reset:So,retheme:pt,still:sn}}var nt=30,Xa=3,Ft=2;function ui(e,t,o){let r=e.querySelector("canvas"),s=r.getContext("2d"),a=e.querySelector(".win"),c=co(o),u=Zs(),l=[30,300,3600],p=l[0],_=null,b=[],B=1,T=0,X=0,K=null,z,f="idle",J="",le=!1,re=null,M=0,q=!1,oe=null,Se=1,Q=8,Z=()=>(re??Y()).map(Math.round),Be=(S)=>oe===null?1:Math.min(1,Math.max(0,(S-oe)/1000)),Y=()=>f==="reading"||f==="chase-read"?c.read:f==="tool"?c.tool:f==="render"?c.render:c.write;function R(){Se=Math.max(1,r.getBoundingClientRect().width),Q=a.offsetWidth}function A(){let S=Math.min(2,window.devicePixelRatio||1),v=Math.round(Se*S),H=Math.round(nt*S);if(r.width!==v||r.height!==H)r.width=v,r.height=H;return s.setTransform(S,0,0,S,0,0),Se}function ke(S){s.moveTo(S[0].x,S[0].y);for(let v of oi(S))s.bezierCurveTo(v.c1x,v.c1y,v.c2x,v.c2y,v.x,v.y)}function Ee(S,v,H,ve,de,ge,ie,ye,Re){if(s.clearRect(0,0,r.width,r.height),s.save(),Re<1)s.beginPath(),s.rect(0,0,S*(1-(1-Re)**3)+6,nt),s.clip();Te(S,v,H,ve,de,ge,ie,ye),s.restore()}function De(S){let v=s.createLinearGradient(0,0,S*0.35,0);v.addColorStop(0,"rgba(0,0,0,1)"),v.addColorStop(1,"rgba(0,0,0,0)"),s.globalCompositeOperation="destination-out",s.fillStyle=v,s.fillRect(0,0,S*0.35,nt),s.globalCompositeOperation="source-over"}function Te(S,v,H,ve,de,ge,ie,ye){for(let[F,Ae]of ge??[]){if(Ae<=v||F>=v+H)continue;let fe=(Math.max(v,F)-v)*S/H,Ie=(Math.min(v+H,Ae)-v)*S/H,n=Math.max(2,Ie-fe);if(s.fillStyle=Ge(c.read,0.7),s.beginPath(),s.roundRect)s.roundRect(fe,nt-2,n,2,1);else s.rect(fe,nt-2,n,2);s.fill()}if(ie||ve.length<2){s.beginPath(),s.moveTo(0,nt-Ft),s.lineTo(S,nt-Ft),s.strokeStyle=ie?Ge(c.muted,0.8):Ge(Z(),0.45),s.lineWidth=1.4,s.lineCap="round",s.stroke(),De(S);return}let Re=de.map((F)=>({x:(F.t-v)*S/H,y:nt-Ft-Math.min(1,Math.max(0,F.v))*(nt-Xa-Ft)}));if(ve[0].v===0&&Re[0].x>0.5)Re.unshift({x:0,y:nt-Ft});if(ve.at(-1).v===0)Re.at(-1).y=nt-Ft;let He=s.createLinearGradient(0,0,0,nt);He.addColorStop(0,Ge(c.write,0.3)),He.addColorStop(1,Ge(c.write,0)),s.beginPath(),ke(Re),s.lineTo(Re.at(-1).x,nt),s.lineTo(Re[0].x,nt),s.closePath(),s.fillStyle=He,s.fill();let Ye=s.createLinearGradient(0,0,S,0),tt=[];for(let[F,Ae]of ge??[]){let fe=Math.max(v,F),Ie=Math.min(v+H,Ae);if(Ie>fe)tt.push([(fe-v)*S/H,"read"],[(Ie-v)*S/H,"write"])}let We=_?.doing;if(We?.kind==="tool"||We?.kind==="compaction"){let F=Math.max(v,v+H-We.ms);if(v+H>F)tt.push([(F-v)*S/H,We.kind==="tool"?"tool":"read"],[S,"write"])}tt.sort((F,Ae)=>F[0]-Ae[0]);let $e="write",V=(F,Ae)=>Ye.addColorStop(Math.max(0,Math.min(1,F/S)),Ge(c[Ae],0.25+0.75*Math.min(1,F/S)));V(0,$e);for(let[F,Ae]of tt){if(Ae===$e)continue;V(F,$e),V(F,Ae),$e=Ae}if(V(S,$e),s.beginPath(),ke(Re),s.strokeStyle=ie?Ge(c.muted,0.8):Ye,s.lineWidth=1.4,s.lineJoin="round",s.lineCap="round",s.stroke(),ye&&!ie){let F=Re.at(-1),Ae=Math.min(F.x,S-4),fe=We?.kind==="tool"?c.tool:_?.gauge?.prompt||_?.gauge?.reading?c.read:_?.gauge?.render&&_?.status==="idle"?c.render:c.write;for(let[Ie,n]of[[5.5,0.22],[2.2,1]])s.fillStyle=Ge(fe,n),s.beginPath(),s.arc(Ae,F.y,Ie,0,7),s.fill()}De(S)}let qe=()=>K===null&&!Me.matches&&(_?.status==="streaming"||Boolean(_?.turn?.active));function me(S,v=!1){if(!_||e.disabled)return;let H=qe(),ve=_.status==="streaming"&&p===30?0:200,de=Y();if(!re||Me.matches)re=[...de];else{let i=Math.min(0.3,Math.min(1,Math.max(0,S-M)/1000*9));re=Yo(re,de,i)}if(M=S,q=de.some((i,k)=>Math.abs(i-re[k])>2),!q)re=[...de];let ge=Me.matches?1:Be(S);if(ge>=1)oe=null;let ie=q||ge<1;if(H&&!v&&!ie&&S-X<ve)return;let ye=!H&&le;le=H;let Re=H?Math.min(1500,Math.max(0,S-T)):0,He=p*1000,Ye=b.at(-1)?.t,tt=K!==null?K:H?_.generatedAt+Re:Ye&&_.generatedAt-Ye<He?Ye:_.generatedAt,We=tt-He,$e=Math.max(40,A()-Q-8),V=b.filter((i)=>i.t>=We&&i.t<=tt),F=Math.max(1,...V.map((i)=>i.v));B=H?ei(B,[F],Math.min(200,S-X)):F,X=S;let Ae=u(V.map((i)=>({t:i.t,v:i.v/B})),S,!H),fe=!V.some((i)=>i.v>0),Ie=_.gauge?.bands,n=[p,K??"",$e,r.width,r.height,f,fe,V.length,V[0]?.t??0,V.at(-1)?.t??0,V.at(-1)?.v??0,Math.round(B*10),Ie?.length??0,Ie?.at(-1)?.[1]??0,_?.doing?.kind??"",Math.round((_?.doing?.ms??0)/1000)].join("|");if(!v&&!H&&!ye&&!ie&&n===J)return;J=n,Ee($e,We,He,V,Ae,Ie,fe,H,ge)}function at(S,v,H,ve=!1){let de=performance.now();if(H)f=H;if(_!==S)T=de;_=S,z=v,K=S?zo(S.recording,S.generatedAt):null;let ge=p===3600&&S?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";b=S?ti(S,S[ge]?.v?.length?ge:"series"):[];let ie=p===30?z.clock30:p===300?z.clock5:z.clock60;if(a.textContent=K===null?ie:`${ie} · ${z.ended}`,!e.disabled)R();e.setAttribute("aria-label",`${z.clockAria}: ${a.textContent}`),e.title=K===null?a.textContent:`${a.textContent} · ${new Date(K).toLocaleString()}`,me(de,ve)}function D(){p=l[0],B=1,_=null,f="idle",J="",le=!1,re=null,q=!1,oe=null,u([],0),s.clearRect(0,0,r.width,r.height)}function et(){c=co(o),J="",re=null,me(performance.now(),!0)}e.addEventListener("click",()=>{p=l[(l.indexOf(p)+1)%l.length],B=1,u([],0),at(_,z,void 0,!0),t?.()});function ee(){if(Me.matches||!_)return;oe=performance.now(),me(oe)}function ne(){return qe()||q||oe!==null}return{update:at,paint:me,reset:D,retheme:et,reveal:ee,animating:ne,get seconds(){return p}}}function Mt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Bt(e,t=0){let r=((Number(e)||0)*100).toFixed(t);if(t>0)r=r.replace(/\.?0+$/,"");return`${r}%`}function pi(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function dr(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Zo(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let r=Math.floor(o/60);if(r<60)return`${r}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(r/60)}h ${String(r%60).padStart(2,"0")}m`}var _i=`.totals-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: 14px;
  gap: 11px 8px;
  text-align: center;
}
.totals-grid .cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  gap: 2px;
  min-inline-size: 0;
}
.totals-grid .cell-label {
  color: var(--oc-muted);
  font-size: clamp(10px, 3.55cqi, 11.5px);
  font-weight: 400;
  line-height: 1.1;
}
.totals-grid .cell-value {
  color: var(--oc-fg);
  font-size: clamp(12px, 4.65cqi, 15px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}
.breakdown {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: .5rem;
  line-height: 1.6;
}
.breakdown:has(.cell-share:empty) { display: none; }
.breakdown .cell-label { color: var(--oc-muted); }
.breakdown .cell-share {
  color: var(--oc-fg);
  font-size: inherit;
  font-style: normal;
  font-variant-numeric: tabular-nums;
}
@container (width < 290px) {
  .totals-grid { column-gap: 3px; }
}
@container (width < 226px) {
  .totals-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
`;var Ei=[{key:"input",label:"In",share:"prompt",detail:"Fresh input / prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included"},{key:"output",label:"Out",share:"generated",detail:"Answers / total out",hint:"tokens written in the answers, subagents included"},{key:"reasoning",label:"Think",share:"generated",detail:"Thinking / total out",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",detail:"Cache writes",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function fi(e,t){let o=e.getRootNode();(o.head??o).append(te("style","",_i));let r=new Map;e.textContent="";for(let s of Ei){let a=te("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),c=te("span","cell-label",s.label),u=te("span","cell-value","0"),l=te("i","cell-share","");if(s.detail){let p=te("div","cell breakdown");p.append(te("span","cell-label",s.detail),l),t.append(p)}a.append(c,u),a.title=s.hint,e.append(a),r.set(s.key,{value:u,share:l})}return r}var ur=new WeakMap;function Si(e,t,o=!1){Fa(e,t);for(let{value:r}of e.values()){let s=r.textContent;if(o&&ur.has(r)&&ur.get(r)!==s)r.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});ur.set(r,s)}}function Fa(e,t){let o=t.totals??{},r=o.prompt||0,s=o.generated||0;for(let a of Ei){let c=e.get(a.key);if(!c)continue;if(!t.totals){c.value.firstChild.textContent="—",c.share.textContent="";continue}let u=o[a.key]??0;if(a.key==="ttft"){c.value.firstChild.textContent=t.live?.ttftMs>0?pi(t.live.ttftMs):"—",c.share.textContent="";continue}if(a.key==="cacheHitRate"){c.value.firstChild.textContent=r>0?Bt(u,0):"—",c.share.textContent="";continue}if(c.value.firstChild.textContent=Mt(u),a.key==="cacheRead"){c.share.textContent=o.cacheWrite>0?Mt(o.cacheWrite):"";continue}let l=a.share==="prompt"?r:a.share==="generated"?s:0;c.share.textContent=l>0?Bt(u/l,1):""}}var Ti=24;function mi(e){let t=Number(e?.total)||0,o=Number(e?.cache)||0,r=Number(e?.processed)||0,s=Number(e?.timeMs)||0,a=t-o;if(!(a>0))return{share:1,leftMs:null};let c=Math.min(a,Math.max(0,r-o)),u=c/a,l=c>0&&s>0&&u<1?(a-c)*s/c:null;return{share:u,leftMs:l}}var hi=(e,t)=>t?`${e} · ${t}`:e,Ba=(e)=>e.length>Ti?`${e.slice(0,Ti-1)}…`:e;function pr(e,t){if(!e)return null;let o=Zo(e.ms);if(e.kind==="compaction")return hi(t.compactingNow,o);if(e.kind==="tool"){let r=typeof e.name==="string"&&e.name?Ba(e.name):"";return hi(r?`${t.runningTool} ${r}`:t.toolRunning,o)}return null}var gi=(e)=>{let t=e.trim();if(!t)return"";let r=(t.split(":")[0]??"").toLowerCase();return r.endsWith("-gguf")?r.slice(0,-5):r},Ai=(e,t)=>{let o=gi(e),r=gi(t);if(!o||!r)return!1;if(o===r)return!0;return o.endsWith(`/${r}`)||r.endsWith(`/${o}`)};var lo=["read","wait","write","tool"],Tt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,_r=(e)=>{let t=null;for(let o of lo)if(Tt(e,o)>0&&(t===null||Tt(e,o)>Tt(e,t)))t=o;return t},Er=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((s)=>typeof s==="number"&&Number.isFinite(s)&&s>=0))return null;let r=t;if(r.totalMs<=0||Math.abs(r.readMs+r.waitMs+r.writeMs+r.toolMs-r.totalMs)>1)return null;return r};var Ze="—",fr=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ze,Sr=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ze,en=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,yt=(e)=>{if(!Number.isFinite(e))return Ze;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return Zo(t*1000)},Fe=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Oi(e,{onWindow:t,totals:o=!1,expandedClock:r}={}){let s=e.attachShadow({mode:"open"}),a=te("div");a.id="root",a.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="${o?"clock ":""}facts">
      <span class="dial-face">
        <canvas class="dial" aria-hidden="true"></canvas>
        <span class="readout">
          <span class="nm"><span class="value">—</span></span>
          <span class="unit" hidden></span>
        </span>
      </span>
      <span class="state"></span>
    </button>
    ${o?'<div class="totals-grid" role="group" hidden></div>':""}
    <div class="slot clock-slot" id="clock" inert><div>
      <button type="button" class="sparkrow" disabled>
        <canvas class="trace" aria-hidden="true"></canvas>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div></div>
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,s.append(te("style","",`${Ys}
${qs}`),a);let c=(d)=>a.querySelector(d),u=c(".hero"),l=c(".value"),p=c(".unit"),_=c(".state");a.classList.toggle("strip",o);let b=c(".sparkrow"),B=c(".clock-slot"),T=di(c(".dial"),a),X=ui(b,t,a),K=c(".rows"),z=new Map,f=It.en,J=!1,le=null,re=!0,M=null,q="",oe="",Se=null,Q=null,Z=null,Be=0,Y=null,R=!1,A=null,ke=500,Ee=null,De=0,Te=0,qe=0,me=0,at=!1,D=()=>!re&&!document.hidden&&!Me.matches;function et(d=!1){let O=document.documentElement?.dataset?.ocTheme??"";if(!d&&(e.dataset.ocTheme??"")===O)return;e.dataset.ocTheme=O,T.retheme(),X.retheme()}new MutationObserver(()=>et()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function ee(){let d=M?.gauge?.mac,O=d?.pressure==="warning"||d?.pressure==="critical",G=0;if(u.setAttribute("aria-expanded",String(J)),k)k.inert=!J||!M?.totals;for(let[U,m]of z){let y=J;if(U==="memory"){let pe=M?.gauge?.chatModel?.local??M?.live?.lastStep?.provider==="splash";y=M?.gauge?.macSupported!==!1&&(J&&pe||O)}if(U==="tree")y=J&&M?.subagents?.running>0;if(!y&&le===U)le=null;let j=y&&le===U;if(m.slot.inert=!y,y)m.row.style.setProperty("--i",String(G++));m.row.classList.toggle("open",j),m.button.setAttribute("aria-expanded",String(j)),m.detail.inert=!j}}u.addEventListener("click",()=>{if(J=!J,!J)le=null;pt(M,q)});function ne(d){let O=te("div","slot");O.inert=!0;let G=te("div","row");G.dataset.fact=d,G.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${d}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${d}"></div></div>`;let U=G.querySelector("button"),m={slot:O,row:G,button:U,label:G.querySelector(".k"),value:G.querySelector(".v"),detail:G.querySelector(".in")};return U.addEventListener("click",()=>{le=le===d?null:d,ee()}),z.set(d,m),O.append(G),K.append(O),m}function S(d){let O=te("div","item"),G=te("span","k"),U=te("span","v");return O.append(G,U),d.append(O),(m,y,j=!1)=>{O.hidden=j,Fe(G,f[m]),Fe(U,y)}}function v(d,O){let G=te("div","meters"),U=Array.from({length:O},()=>{let m=te("div","meter"),y=te("i","fill");return m.append(y),G.append(m),y});return d.append(G),U}let H=ne("reply"),ve=ne("tree"),de=ne("model"),ge=ne("memory"),ie=te("div","segs"),ye=te("div","sub"),Re=lo.map((d)=>te("i",`seg ${d}`));ie.append(...Re),H.detail.append(ie,ye);let He=S(H.detail),Ye=S(H.detail),tt=S(H.detail),We=S(de.detail),$e=S(de.detail),V=S(de.detail),[F,Ae]=v(de.detail,2),fe=c(".totals-grid"),Ie=fe&&fi(fe,de.detail),n=S(de.detail),i=te("div","sub id");de.detail.append(i);let k=o?te("div","slot price-slot"):null,x=o?te("div","item price-line"):null;if(fe){let d=te("div");x.append(te("span","k"),te("span","v")),d.append(x),k.append(d),K.append(k)}let[ue]=v(ge.detail,1),ae=S(ge.detail),ce=S(ge.detail),_o=S(ge.detail),Ct="";function Kt(d,O){let G=d?.gauge,U=G?.lastTurn,m=Er(U?.split),y=or(d),j=U?.askMs>=1000?U.askMs:0,pe=m?_r(m):null,Pe=j>0&&(!pe||j>Tt(m,pe));Fe(H.label,f.took);let we=Number.isSafeInteger(U?.tokens)&&U.tokens>0?U.tokens:null,Le=m?yt(m.totalMs+(Pe?j:0)):Ze;Fe(H.value,J&&we!==null?`${Le} · ${we.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${f.tokens}`:Le);let xe=lo.filter((je)=>m&&Tt(m,je)>=50).map((je)=>`${yt(Tt(m,je))} ${f[je]}`);if(j)xe.push(`${yt(j)} ${f.askYou}`);Fe(ye,xe.join(" · ")),ie.hidden=!m,Re.forEach((je,Jt)=>{je.style.width=en(m?Tt(m,lo[Jt])/m.totalMs:0)});let ct=!O&&!y&&U?.endedAt&&U.endedAt!==A&&R;if(ct)T.land();if(ct&&D())Z?.cancel(),Z=ie.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});if(d)A=U?.endedAt,R=y;He("mostly",Pe?f.askYou:pe?f[pe]:Ze);let mt=U?.tokensPerSecond;Ye("speed",Number.isFinite(mt)?`${fr(mt)} ${f.unit} · ${U.source==="estimate"?f.estimated:f.measured}`:Ze),tt("firstWord",yt(y?d.live?.ttftMs:U?.ttftMs??d?.live?.ttftMs));let Xe=G?.chatModel,gt=G?.model,rt=d?.cost;Fe(de.label,f.model),Fe(de.value,Xe?.name||Ze),Fe(i,Xe?.id||"");let _t=[Xe&&gt&&Ai(Xe.id,gt.id)?f.thisModel:gt?.name,gt?.quant].filter(Boolean).join(" · ");de.button.title=[Xe?.id,gt&&Xe?.local!==!1&&`${f.engineHolds}: ${_t}`].filter(Boolean).join(" · "),n("engineHolds",_t||Ze,!_t||Xe?.local===!1);let wt=rt?.billed?.total===0?"$0":dr(rt?.billed?.total);We("cost",wt,o);let Ce=rt?.mode==="api"&&Number.isFinite(rt.total)&&(rt.coverage>0||!rt.lowerBound)?`${rt.lowerBound?"≥":"≈"} ${dr(rt.total)}`:d?.totals?.steps?f.noPrice:Ze;if($e("listValue",Ce,o),x)Fe(x.firstChild,f.listValue),Fe(x.lastChild,`${Ce} · ${wt} ${f.billed}`);let _e=d?.live?.lastStep,Ke=_e&&_e.total-_e.tokens+_e.cacheRead+_e.cacheWrite,Oe=Ke>0?_e.cacheRead/Ke:null,Rt=d?.totals?.prompt>0?d.totals.cacheHitRate:null;if(V("cacheHit",Rt===null?Ze:`${Oe===null?Ze:Bt(Oe,0)} ${f.step} · ${Bt(Rt,0)} ${f.total}`),F.style.width=en(Oe),Ae.style.width=en(Rt),fe){if(fe.hidden=!d?.totals,!fe.hidden)Si(Ie,d,D())}let Ne=G?.mac;Fe(ge.label,f.memory);let ho=["warning","critical"].includes(Ne?.pressure);Fe(ge.value,`${Sr(Ne?.usedBytes)}${ho?` · ${f[Ne.pressure]}`:""}`),ge.row.classList.toggle("warning",Ne?.pressure==="warning"),ge.row.classList.toggle("critical",Ne?.pressure==="critical"),ae("totalMemory",Sr(Ne?.totalBytes)),ce("swap",Sr(Ne?.swapUsedBytes)),_o("pressure",f[Ne?.pressure]??Ze),ue.style.width=en(Ne?.totalBytes>0?Ne.usedBytes/Ne.totalBytes:0);let it=d?.subagents?.active??[];Fe(ve.label,f.tree),Fe(ve.value,String(d?.subagents?.running??0));let Yt=it.map((je,Jt)=>[je.title||`${f.subagent} ${Jt+1}`,je.tps>0&&`${fr(je.tps)} ${f.unit}`,Number.isFinite(je.generated)&&`${Mt(je.generated)} ${f.tokens}`].filter(Boolean).join(" · "));if(d?.subagents?.running>it.length)Yt.push(`+${d.subagents.running-it.length}`);let At=JSON.stringify(Yt);if(At!==Ct)Ct=At,ve.detail.replaceChildren(...Yt.map((je)=>te("div","sub",je)));return ee(),Boolean(ct)}function Eo(d,O){if(_.title=O||"",O)_.hidden=!1,_.removeAttribute("aria-hidden"),Fe(_,O);if(oe===d&&(O&&Se===_||!O&&!Se))return;let G=Se;if(oe=d,Q?.cancel(),Q=null,!O){if(Se=null,G===_&&D())_.setAttribute("aria-hidden","true"),Q=_.animate([{opacity:1},{opacity:0}],{duration:200,easing:ai}),Q.onfinish=()=>{if(!Se)_.hidden=!0,Fe(_,""),Q=null};else _.hidden=!0,Fe(_,"");return}if(Se=_,D())Q=Jo(_)}function Nt(d){if(Y=null,document.hidden)return;let O=Math.min(0.05,Math.max(0,(d-Be)/1000)),G=T.frame(O,d);if(Be=d,a.hasAttribute("data-rated")){if(Te++,ht||l.querySelector(".roll"))qe++}let U=d-De;if(Ee!==null&&U>=ke&&(qe<=Te*0.4||U>=1000))So(Ee,!1),Ee=null;if(X.paint(d),D()&&(G||Ee!==null||!b.disabled&&fo()))Y=requestAnimationFrame(Nt)}let ut=0,fo=()=>performance.now()<ut,ht=null,jt=null;function zt(){ht?.remove(),jt?.cancel(),ht=jt=null}function So(d,O,G=p.textContent){zt();let U=l.textContent,m=Number(d)<Number(U)?-1:1,y=D(),j=y&&(U===Ze||d===Ze||U.length!==d.length||U.indexOf(".")!==d.indexOf("."));if(j){let pe=te("span","previous");pe.setAttribute("aria-hidden","true"),pe.dataset.number=U,pe.classList.toggle("long",l.classList.contains("long")),pe.classList.toggle("wide",l.classList.contains("wide")),pe.style.color=getComputedStyle(l).color,l.parentNode.append(pe),ht=pe;let Pe={duration:qo,easing:nr,fill:"forwards"},we=pe.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-m*100}%)`}],Pe);if(we.onfinish=()=>{if(pe.remove(),ht===pe)ht=null},jt=l.animate([{opacity:0,transform:`translateY(${m*100}%)`},{opacity:1,transform:"none"}],{duration:qo,easing:nr}),p.textContent===G)Jo(p,{distance:4,duration:qo})}l.classList.toggle("wide",d.length===4&&!d.includes(".")),l.classList.toggle("long",d.length>=5),ci(l,d,{move:y&&!j,direction:m,all:O,stagger:O?55:0}),De=performance.now(),Te=0,qe=y?1:0}function pt(d,O=""){let G=Boolean(O&&M&&(!d||d===M));if(G)d=M;if(d!==M)me=performance.now();M=d,q=O;let U=Boolean(zo(d?.recording,d?.generatedAt)),m=d?.status,y=d?.gauge,j=d?.live?.lastStep,pe=m==="idle",Pe=m?.startsWith("waiting-"),we=!Pe&&y?.prompt?.total>0?y.prompt:null,Le=pe&&!we?y?.render:null,xe=d?.doing??null,ct=!Pe&&xe?.kind==="compaction",mt=we?mi(we):null,Xe=!Pe&&!we?d?.gauge?.reading??null:null,gt=m==="streaming"&&!we&&!xe&&d.live?.thinkingSince,rt=(d?.generatedAt??Date.now())+Math.min(1500,performance.now()-me),To=Qs(d,f),_t=G?O:Js(d?.stream,f),wt=y?.lastTurn?.tokensPerSecond,qt=!or(d)&&!we&&!Xe&&!ct&&!_t&&wt>0,Ce=m,_e="",Ke=null;if(!d)Ce="notice",_e=O||f.connecting;else if(_t&&!we&&!Le)Ce="connection",_e=_t;else if(Pe)_e=m==="waiting-question"?f.waitingQuestion:f.waitingPermission;else if(ct)Ce="compaction",Ke=mt?mt.share:null,_e=pr(Ke===null?{...xe,ms:null}:xe,f);else if(we){if(Ce=we.kind,Ke=mt.share,_e=Ce==="compaction"?f.compacting:f.reading,mt.leftMs!==null)_e+=` · ${yt(mt.leftMs)} ${f.left}`}else if(gt)Ce="thinking",_e=f.thinking;else if(m==="streaming"&&d.live?.silentSince&&!xe)Ce="silent",_e=f.stillWriting;else if(Xe&&!xe){Ce="reading",Ke=Number.isFinite(Xe.share)?Xe.share:null,_e=f.reading;let Ve=d.live?.start;if(Xe.newTokens>0)_e+=` · ${Mt(Xe.newTokens)} ${f.newTokens}`;else if(Ke===null&&Ve&&!y.chatModel?.local)_e=rt-Xe.since>=Ve.slowMs?f.slowStart:`${f.reading} · ${f.usually} ${Math.max(1,Math.round(Ve.usualMs/1000))}s`}else if(xe?.kind==="tool")Ce="tool",_e=pr({...xe,ms:null},f);else if(m==="tool")_e=f.toolRunning;else if(m==="failed")_e=f.failed;else if(Le){Ce="render";let Ve=Le.step;if(Ve?.max>0)Ke=Ve.value/Ve.max;_e=[Ve?`${f.render} ${Ve.value} / ${Ve.max}`:f.render,Le.state!=="queued"&&Le.startedAt&&yt(d.generatedAt-Le.startedAt),Le.queued>0&&`${Le.queued} ${f.queued}`].filter(Boolean).join(" · ")}else if(pe&&To)_e=qt?`${f.lastStep} · ${To}`:To;else if(pe&&qt){_e=f.lastReply;let Ve=y.lastTurn,Ao=Er(Ve.split);if(!J&&Ao){let yi=Ve.askMs>=1000&&Ve.askMs>Tt(Ao,_r(Ao))?Ve.askMs:0;_e=[yt(Ao.totalMs+yi),Ve.tokens>0&&`${Mt(Ve.tokens)} ${f.tokens}`].filter(Boolean).join(", ")}}else if(m==="streaming")_e=d.live?.tps>0||d.live?.writing?f.write:f.working;else if(pe)_e=y?.lastTurn||d.totals?.steps?f.lastReply:f.noReplyYet;Eo(Ce,_e);let Oe=!d?"idle":_t?"dropped":Pe?"waiting":ct?Ke!==null?"reading":"chase-read":we?"reading":Ce==="reading"||Ce==="thinking"||Ce==="silent"?Ce:Ce==="tool"?"tool":m==="failed"?"failed":Ce==="render"?"render":m==="streaming"?"writing":"idle",Rt=!_t&&Number.isFinite(d?.live?.tps)?Math.max(0,d.live.tps):null,Ne=(Oe==="writing"||Oe==="thinking")&&Rt>0,ho=qt?wt:Ne?Rt:null,it=fr(ho),Yt=d?.live?.estimated??y?.chatModel?.local===!1,At=`${f.unit}${qt?` ${f.avg}`:Ne&&Yt?` ${f.est}`:""}`;p.hidden=ho===null;let je=Ne||Oe==="reading"||Oe==="thinking"||Oe==="silent"||Oe==="tool"||Oe==="compaction"||Oe==="chase-read"||Oe==="render";l.classList.toggle("stale",!je);let Jt=a.hasAttribute("data-rated");if(a.toggleAttribute("data-rated",Ne),a.dataset.phase=Oe,(Oe==="reading"||Oe==="render")&&Ke!==null)it=String(Math.round(Ke*100)),At="%",p.hidden=!1,l.classList.remove("stale");let gr=Ce==="compaction"&&Ke===null||Oe==="tool"?xe?.ms:Oe==="silent"?rt-d.live.silentSince:Oe==="thinking"&&!Ne?rt-gt:Oe==="reading"&&Ke===null&&Xe?rt-Xe.since:null;if(Number.isFinite(gr))it=String(Math.max(0,Math.floor(gr/1000))),At=f.seconds,p.hidden=!1;T.set({phase:Oe,share:Ke,indeterminate:Oe==="silent"||Oe==="reading"&&Ke===null||Oe==="thinking"&&!Ne,speed:Ne?Rt:0,top:d?.rates?.top,lastSpeed:wt,still:re||U});let Ii=d&&(d.series?.v?.length||j||y?.lastTurn||Ne),mo=Boolean(Ii)&&(o?J:!r?.open),Mi=mo&&b.disabled;if(B.inert=!mo,b.disabled=!mo,mo)X.update(d,f,Oe,Mi);let go=Kt(d,U);if(Ne&&Jt&&!go&&D()&&it!==l.textContent)Ee=it;else if(Ee=null,it!==l.textContent||go&&it!==Ze)So(it,go&&D(),At);if(p.textContent!==At){if(p.textContent=At,D())Jo(p,{distance:4,duration:360})}if(d&&re)a.getBoundingClientRect(),a.removeAttribute("data-still"),re=!1;if(d&&!at&&!document.hidden){if(at=!0,!U)sn()}return ut=d?.series?.v?.length&&X.animating()?performance.now()+1500:0,h(),go}function sn(){if(Me.matches)return;if(T.ignite(),!b.disabled)X.reveal()}function h(){if(Y!==null||!D())return;if(!T.busy()&&Ee===null&&(b.disabled||!fo()))return;Be=performance.now(),Y=requestAnimationFrame(Nt)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)h()});function I(){if(Y!==null)cancelAnimationFrame(Y);Y=null,re=!0,a.setAttribute("data-still","");for(let d of[Q,Z])d?.cancel();Q=Z=null,le=Se=A=null,oe="",J=R=!1,M=null,zt(),Ee=null;for(let d of a.getAnimations({subtree:!0}))d.cancel();T.reset(),X.reset(),pt(null)}function w(d){f=d.locale?.toLowerCase().startsWith("zh")?It.zh:It.en,e.lang=f===It.zh?"zh":"en",e.dataset.pointer=d.device?.pointer??"",u.title=f.facts,K.setAttribute("aria-label",f.facts),fe?.setAttribute("aria-label",f.sessionTotals),et(!0),pt(M,q)}ni.addEventListener("change",(d)=>{if(d.matches){if(zt(),Y!==null)cancelAnimationFrame(Y);Y=null;for(let O of a.getAnimations({subtree:!0}))O.cancel();for(let O of l.querySelectorAll(".roll"))O.classList.remove("roll"),delete O.dataset.was;Q=Z=null,_.hidden=Se!==_,T.still()}pt(M,q)});let P=-1;return new ResizeObserver(([d])=>{let{width:O}=d.contentRect;if(O===P)return;if(P=O,!O)return;requestAnimationFrame(()=>pt(M,q))}).observe(e),r?.addEventListener("toggle",()=>pt(M,q)),et(),I(),{render:pt,reset:I,configure:w,get seconds(){return X.seconds}}}var rn=jn(),hr=document.querySelector("#root"),Wt=Oi(hr,{totals:!0,onWindow:mr}),po=null,Tr="",uo=0,Ri,on=0,tn=0,nn=!1,bi="Open a chat to read its usage.";new ResizeObserver(([e])=>{if(!e.contentRect.width)return;let t=Math.max(24,Math.ceil(e.contentRect.height)+2);if(!nn||t===tn)return;tn=t,rn.setHeight(t).catch(()=>{if(t===tn)tn=0})}).observe(hr);async function xi(e){if(e!==uo||!po||document.hidden)return;let t;try{let o=await rn.serviceRequest({method:"GET",path:"/state",query:{session:po,model:Tr,surface:"status",window:String(Wt.seconds)}});if(e!==uo)return;let r=JSON.parse(o.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Wt.render(r),on=0,t=ri(r)}catch(o){if(e!==uo)return;on++,t=Math.min(5000,500*2**on);let r=o instanceof g&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(o.code);Wt.render(null,r?"Allow the local service in Settings → Extensions.":o.message||"Gauge could not read this session.")}if(e===uo)Ri=setTimeout(()=>void xi(e),t)}function mr(){clearTimeout(Ri),xi(++uo)}function ki(e){let t=e?.id??null,o=typeof e?.model==="string"?e.model:"";if(po===t&&o===Tr&&nn)return;if(!nn||po!==t)Wt.reset(),on=0;if(nn=!0,po=t,Tr=o,!t)Wt.render(null,bi);mr()}rn.onReady((e)=>{zn(e,document.documentElement),Wt.configure(e),bi=hr.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",ki(e.session)});rn.onSession(ki);document.addEventListener("visibilitychange",mr);})();
