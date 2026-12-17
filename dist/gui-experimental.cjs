"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),ee=require("@opencode/plugin/gui"),Y=require("effect"),s=require("solid-js"),fe=require("solid-js/store");function Re(t,n){var r,o;return t.id===n.id&&t.parentID===n.parentID&&t.projectID===n.projectID&&t.location.directory===n.location.directory&&((r=t.fork)==null?void 0:r.sessionID)===((o=n.fork)==null?void 0:o.sessionID)&&t.time.archived===n.time.archived}function Se(t,n){return`${t}
${n}`}function Ke(t){return t.split(/[/\\]/).filter(Boolean).at(-1)||t}function pe(t){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(t)?t.replaceAll("\\","/"):t).replace(/\/+$/,"")||"/"}function ie(t,n){return`${t}
${pe(n)}`}function Ue(t,n,r){const o=new Set(r),a=[],i=[];for(const p of t){const y=n.get(p);!y||y.sessionID!==void 0||y.section||(o.size&&o.has(ie(y.server,y.directory))?i.push(y):a.push(p))}return{visible:a,hidden:i}}function Be(t,n,r=new Map){const o=new Map,a=new Map,i=new Set;for(const u of n){if(o.set(u.id,u),!u.canonical)continue;const g=pe(u.canonical);if(u.time.archived!==void 0){i.add(g);continue}const v=a.get(g);(!v||u.id!=="global"&&(v.id==="global"||u.time.active>v.time.active))&&a.set(g,u)}const p=new Map;function y(u,g,v){var w;const P=u==="global"?void 0:o.get(u),b=v??pe((P==null?void 0:P.canonical)||g),C=a.get(b)??P,E=(C==null?void 0:C.id)??u,D=`project
${t}
${E==="global"?b:E}`,k=r.get(D);if(k&&k.sessionID===void 0&&!k.section)return k;const M=(C==null?void 0:C.canonical)||g,F={key:D,server:t,directory:M,title:((w=C==null?void 0:C.name)==null?void 0:w.trim())||Ke(M),children:[],count:0};return r.set(D,F),F}function x(u){const g=u.projectID,v=u.location.directory;if(g==="global"){const E=pe(v);return i.has(E)&&!a.has(E)?void 0:y(g,v,E)}const P=p.get(g);if(P)return P;const b=o.get(g);if((b==null?void 0:b.time.archived)!==void 0)return;const C=y(g,v);return b!=null&&b.canonical&&p.set(g,C),C}return{byDirectory:a,archivedPaths:i,groupFor:y,projectFor:x}}function Ne(t){for(const n of t.values()){let r=n;for(;!r.row.parent;){const{group:o,row:a}=r;r.visitedFrom=n.row.key;const i=a.forkOf?t.get(a.forkOf):void 0;if(!i||i.group!==o||i.visitedFrom===n.row.key){o.children.push(a.key),a.parent=o.key;break}i.row.children.push(a.key),a.parent=i.row.key,r=i}}}function _e(t){return t.sessionID===void 0?`folder
${ie(t.server,t.directory)}`:t.key}function We(t,n,r){const o=new Set;for(const i of r){let p=t.get(i);for(;p!=null&&p.parent&&!o.has(p.key);)o.add(p.key),p=t.get(p.parent)}const a=new Map;for(const i of t.values()){if(!i.children.length)continue;const p=_e(i),y=n[p];if(!y)a.set(p,i.children);else{const x=new Set(i.children),u=y.filter(g=>x.delete(g));x.size&&a.set(p,[...x]),i.children=x.size?[...x,...u]:u}if(o.size&&i.children.length>1){const x=i.children.filter(u=>o.has(u));x.length&&(i.children=x.concat(i.children.filter(u=>!o.has(u))))}}return{lifted:o,additions:a}}function Ye(t,n,r){for(const o of n){const a=t.get(o),i=r[ie(a.server,a.directory)];if(!(i!=null&&i.length))continue;const p=new Map,y=[];for(const x of i){if(t.has(x.key))continue;const u={key:x.key,title:x.title,section:!0,parent:o,server:a.server,directory:a.directory,children:[],count:0};t.set(x.key,u),y.push(x.key);for(const g of x.chats)p.set(g,u)}for(const x of a.children){const u=t.get(x),g=p.get(u.forkOf??x);g?(u.parent=g.key,g.children.push(x),g.count++):y.push(x)}a.children=y}}function Ge(t,n,r){const o=t.get(n),a=t.get(r);if(!(o!=null&&o.sessionID)||o.forkOf||!o.parent||!a||a.sessionID!==void 0)return;const i=t.get(o.parent);if(!(!i||i.sessionID!==void 0||i.key===r)&&(i.parent??i.key)===(a.parent??a.key))return{project:ie(a.server,a.directory),section:a.section?a.key:void 0}}function Xe(t,n=[],r={},o={}){const a=new Map,i=new Map,p=new Map;for(const{server:u,sessions:g,projects:v,folders:P=[]}of t){const{byDirectory:b,archivedPaths:C,groupFor:E,projectFor:D}=Be(u,v,a);for(const k of g){if(k.parentID||k.time.archived!==void 0)continue;const M=Se(u,k.id);if(i.has(M))continue;const F=D(k);if(!F)continue;const w={key:M,server:u,directory:k.location.directory,sessionID:k.id,children:[],count:0,forkOf:k.fork&&Se(u,k.fork.sessionID)};p.set(F.key,Math.max(p.get(F.key)??0,k.time.updated)),F.count++,a.set(M,w),i.set(M,{row:w,group:F})}for(const k of b.values()){const M=E(k.id,k.canonical);p.has(M.key)||p.set(M.key,k.time.active)}for(const k of P){const M=pe(k);if(b.has(M)||C.has(M))continue;const F=E("global",k,M);p.has(F.key)||p.set(F.key,0)}}Ne(i);const y=[...p].sort((u,g)=>g[1]-u[1]).map(([u])=>u),x=We(a,r,n);return Ye(a,y,o),{projects:y,rows:a,...x}}function Je(t,n){var a,i;const r=new Set;let o=(a=t.get(n))==null?void 0:a.parent;for(;o;)r.add(o),o=(i=t.get(o))==null?void 0:i.parent;return r}function Qe(t,n){var a;const r=new Map,o=new Map;for(const i of t){const{projectFor:p}=Be(i.server,i.projects);for(const y of i.sessions){const x=y.time.archived;if(x===void 0||y.parentID)continue;const u=Se(i.server,y.id);if(o.has(u))continue;const g=p(y);if(!g)continue;r.set(g.key,g);const v=((a=y.title)==null?void 0:a.trim())||n;o.set(u,{key:u,chat:y,title:v,project:g,archived:x,search:`${v}
${g.title}`.toLowerCase()})}}return{projects:[...r.values()].sort((i,p)=>i.title.localeCompare(p.title)),chats:[...o.values()].sort((i,p)=>p.archived-i.archived||i.key.localeCompare(p.key))}}function Ze(t,n,r){const o=n.trim().toLowerCase();return!o&&!r?t:t.filter(a=>(!r||a.project.key===r)&&a.search.includes(o))}const et=["today","yesterday","earlier"];function tt(t,n){const r=new Date(n.getFullYear(),n.getMonth(),n.getDate()),o=new Date(r);o.setDate(r.getDate()-1);const a={today:[],yesterday:[],earlier:[]};for(const i of t)a[i.archived>=+r?"today":i.archived>=+o?"yesterday":"earlier"].push(i);return a}const me={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function Ae({time:t}){return t.idle!==void 0&&(t.viewed===void 0||t.idle>t.viewed)}function nt(t,n,r){let o=r(t);for(const a of n){if(o==="approval")break;if(a===t)continue;const i=r(a);i&&(!o||me[i]>me[o])&&(o=i)}return o}function ot(t,n,r){if(t.time.archived===void 0){if(r)return"unread";if(!(n||!Ae(t)))return t.outcome==="failed"?"failed":t.outcome==="succeeded"?"done":"unread"}}function we(t,n,r,o){if(!r||!t.children.length){if(!t.sessionID)return;const p=o(t);return p?{row:t,status:p}:void 0}let a;const i=[t];for(const p of i){if(p.sessionID){const y=o(p);if(y==="approval")return{row:p,status:y};y&&(!a||me[y]>me[a.status])&&(a={row:p,status:y})}for(const y of p.children)i.push(n.get(y))}return a}function He(t,n){const r=t.tabs.list().find(o=>{var a;return((a=o.session)==null?void 0:a.key)===n});r&&t.tabs.close(r.key)}async function $e(t,n,r,o=!0){const a=t.servers.get(n.server);if(t.signal.aborted)return!1;try{if(!(a!=null&&a.connected))throw new Error(t.t("offline"));return await a.client.session.update({sessionID:n.sessionID,archived:r},{signal:t.signal}),t.signal.aborted?!1:(r&&He(t,n.key),o&&t.toast.show({title:t.t(r?"archived":"restored"),description:n.title||t.t("untitled"),actions:[{label:t.t("undo"),run:()=>void $e(t,n,!r,!1)}]}),!0)}catch(i){return t.signal.aborted||t.toast.show({variant:"error",title:t.t("actionFailed"),description:i instanceof Error?i.message:String(i)}),!1}}function rt(t,n){const r=t.stores.marks,[o,a]=s.createSignal(),[i,p]=s.createSignal(),[y,x]=s.createSignal(),[u,g]=fe.createStore({});function v(D){r.value.unread.includes(D)&&r.update(k=>{k.unread=k.unread.filter(M=>M!==D)})}function P(D){v(D.key),t.tabs.open({server:D.server,id:D.sessionID},{focus:!0})}function b(D,k){var M;D.data.session.remember(k),(M=n(D.id))==null||M.remember(k),t.tabs.open({server:D.id,id:k.id},{focus:!0})}async function C(D){const k=t.servers.get(D.server);if(!(!(k!=null&&k.connected)||o())){a(D.key);try{const M=await k.client.session.create({location:{directory:D.directory}},{signal:t.signal});t.signal.aborted||b(k,M)}catch(M){t.signal.aborted||t.toast.show({variant:"error",title:t.t("createFailed"),description:M instanceof Error?M.message:String(M)})}finally{a(void 0)}}}async function E(D,k){var B,A,L,h,$;const{key:M,sessionID:F}=k;if(!F||t.signal.aborted||D==="archive"&&u[M])return;const w=t.servers.get(k.server);if(!(w!=null&&w.connected))return;const O={signal:t.signal};try{switch(D){case"showInList":P(k),t.stores.view.update(l=>{l.tree=!1});return;case"pin":case"unpin":r.update(l=>{l.pinned=l.pinned.filter(m=>m!==M),D==="pin"&&l.pinned.unshift(M)});return;case"markUnread":r.update(l=>{l.unread.includes(M)||l.unread.push(M)});return;case"markRead":{const l=k.time.idle;l!==void 0&&Ae(k)&&(await w.client.session.view({sessionID:F,idle:l},O),(B=n(k.server))==null||B.markViewed(F,l)),v(M);return}case"archive":{g(M,!0),await $e(t,k,!0)&&((A=n(k.server))==null||A.forget(F));return}case"delete":{if(!await t.dialogs.confirm({title:t.t("deleteTitle"),description:t.t("deleteDescription",{name:k.title||t.t("untitled")}),confirm:t.t("deleteConfirm"),danger:!0})||t.signal.aborted||(await w.client.session.remove({sessionID:F},O),t.signal.aborted))return;(L=n(k.server))==null||L.forget(F),He(t,M),r.update(m=>{m.pinned=m.pinned.filter(d=>d!==M),m.unread=m.unread.filter(d=>d!==M)});return}case"export":{x(M);const l=await w.client.experimental.session.export({sessionID:F},O);if(t.signal.aborted)return;const m=(h=l.info.title)==null?void 0:h.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await t.system.save({name:`${m||F}.json`,content:JSON.stringify(l,null,2)});return}case"rename":{const l=($=await t.dialogs.prompt({title:t.t("rename"),value:k.title,submit:t.t("save")}))==null?void 0:$.trim();l&&l!==k.title&&await w.client.session.update({sessionID:F,title:l},O);return}case"fork":{p(M);const l=await w.client.session.fork({sessionID:F},O);t.signal.aborted||b(w,l)}}}catch(l){if(t.signal.aborted)return;const m=l instanceof Error?l.message:String(l);t.toast.show({variant:"error",title:t.t(D==="fork"?"forkFailed":D==="rename"?"renameFailed":"actionFailed"),description:m.includes("Cannot fork empty session")?t.t("forkEmpty"):m})}finally{D==="fork"&&p(void 0),D==="export"&&x(void 0),D==="archive"&&g(M,void 0)}}return{creating:o,pending:i,exporting:y,archiving:u,createChat:C,open:P,clearUnread:v,run:E}}function ge(t){const n=t.slice(t.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const Le=new WeakMap;function it(t,n){let r=Le.get(n);return r||(r=new Map(n.map(o=>[`${o.providerID}
${o.id}`,o])),Le.set(n,r)),r.get(`${t.providerID}
${t.id}`)}function Ve(t,n,r){var u,g,v;const o=n&&it(t,n),a=((u=r==null?void 0:r.find(P=>P.id===t.providerID))==null?void 0:u.name)||t.providerID,i=(o==null?void 0:o.name)||t.id,p=ge(t.id)??(o&&(ge(o.modelID)??ge(o.family??"")??ge(i))),y=((v=(g=o==null?void 0:o.experimental)==null?void 0:g.speed)==null?void 0:v.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(t.id.split("/").at(-1)),x=[i,y&&!/\bfast\b/i.test(i)&&"Fast",a,t.variant].filter(Boolean).join(" · ");return{family:p,fast:y,label:x}}async function at(t,n,r){const o=[];let a;do{const i=await t.session.list({parentID:null,archived:r,order:"desc",limit:500,cursor:a},{signal:n});if(o.push(...i.data),!i.data.length||i.cursor.next===a)break;a=i.cursor.next??void 0}while(a);return o}function Oe(t,n){return s.createMemo(s.mapArray(()=>t.servers.list().map(r=>t.servers.get(r)).filter(r=>!!r),r=>st(r,n==="archive")))}function ct(t){const n=new Set;function r(o){for(const a of o)n.has(a)||(n.add(a),Promise.allSettled([t.permission.sync(a),t.form.sync(a),t.pending.sync(a)]))}r(s.untrack(()=>[...t.permission.sessions(),...t.form.sessions()])),s.createEffect(()=>r(t.active()))}function st(t,n){const[r,o]=s.createSignal([]),a=s.createMemo(()=>{const A=r(),L=new Set(A.map(h=>h.id));return[...A,...t.data.project.list().filter(h=>!L.has(h.id))]}),[i,p]=s.createSignal([]),[y,x]=s.createSignal(!0),[u,g]=s.createSignal(!1),[v,P]=s.createSignal(0),b=new Map,C=new Map;let E=!1;function D(){p(s.untrack(()=>Array.from(b.values(),([A])=>A())))}function k(A){var L;return(L=b.get(A))==null?void 0:L[0]()}const[M,F]=fe.createStore({});function w(A,L){F(A,{id:L.id,providerID:L.providerID,variant:L.variant})}function O(A,L){E?C.delete(A):C.set(A,null),s.batch(()=>{if(!L||L.parentID||L.time.archived!==void 0!==n){F(A,void 0),b.delete(A)&&D();return}const h=b.get(A);if(h){const[$,l]=h,m=!Re($(),L);if(l(L),!n&&!m)return}else b.set(A,s.createSignal(L));D()})}function B(A,L){const h=k(A);h&&O(A,{...h,time:{...h.time,viewed:L}})}return ee.createKeyed(()=>t.connected&&{data:t.data,client:t.client,attempt:v()},({data:A,client:L})=>{const h=new AbortController,{signal:$}=h;s.onCleanup(()=>h.abort()),E=!1,C.clear(),F(fe.reconcile({})),x(!0),g(!1),n||ct(A.session);const l=new Map;s.onCleanup(A.on("project.updated",({data:c})=>{l.set(c.id,c),E&&o([...l.values()])}));async function m(c){const I=Symbol();if(C.set(c,I),await Promise.resolve(),!($.aborted||I!==C.get(c)))try{const f=await L.session.get({sessionID:c},{signal:$});!$.aborted&&I===C.get(c)&&O(c,f)}catch{!$.aborted&&I===C.get(c)&&g(!0)}}s.onCleanup(A.on("session.archived",({data:c})=>n?void m(c.sessionID):O(c.sessionID))),s.onCleanup(A.on("session.unarchived",({data:c})=>n?O(c.sessionID):void m(c.sessionID))),s.onCleanup(A.on("session.deleted",({data:c})=>O(c.sessionID)));const d=c=>b.has(c)||(C.has(c)?!!C.get(c):!E);for(const c of["session.moved","session.renamed"])s.onCleanup(A.on(c,I=>{const f=I.data.sessionID;d(f)&&m(f)}));if(!n){s.onCleanup(A.on("session.created",c=>{c.data.parentID||m(c.data.sessionID)})),s.onCleanup(A.on("session.forked",c=>void m(c.data.sessionID))),s.onCleanup(A.on("session.model.selected",({data:{sessionID:c,model:I}})=>{d(c)&&w(c,I)}));for(const c of["session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])s.onCleanup(A.on(c,I=>{if(I.type==="session.execution.interrupted"&&I.data.reason==="shutdown")return;const f=I.data.sessionID;d(f)&&m(f)}))}Promise.all([at(L,$,n),L.project.list({archived:!0},{signal:$})]).then(([c,I])=>{if(!$.aborted){for(const f of I)l.has(f.id)||l.set(f.id,f);for(const f of b.keys())C.has(f)||b.delete(f);for(const f of c)f.parentID||f.time.archived!==void 0!==n||C.has(f.id)||b.set(f.id,s.createSignal(f));E=!0;for(const[f,z]of C)z||C.delete(f);s.batch(()=>{o([...l.values()]),D(),x(!1)})}},()=>{$.aborted||(x(!1),g(!0))})}),{server:t,projects:a,sessions:i,chat:k,loading:y,failed:u,selections:M,selectModel:w,markViewed:B,forget:A=>O(A),remember:A=>O(A.id,A),retry:()=>P(A=>A+1)}}var lt=e.template('<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.25 stroke-linejoin=round stroke-linecap=round aria-hidden=true><path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75">'),dt=e.template("<div class=ocft-archive-item><button type=button class=ocft-archive-open><span class=ocft-model aria-hidden=true></span><span class=ocft-archive-copy><span class=ocft-label></span><span class=ocft-archive-meta><span class=ocft-label></span></span></span></button><time></time><button type=button class=ocft-restore><span>"),ft=e.template("<span class=ocft-spinner>"),ut=e.template("<button type=button>"),Fe=e.template("<div class=ocft-archive-message role=status>"),ht=e.template("<div class=ocft-archive-page><div class=ocft-archive-tools><div class=ocft-archive-search><input type=text aria-keyshortcuts=/ autocomplete=off>"),pt=e.template("<span class=ocft-archive-count>"),vt=e.template("<kbd>/"),gt=e.template("<div class=ocft-archive-message role=alert> · ");const ye=50;function mt(t){const{ctx:n}=t,{ui:r}=n,o=Oe(n,"archive"),a=s.createMemo(()=>o().filter(l=>l.server.connected)),i=()=>a().some(l=>l.loading()),p=s.createMemo(()=>Qe(a().map(l=>({server:l.server.id,projects:l.projects(),sessions:l.sessions()})),n.t("untitled"))),[y,x]=s.createSignal(""),[u,g]=s.createSignal(""),[v,P]=s.createSignal(ye),[b,C]=fe.createStore({}),[E,D]=s.createSignal(new Date);let k;function M(l){const m=n.servers.get(l.server);return m&&!m.builtin?`${l.title} · ${m.name}`:l.title}const F=s.createMemo(()=>{const l=new Set,m=new Set;for(const d of p().projects){const c=M(d);l.has(c)&&m.add(c),l.add(c)}return[{value:"",label:n.t("allProjects")},...p().projects.map(d=>{const c=M(d);return{value:d.key,label:m.has(c)?`${c} · ${d.directory}`:c}})]}),w=s.createMemo(()=>F().some(l=>l.value===u())?u():""),O=s.createMemo(()=>Ze(p().chats,y(),w())),B=s.createMemo(()=>tt(O().slice(0,v()),E())),A=s.createMemo(()=>{const l=n.locale.locale();return{time:new Intl.DateTimeFormat(l,{hour:"2-digit",minute:"2-digit"}),date:new Intl.DateTimeFormat(l,{day:"numeric",month:"short"}),full:new Intl.DateTimeFormat(l,{dateStyle:"medium",timeStyle:"short"})}});s.onMount(()=>{function l(c){c.key!=="/"||c.ctrlKey||c.altKey||c.metaKey||c.defaultPrevented||c.target instanceof Element&&c.target.closest("input, textarea, [contenteditable], [role=listbox]")||k.getClientRects().length&&(c.preventDefault(),k.focus())}document.addEventListener("keydown",l),s.onCleanup(()=>document.removeEventListener("keydown",l));function m(){const c=new Date;return c.setHours(24,0,0,0),setTimeout(()=>{D(new Date),d=m()},c.getTime()-Date.now())}let d=m();s.onCleanup(()=>clearTimeout(d))});function L(l,m){x(l),g(m),P(ye)}async function h(l){if(b[l.key])return;C(l.key,!0);const m=l.project.server,d=l.chat.id,c=await $e(n,{server:m,sessionID:d,key:l.key,title:l.title},!1),I=a().find(f=>f.server.id===m);c&&(I==null?void 0:I.chat(d))===l.chat&&I.forget(d),C(l.key,void 0)}function $(l){const{row:m}=l,{chat:d,project:c,title:I}=m,f=d.model&&Ve(d.model),z=()=>n.t("restoreChat",{name:I}),_=new Date(m.archived);return(()=>{var R=dt(),K=R.firstChild,W=K.firstChild,q=W.nextSibling,te=q.firstChild,J=te.nextSibling,X=J.firstChild,S=K.nextSibling,H=S.nextSibling,V=H.firstChild;return K.$$click=()=>n.tabs.open({server:c.server,id:d.id},{focus:!0}),e.insert(W,e.createComponent(r.Icon,{get name(){return e.memo(()=>!!(f!=null&&f.family))()?n.icons[f.family]:f?"models":"comment"}})),e.insert(te,I),e.insert(X,()=>M(c)),e.insert(J,e.createComponent(s.Show,{get when(){return d.fork},get children(){return e.createComponent(r.Icon,{name:"fork",size:"small"})}}),null),e.insert(S,()=>(l.earlier?A().date:A().time).format(_)),H.$$click=T=>{T.detail<=1&&h(m)},e.insert(H,e.createComponent(s.Show,{get when(){return!b[m.key]},get fallback(){return ft()},get children(){return lt()}}),V),e.insert(V,()=>n.t("restore")),e.effect(T=>{var U=[I,c.directory,f==null?void 0:f.label].filter(Boolean).join(`
`),G=f==null?void 0:f.family,Q=_.toISOString(),Z=A().full.format(_),j=z(),N=z(),ne=b[m.key];return U!==T.e&&e.setAttribute(K,"title",T.e=U),G!==T.t&&e.setAttribute(W,"data-family",T.t=G),Q!==T.a&&e.setAttribute(S,"datetime",T.a=Q),Z!==T.o&&e.setAttribute(S,"title",T.o=Z),j!==T.i&&e.setAttribute(H,"aria-label",T.i=j),N!==T.n&&e.setAttribute(H,"title",T.n=N),ne!==T.s&&(H.disabled=T.s=ne),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),R})()}return e.createComponent(r.SettingsLayout,{get title(){return n.t("archiveTitle")},get actions(){return e.createComponent(s.Show,{get when(){return e.memo(()=>!!a().length)()&&!i()},get children(){var l=pt();return e.insert(l,()=>O().length),l}})},get children(){var l=ht(),m=l.firstChild,d=m.firstChild,c=d.firstChild;e.insert(d,e.createComponent(r.Icon,{name:"magnifying-glass"}),c),c.$$keydown=f=>{f.key!=="Escape"||!y()||(f.stopPropagation(),L("",w()))},c.$$input=f=>L(f.currentTarget.value,w());var I=k;return typeof I=="function"?e.use(I,c):k=c,e.setAttribute(c,"spellcheck",!1),e.insert(d,e.createComponent(s.Show,{get when(){return y()},get fallback(){return vt()},get children(){var f=ut();return f.$$click=()=>{L("",w()),k.focus()},e.insert(f,e.createComponent(r.Icon,{name:"close",size:"small"})),e.effect(()=>e.setAttribute(f,"aria-label",n.t("clearFilters"))),f}}),null),e.insert(m,e.createComponent(r.Select,{class:"ocft-archive-select",get label(){return n.t("allProjects")},get options(){return F()},get value(){return w()},onChange:f=>L(y(),f)}),null),e.insert(l,e.createComponent(s.For,{get each(){return a()},children:f=>e.createComponent(s.Show,{get when(){return f.failed()},get children(){var z=gt(),_=z.firstChild;return e.insert(z,()=>f.server.name,_),e.insert(z,()=>n.t("failed"),null),e.insert(z,e.createComponent(r.Button,{get onClick(){return f.retry},get children(){return n.t("retry")}}),null),z}})}),null),e.insert(l,e.createComponent(s.Show,{get when(){return!a().length||i()},get children(){var f=Fe();return e.insert(f,()=>n.t(a().length?"loading":"offline")),f}}),null),e.insert(l,e.createComponent(s.Show,{get when(){return e.memo(()=>!!(a().length&&!i()&&!O().length))()&&!a().some(f=>f.failed())},get children(){var f=Fe();return e.insert(f,e.createComponent(s.Show,{get when(){return y()||w()},get fallback(){return n.t("archiveEmpty")},get children(){return[e.memo(()=>n.t("noMatches")),e.createComponent(r.Button,{onClick:()=>L("",""),get children(){return n.t("clearFilters")}})]}})),f}}),null),e.insert(l,e.createComponent(s.For,{each:et,children:f=>e.createComponent(s.Show,{get when(){return B()[f].length},get children(){return e.createComponent(r.SettingsSection,{get title(){return n.t(f)},get children(){return e.createComponent(s.For,{get each(){return B()[f]},children:z=>e.createComponent($,{row:z,earlier:f==="earlier"})})}})}})}),null),e.insert(l,e.createComponent(s.Show,{get when(){return O().length>v()},get children(){return e.createComponent(r.Button,{onClick:()=>P(f=>f+ye),get children(){return n.t("showMore")}})}}),null),e.effect(f=>{var z=n.t("archiveSearch"),_=n.t("archiveSearch");return z!==f.e&&e.setAttribute(c,"aria-label",f.e=z),_!==f.t&&e.setAttribute(c,"placeholder",f.t=_),f},{e:void 0,t:void 0}),e.effect(()=>c.value=y()),l}})}e.delegateEvents(["click","input","keydown"]);const bt=`.ocft-archive-page {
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
`,wt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',yt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',kt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',xt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',Ct='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',St='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',At='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',$t='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',jt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',It='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',Mt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',Dt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',zt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Pt={claude:wt,codex:yt,deepseek:kt,gemini:xt,gemma:Ct,grok:St,kimi:At,meta:$t,minimax:jt,mistral:It,openai:Mt,qwen:Dt,zai:zt};function Ee(){const t=document.getElementById("vertical-tabs-sidebar");return t==null?void 0:t.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function Lt(t){const[n,r]=s.createSignal(Ee());let o;ee.createKeyed(n,i=>{const p=document.createElement("div");p.className="ocft-host",o=p,i.before(p),s.onCleanup(()=>{o=void 0,p.remove()}),e.insert(p,t())});const a=new MutationObserver(()=>{const i=n();if(i!=null&&i.isConnected){o&&o.nextElementSibling!==i&&i.before(o);return}r(Ee())});a.observe(document.body,{childList:!0,subtree:!0}),s.onCleanup(()=>a.disconnect())}function Ft(t,n){const{folders:r,hiddenProjects:o}=t.stores,[a,i]=s.createSignal(!1),p=()=>t.servers.get("sidecar"),y=()=>{var v;return!!t.desktop&&!!((v=p())!=null&&v.connected)};function x(v){return o.value.includes(v)&&o.set(o.value.filter(P=>P!==v)),v}function u(v){const P=ie(v.server,v.directory);o.value.includes(P)||(o.update(b=>{b.push(P)}),t.toast.show({title:t.t("projectHidden"),description:v.title,actions:[{label:t.t("undo"),run:()=>x(P)}]}))}async function g(){if(!a()){i(!0);try{const v=n();if(v.length){const D=await t.dialogs.select({title:t.t("addProject"),options:[...y()?[{title:t.t("pickFolder"),value:"pick"}]:[],...v.map(({server:k,directory:M,title:F})=>{var w;return{title:F,value:ie(k,M),group:t.t("hiddenProjects"),description:k==="sidecar"?M:`${((w=t.servers.get(k))==null?void 0:w.name)??k} · ${M}`}})]});if(!D||t.signal.aborted)return;if(D!=="pick")return x(D)}const P=p();if(!t.desktop||!(P!=null&&P.connected))return;const[b]=await t.desktop.pick({directory:!0,title:t.t("addProject")});if(!b||t.signal.aborted)return;const{project:C}=await P.client.location.get({location:{directory:b}},{signal:t.signal});if(t.signal.aborted)return;const E=C.id==="global"?C.directory:C.canonical;if(C.id==="global"&&!r.value.includes(E)&&r.update(D=>{D.push(E)}),P.data.project.invalidate(),await P.data.project.sync(),!t.signal.aborted)return x(ie(P.id,E))}catch(v){t.signal.aborted||t.toast.show({variant:"error",title:t.t("projectFailed"),description:v instanceof Error?v.message:String(v)})}finally{i(!1)}}}return{add:g,hide:u,canAdd:()=>!a()&&(y()||n().length>0)}}function be(t,n){return t===n||t.length===n.length&&t.every((r,o)=>r===n[o])}function Et(t,n,r){const o=new Set(n),a=new Set(r),i=new Set(t);return[...t.filter(p=>!a.has(p)&&!o.has(p)),...r.filter(p=>i.has(p)&&!o.has(p)),...o]}function Tt(t,n,r,o,a=o){let i=0,p=t-1;for(;i<p;){const y=i+p>>>1,x=y<o?y:y+1,u=n(x)+(x<o?4:-4)+(y<a?-2:2);r<u?p=y:i=y+1}return i}function Te(t,n,r){if(n===r.key||!t.includes(n))return;const o=t.filter(p=>p!==n),a=o.indexOf(r.key);if(a<0)return;const i=r.side==="before"?a:a+1;if(t[i]!==n)return o.splice(i,0,n),o}function qt(t,n){const{sections:r,view:o}=t.stores;function a(x){o.value.collapsed.includes(x)&&o.update(u=>{u.collapsed=u.collapsed.filter(g=>g!==x)})}async function i(x){var P;const u=(P=await t.dialogs.prompt({title:t.t(x.section?"renameSection":"newSection"),placeholder:t.t("sectionName"),value:x.section?x.title:"",submit:t.t(x.section?"save":"newSection")}))==null?void 0:P.trim();if(!u||t.signal.aborted||!n().has(x.key))return;const g=ie(x.server,x.directory);if(x.section){r.update(b=>{var E;const C=(E=b[g])==null?void 0:E.find(D=>D.key===x.key);C&&(C.title=u)});return}const v=`section-${crypto.randomUUID()}`;s.batch(()=>{r.update(b=>{b[g]??(b[g]=[]),b[g].unshift({key:v,title:u,chats:[]})}),a(x.key)}),requestAnimationFrame(()=>{var b;(b=document.querySelector(`[data-section="${v}"]`))==null||b.scrollIntoView({block:"nearest"})})}function p(x){const u=ie(x.server,x.directory);r.update(g=>{var P;const v=(P=g[u])==null?void 0:P.filter(b=>b.key!==x.key);v!=null&&v.length?g[u]=v:delete g[u]}),a(x.key)}function y(x,u){const g=Ge(n(),x,u);g&&s.batch(()=>{r.update(v=>{const P=v[g.project];if(!(!P||g.section&&!P.some(b=>b.key===g.section)))for(const b of P)b.chats.includes(x)&&(b.chats=b.chats.filter(C=>C!==x)),b.key===g.section&&b.chats.push(x)}),a(u)})}return{edit:i,remove:p,transfer:y}}function Bt(t,n){return nt(n,t.family(n),r=>{var o,a;if((o=t.permission.list(r))!=null&&o.length)return"approval";if((a=t.form.list(r))!=null&&a.some(({metadata:i})=>(i==null?void 0:i.kind)==="question"||(i==null?void 0:i.kind)==="websearch.provider"||(i==null?void 0:i.kind)==="mcp-elicitation"))return"question";if(t.status(r)==="running"||t.pending.list(r).some(i=>i.type!=="synthetic"))return"working"})}function ke(t){return s.createSelector(()=>new Set(t()),(n,r)=>r.has(n))}function _t(t){const{view:n,marks:r,projectOrder:o,chatOrder:a}=t.stores,i=Oe(t,"active"),p=s.createMemo(()=>new Map(i().map(d=>[d.server.id,d]))),y=d=>p().get(d),x=rt(t,y),u=s.createMemo(()=>[...r.value.pinned],[],{equals:be}),g=ke(u),v=ke(()=>r.value.unread),P=ke(()=>n.value.collapsed),b=s.createMemo(()=>Xe(i().map(({server:d,projects:c,sessions:I})=>({server:d.id,projects:c(),folders:d.builtin?t.stores.folders.value:void 0,sessions:I()})),u(),a.value,t.stores.sections.value)),C=qt(t,()=>b().rows);s.createEffect(()=>{if(!a.ready())return;const{additions:d}=b();d.size&&a.update(c=>{for(const[I,f]of d){const z=c[I]??[],_=new Set(z);c[I]=[...f.filter(R=>!_.has(R)),...z]}})});const E=s.createMemo(d=>Et(b().projects,o.value,d),[]),D=s.createMemo(()=>Ue(E(),b().rows,t.stores.hiddenProjects.value)),k=s.createMemo(()=>D().visible,[],{equals:be}),M=Ft(t,()=>D().hidden);function F(d,c){var z;const I=(z=b().rows.get(d))==null?void 0:z.parent;if(!I){const _=Te(E(),d,c);_&&o.set(_);return}if(!w(d).includes(c.key))return;const f=_e(b().rows.get(I));a.update(_=>{const R=Te(_[f]??[],d,c);R&&(_[f]=R)})}function w(d){var K;const{rows:c,lifted:I}=b(),f=c.get(d);if(!f)return[];if(!f.parent)return k();const z=c.get(f.parent),_=(K=c.get(z.children[0]))!=null&&K.section?z.children.filter(W=>{var q;return!((q=c.get(W))!=null&&q.section)}):z.children;if(!I.size)return _;const R=I.has(d);return _.filter(W=>I.has(W)===R)}function O(d){const c=new Set(n.value.collapsed);c.delete(d)||c.add(d),n.set({...n.value,collapsed:[...c]})}const B=s.createMemo(()=>{var d,c,I;return((d=t.sessions.current())==null?void 0:d.key)??((I=(c=t.tabs.list().find(f=>f.active))==null?void 0:c.session)==null?void 0:I.key)}),A=s.createMemo(()=>Je(b().rows,B()??"")),L=s.createSelector(B),h=s.createSelector(x.pending);ee.createKeyed(B,x.clearUnread),s.createEffect(()=>{var I,f;const d=t.sessions.current(),c=(I=t.screen.current())==null?void 0:I.composer.model();!(d!=null&&d.server.connected)||!c||(f=y(d.server.id))==null||f.selectModel(d.id,{id:c.modelID,providerID:c.providerID,variant:c.variant})});function $(d){return y(d.server).chat(d.sessionID)}function l(d,c){const I=y(d),f=(I==null?void 0:I.selections[c.id])??c.model;if(!f)return;const z=I!=null&&I.server.connected?I.server.data.location:void 0,{directory:_}=c.location,R=(z==null?void 0:z.model.list({directory:_}))??(z==null?void 0:z.model.list()),K=(z==null?void 0:z.provider.list({directory:_}))??(z==null?void 0:z.provider.list());return Ve(f,fe.unwrap(R),fe.unwrap(K))}function m(d){const c=t.servers.get(d.server);if(c!=null&&c.connected){const I=Bt(c.data.session,d.sessionID);if(I)return I}return h(d.key)?"forking":ot($(d),L(d.key),v(d.key))}return{indexes:i,tree:b,projects:k,siblings:w,move:F,toggle:O,collapsed:P,current:B,currentPath:A,active:L,pinned:g,manuallyUnread:v,chat:$,modelFor:l,statusOf:m,actions:x,projectActions:M,sectionActions:C}}const Ht=ee.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var Vt=e.template("<button type=button role=menuitem>"),Ot=e.template("<div class=ocft-menu popover=manual role=menu>"),xe=e.template("<div role=separator>");const Rt={newChat:"plus",hideProject:"outline-eye-slash",newSection:"folder-add-left",renameSection:"edit",removeSection:"minus",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function Kt(t,n){const r=t.ui,{pending:o,creating:a,exporting:i,archiving:p,createChat:y,run:x}=n.actions,[u,g]=s.createSignal(),v=s.createSelector(()=>{var w;return(w=u())==null?void 0:w.key}),P=w=>n.manuallyUnread(w.key)||Ae(w);let b,C;function E(){b.hidePopover(),C=void 0,g(void 0)}s.createEffect(()=>{const w=u();w&&!n.tree().rows.has(w.key)&&E()}),ee.createKeyed(u,()=>{var A;const w=new AbortController,O={capture:!0,signal:w.signal},B=L=>{const h=L.composedPath();h.includes(b)||(C==null?void 0:C.ariaHasPopup)==="menu"&&h.includes(C)||E()};document.addEventListener("pointerdown",B,O),document.addEventListener("focusin",B,O),(A=b.parentElement)==null||A.addEventListener("scroll",E,{signal:w.signal}),window.addEventListener("blur",E,{signal:w.signal}),s.onCleanup(()=>w.abort())});function D(w,O){(w.key==="ContextMenu"||w.shiftKey&&w.key==="F10")&&k(w,O())}function k(w,O){var l;w.preventDefault(),w.stopPropagation();const B=w.currentTarget;if(w.type==="click"&&C===B)return E();C=w.type==="click"?B:w.type==="keydown"?w.target:void 0;const A=B.getBoundingClientRect(),L=w instanceof MouseEvent&&w.type==="contextmenu"&&(w.clientX||w.clientY),h=L?w.clientX:A.right,$=L?w.clientY:A.bottom+3;g(O),b.showPopover(),b.style.left=`${Math.max(4,Math.min(h,innerWidth-b.offsetWidth-4))}px`,b.style.top=`${Math.max(4,Math.min($,innerHeight-b.offsetHeight-4))}px`,(l=b.querySelector("button:enabled"))==null||l.focus({preventScroll:!0})}function M(w){var h;if(w.key==="Escape"){w.preventDefault(),w.stopPropagation();const $=C;E(),$==null||$.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(w.key))return;w.preventDefault();const O=[...b.querySelectorAll("button:enabled")],B=O.findIndex($=>$===document.activeElement),A=w.key==="ArrowDown"?1:-1,L=w.key==="Home"?0:w.key==="End"?O.length-1:B+A;(h=O[(L+O.length)%O.length])==null||h.focus()}function F(w){const O=()=>{const A=u(),L=w.action;E(),A&&(L==="newSection"||L==="renameSection"?A.sessionID===void 0&&n.sectionActions.edit(A):L==="removeSection"?A.sessionID===void 0&&A.section&&n.sectionActions.remove(A):L==="hideProject"?A.sessionID===void 0&&!A.section&&n.projectActions.hide(A):L==="newChat"?A.sessionID===void 0&&!A.section&&y(A):A.sessionID!==void 0&&x(L,A))},B=()=>w.action==="newChat"?"untitled":w.action==="fork"&&o()?"forking":w.action;return(()=>{var A=Vt();return A.$$click=O,e.insert(A,e.createComponent(r.Icon,{get name(){return Rt[w.action]}}),null),e.insert(A,()=>t.t(B()),null),e.effect(L=>{var h=w.disabled,$=w.action==="delete";return h!==L.e&&(A.disabled=L.e=h),$!==L.t&&A.classList.toggle("ocft-danger",L.t=$),L},{e:void 0,t:void 0}),A})()}return{show:k,keydown:D,isSelected:v,element:(()=>{var w=Ot();w.$$keydown=M;var O=b;return typeof O=="function"?e.use(O,w):b=w,e.insert(w,e.createComponent(s.Show,{get when(){return u()},keyed:!0,children:B=>B.sessionID===void 0?B.section?[e.createComponent(F,{action:"renameSection"}),e.createComponent(F,{action:"removeSection"})]:[e.createComponent(F,{action:"newChat",get disabled(){var A;return!((A=t.servers.get(B.server))!=null&&A.connected)||!!a()}}),e.createComponent(F,{action:"newSection"}),xe(),e.createComponent(F,{action:"hideProject"})]:[e.createComponent(F,{action:"fork",get disabled(){return!!o()}}),e.createComponent(F,{action:"rename"}),e.createComponent(F,{action:"export",get disabled(){return!!i()}}),xe(),e.createComponent(F,{get action(){return n.pinned(B.key)?"unpin":"pin"}}),e.createComponent(F,{get action(){return P(B)?"markRead":"markUnread"}}),e.createComponent(F,{action:"showInList"}),xe(),e.createComponent(F,{action:"archive",get disabled(){var A;return p[B.key]||!((A=t.servers.get(B.server))!=null&&A.connected)}}),e.createComponent(F,{action:"delete"})]})),e.effect(()=>{var B;return e.setAttribute(w,"aria-label",((B=u())==null?void 0:B.title)||t.t("untitled"))}),w})()}}e.delegateEvents(["click","keydown"]);function Ut(t,n,r,o){const[a,i]=s.createSignal(),[p,y]=s.createSignal(),[x,u]=s.createSignal();let g,v=!1;s.onCleanup(()=>g==null?void 0:g()),s.createEffect(()=>{const C=a();C&&!be(C.keys,n(C.source))&&(g==null||g())});function P(C,E){if(C.button!==0||!C.isPrimary||C.ctrlKey||(g==null||g(),v=!1,C.target.closest(".ocft-chevron")))return;const D=C.currentTarget,k=D.closest("li"),M=k.parentElement,F=k.classList.contains("ocft-node");if(!F&&M.childElementCount<2)return;const w=k.hasAttribute("data-root")?k.closest(".ocft-project"):null,O=w&&M.closest("[data-container]"),B=t(),{pointerId:A,clientY:L}=C,h=new AbortController,$={signal:h.signal,capture:!0};let l=C,m=0,d=0,c=0,I=0;const f=B.scrollTop;let z=-1,_=-1,R=[],K=[],W=8;function q(){a()&&!m&&(m=requestAnimationFrame(J))}function te(S,H,V){const T=Math.min(30,S.height/4),U=Math.max(0,H-S.bottom+T)-Math.max(0,S.top+T-H),G=H-L+B.scrollTop-f,Q=U*G>0?Math.sign(U):0;Q!==I&&(I=Q,c=V);const Z=Math.min(32,V-d);if(d=V,!Q)return;if(V-c<160)return q();const j=B.scrollTop;B.scrollTop+=Q*(U/T)**2*Z*.36,j!==B.scrollTop&&q()}function J(S){var ce,se,le,de,ue;m=0;const H=B.getBoundingClientRect(),{clientX:V,clientY:T}=l,U=V>=H.left&&V<=H.right&&T>=H.top&&T<=H.bottom,G=U&&O?(ce=document.elementFromPoint(V,T))==null?void 0:ce.closest("[data-container]"):null;if(G&&G!==O&&G.closest(".ocft-project")===w){S!==void 0&&te(H,T,S),_=z,y(void 0),u(G.dataset.container);return}if(u(void 0),!U||F&&(T<K[0].getBoundingClientRect().top-4||T>K[K.length-1].getBoundingClientRect().bottom+4)){I=0,_=z,y(void 0);return}if(S!==void 0&&te(H,T,S),_=Tt(K.length,ve=>{const he=K[ve].firstElementChild.getBoundingClientRect();return(he.top+he.bottom)/2},T,z,_),_===z){y(void 0);return}const Q=_<z?_:_+1,Z=(se=K[Q-1])==null?void 0:se.getBoundingClientRect().bottom,j=(le=K[Q])==null?void 0:le.getBoundingClientRect().top,N=Z===void 0?j:j===void 0?Z:(Z+j)/2,ne=F?B.querySelector(".ocft-project-heading").clientHeight+2:4,re=Math.max(ne,Math.min(N-H.top,H.height-4)),oe=Math.round(B.scrollTop+re),ae=N<H.top?"top":N>H.bottom?"bottom":void 0;(((de=p())==null?void 0:de.top)!==oe||((ue=p())==null?void 0:ue.edge)!==ae)&&y({top:oe,start:W,edge:ae})}function X(S=!1){h.abort(),cancelAnimationFrame(m),D.hasPointerCapture(A)&&D.releasePointerCapture(A),g=void 0,y(void 0);const H=x();u(void 0);try{if(!S||!H&&_===z||!D.isConnected||!be(R,n(E)))return;const V=B.scrollTop;H?o(E,H):r(E,{key:R[_],side:_<z?"before":"after"}),B.scrollTop=V,D.isConnected&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&D.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{i(void 0)}}g=()=>X(),D.setPointerCapture(A),window.addEventListener("pointermove",S=>{if(S.pointerId===A){if(!v){if(Math.abs(S.clientY-L)<6)return;if(v=!0,R=n(E),z=_=R.indexOf(E),z<0||R.length<2&&!O||!D.isConnected)return X();const H=Array.from(M.children),V=H.indexOf(k)-z;if(V<0||V+R.length>H.length)return X();K=H.slice(V,V+R.length),F&&(W=parseFloat(getComputedStyle(D).paddingInlineStart)),i({keys:R,source:E})}l=S,q()}},$),window.addEventListener("pointerup",S=>{S.pointerId===A&&(cancelAnimationFrame(m),l=S,a()&&J(),X(!0))},$),window.addEventListener("keydown",S=>{S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),v=!0,X())},$),window.addEventListener("blur",g,{signal:h.signal});for(const S of["pointercancel","lostpointercapture"])window.addEventListener(S,H=>{H.pointerId===A&&X()},$);B.addEventListener("scroll",q,$)}function b(C,E){if(!C.altKey||C.metaKey||C.ctrlKey||g||C.key!=="ArrowUp"&&C.key!=="ArrowDown")return;C.preventDefault(),C.stopPropagation();const D=C.key==="ArrowUp",k=n(E),M=k[k.indexOf(E)+(D?-1:1)];if(!M)return;const F=C.currentTarget;r(E,{key:M,side:D?"before":"after"}),F.focus({preventScroll:!0}),F.scrollIntoView({block:"nearest"})}return{dragging:()=>{var C;return(C=a())==null?void 0:C.source},isDragging:s.createSelector(()=>{var C;return(C=a())==null?void 0:C.source}),isDestination:s.createSelector(x),marker:p,start:P,keydown:b,clicked:C=>!v||C.detail===0}}var qe=e.template("<span class=ocft-spinner>"),Nt=e.template("<span class=ocft-status role=img>"),Wt=e.template("<span class=ocft-status-dot>"),Yt=e.template("<span class=ocft-server>"),Ce=e.template("<ul class=ocft-children>"),Gt=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),Xt=e.template('<li class=ocft-section><div class="ocft-row ocft-section-heading"><button type=button class=ocft-name aria-keyshortcuts=Shift+F10><span class=ocft-chevron aria-hidden=true></span><span class=ocft-label dir=auto></span><span class=ocft-count></span></button><button type=button class=ocft-more aria-haspopup=menu>'),Jt=e.template("<div class=ocft-empty-section>"),Qt=e.template("<button type=button class=ocft-disclosure>"),Zt=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),en=e.template("<span class=ocft-pin role=img>"),tn=e.template("<span class=ocft-extras>"),nn=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),on=e.template("<span class=ocft-count>#"),rn=e.template("<div class=ocft-notice role=status>"),an=e.template("<div class=ocft-tree><ul class=ocft-roots>"),cn=e.template("<button type=button class=ocft-notice> · "),sn=e.template("<div class=ocft-drop-line aria-hidden=true>");function ln(t){var p,y,x;if(t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.defaultPrevented)return;const n=".ocft-name",r=t.target.closest("li"),o=r==null?void 0:r.querySelector(n);if(!r||!o||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),t.key==="ArrowUp"||t.key==="ArrowDown"){const u=[...t.currentTarget.querySelectorAll(n)];(p=u[u.indexOf(o)+(t.key==="ArrowUp"?-1:1)])==null||p.focus();return}const a=t.key==="ArrowRight",i=r.querySelector(":scope > .ocft-row > .ocft-disclosure")??o;if(i.ariaExpanded===String(!a))i.click(),o.focus({preventScroll:!0});else{const u=a?r.querySelector("ul"):(y=r.parentElement)==null?void 0:y.closest("li");(x=u==null?void 0:u.querySelector(n))==null||x.focus()}}function dn(t){const{ctx:n,state:r}=t,{ui:o}=n,a=n.stores.view,{indexes:i,tree:p,projects:y,current:x,currentPath:u,collapsed:g,toggle:v,statusOf:P}=r,{creating:b,createChat:C,archiving:E}=r.actions;let D;const k=Ut(()=>D,r.siblings,r.move,r.sectionActions.transfer),M=Kt(n,r),F=s.createMemo(()=>n.list(Ht));function w(h){var $;return`${(($=r.chat(h.row).title)==null?void 0:$.trim())||n.t("untitled")} — ${n.t(`status.${h.status}`)}`}function O(h){return(()=>{var $=Nt();return e.insert($,e.createComponent(s.Switch,{get fallback(){return Wt()},get children(){return[e.createComponent(s.Match,{get when(){return h.state==="working"||h.state==="forking"},get children(){return qe()}}),e.createComponent(s.Match,{get when(){return h.state==="approval"},get children(){return e.createComponent(o.Icon,{name:"shield",size:"small"})}}),e.createComponent(s.Match,{get when(){return h.state==="question"},get children(){return e.createComponent(o.Icon,{name:"comment",size:"small"})}}),e.createComponent(s.Match,{get when(){return h.state==="failed"},get children(){return e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(s.Match,{get when(){return h.state==="interrupted"},get children(){return e.createComponent(o.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(s.Match,{get when(){return e.memo(()=>!!h.quiet)()&&h.state==="done"},get children(){return e.createComponent(o.Icon,{name:"check",size:"small"})}})]}})),e.effect(l=>{var m=!!h.quiet,d=h.state,c=h.label,I=h.label;return m!==l.e&&$.classList.toggle("ocft-quiet",l.e=m),d!==l.t&&e.setAttribute($,"data-status",l.t=d),c!==l.a&&e.setAttribute($,"aria-label",l.a=c),I!==l.o&&e.setAttribute($,"title",l.o=I),l},{e:void 0,t:void 0,a:void 0,o:void 0}),$})()}ee.createKeyed(()=>{const h=x();return h&&p().rows.has(h)&&h},()=>{const h=u(),$=a.value.collapsed.filter(m=>!h.has(m));$.length!==a.value.collapsed.length&&a.set({...a.value,collapsed:$});const l=requestAnimationFrame(()=>{var m;(m=D.querySelector('[aria-current="page"]'))==null||m.scrollIntoView({block:"nearest"})});s.onCleanup(()=>cancelAnimationFrame(l))});function B(h){const $=()=>p().rows.get(h.id),l=()=>n.servers.get($().server),m=()=>!g(h.id),d=()=>$().children.length>0,c=()=>M.isSelected(h.id),I=()=>n.t("projectActions",{name:$().title}),f=s.createMemo(()=>!m()&&we($(),p().rows,!0,P)),z=()=>n.t("newIn",{name:$().title||$().directory});return(()=>{var _=Gt(),R=_.firstChild,K=R.firstChild,W=K.firstChild,q=W.nextSibling,te=q.nextSibling,J=K.nextSibling,X=J.nextSibling;return R.$$keydown=S=>M.keydown(S,$),R.$$contextmenu=S=>M.show(S,$()),K.$$click=S=>{d()&&k.clicked(S)&&v(h.id)},K.$$keydown=S=>k.keydown(S,h.id),K.$$pointerdown=S=>k.start(S,h.id),e.insert(W,e.createComponent(s.Show,{get when(){return d()},get children(){return e.createComponent(o.Icon,{get name(){return m()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(q,e.createComponent(o.Icon,{name:"folder"})),e.insert(te,()=>$().title),e.insert(K,e.createComponent(s.Show,{get when(){return i().length>1},get children(){var S=Yt();return e.insert(S,()=>{var H;return(H=l())==null?void 0:H.name}),S}}),null),e.insert(K,e.createComponent(s.Show,{get when(){return f()},children:S=>e.createComponent(O,{get state(){return S().status},get label(){return w(S())}})}),null),J.$$click=S=>M.show(S,$()),e.insert(J,e.createComponent(o.Icon,{name:"outline-dots"})),X.$$click=S=>{S.detail<=1&&C($())},e.insert(X,e.createComponent(s.Show,{get when(){return b()===h.id},get fallback(){return e.createComponent(o.Icon,{name:"plus"})},get children(){return qe()}})),e.insert(_,e.createComponent(s.Show,{get when(){return e.memo(()=>!!d())()&&m()},get children(){var S=Ce();return e.insert(S,e.createComponent(s.For,{get each(){return $().children},children:H=>{var V;return(V=p().rows.get(H))!=null&&V.section?e.createComponent(A,{id:H}):e.createComponent(L,{id:H,depth:0})}})),S}}),null),e.effect(S=>{var de;var H=h.id,V=!!k.isDragging(h.id),T=!!u().has(h.id),U=!!c(),G=!!k.isDestination(h.id),Q=ie($().server,$().directory),Z=$().directory,j=y().length>1,N=d()?m():void 0,ne=y().length>1?n.t("reorderProject"):void 0,re=c(),oe=I(),ae=I(),ce=z(),se=z(),le=!((de=l())!=null&&de.connected)||!!b();return H!==S.e&&e.setAttribute(_,"data-container",S.e=H),V!==S.t&&_.classList.toggle("ocft-dragging",S.t=V),T!==S.a&&R.classList.toggle("ocft-current-project",S.a=T),U!==S.o&&R.classList.toggle("ocft-selected",S.o=U),G!==S.i&&R.classList.toggle("ocft-drop-target",S.i=G),Q!==S.n&&e.setAttribute(R,"data-project",S.n=Q),Z!==S.s&&e.setAttribute(K,"title",S.s=Z),j!==S.h&&K.classList.toggle("ocft-movable",S.h=j),N!==S.r&&e.setAttribute(K,"aria-expanded",S.r=N),ne!==S.d&&e.setAttribute(q,"title",S.d=ne),re!==S.l&&e.setAttribute(J,"aria-expanded",S.l=re),oe!==S.u&&e.setAttribute(J,"aria-label",S.u=oe),ae!==S.c&&e.setAttribute(J,"title",S.c=ae),ce!==S.w&&e.setAttribute(X,"title",S.w=ce),se!==S.m&&e.setAttribute(X,"aria-label",S.m=se),le!==S.f&&(X.disabled=S.f=le),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0}),_})()}function A(h){const $=()=>p().rows.get(h.id),l=()=>!g(h.id),m=()=>M.isSelected(h.id),d=()=>n.t("sectionActions",{name:$().title}),c=s.createMemo(()=>!l()&&we($(),p().rows,!0,P));return(()=>{var I=Xt(),f=I.firstChild,z=f.firstChild,_=z.firstChild,R=_.nextSibling,K=R.nextSibling,W=z.nextSibling;return f.$$keydown=q=>M.keydown(q,$),f.$$contextmenu=q=>M.show(q,$()),z.$$click=()=>v(h.id),e.insert(_,e.createComponent(o.Icon,{get name(){return l()?"chevron-down":"chevron-right"},size:"small"})),e.insert(z,e.createComponent(o.Icon,{name:"sessions-stack"}),R),e.insert(R,()=>$().title),e.insert(K,()=>$().children.length),e.insert(z,e.createComponent(s.Show,{get when(){return c()},children:q=>e.createComponent(O,{get state(){return q().status},get label(){return w(q())}})}),null),W.$$click=q=>M.show(q,$()),e.insert(W,e.createComponent(o.Icon,{name:"outline-dots"})),e.insert(I,e.createComponent(s.Show,{get when(){return l()},get children(){return e.createComponent(s.Show,{get when(){return $().children.length},get fallback(){return(()=>{var q=Jt();return e.insert(q,()=>n.t("emptySection")),q})()},get children(){var q=Ce();return e.insert(q,e.createComponent(s.For,{get each(){return $().children},children:te=>e.createComponent(L,{id:te,depth:1})})),q}})}}),null),e.effect(q=>{var te=h.id,J=h.id,X=!!k.isDestination(h.id),S=!!m(),H=!!(!l()&&u().has(h.id)),V=l(),T=`${$().title}
${n.t("sectionHint")}`,U=m(),G=d(),Q=d();return te!==q.e&&e.setAttribute(I,"data-section",q.e=te),J!==q.t&&e.setAttribute(I,"data-container",q.t=J),X!==q.a&&I.classList.toggle("ocft-drop-target",q.a=X),S!==q.o&&f.classList.toggle("ocft-selected",q.o=S),H!==q.i&&f.classList.toggle("ocft-active",q.i=H),V!==q.n&&e.setAttribute(z,"aria-expanded",q.n=V),T!==q.s&&e.setAttribute(z,"title",q.s=T),U!==q.h&&e.setAttribute(W,"aria-expanded",q.h=U),G!==q.r&&e.setAttribute(W,"aria-label",q.r=G),Q!==q.d&&e.setAttribute(W,"title",q.d=Q),q},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0}),I})()}function L(h){const $=()=>p().rows.get(h.id),l=s.createMemo(()=>r.chat($())),m=$().server,d=()=>n.servers.get(m),c=()=>r.active(h.id),I=()=>M.isSelected(h.id),f=()=>$().children,z=()=>!g(h.id),_=s.createMemo(()=>{var V;return(V=l().title)==null?void 0:V.trim()}),R=()=>_()||n.t("untitled"),K=()=>({key:h.id,server:m,sessionID:l().id,time:l().time,title:_()}),W=s.createMemo(()=>r.modelFor(m,l())),q=()=>{var T;const V=(T=W())==null?void 0:T.family;return V?n.icons[V]:W()?"models":"comment"},te=s.createMemo(()=>$().forkOf?R().match(/^(.+) \(fork #(\d+)\)$/):null),J=s.createMemo(()=>we($(),p().rows,!z(),P)),X=()=>{var T;const{outcome:V}=l();return((T=J())==null?void 0:T.status)??(V==="succeeded"?"done":V)},S=()=>{const V=J();if(V&&V.row.key!==h.id)return w(V);const T=X();return T?n.t(`status.${T}`):""},H=()=>n.t(z()?"collapse":"expand",{name:R()});return(()=>{var V=nn(),T=V.firstChild,U=T.firstChild,G=U.firstChild,Q=G.nextSibling,Z=U.nextSibling;return T.$$keydown=j=>M.keydown(j,K),T.$$contextmenu=j=>M.show(j,K()),e.insert(T,e.createComponent(s.Show,{get when(){return f().length>0},get children(){var j=Qt();return j.$$click=()=>v(h.id),e.insert(j,e.createComponent(o.Icon,{get name(){return z()?"chevron-down":"chevron-right"},size:"small"})),e.effect(N=>{var ne=z(),re=H(),oe=H();return ne!==N.e&&e.setAttribute(j,"aria-expanded",N.e=ne),re!==N.t&&e.setAttribute(j,"aria-label",N.t=re),oe!==N.a&&e.setAttribute(j,"title",N.a=oe),N},{e:void 0,t:void 0,a:void 0}),j}}),U),U.$$click=j=>{k.clicked(j)&&r.actions.open($())},U.$$keydown=j=>k.keydown(j,h.id),U.$$pointerdown=j=>k.start(j,h.id),e.insert(G,e.createComponent(o.Icon,{get name(){return q()},size:"small"}),null),e.insert(G,e.createComponent(s.Show,{get when(){var j;return(j=W())==null?void 0:j.fast},get children(){return Zt()}}),null),e.insert(Q,()=>{var j;return((j=te())==null?void 0:j[1])??R()}),e.insert(U,e.createComponent(s.Show,{get when(){return te()},children:j=>(()=>{var N=on();return N.firstChild,e.insert(N,()=>j()[2],null),N})()}),null),e.insert(U,e.createComponent(s.Show,{get when(){return r.pinned(h.id)},get children(){var j=en();return e.insert(j,e.createComponent(o.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(j,"aria-label",n.t("pinned"))),j}}),null),e.insert(U,e.createComponent(s.Show,{get when(){return X()},children:j=>e.createComponent(O,{get state(){return j()},get quiet(){return!J()},get label(){return S()}})}),null),e.insert(T,e.createComponent(s.Show,{get when(){return F().length},get children(){var j=tn();return e.insert(j,e.createComponent(s.For,{get each(){return F()},children:N=>e.createComponent(s.ErrorBoundary,{fallback:null,get children(){return e.createComponent(N.Badge,{server:m,get sessionID(){return l().id},get title(){return R()}})}})})),j}}),Z),Z.$$click=j=>{j.detail<=1&&r.actions.run("archive",K())},e.insert(Z,e.createComponent(o.Icon,{name:"archive"})),e.insert(V,e.createComponent(s.Show,{get when(){return e.memo(()=>f().length>0)()&&z()},get children(){var j=Ce();return e.insert(j,e.createComponent(s.For,{get each(){return f()},children:N=>e.createComponent(L,{id:N,get depth(){return h.depth+1}})})),j}}),null),e.effect(j=>{var Ie,Me,De,ze,Pe;var N=$().forkOf?void 0:"",ne=!!k.isDragging(h.id),re=h.depth,oe=!!(c()||!z()&&u().has(h.id)),ae=!!I(),ce=[R(),(Ie=W())==null?void 0:Ie.label,S()].filter(Boolean).join(`
`),se=(Me=W())==null?void 0:Me.label,le=c()?"page":void 0,de=(De=W())==null?void 0:De.family,ue=[(ze=W())==null?void 0:ze.label,n.t("reorderProject")].filter(Boolean).join(`
`),ve=n.t("archiveChat",{name:R()}),he=n.t("archive"),je=!((Pe=d())!=null&&Pe.connected)||E[h.id];return N!==j.e&&e.setAttribute(V,"data-root",j.e=N),ne!==j.t&&V.classList.toggle("ocft-dragging",j.t=ne),re!==j.a&&e.setStyleProperty(V,"--ocft-depth",j.a=re),oe!==j.o&&T.classList.toggle("ocft-active",j.o=oe),ae!==j.i&&T.classList.toggle("ocft-selected",j.i=ae),ce!==j.n&&e.setAttribute(U,"title",j.n=ce),se!==j.s&&e.setAttribute(U,"aria-description",j.s=se),le!==j.h&&e.setAttribute(U,"aria-current",j.h=le),de!==j.r&&e.setAttribute(G,"data-family",j.r=de),ue!==j.d&&e.setAttribute(G,"title",j.d=ue),ve!==j.l&&e.setAttribute(Z,"aria-label",j.l=ve),he!==j.u&&e.setAttribute(Z,"title",j.u=he),je!==j.c&&(Z.disabled=j.c=je),j},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),V})()}return(()=>{var h=an(),$=h.firstChild,l=D;return typeof l=="function"?e.use(l,h):D=h,e.insert(h,e.createComponent(s.For,{get each(){return i()},children:m=>e.createComponent(s.Show,{get when(){return e.memo(()=>!!m.failed())()&&m.server.connected},get children(){var d=cn(),c=d.firstChild;return e.addEventListener(d,"click",m.retry,!0),e.insert(d,()=>n.t("failed"),c),e.insert(d,()=>n.t("retry"),null),d}})}),$),e.insert(h,e.createComponent(s.Show,{get when(){return e.memo(()=>!y().length)()&&!i().some(m=>m.failed())},get children(){var m=rn();return e.insert(m,()=>n.t(i().some(d=>d.server.connected)?i().some(d=>d.server.connected&&d.loading())?"loading":"empty":"offline")),m}}),$),$.$$keydown=m=>{k.dragging()||ln(m)},e.insert($,e.createComponent(s.For,{get each(){return y()},children:m=>e.createComponent(B,{id:m})})),e.insert(h,e.createComponent(s.Show,{get when(){return k.marker()},children:m=>(()=>{var d=sn();return e.effect(c=>{var I=`${m().top}px`,f=`${m().start}px`,z=m().edge;return I!==c.e&&e.setStyleProperty(d,"top",c.e=I),f!==c.t&&e.setStyleProperty(d,"inset-inline-start",c.t=f),z!==c.a&&e.setAttribute(d,"data-edge",c.a=z),c},{e:void 0,t:void 0,a:void 0}),d})()}),null),e.insert(h,()=>M.element,null),e.effect(m=>{var d=!!k.dragging(),c=n.t("tree");return d!==m.e&&h.classList.toggle("ocft-reordering",m.e=d),c!==m.t&&e.setAttribute($,"aria-label",m.t=c),m},{e:void 0,t:void 0}),h})()}e.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const fn=`/* Only hide the adjacent native strip once the replacement actually rendered. */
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
.ocft-tree:not(.ocft-reordering) .ocft-section .ocft-node[data-root] > .ocft-chat .ocft-model { cursor: grab; }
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

.ocft-section-heading .ocft-name {
  padding-inline-start: var(--ocft-indent);
  gap: var(--ocft-gap);
  font-weight: 500;
}
.ocft-section-heading .ocft-chevron { margin-inline-end: calc(-1 * var(--ocft-gap)); }
.ocft-section-heading .ocft-name > svg { color: var(--ocft-subtle); }
.ocft-row.ocft-section-heading .ocft-more {
  inset-inline-end: var(--ocft-badge);
  opacity: var(--ocft-reveal);
}
.ocft-section-heading:is(:hover, .ocft-selected) { background: var(--ocft-hover); }
.ocft-section-heading.ocft-active { background: var(--ocft-selected); }
.ocft-empty-section {
  margin-inline: calc(var(--ocft-indent) + var(--ocft-arrow)) 5px;
  padding: 5px 7px;
  border: 1px dashed var(--ocft-line);
  border-radius: 7px;
  font-size: 11px;
  text-align: center;
  color: var(--ocft-subtle);
}
.ocft-drop-target > :is(.ocft-section-heading, .ocft-name),
.ocft-drop-target > .ocft-empty-section {
  background: color-mix(in srgb, var(--ocft-focus) 10%, transparent);
  box-shadow: inset 0 0 0 1px var(--ocft-focus);
}
.ocft-drop-target > .ocft-empty-section { color: var(--ocft-text); border-color: transparent; }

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
`;var un=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),hn=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),pn=e.template("<span class=ocft-heading>"),vn=e.template("<button class=ocft-notice> · ");const gn=ee.Plugin.define({icons:Pt,stores:{folders:ee.Store.global(Y.Schema.Array(Y.Schema.String),[]),hiddenProjects:ee.Store.global(Y.Schema.Array(Y.Schema.String),[]),projectOrder:ee.Store.global(Y.Schema.Array(Y.Schema.String),[]),chatOrder:ee.Store.global(Y.Schema.Record(Y.Schema.String,Y.Schema.Array(Y.Schema.String)),{}),sections:ee.Store.global(Y.Schema.Record(Y.Schema.String,Y.Schema.Array(Y.Schema.Struct({key:Y.Schema.String,title:Y.Schema.String,chats:Y.Schema.Array(Y.Schema.String)}))),{}),marks:ee.Store.global(Y.Schema.Struct({pinned:Y.Schema.Array(Y.Schema.String),unread:Y.Schema.Array(Y.Schema.String)}),{pinned:[],unread:[]}),view:ee.Store.global(Y.Schema.Struct({tree:Y.Schema.Boolean,collapsed:Y.Schema.Array(Y.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",newSection:"Create section",sectionName:"Section name",sectionActions:"Section actions: {{name}}",renameSection:"Rename section",removeSection:"Remove section",emptySection:"Drag a chat here",sectionHint:"Drop a chat here to move its entire branch. Drop it on the project heading to move it back.",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",archiveTitle:"Archived chats",archiveSearch:"Search archived chats",allProjects:"All projects",today:"Today",yesterday:"Yesterday",earlier:"Earlier",restore:"Restore",restoreChat:"Restore: {{name}}",restored:"Chat restored",archiveEmpty:"No archived chats",noMatches:"No matching chats",clearFilters:"Clear filters",showMore:"Show more",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",newSection:"Создать секцию",sectionName:"Название секции",sectionActions:"Действия с секцией «{{name}}»",renameSection:"Переименовать секцию",removeSection:"Убрать секцию",emptySection:"Перетащите чат сюда",sectionHint:"Перетащите сюда чат со всеми форками. Чтобы вернуть его, перетащите на заголовок проекта.",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",archiveTitle:"Архив чатов",archiveSearch:"Поиск по архиву",allProjects:"Все проекты",today:"Сегодня",yesterday:"Вчера",earlier:"Ранее",restore:"Восстановить",restoreChat:"Восстановить: {{name}}",restored:"Чат восстановлен",archiveEmpty:"Архив пуст",noMatches:"Чаты не найдены",clearFilters:"Сбросить фильтры",showMore:"Показать ещё",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),mn=ee.Plugin.define({...gn,setup(t){t.add(ee.Style,fn+`
`+bt),t.add(ee.SettingsPage,{id:"session-tree-archive",icon:"archive",get title(){return t.t("archiveTitle")},get entries(){return[{id:"session-tree-archive",title:t.t("archiveTitle"),keywords:t.t("restore")}]},render:()=>e.createComponent(mt,{ctx:t})});const n=t.stores.view,r=t.ui;function o(i){async function p(y){var u;const x=await((u=i.state)==null?void 0:u.projectActions.add());x&&requestAnimationFrame(()=>{var v,P;const g=(v=y.closest(".ocft-host"))==null?void 0:v.querySelectorAll(".ocft-project-heading");g&&((P=[...g].find(b=>b.dataset.project===x))==null||P.scrollIntoView({block:"nearest"}))})}return(()=>{var y=hn(),x=y.firstChild,u=x.firstChild,g=u.nextSibling;return e.insert(y,e.createComponent(s.Show,{get when(){return i.state},get fallback(){return(()=>{var v=pn();return e.insert(v,()=>t.t("sessions")),v})()},get children(){var v=un(),P=v.firstChild;return v.$$click=b=>void p(b.currentTarget),e.insert(v,e.createComponent(r.Icon,{name:"folder-add-left"}),P),e.insert(P,()=>t.t("addProject")),e.effect(b=>{var D;var C=!((D=i.state)!=null&&D.projectActions.canAdd()),E=t.t("addProject");return C!==b.e&&(v.disabled=b.e=C),E!==b.t&&e.setAttribute(v,"title",b.t=E),b},{e:void 0,t:void 0}),v}}),x),u.$$click=()=>n.set({...n.value,tree:!1}),e.insert(u,e.createComponent(r.Icon,{name:"bullet-list"})),g.$$click=()=>n.set({...n.value,tree:!0}),e.insert(g,e.createComponent(r.Icon,{name:"filetree"})),e.effect(v=>{var P=t.t("view"),b=!n.value.tree,C=t.t("list"),E=t.t("list"),D=n.value.tree,k=t.t("tree"),M=t.t("tree");return P!==v.e&&e.setAttribute(x,"aria-label",v.e=P),b!==v.t&&e.setAttribute(u,"aria-pressed",v.t=b),C!==v.a&&e.setAttribute(u,"title",v.a=C),E!==v.o&&e.setAttribute(u,"aria-label",v.o=E),D!==v.i&&e.setAttribute(g,"aria-pressed",v.i=D),k!==v.n&&e.setAttribute(g,"title",v.n=k),M!==v.s&&e.setAttribute(g,"aria-label",v.s=M),v},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),y})()}function a(){const i=_t(t);return[e.createComponent(o,{state:i}),e.createComponent(dn,{ctx:t,state:i})]}Lt(()=>e.createComponent(s.Show,{get when(){return n.value.tree},get fallback(){return e.createComponent(o,{})},get children(){return e.createComponent(s.ErrorBoundary,{fallback:(i,p)=>(console.error(t.id,i),[e.createComponent(o,{}),(()=>{var y=vn(),x=y.firstChild;return e.addEventListener(y,"click",p,!0),e.insert(y,()=>t.t("failed"),x),e.insert(y,()=>t.t("retry"),null),y})()]),get children(){return e.createComponent(a,{})}})}}))}});e.delegateEvents(["click"]);exports.default=mn;
