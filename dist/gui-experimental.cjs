"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),re=require("@opencode/plugin/gui"),J=require("effect"),f=require("solid-js"),ue=require("solid-js/store");function Ne(t,n){var i,a;return t.id===n.id&&t.parentID===n.parentID&&t.projectID===n.projectID&&t.location.directory===n.location.directory&&((i=t.fork)==null?void 0:i.sessionID)===((a=n.fork)==null?void 0:a.sessionID)&&t.time.archived===n.time.archived}function be(t,n){return`${t}
${n}`}function Ge(t){return t.split(/[/\\]/).filter(Boolean).at(-1)||t}function ve(t){return(/^(?:[a-z]:[\\/]|\\\\)/i.test(t)?t.replaceAll("\\","/"):t).replace(/\/+$/,"")||"/"}function se(t,n){return`${t}
${ve(n)}`}function We(t,n,i){const a=new Set(i),s=[],r=[];for(const u of t){const w=n.get(u);!w||w.sessionID!==void 0||w.section||(a.size&&a.has(se(w.server,w.directory))?r.push(w):s.push(u))}return{visible:s,hidden:r}}function Re(t,n,i=new Map){const a=new Map,s=new Map,r=new Set;for(const d of n){if(a.set(d.id,d),!d.canonical)continue;const l=ve(d.canonical);if(d.time.archived!==void 0){r.add(l);continue}const h=s.get(l);(!h||d.id!=="global"&&(h.id==="global"||d.time.active>h.time.active))&&s.set(l,d)}const u=new Map;function w(d,l,h){var v;const S=d==="global"?void 0:a.get(d),k=h??ve((S==null?void 0:S.canonical)||l),y=s.get(k)??S,I=(y==null?void 0:y.id)??d,g=`project
${t}
${I==="global"?k:I}`,x=i.get(g);if(x&&x.sessionID===void 0&&!x.section)return x;const C=(y==null?void 0:y.canonical)||l,D={key:g,server:t,directory:C,title:((v=y==null?void 0:y.name)==null?void 0:v.trim())||Ge(C),children:[],count:0};return i.set(g,D),D}function z(d){const l=d.projectID,h=d.location.directory;if(l==="global"){const I=ve(h);return r.has(I)&&!s.has(I)?void 0:w(l,h,I)}const S=u.get(l);if(S)return S;const k=a.get(l);if((k==null?void 0:k.time.archived)!==void 0)return;const y=w(l,h);return k!=null&&k.canonical&&u.set(l,y),y}return{byDirectory:s,archivedPaths:r,groupFor:w,projectFor:z}}function Ye(t){for(const n of t.values()){let i=n;for(;!i.row.parent;){const{group:a,row:s}=i;i.visitedFrom=n.row.key;const r=s.forkOf?t.get(s.forkOf):void 0;if(!r||r.group!==a||r.visitedFrom===n.row.key){a.children.push(s.key),s.parent=a.key;break}r.row.children.push(s.key),s.parent=r.row.key,i=r}}}function we(t){return t.sessionID===void 0?`folder
${se(t.server,t.directory)}`:t.key}function Xe(t,n,i){const a=new Set;for(const r of i){let u=t.get(r);for(;u!=null&&u.parent&&!u.section&&!a.has(u.key);)a.add(u.key),u=t.get(u.parent)}const s=new Map;for(const r of t.values()){if(r.section||!r.children.length)continue;const u=we(r),w=n[u];if(!w)s.set(u,r.children);else{const z=new Set(r.children),d=w.filter(l=>z.delete(l));z.size&&s.set(u,[...z]),r.children=z.size?[...z,...d]:d}if(a.size&&r.children.length>1){const z=r.children.filter(d=>a.has(d));z.length&&(r.children=z.concat(r.children.filter(d=>!a.has(d))))}}return{lifted:a,additions:s}}function Je(t,n,i){const a=[];for(const s of n){const r=t.get(s),u=i[se(r.server,r.directory)];if(!(u!=null&&u.length))continue;const w=new Map,z=new Map;for(const l of u){if(t.has(l.key))continue;const h={key:l.key,title:l.title,section:!0,parent:l.parent??s,server:r.server,directory:r.directory,children:[],count:0};t.set(l.key,h),z.set(l.key,h);for(const S of l.chats)w.set(S,h)}for(const l of r.children){const h=t.get(l),S=w.get(h.forkOf??l);S&&(h.parent=S.key,S.count++)}const d=new Set;for(const l of z.values()){if(d.has(l))continue;const h=new Set;let S=l;for(;!d.has(S);){h.add(S);const k=z.get(S.parent);if(!k||h.has(k)){S.parent=s;break}S=k}for(const k of[...h].reverse())d.add(k)}for(const l of[...d].reverse()){const h=z.get(l.parent);h&&(h.count+=l.count)}r.children=[...z.keys(),...r.children],a.push(r)}return a}function Qe(t,n,i){const a=t.get(n),s=t.get(i);if(!(a!=null&&a.sessionID)||a.forkOf||!a.parent||!s||s.sessionID!==void 0)return;const r=t.get(a.parent);if(!(!r||r.sessionID!==void 0||r.key===i)&&!(r.server!==s.server||r.directory!==s.directory))return{project:se(s.server,s.directory),section:s.section?s.key:void 0}}function Ze(t,n=[],i={},a={}){const s=new Map,r=new Map,u=new Map;for(const{server:l,sessions:h,projects:S,folders:k=[]}of t){const{byDirectory:y,archivedPaths:I,groupFor:g,projectFor:x}=Re(l,S,s);for(const C of h){if(C.parentID||C.time.archived!==void 0)continue;const D=be(l,C.id);if(r.has(D))continue;const v=x(C);if(!v)continue;const O={key:D,server:l,directory:C.location.directory,sessionID:C.id,children:[],count:0,forkOf:C.fork&&be(l,C.fork.sessionID)};u.set(v.key,Math.max(u.get(v.key)??0,C.time.updated)),v.count++,s.set(D,O),r.set(D,{row:O,group:v})}for(const C of y.values()){const D=g(C.id,C.canonical);u.has(D.key)||u.set(D.key,C.time.active)}for(const C of k){const D=ve(C);if(y.has(D)||I.has(D))continue;const v=g("global",C,D);u.has(v.key)||u.set(v.key,0)}}Ye(r);const w=[...u].sort((l,h)=>h[1]-l[1]).map(([l])=>l),z=Je(s,w,a),d=Xe(s,i,n);for(const l of z){const h=l.children;l.children=[];for(const S of h){const k=s.get(S);k.parent===l.key?l.children.push(S):k.section&&s.get(k.parent).children.push(S)}for(const S of h){const k=s.get(S);!k.section&&k.parent!==l.key&&s.get(k.parent).children.push(S)}}return{projects:w,rows:s,...d}}function Te(t,n){var s,r;const i=new Set;let a=(s=t.get(n))==null?void 0:s.parent;for(;a;)i.add(a),a=(r=t.get(a))==null?void 0:r.parent;return i}function et(t,n){var s;const i=new Map,a=new Map;for(const r of t){const{projectFor:u}=Re(r.server,r.projects);for(const w of r.sessions){const z=w.time.archived;if(z===void 0||w.parentID)continue;const d=be(r.server,w.id);if(a.has(d))continue;const l=u(w);if(!l)continue;i.set(l.key,l);const h=((s=w.title)==null?void 0:s.trim())||n;a.set(d,{key:d,chat:w,title:h,project:l,archived:z,search:`${h}
${l.title}`.toLowerCase()})}}return{projects:[...i.values()].sort((r,u)=>r.title.localeCompare(u.title)),chats:[...a.values()].sort((r,u)=>u.archived-r.archived||r.key.localeCompare(u.key))}}function tt(t,n,i){const a=n.trim().toLowerCase();return!a&&!i?t:t.filter(s=>(!i||s.project.key===i)&&s.search.includes(a))}const nt=["today","yesterday","earlier"];function ot(t,n){const i=new Date(n.getFullYear(),n.getMonth(),n.getDate()),a=new Date(i);a.setDate(i.getDate()-1);const s={today:[],yesterday:[],earlier:[]};for(const r of t)s[r.archived>=+i?"today":r.archived>=+a?"yesterday":"earlier"].push(r);return s}const ye={unread:1,done:1,working:2,forking:2,failed:3,question:4,approval:5};function je({time:t}){return t.idle!==void 0&&(t.viewed===void 0||t.idle>t.viewed)}function rt(t,n,i){let a=i(t);for(const s of n){if(a==="approval")break;if(s===t)continue;const r=i(s);r&&(!a||ye[r]>ye[a])&&(a=r)}return a}function it(t,n,i){if(t.time.archived===void 0){if(i)return"unread";if(!(n||!je(t)))return t.outcome==="failed"?"failed":t.outcome==="succeeded"?"done":"unread"}}function xe(t,n,i,a){if(!i||!t.children.length){if(!t.sessionID)return;const u=a(t);return u?{row:t,status:u}:void 0}let s;const r=[t];for(const u of r){if(u.sessionID){const w=a(u);if(w==="approval")return{row:u,status:w};w&&(!s||ye[w]>ye[s.status])&&(s={row:u,status:w})}for(const w of u.children)r.push(n.get(w))}return s}function Oe(t,n){const i=t.tabs.list().find(a=>{var s;return((s=a.session)==null?void 0:s.key)===n});i&&t.tabs.close(i.key)}async function Ie(t,n,i,a=!0){const s=t.servers.get(n.server);if(t.signal.aborted)return!1;try{if(!(s!=null&&s.connected))throw new Error(t.t("offline"));return await s.client.session.update({sessionID:n.sessionID,archived:i},{signal:t.signal}),t.signal.aborted?!1:(i&&Oe(t,n.key),a&&t.toast.show({title:t.t(i?"archived":"restored"),description:n.title||t.t("untitled"),actions:[{label:t.t("undo"),run:()=>void Ie(t,n,!i,!1)}]}),!0)}catch(r){return t.signal.aborted||t.toast.show({variant:"error",title:t.t("actionFailed"),description:r instanceof Error?r.message:String(r)}),!1}}function at(t,n){const i=t.stores.marks,[a,s]=f.createSignal(),[r,u]=f.createSignal(),[w,z]=f.createSignal(),[d,l]=ue.createStore({});function h(g){i.value.unread.includes(g)&&i.update(x=>{x.unread=x.unread.filter(C=>C!==g)})}function S(g){h(g.key),t.tabs.open({server:g.server,id:g.sessionID},{focus:!0})}function k(g,x){var C;g.data.session.remember(x),(C=n(g.id))==null||C.remember(x),t.tabs.open({server:g.id,id:x.id},{focus:!0})}async function y(g){const x=t.servers.get(g.server);if(!(!(x!=null&&x.connected)||a())){s(g.key);try{const C=await x.client.session.create({location:{directory:g.directory}},{signal:t.signal});t.signal.aborted||k(x,C)}catch(C){t.signal.aborted||t.toast.show({variant:"error",title:t.t("createFailed"),description:C instanceof Error?C.message:String(C)})}finally{s(void 0)}}}async function I(g,x){var K,P,V,T,_;const{key:C,sessionID:D}=x;if(!D||t.signal.aborted||g==="archive"&&d[C])return;const v=t.servers.get(x.server);if(!(v!=null&&v.connected))return;const O={signal:t.signal};try{switch(g){case"showInList":S(x),t.stores.view.update(o=>{o.tree=!1});return;case"pin":case"unpin":i.update(o=>{o.pinned=o.pinned.filter(p=>p!==C),g==="pin"&&o.pinned.unshift(C)});return;case"markUnread":i.update(o=>{o.unread.includes(C)||o.unread.push(C)});return;case"markRead":{const o=x.time.idle;o!==void 0&&je(x)&&(await v.client.session.view({sessionID:D,idle:o},O),(K=n(x.server))==null||K.markViewed(D,o)),h(C);return}case"archive":{l(C,!0),await Ie(t,x,!0)&&((P=n(x.server))==null||P.forget(D));return}case"delete":{if(!await t.dialogs.confirm({title:t.t("deleteTitle"),description:t.t("deleteDescription",{name:x.title||t.t("untitled")}),confirm:t.t("deleteConfirm"),danger:!0})||t.signal.aborted||(await v.client.session.remove({sessionID:D},O),t.signal.aborted))return;(V=n(x.server))==null||V.forget(D),Oe(t,C),i.update(p=>{p.pinned=p.pinned.filter(j=>j!==C),p.unread=p.unread.filter(j=>j!==C)});return}case"export":{z(C);const o=await v.client.experimental.session.export({sessionID:D},O);if(t.signal.aborted)return;const p=(T=o.info.title)==null?void 0:T.replace(/[^\p{L}\p{N}_-]+/gu,"-").slice(0,60).replace(/^-+|-+$/g,"");await t.system.save({name:`${p||D}.json`,content:JSON.stringify(o,null,2)});return}case"rename":{const o=(_=await t.dialogs.prompt({title:t.t("rename"),value:x.title,submit:t.t("save")}))==null?void 0:_.trim();o&&o!==x.title&&await v.client.session.update({sessionID:D,title:o},O);return}case"fork":{u(C);const o=await v.client.session.fork({sessionID:D},O);t.signal.aborted||k(v,o)}}}catch(o){if(t.signal.aborted)return;const p=o instanceof Error?o.message:String(o);t.toast.show({variant:"error",title:t.t(g==="fork"?"forkFailed":g==="rename"?"renameFailed":"actionFailed"),description:p.includes("Cannot fork empty session")?t.t("forkEmpty"):p})}finally{g==="fork"&&u(void 0),g==="export"&&z(void 0),g==="archive"&&l(C,void 0)}}return{creating:a,pending:r,exporting:w,archiving:d,createChat:y,open:S,clearUnread:h,run:I}}function me(t){const n=t.slice(t.lastIndexOf("/")+1).toLowerCase().replaceAll("_","-");if(/\bcodex\b/.test(n))return"codex";if(/\b(?:gpt|chatgpt|o[134])\b/.test(n))return"openai";if(/\bclaude\b/.test(n))return"claude";if(/\bgemini\b/.test(n))return"gemini";if(/\bgemma\d*\b/.test(n))return"gemma";if(/\bdeepseek\b/.test(n))return"deepseek";if(/\bgrok\b/.test(n))return"grok";if(/\bqwen\d*\b/.test(n))return"qwen";if(/\bkimi\b/.test(n))return"kimi";if(/\bllama\d*\b/.test(n))return"meta";if(/\bminimax\b/.test(n))return"minimax";if(/\b(?:mistral|codestral|devstral|mixtral)\b/.test(n))return"mistral";if(/\bglm\b/.test(n))return"zai"}const qe=new WeakMap;function ct(t,n){let i=qe.get(n);return i||(i=new Map(n.map(a=>[`${a.providerID}
${a.id}`,a])),qe.set(n,i)),i.get(`${t.providerID}
${t.id}`)}function Ke(t,n,i){var d,l,h;const a=n&&ct(t,n),s=((d=i==null?void 0:i.find(S=>S.id===t.providerID))==null?void 0:d.name)||t.providerID,r=(a==null?void 0:a.name)||t.id,u=me(t.id)??(a&&(me(a.modelID)??me(a.family??"")??me(r))),w=((h=(l=a==null?void 0:a.experimental)==null?void 0:l.speed)==null?void 0:h.faster)??/(?:^|[-_.])fast(?:$|[-_.:])/i.test(t.id.split("/").at(-1)),z=[r,w&&!/\bfast\b/i.test(r)&&"Fast",s,t.variant].filter(Boolean).join(" · ");return{family:u,fast:w,label:z}}function st(t,n,i,a){const s=new Map,r=()=>a(Array.from(s.values(),d=>d.session));let u={changed:new Set,closed:new Set};function w(d,l){const h=d.metadata.sessionID;d.status!=="running"||typeof h!="string"||!h||s.set(d.id,{session:h,directory:l})}f.onCleanup(t.on("shell.created",({data:d,location:l})=>{u==null||u.changed.add(d.info.id),w(d.info,l==null?void 0:l.directory),r()}));for(const d of["shell.exited","shell.deleted"])f.onCleanup(t.on(d,({data:l})=>{u==null||u.changed.add(l.id),s.delete(l.id)&&r()}));f.onCleanup(t.on("location.shutdown",({location:d})=>{if(d){u==null||u.closed.add(d.directory);for(const[l,h]of s)h.directory===d.directory&&s.delete(l);r()}}));async function z(){const d=await n.debug.location.list({signal:i});await Promise.allSettled(d.map(async l=>{if(i.aborted||u!=null&&u.closed.has(l.directory))return;const h=await n.shell.list({location:l},{signal:i});if(!(i.aborted||u!=null&&u.closed.has(l.directory))){for(const S of h.data)u!=null&&u.changed.has(S.id)||w(S,l.directory);h.data.length&&r()}}))}z().catch(()=>{}).finally(()=>{u=void 0}),f.onCleanup(()=>a([]))}async function lt(t,n,i){const a=[];let s;do{const r=await t.session.list({parentID:null,archived:i,order:"desc",limit:500,cursor:s},{signal:n});if(a.push(...r.data),!r.data.length||r.cursor.next===s)break;s=r.cursor.next??void 0}while(s);return a}function Ue(t,n){return f.createMemo(f.mapArray(()=>t.servers.list().map(i=>t.servers.get(i)).filter(i=>!!i),i=>ft(i,n==="archive")))}function dt(t){const n=new Set;function i(a){for(const s of a)n.has(s)||(n.add(s),Promise.allSettled([t.permission.sync(s),t.form.sync(s),t.pending.sync(s)]))}i(f.untrack(()=>[...t.permission.sessions(),...t.form.sessions()])),f.createEffect(()=>i(t.active()))}function ft(t,n){const[i,a]=f.createSignal([]),s=f.createMemo(()=>{const T=i(),_=new Set(T.map(o=>o.id));return[...T,...t.data.project.list().filter(o=>!_.has(o.id))]}),[r,u]=f.createSignal([]),[w,z]=f.createSignal([]),[d,l]=f.createSignal(!0),[h,S]=f.createSignal(!1),[k,y]=f.createSignal(0),I=new Map,g=new Map;let x=!1;function C(){u(f.untrack(()=>Array.from(I.values(),([T])=>T())))}function D(T){var _;return(_=I.get(T))==null?void 0:_[0]()}const[v,O]=ue.createStore({});function K(T,_){O(T,{id:_.id,providerID:_.providerID,variant:_.variant})}function P(T,_){x?g.delete(T):g.set(T,null),f.batch(()=>{if(!_||_.parentID||_.time.archived!==void 0!==n){O(T,void 0),I.delete(T)&&C();return}const o=I.get(T);if(o){const[p,j]=o,b=!Ne(p(),_);if(j(_),!n&&!b)return}else I.set(T,f.createSignal(_));C()})}function V(T,_){const o=D(T);o&&P(T,{...o,time:{...o.time,viewed:_}})}return re.createKeyed(()=>t.connected&&{data:t.data,client:t.client,attempt:k()},({data:T,client:_})=>{const o=new AbortController,{signal:p}=o;f.onCleanup(()=>o.abort()),x=!1,g.clear(),O(ue.reconcile({})),l(!0),S(!1),n||(dt(T.session),st(T,_,p,z));const j=new Map;f.onCleanup(T.on("project.updated",({data:c})=>{j.set(c.id,c),x&&a([...j.values()])}));async function b(c){const $=Symbol();if(g.set(c,$),await Promise.resolve(),!(p.aborted||$!==g.get(c)))try{const M=await _.session.get({sessionID:c},{signal:p});!p.aborted&&$===g.get(c)&&P(c,M)}catch{!p.aborted&&$===g.get(c)&&S(!0)}}f.onCleanup(T.on("session.archived",({data:c})=>n?void b(c.sessionID):P(c.sessionID))),f.onCleanup(T.on("session.unarchived",({data:c})=>n?P(c.sessionID):void b(c.sessionID))),f.onCleanup(T.on("session.deleted",({data:c})=>P(c.sessionID)));const m=c=>I.has(c)||(g.has(c)?!!g.get(c):!x);for(const c of["session.moved","session.renamed"])f.onCleanup(T.on(c,$=>{const M=$.data.sessionID;m(M)&&b(M)}));if(!n){f.onCleanup(T.on("session.created",c=>{c.data.parentID||b(c.data.sessionID)})),f.onCleanup(T.on("session.forked",c=>void b(c.data.sessionID))),f.onCleanup(T.on("session.model.selected",({data:{sessionID:c,model:$}})=>{m(c)&&K(c,$)}));for(const c of["session.viewed","session.idle","session.execution.succeeded","session.execution.failed","session.execution.interrupted"])f.onCleanup(T.on(c,$=>{if($.type==="session.execution.interrupted"&&$.data.reason==="shutdown")return;const M=$.data.sessionID;m(M)&&b(M)}))}Promise.all([lt(_,p,n),_.project.list({archived:!0},{signal:p})]).then(([c,$])=>{if(!p.aborted){for(const M of $)j.has(M.id)||j.set(M.id,M);for(const M of I.keys())g.has(M)||I.delete(M);for(const M of c)M.parentID||M.time.archived!==void 0!==n||g.has(M.id)||I.set(M.id,f.createSignal(M));x=!0;for(const[M,E]of g)E||g.delete(M);f.batch(()=>{a([...j.values()]),C(),l(!1)})}},()=>{p.aborted||(l(!1),S(!0))})}),{server:t,projects:s,sessions:r,shells:w,chat:D,loading:d,failed:h,selections:v,selectModel:K,markViewed:V,forget:T=>P(T),remember:T=>P(T.id,T),retry:()=>y(T=>T+1)}}var ut=e.template('<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.25 stroke-linejoin=round stroke-linecap=round aria-hidden=true><path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75">'),ht=e.template("<div class=ocft-archive-item><button type=button class=ocft-archive-open><span class=ocft-model aria-hidden=true></span><span class=ocft-archive-copy><span class=ocft-label></span><span class=ocft-archive-meta><span class=ocft-label></span></span></span></button><time></time><button type=button class=ocft-restore><span>"),pt=e.template("<span class=ocft-spinner>"),vt=e.template("<button type=button>"),Be=e.template("<div class=ocft-archive-message role=status>"),gt=e.template("<div class=ocft-archive-page><div class=ocft-archive-tools><div class=ocft-archive-search><input type=text aria-keyshortcuts=/ autocomplete=off>"),mt=e.template("<span class=ocft-archive-count>"),bt=e.template("<kbd>/"),wt=e.template("<div class=ocft-archive-message role=alert> · ");const Ce=50;function yt(t){const{ctx:n}=t,{ui:i}=n,a=Ue(n,"archive"),s=f.createMemo(()=>a().filter(o=>o.server.connected)),r=()=>s().some(o=>o.loading()),u=f.createMemo(()=>et(s().map(o=>({server:o.server.id,projects:o.projects(),sessions:o.sessions()})),n.t("untitled"))),[w,z]=f.createSignal(""),[d,l]=f.createSignal(""),[h,S]=f.createSignal(Ce),[k,y]=ue.createStore({}),[I,g]=f.createSignal(new Date);let x;function C(o){const p=n.servers.get(o.server);return p&&!p.builtin?`${o.title} · ${p.name}`:o.title}const D=f.createMemo(()=>{const o=new Set,p=new Set;for(const j of u().projects){const b=C(j);o.has(b)&&p.add(b),o.add(b)}return[{value:"",label:n.t("allProjects")},...u().projects.map(j=>{const b=C(j);return{value:j.key,label:p.has(b)?`${b} · ${j.directory}`:b}})]}),v=f.createMemo(()=>D().some(o=>o.value===d())?d():""),O=f.createMemo(()=>tt(u().chats,w(),v())),K=f.createMemo(()=>ot(O().slice(0,h()),I())),P=f.createMemo(()=>{const o=n.locale.locale();return{time:new Intl.DateTimeFormat(o,{hour:"2-digit",minute:"2-digit"}),date:new Intl.DateTimeFormat(o,{day:"numeric",month:"short"}),full:new Intl.DateTimeFormat(o,{dateStyle:"medium",timeStyle:"short"})}});f.onMount(()=>{function o(b){b.key!=="/"||b.ctrlKey||b.altKey||b.metaKey||b.defaultPrevented||b.target instanceof Element&&b.target.closest("input, textarea, [contenteditable], [role=listbox]")||x.getClientRects().length&&(b.preventDefault(),x.focus())}document.addEventListener("keydown",o),f.onCleanup(()=>document.removeEventListener("keydown",o));function p(){const b=new Date;return b.setHours(24,0,0,0),setTimeout(()=>{g(new Date),j=p()},b.getTime()-Date.now())}let j=p();f.onCleanup(()=>clearTimeout(j))});function V(o,p){z(o),l(p),S(Ce)}async function T(o){if(k[o.key])return;y(o.key,!0);const p=o.project.server,j=o.chat.id,b=await Ie(n,{server:p,sessionID:j,key:o.key,title:o.title},!1),m=s().find(c=>c.server.id===p);b&&(m==null?void 0:m.chat(j))===o.chat&&m.forget(j),y(o.key,void 0)}function _(o){const{row:p}=o,{chat:j,project:b,title:m}=p,c=j.model&&Ke(j.model),$=()=>n.t("restoreChat",{name:m}),M=new Date(p.archived);return(()=>{var E=ht(),U=E.firstChild,R=U.firstChild,N=R.nextSibling,Q=N.firstChild,ne=Q.nextSibling,B=ne.firstChild,Z=U.nextSibling,ee=Z.nextSibling,L=ee.firstChild;return U.$$click=()=>n.tabs.open({server:b.server,id:j.id},{focus:!0}),e.insert(R,e.createComponent(i.Icon,{get name(){return e.memo(()=>!!(c!=null&&c.family))()?n.icons[c.family]:c?"models":"comment"}})),e.insert(Q,m),e.insert(B,()=>C(b)),e.insert(ne,e.createComponent(f.Show,{get when(){return j.fork},get children(){return e.createComponent(i.Icon,{name:"fork",size:"small"})}}),null),e.insert(Z,()=>(o.earlier?P().date:P().time).format(M)),ee.$$click=G=>{G.detail<=1&&T(p)},e.insert(ee,e.createComponent(f.Show,{get when(){return!k[p.key]},get fallback(){return pt()},get children(){return ut()}}),L),e.insert(L,()=>n.t("restore")),e.effect(G=>{var F=[m,b.directory,c==null?void 0:c.label].filter(Boolean).join(`
`),q=c==null?void 0:c.family,H=M.toISOString(),X=P().full.format(M),oe=$(),W=$(),A=k[p.key];return F!==G.e&&e.setAttribute(U,"title",G.e=F),q!==G.t&&e.setAttribute(R,"data-family",G.t=q),H!==G.a&&e.setAttribute(Z,"datetime",G.a=H),X!==G.o&&e.setAttribute(Z,"title",G.o=X),oe!==G.i&&e.setAttribute(ee,"aria-label",G.i=oe),W!==G.n&&e.setAttribute(ee,"title",G.n=W),A!==G.s&&(ee.disabled=G.s=A),G},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),E})()}return e.createComponent(i.SettingsLayout,{get title(){return n.t("archiveTitle")},get actions(){return e.createComponent(f.Show,{get when(){return e.memo(()=>!!s().length)()&&!r()},get children(){var o=mt();return e.insert(o,()=>O().length),o}})},get children(){var o=gt(),p=o.firstChild,j=p.firstChild,b=j.firstChild;e.insert(j,e.createComponent(i.Icon,{name:"magnifying-glass"}),b),b.$$keydown=c=>{c.key!=="Escape"||!w()||(c.stopPropagation(),V("",v()))},b.$$input=c=>V(c.currentTarget.value,v());var m=x;return typeof m=="function"?e.use(m,b):x=b,e.setAttribute(b,"spellcheck",!1),e.insert(j,e.createComponent(f.Show,{get when(){return w()},get fallback(){return bt()},get children(){var c=vt();return c.$$click=()=>{V("",v()),x.focus()},e.insert(c,e.createComponent(i.Icon,{name:"close",size:"small"})),e.effect(()=>e.setAttribute(c,"aria-label",n.t("clearFilters"))),c}}),null),e.insert(p,e.createComponent(i.Select,{class:"ocft-archive-select",get label(){return n.t("allProjects")},get options(){return D()},get value(){return v()},onChange:c=>V(w(),c)}),null),e.insert(o,e.createComponent(f.For,{get each(){return s()},children:c=>e.createComponent(f.Show,{get when(){return c.failed()},get children(){var $=wt(),M=$.firstChild;return e.insert($,()=>c.server.name,M),e.insert($,()=>n.t("failed"),null),e.insert($,e.createComponent(i.Button,{get onClick(){return c.retry},get children(){return n.t("retry")}}),null),$}})}),null),e.insert(o,e.createComponent(f.Show,{get when(){return!s().length||r()},get children(){var c=Be();return e.insert(c,()=>n.t(s().length?"loading":"offline")),c}}),null),e.insert(o,e.createComponent(f.Show,{get when(){return e.memo(()=>!!(s().length&&!r()&&!O().length))()&&!s().some(c=>c.failed())},get children(){var c=Be();return e.insert(c,e.createComponent(f.Show,{get when(){return w()||v()},get fallback(){return n.t("archiveEmpty")},get children(){return[e.memo(()=>n.t("noMatches")),e.createComponent(i.Button,{onClick:()=>V("",""),get children(){return n.t("clearFilters")}})]}})),c}}),null),e.insert(o,e.createComponent(f.For,{each:nt,children:c=>e.createComponent(f.Show,{get when(){return K()[c].length},get children(){return e.createComponent(i.SettingsSection,{get title(){return n.t(c)},get children(){return e.createComponent(f.For,{get each(){return K()[c]},children:$=>e.createComponent(_,{row:$,earlier:c==="earlier"})})}})}})}),null),e.insert(o,e.createComponent(f.Show,{get when(){return O().length>h()},get children(){return e.createComponent(i.Button,{onClick:()=>S(c=>c+Ce),get children(){return n.t("showMore")}})}}),null),e.effect(c=>{var $=n.t("archiveSearch"),M=n.t("archiveSearch");return $!==c.e&&e.setAttribute(b,"aria-label",c.e=$),M!==c.t&&e.setAttribute(b,"placeholder",c.t=M),c},{e:void 0,t:void 0}),e.effect(()=>b.value=w()),o}})}e.delegateEvents(["click","input","keydown"]);const kt=`.ocft-archive-page {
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
`,xt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',Ct='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',St='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path></svg>',At='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path></svg>',$t='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemma</title><path d="M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z"></path></svg>',jt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>',It='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Kimi</title><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path></svg>',Mt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Meta</title><path d="M6.897 4c1.915 0 3.516.932 5.43 3.376l.282-.373c.19-.246.383-.484.58-.71l.313-.35C14.588 4.788 15.792 4 17.225 4c1.273 0 2.469.557 3.491 1.516l.218.213c1.73 1.765 2.917 4.71 3.053 8.026l.011.392.002.25c0 1.501-.28 2.759-.818 3.7l-.14.23-.108.153c-.301.42-.664.758-1.086 1.009l-.265.142-.087.04a3.493 3.493 0 01-.302.118 4.117 4.117 0 01-1.33.208c-.524 0-.996-.067-1.438-.215-.614-.204-1.163-.56-1.726-1.116l-.227-.235c-.753-.812-1.534-1.976-2.493-3.586l-1.43-2.41-.544-.895-1.766 3.13-.343.592C7.597 19.156 6.227 20 4.356 20c-1.21 0-2.205-.42-2.936-1.182l-.168-.184c-.484-.573-.837-1.311-1.043-2.189l-.067-.32a8.69 8.69 0 01-.136-1.288L0 14.468c.002-.745.06-1.49.174-2.23l.1-.573c.298-1.53.828-2.958 1.536-4.157l.209-.34c1.177-1.83 2.789-3.053 4.615-3.16L6.897 4zm-.033 2.615l-.201.01c-.83.083-1.606.673-2.252 1.577l-.138.199-.01.018c-.67 1.017-1.185 2.378-1.456 3.845l-.004.022a12.591 12.591 0 00-.207 2.254l.002.188c.004.18.017.36.04.54l.043.291c.092.503.257.908.486 1.208l.117.137c.303.323.698.492 1.17.492 1.1 0 1.796-.676 3.696-3.641l2.175-3.4.454-.701-.139-.198C9.11 7.3 8.084 6.616 6.864 6.616zm10.196-.552l-.176.007c-.635.048-1.223.359-1.82.933l-.196.198c-.439.462-.887 1.064-1.367 1.807l.266.398c.18.274.362.56.55.858l.293.475 1.396 2.335.695 1.114c.583.926 1.03 1.6 1.408 2.082l.213.262c.282.326.529.54.777.673l.102.05c.227.1.457.138.718.138.176.002.35-.023.518-.073.338-.104.61-.32.813-.637l.095-.163.077-.162c.194-.459.29-1.06.29-1.785l-.006-.449c-.08-2.871-.938-5.372-2.2-6.798l-.176-.189c-.67-.683-1.444-1.074-2.27-1.074z"></path></svg>',Dt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path></svg>',zt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path clip-rule="evenodd" d="M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z"></path></svg>',Pt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>',Lt='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qwen</title><path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path></svg>',Et='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Z.ai</title><path d="M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"></path></svg>',Ft={claude:xt,codex:Ct,deepseek:St,gemini:At,gemma:$t,grok:jt,kimi:It,meta:Mt,minimax:Dt,mistral:zt,openai:Pt,qwen:Lt,zai:Et};function He(){const t=document.getElementById("vertical-tabs-sidebar");return t==null?void 0:t.querySelector(".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1")}function Tt(t){const[n,i]=f.createSignal(He());let a;re.createKeyed(n,r=>{const u=document.createElement("div");u.className="ocft-host",a=u,r.before(u),f.onCleanup(()=>{a=void 0,u.remove()}),e.insert(u,t())});const s=new MutationObserver(()=>{const r=n();if(r!=null&&r.isConnected){a&&a.nextElementSibling!==r&&r.before(a);return}i(He())});s.observe(document.body,{childList:!0,subtree:!0}),f.onCleanup(()=>s.disconnect())}function qt(t,n){const{folders:i,hiddenProjects:a}=t.stores,[s,r]=f.createSignal(!1),u=()=>t.servers.get("sidecar"),w=()=>{var h;return!!t.desktop&&!!((h=u())!=null&&h.connected)};function z(h){return a.value.includes(h)&&a.set(a.value.filter(S=>S!==h)),h}function d(h){const S=se(h.server,h.directory);a.value.includes(S)||(a.update(k=>{k.push(S)}),t.toast.show({title:t.t("projectHidden"),description:h.title,actions:[{label:t.t("undo"),run:()=>z(S)}]}))}async function l(){if(!s()){r(!0);try{const h=n();if(h.length){const g=await t.dialogs.select({title:t.t("addProject"),options:[...w()?[{title:t.t("pickFolder"),value:"pick"}]:[],...h.map(({server:x,directory:C,title:D})=>{var v;return{title:D,value:se(x,C),group:t.t("hiddenProjects"),description:x==="sidecar"?C:`${((v=t.servers.get(x))==null?void 0:v.name)??x} · ${C}`}})]});if(!g||t.signal.aborted)return;if(g!=="pick")return z(g)}const S=u();if(!t.desktop||!(S!=null&&S.connected))return;const[k]=await t.desktop.pick({directory:!0,title:t.t("addProject")});if(!k||t.signal.aborted)return;const{project:y}=await S.client.location.get({location:{directory:k}},{signal:t.signal});if(t.signal.aborted)return;const I=y.id==="global"?y.directory:y.canonical;if(y.id==="global"&&!i.value.includes(I)&&i.update(g=>{g.push(I)}),S.data.project.invalidate(),await S.data.project.sync(),!t.signal.aborted)return z(se(S.id,I))}catch(h){t.signal.aborted||t.toast.show({variant:"error",title:t.t("projectFailed"),description:h instanceof Error?h.message:String(h)})}finally{r(!1)}}}return{add:l,hide:d,canAdd:()=>!s()&&(w()||n().length>0)}}function ke(t,n){return t===n||t.length===n.length&&t.every((i,a)=>i===n[a])}function Bt(t,n,i){const a=new Set(n),s=new Set(i),r=new Set(t);return[...t.filter(u=>!s.has(u)&&!a.has(u)),...i.filter(u=>r.has(u)&&!a.has(u)),...a]}function Ht(t,n,i,a,s=a){let r=0,u=t-1;for(;r<u;){const w=r+u>>>1,z=w<a?w:w+1,d=n(z)+(z<a?4:-4)+(w<s?-2:2);i<d?u=w:r=w+1}return r}function $e(t,n,i){if(n===i.key||!t.includes(n))return;const a=t.filter(u=>u!==n),s=a.indexOf(i.key);if(s<0)return;const r=i.side==="before"?s:s+1;if(t[r]!==n)return a.splice(r,0,n),a}function _t(t,n){const i={...t};return n?i.parent=n:delete i.parent,i}function Vt(t,n,i,a){var d;const s=new Map(t.map(l=>[l.key,l])),r=s.get(n),u=i?s.get(i):void 0;if(!r||n===i||!u&&(i!==void 0||a))return;const w=a&&u?u.parent:i;if(!a&&r.parent===w)return;const z=new Set([n]);for(let l=w;l;l=(d=s.get(l))==null?void 0:d.parent){if(z.has(l))return;z.add(l)}return{parent:w}}function Rt(t,n){const i=t.find(r=>r.key===n);if(!i)return;const a=t.filter(r=>r.parent===n).map(r=>_t(r,i.parent)),s=[];for(const r of t)if(r.key===n)for(const u of a)s.push(u);else r.key===i.parent?s.push({...r,chats:[...r.chats,...i.chats]}):r.parent!==n&&s.push(r);return s}function Ot(t,n){const{sections:i,chatOrder:a,view:s}=t.stores;function r(d){s.value.collapsed.includes(d)&&s.update(l=>{l.collapsed=l.collapsed.filter(h=>h!==d)})}async function u(d,l){var I;const h=l?"renameSection":d.section?"newSubsection":"newSection",S=(I=await t.dialogs.prompt({title:t.t(h),placeholder:t.t("sectionName"),value:l?d.title:"",submit:t.t(l?"save":h)}))==null?void 0:I.trim();if(!S||t.signal.aborted||!n().has(d.key))return;const k=se(d.server,d.directory);if(l){i.update(g=>{var C;const x=(C=g[k])==null?void 0:C.find(D=>D.key===d.key);x&&(x.title=S)});return}const y=`section-${crypto.randomUUID()}`;f.batch(()=>{i.update(g=>{g[k]??(g[k]=[]),g[k].unshift({key:y,title:S,chats:[],...d.section&&{parent:d.key}})}),r(d.key)}),requestAnimationFrame(()=>{var g;(g=document.querySelector(`[data-section="${y}"]`))==null||g.scrollIntoView({block:"nearest"})})}function w(d){const l=se(d.server,d.directory),h=we(d),S=d.children.filter(y=>{var I;return(I=n().get(y))==null?void 0:I.section}),k=new Set(S);f.batch(()=>{i.update(y=>{const I=Rt(y[l]??[],d.key);I&&(I.length?y[l]=I:delete y[l])}),a.update(y=>{const I=y[h];I!=null&&I.includes(d.key)&&(y[h]=I.flatMap(g=>g===d.key?S:k.has(g)?[]:[g]))}),r(d.key)})}function z(d,l,h){const S=n().get(d);if(S!=null&&S.section){const y=n().get(l);if(!y||y.sessionID!==void 0||y.server!==S.server||y.directory!==S.directory)return;const I=se(S.server,S.directory),g=we(S),x=Vt(i.value[I]??[],d,y.section?y.key:void 0,h);if(!x)return;f.batch(()=>{i.update(C=>{const D=C[I].find(v=>v.key===d);x.parent?D.parent=x.parent:delete D.parent}),a.update(C=>{const D=C[g]??[];h?C[g]=$e(D,d,{key:l,side:h})??D:C[g]=[d,...D.filter(v=>v!==d)]}),h||r(l)});return}const k=Qe(n(),d,l);k&&f.batch(()=>{i.update(y=>{const I=y[k.project];if(!(!I||k.section&&!I.some(g=>g.key===k.section)))for(const g of I)g.chats.includes(d)&&(g.chats=g.chats.filter(x=>x!==d)),g.key===k.section&&g.chats.push(d)}),r(l)})}return{edit:u,remove:w,transfer:z}}function Kt(t,n){return rt(n,t.family(n),i=>{var a,s;if((a=t.permission.list(i))!=null&&a.length)return"approval";if((s=t.form.list(i))!=null&&s.some(({metadata:r})=>(r==null?void 0:r.kind)==="question"||(r==null?void 0:r.kind)==="websearch.provider"||(r==null?void 0:r.kind)==="mcp-elicitation"))return"question";if(t.status(i)==="running"||t.pending.list(i).some(r=>r.type!=="synthetic"))return"working"})}function Se(t){return f.createSelector(()=>new Set(t()),(n,i)=>i.has(n))}function Ut(t){const{view:n,marks:i,projectOrder:a,chatOrder:s}=t.stores,r=Ue(t,"active"),u=f.createMemo(()=>new Map(r().map(m=>[m.server.id,m]))),w=m=>u().get(m),z=at(t,w),d=f.createMemo(()=>[...i.value.pinned],[],{equals:ke}),l=Se(d),h=Se(()=>i.value.unread),S=Se(()=>n.value.collapsed),k=f.createMemo(()=>Ze(r().map(({server:m,projects:c,sessions:$})=>({server:m.id,projects:c(),folders:m.builtin?t.stores.folders.value:void 0,sessions:$()})),d(),s.value,t.stores.sections.value)),y=Ot(t,()=>k().rows),[I,g]=ue.createStore({});f.createEffect(()=>{const m={};for(const{server:c,shells:$}of r())if(c.connected)for(const M of $()){const{rows:E}=k();let U=be(c.id,c.data.session.root(M));for(const R of Te(E,U))S(R)&&(U=R);m[U]=(m[U]??0)+1}g(ue.reconcile(m))}),f.createEffect(()=>{if(!s.ready())return;const{additions:m}=k();m.size&&s.update(c=>{for(const[$,M]of m){const E=c[$]??[],U=new Set(E);c[$]=[...M.filter(R=>!U.has(R)),...E]}})});const x=f.createMemo(m=>Bt(k().projects,a.value,m),[]),C=f.createMemo(()=>We(x(),k().rows,t.stores.hiddenProjects.value)),D=f.createMemo(()=>C().visible,[],{equals:ke}),v=qt(t,()=>C().hidden);function O(m,c){var U;const $=k().rows.get(m);if(!$)return;const M=$.parent;if(!M){const R=$e(x(),m,c);R&&a.set(R);return}if($.section&&((U=k().rows.get(c.key))==null?void 0:U.parent)!==M)return y.transfer(m,c.key,c.side);if(!K(m).includes(c.key))return;const E=we(k().rows.get(M));s.update(R=>{const N=$e(R[E]??[],m,c);N&&(R[E]=N)})}function K(m){const{rows:c,lifted:$}=k(),M=c.get(m);if(!M)return[];if(!M.parent)return D();const E=c.get(M.parent),U=E.section?E.children.filter(N=>{var Q;return((Q=c.get(N))==null?void 0:Q.section)===M.section}):E.children;if(!$.size)return U;const R=$.has(m);return U.filter(N=>$.has(N)===R)}function P(m){const c=new Set(n.value.collapsed);c.delete(m)||c.add(m),n.set({...n.value,collapsed:[...c]})}const V=f.createMemo(()=>{var m,c,$;return((m=t.sessions.current())==null?void 0:m.key)??(($=(c=t.tabs.list().find(M=>M.active))==null?void 0:c.session)==null?void 0:$.key)}),T=f.createMemo(()=>Te(k().rows,V()??"")),_=f.createSelector(V),o=f.createSelector(z.pending);re.createKeyed(V,z.clearUnread),f.createEffect(()=>{var $,M;const m=t.sessions.current(),c=($=t.screen.current())==null?void 0:$.composer.model();!(m!=null&&m.server.connected)||!c||(M=w(m.server.id))==null||M.selectModel(m.id,{id:c.modelID,providerID:c.providerID,variant:c.variant})});function p(m){return w(m.server).chat(m.sessionID)}function j(m,c){const $=w(m),M=($==null?void 0:$.selections[c.id])??c.model;if(!M)return;const E=$!=null&&$.server.connected?$.server.data.location:void 0,{directory:U}=c.location,R=(E==null?void 0:E.model.list({directory:U}))??(E==null?void 0:E.model.list()),N=(E==null?void 0:E.provider.list({directory:U}))??(E==null?void 0:E.provider.list());return Ke(M,ue.unwrap(R),ue.unwrap(N))}function b(m){const c=t.servers.get(m.server);if(c!=null&&c.connected){const $=Kt(c.data.session,m.sessionID);if($)return $}return o(m.key)?"forking":it(p(m),_(m.key),h(m.key))}return{indexes:r,tree:k,projects:D,siblings:K,move:O,toggle:P,collapsed:S,current:V,currentPath:T,active:_,pinned:l,manuallyUnread:h,chat:p,modelFor:j,statusOf:b,shellCounts:I,actions:z,projectActions:v,sectionActions:y}}const Nt=re.Registry.define("opencode-desktop-projects-sidebar.chat-badges.v1");var Gt=e.template("<button type=button role=menuitem>"),Wt=e.template("<div class=ocft-menu popover=manual role=menu>"),Ae=e.template("<div role=separator>");const Yt={newChat:"plus",hideProject:"outline-eye-slash",newSection:"folder-add-left",renameSection:"edit",removeSection:"minus",fork:"fork",rename:"edit",export:"download",pin:"pin",unpin:"pin",markRead:"eye",markUnread:"outline-eye-slash",showInList:"bullet-list",archive:"archive",delete:"trash"};function Xt(t,n){const i=t.ui,{pending:a,creating:s,exporting:r,archiving:u,createChat:w,run:z}=n.actions,[d,l]=f.createSignal(),h=f.createSelector(()=>{var v;return(v=d())==null?void 0:v.key}),S=v=>n.manuallyUnread(v.key)||je(v);let k,y;function I(){k.hidePopover(),y=void 0,l(void 0)}f.createEffect(()=>{const v=d();v&&!n.tree().rows.has(v.key)&&I()}),re.createKeyed(d,()=>{var P;const v=new AbortController,O={capture:!0,signal:v.signal},K=V=>{const T=V.composedPath();T.includes(k)||(y==null?void 0:y.ariaHasPopup)==="menu"&&T.includes(y)||I()};document.addEventListener("pointerdown",K,O),document.addEventListener("focusin",K,O),(P=k.parentElement)==null||P.addEventListener("scroll",I,{signal:v.signal}),window.addEventListener("blur",I,{signal:v.signal}),f.onCleanup(()=>v.abort())});function g(v,O){(v.key==="ContextMenu"||v.shiftKey&&v.key==="F10")&&x(v,O())}function x(v,O){var o;v.preventDefault(),v.stopPropagation();const K=v.currentTarget;if(v.type==="click"&&y===K)return I();y=v.type==="click"?K:v.type==="keydown"?v.target:void 0;const P=K.getBoundingClientRect(),V=v instanceof MouseEvent&&v.type==="contextmenu"&&(v.clientX||v.clientY),T=V?v.clientX:P.right,_=V?v.clientY:P.bottom+3;l(O),k.showPopover(),k.style.left=`${Math.max(4,Math.min(T,innerWidth-k.offsetWidth-4))}px`,k.style.top=`${Math.max(4,Math.min(_,innerHeight-k.offsetHeight-4))}px`,(o=k.querySelector("button:enabled"))==null||o.focus({preventScroll:!0})}function C(v){var T;if(v.key==="Escape"){v.preventDefault(),v.stopPropagation();const _=y;I(),_==null||_.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const O=[...k.querySelectorAll("button:enabled")],K=O.findIndex(_=>_===document.activeElement),P=v.key==="ArrowDown"?1:-1,V=v.key==="Home"?0:v.key==="End"?O.length-1:K+P;(T=O[(V+O.length)%O.length])==null||T.focus()}function D(v){const O=()=>{const P=d(),V=v.action;I(),P&&(V==="newSection"||V==="renameSection"?P.sessionID===void 0&&n.sectionActions.edit(P,V==="renameSection"):V==="removeSection"?P.sessionID===void 0&&P.section&&n.sectionActions.remove(P):V==="hideProject"?P.sessionID===void 0&&!P.section&&n.projectActions.hide(P):V==="newChat"?P.sessionID===void 0&&!P.section&&w(P):P.sessionID!==void 0&&z(V,P))},K=()=>v.action==="newChat"?"untitled":v.action==="fork"&&a()?"forking":v.label??v.action;return(()=>{var P=Gt();return P.$$click=O,e.insert(P,e.createComponent(i.Icon,{get name(){return Yt[v.action]}}),null),e.insert(P,()=>t.t(K()),null),e.effect(V=>{var T=v.disabled,_=v.action==="delete";return T!==V.e&&(P.disabled=V.e=T),_!==V.t&&P.classList.toggle("ocft-danger",V.t=_),V},{e:void 0,t:void 0}),P})()}return{show:x,keydown:g,isSelected:h,element:(()=>{var v=Wt();v.$$keydown=C;var O=k;return typeof O=="function"?e.use(O,v):k=v,e.insert(v,e.createComponent(f.Show,{get when(){return d()},keyed:!0,children:K=>K.sessionID===void 0?K.section?[e.createComponent(D,{action:"newSection",label:"newSubsection"}),e.createComponent(D,{action:"renameSection"}),e.createComponent(D,{action:"removeSection"})]:[e.createComponent(D,{action:"newChat",get disabled(){var P;return!((P=t.servers.get(K.server))!=null&&P.connected)||!!s()}}),e.createComponent(D,{action:"newSection"}),Ae(),e.createComponent(D,{action:"hideProject"})]:[e.createComponent(D,{action:"fork",get disabled(){return!!a()}}),e.createComponent(D,{action:"rename"}),e.createComponent(D,{action:"export",get disabled(){return!!r()}}),Ae(),e.createComponent(D,{get action(){return n.pinned(K.key)?"unpin":"pin"}}),e.createComponent(D,{get action(){return S(K)?"markRead":"markUnread"}}),e.createComponent(D,{action:"showInList"}),Ae(),e.createComponent(D,{action:"archive",get disabled(){var P;return u[K.key]||!((P=t.servers.get(K.server))!=null&&P.connected)}}),e.createComponent(D,{action:"delete"})]})),e.effect(()=>{var K;return e.setAttribute(v,"aria-label",((K=d())==null?void 0:K.title)||t.t("untitled"))}),v})()}}e.delegateEvents(["click","keydown"]);function Jt(t,n,i,a){const[s,r]=f.createSignal(),[u,w]=f.createSignal(),[z,d]=f.createSignal();let l,h=!1;f.onCleanup(()=>l==null?void 0:l()),f.createEffect(()=>{const y=s();y&&!ke(y.keys,n(y.source))&&(l==null||l())});function S(y,I){if(y.button!==0||!y.isPrimary||y.ctrlKey||(l==null||l(),h=!1,y.target.closest(".ocft-chevron")))return;const g=y.currentTarget,x=g.closest("li"),C=x.parentElement,D=x.classList.contains("ocft-node"),v=x.hasAttribute("data-section");if(!D&&!v&&C.childElementCount<2)return;const O=v||x.hasAttribute("data-root")?x.closest(".ocft-project"):null,K=O&&C.closest("[data-container]"),P=t(),{pointerId:V,clientY:T}=y,_=new AbortController,o={signal:_.signal,capture:!0};let p=y,j=0,b=0,m=0,c=0;const $=P.scrollTop;let M=-1,E=-1,U,R=[],N=[],Q=8;function ne(){s()&&!j&&(j=requestAnimationFrame(L))}function B(F,q,H){const X=Math.min(30,F.height/4),oe=Math.max(0,q-F.bottom+X)-Math.max(0,F.top+X-q),W=q-T+P.scrollTop-$,A=oe*W>0?Math.sign(oe):0;A!==c&&(c=A,m=H);const Y=Math.min(32,H-b);if(b=H,!A)return;if(H-m<160)return ne();const te=P.scrollTop;P.scrollTop+=A*(oe/X)**2*Y*.36,te!==P.scrollTop&&ne()}function Z(F,q,H){var Y,te,ie;const X=D||v?P.querySelector(".ocft-project-heading").clientHeight+2:4,oe=Math.max(X,Math.min(q-F.top,F.height-4)),W=Math.round(P.scrollTop+oe),A=q<F.top?"top":q>F.bottom?"bottom":void 0;(((Y=u())==null?void 0:Y.top)!==W||((te=u())==null?void 0:te.edge)!==A||((ie=u())==null?void 0:ie.start)!==H)&&w({top:W,start:H,edge:A})}function ee(F,q){const H=F.firstElementChild.getBoundingClientRect();if(!(q<H.top||q>H.bottom)){if(q<=H.top+H.height/4)return"before";if(q>=H.bottom-H.height/4)return"after"}}function L(F){var ce,de,fe;j=0,U=void 0;const q=P.getBoundingClientRect(),{clientX:H,clientY:X}=p,oe=H>=q.left&&H<=q.right&&X>=q.top&&X<=q.bottom,W=oe&&K?(ce=document.elementFromPoint(H,X))==null?void 0:ce.closest("[data-container]"):null;if(W&&W!==K&&W.closest(".ocft-project")===O&&!x.contains(W)){const le=C.contains(W),ae=W.hasAttribute("data-section")?ee(W,X):void 0;if(v&&!le&&ae){F!==void 0&&B(q,X,F),d(void 0),U={key:W.dataset.section,side:ae};const ge=parseFloat(getComputedStyle(W.firstElementChild.firstElementChild).paddingInlineStart),pe=W.getBoundingClientRect();Z(q,ae==="before"?pe.top:pe.bottom,ge);return}const he=v?H-y.clientX>=24:!(ae&&K===O&&W.parentElement===C);if(!le||he){F!==void 0&&B(q,X,F),E=M,w(void 0),d(W.dataset.container);return}}if(d(void 0),!oe||(D||v)&&(X<N[0].getBoundingClientRect().top-4||X>N[N.length-1].getBoundingClientRect().bottom+4)){c=0,E=M,w(void 0);return}if(F!==void 0&&B(q,X,F),E=Ht(N.length,le=>{const ae=N[le].firstElementChild.getBoundingClientRect();return(ae.top+ae.bottom)/2},X,M,E),E===M){w(void 0);return}const A=E<M?E:E+1;U={key:R[E],side:E<M?"before":"after"};const Y=(de=N[A-1])==null?void 0:de.getBoundingClientRect().bottom,te=(fe=N[A])==null?void 0:fe.getBoundingClientRect().top,ie=Y===void 0?te:te===void 0?Y:(Y+te)/2;Z(q,ie,Q)}function G(F=!1){_.abort(),cancelAnimationFrame(j),g.hasPointerCapture(V)&&g.releasePointerCapture(V),l=void 0,w(void 0);const q=z();d(void 0);try{if(!F||!q&&!U||!g.isConnected||!ke(R,n(I)))return;const H=P.scrollTop;q?a(I,q):U&&i(I,U),P.scrollTop=H,g.isConnected&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&g.animate([{background:"var(--ocft-selected)"},{background:"transparent"}],450)}finally{r(void 0)}}l=()=>G(),g.setPointerCapture(V),window.addEventListener("pointermove",F=>{if(F.pointerId===V){if(!h){if(Math.abs(F.clientY-T)<6)return;if(h=!0,R=n(I),M=E=R.indexOf(I),M<0||R.length<2&&!K||!g.isConnected)return G();const q=Array.from(C.children),H=q.indexOf(x)-M;if(H<0||H+R.length>q.length)return G();N=q.slice(H,H+R.length),(D||v)&&(Q=parseFloat(getComputedStyle(g).paddingInlineStart)),r({keys:R,source:I})}p=F,ne()}},o),window.addEventListener("pointerup",F=>{F.pointerId===V&&(cancelAnimationFrame(j),p=F,s()&&L(),G(!0))},o),window.addEventListener("keydown",F=>{F.key==="Escape"&&(F.preventDefault(),F.stopPropagation(),h=!0,G())},o),window.addEventListener("blur",l,{signal:_.signal});for(const F of["pointercancel","lostpointercapture"])window.addEventListener(F,q=>{q.pointerId===V&&G()},o);P.addEventListener("scroll",ne,o)}function k(y,I){if(!y.altKey||y.metaKey||y.ctrlKey||l||y.key!=="ArrowUp"&&y.key!=="ArrowDown")return;y.preventDefault(),y.stopPropagation();const g=y.key==="ArrowUp",x=n(I),C=x[x.indexOf(I)+(g?-1:1)];if(!C)return;const D=y.currentTarget;i(I,{key:C,side:g?"before":"after"}),D.focus({preventScroll:!0}),D.scrollIntoView({block:"nearest"})}return{dragging:()=>{var y;return(y=s())==null?void 0:y.source},isDragging:f.createSelector(()=>{var y;return(y=s())==null?void 0:y.source}),isDestination:f.createSelector(z),marker:u,start:S,keydown:k,clicked:y=>!h||y.detail===0}}var Qt=e.template("<span class=ocft-shell role=img>"),_e=e.template("<span class=ocft-spinner>"),Zt=e.template("<span class=ocft-status role=img>"),en=e.template("<span class=ocft-status-dot>"),tn=e.template("<span class=ocft-server>"),nn=e.template('<li class=ocft-project><div class="ocft-row ocft-project-heading"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-more aria-haspopup=menu></button><button type=button class=ocft-add>'),Ve=e.template("<ul class=ocft-children>"),on=e.template('<li class=ocft-section><div class="ocft-row ocft-section-heading"><button type=button class="ocft-name ocft-movable"aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-chevron aria-hidden=true></span><span class=ocft-grip></span><span class=ocft-label dir=auto></span><span class=ocft-count></span></button><button type=button class=ocft-more aria-haspopup=menu>'),rn=e.template("<div class=ocft-empty-section>"),an=e.template("<button type=button class=ocft-disclosure>"),cn=e.template('<svg class=ocft-fast viewBox="0 0 8 11"><path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z">'),sn=e.template("<span class=ocft-pin role=img>"),ln=e.template("<span class=ocft-extras>"),dn=e.template('<li class=ocft-node><div class="ocft-row ocft-chat"><button type=button class=ocft-name aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"><span class=ocft-model aria-hidden=true></span><span class=ocft-label dir=auto></span></button><button type=button class=ocft-archive>'),fn=e.template("<span class=ocft-count>#"),un=e.template("<div class=ocft-notice role=status>"),hn=e.template("<div class=ocft-tree><ul class=ocft-roots>"),pn=e.template("<button type=button class=ocft-notice> · "),vn=e.template("<div class=ocft-drop-line aria-hidden=true>");function gn(t){var u,w,z;if(t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.defaultPrevented)return;const n=".ocft-name",i=t.target.closest("li"),a=i==null?void 0:i.querySelector(n);if(!i||!a||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),t.key==="ArrowUp"||t.key==="ArrowDown"){const d=[...t.currentTarget.querySelectorAll(n)];(u=d[d.indexOf(a)+(t.key==="ArrowUp"?-1:1)])==null||u.focus();return}const s=t.key==="ArrowRight",r=i.querySelector(":scope > .ocft-row > .ocft-disclosure")??a;if(r.ariaExpanded===String(!s))r.click(),a.focus({preventScroll:!0});else{const d=s?i.querySelector("ul"):(w=i.parentElement)==null?void 0:w.closest("li");(z=d==null?void 0:d.querySelector(n))==null||z.focus()}}function mn(t){const{ctx:n,state:i}=t,{ui:a}=n,s=n.stores.view,{indexes:r,tree:u,projects:w,current:z,currentPath:d,collapsed:l,toggle:h,statusOf:S}=i,{creating:k,createChat:y,archiving:I}=i.actions;let g;const x=Jt(()=>g,i.siblings,i.move,i.sectionActions.transfer),C=Xt(n,i),D=f.createMemo(()=>n.list(Nt));function v(o){var p;return`${((p=i.chat(o.row).title)==null?void 0:p.trim())||n.t("untitled")} — ${n.t(`status.${o.status}`)}`}function O(o){const p=()=>n.t("status.shells",{count:i.shellCounts[o.id]});return e.createComponent(f.Show,{get when(){return i.shellCounts[o.id]},get children(){var j=Qt();return e.insert(j,e.createComponent(a.Icon,{name:"terminal",size:"small"})),e.effect(b=>{var m=p(),c=p();return m!==b.e&&e.setAttribute(j,"aria-label",b.e=m),c!==b.t&&e.setAttribute(j,"title",b.t=c),b},{e:void 0,t:void 0}),j}})}function K(o){return(()=>{var p=Zt();return e.insert(p,e.createComponent(f.Switch,{get fallback(){return en()},get children(){return[e.createComponent(f.Match,{get when(){return o.state==="working"||o.state==="forking"},get children(){return _e()}}),e.createComponent(f.Match,{get when(){return o.state==="approval"},get children(){return e.createComponent(a.Icon,{name:"shield",size:"small"})}}),e.createComponent(f.Match,{get when(){return o.state==="question"},get children(){return e.createComponent(a.Icon,{name:"comment",size:"small"})}}),e.createComponent(f.Match,{get when(){return o.state==="failed"},get children(){return e.createComponent(a.Icon,{name:"circle-exclamation",size:"small"})}}),e.createComponent(f.Match,{get when(){return o.state==="interrupted"},get children(){return e.createComponent(a.Icon,{name:"circle-ban-sign",size:"small"})}}),e.createComponent(f.Match,{get when(){return e.memo(()=>!!o.quiet)()&&o.state==="done"},get children(){return e.createComponent(a.Icon,{name:"check",size:"small"})}})]}})),e.effect(j=>{var b=!!o.quiet,m=o.state,c=o.label,$=o.label;return b!==j.e&&p.classList.toggle("ocft-quiet",j.e=b),m!==j.t&&e.setAttribute(p,"data-status",j.t=m),c!==j.a&&e.setAttribute(p,"aria-label",j.a=c),$!==j.o&&e.setAttribute(p,"title",j.o=$),j},{e:void 0,t:void 0,a:void 0,o:void 0}),p})()}re.createKeyed(()=>{const o=z();return o&&u().rows.has(o)&&o},()=>{const o=d(),p=s.value.collapsed.filter(b=>!o.has(b));p.length!==s.value.collapsed.length&&s.set({...s.value,collapsed:p});const j=requestAnimationFrame(()=>{var b;(b=g.querySelector('[aria-current="page"]'))==null||b.scrollIntoView({block:"nearest"})});f.onCleanup(()=>cancelAnimationFrame(j))});function P(o){const p=()=>u().rows.get(o.id),j=()=>n.servers.get(p().server),b=()=>!l(o.id),m=()=>p().children.length>0,c=()=>C.isSelected(o.id),$=()=>n.t("projectActions",{name:p().title}),M=f.createMemo(()=>!b()&&xe(p(),u().rows,!0,S)),E=()=>n.t("newIn",{name:p().title||p().directory});return(()=>{var U=nn(),R=U.firstChild,N=R.firstChild,Q=N.firstChild,ne=Q.nextSibling,B=ne.nextSibling,Z=N.nextSibling,ee=Z.nextSibling;return R.$$keydown=L=>C.keydown(L,p),R.$$contextmenu=L=>C.show(L,p()),N.$$click=L=>{m()&&x.clicked(L)&&h(o.id)},N.$$keydown=L=>x.keydown(L,o.id),N.$$pointerdown=L=>x.start(L,o.id),e.insert(Q,e.createComponent(f.Show,{get when(){return m()},get children(){return e.createComponent(a.Icon,{get name(){return b()?"chevron-down":"chevron-right"},size:"small"})}})),e.insert(ne,e.createComponent(a.Icon,{name:"folder"})),e.insert(B,()=>p().title),e.insert(N,e.createComponent(f.Show,{get when(){return r().length>1},get children(){var L=tn();return e.insert(L,()=>{var G;return(G=j())==null?void 0:G.name}),L}}),null),e.insert(N,e.createComponent(O,{get id(){return o.id}}),null),e.insert(N,e.createComponent(f.Show,{get when(){return M()},children:L=>e.createComponent(K,{get state(){return L().status},get label(){return v(L())}})}),null),Z.$$click=L=>C.show(L,p()),e.insert(Z,e.createComponent(a.Icon,{name:"outline-dots"})),ee.$$click=L=>{L.detail<=1&&y(p())},e.insert(ee,e.createComponent(f.Show,{get when(){return k()===o.id},get fallback(){return e.createComponent(a.Icon,{name:"plus"})},get children(){return _e()}})),e.insert(U,e.createComponent(f.Show,{get when(){return e.memo(()=>!!m())()&&b()},get children(){return e.createComponent(V,{get ids(){return p().children},depth:0})}}),null),e.effect(L=>{var he;var G=o.id,F=!!x.isDragging(o.id),q=!!d().has(o.id),H=!!c(),X=!!x.isDestination(o.id),oe=se(p().server,p().directory),W=p().directory,A=w().length>1,Y=m()?b():void 0,te=w().length>1?n.t("reorderProject"):void 0,ie=c(),ce=$(),de=$(),fe=E(),le=E(),ae=!((he=j())!=null&&he.connected)||!!k();return G!==L.e&&e.setAttribute(U,"data-container",L.e=G),F!==L.t&&U.classList.toggle("ocft-dragging",L.t=F),q!==L.a&&R.classList.toggle("ocft-current-project",L.a=q),H!==L.o&&R.classList.toggle("ocft-selected",L.o=H),X!==L.i&&R.classList.toggle("ocft-drop-target",L.i=X),oe!==L.n&&e.setAttribute(R,"data-project",L.n=oe),W!==L.s&&e.setAttribute(N,"title",L.s=W),A!==L.h&&N.classList.toggle("ocft-movable",L.h=A),Y!==L.r&&e.setAttribute(N,"aria-expanded",L.r=Y),te!==L.d&&e.setAttribute(ne,"title",L.d=te),ie!==L.l&&e.setAttribute(Z,"aria-expanded",L.l=ie),ce!==L.u&&e.setAttribute(Z,"aria-label",L.u=ce),de!==L.c&&e.setAttribute(Z,"title",L.c=de),fe!==L.w&&e.setAttribute(ee,"title",L.w=fe),le!==L.m&&e.setAttribute(ee,"aria-label",L.m=le),ae!==L.f&&(ee.disabled=L.f=ae),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0}),U})()}function V(o){return(()=>{var p=Ve();return e.insert(p,e.createComponent(f.For,{get each(){return o.ids},children:j=>{var b;return(b=u().rows.get(j))!=null&&b.section?e.createComponent(T,{id:j,get depth(){return o.depth}}):e.createComponent(_,{id:j,get depth(){return o.depth}})}})),p})()}function T(o){const p=()=>u().rows.get(o.id),j=()=>!l(o.id),b=()=>C.isSelected(o.id),m=()=>n.t("sectionActions",{name:p().title}),c=f.createMemo(()=>!j()&&xe(p(),u().rows,!0,S));return(()=>{var $=on(),M=$.firstChild,E=M.firstChild,U=E.firstChild,R=U.nextSibling,N=R.nextSibling,Q=N.nextSibling,ne=E.nextSibling;return M.$$keydown=B=>C.keydown(B,p),M.$$contextmenu=B=>C.show(B,p()),E.$$click=B=>{x.clicked(B)&&h(o.id)},E.$$keydown=B=>x.keydown(B,o.id),E.$$pointerdown=B=>x.start(B,o.id),e.insert(U,e.createComponent(a.Icon,{get name(){return j()?"chevron-down":"chevron-right"},size:"small"})),e.insert(R,e.createComponent(a.Icon,{name:"sessions-stack"})),e.insert(N,()=>p().title),e.insert(Q,()=>p().count),e.insert(E,e.createComponent(O,{get id(){return o.id}}),null),e.insert(E,e.createComponent(f.Show,{get when(){return c()},children:B=>e.createComponent(K,{get state(){return B().status},get label(){return v(B())}})}),null),ne.$$click=B=>C.show(B,p()),e.insert(ne,e.createComponent(a.Icon,{name:"outline-dots"})),e.insert($,e.createComponent(f.Show,{get when(){return j()},get children(){return e.createComponent(f.Show,{get when(){return p().children.length},get fallback(){return(()=>{var B=rn();return e.insert(B,()=>n.t("emptySection")),B})()},get children(){return e.createComponent(V,{get ids(){return p().children},get depth(){return o.depth+1}})}})}}),null),e.effect(B=>{var Z=o.id,ee=o.id,L=o.depth,G=!!x.isDestination(o.id),F=!!x.isDragging(o.id),q=!!b(),H=!!(!j()&&d().has(o.id)),X=j(),oe=`${p().title}
${n.t("sectionHint")}`,W=n.t("reorderProject"),A=b(),Y=m(),te=m();return Z!==B.e&&e.setAttribute($,"data-section",B.e=Z),ee!==B.t&&e.setAttribute($,"data-container",B.t=ee),L!==B.a&&e.setStyleProperty($,"--ocft-depth",B.a=L),G!==B.o&&$.classList.toggle("ocft-drop-target",B.o=G),F!==B.i&&$.classList.toggle("ocft-dragging",B.i=F),q!==B.n&&M.classList.toggle("ocft-selected",B.n=q),H!==B.s&&M.classList.toggle("ocft-active",B.s=H),X!==B.h&&e.setAttribute(E,"aria-expanded",B.h=X),oe!==B.r&&e.setAttribute(E,"title",B.r=oe),W!==B.d&&e.setAttribute(R,"title",B.d=W),A!==B.l&&e.setAttribute(ne,"aria-expanded",B.l=A),Y!==B.u&&e.setAttribute(ne,"aria-label",B.u=Y),te!==B.c&&e.setAttribute(ne,"title",B.c=te),B},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),$})()}function _(o){const p=()=>u().rows.get(o.id),j=f.createMemo(()=>i.chat(p())),b=p().server,m=()=>n.servers.get(b),c=()=>i.active(o.id),$=()=>C.isSelected(o.id),M=()=>p().children,E=()=>!l(o.id),U=f.createMemo(()=>{var F;return(F=j().title)==null?void 0:F.trim()}),R=()=>U()||n.t("untitled"),N=()=>({key:o.id,server:b,sessionID:j().id,time:j().time,title:U()}),Q=f.createMemo(()=>i.modelFor(b,j())),ne=()=>{var q;const F=(q=Q())==null?void 0:q.family;return F?n.icons[F]:Q()?"models":"comment"},B=f.createMemo(()=>p().forkOf?R().match(/^(.+) \(fork #(\d+)\)$/):null),Z=f.createMemo(()=>xe(p(),u().rows,!E(),S)),ee=()=>{var q;const{outcome:F}=j();return((q=Z())==null?void 0:q.status)??(F==="succeeded"?"done":F)},L=()=>{const F=Z();if(F&&F.row.key!==o.id)return v(F);const q=ee();return q?n.t(`status.${q}`):""},G=()=>n.t(E()?"collapse":"expand",{name:R()});return(()=>{var F=dn(),q=F.firstChild,H=q.firstChild,X=H.firstChild,oe=X.nextSibling,W=H.nextSibling;return q.$$keydown=A=>C.keydown(A,N),q.$$contextmenu=A=>C.show(A,N()),e.insert(q,e.createComponent(f.Show,{get when(){return M().length>0},get children(){var A=an();return A.$$click=()=>h(o.id),e.insert(A,e.createComponent(a.Icon,{get name(){return E()?"chevron-down":"chevron-right"},size:"small"})),e.effect(Y=>{var te=E(),ie=G(),ce=G();return te!==Y.e&&e.setAttribute(A,"aria-expanded",Y.e=te),ie!==Y.t&&e.setAttribute(A,"aria-label",Y.t=ie),ce!==Y.a&&e.setAttribute(A,"title",Y.a=ce),Y},{e:void 0,t:void 0,a:void 0}),A}}),H),H.$$click=A=>{x.clicked(A)&&i.actions.open(p())},H.$$keydown=A=>x.keydown(A,o.id),H.$$pointerdown=A=>x.start(A,o.id),e.insert(X,e.createComponent(a.Icon,{get name(){return ne()},size:"small"}),null),e.insert(X,e.createComponent(f.Show,{get when(){var A;return(A=Q())==null?void 0:A.fast},get children(){return cn()}}),null),e.insert(oe,()=>{var A;return((A=B())==null?void 0:A[1])??R()}),e.insert(H,e.createComponent(f.Show,{get when(){return B()},children:A=>(()=>{var Y=fn();return Y.firstChild,e.insert(Y,()=>A()[2],null),Y})()}),null),e.insert(H,e.createComponent(f.Show,{get when(){return i.pinned(o.id)},get children(){var A=sn();return e.insert(A,e.createComponent(a.Icon,{name:"pin",size:"small"})),e.effect(()=>e.setAttribute(A,"aria-label",n.t("pinned"))),A}}),null),e.insert(H,e.createComponent(O,{get id(){return o.id}}),null),e.insert(H,e.createComponent(f.Show,{get when(){return ee()},children:A=>e.createComponent(K,{get state(){return A()},get quiet(){return!Z()},get label(){return L()}})}),null),e.insert(q,e.createComponent(f.Show,{get when(){return D().length},get children(){var A=ln();return e.insert(A,e.createComponent(f.For,{get each(){return D()},children:Y=>e.createComponent(f.ErrorBoundary,{fallback:null,get children(){return e.createComponent(Y.Badge,{server:b,get sessionID(){return j().id},get title(){return R()}})}})})),A}}),W),W.$$click=A=>{A.detail<=1&&i.actions.run("archive",N())},e.insert(W,e.createComponent(a.Icon,{name:"archive"})),e.insert(F,e.createComponent(f.Show,{get when(){return e.memo(()=>M().length>0)()&&E()},get children(){var A=Ve();return e.insert(A,e.createComponent(f.For,{get each(){return M()},children:Y=>e.createComponent(_,{id:Y,get depth(){return o.depth+1}})})),A}}),null),e.effect(A=>{var ze,Pe,Le,Ee,Fe;var Y=p().forkOf?void 0:"",te=!!x.isDragging(o.id),ie=o.depth,ce=!!(c()||!E()&&d().has(o.id)),de=!!$(),fe=[R(),(ze=Q())==null?void 0:ze.label,L()].filter(Boolean).join(`
`),le=(Pe=Q())==null?void 0:Pe.label,ae=c()?"page":void 0,he=(Le=Q())==null?void 0:Le.family,ge=[(Ee=Q())==null?void 0:Ee.label,n.t("reorderProject")].filter(Boolean).join(`
`),pe=n.t("archiveChat",{name:R()}),Me=n.t("archive"),De=!((Fe=m())!=null&&Fe.connected)||I[o.id];return Y!==A.e&&e.setAttribute(F,"data-root",A.e=Y),te!==A.t&&F.classList.toggle("ocft-dragging",A.t=te),ie!==A.a&&e.setStyleProperty(F,"--ocft-depth",A.a=ie),ce!==A.o&&q.classList.toggle("ocft-active",A.o=ce),de!==A.i&&q.classList.toggle("ocft-selected",A.i=de),fe!==A.n&&e.setAttribute(H,"title",A.n=fe),le!==A.s&&e.setAttribute(H,"aria-description",A.s=le),ae!==A.h&&e.setAttribute(H,"aria-current",A.h=ae),he!==A.r&&e.setAttribute(X,"data-family",A.r=he),ge!==A.d&&e.setAttribute(X,"title",A.d=ge),pe!==A.l&&e.setAttribute(W,"aria-label",A.l=pe),Me!==A.u&&e.setAttribute(W,"title",A.u=Me),De!==A.c&&(W.disabled=A.c=De),A},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),F})()}return(()=>{var o=hn(),p=o.firstChild,j=g;return typeof j=="function"?e.use(j,o):g=o,e.insert(o,e.createComponent(f.For,{get each(){return r()},children:b=>e.createComponent(f.Show,{get when(){return e.memo(()=>!!b.failed())()&&b.server.connected},get children(){var m=pn(),c=m.firstChild;return e.addEventListener(m,"click",b.retry,!0),e.insert(m,()=>n.t("failed"),c),e.insert(m,()=>n.t("retry"),null),m}})}),p),e.insert(o,e.createComponent(f.Show,{get when(){return e.memo(()=>!w().length)()&&!r().some(b=>b.failed())},get children(){var b=un();return e.insert(b,()=>n.t(r().some(m=>m.server.connected)?r().some(m=>m.server.connected&&m.loading())?"loading":"empty":"offline")),b}}),p),p.$$keydown=b=>{x.dragging()||gn(b)},e.insert(p,e.createComponent(f.For,{get each(){return w()},children:b=>e.createComponent(P,{id:b})})),e.insert(o,e.createComponent(f.Show,{get when(){return x.marker()},children:b=>(()=>{var m=vn();return e.effect(c=>{var $=`${b().top}px`,M=`${b().start}px`,E=b().edge;return $!==c.e&&e.setStyleProperty(m,"top",c.e=$),M!==c.t&&e.setStyleProperty(m,"inset-inline-start",c.t=M),E!==c.a&&e.setAttribute(m,"data-edge",c.a=E),c},{e:void 0,t:void 0,a:void 0}),m})()}),null),e.insert(o,()=>C.element,null),e.effect(b=>{var m=!!x.dragging(),c=n.t("tree");return m!==b.e&&o.classList.toggle("ocft-reordering",b.e=m),c!==b.t&&e.setAttribute(p,"aria-label",b.t=c),b},{e:void 0,t:void 0}),o})()}e.delegateEvents(["contextmenu","keydown","pointerdown","click"]);const bn=`/* Only hide the adjacent native strip once the replacement actually rendered. */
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
.ocft-row .ocft-movable { touch-action: none; }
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
.ocft-dragging > .ocft-row .ocft-grip { color: var(--ocft-focus); }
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
.ocft-row.ocft-section-heading .ocft-more {
  inset-inline-end: var(--ocft-badge);
  opacity: var(--ocft-reveal);
}
.ocft-tree:not(.ocft-reordering) .ocft-section-heading:is(:hover, .ocft-selected) { background: var(--ocft-hover); }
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

/* Keep nested sections and forks on the same guides. */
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
`;var wn=e.template("<button class=ocft-add-project type=button><span class=ocft-label>"),yn=e.template("<div class=ocft-toolbar><div class=ocft-switch role=group><button type=button></button><button type=button>"),kn=e.template("<span class=ocft-heading>"),xn=e.template("<button class=ocft-notice> · ");const Cn=re.Plugin.define({icons:Ft,stores:{folders:re.Store.global(J.Schema.Array(J.Schema.String),[]),hiddenProjects:re.Store.global(J.Schema.Array(J.Schema.String),[]),projectOrder:re.Store.global(J.Schema.Array(J.Schema.String),[]),chatOrder:re.Store.global(J.Schema.Record(J.Schema.String,J.Schema.Array(J.Schema.String)),{}),sections:re.Store.global(J.Schema.Record(J.Schema.String,J.Schema.Array(J.Schema.Struct({key:J.Schema.String,title:J.Schema.String,parent:J.Schema.optionalKey(J.Schema.String),chats:J.Schema.Array(J.Schema.String)}))),{}),marks:re.Store.global(J.Schema.Struct({pinned:J.Schema.Array(J.Schema.String),unread:J.Schema.Array(J.Schema.String)}),{pinned:[],unread:[]}),view:re.Store.global(J.Schema.Struct({tree:J.Schema.Boolean,collapsed:J.Schema.Array(J.Schema.String)}),{tree:!0,collapsed:[]})},i18n:{en:{view:"Session view",list:"List",tree:"Tree",sessions:"Chats",newIn:"New chat in {{name}}",addProject:"Add project",pickFolder:"Choose folder…",hiddenProjects:"Hidden projects",projectActions:"Project actions: {{name}}",newSection:"Create section",newSubsection:"Create subsection",sectionName:"Section name",sectionActions:"Section actions: {{name}}",renameSection:"Rename section",removeSection:"Remove section",emptySection:"Drag a chat or section here",sectionHint:"Drag up or down to reorder. Drag right over another section to nest. Drop on the project to return to the top level.",hideProject:"Remove from sidebar",projectHidden:"Project removed from sidebar",reorderProject:"Drag to reorder · Alt + ↑ / ↓",untitled:"New chat",createFailed:"Couldn’t create chat",projectFailed:"Couldn’t add project",loading:"Loading chats…",empty:"No chats yet",offline:"Waiting for a connection…",failed:"Couldn’t load chats",retry:"Retry",expand:"Expand: {{name}}",collapse:"Collapse: {{name}}",fork:"Create fork",forking:"Creating fork…",forkFailed:"Couldn’t create fork",forkEmpty:"Send a message before forking this chat.",rename:"Rename",renameFailed:"Couldn’t rename chat",save:"Save",pin:"Pin in project",unpin:"Unpin",pinned:"Pinned","status.unread":"Unread","status.working":"Working","status.shells":"Running shells: {{count}}","status.forking":"Creating fork","status.approval":"Waiting for permission","status.question":"Waiting for your answer","status.done":"Done","status.failed":"Failed","status.interrupted":"Interrupted",markRead:"Mark as read",markUnread:"Mark as unread",export:"Export…",archive:"Archive",archiveChat:"Archive: {{name}}",archived:"Chat archived",archiveTitle:"Archived chats",archiveSearch:"Search archived chats",allProjects:"All projects",today:"Today",yesterday:"Yesterday",earlier:"Earlier",restore:"Restore",restoreChat:"Restore: {{name}}",restored:"Chat restored",archiveEmpty:"No archived chats",noMatches:"No matching chats",clearFilters:"Clear filters",showMore:"Show more",undo:"Undo",showInList:"Open in list",delete:"Delete…",deleteTitle:"Delete chat?",deleteDescription:"“{{name}}” and its message history will be permanently deleted.",deleteConfirm:"Delete",actionFailed:"Couldn’t complete chat action"},ru:{view:"Отображение чатов",list:"Список",tree:"Дерево",sessions:"Чаты",newIn:"Новый чат в проекте «{{name}}»",addProject:"Добавить проект",pickFolder:"Выбрать папку…",hiddenProjects:"Скрытые проекты",projectActions:"Действия с проектом «{{name}}»",newSection:"Создать секцию",newSubsection:"Создать подсекцию",sectionName:"Название секции",sectionActions:"Действия с секцией «{{name}}»",renameSection:"Переименовать секцию",removeSection:"Убрать секцию",emptySection:"Перетащите чат или секцию",sectionHint:"Тяните вверх или вниз, чтобы изменить порядок. Для вложения сдвиньте вправо над другой секцией. На заголовок проекта — чтобы вернуть на верхний уровень.",hideProject:"Убрать из панели",projectHidden:"Проект убран из панели",reorderProject:"Перетащите для перемещения · Alt + ↑ / ↓",untitled:"Новый чат",createFailed:"Не удалось создать чат",projectFailed:"Не удалось добавить проект",loading:"Загрузка чатов…",empty:"Пока нет чатов",offline:"Ожидание подключения…",failed:"Не удалось загрузить чаты",retry:"Повторить",expand:"Развернуть: {{name}}",collapse:"Свернуть: {{name}}",fork:"Создать форк",forking:"Создаём форк…",forkFailed:"Не удалось создать форк",forkEmpty:"Сначала отправьте сообщение в этом чате.",rename:"Переименовать",renameFailed:"Не удалось переименовать чат",save:"Сохранить",pin:"Закрепить в проекте",unpin:"Открепить",pinned:"Закреплён","status.unread":"Не прочитано","status.working":"Работает","status.shells":"Активных оболочек: {{count}}","status.forking":"Создаём форк","status.approval":"Нужно разрешение","status.question":"Ждёт ответа","status.done":"Готово","status.failed":"Ошибка","status.interrupted":"Остановлено",markRead:"Отметить прочитанным",markUnread:"Отметить непрочитанным",export:"Экспортировать…",archive:"В архив",archiveChat:"В архив: {{name}}",archived:"Чат в архиве",archiveTitle:"Архив чатов",archiveSearch:"Поиск по архиву",allProjects:"Все проекты",today:"Сегодня",yesterday:"Вчера",earlier:"Ранее",restore:"Восстановить",restoreChat:"Восстановить: {{name}}",restored:"Чат восстановлен",archiveEmpty:"Архив пуст",noMatches:"Чаты не найдены",clearFilters:"Сбросить фильтры",showMore:"Показать ещё",undo:"Отменить",showInList:"Открыть в списке",delete:"Удалить…",deleteTitle:"Удалить чат?",deleteDescription:"Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",deleteConfirm:"Удалить",actionFailed:"Не удалось выполнить действие с чатом"}}}),Sn=re.Plugin.define({...Cn,setup(t){t.add(re.Style,bn+`
`+kt),t.add(re.SettingsPage,{id:"session-tree-archive",icon:"archive",get title(){return t.t("archiveTitle")},get entries(){return[{id:"session-tree-archive",title:t.t("archiveTitle"),keywords:t.t("restore")}]},render:()=>e.createComponent(yt,{ctx:t})});const n=t.stores.view,i=t.ui;function a(r){async function u(w){var d;const z=await((d=r.state)==null?void 0:d.projectActions.add());z&&requestAnimationFrame(()=>{var h,S;const l=(h=w.closest(".ocft-host"))==null?void 0:h.querySelectorAll(".ocft-project-heading");l&&((S=[...l].find(k=>k.dataset.project===z))==null||S.scrollIntoView({block:"nearest"}))})}return(()=>{var w=yn(),z=w.firstChild,d=z.firstChild,l=d.nextSibling;return e.insert(w,e.createComponent(f.Show,{get when(){return r.state},get fallback(){return(()=>{var h=kn();return e.insert(h,()=>t.t("sessions")),h})()},get children(){var h=wn(),S=h.firstChild;return h.$$click=k=>void u(k.currentTarget),e.insert(h,e.createComponent(i.Icon,{name:"folder-add-left"}),S),e.insert(S,()=>t.t("addProject")),e.effect(k=>{var g;var y=!((g=r.state)!=null&&g.projectActions.canAdd()),I=t.t("addProject");return y!==k.e&&(h.disabled=k.e=y),I!==k.t&&e.setAttribute(h,"title",k.t=I),k},{e:void 0,t:void 0}),h}}),z),d.$$click=()=>n.set({...n.value,tree:!1}),e.insert(d,e.createComponent(i.Icon,{name:"bullet-list"})),l.$$click=()=>n.set({...n.value,tree:!0}),e.insert(l,e.createComponent(i.Icon,{name:"filetree"})),e.effect(h=>{var S=t.t("view"),k=!n.value.tree,y=t.t("list"),I=t.t("list"),g=n.value.tree,x=t.t("tree"),C=t.t("tree");return S!==h.e&&e.setAttribute(z,"aria-label",h.e=S),k!==h.t&&e.setAttribute(d,"aria-pressed",h.t=k),y!==h.a&&e.setAttribute(d,"title",h.a=y),I!==h.o&&e.setAttribute(d,"aria-label",h.o=I),g!==h.i&&e.setAttribute(l,"aria-pressed",h.i=g),x!==h.n&&e.setAttribute(l,"title",h.n=x),C!==h.s&&e.setAttribute(l,"aria-label",h.s=C),h},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),w})()}function s(){const r=Ut(t);return[e.createComponent(a,{state:r}),e.createComponent(mn,{ctx:t,state:r})]}Tt(()=>e.createComponent(f.Show,{get when(){return n.value.tree},get fallback(){return e.createComponent(a,{})},get children(){return e.createComponent(f.ErrorBoundary,{fallback:(r,u)=>(console.error(t.id,r),[e.createComponent(a,{}),(()=>{var w=xn(),z=w.firstChild;return e.addEventListener(w,"click",u,!0),e.insert(w,()=>t.t("failed"),z),e.insert(w,()=>t.t("retry"),null),w})()]),get children(){return e.createComponent(s,{})}})}}))}});e.delegateEvents(["click"]);exports.default=Sn;
