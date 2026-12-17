"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),te=require("@opencode/plugin/gui"),G=require("effect"),l=require("solid-js"),ue=require("solid-js/store");function Ue(t,n){var o,r;return t.id===n.id&&t.parentID===n.parentID&&t.projectID===n.projectID&&t.location.directory===n.location.directory&&((o=t.fork)==null?void 0:o.sessionID)===((r=n.fork)==null?void 0:r.sessionID)&&t.time.archived===n.time.archived}function me(t,n){return`${t}
${n}`}function Ne(t){return t.split(/[/\\]/).filter(Boolean).at(-1)||t}function pe(t){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(t)?t.replaceAll("\\","/"):t).replace(/\/+$/,"")||"/"}function ae(t,n){return`${t}
${pe(n)}`}function We(t,n,o){const r=new Set(o),c=[],a=[];for(const f of t){const v=n.get(f);!v||v.sessionID!==void 0||v.section||(r.size&&r.has(ae(v.server,v.directory))?a.push(v):c.push(f))}return{visible:c,hidden:a}}function He(t,n,o=new Map){const r=new Map,c=new Map,a=new Set;for(const d of n){if(r.set(d.id,d),!d.canonical)continue;const h=pe(d.canonical);if(d.time.archived!==void 0){a.add(h);continue}const p=c.get(h);(!p||d.id!=="global"&&(p.id==="global"||d.time.active>p.time.active))&&c.set(h,d)}const f=new Map;function v(d,h,p){var w;const z=d==="global"?void 0:r.get(d),x=p??pe((z==null?void 0:z.canonical)||h),I=c.get(x)??z,E=(I==null?void 0:I.id)??d,j=`project
${t}
${E==="global"?x:E}`,g=o.get(j);if(g&&g.sessionID===void 0&&!g.section)return g;const M=(I==null?void 0:I.canonical)||h,T={key:j,server:t,directory:M,title:((w=I==null?void 0:I.name)==null?void 0:w.trim())||Ne(M),children:[],count:0};return o.set(j,T),T}function y(d){const h=d.projectID,p=d.location.directory;if(h==="global"){const E=pe(p);return a.has(E)&&!c.has(E)?void 0:v(h,p,E)}const z=f.get(h);if(z)return z;const x=r.get(h);if((x==null?void 0:x.time.archived)!==void 0)return;const I=v(h,p);return x!=null&&x.canonical&&f.set(h,I),I}return{byDirectory:c,archivedPaths:a,groupFor:v,projectFor:y}}function Ye(t){for(const n of t.values()){let o=n;for(;!o.row.parent;){const{group:r,row:c}=o;o.visitedFrom=n.row.key;const a=c.forkOf?t.get(c.forkOf):void 0;if(!a||a.group!==r||a.visitedFrom===n.row.key){r.children.push(c.key),c.parent=r.key;break}a.row.children.push(c.key),c.parent=a.row.key,o=a}}}function Ve(t){return t.sessionID===void 0?`folder
${ae(t.server,t.directory)}`:t.key}function Ge(t,n,o){const r=new Set;for(const a of o){let f=t.get(a);for(;f!=null&&f.parent&&!r.has(f.key);)r.add(f.key),f=t.get(f.parent)}const c=new Map;for(const a of t.values()){if(!a.children.length)continue;const f=Ve(a),v=n[f];if(!v)c.set(f,a.children);else{const y=new Set(a.children),d=v.filter(h=>y.delete(h));y.size&&c.set(f,[...y]),a.children=y.size?[...y,...d]:d}if(r.size&&a.children.length>1){const y=a.children.filter(d=>r.has(d));y.length&&(a.children=y.concat(a.children.filter(d=>!r.has(d))))}}return{lifted:r,additions:c}}function Xe(t,n,o){for(const r of n){const c=t.get(r),a=o[ae(c.server,c.directory)];if(!(a!=null&&a.length))continue;const f=new Map,v=[];for(const y of a){if(t.has(y.key))continue;const d={key:y.key,title:y.title,section:!0,parent:r,server:c.server,directory:c.directory,children:[],count:0};t.set(y.key,d),v.push(y.key);for(const h of y.chats)f.set(h,d)}for(const y of c.children){const d=t.get(y),h=f.get(d.forkOf??y);h?(d.parent=h.key,h.children.push(y),h.count++):v.push(y)}c.children=v}}function Je(t,n,o){const r=t.get(n),c=t.get(o);if(!(r!=null&&r.sessionID)||r.forkOf||!r.parent||!c||c.sessionID!==void 0)return;const a=t.get(r.parent);if(!(!a||a.sessionID!==void 0||a.key===o)&&(a.parent??a.key)===(c.parent??c.key))return{project:ae(c.server,c.directory),section:c.section?c.key:void 0}}function Qe(t,n=[],o={},r={}){const c=new Map,a=new Map,f=new Map;for(const{server:d,sessions:h,projects:p,folders:z=[]}of t){const{byDirectory:x,archivedPaths:I,groupFor:E,projectFor:j}=He(d,p,c);for(const g of h){if(g.parentID||g.time.archived!==void 0)continue;const M=me(d,g.id);if(a.has(M))continue;const T=j(g);if(!T)continue;const w={key:M,server:d,directory:g.location.directory,sessionID:g.id,children:[],count:0,forkOf:g.fork&&me(d,g.fork.sessionID)};f.set(T.key,Math.max(f.get(T.key)??0,g.time.updated)),T.count++,c.set(M,w),a.set(M,{row:w,group:T})}for(const g of x.values()){const M=E(g.id,g.canonical);f.has(M.key)||f.set(M.key,g.time.active)}for(const g of z){const M=pe(g);if(x.has(M)||I.has(M))continue;const T=E("global",g,M);f.has(T.key)||f.set(T.key,0)}}Ye(a);const v=[...f].sort((d,h)=>h[1]-d[1]).map(([d])=>d),y=Ge(c,o,n);return Xe(c,v,r),{projects:v,rows:c,...y}}function Ee(t,n){var c,a;const o=new Set;let r=(c=t.get(n))==null?void 0:c.parent;for(;r;)o.add(r),r=(a=t.get(r))==null?void 0:a.parent;return o}function Ze(t,n){var c;const o=new Map,r=new Map;for(const a of t){const{projectFor:f}=He(a.server,a.projects);for(const v of a.sessions){const y=v.time.archived;if(y===void 0||v.parentID)continue;const d=me(a.server,v.id);if(r.has(d))continue;const h=f(v);if(!h)continue;o.set(h.key,h);const p=((c=v.title)==null?void 0:c.trim())||n;r.set(d,{key:d,chat:v,title:p,project:h,archived:y,search:`${p}
${h.title}`.toLowerCase()})}}return{projects:[...o.values()].sort((a,f)=>a.title.localeCompare(f.title)),chats:[...r.values()].sort((a,f)=>f.archived-a.archived||a.key.localeCompare(f.key))}}function et(t,n,o){const r=n.trim().toLowerCase();return!r&&!o?t:t.filter(c=>(!o||c.project.key===o)&&c.search.includes(r))}const tt=["today","yesterday","earlier"];function nt(t,n){const o=new Date(n.getFullYear(),n.getMonth(),n.getDate()),r=new Date(o);r.setDate(o.getDate()-1);const c={today:[],yesterday:[],earlier:[]};for(const a of t)c[a.archived>=+o?"today":a.archived>=+r?"yesterday":"earlier"].push(a);return c}const be={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function Ae({time:t}){return t.idle!==void 0&&(t.viewed===void 0||t.idle>t.viewed)}function ot(t,n,o){let r=o(t);for(const c of n){if(r==="approval")break;if(c===t)continue;const a=o(c);a&&(!r||be[a]>be[r])&&(r=a)}return r}function rt(t,n,o){if(t.time.archived===void 0){if(o)return"unread";if(!(n||!Ae(t)))return t.outcome==="failed"?"failed":t.outcome==="succeeded"?"done":"unread"}}function ye(t,n,o,r){if(!o||!t.children.length){if(!t.sessionID)return;const f=r(t);return f?{row:t,status:f}:void 0}let c;const a=[t];for(const f of a){if(f.sessionID){const v=r(f);if(v==="approval")return{row:f,status:v};v&&(!c||be[v]>be[c.status])&&(c={row:f,status:v})}for(const v of f.children)a.push(n.get(v))}return c}function Oe(t,n){const o=t.tabs.list().find(r=>{var c;return((c=r.session)==null?void 0:c.key)===n});o&&t.tabs.close(o.key)}async function $e(t,n,o,r=!0){const c=t.servers.get(n.server);if(t.signal.aborted)return!1;try{if(!(c!=null&&c.connected))throw new Error(t.t("offline"));return await c.client.session.update({sessionID:n.sessionID,archived:o},{signal:t.signal}),t.signal.aborted?!1:(o&&Oe(t,n.key),r&&t.toast.show({title:t.t(o?"archived":"restored"),description:n.title||t.t("untitled"),actions:[{label:t.t("undo"),run:()=>void $e(t,n,!o,!1)}]}),!0)}catch(a){return t.signal.aborted||t.toast.show({variant:"error",title:t.t("actionFailed"),description:a instanceof Error?a.message:String(a)}),!1}}function it(t,n){const o=t.stores.marks,[r,c]=l.createSignal(),[a,f]=l.createSignal(),[v,y]=l.createSignal(),[d,h]=ue.createStore({});function p(j){o.value.unread.includes(j)&&o.update(g=>{g.unread=g.unread.filter(M=>M!==j)})}function z(j){p(j.key),t.tabs.open({server:j.server,id:j.sessionID},{focus:!0})}function x(j,g){var M;j.data.session.remember(g),(M=n(j.id))==null||M.remember(g),t.tabs.open({server:j.id,id:g.id},{focus:!0})}async function I(j){const g=t.servers.get(j.server);if(!(!(g!=null&&g.connected)||r())){c(j.key);try{const M=await g.client.session.create({location:{directory:j.directory}},{signal:t.signal});t.signal.aborted||x(g,M)}catch(M){t.signal.aborted||t.toast.show({variant:"error",title:t.t("createFailed"),description:M instanceof Error?M.message:String(M)})}finally{c(void 0)}}}async function E(j,g){var H,L,O,P,u;const{key:M,sessionID:T}=g;if(!T||t.signal.aborted||j==="archive"&&d[M])return;const w=t.servers.get(g.server);if(!(w!=null&&w.connected))return;const V={signal:t.signal};try{switch(j){case"showInList":z(g),t.stores.view.update(i=>{i.tree=!1});return;case"pin":case"unpin":o.update(i=>{i.pinned=i.pinned.filter(k=>k!==M),j==="pin"&&i.pinned.unshift(M)});return;case"markUnread":o.update(i=>{i.unread.includes(M)||i.unread.push(M)});return;case"markRead":{const i=g.time.idle;i!==void 0&&Ae(g)&&(await w.client.session.view({sessionID:T,idle:i},V),(H=n(g.server))==null||H.markViewed(T,i)),p(M);return}case"archive":{h(M,!0),await $e(t,g,!0)&&((L=n(g.server))==null||L.forget(T));return}case"delete":{if(!await t.dialogs.confirm({title:t.t("deleteTitle"),description:t.t("deleteDescription",{name:g.title||t.t("untitled")}),confirm:t.t("deleteConfirm"),danger:!0})||t.signal.aborted||(await w.client.session.remove({sessionID:T},V),t.signal.aborted))return;(O=n(g.server))==null||O.forget(T),Oe(t,M),o.update(k=>{k.pinned=k.pinned.filter(C=>C!==M),k.unread=k.unread.filter(C=>C!==M)});return}case"export":{y(M);const i=await w.client.experimental.session.export({sessionID:T},V);if(t.signal.aborted)return;const k=(P=i.info.title)==null?void 0:P.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await t.system.save({name:`${k||T}.json`,content:JSON.stringify(i,null,2)});return}case"rename":{const i=(u=await t.dialogs.prompt({title:t.t("rename"),value:g.title,submit:t.t("save")}))==null?void 0:u.trim();i&&i!==g.title&&await w.client.session.update({sessionID:T,title:i},V);return}case"fork":{f(M);const i=await w.client.session.fork({sessionID:T},V);t.signal.aborted||x(w,i)}}}catch(i){if(t.signal.aborted)return;const k=i instanceof Error?i.message:String(i);t.toast.show({variant:"error",title:t.t(j==="fork"?"forkFailed":j==="rename"?"renameFailed":"actionFailed"),description:k.includes("Cannot fork empty session")?t.t("forkEmpty"):k})}finally{j==="fork"&&f(void 0),j==="export"&&y(void 0),j==="archive"&&h(M,void 0)}}return{creating:r,pending:a,exporting:v,archiving:d,createChat:I,open:z,clearUnread:p,run:E}}function ge(t){const n=t.slice(t.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const Fe=new WeakMap;function at(t,n){let o=Fe.get(n);return o||(o=new Map(n.map(r=>[`${r.providerID}
${r.id}`,r])),Fe.set(n,o)),o.get(`${t.providerID}
${t.id}`)}function Re(t,n,o){var d,h,p;const r=n&&at(t,n),c=((d=o==null?void 0:o.find(z=>z.id===t.providerID))==null?void 0:d.name)||t.providerID,a=(r==null?void 0:r.name)||t.id,f=ge(t.id)??(r&&(ge(r.modelID)??ge(r.family??"")??ge(a))),v=((p=(h=r==null?void 0:r.experimental)==null?void 0:h.speed)==null?void 0:p.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(t.id.split("/").at(-1)),y=[a,v&&!/\bfast\b/i.test(a)&&"Fast",c,t.variant].filter(Boolean).join(" · ");return{family:f,fast:v,label:y}}function ct(t,n,o,r){const c=new Map,a=()=>r(Array.from(c.values(),d=>d.session));let f={changed:new Set,closed:new Set};function v(d,h){const p=d.metadata.sessionID;d.status!=="running"||typeof p!="string"||!p||c.set(d.id,{session:p,directory:h})}l.onCleanup(t.on("shell.created",({data:d,location:h})=>{f==null||f.changed.add(d.info.id),v(d.info,h==null?void 0:h.directory),a()}));for(const d of["shell.exited","shell.deleted"])l.onCleanup(t.on(d,({data:h})=>{f==null||f.changed.add(h.id),c.delete(h.id)&&a()}));l.onCleanup(t.on("location.shutdown",({location:d})=>{if(d){f==null||f.closed.add(d.directory);for(const[h,p]of c)p.directory===d.directory&&c.delete(h);a()}}));async function y(){const d=await n.debug.location.list({signal:o});await Promise.allSettled(d.map(async h=>{if(o.aborted||f!=null&&f.closed.has(h.directory))return;const p=await n.shell.list({location:h},{signal:o});if(!(o.aborted||f!=null&&f.closed.has(h.directory))){for(const z of p.data)f!=null&&f.changed.has(z.id)||v(z,h.directory);p.data.length&&a()}}))}y().catch(()=>{}).finally(()=>{f=void 0}),l.onCleanup(()=>r([]))}async function st(t,n,o){const r=[];let c;do{const a=await t.session.list({parentID:null,archived:o,order:"desc",limit:500,cursor:c},{signal:n});if(r.push(...a.data),!a.data.length||a.cursor.next===c)break;c=a.cursor.next??void 0}while(c);return r}function Ke(t,n){return l.createMemo(l.mapArray(()=>t.servers.list().map(o=>t.servers.get(o)).filter(o=>!!o),o=>dt(o,n==="archive")))}function lt(t){const n=new Set;function o(r){for(const c of r)n.has(c)||(n.add(c),Promise.allSettled([t.permission.sync(c),t.form.sync(c),t.pending.sync(c)]))}o(l.untrack(()=>[...t.permission.sessions(),...t.form.sessions()])),l.createEffect(()=>o(t.active()))}function dt(t,n){const[o,r]=l.createSignal([]),c=l.createMemo(()=>{const P=o(),u=new Set(P.map(i=>i.id));return[...P,...t.data.project.list().filter(i=>!u.has(i.id))]}),[a,f]=l.createSignal([]),[v,y]=l.createSignal([]),[d,h]=l.createSignal(!0),[p,z]=l.createSignal(!1),[x,I]=l.createSignal(0),E=new Map,j=new Map;let g=!1;function M(){f(l.untrack(()=>Array.from(E.values(),([P])=>P())))}function T(P){var u;return(u=E.get(P))==null?void 0:u[0]()}const[w,V]=ue.createStore({});function H(P,u){V(P,{id:u.id,providerID:u.providerID,variant:u.variant})}function L(P,u){g?j.delete(P):j.set(P,null),l.batch(()=>{if(!u||u.parentID||u.time.archived!==void 0!==n){V(P,void 0),E.delete(P)&&M();return}const i=E.get(P);if(i){const[k,C]=i,$=!Ue(k(),u);if(C(u),!n&&!$)return}else E.set(P,l.createSignal(u));M()})}function O(P,u){const i=T(P);i&&L(P,{...i,time:{...i.time,viewed:u}})}return te.createKeyed(()=>t.connected&&{data:t.data,client:t.client,attempt:x()},({data:P,client:u})=>{const i=new AbortController,{signal:k}=i;l.onCleanup(()=>i.abort()),g=!1,j.clear(),V(ue.reconcile({})),h(!0),z(!1),n||(lt(P.session),ct(P,u,k,y));const C=new Map;l.onCleanup(P.on("project.updated",({data:s})=>{C.set(s.id,s),g&&r([...C.values()])}));async function $(s){const S=Symbol();if(j.set(s,S),await Promise.resolve(),!(k.aborted||S!==j.get(s)))try{const A=await u.session.get({sessionID:s},{signal:k});!k.aborted&&S===j.get(s)&&L(s,A)}catch{!k.aborted&&S===j.get(s)&&z(!0)}}l.onCleanup(P.on("session.archived",({data:s})=>n?void $(s.sessionID):L(s.sessionID))),l.onCleanup(P.on("session.unarchived",({data:s})=>n?L(s.sessionID):void $(s.sessionID))),l.onCleanup(P.on("session.deleted",({data:s})=>L(s.sessionID)));const m=s=>E.has(s)||(j.has(s)?!!j.get(s):!g);for(const s of["session.moved","session.renamed"])l.onCleanup(P.on(s,S=>{const A=S.data.sessionID;m(A)&&$(A)}));if(!n){l.onCleanup(P.on("session.created",s=>{s.data.parentID||$(s.data.sessionID)})),l.onCleanup(P.on("session.forked",s=>void $(s.data.sessionID))),l.onCleanup(P.on("session.model.selected",({data:{sessionID:s,model:S}})=>{m(s)&&H(s,S)}));for(const s of["session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])l.onCleanup(P.on(s,S=>{if(S.type==="session.execution.interrupted"&&S.data.reason==="shutdown")return;const A=S.data.sessionID;m(A)&&$(A)}))}Promise.all([st(u,k,n),u.project.list({archived:!0},{signal:k})]).then(([s,S])=>{if(!k.aborted){for(const A of S)C.has(A.id)||C.set(A.id,A);for(const A of E.keys())j.has(A)||E.delete(A);for(const A of s)A.parentID||A.time.archived!==void 0!==n||j.has(A.id)||E.set(A.id,l.createSignal(A));g=!0;for(const[A,_]of j)_||j.delete(A);l.batch(()=>{r([...C.values()]),M(),h(!1)})}},()=>{k.aborted||(h(!1),z(!0))})}),{server:t,projects:c,sessions:a,shells:v,chat:T,loading:d,failed:p,selections:w,selectModel:H,markViewed:O,forget:P=>L(P),remember:P=>L(P.id,P),retry:()=>I(P=>P+1)}}var ft=e.template('<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.25 stroke-linejoin=round stroke-linecap=round aria-hidden=true><path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75">'),ut=e.template("<div class=ocft-archive-item><button type=button class=ocft-archive-open><span class=ocft-model aria-hidden=true></span><span class=ocft-archive-copy><span class=ocft-label></span><span class=ocft-archive-meta><span class=ocft-label></span></span></span></button><time></time><button type=button class=ocft-restore><span>"),ht=e.template("<span class=ocft-spinner>"),pt=e.template("<button type=button>"),Te=e.template("<div class=ocft-archive-message role=status>"),vt=e.template("<div class=ocft-archive-page><div class=ocft-archive-tools><div class=ocft-archive-search><input type=text aria-keyshortcuts=/ autocomplete=off>"),gt=e.template("<span class=ocft-archive-count>"),mt=e.template("<kbd>/"),bt=e.template("<div class=ocft-archive-message role=alert> · ");const ke=50;function wt(t){const{ctx:n}=t,{ui:o}=n,r=Ke(n,"archive"),c=l.createMemo(()=>r().filter(i=>i.server.connected)),a=()=>c().some(i=>i.loading()),f=l.createMemo(()=>Ze(c().map(i=>({server:i.server.id,projects:i.projects(),sessions:i.sessions()})),n.t("untitled"))),[v,y]=l.createSignal(""),[d,h]=l.createSignal(""),[p,z]=l.createSignal(ke),[x,I]=ue.createStore({}),[E,j]=l.createSignal(new Date);let g;function M(i){const k=n.servers.get(i.server);return k&&!k.builtin?`${i.title} · ${k.name}`:i.title}const T=l.createMemo(()=>{const i=new Set,k=new Set;for(const C of f().projects){const $=M(C);i.has($)&&k.add($),i.add($)}return[{value:"",label:n.t("allProjects")},...f().projects.map(C=>{const $=M(C);return{value:C.key,label:k.has($)?`${$} · ${C.directory}`:$}})]}),w=l.createMemo(()=>T().some(i=>i.value===d())?d():""),V=l.createMemo(()=>et(f().chats,v(),w())),H=l.createMemo(()=>nt(V().slice(0,p()),E())),L=l.createMemo(()=>{const i=n.locale.locale();return{time:new Intl.DateTimeFormat(i,{hour:"2-digit",minute:"2-digit"}),date:new Intl.DateTimeFormat(i,{day:"numeric",month:"short"}),full:new Intl.DateTimeFormat(i,{dateStyle:"medium",timeStyle:"short"})}});l.onMount(()=>{function i($){$.key!=="/"||$.ctrlKey||$.altKey||$.metaKey||$.defaultPrevented||$.target instanceof Element&&$.target.closest("input, textarea, [contenteditable], [role=listbox]")||g.getClientRects().length&&($.preventDefault(),g.focus())}document.addEventListener("keydown",i),l.onCleanup(()=>document.removeEventListener("keydown",i));function k(){const $=new Date;return $.setHours(24,0,0,0),setTimeout(()=>{j(new Date),C=k()},$.getTime()-Date.now())}let C=k();l.onCleanup(()=>clearTimeout(C))});function O(i,k){y(i),h(k),z(ke)}async function P(i){if(x[i.key])return;I(i.key,!0);const k=i.project.server,C=i.chat.id,$=await $e(n,{server:k,sessionID:C,key:i.key,title:i.title},!1),m=c().find(s=>s.server.id===k);$&&(m==null?void 0:m.chat(C))===i.chat&&m.forget(C),I(i.key,void 0)}function u(i){const{row:k}=i,{chat:C,project:$,title:m}=k,s=C.model&&Re(C.model),S=()=>n.t("restoreChat",{name:m}),A=new Date(k.archived);return(()=>{var _=ut(),B=_.firstChild,K=B.firstChild,Y=K.nextSibling,q=Y.firstChild,Z=q.nextSibling,J=Z.firstChild,R=B.nextSibling,b=R.nextSibling,U=b.firstChild;return B.$$click=()=>n.tabs.open({server:$.server,id:C.id},{focus:!0}),e.insert(K,e.createComponent(o.Icon,{get name(){return e.memo(()=>!!(s!=null&&s.family))()?n.icons[s.family]:s?"models":"comment"}})),e.insert(q,m),e.insert(J,()=>M($)),e.insert(Z,e.createComponent(l.Show,{get when(){return C.fork},get children(){return e.createComponent(o.Icon,{name:"fork",size:"small"})}}),null),e.insert(R,()=>(i.earlier?L().date:L().time).format(A)),b.$$click=F=>{F.detail<=1&&P(k)},e.insert(b,e.createComponent(l.Show,{get when(){return!x[k.key]},get fallback(){return ht()},get children(){return ft()}}),U),e.insert(U,()=>n.t("restore")),e.effect(F=>{var N=[m,$.directory,s==null?void 0:s.label].filter(Boolean).join(`
`),W=s==null?void 0:s.family,Q=A.toISOString(),ne=L().full.format(A),ee=S(),D=S(),X=x[k.key];return N!==F.e&&e.setAttribute(B,"title",F.e=N),W!==F.t&&e.setAttribute(K,"data-family",F.t=W),Q!==F.a&&e.setAttribute(R,"datetime",F.a=Q),ne!==F.o&&e.setAttribute(R,"title",F.o=ne),ee!==F.i&&e.setAttribute(b,"aria-label",F.i=ee),D!==F.n&&e.setAttribute(b,"title",F.n=D),X!==F.s&&(b.disabled=F.s=X),F},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),_})()}return e.createComponent(o.SettingsLayout,{get title(){return n.t("archiveTitle")},get actions(){return e.createComponent(l.Show,{get when(){return e.memo(()=>!!c().length)()&&!a()},get children(){var i=gt();return e.insert(i,()=>V().length),i}})},get children(){var i=vt(),k=i.firstChild,C=k.firstChild,$=C.firstChild;e.insert(C,e.createComponent(o.Icon,{name:"magnifying-glass"}),$),$.$$keydown=s=>{s.key!=="Escape"||!v()||(s.stopPropagation(),O("",w()))},$.$$input=s=>O(s.currentTarget.value,w());var m=g;return typeof m=="function"?e.use(m,$):g=$,e.setAttribute($,"spellcheck",!1),e.insert(C,e.createComponent(l.Show,{get when(){return v()},get fallback(){return mt()},get children(){var s=pt();return s.$$click=()=>{O("",w()),g.focus()},e.insert(s,e.createComponent(o.Icon,{name:"close",size:"small"})),e.effect(()=>e.setAttribute(s,"aria-label",n.t("clearFilters"))),s}}),null),e.insert(k,e.createComponent(o.Select,{class:"ocft-archive-select",get label(){return n.t("allProjects")},get options(){return T()},get value(){return w()},onChange:s=>O(v(),s)}),null),e.insert(i,e.createComponent(l.For,{get each(){return c()},children:s=>e.createComponent(l.Show,{get when(){return s.failed()},get children(){var S=bt(),A=S.firstChild;return e.insert(S,()=>s.server.name,A),e.insert(S,()=>n.t("failed"),null),e.insert(S,e.createComponent(o.Button,{get onClick(){return s.retry},get children(){return n.t("retry")}}),null),S}})}),null),e.insert(i,e.createComponent(l.Show,{get when(){return!c().length||a()},get children(){var s=Te();return e.insert(s,()=>n.t(c().length?"loading":"offline")),s}}),null),e.insert(i,e.createComponent(l.Show,{get when(){return e.memo(()=>!!(c().length&&!a()&&!V().length))()&&!c().some(s=>s.failed())},get children(){var s=Te();return e.insert(s,e.createComponent(l.Show,{get when(){return v()||w()},get fallback(){return n.t("archiveEmpty")},get children(){return[e.memo(()=>n.t("noMatches")),e.createComponent(o.Button,{onClick:()=>O("",""),get children(){return n.t("clearFilters")}})]}})),s}}),null),e.insert(i,e.createComponent(l.For,{each:tt,children:s=>e.createComponent(l.Show,{get when(){return H()[s].length},get children(){return e.createComponent(o.SettingsSection,{get title(){return n.t(s)},get children(){return e.createComponent(l.For,{get each(){return H()[s]},children:S=>e.createComponent(u,{row:S,earlier:s==="earlier"})})}})}})}),null),e.insert(i,e.createComponent(l.Show,{get when(){return V().length>p()},get children(){return e.createComponent(o.Button,{onClick:()=>z(s=>s+ke),get children(){return n.t("showMore")}})}}),null),e.effect(s=>{var S=n.t("archiveSearch"),A=n.t("archiveSearch");return S!==s.e&&e.setAttribute($,"aria-label",s.e=S),A!==s.t&&e.setAttribute($,"placeholder",s.t=A),s},{e:void 0,t:void 0}),e.effect(()=>$.value=v()),i}})}e.delegateEvents(["click","input","keydown"]);const yt=`.ocft-archive-page {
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
`,kt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',xt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',Ct='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',St='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',At='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',$t='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',jt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',It='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',Mt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',Dt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',zt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',Pt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',Lt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Et={claude:kt,codex:xt,deepseek:Ct,gemini:St,gemma:At,grok:$t,kimi:jt,meta:It,minimax:Mt,mistral:Dt,openai:zt,qwen:Pt,zai:Lt};function qe(){const t=document.getElementById("vertical-tabs-sidebar");return t==null?void 0:t.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function Ft(t){const[n,o]=l.createSignal(qe());let r;te.createKeyed(n,a=>{const f=document.createElement("div");f.className="ocft-host",r=f,a.before(f),l.onCleanup(()=>{r=void 0,f.remove()}),e.insert(f,t())});const c=new MutationObserver(()=>{const a=n();if(a!=null&&a.isConnected){r&&r.nextElementSibling!==a&&a.before(r);return}o(qe())});c.observe(document.body,{childList:!0,subtree:!0}),l.onCleanup(()=>c.disconnect())}function Tt(t,n){const{folders:o,hiddenProjects:r}=t.stores,[c,a]=l.createSignal(!1),f=()=>t.servers.get("sidecar"),v=()=>{var p;return!!t.desktop&&!!((p=f())!=null&&p.connected)};function y(p){return r.value.includes(p)&&r.set(r.value.filter(z=>z!==p)),p}function d(p){const z=ae(p.server,p.directory);r.value.includes(z)||(r.update(x=>{x.push(z)}),t.toast.show({title:t.t("projectHidden"),description:p.title,actions:[{label:t.t("undo"),run:()=>y(z)}]}))}async function h(){if(!c()){a(!0);try{const p=n();if(p.length){const j=await t.dialogs.select({title:t.t("addProject"),options:[...v()?[{title:t.t("pickFolder"),value:"pick"}]:[],...p.map(({server:g,directory:M,title:T})=>{var w;return{title:T,value:ae(g,M),group:t.t("hiddenProjects"),description:g==="sidecar"?M:`${((w=t.servers.get(g))==null?void 0:w.name)??g} · ${M}`}})]});if(!j||t.signal.aborted)return;if(j!=="pick")return y(j)}const z=f();if(!t.desktop||!(z!=null&&z.connected))return;const[x]=await t.desktop.pick({directory:!0,title:t.t("addProject")});if(!x||t.signal.aborted)return;const{project:I}=await z.client.location.get({location:{directory:x}},{signal:t.signal});if(t.signal.aborted)return;const E=I.id==="global"?I.directory:I.canonical;if(I.id==="global"&&!o.value.includes(E)&&o.update(j=>{j.push(E)}),z.data.project.invalidate(),await z.data.project.sync(),!t.signal.aborted)return y(ae(z.id,E))}catch(p){t.signal.aborted||t.toast.show({variant:"error",title:t.t("projectFailed"),description:p instanceof Error?p.message:String(p)})}finally{a(!1)}}}return{add:h,hide:d,canAdd:()=>!c()&&(v()||n().length>0)}}function we(t,n){return t===n||t.length===n.length&&t.every((o,r)=>o===n[r])}function qt(t,n,o){const r=new Set(n),c=new Set(o),a=new Set(t);return[...t.filter(f=>!c.has(f)&&!r.has(f)),...o.filter(f=>a.has(f)&&!r.has(f)),...r]}function Bt(t,n,o,r,c=r){let a=0,f=t-1;for(;a<f;){const v=a+f>>>1,y=v<r?v:v+1,d=n(y)+(y<r?4:-4)+(v<c?-2:2);o<d?f=v:a=v+1}return a}function Be(t,n,o){if(n===o.key||!t.includes(n))return;const r=t.filter(f=>f!==n),c=r.indexOf(o.key);if(c<0)return;const a=o.side==="before"?c:c+1;if(t[a]!==n)return r.splice(a,0,n),r}function _t(t,n){const{sections:o,view:r}=t.stores;function c(y){r.value.collapsed.includes(y)&&r.update(d=>{d.collapsed=d.collapsed.filter(h=>h!==y)})}async function a(y){var z;const d=(z=await t.dialogs.prompt({title:t.t(y.section?"renameSection":"newSection"),placeholder:t.t("sectionName"),value:y.section?y.title:"",submit:t.t(y.section?"save":"newSection")}))==null?void 0:z.trim();if(!d||t.signal.aborted||!n().has(y.key))return;const h=ae(y.server,y.directory);if(y.section){o.update(x=>{var E;const I=(E=x[h])==null?void 0:E.find(j=>j.key===y.key);I&&(I.title=d)});return}const p=`section-${crypto.randomUUID()}`;l.batch(()=>{o.update(x=>{x[h]??(x[h]=[]),x[h].unshift({key:p,title:d,chats:[]})}),c(y.key)}),requestAnimationFrame(()=>{var x;(x=document.querySelector(`[data-section="${p}"]`))==null||x.scrollIntoView({block:"nearest"})})}function f(y){const d=ae(y.server,y.directory);o.update(h=>{var z;const p=(z=h[d])==null?void 0:z.filter(x=>x.key!==y.key);p!=null&&p.length?h[d]=p:delete h[d]}),c(y.key)}function v(y,d){const h=Je(n(),y,d);h&&l.batch(()=>{o.update(p=>{const z=p[h.project];if(!(!z||h.section&&!z.some(x=>x.key===h.section)))for(const x of z)x.chats.includes(y)&&(x.chats=x.chats.filter(I=>I!==y)),x.key===h.section&&x.chats.push(y)}),c(d)})}return{edit:a,remove:f,transfer:v}}function Ht(t,n){return ot(n,t.family(n),o=>{var r,c;if((r=t.permission.list(o))!=null&&r.length)return"approval";if((c=t.form.list(o))!=null&&c.some(({metadata:a})=>(a==null?void 0:a.kind)==="question"||(a==null?void 0:a.kind)==="websearch.provider"||(a==null?void 0:a.kind)==="mcp-elicitation"))return"question";if(t.status(o)==="running"||t.pending.list(o).some(a=>a.type!=="synthetic"))return"working"})}function xe(t){return l.createSelector(()=>new Set(t()),(n,o)=>o.has(n))}function Vt(t){const{view:n,marks:o,projectOrder:r,chatOrder:c}=t.stores,a=Ke(t,"active"),f=l.createMemo(()=>new Map(a().map(m=>[m.server.id,m]))),v=m=>f().get(m),y=it(t,v),d=l.createMemo(()=>[...o.value.pinned],[],{equals:we}),h=xe(d),p=xe(()=>o.value.unread),z=xe(()=>n.value.collapsed),x=l.createMemo(()=>Qe(a().map(({server:m,projects:s,sessions:S})=>({server:m.id,projects:s(),folders:m.builtin?t.stores.folders.value:void 0,sessions:S()})),d(),c.value,t.stores.sections.value)),I=_t(t,()=>x().rows),[E,j]=ue.createStore({});l.createEffect(()=>{const m={};for(const{server:s,shells:S}of a())if(s.connected)for(const A of S()){const{rows:_}=x();let B=me(s.id,s.data.session.root(A));for(const K of Ee(_,B))z(K)&&(B=K);m[B]=(m[B]??0)+1}j(ue.reconcile(m))}),l.createEffect(()=>{if(!c.ready())return;const{additions:m}=x();m.size&&c.update(s=>{for(const[S,A]of m){const _=s[S]??[],B=new Set(_);s[S]=[...A.filter(K=>!B.has(K)),..._]}})});const g=l.createMemo(m=>qt(x().projects,r.value,m),[]),M=l.createMemo(()=>We(g(),x().rows,t.stores.hiddenProjects.value)),T=l.createMemo(()=>M().visible,[],{equals:we}),w=Tt(t,()=>M().hidden);function V(m,s){var _;const S=(_=x().rows.get(m))==null?void 0:_.parent;if(!S){const B=Be(g(),m,s);B&&r.set(B);return}if(!H(m).includes(s.key))return;const A=Ve(x().rows.get(S));c.update(B=>{const K=Be(B[A]??[],m,s);K&&(B[A]=K)})}function H(m){var Y;const{rows:s,lifted:S}=x(),A=s.get(m);if(!A)return[];if(!A.parent)return T();const _=s.get(A.parent),B=(Y=s.get(_.children[0]))!=null&&Y.section?_.children.filter(q=>{var Z;return!((Z=s.get(q))!=null&&Z.section)}):_.children;if(!S.size)return B;const K=S.has(m);return B.filter(q=>S.has(q)===K)}function L(m){const s=new Set(n.value.collapsed);s.delete(m)||s.add(m),n.set({...n.value,collapsed:[...s]})}const O=l.createMemo(()=>{var m,s,S;return((m=t.sessions.current())==null?void 0:m.key)??((S=(s=t.tabs.list().find(A=>A.active))==null?void 0:s.session)==null?void 0:S.key)}),P=l.createMemo(()=>Ee(x().rows,O()??"")),u=l.createSelector(O),i=l.createSelector(y.pending);te.createKeyed(O,y.clearUnread),l.createEffect(()=>{var S,A;const m=t.sessions.current(),s=(S=t.screen.current())==null?void 0:S.composer.model();!(m!=null&&m.server.connected)||!s||(A=v(m.server.id))==null||A.selectModel(m.id,{id:s.modelID,providerID:s.providerID,variant:s.variant})});function k(m){return v(m.server).chat(m.sessionID)}function C(m,s){const S=v(m),A=(S==null?void 0:S.selections[s.id])??s.model;if(!A)return;const _=S!=null&&S.server.connected?S.server.data.location:void 0,{directory:B}=s.location,K=(_==null?void 0:_.model.list({directory:B}))??(_==null?void 0:_.model.list()),Y=(_==null?void 0:_.provider.list({directory:B}))??(_==null?void 0:_.provider.list());return Re(A,ue.unwrap(K),ue.unwrap(Y))}function $(m){const s=t.servers.get(m.server);if(s!=null&&s.connected){const S=Ht(s.data.session,m.sessionID);if(S)return S}return i(m.key)?"forking":rt(k(m),u(m.key),p(m.key))}return{indexes:a,tree:x,projects:T,siblings:H,move:V,toggle:L,collapsed:z,current:O,currentPath:P,active:u,pinned:h,manuallyUnread:p,chat:k,modelFor:C,statusOf:$,shellCounts:E,actions:y,projectActions:w,sectionActions:I}}const Ot=te.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var Rt=e.template("<button type=button role=menuitem>"),Kt=e.template("<div class=ocft-menu popover=manual role=menu>"),Ce=e.template("<div role=separator>");const Ut={newChat:"plus",hideProject:"outline-eye-slash",newSection:"folder-add-left",renameSection:"edit",removeSection:"minus",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function Nt(t,n){const o=t.ui,{pending:r,creating:c,exporting:a,archiving:f,createChat:v,run:y}=n.actions,[d,h]=l.createSignal(),p=l.createSelector(()=>{var w;return(w=d())==null?void 0:w.key}),z=w=>n.manuallyUnread(w.key)||Ae(w);let x,I;function E(){x.hidePopover(),I=void 0,h(void 0)}l.createEffect(()=>{const w=d();w&&!n.tree().rows.has(w.key)&&E()}),te.createKeyed(d,()=>{var L;const w=new AbortController,V={capture:!0,signal:w.signal},H=O=>{const P=O.composedPath();P.includes(x)||(I==null?void 0:I.ariaHasPopup)==="menu"&&P.includes(I)||E()};document.addEventListener("pointerdown",H,V),document.addEventListener("focusin",H,V),(L=x.parentElement)==null||L.addEventListener("scroll",E,{signal:w.signal}),window.addEventListener("blur",E,{signal:w.signal}),l.onCleanup(()=>w.abort())});function j(w,V){(w.key==="ContextMenu"||w.shiftKey&&w.key==="F10")&&g(w,V())}function g(w,V){var i;w.preventDefault(),w.stopPropagation();const H=w.currentTarget;if(w.type==="click"&&I===H)return E();I=w.type==="click"?H:w.type==="keydown"?w.target:void 0;const L=H.getBoundingClientRect(),O=w instanceof MouseEvent&&w.type==="contextmenu"&&(w.clientX||w.clientY),P=O?w.clientX:L.right,u=O?w.clientY:L.bottom+3;h(V),x.showPopover(),x.style.left=`${Math.max(4,Math.min(P,innerWidth-x.offsetWidth-4))}px`,x.style.top=`${Math.max(4,Math.min(u,innerHeight-x.offsetHeight-4))}px`,(i=x.querySelector("button:enabled"))==null||i.focus({preventScroll:!0})}function M(w){var P;if(w.key==="Escape"){w.preventDefault(),w.stopPropagation();const u=I;E(),u==null||u.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(w.key))return;w.preventDefault();const V=[...x.querySelectorAll("button:enabled")],H=V.findIndex(u=>u===document.activeElement),L=w.key==="ArrowDown"?1:-1,O=w.key==="Home"?0:w.key==="End"?V.length-1:H+L;(P=V[(O+V.length)%V.length])==null||P.focus()}function T(w){const V=()=>{const L=d(),O=w.action;E(),L&&(O==="newSection"||O==="renameSection"?L.sessionID===void 0&&n.sectionActions.edit(L):O==="removeSection"?L.sessionID===void 0&&L.section&&n.sectionActions.remove(L):O==="hideProject"?L.sessionID===void 0&&!L.section&&n.projectActions.hide(L):O==="newChat"?L.sessionID===void 0&&!L.section&&v(L):L.sessionID!==void 0&&y(O,L))},H=()=>w.action==="newChat"?"untitled":w.action==="fork"&&r()?"forking":w.action;return(()=>{var L=Rt();return L.$$click=V,e.insert(L,e.createComponent(o.Icon,{get name(){return Ut[w.action]}}),null),e.insert(L,()=>t.t(H()),null),e.effect(O=>{var P=w.disabled,u=w.action==="delete";return P!==O.e&&(L.disabled=O.e=P),u!==O.t&&L.classList.toggle("ocft-danger",O.t=u),O},{e:void 0,t:void 0}),L})()}return{show:g,keydown:j,isSelected:p,element:(()=>{var w=Kt();w.$$keydown=M;var V=x;return typeof V=="function"?e.use(V,w):x=w,e.insert(w,e.createComponent(l.Show,{get when(){return d()},keyed:!0,children:H=>H.sessionID===void 0?H.section?[e.createComponent(T,{action:"renameSection"}),e.createComponent(T,{action:"removeSection"})]:[e.createComponent(T,{action:"newChat",get disabled(){var L;return!((L=t.servers.get(H.server))!=null&&L.connected)||!!c()}}),e.createComponent(T,{action:"newSection"}),Ce(),e.createComponent(T,{action:"hideProject"})]:[e.createComponent(T,{action:"fork",get disabled(){return!!r()}}),e.createComponent(T,{action:"rename"}),e.createComponent(T,{action:"export",get disabled(){return!!a()}}),Ce(),e.createComponent(T,{get action(){return n.pinned(H.key)?"unpin":"pin"}}),e.createComponent(T,{get action(){return z(H)?"markRead":"markUnread"}}),e.createComponent(T,{action:"showInList"}),Ce(),e.createComponent(T,{action:"archive",get disabled(){var L;return f[H.key]||!((L=t.servers.get(H.server))!=null&&L.connected)}}),e.createComponent(T,{action:"delete"})]})),e.effect(()=>{var H;return e.setAttribute(w,"aria-label",((H=d())==null?void 0:H.title)||t.t("untitled"))}),w})()}}e.delegateEvents(["click","keydown"]);function Wt(t,n,o,r){const[c,a]=l.createSignal(),[f,v]=l.createSignal(),[y,d]=l.createSignal();let h,p=!1;l.onCleanup(()=>h==null?void 0:h()),l.createEffect(()=>{const I=c();I&&!we(I.keys,n(I.source))&&(h==null||h())});function z(I,E){if(I.button!==0||!I.isPrimary||I.ctrlKey||(h==null||h(),p=!1,I.target.closest(".ocft-chevron")))return;const j=I.currentTarget,g=j.closest("li"),M=g.parentElement,T=g.classList.contains("ocft-node");if(!T&&M.childElementCount<2)return;const w=g.hasAttribute("data-root")?g.closest(".ocft-project"):null,V=w&&M.closest("[data-container]"),H=t(),{pointerId:L,clientY:O}=I,P=new AbortController,u={signal:P.signal,capture:!0};let i=I,k=0,C=0,$=0,m=0;const s=H.scrollTop;let S=-1,A=-1,_=[],B=[],K=8;function Y(){c()&&!k&&(k=requestAnimationFrame(Z))}function q(R,b,U){const F=Math.min(30,R.height/4),N=Math.max(0,b-R.bottom+F)-Math.max(0,R.top+F-b),W=b-O+H.scrollTop-s,Q=N*W>0?Math.sign(N):0;Q!==m&&(m=Q,$=U);const ne=Math.min(32,U-C);if(C=U,!Q)return;if(U-$<160)return Y();const ee=H.scrollTop;H.scrollTop+=Q*(N/F)**2*ne*.36,ee!==H.scrollTop&&Y()}function Z(R){var ce,se,le,de,fe;k=0;const b=H.getBoundingClientRect(),{clientX:U,clientY:F}=i,N=U>=b.left&&U<=b.right&&F>=b.top&&F<=b.bottom,W=N&&V?(ce=document.elementFromPoint(U,F))==null?void 0:ce.closest("[data-container]"):null;if(W&&W!==V&&W.closest(".ocft-project")===w){R!==void 0&&q(b,F,R),A=S,v(void 0),d(W.dataset.container);return}if(d(void 0),!N||T&&(F<B[0].getBoundingClientRect().top-4||F>B[B.length-1].getBoundingClientRect().bottom+4)){m=0,A=S,v(void 0);return}if(R!==void 0&&q(b,F,R),A=Bt(B.length,ve=>{const he=B[ve].firstElementChild.getBoundingClientRect();return(he.top+he.bottom)/2},F,S,A),A===S){v(void 0);return}const Q=A<S?A:A+1,ne=(se=B[Q-1])==null?void 0:se.getBoundingClientRect().bottom,ee=(le=B[Q])==null?void 0:le.getBoundingClientRect().top,D=ne===void 0?ee:ee===void 0?ne:(ne+ee)/2,X=T?H.querySelector(".ocft-project-heading").clientHeight+2:4,ie=Math.max(X,Math.min(D-b.top,b.height-4)),oe=Math.round(H.scrollTop+ie),re=D<b.top?"top":D>b.bottom?"bottom":void 0;(((de=f())==null?void 0:de.top)!==oe||((fe=f())==null?void 0:fe.edge)!==re)&&v({top:oe,start:K,edge:re})}function J(R=!1){P.abort(),cancelAnimationFrame(k),j.hasPointerCapture(L)&&j.releasePointerCapture(L),h=void 0,v(void 0);const b=y();d(void 0);try{if(!R||!b&&A===S||!j.isConnected||!we(_,n(E)))return;const U=H.scrollTop;b?r(E,b):o(E,{key:_[A],side:A<S?"before":"after"}),H.scrollTop=U,j.isConnected&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&j.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{a(void 0)}}h=()=>J(),j.setPointerCapture(L),window.addEventListener("pointermove",R=>{if(R.pointerId===L){if(!p){if(Math.abs(R.clientY-O)<6)return;if(p=!0,_=n(E),S=A=_.indexOf(E),S<0||_.length<2&&!V||!j.isConnected)return J();const b=Array.from(M.children),U=b.indexOf(g)-S;if(U<0||U+_.length>b.length)return J();B=b.slice(U,U+_.length),T&&(K=parseFloat(getComputedStyle(j).paddingInlineStart)),a({keys:_,source:E})}i=R,Y()}},u),window.addEventListener("pointerup",R=>{R.pointerId===L&&(cancelAnimationFrame(k),i=R,c()&&Z(),J(!0))},u),window.addEventListener("keydown",R=>{R.key==="Escape"&&(R.preventDefault(),R.stopPropagation(),p=!0,J())},u),window.addEventListener("blur",h,{signal:P.signal});for(const R of["pointercancel","lostpointercapture"])window.addEventListener(R,b=>{b.pointerId===L&&J()},u);H.addEventListener("scroll",Y,u)}function x(I,E){if(!I.altKey||I.metaKey||I.ctrlKey||h||I.key!=="ArrowUp"&&I.key!=="ArrowDown")return;I.preventDefault(),I.stopPropagation();const j=I.key==="ArrowUp",g=n(E),M=g[g.indexOf(E)+(j?-1:1)];if(!M)return;const T=I.currentTarget;o(E,{key:M,side:j?"before":"after"}),T.focus({preventScroll:!0}),T.scrollIntoView({block:"nearest"})}return{dragging:()=>{var I;return(I=c())==null?void 0:I.source},isDragging:l.createSelector(()=>{var I;return(I=c())==null?void 0:I.source}),isDestination:l.createSelector(y),marker:f,start:z,keydown:x,clicked:I=>!p||I.detail===0}}var Yt=e.template("<span class=ocft-shell role=img>"),_e=e.template("<span class=ocft-spinner>"),Gt=e.template("<span class=ocft-status role=img>"),Xt=e.template("<span class=ocft-status-dot>"),Jt=e.template("<span class=ocft-server>"),Se=e.template("<ul class=ocft-children>"),Qt=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),Zt=e.template('<li class=ocft-section><div class="ocft-row ocft-section-heading"><button type=button class=ocft-name aria-keyshortcuts=Shift+F10><span class=ocft-chevron aria-hidden=true></span><span class=ocft-label dir=auto></span><span class=ocft-count></span></button><button type=button class=ocft-more aria-haspopup=menu>'),en=e.template("<div class=ocft-empty-section>"),tn=e.template("<button type=button class=ocft-disclosure>"),nn=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),on=e.template("<span class=ocft-pin role=img>"),rn=e.template("<span class=ocft-extras>"),an=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),cn=e.template("<span class=ocft-count>#"),sn=e.template("<div class=ocft-notice role=status>"),ln=e.template("<div class=ocft-tree><ul class=ocft-roots>"),dn=e.template("<button type=button class=ocft-notice> · "),fn=e.template("<div class=ocft-drop-line aria-hidden=true>");function un(t){var f,v,y;if(t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.defaultPrevented)return;const n=".ocft-name",o=t.target.closest("li"),r=o==null?void 0:o.querySelector(n);if(!o||!r||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),t.key==="ArrowUp"||t.key==="ArrowDown"){const d=[...t.currentTarget.querySelectorAll(n)];(f=d[d.indexOf(r)+(t.key==="ArrowUp"?-1:1)])==null||f.focus();return}const c=t.key==="ArrowRight",a=o.querySelector(":scope > .ocft-row > .ocft-disclosure")??r;if(a.ariaExpanded===String(!c))a.click(),r.focus({preventScroll:!0});else{const d=c?o.querySelector("ul"):(v=o.parentElement)==null?void 0:v.closest("li");(y=d==null?void 0:d.querySelector(n))==null||y.focus()}}function hn(t){const{ctx:n,state:o}=t,{ui:r}=n,c=n.stores.view,{indexes:a,tree:f,projects:v,current:y,currentPath:d,collapsed:h,toggle:p,statusOf:z}=o,{creating:x,createChat:I,archiving:E}=o.actions;let j;const g=Wt(()=>j,o.siblings,o.move,o.sectionActions.transfer),M=Nt(n,o),T=l.createMemo(()=>n.list(Ot));function w(u){var i;return`${((i=o.chat(u.row).title)==null?void 0:i.trim())||n.t("untitled")} — ${n.t(`status.${u.status}`)}`}function V(u){const i=()=>n.t("status.shells",{count:o.shellCounts[u.id]});return e.createComponent(l.Show,{get when(){return o.shellCounts[u.id]},get children(){var k=Yt();return e.insert(k,e.createComponent(r.Icon,{name:"terminal",size:"small"})),e.effect(C=>{var $=i(),m=i();return $!==C.e&&e.setAttribute(k,"aria-label",C.e=$),m!==C.t&&e.setAttribute(k,"title",C.t=m),C},{e:void 0,t:void 0}),k}})}function H(u){return(()=>{var i=Gt();return e.insert(i,e.createComponent(l.Switch,{get fallback(){return Xt()},get children(){return[e.createComponent(l.Match,{get when(){return u.state==="working"||u.state==="forking"},get children(){return _e()}}),e.createComponent(l.Match,{get when(){return u.state==="approval"},get children(){return e.createComponent(r.Icon,{name:"shield",size:"small"})}}),e.createComponent(l.Match,{get when(){return u.state==="question"},get children(){return e.createComponent(r.Icon,{name:"comment",size:"small"})}}),e.createComponent(l.Match,{get when(){return u.state==="failed"},get children(){return e.createComponent(r.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(l.Match,{get when(){return u.state==="interrupted"},get children(){return e.createComponent(r.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(l.Match,{get when(){return e.memo(()=>!!u.quiet)()&&u.state==="done"},get children(){return e.createComponent(r.Icon,{name:"check",size:"small"})}})]}})),e.effect(k=>{var C=!!u.quiet,$=u.state,m=u.label,s=u.label;return C!==k.e&&i.classList.toggle("ocft-quiet",k.e=C),$!==k.t&&e.setAttribute(i,"data-status",k.t=$),m!==k.a&&e.setAttribute(i,"aria-label",k.a=m),s!==k.o&&e.setAttribute(i,"title",k.o=s),k},{e:void 0,t:void 0,a:void 0,o:void 0}),i})()}te.createKeyed(()=>{const u=y();return u&&f().rows.has(u)&&u},()=>{const u=d(),i=c.value.collapsed.filter(C=>!u.has(C));i.length!==c.value.collapsed.length&&c.set({...c.value,collapsed:i});const k=requestAnimationFrame(()=>{var C;(C=j.querySelector('[aria-current="page"]'))==null||C.scrollIntoView({block:"nearest"})});l.onCleanup(()=>cancelAnimationFrame(k))});function L(u){const i=()=>f().rows.get(u.id),k=()=>n.servers.get(i().server),C=()=>!h(u.id),$=()=>i().children.length>0,m=()=>M.isSelected(u.id),s=()=>n.t("projectActions",{name:i().title}),S=l.createMemo(()=>!C()&&ye(i(),f().rows,!0,z)),A=()=>n.t("newIn",{name:i().title||i().directory});return(()=>{var _=Qt(),B=_.firstChild,K=B.firstChild,Y=K.firstChild,q=Y.nextSibling,Z=q.nextSibling,J=K.nextSibling,R=J.nextSibling;return B.$$keydown=b=>M.keydown(b,i),B.$$contextmenu=b=>M.show(b,i()),K.$$click=b=>{$()&&g.clicked(b)&&p(u.id)},K.$$keydown=b=>g.keydown(b,u.id),K.$$pointerdown=b=>g.start(b,u.id),e.insert(Y,e.createComponent(l.Show,{get when(){return $()},get children(){return e.createComponent(r.Icon,{get name(){return C()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(q,e.createComponent(r.Icon,{name:"folder"})),e.insert(Z,()=>i().title),e.insert(K,e.createComponent(l.Show,{get when(){return a().length>1},get children(){var b=Jt();return e.insert(b,()=>{var U;return(U=k())==null?void 0:U.name}),b}}),null),e.insert(K,e.createComponent(V,{get id(){return u.id}}),null),e.insert(K,e.createComponent(l.Show,{get when(){return S()},children:b=>e.createComponent(H,{get state(){return b().status},get label(){return w(b())}})}),null),J.$$click=b=>M.show(b,i()),e.insert(J,e.createComponent(r.Icon,{name:"outline-dots"})),R.$$click=b=>{b.detail<=1&&I(i())},e.insert(R,e.createComponent(l.Show,{get when(){return x()===u.id},get fallback(){return e.createComponent(r.Icon,{name:"plus"})},get children(){return _e()}})),e.insert(_,e.createComponent(l.Show,{get when(){return e.memo(()=>!!$())()&&C()},get children(){var b=Se();return e.insert(b,e.createComponent(l.For,{get each(){return i().children},children:U=>{var F;return(F=f().rows.get(U))!=null&&F.section?e.createComponent(O,{id:U}):e.createComponent(P,{id:U,depth:0})}})),b}}),null),e.effect(b=>{var fe;var U=u.id,F=!!g.isDragging(u.id),N=!!d().has(u.id),W=!!m(),Q=!!g.isDestination(u.id),ne=ae(i().server,i().directory),ee=i().directory,D=v().length>1,X=$()?C():void 0,ie=v().length>1?n.t("reorderProject"):void 0,oe=m(),re=s(),ce=s(),se=A(),le=A(),de=!((fe=k())!=null&&fe.connected)||!!x();return U!==b.e&&e.setAttribute(_,"data-container",b.e=U),F!==b.t&&_.classList.toggle("ocft-dragging",b.t=F),N!==b.a&&B.classList.toggle("ocft-current-project",b.a=N),W!==b.o&&B.classList.toggle("ocft-selected",b.o=W),Q!==b.i&&B.classList.toggle("ocft-drop-target",b.i=Q),ne!==b.n&&e.setAttribute(B,"data-project",b.n=ne),ee!==b.s&&e.setAttribute(K,"title",b.s=ee),D!==b.h&&K.classList.toggle("ocft-movable",b.h=D),X!==b.r&&e.setAttribute(K,"aria-expanded",b.r=X),ie!==b.d&&e.setAttribute(q,"title",b.d=ie),oe!==b.l&&e.setAttribute(J,"aria-expanded",b.l=oe),re!==b.u&&e.setAttribute(J,"aria-label",b.u=re),ce!==b.c&&e.setAttribute(J,"title",b.c=ce),se!==b.w&&e.setAttribute(R,"title",b.w=se),le!==b.m&&e.setAttribute(R,"aria-label",b.m=le),de!==b.f&&(R.disabled=b.f=de),b},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0}),_})()}function O(u){const i=()=>f().rows.get(u.id),k=()=>!h(u.id),C=()=>M.isSelected(u.id),$=()=>n.t("sectionActions",{name:i().title}),m=l.createMemo(()=>!k()&&ye(i(),f().rows,!0,z));return(()=>{var s=Zt(),S=s.firstChild,A=S.firstChild,_=A.firstChild,B=_.nextSibling,K=B.nextSibling,Y=A.nextSibling;return S.$$keydown=q=>M.keydown(q,i),S.$$contextmenu=q=>M.show(q,i()),A.$$click=()=>p(u.id),e.insert(_,e.createComponent(r.Icon,{get name(){return k()?"chevron-down":"chevron-right"},size:"small"})),e.insert(A,e.createComponent(r.Icon,{name:"sessions-stack"}),B),e.insert(B,()=>i().title),e.insert(K,()=>i().children.length),e.insert(A,e.createComponent(V,{get id(){return u.id}}),null),e.insert(A,e.createComponent(l.Show,{get when(){return m()},children:q=>e.createComponent(H,{get state(){return q().status},get label(){return w(q())}})}),null),Y.$$click=q=>M.show(q,i()),e.insert(Y,e.createComponent(r.Icon,{name:"outline-dots"})),e.insert(s,e.createComponent(l.Show,{get when(){return k()},get children(){return e.createComponent(l.Show,{get when(){return i().children.length},get fallback(){return(()=>{var q=en();return e.insert(q,()=>n.t("emptySection")),q})()},get children(){var q=Se();return e.insert(q,e.createComponent(l.For,{get each(){return i().children},children:Z=>e.createComponent(P,{id:Z,depth:1})})),q}})}}),null),e.effect(q=>{var Z=u.id,J=u.id,R=!!g.isDestination(u.id),b=!!C(),U=!!(!k()&&d().has(u.id)),F=k(),N=`${i().title}
${n.t("sectionHint")}`,W=C(),Q=$(),ne=$();return Z!==q.e&&e.setAttribute(s,"data-section",q.e=Z),J!==q.t&&e.setAttribute(s,"data-container",q.t=J),R!==q.a&&s.classList.toggle("ocft-drop-target",q.a=R),b!==q.o&&S.classList.toggle("ocft-selected",q.o=b),U!==q.i&&S.classList.toggle("ocft-active",q.i=U),F!==q.n&&e.setAttribute(A,"aria-expanded",q.n=F),N!==q.s&&e.setAttribute(A,"title",q.s=N),W!==q.h&&e.setAttribute(Y,"aria-expanded",q.h=W),Q!==q.r&&e.setAttribute(Y,"aria-label",q.r=Q),ne!==q.d&&e.setAttribute(Y,"title",q.d=ne),q},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0}),s})()}function P(u){const i=()=>f().rows.get(u.id),k=l.createMemo(()=>o.chat(i())),C=i().server,$=()=>n.servers.get(C),m=()=>o.active(u.id),s=()=>M.isSelected(u.id),S=()=>i().children,A=()=>!h(u.id),_=l.createMemo(()=>{var F;return(F=k().title)==null?void 0:F.trim()}),B=()=>_()||n.t("untitled"),K=()=>({key:u.id,server:C,sessionID:k().id,time:k().time,title:_()}),Y=l.createMemo(()=>o.modelFor(C,k())),q=()=>{var N;const F=(N=Y())==null?void 0:N.family;return F?n.icons[F]:Y()?"models":"comment"},Z=l.createMemo(()=>i().forkOf?B().match(/^(.+) \(fork #(\d+)\)$/):null),J=l.createMemo(()=>ye(i(),f().rows,!A(),z)),R=()=>{var N;const{outcome:F}=k();return((N=J())==null?void 0:N.status)??(F==="succeeded"?"done":F)},b=()=>{const F=J();if(F&&F.row.key!==u.id)return w(F);const N=R();return N?n.t(`status.${N}`):""},U=()=>n.t(A()?"collapse":"expand",{name:B()});return(()=>{var F=an(),N=F.firstChild,W=N.firstChild,Q=W.firstChild,ne=Q.nextSibling,ee=W.nextSibling;return N.$$keydown=D=>M.keydown(D,K),N.$$contextmenu=D=>M.show(D,K()),e.insert(N,e.createComponent(l.Show,{get when(){return S().length>0},get children(){var D=tn();return D.$$click=()=>p(u.id),e.insert(D,e.createComponent(r.Icon,{get name(){return A()?"chevron-down":"chevron-right"},size:"small"})),e.effect(X=>{var ie=A(),oe=U(),re=U();return ie!==X.e&&e.setAttribute(D,"aria-expanded",X.e=ie),oe!==X.t&&e.setAttribute(D,"aria-label",X.t=oe),re!==X.a&&e.setAttribute(D,"title",X.a=re),X},{e:void 0,t:void 0,a:void 0}),D}}),W),W.$$click=D=>{g.clicked(D)&&o.actions.open(i())},W.$$keydown=D=>g.keydown(D,u.id),W.$$pointerdown=D=>g.start(D,u.id),e.insert(Q,e.createComponent(r.Icon,{get name(){return q()},size:"small"}),null),e.insert(Q,e.createComponent(l.Show,{get when(){var D;return(D=Y())==null?void 0:D.fast},get children(){return nn()}}),null),e.insert(ne,()=>{var D;return((D=Z())==null?void 0:D[1])??B()}),e.insert(W,e.createComponent(l.Show,{get when(){return Z()},children:D=>(()=>{var X=cn();return X.firstChild,e.insert(X,()=>D()[2],null),X})()}),null),e.insert(W,e.createComponent(l.Show,{get when(){return o.pinned(u.id)},get children(){var D=on();return e.insert(D,e.createComponent(r.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(D,"aria-label",n.t("pinned"))),D}}),null),e.insert(W,e.createComponent(V,{get id(){return u.id}}),null),e.insert(W,e.createComponent(l.Show,{get when(){return R()},children:D=>e.createComponent(H,{get state(){return D()},get quiet(){return!J()},get label(){return b()}})}),null),e.insert(N,e.createComponent(l.Show,{get when(){return T().length},get children(){var D=rn();return e.insert(D,e.createComponent(l.For,{get each(){return T()},children:X=>e.createComponent(l.ErrorBoundary,{fallback:null,get children(){return e.createComponent(X.Badge,{server:C,get sessionID(){return k().id},get title(){return B()}})}})})),D}}),ee),ee.$$click=D=>{D.detail<=1&&o.actions.run("archive",K())},e.insert(ee,e.createComponent(r.Icon,{name:"archive"})),e.insert(F,e.createComponent(l.Show,{get when(){return e.memo(()=>S().length>0)()&&A()},get children(){var D=Se();return e.insert(D,e.createComponent(l.For,{get each(){return S()},children:X=>e.createComponent(P,{id:X,get depth(){return u.depth+1}})})),D}}),null),e.effect(D=>{var Me,De,ze,Pe,Le;var X=i().forkOf?void 0:"",ie=!!g.isDragging(u.id),oe=u.depth,re=!!(m()||!A()&&d().has(u.id)),ce=!!s(),se=[B(),(Me=Y())==null?void 0:Me.label,b()].filter(Boolean).join(`
`),le=(De=Y())==null?void 0:De.label,de=m()?"page":void 0,fe=(ze=Y())==null?void 0:ze.family,ve=[(Pe=Y())==null?void 0:Pe.label,n.t("reorderProject")].filter(Boolean).join(`
`),he=n.t("archiveChat",{name:B()}),je=n.t("archive"),Ie=!((Le=$())!=null&&Le.connected)||E[u.id];return X!==D.e&&e.setAttribute(F,"data-root",D.e=X),ie!==D.t&&F.classList.toggle("ocft-dragging",D.t=ie),oe!==D.a&&e.setStyleProperty(F,"--ocft-depth",D.a=oe),re!==D.o&&N.classList.toggle("ocft-active",D.o=re),ce!==D.i&&N.classList.toggle("ocft-selected",D.i=ce),se!==D.n&&e.setAttribute(W,"title",D.n=se),le!==D.s&&e.setAttribute(W,"aria-description",D.s=le),de!==D.h&&e.setAttribute(W,"aria-current",D.h=de),fe!==D.r&&e.setAttribute(Q,"data-family",D.r=fe),ve!==D.d&&e.setAttribute(Q,"title",D.d=ve),he!==D.l&&e.setAttribute(ee,"aria-label",D.l=he),je!==D.u&&e.setAttribute(ee,"title",D.u=je),Ie!==D.c&&(ee.disabled=D.c=Ie),D},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),F})()}return(()=>{var u=ln(),i=u.firstChild,k=j;return typeof k=="function"?e.use(k,u):j=u,e.insert(u,e.createComponent(l.For,{get each(){return a()},children:C=>e.createComponent(l.Show,{get when(){return e.memo(()=>!!C.failed())()&&C.server.connected},get children(){var $=dn(),m=$.firstChild;return e.addEventListener($,"click",C.retry,!0),e.insert($,()=>n.t("failed"),m),e.insert($,()=>n.t("retry"),null),$}})}),i),e.insert(u,e.createComponent(l.Show,{get when(){return e.memo(()=>!v().length)()&&!a().some(C=>C.failed())},get children(){var C=sn();return e.insert(C,()=>n.t(a().some($=>$.server.connected)?a().some($=>$.server.connected&&$.loading())?"loading":"empty":"offline")),C}}),i),i.$$keydown=C=>{g.dragging()||un(C)},e.insert(i,e.createComponent(l.For,{get each(){return v()},children:C=>e.createComponent(L,{id:C})})),e.insert(u,e.createComponent(l.Show,{get when(){return g.marker()},children:C=>(()=>{var $=fn();return e.effect(m=>{var s=`${C().top}px`,S=`${C().start}px`,A=C().edge;return s!==m.e&&e.setStyleProperty($,"top",m.e=s),S!==m.t&&e.setStyleProperty($,"inset-inline-start",m.t=S),A!==m.a&&e.setAttribute($,"data-edge",m.a=A),m},{e:void 0,t:void 0,a:void 0}),$})()}),null),e.insert(u,()=>M.element,null),e.effect(C=>{var $=!!g.dragging(),m=n.t("tree");return $!==C.e&&u.classList.toggle("ocft-reordering",C.e=$),m!==C.t&&e.setAttribute(i,"aria-label",C.t=m),C},{e:void 0,t:void 0}),u})()}e.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const pn=`/* Only hide the adjacent native strip once the replacement actually rendered. */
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
  --ocft-status-space: 0px;
  --ocft-shell-space: 0px;
  --ocft-badge: calc(var(--ocft-status-space) + var(--ocft-shell-space));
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
.ocft-row:is(:hover, :has(:focus-visible)):has(.ocft-status) { --ocft-status-space: 26px; }
.ocft-row:has(.ocft-shell) { --ocft-shell-space: 26px; }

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
.ocft-chat:has(> .ocft-extras > *) :is(.ocft-shell, .ocft-status) {
  position: static;
  flex: none;
  margin-inline: auto 4px;
}
.ocft-chat:has(> .ocft-extras > *) .ocft-shell + .ocft-status { margin-inline-start: 0; }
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
.ocft-shell, .ocft-status {
  --ocft-end: 8px;
  position: absolute;
  inset-inline-end: var(--ocft-end);
  inset-block-start: calc(50% - 8px);
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ocft-subtle);
}
.ocft-chat :is(.ocft-shell, .ocft-status) {
  --ocft-end: calc(8px + var(--ocft-action) * 26px);
}
.ocft-shell {
  inset-inline-end: calc(var(--ocft-end) + var(--ocft-status-space));
  color: light-dark(#087968, #69cabb);
}
.ocft-chat:not(:hover, :has(:focus-visible)) .ocft-status.ocft-quiet { display: none; }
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
`;var vn=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),gn=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),mn=e.template("<span class=ocft-heading>"),bn=e.template("<button class=ocft-notice> · ");const wn=te.Plugin.define({icons:Et,stores:{folders:te.Store.global(G.Schema.Array(G.Schema.String),[]),hiddenProjects:te.Store.global(G.Schema.Array(G.Schema.String),[]),projectOrder:te.Store.global(G.Schema.Array(G.Schema.String),[]),chatOrder:te.Store.global(G.Schema.Record(G.Schema.String,G.Schema.Array(G.Schema.String)),{}),sections:te.Store.global(G.Schema.Record(G.Schema.String,G.Schema.Array(G.Schema.Struct({key:G.Schema.String,title:G.Schema.String,chats:G.Schema.Array(G.Schema.String)}))),{}),marks:te.Store.global(G.Schema.Struct({pinned:G.Schema.Array(G.Schema.String),unread:G.Schema.Array(G.Schema.String)}),{pinned:[],unread:[]}),view:te.Store.global(G.Schema.Struct({tree:G.Schema.Boolean,collapsed:G.Schema.Array(G.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",newSection:"Create section",sectionName:"Section name",sectionActions:"Section actions: {{name}}",renameSection:"Rename section",removeSection:"Remove section",emptySection:"Drag a chat here",sectionHint:"Drop a chat here to move its entire branch. Drop it on the project heading to move it back.",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.shells":"Running shells: {{count}}","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",archiveTitle:"Archived chats",archiveSearch:"Search archived chats",allProjects:"All projects",today:"Today",yesterday:"Yesterday",earlier:"Earlier",restore:"Restore",restoreChat:"Restore: {{name}}",restored:"Chat restored",archiveEmpty:"No archived chats",noMatches:"No matching chats",clearFilters:"Clear filters",showMore:"Show more",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",newSection:"Создать секцию",sectionName:"Название секции",sectionActions:"Действия с секцией «{{name}}»",renameSection:"Переименовать секцию",removeSection:"Убрать секцию",emptySection:"Перетащите чат сюда",sectionHint:"Перетащите сюда чат со всеми форками. Чтобы вернуть его, перетащите на заголовок проекта.",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.shells":"Активных оболочек: {{count}}","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",archiveTitle:"Архив чатов",archiveSearch:"Поиск по архиву",allProjects:"Все проекты",today:"Сегодня",yesterday:"Вчера",earlier:"Ранее",restore:"Восстановить",restoreChat:"Восстановить: {{name}}",restored:"Чат восстановлен",archiveEmpty:"Архив пуст",noMatches:"Чаты не найдены",clearFilters:"Сбросить фильтры",showMore:"Показать ещё",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),yn=te.Plugin.define({...wn,setup(t){t.add(te.Style,pn+`
`+yt),t.add(te.SettingsPage,{id:"session-tree-archive",icon:"archive",get title(){return t.t("archiveTitle")},get entries(){return[{id:"session-tree-archive",title:t.t("archiveTitle"),keywords:t.t("restore")}]},render:()=>e.createComponent(wt,{ctx:t})});const n=t.stores.view,o=t.ui;function r(a){async function f(v){var d;const y=await((d=a.state)==null?void 0:d.projectActions.add());y&&requestAnimationFrame(()=>{var p,z;const h=(p=v.closest(".ocft-host"))==null?void 0:p.querySelectorAll(".ocft-project-heading");h&&((z=[...h].find(x=>x.dataset.project===y))==null||z.scrollIntoView({block:"nearest"}))})}return(()=>{var v=gn(),y=v.firstChild,d=y.firstChild,h=d.nextSibling;return e.insert(v,e.createComponent(l.Show,{get when(){return a.state},get fallback(){return(()=>{var p=mn();return e.insert(p,()=>t.t("sessions")),p})()},get children(){var p=vn(),z=p.firstChild;return p.$$click=x=>void f(x.currentTarget),e.insert(p,e.createComponent(o.Icon,{name:"folder-add-left"}),z),e.insert(z,()=>t.t("addProject")),e.effect(x=>{var j;var I=!((j=a.state)!=null&&j.projectActions.canAdd()),E=t.t("addProject");return I!==x.e&&(p.disabled=x.e=I),E!==x.t&&e.setAttribute(p,"title",x.t=E),x},{e:void 0,t:void 0}),p}}),y),d.$$click=()=>n.set({...n.value,tree:!1}),e.insert(d,e.createComponent(o.Icon,{name:"bullet-list"})),h.$$click=()=>n.set({...n.value,tree:!0}),e.insert(h,e.createComponent(o.Icon,{name:"filetree"})),e.effect(p=>{var z=t.t("view"),x=!n.value.tree,I=t.t("list"),E=t.t("list"),j=n.value.tree,g=t.t("tree"),M=t.t("tree");return z!==p.e&&e.setAttribute(y,"aria-label",p.e=z),x!==p.t&&e.setAttribute(d,"aria-pressed",p.t=x),I!==p.a&&e.setAttribute(d,"title",p.a=I),E!==p.o&&e.setAttribute(d,"aria-label",p.o=E),j!==p.i&&e.setAttribute(h,"aria-pressed",p.i=j),g!==p.n&&e.setAttribute(h,"title",p.n=g),M!==p.s&&e.setAttribute(h,"aria-label",p.s=M),p},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),v})()}function c(){const a=Vt(t);return[e.createComponent(r,{state:a}),e.createComponent(hn,{ctx:t,state:a})]}Ft(()=>e.createComponent(l.Show,{get when(){return n.value.tree},get fallback(){return e.createComponent(r,{})},get children(){return e.createComponent(l.ErrorBoundary,{fallback:(a,f)=>(console.error(t.id,a),[e.createComponent(r,{}),(()=>{var v=bn(),y=v.firstChild;return e.addEventListener(v,"click",f,!0),e.insert(v,()=>t.t("failed"),y),e.insert(v,()=>t.t("retry"),null),v})()]),get children(){return e.createComponent(c,{})}})}}))}});e.delegateEvents(["click"]);exports.default=yn;
