"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),J=require("@opencode/plugin/gui"),X=require("effect"),s=require("solid-js"),ce=require("solid-js/store");function Ve(t,n){var r,o;return t.id===n.id&&t.parentID===n.parentID&&t.projectID===n.projectID&&t.location.directory===n.location.directory&&((r=t.fork)==null?void 0:r.sessionID)===((o=n.fork)==null?void 0:o.sessionID)&&t.time.archived===n.time.archived}function ge(t,n){return`${t}
${n}`}function Oe(t){return t.split(/[/\\]/).filter(Boolean).at(-1)||t}function le(t){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(t)?t.replaceAll("\\","/"):t).replace(/\/+$/,"")||"/"}function ae(t,n){return`${t}
${le(n)}`}function Re(t,n,r){const o=new Set(r),d=[],i=[];for(const g of t){const p=n.get(g);!p||p.sessionID!==void 0||(o.size&&o.has(ae(p.server,p.directory))?i.push(p):d.push(g))}return{visible:d,hidden:i}}function Te(t,n,r=new Map){const o=new Map,d=new Map,i=new Set;for(const k of n){if(o.set(k.id,k),!k.canonical)continue;const L=le(k.canonical);if(k.time.archived!==void 0){i.add(L);continue}const f=d.get(L);(!f||k.id!=="global"&&(f.id==="global"||k.time.active>f.time.active))&&d.set(L,k)}const g=new Map;function p(k,L,f){var m;const z=k==="global"?void 0:o.get(k),b=f??le((z==null?void 0:z.canonical)||L),$=d.get(b)??z,A=($==null?void 0:$.id)??k,C=`project
${t}
${A==="global"?b:A}`,w=r.get(C);if(w&&w.sessionID===void 0)return w;const j=($==null?void 0:$.canonical)||L,F={key:C,server:t,directory:j,title:((m=$==null?void 0:$.name)==null?void 0:m.trim())||Oe(j),children:[],count:0};return r.set(C,F),F}function I(k){const L=k.projectID,f=k.location.directory;if(L==="global"){const A=le(f);return i.has(A)&&!d.has(A)?void 0:p(L,f,A)}const z=g.get(L);if(z)return z;const b=o.get(L);if((b==null?void 0:b.time.archived)!==void 0)return;const $=p(L,f);return b!=null&&b.canonical&&g.set(L,$),$}return{byDirectory:d,archivedPaths:i,groupFor:p,projectFor:I}}function Ke(t){for(const n of t.values()){let r=n;for(;!r.row.parent;){const{group:o,row:d,forkOf:i}=r;r.visitedFrom=n.row.key;const g=i?t.get(i):void 0;if(!g||g.group!==o||g.visitedFrom===n.row.key){o.children.push(d.key),d.parent=o.key;break}g.row.children.push(d.key),d.parent=g.row.key,r=g}}}function _e(t){return t.sessionID===void 0?`folder
${ae(t.server,t.directory)}`:t.key}function Ue(t,n,r){const o=new Set;for(const i of r){let g=t.get(i);for(;g!=null&&g.parent&&!o.has(g.key);)o.add(g.key),g=t.get(g.parent)}const d=new Map;for(const i of t.values()){if(!i.children.length)continue;const g=_e(i),p=n[g];if(!p)d.set(g,i.children);else{const I=new Set(i.children),k=p.filter(L=>I.delete(L));I.size&&d.set(g,[...I]),i.children=I.size?[...I,...k]:k}if(o.size&&i.children.length>1){const I=i.children.filter(k=>o.has(k));I.length&&(i.children=I.concat(i.children.filter(k=>!o.has(k))))}}return{lifted:o,additions:d}}function Ne(t,n=[],r={}){const o=new Map,d=new Map,i=new Map;for(const{server:p,sessions:I,projects:k,folders:L=[]}of t){const{byDirectory:f,archivedPaths:z,groupFor:b,projectFor:$}=Te(p,k,o);for(const A of I){if(A.parentID||A.time.archived!==void 0)continue;const C=ge(p,A.id);if(d.has(C))continue;const w=$(A);if(!w)continue;const j={key:C,server:p,directory:A.location.directory,sessionID:A.id,children:[],count:0};i.set(w.key,Math.max(i.get(w.key)??0,A.time.updated)),w.count++,o.set(C,j),d.set(C,{row:j,group:w,forkOf:A.fork&&ge(p,A.fork.sessionID)})}for(const A of f.values()){const C=b(A.id,A.canonical);i.has(C.key)||i.set(C.key,A.time.active)}for(const A of L){const C=le(A);if(f.has(C)||z.has(C))continue;const w=b("global",A,C);i.has(w.key)||i.set(w.key,0)}}return Ke(d),{projects:[...i].sort((p,I)=>I[1]-p[1]).map(([p])=>p),rows:o,...Ue(o,r,n)}}function We(t,n){var d,i;const r=new Set;let o=(d=t.get(n))==null?void 0:d.parent;for(;o;)r.add(o),o=(i=t.get(o))==null?void 0:i.parent;return r}function Ye(t,n){var d;const r=new Map,o=new Map;for(const i of t){const{projectFor:g}=Te(i.server,i.projects);for(const p of i.sessions){const I=p.time.archived;if(I===void 0||p.parentID)continue;const k=ge(i.server,p.id);if(o.has(k))continue;const L=g(p);if(!L)continue;r.set(L.key,L);const f=((d=p.title)==null?void 0:d.trim())||n;o.set(k,{key:k,chat:p,title:f,project:L,archived:I,search:`${f}
${L.title}`.toLowerCase()})}}return{projects:[...r.values()].sort((i,g)=>i.title.localeCompare(g.title)),chats:[...o.values()].sort((i,g)=>g.archived-i.archived||i.key.localeCompare(g.key))}}function Ge(t,n,r){const o=n.trim().toLowerCase();return!o&&!r?t:t.filter(d=>(!r||d.project.key===r)&&d.search.includes(o))}const Xe=["today","yesterday","earlier"];function Je(t,n){const r=new Date(n.getFullYear(),n.getMonth(),n.getDate()),o=new Date(r);o.setDate(r.getDate()-1);const d={today:[],yesterday:[],earlier:[]};for(const i of t)d[i.archived>=+r?"today":i.archived>=+o?"yesterday":"earlier"].push(i);return d}const fe={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function me({time:t}){return t.idle!==void 0&&(t.viewed===void 0||t.idle>t.viewed)}function Qe(t,n,r){let o=r(t);for(const d of n){if(o==="approval")break;if(d===t)continue;const i=r(d);i&&(!o||fe[i]>fe[o])&&(o=i)}return o}function Ze(t,n,r){if(t.time.archived===void 0){if(r)return"unread";if(!(n||!me(t)))return t.outcome==="failed"?"failed":t.outcome==="succeeded"?"done":"unread"}}function Ie(t,n,r,o){if(!r||!t.children.length){if(!t.sessionID)return;const g=o(t);return g?{row:t,status:g}:void 0}let d;const i=[t];for(const g of i){if(g.sessionID){const p=o(g);if(p==="approval")return{row:g,status:p};p&&(!d||fe[p]>fe[d.status])&&(d={row:g,status:p})}for(const p of g.children)i.push(n.get(p))}return d}function qe(t,n){const r=t.tabs.list().find(o=>{var d;return((d=o.session)==null?void 0:d.key)===n});r&&t.tabs.close(r.key)}async function be(t,n,r,o=!0){const d=t.servers.get(n.server);if(t.signal.aborted)return!1;try{if(!(d!=null&&d.connected))throw new Error(t.t("offline"));return await d.client.session.update({sessionID:n.sessionID,archived:r},{signal:t.signal}),t.signal.aborted?!1:(r&&qe(t,n.key),o&&t.toast.show({title:t.t(r?"archived":"restored"),description:n.title||t.t("untitled"),actions:[{label:t.t("undo"),run:()=>void be(t,n,!r,!1)}]}),!0)}catch(i){return t.signal.aborted||t.toast.show({variant:"error",title:t.t("actionFailed"),description:i instanceof Error?i.message:String(i)}),!1}}function et(t,n){const r=t.stores.marks,[o,d]=s.createSignal(),[i,g]=s.createSignal(),[p,I]=s.createSignal(),[k,L]=ce.createStore({});function f(C){r.value.unread.includes(C)&&r.update(w=>{w.unread=w.unread.filter(j=>j!==C)})}function z(C){f(C.key),t.tabs.open({server:C.server,id:C.sessionID},{focus:!0})}function b(C,w){var j;C.data.session.remember(w),(j=n(C.id))==null||j.remember(w),t.tabs.open({server:C.id,id:w.id},{focus:!0})}async function $(C){const w=t.servers.get(C.server);if(!(!(w!=null&&w.connected)||o())){d(C.key);try{const j=await w.client.session.create({location:{directory:C.directory}},{signal:t.signal});t.signal.aborted||b(w,j)}catch(j){t.signal.aborted||t.toast.show({variant:"error",title:t.t("createFailed"),description:j instanceof Error?j.message:String(j)})}finally{d(void 0)}}}async function A(C,w){var B,y,u,x,P;const{key:j,sessionID:F}=w;if(!F||t.signal.aborted||C==="archive"&&k[j])return;const m=t.servers.get(w.server);if(!(m!=null&&m.connected))return;const E={signal:t.signal};try{switch(C){case"showInList":z(w),t.stores.view.update(a=>{a.tree=!1});return;case"pin":case"unpin":r.update(a=>{a.pinned=a.pinned.filter(c=>c!==j),C==="pin"&&a.pinned.unshift(j)});return;case"markUnread":r.update(a=>{a.unread.includes(j)||a.unread.push(j)});return;case"markRead":{const a=w.time.idle;a!==void 0&&me(w)&&(await m.client.session.view({sessionID:F,idle:a},E),(B=n(w.server))==null||B.markViewed(F,a)),f(j);return}case"archive":{L(j,!0),await be(t,w,!0)&&((y=n(w.server))==null||y.forget(F));return}case"delete":{if(!await t.dialogs.confirm({title:t.t("deleteTitle"),description:t.t("deleteDescription",{name:w.title||t.t("untitled")}),confirm:t.t("deleteConfirm"),danger:!0})||t.signal.aborted||(await m.client.session.remove({sessionID:F},E),t.signal.aborted))return;(u=n(w.server))==null||u.forget(F),qe(t,j),r.update(c=>{c.pinned=c.pinned.filter(v=>v!==j),c.unread=c.unread.filter(v=>v!==j)});return}case"export":{I(j);const a=await m.client.experimental.session.export({sessionID:F},E);if(t.signal.aborted)return;const c=(x=a.info.title)==null?void 0:x.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await t.system.save({name:`${c||F}.json`,content:JSON.stringify(a,null,2)});return}case"rename":{const a=(P=await t.dialogs.prompt({title:t.t("rename"),value:w.title,submit:t.t("save")}))==null?void 0:P.trim();a&&a!==w.title&&await m.client.session.update({sessionID:F,title:a},E);return}case"fork":{g(j);const a=await m.client.session.fork({sessionID:F},E);t.signal.aborted||b(m,a)}}}catch(a){if(t.signal.aborted)return;const c=a instanceof Error?a.message:String(a);t.toast.show({variant:"error",title:t.t(C==="fork"?"forkFailed":C==="rename"?"renameFailed":"actionFailed"),description:c.includes("Cannot fork empty session")?t.t("forkEmpty"):c})}finally{C==="fork"&&g(void 0),C==="export"&&I(void 0),C==="archive"&&L(j,void 0)}}return{creating:o,pending:i,exporting:p,archiving:k,createChat:$,open:z,clearUnread:f,run:A}}function de(t){const n=t.slice(t.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const De=new WeakMap;function tt(t,n){let r=De.get(n);return r||(r=new Map(n.map(o=>[`${o.providerID}
${o.id}`,o])),De.set(n,r)),r.get(`${t.providerID}
${t.id}`)}function Be(t,n,r){var k,L,f;const o=n&&tt(t,n),d=((k=r==null?void 0:r.find(z=>z.id===t.providerID))==null?void 0:k.name)||t.providerID,i=(o==null?void 0:o.name)||t.id,g=de(t.id)??(o&&(de(o.modelID)??de(o.family??"")??de(i))),p=((f=(L=o==null?void 0:o.experimental)==null?void 0:L.speed)==null?void 0:f.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(t.id.split("/").at(-1)),I=[i,p&&!/\bfast\b/i.test(i)&&"Fast",d,t.variant].filter(Boolean).join(" · ");return{family:g,fast:p,label:I}}async function nt(t,n,r){const o=[];let d;do{const i=await t.session.list({parentID:null,archived:r,order:"desc",limit:500,cursor:d},{signal:n});if(o.push(...i.data),!i.data.length||i.cursor.next===d)break;d=i.cursor.next??void 0}while(d);return o}function He(t,n){return s.createMemo(s.mapArray(()=>t.servers.list().map(r=>t.servers.get(r)).filter(r=>!!r),r=>rt(r,n==="archive")))}function ot(t){const n=new Set;function r(o){for(const d of o)n.has(d)||(n.add(d),Promise.allSettled([t.permission.sync(d),t.form.sync(d),t.pending.sync(d)]))}r(s.untrack(()=>[...t.permission.sessions(),...t.form.sessions()])),s.createEffect(()=>r(t.active()))}function rt(t,n){const[r,o]=s.createSignal([]),d=s.createMemo(()=>{const y=r(),u=new Set(y.map(x=>x.id));return[...y,...t.data.project.list().filter(x=>!u.has(x.id))]}),[i,g]=s.createSignal([]),[p,I]=s.createSignal(!0),[k,L]=s.createSignal(!1),[f,z]=s.createSignal(0),b=new Map,$=new Map;let A=!1;function C(){g(s.untrack(()=>Array.from(b.values(),([y])=>y())))}function w(y){var u;return(u=b.get(y))==null?void 0:u[0]()}const[j,F]=ce.createStore({});function m(y,u){F(y,{id:u.id,providerID:u.providerID,variant:u.variant})}function E(y,u){A?$.delete(y):$.set(y,null),s.batch(()=>{if(!u||u.parentID||u.time.archived!==void 0!==n){F(y,void 0),b.delete(y)&&C();return}const x=b.get(y);if(x){const[P,a]=x,c=!Ve(P(),u);if(a(u),!n&&!c)return}else b.set(y,s.createSignal(u));C()})}function B(y,u){const x=w(y);x&&E(y,{...x,time:{...x.time,viewed:u}})}return J.createKeyed(()=>t.connected&&{data:t.data,client:t.client,attempt:f()},({data:y,client:u})=>{const x=new AbortController,{signal:P}=x;s.onCleanup(()=>x.abort()),A=!1,$.clear(),F(ce.reconcile({})),I(!0),L(!1),n||ot(y.session);const a=new Map;s.onCleanup(y.on("project.updated",({data:l})=>{a.set(l.id,l),A&&o([...a.values()])}));async function c(l){const D=Symbol();if($.set(l,D),await Promise.resolve(),!(P.aborted||D!==$.get(l)))try{const h=await u.session.get({sessionID:l},{signal:P});!P.aborted&&D===$.get(l)&&E(l,h)}catch{!P.aborted&&D===$.get(l)&&L(!0)}}s.onCleanup(y.on("session.archived",({data:l})=>n?void c(l.sessionID):E(l.sessionID))),s.onCleanup(y.on("session.unarchived",({data:l})=>n?E(l.sessionID):void c(l.sessionID))),s.onCleanup(y.on("session.deleted",({data:l})=>E(l.sessionID)));const v=l=>b.has(l)||($.has(l)?!!$.get(l):!A);for(const l of["session.moved","session.renamed"])s.onCleanup(y.on(l,D=>{const h=D.data.sessionID;v(h)&&c(h)}));if(!n){s.onCleanup(y.on("session.created",l=>{l.data.parentID||c(l.data.sessionID)})),s.onCleanup(y.on("session.forked",l=>void c(l.data.sessionID))),s.onCleanup(y.on("session.model.selected",({data:{sessionID:l,model:D}})=>{v(l)&&m(l,D)}));for(const l of["session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])s.onCleanup(y.on(l,D=>{if(D.type==="session.execution.interrupted"&&D.data.reason==="shutdown")return;const h=D.data.sessionID;v(h)&&c(h)}))}Promise.all([nt(u,P,n),u.project.list({archived:!0},{signal:P})]).then(([l,D])=>{if(!P.aborted){for(const h of D)a.has(h.id)||a.set(h.id,h);for(const h of b.keys())$.has(h)||b.delete(h);for(const h of l)h.parentID||h.time.archived!==void 0!==n||$.has(h.id)||b.set(h.id,s.createSignal(h));A=!0;for(const[h,T]of $)T||$.delete(h);s.batch(()=>{o([...a.values()]),C(),I(!1)})}},()=>{P.aborted||(I(!1),L(!0))})}),{server:t,projects:d,sessions:i,chat:w,loading:p,failed:k,selections:j,selectModel:m,markViewed:B,forget:y=>E(y),remember:y=>E(y.id,y),retry:()=>z(y=>y+1)}}var it=e.template('<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.25 stroke-linejoin=round stroke-linecap=round aria-hidden=true><path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75">'),at=e.template("<div class=ocft-archive-item><button type=button class=ocft-archive-open><span class=ocft-model aria-hidden=true></span><span class=ocft-archive-copy><span class=ocft-label></span><span class=ocft-archive-meta><span class=ocft-label></span></span></span></button><time></time><button type=button class=ocft-restore><span>"),ct=e.template("<span class=ocft-spinner>"),st=e.template("<button type=button>"),ze=e.template("<div class=ocft-archive-message role=status>"),lt=e.template("<div class=ocft-archive-page><div class=ocft-archive-tools><div class=ocft-archive-search><input type=text aria-keyshortcuts=/ autocomplete=off>"),dt=e.template("<span class=ocft-archive-count>"),ft=e.template("<kbd>/"),ut=e.template("<div class=ocft-archive-message role=alert> · ");const he=50;function ht(t){const{ctx:n}=t,{ui:r}=n,o=He(n,"archive"),d=s.createMemo(()=>o().filter(a=>a.server.connected)),i=()=>d().some(a=>a.loading()),g=s.createMemo(()=>Ye(d().map(a=>({server:a.server.id,projects:a.projects(),sessions:a.sessions()})),n.t("untitled"))),[p,I]=s.createSignal(""),[k,L]=s.createSignal(""),[f,z]=s.createSignal(he),[b,$]=ce.createStore({}),[A,C]=s.createSignal(new Date);let w;function j(a){const c=n.servers.get(a.server);return c&&!c.builtin?`${a.title} · ${c.name}`:a.title}const F=s.createMemo(()=>{const a=new Set,c=new Set;for(const v of g().projects){const l=j(v);a.has(l)&&c.add(l),a.add(l)}return[{value:"",label:n.t("allProjects")},...g().projects.map(v=>{const l=j(v);return{value:v.key,label:c.has(l)?`${l} · ${v.directory}`:l}})]}),m=s.createMemo(()=>F().some(a=>a.value===k())?k():""),E=s.createMemo(()=>Ge(g().chats,p(),m())),B=s.createMemo(()=>Je(E().slice(0,f()),A())),y=s.createMemo(()=>{const a=n.locale.locale();return{time:new Intl.DateTimeFormat(a,{hour:"2-digit",minute:"2-digit"}),date:new Intl.DateTimeFormat(a,{day:"numeric",month:"short"}),full:new Intl.DateTimeFormat(a,{dateStyle:"medium",timeStyle:"short"})}});s.onMount(()=>{function a(l){l.key!=="/"||l.ctrlKey||l.altKey||l.metaKey||l.defaultPrevented||l.target instanceof Element&&l.target.closest("input, textarea, [contenteditable], [role=listbox]")||w.getClientRects().length&&(l.preventDefault(),w.focus())}document.addEventListener("keydown",a),s.onCleanup(()=>document.removeEventListener("keydown",a));function c(){const l=new Date;return l.setHours(24,0,0,0),setTimeout(()=>{C(new Date),v=c()},l.getTime()-Date.now())}let v=c();s.onCleanup(()=>clearTimeout(v))});function u(a,c){I(a),L(c),z(he)}async function x(a){if(b[a.key])return;$(a.key,!0);const c=a.project.server,v=a.chat.id,l=await be(n,{server:c,sessionID:v,key:a.key,title:a.title},!1),D=d().find(h=>h.server.id===c);l&&(D==null?void 0:D.chat(v))===a.chat&&D.forget(v),$(a.key,void 0)}function P(a){const{row:c}=a,{chat:v,project:l,title:D}=c,h=v.model&&Be(v.model),T=()=>n.t("restoreChat",{name:D}),H=new Date(c.archived);return(()=>{var N=at(),W=N.firstChild,V=W.firstChild,O=V.nextSibling,U=O.firstChild,Y=U.nextSibling,M=Y.firstChild,G=W.nextSibling,q=G.nextSibling,R=q.firstChild;return W.$$click=()=>n.tabs.open({server:l.server,id:v.id},{focus:!0}),e.insert(V,e.createComponent(r.Icon,{get name(){return e.memo(()=>!!(h!=null&&h.family))()?n.icons[h.family]:h?"models":"comment"}})),e.insert(U,D),e.insert(M,()=>j(l)),e.insert(Y,e.createComponent(s.Show,{get when(){return v.fork},get children(){return e.createComponent(r.Icon,{name:"fork",size:"small"})}}),null),e.insert(G,()=>(a.earlier?y().date:y().time).format(H)),q.$$click=_=>{_.detail<=1&&x(c)},e.insert(q,e.createComponent(s.Show,{get when(){return!b[c.key]},get fallback(){return ct()},get children(){return it()}}),R),e.insert(R,()=>n.t("restore")),e.effect(_=>{var te=[D,l.directory,h==null?void 0:h.label].filter(Boolean).join(`
`),oe=h==null?void 0:h.family,Q=H.toISOString(),S=y().full.format(H),K=T(),Z=T(),ee=b[c.key];return te!==_.e&&e.setAttribute(W,"title",_.e=te),oe!==_.t&&e.setAttribute(V,"data-family",_.t=oe),Q!==_.a&&e.setAttribute(G,"datetime",_.a=Q),S!==_.o&&e.setAttribute(G,"title",_.o=S),K!==_.i&&e.setAttribute(q,"aria-label",_.i=K),Z!==_.n&&e.setAttribute(q,"title",_.n=Z),ee!==_.s&&(q.disabled=_.s=ee),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),N})()}return e.createComponent(r.SettingsLayout,{get title(){return n.t("archiveTitle")},get actions(){return e.createComponent(s.Show,{get when(){return e.memo(()=>!!d().length)()&&!i()},get children(){var a=dt();return e.insert(a,()=>E().length),a}})},get children(){var a=lt(),c=a.firstChild,v=c.firstChild,l=v.firstChild;e.insert(v,e.createComponent(r.Icon,{name:"magnifying-glass"}),l),l.$$keydown=h=>{h.key!=="Escape"||!p()||(h.stopPropagation(),u("",m()))},l.$$input=h=>u(h.currentTarget.value,m());var D=w;return typeof D=="function"?e.use(D,l):w=l,e.setAttribute(l,"spellcheck",!1),e.insert(v,e.createComponent(s.Show,{get when(){return p()},get fallback(){return ft()},get children(){var h=st();return h.$$click=()=>{u("",m()),w.focus()},e.insert(h,e.createComponent(r.Icon,{name:"close",size:"small"})),e.effect(()=>e.setAttribute(h,"aria-label",n.t("clearFilters"))),h}}),null),e.insert(c,e.createComponent(r.Select,{class:"ocft-archive-select",get label(){return n.t("allProjects")},get options(){return F()},get value(){return m()},onChange:h=>u(p(),h)}),null),e.insert(a,e.createComponent(s.For,{get each(){return d()},children:h=>e.createComponent(s.Show,{get when(){return h.failed()},get children(){var T=ut(),H=T.firstChild;return e.insert(T,()=>h.server.name,H),e.insert(T,()=>n.t("failed"),null),e.insert(T,e.createComponent(r.Button,{get onClick(){return h.retry},get children(){return n.t("retry")}}),null),T}})}),null),e.insert(a,e.createComponent(s.Show,{get when(){return!d().length||i()},get children(){var h=ze();return e.insert(h,()=>n.t(d().length?"loading":"offline")),h}}),null),e.insert(a,e.createComponent(s.Show,{get when(){return e.memo(()=>!!(d().length&&!i()&&!E().length))()&&!d().some(h=>h.failed())},get children(){var h=ze();return e.insert(h,e.createComponent(s.Show,{get when(){return p()||m()},get fallback(){return n.t("archiveEmpty")},get children(){return[e.memo(()=>n.t("noMatches")),e.createComponent(r.Button,{onClick:()=>u("",""),get children(){return n.t("clearFilters")}})]}})),h}}),null),e.insert(a,e.createComponent(s.For,{each:Xe,children:h=>e.createComponent(s.Show,{get when(){return B()[h].length},get children(){return e.createComponent(r.SettingsSection,{get title(){return n.t(h)},get children(){return e.createComponent(s.For,{get each(){return B()[h]},children:T=>e.createComponent(P,{row:T,earlier:h==="earlier"})})}})}})}),null),e.insert(a,e.createComponent(s.Show,{get when(){return E().length>f()},get children(){return e.createComponent(r.Button,{onClick:()=>z(h=>h+he),get children(){return n.t("showMore")}})}}),null),e.effect(h=>{var T=n.t("archiveSearch"),H=n.t("archiveSearch");return T!==h.e&&e.setAttribute(l,"aria-label",h.e=T),H!==h.t&&e.setAttribute(l,"placeholder",h.t=H),h},{e:void 0,t:void 0}),e.effect(()=>l.value=p()),a}})}e.delegateEvents(["click","input","keydown"]);const pt=`.ocft-archive-page {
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
`,vt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',gt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',mt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',bt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',wt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',yt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',kt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',xt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',Ct='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',St='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',$t='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',jt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',At='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Mt={claude:vt,codex:gt,deepseek:mt,gemini:bt,gemma:wt,grok:yt,kimi:kt,meta:xt,minimax:Ct,mistral:St,openai:$t,qwen:jt,zai:At};function Pe(){const t=document.getElementById("vertical-tabs-sidebar");return t==null?void 0:t.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function It(t){const[n,r]=s.createSignal(Pe());let o;J.createKeyed(n,i=>{const g=document.createElement("div");g.className="ocft-host",o=g,i.before(g),s.onCleanup(()=>{o=void 0,g.remove()}),e.insert(g,t())});const d=new MutationObserver(()=>{const i=n();if(i!=null&&i.isConnected){o&&o.nextElementSibling!==i&&i.before(o);return}r(Pe())});d.observe(document.body,{childList:!0,subtree:!0}),s.onCleanup(()=>d.disconnect())}function Dt(t,n){const{folders:r,hiddenProjects:o}=t.stores,[d,i]=s.createSignal(!1),g=()=>t.servers.get("sidecar"),p=()=>{var f;return!!t.desktop&&!!((f=g())!=null&&f.connected)};function I(f){return o.value.includes(f)&&o.set(o.value.filter(z=>z!==f)),f}function k(f){const z=ae(f.server,f.directory);o.value.includes(z)||(o.update(b=>{b.push(z)}),t.toast.show({title:t.t("projectHidden"),description:f.title,actions:[{label:t.t("undo"),run:()=>I(z)}]}))}async function L(){if(!d()){i(!0);try{const f=n();if(f.length){const C=await t.dialogs.select({title:t.t("addProject"),options:[...p()?[{title:t.t("pickFolder"),value:"pick"}]:[],...f.map(({server:w,directory:j,title:F})=>{var m;return{title:F,value:ae(w,j),group:t.t("hiddenProjects"),description:w==="sidecar"?j:`${((m=t.servers.get(w))==null?void 0:m.name)??w} · ${j}`}})]});if(!C||t.signal.aborted)return;if(C!=="pick")return I(C)}const z=g();if(!t.desktop||!(z!=null&&z.connected))return;const[b]=await t.desktop.pick({directory:!0,title:t.t("addProject")});if(!b||t.signal.aborted)return;const{project:$}=await z.client.location.get({location:{directory:b}},{signal:t.signal});if(t.signal.aborted)return;const A=$.id==="global"?$.directory:$.canonical;if($.id==="global"&&!r.value.includes(A)&&r.update(C=>{C.push(A)}),z.data.project.invalidate(),await z.data.project.sync(),!t.signal.aborted)return I(ae(z.id,A))}catch(f){t.signal.aborted||t.toast.show({variant:"error",title:t.t("projectFailed"),description:f instanceof Error?f.message:String(f)})}finally{i(!1)}}}return{add:L,hide:k,canAdd:()=>!d()&&(p()||n().length>0)}}function ue(t,n){return t===n||t.length===n.length&&t.every((r,o)=>r===n[o])}function zt(t,n,r){const o=new Set(n),d=new Set(r),i=new Set(t);return[...t.filter(g=>!d.has(g)&&!o.has(g)),...r.filter(g=>i.has(g)&&!o.has(g)),...o]}function Pt(t,n,r,o,d=o){let i=0,g=t-1;for(;i<g;){const p=i+g>>>1,I=p<o?p:p+1,k=n(I)+(I<o?4:-4)+(p<d?-2:2);r<k?g=p:i=p+1}return i}function Le(t,n,r){if(n===r.key||!t.includes(n))return;const o=t.filter(g=>g!==n),d=o.indexOf(r.key);if(d<0)return;const i=r.side==="before"?d:d+1;if(t[i]!==n)return o.splice(i,0,n),o}function Lt(t,n){return Qe(n,t.family(n),r=>{var o,d;if((o=t.permission.list(r))!=null&&o.length)return"approval";if((d=t.form.list(r))!=null&&d.some(({metadata:i})=>(i==null?void 0:i.kind)==="question"||(i==null?void 0:i.kind)==="websearch.provider"||(i==null?void 0:i.kind)==="mcp-elicitation"))return"question";if(t.status(r)==="running"||t.pending.list(r).some(i=>i.type!=="synthetic"))return"working"})}function pe(t){return s.createSelector(()=>new Set(t()),(n,r)=>r.has(n))}function Et(t){const{view:n,marks:r,projectOrder:o,chatOrder:d}=t.stores,i=He(t,"active"),g=s.createMemo(()=>new Map(i().map(c=>[c.server.id,c]))),p=c=>g().get(c),I=et(t,p),k=s.createMemo(()=>[...r.value.pinned],[],{equals:ue}),L=pe(k),f=pe(()=>r.value.unread),z=pe(()=>n.value.collapsed),b=s.createMemo(()=>Ne(i().map(({server:c,projects:v,sessions:l})=>({server:c.id,projects:v(),folders:c.builtin?t.stores.folders.value:void 0,sessions:l()})),k(),d.value));s.createEffect(()=>{if(!d.ready())return;const{additions:c}=b();c.size&&d.update(v=>{for(const[l,D]of c){const h=v[l]??[],T=new Set(h);v[l]=[...D.filter(H=>!T.has(H)),...h]}})});const $=s.createMemo(c=>zt(b().projects,o.value,c),[]),A=s.createMemo(()=>Re($(),b().rows,t.stores.hiddenProjects.value)),C=s.createMemo(()=>A().visible,[],{equals:ue}),w=Dt(t,()=>A().hidden);function j(c,v){var h;const l=(h=b().rows.get(c))==null?void 0:h.parent;if(!l){const T=Le($(),c,v);T&&o.set(T);return}if(!F(c).includes(v.key))return;const D=_e(b().rows.get(l));d.update(T=>{const H=Le(T[D]??[],c,v);H&&(T[D]=H)})}function F(c){const{rows:v,lifted:l}=b(),D=v.get(c);if(!D)return[];if(!D.parent)return C();const h=v.get(D.parent).children;if(!l.size)return h;const T=l.has(c);return h.filter(H=>l.has(H)===T)}function m(c){const v=new Set(n.value.collapsed);v.delete(c)||v.add(c),n.set({...n.value,collapsed:[...v]})}const E=s.createMemo(()=>{var c,v,l;return((c=t.sessions.current())==null?void 0:c.key)??((l=(v=t.tabs.list().find(D=>D.active))==null?void 0:v.session)==null?void 0:l.key)}),B=s.createMemo(()=>We(b().rows,E()??"")),y=s.createSelector(E),u=s.createSelector(I.pending);J.createKeyed(E,I.clearUnread),s.createEffect(()=>{var l,D;const c=t.sessions.current(),v=(l=t.screen.current())==null?void 0:l.composer.model();!(c!=null&&c.server.connected)||!v||(D=p(c.server.id))==null||D.selectModel(c.id,{id:v.modelID,providerID:v.providerID,variant:v.variant})});function x(c){return p(c.server).chat(c.sessionID)}function P(c,v){const l=p(c),D=(l==null?void 0:l.selections[v.id])??v.model;if(!D)return;const h=l!=null&&l.server.connected?l.server.data.location:void 0,{directory:T}=v.location,H=(h==null?void 0:h.model.list({directory:T}))??(h==null?void 0:h.model.list()),N=(h==null?void 0:h.provider.list({directory:T}))??(h==null?void 0:h.provider.list());return Be(D,ce.unwrap(H),ce.unwrap(N))}function a(c){const v=t.servers.get(c.server);if(v!=null&&v.connected){const l=Lt(v.data.session,c.sessionID);if(l)return l}return u(c.key)?"forking":Ze(x(c),y(c.key),f(c.key))}return{indexes:i,tree:b,projects:C,siblings:F,move:j,toggle:m,collapsed:z,current:E,currentPath:B,active:y,pinned:L,manuallyUnread:f,chat:x,modelFor:P,statusOf:a,actions:I,projectActions:w}}const Ft=J.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var Tt=e.template("<button type=button role=menuitem>"),_t=e.template("<div class=ocft-menu popover=manual role=menu>"),ve=e.template("<div role=separator>");const qt={newChat:"plus",hideProject:"outline-eye-slash",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function Bt(t,n){const r=t.ui,{pending:o,creating:d,exporting:i,archiving:g,createChat:p,run:I}=n.actions,[k,L]=s.createSignal(),f=s.createSelector(()=>{var m;return(m=k())==null?void 0:m.key}),z=m=>n.manuallyUnread(m.key)||me(m);let b,$;function A(){b.hidePopover(),$=void 0,L(void 0)}s.createEffect(()=>{const m=k();m&&!n.tree().rows.has(m.key)&&A()}),J.createKeyed(k,()=>{var y;const m=new AbortController,E={capture:!0,signal:m.signal},B=u=>{const x=u.composedPath();x.includes(b)||($==null?void 0:$.ariaHasPopup)==="menu"&&x.includes($)||A()};document.addEventListener("pointerdown",B,E),document.addEventListener("focusin",B,E),(y=b.parentElement)==null||y.addEventListener("scroll",A,{signal:m.signal}),window.addEventListener("blur",A,{signal:m.signal}),s.onCleanup(()=>m.abort())});function C(m,E){(m.key==="ContextMenu"||m.shiftKey&&m.key==="F10")&&w(m,E())}function w(m,E){var a;m.preventDefault(),m.stopPropagation();const B=m.currentTarget;if(m.type==="click"&&$===B)return A();$=m.type==="click"?B:m.type==="keydown"?m.target:void 0;const y=B.getBoundingClientRect(),u=m instanceof MouseEvent&&m.type==="contextmenu"&&(m.clientX||m.clientY),x=u?m.clientX:y.right,P=u?m.clientY:y.bottom+3;L(E),b.showPopover(),b.style.left=`${Math.max(4,Math.min(x,innerWidth-b.offsetWidth-4))}px`,b.style.top=`${Math.max(4,Math.min(P,innerHeight-b.offsetHeight-4))}px`,(a=b.querySelector("button:enabled"))==null||a.focus({preventScroll:!0})}function j(m){var x;if(m.key==="Escape"){m.preventDefault(),m.stopPropagation();const P=$;A(),P==null||P.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(m.key))return;m.preventDefault();const E=[...b.querySelectorAll("button:enabled")],B=E.findIndex(P=>P===document.activeElement),y=m.key==="ArrowDown"?1:-1,u=m.key==="Home"?0:m.key==="End"?E.length-1:B+y;(x=E[(u+E.length)%E.length])==null||x.focus()}function F(m){const E=()=>{const y=k(),u=m.action;A(),y&&(u==="hideProject"?y.sessionID===void 0&&n.projectActions.hide(y):u==="newChat"?y.sessionID===void 0&&p(y):y.sessionID!==void 0&&I(u,y))},B=()=>m.action==="newChat"?"untitled":m.action==="fork"&&o()?"forking":m.action;return(()=>{var y=Tt();return y.$$click=E,e.insert(y,e.createComponent(r.Icon,{get name(){return qt[m.action]}}),null),e.insert(y,()=>t.t(B()),null),e.effect(u=>{var x=m.disabled,P=m.action==="delete";return x!==u.e&&(y.disabled=u.e=x),P!==u.t&&y.classList.toggle("ocft-danger",u.t=P),u},{e:void 0,t:void 0}),y})()}return{show:w,keydown:C,isSelected:f,element:(()=>{var m=_t();m.$$keydown=j;var E=b;return typeof E=="function"?e.use(E,m):b=m,e.insert(m,e.createComponent(s.Show,{get when(){return k()},keyed:!0,children:B=>B.sessionID===void 0?[e.createComponent(F,{action:"newChat",get disabled(){var y;return!((y=t.servers.get(B.server))!=null&&y.connected)||!!d()}}),ve(),e.createComponent(F,{action:"hideProject"})]:[e.createComponent(F,{action:"fork",get disabled(){return!!o()}}),e.createComponent(F,{action:"rename"}),e.createComponent(F,{action:"export",get disabled(){return!!i()}}),ve(),e.createComponent(F,{get action(){return n.pinned(B.key)?"unpin":"pin"}}),e.createComponent(F,{get action(){return z(B)?"markRead":"markUnread"}}),e.createComponent(F,{action:"showInList"}),ve(),e.createComponent(F,{action:"archive",get disabled(){var y;return g[B.key]||!((y=t.servers.get(B.server))!=null&&y.connected)}}),e.createComponent(F,{action:"delete"})]})),e.effect(()=>{var B;return e.setAttribute(m,"aria-label",((B=k())==null?void 0:B.title)||t.t("untitled"))}),m})()}}e.delegateEvents(["click","keydown"]);function Ht(t,n,r){const[o,d]=s.createSignal(),[i,g]=s.createSignal();let p,I=!1;s.onCleanup(()=>p==null?void 0:p()),s.createEffect(()=>{const f=o();f&&!ue(f.keys,n(f.source))&&(p==null||p())});function k(f,z){if(f.button!==0||!f.isPrimary||f.ctrlKey||(p==null||p(),I=!1,f.target.closest(".ocft-chevron")))return;const b=f.currentTarget,$=b.closest("li"),A=$.parentElement;if(A.childElementCount<2)return;const C=$.classList.contains("ocft-node"),w=t(),{pointerId:j,clientY:F}=f,m=new AbortController,E={signal:m.signal,capture:!0};let B=f,y=0,u=0,x=0,P=0;const a=w.scrollTop;let c=-1,v=-1,l=[],D=[],h=8;function T(){o()&&!y&&(y=requestAnimationFrame(N))}function H(V,O,U){const Y=Math.min(30,V.height/4),M=Math.max(0,O-V.bottom+Y)-Math.max(0,V.top+Y-O),G=O-F+w.scrollTop-a,q=M*G>0?Math.sign(M):0;q!==P&&(P=q,x=U);const R=Math.min(32,U-u);if(u=U,!q)return;if(U-x<160)return T();const _=w.scrollTop;w.scrollTop+=q*(M/Y)**2*R*.36,_!==w.scrollTop&&T()}function N(V){var K,Z,ee,ne;y=0;const O=w.getBoundingClientRect(),{clientX:U,clientY:Y}=B;if(!(U>=O.left&&U<=O.right&&Y>=O.top&&Y<=O.bottom)||C&&(Y<D[0].getBoundingClientRect().top-4||Y>D[D.length-1].getBoundingClientRect().bottom+4)){P=0,v=c,g(void 0);return}if(V!==void 0&&H(O,Y,V),v=Pt(D.length,ie=>{const re=D[ie].firstElementChild.getBoundingClientRect();return(re.top+re.bottom)/2},Y,c,v),v===c){g(void 0);return}const G=v<c?v:v+1,q=(K=D[G-1])==null?void 0:K.getBoundingClientRect().bottom,R=(Z=D[G])==null?void 0:Z.getBoundingClientRect().top,_=q===void 0?R:R===void 0?q:(q+R)/2,te=C?w.querySelector(".ocft-project-heading").clientHeight+2:4,oe=Math.max(te,Math.min(_-O.top,O.height-4)),Q=Math.round(w.scrollTop+oe),S=_<O.top?"top":_>O.bottom?"bottom":void 0;(((ee=i())==null?void 0:ee.top)!==Q||((ne=i())==null?void 0:ne.edge)!==S)&&g({top:Q,start:h,edge:S})}function W(V=!1){m.abort(),cancelAnimationFrame(y),b.hasPointerCapture(j)&&b.releasePointerCapture(j),p=void 0,g(void 0);try{if(!V||v===c||!b.isConnected||!ue(l,n(z)))return;const O=w.scrollTop;r(z,{key:l[v],side:v<c?"before":"after"}),w.scrollTop=O,matchMedia("(prefers-reduced-motion: reduce)").matches||b.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{d(void 0)}}p=()=>W(),b.setPointerCapture(j),window.addEventListener("pointermove",V=>{if(V.pointerId===j){if(!I){if(Math.abs(V.clientY-F)<6)return;if(I=!0,l=n(z),c=v=l.indexOf(z),c<0||l.length<2||!b.isConnected)return W();const O=Array.from(A.children),U=O.indexOf($)-c;if(U<0||U+l.length>O.length)return W();D=O.slice(U,U+l.length),C&&(h=parseFloat(getComputedStyle(b).paddingInlineStart)),d({keys:l,source:z})}B=V,T()}},E),window.addEventListener("pointerup",V=>{V.pointerId===j&&(cancelAnimationFrame(y),B=V,o()&&N(),W(!0))},E),window.addEventListener("keydown",V=>{V.key==="Escape"&&(V.preventDefault(),V.stopPropagation(),I=!0,W())},E),window.addEventListener("blur",p,{signal:m.signal});for(const V of["pointercancel","lostpointercapture"])window.addEventListener(V,O=>{O.pointerId===j&&W()},E);w.addEventListener("scroll",T,E)}function L(f,z){if(!f.altKey||f.metaKey||f.ctrlKey||p||f.key!=="ArrowUp"&&f.key!=="ArrowDown")return;f.preventDefault(),f.stopPropagation();const b=f.key==="ArrowUp",$=n(z),A=$[$.indexOf(z)+(b?-1:1)];if(!A)return;const C=f.currentTarget;r(z,{key:A,side:b?"before":"after"}),C.focus({preventScroll:!0}),C.scrollIntoView({block:"nearest"})}return{dragging:()=>{var f;return(f=o())==null?void 0:f.source},isDragging:s.createSelector(()=>{var f;return(f=o())==null?void 0:f.source}),marker:i,start:k,keydown:L,clicked:f=>!I||f.detail===0}}var Ee=e.template("<span class=ocft-spinner>"),Vt=e.template("<span class=ocft-status role=img>"),Ot=e.template("<span class=ocft-status-dot>"),Rt=e.template("<span class=ocft-server>"),Fe=e.template("<ul class=ocft-children>"),Kt=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),Ut=e.template("<button type=button class=ocft-disclosure>"),Nt=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),Wt=e.template("<span class=ocft-pin role=img>"),Yt=e.template("<span class=ocft-extras>"),Gt=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),Xt=e.template("<span class=ocft-count>#"),Jt=e.template("<div class=ocft-notice role=status>"),Qt=e.template("<div class=ocft-tree><ul class=ocft-roots>"),Zt=e.template("<button type=button class=ocft-notice> · "),en=e.template("<div class=ocft-drop-line aria-hidden=true>");function tn(t){var g,p,I;if(t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.defaultPrevented)return;const n=".ocft-name",r=t.target.closest("li"),o=r==null?void 0:r.querySelector(n);if(!r||!o||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),t.key==="ArrowUp"||t.key==="ArrowDown"){const k=[...t.currentTarget.querySelectorAll(n)];(g=k[k.indexOf(o)+(t.key==="ArrowUp"?-1:1)])==null||g.focus();return}const d=t.key==="ArrowRight",i=r.querySelector(":scope > .ocft-row > .ocft-disclosure")??o;if(i.ariaExpanded===String(!d))i.click(),o.focus({preventScroll:!0});else{const k=d?r.querySelector("ul"):(p=r.parentElement)==null?void 0:p.closest("li");(I=k==null?void 0:k.querySelector(n))==null||I.focus()}}function nn(t){const{ctx:n,state:r}=t,{ui:o}=n,d=n.stores.view,{indexes:i,tree:g,projects:p,current:I,currentPath:k,collapsed:L,toggle:f,statusOf:z}=r,{creating:b,createChat:$,archiving:A}=r.actions;let C;const w=Ht(()=>C,r.siblings,r.move),j=Bt(n,r),F=s.createMemo(()=>n.list(Ft));function m(u){var x;return`${((x=r.chat(u.row).title)==null?void 0:x.trim())||n.t("untitled")} — ${n.t(`status.${u.status}`)}`}function E(u){return(()=>{var x=Vt();return e.insert(x,e.createComponent(s.Switch,{get fallback(){return Ot()},get children(){return[e.createComponent(s.Match,{get when(){return u.state==="working"||u.state==="forking"},get children(){return Ee()}}),e.createComponent(s.Match,{get when(){return u.state==="approval"},get children(){return e.createComponent(o.Icon,{name:"shield",size:"small"})}}),e.createComponent(s.Match,{get when(){return u.state==="question"},get children(){return e.createComponent(o.Icon,{name:"comment",size:"small"})}}),e.createComponent(s.Match,{get when(){return u.state==="failed"},get children(){return e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(s.Match,{get when(){return u.state==="interrupted"},get children(){return e.createComponent(o.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(s.Match,{get when(){return e.memo(()=>!!u.quiet)()&&u.state==="done"},get children(){return e.createComponent(o.Icon,{name:"check",size:"small"})}})]}})),e.effect(P=>{var a=!!u.quiet,c=u.state,v=u.label,l=u.label;return a!==P.e&&x.classList.toggle("ocft-quiet",P.e=a),c!==P.t&&e.setAttribute(x,"data-status",P.t=c),v!==P.a&&e.setAttribute(x,"aria-label",P.a=v),l!==P.o&&e.setAttribute(x,"title",P.o=l),P},{e:void 0,t:void 0,a:void 0,o:void 0}),x})()}J.createKeyed(()=>{const u=I();return u&&g().rows.has(u)&&u},()=>{const u=k(),x=d.value.collapsed.filter(a=>!u.has(a));x.length!==d.value.collapsed.length&&d.set({...d.value,collapsed:x});const P=requestAnimationFrame(()=>{var a;(a=C.querySelector('[aria-current="page"]'))==null||a.scrollIntoView({block:"nearest"})});s.onCleanup(()=>cancelAnimationFrame(P))});function B(u){const x=()=>g().rows.get(u.id),P=()=>n.servers.get(x().server),a=()=>!L(u.id),c=()=>x().children.length>0,v=()=>j.isSelected(u.id),l=()=>n.t("projectActions",{name:x().title}),D=s.createMemo(()=>!a()&&Ie(x(),g().rows,!0,z)),h=()=>n.t("newIn",{name:x().title||x().directory});return(()=>{var T=Kt(),H=T.firstChild,N=H.firstChild,W=N.firstChild,V=W.nextSibling,O=V.nextSibling,U=N.nextSibling,Y=U.nextSibling;return H.$$keydown=M=>j.keydown(M,x),H.$$contextmenu=M=>j.show(M,x()),N.$$click=M=>{c()&&w.clicked(M)&&f(u.id)},N.$$keydown=M=>w.keydown(M,u.id),N.$$pointerdown=M=>w.start(M,u.id),e.insert(W,e.createComponent(s.Show,{get when(){return c()},get children(){return e.createComponent(o.Icon,{get name(){return a()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(V,e.createComponent(o.Icon,{name:"folder"})),e.insert(O,()=>x().title),e.insert(N,e.createComponent(s.Show,{get when(){return i().length>1},get children(){var M=Rt();return e.insert(M,()=>{var G;return(G=P())==null?void 0:G.name}),M}}),null),e.insert(N,e.createComponent(s.Show,{get when(){return D()},children:M=>e.createComponent(E,{get state(){return M().status},get label(){return m(M())}})}),null),U.$$click=M=>j.show(M,x()),e.insert(U,e.createComponent(o.Icon,{name:"outline-dots"})),Y.$$click=M=>{M.detail<=1&&$(x())},e.insert(Y,e.createComponent(s.Show,{get when(){return b()===u.id},get fallback(){return e.createComponent(o.Icon,{name:"plus"})},get children(){return Ee()}})),e.insert(T,e.createComponent(s.Show,{get when(){return e.memo(()=>!!c())()&&a()},get children(){var M=Fe();return e.insert(M,e.createComponent(s.For,{get each(){return x().children},children:G=>e.createComponent(y,{id:G,depth:0})})),M}}),null),e.effect(M=>{var se;var G=!!w.isDragging(u.id),q=!!k().has(u.id),R=!!v(),_=ae(x().server,x().directory),te=x().directory,oe=p().length>1,Q=c()?a():void 0,S=p().length>1?n.t("reorderProject"):void 0,K=v(),Z=l(),ee=l(),ne=h(),ie=h(),re=!((se=P())!=null&&se.connected)||!!b();return G!==M.e&&T.classList.toggle("ocft-dragging",M.e=G),q!==M.t&&H.classList.toggle("ocft-current-project",M.t=q),R!==M.a&&H.classList.toggle("ocft-selected",M.a=R),_!==M.o&&e.setAttribute(H,"data-project",M.o=_),te!==M.i&&e.setAttribute(N,"title",M.i=te),oe!==M.n&&N.classList.toggle("ocft-movable",M.n=oe),Q!==M.s&&e.setAttribute(N,"aria-expanded",M.s=Q),S!==M.h&&e.setAttribute(V,"title",M.h=S),K!==M.r&&e.setAttribute(U,"aria-expanded",M.r=K),Z!==M.d&&e.setAttribute(U,"aria-label",M.d=Z),ee!==M.l&&e.setAttribute(U,"title",M.l=ee),ne!==M.u&&e.setAttribute(Y,"title",M.u=ne),ie!==M.c&&e.setAttribute(Y,"aria-label",M.c=ie),re!==M.w&&(Y.disabled=M.w=re),M},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0}),T})()}function y(u){const x=()=>g().rows.get(u.id),P=s.createMemo(()=>r.chat(x())),a=x().server,c=()=>n.servers.get(a),v=()=>r.active(u.id),l=()=>j.isSelected(u.id),D=()=>x().children,h=()=>!L(u.id),T=s.createMemo(()=>{var q;return(q=P().title)==null?void 0:q.trim()}),H=()=>T()||n.t("untitled"),N=()=>({key:u.id,server:a,sessionID:P().id,time:P().time,title:T()}),W=s.createMemo(()=>r.modelFor(a,P())),V=()=>{var R;const q=(R=W())==null?void 0:R.family;return q?n.icons[q]:W()?"models":"comment"},O=s.createMemo(()=>u.depth?H().match(/^(.+) \(fork #(\d+)\)$/):null),U=s.createMemo(()=>Ie(x(),g().rows,!h(),z)),Y=()=>{var R;const{outcome:q}=P();return((R=U())==null?void 0:R.status)??(q==="succeeded"?"done":q)},M=()=>{const q=U();if(q&&q.row.key!==u.id)return m(q);const R=Y();return R?n.t(`status.${R}`):""},G=()=>n.t(h()?"collapse":"expand",{name:H()});return(()=>{var q=Gt(),R=q.firstChild,_=R.firstChild,te=_.firstChild,oe=te.nextSibling,Q=_.nextSibling;return R.$$keydown=S=>j.keydown(S,N),R.$$contextmenu=S=>j.show(S,N()),e.insert(R,e.createComponent(s.Show,{get when(){return D().length>0},get children(){var S=Ut();return S.$$click=()=>f(u.id),e.insert(S,e.createComponent(o.Icon,{get name(){return h()?"chevron-down":"chevron-right"},size:"small"})),e.effect(K=>{var Z=h(),ee=G(),ne=G();return Z!==K.e&&e.setAttribute(S,"aria-expanded",K.e=Z),ee!==K.t&&e.setAttribute(S,"aria-label",K.t=ee),ne!==K.a&&e.setAttribute(S,"title",K.a=ne),K},{e:void 0,t:void 0,a:void 0}),S}}),_),_.$$click=S=>{w.clicked(S)&&r.actions.open(x())},_.$$keydown=S=>w.keydown(S,u.id),_.$$pointerdown=S=>w.start(S,u.id),e.insert(te,e.createComponent(o.Icon,{get name(){return V()},size:"small"}),null),e.insert(te,e.createComponent(s.Show,{get when(){var S;return(S=W())==null?void 0:S.fast},get children(){return Nt()}}),null),e.insert(oe,()=>{var S;return((S=O())==null?void 0:S[1])??H()}),e.insert(_,e.createComponent(s.Show,{get when(){return O()},children:S=>(()=>{var K=Xt();return K.firstChild,e.insert(K,()=>S()[2],null),K})()}),null),e.insert(_,e.createComponent(s.Show,{get when(){return r.pinned(u.id)},get children(){var S=Wt();return e.insert(S,e.createComponent(o.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(S,"aria-label",n.t("pinned"))),S}}),null),e.insert(_,e.createComponent(s.Show,{get when(){return Y()},children:S=>e.createComponent(E,{get state(){return S()},get quiet(){return!U()},get label(){return M()}})}),null),e.insert(R,e.createComponent(s.Show,{get when(){return F().length},get children(){var S=Yt();return e.insert(S,e.createComponent(s.For,{get each(){return F()},children:K=>e.createComponent(s.ErrorBoundary,{fallback:null,get children(){return e.createComponent(K.Badge,{server:a,get sessionID(){return P().id},get title(){return H()}})}})})),S}}),Q),Q.$$click=S=>{S.detail<=1&&r.actions.run("archive",N())},e.insert(Q,e.createComponent(o.Icon,{name:"archive"})),e.insert(q,e.createComponent(s.Show,{get when(){return e.memo(()=>D().length>0)()&&h()},get children(){var S=Fe();return e.insert(S,e.createComponent(s.For,{get each(){return D()},children:K=>e.createComponent(y,{id:K,get depth(){return u.depth+1}})})),S}}),null),e.effect(S=>{var Se,$e,je,Ae,Me;var K=!!w.isDragging(u.id),Z=u.depth,ee=!!(v()||!h()&&k().has(u.id)),ne=!!l(),ie=[H(),(Se=W())==null?void 0:Se.label,M()].filter(Boolean).join(`
`),re=($e=W())==null?void 0:$e.label,se=v()?"page":void 0,we=(je=W())==null?void 0:je.family,ye=[(Ae=W())==null?void 0:Ae.label,n.t("reorderProject")].filter(Boolean).join(`
`),ke=n.t("archiveChat",{name:H()}),xe=n.t("archive"),Ce=!((Me=c())!=null&&Me.connected)||A[u.id];return K!==S.e&&q.classList.toggle("ocft-dragging",S.e=K),Z!==S.t&&e.setStyleProperty(q,"--ocft-depth",S.t=Z),ee!==S.a&&R.classList.toggle("ocft-active",S.a=ee),ne!==S.o&&R.classList.toggle("ocft-selected",S.o=ne),ie!==S.i&&e.setAttribute(_,"title",S.i=ie),re!==S.n&&e.setAttribute(_,"aria-description",S.n=re),se!==S.s&&e.setAttribute(_,"aria-current",S.s=se),we!==S.h&&e.setAttribute(te,"data-family",S.h=we),ye!==S.r&&e.setAttribute(te,"title",S.r=ye),ke!==S.d&&e.setAttribute(Q,"aria-label",S.d=ke),xe!==S.l&&e.setAttribute(Q,"title",S.l=xe),Ce!==S.u&&(Q.disabled=S.u=Ce),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0}),q})()}return(()=>{var u=Qt(),x=u.firstChild,P=C;return typeof P=="function"?e.use(P,u):C=u,e.insert(u,e.createComponent(s.For,{get each(){return i()},children:a=>e.createComponent(s.Show,{get when(){return e.memo(()=>!!a.failed())()&&a.server.connected},get children(){var c=Zt(),v=c.firstChild;return e.addEventListener(c,"click",a.retry,!0),e.insert(c,()=>n.t("failed"),v),e.insert(c,()=>n.t("retry"),null),c}})}),x),e.insert(u,e.createComponent(s.Show,{get when(){return e.memo(()=>!p().length)()&&!i().some(a=>a.failed())},get children(){var a=Jt();return e.insert(a,()=>n.t(i().some(c=>c.server.connected)?i().some(c=>c.server.connected&&c.loading())?"loading":"empty":"offline")),a}}),x),x.$$keydown=a=>{w.dragging()||tn(a)},e.insert(x,e.createComponent(s.For,{get each(){return p()},children:a=>e.createComponent(B,{id:a})})),e.insert(u,e.createComponent(s.Show,{get when(){return w.marker()},children:a=>(()=>{var c=en();return e.effect(v=>{var l=`${a().top}px`,D=`${a().start}px`,h=a().edge;return l!==v.e&&e.setStyleProperty(c,"top",v.e=l),D!==v.t&&e.setStyleProperty(c,"inset-inline-start",v.t=D),h!==v.a&&e.setAttribute(c,"data-edge",v.a=h),v},{e:void 0,t:void 0,a:void 0}),c})()}),null),e.insert(u,()=>j.element,null),e.effect(a=>{var c=!!w.dragging(),v=n.t("tree");return c!==a.e&&u.classList.toggle("ocft-reordering",a.e=c),v!==a.t&&e.setAttribute(x,"aria-label",a.t=v),a},{e:void 0,t:void 0}),u})()}e.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const on=`/* Only hide the adjacent native strip once the replacement actually rendered. */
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
.ocft-tree:not(.ocft-reordering) .ocft-node:not(:only-child) > .ocft-chat .ocft-model { cursor: grab; }
.ocft-reordering, .ocft-reordering .ocft-row .ocft-name, .ocft-reordering .ocft-movable .ocft-grip { cursor: grabbing; }
.ocft-dragging > .ocft-row > .ocft-name {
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
`;var rn=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),an=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),cn=e.template("<span class=ocft-heading>"),sn=e.template("<button class=ocft-notice> · ");const ln=J.Plugin.define({icons:Mt,stores:{folders:J.Store.global(X.Schema.Array(X.Schema.String),[]),hiddenProjects:J.Store.global(X.Schema.Array(X.Schema.String),[]),projectOrder:J.Store.global(X.Schema.Array(X.Schema.String),[]),chatOrder:J.Store.global(X.Schema.Record(X.Schema.String,X.Schema.Array(X.Schema.String)),{}),marks:J.Store.global(X.Schema.Struct({pinned:X.Schema.Array(X.Schema.String),unread:X.Schema.Array(X.Schema.String)}),{pinned:[],unread:[]}),view:J.Store.global(X.Schema.Struct({tree:X.Schema.Boolean,collapsed:X.Schema.Array(X.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",archiveTitle:"Archived chats",archiveSearch:"Search archived chats",allProjects:"All projects",today:"Today",yesterday:"Yesterday",earlier:"Earlier",restore:"Restore",restoreChat:"Restore: {{name}}",restored:"Chat restored",archiveEmpty:"No archived chats",noMatches:"No matching chats",clearFilters:"Clear filters",showMore:"Show more",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",archiveTitle:"Архив чатов",archiveSearch:"Поиск по архиву",allProjects:"Все проекты",today:"Сегодня",yesterday:"Вчера",earlier:"Ранее",restore:"Восстановить",restoreChat:"Восстановить: {{name}}",restored:"Чат восстановлен",archiveEmpty:"Архив пуст",noMatches:"Чаты не найдены",clearFilters:"Сбросить фильтры",showMore:"Показать ещё",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),dn=J.Plugin.define({...ln,setup(t){t.add(J.Style,on+`
`+pt),t.add(J.SettingsPage,{id:"session-tree-archive",icon:"archive",get title(){return t.t("archiveTitle")},get entries(){return[{id:"session-tree-archive",title:t.t("archiveTitle"),keywords:t.t("restore")}]},render:()=>e.createComponent(ht,{ctx:t})});const n=t.stores.view,r=t.ui;function o(i){async function g(p){var k;const I=await((k=i.state)==null?void 0:k.projectActions.add());I&&requestAnimationFrame(()=>{var f,z;const L=(f=p.closest(".ocft-host"))==null?void 0:f.querySelectorAll(".ocft-project-heading");L&&((z=[...L].find(b=>b.dataset.project===I))==null||z.scrollIntoView({block:"nearest"}))})}return(()=>{var p=an(),I=p.firstChild,k=I.firstChild,L=k.nextSibling;return e.insert(p,e.createComponent(s.Show,{get when(){return i.state},get fallback(){return(()=>{var f=cn();return e.insert(f,()=>t.t("sessions")),f})()},get children(){var f=rn(),z=f.firstChild;return f.$$click=b=>void g(b.currentTarget),e.insert(f,e.createComponent(r.Icon,{name:"folder-add-left"}),z),e.insert(z,()=>t.t("addProject")),e.effect(b=>{var C;var $=!((C=i.state)!=null&&C.projectActions.canAdd()),A=t.t("addProject");return $!==b.e&&(f.disabled=b.e=$),A!==b.t&&e.setAttribute(f,"title",b.t=A),b},{e:void 0,t:void 0}),f}}),I),k.$$click=()=>n.set({...n.value,tree:!1}),e.insert(k,e.createComponent(r.Icon,{name:"bullet-list"})),L.$$click=()=>n.set({...n.value,tree:!0}),e.insert(L,e.createComponent(r.Icon,{name:"filetree"})),e.effect(f=>{var z=t.t("view"),b=!n.value.tree,$=t.t("list"),A=t.t("list"),C=n.value.tree,w=t.t("tree"),j=t.t("tree");return z!==f.e&&e.setAttribute(I,"aria-label",f.e=z),b!==f.t&&e.setAttribute(k,"aria-pressed",f.t=b),$!==f.a&&e.setAttribute(k,"title",f.a=$),A!==f.o&&e.setAttribute(k,"aria-label",f.o=A),C!==f.i&&e.setAttribute(L,"aria-pressed",f.i=C),w!==f.n&&e.setAttribute(L,"title",f.n=w),j!==f.s&&e.setAttribute(L,"aria-label",f.s=j),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),p})()}function d(){const i=Et(t);return[e.createComponent(o,{state:i}),e.createComponent(nn,{ctx:t,state:i})]}It(()=>e.createComponent(s.Show,{get when(){return n.value.tree},get fallback(){return e.createComponent(o,{})},get children(){return e.createComponent(s.ErrorBoundary,{fallback:(i,g)=>(console.error(t.id,i),[e.createComponent(o,{}),(()=>{var p=sn(),I=p.firstChild;return e.addEventListener(p,"click",g,!0),e.insert(p,()=>t.t("failed"),I),e.insert(p,()=>t.t("retry"),null),p})()]),get children(){return e.createComponent(d,{})}})}}))}});e.delegateEvents(["click"]);exports.default=dn;
