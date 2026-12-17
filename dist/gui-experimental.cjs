"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),J=require("@opencode/plugin/gui"),X=require("effect"),c=require("solid-js"),re=require("solid-js/store");function qe(t,n){var r,i;return t.id===n.id&&t.parentID===n.parentID&&t.projectID===n.projectID&&t.location.directory===n.location.directory&&((r=t.fork)==null?void 0:r.sessionID)===((i=n.fork)==null?void 0:i.sessionID)&&t.time.updated===n.time.updated&&t.time.archived===n.time.archived}function ge(t,n){return`${t}
${n}`}function Be(t){return t.split(/[/\\]/).filter(Boolean).at(-1)||t}function se(t){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(t)?t.replaceAll("\\","/"):t).replace(/\/+$/,"")||"/"}function le(t,n){return`${t}
${se(n)}`}function He(t,n,r){const i=new Set(r),l=[],a=[];for(const b of t){const f=n.get(b);!f||f.sessionID!==void 0||(i.size&&i.has(le(f.server,f.directory))?a.push(f):l.push(b))}return{visible:l,hidden:a}}function Ee(t,n,r=new Map){const i=new Map,l=new Map,a=new Set;for(const $ of n){if(i.set($.id,$),!$.canonical)continue;const z=se($.canonical);if($.time.archived!==void 0){a.add(z);continue}const d=l.get(z);(!d||$.id!=="global"&&(d.id==="global"||$.time.active>d.time.active))&&l.set(z,$)}const b=new Map;function f($,z,d){var p;const I=$==="global"?void 0:i.get($),y=d??se((I==null?void 0:I.canonical)||z),C=l.get(y)??I,A=(C==null?void 0:C.id)??$,w=`project
${t}
${A==="global"?y:A}`,x=r.get(w);if(x&&x.sessionID===void 0)return x;const D=(C==null?void 0:C.canonical)||z,L={key:w,server:t,directory:D,title:((p=C==null?void 0:C.name)==null?void 0:p.trim())||Be(D),children:[],count:0};return r.set(w,L),L}function P($){const z=$.projectID,d=$.location.directory;if(z==="global"){const A=se(d);return a.has(A)&&!l.has(A)?void 0:f(z,d,A)}const I=b.get(z);if(I)return I;const y=i.get(z);if((y==null?void 0:y.time.archived)!==void 0)return;const C=f(z,d);return y!=null&&y.canonical&&b.set(z,C),C}return{byDirectory:l,archivedPaths:a,groupFor:f,projectFor:P}}function Ve(t){const n=[...t.values()].sort((r,i)=>r.pin-i.pin||i.updated-r.updated||r.row.key.localeCompare(i.row.key));for(const r of n){let i=r;for(;!i.row.parent;){const{group:l,row:a,forkOf:b}=i;i.visitedFrom=r.row.key;const f=b?t.get(b):void 0;if(!f||f.group!==l||f.visitedFrom===r.row.key){l.children.push(a.key),a.parent=l.key;break}f.row.children.push(a.key),a.parent=f.row.key,i=f}}}function Ke(t,n=[]){const r=new Map,i=new Map(n.map((f,P)=>[f,P])),l=new Map,a=new Map;for(const{server:f,sessions:P,projects:$,folders:z=[]}of t){const{byDirectory:d,archivedPaths:I,groupFor:y,projectFor:C}=Ee(f,$,r);for(const A of P){if(A.parentID||A.time.archived!==void 0)continue;const w=ge(f,A.id);if(l.has(w))continue;const x=C(A);if(!x)continue;const D={key:w,server:f,directory:A.location.directory,sessionID:A.id,children:[],count:0};a.set(x.key,Math.max(a.get(x.key)??0,A.time.updated)),x.count++,r.set(w,D),l.set(w,{row:D,group:x,updated:A.time.updated,pin:i.get(w)??i.size,forkOf:A.fork&&ge(f,A.fork.sessionID)})}for(const A of d.values()){const w=y(A.id,A.canonical);a.has(w.key)||a.set(w.key,A.time.active)}for(const A of z){const w=se(A);if(d.has(w)||I.has(w))continue;const x=y("global",A,w);a.has(x.key)||a.set(x.key,0)}}return Ve(l),{projects:[...a].sort((f,P)=>P[1]-f[1]).map(([f])=>f),rows:r}}function Oe(t,n){var l,a;const r=new Set;let i=(l=t.get(n))==null?void 0:l.parent;for(;i;)r.add(i),i=(a=t.get(i))==null?void 0:a.parent;return r}function Re(t,n){var l;const r=new Map,i=new Map;for(const a of t){const{projectFor:b}=Ee(a.server,a.projects);for(const f of a.sessions){const P=f.time.archived;if(P===void 0||f.parentID)continue;const $=ge(a.server,f.id);if(i.has($))continue;const z=b(f);if(!z)continue;r.set(z.key,z);const d=((l=f.title)==null?void 0:l.trim())||n;i.set($,{key:$,chat:f,title:d,project:z,archived:P,search:`${d}
${z.title}`.toLowerCase()})}}return{projects:[...r.values()].sort((a,b)=>a.title.localeCompare(b.title)),chats:[...i.values()].sort((a,b)=>b.archived-a.archived||a.key.localeCompare(b.key))}}function Ue(t,n,r){const i=n.trim().toLowerCase();return!i&&!r?t:t.filter(l=>(!r||l.project.key===r)&&l.search.includes(i))}const Ne=["today","yesterday","earlier"];function We(t,n){const r=new Date(n.getFullYear(),n.getMonth(),n.getDate()),i=new Date(r);i.setDate(r.getDate()-1);const l={today:[],yesterday:[],earlier:[]};for(const a of t)l[a.archived>=+r?"today":a.archived>=+i?"yesterday":"earlier"].push(a);return l}const ue={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function me({time:t}){return t.idle!==void 0&&(t.viewed===void 0||t.idle>t.viewed)}function Ye(t,n,r){let i=r(t);for(const l of n){if(i==="approval")break;if(l===t)continue;const a=r(l);a&&(!i||ue[a]>ue[i])&&(i=a)}return i}function Ge(t,n,r){if(t.time.archived===void 0){if(r)return"unread";if(!(n||!me(t)))return t.outcome==="failed"?"failed":t.outcome==="succeeded"?"done":"unread"}}function Me(t,n,r,i){if(!r||!t.children.length){if(!t.sessionID)return;const b=i(t);return b?{row:t,status:b}:void 0}let l;const a=[t];for(const b of a){if(b.sessionID){const f=i(b);if(f==="approval")return{row:b,status:f};f&&(!l||ue[f]>ue[l.status])&&(l={row:b,status:f})}for(const f of b.children)a.push(n.get(f))}return l}function Fe(t,n){const r=t.tabs.list().find(i=>{var l;return((l=i.session)==null?void 0:l.key)===n});r&&t.tabs.close(r.key)}async function be(t,n,r,i=!0){const l=t.servers.get(n.server);if(t.signal.aborted)return!1;try{if(!(l!=null&&l.connected))throw new Error(t.t("offline"));return await l.client.session.update({sessionID:n.sessionID,archived:r},{signal:t.signal}),t.signal.aborted?!1:(r&&Fe(t,n.key),i&&t.toast.show({title:t.t(r?"archived":"restored"),description:n.title||t.t("untitled"),actions:[{label:t.t("undo"),run:()=>void be(t,n,!r,!1)}]}),!0)}catch(a){return t.signal.aborted||t.toast.show({variant:"error",title:t.t("actionFailed"),description:a instanceof Error?a.message:String(a)}),!1}}function Xe(t,n){const r=t.stores.marks,[i,l]=c.createSignal(),[a,b]=c.createSignal(),[f,P]=c.createSignal(),[$,z]=re.createStore({});function d(w){r.value.unread.includes(w)&&r.update(x=>{x.unread=x.unread.filter(D=>D!==w)})}function I(w){d(w.key),t.tabs.open({server:w.server,id:w.sessionID},{focus:!0})}function y(w,x){var D;w.data.session.remember(x),(D=n(w.id))==null||D.remember(x),t.tabs.open({server:w.id,id:x.id},{focus:!0})}async function C(w){const x=t.servers.get(w.server);if(!(!(x!=null&&x.connected)||i())){l(w.key);try{const D=await x.client.session.create({location:{directory:w.directory}},{signal:t.signal});t.signal.aborted||y(x,D)}catch(D){t.signal.aborted||t.toast.show({variant:"error",title:t.t("createFailed"),description:D instanceof Error?D.message:String(D)})}finally{l(void 0)}}}async function A(w,x){var _,m,s,k,v;const{key:D,sessionID:L}=x;if(!L||t.signal.aborted||w==="archive"&&$[D])return;const p=t.servers.get(x.server);if(!(p!=null&&p.connected))return;const E={signal:t.signal};try{switch(w){case"showInList":I(x),t.stores.view.update(o=>{o.tree=!1});return;case"pin":case"unpin":r.update(o=>{o.pinned=o.pinned.filter(h=>h!==D),w==="pin"&&o.pinned.unshift(D)});return;case"markUnread":r.update(o=>{o.unread.includes(D)||o.unread.push(D)});return;case"markRead":{const o=x.time.idle;o!==void 0&&me(x)&&(await p.client.session.view({sessionID:L,idle:o},E),(_=n(x.server))==null||_.markViewed(L,o)),d(D);return}case"archive":{z(D,!0),await be(t,x,!0)&&((m=n(x.server))==null||m.forget(L));return}case"delete":{if(!await t.dialogs.confirm({title:t.t("deleteTitle"),description:t.t("deleteDescription",{name:x.title||t.t("untitled")}),confirm:t.t("deleteConfirm"),danger:!0})||t.signal.aborted||(await p.client.session.remove({sessionID:L},E),t.signal.aborted))return;(s=n(x.server))==null||s.forget(L),Fe(t,D),r.update(h=>{h.pinned=h.pinned.filter(S=>S!==D),h.unread=h.unread.filter(S=>S!==D)});return}case"export":{P(D);const o=await p.client.experimental.session.export({sessionID:L},E);if(t.signal.aborted)return;const h=(k=o.info.title)==null?void 0:k.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await t.system.save({name:`${h||L}.json`,content:JSON.stringify(o,null,2)});return}case"rename":{const o=(v=await t.dialogs.prompt({title:t.t("rename"),value:x.title,submit:t.t("save")}))==null?void 0:v.trim();o&&o!==x.title&&await p.client.session.update({sessionID:L,title:o},E);return}case"fork":{b(D);const o=await p.client.session.fork({sessionID:L},E);t.signal.aborted||y(p,o)}}}catch(o){if(t.signal.aborted)return;const h=o instanceof Error?o.message:String(o);t.toast.show({variant:"error",title:t.t(w==="fork"?"forkFailed":w==="rename"?"renameFailed":"actionFailed"),description:h.includes("Cannot fork empty session")?t.t("forkEmpty"):h})}finally{w==="fork"&&b(void 0),w==="export"&&P(void 0),w==="archive"&&z(D,void 0)}}return{creating:i,pending:a,exporting:f,archiving:$,createChat:C,open:I,clearUnread:d,run:A}}function fe(t){const n=t.slice(t.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const Ie=new WeakMap;function Je(t,n){let r=Ie.get(n);return r||(r=new Map(n.map(i=>[`${i.providerID}
${i.id}`,i])),Ie.set(n,r)),r.get(`${t.providerID}
${t.id}`)}function Te(t,n,r){var $,z,d;const i=n&&Je(t,n),l=(($=r==null?void 0:r.find(I=>I.id===t.providerID))==null?void 0:$.name)||t.providerID,a=(i==null?void 0:i.name)||t.id,b=fe(t.id)??(i&&(fe(i.modelID)??fe(i.family??"")??fe(a))),f=((d=(z=i==null?void 0:i.experimental)==null?void 0:z.speed)==null?void 0:d.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(t.id.split("/").at(-1)),P=[a,f&&!/\bfast\b/i.test(a)&&"Fast",l,t.variant].filter(Boolean).join(" · ");return{family:b,fast:f,label:P}}async function Qe(t,n,r){const i=[];let l;do{const a=await t.session.list({parentID:null,archived:r,order:"desc",limit:500,cursor:l},{signal:n});if(i.push(...a.data),!a.data.length||a.cursor.next===l)break;l=a.cursor.next??void 0}while(l);return i}function _e(t,n){return c.createMemo(c.mapArray(()=>t.servers.list().map(r=>t.servers.get(r)).filter(r=>!!r),r=>et(r,n==="archive")))}function Ze(t){const n=new Set;function r(i){for(const l of i)n.has(l)||(n.add(l),Promise.allSettled([t.permission.sync(l),t.form.sync(l),t.pending.sync(l)]))}r(c.untrack(()=>[...t.permission.sessions(),...t.form.sessions()])),c.createEffect(()=>r(t.active()))}function et(t,n){const[r,i]=c.createSignal([]),l=c.createMemo(()=>{const m=r(),s=new Set(m.map(k=>k.id));return[...m,...t.data.project.list().filter(k=>!s.has(k.id))]}),[a,b]=c.createSignal([]),[f,P]=c.createSignal(!0),[$,z]=c.createSignal(!1),[d,I]=c.createSignal(0),y=new Map,C=new Map;let A=!1;function w(){b(c.untrack(()=>Array.from(y.values(),([m])=>m())))}function x(m){var s;return(s=y.get(m))==null?void 0:s[0]()}const[D,L]=re.createStore({});function p(m,s){L(m,{id:s.id,providerID:s.providerID,variant:s.variant})}function E(m,s){A?C.delete(m):C.set(m,null),c.batch(()=>{if(!s||s.parentID||s.time.archived!==void 0!==n){L(m,void 0),y.delete(m)&&w();return}const k=y.get(m);if(k){const[v,o]=k,h=!qe(v(),s);if(o(s),!n&&!h)return}else y.set(m,c.createSignal(s));w()})}function _(m,s){const k=x(m);k&&E(m,{...k,time:{...k.time,viewed:s}})}return J.createKeyed(()=>t.connected&&{data:t.data,client:t.client,attempt:d()},({data:m,client:s})=>{const k=new AbortController,{signal:v}=k;c.onCleanup(()=>k.abort()),A=!1,C.clear(),L(re.reconcile({})),P(!0),z(!1),n||Ze(m.session);const o=new Map;c.onCleanup(m.on("project.updated",({data:u})=>{o.set(u.id,u),A&&i([...o.values()])}));async function h(u){const T=Symbol();if(C.set(u,T),await Promise.resolve(),!(v.aborted||T!==C.get(u)))try{const g=await s.session.get({sessionID:u},{signal:v});!v.aborted&&T===C.get(u)&&E(u,g)}catch{!v.aborted&&T===C.get(u)&&z(!0)}}c.onCleanup(m.on("session.archived",({data:u})=>n?void h(u.sessionID):E(u.sessionID))),c.onCleanup(m.on("session.unarchived",({data:u})=>n?E(u.sessionID):void h(u.sessionID))),c.onCleanup(m.on("session.deleted",({data:u})=>E(u.sessionID)));const S=u=>y.has(u)||(C.has(u)?!!C.get(u):!A);for(const u of["session.moved","session.renamed"])c.onCleanup(m.on(u,T=>{const g=T.data.sessionID;S(g)&&h(g)}));if(!n){c.onCleanup(m.on("session.created",u=>{u.data.parentID||h(u.data.sessionID)})),c.onCleanup(m.on("session.forked",u=>void h(u.data.sessionID))),c.onCleanup(m.on("session.model.selected",({data:{sessionID:u,model:T}})=>{S(u)&&p(u,T)}));for(const u of["session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])c.onCleanup(m.on(u,T=>{if(T.type==="session.execution.interrupted"&&T.data.reason==="shutdown")return;const g=T.data.sessionID;S(g)&&h(g)}))}Promise.all([Qe(s,v,n),s.project.list({archived:!0},{signal:v})]).then(([u,T])=>{if(!v.aborted){for(const g of T)o.has(g.id)||o.set(g.id,g);for(const g of y.keys())C.has(g)||y.delete(g);for(const g of u)g.parentID||g.time.archived!==void 0!==n||C.has(g.id)||y.set(g.id,c.createSignal(g));A=!0;for(const[g,H]of C)H||C.delete(g);c.batch(()=>{i([...o.values()]),w(),P(!1)})}},()=>{v.aborted||(P(!1),z(!0))})}),{server:t,projects:l,sessions:a,chat:x,loading:f,failed:$,selections:D,selectModel:p,markViewed:_,forget:m=>E(m),remember:m=>E(m.id,m),retry:()=>I(m=>m+1)}}var tt=e.template('<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.25 stroke-linejoin=round stroke-linecap=round aria-hidden=true><path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75">'),nt=e.template("<div class=ocft-archive-item><button type=button class=ocft-archive-open><span class=ocft-model aria-hidden=true></span><span class=ocft-archive-copy><span class=ocft-label></span><span class=ocft-archive-meta><span class=ocft-label></span></span></span></button><time></time><button type=button class=ocft-restore><span>"),ot=e.template("<span class=ocft-spinner>"),rt=e.template("<button type=button>"),De=e.template("<div class=ocft-archive-message role=status>"),it=e.template("<div class=ocft-archive-page><div class=ocft-archive-tools><div class=ocft-archive-search><input type=text aria-keyshortcuts=/ autocomplete=off>"),at=e.template("<span class=ocft-archive-count>"),ct=e.template("<kbd>/"),st=e.template("<div class=ocft-archive-message role=alert> · ");const he=50;function lt(t){const{ctx:n}=t,{ui:r}=n,i=_e(n,"archive"),l=c.createMemo(()=>i().filter(o=>o.server.connected)),a=()=>l().some(o=>o.loading()),b=c.createMemo(()=>Re(l().map(o=>({server:o.server.id,projects:o.projects(),sessions:o.sessions()})),n.t("untitled"))),[f,P]=c.createSignal(""),[$,z]=c.createSignal(""),[d,I]=c.createSignal(he),[y,C]=re.createStore({}),[A,w]=c.createSignal(new Date);let x;function D(o){const h=n.servers.get(o.server);return h&&!h.builtin?`${o.title} · ${h.name}`:o.title}const L=c.createMemo(()=>{const o=new Set,h=new Set;for(const S of b().projects){const u=D(S);o.has(u)&&h.add(u),o.add(u)}return[{value:"",label:n.t("allProjects")},...b().projects.map(S=>{const u=D(S);return{value:S.key,label:h.has(u)?`${u} · ${S.directory}`:u}})]}),p=c.createMemo(()=>L().some(o=>o.value===$())?$():""),E=c.createMemo(()=>Ue(b().chats,f(),p())),_=c.createMemo(()=>We(E().slice(0,d()),A())),m=c.createMemo(()=>{const o=n.locale.locale();return{time:new Intl.DateTimeFormat(o,{hour:"2-digit",minute:"2-digit"}),date:new Intl.DateTimeFormat(o,{day:"numeric",month:"short"}),full:new Intl.DateTimeFormat(o,{dateStyle:"medium",timeStyle:"short"})}});c.onMount(()=>{function o(u){u.key!=="/"||u.ctrlKey||u.altKey||u.metaKey||u.defaultPrevented||u.target instanceof Element&&u.target.closest("input, textarea, [contenteditable], [role=listbox]")||x.getClientRects().length&&(u.preventDefault(),x.focus())}document.addEventListener("keydown",o),c.onCleanup(()=>document.removeEventListener("keydown",o));function h(){const u=new Date;return u.setHours(24,0,0,0),setTimeout(()=>{w(new Date),S=h()},u.getTime()-Date.now())}let S=h();c.onCleanup(()=>clearTimeout(S))});function s(o,h){P(o),z(h),I(he)}async function k(o){if(y[o.key])return;C(o.key,!0);const h=o.project.server,S=o.chat.id,u=await be(n,{server:h,sessionID:S,key:o.key,title:o.title},!1),T=l().find(g=>g.server.id===h);u&&(T==null?void 0:T.chat(S))===o.chat&&T.forget(S),C(o.key,void 0)}function v(o){const{row:h}=o,{chat:S,project:u,title:T}=h,g=S.model&&Te(S.model),H=()=>n.t("restoreChat",{name:T}),F=new Date(h.archived);return(()=>{var q=nt(),R=q.firstChild,W=R.firstChild,te=W.nextSibling,Y=te.firstChild,N=Y.nextSibling,M=N.firstChild,U=R.nextSibling,V=U.nextSibling,O=V.firstChild;return R.$$click=()=>n.tabs.open({server:u.server,id:S.id},{focus:!0}),e.insert(W,e.createComponent(r.Icon,{get name(){return e.memo(()=>!!(g!=null&&g.family))()?n.icons[g.family]:g?"models":"comment"}})),e.insert(Y,T),e.insert(M,()=>D(u)),e.insert(N,e.createComponent(c.Show,{get when(){return S.fork},get children(){return e.createComponent(r.Icon,{name:"fork",size:"small"})}}),null),e.insert(U,()=>(o.earlier?m().date:m().time).format(F)),V.$$click=B=>{B.detail<=1&&k(h)},e.insert(V,e.createComponent(c.Show,{get when(){return!y[h.key]},get fallback(){return ot()},get children(){return tt()}}),O),e.insert(O,()=>n.t("restore")),e.effect(B=>{var Q=[T,u.directory,g==null?void 0:g.label].filter(Boolean).join(`
`),ne=g==null?void 0:g.family,G=F.toISOString(),j=m().full.format(F),K=H(),ee=H(),Z=y[h.key];return Q!==B.e&&e.setAttribute(R,"title",B.e=Q),ne!==B.t&&e.setAttribute(W,"data-family",B.t=ne),G!==B.a&&e.setAttribute(U,"datetime",B.a=G),j!==B.o&&e.setAttribute(U,"title",B.o=j),K!==B.i&&e.setAttribute(V,"aria-label",B.i=K),ee!==B.n&&e.setAttribute(V,"title",B.n=ee),Z!==B.s&&(V.disabled=B.s=Z),B},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),q})()}return e.createComponent(r.SettingsLayout,{get title(){return n.t("archiveTitle")},get actions(){return e.createComponent(c.Show,{get when(){return e.memo(()=>!!l().length)()&&!a()},get children(){var o=at();return e.insert(o,()=>E().length),o}})},get children(){var o=it(),h=o.firstChild,S=h.firstChild,u=S.firstChild;e.insert(S,e.createComponent(r.Icon,{name:"magnifying-glass"}),u),u.$$keydown=g=>{g.key!=="Escape"||!f()||(g.stopPropagation(),s("",p()))},u.$$input=g=>s(g.currentTarget.value,p());var T=x;return typeof T=="function"?e.use(T,u):x=u,e.setAttribute(u,"spellcheck",!1),e.insert(S,e.createComponent(c.Show,{get when(){return f()},get fallback(){return ct()},get children(){var g=rt();return g.$$click=()=>{s("",p()),x.focus()},e.insert(g,e.createComponent(r.Icon,{name:"close",size:"small"})),e.effect(()=>e.setAttribute(g,"aria-label",n.t("clearFilters"))),g}}),null),e.insert(h,e.createComponent(r.Select,{class:"ocft-archive-select",get label(){return n.t("allProjects")},get options(){return L()},get value(){return p()},onChange:g=>s(f(),g)}),null),e.insert(o,e.createComponent(c.For,{get each(){return l()},children:g=>e.createComponent(c.Show,{get when(){return g.failed()},get children(){var H=st(),F=H.firstChild;return e.insert(H,()=>g.server.name,F),e.insert(H,()=>n.t("failed"),null),e.insert(H,e.createComponent(r.Button,{get onClick(){return g.retry},get children(){return n.t("retry")}}),null),H}})}),null),e.insert(o,e.createComponent(c.Show,{get when(){return!l().length||a()},get children(){var g=De();return e.insert(g,()=>n.t(l().length?"loading":"offline")),g}}),null),e.insert(o,e.createComponent(c.Show,{get when(){return e.memo(()=>!!(l().length&&!a()&&!E().length))()&&!l().some(g=>g.failed())},get children(){var g=De();return e.insert(g,e.createComponent(c.Show,{get when(){return f()||p()},get fallback(){return n.t("archiveEmpty")},get children(){return[e.memo(()=>n.t("noMatches")),e.createComponent(r.Button,{onClick:()=>s("",""),get children(){return n.t("clearFilters")}})]}})),g}}),null),e.insert(o,e.createComponent(c.For,{each:Ne,children:g=>e.createComponent(c.Show,{get when(){return _()[g].length},get children(){return e.createComponent(r.SettingsSection,{get title(){return n.t(g)},get children(){return e.createComponent(c.For,{get each(){return _()[g]},children:H=>e.createComponent(v,{row:H,earlier:g==="earlier"})})}})}})}),null),e.insert(o,e.createComponent(c.Show,{get when(){return E().length>d()},get children(){return e.createComponent(r.Button,{onClick:()=>I(g=>g+he),get children(){return n.t("showMore")}})}}),null),e.effect(g=>{var H=n.t("archiveSearch"),F=n.t("archiveSearch");return H!==g.e&&e.setAttribute(u,"aria-label",g.e=H),F!==g.t&&e.setAttribute(u,"placeholder",g.t=F),g},{e:void 0,t:void 0}),e.effect(()=>u.value=f()),o}})}e.delegateEvents(["click","input","keydown"]);const dt=`.ocft-archive-page {
  --ocft-text: var(--v2-text-text-base, CanvasText);
  --ocft-subtle: var(--v2-text-text-muted, GrayText);
  --ocft-line: var(--v2-border-border-muted, #8884);
  --ocft-hover: var(--v2-overlay-simple-overlay-hover, #8882);
  --ocft-icon: 16px;
  container: ocft-archive / inline-size;
  display: flex;
  flex-direction: column;
  gap: 22px;
  color: var(--ocft-text);
  font-size: 13px;
  line-height: 18px;
}

.ocft-archive-count {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--v2-text-text-muted, GrayText);
  background: var(--v2-overlay-simple-overlay-hover, #8882);
  border-radius: 6px;
  padding: 2px 7px;
}

.ocft-archive-tools, .ocft-archive-search, .ocft-archive-item, .ocft-archive-open,
.ocft-archive-meta, .ocft-restore, .ocft-archive-message {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 10px;
}

.ocft-archive-search, .ocft-restore {
  padding-inline: 10px;
  border: 1px solid var(--ocft-line);
  border-radius: 8px;
}
.ocft-archive-search {
  height: 34px;
  flex: 1;
  gap: 7px;
  color: var(--ocft-subtle);
}
.ocft-archive-search:focus-within, .ocft-archive-page button:focus-visible {
  outline: 1px solid var(--v2-border-border-focus, Highlight);
  outline-offset: -1px;
}
.ocft-archive-search input {
  flex: 1;
  min-width: 0;
  background: none;
  border: 0;
  outline: none;
  color: var(--ocft-text);
  font: inherit;
}
.ocft-archive-search kbd {
  font-size: 11px;
  padding-inline: 4px;
  border: 1px solid var(--ocft-line);
  border-radius: 4px;
}
.ocft-archive-select { max-width: 43%; min-width: 0; }
.ocft-archive-item { min-height: 60px; }
.ocft-archive-item + .ocft-archive-item { border-top: 1px solid var(--ocft-line); }
.ocft-archive-open, .ocft-restore, .ocft-archive-search button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: transparent;
}
.ocft-archive-open {
  flex: 1;
  text-align: start;
  padding-block: 10px;
  border-radius: 6px;
}
.ocft-archive-open:hover .ocft-archive-copy > .ocft-label { text-decoration: underline; text-underline-offset: 3px; }
.ocft-archive-copy { min-width: 0; display: grid; gap: 3px; font-weight: 500; }
.ocft-archive-meta, .ocft-archive-item time {
  gap: 6px;
  font-size: 12px;
  font-weight: 400;
  color: var(--ocft-subtle);
}
.ocft-archive-item time { font-variant-numeric: tabular-nums; white-space: nowrap; margin-inline-end: 4px; }
.ocft-restore {
  justify-content: center;
  flex: none;
  height: 30px;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
}
.ocft-restore:enabled:hover { background: var(--ocft-hover); }
.ocft-restore:disabled { opacity: .55; cursor: default; }
.ocft-archive-message { justify-content: center; color: var(--ocft-subtle); padding-block: 20px; flex-wrap: wrap; }
.ocft-archive-page > button { align-self: center; }

@container ocft-archive (width < 440px) {
  .ocft-restore { width: 30px; padding: 0; }
  .ocft-restore > span:last-child, .ocft-archive-search kbd { display: none; }
  .ocft-archive-item, .ocft-archive-open { gap: 7px; }
}
@container ocft-archive (width < 325px) {
  .ocft-archive-tools { flex-direction: column; align-items: stretch; }
  .ocft-archive-search { flex: none; }
  .ocft-archive-select { max-width: 100%; }
  .ocft-archive-item time { display: none; }
}
`,ft='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',ut='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',ht='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',pt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',vt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',gt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',mt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',bt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',wt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',yt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',kt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',xt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',Ct='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',St={claude:ft,codex:ut,deepseek:ht,gemini:pt,gemma:vt,grok:gt,kimi:mt,meta:bt,minimax:wt,mistral:yt,openai:kt,qwen:xt,zai:Ct};function ze(){const t=document.getElementById("vertical-tabs-sidebar");return t==null?void 0:t.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function $t(t){const[n,r]=c.createSignal(ze());let i;J.createKeyed(n,a=>{const b=document.createElement("div");b.className="ocft-host",i=b,a.before(b),c.onCleanup(()=>{i=void 0,b.remove()}),e.insert(b,t())});const l=new MutationObserver(()=>{const a=n();if(a!=null&&a.isConnected){i&&i.nextElementSibling!==a&&a.before(i);return}r(ze())});l.observe(document.body,{childList:!0,subtree:!0}),c.onCleanup(()=>l.disconnect())}function jt(t,n){const{folders:r,hiddenProjects:i}=t.stores,[l,a]=c.createSignal(!1),b=()=>t.servers.get("sidecar"),f=()=>{var d;return!!t.desktop&&!!((d=b())!=null&&d.connected)};function P(d){return i.value.includes(d)&&i.set(i.value.filter(I=>I!==d)),d}function $(d){const I=le(d.server,d.directory);i.value.includes(I)||(i.update(y=>{y.push(I)}),t.toast.show({title:t.t("projectHidden"),description:d.title,actions:[{label:t.t("undo"),run:()=>P(I)}]}))}async function z(){if(!l()){a(!0);try{const d=n();if(d.length){const w=await t.dialogs.select({title:t.t("addProject"),options:[...f()?[{title:t.t("pickFolder"),value:"pick"}]:[],...d.map(({server:x,directory:D,title:L})=>{var p;return{title:L,value:le(x,D),group:t.t("hiddenProjects"),description:x==="sidecar"?D:`${((p=t.servers.get(x))==null?void 0:p.name)??x} · ${D}`}})]});if(!w||t.signal.aborted)return;if(w!=="pick")return P(w)}const I=b();if(!t.desktop||!(I!=null&&I.connected))return;const[y]=await t.desktop.pick({directory:!0,title:t.t("addProject")});if(!y||t.signal.aborted)return;const{project:C}=await I.client.location.get({location:{directory:y}},{signal:t.signal});if(t.signal.aborted)return;const A=C.id==="global"?C.directory:C.canonical;if(C.id==="global"&&!r.value.includes(A)&&r.update(w=>{w.push(A)}),I.data.project.invalidate(),await I.data.project.sync(),!t.signal.aborted)return P(le(I.id,A))}catch(d){t.signal.aborted||t.toast.show({variant:"error",title:t.t("projectFailed"),description:d instanceof Error?d.message:String(d)})}finally{a(!1)}}}return{add:z,hide:$,canAdd:()=>!l()&&(f()||n().length>0)}}function de(t,n){return t===n||t.length===n.length&&t.every((r,i)=>r===n[i])}function At(t,n,r){const i=new Set(n),l=new Set(r),a=new Set(t);return[...t.filter(b=>!l.has(b)&&!i.has(b)),...r.filter(b=>a.has(b)&&!i.has(b)),...i]}function Mt(t,n,r,i=r){let l=0;for(let a=0;a<t.length;a++){if(a===r)continue;const b=t[a]+(a<r?4:-4)+(l<i?-2:2);if(n<b)break;l++}return l}function It(t,n,r){if(n===r.key||!t.includes(n))return;const i=t.filter(b=>b!==n),l=i.indexOf(r.key);if(l<0)return;const a=r.side==="before"?l:l+1;if(t[a]!==n)return i.splice(a,0,n),i}function Dt(t,n){return Ye(n,t.family(n),r=>{var i,l;if((i=t.permission.list(r))!=null&&i.length)return"approval";if((l=t.form.list(r))!=null&&l.some(({metadata:a})=>(a==null?void 0:a.kind)==="question"||(a==null?void 0:a.kind)==="websearch.provider"||(a==null?void 0:a.kind)==="mcp-elicitation"))return"question";if(t.status(r)==="running"||t.pending.list(r).some(a=>a.type!=="synthetic"))return"working"})}function pe(t){return c.createSelector(()=>new Set(t()),(n,r)=>r.has(n))}function zt(t){const{view:n,marks:r,projectOrder:i}=t.stores,l=_e(t,"active"),a=c.createMemo(()=>new Map(l().map(v=>[v.server.id,v]))),b=v=>a().get(v),f=Xe(t,b),P=c.createMemo(()=>[...r.value.pinned],[],{equals:de}),$=pe(P),z=pe(()=>r.value.unread),d=pe(()=>n.value.collapsed),I=c.createMemo(()=>Ke(l().map(({server:v,projects:o,sessions:h})=>({server:v.id,projects:o(),folders:v.builtin?t.stores.folders.value:void 0,sessions:h()})),P())),y=c.createMemo(v=>At(I().projects,i.value,v),[]),C=c.createMemo(()=>He(y(),I().rows,t.stores.hiddenProjects.value)),A=c.createMemo(()=>C().visible,[],{equals:de}),w=jt(t,()=>C().hidden);function x(v,o){const h=It(y(),v,o);h&&i.set(h)}function D(v){const o=new Set(n.value.collapsed);o.delete(v)||o.add(v),n.set({...n.value,collapsed:[...o]})}const L=c.createMemo(()=>{var v,o,h;return((v=t.sessions.current())==null?void 0:v.key)??((h=(o=t.tabs.list().find(S=>S.active))==null?void 0:o.session)==null?void 0:h.key)}),p=c.createMemo(()=>Oe(I().rows,L()??"")),E=c.createSelector(L),_=c.createSelector(f.pending);J.createKeyed(L,f.clearUnread),c.createEffect(()=>{var h,S;const v=t.sessions.current(),o=(h=t.screen.current())==null?void 0:h.composer.model();!(v!=null&&v.server.connected)||!o||(S=b(v.server.id))==null||S.selectModel(v.id,{id:o.modelID,providerID:o.providerID,variant:o.variant})});function m(v){return b(v.server).chat(v.sessionID)}function s(v,o){const h=b(v),S=(h==null?void 0:h.selections[o.id])??o.model;if(!S)return;const u=h!=null&&h.server.connected?h.server.data.location:void 0,{directory:T}=o.location,g=(u==null?void 0:u.model.list({directory:T}))??(u==null?void 0:u.model.list()),H=(u==null?void 0:u.provider.list({directory:T}))??(u==null?void 0:u.provider.list());return Te(S,re.unwrap(g),re.unwrap(H))}function k(v){const o=t.servers.get(v.server);if(o!=null&&o.connected){const h=Dt(o.data.session,v.sessionID);if(h)return h}return _(v.key)?"forking":Ge(m(v),E(v.key),z(v.key))}return{indexes:l,tree:I,projects:A,move:x,toggle:D,collapsed:d,current:L,currentPath:p,active:E,pinned:$,manuallyUnread:z,chat:m,modelFor:s,statusOf:k,actions:f,projectActions:w}}const Pt=J.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var Lt=e.template("<button type=button role=menuitem>"),Et=e.template("<div class=ocft-menu popover=manual role=menu>"),ve=e.template("<div role=separator>");const Ft={newChat:"plus",hideProject:"outline-eye-slash",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function Tt(t,n){const r=t.ui,{pending:i,creating:l,exporting:a,archiving:b,createChat:f,run:P}=n.actions,[$,z]=c.createSignal(),d=c.createSelector(()=>{var p;return(p=$())==null?void 0:p.key}),I=p=>n.manuallyUnread(p.key)||me(p);let y,C;function A(){y.hidePopover(),C=void 0,z(void 0)}c.createEffect(()=>{const p=$();p&&!n.tree().rows.has(p.key)&&A()}),J.createKeyed($,()=>{var m;const p=new AbortController,E={capture:!0,signal:p.signal},_=s=>{const k=s.composedPath();k.includes(y)||(C==null?void 0:C.ariaHasPopup)==="menu"&&k.includes(C)||A()};document.addEventListener("pointerdown",_,E),document.addEventListener("focusin",_,E),(m=y.parentElement)==null||m.addEventListener("scroll",A,{signal:p.signal}),window.addEventListener("blur",A,{signal:p.signal}),c.onCleanup(()=>p.abort())});function w(p,E){(p.key==="ContextMenu"||p.shiftKey&&p.key==="F10")&&x(p,E())}function x(p,E){var o;p.preventDefault(),p.stopPropagation();const _=p.currentTarget;if(p.type==="click"&&C===_)return A();C=p.type==="click"?_:p.type==="keydown"?p.target:void 0;const m=_.getBoundingClientRect(),s=p instanceof MouseEvent&&p.type==="contextmenu"&&(p.clientX||p.clientY),k=s?p.clientX:m.right,v=s?p.clientY:m.bottom+3;z(E),y.showPopover(),y.style.left=`${Math.max(4,Math.min(k,innerWidth-y.offsetWidth-4))}px`,y.style.top=`${Math.max(4,Math.min(v,innerHeight-y.offsetHeight-4))}px`,(o=y.querySelector("button:enabled"))==null||o.focus({preventScroll:!0})}function D(p){var k;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation();const v=C;A(),v==null||v.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(p.key))return;p.preventDefault();const E=[...y.querySelectorAll("button:enabled")],_=E.findIndex(v=>v===document.activeElement),m=p.key==="ArrowDown"?1:-1,s=p.key==="Home"?0:p.key==="End"?E.length-1:_+m;(k=E[(s+E.length)%E.length])==null||k.focus()}function L(p){const E=()=>{const m=$(),s=p.action;A(),m&&(s==="hideProject"?m.sessionID===void 0&&n.projectActions.hide(m):s==="newChat"?m.sessionID===void 0&&f(m):m.sessionID!==void 0&&P(s,m))},_=()=>p.action==="newChat"?"untitled":p.action==="fork"&&i()?"forking":p.action;return(()=>{var m=Lt();return m.$$click=E,e.insert(m,e.createComponent(r.Icon,{get name(){return Ft[p.action]}}),null),e.insert(m,()=>t.t(_()),null),e.effect(s=>{var k=p.disabled,v=p.action==="delete";return k!==s.e&&(m.disabled=s.e=k),v!==s.t&&m.classList.toggle("ocft-danger",s.t=v),s},{e:void 0,t:void 0}),m})()}return{show:x,keydown:w,isSelected:d,element:(()=>{var p=Et();p.$$keydown=D;var E=y;return typeof E=="function"?e.use(E,p):y=p,e.insert(p,e.createComponent(c.Show,{get when(){return $()},keyed:!0,children:_=>_.sessionID===void 0?[e.createComponent(L,{action:"newChat",get disabled(){var m;return!((m=t.servers.get(_.server))!=null&&m.connected)||!!l()}}),ve(),e.createComponent(L,{action:"hideProject"})]:[e.createComponent(L,{action:"fork",get disabled(){return!!i()}}),e.createComponent(L,{action:"rename"}),e.createComponent(L,{action:"export",get disabled(){return!!a()}}),ve(),e.createComponent(L,{get action(){return n.pinned(_.key)?"unpin":"pin"}}),e.createComponent(L,{get action(){return I(_)?"markRead":"markUnread"}}),e.createComponent(L,{action:"showInList"}),ve(),e.createComponent(L,{action:"archive",get disabled(){var m;return b[_.key]||!((m=t.servers.get(_.server))!=null&&m.connected)}}),e.createComponent(L,{action:"delete"})]})),e.effect(()=>{var _;return e.setAttribute(p,"aria-label",((_=$())==null?void 0:_.title)||t.t("untitled"))}),p})()}}e.delegateEvents(["click","keydown"]);function _t(t,n,r){const[i,l]=c.createSignal(),[a,b]=c.createSignal();let f,P=!1;c.onCleanup(()=>f==null?void 0:f()),c.createEffect(()=>{const d=i();d&&!de(d.keys,n())&&(f==null||f())});function $(d,I){if(d.button!==0||!d.isPrimary||d.ctrlKey)return;f==null||f(),P=!1;const y=n(),C=y.indexOf(I);if(y.length<2||C<0||d.target.closest(".ocft-chevron"))return;const A=d.currentTarget,w=t(),x=[...w.querySelectorAll(".ocft-roots > .ocft-project")],D=x.map(F=>F.firstElementChild),{pointerId:L,clientY:p}=d,E=new AbortController,_={signal:E.signal,capture:!0};let m=d,s=0,k=0,v=0,o=0;const h=w.scrollTop;let S=C;function u(){i()&&!s&&(s=requestAnimationFrame(g))}function T(F,q,R){const W=Math.min(30,F.height/4),te=Math.max(0,q-F.bottom+W)-Math.max(0,F.top+W-q),Y=q-p+w.scrollTop-h,N=te*Y>0?Math.sign(te):0;N!==o&&(o=N,v=R);const M=Math.min(32,R-k);if(k=R,!N)return;if(R-v<160)return u();const U=w.scrollTop;w.scrollTop+=N*(te/W)**2*M*.36,U!==w.scrollTop&&u()}function g(F){var ne,G,j,K;s=0;const q=w.getBoundingClientRect(),{clientX:R,clientY:W}=m;if(!(R>=q.left&&R<=q.right&&W>=q.top&&W<=q.bottom)){o=0,S=C,b(void 0);return}F!==void 0&&T(q,W,F);const Y=D.map(ee=>{const Z=ee.getBoundingClientRect();return(Z.top+Z.bottom)/2});if(S=Mt(Y,W,C,S),S===C){b(void 0);return}const N=S<C?S:S+1,M=(ne=x[N-1])==null?void 0:ne.getBoundingClientRect().bottom,U=(G=x[N])==null?void 0:G.getBoundingClientRect().top,V=M===void 0?U:U===void 0?M:(M+U)/2,O=Math.max(4,Math.min(V-q.top,q.height-4)),B=Math.round(w.scrollTop+O),Q=V<q.top?"top":V>q.bottom?"bottom":void 0;(((j=a())==null?void 0:j.top)!==B||((K=a())==null?void 0:K.edge)!==Q)&&b({top:B,edge:Q})}function H(F=!1){E.abort(),cancelAnimationFrame(s),A.hasPointerCapture(L)&&A.releasePointerCapture(L),f=void 0,b(void 0);try{if(!F||S===C||!de(y,n()))return;const q=w.scrollTop;r(I,{key:y[S],side:S<C?"before":"after"}),w.scrollTop=q,matchMedia("(prefers-reduced-motion: reduce)").matches||A.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{l(void 0)}}f=()=>H(),A.setPointerCapture(L),window.addEventListener("pointermove",F=>{if(F.pointerId===L){if(!P){if(Math.abs(F.clientY-p)<6)return;if(P=!0,!de(y,n()))return H();l({keys:y,source:I})}m=F,u()}},_),window.addEventListener("pointerup",F=>{F.pointerId===L&&(cancelAnimationFrame(s),m=F,i()&&g(),H(!0))},_),window.addEventListener("keydown",F=>{F.key==="Escape"&&(F.preventDefault(),F.stopPropagation(),P=!0,H())},_),window.addEventListener("blur",f,{signal:E.signal});for(const F of["pointercancel","lostpointercapture"])window.addEventListener(F,q=>{q.pointerId===L&&H()},_);w.addEventListener("scroll",u,_)}function z(d,I){if(!d.altKey||d.metaKey||d.ctrlKey||f||d.key!=="ArrowUp"&&d.key!=="ArrowDown")return;d.preventDefault(),d.stopPropagation();const y=d.key==="ArrowUp",C=n()[n().indexOf(I)+(y?-1:1)];if(!C)return;const A=d.currentTarget;r(I,{key:C,side:y?"before":"after"}),A.focus({preventScroll:!0}),A.scrollIntoView({block:"nearest"})}return{dragging:()=>{var d;return(d=i())==null?void 0:d.source},marker:a,start:$,keydown:z,clicked:d=>!P||d.detail===0}}var Pe=e.template("<span class=ocft-spinner>"),qt=e.template("<span class=ocft-status role=img>"),Bt=e.template("<span class=ocft-status-dot>"),Ht=e.template("<span class=ocft-server>"),Le=e.template("<ul class=ocft-children>"),Vt=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),Kt=e.template("<button type=button class=ocft-disclosure>"),Ot=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),Rt=e.template("<span class=ocft-pin role=img>"),Ut=e.template("<span class=ocft-extras>"),Nt=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts=Shift+F10><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),Wt=e.template("<span class=ocft-count>#"),Yt=e.template("<div class=ocft-notice role=status>"),Gt=e.template("<div class=ocft-tree><ul class=ocft-roots>"),Xt=e.template("<button type=button class=ocft-notice> · "),Jt=e.template("<div class=ocft-drop-line aria-hidden=true>");function Qt(t){var b,f,P;if(t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.defaultPrevented)return;const n=".ocft-name",r=t.target.closest("li"),i=r==null?void 0:r.querySelector(n);if(!r||!i||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),t.key==="ArrowUp"||t.key==="ArrowDown"){const $=[...t.currentTarget.querySelectorAll(n)];(b=$[$.indexOf(i)+(t.key==="ArrowUp"?-1:1)])==null||b.focus();return}const l=t.key==="ArrowRight",a=r.querySelector(":scope > .ocft-row > .ocft-disclosure")??i;if(a.ariaExpanded===String(!l))a.click(),i.focus({preventScroll:!0});else{const $=l?r.querySelector("ul"):(f=r.parentElement)==null?void 0:f.closest("li");(P=$==null?void 0:$.querySelector(n))==null||P.focus()}}function Zt(t){const{ctx:n,state:r}=t,{ui:i}=n,l=n.stores.view,{indexes:a,tree:b,projects:f,current:P,currentPath:$,collapsed:z,toggle:d,statusOf:I}=r,{creating:y,createChat:C,archiving:A}=r.actions;let w;const x=_t(()=>w,f,r.move),D=Tt(n,r),L=c.createMemo(()=>n.list(Pt));function p(s){var k;return`${((k=r.chat(s.row).title)==null?void 0:k.trim())||n.t("untitled")} — ${n.t(`status.${s.status}`)}`}function E(s){return(()=>{var k=qt();return e.insert(k,e.createComponent(c.Switch,{get fallback(){return Bt()},get children(){return[e.createComponent(c.Match,{get when(){return s.state==="working"||s.state==="forking"},get children(){return Pe()}}),e.createComponent(c.Match,{get when(){return s.state==="approval"},get children(){return e.createComponent(i.Icon,{name:"shield",size:"small"})}}),e.createComponent(c.Match,{get when(){return s.state==="question"},get children(){return e.createComponent(i.Icon,{name:"comment",size:"small"})}}),e.createComponent(c.Match,{get when(){return s.state==="failed"},get children(){return e.createComponent(i.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(c.Match,{get when(){return s.state==="interrupted"},get children(){return e.createComponent(i.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(c.Match,{get when(){return e.memo(()=>!!s.quiet)()&&s.state==="done"},get children(){return e.createComponent(i.Icon,{name:"check",size:"small"})}})]}})),e.effect(v=>{var o=!!s.quiet,h=s.state,S=s.label,u=s.label;return o!==v.e&&k.classList.toggle("ocft-quiet",v.e=o),h!==v.t&&e.setAttribute(k,"data-status",v.t=h),S!==v.a&&e.setAttribute(k,"aria-label",v.a=S),u!==v.o&&e.setAttribute(k,"title",v.o=u),v},{e:void 0,t:void 0,a:void 0,o:void 0}),k})()}J.createKeyed(()=>{const s=P();return s&&b().rows.has(s)&&s},()=>{const s=$(),k=l.value.collapsed.filter(o=>!s.has(o));k.length!==l.value.collapsed.length&&l.set({...l.value,collapsed:k});const v=requestAnimationFrame(()=>{var o;(o=w.querySelector('[aria-current="page"]'))==null||o.scrollIntoView({block:"nearest"})});c.onCleanup(()=>cancelAnimationFrame(v))});function _(s){const k=()=>b().rows.get(s.id),v=()=>n.servers.get(k().server),o=()=>!z(s.id),h=()=>k().children.length>0,S=()=>D.isSelected(s.id),u=()=>n.t("projectActions",{name:k().title}),T=c.createMemo(()=>!o()&&Me(k(),b().rows,!0,I)),g=()=>n.t("newIn",{name:k().title||k().directory});return(()=>{var H=Vt(),F=H.firstChild,q=F.firstChild,R=q.firstChild,W=R.nextSibling,te=W.nextSibling,Y=q.nextSibling,N=Y.nextSibling;return F.$$keydown=M=>D.keydown(M,k),F.$$contextmenu=M=>D.show(M,k()),q.$$click=M=>{h()&&x.clicked(M)&&d(s.id)},q.$$keydown=M=>x.keydown(M,s.id),q.$$pointerdown=M=>x.start(M,s.id),e.insert(R,e.createComponent(c.Show,{get when(){return h()},get children(){return e.createComponent(i.Icon,{get name(){return o()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(W,e.createComponent(i.Icon,{name:"folder"})),e.insert(te,()=>k().title),e.insert(q,e.createComponent(c.Show,{get when(){return a().length>1},get children(){var M=Ht();return e.insert(M,()=>{var U;return(U=v())==null?void 0:U.name}),M}}),null),e.insert(q,e.createComponent(c.Show,{get when(){return T()},children:M=>e.createComponent(E,{get state(){return M().status},get label(){return p(M())}})}),null),Y.$$click=M=>D.show(M,k()),e.insert(Y,e.createComponent(i.Icon,{name:"outline-dots"})),N.$$click=M=>{M.detail<=1&&C(k())},e.insert(N,e.createComponent(c.Show,{get when(){return y()===s.id},get fallback(){return e.createComponent(i.Icon,{name:"plus"})},get children(){return Pe()}})),e.insert(H,e.createComponent(c.Show,{get when(){return e.memo(()=>!!h())()&&o()},get children(){var M=Le();return e.insert(M,e.createComponent(c.For,{get each(){return k().children},children:U=>e.createComponent(m,{id:U,depth:0})})),M}}),null),e.effect(M=>{var ce;var U=x.dragging()===s.id,V=!!$().has(s.id),O=!!S(),B=le(k().server,k().directory),Q=k().directory,ne=f().length>1,G=h()?o():void 0,j=f().length>1?n.t("reorderProject"):void 0,K=S(),ee=u(),Z=u(),oe=g(),ie=g(),ae=!((ce=v())!=null&&ce.connected)||!!y();return U!==M.e&&H.classList.toggle("ocft-dragging",M.e=U),V!==M.t&&F.classList.toggle("ocft-current-project",M.t=V),O!==M.a&&F.classList.toggle("ocft-selected",M.a=O),B!==M.o&&e.setAttribute(F,"data-project",M.o=B),Q!==M.i&&e.setAttribute(q,"title",M.i=Q),ne!==M.n&&q.classList.toggle("ocft-movable",M.n=ne),G!==M.s&&e.setAttribute(q,"aria-expanded",M.s=G),j!==M.h&&e.setAttribute(W,"title",M.h=j),K!==M.r&&e.setAttribute(Y,"aria-expanded",M.r=K),ee!==M.d&&e.setAttribute(Y,"aria-label",M.d=ee),Z!==M.l&&e.setAttribute(Y,"title",M.l=Z),oe!==M.u&&e.setAttribute(N,"title",M.u=oe),ie!==M.c&&e.setAttribute(N,"aria-label",M.c=ie),ae!==M.w&&(N.disabled=M.w=ae),M},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0}),H})()}function m(s){const k=()=>b().rows.get(s.id),v=c.createMemo(()=>r.chat(k())),o=k().server,h=()=>n.servers.get(o),S=()=>r.active(s.id),u=()=>D.isSelected(s.id),T=()=>k().children,g=()=>!z(s.id),H=c.createMemo(()=>{var V;return(V=v().title)==null?void 0:V.trim()}),F=()=>H()||n.t("untitled"),q=()=>({key:s.id,server:o,sessionID:v().id,time:v().time,title:H()}),R=c.createMemo(()=>r.modelFor(o,v())),W=()=>{var O;const V=(O=R())==null?void 0:O.family;return V?n.icons[V]:R()?"models":"comment"},te=c.createMemo(()=>s.depth?F().match(/^(.+) \(fork #(\d+)\)$/):null),Y=c.createMemo(()=>Me(k(),b().rows,!g(),I)),N=()=>{var O;const{outcome:V}=v();return((O=Y())==null?void 0:O.status)??(V==="succeeded"?"done":V)},M=()=>{const V=Y();if(V&&V.row.key!==s.id)return p(V);const O=N();return O?n.t(`status.${O}`):""},U=()=>n.t(g()?"collapse":"expand",{name:F()});return(()=>{var V=Nt(),O=V.firstChild,B=O.firstChild,Q=B.firstChild,ne=Q.nextSibling,G=B.nextSibling;return O.$$keydown=j=>D.keydown(j,q),O.$$contextmenu=j=>D.show(j,q()),e.insert(O,e.createComponent(c.Show,{get when(){return T().length>0},get children(){var j=Kt();return j.$$click=()=>d(s.id),e.insert(j,e.createComponent(i.Icon,{get name(){return g()?"chevron-down":"chevron-right"},size:"small"})),e.effect(K=>{var ee=g(),Z=U(),oe=U();return ee!==K.e&&e.setAttribute(j,"aria-expanded",K.e=ee),Z!==K.t&&e.setAttribute(j,"aria-label",K.t=Z),oe!==K.a&&e.setAttribute(j,"title",K.a=oe),K},{e:void 0,t:void 0,a:void 0}),j}}),B),B.$$click=()=>r.actions.open(k()),e.insert(Q,e.createComponent(i.Icon,{get name(){return W()},size:"small"}),null),e.insert(Q,e.createComponent(c.Show,{get when(){var j;return(j=R())==null?void 0:j.fast},get children(){return Ot()}}),null),e.insert(ne,()=>{var j;return((j=te())==null?void 0:j[1])??F()}),e.insert(B,e.createComponent(c.Show,{get when(){return te()},children:j=>(()=>{var K=Wt();return K.firstChild,e.insert(K,()=>j()[2],null),K})()}),null),e.insert(B,e.createComponent(c.Show,{get when(){return r.pinned(s.id)},get children(){var j=Rt();return e.insert(j,e.createComponent(i.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(j,"aria-label",n.t("pinned"))),j}}),null),e.insert(B,e.createComponent(c.Show,{get when(){return N()},children:j=>e.createComponent(E,{get state(){return j()},get quiet(){return!Y()},get label(){return M()}})}),null),e.insert(O,e.createComponent(c.Show,{get when(){return L().length},get children(){var j=Ut();return e.insert(j,e.createComponent(c.For,{get each(){return L()},children:K=>e.createComponent(c.ErrorBoundary,{fallback:null,get children(){return e.createComponent(K.Badge,{server:o,get sessionID(){return v().id},get title(){return F()}})}})})),j}}),G),G.$$click=j=>{j.detail<=1&&r.actions.run("archive",q())},e.insert(G,e.createComponent(i.Icon,{name:"archive"})),e.insert(V,e.createComponent(c.Show,{get when(){return e.memo(()=>T().length>0)()&&g()},get children(){var j=Le();return e.insert(j,e.createComponent(c.For,{get each(){return T()},children:K=>e.createComponent(m,{id:K,get depth(){return s.depth+1}})})),j}}),null),e.effect(j=>{var Ce,Se,$e,je,Ae;var K=s.depth,ee=!!(S()||!g()&&$().has(s.id)),Z=!!u(),oe=[F(),(Ce=R())==null?void 0:Ce.label,M()].filter(Boolean).join(`
`),ie=(Se=R())==null?void 0:Se.label,ae=S()?"page":void 0,ce=($e=R())==null?void 0:$e.family,we=(je=R())==null?void 0:je.label,ye=n.t("archiveChat",{name:F()}),ke=n.t("archive"),xe=!((Ae=h())!=null&&Ae.connected)||A[s.id];return K!==j.e&&e.setStyleProperty(V,"--ocft-depth",j.e=K),ee!==j.t&&O.classList.toggle("ocft-active",j.t=ee),Z!==j.a&&O.classList.toggle("ocft-selected",j.a=Z),oe!==j.o&&e.setAttribute(B,"title",j.o=oe),ie!==j.i&&e.setAttribute(B,"aria-description",j.i=ie),ae!==j.n&&e.setAttribute(B,"aria-current",j.n=ae),ce!==j.s&&e.setAttribute(Q,"data-family",j.s=ce),we!==j.h&&e.setAttribute(Q,"title",j.h=we),ye!==j.r&&e.setAttribute(G,"aria-label",j.r=ye),ke!==j.d&&e.setAttribute(G,"title",j.d=ke),xe!==j.l&&(G.disabled=j.l=xe),j},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),V})()}return(()=>{var s=Gt(),k=s.firstChild,v=w;return typeof v=="function"?e.use(v,s):w=s,e.insert(s,e.createComponent(c.For,{get each(){return a()},children:o=>e.createComponent(c.Show,{get when(){return e.memo(()=>!!o.failed())()&&o.server.connected},get children(){var h=Xt(),S=h.firstChild;return e.addEventListener(h,"click",o.retry,!0),e.insert(h,()=>n.t("failed"),S),e.insert(h,()=>n.t("retry"),null),h}})}),k),e.insert(s,e.createComponent(c.Show,{get when(){return e.memo(()=>!f().length)()&&!a().some(o=>o.failed())},get children(){var o=Yt();return e.insert(o,()=>n.t(a().some(h=>h.server.connected)?a().some(h=>h.server.connected&&h.loading())?"loading":"empty":"offline")),o}}),k),k.$$keydown=o=>{x.dragging()||Qt(o)},e.insert(k,e.createComponent(c.For,{get each(){return f()},children:o=>e.createComponent(_,{id:o})})),e.insert(s,e.createComponent(c.Show,{get when(){return x.marker()},children:o=>(()=>{var h=Jt();return e.effect(S=>{var u=`${o().top}px`,T=o().edge;return u!==S.e&&e.setStyleProperty(h,"top",S.e=u),T!==S.t&&e.setAttribute(h,"data-edge",S.t=T),S},{e:void 0,t:void 0}),h})()}),null),e.insert(s,()=>D.element,null),e.effect(o=>{var h=!!x.dragging(),S=n.t("tree");return h!==o.e&&s.classList.toggle("ocft-reordering",o.e=h),S!==o.t&&e.setAttribute(k,"aria-label",o.t=S),o},{e:void 0,t:void 0}),s})()}e.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const en=`/* Only hide the adjacent native strip once the replacement actually rendered. */
#vertical-tabs-sidebar .ocft-host:has(.ocft-tree) + .flex.min-h-0.flex-1.flex-col.gap-1,
#vertical-tabs-sidebar div:has(> [data-slot="sidebar-search-input"]):has(+ .ocft-host .ocft-tree),
#vertical-tabs-sidebar:has(.ocft-host .ocft-tree) [data-action="vertical-tabs-new-session"] {
  display: none;
}

.ocft-host {
  --ocft-text: var(--v2-text-text-base, CanvasText);
  --ocft-subtle: var(--v2-text-text-muted, GrayText);
  --ocft-hover: var(--v2-overlay-simple-overlay-hover, #8882);
  --ocft-selected: var(--v2-overlay-simple-overlay-pressed, #8883);
  --ocft-line: var(--v2-border-border-muted, #8884);
  --ocft-focus: var(--v2-border-border-focus, Highlight);
  --ocft-target: 32px;
  --ocft-step: 16px;
  --ocft-arrow: 20px;
  --ocft-icon: 16px;
  --ocft-gap: 6px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  flex: 0 0 auto;
  color: var(--ocft-text);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  -webkit-app-region: no-drag;
  user-select: none;
}

.ocft-host:has(.ocft-tree) {
  flex: 1 1 0;
}

.ocft-host button {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  margin: 0;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: start;
  background: transparent;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  -webkit-app-region: no-drag;
}

.ocft-host button:focus-visible {
  outline: 1px solid var(--ocft-focus);
  outline-offset: -1px;
}

.ocft-host button:disabled {
  opacity: 0.5;
  cursor: default;
}

.ocft-host svg { flex: none; pointer-events: none; }

.ocft-toolbar {
  container-type: inline-size;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  gap: 4px;
  margin: 0 6px 8px 0;
  color: var(--ocft-subtle);
}

.ocft-toolbar .ocft-add-project {
  height: var(--ocft-target);
  justify-content: start;
  padding-inline: 4px 8px;
  gap: 8px;
  font-weight: 500;
}

.ocft-heading {
  padding-inline-start: 8px;
  font-size: 12px;
  font-weight: 500;
}

.ocft-switch {
  display: flex;
  flex: none;
  padding: 2px;
  background: var(--ocft-hover);
  border-radius: 9px;
}

.ocft-switch button {
  width: 30px;
  height: 28px;
  color: var(--ocft-subtle);
}

.ocft-toolbar button:enabled:hover {
  background: var(--ocft-hover);
  color: var(--ocft-text);
}
.ocft-switch button[aria-pressed="true"],
.ocft-switch button[aria-pressed="true"]:hover {
  background: var(--v2-background-bg-base, Canvas);
  color: var(--ocft-text);
  box-shadow: 0 1px 3px #0001, 0 0 0 1px var(--ocft-line);
}

@container (width < 226px) {
  .ocft-toolbar .ocft-add-project {
    font-size: 12px;
    gap: 6px;
    padding-inline: 8px 2px;
  }
  .ocft-switch button { width: 28px; }
}
@container (width < 204px) {
  .ocft-toolbar .ocft-add-project { padding-inline: 5px 0; }
  .ocft-toolbar .ocft-add-project svg { display: none; }
}

.ocft-tree {
  container-type: inline-size;
  position: relative;
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  padding-inline-end: 6px;
  scrollbar-width: thin;
  scroll-padding: calc(var(--ocft-target) + 2px) 0 6px;
}

.ocft-host .ocft-notice {
  padding: 12px 6px;
  font-size: 12px;
  color: var(--ocft-subtle);
}

.ocft-host button.ocft-notice:hover { color: var(--ocft-text); }
.ocft-tree :is(ul, li) { margin: 0; padding: 0; list-style: none; }
.ocft-tree .ocft-project + .ocft-project { margin-top: 4px; }
.ocft-tree .ocft-project:has(> ul) + .ocft-project { margin-top: 8px; }

.ocft-row {
  --ocft-reveal: 0;
  --ocft-action: var(--ocft-reveal);
  --ocft-more: 0;
  --ocft-badge: 0px;
  position: relative;
  display: flex;
  align-items: center;
  height: var(--ocft-target);
  border-radius: 8px;
}

/* Actions take space only when visible. */
.ocft-row:is(:hover, :has(:focus-visible), .ocft-selected) { --ocft-reveal: 1; }
@media (hover: none) { .ocft-row { --ocft-reveal: 1; } }
.ocft-current-project,
.ocft-project:only-child > .ocft-project-heading,
.ocft-project-heading:has(.ocft-add .ocft-spinner) { --ocft-action: 1; }
.ocft-row:has(.ocft-status:not(.ocft-quiet)),
.ocft-row:is(:hover, :has(:focus-visible)):has(.ocft-status) { --ocft-badge: 26px; }

.ocft-row .ocft-name {
  flex: 1 1 0;
  height: 100%;
  justify-content: start;
  padding-inline-end: calc(6px + var(--ocft-badge) + (var(--ocft-action) + var(--ocft-more)) * var(--ocft-target));
}

.ocft-tree .ocft-project-heading {
  --ocft-more: var(--ocft-reveal);
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--v2-background-bg-deep, Canvas);
  border-radius: 0;
}

.ocft-project-heading .ocft-name {
  gap: 0;
  font-weight: 500;
  color: var(--ocft-text);
}
.ocft-current-project .ocft-name { font-weight: 560; }
.ocft-tree .ocft-current-project .ocft-name[aria-expanded="false"] {
  background: var(--ocft-selected);
}

.ocft-chevron, .ocft-grip {
  display: grid;
  place-items: center;
  height: 100%;
  flex: 0 0 var(--ocft-arrow);
  color: var(--ocft-subtle);
}
.ocft-grip { flex-basis: var(--ocft-icon); }
.ocft-project-heading :is(.ocft-label, .ocft-server) { margin-inline-start: var(--ocft-gap); }
.ocft-tree:not(.ocft-reordering) .ocft-project-heading:is(:hover, .ocft-selected) .ocft-name { background: var(--ocft-hover); }
.ocft-project-heading .ocft-name:not([aria-expanded], .ocft-movable) { cursor: default; }
.ocft-project-heading .ocft-movable { touch-action: none; }
.ocft-movable .ocft-grip, .ocft-movable:not([aria-expanded]) { cursor: grab; }
.ocft-movable:is(:hover, :focus-visible) .ocft-grip > * { display: none; }
.ocft-movable:is(:hover, :focus-visible) .ocft-grip::before {
  content: "";
  width: 10px;
  height: 15px;
  background: radial-gradient(circle, currentColor 1.1px, transparent 1.35px) 0 0 / 5px 5px;
}

/* Keep every heading and subtree in place until the drop. */
.ocft-reordering { overflow-anchor: none; }
.ocft-reordering, .ocft-reordering .ocft-row .ocft-name, .ocft-reordering .ocft-movable .ocft-grip { cursor: grabbing; }
.ocft-dragging .ocft-project-heading .ocft-name {
  background: var(--ocft-hover);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ocft-focus) 45%, transparent);
}
.ocft-dragging .ocft-grip { color: var(--ocft-focus); }
.ocft-dragging > ul { opacity: 0.6; }
.ocft-drop-line {
  position: absolute;
  z-index: 3;
  inset-inline: 8px 10px;
  margin-top: -1px;
  height: 2px;
  border-radius: 2px;
  color: var(--ocft-focus);
  background: currentColor;
  pointer-events: none;
}
.ocft-drop-line::before {
  content: "";
  position: absolute;
  inset-inline-start: -3px;
  top: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.ocft-drop-line[data-edge]::after {
  content: "";
  position: absolute;
  inset-inline-end: 0;
  width: 8px;
  height: 8px;
  border-inline-end: 2px solid;
  border-block-end: 2px solid;
}
.ocft-drop-line[data-edge="top"]::after { top: 3px; rotate: 225deg; }
.ocft-drop-line[data-edge="bottom"]::after { bottom: 3px; rotate: 45deg; }

/* Top-level model marks align with the project label. Only forks indent further. */
.ocft-children > li {
  position: relative;
  --ocft-indent: min((var(--ocft-depth, 0) + 1) * var(--ocft-step), 30%);
}
@container (width < 235px) {
  .ocft-roots { --ocft-step: 14px; --ocft-arrow: 18px; --ocft-gap: 5px; }
}
@container (width < 205px) {
  .ocft-roots { --ocft-step: 12px; --ocft-arrow: 16px; }
  .ocft-children > li { --ocft-indent: min((var(--ocft-depth, 0) + 1) * var(--ocft-step), 25%); }
}
.ocft-children > li::before, .ocft-children > li:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-inline-start: calc(var(--ocft-indent) - var(--ocft-step) + var(--ocft-arrow) / 2);
  border-inline-start: 1px solid var(--ocft-line);
  pointer-events: none;
}
.ocft-children > li::before {
  top: 0;
  width: 8px;
  height: calc(var(--ocft-target) / 2);
  border-block-end: 1px solid var(--ocft-line);
  border-end-start-radius: 6px;
}
.ocft-children > li:not(:last-child)::after { inset-block: calc(var(--ocft-target) / 2 - 6px) 0; }
.ocft-node:not(:has(> .ocft-chat > .ocft-disclosure))::before { width: calc(var(--ocft-step) + 4px); }

.ocft-chat {
  color: color-mix(in srgb, var(--ocft-text) 76%, var(--ocft-subtle));
}

.ocft-chat .ocft-name {
  container: ocft-name / inline-size;
  padding-inline-start: calc(var(--ocft-indent) + var(--ocft-arrow) + var(--ocft-gap));
}
.ocft-extras { display: none; }
.ocft-extras:has(> *) {
  display: flex;
  flex: none;
  order: 1;
  gap: 2px;
  padding-inline-end: 4px;
}
/* The hovered action must never replace a clickable badge under the pointer.
   Keep extensions on the outside and reveal the archive button to their left. */
.ocft-chat:has(> .ocft-extras > *) .ocft-name { padding-inline-end: 3px; }
.ocft-chat:has(> .ocft-extras > *) .ocft-status {
  position: static;
  flex: none;
  margin-inline: auto 4px;
}
.ocft-chat:has(> .ocft-extras > *) > button.ocft-archive {
  position: relative;
  width: calc(var(--ocft-action) * var(--ocft-target));
  flex: none;
  overflow: hidden;
}
/* Measure the space left after indentation, status and hover actions. */
@container ocft-name (width < 96px) {
  .ocft-count + .ocft-pin { display: none; }
}
@container ocft-name (width < 72px) {
  .ocft-chat :is(.ocft-count, .ocft-pin) { display: none; }
}
.ocft-chat:is(:hover, .ocft-selected) {
  background: var(--ocft-hover);
  color: var(--ocft-text);
}
.ocft-chat.ocft-active {
  background: var(--ocft-selected);
  color: var(--ocft-text);
  font-weight: 500;
}

.ocft-model {
  position: relative;
  display: grid;
  place-items: center;
  flex: 0 0 var(--ocft-icon);
  height: var(--ocft-icon);
  color: var(--ocft-subtle);
}
.ocft-model[data-family] { color: color-mix(in srgb, currentColor 50%, var(--ocft-text)); }
.ocft-model:is([data-family="claude"], [data-family="mistral"]) { color: light-dark(#bd5835, #e89470); }
.ocft-model:is([data-family="deepseek"], [data-family="meta"], [data-family="gemma"]) { color: light-dark(#3264d9, #74a1ff); }
.ocft-model:is([data-family="gemini"], [data-family="qwen"]) { color: light-dark(#6b5cda, #a899ff); }
.ocft-fast {
  position: absolute;
  inset-inline-end: -3px;
  bottom: -2px;
  width: 8px;
  height: 11px;
  fill: light-dark(#ab6400, #f8c460);
  stroke: var(--v2-background-bg-deep, Canvas);
  stroke-width: 2px;
  stroke-linejoin: round;
  paint-order: stroke;
  overflow: visible;
}

.ocft-pin { display: flex; color: var(--ocft-subtle); }
.ocft-status {
  position: absolute;
  inset-inline-end: 8px;
  inset-block-start: calc(50% - 8px);
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ocft-subtle);
}
.ocft-chat .ocft-status {
  inset-inline-end: calc(8px + var(--ocft-action) * var(--ocft-badge));
}
.ocft-chat:not(:hover, :has(:focus-visible)) .ocft-status.ocft-quiet { visibility: hidden; }
.ocft-status:is([data-status="approval"], [data-status="question"]) {
  color: var(--v2-state-fg-warning, light-dark(#a35600, #f8bc54));
}
.ocft-status[data-status="failed"] { color: var(--v2-state-fg-danger, light-dark(#b32922, #ff948c)); }
.ocft-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--v2-background-bg-accent, #528dff);
}

.ocft-label, .ocft-server {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ocft-server { max-width: 35%; }
.ocft-count, .ocft-server {
  font-size: 11px;
  font-weight: 400;
  color: var(--ocft-subtle);
  font-variant-numeric: tabular-nums;
}

.ocft-row > button:not(.ocft-name) {
  position: absolute;
  display: grid;
  place-items: center;
  width: var(--ocft-target);
  height: 100%;
  color: var(--ocft-subtle);
}

.ocft-row .ocft-disclosure {
  inset-inline-start: calc(var(--ocft-indent) + var(--ocft-arrow) - var(--ocft-target));
  padding-inline-start: calc(var(--ocft-target) - var(--ocft-arrow));
}
.ocft-row .ocft-add { inset-inline-end: var(--ocft-badge); }
.ocft-row .ocft-archive { inset-inline-end: 0; }
.ocft-row :is(.ocft-add, .ocft-archive) { opacity: var(--ocft-action); }
.ocft-row :is(.ocft-add, .ocft-archive):disabled { opacity: calc(0.5 * var(--ocft-action)); }
.ocft-row .ocft-more {
  inset-inline-end: calc(var(--ocft-badge) + var(--ocft-target));
  opacity: var(--ocft-more);
}
.ocft-row > button:not(.ocft-name):enabled:hover {
  color: var(--ocft-text);
}
.ocft-row > button:not(.ocft-name):enabled:hover::before {
  content: "";
  position: absolute;
  inset: 4px;
  background: var(--ocft-selected);
  border-radius: 6px;
}
.ocft-row button.ocft-disclosure:enabled:hover::before {
  inset-block: 6px;
  inset-inline: calc(var(--ocft-target) - var(--ocft-arrow)) 0;
  border-radius: 5px;
}

.ocft-spinner {
  flex: none;
  width: 12px;
  height: 12px;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ocft-rotate 0.8s linear infinite;
}

@keyframes ocft-rotate { to { transform: rotate(1turn); } }
@media (prefers-reduced-motion: reduce) {
  .ocft-spinner { animation: none; }
}

.ocft-menu {
  position: fixed;
  inset: auto;
  margin: 0;
  min-width: 188px;
  max-width: calc(100vw - 8px);
  max-height: calc(100vh - 8px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px;
  color: var(--ocft-text);
  background: var(--v2-background-bg-base, Canvas);
  border: 1px solid var(--ocft-line);
  border-radius: 9px;
  box-shadow: 0 3px 14px #0002, 0 1px 3px #0001;
  font-size: 13px;
}

.ocft-menu button {
  width: 100%;
  min-height: var(--ocft-target);
  justify-content: start;
  gap: 9px;
  padding: 6px 9px;
}

.ocft-menu [role="separator"] {
  height: 1px;
  margin: 4px 6px;
  background: var(--ocft-line);
}
.ocft-menu button:not(.ocft-danger) svg { color: var(--ocft-subtle); }
.ocft-menu button.ocft-danger { color: var(--text-on-critical-weak, light-dark(#b32922, #ff948c)); }
.ocft-menu button:enabled:is(:hover, :focus-visible) { background: var(--ocft-hover); }
`;var tn=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),nn=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),on=e.template("<span class=ocft-heading>"),rn=e.template("<button class=ocft-notice> · ");const an=J.Plugin.define({icons:St,stores:{folders:J.Store.global(X.Schema.Array(X.Schema.String),[]),hiddenProjects:J.Store.global(X.Schema.Array(X.Schema.String),[]),projectOrder:J.Store.global(X.Schema.Array(X.Schema.String),[]),marks:J.Store.global(X.Schema.Struct({pinned:X.Schema.Array(X.Schema.String),unread:X.Schema.Array(X.Schema.String)}),{pinned:[],unread:[]}),view:J.Store.global(X.Schema.Struct({tree:X.Schema.Boolean,collapsed:X.Schema.Array(X.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",archiveTitle:"Archived chats",archiveSearch:"Search archived chats",allProjects:"All projects",today:"Today",yesterday:"Yesterday",earlier:"Earlier",restore:"Restore",restoreChat:"Restore: {{name}}",restored:"Chat restored",archiveEmpty:"No archived chats",noMatches:"No matching chats",clearFilters:"Clear filters",showMore:"Show more",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",archiveTitle:"Архив чатов",archiveSearch:"Поиск по архиву",allProjects:"Все проекты",today:"Сегодня",yesterday:"Вчера",earlier:"Ранее",restore:"Восстановить",restoreChat:"Восстановить: {{name}}",restored:"Чат восстановлен",archiveEmpty:"Архив пуст",noMatches:"Чаты не найдены",clearFilters:"Сбросить фильтры",showMore:"Показать ещё",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),cn=J.Plugin.define({...an,setup(t){t.add(J.Style,en+`
`+dt),t.add(J.SettingsPage,{id:"session-tree-archive",icon:"archive",get title(){return t.t("archiveTitle")},get entries(){return[{id:"session-tree-archive",title:t.t("archiveTitle"),keywords:t.t("restore")}]},render:()=>e.createComponent(lt,{ctx:t})});const n=t.stores.view,r=t.ui;function i(a){async function b(f){var $;const P=await(($=a.state)==null?void 0:$.projectActions.add());P&&requestAnimationFrame(()=>{var d,I;const z=(d=f.closest(".ocft-host"))==null?void 0:d.querySelectorAll(".ocft-project-heading");z&&((I=[...z].find(y=>y.dataset.project===P))==null||I.scrollIntoView({block:"nearest"}))})}return(()=>{var f=nn(),P=f.firstChild,$=P.firstChild,z=$.nextSibling;return e.insert(f,e.createComponent(c.Show,{get when(){return a.state},get fallback(){return(()=>{var d=on();return e.insert(d,()=>t.t("sessions")),d})()},get children(){var d=tn(),I=d.firstChild;return d.$$click=y=>void b(y.currentTarget),e.insert(d,e.createComponent(r.Icon,{name:"folder-add-left"}),I),e.insert(I,()=>t.t("addProject")),e.effect(y=>{var w;var C=!((w=a.state)!=null&&w.projectActions.canAdd()),A=t.t("addProject");return C!==y.e&&(d.disabled=y.e=C),A!==y.t&&e.setAttribute(d,"title",y.t=A),y},{e:void 0,t:void 0}),d}}),P),$.$$click=()=>n.set({...n.value,tree:!1}),e.insert($,e.createComponent(r.Icon,{name:"bullet-list"})),z.$$click=()=>n.set({...n.value,tree:!0}),e.insert(z,e.createComponent(r.Icon,{name:"filetree"})),e.effect(d=>{var I=t.t("view"),y=!n.value.tree,C=t.t("list"),A=t.t("list"),w=n.value.tree,x=t.t("tree"),D=t.t("tree");return I!==d.e&&e.setAttribute(P,"aria-label",d.e=I),y!==d.t&&e.setAttribute($,"aria-pressed",d.t=y),C!==d.a&&e.setAttribute($,"title",d.a=C),A!==d.o&&e.setAttribute($,"aria-label",d.o=A),w!==d.i&&e.setAttribute(z,"aria-pressed",d.i=w),x!==d.n&&e.setAttribute(z,"title",d.n=x),D!==d.s&&e.setAttribute(z,"aria-label",d.s=D),d},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),f})()}function l(){const a=zt(t);return[e.createComponent(i,{state:a}),e.createComponent(Zt,{ctx:t,state:a})]}$t(()=>e.createComponent(c.Show,{get when(){return n.value.tree},get fallback(){return e.createComponent(i,{})},get children(){return e.createComponent(c.ErrorBoundary,{fallback:(a,b)=>(console.error(t.id,a),[e.createComponent(i,{}),(()=>{var f=rn(),P=f.firstChild;return e.addEventListener(f,"click",b,!0),e.insert(f,()=>t.t("failed"),P),e.insert(f,()=>t.t("retry"),null),f})()]),get children(){return e.createComponent(l,{})}})}}))}});e.delegateEvents(["click"]);exports.default=cn;
