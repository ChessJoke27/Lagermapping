(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=Array.prototype.indexOf,n=Array.prototype.includes,r=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible,d=()=>{};function f(e){for(var t=0;t<e.length;t++)e[t]()}function p(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function m(e,t){if(Array.isArray(e))return e;if(t===void 0)return Array.from(e);if(!(Symbol.iterator in Object(e))){let n=Math.min(t,e.length);return Array.from({length:n},(t,n)=>e[n])}let n=[];for(let r of e)if(n.push(r),n.length===t)break;return n}var h=1<<24,g=1024,_=2048,v=4096,y=8192,b=16384,x=32768,S=1<<25,C=65536,w=1<<19,T=1<<20,E=1<<25,D=1<<21,O=1<<22,k=1<<23,A=1<<26,j=Symbol(`$state`),ee=Symbol(`component`),M=Symbol(`legacy props`),te=Symbol(`attributes`),ne=Symbol(`class`),re=Symbol(`style`),ie=Symbol(`text`),ae=Symbol(`form reset`);new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"};var oe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),se={},ce=Symbol(`uninitialized`),le=`http://www.w3.org/2000/svg`,ue=`http://www.w3.org/1998/Math/MathML`;function de(){console.warn(`https://svelte.dev/e/derived_inert`)}function fe(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function pe(){console.warn(`https://svelte.dev/e/select_multiple_invalid_value`)}function me(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var N=!1;function he(e){N=e}var ge;function _e(e){if(e===null)throw fe(),se;return ge=e}function ve(){return _e(un(ge))}function P(e){if(N){if(un(ge)!==null)throw fe(),se;ge=e}}function ye(e=1){if(N){for(var t=e,n=ge;t--;)n=un(n);ge=n}}function be(e=!0){for(var t=0,n=ge;;){if(bn(n)===8){var r=An(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=un(n);e&&Dn(n),n=i}}function xe(e){if(!e||bn(e)!==8)throw fe(),se;return An(e)??``}function Se(e){return e===this.v}function Ce(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function F(e){return!Ce(e,this.v)}function we(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function Te(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}function Ee(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}function I(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function De(e){throw Error(`https://svelte.dev/e/effect_orphan`)}function Oe(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function ke(){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function Ae(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}function je(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function Me(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Ne(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Pe(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var Fe=[];function Ie(){var e=Fe;Fe=[],f(e)}function Le(e){if(Fe.length===0&&!yt){var t=Fe;queueMicrotask(()=>{t===Fe&&Ie()})}Fe.push(e)}function Re(){for(;Fe.length>0;)Ie()}var ze=~(_|v|g);function Be(e,t){e.f=e.f&ze|t}function Ve(e){e.f&512||e.edges===null?Be(e,g):Be(e,v)}var He=null;function Ue(e){He=e}function We(e,t=!1,n){He={p:He,i:!1,c:null,e:null,s:e,x:null,r:Nr,l:null}}function Ge(e){var t=He,n=t.e;if(n!==null){t.e=null;for(var r of n)er(r)}return e!==void 0&&(t.x=e),t.i=!0,He=t.p,Ke(e)}function Ke(e={}){return i(e,ee,{value:!0}),e}function qe(){return!0}var Je=null;function Ye(e,t,n,r){r(t.map(qe()?Ze:$e))}function Xe(e){for(;e.merged!==null;)e=e.merged;return e}function Ze(e){var t=2|_;return Nr!==null&&(Nr.f|=w),{ctx:He,deps:null,dv:null,edges:null,effects:null,equals:Se,f:t,fn:e,reactions:null,rv:0,v:ce,wv:0,parent:Nr,ac:null}}var Qe=Symbol(`obsolete`);function L(e){let t=Ze(e);return Ir(t),t}function $e(e){let t=Ze(e);return t.equals=F,t}function et(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)dr(t[n])}}function tt(e){var t=Nr,n=e.parent;if(!Er&&n!==null&&e.v!==ce&&n.f&24576)return de(),Ve(e),e.v;Pr(n);try{return et(e),ui(e)}finally{Pr(t)}}function nt(e){var t=e;if(ii(t)){var n=gt?.records,r=n?.get(t);r!==void 0&&ti(r.deps,r.dv)?(n.delete(t),_i(t,r)):tt(t)}}function rt(e){var t=ht,n=t.get(e);if(n!==void 0||qr!==null&&!(e.f&512)&&(n=Zr(e),n!==void 0))return n;var r=Jr,i=gt,a=mt.get(e),o=a??e,s=a===void 0?(e.f&A)!==0:a.assigned,c=i.get_record(e);return s&&!ni((c??e).deps,o.wv)?n=o:c!==void 0&&ti(c.deps,c.dv)?n=c:a===void 0&&!s&&e.dv!==null&&ti(e.deps,e.dv)?n=e:(tt(e),n=i.records?.get(e)??e),e.f&512?t.set(e,n):qr!==null&&Qr(e,n,r),n}function it(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=d),Si(t),lr(t))}function at(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&Ci(t)}var ot=null,st=null,ct=null,lt=null,ut=null;function dt(e){ut=e}function ft(e){var t=ut={reverted_values:new Map(ut?.reverted_values),derived_cache:new Map,parent:ut};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function pt(e){for(var t=ut;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var mt=null,ht=null,gt=null,_t=null,vt=new Set,yt=!1,bt=null,xt=null,St=0,Ct=null,wt=0,Tt=1,Et=null,Dt=class e{id=Tt++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=new Map;#t=new Map;#n=new Map;#r=[];#i=null;#a=new Map;#o=[];#s=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#l=!1;constructor(){st===null?ot=st=this:(st.next=this,this.prev=st),st=this}#u(){return!1}#d(e){return this.#s.has(e)||!!(e.f&33554432)&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#d(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#s.add(e),this.#c.delete(e)}unskip_effect(e){(this.#s.delete(e)||!this.#c.has(e)&&(e.f&33554432||this.folded.some(t=>t.#s.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#d(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,v),this.revalidate_branch(t))}}#f(){var e=[];for(let i of this.#o)if(!(i.f&16384||!(i.f&6144))){for(var t=i,n=!1;t.parent!==null;){t=t.parent;var r=t.f;if(r&96){if(!(r&1024)){n=!0;break}t.f^=g}}n||e.push(t)}return this.#o=[],e}#p(){for(var e=this;e!==null;)e=e.#m()}#m(){if(ct=lt=this,this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(ut?.derived_cache.clear(),this.started=!0,Et=this.id,this.#a.size>0){for(let[e,t]of this.#a)this.#S(e,t);this.#a.clear()}this.activate();for(var n=bt=[],r=[],i=xt=[];this.#o.length>0;){St++>1e3&&(this.#w(),kt());for(let e of this.#f())try{this.#h(e,n,r)}catch(t){throw zt(e,!0),this.#u()||this.discard(),t}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(ct=null,i.length>0){var a=e.ensure();for(let e of i)e.f&1024||a.schedule(e,v)}if(bt=null,xt=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,Xe).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#b(r),this.#b(n);for(var o=this,s=e.length;s--;){var c=e[s];c!==o&&(c.#v(o),o=c)}return o}}if(this.#u()){this.#b(r),this.#b(n);for(let e of this.#s)zt(e);return i.length>0?ct:null}let l=this.#g();if(l)return this.#b(r),this.#b(n),l.#v(this),l;this.#C(!0),this.#x(this.#e);var u=At,d=jt;try{At=!0,Ft(n,Ft(r))}finally{At=u,jt=d}this.#i?.resolve();var f=ct;if(this.#n.size===0&&(this.#o.length===0||f!==null)&&this.#w(),f!==null&&ut!==null)for(let[e,t]of ut.reverted_values)f.previous.get(e)?.wv!==t.wv&&ut.reverted_values.delete(e);return f}#h(e,t,n){e.f^=g;for(var r=e.first;r!==null;){var i=r.f,a=!!(i&96);if(!(a&&i&1024||i&139264||this.#d(r))&&r.fn!==null){a?r.f^=g:i&4?t.push(r):ii(r)&&Ci(r);var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}#g(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#_(e))return e;return null}#_(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#v(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&e!==n&&n.promise.then(e.resolve,e.reject),this.async_deriveds.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.async_deriveds.clear(),e.#n.size>0){for(let[t,n]of e.#n)this.#n.set(t,(this.#n.get(t)??0)+n);e.#n.clear()}if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a.size>0){for(let[t,n]of e.#a)this.#y(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#w()}#y(e,t){(t===2048||this.#a.get(e)!==2048)&&this.#a.set(e,t)}#b(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(_|v);r!==0&&(this.#y(n,n.dv===null?v:r),Be(n,g))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=It(this,e);a===void 0&&(a=o?.previous.get(e),a!==void 0||e.v===ce&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&k)!==0,assigned:(e.f&A)!==0}),a!==void 0&&this.previous.set(e,a)),Er?pt(e):a!==void 0&&(ut?.reverted_values.set(e,a),ut?.derived_cache.clear());var s={v:t,wv:n?e.wv:$r(),e:r,assigned:!!(e.f&2),async:(e.f&O)!==0};this.current.set(e,s),At&&(jt??=new Set).add(e),mt?.set(e,s),n&&Yr(),ht?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&Lt(e,s),n||(Ct=null,wt=0,this.mark(e,_,i),Ct=null,tr&&Bt.size>0&&Vt===0&&qt())}deactivate(){ct=lt=mt=ht=gt=null}flush(){var e=ft(this.previous);try{if(this.#p(),vt.size>0)for(let e of vt)vt.delete(e),e.linked&&!e.#l&&e.#p()}finally{St=0,_t=null,bt=null,xt=null,ut=e.parent,this.deactivate()}}discard(){this.#x(this.#t);for(let e of this.async_deriveds.values())e.reject(Qe);this.#w(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){this.#e.set(e,Nt?.size?Nt:null)}ondiscard(e){this.#t.set(e,Nt?.size?Nt:null)}#x(e){ki(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=ft();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{ut=t.parent}}}),e.clear()}settled(){return(this.#i??=p()).promise}static ensure(){if(ct===null){let t=ct=new e;lt===null&&!yt&&Le(()=>{t.started||t.flush()})}return ct}activate(){ct=this,gt=this,Et!==this.id&&(Et=null),mt=ht=null}get_record(e){for(var t=this.records?.get(e),n=this.folded.length;t===void 0&&n--;)t=this.folded[n].records?.get(e);return t}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=qe(),a=r.length;if(wt+=a,wt>1e5&&Ct===null&&(Ct=new Set),Ct!==null){if(Ct.has(e))return;Ct.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==Nr){var l=(c&_)===0;if(tr&&c&131072)this.is_fork||(l&&Be(s,t),Bt.add(s));else if(c&2){l&&Be(s,t);var u=s;ht?.delete(u),this.mark(u,v,n)}else if(l){var d=s;c&16&&Mt!==null&&(Be(d,t),Mt.add(d)),n===null?this.schedule(d,t):(Be(d,t),n.push(d))}}}}}schedule(e,t){if(_t=e,gt!==null&&gt!==this&&e!==Ar)this.#y(e,e.f&2097152?t:v);else{if(lt!==this&&Ar===null){if(this.prev!==null||this.next!==null||this.is_fork){this.#y(e,v);return}t=v}this.#S(e,t)}}#S(e,t){e.f&2048||Be(e,t),this.#o.push(e)}#C(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[r,i]of t)if(!(r.f&16386)){var n=!!(r.f&4194304)&&si(i)&&!si(r);if(e&&!n&&(_i(r,i),r.f&4194304))for(let e=ot;e!==null;e=e.next)e!==this&&!e.records?.has(r)&&e.async_deriveds.get(r)?.reject(Qe);yi(r)}}}#w(){if(this.linked){var e=this.prev,t=this.next;e===null?ot=t:e.next=t,t===null?st=e:t.prev=e,this.linked=!1,this.#C()}}};function Ot(e){var t=yt,n=gt===ct?null:gt;yt=!0;try{var r;for(e&&(Ot(),r=e());;){if(Re(),ct===null)return r;ct.flush()}}finally{yt=t,gt=n}}function kt(){try{Oe()}catch(e){qn(e,_t)}}var At=!1,jt=null,Mt=null,Nt=null;function Pt(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function Ft(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!ct?.is_skipped(i)&&!Pt(i)&&ii(i)){Mt=new Set;var a=Hr;if(Ci(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&pr(i),Mt?.size>0){var o=ut;t!==null&&ft(t);var s=Nt;Nt=new Map(t);try{for(let e of Mt){if(e.f&24576||ct?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)Mt.has(n)&&(Mt.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||ct?.is_skipped(n)||Ci(n)}}}finally{Nt=s,Mt?.clear(),ut=o}}if(Hr!==a&&ct!==null&&jt!==null)for(let e of jt){var c=ct.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}jt?.clear()}return Mt=null,t}function It(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function Lt(e,t){Yr(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|k:e.f&~k,e.f&2&&(e.f|=A,Ve(e))}function Rt(e){var t=mt,n=ht,r=gt;mt=ht=gt=null;try{e()}finally{mt=t,ht=n,gt=r}}function zt(e,t=!1){if(!(!t&&e.f&32&&e.f&1024)){Be(e,g);for(var n=e.first;n!==null;)zt(n,t),n=n.next}}var Bt=new Set,Vt=0;function Ht(e,t){return{f:0,v:e,reactions:null,equals:Se,rv:0,wv:0}}function R(e,t){let n=Ht(e,t);return Ir(n),n}function Ut(e,t=!1,n=!0){let r=Ht(e);return t||(r.equals=F),r}function Wt(e){Ar!==null&&(!jr||Ar.f&131072)&&qe()&&Ar.f&4325394&&(Fr===null||!Fr.has(e))&&Ne()}function z(e,t,n=!1){return Wt(e),Gt(e,t,n)}function Gt(e,t,n=!1){return Kt(e,n?Qt(t):t,xt)}function Kt(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=mt?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=Dt.ensure();(e.f&67110914)==2050&&tt(e),a.capture(e,t,r,!1,n),qe()&&Nr!==null&&Nr.f&1024&&!(Nr.f&96)&&(Br===null?Vr([e]):Br.push(e))}else Er&&pt(e);return t}function qt(){Rt(Jt)}function Jt(){for(let e of Bt){e.f&1024&&Be(e,v);let t;try{t=ii(e)}catch{t=!0}t&&Ci(e)}Bt.clear()}function Yt(e){Gt(e,e.v+1)}function Xt(e){return(mt?.get(e)??e).v}function Zt(e){return((Er&&e.wv<=Dr?ut?.reverted_values.get(e):void 0)??mt?.get(e)??e).v}function Qt(t){if(typeof t!=`object`||!t||j in t||ee in t)return t;let n=l(t);if(n!==s&&n!==c)return t;var r=new Map,i=e(t),o=R(0),u=null,d=Wr,f=e=>{if(Wr===d)return e();var t=Ar,n=Wr;Mr(null),Gr(d);var r=e();return Mr(t),Gr(n),r};i&&r.set(`length`,R(t.length,u));var p=(e,t)=>f(()=>{var e=t?.writable?t.value:ce,n=R(e,u);try{n.v=Qt(e)}catch{}return n});return new Proxy(t,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||je(),Wt(o);var i=r.get(t);return i===void 0?f(()=>{var e=R(n.value,u);return r.set(t,e),e}):Gt(i,n.value,!0),!0},deleteProperty(e,t){Wt(o);var n=r.get(t);return n===void 0&&t in e&&(n=p(t,a(e,t)),r.set(t,n)),n!==void 0&&(Gt(n,ce),Yt(o)),!0},get(e,n,i){if(n===j)return t;var o=r.get(n),s=n in e;if(o===void 0&&(!s||a(e,n)?.writable)&&(o=f(()=>R(Qt(s?e[n]:ce),u)),r.set(n,o)),o!==void 0){var c=W(o);return c===ce?void 0:c}return Reflect.get(e,n,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i!==void 0){var a=W(i);if(a===ce)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===j)return!0;var n=r.get(t),i=n===void 0&&Reflect.has(e,t);return n!==void 0||(Nr!==null||Ar!==null)&&(!i||a(e,t)?.writable)?(n===void 0&&(n=f(()=>R(i?Qt(e[t]):ce,u)),r.set(t,n)),W(n)!==ce):i},set(e,t,n,s){Wt(o);var c=r.get(t),l=t in e;if(i&&t===`length`)for(var u=n;u<Xt(c);u+=1){var d=r.get(u+``);d===void 0&&u in e&&(d=p(u+``,a(e,u)),r.set(u+``,d)),d!==void 0&&Gt(d,ce)}var m=a(e,t);if(c===void 0)(!l||m?.writable)&&(c=p(t,m),Gt(c,Qt(n)),r.set(t,c));else{l=Xt(c)!==ce;var h=f(()=>Qt(n));Gt(c,h)}if(m?.set&&m.set.call(s,n),!l){if(i&&typeof t==`string`){var g=r.get(`length`),_=Number(t);Number.isInteger(_)&&_>=Xt(g)&&Gt(g,_+1)}Yt(o)}return!0},ownKeys(e){W(o);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||Zt(t)!==ce});for(var[n,i]of r)Zt(i)!==ce&&!(n in e)&&t.push(n);return t},setPrototypeOf(){Me()}})}function $t(e){try{if(typeof e==`object`&&e&&j in e)return e[j]}catch{}return e}function en(e,t){return Object.is($t(e),$t(t))}var tn,nn=ke,rn=ke;function an(){if(tn===void 0){tn=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;nn=a(t,`firstChild`).get,rn=a(t,`nextSibling`).get,u(e)&&(e[ne]=void 0,e[te]=null,e[re]=void 0,e.__e=void 0),u(n)&&(n[ie]=void 0)}}function on(e){return document.createTextNode(e)}function sn(){return document.createTextNode(``)}function cn(){return document.createTextNode(``)}function ln(e){return nn.call(e)}function un(e){return rn.call(e)}function B(e,t){if(!N)return ln(e);var n=ln(ge);if(n===null)n=wn(ge,sn());else if(t&&bn(n)!==3){var r=sn();return Tn(n,r),_e(r),r}return t&&vn(n),_e(n),n}function dn(e,t=!1){if(!N){var n=ln(e);return yn(n)&&An(n)===``?un(n):n}if(t){if(bn(ge)!==3){var r=sn();return ge&&Tn(ge,r),_e(r),r}vn(ge)}return ge}function V(e,t=!1){if(!N)return ln(e);var n=B(e,t);return P(e),n}function H(e,t=1,n=!1){let r=N?ge:e;for(var i;t--;)i=r,r=un(r);if(!N)return r;if(n){if(bn(r)!==3){var a=sn();return r===null?i&&En(i,a):Tn(r,a),_e(a),a}vn(r)}return _e(r),r}function fn(e){e.textContent=``}function pn(){return Nt!==null&&(Nr.f&x)!==0}function mn(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function hn(){return document.createDocumentFragment()}function gn(e=``){return document.createComment(e)}function _n(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function vn(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&bn(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function yn(e){return e instanceof Comment}function bn(e){if(e!=null)return e.nodeType}function xn(e){return e.nodeName}function Sn(e){return e.lastChild}function Cn(e){return e.parentNode}function wn(e,t){return e.appendChild(t)}function Tn(e,t){e.before(t)}function En(e,t){e.after(t)}function Dn(e){e.remove()}function On(e,t){return e.removeChild(t)}function kn(e,t){e.nodeValue=t}function An(e){return e.nodeValue}function jn(e,t){e.value=t??``}function Mn(e,t){e.checked=t}function Nn(e,t){let n=e.value;e.defaultValue=t,e.value=n}function Pn(e,t){let n=e.checked;e.defaultChecked=t,e.checked=n}function Fn(e,t){return e.getAttribute(t)}function In(e,t){e.removeAttribute(t)}function Ln(e,t){return e.hasAttribute(t)}function Rn(e,t){e.innerHTML=t}function zn(e,t){return document.importNode(e,t)}function Bn(e,t,n,r){e.addEventListener(t,n,r)}function Vn(e,t,n,r){e.removeEventListener(t,n,r)}function Hn(e,t,n,r){e.style.setProperty(t,n,r)}function Un(e,t){e.style.removeProperty(t)}function Wn(e,t){e.style.cssText=t}function Gn(e,t,n){e.classList.toggle(t,n)}function Kn(e){var t=Nr;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;qn(e,t)}function qn(e,t){if(e===se)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function Jn(e){Nr===null&&(Ar===null&&De(e),I()),Er&&Ee(e)}function Yn(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function Xn(e,t){var n=Nr;n!==null&&n.f&8192&&(e|=y);var r={ctx:He,deps:null,dv:null,edges:null,nodes:null,f:e|_|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Je},i=r;if(e&4)bt===null?Dt.ensure().schedule(r,_):bt.push(r);else if(t!==null){try{Ci(r)}catch(e){throw dr(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=C))}if(i!==null&&(i.parent=n,n!==null&&Yn(i,n),Ar!==null&&Ar.f&2&&!(e&64))){var a=Ar;(a.effects??=[]).push(i)}return r}function Zn(){return Ar!==null&&!jr}function Qn(e){let t=Xn(8,null);return Be(t,g),t.teardown=e,t}function $n(e){Jn(`$effect`);var t=Nr.f;if(!Ar&&t&32&&He!==null&&!He.i){var n=He;(n.e??=[]).push(e)}else return er(e)}function er(e){return Xn(4|T,e)}var tr=!1;function nr(e){Dt.ensure();let t=Xn(64|w,e);return(e={})=>new Promise(n=>{e.outro?mr(t,()=>{dr(t),n(void 0)}):(dr(t),n(void 0))})}function rr(e){return Xn(4,e)}function ir(e,t=0){return Xn(8|t,e)}function U(e,t=[],n=[],r=[]){Ye(r,t,n,t=>{Xn(8,()=>{e(...t.map(W))})})}function ar(e,t=0){return Xn(16|t,e)}function or(e,t=0){return Xn(h|t,e)}function sr(e){return Xn(32|w,e)}function cr(e){var t=e.teardown;if(t!==null){let n=Er,r=Dr,i=ut,a=Ar;Or(!0),Mr(null);try{t.call(null)}catch(t){qn(t,e.parent)}finally{Or(n,r),dt(i),Mr(a)}}}function lr(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){var r=n.next;n.f&64?n.parent=null:dr(n,t),n=r}}function ur(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||dr(t),t=n}}function dr(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(fr(e.nodes.start,e.nodes.end),n=!0),e.f|=S,lr(e,t&&!n),Si(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();cr(e)}finally{}e.f^=S,e.f|=b;var i=e.parent;i!==null&&i.first!==null&&pr(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function fr(e,t){for(;e!==null;){var n=e===t?null:un(e);Dn(e),e=n}}function pr(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function mr(e,t,n=!0){var r=[];e.f|=256,hr(e,r,!0);var i=()=>{n&&dr(e),t&&t()},a=r.length;if(a>0){var o=ut,s=()=>{if(!--a){var e=ut;try{o&&(o.derived_cache.clear(),dt(o)),i()}finally{o&&dt(e)}}};for(var c of r)c.out(s)}else i()}function hr(e,t,n){if(!(e.f&8192)){e.f^=y;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);hr(i,t,o?n:!1)}i=a}}}function gr(e){e.f&=-257,_r(e,!0)}function _r(e,t){if(!(e.f&256)&&e.f&8192){e.f^=y,e.f&1024||Dt.ensure().schedule(e,v);for(var n=e.first;n!==null;){var r=n.next,i=!!(n.f&65536)||!!(n.f&32);_r(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function vr(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:un(n);wn(t,n),n=i}}finally{}}var yr=null;function br(e,t){if(t){let t=document.body;e.autofocus=!0,Le(()=>{document.activeElement===t&&e.focus()})}}function xr(e){N&&ln(e)!==null&&fn(e)}var Sr=!1;function Cr(){Sr||(Sr=!0,Bn(document,`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(let t of e.target.elements)t[ae]?.()})},{capture:!0}))}function wr(e){var t=Ar,n=Nr;Mr(null),Pr(null);try{return e()}finally{Mr(t),Pr(n)}}function Tr(e,t,n,r=n){e.addEventListener(t,()=>wr(n));let i=e[ae];e[ae]=i?()=>{i(),r(!0)}:()=>r(!0),Cr()}var Er=!1,Dr=0;function Or(e,t=Hr){Er=e,Dr=t}var kr={v:void 0,wv:0,e:!1,assigned:!1},Ar=null,jr=!1;function Mr(e){Ar=e}var Nr=null;function Pr(e){Nr=e}var Fr=null;function Ir(e){Ar!==null&&(Ar.f&2097152||Ar.f&2)&&(Fr??=new Set).add(e)}var Lr=null,Rr=0,zr=null,Br=null;function Vr(e){Br=e}var Hr=1,Ur=0,Wr=Ur;function Gr(e){Wr=e}var Kr=0,qr=null,Jr=0;function Yr(){Kr!==0&&(qr?.clear(),Jr++)}function Xr(){Kr=0,qr=null}function Zr(e){if(qr!==null){var t=qr.get(e);if(t&&t.entry.wv===t.wv)return t.entry}}function Qr(e,t,n){qr!==null&&n===Jr&&qr.set(e,{entry:t,wv:t.wv})}function $r(e=!1){return e||Yr(),++Hr}function ei(e){return mt===null?(nt(e),e.wv):e.f&2?rt(e).wv:(mt.get(e)??e).wv}function ti(e,t){if(e!==null){Kr!==0&&mt!==null&&(Kr+=t.length,Kr>1e5&&(qr??=new Map));for(var n=0;n<t.length;n++)if(ei(e[n])!==t[n])return!1}return!0}function ni(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(i.f&2){var a=i;if(mt===null?nt(i):a=rt(i),a.wv>t){if(a===i?i.f&67108864:!(`dv`in a))return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(ni(a.deps,t,n))return!0;n.add(a)}}else if(ei(i)>t)return!0}return!1}function ri(e){return!!(e.f&4194320)&&gt?.get_record(e)||e}function ii(e){var t=e.f;if(!(t&6144))return!1;if(t&67108864){if(ni(e.deps,e.wv))return!0}else if(t&2048)return!0;else{var n=ri(e),r=n.deps,i=n.dv;if(i===null)return!0;if(mt===null){var a=Kr!==0,o=Jr;if(a&&(Kr+=i.length,Kr>1e5&&(qr??=new Map,!(t&512)&&qr.get(e)===null)))return!1;for(var s=0,c=i.length;s<c;s++){var l=r[s];if(nt(l),l.wv!==i[s])return!0}a&&(t&514)==2&&o===Jr&&qr?.set(e,null)}else if(!ti(r,i))return!0}return t&512&&Be(e,g),!1}function ai(e,t,n){var r=e.reactions;if(r!==null&&!(Fr!==null&&Fr.has(e)))for(var i=0;i<r.length;i++){var a=r[i];if(a.f&2){var o=a;if(n??=new Set,n.has(o))continue;n.add(o),ai(o,t,n)}else t===a&&ct.schedule(t,n===void 0?_:v)}}var oi=null;function si({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function ci(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(mt===null||t.previous.size===0||e.folded.includes(t))}function li(e){return!(e&4194304)&&(e&32784)!=32784?!1:gt!==null&&gt===ct}function ui(e){var t=Lr,n=Rr,r=zr,i=Br,a=Ar,o=Fr,s=He,c=jr,l=Wr,u=e.f;Lr=null,Rr=0,zr=null,Br=null,Ar=u&96?null:e,Fr=null,Ue(e.ctx),jr=!1,Wr=++Ur;var d=oi;oi=null;try{e.f|=D;var f=(0,e.fn)();if(e.f|=x,di(e,u,f,!1),qe()&&Br!==null&&!jr&&(Lr!==null||Rr>0)&&!(e.f&6146))for(var p=0;p<Br.length;p++)ai(Br[p],e);if(a!==null&&a!==e){if(Ur++,a.deps!==null)for(let e=0;e<n;e+=1)a.deps[e].rv=Ur;if(t!==null)for(let e of t)e.rv=Ur;Br!==null&&(i===null?i=Br:i.push(...Br))}return f}catch(t){var m=t;try{m=Kn(t)}finally{di(e,u,m,m===t)}return m}finally{oi?.signal,e.f^=D,Lr=t,Rr=n,zr=r,Br=i,Ar=a,Fr=o,Ue(s),jr=c,Wr=l,oi=d}}function di(e,t,n,r){var i=e.deps,a=Rr+(Lr===null?0:Lr.length),o=e.dv;if(!(e.f&16384)){if(t&2&&Er){for(var s=0,c=0;c<a;c++){var l=c<Rr?i[c]:Lr[c-Rr];s=Math.max(s,Oi(l))}kr={v:n,wv:s,e:r,assigned:(t&A)!==0}}else if(t&2&&mt===null&&ot!==null&&ot.next!==null&&mi(e,t),Lr===null&&mt===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&fi(e,n,r)}else pi(e,t,a,n,r)}}function fi(e,t,n){var r=e.f&~A;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=$r(!0),r=n?r|k:r&~k),e.f=r,Ve(e)}function pi(e,t,r,i,a){var o=li(t);if(mt!==null&&t&2){var s=mt.get(e);s!==void 0&&s.wv!==e.wv&&(o=!0)}var c=e.deps,l=c;(Lr!==null||Rr!==c?.length)&&(l=Rr===0?Lr:c.slice(0,Rr).concat(Lr??[]));for(var u=!o&&mt===null&&e.dv!==null?e.dv:[],d=0;d<r;d++){var f=l[d];u[d]=hi(f),mt!==null&&t&2&&(u[d]!==f.wv||(f.f&1026)==2)&&(o=!0)}u.length!==r&&(u.length=r),!o&&mt!==null&&t&2&&mi(e,t);var p=o||vi(e),m=Zn()&&!!(e.f&512),h=e.edges;if(o&&h!==null){if(Lr!==null){e.edges=h=h.slice();for(f of Lr)n.call(h,f)||(h.push(f),m&&(f.reactions??=[]).push(e))}}else if(!p&&h===c){if(h!==null)for(d=Rr;d<h.length;d++)xi(e,h[d]);if(m&&Lr!==null)for(f of Lr)(f.reactions??=[]).push(e);e.edges=l}else{var g=new Set(l);if(p)for(var _=ot;_!==null;_=_.next)for(f of _.records?.get(e)?.deps??[])g.add(f);var v=p?Array.from(g):l;for(f of h??[])g.delete(f)||xi(e,f);if(m)for(f of g)(f.reactions??=[]).push(e);e.edges=v}if(o){var y=gt;(y.records??=new Map).set(e,t&2?{deps:l,dv:u,v:i,e:a,wv:gi(e,y,i,a),ac:oi}:{deps:l,dv:u,ac:oi})}else e.deps=l,e.dv=u,t&2&&(fi(e,i,a),gt?.records?.delete(e))}function mi(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=null,a=i!==null&&ct!==null&&ct.is_fork&&!i.signal.aborted,o=ot;o!==null;o=o.next)o!==gt&&!o.records?.has(e)&&(i===null||a||ci(ct,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&k)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function hi(e){if(mt===null)return e.wv;if(e.f&2){var t=ht.get(e);return t===void 0?zr?.get(e)??-1:t.wv}return(mt.get(e)??e).wv}function gi(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&8388608)&&e.equals(n))return e.wv}return $r(!0)}function _i(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|k:n.f&~k)&~A,Ve(n)}e.ac=t.ac??null,t.ac=null}function vi(e){for(var t=ot;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function yi(e){var t=e.edges,r=e.deps;if(!(t===r||vi(e))){for(var i of t)r!==null&&n.call(r,i)||xi(e,i);e.edges=r}}function bi(e,t){var r=e.reactions??=[];n.call(r,t)||r.push(t)}function xi(e,r){let i=r.reactions;if(i!==null){var a=t.call(i,e);if(a!==-1){var o=i.length-1;o===0?i=r.reactions=null:(i[a]=i[o],i.pop())}}if(i===null&&r.f&2&&(Lr===null||!n.call(Lr,r))){var s=r;s.f&512&&(s.f^=512,ht?.delete(s)),s.v!==ce&&Ve(s),it(s),Si(s)}}function Si(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)xi(e,t[n])}function Ci(e){var t=e.f;if(!(t&16384)){Be(e,g);var n=Nr;Nr=e;try{t&16777232?ur(e):lr(e),cr(e);var r=ui(e);e.teardown=typeof r==`function`?r:null,e.wv=Hr}finally{Nr=n}}}async function wi(){await Promise.resolve(),Ot()}function W(e){var t=e.f,r=!!(t&2),i=!1;yr?.add(e);var a=null;if(Ar!==null&&!jr&&!(Nr!==null&&Nr.f&16384)&&(Fr===null||!Fr.has(e))){i=r&&!(e.f&512)&&!!(Ar.f&512);var o=Ar.deps;if(Ar.f&2097152)e.rv<Ur&&(e.rv=Ur,Lr===null&&o!==null&&o[Rr]===e?Rr++:Lr===null?Lr=[e]:Lr.push(e));else{a=Ar;var s=Ar.edges;s!==null&&n.call(s,e)||(Ar.edges=s===null?[e]:[...s,e]),bi(e,Ar)}}if(Er){var c=Di(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(r){var u=e,d=(u.f&x)===0;if(i&&(u.f|=512),!(t&512)&&!d&&Kr===0){Kr=1;try{mt===null?nt(u):l=rt(u)}finally{Xr()}}else mt===null?nt(u):l=rt(u);if(l!==void 0&&!(u.f&512)&&Ar!==null&&!jr&&Ar.f&2097152){var f=(zr??=new Map).get(u);zr.set(u,f===void 0||f===l.wv?l.wv:-1)}i&&!d&&(at(u),Ei(u))}else mt!==null&&(l=mt.get(e));if(a!==null&&Ti(a,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function Ti(e,t,r){var i=ri(e),a=i.deps;i.dv===null||a!==null&&n.call(a,t)||(i.deps=a===null?[t]:[...a,t],i.dv.push(r))}function Ei(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)bi(t,e),t.f&2&&!(t.f&512)&&(at(t),Ei(t))}function Di(e){var t=e.wv>Dr?void 0:ut?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(ut??ft()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??mt?.get(n),o=a===void 0?(n.f&A)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&k)!==0,assigned:(n.f&A)!==0};for(var d=0;l&&d<u;d++){var f=Oi(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(tt(n),i=kr,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Oi(e){return(Di(e)??mt?.get(e)??e).wv}function ki(e){var t=jr;try{return jr=!0,e()}finally{jr=t}}function Ai(e){return e.endsWith(`capture`)&&e!==`gotpointercapture`&&e!==`lostpointercapture`}var ji=[`beforeinput`,`click`,`change`,`dblclick`,`contextmenu`,`focusin`,`focusout`,`input`,`keydown`,`keyup`,`mousedown`,`mousemove`,`mouseout`,`mouseover`,`mouseup`,`pointerdown`,`pointermove`,`pointerout`,`pointerover`,`pointerup`,`touchend`,`touchmove`,`touchstart`];function Mi(e){return ji.includes(e)}var Ni=`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`),Pi={formnovalidate:`formNoValidate`,ismap:`isMap`,nomodule:`noModule`,playsinline:`playsInline`,readonly:`readOnly`,defaultvalue:`defaultValue`,defaultchecked:`defaultChecked`,srcobject:`srcObject`,novalidate:`noValidate`,allowfullscreen:`allowFullscreen`,disablepictureinpicture:`disablePictureInPicture`,disableremoteplayback:`disableRemotePlayback`};function Fi(e){return e=e.toLowerCase(),Pi[e]??e}[...Ni];var Ii=[`touchstart`,`touchmove`];function Li(e){return Ii.includes(e)}var Ri=Symbol(`events`),zi=Symbol(`propagation stopped at`),Bi=new Set,Vi=new Set;function Hi(e,t,n,r={}){var i=Je!=null;function a(...e){if(i)return wr(()=>n?.apply(this,e));var a=e[0];if(r.capture||Yi.call(t,a),r.capture||a[zi]!==t)return wr(()=>n?.call(this,a))}return Bn(t,e,a,r),a}function Ui(e,t,n,r,i){var a={capture:r,passive:i},o=Hi(e,t,n,a);Je==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&Qn(()=>{Vn(t,e,o,a)})}function G(e,t,n){(t[Ri]??={})[e]=n}function Wi(e){for(var t=0;t<e.length;t++)Bi.add(e[t]);for(var n of Vi)n(e)}var Gi=new Map;function Ki(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=Li(i);for(let t of[e,document]){var o=Gi.get(t);o===void 0&&(o=new Map,Gi.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,Yi,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(r(Bi)),Vi.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=Gi.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,Yi),i.delete(r),i.size===0&&Gi.delete(t)):i.set(r,a)}Vi.delete(n)}}var qi=null,Ji=!1;function Yi(e){var t=this,n=e.cancelBubble;if(!(n&&e[zi]===t)){n||delete e[zi];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;qi=e,Ji||(Ji=!0,setTimeout(()=>{Ji=!1,qi=null}));var c=0,l=qi===e&&e[Ri];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[Ri]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if(s=o[c]||e.target,s!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=Ar,p=Nr;Mr(null),Pr(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[Ri]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[zi]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[Ri]=t,delete e.currentTarget,Mr(f),Pr(p)}}}}var Xi=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Zi(e){return Xi?.createHTML(e)??e}function Qi(e){var t=mn(`template`);return Rn(t,Zi(e.replaceAll(`<!>`,`<!---->`))),t.content}function $i(e,t){var n=Nr;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function K(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(N)return $i(ge,null),ge;r===void 0&&(r=Qi(i?e:`<!>`+e),n||(r=ln(r)));var t=zn(r,!0);return n?$i(ln(t),Sn(t)):$i(t,t),t}}function ea(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(N)return $i(ge,null),ge;if(!o){var e=ln(Qi(a));if(i)for(o=hn();ln(e);)wn(o,ln(e));else o=ln(e)}var t=zn(o,!0);return i?$i(ln(t),Sn(t)):$i(t,t),t}}function ta(e,t){return ea(e,t,`svg`)}function na(e=``){if(!N){var t=on(e+``);return $i(t,t),t}var n=ge;return bn(n)===3?vn(n):(Tn(n,n=sn()),_e(n)),$i(n,n),n}function ra(){if(N)return $i(ge,null),ge;var e=hn(),t=gn(``),n=cn();return wn(e,t),wn(e,n),$i(t,n),e}function q(e,t){if(N){var n=Nr;n.f&32768&&n.nodes.end!==null||(n.nodes.end=ge),ve()}else e!==null&&Tn(e,t)}var ia=C|w,aa=class{parent;is_pending=!1;transform_error;#e;#t=N?ge:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=Nr;t.b=this,t.f|=128,n(e)},this.parent=Nr.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=ar(()=>{if(N){let e=xe(this.#t);if(ve(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},ia),N&&(this.#e=ge)}#u(){var e=N;try{this.#a=sr(()=>this.#r(this.#e))}catch(t){e&&he(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);Le(r),t&&(this.#s=sr(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?me():(t=!0,n&&Pe(),this.#s!==null&&mr(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){qn(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(b|S))!==0}#m(){try{this.local_pending_count=0,this.#a=sr(()=>{this.#r(this.#e)}),Dt.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=Nr,n=Ar,r=He;Pr(this.#i),Mr(this.#i),Ue(this.#i.ctx);try{return Dt.ensure(),e()}finally{Pr(t),Mr(n),Ue(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&mr(this.#o,()=>{this.#o=null}),this.#c)try{Tn(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)Be(t,_),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function J(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ie]??=An(e))&&(e[ie]=n,kn(e,`${n}`))}function oa(e,t){return sa(e,t)}function sa(e,t){return ca(e,t)}function ca(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=nr(()=>{var o=n??wn(t,cn());new aa(o,{pending:()=>{}},t=>{We({});var n=He;if(a&&(n.c=a),i&&(r.$$events=i),N&&$i(t,null),l=e(t,r)||Ke(),N&&(Nr.nodes.end=ge,ge===null||bn(ge)!==8||An(ge)!==`]`))throw fe(),se;Ge()},s);var u=c?null:Ki(t);return()=>{if(u?.(),o!==n){var e=Cn(o);e&&On(e,o)}}});return la.set(l,u),l}var la=new WeakMap,ua=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=Je}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)gr(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(gr(r.effect),this.#t.set(t,r.effect),this.#n.delete(t),Dn(Sn(r.fragment)),Tn(this.anchor,r.fragment),n=r.effect,n.f&=~E)}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=hn();vr(r,t),wn(t,cn()),this.#n.set(e,{effect:r,fragment:t})}else dr(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),mr(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(dr(n.effect),this.#n.delete(e))};ensure(e,t){var n=ct,r=pn();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=hn(),a=cn();wn(i,a);var o=sr(()=>t(a));o.f|=E,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,sr(()=>t(this.anchor)))}if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else N&&(this.anchor=ge),this.#o(n)}};function Y(e,t,n=!1){var r;N&&(r=ge,ve());var i=new ua(e),a=n?C:0;function o(e,t){if(N){var n=xe(r);if(e!==parseInt(n.substring(1))){var a=be();_e(a),i.anchor=a,he(!1),i.ensure(e,t),he(!0);return}}i.ensure(e,t)}ar(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}var da=Symbol(`NaN`);function fa(e,t,n){N&&ve();var r=new ua(e),i=!qe();ar(()=>{var e=t();e!==e&&(e=da),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}function pa(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=pa(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function ma(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=pa(e))&&(r&&(r+=` `),r+=t);return r}function ha(e){return typeof e==`object`?ma(e):e??``}var ga=[...` 	
\r\f\xA0\v﻿`];function _a(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||ga.includes(r[o-1]))&&(s===r.length||ga.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function va(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function ya(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function ba(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(ya)),i&&c.push(...Object.keys(i).map(ya));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=ya(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=va(r)),i&&(n+=va(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function xa(e,t){return t}function Sa(e,t,n){for(var i=[],a=t.length,o,s=0;s<a;s++){let n=t[s];mr(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;wa(e,r(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else i.push(n)},!1)}if(i.length===a){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=Cn(l);fn(u),wn(u,l),e.items.clear()}wa(e,t,!c)}else{o={pending:new Set(t),done:new Set(i)};for(let e of i)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function Ca(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function wa(e,t,n=!0){for(var r=e.pending.size>0?Ca(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=E,vr(a,hn()),a!==e.effect.last&&(Pa(e,a.prev,a.next),Pa(e,e.effect.last,a),Pa(e,a,null))):dr(t[i],n)}}function Ta(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var Ea=new WeakMap,Da={};function Oa(){var e=Ea.get(Je??Da);if(e)return e;var t=cn();return Ea.set(Je??Da,t),t}function ka(t,n,i,a,o,s=null){var c=t,l=new Map;if(n&4){var u=t;c=N?_e(ln(u)):wn(u,cn())}N&&ve();var d=null,f=$e(()=>{var t=i();return e(t)?t:t==null?[]:r(t)}),p=new Map,m=!0;function h(e){if(!(v.effect.f&16384)){try{v.pending.delete(e);var t=W(f);v.fallback=d,ja(v,t,c,n,a),d!==null&&(t.length===0?d.f&33554432?(d.f^=E,Na(d,null,c)):gr(d):mr(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&33554432))break;e??=Ca(v),!e.has(t)&&!Ta(v,t)&&dr(t)}t=n}}var v={effect:ar(()=>{var e=W(f),t=e.length;let r=!1;N&&xe(c)===`[!`!=(t===0)&&(c=be(),_e(c),he(!1),r=!0);for(var u=new Set,_=ct,v=pn(),y=0;y<t;y+=1){N&&bn(ge)===8&&An(ge)===`]`&&(c=ge,r=!0,he(!1));var b=e[y],x=a(b,y),S=m?null:l.get(x);S?(S.v&&Kt(S.v,b),S.i&&Kt(S.i,y),v&&_.unskip_effect(S.e)):(S=Ma(l,m?c:Oa(),b,x,y,o,n,i),m||(S.e.f|=E,v&&_.unskip_new_effect(S.e)),l.set(x,S)),u.add(x)}if(t===0&&s&&!d&&(m?d=sr(()=>s(c)):(d=sr(()=>s(Oa())),d.f|=E,v&&_.unskip_new_effect(d))),v&&d!==null&&(t===0?_.unskip_effect(d):_.skip_effect(d)),t>u.size&&Te(``,``,``),N&&t>0&&_e(be()),!m){if(p.set(_,u),v){for(let[e,t]of l)u.has(e)||_.skip_effect(t.e);_.oncommit(h),_.ondiscard(g)}else h(_)}r&&he(!0),W(f)}),flags:n,items:l,pending:p,outrogroups:null,fallback:d};m=!1,N&&(c=ge)}function Aa(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function ja(e,t,n,i,a){var o=!!(i&8),s=t.length,c=e.items,l=Aa(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=a(h,v),_=c.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=a(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(gr(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432){if(_.f^=E,_===l)Na(_,null,n);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),Pa(e,d,_),Pa(e,_,y),Na(_,y,n),d=_,p=[],m=[],l=Aa(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],C=p[p.length-1];for(x=0;x<p.length;x+=1)Na(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);Pa(e,S.prev,C.next),Pa(e,d,S),Pa(e,C,b),l=b,d=C,--v,p=[],m=[]}else u.delete(_),Na(_,l,n),Pa(e,_.prev,_.next),Pa(e,_,d===null?e.effect.first:d.next),Pa(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=Aa(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=Aa(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(wa(e,r(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var w=[];if(u!==void 0)for(_ of u)_.f&8192||w.push(_);for(;l!==null;)!(l.f&8192)&&l!==e.fallback&&w.push(l),l=Aa(l.next);var T=w.length;if(T>0){var D=i&4&&s===0?n:null;if(o){for(v=0;v<T;v+=1){var O=w[v].nodes?.a;O?.measure(),O?.capture_size()}for(v=0;v<T;v+=1)w[v].nodes?.a?.set_position();for(v=0;v<T;v+=1)w[v].nodes?.a?.set_transform()}Sa(e,w,D)}}o&&Le(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function Ma(e,t,n,r,i,a,o,s){var c=o&1?o&16?Ht(n):Ut(n,!1,!1):null,l=o&2?Ht(i):null;return{v:c,i:l,e:sr(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function Na(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=un(r);if(Tn(a,r),r===i)return;r=o}}function Pa(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function Fa(e,t,n=!1,r=!1,i=!1,a=!1,o){var s=e,c=``;if(n){var l=e;N&&(s=_e(ln(l)))}U(()=>{var e=Nr;if(c===(c=t()??``))N&&ve();else if(n&&!N)e.nodes=null,Rn(l,c),c!==``&&$i(ln(l),Sn(l));else if(e.nodes!==null&&(fr(e.nodes.start,e.nodes.end),e.nodes=null),c!==``){if(N){An(ge);for(var a=ve(),o=a;a!==null&&(bn(a)!==8||An(a)!==``);)o=a,a=un(a);if(a===null)throw fe(),se;$i(ge,o),s=_e(a)}else{var u=mn(r?`svg`:i?`math`:`template`,r?le:i?ue:void 0);Rn(u,c);var d=r||i?u:u.content;if($i(ln(d),Sn(d)),r||i)for(;ln(d);)Tn(s,ln(d));else Tn(s,d)}}})}function Ia(e,t,...n){var r=new ua(e);ar(()=>{let e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},C)}function La(e,t){var n=void 0,r;or(()=>{n!==(n=t())&&(r&&=(dr(r),null),n&&(r=sr(()=>{rr(()=>n(e))})))})}function Ra(e,t,n,r,i,a){var o=e[ne];if(N||o!==n||o===void 0){var s=_a(n,r,a);N&&s===Fn(e,`class`)||(s==null?In(e,`class`):t?e.className=s:_n(e,`class`,s)),e[ne]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&Gn(e,c,l)}return a}function za(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?Un(e,i):Hn(e,i,a,r))}}function Ba(e,t,n,r){var i=e[re];if(N||i!==t){var a=ba(t,r);N&&a===Fn(e,`style`)||(a==null?In(e,`style`):Wn(e,a)),e[re]=t}else r&&(Array.isArray(r)?(za(e,n?.[0],r[0]),za(e,n?.[1],r[1],`important`)):za(e,n,r));return r}function Va(e,t){t?Ln(e,`selected`)||_n(e,`selected`,``):In(e,`selected`)}function Ha(e,t){var n=!(`__defaultValue`in e);(n||e.__defaultValue!==t)&&(e.__defaultValue=t,Ua(e,!n||`__value`in e))}function Ua(t,n){var r=t.__defaultValue,i=t.multiple,a=i?r??[]:null;if(!i||e(a)){var o=t.selectedIndex,s=n&&i?new Set(t.selectedOptions):null;for(var c of t.options){var l=qa(c);Va(c,i?a.includes(l):en(l,r))}if(n){if(s!==null)for(c of t.options){var u=s.has(c);c.selected!==u&&(c.selected=u)}else t.selectedIndex!==o&&(t.selectedIndex=o)}}}function Wa(t,n,r=!1){if(t.multiple){if(n==null)return;if(!e(n))return pe();for(var i of t.options)i.selected=n.includes(qa(i))}else{for(i of t.options)if(en(qa(i),n)){i.selected=!0;return}r&&n===void 0||(t.selectedIndex=-1)}}function Ga(e){var t=new MutationObserver(t=>{t.every(Ja)||(`__defaultValue`in e&&Ua(e,!1),`__value`in e&&Wa(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),Qn(()=>{t.disconnect()})}function Ka(e,t,n=t){var r=new WeakSet,i=!0;Tr(e,`change`,t=>{var i=t?`[selected]`:`:checked`,a;if(e.multiple)a=[].map.call(e.querySelectorAll(i),qa);else{var o=e.querySelector(i)??e.querySelector(`option:not([disabled])`);a=o&&qa(o)}n(a),e.__value=a,ct!==null&&r.add(ct)}),rr(()=>{var a=t();if(!(e===document.activeElement&&r.has(gt))){if(Wa(e,a,i),i&&a===void 0){var o=e.querySelector(`:checked`);o!==null&&(a=qa(o),n(a))}e.__value=a,i=!1}})}function qa(e){return`__value`in e?e.__value:e.value}function Ja(e){if(e.target.closest(`selectedcontent`)!==null)return!0;if(e.type===`childList`){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(e=>e.nodeName===`SELECTEDCONTENT`)}return!1}var Ya=Symbol(`class`),Xa=Symbol(`style`),Za=Symbol(`is custom element`),Qa=Symbol(`is html`),$a=oe?`link`:`LINK`,eo=oe?`input`:`INPUT`,to=oe?`option`:`OPTION`,no=oe?`select`:`SELECT`;function ro(e){if(N){var t=!1,n=()=>{if(!t){if(t=!0,Ln(e,`value`)){var n=e.value;X(e,`value`,null),e.value=n}if(Ln(e,`checked`)){var r=e.checked;X(e,`checked`,null),e.checked=r}}};e[ae]=n,Le(n),Cr()}}function io(e,t){var n=so(e);n.value===(n.value=t??void 0)||Je==null&&typeof t==`string`&&e.value===t||jn(e,t)}function X(e,t,n,r){var i=so(e);if(!(N&&(i[t]=Fn(e,t),t===`src`||t===`srcset`||t===`href`&&xn(e)===$a))){var a=i[t];a!==(i[t]=n)&&(n==null?In(e,t):typeof n!=`string`&&lo(e).has(t)?e[t]=n:(!N||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&_n(e,t,n))}}function ao(e,t,n,r,i=!1,a=!1){N&&i&&xn(e)===eo&&(`defaultValue`in n||`defaultChecked`in n||ro(e));var o=so(e),s=o[Za],c=!o[Qa];let l=N&&s;l&&he(!1);var u=t||{},d=xn(e)===to,f=xn(e)===no;try{for(var p in t)!(p in n)&&p[0]+p[1]!==`$$`&&(n[p]=null);n.class?n.class=ha(n.class):(r||n[Ya])&&(n.class=null),n[Xa]&&(n.style??=null);var m=lo(e);if(Je==null&&xn(e)===eo&&`type`in n&&(`value`in n||`__value`in n)){var h=n.type;(h!==u.type||h===void 0&&e.hasAttribute(`type`))&&(u.type=h,X(e,`type`,h,a))}for(let i in n){let l=n[i];if(d&&i===`value`&&l==null)e.value=e.__value=``,u[i]=l;else if(i===`class`)Ra(e,Je==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`,l,r,t?.[Ya],n[Ya]),u[i]=l,u[Ya]=n[Ya];else if(i===`style`)Ba(e,l,t?.[Xa],n[Xa]),u[i]=l,u[Xa]=n[Xa];else{var g=u[i];if(l!==g||l===void 0&&Ln(e,i)){u[i]=l;var _=i[0]+i[1];if(_!==`$$`&&!(_!==`on`&&i.length>2&&_.toLowerCase()===`on`)){if(_===`on`){let t={},n=`$$`+i,r=i.slice(2);var v=Je==null&&Mi(r);if(Ai(r)&&(r=r.slice(0,-7),t.capture=!0),!v&&g){if(l!=null)continue;Vn(e,r,u[n],t),u[n]=null}if(v)G(r,e,l),Wi([r]);else if(l!=null){function a(...e){u[i].apply(this,e)}u[n]=Hi(r,e,a,t)}}else if(i===`style`)X(e,i,l);else if(i===`autofocus`)Je==null?br(e,!!l):l?_n(e,i,l):In(e,i);else if(!s&&(i===`__value`||i===`value`&&l!=null))e.__value=l,(g==null||Je!=null||typeof l!=`string`||e.value!==l)&&jn(e,l);else if(i===`selected`&&d)Va(e,l);else{var y=i;c||(y=Fi(y));var b=y===`defaultValue`||y===`defaultChecked`;if(f&&y===`defaultValue`)continue;if(l==null&&!s&&!b){if(o[i]=null,(y===`value`||y===`checked`)&&Je==null){let n=e,r=t===void 0;if(y===`value`){let e=n.defaultValue;In(n,y),Nn(n,e),jn(n,n.__value=r?e:null)}else{let e=n.defaultChecked;In(n,y),Pn(n,e),Mn(n,r?e:!1)}}else In(e,i),y===`value`&&(e.__value=null)}else b&&Je!=null?(y===`defaultValue`?Nn(e,l):Pn(e,l),y in o&&(o[y]=ce)):b||(s||typeof l!=`string`)&&m.has(y)?(e[y]=l,y in o&&(o[y]=ce)):(Je!=null||typeof l!=`function`)&&X(e,y,l,a)}}}}}}finally{l&&he(!0)}return u}function oo(e,t,n=[],r=[],i=[],a,o=!1,s=!1){Ye(i,n,r,n=>{var r=void 0,i={},c=xn(e)===no,l=!1;if(or(()=>{var u=t(...n.map(W)),d=ao(e,r,u,a,o,s);if(l&&c){var f=e;`defaultValue`in u&&Ha(f,u.defaultValue),`value`in u&&Wa(f,u.value)}for(let e of Object.getOwnPropertySymbols(i))u[e]||dr(i[e]);for(let t of Object.getOwnPropertySymbols(u)){var p=u[t];t.description!==`@attach`||r&&p===r[t]||(i[t]&&dr(i[t]),i[t]=sr(()=>La(e,()=>p))),d[t]=p}r=d}),c){var u=e;rr(()=>{var e=r;`defaultValue`in e&&Ha(u,e.defaultValue),Wa(u,e.value,!0),Ga(u)})}l=!0})}function so(e){return e[te]??={[Za]:xn(e).includes(`-`),[Qa]:Je==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var co=new Map;function lo(e){var t=Fn(e,`is`),n=t||xn(e),r=co.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||co.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}function uo(e,t,n=t){var r=new WeakSet;Tr(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=po(e)?mo(a):a,n(a),ct!==null&&r.add(ct),await wi(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(N&&e.defaultValue!==e.value||ki(t)==null&&e.value)&&(n(po(e)?mo(e.value):e.value),ct!==null&&r.add(ct)),ir(()=>{var n=t();e===document.activeElement&&r.has(gt)||po(e)&&n===mo(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function fo(e,t,n=t){Tr(e,`change`,t=>{n(t?e.defaultChecked:e.checked)}),(N&&e.defaultChecked!==e.checked||ki(t)==null)&&n(e.checked),ir(()=>{e.checked=!!t()})}function po(e){var t=e.type;return t===`number`||t===`range`}function mo(e){return e===``?null:+e}function ho(e,t){return e===t||e?.[j]===t}function go(e=Ke(),t,n,r){var i=He.r,a=Nr;return rr(()=>{var o,s;return ir(()=>{o=s,s=r?.()||[],ki(()=>{ho(n(...s),e)||(t(e,...s),o&&ho(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&ho(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}var _o=!1;function vo(e){var t=_o;try{return _o=!1,[e(),_o]}finally{_o=t}}function yo(e,t,n,r){var i=!0,o=!!(n&8),s=!!(n&16),c=r,l=!0,u=void 0,d=()=>s&&i?(u??=Ze(r),W(u)):(l&&(l=!1,c=s?ki(r):r),c);let f;if(o){var p=j in e||M in e;f=a(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;o?[m,h]=vo(()=>e[t]):m=e[t],m===void 0&&r!==void 0&&(m=d(),f&&(i&&Ae(t),f(m)));var g=i?()=>{var n=e[t];return n===void 0?d():(l=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(i&&!(n&4))return g;if(f){var _=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||_||h)&&f(t?g():e),e):g()})}var v=!1,y=(n&1?Ze:$e)(()=>(v=!1,g()));o&&W(y);var b=Nr;return(function(e,t){if(arguments.length>0){let n=t?W(y):i&&o?Qt(e):e;return z(y,n),v=!0,c!==void 0&&(c=n),e}return Er&&v||b.f&16384?y.v:W(y)})}function bo(e){He===null&&we(`onMount`),$n(()=>{let t=ki(e);if(typeof t==`function`)return t})}function xo(e){He===null&&we(`onDestroy`),bo(()=>()=>ki(e))}an(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var So=K(`<button type="button" class="x svelte-1oku945" aria-label="Eingabe löschen">✕</button>`),Co=K(`<b> </b>`),wo=K(`<li role="option"><button type="button"><span class="art svelte-1oku945"> </span> <span class="text svelte-1oku945"></span> <span class="menge svelte-1oku945"> </span></button></li>`),To=K(`<ul class="vorschlaege svelte-1oku945" role="listbox"></ul>`),Eo=K(`<div class="such svelte-1oku945"><form class="svelte-1oku945"><span class="lupe svelte-1oku945" aria-hidden="true">⌕</span> <input placeholder="Gerät suchen – oder Barcode scannen …" autocomplete="off" spellcheck="false" aria-label="Suche" class="svelte-1oku945"/> <!> <button type="submit" class="los svelte-1oku945">Suchen</button></form> <!></div>`);function Do(e,t){We(t,!0);let n=yo(t,`wert`,3,``),r=R(``),i=R(Qt([])),a=R(-1),o=R(!1),s,c,l=0;$n(()=>{z(r,n(),!0)});function u(){clearTimeout(c),c=setTimeout(d,120)}async function d(){let e=W(r).trim(),t=++l;if(!e){z(i,[],!0),z(o,!1);return}let n=await fetch(`/api/vorschlaege?q=${encodeURIComponent(e)}`);t===l&&(z(i,await n.json(),!0),z(a,-1),z(o,W(i).length>0))}function f(e=W(r)){z(r,e,!0),z(o,!1),clearTimeout(c),t.onsuche(e),s?.blur()}function p(e){e.key===`ArrowDown`&&W(o)?(e.preventDefault(),z(a,(W(a)+1)%W(i).length)):e.key===`ArrowUp`&&W(o)?(e.preventDefault(),z(a,W(a)<=0?W(i).length-1:W(a)-1,!0)):e.key===`Enter`?(e.preventDefault(),f(W(a)>=0&&W(o)?W(i)[W(a)].text:W(r))):e.key===`Escape`&&z(o,!1)}function m(e){let t=W(r).trim(),n=e.toLowerCase().indexOf(t.toLowerCase());return!t||n<0?[{t:e,fett:!1}]:[{t:e.slice(0,n),fett:!1},{t:e.slice(n,n+t.length),fett:!0},{t:e.slice(n+t.length),fett:!1}]}var h=Eo(),g=B(h),_=H(B(g),2);ro(_),go(_,e=>s=e,()=>s);var v=H(_,2),y=e=>{var n=So();G(`click`,n,()=>{z(r,``),z(i,[],!0),t.onsuche(``),s.focus()}),q(e,n)};Y(v,e=>{W(r)&&e(y)}),ye(2),P(g);var b=H(g,2),x=e=>{var t=To();ka(t,23,()=>W(i),e=>e.typ+e.text,(e,t,n)=>{var r=wo(),i=B(r);let o;var s=B(i),c=V(s,!0),l=H(s,2);ka(l,21,()=>m(W(t).text),xa,(e,t)=>{var n=ra(),r=dn(n),i=e=>{var n=Co(),r=V(n,!0);U(()=>J(r,W(t).t)),q(e,n)},a=e=>{var n=na();U(()=>J(n,W(t).t)),q(e,n)};Y(r,e=>{W(t).fett?e(i):e(a,-1)}),q(e,n)}),P(l);var u=V(H(l,2));P(i),P(r),U(()=>{X(r,`aria-selected`,W(n)===W(a)),o=Ra(i,1,`svelte-1oku945`,null,o,{aktiv:W(n)===W(a)}),J(c,W(t).typ===`konzern`?`Konzern`:`Gerät`),J(u,`${W(t).stueck??``} Stk.`)}),G(`mousedown`,i,e=>e.preventDefault()),G(`click`,i,()=>f(W(t).text)),Ui(`mouseenter`,i,()=>z(a,W(n),!0)),q(e,r)}),P(t),q(e,t)};Y(b,e=>{W(o)&&e(x)}),P(h),Ui(`submit`,g,e=>{e.preventDefault(),f()}),G(`input`,_,u),G(`keydown`,_,p),Ui(`focus`,_,()=>z(o,W(i).length>0&&!!W(r),!0)),Ui(`blur`,_,()=>setTimeout(()=>z(o,!1),150)),uo(_,()=>W(r),e=>z(r,e)),q(e,h),Ge()}Wi([`input`,`keydown`,`click`,`mousedown`]);var Oo=(e,t,n,r,i=``)=>({id:e,name:t,gruppe:n,svg:r,stichworte:i}),ko=[`Kasse`,`Netzwerk & IT`,`Strom & Kabel`,`Büro & Medien`,`Kleinteile`],Ao=[Oo(`kassen-pc`,`Kassen-PC`,`Kasse`,`<rect x="10" y="8" width="16" height="32" rx="2"/><path d="M14 14h8M14 19h8"/><circle cx="18" cy="33" r="2"/><rect x="30" y="20" width="10" height="20" rx="1.5"/><path d="M33 26h4"/>`,`beetle pos computer`),Oo(`aio`,`All-in-one-Kasse`,`Kasse`,`<rect x="7" y="7" width="34" height="24" rx="2"/><path d="M11 27h26" opacity=".4"/><path d="M24 31v6M14 41h20"/><path d="M28 18l4 4" />`,`touch pos-pc`),Oo(`monitor`,`Bildschirm`,`Kasse`,`<rect x="5" y="8" width="38" height="25" rx="2"/><path d="M24 33v6M15 41h18"/>`,`display touchscreen`),Oo(`touchscreen`,`Touchscreen`,`Kasse`,`<rect x="5" y="8" width="38" height="25" rx="2"/><path d="M24 33v6M15 41h18"/><path d="M26 29v-9a2 2 0 0 1 4 0v5l3 1v4" />`,`touch`),Oo(`kundendisplay`,`Kundendisplay`,`Kasse`,`<rect x="9" y="8" width="30" height="14" rx="2"/><path d="M14 15h20"/><path d="M24 22v14M16 40h16"/>`,`customer display`),Oo(`sco`,`Selbstbedienungskasse`,`Kasse`,`<rect x="12" y="4" width="18" height="13" rx="1.5"/><path d="M21 17v4"/><path d="M8 21h30l-3 10H11z"/><path d="M13 31v12M33 31v12M10 43h26"/><path d="M38 24h4"/>`,`sco self checkout`),Oo(`bondrucker`,`Bondrucker`,`Kasse`,`<path d="M9 22h30v18H9z"/><path d="M15 22V12h18v10"/><path d="M17 12V5h14v7" opacity=".5"/><path d="M14 30h20"/><circle cx="34" cy="35" r="1.5"/>`,`drucker kassendrucker epson tm`),Oo(`etikettendrucker`,`Etikettendrucker`,`Kasse`,`<rect x="8" y="14" width="32" height="22" rx="3"/><path d="M14 36v6h20v-6"/><path d="M18 39h12"/><circle cx="24" cy="25" r="5"/>`,`label`),Oo(`kassenschublade`,`Kassenschublade`,`Kasse`,`<path d="M6 18h36v20H6z"/><path d="M6 26h36"/><path d="M20 31h8"/><path d="M10 18l4-6h20l4 6"/>`,`geldlade cash drawer`),Oo(`geldwaage`,`Geldwaage`,`Kasse`,`<path d="M10 32h28l-3 8H13z"/><path d="M14 32c0-6 4-10 10-10s10 4 10 10"/><circle cx="20" cy="16" r="4"/><circle cx="29" cy="14" r="4"/>`,`münzen`),Oo(`ec-terminal`,`Kartenterminal`,`Kasse`,`<rect x="13" y="4" width="22" height="40" rx="3"/><rect x="17" y="9" width="14" height="9" rx="1"/><path d="M18 24h2M23 24h2M28 24h2M18 29h2M23 29h2M28 29h2M18 34h2M23 34h2M28 34h2"/>`,`ec zahlung pinpad ccv ingenico verifone`),Oo(`kartenleser`,`Kartenleser / RFID`,`Kasse`,`<rect x="6" y="14" width="26" height="18" rx="3"/><path d="M6 20h26"/><path d="M36 16a10 10 0 0 1 0 14M40 12a16 16 0 0 1 0 22"/>`,`nfc rfid legic`),Oo(`scanner`,`Kassenscanner`,`Kasse`,`<path d="M6 26h36v12H6z"/><path d="M12 26V12h24v14"/><path d="M16 18h16" stroke-dasharray="2 2"/><path d="M10 32h28" opacity=".4"/>`,`magellan einbauscanner`),Oo(`handscanner`,`Handscanner`,`Kasse`,`<path d="M14 6h20l2 12-8 4-2 20h-8l2-20-6-4z"/><path d="M20 10h8" opacity=".5"/>`,`gryphon barcode`),Oo(`ladeschale`,`Ladeschale`,`Kasse`,`<path d="M10 32h28v8H10z"/><path d="M16 32V18h16v14"/><path d="M22 23l4 0-3 5h4" />`,`cradle dock`),Oo(`waage`,`Waage`,`Kasse`,`<path d="M6 34h36v6H6z"/><path d="M10 28h28v6"/><rect x="18" y="12" width="12" height="8" rx="1"/><path d="M24 20v8"/>`,`scale ariva mettler bizerba`),Oo(`pruefgewicht`,`Prüfgewicht`,`Kasse`,`<path d="M14 18h20l5 22H9z"/><circle cx="24" cy="12" r="5"/><path d="M19 32h10"/>`,`eichung gewicht kg`),Oo(`ampel`,`Kassenampel / LED`,`Kasse`,`<rect x="17" y="4" width="14" height="30" rx="7"/><circle cx="24" cy="12" r="3"/><circle cx="24" cy="20" r="3"/><circle cx="24" cy="28" r="3" opacity=".5"/><path d="M24 34v10"/>`,`licht led`),Oo(`tastatur`,`Tastatur`,`Kasse`,`<rect x="4" y="15" width="40" height="18" rx="2"/><path d="M9 21h2M14 21h2M19 21h2M24 21h2M29 21h2M34 21h4M9 27h4M16 27h16M35 27h3"/>`,`keyboard`),Oo(`maus`,`Maus`,`Kasse`,`<rect x="15" y="8" width="18" height="32" rx="9"/><path d="M24 8v10M15 18h18"/>`,`mouse`),Oo(`netzwerkkabel`,`Netzwerkkabel`,`Netzwerk & IT`,`<path d="M16 6h16v14l-3 4H19l-3-4z"/><path d="M20 10v4M24 10v4M28 10v4"/><path d="M24 24v6c0 6-12 4-12 10v4"/>`,`patchkabel lan rj45 cat`),Oo(`switch`,`Switch`,`Netzwerk & IT`,`<rect x="4" y="16" width="40" height="16" rx="2"/><path d="M9 22h4v4H9zM16 22h4v4h-4zM23 22h4v4h-4zM30 22h4v4h-4z"/><circle cx="39" cy="24" r="1.5"/>`,`netzwerk huawei`),Oo(`router`,`Router`,`Netzwerk & IT`,`<rect x="6" y="24" width="36" height="12" rx="2"/><path d="M14 24l-3-12M34 24l3-12"/><circle cx="14" cy="30" r="1.5"/><circle cx="20" cy="30" r="1.5"/><path d="M28 30h8"/>`,`cisco`),Oo(`firewall`,`Firewall`,`Netzwerk & IT`,`<path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z"/><path d="M9 20h30M9 29h29M18 11v9M30 11v9M24 20v9M16 29v9M32 29v8"/>`,`fortigate barracuda sicherheit`),Oo(`accesspoint`,`WLAN-Access-Point`,`Netzwerk & IT`,`<ellipse cx="24" cy="34" rx="15" ry="6"/><path d="M16 22a11 11 0 0 1 16 0M12 17a17 17 0 0 1 24 0"/><circle cx="24" cy="26" r="1.5"/>`,`wlan wifi ap`),Oo(`glasfaser`,`Glasfaser`,`Netzwerk & IT`,`<path d="M6 30c8 0 8-12 18-12s10 12 18 12"/><path d="M6 36c8 0 8-12 18-12s10 12 18 12" opacity=".5"/><circle cx="6" cy="30" r="2"/><circle cx="42" cy="30" r="2"/>`,`lwl ftth`),Oo(`telefon`,`Telefon / TAE`,`Netzwerk & IT`,`<path d="M13 8c-4 0-6 4-5 8 3 11 10 19 21 23 4 1 8-1 8-5l-6-5-4 3c-4-2-8-6-10-10l3-4z"/>`,`tae rj11 repeater`),Oo(`server`,`Server`,`Netzwerk & IT`,`<rect x="10" y="6" width="28" height="10" rx="1.5"/><rect x="10" y="19" width="28" height="10" rx="1.5"/><rect x="10" y="32" width="28" height="10" rx="1.5"/><path d="M15 11h2M15 24h2M15 37h2M28 11h6M28 24h6M28 37h6"/>`,`pyramid storeserver bo-pc`),Oo(`thin-client`,`Thin Client / Mini-PC`,`Netzwerk & IT`,`<rect x="16" y="6" width="16" height="34" rx="2"/><path d="M20 12h8"/><circle cx="24" cy="33" r="2"/><path d="M12 42h24"/>`,`hp t630 mini pc`),Oo(`festplatte`,`Festplatte / SSD`,`Netzwerk & IT`,`<rect x="9" y="8" width="30" height="32" rx="2"/><circle cx="24" cy="21" r="7"/><circle cx="24" cy="21" r="1.5"/><path d="M14 35h6"/>`,`hdd ssd`),Oo(`hub`,`USB-Hub`,`Netzwerk & IT`,`<rect x="8" y="18" width="32" height="12" rx="3"/><path d="M13 24h4M21 24h4M29 24h4"/><path d="M40 24h4"/>`,`usb hub`),Oo(`kvm`,`KVM-Switch`,`Netzwerk & IT`,`<rect x="6" y="20" width="36" height="12" rx="2"/><path d="M12 26h3M18 26h3M24 26h3M30 26h3"/><path d="M12 20v-6h8M36 20v-6h-8"/>`,`kvm`),Oo(`netzteil`,`Netzteil`,`Strom & Kabel`,`<rect x="8" y="16" width="22" height="16" rx="3"/><path d="M14 24l4-4v8l4-4"/><path d="M30 24h6c4 0 6 3 6 6v8"/>`,`power supply`),Oo(`stromkabel`,`Stromkabel`,`Strom & Kabel`,`<path d="M14 6v8M22 6v8"/><path d="M10 14h16v8a8 8 0 0 1-16 0z"/><path d="M18 30v4c0 6 8 6 8 0s8-6 8 0v8"/>`,`netzkabel kaltgeräte`),Oo(`kabel`,`Kabel`,`Strom & Kabel`,`<ellipse cx="24" cy="24" rx="16" ry="9"/><ellipse cx="24" cy="24" rx="10" ry="5"/><path d="M40 24v10h4"/>`,`kabel rolle`),Oo(`usbkabel`,`USB-Kabel`,`Strom & Kabel`,`<rect x="18" y="4" width="12" height="12" rx="1"/><path d="M21 8h2M25 8h2"/><path d="M16 16h16v6H16z"/><path d="M24 22v8c0 6 8 4 8 10v4"/>`,`usb`),Oo(`videokabel`,`HDMI / DisplayPort`,`Strom & Kabel`,`<path d="M14 8h20v8l-3 4H17l-3-4z"/><path d="M18 12h12"/><path d="M24 20v8c0 6-10 4-10 10v4"/>`,`hdmi dp dvi vga`),Oo(`adapter`,`Adapter`,`Strom & Kabel`,`<rect x="6" y="18" width="14" height="12" rx="2"/><rect x="28" y="18" width="14" height="12" rx="2"/><path d="M20 24h8"/><path d="M10 22v4M14 22v4M36 22h2v4h-2"/>`,`adapter kupplung`),Oo(`steckdosenleiste`,`Steckdosenleiste`,`Strom & Kabel`,`<rect x="4" y="18" width="40" height="12" rx="3"/><circle cx="12" cy="24" r="2.5"/><circle cx="21" cy="24" r="2.5"/><circle cx="30" cy="24" r="2.5"/><path d="M38 21v6"/>`,`mehrfachstecker`),Oo(`batterie`,`Akku / Batterie`,`Strom & Kabel`,`<rect x="8" y="16" width="28" height="16" rx="2"/><path d="M36 21h4v6h-4"/><path d="M13 21v6M18 21v6M23 21v6"/>`,`akku`),Oo(`relais`,`Relais / Steuerbox`,`Strom & Kabel`,`<rect x="10" y="12" width="28" height="24" rx="2"/><path d="M16 30l6-12 4 8 3-4 3 8"/><path d="M14 36v6M34 36v6"/>`,`controllerbox`),Oo(`laserdrucker`,`Bürodrucker`,`Büro & Medien`,`<path d="M6 18h36v16H6z"/><path d="M12 18V8h24v10"/><path d="M12 30h24v12H12z"/><circle cx="36" cy="24" r="1.5"/>`,`laser tintenstrahl lexmark`),Oo(`toner`,`Toner / Trommel`,`Büro & Medien`,`<rect x="5" y="17" width="38" height="14" rx="7"/><path d="M12 17v14M36 17v14"/>`,`trommel belichtung`),Oo(`papierrolle`,`Bonrolle / Papier`,`Büro & Medien`,`<ellipse cx="18" cy="24" rx="8" ry="14"/><ellipse cx="18" cy="24" rx="2.5" ry="4.5"/><path d="M18 10h18c4 0 6 6 6 14s-2 14-6 14H18"/>`,`thermopapier`),Oo(`headset`,`Headset`,`Büro & Medien`,`<path d="M10 28v-6a14 14 0 0 1 28 0v6"/><rect x="6" y="26" width="7" height="12" rx="3"/><rect x="35" y="26" width="7" height="12" rx="3"/><path d="M38 38c0 4-6 5-10 5"/>`,`vocovo kopfhörer`),Oo(`lautsprecher`,`Lautsprecher`,`Büro & Medien`,`<path d="M8 19h8l10-8v26l-10-8H8z"/><path d="M32 18a9 9 0 0 1 0 12M36 13a16 16 0 0 1 0 22"/>`,`audio`),Oo(`mediaplayer`,`Medienplayer`,`Büro & Medien`,`<rect x="6" y="14" width="36" height="20" rx="3"/><path d="M21 19l8 5-8 5z"/>`,`player`),Oo(`kamera`,`Kamera`,`Büro & Medien`,`<rect x="6" y="14" width="36" height="24" rx="3"/><path d="M16 14l3-5h10l3 5"/><circle cx="24" cy="26" r="7"/>`,`top down reader cam`),Oo(`tablet`,`Tablet`,`Büro & Medien`,`<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M21 38h6"/>`,`ipad`),Oo(`mde`,`Mobiles Datengerät`,`Büro & Medien`,`<rect x="13" y="4" width="22" height="40" rx="4"/><rect x="17" y="9" width="14" height="14" rx="1"/><path d="M18 29h3M23 29h3M28 29h2M18 34h3M23 34h3M28 34h2"/><path d="M20 4V1h8v3"/>`,`tc57 zebra mde`),Oo(`schraube`,`Schrauben`,`Kleinteile`,`<path d="M14 8h20l-2 6H16z"/><path d="M20 14v24l4 6 4-6V14"/><path d="M20 20l8 3M20 26l8 3M20 32l8 3"/>`,`schraube klemme`),Oo(`kabelbinder`,`Kabelbinder`,`Kleinteile`,`<path d="M24 6c10 0 16 8 16 18s-6 18-16 18S8 34 8 24c0-6 3-11 8-14"/><rect x="14" y="6" width="8" height="8" rx="1"/><path d="M16 10h4"/>`,`kabelbinder`),Oo(`plombe`,`Plombe / Siegel`,`Kleinteile`,`<circle cx="24" cy="20" r="11"/><path d="M19 20l4 4 7-8"/><path d="M18 30l-4 12 10-5 10 5-4-12"/>`,`siegel sicherungsmarke`),Oo(`schloss`,`Schloss`,`Kleinteile`,`<rect x="10" y="22" width="28" height="20" rx="3"/><path d="M16 22v-6a8 8 0 0 1 16 0v6"/><path d="M24 30v5"/>`,`lock`),Oo(`schluessel`,`Schlüssel`,`Kleinteile`,`<circle cx="16" cy="24" r="8"/><circle cx="16" cy="24" r="2.5"/><path d="M24 24h18M34 24v6M39 24v4"/>`,`key`),Oo(`halterung`,`Halterung`,`Kleinteile`,`<path d="M8 8v32"/><path d="M8 16h14v16H8"/><path d="M22 20h10l8 4-8 4H22"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="36" r="1.5"/>`,`vesa wandhalterung`),Oo(`kleinteile`,`Kleinteile`,`Kleinteile`,`<path d="M6 20h36v20H6z"/><path d="M6 20l6-8h24l6 8"/><path d="M18 28h12"/><circle cx="14" cy="16" r="2"/><circle cx="33" cy="15" r="2"/>`,`verbrauchsmaterial`),Oo(`werkzeug`,`Werkzeug`,`Kleinteile`,`<path d="M30 8a8 8 0 0 0-10 10L8 30a3 3 0 0 0 4 4l12-12a8 8 0 0 0 10-10l-5 5-4-1-1-4z"/>`,`werkzeug`),Oo(`etikett`,`Etiketten / Aufkleber`,`Kleinteile`,`<path d="M8 8h18l14 14-18 18L8 26z"/><circle cx="16" cy="16" r="3"/>`,`etikett aufkleber instandsetzerkennzeichen`),Oo(`karton`,`Karton`,`Kleinteile`,`<path d="M6 16l18-8 18 8v18l-18 8-18-8z"/><path d="M6 16l18 8 18-8M24 24v18"/><path d="M15 12l18 8" opacity=".5"/>`,`paket box`),Oo(`gummifuss`,`Gerätefüße`,`Kleinteile`,`<ellipse cx="16" cy="28" rx="8" ry="4"/><path d="M8 28v-6c0-2 4-4 8-4s8 2 8 4v6"/><ellipse cx="34" cy="24" rx="7" ry="3.5"/><path d="M27 24v-5c0-2 3-3 7-3s7 1 7 3v5"/>`,`gummi füße foot`),Oo(`modul`,`Netzwerkdose / Modul`,`Kleinteile`,`<rect x="12" y="8" width="24" height="32" rx="2"/><path d="M18 18h12v10l-2 2h-8l-2-2z"/><path d="M21 21v3M24 21v3M27 21v3"/>`,`keystone dose`)],jo=Object.fromEntries(Ao.map(e=>[e.id,e])),Mo=K(`<button type="button" class="bild foto knopflos svelte-10qqtt8" title="Foto groß anzeigen"><img alt="" loading="lazy" class="svelte-10qqtt8"/></button>`),No=K(`<span class="bild foto svelte-10qqtt8"><img alt="" loading="lazy" class="svelte-10qqtt8"/></span>`),Po=K(`<span class="bild pikto svelte-10qqtt8"><svg viewBox="0 0 48 48" aria-hidden="true" class="svelte-10qqtt8"></svg></span>`);function Fo(e,t){We(t,!0);let n=yo(t,`groesse`,3,48),r=yo(t,`onclick`,3,null),i=L(()=>t.artikel?.piktogramm?jo[t.artikel.piktogramm]:null);var a=ra(),o=dn(a),s=e=>{var i=ra(),a=dn(i),o=e=>{var i=Mo(),a=V(i);U(()=>{Ba(i,`--g:${n()??``}px`),X(a,`src`,`/api/bilder/${t.artikel.bild}`)}),G(`click`,i,function(...e){r()?.apply(this,e)}),q(e,i)},s=e=>{var r=No(),i=V(r);U(()=>{Ba(r,`--g:${n()??``}px`),X(i,`src`,`/api/bilder/${t.artikel.bild}`)}),q(e,r)};Y(a,e=>{r()?e(o):e(s,-1)}),q(e,i)},c=e=>{var t=Po(),r=B(t);Fa(r,()=>W(i).svg,!0),P(r),P(t),U(()=>{Ba(t,`--g:${n()??``}px`),X(t,`title`,W(i).name)}),q(e,t)};Y(o,e=>{t.artikel?.bild?e(s):W(i)&&e(c,1)}),q(e,a),Ge()}Wi([`click`]);var Io=K(`<p class="beschreibung svelte-1xoegzt"> </p>`),Lo=K(`<p class="notiz svelte-1xoegzt"> </p>`),Ro=K(`<span class="teil svelte-1xoegzt">Abschnitt <b class="svelte-1xoegzt"> </b> von links</span>`),zo=K(`<p class="wo svelte-1xoegzt"> </p>`),Bo=K(`<button class="treffer svelte-1xoegzt" title="Im 3D-Lager anzeigen"><div class="geraet svelte-1xoegzt"><!> <div><h3 class="svelte-1xoegzt"> </h3> <!> <!></div></div> <div class="anzahl svelte-1xoegzt" title="Anzahl in diesem Fach"><b class="svelte-1xoegzt"> </b><span class="svelte-1xoegzt">Stück</span></div> <div class="ort svelte-1xoegzt"><div class="platz svelte-1xoegzt"><span class="regal svelte-1xoegzt"> </span> <span class="teil svelte-1xoegzt">Fach <b class="svelte-1xoegzt"> </b> von unten</span> <!></div> <!></div> <span class="pfeil svelte-1xoegzt" aria-hidden="true">›</span></button>`);function Vo(e,t){We(t,!0);var n=Bo(),r=B(n),i=B(r);{let e=L(()=>t.treffer.artikel?.bild?64:48);Fo(i,{get artikel(){return t.treffer.artikel},get groesse(){return W(e)}})}var a=H(i,2),o=B(a),s=V(o,!0),c=H(o,2),l=e=>{var n=Io(),r=V(n,!0);U(()=>J(r,t.treffer.artikel.beschreibung)),q(e,n)};Y(c,e=>{t.treffer.artikel?.beschreibung&&e(l)});var u=H(c,2),d=e=>{var n=Lo(),r=V(n,!0);U(()=>J(r,t.treffer.notiz)),q(e,n)};Y(u,e=>{t.treffer.notiz&&e(d)}),P(a),P(r);var f=H(r,2),p=V(B(f),!0);ye(),P(f);var m=H(f,2),h=B(m),g=B(h),_=V(g,!0),v=H(g,2),y=V(H(B(v)),!0);ye(),P(v);var b=H(v,2),x=e=>{var n=Ro(),r=V(H(B(n)),!0);ye(),P(n),U(()=>J(r,t.treffer.fach.spalte)),q(e,n)};Y(b,e=>{t.treffer.regal.faecher>1&&e(x)}),P(h);var S=H(h,2),C=e=>{var n=zo(),r=V(n,!0);U(()=>J(r,t.treffer.regal.beschreibung)),q(e,n)};Y(S,e=>{t.treffer.regal.beschreibung&&e(C)}),P(m),ye(2),P(n),U(()=>{Ba(n,`--farbe: ${t.farbe??``}`),J(s,t.treffer.name),J(p,t.treffer.anzahl),J(_,t.treffer.regal.name),J(y,t.treffer.fach.ebene)}),G(`click`,n,function(...e){t.onclick?.apply(this,e)}),q(e,n),Ge()}Wi([`click`]);var Ho=[],Uo=K(`<button class="zu svelte-1oke48" aria-label="Schließen">✕</button>`),Wo=K(`<div class="fuss svelte-1oke48"><!></div>`),Go=K(`<div class="hintergrund svelte-1oke48" role="presentation"><div role="dialog" aria-modal="true"><div class="kopf svelte-1oke48"><h2 class="svelte-1oke48"> </h2> <!></div> <div class="inhalt svelte-1oke48"><!></div> <!></div></div>`);function Ko(e,t){We(t,!0);let n=yo(t,`titel`,3,``),r=yo(t,`breit`,3,!1),i={};bo(()=>(Ho.push(i),()=>Ho.splice(Ho.indexOf(i),1)));function a(e){e.key===`Escape`&&Ho[Ho.length-1]===i&&(e.stopPropagation(),t.onschliessen?.())}var o=Go();Ui(`keydown`,tn,a);var s=B(o);let c;var l=B(s),u=B(l),d=V(u,!0),f=H(u,2),p=e=>{var n=Uo();G(`click`,n,function(...e){t.onschliessen?.apply(this,e)}),q(e,n)};Y(f,e=>{t.onschliessen&&e(p)}),P(l);var m=H(l,2);Ia(B(m),()=>t.children),P(m);var h=H(m,2),g=e=>{var n=Wo();Ia(B(n),()=>t.fuss),P(n),q(e,n)};Y(h,e=>{t.fuss&&e(g)}),P(s),P(o),U(()=>{c=Ra(s,1,`fenster svelte-1oke48`,null,c,{breit:r()}),X(s,`aria-label`,n()),J(d,n())}),G(`mousedown`,o,e=>e.target===e.currentTarget&&t.onschliessen?.()),q(e,o),Ge()}Wi([`mousedown`,`click`]);var qo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Jo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yo=1e3,Xo=1001,Zo=1002,Qo=1003,$o=1004,es=1005,ts=1006,ns=1007,rs=1008,is=1009,as=1010,os=1011,ss=1012,cs=1013,ls=1014,us=1015,ds=1016,fs=1017,ps=1018,ms=1020,hs=35902,gs=35899,_s=1021,vs=1022,ys=1023,bs=1026,xs=1027,Ss=1028,Cs=1029,ws=1030,Ts=1031,Es=1033,Ds=33776,Os=33777,ks=33778,As=33779,js=35840,Ms=35841,Ns=35842,Ps=35843,Fs=36196,Is=37492,Ls=37496,Rs=37488,zs=37489,Bs=37490,Vs=37491,Hs=37808,Us=37809,Ws=37810,Gs=37811,Ks=37812,qs=37813,Js=37814,Ys=37815,Xs=37816,Zs=37817,Qs=37818,$s=37819,ec=37820,tc=37821,nc=36492,rc=36494,ic=36495,ac=36283,oc=36284,sc=36285,cc=36286,lc=2300,uc=2301,dc=2302,fc=2303,pc=2400,mc=2401,hc=2402,gc=3200,_c=`srgb`,vc=`srgb-linear`,yc=`linear`,bc=`srgb`,xc=7680,Sc=35044,Cc=2e3;function wc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ec(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Dc(){let e=Ec(`canvas`);return e.style.display=`block`,e}var Oc={};function kc(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ac(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function jc(...e){e=Ac(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Mc(...e){e=Ac(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nc(...e){let t=e.join(` `);t in Oc||(Oc[t]=!0,jc(...e))}function Pc(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Fc={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ic=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Lc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Rc=1234567,zc=Math.PI/180,Bc=180/Math.PI;function Vc(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Lc[e&255]+Lc[e>>8&255]+Lc[e>>16&255]+Lc[e>>24&255]+`-`+Lc[t&255]+Lc[t>>8&255]+`-`+Lc[t>>16&15|64]+Lc[t>>24&255]+`-`+Lc[n&63|128]+Lc[n>>8&255]+`-`+Lc[n>>16&255]+Lc[n>>24&255]+Lc[r&255]+Lc[r>>8&255]+Lc[r>>16&255]+Lc[r>>24&255]).toLowerCase()}function Hc(e,t,n){return Math.max(t,Math.min(n,e))}function Uc(e,t){return(e%t+t)%t}function Wc(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Gc(e,t,n){return e===t?0:(n-e)/(t-e)}function Kc(e,t,n){return(1-n)*e+n*t}function qc(e,t,n,r){return Kc(e,t,1-Math.exp(-n*r))}function Jc(e,t=1){return t-Math.abs(Uc(e,t*2)-t)}function Yc(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Xc(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Zc(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qc(e,t){return e+Math.random()*(t-e)}function $c(e){return e*(.5-Math.random())}function el(e){e!==void 0&&(Rc=e);let t=Rc+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tl(e){return e*zc}function nl(e){return e*Bc}function rl(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function il(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function al(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ol(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:jc(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function sl(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cl(e,t){if(t.constructor===Float32Array)return e;let n=sl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ll(e,t){if(t.constructor===Float32Array)return e;let n=sl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ul={DEG2RAD:zc,RAD2DEG:Bc,generateUUID:Vc,clamp:Hc,euclideanModulo:Uc,mapLinear:Wc,inverseLerp:Gc,lerp:Kc,damp:qc,pingpong:Jc,smoothstep:Yc,smootherstep:Xc,randInt:Zc,randFloat:Qc,randFloatSpread:$c,seededRandom:el,degToRad:tl,radToDeg:nl,isPowerOfTwo:rl,ceilPowerOfTwo:il,floorPowerOfTwo:al,setQuaternionFromProperEuler:ol,normalize:ll,denormalize:cl},Z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Hc(this.x,e.x,t.x),this.y=Hc(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Hc(this.x,e,t),this.y=Hc(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dl=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:jc(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hc(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Hc(this.x,e.x,t.x),this.y=Hc(this.y,e.y,t.y),this.z=Hc(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Hc(this.x,e,t),this.y=Hc(this.y,e,t),this.z=Hc(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new Q,pl=new dl,ml=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Nc(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hl.makeScale(e,t)),this}rotate(e){return Nc(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return Nc(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new ml,gl=new ml().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new ml().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vl(){let e={enabled:!0,workingColorSpace:vc,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bl(e.r),e.g=bl(e.g),e.b=bl(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xl(e.r),e.g=xl(e.g),e.b=xl(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yc:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vc]:{primaries:t,whitePoint:r,transfer:yc,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_c},outputColorSpaceConfig:{drawingBufferColorSpace:_c}},[_c]:{primaries:t,whitePoint:r,transfer:bc,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_c}}}),e}var yl=vl();function bl(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xl(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sl,Cl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sl===void 0&&(Sl=Ec(`canvas`)),Sl.width=e.width,Sl.height=e.height;let t=Sl.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ec(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bl(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bl(t[e]/255)*255):t[e]=bl(t[e]);return{data:t,width:e.width,height:e.height}}return jc(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wl=0,Tl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=Vc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(El(r[t].image)):e.push(El(r[t]))}else e=El(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function El(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(jc(`Texture: Unable to serialize Texture.`),{})}var Dl=0,Ol=new Q,kl=class e extends Ic{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Xo,i=Xo,a=ts,o=rs,s=ys,c=is,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=Vc(),this.name=``,this.source=new Tl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ml,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){jc(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?jc(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x-=Math.floor(e.x);break;case Xo:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y-=Math.floor(e.y);break;case Xo:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kl.DEFAULT_IMAGE=null,kl.DEFAULT_MAPPING=300,kl.DEFAULT_ANISOTROPY=1;var Al=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Hc(this.x,e.x,t.x),this.y=Hc(this.y,e.y,t.y),this.z=Hc(this.z,e.z,t.z),this.w=Hc(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Hc(this.x,e,t),this.y=Hc(this.y,e,t),this.z=Hc(this.z,e,t),this.w=Hc(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends Ic{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ts,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Al(0,0,e,t),this.scissorTest=!1,this.viewport=new Al(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new kl({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ts,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tl(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ml=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nl=class extends kl{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qo,this.minFilter=Qo,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pl=class extends kl{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qo,this.minFilter=Qo,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Fl=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Il.setFromMatrixColumn(e,0).length(),i=1/Il.setFromMatrixColumn(e,1).length(),a=1/Il.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rl,e,zl)}lookAt(e,t,n){let r=this.elements;return Hl.subVectors(e,t),Hl.lengthSq()===0&&(Hl.z=1),Hl.normalize(),Bl.crossVectors(n,Hl),Bl.lengthSq()===0&&(Math.abs(n.z)===1?Hl.x+=1e-4:Hl.z+=1e-4,Hl.normalize(),Bl.crossVectors(n,Hl)),Bl.normalize(),Vl.crossVectors(Hl,Bl),r[0]=Bl.x,r[4]=Vl.x,r[8]=Hl.x,r[1]=Bl.y,r[5]=Vl.y,r[9]=Hl.y,r[2]=Bl.z,r[6]=Vl.z,r[10]=Hl.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Il.set(r[0],r[1],r[2]).length(),o=Il.set(r[4],r[5],r[6]).length(),s=Il.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ll.copy(this);let c=1/a,l=1/o,u=1/s;return Ll.elements[0]*=c,Ll.elements[1]*=c,Ll.elements[2]*=c,Ll.elements[4]*=l,Ll.elements[5]*=l,Ll.elements[6]*=l,Ll.elements[8]*=u,Ll.elements[9]*=u,Ll.elements[10]*=u,t.setFromRotationMatrix(Ll),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Cc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Cc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Il=new Q,Ll=new Fl,Rl=new Q(0,0,0),zl=new Q(1,1,1),Bl=new Q,Vl=new Q,Hl=new Q,Ul=new Fl,Wl=new dl,Gl=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Hc(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Hc(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Hc(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Hc(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Hc(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Hc(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:jc(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gl.DEFAULT_ORDER=`XYZ`;var Kl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ql=0,Jl=new Q,Yl=new dl,Xl=new Fl,Zl=new Q,Ql=new Q,$l=new Q,eu=new dl,tu=new Q(1,0,0),nu=new Q(0,1,0),ru=new Q(0,0,1),iu={type:`added`},au={type:`removed`},ou={type:`childadded`,child:null},su={type:`childremoved`,child:null},cu=class e extends Ic{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=Vc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new Gl,r=new dl,i=new Q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fl},normalMatrix:{value:new ml}}),this.matrix=new Fl,this.matrixWorld=new Fl,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yl.setFromAxisAngle(e,t),this.quaternion.multiply(Yl),this}rotateOnWorldAxis(e,t){return Yl.setFromAxisAngle(e,t),this.quaternion.premultiply(Yl),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xl.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ql.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xl.lookAt(Ql,Zl,this.up):Xl.lookAt(Zl,Ql,this.up),this.quaternion.setFromRotationMatrix(Xl),r&&(Xl.extractRotation(r.matrixWorld),Yl.setFromRotationMatrix(Xl),this.quaternion.premultiply(Yl.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Mc(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),ou.child=e,this.dispatchEvent(ou),ou.child=null):Mc(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(au),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xl.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xl.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xl),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),ou.child=e,this.dispatchEvent(ou),ou.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ql,e,$l),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ql,eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};cu.DEFAULT_UP=new Q(0,1,0),cu.DEFAULT_MATRIX_AUTO_UPDATE=!0,cu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lu=class extends cu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},uu={type:`move`},du=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fu={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pu={h:0,s:0,l:0},mu={h:0,s:0,l:0};function hu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gu=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_c){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yl.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yl.workingColorSpace){return this.r=e,this.g=t,this.b=n,yl.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yl.workingColorSpace){if(e=Uc(e,1),t=Hc(t,0,1),n=Hc(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hu(i,r,e+1/3),this.g=hu(i,r,e),this.b=hu(i,r,e-1/3)}return yl.colorSpaceToWorking(this,r),this}setStyle(e,t=_c){function n(t){t!==void 0&&parseFloat(t)<1&&jc(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:jc(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);jc(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_c){let n=fu[e.toLowerCase()];return n===void 0?jc(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bl(e.r),this.g=bl(e.g),this.b=bl(e.b),this}copyLinearToSRGB(e){return this.r=xl(e.r),this.g=xl(e.g),this.b=xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_c){return yl.workingToColorSpace(_u.copy(this),e),Math.round(Hc(_u.r*255,0,255))*65536+Math.round(Hc(_u.g*255,0,255))*256+Math.round(Hc(_u.b*255,0,255))}getHexString(e=_c){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yl.workingColorSpace){yl.workingToColorSpace(_u.copy(this),t);let n=_u.r,r=_u.g,i=_u.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yl.workingColorSpace){return yl.workingToColorSpace(_u.copy(this),t),e.r=_u.r,e.g=_u.g,e.b=_u.b,e}getStyle(e=_c){yl.workingToColorSpace(_u.copy(this),e);let t=_u.r,n=_u.g,r=_u.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pu),this.setHSL(pu.h+e,pu.s+t,pu.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pu),e.getHSL(mu);let n=Kc(pu.h,mu.h,t),r=Kc(pu.s,mu.s,t),i=Kc(pu.l,mu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_u=new gu;gu.NAMES=fu;var vu=class extends cu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gl,this.environmentIntensity=1,this.environmentRotation=new Gl,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yu=new Q,bu=new Q,xu=new Q,Su=new Q,Cu=new Q,wu=new Q,Tu=new Q,Eu=new Q,Du=new Q,Ou=new Q,ku=new Al,Au=new Al,ju=new Al,Mu=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yu.subVectors(e,t),r.cross(yu);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yu.subVectors(r,t),bu.subVectors(n,t),xu.subVectors(e,t);let a=yu.dot(yu),o=yu.dot(bu),s=yu.dot(xu),c=bu.dot(bu),l=bu.dot(xu),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Su)!==null&&Su.x>=0&&Su.y>=0&&Su.x+Su.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Su)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Su.x),s.addScaledVector(a,Su.y),s.addScaledVector(o,Su.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ku.setScalar(0),Au.setScalar(0),ju.setScalar(0),ku.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ku,i.x),a.addScaledVector(Au,i.y),a.addScaledVector(ju,i.z),a}static isFrontFacing(e,t,n,r){return yu.subVectors(n,t),bu.subVectors(e,t),yu.cross(bu).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yu.subVectors(this.c,this.b),bu.subVectors(this.a,this.b),yu.cross(bu).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cu.subVectors(r,n),wu.subVectors(i,n),Eu.subVectors(e,n);let s=Cu.dot(Eu),c=wu.dot(Eu);if(s<=0&&c<=0)return t.copy(n);Du.subVectors(e,r);let l=Cu.dot(Du),u=wu.dot(Du);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cu,a);Ou.subVectors(e,i);let f=Cu.dot(Ou),p=wu.dot(Ou);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wu,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Tu.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Tu,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cu,a).addScaledVector(wu,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nu=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Fu):Fu.fromBufferAttribute(r,t),Fu.applyMatrix4(e.matrixWorld),this.expandByPoint(Fu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Iu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Iu.copy(e.boundingBox)),Iu.applyMatrix4(e.matrixWorld),this.union(Iu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fu),Fu.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uu),Wu.subVectors(this.max,Uu),Lu.subVectors(e.a,Uu),Ru.subVectors(e.b,Uu),zu.subVectors(e.c,Uu),Bu.subVectors(Ru,Lu),Vu.subVectors(zu,Ru),Hu.subVectors(Lu,zu);let t=[0,-Bu.z,Bu.y,0,-Vu.z,Vu.y,0,-Hu.z,Hu.y,Bu.z,0,-Bu.x,Vu.z,0,-Vu.x,Hu.z,0,-Hu.x,-Bu.y,Bu.x,0,-Vu.y,Vu.x,0,-Hu.y,Hu.x,0];return!qu(t,Lu,Ru,zu,Wu)||(t=[1,0,0,0,1,0,0,0,1],!qu(t,Lu,Ru,zu,Wu))?!1:(Gu.crossVectors(Bu,Vu),t=[Gu.x,Gu.y,Gu.z],qu(t,Lu,Ru,zu,Wu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pu=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Fu=new Q,Iu=new Nu,Lu=new Q,Ru=new Q,zu=new Q,Bu=new Q,Vu=new Q,Hu=new Q,Uu=new Q,Wu=new Q,Gu=new Q,Ku=new Q;function qu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ku.fromArray(e,a);let o=i.x*Math.abs(Ku.x)+i.y*Math.abs(Ku.y)+i.z*Math.abs(Ku.z),s=t.dot(Ku),c=n.dot(Ku),l=r.dot(Ku);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ju=new Q,Yu=new Z,Xu=0,Zu=class extends Ic{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=us,this.version=0,this._normalizationScale=e===void 0?void 0:sl(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yu.fromBufferAttribute(this,t),Yu.applyMatrix3(e),this.setXY(t,Yu.x,Yu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ju.fromBufferAttribute(this,t),Ju.applyMatrix3(e),this.setXYZ(t,Ju.x,Ju.y,Ju.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ju.fromBufferAttribute(this,t),Ju.applyMatrix4(e),this.setXYZ(t,Ju.x,Ju.y,Ju.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ju.fromBufferAttribute(this,t),Ju.applyNormalMatrix(e),this.setXYZ(t,Ju.x,Ju.y,Ju.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ju.fromBufferAttribute(this,t),Ju.transformDirection(e),this.setXYZ(t,Ju.x,Ju.y,Ju.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cl(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ll(e,this.array):Math.round(e*t)}},Qu=class extends Zu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},$u=class extends Zu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ed=class extends Zu{constructor(e,t,n){super(new Float32Array(e),t,n)}},td=new Nu,nd=new Q,rd=new Q,id=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?td.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nd.subVectors(e,this.center);let t=nd.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nd,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nd.copy(e.center).add(rd)),this.expandByPoint(nd.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ad=0,od=new Fl,sd=new cu,cd=new Q,ld=new Nu,ud=new Nu,dd=new Q,fd=class e extends Ic{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Vc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wc(e)?$u:Qu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ml().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return od.makeRotationFromQuaternion(e),this.applyMatrix4(od),this}rotateX(e){return od.makeRotationX(e),this.applyMatrix4(od),this}rotateY(e){return od.makeRotationY(e),this.applyMatrix4(od),this}rotateZ(e){return od.makeRotationZ(e),this.applyMatrix4(od),this}translate(e,t,n){return od.makeTranslation(e,t,n),this.applyMatrix4(od),this}scale(e,t,n){return od.makeScale(e,t,n),this.applyMatrix4(od),this}lookAt(e){return sd.lookAt(e),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cd).negate(),this.translate(cd.x,cd.y,cd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ed(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&jc(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Mc(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ld.setFromBufferAttribute(n),this.morphTargetsRelative?(dd.addVectors(this.boundingBox.min,ld.min),this.boundingBox.expandByPoint(dd),dd.addVectors(this.boundingBox.max,ld.max),this.boundingBox.expandByPoint(dd)):(this.boundingBox.expandByPoint(ld.min),this.boundingBox.expandByPoint(ld.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mc(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new id);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Mc(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(ld.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ud.setFromBufferAttribute(n),this.morphTargetsRelative?(dd.addVectors(ld.min,ud.min),ld.expandByPoint(dd),dd.addVectors(ld.max,ud.max),ld.expandByPoint(dd)):(ld.expandByPoint(ud.min),ld.expandByPoint(ud.max))}ld.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dd.fromBufferAttribute(a,t),o&&(cd.fromBufferAttribute(e,t),dd.add(cd)),r=Math.max(r,n.distanceToSquared(dd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mc(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mc(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Zu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new Z,p=new Z,m=new Z,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Zu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dd.fromBufferAttribute(e,t),dd.normalize(),e.setXYZ(t,dd.x,dd.y,dd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Zu(a,r,i)}if(this.index===null)return jc(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=Vc()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function md(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Vc()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var hd=new Q,gd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sl(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hd.fromBufferAttribute(this,t),hd.applyMatrix4(e),this.setXYZ(t,hd.x,hd.y,hd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hd.fromBufferAttribute(this,t),hd.applyNormalMatrix(e),this.setXYZ(t,hd.x,hd.y,hd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hd.fromBufferAttribute(this,t),hd.transformDirection(e),this.setXYZ(t,hd.x,hd.y,hd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){kc(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Zu(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){kc(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cl(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ll(e,this.data.array):Math.round(e*t)}},_d=new Q,vd=new Q,yd=new ml,bd=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_d.subVectors(n,t).cross(vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_d),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yd.getNormalMatrix(e),r=this.coplanarPoint(_d).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xd=0,Sd=class extends Ic{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Vc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gu(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){jc(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?jc(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gu().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cd=class extends Sd{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new gu(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wd,Td=new Q,Ed=new Q,Dd=new Q,Od=new Z,kd=new Z,Ad=new Fl,jd=new Q,Md=new Q,Nd=new Q,Pd=new Z,Fd=new Z,Id=new Z,Ld=class extends cu{constructor(e=new Cd){if(super(),this.isSprite=!0,this.type=`Sprite`,wd===void 0){wd=new fd;let e=new pd(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wd.setIndex([0,1,2,0,2,3]),wd.setAttribute(`position`,new gd(e,3,0,!1)),wd.setAttribute(`uv`,new gd(e,2,3,!1))}this.geometry=wd,this.material=e,this.center=new Z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mc(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ed.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ed.multiplyScalar(-Dd.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Rd(jd.set(-.5,-.5,0),Dd,a,Ed,r,i),Rd(Md.set(.5,-.5,0),Dd,a,Ed,r,i),Rd(Nd.set(.5,.5,0),Dd,a,Ed,r,i),Pd.set(0,0),Fd.set(1,0),Id.set(1,1);let o=e.ray.intersectTriangle(jd,Md,Nd,!1,Td);if(o===null&&(Rd(Md.set(-.5,.5,0),Dd,a,Ed,r,i),Fd.set(0,1),o=e.ray.intersectTriangle(jd,Nd,Md,!1,Td),o===null))return;let s=e.ray.origin.distanceTo(Td);s<e.near||s>e.far||t.push({distance:s,point:Td.clone(),uv:Mu.getInterpolation(Td,jd,Md,Nd,Pd,Fd,Id,new Z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Rd(e,t,n,r,i,a){Od.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?kd.copy(Od):(kd.x=a*Od.x-i*Od.y,kd.y=i*Od.x+a*Od.y),e.copy(t),e.x+=kd.x,e.y+=kd.y,e.applyMatrix4(Ad)}var zd=new Q,Bd=new Q,Vd=new Q,Hd=new Q,Ud=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zd.copy(this.origin).addScaledVector(this.direction,t),zd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bd.copy(e).add(t).multiplyScalar(.5),Vd.copy(t).sub(e).normalize(),Hd.copy(this.origin).sub(Bd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Vd),o=Hd.dot(this.direction),s=-Hd.dot(Vd),c=Hd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Bd).addScaledVector(Vd,d),f}intersectSphere(e,t){if(e.radius<0)return null;zd.subVectors(e.center,this.origin);let n=zd.dot(this.direction),r=zd.dot(zd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wd=class extends Sd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gu(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gl,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gd=new Fl,Kd=new Ud,qd=new id,Jd=new Q,Yd=new Q,Xd=new Q,Zd=new Q,Qd=new Q,$d=new Q,ef=new Q,tf=new Q,nf=class extends cu{constructor(e=new fd,t=new Wd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){$d.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Qd.fromBufferAttribute(s,e),a?$d.addScaledVector(Qd,r):$d.addScaledVector(Qd.sub(t),r))}t.add($d)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qd.copy(n.boundingSphere),qd.applyMatrix4(i),Kd.copy(e.ray).recast(e.near),qd.containsPoint(Kd.origin)===!1&&(Kd.intersectSphere(qd,Jd)===null||Kd.origin.distanceToSquared(Jd)>(e.far-e.near)**2)||(Gd.copy(i).invert(),Kd.copy(e.ray).applyMatrix4(Gd),(n.boundingBox===null||Kd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Kd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=af(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=af(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=af(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=af(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rf(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;tf.copy(s),tf.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(tf);return l<n.near||l>n.far?null:{distance:l,point:tf.clone(),object:e}}function af(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Yd),e.getVertexPosition(c,Xd),e.getVertexPosition(l,Zd);let u=rf(e,t,n,r,Yd,Xd,Zd,ef);if(u){let e=new Q;Mu.getBarycoord(ef,Yd,Xd,Zd,e),i&&(u.uv=Mu.getInterpolatedAttribute(i,s,c,l,e,new Z)),a&&(u.uv1=Mu.getInterpolatedAttribute(a,s,c,l,e,new Z)),o&&(u.normal=Mu.getInterpolatedAttribute(o,s,c,l,e,new Q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Q,materialIndex:0};Mu.getNormal(Yd,Xd,Zd,t.normal),u.face=t,u.barycoord=e}return u}var of=class extends kl{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Qo,l=Qo,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sf=class extends Zu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cf=new Fl,lf=new Fl,uf=[],df=new Nu,ff=new Fl,pf=new nf,mf=new id,hf=class extends nf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ff)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nu),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cf),df.copy(e.boundingBox).applyMatrix4(cf),this.boundingBox.union(df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new id),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cf),mf.copy(e.boundingSphere).applyMatrix4(cf),this.boundingSphere.union(mf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pf.geometry=this.geometry,pf.material=this.material,pf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mf.copy(this.boundingSphere),mf.applyMatrix4(n),e.ray.intersectsSphere(mf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cf),lf.multiplyMatrices(n,cf),pf.matrixWorld=lf,pf.raycast(e,uf);for(let e=0,n=uf.length;e<n;e++){let n=uf[e];n.instanceId=i,n.object=this,t.push(n)}uf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new of(new Float32Array(r*this.count),r,this.count,Ss,us));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gf=new id,_f=new Z(.5,.5),vf=new Q,yf=class{constructor(e=new bd,t=new bd,n=new bd,r=new bd,i=new bd,a=new bd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gf)}intersectsSprite(e){return gf.center.set(0,0,0),gf.radius=.7071067811865476+_f.distanceTo(e.center),gf.applyMatrix4(e.matrixWorld),this.intersectsSphere(gf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vf.x=r.normal.x>0?e.max.x:e.min.x,vf.y=r.normal.y>0?e.max.y:e.min.y,vf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bf=new Fl,xf=class e{constructor(){this.coordinateSystem=Cc,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yf),n[e].setFromProjectionMatrix(bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sf=class extends Sd{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new gu(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cf=new Q,wf=new Q,Tf=new Fl,Ef=new Ud,Df=new id,Of=new Q,kf=new Q,Af=class extends cu{constructor(e=new fd,t=new Sf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cf.fromBufferAttribute(t,e-1),wf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cf.distanceTo(wf);e.setAttribute(`lineDistance`,new ed(n,1))}else jc(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Df.copy(n.boundingSphere),Df.applyMatrix4(r),Df.radius+=i,e.ray.intersectsSphere(Df)===!1)return;Tf.copy(r).invert(),Ef.copy(e.ray).applyMatrix4(Tf);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=jf(this,e,Ef,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=jf(this,e,Ef,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=jf(this,e,Ef,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=jf(this,e,Ef,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function jf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cf.fromBufferAttribute(s,i),wf.fromBufferAttribute(s,a),n.distanceSqToSegment(Cf,wf,Of,kf)>r)return;Of.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Of);if(!(c<t.near||c>t.far))return{distance:c,point:kf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Mf=new Q,Nf=new Q,Pf=class extends Af{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Mf.fromBufferAttribute(t,e),Nf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Mf.distanceTo(Nf);e.setAttribute(`lineDistance`,new ed(n,1))}else jc(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ff=class extends kl{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},If=class extends kl{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lf=class extends kl{constructor(e,t,n=ls,r,i,a,o=Qo,s=Qo,c,l=bs,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rf=class extends Lf{constructor(e,t=ls,n=301,r,i,a=Qo,o=Qo,s,c=bs){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zf=class extends kl{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bf=class e extends fd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ed(c,3)),this.setAttribute(`normal`,new ed(l,3)),this.setAttribute(`uv`,new ed(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vf=class e extends fd{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Q,l=new Z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ed(a,3)),this.setAttribute(`normal`,new ed(o,3)),this.setAttribute(`uv`,new ed(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hf=class e extends fd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ed(u,3)),this.setAttribute(`normal`,new ed(d,3)),this.setAttribute(`uv`,new ed(f,2));function _(){let a=new Q,_=new Q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Z,m=new Q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uf=class e extends Hf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wf=new Q,Gf=new Q,Kf=new Q,qf=new Mu,Jf=class extends fd{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(zc*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=qf;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),qf.getNormal(Kf),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=qf[c[e]],o=qf[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Kf.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Kf.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Wf.fromBufferAttribute(a,t),Gf.fromBufferAttribute(a,n),d.push(Wf.x,Wf.y,Wf.z),d.push(Gf.x,Gf.y,Gf.z)}this.setAttribute(`position`,new ed(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jc(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Z:new Q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],i=[],a=[],o=new Q,s=new Fl;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Q)}i[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Hc(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Hc(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xf=class extends Yf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zf=class extends Xf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Qf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var $f=new Q,ep=new Q,tp=new Qf,np=new Qf,rp=new Qf,ip=class extends Yf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ep.subVectors(r[0],r[1]).add(r[0]),c=ep);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:($f.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=$f),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),np.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),rp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(tp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),np.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),rp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(tp.calc(s),np.calc(s),rp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function op(e,t){let n=1-e;return n*n*t}function sp(e,t){return 2*(1-e)*e*t}function cp(e,t){return e*e*t}function lp(e,t,n,r){return op(e,t)+sp(e,n)+cp(e,r)}function up(e,t){let n=1-e;return n*n*n*t}function dp(e,t){let n=1-e;return 3*n*n*e*t}function fp(e,t){return 3*(1-e)*e*e*t}function pp(e,t){return e*e*e*t}function mp(e,t,n,r,i){return up(e,t)+dp(e,n)+fp(e,r)+pp(e,i)}var hp=class extends Yf{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mp(e,r.x,i.x,a.x,o.x),mp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gp=class extends Yf{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mp(e,r.x,i.x,a.x,o.x),mp(e,r.y,i.y,a.y,o.y),mp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_p=class extends Yf{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vp=class extends Yf{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yp=class extends Yf{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lp(e,r.x,i.x,a.x),lp(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bp=class extends Yf{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lp(e,r.x,i.x,a.x),lp(e,r.y,i.y,a.y),lp(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xp=class extends Yf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ap(o,s.x,c.x,l.x,u.x),ap(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this}},Sp=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:ip,CubicBezierCurve:hp,CubicBezierCurve3:gp,EllipseCurve:Xf,LineCurve:_p,LineCurve3:vp,QuadraticBezierCurve:yp,QuadraticBezierCurve3:bp,SplineCurve:xp}),Cp=class extends Yf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wp=class extends Cp{constructor(e){super(),this.type=`Path`,this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _p(this.currentPoint.clone(),new Z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yp(this.currentPoint.clone(),new Z(e,t),new Z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hp(this.currentPoint.clone(),new Z(e,t),new Z(n,r),new Z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Xf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tp=class extends wp{constructor(e){super(e),this.uuid=Vc(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wp().fromJSON(n))}return this}};function Ep(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Dp(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Pp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return kp(a,o,n,s,c,l,0),o}function Dp(e,t,n,r,i){let a;if(i===im(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tm(i/r|0,e[i],e[i+1],a);return a&&qp(a,a.next)&&(nm(a),a=a.next),a}function Op(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qp(n,n.next)||Kp(n.prev,n,n.next)===0)){if(nm(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function kp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&zp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?jp(e,r,i,a):Ap(e))t.push(c.i,e.i,l.i),nm(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Mp(Op(e),t),kp(e,t,n,r,i,a,2)):o===2&&Np(e,t,n,r,i,a):kp(Op(e),t,n,r,i,a,1);break}}}function Ap(e){let t=e.prev,n=e,r=e.next;if(Kp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wp(i,s,a,c,o,l,m.x,m.y)&&Kp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jp(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Kp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Vp(p,m,t,n,r),v=Vp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wp(s,u,c,d,l,f,y.x,y.y)&&Kp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wp(s,u,c,d,l,f,b.x,b.y)&&Kp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wp(s,u,c,d,l,f,y.x,y.y)&&Kp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wp(s,u,c,d,l,f,b.x,b.y)&&Kp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Mp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qp(r,i)&&Jp(r,n,n.next,i)&&Qp(r,i)&&Qp(i,r)&&(t.push(r.i,n.i,i.i),nm(n),nm(n.next),n=e=i),n=n.next}while(n!==e);return Op(n)}function Np(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Gp(o,e)){let s=em(o,e);o=Op(o,o.next),s=Op(s,s.next),kp(o,t,n,r,i,a,0),kp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Pp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Dp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Hp(o))}i.sort(Fp);for(let e=0;e<i.length;e++)n=Ip(i[e],n);return n}function Fp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ip(e,t){let n=Lp(e,t);if(!n)return t;let r=em(n,e);return Op(r,r.next),Op(n,n.next)}function Lp(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qp(e,n))return n;do{if(qp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Up(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Rp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Rp(e,t){return Kp(e.prev,e,t.prev)<0&&Kp(t.next,e,e.next)<0}function zp(e,t,n,r){let i=e;do i.z===0&&(i.z=Vp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Bp(i)}function Bp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Vp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Hp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Up(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Up(e,t,n,r,i,a,o,s)}function Gp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Zp(e,t)&&(Qp(e,t)&&Qp(t,e)&&$p(e,t)&&(Kp(e.prev,e,t.prev)||Kp(e,t.prev,t))||qp(e,t)&&Kp(e.prev,e,e.next)>0&&Kp(t.prev,t,t.next)>0)}function Kp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qp(e,t){return e.x===t.x&&e.y===t.y}function Jp(e,t,n,r){let i=Xp(Kp(e,t,n)),a=Xp(Kp(e,t,r)),o=Xp(Kp(n,r,e)),s=Xp(Kp(n,r,t));return!!(i!==a&&o!==s||i===0&&Yp(e,n,t)||a===0&&Yp(e,r,t)||o===0&&Yp(n,e,r)||s===0&&Yp(n,t,r))}function Yp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xp(e){return e>0?1:e<0?-1:0}function Zp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Jp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qp(e,t){return Kp(e.prev,e,e.next)<0?Kp(e,t,e.next)>=0&&Kp(e,e.prev,t)>=0:Kp(e,t,e.prev)<0||Kp(e,e.next,t)<0}function $p(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function em(e,t){let n=rm(e.i,e.x,e.y),r=rm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tm(e,t,n,r){let i=rm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var am=class{static triangulate(e,t,n=2){return Ep(e,t,n)}},om=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sm(e),cm(n,e);let a=e.length;t.forEach(sm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cm(n,t[e]);let o=am.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lm=class e extends fd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ed(p,3)),this.setAttribute(`normal`,new ed(m,3)),this.setAttribute(`uv`,new ed(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},um=class e extends fd{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Q,p=new Z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ed(s,3)),this.setAttribute(`normal`,new ed(c,3)),this.setAttribute(`uv`,new ed(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dm=class e extends fd{constructor(e=new Tp([new Z(0,.5),new Z(-.5,-.5),new Z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ed(r,3)),this.setAttribute(`normal`,new ed(i,3)),this.setAttribute(`uv`,new ed(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;om.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];om.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=om.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return fm(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function fm(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var pm=class e extends fd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Q,d=new Q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ed(p,3)),this.setAttribute(`normal`,new ed(m,3)),this.setAttribute(`uv`,new ed(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gm(i))i.isRenderTargetTexture?(jc(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hm(e){let t={};for(let n=0;n<e.length;n++){let r=mm(e[n]);for(let e in r)t[e]=r[e]}return t}function gm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _m(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yl.workingColorSpace}var ym={clone:mm,merge:hm},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sm=class extends Sd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mm(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gu().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Al().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ml().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Fl().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cm=class extends Sm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wm=class extends Sd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new gu(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gu(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gl,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tm=class extends Sd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Em=class extends Sd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Om(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var km=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Am=class extends km{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:i=e,o=2*t-n;break;case hc:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mc:a=e,s=2*n-t;break;case hc:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},jm=class extends km{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Mm=class extends km{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nm=class extends km{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Im(n,t,g,y,r);i[p]=Pm(x,o,_,b,m)}return i}};function Pm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Fm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Im(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Pm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Fm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Lm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Dm(t,this.TimeBufferType),this.values=Dm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dm(e.times,Array),values:Dm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Om(e.settings)&&(n.settings={inTangents:Dm(e.settings.inTangents,Array),outTangents:Dm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lc:t=this.InterpolantFactoryMethodDiscrete;break;case uc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return jc(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Om(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Om(this.settings)&&(zm(this.settings.inTangents,e),zm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Mc(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Mc(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Mc(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Mc(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Tc(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Mc(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dc,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Om(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function zm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Lm.prototype.ValueTypeName=``,Lm.prototype.TimeBufferType=Float32Array,Lm.prototype.ValueBufferType=Float32Array,Lm.prototype.DefaultInterpolation=uc;var Bm=class extends Lm{constructor(e,t,n){super(e,t,n)}};Bm.prototype.ValueTypeName=`bool`,Bm.prototype.ValueBufferType=Array,Bm.prototype.DefaultInterpolation=lc,Bm.prototype.InterpolantFactoryMethodLinear=void 0,Bm.prototype.InterpolantFactoryMethodSmooth=void 0;var Vm=class extends Lm{constructor(e,t,n,r){super(e,t,n,r)}};Vm.prototype.ValueTypeName=`color`;var Hm=class extends Lm{constructor(e,t,n,r){super(e,t,n,r)}};Hm.prototype.ValueTypeName=`number`;var Um=class extends km{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dl.slerpFlat(i,0,a,c-o,a,c,s);return i}},Wm=class extends Lm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}};Wm.prototype.ValueTypeName=`quaternion`,Wm.prototype.InterpolantFactoryMethodSmooth=void 0;var Gm=class extends Lm{constructor(e,t,n){super(e,t,n)}};Gm.prototype.ValueTypeName=`string`,Gm.prototype.ValueBufferType=Array,Gm.prototype.DefaultInterpolation=lc,Gm.prototype.InterpolantFactoryMethodLinear=void 0,Gm.prototype.InterpolantFactoryMethodSmooth=void 0;var Km=class extends Lm{constructor(e,t,n,r){super(e,t,n,r)}};Km.prototype.ValueTypeName=`vector`;var qm=class extends cu{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new gu(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jm=class extends qm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cu.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gu(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ym=new Fl,Xm=new Q,Zm=new Q,Qm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=is,this.map=null,this.mapPass=null,this.matrix=new Fl,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yf,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Al(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xm),Zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ym.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ym,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ym)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$m=new Q,eh=new dl,th=new Q,nh=class extends cu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Fl,this.projectionMatrix=new Fl,this.projectionMatrixInverse=new Fl,this.coordinateSystem=Cc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($m,eh,th),th.x===1&&th.y===1&&th.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($m,eh,th.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($m,eh,th),th.x===1&&th.y===1&&th.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($m,eh,th.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rh=new Q,ih=new Z,ah=new Z,oh=class extends nh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bc*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rh.x,rh.y).multiplyScalar(-e/rh.z),rh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rh.x,rh.y).multiplyScalar(-e/rh.z)}getViewSize(e,t){return this.getViewBounds(e,ih,ah),t.subVectors(ah,ih)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sh=class extends nh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends Qm{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lh=class extends qm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cu.DEFAULT_UP),this.updateMatrix(),this.target=new cu,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uh=-90,dh=1,fh=class extends cu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new oh(uh,dh,e,t);r.layers=this.layers,this.add(r);let i=new oh(uh,dh,e,t);i.layers=this.layers,this.add(i);let a=new oh(uh,dh,e,t);a.layers=this.layers,this.add(a);let o=new oh(uh,dh,e,t);o.layers=this.layers,this.add(o);let s=new oh(uh,dh,e,t);s.layers=this.layers,this.add(s);let c=new oh(uh,dh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ph=class extends oh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mh=`\\[\\]\\.:\\/`,hh=RegExp(`[\\[\\]\\.:\\/]`,`g`),gh=`[^\\[\\]\\.:\\/]`,_h=`[^`+mh.replace(`\\.`,``)+`]`,vh=`((?:WC+[\\/:])*)`.replace(`WC`,gh),yh=`(WCOD+)?`.replace(`WCOD`,_h),bh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gh),xh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gh),Sh=RegExp(`^`+vh+yh+bh+xh+`$`),Ch=[`material`,`materials`,`bones`,`map`],wh=class{constructor(e,t,n){let r=n||Th.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Th=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hh,``)}static parseTrackName(e){let t=Sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jc(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Mc(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Mc(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Mc(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Mc(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Mc(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Mc(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Mc(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Mc(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Mc(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Mc(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Th.Composite=wh,Th.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Th.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Th.prototype.GetterByBindingType=[Th.prototype._getValue_direct,Th.prototype._getValue_array,Th.prototype._getValue_arrayElement,Th.prototype._getValue_toArray],Th.prototype.SetterByBindingTypeAndVersioning=[[Th.prototype._setValue_direct,Th.prototype._setValue_direct_setNeedsUpdate,Th.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_array,Th.prototype._setValue_array_setNeedsUpdate,Th.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_arrayElement,Th.prototype._setValue_arrayElement_setNeedsUpdate,Th.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_fromArray,Th.prototype._setValue_fromArray_setNeedsUpdate,Th.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,jc(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Dh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=Hc(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Hc(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Oh=class extends Ic{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function kh(e,t,n,r){let i=Ah(r);switch(n){case _s:return e*t;case Ss:case Cs:return e*t/i.components*i.byteLength;case ws:case Ts:return e*t*2/i.components*i.byteLength;case vs:return e*t*3/i.components*i.byteLength;case ys:case Es:return e*t*4/i.components*i.byteLength;case Ds:case Os:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ks:case As:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ms:case Ps:return Math.max(e,16)*Math.max(t,8)/4;case js:case Ns:return Math.max(e,8)*Math.max(t,8)/2;case Fs:case Is:case Rs:case zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Bs:case Vs:case Hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Us:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ws:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Gs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ks:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case qs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Js:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ys:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Xs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Qs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case $s:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nc:case rc:case ic:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ac:case oc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case sc:case cc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ah(e){switch(e){case is:case as:return{byteLength:1,components:1};case ss:case os:case ds:return{byteLength:2,components:1};case fs:case ps:return{byteLength:2,components:4};case ls:case cs:case us:return{byteLength:4,components:1};case hs:case gs:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?jc(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function jh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Mh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Nh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new gu(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ml},alphaMap:{value:null},alphaMapTransform:{value:new ml},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ml}},envmap:{envMap:{value:null},envMapRotation:{value:new ml},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ml}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ml}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ml},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ml},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ml},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ml}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ml}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ml}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gu(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gu(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ml},alphaTest:{value:0},uvTransform:{value:new ml}},sprite:{diffuse:{value:new gu(0xffffff)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ml},alphaMap:{value:null},alphaMapTransform:{value:new ml},alphaTest:{value:0}}},Ph={basic:{uniforms:hm([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Nh.meshbasic_vert,fragmentShader:Nh.meshbasic_frag},lambert:{uniforms:hm([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gu(0)},envMapIntensity:{value:1}}]),vertexShader:Nh.meshlambert_vert,fragmentShader:Nh.meshlambert_frag},phong:{uniforms:hm([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gu(0)},specular:{value:new gu(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nh.meshphong_vert,fragmentShader:Nh.meshphong_frag},standard:{uniforms:hm([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new gu(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nh.meshphysical_vert,fragmentShader:Nh.meshphysical_frag},toon:{uniforms:hm([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new gu(0)}}]),vertexShader:Nh.meshtoon_vert,fragmentShader:Nh.meshtoon_frag},matcap:{uniforms:hm([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Nh.meshmatcap_vert,fragmentShader:Nh.meshmatcap_frag},points:{uniforms:hm([$.points,$.fog]),vertexShader:Nh.points_vert,fragmentShader:Nh.points_frag},dashed:{uniforms:hm([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nh.linedashed_vert,fragmentShader:Nh.linedashed_frag},depth:{uniforms:hm([$.common,$.displacementmap]),vertexShader:Nh.depth_vert,fragmentShader:Nh.depth_frag},normal:{uniforms:hm([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Nh.meshnormal_vert,fragmentShader:Nh.meshnormal_frag},sprite:{uniforms:hm([$.sprite,$.fog]),vertexShader:Nh.sprite_vert,fragmentShader:Nh.sprite_frag},background:{uniforms:{uvTransform:{value:new ml},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nh.background_vert,fragmentShader:Nh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ml}},vertexShader:Nh.backgroundCube_vert,fragmentShader:Nh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nh.cube_vert,fragmentShader:Nh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nh.equirect_vert,fragmentShader:Nh.equirect_frag},distance:{uniforms:hm([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nh.distance_vert,fragmentShader:Nh.distance_frag},shadow:{uniforms:hm([$.lights,$.fog,{color:{value:new gu(0)},opacity:{value:1}}]),vertexShader:Nh.shadow_vert,fragmentShader:Nh.shadow_frag}};Ph.physical={uniforms:hm([Ph.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ml},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ml},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ml},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ml},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ml},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ml},sheen:{value:0},sheenColor:{value:new gu(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ml},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ml},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ml},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ml},attenuationDistance:{value:0},attenuationColor:{value:new gu(0)},specularColor:{value:new gu(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ml},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ml},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ml}}]),vertexShader:Nh.meshphysical_vert,fragmentShader:Nh.meshphysical_frag};var Fh={r:0,b:0,g:0},Ih=new Fl,Lh=new ml;Lh.set(-1,0,0,0,1,0,0,0,1);function Rh(e,t,n,r,i,a){let o=new gu(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new nf(new Bf(1,1,1),new Sm({name:`BackgroundCubeMaterial`,uniforms:mm(Ph.backgroundCube.uniforms),vertexShader:Ph.backgroundCube.vertexShader,fragmentShader:Ph.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ih.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lh),l.material.toneMapped=yl.getTransfer(i.colorSpace)!==bc,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nf(new lm(2,2),new Sm({name:`BackgroundMaterial`,uniforms:mm(Ph.background.uniforms),vertexShader:Ph.background.vertexShader,fragmentShader:Ph.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yl.getTransfer(i.colorSpace)!==bc,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Fh,vm(e)),n.buffers.color.setClear(Fh.r,Fh.g,Fh.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function zh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Bh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Vh(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(jc(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&jc(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&jc(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Hh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bd,s=new ml,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Uh=class extends Ml{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ff(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Bf(5,5,5),i=new Sm({name:`CubemapFromEquirect`,uniforms:mm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ts),new fh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Wh=256,Gh=3,Kh=20,qh=256,Jh=16,Yh=3,Xh=new Q,Zh=new gu,Qh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fh(1,10,null),this._boxMesh=new nf(new Bf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Xh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Zh));let h=new fh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wh,al(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$h(e,!1,!1),n=Math.log2(e)-Gh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$h(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Jh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Yh)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(qh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function $h(e,t,n){return new Uh(e,{minFilter:rs,generateMipmaps:t,type:ds,colorSpace:vc,depthBuffer:n})}function eg(e,t,n){return new Sm({name:e,uniforms:t,vertexShader:Nh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tg(){return eg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ng(){return eg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rg(){return eg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ig(){return eg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ag(){return eg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function og(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Uh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Qh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Qh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Nc(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?$u:Qu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function lg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ug(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Mc(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function dg(e,t,n){let r=new WeakMap,i=new Al;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Nl(h,p,m,u);g.type=us,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fg(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var pg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mg(e,t,n,r,i,a){let o=new Ml(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fd;u.setAttribute(`position`,new ed([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ed([0,2,0,0,2,0],2));let d=new Cm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nf(u,d),p=new sh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ml(t,n,{type:ds,depthBuffer:!1,stencilBuffer:!1}),c=new Ml(t,n,{type:ds,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Lf(t,n),a===!0&&(l.format=xs,l.type=ms)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yl.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hg=new kl,gg=new Lf(1,1),_g=new Rf(1),vg=new Nl,yg=new Pl,bg=new Ff,xg=[],Sg=[],Cg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);function Eg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xg[i];if(a===void 0&&(a=new Float32Array(i),xg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Og(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kg(e,t){let n=Sg[t];n===void 0&&(n=new Int32Array(t),Sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dg(n,t))return;e.uniform2fv(this.addr,t),Og(n,t)}}function Mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dg(n,t))return;e.uniform3fv(this.addr,t),Og(n,t)}}function Ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dg(n,t))return;e.uniform4fv(this.addr,t),Og(n,t)}}function Pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Og(n,t)}else{if(Dg(n,r))return;Tg.set(r),e.uniformMatrix2fv(this.addr,!1,Tg),Og(n,r)}}function Fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Og(n,t)}else{if(Dg(n,r))return;wg.set(r),e.uniformMatrix3fv(this.addr,!1,wg),Og(n,r)}}function Ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Og(n,t)}else{if(Dg(n,r))return;Cg.set(r),e.uniformMatrix4fv(this.addr,!1,Cg),Og(n,r)}}function Lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dg(n,t))return;e.uniform2iv(this.addr,t),Og(n,t)}}function zg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dg(n,t))return;e.uniform3iv(this.addr,t),Og(n,t)}}function Bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dg(n,t))return;e.uniform4iv(this.addr,t),Og(n,t)}}function Vg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dg(n,t))return;e.uniform2uiv(this.addr,t),Og(n,t)}}function Ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dg(n,t))return;e.uniform3uiv(this.addr,t),Og(n,t)}}function Wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dg(n,t))return;e.uniform4uiv(this.addr,t),Og(n,t)}}function Gg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Kg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Gg(gg):hg,n.setTexture2D(t||a,i)}function qg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yg,i)}function Jg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Gg(_g):bg,n.setTextureCube(t||a,i)}function Yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vg,i)}function Xg(e){switch(e){case 5126:return Ag;case 35664:return jg;case 35665:return Mg;case 35666:return Ng;case 35674:return Pg;case 35675:return Fg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Rg;case 35668:case 35672:return zg;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return Hg;case 36295:return Ug;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(e,t){e.uniform1fv(this.addr,t)}function Qg(e,t){let n=Eg(t,this.size,2);e.uniform2fv(this.addr,n)}function $g(e,t){let n=Eg(t,this.size,3);e.uniform3fv(this.addr,n)}function e_(e,t){let n=Eg(t,this.size,4);e.uniform4fv(this.addr,n)}function t_(e,t){let n=Eg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n_(e,t){let n=Eg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r_(e,t){let n=Eg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i_(e,t){e.uniform1iv(this.addr,t)}function a_(e,t){e.uniform2iv(this.addr,t)}function o_(e,t){e.uniform3iv(this.addr,t)}function s_(e,t){e.uniform4iv(this.addr,t)}function c_(e,t){e.uniform1uiv(this.addr,t)}function l_(e,t){e.uniform2uiv(this.addr,t)}function u_(e,t){e.uniform3uiv(this.addr,t)}function d_(e,t){e.uniform4uiv(this.addr,t)}function f_(e,t,n){let r=this.cache,i=t.length,a=kg(n,i);Dg(r,a)||(e.uniform1iv(this.addr,a),Og(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Gg(gg):hg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=kg(n,i);Dg(r,a)||(e.uniform1iv(this.addr,a),Og(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yg,a[e])}function m_(e,t,n){let r=this.cache,i=t.length,a=kg(n,i);Dg(r,a)||(e.uniform1iv(this.addr,a),Og(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Gg(_g):bg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function h_(e,t,n){let r=this.cache,i=t.length,a=kg(n,i);Dg(r,a)||(e.uniform1iv(this.addr,a),Og(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vg,a[e])}function g_(e){switch(e){case 5126:return Zg;case 35664:return Qg;case 35665:return $g;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return r_;case 5124:case 35670:return i_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return s_;case 5125:return c_;case 36294:return l_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return h_}}var __=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},v_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},y_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b_=/(\w+)(\])?(\[|\.)?/g;function x_(e,t){e.seq.push(t),e.map[t.id]=t}function S_(e,t,n){let r=e.name,i=r.length;for(b_.lastIndex=0;;){let a=b_.exec(r),o=b_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x_(n,l===void 0?new __(s,e,t):new v_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y_(s),x_(n,e)),n=e}}}var C_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T_=37297,E_=0;function D_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var O_=new ml;function k_(e){yl._getMatrix(O_,yl.workingColorSpace,e);let t=`mat3( ${O_.elements.map(e=>e.toFixed(4))} )`;switch(yl.getTransfer(e)){case yc:return[t,`LinearTransferOETF`];case bc:return[t,`sRGBTransferOETF`];default:return jc(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function A_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+D_(e.getShaderSource(t),r)}return i}function j_(e,t){let n=k_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var M_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function N_(e,t){let n=M_[t];return n===void 0?(jc(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var P_=new Q;function F_(){return yl.getLuminanceCoefficients(P_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${P_.x.toFixed(4)}, ${P_.y.toFixed(4)}, ${P_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function I_(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(z_).join(`
`)}function L_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function R_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function z_(e){return e!==``}function B_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function V_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function U_(e){return e.replace(H_,W_)}function W_(e,t){let n=Nh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return U_(n)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K_(e){return e.replace(G_,q_)}function q_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function J_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Y_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function X_(e){return Y_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Z_={302:`ENVMAP_MODE_REFRACTION`};function Q_(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Z_[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var $_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e1(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:$_[e.combine]||`ENVMAP_BLENDING_NONE`}function t1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=X_(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Q_(n),d=e1(n),f=I_(n),p=L_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(z_).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(z_).join(`
`),g.length>0&&(g+=`
`)):(h=[J_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(z_).join(`
`),g=[J_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Nh.tonemapping_pars_fragment,n.toneMapping===0?``:N_(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Nh.colorspace_pars_fragment,j_(`linearToOutputTexel`,n.outputColorSpace),F_(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(z_).join(`
`)),o=U_(o),o=B_(o,n),o=V_(o,n),s=U_(s),s=B_(s,n),s=V_(s,n),o=K_(o),s=K_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w_(i,i.VERTEX_SHADER,v),x=w_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=A_(i,b,`vertex`),n=A_(i,x,`fragment`);Mc(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):jc(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C_(i,m),w=R_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,T_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n1=0,r1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i1(e),t.set(e,n)),n}},i1=class{constructor(e){this.id=n1++,this.code=e,this.usedTimes=0}};function a1(e){return e===1030||e===37490||e===36285}function o1(e,t,n,r,i,a){let o=new Kl,s=new r1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&jc(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ph[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,N=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,P=i.transmission>0,ye=pe&&!!i.anisotropyMap,be=me&&!!i.clearcoatMap,xe=me&&!!i.clearcoatNormalMap,Se=me&&!!i.clearcoatRoughnessMap,Ce=N&&!!i.diffuseRoughnessMap,F=_e&&!!i.iridescenceMap,we=_e&&!!i.iridescenceThicknessMap,Te=ve&&!!i.sheenColorMap,Ee=ve&&!!i.sheenRoughnessMap,I=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=P&&!!i.transmissionMap,Ae=P&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yl.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?Le.length-1:null,envMapSize:ie?Le[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&a1(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:ye,clearcoat:me,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:N,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:F,iridescenceThicknessMap:we,sheen:ve,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:I,specularColorMap:De,specularIntensityMap:Oe,transmission:P,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&yl.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&yl.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ph[t];n=ym.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new t1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function s1(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||c1),r.length>1&&r.sort(t||l1),i.length>1&&i.sort(t||l1)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function d1(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new u1,e.set(t,[i])):n>=r.length?(i=new u1,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function f1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new gu};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new gu,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new gu,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new gu,groundColor:new gu};break;case`RectAreaLight`:n={color:new gu,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}function p1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var m1=0;function h1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g1(e){let t=new f1,n=p1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Q);let i=new Q,a=new Fl,o=new Fl;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(h1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=m1++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function _1(e){let t=new g1(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function v1(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _1(e),t.set(n,[a])):r>=i.length?(a=new _1(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],S1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],C1=new Fl,w1=new Q,T1=new Q;function E1(e,t,n){let r=new yf,i=new Z,a=new Z,o=new Al,s=new Tm,c=new Em,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Sm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:y1,fragmentShader:b1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fd;m.setAttribute(`position`,new Zu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new nf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(jc(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){jc(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){jc(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ml(i.x,i.y,{format:ws,type:ds,minFilter:ts,magFilter:ts,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Lf(i.x,i.y,us),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=bs,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Qo,d.map.depthTexture.magFilter=Qo}else l.isPointLight?(d.map=new Uh(i.x),d.map.depthTexture=new Rf(i.x,ls)):(d.map=new Ml(i.x,i.y),d.map.depthTexture=new Lf(i.x,i.y,ls)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=bs,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ts,d.map.depthTexture.magFilter=ts):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Qo,d.map.depthTexture.magFilter=Qo);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),w1.setFromMatrixPosition(l.matrixWorld),e.position.copy(w1),T1.copy(e.position),T1.add(x1[t]),e.up.copy(S1[t]),e.lookAt(T1),e.updateMatrixWorld(),n.makeTranslation(-w1.x,-w1.y,-w1.z),C1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(C1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ml(i.x,i.y,{format:ws,type:ds}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function D1(e,t){function n(){let t=!1,n=new Al,r=null,i=new Al(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Fc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gu(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Al().fromArray(ae),ce=new Al().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),P(!1),ye(1),de(e.CULL_FACE),_e(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function N(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Mc(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Mc(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Mc(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Mc(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),P(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function P(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function Se(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function F(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function we(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){Mc(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gu(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:N,setBlending:_e,setMaterial:ve,setFlipSided:P,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Me,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Ae,texStorage3D:je,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Ie,viewport:Le,reset:Be}}function O1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ec(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),jc(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&jc(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];jc(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||jc(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yc:yl.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,jc(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&ye(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)jc(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)jc(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[Yo]:e.REPEAT,[Xo]:e.CLAMP_TO_EDGE,[Zo]:e.MIRRORED_REPEAT},oe={[Qo]:e.NEAREST,[$o]:e.NEAREST_MIPMAP_NEAREST,[es]:e.NEAREST_MIPMAP_LINEAR,[ts]:e.LINEAR,[ns]:e.LINEAR_MIPMAP_NEAREST,[rs]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&jc(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=yl.getPrimaries(yl.workingColorSpace),r=o.colorSpace===``?null:yl.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===xs,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=kh(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else jc(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?jc(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=kh(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=yl.getPrimaries(yl.workingColorSpace),r=o.colorSpace===``?null:yl.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ce(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===xs,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?jc(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function N(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),N(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),N(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yl.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&jc(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Mc(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&jc(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),N(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=P,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function k1(e,t){function n(n,r=``){let i,a=yl.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,M1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sm({vertexShader:A1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nf(new lm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},N1=class extends Ic{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new M1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Z,C=null,w=null,T=new oh;T.viewport=new Al;let E=new oh;E.viewport=new Al;let D=[T,E],O=new ph,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new du,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new du,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new du,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&jc(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&jc(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xs:bs,a=_.stencil?ms:ls);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ml(d.textureWidth,d.textureHeight,{format:ys,type:is,depthTexture:new Lf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ml(f.framebufferWidth,f.framebufferHeight,{format:ys,type:is,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Bc*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new oh,o.layers.enable(n),o.viewport=new Al,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new zf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new jh;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},P1=new Fl,F1=new ml;F1.set(-1,0,0,0,1,0,0,0,1);function I1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,vm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(F1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function L1(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?jc(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):jc(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),z1=null;function B1(){return z1===null&&(z1=new of(R1,16,16,ws,ds),z1.name=`DFG_LUT`,z1.minFilter=ts,z1.magFilter=ts,z1.wrapS=Xo,z1.wrapT=Xo,z1.generateMipmaps=!1,z1.needsUpdate=!0),z1}var V1=class{constructor(e={}){let{canvas:t=Dc(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=is}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Es,Ts,Cs]),g=new Set([is,ls,ss,ms,fs,ps]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=_c;let j=0,ee=0,M=null,te=-1,ne=null,re=new Al,ie=new Al,ae=null,oe=new gu(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new Al(0,0,ce,le),me=new Al(0,0,ce,le),N=!1,he=new yf,ge=new xf,_e=!1,ve=!1,P=new Fl,ye=new Q,be=new Al,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ue:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),F===null){let t=`webgl2`;if(F=we(t,e),F===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Mc(`WebGLRenderer: `+e.message),e}function qe(){Te=new sg(F),Te.init(),We=new k1(F,Te),Ee=new Vh(F,Te,e,We),I=new D1(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),De=new ug(F),Oe=new s1,ke=new O1(F,Te,I,Oe,Ee,We,De),Ae=new og(T),je=new Mh(F),Ge=new zh(F,je),Me=new cg(F,je,De,Ge),Ne=new fg(F,Me,je,Ge,De),Ve=new dg(F,Ee,ke),Re=new Hh(Oe),Pe=new o1(T,Ae,Te,Ee,Ge,Re),Fe=new I1(T,Oe),Ie=new d1,Le=new v1(Te),Be=new Rh(T,Ae,I,Ne,p,s),ze=new E1(T,Ne,Ee),Ke=new L1(F,De,Ee,I),He=new Bh(F,Te,De),Ue=new lg(F,Te,De),De.programs=Pe.programs,T.capabilities=Ee,T.extensions=Te,T.properties=Oe,T.renderLists=Ie,T.shadowMap=ze,T.state=I,T.info=De}m!==1009&&(w=new mg(m,t.width,t.height,o,r,i));let Je=new N1(T,F);this.xr=Je,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){Je.isPresenting?jc(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Mc(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){jc(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.viewport(re.copy(pe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),I.scissor(ie.copy(me).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(e){I.setScissorTest(N=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Be.dispose(),Ie.dispose(),Le.dispose(),ke.dispose(),Oe.dispose(),Ae.dispose(),Ne.dispose(),Me.dispose(),Ge.dispose(),Ke.dispose(),Pe.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,rt),Je.removeEventListener(`sessionend`,it),at.stop()};function Ye(e){e.preventDefault(),kc(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){kc(`WebGLRenderer: Context Restored.`),E=!1;let e=De.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;qe(),De.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function Ze(e){Mc(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),L(t)}function L(e){$e(e),Oe.remove(e)}function $e(e){let t=Oe.get(e).programs;t!==void 0&&(t.forEach(function(e){Pe.releaseProgram(e)}),e.isShaderMaterial&&Pe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=je.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=Oe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Re.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ft(e,t,r),e.side=0,e.needsUpdate=!0,ft(e,t,r),e.side=2):ft(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Le.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),_e===!0&&Re.setGlobalState(this.clippingPlanes,t),D!==null&&ze.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];et(o,n,t,e),r.add(o)}else et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Oe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new jh;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,Je.setAnimationLoop(e),e===null?at.stop():at.start()},Je.addEventListener(`sessionstart`,rt),Je.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Mc(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Le.get(e,C.length),x.init(t),x.state.textureUnits=ke.getTextureUnits(),C.push(x),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(P,Cc,t.reversedDepth),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),b=Ie.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ot(e,t,-1/0,T.sortObjects)}ot(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),Se=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,Se&&Be.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Re.beginShadows();let i=x.state.shadowsArray;if(ze.render(i,e,t),_e===!0&&Re.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ct(n,r,e,i[t]);Se&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];st(b,e,n,n.viewport)}}else r.length>0&&ct(n,r,e,t),Se&&Be.render(e),st(b,e,t)}M!==null&&ee===0&&(ke.updateMultisampleRenderTarget(M),ke.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],ke.setTextureUnits(x.state.textureUnits),_e===!0&&Re.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ot(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(P);let i=Ne.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ne.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(P)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ot(i[e],t,n,r)}function st(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Re.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&lt(i,t,n),a.length>0&&lt(a,t,n),o.length>0&&lt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ml(1,1,{generateMipmaps:!0,type:e?ds:is,minFilter:rs,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yl.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),se=T.getClearAlpha(),se<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&Be.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Re.setGlobalState(T.clippingPlanes,r),lt(e,n,r),ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ut(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ut(o,t,n,s,l,c)}}function ut(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ft(e,t,n){t.isScene!==!0&&(t=xe);let r=Oe.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Pe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Pe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ht(e,s),d}else s.uniforms=Pe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Pe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Re.uniform),ht(e,s),r.needsLights=vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pt(e,t,n,r,i){let a=Oe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ft(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=Oe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gt(e,t,n,r,i){t.isScene!==!0&&(t=xe),ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:yl.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Oe.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;Re.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Re.numPlanes||v.numIntersection!==Re.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?pt(r,t,i,s,h):ft(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,ke),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,ke),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,ke),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,ke)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,ke))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,ke),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,ke),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,ke));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ve.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=B1()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&_t(j,k),a&&r.fog===!0&&Fe.refreshFogUniforms(j,a),Fe.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}C_.upload(F,mt(v),j,ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C_.upload(F,mt(v),j,ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,w),Ke.bind(n,w)}}return w}function _t(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=Oe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Oe.get(e.texture).__webglTexture=t,Oe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Oe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=Oe.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)ke.setupRenderTarget(e);else if(o.__hasExternalTextures)ke.rebindTextures(e,Oe.get(e.texture).__webglTexture,Oe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Oe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Oe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ke.useMultisampledRTT(e)===!1?Oe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=N;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=Oe.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Oe.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Oe.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1};function yt(e){let t=Oe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Mc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Oe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=yt(o);if(u.__formatReadable===!1){Mc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Mc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=M===null?null:Oe.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Oe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=yt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,We.convert(l),We.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:Oe.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pc(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ke.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(ke.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ke.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ke.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Oe.get(e),r=Oe.get(t),h=Oe.get(n.__renderTarget),g=Oe.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Oe.has(e)){let n=Oe.get(e),r=Oe.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){Oe.get(e).__webglFramebuffer===void 0&&ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ke.setTextureCube(e,0):e.isData3DTexture?ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ke.setTexture2DArray(e,0):ke.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Cc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yl._getDrawingBufferColorSpace(e),t.unpackColorSpace=yl._getUnpackColorSpace()}},H1={type:`change`},U1={type:`start`},W1={type:`end`},G1=new Ud,K1=new bd,q1=Math.cos(70*ul.DEG2RAD),J1=new Q,Y1=2*Math.PI,X1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Z1=1e-6,Q1=class extends Oh{constructor(e,t=null){super(e,t),this.state=X1.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:qo.ROTATE,MIDDLE:qo.DOLLY,RIGHT:qo.PAN},this.touches={ONE:Jo.ROTATE,TWO:Jo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new dl,this._lastTargetPosition=new Q,this._quat=new dl().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dh,this._sphericalDelta=new Dh,this._scale=1,this._panOffset=new Q,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new Q,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e0.bind(this),this._onPointerDown=$1.bind(this),this._onPointerUp=t0.bind(this),this._onContextMenu=c0.bind(this),this._onMouseWheel=i0.bind(this),this._onKeyDown=a0.bind(this),this._onTouchStart=o0.bind(this),this._onTouchMove=s0.bind(this),this._onMouseDown=n0.bind(this),this._onMouseMove=r0.bind(this),this._interceptControlDown=l0.bind(this),this._interceptControlUp=u0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=X1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(H1),this.update(),this.state=X1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;J1.copy(t).sub(this.target),J1.applyQuaternion(this._quat),this._spherical.setFromVector3(J1),this.autoRotate&&this.state===X1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Y1:n>Math.PI&&(n-=Y1),r<-Math.PI?r+=Y1:r>Math.PI&&(r-=Y1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(J1.setFromSpherical(this._spherical),J1.applyQuaternion(this._quatInverse),t.copy(this.target).add(J1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=J1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=J1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(G1.origin.copy(this.object.position),G1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(G1.direction))<q1?this.object.lookAt(this.target):(K1.setFromNormalAndCoplanarPoint(this.object.up,this.target),G1.intersectPlane(K1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Z1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Z1||this._lastTargetPosition.distanceToSquared(this.target)>Z1?(this.dispatchEvent(H1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Y1/60/60*this.autoRotateSpeed:Y1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){J1.setFromMatrixColumn(t,0),J1.multiplyScalar(-e),this._panOffset.add(J1)}_panUp(e,t){this.screenSpacePanning===!0?J1.setFromMatrixColumn(t,1):(J1.setFromMatrixColumn(t,0),J1.crossVectors(this.object.up,J1)),J1.multiplyScalar(e),this._panOffset.add(J1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;J1.copy(r).sub(this.target);let i=J1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y1*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Y1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Y1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Y1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Y1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y1*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function e0(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function t0(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(W1),this.state=X1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function n0(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=X1.DOLLY;break;case qo.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=X1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=X1.ROTATE}break;case qo.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=X1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=X1.PAN}break;default:this.state=X1.NONE}this.state!==X1.NONE&&this.dispatchEvent(U1)}function r0(e){switch(this.state){case X1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case X1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case X1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function i0(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===X1.NONE&&(e.preventDefault(),this.dispatchEvent(U1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(W1))}function a0(e){this.enabled!==!1&&this._handleKeyDown(e)}function o0(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Jo.ROTATE:if(this.enableRotate===!1){this.state=X1.NONE;break}this._handleTouchStartRotate(e),this.state=X1.TOUCH_ROTATE;break;case Jo.PAN:if(this.enablePan===!1){this.state=X1.NONE;break}this._handleTouchStartPan(e),this.state=X1.TOUCH_PAN;break;default:this.state=X1.NONE}break;case 2:switch(this.touches.TWO){case Jo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=X1.TOUCH_DOLLY_PAN;break;case Jo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=X1.TOUCH_DOLLY_ROTATE;break;default:this.state=X1.NONE}break;default:this.state=X1.NONE}this.state!==X1.NONE&&this.dispatchEvent(U1)}function s0(e){switch(this._trackPointer(e),this.state){case X1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case X1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case X1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case X1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=X1.NONE}}function c0(e){this.enabled!==!1&&e.preventDefault()}function l0(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function u0(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var d0=Qt({token:null,name:``,rolle:``}),f0=()=>d0.rolle===`chef`,p0=Qt({meldung:null,frage:null,dunkel:!1});function m0(){try{let e=localStorage.getItem(`lager.thema`);if(e===`hell`||e===`dunkel`)return e}catch{}return window.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dunkel`:`hell`}function h0(e){p0.dunkel=e===`dunkel`,document.documentElement.dataset.thema=e;try{localStorage.setItem(`lager.thema`,e)}catch{}}h0(m0());var g0=Qt({version:0}),_0;function v0(e,t=`ok`,n=null){clearTimeout(_0),p0.meldung={text:e,art:t,knopf:n},_0=setTimeout(()=>p0.meldung=null,n?12e3:t===`fehler`?6e3:3e3)}function y0(e,t=`Ja`,n=!0){return new Promise(r=>{p0.frage={text:e,knopf:t,gefahr:n,antwort:r}})}function b0(){g0.version++}async function x0(e,{method:t=`GET`,body:n}={}){let r={};n!==void 0&&(r[`Content-Type`]=`application/json`),d0.token&&(r[`X-Token`]=d0.token);let i;try{i=await fetch(e,{method:t,headers:r,body:n===void 0?void 0:JSON.stringify(n)})}catch{throw Error(`Keine Verbindung zum Lager-Programm. Läuft das schwarze Fenster noch?`)}if(i.status===401&&d0.token)throw d0.token=null,d0.name=``,d0.rolle=``,Error(`Die Anmeldung ist abgelaufen. Bitte erneut mit PIN anmelden.`);let a=null;try{a=await i.json()}catch{}if(!i.ok){let e=Error(a?.fehler||`Serverfehler ${i.status}`);throw e.code=a?.code,e.daten=a,e}return a}async function S0(e,t){try{return await x0(e,t)}catch(e){return v0(e.message,`fehler`),null}}var C0={tuer:{name:`Tür`,wand:!0,farbe:`#0f766e`,breite:90,tiefe:10,hoehe:200},fenster:{name:`Fenster`,wand:!0,farbe:`#0284c7`,breite:120,tiefe:10,hoehe:120},werkbank:{name:`Werkbank`,wand:!1,farbe:`#a16207`,breite:200,tiefe:80,hoehe:90},regal_eigen:{name:`Regal (Eigenbedarf)`,wand:!1,farbe:`#64748b`,breite:100,tiefe:40,hoehe:200},schrank:{name:`Schrank`,wand:!1,farbe:`#7c3aed`,breite:100,tiefe:60,hoehe:200},tisch:{name:`Tisch`,wand:!1,farbe:`#ca8a04`,breite:160,tiefe:80,hoehe:75},saeule:{name:`Säule`,wand:!1,farbe:`#334155`,breite:40,tiefe:40,hoehe:300},sonstiges:{name:`Hindernis`,wand:!1,farbe:`#be185d`,breite:100,tiefe:100,hoehe:100}},w0=Object.keys(C0).filter(e=>C0[e].wand),T0=Object.keys(C0).filter(e=>!C0[e].wand);function E0(e){return!!C0[e?.typ]?.wand}function D0(e){return e.bezeichnung?.trim()||C0[e.typ]?.name||`Element`}function O0(e,t,n,r,i){switch(e){case`hinten`:return[t,n];case`links`:return[n,t];case`rechts`:return[r-n,t];default:return[t,i-n]}}function k0(e,t){return Number(e===`vorne`||e===`hinten`?t.breite:t.tiefe)}function A0(e){let t=(e.anschlag??`links`)===`links`;return e.wand===`hinten`||e.wand===`rechts`?t:!t}function j0(e){return e.oeffnet===`aussen`?-1:1}var M0=K(`<button> </button>`),N0=K(`<button class="einzeln stark svelte-1lgfx4j">✕ Vollbild beenden</button>`),P0=K(`<button class="einzeln stark svelte-1lgfx4j">⛶ Vollbild</button>`),F0=K(`<button class="einzeln svelte-1lgfx4j">↻ Nochmal</button>`),I0=K(`<span class="hinweis svelte-1lgfx4j">Kein freier Weg gefunden – Gang zu eng?</span>`),L0=K(`<div class="leiste unten svelte-1lgfx4j"><div class="gruppe svelte-1lgfx4j" role="group" aria-label="Weg zum Fach"><span class="svelte-1lgfx4j">Weg</span> <!></div> <!> <!></div>`),R0=K(`<div><div class="leiste oben svelte-1lgfx4j"><div class="gruppe svelte-1lgfx4j" role="group" aria-label="Wände"><span class="svelte-1lgfx4j">Wände</span> <!></div> <div class="rechts svelte-1lgfx4j"><button class="einzeln svelte-1lgfx4j">Ansicht zurücksetzen</button> <!></div></div> <!> <div class="hilfe svelte-1lgfx4j">Ziehen = drehen · Mausrad / zwei Finger = zoomen · Rechte Maustaste / zwei Finger schieben = verschieben</div></div>`);function z0(e,t){We(t,!0);let n=yo(t,`elemente`,19,()=>[]),r=yo(t,`ziel`,3,null),i=yo(t,`markiert`,3,null),a=yo(t,`weg`,3,null),o=yo(t,`hoehe`,3,420);function s(e,t){try{return localStorage.getItem(e)??t}catch{return t}}function c(e,t){try{localStorage.setItem(e,t)}catch{}}let l=R(Qt(s(`lager3d-waende`,`auto`))),u=R(Qt(s(`lager3d-weg`,`person`))),d,f,p,h,g,_,v,y,b=[],x=[],S=[],C=!0,w=0,T=R(!1),E=.01,D=0xdc2626,O=L(()=>new Set(Array.isArray(i())?i():i()==null?[]:[i()])),k=L(()=>Math.max(2.6,...t.regale.map(e=>Number(e.hoehe)*E+.3)));function A(e){let t=Number(e.drehung)===90||Number(e.drehung)===270;return{bw:Number(t?e.tiefe:e.breite),bt:Number(t?e.breite:e.tiefe)}}function j(e){let{bw:t,bt:n}=A(e);return new Q((Number(e.x)+t/2)*E,0,(Number(e.y)+n/2)*E)}function ee(e){let t=Number(e.drehung)*Math.PI/180;return new Q(-Math.sin(t),0,Math.cos(t))}function M(e,t=`#1e293b`,n=.5){let r=document.createElement(`canvas`),i=r.getContext(`2d`);i.font=`bold 96px system-ui, sans-serif`;let a=Math.ceil(i.measureText(e).width)+60;r.width=a,r.height=140,i.font=`bold 96px system-ui, sans-serif`,i.fillStyle=t,i.beginPath(),i.roundRect(0,0,a,140,28),i.fill(),i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,a/2,74);let o=new If(r);o.colorSpace=_c;let s=new Ld(new Cd({map:o,depthTest:!1}));return s.scale.set(a/140*n,n,1),s.renderOrder=10,s}function te(e,t,n){let i=new lu,a=e.breite*E,o=e.tiefe*E,s=e.hoehe*E,c=t||n,l=new wm({color:c?4144966:0x9a9aa3,roughness:.7}),u=new wm({color:c?6583435:0xcfcfd4,roughness:.8,transparent:!!r()&&!t,opacity:r()&&!t?.55:1}),d=.04;for(let e of[-1,1])for(let t of[-1,1]){let n=new nf(new Bf(d,s,d),l);n.position.set(e*(a/2-d/2),s/2,t*(o/2-d/2)),i.add(n)}for(let t=0;t<=e.ebenen;t++){let n=t===0?.06:s/e.ebenen*t,r=new nf(new Bf(a,.025,o),u);r.position.set(0,n,0),i.add(r)}for(let t=1;t<e.faecher;t++){let n=new nf(new Bf(.015,s,o*.95),u);n.position.set(-a/2+a/e.faecher*t,s/2,0),i.add(n)}if(e.zugang!==`beidseitig`){let e=new nf(new Bf(a,s,.01),new wm({color:0xe2e8f0,transparent:!0,opacity:r()&&!t?.3:.7}));e.position.set(0,s/2,-o/2),i.add(e)}if(t&&r()){let t=a/e.faecher,n=s/e.ebenen,c=new nf(new Bf(t*.9,n*.82,o*.9),new wm({color:D,emissive:D,emissiveIntensity:.5,transparent:!0,opacity:.85}));c.position.set(-a/2+t*(r().spalte-.5),n*(r().ebene-1)+n/2+.02,.02),i.add(c);let l=new Pf(new Jf(c.geometry),new Sf({color:8330525}));l.position.copy(c.position),i.add(l),b.push({art:`fach`,obj:c})}i.position.copy(j(e)),i.rotation.y=-Number(e.drehung)*Math.PI/180;let f=M(e.name,t?`#dc2626`:c?`#1e293b`:`#64748b`,t?.45:.32);if(f.position.set(i.position.x,s+(t?.95:.3),i.position.z),p.add(f),t){let e=new nf(new Uf(.16,.38,24),new wm({color:D,emissive:D,emissiveIntensity:.4}));e.rotation.x=Math.PI,e.position.set(i.position.x,s+.45,i.position.z),p.add(e),b.push({art:`pfeil`,obj:e,basis:s+.45})}p.add(i)}function ne(){let e=t.raum.breite*E,r=t.raum.tiefe*E,i=new nf(new lm(e,r),new wm({color:p0.dunkel?1908002:0xf8f8f9,roughness:1}));i.rotation.x=-Math.PI/2,i.position.set(e/2,0,r/2),p.add(i);let a=[];for(let t=1;t<e;t++)a.push(t,.002,0,t,.002,r);for(let t=1;t<r;t++)a.push(0,.002,t,e,.002,t);let o=new fd;o.setAttribute(`position`,new ed(a,3)),p.add(new Pf(o,new Sf({color:p0.dunkel?2894899:0xe6e6ea}))),x=[];let s=W(l)===`niedrig`?.5:W(k),c=.1,u={hinten:{normale:new Q(0,0,-1),punkt:new Q(e/2,0,0)},vorne:{normale:new Q(0,0,1),punkt:new Q(e/2,0,r)},links:{normale:new Q(-1,0,0),punkt:new Q(0,0,r/2)},rechts:{normale:new Q(1,0,0),punkt:new Q(e,0,r/2)}};for(let i of[`hinten`,`vorne`,`links`,`rechts`]){let a=k0(i,t.raum)*E,o=i===`links`||i===`rechts`,d=n().filter(e=>E0(e)&&e.wand===i).map(e=>{let t=Number(e.pos)*E,n=t+Number(e.breite)*E;return e.typ===`tuer`?{a:t,b:n,unten:0,oben:Math.min(s,(Number(e.hoehe)||200)*E)}:{a:t,b:n,unten:Math.min(s,.9),oben:Math.min(s,.9+(Number(e.hoehe)||120)*E)}}).sort((e,t)=>e.a-t.a),f=[],m=0;for(let e of d)e.a>m&&f.push([m,e.a,0,s]),e.unten>0&&f.push([e.a,e.b,0,e.unten]),e.oben<s&&f.push([e.a,e.b,e.oben,s]),m=Math.max(m,e.b);m<a&&f.push([m,a,0,s]);let h=new wm({color:W(l)===`niedrig`?5395035:p0.dunkel?3421244:0xe2e2e6,roughness:.95,transparent:!0,opacity:W(l)===`niedrig`?.35:W(l)===`durchsichtig`?.18:1,depthWrite:W(l)===`auto`,side:2}),g=new Sf({color:9741240,transparent:!0,opacity:W(l)===`auto`?1:.5}),_=new lu;for(let[t,n,a,s]of f){if(n-t<.005||s-a<.005)continue;let[l,u]=O0(i,(t+n)/2,-.05,e,r),d=new Bf(o?c:n-t,s-a,o?n-t:c),f=new nf(d,h);f.position.set(l,(a+s)/2,u),_.add(f);let p=new Pf(new Jf(d),g);p.position.copy(f.position),_.add(p)}p.add(_),x.push({gruppe:_,mat:h,kantenMat:g,...u[i]})}if(!n().some(e=>e.typ===`tuer`)){let t=M(`vorne`,`#94a3b8`,.28);t.position.set(e/2,.15,r+.4),p.add(t)}}function re(){if(W(l)!==`auto`||!x.length)return;let e=x.map(e=>h.position.clone().sub(e.punkt).dot(e.normale)),t=Math.max(...e);x.forEach((n,r)=>{let i=e[r],a=i>0&&i===t;n.gruppe.visible=!a;let o=i>0&&!a&&i>t*.35;n.mat.opacity=o?.22:1,n.mat.depthWrite=!o})}function ie(e){let n=C0[e.typ]??C0.sonstiges,r=new gu(n.farbe),i=t.raum.breite*E,a=t.raum.tiefe*E,o=e.wand===`links`||e.wand===`rechts`,s=(t,n)=>O0(e.wand,t,n,i,a);if(E0(e)){let t=e.pos*E,i=e.breite*E,[a,c]=s(t+i/2,0);if(e.typ===`tuer`){let l=(e.hoehe||200)*E,u=new wm({color:r});for(let e of[t,t+i]){let[t,n]=s(e,-.05),r=new nf(new Bf(o?.12:.06,l,o?.06:.12),u);r.position.set(t,l/2,n),p.add(r)}let[d,f]=s(t+i/2,-.05),m=new nf(new Bf(o?.12:i+.06,.06,o?i+.06:.12),u);m.position.set(d,l,f),p.add(m);let h=A0(e)?t:t+i,g=A0(e)?t+i:t,_=j0(e),v=80*Math.PI/180,[y,b]=s(h,0),[x,S]=s(h+(g-h)*Math.cos(v),_*i*Math.sin(v)),C=new nf(new Bf(Math.hypot(x-y,S-b),l*.97,.035),new wm({color:6220500,transparent:!0,opacity:.55}));C.position.set((y+x)/2,l*.97/2,(b+S)/2),C.rotation.y=-Math.atan2(S-b,x-y),p.add(C);let w=new Pf(new Jf(C.geometry),new Sf({color:r}));w.position.copy(C.position),w.rotation.copy(C.rotation),p.add(w);let T=[];for(let e=0;e<=24;e++){let t=Math.PI/2*(e/24),[n,r]=s(h+(g-h)*Math.cos(t),_*i*Math.sin(t));T.push(new Q(n,.006,r))}p.add(new Af(new fd().setFromPoints(T),new Sf({color:r})));let[D,O]=s(t+i/2,Math.min(i,1)/2),k=new nf(new lm(o?Math.min(i,1):i,o?i:Math.min(i,1)),new wm({color:0x99f6e4,transparent:!0,opacity:.55}));k.rotation.x=-Math.PI/2,k.position.set(D,.004,O),p.add(k);let A=M(D0(e),n.farbe,.3);A.position.set(a,l+.3,c),p.add(A)}else{let l=.9,u=(e.hoehe||120)*E,[d,f]=s(t+i/2,-.05),m=new nf(new Bf(o?.02:i,u,o?i:.02),new wm({color:8246268,transparent:!0,opacity:.45}));m.position.set(d,l+u/2,f),p.add(m);let h=new Pf(new Jf(m.geometry),new Sf({color:r}));h.position.copy(m.position),p.add(h);let g=M(D0(e),n.farbe,.24);g.position.set(a,l+u+.25,c),p.add(g)}return}let c=e.breite*E,l=e.tiefe*E,u=e.hoehe*E,d=new lu,f=new wm({color:r,roughness:.8,transparent:!0,opacity:.8});if(e.typ===`werkbank`||e.typ===`tisch`){let e=new nf(new Bf(c,.05,l),f);e.position.y=u-.025,d.add(e);for(let e of[-1,1])for(let t of[-1,1]){let n=new nf(new Bf(.05,u-.05,.05),f);n.position.set(e*(c/2-.05),(u-.05)/2,t*(l/2-.05)),d.add(n)}}else if(e.typ===`regal_eigen`){for(let e of[-1,1])for(let t of[-1,1]){let n=new nf(new Bf(.04,u,.04),f);n.position.set(e*(c/2-.02),u/2,t*(l/2-.02)),d.add(n)}let e=Math.max(2,Math.round(u/.45));for(let t=0;t<=e;t++){let n=new nf(new Bf(c,.02,l),f);n.position.y=t===0?.05:u/e*t,d.add(n)}}else{let t=new nf(new Bf(c,u,l),e.typ===`saeule`?new wm({color:r,roughness:.9}):f);t.position.y=u/2,d.add(t);let n=new Pf(new Jf(t.geometry),new Sf({color:1976635}));n.position.copy(t.position),d.add(n)}d.position.copy(j(e)),d.rotation.y=-Number(e.drehung)*Math.PI/180,p.add(d);let m=M(D0(e),n.farbe,.22);m.position.set(d.position.x,Math.min(u,2.6)+.25,d.position.z),p.add(m)}function ae(e){let t=e.map(([e,t])=>new Q(e*E,0,t*E)),n=[0];for(let e=1;e<t.length;e++)n.push(n[e-1]+t[e].distanceTo(t[e-1]));let r=n.at(-1);function i(e){e=Math.max(0,Math.min(r,e));let i=1;for(;i<t.length-1&&n[i]<e;)i++;let a=t[i-1],o=t[i],s=n[i]-n[i-1]||1,c=(e-n[i-1])/s,l=a.clone().lerp(o,c),u=o.clone().sub(a).normalize();return{pos:l,winkel:Math.atan2(u.x,u.z)}}return{gesamt:r,an:i,punkte:t}}function oe(){let e=new Tp;e.moveTo(0,.13),e.lineTo(.11,-.02),e.lineTo(.06,-.02),e.lineTo(0,.06),e.lineTo(-.06,-.02),e.lineTo(-.11,-.02),e.closePath();let t=new dm(e);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t}function se(e,t=.95,n=!0){let r=.32,i=Math.floor(e.gesamt/r)+1,a=new Wd({color:0xea580c,transparent:!0,opacity:t,depthWrite:!1}),o=new hf(oe(),a,i);o.renderOrder=3,p.add(o);let s=new cu;S.push(t=>{let a=n?t*.7%r:0;for(let t=0;t<i;t++){let n=a+t*r;if(n>e.gesamt)s.scale.set(0,0,0);else{let{pos:t,winkel:r}=e.an(n);s.position.set(t.x,.012,t.z),s.rotation.set(0,r,0),s.scale.setScalar(1)}s.updateMatrix(),o.setMatrixAt(t,s.matrix)}o.instanceMatrix.needsUpdate=!0})}function ce(e){let t=.55,n=Math.floor(e.gesamt/t),r=new Vf(1,20),i=[];for(let a=1;a<=n;a++){let{pos:n,winkel:o}=e.an(a*t),s=a%2?1:-1,c=new lu,l=new Wd({color:1976635,transparent:!0,opacity:0,depthWrite:!1}),u=new nf(r,l);u.scale.set(.045,.075,1),u.position.set(0,0,.04);let d=new nf(r,l);d.scale.set(.035,.04,1),d.position.set(0,0,-.07);for(let e of[u,d])e.rotation.x=-Math.PI/2,c.add(e);c.position.set(n.x+Math.cos(o)*.09*s,.011,n.z-Math.sin(o)*.09*s),c.rotation.y=o,p.add(c),i.push(l)}let a=.32,o=i.length*a+2.5;S.push(e=>{let t=e%o;i.forEach((e,n)=>{let r=t-n*a;e.opacity=r<0?0:Math.max(.25,.85-r*.06)})})}function le(){let e=new lu,t=new wm({color:0xf1c27d,roughness:.8}),n=new wm({color:2450411,roughness:.7}),r=new wm({color:1976635,roughness:.8}),i=(e,t,n)=>{let r=new lu,i=new nf(new Bf(e,t,e),n);return i.position.y=-t/2,r.add(i),r},a=i(.13,.85,r),o=i(.13,.85,r);a.position.set(-.09,.88,0),o.position.set(.09,.88,0);let s=new nf(new Bf(.38,.6,.22),n);s.position.y=1.18;let c=new nf(new pm(.12,20,16),t);c.position.y=1.62;let l=i(.09,.62,n),u=i(.09,.62,n);l.position.set(-.25,1.45,0),u.position.set(.25,1.45,0),e.add(a,o,s,c,l,u);let d=new nf(new Bf(.26,.2,.22),new wm({color:0xb45309,roughness:.9}));return d.visible=!1,p.add(e,d),{p:e,beinL:a,beinR:o,armL:l,armR:u,paket:d}}function ue(){if(!a()||!a().punkte?.length||W(u)===`aus`)return;let e=ae(a().punkte),n=e.punkte.at(-1),i=new nf(new um(.22,.3,40),new Wd({color:D,transparent:!0,opacity:.8,side:2,depthWrite:!1}));if(i.rotation.x=-Math.PI/2,i.position.set(n.x,.013,n.z),p.add(i),S.push(e=>{let t=1+.25*Math.sin(e*4);i.scale.set(t,t,t)}),W(u)===`pfeile`&&se(e),W(u)===`spuren`&&ce(e),W(u)!==`person`)return;se(e,.35,!1);let o=le(),s=1.1,c=e.gesamt/s,l=Math.atan2(a().blick[0],a().blick[1]);t.regale.find(e=>e.id===r()?.regal_id);let d=new Q(a().fach[0]*E,a().griffHoehe*E,a().fach[1]*E),f=Math.max(.3,a().griffHoehe*E),m=Math.min(Math.PI*.95,Math.max(.5,Math.acos(Math.max(-1,Math.min(1,(1.45-f)/.75))))),h=c+.5+.8+.8+2.2,g=e=>e*e*(3-2*e);S.push(t=>{let n=t%h,{p:r,beinL:i,beinR:a,armL:u,armR:f,paket:p}=o;if(n<c){let{pos:t,winkel:o}=e.an(n*s);r.position.set(t.x,0,t.z),r.rotation.y=o;let c=Math.sin(n*s*6.5)*.5;i.rotation.x=c,a.rotation.x=-c,u.rotation.x=-c*.7,f.rotation.x=c*.7,p.visible=!1;return}i.rotation.x=a.rotation.x=0,u.rotation.x=0;let _=e.an(e.gesamt);r.position.set(_.pos.x,0,_.pos.z);let v=n-c;if(v<.5){let e=l-_.winkel;e=Math.atan2(Math.sin(e),Math.cos(e)),r.rotation.y=_.winkel+e*g(v/.5),f.rotation.x=0,p.visible=!1;return}if(r.rotation.y=l,new Q(.25,1.45,0).applyAxisAngle(new Q(0,1,0),l).add(r.position),v<1.3){f.rotation.x=-m*g((v-.5)/.8),p.visible=!1;return}f.rotation.x=-m,p.visible=!0;let y=new Q(.25,1.45-Math.cos(m)*.62,Math.sin(m)*.62).applyAxisAngle(new Q(0,1,0),l).add(r.position);if(v<2.1){p.position.copy(d).lerp(y,g((v-1.3)/.8)),p.rotation.y=l;return}let b=g(Math.min(1,(v-2.1)/.6));f.rotation.x=-m*(1-b)-.9*b;let x=new Q(0,1.1,.3).applyAxisAngle(new Q(0,1,0),l).add(r.position);p.position.copy(y).lerp(x,b)})}function de(){let e=t.raum.breite*E,n=t.raum.tiefe*E,i=t.regale.find(e=>e.id===(r()?.regal_id??(W(O).size===1?[...W(O)][0]:null)));if(i&&a()?.punkte?.length&&W(u)!==`aus`){let e=a().punkte.map(([e,t])=>new Q(e*E,0,t*E)),t=new Nu().setFromPoints([...e,j(i)]),n=t.getCenter(new Q),r=t.getSize(new Q),o=Math.max(r.x,r.z,3),s=new Q(-a().blick[0],0,-a().blick[1]);h.position.set(n.x+s.x*o*.95,o*.95+2.4,n.z+s.z*o*.95),g.target.set(n.x,.4,n.z)}else if(i){let e=j(i),t=ee(i),n=Math.max(4,i.breite*E*2),r=new Q(e.x,i.hoehe*E*.6,e.z);h.position.set(e.x+t.x*n+t.z*1.4,i.hoehe*E+2.2,e.z+t.z*n-t.x*1.4),g.target.copy(r)}else h.position.set(e/2,Math.max(e,n)*.9,n+Math.max(e,n)*.55),g.target.set(e/2,0,n/2);g.update()}function fe(e=!0){b=[],S=[],p=new vu,p.background=new gu(p0.dunkel?1184277:0xefeff1),p.add(new Jm(0xffffff,p0.dunkel?4144966:0x9ca3af,p0.dunkel?1.25:1.6));let i=new lh(0xffffff,1.4);i.position.set(3,8,6),p.add(i),ne();for(let e of t.regale)te(e,r()?.regal_id===e.id,W(O).has(e.id));for(let e of n())ie(e);ue(),e&&de(),w=y.getElapsedTime()}function pe(){p?.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose())})}function me(){if(v=requestAnimationFrame(me),!C)return;let e=y.getElapsedTime();for(let t of b)t.art===`fach`&&(t.obj.material.emissiveIntensity=.35+.35*(.5+.5*Math.sin(e*4))),t.art===`pfeil`&&(t.obj.position.y=t.basis+.12*Math.sin(e*3));let t=e-w;for(let e of S)e(t);g.update(),re(),f.render(p,h)}function N(){let e=d.clientWidth,t=W(T)?d.clientHeight||window.innerHeight:o();e&&t&&(f.setSize(e,t,!1),h.aspect=e/t,h.updateProjectionMatrix())}async function he(){z(T,!0);try{d.requestFullscreen?await d.requestFullscreen():d.webkitRequestFullscreen&&d.webkitRequestFullscreen()}catch{}requestAnimationFrame(N)}async function ge(){if(z(T,!1),document.fullscreenElement||document.webkitFullscreenElement)try{await(document.exitFullscreen?.()??document.webkitExitFullscreen?.())}catch{}requestAnimationFrame(N)}function _e(){!(document.fullscreenElement||document.webkitFullscreenElement)&&W(T)&&(z(T,!1),requestAnimationFrame(N))}function ve(e){W(T)&&e.key===`Escape`&&(e.stopImmediatePropagation(),ge())}function be(){de()}function xe(){w=y.getElapsedTime()}function Se(e){z(l,e,!0),c(`lager3d-waende`,e)}function Ce(e){z(u,e,!0),c(`lager3d-weg`,e)}bo(()=>{y=new Eh,f=new V1({antialias:!0}),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.appendChild(f.domElement),h=new oh(45,1,.05,200),g=new Q1(h,f.domElement),g.enableDamping=!0,g.maxPolarAngle=Math.PI/2-.05,g.minDistance=1,g.maxDistance=40,fe(),N(),_=new ResizeObserver(N),_.observe(d);let e=new IntersectionObserver(([e])=>C=e.isIntersecting);return e.observe(d),v=requestAnimationFrame(me),document.addEventListener(`fullscreenchange`,_e),document.addEventListener(`webkitfullscreenchange`,_e),window.addEventListener(`keydown`,ve,!0),window.addEventListener(`resize`,N),()=>{e.disconnect(),document.removeEventListener(`fullscreenchange`,_e),document.removeEventListener(`webkitfullscreenchange`,_e),window.removeEventListener(`keydown`,ve,!0),window.removeEventListener(`resize`,N)}});let F=!0,we,Te=``;$n(()=>{JSON.stringify([t.raum,t.regale,n(),r(),[...W(O)],a(),W(l),W(u),p0.dunkel]);let e=JSON.stringify([r(),[...W(O)],a()?.punkte?.length,W(u)]);F?(F=!1,Te=e):f&&(clearTimeout(we),we=setTimeout(()=>{pe();let t=e!==Te;Te=e,fe(t)},120))}),xo(()=>{cancelAnimationFrame(v),clearTimeout(we),_?.disconnect(),g?.dispose(),pe(),f?.dispose()});var Ee={vollbildAn:he,neuAusrichten:be},I=R0();let De;var Oe=B(I),ke=B(Oe);ka(H(B(ke),2),16,()=>[[`auto`,`Automatisch`],[`durchsichtig`,`Durchsichtig`],[`niedrig`,`Niedrig`]],xa,(e,t)=>{var n=L(()=>m(t,2));let r=()=>W(n)[0],i=()=>W(n)[1];var a=M0();let o;var s=V(a,!0);U(()=>{o=Ra(a,1,`svelte-1lgfx4j`,null,o,{an:W(l)===r()}),J(s,i())}),G(`click`,a,()=>Se(r())),q(e,a)}),P(ke);var Ae=H(ke,2),je=B(Ae),Me=H(je,2),Ne=e=>{var t=N0();G(`click`,t,ge),q(e,t)},Pe=e=>{var t=P0();G(`click`,t,he),q(e,t)};Y(Me,e=>{W(T)?e(Ne):e(Pe,-1)}),P(Ae),P(Oe);var Fe=H(Oe,2),Ie=e=>{var t=L0(),n=B(t);ka(H(B(n),2),16,()=>[[`person`,`Person`],[`pfeile`,`Pfeile`],[`spuren`,`Fußspuren`],[`aus`,`Aus`]],xa,(e,t)=>{var n=L(()=>m(t,2));let r=()=>W(n)[0],i=()=>W(n)[1];var a=M0();let o;var s=V(a,!0);U(()=>{o=Ra(a,1,`svelte-1lgfx4j`,null,o,{an:W(u)===r()}),J(s,i())}),G(`click`,a,()=>Ce(r())),q(e,a)}),P(n);var r=H(n,2),i=e=>{var t=F0();G(`click`,t,xe),q(e,t)};Y(r,e=>{W(u)!==`aus`&&e(i)});var o=H(r,2),s=e=>{q(e,I0())};Y(o,e=>{a().ok||e(s)}),P(t),q(e,t)};return Y(Fe,e=>{a()&&e(Ie)}),ye(2),P(I),go(I,e=>d=e,()=>d),U(()=>{De=Ra(I,1,`drei svelte-1lgfx4j`,null,De,{vollbild:W(T)}),Ba(I,`height: ${W(T)?`100%`:o()+`px`}`)}),G(`click`,je,be),q(e,I),Ge(Ee)}Wi([`click`]);var B0=K(`<p class="hinweis svelte-16x1xid">Noch keine Regale angelegt. Bitte zuerst unter Verwaltung → Lagerplan Regale anlegen.</p>`),V0=K(`<button type="button"> </button>`),H0=K(`<p class="beschr svelte-16x1xid"> </p>`),U0=K(`<button type="button"><span class="nr svelte-16x1xid"> </span> <span class="bel svelte-16x1xid"><!></span></button>`),W0=K(`<span class="ebene svelte-16x1xid"> </span> <!>`,1),G0=K(`<!> <div class="regal svelte-16x1xid"><!> <span></span> <span class="boden svelte-16x1xid">Boden · Fächer von unten gezählt · Abschnitte von links (von vorne gesehen)</span></div>`,1),K0=K(`<div class="wahl regale svelte-16x1xid"></div> <!>`,1);function q0(e,t){We(t,!0);let n=yo(t,`wert`,15,null),r=yo(t,`aktuell`,3,null),i=R(null);$n(()=>{if(W(i)!==null)return;let e=n()??r(),a=t.regale.find(t=>t.faecherliste.some(t=>t.id===e));z(i,a?a.id:t.regale[0]?.id??null,!0)});let a=n();$n(()=>{if(n()===a)return;a=n();let e=t.regale.find(e=>e.faecherliste.some(e=>e.id===n()));e&&e.id!==W(i)&&z(i,e.id,!0)});let o=L(()=>t.regale.find(e=>e.id===W(i))),s=L(()=>{if(!W(o))return[];let e=[];for(let t=W(o).ebenen;t>=1;t--)e.push({ebene:t,faecher:W(o).faecherliste.filter(e=>e.ebene===t).sort((e,t)=>e.spalte-t.spalte)});return e});var c=ra(),l=dn(c),u=e=>{q(e,B0())},d=e=>{var a=K0(),c=dn(a);ka(c,21,()=>t.regale,e=>e.id,(e,t)=>{var n=V0();let r;var a=V(n,!0);U(()=>{r=Ra(n,1,``,null,r,{an:W(t).id===W(i)}),J(a,W(t).name)}),G(`click`,n,()=>z(i,W(t).id,!0)),q(e,n)}),P(c);var l=H(c,2),u=e=>{var t=G0(),i=dn(t),a=e=>{var t=H0(),n=V(t,!0);U(()=>J(n,W(o).beschreibung)),q(e,t)};Y(i,e=>{W(o).beschreibung&&e(a)});var c=H(i,2),l=B(c);ka(l,17,()=>W(s),e=>e.ebene,(e,t)=>{var i=W0(),a=dn(i),s=V(a);ka(H(a,2),17,()=>W(t).faecher,e=>e.id,(e,t)=>{var i=U0();let a;var s=B(i),c=V(s),l=H(s,2),u=B(l),d=e=>{q(e,na(`liegt hier`))},f=e=>{var n=na();U(()=>J(n,`${W(t).stueck??``} Geräte drin`)),q(e,n)},p=e=>{q(e,na(`leer`))};Y(u,e=>{W(t).id===r()?e(d):W(t).eintraege?e(f,1):e(p,-1)}),P(l),P(i),U(()=>{a=Ra(i,1,`fach svelte-16x1xid`,null,a,{an:W(t).id===n(),aktuell:W(t).id===r()}),i.disabled=W(t).id===r(),J(c,`Fach ${W(t).ebene??``}${W(o).faecher>1?` · Abschnitt ${W(t).spalte}`:``}`)}),G(`click`,i,()=>n(W(t).id)),q(e,i)}),U(()=>J(s,`F${W(t).ebene??``}`)),q(e,i)});var u=H(l,4);P(c),U(()=>{Ba(c,`--spalten: ${W(o).faecher??``}`),Ba(u,`grid-column: span ${W(o).faecher??``}`)}),q(e,t)};Y(l,e=>{W(o)&&e(u)}),q(e,a)};Y(l,e=>{t.regale.length===0?e(u):e(d,-1)}),q(e,c),Ge()}Wi([`click`]);var J0=K(`<button type="button"><i class="svelte-colxe1"></i> </button>`),Y0=K(`<button type="button" class="plus svelte-colxe1">+ Neuer Konzern</button>`),X0=K(`<div class="neuk svelte-colxe1"><input placeholder="Name, z. B. Netto" class="svelte-colxe1"/> <button type="button" class="knopf klein haupt">Anlegen</button> <button type="button" class="knopf klein">Abbrechen</button></div>`),Z0=K(`<option></option>`),Q0=K(`<button type="button"><b> </b> <span class="svelte-colxe1"> </span></button>`),$0=K(`<div class="vorschlaege svelte-colxe1"><small class="svelte-colxe1">Vorschläge:</small> <!></div>`),ev=K(`<div class="feld"><span>Fach</span> <!> <!></div>`),tv=K(`<span class="svelte-colxe1"> </span>`),nv=K(`<div class="zuletzt svelte-colxe1"><b>Gerade eingelagert:</b> <!> <small class="svelte-colxe1">Konzern und Fach bleiben gewählt – einfach das nächste Gerät eintippen.</small></div>`),rv=K(`<span class="fehlt svelte-colxe1"> </span>`),iv=K(`<form><div class="feld"><span>Konzern</span> <div class="wahl svelte-colxe1"><!> <!></div> <!></div> <div class="zeile svelte-colxe1"><label class="feld name svelte-colxe1"><span>Gerät</span> <input list="geraetenamen" placeholder="z. B. Bondrucker Epson TM-T88VI" autocomplete="off"/> <datalist id="geraetenamen"></datalist></label> <div class="feld"><span>Anzahl</span> <div class="zaehler"><button type="button">−</button> <input type="number" min="1" aria-label="Anzahl"/> <button type="button">+</button></div></div></div> <label class="feld"><span>Notiz (optional)</span> <input placeholder="z. B. Filiale Rostock, Karton mit Netzteil"/></label> <!> <!> <div class="knoepfe svelte-colxe1"><!> <button type="button" class="knopf"> </button> <button type="submit" class="knopf haupt"> </button></div></form>`);function av(e,t){We(t,!0);let n=yo(t,`geraet`,3,null),r=yo(t,`startFach`,3,null),i=!n(),a=R(Qt([])),o=R(Qt([])),s=R(Qt([])),c=R(Qt(n()?.konzern.id??null)),l=R(Qt(n()?.name??``)),u=R(Qt(n()?.anzahl??1)),d=R(Qt(n()?.notiz??``)),f=R(Qt(r())),p=R(null),h=R(!1),g=R(Qt([])),_=R(Qt([])),v,y;$n(()=>{if(!i||!W(c)){z(_,[],!0);return}let e=W(l).trim();clearTimeout(y),y=setTimeout(async()=>{z(_,await x0(`/api/platz?konzern_id=${W(c)}&name=${encodeURIComponent(e)}`).catch(()=>[]),!0)},250)});let b=[`#eab308`,`#1d4ed8`,`#16a34a`,`#dc2626`,`#9333ea`,`#ea580c`,`#0891b2`,`#db2777`,`#4d7c0f`,`#64748b`];async function x(){await(async e=>{var t=m(e,3);z(a,t[0],!0),z(o,t[1],!0),z(s,t[2],!0)})(await Promise.all([x0(`/api/konzerne`),x0(`/api/regale`).then(e=>e.regale),x0(`/api/geraetenamen`)]))}bo(x);let S=L(()=>W(c)?W(l).trim()?W(u)>=1?i&&!W(f)?`Bitte ein Fach wählen.`:``:`Die Anzahl muss mindestens 1 sein.`:`Bitte den Gerätenamen eingeben.`:`Bitte einen Konzern wählen.`);async function C(){let e=W(p).trim();if(!e)return;let t=await S0(`/api/admin/konzerne`,{method:`POST`,body:{name:e,farbe:b[W(a).length%b.length]}});t&&(z(p,null),await x(),z(c,t.id,!0),b0())}async function w(){if(W(S))return v0(W(S),`fehler`);z(h,!0);try{i?await S0(`/api/admin/geraete`,{method:`POST`,body:{konzern_id:W(c),fach_id:W(f),name:W(l),anzahl:Number(W(u)),notiz:W(d)}})&&(v0(`${W(u)} × ${W(l)} eingelagert.`),z(g,[{name:W(l),anzahl:W(u)},...W(g)].slice(0,5),!0),b0(),z(l,``),z(u,1),z(d,``),await(async e=>{var t=m(e,2);z(o,t[0],!0),z(s,t[1],!0)})(await Promise.all([x0(`/api/regale`).then(e=>e.regale),x0(`/api/geraetenamen`)])),v?.focus()):await S0(`/api/admin/geraete/${n().id}`,{method:`PUT`,body:{konzern_id:W(c),name:W(l),anzahl:Number(W(u)),notiz:W(d)}})&&(v0(`Änderungen gespeichert.`),b0(),t.onfertig?.())}finally{z(h,!1)}}var T=iv(),E=B(T),D=H(B(E),2),O=B(D);ka(O,17,()=>W(a),e=>e.id,(e,t)=>{var n=J0();let r;var i=B(n),a=H(i,1,!0);P(n),U(()=>{r=Ra(n,1,``,null,r,{an:W(t).id===W(c)}),Ba(i,`background:${W(t).farbe??``}`),J(a,W(t).name)}),G(`click`,n,()=>z(c,W(t).id,!0)),q(e,n)});var k=H(O,2),A=e=>{var t=Y0();G(`click`,t,()=>z(p,``)),q(e,t)};Y(k,e=>{W(p)===null&&e(A)}),P(D);var j=H(D,2),ee=e=>{var t=X0(),n=B(t);ro(n),br(n,!0);var r=H(n,2),i=H(r,2);P(t),G(`keydown`,n,e=>{e.key===`Enter`&&(e.preventDefault(),C())}),uo(n,()=>W(p),e=>z(p,e)),G(`click`,r,C),G(`click`,i,()=>z(p,null)),q(e,t)};Y(j,e=>{W(p)!==null&&e(ee)}),P(E);var M=H(E,2),te=B(M),ne=H(B(te),2);ro(ne),go(ne,e=>v=e,()=>v);var re=H(ne,2);ka(re,21,()=>W(s),xa,(e,t)=>{var n=Z0(),r={};U(()=>{r!==(r=W(t))&&(n.value=(n.__value=r)??``)}),q(e,n)}),P(re),P(te);var ie=H(te,2),ae=H(B(ie),2),oe=B(ae),se=H(oe,2);ro(se);var ce=H(se,2);P(ae),P(ie),P(M);var le=H(M,2),ue=H(B(le),2);ro(ue),P(le);var de=H(le,2),fe=e=>{var t=ev(),n=H(B(t),2),r=e=>{var t=$0();ka(H(B(t),2),17,()=>W(_),e=>e.fach_id,(e,t)=>{var n=Q0();let r;var i=B(n),a=V(i,!0),o=V(H(i,2),!0);P(n),U(()=>{X(n,`title`,W(t).grund),r=Ra(n,1,`svelte-colxe1`,null,r,{an:W(t).fach_id===W(f)}),J(a,W(t).fach),J(o,W(t).grund)}),G(`click`,n,()=>z(f,W(t).fach_id,!0)),q(e,n)}),P(t),q(e,t)};Y(n,e=>{W(_).length&&e(r)}),q0(H(n,2),{get regale(){return W(o)},get wert(){return W(f)},set wert(e){z(f,e,!0)}}),P(t),q(e,t)};Y(de,e=>{i&&e(fe)});var pe=H(de,2),me=e=>{var t=nv();ka(H(B(t),2),17,()=>W(g),xa,(e,t)=>{var n=tv(),r=V(n);U(()=>J(r,`${W(t).anzahl??``} × ${W(t).name??``}`)),q(e,n)}),ye(2),P(t),q(e,t)};Y(pe,e=>{W(g).length&&e(me)});var N=H(pe,2),he=B(N),ge=e=>{var t=rv(),n=V(t,!0);U(()=>J(n,W(S))),q(e,t)};Y(he,e=>{W(S)&&e(ge)});var _e=H(he,2),ve=V(_e,!0),be=H(_e,2),xe=V(be,!0);P(N),P(T),U(()=>{oe.disabled=W(u)<=1,J(ve,i&&W(g).length?`Fertig`:`Abbrechen`),be.disabled=W(h)||!!W(S),J(xe,i?`Einlagern`:`Speichern`)}),Ui(`submit`,T,e=>{e.preventDefault(),w()}),uo(ne,()=>W(l),e=>z(l,e)),G(`click`,oe,()=>z(u,Math.max(1,Number(W(u))-1),!0)),uo(se,()=>W(u),e=>z(u,e)),G(`click`,ce,()=>z(u,Number(W(u))+1)),uo(ue,()=>W(d),e=>z(d,e)),G(`click`,_e,function(...e){t.onabbrechen?.apply(this,e)}),q(e,T),Ge()}Wi([`click`,`keydown`]);var ov=K(`<option></option>`),sv=K(`<button type="button" class="knopf klein">Piktogramm entfernen</button>`),cv=K(`<button type="button" class="knopf klein gefahr">Foto entfernen</button>`),lv=K(`<small class="grau svelte-weswzh">Wenn ein Foto da ist, wird das Foto gezeigt.</small>`),uv=K(`<button type="button"><svg viewBox="0 0 48 48" aria-hidden="true" class="svelte-weswzh"></svg> <span> </span></button>`),dv=K(`<h4 class="svelte-weswzh"> </h4> <div class="raster svelte-weswzh"></div>`,1),fv=K(`<div class="piktos svelte-weswzh"><input class="suche svelte-weswzh" placeholder="Piktogramm suchen, z. B. Kabel, Scanner …"/> <!></div>`),pv=K(`<button type="button" class="knopf">Abbrechen</button>`),mv=K(`<form class="artikel svelte-weswzh"><div class="kopf svelte-weswzh"><!> <div><b class="svelte-weswzh"> </b> <span class="grau svelte-weswzh"> </span></div></div> <label class="feld"><span>Was ist das? <small class="svelte-weswzh">(Alltagssprache – wird bei der Suche mit durchsucht)</small></span> <input maxlength="300" placeholder="z. B. Netzwerkkabel 3 m, grau"/></label> <div class="zeile svelte-weswzh"><label class="feld svelte-weswzh"><span>Bereich</span> <input list="bereichsliste" maxlength="80" placeholder="z. B. Scanner"/> <datalist id="bereichsliste"></datalist></label> <label class="feld klein svelte-weswzh"><span>Mindestbestand</span> <input type="number" min="0" placeholder="–"/></label> <label class="feld klein svelte-weswzh"><span>Sollbestand</span> <input type="number" min="0" placeholder="–"/></label></div> <label class="feld"><span>Codes <small class="svelte-weswzh">(Barcode, Artikel- oder Seriennummer – je Zeile einer. Ins Feld klicken und mit dem Scanner scannen.)</small></span> <textarea rows="3" data-scan-ziel="" placeholder="optional" class="svelte-weswzh"></textarea></label> <div class="feld"><span>Bild <small class="svelte-weswzh">(optional – erscheint nur, wenn eins gewählt ist)</small></span> <div class="bildzeile svelte-weswzh"><button type="button" class="knopf"> </button> <!> <button type="button" class="knopf"> </button> <!> <input type="file" accept="image/*" hidden=""/></div> <!></div> <!> <div class="knoepfe svelte-weswzh"><!> <button class="knopf haupt">Speichern</button></div></form>`),hv=K(`<p>Lade …</p>`);function gv(e,t){We(t,!0);let n=yo(t,`onfertig`,3,null),r=yo(t,`onabbrechen`,3,null),i=R(null),a=R(``),o=R(``),s=R(``),c=R(``),l=R(``),u=R(``),d=R(Qt([])),f=R(!1),p=R(``),m=R(!1),h;async function g(){z(i,await x0(`/api/artikel/${t.artikelId}`),!0),z(a,W(i).beschreibung,!0),z(o,W(i).bereich,!0),z(s,W(i).codes,!0),z(c,W(i).mindestbestand??``,!0),z(l,W(i).sollbestand??``,!0),z(u,W(i).piktogramm,!0)}bo(async()=>{await g();let e=await x0(`/api/admin/artikel?grenze=2000`).catch(()=>[]);z(d,[...new Set(e.map(e=>e.bereich).filter(Boolean))].sort(),!0)});let _=e=>e===``||e==null?null:Number(e);async function v(){z(m,!0);let e=await S0(`/api/admin/artikel/${t.artikelId}`,{method:`PUT`,body:{beschreibung:W(a),bereich:W(o),codes:W(s),mindestbestand:_(W(c)),sollbestand:_(W(l)),piktogramm:W(u)}});z(m,!1),e&&(v0(`Gespeichert.`),b0(),n()?.())}async function y(e){let n=e.currentTarget.files?.[0];if(e.currentTarget.value=``,n)try{let e=await createImageBitmap(n),r=Math.min(1,1200/Math.max(e.width,e.height)),i=document.createElement(`canvas`);i.width=Math.round(e.width*r),i.height=Math.round(e.height*r),i.getContext(`2d`).drawImage(e,0,0,i.width,i.height);let a=i.toDataURL(`image/jpeg`,.82);await S0(`/api/admin/artikel/${t.artikelId}/bild`,{method:`POST`,body:{daten:a}})&&(v0(`Foto gespeichert.`),b0(),await g())}catch{v0(`Das Foto konnte nicht gelesen werden.`,`fehler`)}}async function b(){await y0(`Foto wirklich entfernen?`,`Entfernen`)&&await S0(`/api/admin/artikel/${t.artikelId}/bild`,{method:`DELETE`})&&(b0(),await g())}let x=L(()=>{let e=W(p).trim().toLowerCase();return Ao.filter(t=>!e||`${t.name} ${t.stichworte} ${t.gruppe}`.toLowerCase().includes(e))});var S=ra(),C=dn(S),w=e=>{var t=mv(),n=B(t),g=B(n);{let e=L(()=>({bild:W(i).bild,piktogramm:W(u)}));Fo(g,{get artikel(){return W(e)},groesse:72})}var _=H(g,2),S=B(_),C=V(S,!0),w=V(H(S,2));P(_),P(n);var T=H(n,2),E=H(B(T),2);ro(E),P(T);var D=H(T,2),O=B(D),k=H(B(O),2);ro(k);var A=H(k,2);ka(A,21,()=>W(d),xa,(e,t)=>{var n=ov(),r={};U(()=>{r!==(r=W(t))&&(n.value=(n.__value=r)??``)}),q(e,n)}),P(A),P(O);var j=H(O,2),ee=H(B(j),2);ro(ee),P(j);var M=H(j,2),te=H(B(M),2);ro(te),P(M),P(D);var ne=H(D,2),re=H(B(ne),2);xr(re),P(ne);var ie=H(ne,2),ae=H(B(ie),2),oe=B(ae),se=V(oe,!0),ce=H(oe,2),le=e=>{var t=sv();G(`click`,t,()=>z(u,``)),q(e,t)};Y(ce,e=>{W(u)&&e(le)});var ue=H(ce,2),de=V(ue,!0),fe=H(ue,2),pe=e=>{var t=cv();G(`click`,t,b),q(e,t)};Y(fe,e=>{W(i).bild&&e(pe)});var me=H(fe,2);go(me,e=>h=e,()=>h),P(ae);var N=H(ae,2),he=e=>{q(e,lv())};Y(N,e=>{W(i).bild&&W(u)&&e(he)}),P(ie);var ge=H(ie,2),_e=e=>{var t=fv(),n=B(t);ro(n),ka(H(n,2),17,()=>ko,xa,(e,t)=>{let n=L(()=>W(x).filter(e=>e.gruppe===W(t)));var r=ra(),i=dn(r),a=e=>{var r=dv(),i=dn(r),a=V(i,!0),o=H(i,2);ka(o,21,()=>W(n),e=>e.id,(e,t)=>{var n=uv();let r;var i=B(n);Fa(i,()=>W(t).svg,!0),P(i);var a=V(H(i,2),!0);P(n),U(()=>{r=Ra(n,1,`pikto svelte-weswzh`,null,r,{an:W(t).id===W(u)}),X(n,`title`,W(t).name),J(a,W(t).name)}),G(`click`,n,()=>{z(u,W(t).id,!0),z(f,!1)}),q(e,n)}),P(o),U(()=>J(a,W(t))),q(e,r)};Y(i,e=>{W(n).length&&e(a)}),q(e,r)}),P(t),uo(n,()=>W(p),e=>z(p,e)),q(e,t)};Y(ge,e=>{W(f)&&e(_e)});var ve=H(ge,2),ye=B(ve),be=e=>{var t=pv();G(`click`,t,function(...e){r()?.apply(this,e)}),q(e,t)};Y(ye,e=>{r()&&e(be)});var xe=H(ye,2);P(ve),P(t),U(()=>{J(C,W(i).name),J(w,`${W(i).konzern.name??``} · ${W(i).bestand??``} Stück im Lager`),J(se,W(u)?`Piktogramm: ${jo[W(u)]?.name??W(u)}`:`Piktogramm wählen`),J(de,W(i).bild?`Anderes Foto`:`Foto hinzufügen`),xe.disabled=W(m)}),Ui(`submit`,t,e=>{e.preventDefault(),v()}),uo(E,()=>W(a),e=>z(a,e)),uo(k,()=>W(o),e=>z(o,e)),uo(ee,()=>W(c),e=>z(c,e)),uo(te,()=>W(l),e=>z(l,e)),uo(re,()=>W(s),e=>z(s,e)),G(`click`,oe,()=>z(f,!W(f))),G(`click`,ue,()=>h.click()),G(`change`,me,y),q(e,t)},T=e=>{q(e,hv())};Y(C,e=>{W(i)?e(w):e(T,-1)}),q(e,S),Ge()}Wi([`click`,`change`]);var _v=10;function vv(e){let t=Number(e.drehung)===90||Number(e.drehung)===270;return{w:Number(t?e.tiefe:e.breite),h:Number(t?e.breite:e.tiefe)}}function yv(e){let{w:t,h:n}=vv(e),r=Number(e.drehung)*Math.PI/180;return{mx:Number(e.x)+t/2,my:Number(e.y)+n/2,n:[-Math.sin(r),Math.cos(r)],u:[Math.cos(r),Math.sin(r)]}}function bv(e,t){let n=(t??[]).filter(e=>e.typ===`tuer`),r=n.find(t=>t.id===e.start_tuer)??n[0];if(!r)return{punkt:[e.breite/2,e.tiefe-40],aussen:[e.breite/2,e.tiefe+60],tuer:null};let i=Number(r.pos)+Number(r.breite)/2;return{punkt:O0(r.wand,i,45,e.breite,e.tiefe),aussen:O0(r.wand,i,-70,e.breite,e.tiefe),tuer:r}}function xv(e,t,n,r){let i=Math.ceil(e.breite/_v),a=Math.ceil(e.tiefe/_v),o=new Uint8Array(i*a),s=(e,t,n,r)=>{let s=Math.max(0,Math.floor(e/_v)),c=Math.min(i-1,Math.floor((n-.01)/_v)),l=Math.max(0,Math.floor(t/_v)),u=Math.min(a-1,Math.floor((r-.01)/_v));for(let e=l;e<=u;e++)for(let t=s;t<=c;t++)o[e*i+t]=1},c=Math.max(15,r-10);s(0,0,e.breite,c),s(0,e.tiefe-c,e.breite,e.tiefe),s(0,0,c,e.tiefe),s(e.breite-c,0,e.breite,e.tiefe);for(let e of[...t,...(n??[]).filter(e=>!E0(e))]){let{w:t,h:n}=vv(e);s(Number(e.x)-r,Number(e.y)-r,Number(e.x)+t+r,Number(e.y)+n+r)}return{sp:i,ze:a,gesperrt:o}}function Sv(e,[t,n]){return[Math.min(e.sp-1,Math.max(0,Math.floor(t/_v))),Math.min(e.ze-1,Math.max(0,Math.floor(n/_v)))]}var Cv=([e,t])=>[e*_v+_v/2,t*_v+_v/2];function wv(e,t,n=12){let[r,i]=t;if(!e.gesperrt[i*e.sp+r])return t;for(let t=1;t<=n;t++){let n=null,a=1/0;for(let o=i-t;o<=i+t;o++)for(let s=r-t;s<=r+t;s++){if(s<0||o<0||s>=e.sp||o>=e.ze||e.gesperrt[o*e.sp+s])continue;let t=(s-r)**2+(o-i)**2;t<a&&(a=t,n=[s,o])}if(n)return n}return null}function Tv(e,t,n){let{sp:r,ze:i,gesperrt:a}=e,o=r*i,s=new Float64Array(o).fill(1/0),c=new Int32Array(o).fill(-1),l=new Uint8Array(o),u=t[1]*r+t[0],d=n[1]*r+n[0],f=e=>{let t=Math.abs(e%r-n[0]),i=Math.abs(Math.floor(e/r)-n[1]);return Math.max(t,i)+(Math.SQRT2-1)*Math.min(t,i)},p=[],m=(e,t)=>{p.push([t,e]);let n=p.length-1;for(;n>0;){let e=n-1>>1;if(p[e][0]<=p[n][0])break;[p[e],p[n]]=[p[n],p[e]],n=e}},h=()=>{let e=p[0],t=p.pop();if(p.length){p[0]=t;let e=0;for(;;){let t=2*e+1,n=t+1,r=e;if(t<p.length&&p[t][0]<p[r][0]&&(r=t),n<p.length&&p[n][0]<p[r][0]&&(r=n),r===e)break;[p[r],p[e]]=[p[e],p[r]],e=r}}return e[1]};s[u]=0,m(u,f(u));let g=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];for(;p.length;){let e=h();if(e===d)break;if(l[e])continue;l[e]=1;let t=e%r,n=Math.floor(e/r);for(let[o,u,d]of g){let p=t+o,h=n+u;if(p<0||h<0||p>=r||h>=i)continue;let g=h*r+p;if(a[g]||l[g]||o&&u&&(a[n*r+p]||a[h*r+t]))continue;let _=s[e]+d;_<s[g]&&(s[g]=_,c[g]=e,m(g,_+f(g)))}}if(s[d]===1/0)return null;let _=[];for(let e=d;e!==-1;e=c[e])_.push([e%r,Math.floor(e/r)]);return _.reverse()}function Ev(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=Math.ceil(Math.hypot(r,i)/(_v/3));for(let n=0;n<=a;n++){let o=a?n/a:0,[s,c]=Sv(e,[t[0]+r*o,t[1]+i*o]);if(e.gesperrt[c*e.sp+s])return!1}return!0}function Dv(e,t){if(t.length<3)return t;let n=[t[0]],r=0;for(;r<t.length-1;){let i=t.length-1;for(;i>r+1&&!Ev(e,t[r],t[i]);)i--;n.push(t[i]),r=i}return n}function Ov(e,t,n){let r=0,i=1,a=t[0]-e[0],o=t[1]-e[1],s=(e,t)=>{if(e===0)return t>=0;let n=t/e;if(e<0){if(n>i)return!1;n>r&&(r=n)}else{if(n<r)return!1;n<i&&(i=n)}return!0};return s(-a,e[0]-n.x)&&s(a,n.x+n.w-e[0])&&s(-o,e[1]-n.y)&&s(o,n.y+n.h-e[1])&&r<i}function kv(e){let{w:t,h:n}=vv(e);return{x:Number(e.x),y:Number(e.y),w:t,h:n}}var Av=e=>e.reduce((t,n,r)=>r?t+Math.hypot(n[0]-e[r-1][0],n[1]-e[r-1][1]):0,0);function jv({raum:e,regale:t,elemente:n,ziel:r}){let i=t.find(e=>e.id===r.regal_id);if(!i)return null;let a=bv(e,n),o=yv(i),s=Number(i.breite),c=Number(i.tiefe),l=-s/2+(Number(r.spalte)-.5)*(s/Number(i.faecher)),u=[o.mx+o.u[0]*l,o.my+o.u[1]*l],d=Number(i.hoehe)/Number(i.ebenen)*(Number(r.ebene)-.5),f=[1];i.zugang===`beidseitig`&&f.push(-1);let p=[...t.filter(e=>e.id!==i.id),...(n??[]).filter(e=>!E0(e))].map(kv),m=null;for(let r of[30,22,14]){let i=xv(e,t,n,r),s=wv(i,Sv(i,a.punkt));if(s){for(let e of f){let t=c/2+r+15,n=wv(i,Sv(i,[u[0]+o.n[0]*t*e,u[1]+o.n[1]*t*e]));if(!n)continue;let l=Cv(n),d=[u[0]+o.n[0]*(c/2)*e,u[1]+o.n[1]*(c/2)*e],f=r+15+45;if(Math.hypot(l[0]-d[0],l[1]-d[1])>f||p.some(e=>Ov(l,d,e)))continue;let h=Tv(i,s,n);if(!h)continue;let g=Dv(i,h.map(Cv));g=[a.punkt,...g.slice(1,-1),Cv(n)];let _=Av(g);(!m||_<m.laenge)&&(m={ok:!0,punkte:g,laenge:_,blick:[-o.n[0]*e,-o.n[1]*e],seite:e})}if(m)break}}if(!m){let e=c/2+50,t=[u[0]+o.n[0]*e,u[1]+o.n[1]*e];m={ok:!1,punkte:[a.punkt,t],laenge:Av([a.punkt,t]),blick:[-o.n[0],-o.n[1]],seite:1}}return{...m,punkte:[a.aussen,...m.punkte],fach:u,griffHoehe:d,start:a}}var Mv=K(`<p class="fehler svelte-a897ya"> </p>`),Nv=K(`<span>Abschnitt <b> </b> von links</span>`),Pv=K(`<p class="beschr svelte-a897ya"> </p>`),Fv=K(`<p class="notiz svelte-a897ya"> </p>`),Iv=K(`<p class="beschreibung svelte-a897ya"> </p>`),Lv=K(`<p class="bereich svelte-a897ya"> </p>`),Rv=K(`<div class="was svelte-a897ya"><!> <div><!> <!></div></div>`),zv=K(`<button> </button>`),Bv=K(`<div class="auch svelte-a897ya"><span class="label svelte-a897ya">Liegt außerdem in</span> <div class="wahl svelte-a897ya"></div> <small class="grau svelte-a897ya"> </small></div>`),Vv=K(`<button class="knopf">Beschreibung, Codes, Bild</button>`),Hv=K(`<div class="verw svelte-a897ya"><button class="knopf">Umlagern</button> <button class="knopf">Bearbeiten</button> <!> <button class="knopf gefahr">Löschen</button></div>`),Uv=K(`<div class="aktionen svelte-a897ya"><button class="knopf gruen gross svelte-a897ya">Gerät entnehmen</button> <!></div>`),Wv=K(`<div class="box svelte-a897ya"><h3 class="svelte-a897ya">Wie viele nehmen Sie mit?</h3> <div class="zaehler"><button>−</button> <input type="number" min="1" aria-label="Anzahl"/> <button>+</button></div> <button class="knopf klein alle svelte-a897ya"> </button> <label class="feld svelte-a897ya"><span>Wer holt ab? (optional)</span> <input placeholder="z. B. Herr Meier, Edeka Rostock" maxlength="80"/></label> <label class="haken svelte-a897ya"><input type="checkbox" class="svelte-a897ya"/> <span><b>Kommt evtl. zurück</b> – z. B. zwei zum Einbau mitgenommen, eins bleibt übrig.
                Erscheint dann unter „Unterwegs“ auf der Startseite.</span></label> <div class="reihe svelte-a897ya"><button class="knopf">Abbrechen</button> <button class="knopf gruen"> </button></div></div>`),Gv=K(`<div class="mengenzeile svelte-a897ya"><span>Wie viele?</span> <div class="zaehler"><button>−</button> <input type="number" min="1" aria-label="Anzahl"/> <button>+</button></div> <span class="grau svelte-a897ya"> </span></div>`),Kv=K(`<div class="box svelte-a897ya"><h3 class="svelte-a897ya">Umlagern</h3> <!> <p class="grau svelte-a897ya">Neues Fach wählen:</p> <!> <div class="reihe svelte-a897ya"><button class="knopf">Abbrechen</button> <button class="knopf haupt"> </button></div></div>`),qv=K(`<div class="box svelte-a897ya"><h3 class="svelte-a897ya">Beschreibung, Codes, Bild</h3> <!></div>`),Jv=K(`<div class="box svelte-a897ya"><h3 class="svelte-a897ya">Bearbeiten</h3> <!></div>`),Yv=K(`<p class="wegtext svelte-a897ya"> </p>`),Xv=K(`<div class="raster svelte-a897ya"><div class="links"><div class="konzern svelte-a897ya"><i class="svelte-a897ya"></i> </div> <div class="wo svelte-a897ya"><span class="label svelte-a897ya">Hier liegt es</span> <div class="ortschild"><span class="regal"> </span> <span>Fach <b> </b> von unten</span> <!></div> <!> <p class="menge svelte-a897ya"><b class="svelte-a897ya"> </b> Stück in diesem Fach</p> <!></div> <!> <!> <!></div> <div class="rechts"><!> <div class="unter3d svelte-a897ya"><!> <button class="knopf haupt">⛶ Weg im Vollbild zeigen</button></div></div></div>`),Zv=K(`<p>Lade …</p>`),Qv=K(`<img class="gross svelte-a897ya"/>`),$v=K(`<!> <!>`,1);function ey(e,t){We(t,!0);let n=R(null),r=R(null),i=R(``),a=R(`ansicht`),o=R(null),s=R(!1),c=R(!1),l=R(1),u=R(``),d=R(null),f=R(!1),p=t.gid;async function h(e=p){try{await(async e=>{var t=m(e,2);z(n,t[0],!0),z(r,t[1],!0)})(await Promise.all([x0(`/api/geraete/${e}`),x0(`/api/regale`)])),p=e,z(o,W(n).artikel?.id?await x0(`/api/artikel/${W(n).artikel.id}`).catch(()=>null):null,!0)}catch(e){z(i,e.message,!0)}}bo(()=>h());function g(e){z(a,e,!0),z(l,e===`umlagern`?W(n).anzahl:1,!0),z(d,null)}let _=L(()=>{if(!W(d)||!W(r))return``;for(let e of W(r).regale){let t=e.faecherliste.find(e=>e.id===W(d));if(t)return`${e.name} · Fach ${t.ebene}${e.faecher>1?` · Abschnitt ${t.spalte}`:``}`}return``});async function v(){if(!await y0(`${W(l)} × ${W(n).name} aus ${W(n).fach.lang} entnehmen?`+(W(l)===W(n).anzahl?`

Danach ist dieser Lagerplatz leer und verschwindet aus der Liste.`:``),`${W(l)} Stück entnehmen`,!1))return;z(f,!0);let e=await S0(`/api/geraete/${W(n).id}/entnahme`,{method:`POST`,body:{anzahl:W(l),person:W(u),rueckgabe:W(s)}});if(z(f,!1),!e)return;b0();let r=W(n).name;v0(`${W(l)} × ${r} entnommen. Noch ${e.rest} im Fach.`+(W(s)?` Steht unter „Unterwegs“ auf der Startseite.`:``),`ok`,{text:`↶ Rückgängig`,aktion:async()=>{await S0(`/api/entnahme/rueckgaengig`,{method:`POST`,body:{token:e.rueckgaengig}})&&(b0(),v0(`Entnahme von ${r} zurückgenommen.`))}}),z(s,!1),e.rest===0?t.onschliessen():(await h(),z(a,`ansicht`))}async function y(){if(!await y0(`${W(l)} × ${W(n).name} von ${W(n).fach.lang} nach ${W(_)} umlagern?`,`Umlagern`,!1))return;z(f,!0);let e=await S0(`/api/admin/geraete/${W(n).id}/umlagern`,{method:`POST`,body:{fach_id:W(d),anzahl:W(l)}});z(f,!1),e&&(b0(),v0(`Umgelagert nach ${W(_)}.`),z(a,`ansicht`),await h(e.id))}async function b(){await y0(`Lagerplatz wirklich löschen?\n\n${W(n).anzahl} × ${W(n).name} (${W(n).konzern.name}) in ${W(n).fach.lang}\n\nNur löschen, wenn die Geräte nicht mehr im Lager sind. Für Kunden-Abholungen bitte „Entnehmen“ nutzen.`,`Endgültig löschen`)&&await S0(`/api/admin/geraete/${W(n).id}`,{method:`DELETE`})&&(b0(),v0(`Lagerplatz gelöscht.`),t.onschliessen())}let x=L(()=>W(n)?{regal_id:W(n).regal.id,ebene:W(n).fach.ebene,spalte:W(n).fach.spalte}:null),S,C=L(()=>W(n)&&W(r)?jv({raum:W(r).raum,regale:W(r).regale,elemente:W(r).elemente,ziel:W(x)}):null);var w=$v(),T=dn(w);{let e=L(()=>W(n)?W(n).name:`Lade …`);Ko(T,{get titel(){return W(e)},breit:!0,get onschliessen(){return t.onschliessen},children:(e,t)=>{var p=ra(),m=dn(p),w=e=>{var t=Mv(),n=V(t,!0);U(()=>J(n,W(i))),q(e,t)},T=e=>{var t=Xv(),i=B(t),p=B(i),m=H(B(p),1,!0);P(p);var w=H(p,2),T=H(B(w),2),E=B(T),D=V(E),O=H(E,2),k=V(H(B(O)),!0);ye(),P(O);var A=H(O,2),j=e=>{var t=Nv(),r=V(H(B(t)),!0);ye(),P(t),U(()=>J(r,W(n).fach.spalte)),q(e,t)};Y(A,e=>{W(n).regal.faecher>1&&e(j)}),P(T);var ee=H(T,2),M=e=>{var t=Pv(),r=V(t);U(()=>J(r,`Regal steht: ${W(n).regal.beschreibung??``}`)),q(e,t)};Y(ee,e=>{W(n).regal.beschreibung&&e(M)});var te=H(ee,2),ne=V(B(te),!0);ye(),P(te);var re=H(te,2),ie=e=>{var t=Fv(),r=V(t,!0);U(()=>J(r,W(n).notiz)),q(e,t)};Y(re,e=>{W(n).notiz&&e(ie)}),P(w);var ae=H(w,2),oe=e=>{var t=Rv(),r=B(t);{let e=L(()=>W(n).artikel.bild?96:64);Fo(r,{get artikel(){return W(n).artikel},get groesse(){return W(e)},onclick:()=>z(c,!0)})}var i=H(r,2),a=B(i),o=e=>{var t=Iv(),r=V(t,!0);U(()=>J(r,W(n).artikel.beschreibung)),q(e,t)};Y(a,e=>{W(n).artikel.beschreibung&&e(o)});var s=H(a,2),l=e=>{var t=Lv(),r=V(t,!0);U(()=>J(r,W(n).artikel.bereich)),q(e,t)};Y(s,e=>{W(n).artikel.bereich&&e(l)}),P(i),P(t),q(e,t)};Y(ae,e=>{(W(n).artikel?.beschreibung||W(n).artikel?.bild||W(n).artikel?.piktogramm||W(n).artikel?.bereich)&&e(oe)});var se=H(ae,2),ce=e=>{var t=Bv(),r=H(B(t),2);ka(r,21,()=>W(o).faecher.filter(e=>e.geraet_id!==W(n).id),e=>e.geraet_id,(e,t)=>{var n=zv(),r=V(n);U(()=>J(r,`${W(t).fach??``} · ${W(t).anzahl??``} Stück`)),G(`click`,n,()=>{h(W(t).geraet_id),z(a,`ansicht`)}),q(e,n)}),P(r);var i=V(H(r,2));P(t),U(()=>J(i,`Insgesamt ${W(o).bestand??``} Stück im Lager`)),q(e,t)};Y(se,e=>{W(o)&&W(o).faecher.length>1&&e(ce)});var le=H(se,2),ue=e=>{var t=Uv(),r=B(t),i=H(r,2),a=e=>{var t=Hv(),r=B(t),i=H(r,2),a=H(i,2),o=e=>{var t=Vv();G(`click`,t,()=>g(`artikel`)),q(e,t)};Y(a,e=>{W(n).artikel?.id&&e(o)});var s=H(a,2);P(t),G(`click`,r,()=>g(`umlagern`)),G(`click`,i,()=>g(`bearbeiten`)),G(`click`,s,b),q(e,t)};Y(i,e=>{d0.token&&e(a)}),P(t),G(`click`,r,()=>g(`entnahme`)),q(e,t)},de=e=>{var t=Wv(),r=H(B(t),2),i=B(r),o=H(i,2);ro(o);var c=H(o,2);P(r);var d=H(r,2),p=V(d),m=H(d,2),h=H(B(m),2);ro(h),P(m);var g=H(m,2),_=B(g);ro(_),ye(2),P(g);var y=H(g,2),b=B(y),x=H(b,2),S=V(x);P(y),P(t),U(()=>{i.disabled=W(l)<=1,X(o,`max`,W(n).anzahl),c.disabled=W(l)>=W(n).anzahl,J(p,`Alle ${W(n).anzahl??``}`),x.disabled=W(f)||!(W(l)>=1&&W(l)<=W(n).anzahl),J(S,`${W(l)??``} Stück entnehmen`)}),G(`click`,i,()=>z(l,Math.max(1,W(l)-1),!0)),uo(o,()=>W(l),e=>z(l,e)),G(`click`,c,()=>z(l,Math.min(W(n).anzahl,W(l)+1),!0)),G(`click`,d,()=>z(l,W(n).anzahl,!0)),uo(h,()=>W(u),e=>z(u,e)),fo(_,()=>W(s),e=>z(s,e)),G(`click`,b,()=>z(a,`ansicht`)),G(`click`,x,v),q(e,t)},fe=e=>{var t=Kv(),i=H(B(t),2),o=e=>{var t=Gv(),r=H(B(t),2),i=B(r),a=H(i,2);ro(a);var o=H(a,2);P(r);var s=V(H(r,2));P(t),U(()=>{i.disabled=W(l)<=1,X(a,`max`,W(n).anzahl),o.disabled=W(l)>=W(n).anzahl,J(s,`von ${W(n).anzahl??``}`)}),G(`click`,i,()=>z(l,Math.max(1,W(l)-1),!0)),uo(a,()=>W(l),e=>z(l,e)),G(`click`,o,()=>z(l,Math.min(W(n).anzahl,W(l)+1),!0)),q(e,t)};Y(i,e=>{W(n).anzahl>1&&e(o)});var s=H(i,4);q0(s,{get regale(){return W(r).regale},get aktuell(){return W(n).fach.id},get wert(){return W(d)},set wert(e){z(d,e,!0)}});var c=H(s,2),u=B(c),p=H(u,2),m=V(p,!0);P(c),P(t),U(()=>{p.disabled=W(f)||!W(d)||!(W(l)>=1&&W(l)<=W(n).anzahl),J(m,W(d)?`Nach ${W(_)}`:`Fach wählen`)}),G(`click`,u,()=>z(a,`ansicht`)),G(`click`,p,y),q(e,t)},pe=e=>{var t=qv();gv(H(B(t),2),{get artikelId(){return W(n).artikel.id},onfertig:async()=>{await h(),z(a,`ansicht`)},onabbrechen:()=>z(a,`ansicht`)}),P(t),q(e,t)},me=e=>{var t=Jv();av(H(B(t),2),{get geraet(){return W(n)},onfertig:async()=>{await h(),z(a,`ansicht`)},onabbrechen:()=>z(a,`ansicht`)}),P(t),q(e,t)};Y(le,e=>{W(a)===`ansicht`?e(ue):W(a)===`entnahme`?e(de,1):W(a)===`umlagern`?e(fe,2):W(a)===`artikel`?e(pe,3):W(a)===`bearbeiten`&&e(me,4)}),P(i);var N=H(i,2),he=B(N);go(z0(he,{get raum(){return W(r).raum},get regale(){return W(r).regale},get elemente(){return W(r).elemente},get ziel(){return W(x)},get weg(){return W(C)},hoehe:600}),e=>S=e,()=>S);var ge=H(he,2),_e=B(ge),ve=e=>{var t=Yv(),n=V(t);U(e=>J(n,`Weg vom Eingang: ca. ${e??``} m${W(C).seite===-1?` – von der Rückseite des Regals aus`:``}`),[()=>Math.round(W(C).laenge/100*10)/10]),q(e,t)};Y(_e,e=>{W(C)?.ok&&e(ve)});var be=H(_e,2);P(ge),P(N),P(t),U(()=>{Ba(p,`--farbe:${W(n).konzern.farbe??``}`),J(m,W(n).konzern.name),J(D,`Regal ${W(n).regal.name??``}`),J(k,W(n).fach.ebene),J(ne,W(n).anzahl)}),G(`click`,be,()=>S?.vollbildAn()),q(e,t)},E=e=>{q(e,Zv())};Y(m,e=>{W(i)?e(w):W(n)&&W(r)?e(T,1):e(E,-1)}),q(e,p)},$$slots:{default:!0}})}var E=H(T,2),D=e=>{Ko(e,{get titel(){return W(n).name},breit:!0,onschliessen:()=>z(c,!1),children:(e,t)=>{var r=Qv();U(()=>{X(r,`src`,`/api/bilder/${W(n).artikel.bild}`),X(r,`alt`,W(n).name)}),q(e,r)},$$slots:{default:!0}})};Y(E,e=>{W(c)&&W(n)?.artikel?.bild&&e(D)}),q(e,w),Ge()}Wi([`click`]);var ty=K(`<p class="info svelte-77bdly"> </p>`),ny=K(`<p class="fehler svelte-77bdly"> </p>`),ry=K(`<button type="button" class="svelte-77bdly"> </button>`),iy=K(`<!> <form><input class="pin svelte-77bdly" type="password" inputmode="numeric" autocomplete="off" maxlength="8" aria-label="PIN"/> <!> <div class="block svelte-77bdly"><!> <button type="submit" class="ok svelte-77bdly">OK</button></div></form>`,1);function ay(e,t){We(t,!0);let n=R(!0),r=R(``),i=R(null),a=R(``),o;bo(async()=>{z(n,(await x0(`/api/admin/status`)).pin_gesetzt,!0),o?.focus()});function s(e){z(a,``),e===`⌫`?z(r,W(r).slice(0,-1),!0):W(r).length<8&&z(r,W(r)+e),o?.focus()}async function c(){if(z(a,``),!/^\d{4,8}$/.test(W(r)))z(a,`Die PIN hat 4 bis 8 Ziffern.`);else{if(!W(n)){if(W(i)===null){z(i,W(r),!0),z(r,``);return}if(W(i)!==W(r)){z(a,`Die beiden Eingaben stimmen nicht überein. Bitte neu beginnen.`),z(i,null),z(r,``);return}}try{let e=await x0(`/api/admin/anmelden`,{method:`POST`,body:{pin:W(r)}});d0.token=e.token,d0.name=e.name,d0.rolle=e.rolle,t.onschliessen()}catch(e){z(a,e.message,!0),z(r,``)}}}let l=L(()=>W(n)?`Verwaltung – eigene PIN eingeben`:`Neue PIN festlegen`);Ko(e,{get titel(){return W(l)},get onschliessen(){return t.onschliessen},children:(e,t)=>{var l=iy(),u=dn(l),d=e=>{var t=ty(),n=V(t,!0);U(()=>J(n,W(i)===null?`Es gibt noch keine PIN. Bitte eine PIN mit 4–8 Ziffern ausdenken – sie gehört dem Benutzer „Chef“. Weitere Personen mit eigener PIN lassen sich danach unter „Benutzer“ anlegen.`:`Bitte dieselbe PIN zur Kontrolle noch einmal eingeben.`)),q(e,t)};Y(u,e=>{W(n)||e(d)});var f=H(u,2),p=B(f);ro(p),go(p,e=>o=e,()=>o);var m=H(p,2),h=e=>{var t=ny(),n=V(t,!0);U(()=>J(n,W(a))),q(e,t)};Y(m,e=>{W(a)&&e(h)});var g=H(m,2);ka(B(g),16,()=>[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`⌫`,`0`],xa,(e,t)=>{var n=ry(),r=V(n,!0);U(()=>J(r,t)),G(`click`,n,()=>s(t)),q(e,n)}),ye(2),P(g),P(f),Ui(`submit`,f,e=>{e.preventDefault(),c()}),G(`input`,p,()=>{z(r,W(r).replace(/\D/g,``),!0),z(a,``)}),uo(p,()=>W(r),e=>z(r,e)),q(e,l)},$$slots:{default:!0}}),Ge()}Wi([`input`,`click`]);var oy=30,sy=40;function cy(e){let t=Number(e.drehung)%180==90;return{w:Number(t?e.tiefe:e.breite),h:Number(t?e.breite:e.tiefe)}}var ly=e=>{let t=cy(e);return[Number(e.x)+t.w/2,Number(e.y)+t.h/2]};function uy(e,t,n){let r=Number(e.breite),i=Number(e.tiefe),a=2*(r+i),o=([e,t])=>{let n=[[t,`h`],[r-e,`r`],[i-t,`v`],[e,`l`]].sort((e,t)=>e[0]-t[0])[0][1];return n===`h`?e:n===`r`?r+t:n===`v`?r+i+(r-e):2*r+i+(i-t)},s=e=>{let t=cy(e);return Math.min(Number(e.y),r-Number(e.x)-t.w,i-Number(e.y)-t.h,Number(e.x))<=oy},c=bv(e,n).punkt,l=o(c),u=t.filter(s).map(e=>({r:e,t:o(ly(e))})),d=e=>(e-l+a)%a,f=e=>(l-e+a)%a,p=u.length&&Math.min(...u.map(e=>d(e.t)))>Math.min(...u.map(e=>f(e.t)))?f:d;u.sort((e,t)=>p(e.t)-p(t.t));let m=u.map(e=>e.r),h=t.filter(e=>!s(e));if(h.length){let e=e=>{let t=[...h].sort((t,n)=>ly(t)[e]-ly(n)[e]),n=[];for(let r of t){let t=n.at(-1);t&&ly(r)[e]-ly(t.at(-1))[e]<=sy?t.push(r):n.push([r])}return n},t=e(0),n=e(1),[r,i]=t.length<=n.length?[t,1]:[n,0];for(let e of r)e.sort((e,t)=>ly(e)[i]-ly(t)[i]);let a=m.length?ly(m.at(-1)):c,o=e=>Math.hypot(ly(e)[0]-a[0],ly(e)[1]-a[1]),s=r.reduce((e,t,n)=>Math.min(o(t[0]),o(t.at(-1)))<Math.min(o(r[e][0]),o(r[e].at(-1)))?n:e,0),l=s<=(r.length-1)/2?[...r.slice(s),...r.slice(0,s).reverse()]:[...r.slice(0,s+1).reverse(),...r.slice(s+1)];for(let e of l){let t=o(e[0])<=o(e.at(-1))?e:[...e].reverse();m.push(...t),a=ly(t.at(-1))}}return m}var dy=K(`<button class="svelte-x0a1f"><i class="svelte-x0a1f"></i> </button>`),fy=K(`<div class="aufklapp svelte-x0a1f"><p class="svelte-x0a1f">In der Wand</p> <!> <p class="svelte-x0a1f">Im Raum (Hindernisse)</p> <!></div>`),py=ta(`<pattern width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" opacity=".12"></rect><line x1="0" y1="0" x2="0" y2="12" stroke-width="3" opacity=".35"></line></pattern>`),my=ta(`<line y1="0" class="raster fein svelte-x0a1f"></line>`),hy=ta(`<line x1="0" class="raster fein svelte-x0a1f"></line>`),gy=ta(`<line y1="0" class="raster svelte-x0a1f"></line>`),_y=ta(`<line x1="0" class="raster svelte-x0a1f"></line>`),vy=ta(`<text y="-36" class="lineal svelte-x0a1f"> </text><line y1="-26" y2="-18" class="strich svelte-x0a1f"></line>`,1),yy=ta(`<text x="-30" class="lineal rechtsb svelte-x0a1f"> </text><line x1="-26" x2="-18" class="strich svelte-x0a1f"></line>`,1),by=ta(`<rect></rect>`),xy=ta(`<g role="button" tabindex="-1"><rect class="koerper svelte-x0a1f"></rect><text class="elementname svelte-x0a1f"> </text></g>`),Sy=ta(`<line></line>`),Cy=ta(`<line class="front svelte-x0a1f"></line><polygon class="pfeil svelte-x0a1f"></polygon>`,1),wy=ta(`<text class="info svelte-x0a1f"> </text>`),Ty=ta(`<g role="button" tabindex="-1"><rect rx="3" class="koerper svelte-x0a1f"></rect><!><line class="front svelte-x0a1f"></line><polygon class="pfeil svelte-x0a1f"></polygon><!><text class="name svelte-x0a1f"> </text><!></g>`),Ey=ta(`<line class="blatt svelte-x0a1f"></line><polyline class="bogen svelte-x0a1f"></polyline><circle r="6" class="scharnier svelte-x0a1f"></circle>`,1),Dy=ta(`<line class="glas svelte-x0a1f"></line><line class="glas svelte-x0a1f"></line><line class="glas mitte svelte-x0a1f"></line>`,1),Oy=ta(`<g role="button" tabindex="-1"><line class="luecke svelte-x0a1f"></line><!><line class="griff svelte-x0a1f"></line><text class="wandtext svelte-x0a1f"> </text></g>`),ky=ta(`<rect class="gruppenrahmen svelte-x0a1f"></rect>`),Ay=ta(`<g class="mass svelte-x0a1f" pointer-events="none"><line class="svelte-x0a1f"></line><line class="svelte-x0a1f"></line><line class="svelte-x0a1f"></line><text class="svelte-x0a1f"> </text><line class="svelte-x0a1f"></line><line class="svelte-x0a1f"></line><line class="svelte-x0a1f"></line><text class="svelte-x0a1f"> </text></g>`),jy=ta(`<line y1="0" class="fuehrung svelte-x0a1f"></line>`),My=ta(`<line x1="0" class="fuehrung svelte-x0a1f"></line>`),Ny=ta(`<rect class="auswahlrahmen svelte-x0a1f"></rect>`),Py=ta(`<text class="lineal svelte-x0a1f">vorne</text>`),Fy=ta(`<svg role="application" aria-label="Grundriss des Lagers" class="svelte-x0a1f"><defs></defs><rect x="0" y="0" class="boden svelte-x0a1f" role="presentation"></rect><!><!><!><!><!><!><!><rect x="0" y="0" class="wand svelte-x0a1f"></rect><!><!><!><!><!><!><!><!><!></svg>`),Iy=K(`<label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f"> </span> <div class="svelte-x0a1f"><input type="number" min="10" step="5" placeholder="gemischt" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label>`),Ly=K(`<button> </button>`),Ry=K(`<section class="svelte-x0a1f"><h4 class="svelte-x0a1f"> </h4> <div class="drei svelte-x0a1f"></div> <div class="zwei abstand svelte-x0a1f"><label class="feld svelte-x0a1f"><span class="svelte-x0a1f">Fächer (übereinander)</span> <input type="number" min="1" max="20" placeholder="gemischt" class="svelte-x0a1f"/></label> <label class="feld svelte-x0a1f"><span class="svelte-x0a1f">Abschnitte je Fach</span> <input type="number" min="1" max="20" placeholder="gemischt" class="svelte-x0a1f"/></label></div> <div class="feld abstand svelte-x0a1f"><span class="svelte-x0a1f">Zugang</span> <div class="wahl svelte-x0a1f"><button>Nur von vorne</button> <button>Von beiden Seiten</button></div></div> <div class="feld abstand svelte-x0a1f"><span class="svelte-x0a1f">Vorderseite zeigt nach</span> <div class="wahl svelte-x0a1f"></div></div></section>`),zy=K(`<div class="kopf svelte-x0a1f"><h3 class="svelte-x0a1f"> </h3> <button class="knopf klein svelte-x0a1f">Fertig</button></div> <p class="klein svelte-x0a1f"> <kbd class="svelte-x0a1f">⇧</kbd>+Klick nimmt einzelne heraus.</p> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Gruppe</h4> <div class="knopfreihe svelte-x0a1f"><button class="knopf klein haupt svelte-x0a1f">⧉ Gruppe kopieren</button> <button class="knopf klein svelte-x0a1f">↻ Gruppe drehen</button> <button class="knopf klein gefahr svelte-x0a1f">Alle löschen</button></div> <p class="klein svelte-x0a1f">Die Kopie wird mit 1 m Gang darunter (oder daneben) eingefügt und gleich ausgewählt – so lassen sich ganze Regalreihen schnell vervielfältigen.</p></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Anordnen</h4> <div class="knopfreihe svelte-x0a1f"><button class="knopf klein svelte-x0a1f">⇹ Lückenlos nebeneinander</button> <button class="knopf klein svelte-x0a1f">⇳ Lückenlos untereinander</button></div> <div class="knopfreihe abstand svelte-x0a1f"><button class="knopf klein svelte-x0a1f">⇤ links</button> <button class="knopf klein svelte-x0a1f">rechts ⇥</button> <button class="knopf klein svelte-x0a1f">⤒ oben</button> <button class="knopf klein svelte-x0a1f">⤓ unten</button></div></section> <!>`,1),By=K(`<p class="warnung svelte-x0a1f"> </p>`),Vy=K(`<label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f"> </span> <div class="svelte-x0a1f"><input type="number" min="10" step="5" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label>`),Hy=K(`<span> </span>`),Uy=K(`<div class="vzeile svelte-x0a1f"></div>`),Wy=K(`<button><b class="svelte-x0a1f"> </b> </button>`),Gy=K(`<div class="kopf svelte-x0a1f"><h3 class="svelte-x0a1f"> </h3> <button class="knopf klein svelte-x0a1f">Fertig</button></div> <!> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Bezeichnung</h4> <div class="zwei svelte-x0a1f"><label class="feld svelte-x0a1f"><span class="svelte-x0a1f">Name</span> <input maxlength="20" title="Wird beim Verlassen des Feldes oder mit Enter übernommen" class="svelte-x0a1f"/></label> <label class="feld svelte-x0a1f"><span class="svelte-x0a1f">Wo steht es?</span> <input maxlength="120" placeholder="z. B. rechts neben der Werkbank" class="svelte-x0a1f"/></label></div></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Größe</h4> <div class="drei svelte-x0a1f"></div></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Aufteilung</h4> <div class="aufteilung svelte-x0a1f"><div class="zaehlwerk svelte-x0a1f"><span>Fächer (übereinander)</span> <div class="mini svelte-x0a1f"><button aria-label="Weniger Fächer" class="svelte-x0a1f">−</button> <b class="svelte-x0a1f"> </b> <button aria-label="Mehr Fächer" class="svelte-x0a1f">+</button></div> <span>Abschnitte je Fach</span> <div class="mini svelte-x0a1f"><button aria-label="Weniger Abschnitte" class="svelte-x0a1f">−</button> <b class="svelte-x0a1f"> </b> <button aria-label="Mehr Abschnitte" class="svelte-x0a1f">+</button></div></div> <div class="vorder svelte-x0a1f" title="Vorderansicht: grün = Geräte drin"><!> <div class="vboden svelte-x0a1f">Vorderansicht</div></div></div> <p class="klein svelte-x0a1f">Fächer = Böden übereinander (von unten gezählt). Abschnitte = Unterteilung eines Fachs nebeneinander. Werden belegte Fächer entfernt, fragt das Programm nach und lagert die Geräte ins nächstgelegene Fach um.</p></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Zugang</h4> <div class="wahl svelte-x0a1f"><button>Nur von vorne</button> <button>Von beiden Seiten (Durchgangsregal)</button></div></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Vorderseite zeigt nach</h4> <div class="kompass svelte-x0a1f"><!> <span class="mitte svelte-x0a1f"> </span></div></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Position</h4> <div class="zwei svelte-x0a1f"><label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Abstand linke Wand</span> <div class="svelte-x0a1f"><input type="number" min="0" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label> <label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Abstand hintere Wand</span> <div class="svelte-x0a1f"><input type="number" min="0" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label></div> <p class="klein svelte-x0a1f"> </p></section>`,1),Ky=K(`<button><i class="svelte-x0a1f"></i> </button>`),qy=K(`<button class="knopf klein svelte-x0a1f">Startpunkt zurücksetzen</button>`),Jy=K(`<p class="start svelte-x0a1f">★ Wege zu den Fächern beginnen an dieser Tür.</p> <!>`,1),Yy=K(`<button class="knopf klein svelte-x0a1f">★ Als Startpunkt für Wege festlegen</button>`),Xy=K(`<section class="svelte-x0a1f"><h4 class="svelte-x0a1f">So geht die Tür auf</h4> <div class="feld svelte-x0a1f"><span class="svelte-x0a1f">Scharnier – vom Raum aus auf die Tür geschaut</span> <div class="wahl svelte-x0a1f"><button>⟲ links</button> <button>rechts ⟳</button></div></div> <div class="feld abstand svelte-x0a1f"><span class="svelte-x0a1f">Öffnet nach</span> <div class="wahl svelte-x0a1f"><button>innen (in den Raum)</button> <button>außen</button></div></div> <p class="klein svelte-x0a1f">Der Punkt im Plan zeigt das Scharnier, der gestrichelte Bogen den Schwenkbereich.</p></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Wegbeschreibung</h4> <!></section>`,1),Zy=K(`<section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Wand</h4> <div class="kompass svelte-x0a1f"><!> <span class="mitte svelte-x0a1f">Raum</span></div> <div class="zwei abstand svelte-x0a1f"><label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f"> </span> <div class="svelte-x0a1f"><input type="number" min="0" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label> <label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Breite</span> <div class="svelte-x0a1f"><input type="number" min="30" step="5" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label></div> <input type="range" min="0" step="10" class="schieber svelte-x0a1f" aria-label="Position an der Wand"/> <p class="klein svelte-x0a1f"> </p></section>`),Qy=K(`<label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f"> </span> <div class="svelte-x0a1f"><input type="number" min="5" step="5" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label>`),$y=K(`<section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Größe</h4> <div class="drei svelte-x0a1f"></div> <button class="knopf klein abstand svelte-x0a1f">↻ Um 90° drehen</button></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Position</h4> <div class="zwei svelte-x0a1f"><label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Abstand linke Wand</span> <div class="svelte-x0a1f"><input type="number" min="0" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label> <label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Abstand hintere Wand</span> <div class="svelte-x0a1f"><input type="number" min="0" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label></div></section>`,1),e2=K(`<div class="kopf svelte-x0a1f"><h3 class="svelte-x0a1f"><i class="punkt svelte-x0a1f"></i> </h3> <button class="knopf klein svelte-x0a1f">Fertig</button></div> <!> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Art</h4> <div class="wahl arten svelte-x0a1f"></div> <label class="feld abstand svelte-x0a1f"><span class="svelte-x0a1f">Beschriftung</span> <input maxlength="60" class="svelte-x0a1f"/></label></section> <!> <!>`,1),t2=K(`<button> <small class="svelte-x0a1f"> </small></button>`),n2=K(`<button class="knopf klein abstand svelte-x0a1f">Alle Regale auswählen</button>`),r2=K(`<p class="klein svelte-x0a1f">Noch nichts eingetragen. Über „＋ Tür, Fenster, Hindernis“ hinzufügen – das hilft beim Zurechtfinden.</p>`),i2=K(`<button><span class="zeile svelte-x0a1f"><i class="svelte-x0a1f"></i> </span> <small class="svelte-x0a1f"> </small></button>`),a2=K(`<h3 class="svelte-x0a1f">Raum</h3> <p class="klein svelte-x0a1f">Etwas im Plan anklicken, um es zu bearbeiten. Mehrere auswählen: <kbd class="svelte-x0a1f">⇧</kbd>+Klick oder auf freier Fläche einen Rahmen ziehen.</p> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f">Raumgröße (innen)</h4> <div class="zwei svelte-x0a1f"><label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Breite (links → rechts)</span> <div class="svelte-x0a1f"><input type="number" min="100" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label> <label class="feld einheit svelte-x0a1f"><span class="svelte-x0a1f">Tiefe (hinten → vorne)</span> <div class="svelte-x0a1f"><input type="number" min="100" step="10" class="svelte-x0a1f"/><em class="svelte-x0a1f">cm</em></div></label></div></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f"> </h4> <div class="wahl liste svelte-x0a1f"></div> <!></section> <section class="svelte-x0a1f"><h4 class="svelte-x0a1f"> </h4> <!> <div class="wahl liste svelte-x0a1f"></div></section> <section class="tasten svelte-x0a1f"><h4 class="svelte-x0a1f">Tastenkürzel</h4> <p class="svelte-x0a1f"><kbd class="svelte-x0a1f">←↑→↓</kbd> verschieben (mit <kbd class="svelte-x0a1f">⇧</kbd> 50 cm) · <kbd class="svelte-x0a1f">R</kbd> drehen · <kbd class="svelte-x0a1f">Strg</kbd>+<kbd class="svelte-x0a1f">D</kbd> kopieren · <kbd class="svelte-x0a1f">Entf</kbd> löschen · <kbd class="svelte-x0a1f">Strg</kbd>+<kbd class="svelte-x0a1f">A</kbd> alles auswählen · <kbd class="svelte-x0a1f">Strg</kbd>+<kbd class="svelte-x0a1f">Z</kbd> rückgängig · <kbd class="svelte-x0a1f">Esc</kbd> Auswahl aufheben</p> <p class="svelte-x0a1f">Beim Ziehen rastet alles an Wänden und an Kanten von Regalen und Hindernissen ein (rosa Hilfslinie). Türen und Fenster lassen sich an jede Wand ziehen.</p></section>`,1),o2=K(`<div class="werkzeug svelte-x0a1f"><div class="gruppe svelte-x0a1f"><button class="knopf haupt svelte-x0a1f">＋ Regal</button> <button class="knopf svelte-x0a1f" title="Nummeriert alle Regale ab dem Eingang: erst an den Wänden entlang, dann die Mitte Reihe für Reihe">Ab Eingang nummerieren</button> <div class="menue svelte-x0a1f" role="presentation"><button class="knopf haupt hell svelte-x0a1f">＋ Tür, Fenster, Hindernis ▾</button> <!></div> <span class="trenner svelte-x0a1f"></span> <button title="Antippen fügt zur Auswahl hinzu (für Tablets)"> </button> <button class="knopf svelte-x0a1f" title="Strg + D"> </button> <button class="knopf svelte-x0a1f" title="Taste R">↻ Drehen</button> <button class="knopf gefahr svelte-x0a1f" title="Entf"> </button></div> <div class="gruppe svelte-x0a1f"><button class="knopf svelte-x0a1f" title="Strg + Z"> </button> <span><!></span></div></div> <div class="editor svelte-x0a1f"><div><!> <div class="legende svelte-x0a1f"><span class="svelte-x0a1f"><i class="l-front svelte-x0a1f"></i>Regal-Vorderseite</span> <span class="svelte-x0a1f"><i class="l-belegt svelte-x0a1f"></i>Regal mit Geräten</span> <span class="svelte-x0a1f"><i class="l-leer svelte-x0a1f"></i>leeres Regal</span> <span class="svelte-x0a1f"><i class="l-hind svelte-x0a1f"></i>Hindernis</span> <span class="svelte-x0a1f"><i class="l-tuer svelte-x0a1f"></i>Tür (★ = Start für Wege)</span> <span class="svelte-x0a1f"><i class="l-fenster svelte-x0a1f"></i>Fenster</span> <span class="tipp svelte-x0a1f">Mehrere auswählen: <kbd class="svelte-x0a1f">⇧</kbd>+Klick oder Rahmen ziehen</span></div></div> <aside class="svelte-x0a1f"><!></aside></div> <div class="vorschaukopf svelte-x0a1f"><h3 class="svelte-x0a1f">3D-Vorschau</h3> <button class="knopf klein svelte-x0a1f"> </button></div> <!>`,1);function s2(e,t){We(t,!0);let n=[`hinten`,`links`,`rechts`,`vorne`],r=R(Qt({breite:800,tiefe:600,start_tuer:null})),i=R(Qt([])),a=R(Qt([])),o=R(Qt([])),s=R(``),c=R(Qt([])),l=R(null),u=R(null),d=R(!0),f=R(!1),p=R(!1),h=R(!1),g=null,_=R(!1),v,y={},b={},x=``,S=(e,t)=>`${e}:${t}`,C=L(()=>W(o).at(-1)??null),w=L(()=>te(W(C))),T=L(()=>W(C)?.art??null),E=L(()=>W(o).map(e=>({...e,o:te(e)})).filter(e=>e.o)),D=L(()=>W(E).length>1),O=L(()=>new Set(W(o).map(e=>S(e.art,e.id))));function k(e,t){z(o,[{art:e,id:t}],!0)}function A(){z(o,[],!0)}function j(e,t){let n=S(e,t);z(o,W(O).has(n)?W(o).filter(e=>S(e.art,e.id)!==n):[...W(o),{art:e,id:t}],!0)}let ee=(e,t)=>W(O).has(S(e,t.id));async function M(){let e=await x0(`/api/regale`);z(r,e.raum,!0),z(i,e.regale,!0),z(a,e.elemente??[],!0);for(let e of W(i))y[S(`regal`,e.id)]=JSON.stringify(ne(`regal`,e));for(let e of W(a))y[S(`element`,e.id)]=JSON.stringify(ne(`element`,e));x=JSON.stringify(et()),z(o,W(o).filter(e=>te(e)),!0),z(f,!0)}bo(M);function te(e){return e?(e.art===`regal`?W(i):W(a)).find(t=>t.id===e.id)??null:null}function ne(e,t){let n={x:Number(t.x),y:Number(t.y),breite:Number(t.breite),tiefe:Number(t.tiefe),hoehe:Number(t.hoehe),drehung:Number(t.drehung)};return e===`regal`?{name:String(t.name??``).trim(),beschreibung:t.beschreibung??``,...n,ebenen:Number(t.ebenen),faecher:Number(t.faecher),zugang:t.zugang??`vorne`}:{typ:t.typ,bezeichnung:String(t.bezeichnung??``).trim(),wand:t.wand??``,pos:Number(t.pos),...n,anschlag:t.anschlag??`links`,oeffnet:t.oeffnet??`innen`}}function re(e,t){return e===`regal`?`Regal ${t.name}`:D0(t)}function ie(e,t){if(e===`regal`){if(!t.name)return`Bitte einen Namen eingeben.`;if(!(t.breite>=20&&t.tiefe>=10&&t.hoehe>=20))return`Breite mind. 20 cm, Tiefe mind. 10 cm, Höhe mind. 20 cm.`;if(!(t.ebenen>=1&&t.ebenen<=20&&t.faecher>=1&&t.faecher<=20))return`Fächer und Abschnitte: 1 bis 20.`}else if(!(t.breite>=10&&t.tiefe>=5&&t.hoehe>=5))return`Bitte sinnvolle Maße eingeben.`;return``}let ae=(e,t)=>e===`regal`?`/api/admin/regale/${t}`:`/api/admin/elemente/${t}`;function oe(e,t,n=600){let r=S(e,t.id);clearTimeout(b[r]),z(s,`speichert`),b[r]=setTimeout(()=>se(e,t),n)}async function se(e,t,n=!0,r=`Änderung`){let i=S(e,t.id);clearTimeout(b[i]);let a=ne(e,t),o=JSON.stringify(a),l=y[i];if(o===l)return z(s,`ok`),null;let u=ie(e,a);if(u)return z(s,`fehler`),v0(u,`fehler`),null;z(s,`speichert`);try{try{await x0(ae(e,t.id),{method:`PUT`,body:a})}catch(n){if(n.code===`name_vergeben`&&e===`regal`)return await ce(t,a,n.daten,l);if(n.code!==`belegt`||e!==`regal`)throw n;if(!await y0(`${n.message}\n\nSollen diese Geräte ins nächstgelegene verbleibende Fach von ${a.name} umgelagert werden?`,`Ja, umlagern`,!1))throw Error(`Nicht geändert.`);v0(`${(await x0(`${ae(e,t.id)}?umlagern=true`,{method:`PUT`,body:a})).umgelagert} Lagerplätze umgelagert.`)}y[i]=o,n&&l&&z(c,[...W(c).slice(-49),{schritte:[{art:e,id:t.id,daten:JSON.parse(l)}],text:`${r}: ${re(e,t)}`}],!0),z(s,`ok`);let u=JSON.parse(l||`{}`);return e===`regal`&&(u.ebenen!==a.ebenen||u.faecher!==a.faecher)&&await M(),b0(),l?{art:e,id:t.id,daten:JSON.parse(l)}:null}catch(e){return e.message!==`Nicht geändert.`&&v0(e.message,`fehler`),l&&Object.assign(t,JSON.parse(l)),z(s,`fehler`),null}}async function ce(e,t,n,r){let a=S(`regal`,e.id),o=n?.alter_name??JSON.parse(r||`{}`).name,l=n?.anderes_name??t.name;if(!await y0(`Den Namen „${l}“ hat schon ein anderes Regal.\n\nSollen die beiden Regale ihre Namen tauschen?\n• dieses Regal heißt dann „${l}“\n• das bisherige Regal „${l}“ heißt dann „${o}“\n\nDie Geräte bleiben, wo sie sind. Gedruckte Regalschilder und Etiketten sollten danach neu gedruckt werden.`,`Ja, Namen tauschen`,!1))return r&&Object.assign(e,JSON.parse(r)),z(s,`ok`),null;try{let n=await x0(`${ae(`regal`,e.id)}?tauschen=true`,{method:`PUT`,body:{...t,name:l}});e.name=l,y[a]=JSON.stringify(ne(`regal`,e));let r=W(i).find(e=>e.id===n.getauscht?.id);return r&&(r.name=n.getauscht.name,y[S(`regal`,r.id)]=JSON.stringify(ne(`regal`,r))),n.getauscht&&z(c,[...W(c).slice(-49),{namen:{[e.id]:o,[n.getauscht.id]:l},text:`Namen getauscht: ${o} ↔ ${l}`}],!0),z(s,`ok`),b0(),v0(`Namen getauscht: Dieses Regal heißt jetzt ${l}, das andere ${o}.`),null}catch(t){return v0(t.message,`fehler`),r&&Object.assign(e,JSON.parse(r)),z(s,`fehler`),null}}async function le(e){let t=await x0(`/api/admin/regale/namen`,{method:`POST`,body:{namen:e}});for(let[t,n]of Object.entries(e)){let e=W(i).find(e=>e.id===Number(t));e&&(e.name=n,y[S(`regal`,e.id)]=JSON.stringify(ne(`regal`,e)))}return b0(),t.alt}async function ue(e,t){let n=[];for(let{art:t,o:r}of e){let e=await se(t,r,!1);e&&n.push(e)}n.length&&z(c,[...W(c).slice(-49),{schritte:n,text:t}],!0)}async function de(){let e=W(c).at(-1);if(!e)return;if(z(c,W(c).slice(0,-1),!0),e.namen){try{await le(e.namen),z(o,Object.keys(e.namen).map(e=>({art:`regal`,id:Number(e)})),!0),v0(`Rückgängig – ${e.text}`)}catch(t){v0(t.message,`fehler`),z(c,[...W(c),e],!0)}return}if(e.papierkorb){try{let t=await x0(`/api/admin/wiederherstellen`,{method:`POST`,body:e.papierkorb});b0(),await M(),z(o,[...t.regale.map(e=>({art:`regal`,id:e})),...t.elemente.map(e=>({art:`element`,id:e}))],!0),v0(`Rückgängig – ${e.text} (wieder da)`)}catch(t){v0(t.message,`fehler`),z(c,[...W(c),e],!0)}return}let t=[];for(let n of e.schritte??[]){let e=te(n);e&&(Object.assign(e,n.daten),t.push({art:n.art,o:e}))}z(o,e.schritte.map(e=>({art:e.art,id:e.id})),!0);for(let{art:e,o:n}of t)await se(e,n,!1);v0(`Rückgängig – ${e.text}`)}function fe(e){let t=Number(e.drehung)===90||Number(e.drehung)===270;return{w:Number(t?e.tiefe:e.breite)||0,h:Number(t?e.breite:e.tiefe)||0}}let pe=e=>Math.round(e/10)*10,me=(e,t)=>Math.min(Math.max(0,e),Math.max(0,t)),N=L(()=>[...W(i).map(e=>({art:`regal`,o:e})),...W(a).filter(e=>!E0(e)).map(e=>({art:`element`,o:e}))]);function he(e){let t=fe(e);return{x:Number(e.x),y:Number(e.y),w:t.w,h:t.h}}function ge(e,t){return e.x<t.x+t.w-.5&&t.x<e.x+e.w-.5&&e.y<t.y+t.h-.5&&t.y<e.y+e.h-.5}function _e(e){let t=e.map(e=>he(e)),n=Math.min(...t.map(e=>e.x)),r=Math.min(...t.map(e=>e.y));return{x:n,y:r,w:Math.max(...t.map(e=>e.x+e.w))-n,h:Math.max(...t.map(e=>e.y+e.h))-r}}function ve(e){let t=Number(e.breite),n=j0(e)>0?Math.min(t,100):60,[i,a]=O0(e.wand,Number(e.pos),0,W(r).breite,W(r).tiefe),[o,s]=O0(e.wand,Number(e.pos)+t,n,W(r).breite,W(r).tiefe);return{x:Math.min(i,o),y:Math.min(a,s),w:Math.abs(o-i),h:Math.abs(s-a)}}let be=L(()=>{let e=new Map,t=(t,n)=>e.set(t,[...e.get(t)??[],n]);for(let e=0;e<W(N).length;e++)for(let n=e+1;n<W(N).length;n++){let r=W(N)[e],i=W(N)[n];ge(he(r.o),he(i.o))&&(t(S(r.art,r.o.id),`Überschneidet sich mit ${re(i.art,i.o)}.`),t(S(i.art,i.o.id),`Überschneidet sich mit ${re(r.art,r.o)}.`))}for(let e of W(a).filter(e=>e.typ===`tuer`)){let n=ve(e);for(let r of W(N))ge(n,he(r.o))&&(t(S(`element`,e.id),`Wird von ${re(r.art,r.o)} zugestellt.`),t(S(r.art,r.o.id),`Steht vor der Tür „${D0(e)}“.`))}return e});function xe(e,t,n,i){let{w:a,h:o}=fe(e),s=[[0,null],[W(r).breite-a,null]],c=[[0,null],[W(r).tiefe-o,null]];for(let e of W(N)){if(i.has(S(e.art,e.o.id)))continue;let t=he(e.o);s.push([t.x,t.x],[t.x+t.w,t.x+t.w],[t.x-a,t.x],[t.x+t.w-a,t.x+t.w]),c.push([t.y,t.y],[t.y+t.h,t.y+t.h],[t.y-o,t.y],[t.y+t.h-o,t.y+t.h])}let l=(e,t)=>{let n=null;for(let[r,i]of t){let t=Math.abs(e-r);t<=15&&(!n||t<n.abstand)&&(n={ziel:r,linie:i,abstand:t})}return n},u=l(t,s),d=l(n,c);return{x:u?u.ziel:pe(t),y:d?d.ziel:pe(n),fx:u?.linie??null,fy:d?.linie??null}}function Se(e,t,n){let i={hinten:n,vorne:W(r).tiefe-n,links:t,rechts:W(r).breite-t},a=Object.entries(i).sort((e,t)=>e[1]-t[1])[0][0];return{wand:a,pos:me(pe((a===`vorne`||a===`hinten`?t:n)-Number(e.breite)/2),k0(a,W(r))-Number(e.breite))}}function Ce(e){let t=v.createSVGPoint();return t.x=e.clientX,t.y=e.clientY,t.matrixTransform(v.getScreenCTM().inverse())}let F=L(()=>W(E).filter(e=>!(e.art===`element`&&E0(e.o))));function we(e,t,n){if(e.button!==0)return;if(e.preventDefault(),e.stopPropagation(),z(p,!1),e.shiftKey||e.ctrlKey||e.metaKey||W(h)){j(t,n.id);return}let r=W(D)&&ee(t,n);r||k(t,n.id);let i=Ce(e),a=r&&!(t===`element`&&E0(n))?W(F).map(e=>({art:e.art,o:e.o,x:Number(e.o.x),y:Number(e.o.y)})):[{art:t,o:n,x:Number(n.x),y:Number(n.y)}];g={art:t,o:n,dx:i.x-n.x,dy:i.y-n.y,mit:a,start:JSON.stringify(a.map(e=>ne(e.art,e.o))),wandStart:JSON.stringify(ne(t,n))},z(_,!0),v.setPointerCapture(e.pointerId)}function Te(e){if(W(u)){let t=Ce(e);W(u).x1=t.x,W(u).y1=t.y;return}if(!g)return;let t=Ce(e),{art:n,o:i}=g;if(n===`element`&&E0(i)){let e=Se(i,t.x,t.y);i.wand=e.wand,i.pos=e.pos;return}let a=new Set(g.mit.map(e=>S(e.art,e.o.id))),o=xe(i,t.x-g.dx,t.y-g.dy,a),s=g.mit.find(e=>e.o===i),c=o.x-s.x,d=o.y-s.y,f=_e(g.mit.map(e=>({...e.o,x:e.x,y:e.y})));c=Math.min(Math.max(c,-f.x),W(r).breite-(f.x+f.w)),d=Math.min(Math.max(d,-f.y),W(r).tiefe-(f.y+f.h));for(let e of g.mit)e.o.x=e.x+c,e.o.y=e.y+d;z(l,{x:o.fx,y:o.fy},!0)}function Ee(){if(W(u)){De();return}if(!g)return;let{art:e,o:t,mit:n,start:r,wandStart:i}=g;g=null,z(_,!1),z(l,null),e===`element`&&E0(t)?JSON.stringify(ne(e,t))!==i&&se(e,t,!0,`Verschieben`):JSON.stringify(n.map(e=>ne(e.art,e.o)))!==r&&(n.length===1?se(e,t,!0,`Verschieben`):ue(n,`Gruppe verschoben (${n.length})`))}function I(e){if(e.button!==0)return;z(p,!1);let t=Ce(e);z(u,{x0:t.x,y0:t.y,x1:t.x,y1:t.y,dazu:e.shiftKey||e.ctrlKey||e.metaKey||W(h)},!0),v.setPointerCapture(e.pointerId)}function De(){let e=W(u);z(u,null);let t=Math.min(e.x0,e.x1),n=Math.min(e.y0,e.y1),r=Math.abs(e.x1-e.x0),i=Math.abs(e.y1-e.y0);if(r<8&&i<8){e.dazu||A();return}let a=W(N).filter(e=>ge({x:t,y:n,w:r,h:i},he(e.o))).map(e=>({art:e.art,id:e.o.id})),s=e.dazu?[...W(o)]:[];for(let e of a)s.some(t=>t.art===e.art&&t.id===e.id)||s.push(e);z(o,s,!0)}let Oe=L(()=>W(u)?{x:Math.min(W(u).x0,W(u).x1),y:Math.min(W(u).y0,W(u).y1),w:Math.abs(W(u).x1-W(u).x0),h:Math.abs(W(u).y1-W(u).y0)}:null);function ke(e,t,n){let i=fe(t),a=t.x+i.w/2,o=t.y+i.h/2;t.drehung=(n%360+360)%360;let s=fe(t);t.x=me(pe(a-s.w/2),W(r).breite-s.w),t.y=me(pe(o-s.h/2),W(r).tiefe-s.h),se(e,t,!0,`Drehen`)}function Ae(e,t){let n=String(e).match(/^(.*?)(\d+)$/),r=e=>t.has(e.toLowerCase()),i;if(n){let e=Number(n[2])+1;for(;r(`${n[1]}${e}`);)e++;i=`${n[1]}${e}`}else{let t=2;for(;r(`${e}-${t}`);)t++;i=`${e}-${t}`.slice(0,20)}return t.add(i.toLowerCase()),i}let je=()=>new Set(W(i).map(e=>e.name.toLowerCase()));function Me(e,t,n=[]){let i=(n,i)=>n>=0&&i>=0&&n+e<=W(r).breite&&i+t<=W(r).tiefe&&W(N).every(r=>!ge({x:n,y:i,w:e,h:t},he(r.o)));for(let[e,t]of n)if(i(e,t))return{x:e,y:t};for(let n=0;n+t<=W(r).tiefe;n+=10)for(let t=0;t+e<=W(r).breite;t+=10)if(i(t,n))return{x:t,y:n};return{x:0,y:0}}function Ne(e,t=null){let n=(t,n)=>n>=0&&n+e<=k0(t,W(r))&&W(a).filter(e=>E0(e)&&e.wand===t).every(t=>n+e<=Number(t.pos)||n>=Number(t.pos)+Number(t.breite));if(t&&n(t.wand,t.pos))return t;for(let t of[`vorne`,`hinten`,`links`,`rechts`])for(let i=20;i+e<=k0(t,W(r));i+=10)if(n(t,i))return{wand:t,pos:i};return{wand:`vorne`,pos:0}}async function Pe(e){let t=await S0(`/api/admin/regale`,{method:`POST`,body:e});t&&(b0(),await M(),k(`regal`,t.id),v0(`Regal ${e.name} angelegt.`))}async function Fe(e){let t=await S0(`/api/admin/elemente`,{method:`POST`,body:e});t&&(b0(),await M(),k(`element`,t.id),v0(`${D0(e)} angelegt – jetzt an die richtige Stelle ziehen.`))}function Ie(){let e=1;for(;W(i).some(t=>t.name.toLowerCase()===`r${e}`);)e++;Pe({name:`R${e}`,beschreibung:``,breite:100,tiefe:50,hoehe:200,drehung:0,ebenen:4,faecher:1,zugang:`vorne`,...Me(100,50)})}function Le(e){z(p,!1);let t=C0[e],n={typ:e,bezeichnung:t.name,breite:t.breite,tiefe:t.tiefe,hoehe:t.hoehe,drehung:0,x:0,y:0,wand:``,pos:0,anschlag:`links`,oeffnet:`innen`};t.wand?Fe({...n,...Ne(t.breite)}):Fe({...n,...Me(t.breite,t.tiefe)})}function Re(e){let t=_e(e),n=(t,n)=>e.every(e=>{let i=he(e),a={x:i.x+t,y:i.y+n,w:i.w,h:i.h};return a.x>=0&&a.y>=0&&a.x+a.w<=W(r).breite&&a.y+a.h<=W(r).tiefe&&W(N).every(e=>!ge(a,he(e.o)))}),i=[[0,t.h+100],[t.w+20,0],[0,-(t.h+100)],[-(t.w+20),0],[0,t.h],[t.w,0],[0,-t.h],[-t.w,0]];for(let[e,t]of i)if(n(e,t))return{dx:e,dy:t};for(let e=-t.y;e<=W(r).tiefe-t.y-t.h;e+=10)for(let i=-t.x;i<=W(r).breite-t.x-t.w;i+=10)if(n(i,e))return{dx:i,dy:e};return null}async function ze(){if(!W(E).length)return;let e=W(E).filter(e=>e.art===`element`&&E0(e.o)),t=W(E).filter(e=>!(e.art===`element`&&E0(e.o))),n=[],r=je();if(t.length){let e=Re(t.map(e=>e.o));if(!e)return v0(`Im Raum ist kein Platz für die Kopie. Bitte erst Platz schaffen oder den Raum vergrößern.`,`fehler`);for(let i of t){let t=ne(i.art,i.o),a={...t,x:t.x+e.dx,y:t.y+e.dy};i.art===`regal`&&(a.name=Ae(t.name,r));let o=await S0(i.art===`regal`?`/api/admin/regale`:`/api/admin/elemente`,{method:`POST`,body:a});o&&n.push({art:i.art,id:o.id})}}for(let t of e){let e=ne(`element`,t.o),r=Ne(e.breite,{wand:e.wand,pos:e.pos+e.breite+30}),i=await S0(`/api/admin/elemente`,{method:`POST`,body:{...e,...r}});i&&n.push({art:`element`,id:i.id})}n.length&&(b0(),await M(),z(o,n,!0),v0(n.length===1?`Kopie angelegt.`:`${n.length} Teile kopiert – die Kopie ist ausgewählt und kann direkt verschoben werden.`))}async function Be(){if(!W(E).length)return;let e=W(E).filter(e=>e.art===`regal`).reduce((e,t)=>e+ut(t.o),0),t=W(E).length===1?re(W(E)[0].art,W(E)[0].o):`${W(E).length} ausgewählte Teile`;if(!await y0((e?`${t} löschen?\n\nDarin liegen noch ${e} Geräte – sie werden mitgelöscht. Vorher wird automatisch eine Sicherung angelegt (unter „Excel & Backup“ wiederherstellbar).`:`${t} wirklich löschen?`)+`

Falls es ein Versehen war: „↶ Rückgängig“ (Strg + Z) holt alles wieder zurück.`,e?`Mit ${e} Geräten löschen`:`Löschen`))return;let n=0,r={regale:[],elemente:[]};for(let e of W(E)){let t=await S0(e.art===`regal`?`${ae(`regal`,e.o.id)}?mit_inhalt=true`:ae(`element`,e.o.id),{method:`DELETE`});t&&(n++,t.papierkorb&&(e.art===`regal`?r.regale:r.elemente).push(t.papierkorb))}(r.regale.length||r.elemente.length)&&z(c,[...W(c).slice(-49),{papierkorb:r,text:`${t} gelöscht`}],!0),A(),b0(),await M(),v0(`${n===1?t:n+` Teile`} gelöscht.`)}function Ve(){let e={};for(let t of W(i)){let n=/^(.*?)(\d+)$/.exec(String(t.name).trim());n&&(e[n[1]]=(e[n[1]]??0)+1)}let t=Object.entries(e).sort((e,t)=>t[1]-e[1])[0];return t?t[0]:`R`}async function He(){if(!W(i).length)return;let e=W(a).find(e=>e.id===W(r).start_tuer)??W(a).find(e=>e.typ===`tuer`),t=uy(W(r),W(i),W(a)),n=Ve(),o={};t.forEach((e,t)=>{o[e.id]=`${n}${t+1}`});let s=t.filter(e=>e.name!==o[e.id]);if(!s.length)return v0(`Die Regale sind schon ab dem Eingang durchnummeriert.`);let l=t.slice(0,12).map(e=>`${o[e.id]}  ←  bisher ${e.name}`).join(`
`);if(await y0(`Regale ab ${e?`„${D0(e)}“`:`dem Eingang`} neu nummerieren?\n\n${n}1 ist das Regal direkt am Eingang. Gezählt wird zuerst an den Wänden entlang im Kreis, danach die Regale in der Raummitte Reihe für Reihe. (${s.length} von ${t.length} Regalen bekommen einen neuen Namen).\n\n${l}${t.length>12?`
…`:``}\n\nDie Geräte bleiben, wo sie sind. Gedruckte Regalschilder und Etiketten bitte danach neu drucken. Mit „↶ Rückgängig“ lässt sich das zurücknehmen.`,`Ja, neu nummerieren`,!1))try{let e=await le(o);z(c,[...W(c).slice(-49),{namen:e,text:`Regale neu nummeriert`}],!0),v0(`${s.length} Regale neu nummeriert – ${n}1 steht jetzt am Eingang.`)}catch(e){v0(e.message,`fehler`)}}function Ue(){if(W(D))return Ke();let e=W(w);!e||W(T)===`element`&&E0(e)||ke(W(T),e,Number(e.drehung)+90)}function Ke(){let e=W(F);if(!e.length)return;let t=_e(e.map(e=>e.o)),n=t.x+t.w/2,i=t.y+t.h/2;for(let{o:t}of e){let e=fe(t),r=t.x+e.w/2,a=n-(t.y+e.h/2-i),o=i+(r-n);t.drehung=(Number(t.drehung)+90)%360;let s=fe(t);t.x=pe(a-s.w/2),t.y=pe(o-s.h/2)}let a=_e(e.map(e=>e.o)),o=Math.min(Math.max(0,-a.x),W(r).breite)-Math.max(0,a.x+a.w-W(r).breite),s=Math.min(Math.max(0,-a.y),W(r).tiefe)-Math.max(0,a.y+a.h-W(r).tiefe);for(let{o:t}of e)t.x+=o,t.y+=s;ue(e,`Gruppe gedreht (${e.length})`)}function qe(e){let t=W(F);if(t.length<2)return;let n=_e(t.map(e=>e.o));for(let{o:r}of t){let t=fe(r);e===`links`&&(r.x=n.x),e===`rechts`&&(r.x=n.x+n.w-t.w),e===`oben`&&(r.y=n.y),e===`unten`&&(r.y=n.y+n.h-t.h)}ue(t,`Ausgerichtet`)}function Je(e){let t=[...W(F)].sort((t,n)=>e?t.o.x-n.o.x:t.o.y-n.o.y);if(t.length<2)return;let n=e?t[0].o.x:t[0].o.y,i=e?t[0].o.y:t[0].o.x;for(let{o:r}of t){let t=fe(r);e?(r.x=n,r.y=i,n+=t.w):(r.y=n,r.x=i,n+=t.h)}let a=_e(t.map(e=>e.o));if(a.x+a.w>W(r).breite||a.y+a.h>W(r).tiefe){v0(`Aneinandergereiht passt die Gruppe nicht in den Raum – bitte erst verschieben.`,`fehler`);for(let{art:e,o:n}of t)Object.assign(n,JSON.parse(y[S(e,n.id)]))}else ue(t,e?`Nebeneinander gereiht`:`Untereinander gereiht`)}let Ye=L(()=>W(E).filter(e=>e.art===`regal`).map(e=>e.o));function Xe(e){let t=new Set(W(Ye).map(t=>String(t[e])));return t.size===1?[...t][0]:``}async function Ze(e,t){if(t===``||t==null)return;let n=W(Ye).map(e=>({art:`regal`,o:e}));for(let{o:i}of n)if(e===`drehung`){let e=fe(i),n=i.x+e.w/2,a=i.y+e.h/2;i.drehung=Number(t);let o=fe(i);i.x=me(pe(n-o.w/2),W(r).breite-o.w),i.y=me(pe(a-o.h/2),W(r).tiefe-o.h)}else i[e]=[`zugang`].includes(e)?t:Number(t);await ue(n,`Für ${n.length} Regale geändert`)}async function Qe(e){let t=W(r).start_tuer===e.id?null:e.id;await S0(`/api/admin/start-tuer`,{method:`PUT`,body:{id:t}})&&(W(r).start_tuer=t,b0(),v0(t?`Wege beginnen jetzt an „${D0(e)}“.`:`Wege beginnen wieder an der ersten Tür.`))}let $e=L(()=>W(r).start_tuer??W(a).find(e=>e.typ===`tuer`)?.id??null);function et(){return{breite:Number(W(r).breite),tiefe:Number(W(r).tiefe)}}let tt;function nt(){clearTimeout(tt),z(s,`speichert`),tt=setTimeout(rt,700)}async function rt(){let e=et();if(JSON.stringify(e)===x)z(s,`ok`);else{if(!(e.breite>=100&&e.tiefe>=100))return z(s,`fehler`),v0(`Der Raum muss mindestens 100 × 100 cm groß sein.`,`fehler`);try{await x0(`/api/admin/raum`,{method:`PUT`,body:e}),x=JSON.stringify(e),z(s,`ok`),b0()}catch(e){v0(e.message,`fehler`),Object.assign(W(r),JSON.parse(x)),z(s,`fehler`)}}}function it(e){if(p0.frage)return;let t=e.target;if(t&&[`INPUT`,`TEXTAREA`,`SELECT`].includes(t.tagName))return;let n=e.ctrlKey||e.metaKey,i=e.key.toLowerCase();if(n&&i===`z`){e.preventDefault(),de();return}if(n&&i===`a`){e.preventDefault(),z(o,W(N).map(e=>({art:e.art,id:e.o.id})),!0);return}if(e.key===`Escape`){A(),z(p,!1);return}if(!W(E).length)return;if(n&&i===`d`){e.preventDefault(),ze();return}if(e.key===`Delete`||e.key===`Backspace`){e.preventDefault(),Be();return}if(i===`r`&&!n){Ue();return}let a=e.shiftKey?50:10,s={ArrowLeft:[-a,0],ArrowRight:[a,0],ArrowUp:[0,-a],ArrowDown:[0,a]}[e.key];if(!s)return;if(e.preventDefault(),!W(D)&&W(T)===`element`&&E0(W(w))){let e=W(w),t=e.wand===`vorne`||e.wand===`hinten`?s[0]:s[1];if(!t)return;e.pos=me(Number(e.pos)+t,k0(e.wand,W(r))-Number(e.breite)),oe(`element`,e,700);return}let c=W(F),l=_e(c.map(e=>e.o)),u=Math.min(Math.max(s[0],-l.x),W(r).breite-(l.x+l.w)),d=Math.min(Math.max(s[1],-l.y),W(r).tiefe-(l.y+l.h));for(let{art:e,o:t}of c)t.x=Number(t.x)+u,t.y=Number(t.y)+d,oe(e,t,700)}let at=[{grad:180,text:`hinten`,pfeil:`↑`},{grad:90,text:`links`,pfeil:`←`},{grad:0,text:`vorne`,pfeil:`↓`},{grad:270,text:`rechts`,pfeil:`→`}],ot={hinten:`↑`,links:`←`,rechts:`→`,vorne:`↓`};function st(e,t=1){let{w:n,h:r}=fe(e);switch((Number(e.drehung)+(t===1?0:180))%360){case 90:return{x1:e.x,y1:e.y,x2:e.x,y2:e.y+r,nx:-1,ny:0};case 180:return{x1:e.x,y1:e.y,x2:e.x+n,y2:e.y,nx:0,ny:-1};case 270:return{x1:e.x+n,y1:e.y,x2:e.x+n,y2:e.y+r,nx:1,ny:0};default:return{x1:e.x,y1:e.y+r,x2:e.x+n,y2:e.y+r,nx:0,ny:1}}}function ct(e){let t=(e.x1+e.x2)/2+e.nx*14,n=(e.y1+e.y2)/2+e.ny*14,r=-e.ny,i=e.nx;return`${t+e.nx*9},${n+e.ny*9} ${t+r*9},${n+i*9} ${t-r*9},${n-i*9}`}function lt(e){let{w:t,h:n}=fe(e),r=Number(e.faecher),i=[],a=Number(e.drehung)===90||Number(e.drehung)===270;for(let o=1;o<r;o++)a?i.push({x1:e.x,y1:e.y+n*o/r,x2:e.x+t,y2:e.y+n*o/r}):i.push({x1:e.x+t*o/r,y1:e.y,x2:e.x+t*o/r,y2:e.y+n});return i}let ut=e=>e.faecherliste?.reduce((e,t)=>e+t.stueck,0)??0;function dt(e){let t=(t,n)=>O0(e.wand,t,n,W(r).breite,W(r).tiefe),n=Number(e.pos),i=Number(e.breite),a={start:t(n,0),ende:t(n+i,0),text:t(n+i/2,e.typ===`tuer`&&j0(e)<0?-30-i*.6:-30)};if(e.typ===`tuer`){let r=A0(e)?n:n+i,o=A0(e)?n+i:n,s=j0(e),c=[];for(let e=0;e<=16;e++){let n=Math.PI/2*(e/16);c.push(t(r+(o-r)*Math.cos(n),s*i*Math.sin(n)).join(`,`))}a.blatt=[t(r,0),t(r,s*i)],a.bogen=c.join(` `),a.scharnier=t(r,0)}else a.innen=[t(n,5),t(n+i,5)],a.aussen=[t(n,-5),t(n+i,-5)];return a}let ft=L(()=>Array.from({length:Math.floor(W(r).breite/100)+1},(e,t)=>t*100)),pt=L(()=>Array.from({length:Math.floor(W(r).tiefe/100)+1},(e,t)=>t*100)),mt=L(()=>Array.from({length:Math.floor(W(r).breite/50)},(e,t)=>(t+1)*50).filter(e=>e%100&&e<W(r).breite)),ht=L(()=>Array.from({length:Math.floor(W(r).tiefe/50)},(e,t)=>(t+1)*50).filter(e=>e%100&&e<W(r).tiefe)),gt=L(()=>{let e=!W(D)&&W(T)===`regal`?W(w):null;if(!e)return[];let t=[];for(let n=Number(e.ebenen);n>=1;n--){let r=[];for(let t=1;t<=Number(e.faecher);t++){let i=e.faecherliste?.find(e=>e.ebene===n&&e.spalte===t);r.push({e:n,s:t,stueck:i?.stueck??0})}t.push(r)}return t});function _t(e,t,n){e[t]=Math.max(1,Math.min(20,Number(e[t])+n)),oe(`regal`,e,400)}let vt=(e,t)=>W(be).has(S(e,t.id)),yt=L(()=>W(w)?W(be).get(S(W(T),W(w).id))??[]:[]),bt=L(()=>!W(D)&&W(T)===`element`&&E0(W(w))),xt=L(()=>W(E).filter(e=>e.art===`regal`).map(e=>e.id));var St=o2();Ui(`keydown`,tn,it),Ui(`pointerdown`,tn,()=>z(p,!1));var Ct=dn(St),wt=B(Ct),Tt=B(wt),Et=H(Tt,2),Dt=H(Et,2),Ot=B(Dt),kt=H(Ot,2),At=e=>{var t=fy(),n=H(B(t),2);ka(n,17,()=>w0,xa,(e,t)=>{var n=dy(),r=B(n),i=H(r,1,!0);P(n),U(()=>{Ba(r,`background:${C0[W(t)].farbe??``}`),J(i,C0[W(t)].name)}),G(`click`,n,()=>Le(W(t))),q(e,n)}),ka(H(n,4),17,()=>T0,xa,(e,t)=>{var n=dy(),r=B(n),i=H(r,1,!0);P(n),U(()=>{Ba(r,`background:${C0[W(t)].farbe??``}`),J(i,W(t)===`sonstiges`?`Sonstiges Hindernis`:C0[W(t)].name)}),G(`click`,n,()=>Le(W(t))),q(e,n)}),P(t),q(e,t)};Y(kt,e=>{W(p)&&e(At)}),P(Dt);var jt=H(Dt,4);let Mt;var Nt=V(jt),Pt=H(jt,2),Ft=V(Pt),It=H(Pt,2),Lt=H(It,2),Rt=V(Lt);P(wt);var zt=H(wt,2),Bt=B(zt),Vt=V(Bt),Ht=H(Bt,2),Ut=B(Ht),Wt=e=>{q(e,na(`Speichert …`))},Gt=e=>{q(e,na(`✓ Gespeichert`))},Kt=e=>{q(e,na(`Nicht gespeichert`))},qt=e=>{q(e,na(`Speichert automatisch`))};Y(Ut,e=>{W(s)===`speichert`?e(Wt):W(s)===`ok`?e(Gt,1):W(s)===`fehler`?e(Kt,2):e(qt,-1)}),P(Ht),P(zt),P(Ct);var Jt=H(Ct,2),Yt=B(Jt);let Xt;var Zt=B(Yt),$t=e=>{var t=Fy(),n=B(t);ka(n,21,()=>T0,xa,(e,t)=>{var n=py(),r=B(n),i=H(r);P(n),U(()=>{X(n,`id`,`schraffur-${W(t)??``}`),X(r,`fill`,C0[W(t)].farbe),X(i,`stroke`,C0[W(t)].farbe)}),q(e,n)}),P(n);var o=H(n),s=H(o);ka(s,17,()=>W(mt),xa,(e,t)=>{var n=my();U(()=>{X(n,`x1`,W(t)),X(n,`x2`,W(t)),X(n,`y2`,W(r).tiefe)}),q(e,n)});var c=H(s);ka(c,17,()=>W(ht),xa,(e,t)=>{var n=hy();U(()=>{X(n,`y1`,W(t)),X(n,`x2`,W(r).breite),X(n,`y2`,W(t))}),q(e,n)});var u=H(c);ka(u,17,()=>W(ft).slice(1),xa,(e,t)=>{var n=ra(),i=dn(n),a=e=>{var n=gy();U(()=>{X(n,`x1`,W(t)),X(n,`x2`,W(t)),X(n,`y2`,W(r).tiefe)}),q(e,n)};Y(i,e=>{W(t)<W(r).breite&&e(a)}),q(e,n)});var d=H(u);ka(d,17,()=>W(pt).slice(1),xa,(e,t)=>{var n=ra(),i=dn(n),a=e=>{var n=_y();U(()=>{X(n,`y1`,W(t)),X(n,`x2`,W(r).breite),X(n,`y2`,W(t))}),q(e,n)};Y(i,e=>{W(t)<W(r).tiefe&&e(a)}),q(e,n)});var f=H(d);ka(f,17,()=>W(ft),xa,(e,t)=>{var n=vy(),r=dn(n),i=V(r),a=H(r);U(()=>{X(r,`x`,W(t)),J(i,`${W(t)/100} m`),X(a,`x1`,W(t)),X(a,`x2`,W(t))}),q(e,n)});var p=H(f);ka(p,17,()=>W(pt),xa,(e,t)=>{var n=yy(),r=dn(n),i=V(r),a=H(r);U(()=>{X(r,`y`,W(t)+6),J(i,`${W(t)/100} m`),X(a,`y1`,W(t)),X(a,`y2`,W(t))}),q(e,n)});var m=H(p);ka(m,17,()=>W(a).filter(e=>e.typ===`tuer`),e=>e.id,(e,t)=>{let n=L(()=>ve(W(t)));var r=by();let i;U(e=>{X(r,`x`,W(n).x),X(r,`y`,W(n).y),X(r,`width`,W(n).w),X(r,`height`,W(n).h),i=Ra(r,0,`tuerfrei svelte-x0a1f`,null,i,{warn:e})},[()=>vt(`element`,W(t))]),q(e,r)});var h=H(m),g=H(h);ka(g,17,()=>W(a).filter(e=>!E0(e)),e=>e.id,(e,t)=>{let n=L(()=>fe(W(t))),r=L(()=>Math.min(W(n).w,W(n).h));var i=xy();let a;var o=B(i),s=H(o),c=V(s,!0);P(i),U((e,r,l,u,d)=>{a=Ra(i,0,`hindernis svelte-x0a1f`,null,a,{an:e,kollision:r}),Ba(i,`--f:${C0[W(t).typ]?.farbe??``}`),X(i,`aria-label`,l),X(o,`x`,W(t).x),X(o,`y`,W(t).y),X(o,`width`,W(n).w),X(o,`height`,W(n).h),X(o,`rx`,W(t).typ===`saeule`?4:2),X(o,`fill`,`url(#schraffur-${W(t).typ??``})`),X(s,`x`,W(t).x+W(n).w/2),X(s,`y`,W(t).y+W(n).h/2),Ba(s,`font-size: ${u??``}px`),X(s,`transform`,W(n).h>W(n).w*1.6?`rotate(-90 ${W(t).x+W(n).w/2} ${W(t).y+W(n).h/2})`:void 0),J(c,d)},[()=>ee(`element`,W(t)),()=>vt(`element`,W(t)),()=>D0(W(t)),()=>Math.min(18,Math.max(10,W(r)*.32)),()=>D0(W(t))]),G(`pointerdown`,i,e=>we(e,`element`,W(t))),q(e,i)});var _=H(g);ka(_,17,()=>W(i),e=>e.id,(e,t)=>{let n=L(()=>fe(W(t))),r=L(()=>st(W(t),1)),i=L(()=>st(W(t),-1)),a=L(()=>ut(W(t))),o=L(()=>Math.min(W(n).w,W(n).h)),s=L(()=>W(t).zugang===`beidseitig`);var c=Ty();let l;var u=B(c),d=H(u);ka(d,17,()=>lt(W(t)),xa,(e,t)=>{var n=Sy();oo(n,()=>({...W(t),class:`trenn`}),void 0,void 0,void 0,`svelte-x0a1f`),q(e,n)});var f=H(d),p=H(f),m=H(p),h=e=>{var t=Cy(),n=dn(t),r=H(n);U(e=>{X(n,`x1`,W(i).x1),X(n,`y1`,W(i).y1),X(n,`x2`,W(i).x2),X(n,`y2`,W(i).y2),X(r,`points`,e)},[()=>ct(W(i))]),q(e,t)};Y(m,e=>{W(s)&&e(h)});var g=H(m),_=V(g,!0),v=H(g),y=e=>{var r=wy(),i=V(r);U(e=>{X(r,`x`,W(t).x+W(n).w/2),X(r,`y`,e),J(i,`${W(a)?`${W(a)} Geräte`:`leer`}${W(s)?` · beidseitig`:``}`)},[()=>W(t).y+W(n).h/2+Math.min(34,Math.max(13,W(o)*.5))*.75]),q(e,r)},b=L(()=>W(o)>=75&&Math.max(W(n).w,W(n).h)>=110);Y(v,e=>{W(b)&&e(y)}),P(c),U((e,i,o,s)=>{l=Ra(c,0,`regal svelte-x0a1f`,null,l,{an:e,kollision:i,belegt:W(a)>0}),X(c,`aria-label`,`Regal ${W(t).name??``}`),X(u,`x`,W(t).x),X(u,`y`,W(t).y),X(u,`width`,W(n).w),X(u,`height`,W(n).h),X(f,`x1`,W(r).x1),X(f,`y1`,W(r).y1),X(f,`x2`,W(r).x2),X(f,`y2`,W(r).y2),X(p,`points`,o),X(g,`x`,W(t).x+W(n).w/2),X(g,`y`,W(t).y+W(n).h/2),Ba(g,`font-size: ${s??``}px`),J(_,W(t).name)},[()=>ee(`regal`,W(t)),()=>vt(`regal`,W(t)),()=>ct(W(r)),()=>Math.min(34,Math.max(13,W(o)*.5))]),G(`pointerdown`,c,e=>we(e,`regal`,W(t))),q(e,c)});var y=H(_);ka(y,17,()=>W(a).filter(e=>E0(e)),e=>e.id,(e,t)=>{let n=L(()=>dt(W(t)));var r=Oy();let i;var a=B(r),o=H(a),s=e=>{var t=Ey(),r=dn(t),i=H(r),a=H(i);U(()=>{X(r,`x1`,W(n).blatt[0][0]),X(r,`y1`,W(n).blatt[0][1]),X(r,`x2`,W(n).blatt[1][0]),X(r,`y2`,W(n).blatt[1][1]),X(i,`points`,W(n).bogen),X(a,`cx`,W(n).scharnier[0]),X(a,`cy`,W(n).scharnier[1])}),q(e,t)},c=e=>{var t=Dy(),r=dn(t),i=H(r),a=H(i);U(()=>{X(r,`x1`,W(n).innen[0][0]),X(r,`y1`,W(n).innen[0][1]),X(r,`x2`,W(n).innen[1][0]),X(r,`y2`,W(n).innen[1][1]),X(i,`x1`,W(n).aussen[0][0]),X(i,`y1`,W(n).aussen[0][1]),X(i,`x2`,W(n).aussen[1][0]),X(i,`y2`,W(n).aussen[1][1]),X(a,`x1`,W(n).start[0]),X(a,`y1`,W(n).start[1]),X(a,`x2`,W(n).ende[0]),X(a,`y2`,W(n).ende[1])}),q(e,t)};Y(o,e=>{W(t).typ===`tuer`?e(s):e(c,-1)});var l=H(o),u=H(l),d=V(u);P(r),U((e,o,s,c)=>{i=Ra(r,0,`wandteil ${W(t).typ??``}`,`svelte-x0a1f`,i,{an:e,kollision:o}),Ba(r,`--f:${C0[W(t).typ]?.farbe??``}`),X(r,`aria-label`,s),X(a,`x1`,W(n).start[0]),X(a,`y1`,W(n).start[1]),X(a,`x2`,W(n).ende[0]),X(a,`y2`,W(n).ende[1]),X(l,`x1`,W(n).start[0]),X(l,`y1`,W(n).start[1]),X(l,`x2`,W(n).ende[0]),X(l,`y2`,W(n).ende[1]),X(u,`x`,W(n).text[0]),X(u,`y`,W(n).text[1]+6),J(d,`${W(t).typ===`tuer`&&W(t).id===W($e)?`★ `:``}${c??``}`)},[()=>ee(`element`,W(t)),()=>vt(`element`,W(t)),()=>D0(W(t)),()=>D0(W(t))]),G(`pointerdown`,r,e=>we(e,`element`,W(t))),q(e,r)});var b=H(y),x=e=>{let t=L(()=>_e(W(F).map(e=>e.o)));var n=ky();U(()=>{X(n,`x`,W(t).x-8),X(n,`y`,W(t).y-8),X(n,`width`,W(t).w+16),X(n,`height`,W(t).h+16)}),q(e,n)};Y(b,e=>{W(D)&&W(F).length&&e(x)});var S=H(b),C=e=>{let t=L(()=>fe(W(w))),n=L(()=>W(w)),r=L(()=>W(T)===`regal`&&Number(W(n).drehung)===180),i=L(()=>W(T)===`regal`&&Number(W(n).drehung)===90),a=L(()=>W(r)?W(n).y+W(t).h+14:W(n).y-14),o=L(()=>W(i)?W(n).x+W(t).w+14:W(n).x-14);var s=Ay(),c=B(s),l=H(c),u=H(l),d=H(u),f=V(d),p=H(d),m=H(p),h=H(m),g=H(h),_=V(g);P(s),U(()=>{X(c,`x1`,W(n).x),X(c,`y1`,W(a)),X(c,`x2`,W(n).x+W(t).w),X(c,`y2`,W(a)),X(l,`x1`,W(n).x),X(l,`y1`,W(a)-6),X(l,`x2`,W(n).x),X(l,`y2`,W(a)+6),X(u,`x1`,W(n).x+W(t).w),X(u,`y1`,W(a)-6),X(u,`x2`,W(n).x+W(t).w),X(u,`y2`,W(a)+6),X(d,`x`,W(n).x+W(t).w/2),X(d,`y`,W(r)?W(a)+20:W(a)-7),J(f,`${W(t).w??``} cm`),X(p,`x1`,W(o)),X(p,`y1`,W(n).y),X(p,`x2`,W(o)),X(p,`y2`,W(n).y+W(t).h),X(m,`x1`,W(o)-6),X(m,`y1`,W(n).y),X(m,`x2`,W(o)+6),X(m,`y2`,W(n).y),X(h,`x1`,W(o)-6),X(h,`y1`,W(n).y+W(t).h),X(h,`x2`,W(o)+6),X(h,`y2`,W(n).y+W(t).h),X(g,`x`,W(i)?W(o)+18:W(o)-8),X(g,`y`,W(n).y+W(t).h/2),X(g,`transform`,`rotate(-90 ${W(i)?W(o)+18:W(o)-8} ${W(n).y+W(t).h/2})`),J(_,`${W(t).h??``} cm`)}),q(e,s)};Y(S,e=>{W(w)&&!W(D)&&!W(bt)&&e(C)});var E=H(S),O=e=>{var t=jy();U(()=>{X(t,`x1`,W(l).x),X(t,`x2`,W(l).x),X(t,`y2`,W(r).tiefe)}),q(e,t)};Y(E,e=>{W(l)?.x!=null&&e(O)});var k=H(E),A=e=>{var t=My();U(()=>{X(t,`y1`,W(l).y),X(t,`x2`,W(r).breite),X(t,`y2`,W(l).y)}),q(e,t)};Y(k,e=>{W(l)?.y!=null&&e(A)});var j=H(k),M=e=>{var t=Ny();U(()=>{X(t,`x`,W(Oe).x),X(t,`y`,W(Oe).y),X(t,`width`,W(Oe).w),X(t,`height`,W(Oe).h)}),q(e,t)};Y(j,e=>{W(Oe)&&e(M)});var te=H(j),ne=e=>{var t=Py();U(()=>{X(t,`x`,W(r).breite/2),X(t,`y`,W(r).tiefe+50)}),q(e,t)},re=L(()=>!W(a).some(e=>e.typ===`tuer`));Y(te,e=>{W(re)&&e(ne)}),P(t),go(t,e=>v=e,()=>v),U(()=>{X(t,`viewBox`,`-70 -70 ${W(r).breite+140} ${W(r).tiefe+140}`),X(o,`width`,W(r).breite),X(o,`height`,W(r).tiefe),X(h,`width`,W(r).breite),X(h,`height`,W(r).tiefe)}),G(`pointermove`,t,Te),G(`pointerup`,t,Ee),Ui(`pointercancel`,t,Ee),G(`pointerdown`,o,I),q(e,t)};Y(Zt,e=>{W(f)&&e($t)}),ye(2),P(Yt);var en=H(Yt,2),nn=B(en),rn=e=>{var t=zy(),n=dn(t),r=B(n),i=V(r),a=H(r,2);P(n);var o=H(n,2),s=B(o);ye(2),P(o);var c=H(o,2),l=H(B(c),2),u=B(l),d=H(u,2),f=H(d,2);P(l),ye(2),P(c);var p=H(c,2),h=H(B(p),2),g=B(h),_=H(g,2);P(h);var v=H(h,2),y=B(v),b=H(y,2),x=H(b,2),S=H(x,2);P(v),P(p);var C=H(p,2),w=e=>{var t=Ry(),n=B(t),r=V(n),i=H(n,2);ka(i,20,()=>[[`breite`,`Breite`],[`tiefe`,`Tiefe`],[`hoehe`,`Höhe`]],xa,(e,t)=>{var n=L(()=>m(t,2));let r=()=>W(n)[0],i=()=>W(n)[1];var a=Iy(),o=B(a),s=V(o,!0),c=H(o,2),l=B(c);ro(l),ye(),P(c),P(a),U(e=>{J(s,i()),io(l,e)},[()=>Xe(r())]),G(`change`,l,e=>Ze(r(),e.currentTarget.value)),q(e,a)}),P(i);var a=H(i,2),o=B(a),s=H(B(o),2);ro(s),P(o);var c=H(o,2),l=H(B(c),2);ro(l),P(c),P(a);var u=H(a,2),d=H(B(u),2),f=B(d);let p;var h=H(f,2);let g;P(d),P(u);var _=H(u,2),v=H(B(_),2);ka(v,21,()=>at,xa,(e,t)=>{var n=Ly();let r;var i=V(n);U(e=>{r=Ra(n,1,`svelte-x0a1f`,null,r,{an:e}),J(i,`${W(t).pfeil??``} ${W(t).text??``}`)},[()=>Xe(`drehung`)===String(W(t).grad)]),G(`click`,n,()=>Ze(`drehung`,W(t).grad)),q(e,n)}),P(v),P(_),P(t),U((e,t,n,i)=>{J(r,`Für alle ${W(Ye).length??``} Regale setzen`),io(s,e),io(l,t),p=Ra(f,1,`svelte-x0a1f`,null,p,{an:n}),g=Ra(h,1,`svelte-x0a1f`,null,g,{an:i})},[()=>Xe(`ebenen`),()=>Xe(`faecher`),()=>Xe(`zugang`)===`vorne`,()=>Xe(`zugang`)===`beidseitig`]),G(`change`,s,e=>Ze(`ebenen`,e.currentTarget.value)),G(`change`,l,e=>Ze(`faecher`,e.currentTarget.value)),G(`click`,f,()=>Ze(`zugang`,`vorne`)),G(`click`,h,()=>Ze(`zugang`,`beidseitig`)),q(e,t)};Y(C,e=>{W(Ye).length&&e(w)}),U(()=>{J(i,`${W(E).length??``} ausgewählt`),J(s,`${W(Ye).length??``} Regale${W(E).length-W(Ye).length?`, ${W(E).length-W(Ye).length} weitere Teile`:``}.
        Ziehen verschiebt alle zusammen. `)}),G(`click`,a,A),G(`click`,u,ze),G(`click`,d,Ke),G(`click`,f,Be),G(`click`,g,()=>Je(!0)),G(`click`,_,()=>Je(!1)),G(`click`,y,()=>qe(`links`)),G(`click`,b,()=>qe(`rechts`)),G(`click`,x,()=>qe(`oben`)),G(`click`,S,()=>qe(`unten`)),q(e,t)},an=e=>{let t=L(()=>W(w));var n=Gy(),i=dn(n),a=B(i),o=V(a),s=H(a,2);P(i);var c=H(i,2);ka(c,17,()=>W(yt),xa,(e,t)=>{var n=By(),r=V(n);U(()=>J(r,`⚠ ${W(t)??``}`)),q(e,n)});var l=H(c,2),u=H(B(l),2),d=B(u),f=H(B(d),2);ro(f),P(d);var p=H(d,2),h=H(B(p),2);ro(h),P(p),P(u),P(l);var g=H(l,2),_=H(B(g),2);ka(_,20,()=>[[`breite`,`Breite`],[`tiefe`,`Tiefe`],[`hoehe`,`Höhe`]],xa,(e,n)=>{var r=L(()=>m(n,2));let i=()=>W(r)[0],a=()=>W(r)[1];var o=Vy(),s=B(o),c=V(s,!0),l=H(s,2),u=B(l);ro(u),ye(),P(l),P(o),U(()=>J(c,a())),G(`input`,u,()=>oe(`regal`,W(t),900)),uo(u,()=>W(t)[i()],e=>W(t)[i()]=e),q(e,o)}),P(_),P(g);var v=H(g,2),y=H(B(v),2),b=B(y),x=H(B(b),2),S=B(x),C=H(S,2),T=V(C,!0),E=H(C,2);P(x);var D=H(x,4),O=B(D),k=H(O,2),j=V(k,!0),ee=H(k,2);P(D),P(b);var M=H(b,2);ka(B(M),17,()=>W(gt),xa,(e,n)=>{var r=Uy();ka(r,21,()=>W(n),xa,(e,n)=>{var r=Hy();let i;var a=V(r,!0);U(()=>{X(r,`title`,`Fach ${W(n).e??``}${W(t).faecher>1?` · Abschnitt `+W(n).s:``}: ${W(n).stueck?W(n).stueck+` Geräte`:`leer`}`),i=Ra(r,1,`svelte-x0a1f`,null,i,{voll:W(n).stueck>0}),J(a,W(n).stueck||``)}),q(e,r)}),P(r),q(e,r)}),ye(2),P(M),P(y),ye(2),P(v);var te=H(v,2),ne=H(B(te),2),re=B(ne);let ie;var ae=H(re,2);let ce;P(ne),P(te);var le=H(te,2),ue=H(B(le),2),de=B(ue);ka(de,17,()=>at,xa,(e,n)=>{var r=Wy();let i;var a=B(r),o=V(a,!0),s=H(a,1,!0);P(r),U(e=>{i=Ra(r,1,`r-${W(n).text??``}`,`svelte-x0a1f`,i,{an:e}),J(o,W(n).pfeil),J(s,W(n).text)},[()=>Number(W(t).drehung)===W(n).grad]),G(`click`,r,()=>ke(`regal`,W(t),W(n).grad)),q(e,r)});var pe=V(H(de,2),!0);P(ue),P(le);var me=H(le,2),N=H(B(me),2),he=B(N),ge=H(B(he),2),_e=B(ge);ro(_e),ye(),P(ge),P(he);var ve=H(he,2),be=H(B(ve),2),xe=B(be);ro(xe),ye(),P(be),P(ve),P(N);var Se=V(H(N,2));P(me),U((e,n)=>{J(o,`Regal ${W(t).name??``}`),io(f,W(t).name),S.disabled=W(t).ebenen<=1,J(T,W(t).ebenen),E.disabled=W(t).ebenen>=20,O.disabled=W(t).faecher<=1,J(j,W(t).faecher),ee.disabled=W(t).faecher>=20,ie=Ra(re,1,`svelte-x0a1f`,null,ie,{an:W(t).zugang!==`beidseitig`}),ce=Ra(ae,1,`svelte-x0a1f`,null,ce,{an:W(t).zugang===`beidseitig`}),J(pe,W(t).name),J(Se,`Rechts bis zur Wand: ${e??``} cm · Vorne bis zur Wand: ${n??``} cm`)},[()=>Math.round(W(r).breite-W(t).x-fe(W(t)).w),()=>Math.round(W(r).tiefe-W(t).y-fe(W(t)).h)]),G(`click`,s,A),G(`keydown`,f,e=>{e.key===`Enter`&&e.currentTarget.blur(),e.key===`Escape`&&(e.currentTarget.value=W(t).name,e.currentTarget.blur())}),G(`change`,f,e=>{let n=e.currentTarget.value.trim();n?n!==W(t).name&&(W(t).name=n,se(`regal`,W(t),!0,`Name geändert`)):e.currentTarget.value=W(t).name}),G(`input`,h,()=>oe(`regal`,W(t))),uo(h,()=>W(t).beschreibung,e=>W(t).beschreibung=e),G(`click`,S,()=>_t(W(t),`ebenen`,-1)),G(`click`,E,()=>_t(W(t),`ebenen`,1)),G(`click`,O,()=>_t(W(t),`faecher`,-1)),G(`click`,ee,()=>_t(W(t),`faecher`,1)),G(`click`,re,()=>{W(t).zugang=`vorne`,se(`regal`,W(t),!0,`Zugang`)}),G(`click`,ae,()=>{W(t).zugang=`beidseitig`,se(`regal`,W(t),!0,`Zugang`)}),G(`input`,_e,()=>oe(`regal`,W(t),900)),uo(_e,()=>W(t).x,e=>W(t).x=e),G(`input`,xe,()=>oe(`regal`,W(t),900)),uo(xe,()=>W(t).y,e=>W(t).y=e),q(e,n)},on=e=>{let t=L(()=>W(w));var i=e2(),a=dn(i),o=B(a),s=B(o),c=H(s,1,!0);P(o);var l=H(o,2);P(a);var u=H(a,2);ka(u,17,()=>W(yt),xa,(e,t)=>{var n=By(),r=V(n);U(()=>J(r,`⚠ ${W(t)??``}`)),q(e,n)});var d=H(u,2),f=H(B(d),2);ka(f,21,()=>E0(W(t))?w0:T0,xa,(e,n)=>{var r=Ky();let i;var a=B(r),o=H(a,1,!0);P(r),U(()=>{i=Ra(r,1,`svelte-x0a1f`,null,i,{an:W(t).typ===W(n)}),Ba(a,`background:${C0[W(n)].farbe??``}`),J(o,W(n)===`sonstiges`?`Sonstiges`:C0[W(n)].name)}),G(`click`,r,()=>{W(t).bezeichnung&&W(t).bezeichnung!==C0[W(t).typ]?.name||(W(t).bezeichnung=C0[W(n)].name),W(t).typ=W(n),se(`element`,W(t),!0,`Art geändert`)}),q(e,r)}),P(f);var p=H(f,2),h=H(B(p),2);ro(h),P(p),P(d);var g=H(d,2),_=e=>{var n=Xy(),i=dn(n),a=H(B(i),2),o=H(B(a),2),s=B(o);let c;var l=H(s,2);let u;P(o),P(a);var d=H(a,2),f=H(B(d),2),p=B(f);let m;var h=H(p,2);let g;P(f),P(d),ye(2),P(i);var _=H(i,2),v=H(B(_),2),y=e=>{var n=Jy(),i=H(dn(n),2),a=e=>{var n=qy();G(`click`,n,()=>Qe(W(t))),q(e,n)};Y(i,e=>{W(r).start_tuer===W(t).id&&e(a)}),q(e,n)},b=e=>{var n=Yy();G(`click`,n,()=>Qe(W(t))),q(e,n)};Y(v,e=>{W(t).id===W($e)?e(y):e(b,-1)}),P(_),U(()=>{c=Ra(s,1,`svelte-x0a1f`,null,c,{an:(W(t).anschlag??`links`)===`links`}),u=Ra(l,1,`svelte-x0a1f`,null,u,{an:W(t).anschlag===`rechts`}),m=Ra(p,1,`svelte-x0a1f`,null,m,{an:(W(t).oeffnet??`innen`)===`innen`}),g=Ra(h,1,`svelte-x0a1f`,null,g,{an:W(t).oeffnet===`aussen`})}),G(`click`,s,()=>{W(t).anschlag=`links`,se(`element`,W(t),!0,`Türanschlag`)}),G(`click`,l,()=>{W(t).anschlag=`rechts`,se(`element`,W(t),!0,`Türanschlag`)}),G(`click`,p,()=>{W(t).oeffnet=`innen`,se(`element`,W(t),!0,`Türrichtung`)}),G(`click`,h,()=>{W(t).oeffnet=`aussen`,se(`element`,W(t),!0,`Türrichtung`)}),q(e,n)};Y(g,e=>{W(t).typ===`tuer`&&e(_)});var v=H(g,2),y=e=>{var i=Zy(),a=H(B(i),2);ka(B(a),17,()=>n,xa,(e,n)=>{var i=Wy();let a;var o=B(i),s=V(o,!0),c=H(o,1,!0);P(i),U(()=>{a=Ra(i,1,`r-${W(n)??``}`,`svelte-x0a1f`,a,{an:W(t).wand===W(n)}),J(s,ot[W(n)]),J(c,W(n))}),G(`click`,i,()=>{W(t).wand=W(n),W(t).pos=me(Number(W(t).pos),k0(W(n),W(r))-Number(W(t).breite)),se(`element`,W(t),!0,`Wand gewechselt`)}),q(e,i)}),ye(2),P(a);var o=H(a,2),s=B(o),c=B(s),l=V(c,!0),u=H(c,2),d=B(u);ro(d),ye(),P(u),P(s);var f=H(s,2),p=H(B(f),2),m=B(p);ro(m),ye(),P(p),P(f),P(o);var h=H(o,2);ro(h);var g=V(H(h,2));P(i),U(e=>{J(l,W(t).wand===`vorne`||W(t).wand===`hinten`?`Abstand von links`:`Abstand von hinten`),X(h,`max`,e),Ba(h,`accent-color:${C0[W(t).typ]?.farbe??``}`),J(g,`Tipp: ${C0[W(t).typ]?.name??``} im Plan anfassen und an eine beliebige Wand ziehen.`)},[()=>Math.max(0,k0(W(t).wand,W(r))-W(t).breite)]),G(`input`,d,()=>oe(`element`,W(t),900)),uo(d,()=>W(t).pos,e=>W(t).pos=e),G(`input`,m,()=>oe(`element`,W(t),900)),uo(m,()=>W(t).breite,e=>W(t).breite=e),G(`input`,h,()=>oe(`element`,W(t),500)),uo(h,()=>W(t).pos,e=>W(t).pos=e),q(e,i)},b=L(()=>E0(W(t))),x=e=>{var n=$y(),r=dn(n),i=H(B(r),2);ka(i,20,()=>[[`breite`,`Breite`],[`tiefe`,`Tiefe`],[`hoehe`,`Höhe`]],xa,(e,n)=>{var r=L(()=>m(n,2));let i=()=>W(r)[0],a=()=>W(r)[1];var o=Qy(),s=B(o),c=V(s,!0),l=H(s,2),u=B(l);ro(u),ye(),P(l),P(o),U(()=>J(c,a())),G(`input`,u,()=>oe(`element`,W(t),900)),uo(u,()=>W(t)[i()],e=>W(t)[i()]=e),q(e,o)}),P(i);var a=H(i,2);P(r);var o=H(r,2),s=H(B(o),2),c=B(s),l=H(B(c),2),u=B(l);ro(u),ye(),P(l),P(c);var d=H(c,2),f=H(B(d),2),p=B(f);ro(p),ye(),P(f),P(d),P(s),P(o),G(`click`,a,Ue),G(`input`,u,()=>oe(`element`,W(t),900)),uo(u,()=>W(t).x,e=>W(t).x=e),G(`input`,p,()=>oe(`element`,W(t),900)),uo(p,()=>W(t).y,e=>W(t).y=e),q(e,n)};Y(v,e=>{W(b)?e(y):e(x,-1)}),U(e=>{Ba(s,`background:${C0[W(t).typ]?.farbe??``}`),J(c,e),X(h,`placeholder`,C0[W(t).typ]?.name)},[()=>D0(W(t))]),G(`click`,l,A),G(`input`,h,()=>oe(`element`,W(t))),uo(h,()=>W(t).bezeichnung,e=>W(t).bezeichnung=e),q(e,i)},sn=e=>{var t=a2(),n=H(dn(t),4),s=H(B(n),2),c=B(s),l=H(B(c),2),u=B(l);ro(u),ye(),P(l),P(c);var d=H(c,2),f=H(B(d),2),p=B(f);ro(p),ye(),P(f),P(d),P(s),P(n);var m=H(n,2),h=B(m),g=V(h),_=H(h,2);ka(_,21,()=>W(i),e=>e.id,(e,t)=>{var n=t2();let r;var i=B(n,!0),a=V(H(i),!0);P(n),U((e,o)=>{r=Ra(n,1,`svelte-x0a1f`,null,r,{warn:e}),J(i,W(t).name),J(a,o)},[()=>vt(`regal`,W(t)),()=>ut(W(t))?`${ut(W(t))} Geräte`:`leer`]),G(`click`,n,e=>e.shiftKey?j(`regal`,W(t).id):k(`regal`,W(t).id)),q(e,n)}),P(_);var v=H(_,2),y=e=>{var t=n2();G(`click`,t,()=>z(o,W(i).map(e=>({art:`regal`,id:e.id})),!0)),q(e,t)};Y(v,e=>{W(i).length>1&&e(y)}),P(m);var b=H(m,2),x=B(b),S=V(x),C=H(x,2),w=e=>{q(e,r2())};Y(C,e=>{W(a).length===0&&e(w)});var T=H(C,2);ka(T,21,()=>W(a),e=>e.id,(e,t)=>{var n=i2();let r;var i=B(n),a=B(i),o=H(a);P(i);var s=V(H(i,2),!0);P(n),U((e,i)=>{r=Ra(n,1,`svelte-x0a1f`,null,r,{warn:e}),Ba(a,`background:${C0[W(t).typ]?.farbe??``}`),J(o,`${W(t).id===W($e)&&W(t).typ===`tuer`?`★ `:``}${i??``}`),J(s,C0[W(t).typ]?.wand?`Wand ${W(t).wand}`:C0[W(t).typ]?.name)},[()=>vt(`element`,W(t)),()=>D0(W(t))]),G(`click`,n,e=>e.shiftKey?j(`element`,W(t).id):k(`element`,W(t).id)),q(e,n)}),P(T),P(b),ye(2),U(()=>{J(g,`Regale (${W(i).length??``})`),J(S,`Türen, Fenster, Hindernisse (${W(a).length??``})`)}),G(`input`,u,nt),uo(u,()=>W(r).breite,e=>W(r).breite=e),G(`input`,p,nt),uo(p,()=>W(r).tiefe,e=>W(r).tiefe=e),q(e,t)};Y(nn,e=>{W(D)?e(rn):W(w)&&W(T)===`regal`?e(an,1):W(w)&&W(T)===`element`?e(on,2):e(sn,-1)}),P(en),P(Jt);var cn=H(Jt,2),ln=H(B(cn),2),un=V(ln,!0);P(cn);var fn=H(cn,2),pn=e=>{z0(e,{get raum(){return W(r)},get regale(){return W(i)},get elemente(){return W(a)},get markiert(){return W(xt)},hoehe:440})};Y(fn,e=>{W(d)&&W(f)&&e(pn)}),U(()=>{Et.disabled=!W(i).length,X(Ot,`aria-expanded`,W(p)),Mt=Ra(jt,1,`knopf svelte-x0a1f`,null,Mt,{aktiv:W(h)}),J(Nt,`${W(h)?`☑`:`☐`} Mehrfachauswahl`),Pt.disabled=!W(E).length,J(Ft,`⧉ ${W(D)?`${W(E).length} kopieren`:`Kopieren`}`),It.disabled=!W(E).length||W(bt),Lt.disabled=!W(E).length,J(Rt,`Löschen${W(D)?` (${W(E).length})`:``}`),Bt.disabled=!W(c).length,J(Vt,`↶ Rückgängig${W(c).length?` (${W(c).length})`:``}`),Ra(Ht,1,`status ${W(s)??``}`,`svelte-x0a1f`),Xt=Ra(Yt,1,`plan svelte-x0a1f`,null,Xt,{zieht:W(_)}),J(un,W(d)?`Ausblenden`:`Einblenden`)}),G(`click`,Tt,Ie),G(`click`,Et,He),G(`pointerdown`,Dt,e=>e.stopPropagation()),G(`click`,Ot,()=>z(p,!W(p))),G(`click`,jt,()=>z(h,!W(h))),G(`click`,Pt,ze),G(`click`,It,Ue),G(`click`,Lt,Be),G(`click`,Bt,de),G(`click`,ln,()=>z(d,!W(d))),q(e,St),Ge()}Wi([`click`,`pointerdown`,`pointermove`,`pointerup`,`change`,`keydown`,`input`]);var c2=K(`<button><i class="svelte-1p3oskz"></i> </button>`),l2=K(`<button> </button>`),u2=K(`<option> </option>`),d2=K(`<div class="karten svelte-1p3oskz"><section class="karte svelte-1p3oskz"><h3 class="svelte-1p3oskz">Bestandsliste je Konzern</h3> <p class="grau svelte-1p3oskz">Alles, was ein Konzern im Lager hat, sortiert nach Regal und Fach. Jeder Konzern auf eigener Seite, mit Kästchen zum Abhaken bei der Inventur.</p> <div class="wahl svelte-1p3oskz"><button>Alle</button> <!></div> <button class="knopf haupt">Liste öffnen & drucken</button></section> <section class="karte svelte-1p3oskz"><h3 class="svelte-1p3oskz">Einräumliste je Regal</h3> <p class="grau svelte-1p3oskz">Regal für Regal, oberstes Fach zuerst – so wie man davor steht. Mit „Was ist das?“ und Kästchen zum Abhaken.
      Ideal zum Einräumen nach der neuen Einteilung oder zur Kontrolle.</p> <button class="knopf haupt">Einräumliste öffnen & drucken</button></section> <section class="karte svelte-1p3oskz"><h3 class="svelte-1p3oskz">Regalschilder</h3> <p class="grau svelte-1p3oskz">Ein großes Schild pro Regal (A4 quer) mit Regalname, Standort und Fachübersicht – zum Aufhängen oben am Regal.</p> <div class="wahl"><button>Alle Regale</button> <!></div> <button class="knopf haupt">Schilder öffnen & drucken</button></section> <section class="karte breit svelte-1p3oskz"><h3 class="svelte-1p3oskz">Fachetiketten</h3> <p class="grau svelte-1p3oskz"> </p> <label class="feld svelte-1p3oskz"><span>Etikettenbogen</span> <select></select></label> <div class="reihe svelte-1p3oskz"><label class="feld klein svelte-1p3oskz"><span>Beginnen bei Etikett Nr.</span> <input type="number" min="1"/></label> <label class="haken svelte-1p3oskz"><input type="checkbox" class="svelte-1p3oskz"/> Schnittlinien mitdrucken (für normales Papier)</label> <label class="haken svelte-1p3oskz"><input type="checkbox" class="svelte-1p3oskz"/> QR-Code aufs Etikett (zum Scannen)</label></div> <p class="tipp svelte-1p3oskz">Tipp: Bei einem angefangenen Bogen die Nummer des ersten freien Etiketts eintragen (gezählt von links oben, zeilenweise).
      Beim Drucken „Tatsächliche Größe / 100 %“ und „Ränder: keine“ wählen. Erst einen Probedruck auf normalem Papier machen und gegen den Bogen halten.</p> <button class="knopf haupt">Etiketten öffnen & drucken</button></section></div>`);function f2(e,t){We(t,!0);let n=R(Qt([])),r=R(Qt([])),i=R(Qt({})),a=R(Qt([])),o=R(Qt([])),s=R(`3x8`),c=R(1),l=R(!1),u=R(!0);bo(async()=>{await(async e=>{var t=m(e,3);z(n,t[0],!0),z(r,t[1],!0),z(i,t[2],!0)})(await Promise.all([x0(`/api/konzerne`).then(e=>e.filter(e=>e.stueck>0)),x0(`/api/regale`).then(e=>e.regale),x0(`/druck/formate?token=${d0.token}`)]))});function d(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function f(e,t){let n=new URLSearchParams({...t,token:d0.token});window.open(`${e}?${n}`,`_blank`)}let p=L(()=>W(r).filter(e=>!W(o).length||W(o).includes(e.id)).reduce((e,t)=>e+t.ebenen*t.faecher,0));var h=d2(),g=B(h),_=H(B(g),4),v=B(_);let y;ka(H(v,2),17,()=>W(n),e=>e.id,(e,t)=>{var n=c2();let r;var i=B(n),o=H(i,1,!0);P(n),U(e=>{r=Ra(n,1,``,null,r,{an:e}),Ba(i,`background:${W(t).farbe??``}`),J(o,W(t).name)},[()=>W(a).includes(W(t).id)]),G(`click`,n,()=>z(a,d(W(a),W(t).id),!0)),q(e,n)}),P(_);var b=H(_,2);P(g);var x=H(g,2),S=H(B(x),4);P(x);var C=H(x,2),w=H(B(C),4),T=B(w);let E;ka(H(T,2),17,()=>W(r),e=>e.id,(e,t)=>{var n=l2();let r;var i=V(n,!0);U(e=>{r=Ra(n,1,``,null,r,{an:e}),J(i,W(t).name)},[()=>W(o).includes(W(t).id)]),G(`click`,n,()=>z(o,d(W(o),W(t).id),!0)),q(e,n)}),P(w);var D=H(w,2);P(C);var O=H(C,2),k=H(B(O),2),A=V(k),j=H(k,2),ee=H(B(j),2);ka(ee,21,()=>Object.entries(W(i)),xa,(e,t)=>{var n=L(()=>m(W(t),2));let r=()=>W(n)[0],i=()=>W(n)[1];var a=u2(),o=V(a,!0),s={};U(()=>{J(o,i()),s!==(s=r())&&(a.value=(a.__value=s)??``)}),q(e,a)}),P(ee),Ga(ee),P(j);var M=H(j,2),te=B(M),ne=H(B(te),2);ro(ne),P(te);var re=H(te,2),ie=B(re);ro(ie),ye(),P(re);var ae=H(re,2),oe=B(ae);ro(oe),ye(),P(ae),P(M);var se=H(M,4);P(O),P(h),U(()=>{y=Ra(v,1,``,null,y,{an:W(a).length===0}),E=Ra(T,1,``,null,E,{an:W(o).length===0}),J(A,`Ein Aufkleber pro Fach, z. B. „R3 · Fach 2“ (bei unterteilten Fächern mit Abschnitt). Regalauswahl wie oben bei den Regalschildern
      (${W(p)??``} Etiketten).`)}),G(`click`,v,()=>z(a,[],!0)),G(`click`,b,()=>f(`/druck/liste`,{konzerne:W(a).join(`,`)||`alle`})),G(`click`,S,()=>f(`/druck/liste`,{konzerne:W(a).join(`,`)||`alle`,nach:`regal`})),G(`click`,T,()=>z(o,[],!0)),G(`click`,D,()=>f(`/druck/regalschilder`,{regale:W(o).join(`,`)||`alle`})),Ka(ee,()=>W(s),e=>z(s,e)),uo(ne,()=>W(c),e=>z(c,e)),fo(ie,()=>W(l),e=>z(l,e)),fo(oe,()=>W(u),e=>z(u,e)),G(`click`,se,()=>f(`/druck/fachetiketten`,{regale:W(o).join(`,`)||`alle`,format:W(s),start:String(Math.max(1,Number(W(c))||1)),rahmen:String(W(l)),qr:String(W(u))})),q(e,h),Ge()}Wi([`click`]);var p2=K(`<button class="knopf">Beschreibungen & Mindest-/Sollbestand übernehmen</button>`),m2=K(`<tr><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="z svelte-1gzqc15"> </td><td class="z svelte-1gzqc15"> </td></tr>`),h2=K(`<details open="" class="svelte-1gzqc15"><summary class="svelte-1gzqc15">Abweichende Mengen</summary> <table class="bc svelte-1gzqc15"><thead><tr><th class="svelte-1gzqc15">Konzern</th><th class="svelte-1gzqc15">Artikel</th><th class="svelte-1gzqc15">Liste</th><th class="svelte-1gzqc15">Programm</th></tr></thead><tbody></tbody></table></details>`),g2=K(`<tr><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="z svelte-1gzqc15"> </td></tr>`),_2=K(`<details class="svelte-1gzqc15"><summary class="svelte-1gzqc15"> </summary> <table class="bc svelte-1gzqc15"><thead><tr><th class="svelte-1gzqc15">Konzern</th><th class="svelte-1gzqc15">Artikel</th><th class="svelte-1gzqc15">Liste</th></tr></thead><tbody></tbody></table></details>`),v2=K(`<p><b> </b> Zeilen gelesen · <b> </b> Mengen weichen ab · <b> </b> laut Liste vorhanden, aber nicht im Programm <!></p> <!> <!>`,1),y2=K(`<section class="karte breit svelte-1gzqc15"><h3 class="svelte-1gzqc15">Abgleich mit der Bestandsliste (Business Central)</h3> <p class="grau svelte-1gzqc15">Die Liste aus BC (Spalten Firma, Bereich, Produkt/Bezeichnung, Was ist das?, Lagerortbestand, Mindestbestand, Sollbestand)
      hochladen. Das Programm zeigt, wo die Mengen abweichen und was noch gar nicht eingelagert ist. Auf Wunsch übernimmt es
      Beschreibung, Bereich, Mindest- und Sollbestand – Mengen ändert es nie von selbst.</p> <div class="zeile svelte-1gzqc15"><input type="file" accept=".xls,.xlsx" class="svelte-1gzqc15"/> <button class="knopf haupt">Vergleichen</button> <!></div> <!></section>`),b2=K(`<tr><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td></tr>`),x2=K(`<section class="karte breit svelte-1gzqc15"><h3 class="svelte-1gzqc15"> </h3> <div class="tabelle svelte-1gzqc15"><table class="svelte-1gzqc15"><thead><tr><th class="svelte-1gzqc15">Zeile</th><th class="svelte-1gzqc15">Konzern</th><th class="svelte-1gzqc15">Gerät</th><th class="svelte-1gzqc15">Anzahl</th><th class="svelte-1gzqc15">Platz</th><th class="svelte-1gzqc15">Prüfung</th></tr></thead><tbody></tbody></table></div> <div class="reihe svelte-1gzqc15"><button class="knopf">Abbrechen</button> <button class="knopf haupt"> </button></div></section>`),S2=K(`<section class="karte svelte-1gzqc15"><h3 class="svelte-1gzqc15">Excel-Import</h3> <p class="grau svelte-1gzqc15">Viele Geräte auf einmal einlagern. Spalten: Konzern, Gerät, Anzahl, Regal, Fach (von unten), Abschnitt (nur bei unterteilten Fächern), Notiz. Die Regale müssen im Lagerplan schon angelegt sein.</p> <button class="knopf klein">Leere Vorlage herunterladen</button> <input type="file" accept=".xlsx" class="svelte-1gzqc15"/></section> <!>`,1),C2=K(`<section class="karte breit svelte-1gzqc15"><h3 class="svelte-1gzqc15">Lager umziehen (anderer Rechner)</h3> <p class="grau svelte-1gzqc15">Das komplette Lager – Lagerplan, Bestand, Artikel mit Codes und Fotos, Benutzer und Verlauf – als eine Datei
      (<code class="svelte-1gzqc15">.lagerpaket</code>). Auf dem neuen Rechner nach der Installation auf der Startseite oder hier einspielen.
      Die PINs kommen mit: Dort meldet man sich mit denselben PINs an wie hier.</p> <div class="zeile svelte-1gzqc15"><button class="knopf haupt">Lagerpaket herunterladen</button> <label class="knopf">Lagerpaket einspielen … <input type="file" accept=".lagerpaket,.zip" hidden="" class="svelte-1gzqc15"/></label></div></section>`),w2=K(`<section class="karte breit neu svelte-1gzqc15"><h3 class="svelte-1gzqc15">Neu beginnen</h3> <p class="grau svelte-1gzqc15">Zum Beispiel um die Demodaten loszuwerden, bevor das echte Lager eingerichtet wird. Vor dem Löschen wird immer automatisch gesichert.</p> <div class="reihe links svelte-1gzqc15"><button class="knopf gefahr">Nur alle Geräte löschen</button> <button class="knopf gefahr voll">Alles löschen (leeres Lager)</button></div></section>`),T2=K(`<tr><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="svelte-1gzqc15"> </td><td class="rechts svelte-1gzqc15"><button class="knopf klein">Herunterladen</button> <button class="knopf klein gefahr">Wiederherstellen</button></td></tr>`),E2=K(`<tr><td colspan="4" class="grau svelte-1gzqc15">Noch keine Sicherung vorhanden.</td></tr>`),D2=K(`<div class="karten svelte-1gzqc15"><section class="karte svelte-1gzqc15"><h3 class="svelte-1gzqc15">Excel-Export</h3> <p class="grau svelte-1gzqc15">Kompletter Bestand als Excel-Datei (Blätter: Bestand, Regale, Verlauf) – z. B. zum Weitergeben an einen Konzern.</p> <button class="knopf haupt">Bestand als Excel herunterladen</button></section> <!> <!> <!> <!> <section class="karte breit svelte-1gzqc15"><h3 class="svelte-1gzqc15">Datensicherung</h3> <p class="grau svelte-1gzqc15">Einmal am Tag wird automatisch gesichert (die letzten 30 Sicherungen bleiben erhalten). Ablage: <code class="svelte-1gzqc15"> </code></p> <div class="zusatz svelte-1gzqc15"><label class="feld svelte-1gzqc15"><span>Zusätzlich sichern nach (optional, z. B. USB-Stick oder Netzlaufwerk)</span> <input placeholder="/Volumes/USB-STICK/Lager-Backup   bzw. unter Windows  E:\\Lager-Backup"/></label> <button class="knopf">Speichern</button></div> <button class="knopf haupt">Jetzt sichern</button> <div class="tabelle svelte-1gzqc15"><table class="svelte-1gzqc15"><thead><tr><th class="svelte-1gzqc15">Zeitpunkt</th><th class="svelte-1gzqc15">Anlass</th><th class="svelte-1gzqc15">Größe</th><th class="svelte-1gzqc15"></th></tr></thead><tbody></tbody></table></div></section></div>`);function O2(e,t){We(t,!0);let n=R(null),r=R(null),i=R(!1),a;async function o(e){let t=await fetch(e,{method:`POST`,headers:{"X-Token":d0.token},body:await W(n).arrayBuffer()}),r=await t.json();if(!t.ok)throw Error(r.fehler||`Fehler ${t.status}`);return r}async function s(){z(i,!0);try{z(r,await o(`/api/admin/bc/pruefen`),!0)}catch(e){v0(e.message,`fehler`)}finally{z(i,!1)}}async function c(){if(await y0(`„Was ist das?“, Bereich, Mindest- und Sollbestand aus der Liste übernehmen?

Mengen im Lager werden dabei NICHT verändert. Fehlende Konzerne und Artikel werden angelegt.`,`Übernehmen`,!1)){z(i,!0);try{let e=await o(`/api/admin/bc/stammdaten`);v0(`${e.neu} neue und ${e.aktualisierte??e.aktualisiert} aktualisierte Artikel.`),b0(),z(r,await o(`/api/admin/bc/pruefen`),!0)}catch(e){v0(e.message,`fehler`)}finally{z(i,!1)}}}let l=R(null),u=R(null),d=R(!1),f;function p(e){window.location.href=`${e}?token=${encodeURIComponent(d0.token)}`}async function m(e){if(W(l)){z(d,!0);try{let t=await fetch(`/api/admin/excel/import?uebernehmen=${e}`,{method:`POST`,headers:{"X-Token":d0.token},body:await W(l).arrayBuffer()}),n=await t.json();if(!t.ok)throw Error(n.fehler||`Fehler ${t.status}`);z(u,n,!0),n.uebernommen&&(v0(`${n.gueltig} Zeilen eingelagert.`),b0(),z(l,null),z(u,null),f&&(f.value=``),b())}catch(e){v0(e.message,`fehler`)}finally{z(d,!1)}}}async function h(){await y0(`${W(u).gueltig} Zeilen ins Lager übernehmen?`+(W(u).fehlerhaft?`\n\n${W(u).fehlerhaft} fehlerhafte Zeilen werden übersprungen.`:``)+`

Die Geräte werden zum vorhandenen Bestand hinzugezählt. Vorher wird automatisch ein Backup angelegt.`,`Übernehmen`,!1)&&m(!0)}let g=R(Qt([])),_=R(``),v=R(``),y=R(``);async function b(){let e=await x0(`/api/admin/backups`);z(g,e.backups,!0),z(_,e.ordner,!0),z(v,z(y,e.zusatzordner,!0),!0)}bo(b);async function x(){await S0(`/api/admin/backups`,{method:`POST`})&&(v0(`Backup erstellt.`),b())}async function S(e){await y0(`Stand vom ${e.zeit} wiederherstellen?\n\nAlle Änderungen seit diesem Zeitpunkt gehen verloren. Der aktuelle Stand wird vorher als eigenes Backup gesichert, man kann also zurück.`,`Wiederherstellen`)&&await S0(`/api/admin/backups/${encodeURIComponent(e.name)}/wiederherstellen`,{method:`POST`})&&(v0(`Backup wiederhergestellt.`),b0(),b())}async function C(){await S0(`/api/admin/backups/zusatzordner`,{method:`PUT`,body:{ordner:W(v)}})&&(v0(W(v)?`Zusätzlicher Backup-Ordner gespeichert.`:`Zusätzlicher Backup-Ordner entfernt.`),b())}async function w(e){let t=e.currentTarget.files?.[0];if(e.currentTarget.value=``,t&&await y0(`Das aktuelle Lager durch „${t.name}“ ERSETZEN?\n\nLagerplan, Bestand, Artikel, Benutzer und Verlauf werden komplett durch den Inhalt der Datei ersetzt. Der jetzige Stand wird vorher automatisch gesichert. Danach muss man sich mit einer PIN aus dem Paket neu anmelden.`,`Ja, ersetzen`))try{let e=await fetch(`/api/admin/paket`,{method:`POST`,headers:{"X-Token":d0.token},body:await t.arrayBuffer()}),n=await e.json();if(!e.ok)throw Error(n.fehler||`Fehler ${e.status}`);v0(`Eingespielt: ${n.regale} Regale, ${n.teile} Teile. Bitte neu anmelden.`),d0.token=null,d0.name=``,d0.rolle=``,b0()}catch(e){v0(e.message,`fehler`)}}async function T(e){await y0(e===`geraete`?`Alle Geräte aus dem Lager löschen?

Regale, Lagerplan, Türen und Konzerne bleiben erhalten. Vorher wird automatisch eine Sicherung angelegt.`:`Wirklich ALLES löschen – Geräte, Regale, Lagerplan, Türen, Hindernisse, Konzerne und Verlauf?

Nur die PIN bleibt. Vorher wird automatisch eine Sicherung angelegt, die man unten wiederherstellen kann.`,e===`geraete`?`Alle Geräte löschen`:`Alles löschen`)&&await S0(`/api/admin/zuruecksetzen`,{method:`POST`,body:{was:e}})&&(v0(`Erledigt – das Lager ist leer. Die Sicherung steht unten in der Liste.`),b0(),b())}let E={auto:`automatisch`,manuell:`von Hand`,"vor-import":`vor Excel-Import`,"vor-wiederherstellung":`vor Wiederherstellung`,"vor-loeschen":`vor Regal-Löschen`,"vor-neuanfang":`vor Neuanfang`},D=e=>e<1048576?`${Math.round(e/1024)} KB`:`${(e/1024/1024).toFixed(1)} MB`;var O=D2(),k=B(O),A=H(B(k),4);P(k);var j=H(k,2),ee=e=>{var t=y2(),o=H(B(t),4),l=B(o);go(l,e=>a=e,()=>a);var u=H(l,2),d=H(u,2),f=e=>{var t=p2();U(()=>t.disabled=W(i)),G(`click`,t,c),q(e,t)};Y(d,e=>{W(r)&&e(f)}),P(o);var p=H(o,2),m=e=>{var t=v2(),n=dn(t),i=B(n),a=V(i,!0),o=H(i,2),s=V(o,!0),c=H(o,2),l=V(c,!0),u=H(c,2),d=e=>{var t=na();U(e=>J(t,`· neue Konzerne: ${e??``}`),[()=>W(r).neue_konzerne.join(`, `)]),q(e,t)};Y(u,e=>{W(r).neue_konzerne.length&&e(d)}),P(n);var f=H(n,2),p=e=>{var t=h2(),n=H(B(t),2),i=H(B(n));ka(i,21,()=>W(r).abweichungen,xa,(e,t)=>{var n=m2(),r=B(n),i=V(r,!0),a=H(r),o=V(a,!0),s=H(a),c=V(s,!0),l=V(H(s),!0);P(n),U(()=>{J(i,W(t).firma),J(o,W(t).name),J(c,W(t).bestand),J(l,W(t).im_programm)}),q(e,n)}),P(i),P(n),P(t),q(e,t)};Y(f,e=>{W(r).abweichungen.length&&e(p)});var m=H(f,2),h=e=>{var t=_2(),n=B(t),i=V(n),a=H(n,2),o=H(B(a));ka(o,21,()=>W(r).nicht_eingelagert,xa,(e,t)=>{var n=g2(),r=B(n),i=V(r,!0),a=H(r),o=V(a,!0),s=V(H(a),!0);P(n),U(()=>{J(i,W(t).firma),J(o,W(t).name),J(s,W(t).bestand)}),q(e,n)}),P(o),P(a),P(t),U(()=>J(i,`Laut Liste vorhanden, aber noch nicht eingelagert (${W(r).nicht_eingelagert.length??``})`)),q(e,t)};Y(m,e=>{W(r).nicht_eingelagert.length&&e(h)}),U(()=>{J(a,W(r).zeilen),J(s,W(r).abweichungen.length),J(l,W(r).nicht_eingelagert.length)}),q(e,t)};Y(p,e=>{W(r)&&e(m)}),P(t),U(()=>u.disabled=!W(n)||W(i)),G(`change`,l,e=>{z(n,e.currentTarget.files?.[0]??null,!0),z(r,null)}),G(`click`,u,s),q(e,t)},M=L(()=>f0());Y(j,e=>{W(M)&&e(ee)});var te=H(j,2),ne=e=>{var t=S2(),n=dn(t),r=H(B(n),4),i=H(r,2);go(i,e=>f=e,()=>f),P(n);var a=H(n,2),o=e=>{var t=x2(),n=B(t),r=V(n),i=H(n,2),a=B(i),o=H(B(a));ka(o,21,()=>W(u).zeilen,e=>e.zeile,(e,t)=>{var n=b2();let r;var i=B(n),a=V(i,!0),o=H(i),s=V(o,!0),c=H(o),l=V(c,!0),u=H(c),d=V(u,!0),f=H(u),p=V(f),m=V(H(f),!0);P(n),U(()=>{r=Ra(n,1,`svelte-1gzqc15`,null,r,{fehler:W(t).fehler}),J(a,W(t).zeile),J(s,W(t).konzern),J(l,W(t).geraet),J(d,W(t).anzahl??``),J(p,`${W(t).regal??``}-F${W(t).ebene??`?`??``}${W(t).fach>1?`-A${W(t).fach}`:``}`),J(m,W(t).fehler||`✓ ok`)}),q(e,n)}),P(o),P(a),P(i);var s=H(i,2),c=B(s),p=H(c,2),m=V(p);P(s),P(t),U(()=>{J(r,`Vorschau: ${W(u).gueltig??``} gültige Zeilen${W(u).fehlerhaft?`, ${W(u).fehlerhaft} mit Fehlern`:``}`),p.disabled=W(d)||!W(u).gueltig,J(m,`${W(u).gueltig??``} Zeilen übernehmen`)}),G(`click`,c,()=>{z(u,null),z(l,null),f.value=``}),G(`click`,p,h),q(e,t)};Y(a,e=>{W(u)&&e(o)}),G(`click`,r,()=>p(`/api/admin/excel/vorlage`)),G(`change`,i,e=>{z(l,e.currentTarget.files[0]??null,!0),z(u,null),W(l)&&m(!1)}),q(e,t)},re=L(()=>f0());Y(te,e=>{W(re)&&e(ne)});var ie=H(te,2),ae=e=>{var t=C2(),n=H(B(t),4),r=B(n),i=H(r,2),a=H(B(i));P(i),P(n),P(t),G(`click`,r,()=>p(`/api/admin/paket`)),G(`change`,a,w),q(e,t)},oe=L(()=>f0());Y(ie,e=>{W(oe)&&e(ae)});var se=H(ie,2),ce=e=>{var t=w2(),n=H(B(t),4),r=B(n),i=H(r,2);P(n),P(t),G(`click`,r,()=>T(`geraete`)),G(`click`,i,()=>T(`alles`)),q(e,t)},le=L(()=>f0());Y(se,e=>{W(le)&&e(ce)});var ue=H(se,2),de=H(B(ue),2),fe=V(H(B(de)),!0);P(de);var pe=H(de,2),me=B(pe),N=H(B(me),2);ro(N),P(me);var he=H(me,2);P(pe);var ge=H(pe,2),_e=H(ge,2),ve=B(_e),ye=H(B(ve));ka(ye,21,()=>W(g),e=>e.name,(e,t)=>{var n=T2(),r=B(n),i=V(r,!0),a=H(r),o=V(a,!0),s=H(a),c=V(s,!0),l=H(s),u=B(l),d=H(u,2);P(l),P(n),U(e=>{J(i,W(t).zeit),J(o,E[W(t).grund]??W(t).grund),J(c,e)},[()=>D(W(t).groesse)]),G(`click`,u,()=>p(`/api/admin/backups/${encodeURIComponent(W(t).name)}`)),G(`click`,d,()=>S(W(t))),q(e,n)},e=>{q(e,E2())}),P(ye),P(ve),P(_e),P(ue),P(O),U(()=>{J(fe,W(_)),he.disabled=W(v)===W(y)}),G(`click`,A,()=>p(`/api/admin/excel/export`)),uo(N,()=>W(v),e=>z(v,e)),G(`click`,he,C),G(`click`,ge,x),q(e,O),Ge()}Wi([`click`,`change`]);var k2=K(`<p class="hinweis svelte-9o3y03">Du bist gerade selbst per Tablet verbunden – „Nur dieser Rechner“ lässt sich nur am Rechner einstellen.</p>`),A2=K(`<p class="hinweis svelte-9o3y03">Programm startet neu …</p>`),j2=K(`<div class="wahl gross svelte-9o3y03"><button>🖥️ Nur dieser Rechner</button> <button>📱 Auch Tablets im WLAN</button></div> <!> <!>`,1),M2=K(`<p class="grau svelte-9o3y03">Lade …</p>`),N2=K(`<p class="hinweis svelte-9o3y03">Dieser Rechner scheint gerade in keinem Netzwerk zu sein. Bitte WLAN/LAN prüfen.</p>`),P2=K(`<figure class="svelte-9o3y03"><img width="220" height="220" class="svelte-9o3y03"/> <figcaption class="svelte-9o3y03"> </figcaption></figure>`),F2=K(`<section class="karte breit svelte-9o3y03"><h3 class="svelte-9o3y03">So öffnest du das Lager auf dem iPad</h3> <!> <div class="anleitung svelte-9o3y03"><div class="codes svelte-9o3y03"></div> <ol class="svelte-9o3y03"><li>iPad mit <b>demselben WLAN</b> verbinden wie dieser Rechner.</li> <li>Mit der <b>Kamera-App</b> den QR-Code scannen und den Link antippen – oder die Adresse in Safari eintippen.</li> <li>Damit es wie eine App startet: in Safari auf <b>Teilen</b> (□↑) → <b>„Zum Home-Bildschirm“</b> tippen.
            Danach öffnet sich das Lager per Symbol im Vollbild.</li> <li>Dieser Rechner muss dafür eingeschaltet sein und das Lager-Programm laufen.</li></ol></div> <p class="grau klein svelte-9o3y03">Tipp: Damit sich die Adresse nicht ändert, im Router (z. B. FRITZ!Box → Heimnetz → Netzwerk) bei diesem
        Rechner „Diesem Netzwerkgerät immer die gleiche IPv4-Adresse zuweisen“ einschalten.</p></section>`),I2=K(`<div class="karten svelte-9o3y03"><section class="karte breit svelte-9o3y03"><h3 class="svelte-9o3y03">Zugriff vom Tablet (z. B. iPad)</h3> <p class="grau svelte-9o3y03">Normalerweise ist das Lager nur an diesem Rechner erreichbar. Auf Wunsch können Tablets im <b>selben WLAN</b> mitbenutzt werden – z. B. ein iPad, das man direkt zum Regal mitnimmt. Aus dem Internet ist das
      Programm in keinem Fall erreichbar.</p> <!></section> <!></div>`);function L2(e,t){We(t,!0);let n=R(null),r=R(!1);async function i(){z(n,await x0(`/api/admin/netz`).catch(()=>null),!0)}bo(i);async function a(e){if(W(n)?.modus!==e&&await y0(e===`wlan`?`Tablets und andere Geräte im selben WLAN dürfen das Lager dann öffnen.

Aus dem Internet bleibt es weiterhin unerreichbar. Für Änderungen braucht man auch am Tablet die PIN.

Das Programm startet dafür kurz neu (ca. 3 Sekunden). Windows bzw. macOS fragt eventuell einmal, ob Python Verbindungen im privaten Netzwerk erlauben darf – bitte mit „Zulassen“ bestätigen.`:`Nur noch dieser Rechner hat Zugriff. Geöffnete Tablets verlieren die Verbindung.

Das Programm startet dafür kurz neu.`,e===`wlan`?`Tablets erlauben`:`Nur dieser Rechner`,!1)&&await S0(`/api/admin/netz`,{method:`PUT`,body:{modus:e}})){z(r,!0);for(let t=0;t<40;t++){await new Promise(e=>setTimeout(e,400));try{let t=await x0(`/api/admin/netz`);if(t.aktiv===e){z(n,t,!0);break}}catch{}}z(r,!1),v0(e===`wlan`?`Tablets im WLAN haben jetzt Zugriff.`:`Nur noch dieser Rechner hat Zugriff.`)}}let o=e=>`/api/admin/netz/qr?url=${encodeURIComponent(e)}&token=${encodeURIComponent(d0.token)}`,s=L(()=>![`127.0.0.1`,`localhost`].includes(location.hostname));var c=I2(),l=B(c),u=H(B(l),4),d=e=>{var t=j2(),i=dn(t),o=B(i);let c;var l=H(o,2);let u;P(i);var d=H(i,2),f=e=>{q(e,k2())};Y(d,e=>{W(s)&&e(f)});var p=H(d,2),m=e=>{q(e,A2())};Y(p,e=>{W(r)&&e(m)}),U(()=>{o.disabled=W(r)||W(s),c=Ra(o,1,`svelte-9o3y03`,null,c,{an:W(n).modus===`lokal`}),l.disabled=W(r),u=Ra(l,1,`svelte-9o3y03`,null,u,{an:W(n).modus===`wlan`})}),G(`click`,o,()=>a(`lokal`)),G(`click`,l,()=>a(`wlan`)),q(e,t)},f=e=>{q(e,M2())};Y(u,e=>{W(n)?e(d):e(f,-1)}),P(l);var p=H(l,2),m=e=>{var t=F2(),r=H(B(t),2),i=e=>{q(e,N2())};Y(r,e=>{W(n).adressen.length===0&&e(i)});var a=H(r,2),s=B(a);ka(s,21,()=>W(n).adressen,xa,(e,t)=>{var n=P2(),r=B(n),i=V(H(r,2),!0);P(n),U(e=>{X(r,`src`,e),X(r,`alt`,`QR-Code für ${W(t)??``}`),J(i,W(t))},[()=>o(W(t))]),q(e,n)}),P(s),ye(2),P(a),ye(2),P(t),q(e,t)};Y(p,e=>{W(n)?.aktiv===`wlan`&&e(m)}),P(c),q(e,c),Ge()}Wi([`click`]);var R2=K(`<button><i class="svelte-8s615v"></i> </button>`),z2=K(`<div class="grau klein svelte-8s615v"> </div>`),B2=K(`<tr><td class="bild svelte-8s615v"><!></td><td class="svelte-8s615v"><b> </b><!> <div class="konz svelte-8s615v"><i class="svelte-8s615v"></i> </div></td><td class="klein svelte-8s615v"> </td><td class="zahl svelte-8s615v"> </td><td class="klein svelte-8s615v"> </td><td class="klein code svelte-8s615v"> </td><td class="rechts svelte-8s615v"><button class="knopf klein svelte-8s615v">Bearbeiten</button></td></tr>`),V2=K(`<p class="grau svelte-8s615v"> </p>`),H2=K(`<div class="karte svelte-8s615v"><div class="filter svelte-8s615v"><input class="txt svelte-8s615v" placeholder="Suchen: Name, „Was ist das?“, Bereich oder Code"/> <label class="haken svelte-8s615v"><input type="checkbox"/> nur mit Bestand</label></div> <div class="wahl svelte-8s615v"><button>Alle Konzerne</button> <!></div> <div class="werkzeug svelte-8s615v"><span class="grau svelte-8s615v"> </span> <button class="knopf klein svelte-8s615v" title="Nur Artikel ohne Piktogramm bekommen eins – passend zum Bereich bzw. Namen">Piktogramme automatisch vergeben</button> <button class="knopf klein svelte-8s615v">Alle Piktogramme entfernen</button></div> <table class="svelte-8s615v"><thead><tr><th class="svelte-8s615v"></th><th class="svelte-8s615v">Artikel</th><th class="svelte-8s615v">Bereich</th><th class="zahl svelte-8s615v">Bestand</th><th class="svelte-8s615v">Min / Soll</th><th class="svelte-8s615v">Codes</th><th class="svelte-8s615v"></th></tr></thead><tbody></tbody></table> <!></div> <!>`,1);function U2(e,t){We(t,!0);let n=R(Qt([])),r=R(Qt([])),i=R(``),a=R(null),o=R(!1),s=R(null),c;async function l(){let e=new URLSearchParams({q:W(i),grenze:`2000`});W(a)&&e.set(`konzern_id`,W(a)),z(n,await x0(`/api/admin/artikel?${e}`).catch(()=>[]),!0)}bo(async()=>{z(r,await x0(`/api/konzerne`),!0)}),$n(()=>{g0.version,W(a),l()});let u=L(()=>W(o)?W(n).filter(e=>e.bestand>0):W(n));async function d(){let e=await S0(`/api/admin/piktogramme/automatisch`,{method:`POST`});e&&(v0(`${e.vergeben} Artikel haben ein Piktogramm bekommen.`),b0())}async function f(){if(!await y0(`Bei allen Artikeln das Piktogramm entfernen? Fotos bleiben erhalten.`,`Alle entfernen`))return;let e=await S0(`/api/admin/piktogramme/entfernen`,{method:`POST`});e&&(v0(`${e.entfernt} Piktogramme entfernt.`),b0())}var p=H2(),m=dn(p),h=B(m),g=B(h);ro(g);var _=H(g,2),v=B(_);ro(v),ye(),P(_),P(h);var y=H(h,2),b=B(y);let x;ka(H(b,2),17,()=>W(r),e=>e.id,(e,t)=>{var n=R2();let r;var i=B(n),o=H(i,1,!0);P(n),U(()=>{r=Ra(n,1,``,null,r,{an:W(a)===W(t).id}),Ba(i,`background:${W(t).farbe??``}`),J(o,W(t).name)}),G(`click`,n,()=>z(a,W(t).id,!0)),q(e,n)}),P(y);var S=H(y,2),C=B(S),w=V(C),T=H(C,2),E=H(T,2);P(S);var D=H(S,2),O=H(B(D));ka(O,21,()=>W(u).slice(0,400),e=>e.id,(e,t)=>{var n=B2();let r;var i=B(n);Fo(B(i),{get artikel(){return W(t)},groesse:34}),P(i);var a=H(i),o=B(a),c=V(o,!0),l=H(o),u=e=>{var n=z2(),r=V(n,!0);U(()=>J(r,W(t).beschreibung)),q(e,n)};Y(l,e=>{W(t).beschreibung&&e(u)});var d=H(l,2),f=B(d),p=H(f,1,!0);P(d),P(a);var m=H(a),h=V(m,!0),g=H(m),_=V(g,!0),v=H(g),y=V(v),b=H(v),x=V(b,!0),S=V(H(b));P(n),U(e=>{r=Ra(n,1,`svelte-8s615v`,null,r,{leer:!W(t).bestand}),J(c,W(t).name),Ba(f,`background:${W(t).konzern.farbe??``}`),J(p,W(t).konzern.name),J(h,W(t).bereich),J(_,W(t).bestand),J(y,`${W(t).mindestbestand??`–`??``} / ${W(t).sollbestand??`–`??``}`),J(x,e)},[()=>W(t).codes.split(`
`).filter(Boolean).join(`, `)]),G(`click`,S,()=>z(s,W(t).id,!0)),q(e,n)}),P(O),P(D);var k=H(D,2),A=e=>{var t=V2(),n=V(t);U(()=>J(n,`… und ${W(u).length-400} weitere – bitte die Suche eingrenzen.`)),q(e,t)};Y(k,e=>{W(u).length>400&&e(A)}),P(m);var j=H(m,2),ee=e=>{Ko(e,{titel:`Artikel bearbeiten`,breit:!0,onschliessen:()=>z(s,null),children:(e,t)=>{gv(e,{get artikelId(){return W(s)},onfertig:()=>z(s,null),onabbrechen:()=>z(s,null)})},$$slots:{default:!0}})};Y(j,e=>{W(s)&&e(ee)}),U(()=>{x=Ra(b,1,``,null,x,{an:!W(a)}),J(w,`${W(u).length??``} Artikel`)}),G(`input`,g,()=>{clearTimeout(c),c=setTimeout(l,200)}),uo(g,()=>W(i),e=>z(i,e)),fo(v,()=>W(o),e=>z(o,e)),G(`click`,b,()=>z(a,null)),G(`click`,T,d),G(`click`,E,f),q(e,p),Ge()}Wi([`input`,`click`]);var W2=K(`<p class="ok svelte-27ljrn">Nichts nachzubestellen.</p>`),G2=K(`<div class="grau klein svelte-27ljrn"> </div>`),K2=K(`<tr><td class="svelte-27ljrn"><span></span></td><td class="svelte-27ljrn"><b> </b><!></td><td class="klein svelte-27ljrn"> </td><td class="zahl svelte-27ljrn"> </td><td class="zahl svelte-27ljrn"> </td><td class="zahl svelte-27ljrn"> </td><td class="zahl fett svelte-27ljrn"> </td></tr>`),q2=K(`<h3 class="svelte-27ljrn"><i class="svelte-27ljrn"></i> </h3> <table class="svelte-27ljrn"><thead><tr><th class="svelte-27ljrn"></th><th class="svelte-27ljrn">Artikel</th><th class="svelte-27ljrn">Bereich</th><th class="zahl svelte-27ljrn">Im Lager</th><th class="zahl svelte-27ljrn">Mindest</th><th class="zahl svelte-27ljrn">Soll</th><th class="zahl svelte-27ljrn">Bis Soll fehlen</th></tr></thead><tbody></tbody></table>`,1),J2=K(`<div class="karte svelte-27ljrn"><div class="kopf svelte-27ljrn"><p class="svelte-27ljrn"><span class="punkt rot svelte-27ljrn"></span> <span class="punkt gelb svelte-27ljrn"></span> </p> <label class="haken svelte-27ljrn"><input type="checkbox"/> nur unter Mindestbestand</label> <button class="knopf klein svelte-27ljrn">Drucken</button></div> <p class="grau svelte-27ljrn">Mindest- und Sollbestand kommen aus der BC-Liste oder werden je Artikel unter „Artikel“ eingetragen. Artikel ohne diese Angaben erscheinen hier nie.</p> <!> <!></div>`);function Y2(e,t){We(t,!0);let n=R(Qt([])),r=R(!1);$n(()=>{g0.version,x0(`/api/admin/nachbestellen`).then(e=>z(n,e,!0)).catch(()=>z(n,[],!0))});let i=L(()=>W(r)?W(n).filter(e=>e.stufe===`unter_mindest`):W(n)),a=L(()=>{let e=new Map;for(let t of W(i))e.has(t.konzern.id)||e.set(t.konzern.id,{konzern:t.konzern,artikel:[]}),e.get(t.konzern.id).artikel.push(t);return[...e.values()]});function o(){window.print()}var s=J2(),c=B(s),l=B(c),u=H(B(l)),d=H(u,2);P(l);var f=H(l,2),p=B(f);ro(p),ye(),P(f);var m=H(f,2);P(c);var h=H(c,4),g=e=>{q(e,W2())};Y(h,e=>{W(i).length||e(g)}),ka(H(h,2),17,()=>W(a),e=>e.konzern.id,(e,t)=>{var n=q2(),r=dn(n),i=B(r),a=H(i,1,!0);P(r);var o=H(r,2),s=H(B(o));ka(s,21,()=>W(t).artikel,e=>e.id,(e,t)=>{var n=K2(),r=B(n),i=V(r),a=H(r),o=B(a),s=V(o,!0),c=H(o),l=e=>{var n=G2(),r=V(n,!0);U(()=>J(r,W(t).beschreibung)),q(e,n)};Y(c,e=>{W(t).beschreibung&&e(l)}),P(a);var u=H(a),d=V(u,!0),f=H(u),p=V(f,!0),m=H(f),h=V(m,!0),g=H(m),_=V(g,!0),v=V(H(g),!0);P(n),U(()=>{Ra(i,1,`punkt ${W(t).stufe===`unter_mindest`?`rot`:`gelb`}`,`svelte-27ljrn`),J(s,W(t).name),J(d,W(t).bereich),J(p,W(t).bestand),J(h,W(t).mindestbestand??`–`),J(_,W(t).sollbestand??`–`),J(v,W(t).fehlt_bis_soll)}),q(e,n)}),P(s),P(o),U(()=>{Ba(i,`background:${W(t).konzern.farbe??``}`),J(a,W(t).konzern.name)}),q(e,n)}),P(s),U((e,t)=>{J(u,` unter Mindestbestand (${e??``}) `),J(d,` unter Sollbestand (${t??``})`)},[()=>W(n).filter(e=>e.stufe===`unter_mindest`).length,()=>W(n).filter(e=>e.stufe===`unter_soll`).length]),fo(p,()=>W(r),e=>z(r,e)),G(`click`,m,o),q(e,s),Ge()}Wi([`click`]);var X2=K(`<button> </button>`),Z2=K(`<p>Lade …</p>`),Q2=K(`<p class="grau klein svelte-1kdf6a4">leer</p>`),$2=K(`<div><span class="name svelte-1kdf6a4"> <small class="svelte-1kdf6a4"> </small></span> <span class="soll svelte-1kdf6a4">laut Programm <b> </b></span> <div class="zaehler"><button>−</button> <input type="number" min="0" aria-label="gezählt"/> <button>+</button></div></div>`),e4=K(`<div class="fach svelte-1kdf6a4"><h4 class="svelte-1kdf6a4"> </h4> <!> <!></div>`),t4=K(`<span class="hinweis svelte-1kdf6a4"> </span> <button class="knopf haupt">Übernehmen</button>`,1),n4=K(`<button class="knopf gruen">✓ Regal stimmt – weiter</button>`),r4=K(`<!> <div class="knoepfe svelte-1kdf6a4"><!></div>`,1),i4=K(`<div class="karte svelte-1kdf6a4"><p class="grau svelte-1kdf6a4">Regal wählen, Fach für Fach zählen und die gezählte Zahl eintragen. Stimmt alles: „Regal stimmt“.
    Abweichungen werden erst mit „Übernehmen“ gespeichert.</p> <div class="wahl svelte-1kdf6a4"></div> <!></div>`);function a4(e,t){We(t,!0);let n=R(Qt([])),r=R(null),i=R(Qt([])),a=R(!1),o=R(Qt(new Set));bo(async()=>{z(n,(await x0(`/api/regale`)).regale,!0),z(r,W(n)[0]?.id??null,!0)}),$n(()=>{W(r)&&s(W(r))});async function s(e){z(a,!0);let t=W(n).find(t=>t.id===e),r=[];for(let e of[...t.faecherliste].sort((e,t)=>t.ebene-e.ebene||e.spalte-t.spalte)){let n=e.eintraege?await x0(`/api/faecher/${e.id}`):[];r.push({fach:e,regal:t,inhalt:n.map(e=>({...e,ist:e.anzahl}))})}z(i,r,!0),z(a,!1)}let c=L(()=>W(i).flatMap(e=>e.inhalt.filter(e=>Number(e.ist)!==e.anzahl)));async function l(){let e=W(c).map(e=>`${e.name}: ${e.anzahl} → ${e.ist}`).join(`
`);if(!await y0(`${W(c).length} Abweichungen übernehmen?\n\n${e}`,`Übernehmen`,!1))return;let t=await S0(`/api/admin/inventur`,{method:`POST`,body:{eintraege:W(c).map(e=>({id:e.id,ist:Number(e.ist)}))}});t&&(v0(`${t.geaendert} Mengen korrigiert. Steht im Verlauf unter „Inventur“.`),b0(),z(o,new Set([...W(o),W(r)]),!0),z(n,(await x0(`/api/regale`)).regale,!0),s(W(r)))}function u(){z(o,new Set([...W(o),W(r)]),!0);let e=W(n).findIndex(e=>e.id===W(r));W(n)[e+1]&&z(r,W(n)[e+1].id,!0)}var d=i4(),f=H(B(d),2);ka(f,21,()=>W(n),e=>e.id,(e,t)=>{var n=X2();let i;var a=V(n);U((e,o)=>{i=Ra(n,1,`svelte-1kdf6a4`,null,i,{an:W(t).id===W(r),fertig:e}),J(a,`${o??``}${W(t).name??``}`)},[()=>W(o).has(W(t).id),()=>W(o).has(W(t).id)?`✓ `:``]),G(`click`,n,()=>z(r,W(t).id,!0)),q(e,n)}),P(f);var p=H(f,2),m=e=>{q(e,Z2())},h=e=>{var t=r4(),n=dn(t);ka(n,17,()=>W(i),e=>e.fach.id,(e,t)=>{var n=e4(),r=B(n),i=V(r),a=H(r,2),o=e=>{q(e,Q2())};Y(a,e=>{W(t).inhalt.length||e(o)}),ka(H(a,2),17,()=>W(t).inhalt,e=>e.id,(e,t,n)=>{var r=$2();let i;var a=B(r),o=B(a,!0),s=V(H(o),!0);P(a);var c=H(a,2),l=V(H(B(c)),!0);P(c);var u=H(c,2),d=B(u),f=H(d,2);ro(f);var p=H(f,2);P(u),P(r),U(e=>{i=Ra(r,1,`zeile svelte-1kdf6a4`,null,i,{anders:e}),J(o,W(t).name),J(s,W(t).konzern.name),J(l,W(t).anzahl)},[()=>Number(W(t).ist)!==W(t).anzahl]),G(`click`,d,()=>W(t).ist=Math.max(0,Number(W(t).ist)-1)),uo(f,()=>W(t).ist,e=>W(t).ist=e),G(`click`,p,()=>W(t).ist=Number(W(t).ist)+1),q(e,r)}),P(n),U(()=>J(i,`Fach ${W(t).fach.ebene??``}${W(t).regal.faecher>1?` · Abschnitt ${W(t).fach.spalte}`:``}`)),q(e,n)});var r=H(n,2),a=B(r),o=e=>{var t=t4(),n=dn(t),r=V(n),i=H(n,2);U(()=>J(r,`${W(c).length??``} Abweichung${W(c).length===1?``:`en`}`)),G(`click`,i,l),q(e,t)},s=e=>{var t=n4();G(`click`,t,u),q(e,t)};Y(a,e=>{W(c).length?e(o):e(s,-1)}),P(r),q(e,t)};Y(p,e=>{W(a)?e(m):e(h,-1)}),P(d),q(e,d),Ge()}Wi([`click`]);var o4=K(`<small class="grau svelte-1yb0oby">(du)</small>`),s4=K(`<input class="pin svelte-1yb0oby" type="password" inputmode="numeric" maxlength="8" placeholder="neue PIN"/> <button class="knopf klein haupt">OK</button> <button class="knopf klein">Abbrechen</button>`,1),c4=K(`<button class="knopf klein">PIN neu vergeben</button> <button class="knopf klein gefahr">Löschen</button>`,1),l4=K(`<tr><td class="svelte-1yb0oby"><input class="txt svelte-1yb0oby" maxlength="40"/> <!></td><td class="svelte-1yb0oby"><div class="wahl"><button>Chef</button> <button>Mitarbeiter</button></div></td><td class="svelte-1yb0oby"><div class="wahl"><button>Aktiv</button> <button>Gesperrt</button></div></td><td class="rechts svelte-1yb0oby"><!></td></tr>`),u4=K(`<div class="karte svelte-1yb0oby"><p class="grau svelte-1yb0oby">Jede Person meldet sich mit der eigenen PIN an. Im Verlauf steht dann, wer etwas eingelagert, umgelagert oder geändert hat. <b>Chef</b> darf alles. <b>Mitarbeiter</b> darf Geräte einlagern, umlagern, bearbeiten, Inventur machen und drucken – aber nicht den Lagerplan,
    Konzerne, Benutzer, Tablet-Zugang und Sicherungen ändern. Kunden brauchen keine PIN: Suchen, Entnehmen und Zurückbringen geht ohne.</p> <table class="svelte-1yb0oby"><thead><tr><th class="svelte-1yb0oby">Name</th><th class="svelte-1yb0oby">Rolle</th><th class="svelte-1yb0oby">Status</th><th class="svelte-1yb0oby"></th></tr></thead><tbody></tbody></table> <form class="neu svelte-1yb0oby"><h3>Neue Person</h3> <div class="zeile svelte-1yb0oby"><label class="feld svelte-1yb0oby"><span>Name</span><input maxlength="40" placeholder="z. B. Thomas"/></label> <div class="feld svelte-1yb0oby"><span>Rolle</span> <div class="wahl"><button type="button">Mitarbeiter</button> <button type="button">Chef</button></div></div> <label class="feld svelte-1yb0oby"><span>PIN (4–8 Ziffern)</span><input type="password" inputmode="numeric" maxlength="8"/></label> <button class="knopf haupt">+ Anlegen</button></div></form></div>`);function d4(e,t){We(t,!0);let n=R(Qt([])),r=R(Qt({name:``,rolle:`mitarbeiter`,pin:``})),i=R(null),a=R(``);async function o(){z(n,(await x0(`/api/admin/benutzer`)).map(e=>({...e,_name:e.name})),!0)}$n(()=>{o()});async function s(){await S0(`/api/admin/benutzer`,{method:`POST`,body:W(r)})&&(v0(`${W(r).name} angelegt. Ab jetzt mit der eigenen PIN anmelden.`),z(r,{name:``,rolle:`mitarbeiter`,pin:``},!0),o())}async function c(e,t={}){let n={name:e._name,rolle:e.rolle,aktiv:e.aktiv,...t};await S0(`/api/admin/benutzer/${e.id}`,{method:`PUT`,body:n})&&v0(`Gespeichert.`),o()}async function l(e){await S0(`/api/admin/benutzer/${e.id}`,{method:`PUT`,body:{name:e.name,rolle:e.rolle,aktiv:e.aktiv,pin:W(a)}})&&(v0(`Neue PIN für ${e.name} gespeichert.`),z(i,null),z(a,``))}async function u(e){await y0(`Benutzer ${e.name} wirklich löschen?\n\nSeine Einträge im Verlauf bleiben erhalten.`,`Löschen`)&&await S0(`/api/admin/benutzer/${e.id}`,{method:`DELETE`})&&(v0(`${e.name} gelöscht.`),o())}var d=u4(),f=H(B(d),2),p=H(B(f));ka(p,21,()=>W(n),e=>e.id,(e,t,n)=>{var r=l4();let o;var s=B(r),d=B(s);ro(d);var f=H(d,2),p=e=>{q(e,o4())};Y(f,e=>{(W(t).id===d0.id||W(t).name===d0.name)&&e(p)}),P(s);var m=H(s),h=B(m),g=B(h);let _;var v=H(g,2);let y;P(h),P(m);var b=H(m),x=B(b),S=B(x);let C;var w=H(S,2);let T;P(x),P(b);var E=H(b),D=B(E),O=e=>{var n=s4(),r=dn(n);ro(r);var o=H(r,2),s=H(o,2);U(e=>o.disabled=e,[()=>!/^\d{4,8}$/.test(W(a))]),uo(r,()=>W(a),e=>z(a,e)),G(`click`,o,()=>l(W(t))),G(`click`,s,()=>{z(i,null),z(a,``)}),q(e,n)},k=e=>{var n=c4(),r=dn(n),o=H(r,2);G(`click`,r,()=>{z(i,W(t).id,!0),z(a,``)}),G(`click`,o,()=>u(W(t))),q(e,n)};Y(D,e=>{W(i)===W(t).id?e(O):e(k,-1)}),P(E),P(r),U(()=>{o=Ra(r,1,`svelte-1yb0oby`,null,o,{gesperrt:!W(t).aktiv}),_=Ra(g,1,``,null,_,{an:W(t).rolle===`chef`}),y=Ra(v,1,``,null,y,{an:W(t).rolle===`mitarbeiter`}),C=Ra(S,1,``,null,C,{an:W(t).aktiv}),T=Ra(w,1,``,null,T,{an:!W(t).aktiv})}),G(`change`,d,()=>c(W(t))),uo(d,()=>W(t)._name,e=>W(t)._name=e),G(`click`,g,()=>c(W(t),{rolle:`chef`})),G(`click`,v,()=>c(W(t),{rolle:`mitarbeiter`})),G(`click`,S,()=>c(W(t),{aktiv:!0})),G(`click`,w,async()=>{await y0(`${W(t).name} sperren? Die PIN funktioniert dann nicht mehr.`,`Sperren`)&&c(W(t),{aktiv:!1})}),q(e,r)}),P(p),P(f);var m=H(f,2),h=H(B(m),2),g=B(h),_=H(B(g));ro(_),P(g);var v=H(g,2),y=H(B(v),2),b=B(y);let x;var S=H(b,2);let C;P(y),P(v);var w=H(v,2),T=H(B(w));ro(T),P(w);var E=H(w,2);P(h),P(m),P(d),U(e=>{x=Ra(b,1,``,null,x,{an:W(r).rolle===`mitarbeiter`}),C=Ra(S,1,``,null,C,{an:W(r).rolle===`chef`}),E.disabled=e},[()=>!W(r).name.trim()||!/^\d{4,8}$/.test(W(r).pin)]),Ui(`submit`,m,e=>{e.preventDefault(),s()}),uo(_,()=>W(r).name,e=>W(r).name=e),G(`click`,b,()=>W(r).rolle=`mitarbeiter`),G(`click`,S,()=>W(r).rolle=`chef`),uo(T,()=>W(r).pin,e=>W(r).pin=e),q(e,d),Ge()}Wi([`change`,`click`]);var f4=K(`<button> </button>`),p4=K(`<tr><td class="svelte-qngz3k"><input type="color" aria-label="Farbe" class="svelte-qngz3k"/></td><td class="svelte-qngz3k"><input class="txt svelte-qngz3k" maxlength="60"/></td><td class="grau svelte-qngz3k"> </td><td class="rechts svelte-qngz3k"><button class="knopf klein">Speichern</button> <button class="knopf klein gefahr">Löschen</button></td></tr>`),m4=K(`<div class="karte svelte-qngz3k"><table class="svelte-qngz3k"><thead><tr><th class="svelte-qngz3k">Farbe</th><th class="svelte-qngz3k">Name</th><th class="svelte-qngz3k">Bestand</th><th class="svelte-qngz3k"></th></tr></thead><tbody></tbody></table> <form class="neu svelte-qngz3k"><input class="txt svelte-qngz3k" placeholder="Neuer Konzern, z. B. Netto" maxlength="60"/> <button class="knopf haupt">+ Anlegen</button></form></div>`),h4=K(`<button class="knopf klein">Zeitraum zurücksetzen</button>`),g4=K(`<button class="knopf klein gefahr">Verlauf löschen …</button>`),_4=K(`<p class="grau svelte-qngz3k">Keine Einträge.</p>`),v4=K(`<tr><td class="nw svelte-qngz3k"> </td><td class="svelte-qngz3k"><span class="aktion svelte-qngz3k"> </span></td><td class="svelte-qngz3k"> </td><td class="svelte-qngz3k"> </td><td class="svelte-qngz3k"> </td><td class="ort svelte-qngz3k"> </td><td class="svelte-qngz3k"> </td></tr>`),y4=K(`<table class="svelte-qngz3k"><thead><tr><th class="svelte-qngz3k">Wann</th><th class="svelte-qngz3k">Was</th><th class="svelte-qngz3k">Gerät</th><th class="svelte-qngz3k">Konzern</th><th class="svelte-qngz3k">Anzahl</th><th class="svelte-qngz3k">Von → Nach</th><th class="svelte-qngz3k">Wer</th></tr></thead><tbody></tbody></table>`),b4=K(`<div class="karte svelte-qngz3k"><div class="vfilter svelte-qngz3k"><input class="txt such svelte-qngz3k" placeholder="Verlauf durchsuchen (Gerät, Konzern, Person, Regal …)"/> <label class="datum svelte-qngz3k"><span>von</span><input type="date" class="txt svelte-qngz3k"/></label> <label class="datum svelte-qngz3k"><span>bis</span><input type="date" class="txt svelte-qngz3k"/></label> <!></div> <div class="vwerkzeug svelte-qngz3k"><span class="grau svelte-qngz3k"> </span> <button class="knopf klein" title="Alle Einträge mit den aktuellen Filtern">Als Excel herunterladen</button> <button class="knopf klein" title="Druckansicht – dort „Als PDF speichern“ wählen">Drucken / als PDF</button> <!></div> <!></div>`),x4=K(`<form class="karte pin svelte-qngz3k"><label class="feld"><span>Bisherige PIN</span><input type="password" inputmode="numeric"/></label> <label class="feld"><span>Neue PIN (4–8 Ziffern)</span><input type="password" inputmode="numeric"/></label> <label class="feld"><span>Neue PIN wiederholen</span><input type="password" inputmode="numeric"/></label> <button class="knopf haupt">PIN ändern</button></form>`),S4=K(`<button class="knopf">Abbrechen</button> <button class="knopf gefahr voll">Löschen …</button>`,1),C4=K(`<label class="feld" style="margin-top:14px"><span>Alles bis einschließlich</span><input type="date"/></label>`),w4=K(`<div class="wahl spalte svelte-qngz3k"><button>Ältere Einträge löschen</button> <button>Gesamten Verlauf löschen</button></div> <!> <p class="grau svelte-qngz3k">Vorher wird automatisch gesichert. Der Löschvorgang selbst wird im Verlauf vermerkt.</p>`,1),T4=K(`<nav class="wahl reiter svelte-qngz3k"></nav> <!> <!>`,1);function E4(e,t){We(t,!0);let n=R(Qt(f0()?`lagerplan`:`artikel`)),r=R(Qt([])),i=R(``);async function a(){z(r,(await x0(`/api/konzerne`)).map(e=>({...e,_name:e.name,_farbe:e.farbe})),!0)}async function o(e){await S0(`/api/admin/konzerne/${e.id}`,{method:`PUT`,body:{name:e._name,farbe:e._farbe}})&&(v0(`${e._name} gespeichert.`),b0(),a())}async function s(e){await y0(`Konzern ${e.name} wirklich löschen?`,`Löschen`)&&await S0(`/api/admin/konzerne/${e.id}`,{method:`DELETE`})&&(v0(`${e.name} gelöscht.`),b0(),a())}async function c(){if(!W(i).trim())return;let e=[`#eab308`,`#1d4ed8`,`#16a34a`,`#dc2626`,`#9333ea`,`#ea580c`,`#0891b2`,`#db2777`];await S0(`/api/admin/konzerne`,{method:`POST`,body:{name:W(i),farbe:e[W(r).length%e.length]}})&&(v0(`${W(i)} angelegt.`),z(i,``),b0(),a())}let l=R(Qt([])),u=R(``),d=R(``),f=R(``),p,h=()=>new URLSearchParams({q:W(u),von:W(d),bis:W(f)});async function g(){z(l,await x0(`/api/admin/verlauf?${h()}&grenze=1000`).catch(()=>[]),!0)}function _(){let e=h();e.set(`token`,d0.token),window.location.href=`/api/admin/verlauf/excel?${e}`}function v(){let e=h();e.set(`token`,d0.token),window.open(`/druck/verlauf?${e}`,`_blank`)}let y=R(!1),b=R(`bis`),x=R(``);function S(){let e=new Date;e.setFullYear(e.getFullYear()-1),z(x,e.toISOString().slice(0,10),!0),z(b,`bis`),z(y,!0)}async function C(){let[e,t,n]=W(x).split(`-`);if(!await y0(`${W(b)===`alles`?`Den GESAMTEN Verlauf löschen?`:`Alle Verlaufseinträge bis einschließlich ${n}.${t}.${e} löschen?`}\n\nVorher wird automatisch eine Sicherung angelegt (Excel & Backup → Datensicherung). Tipp: Vorher als Excel herunterladen, wenn die Einträge aufgehoben werden sollen.`,`Verlauf löschen`))return;let r=await S0(`/api/admin/verlauf/loeschen`,{method:`POST`,body:{bis:W(b)===`alles`?null:W(x)}});r&&(z(y,!1),v0(`${r.geloescht} Einträge gelöscht.`),g())}function w(e){let[t,n]=e.split(` `),[r,i,a]=t.split(`-`);return`${a}.${i}.${r} ${n.slice(0,5)}`}let T=R(``),E=R(``),D=R(``);async function O(){if(W(E)!==W(D))return v0(`Die neue PIN und die Wiederholung stimmen nicht überein.`,`fehler`);await S0(`/api/admin/pin`,{method:`POST`,body:{alt:W(T),neu:W(E)}})&&(v0(`PIN geändert.`),z(T,z(E,z(D,``),!0),!0))}bo(a),$n(()=>{g0.version,W(n)===`verlauf`&&g(),W(n)===`konzerne`&&a()});let k=[[`lagerplan`,`Lagerplan`,!0],[`artikel`,`Artikel`,!1],[`nachbestellen`,`Nachbestellen`,!1],[`inventur`,`Inventur`,!1],[`verlauf`,`Verlauf`,!1],[`drucken`,`Drucken & Etiketten`,!1],[`konzerne`,`Konzerne`,!0],[`daten`,`Excel & Backup`,!1],[`benutzer`,`Benutzer`,!0],[`tablet`,`Tablet / iPad`,!0],[`pin`,`Meine PIN`,!1]],A=L(()=>k.filter(([,,e])=>!e||f0())),j={Entnahme:`#15803d`,"Entnahme (Rückgabe möglich)":`#15803d`,Eingelagert:`#1d4ed8`,Umgelagert:`#ca8a04`,Gelöscht:`#dc2626`,Zurückgebracht:`#0891b2`,Verbaut:`#7c3aed`,Inventur:`#a16207`};var ee=T4(),M=dn(ee);ka(M,21,()=>W(A),xa,(e,t)=>{var r=L(()=>m(W(t),2));let i=()=>W(r)[0],a=()=>W(r)[1];var o=f4();let s;var c=V(o,!0);U(()=>{s=Ra(o,1,`svelte-qngz3k`,null,s,{an:W(n)===i()}),J(c,a())}),G(`click`,o,()=>z(n,i(),!0)),q(e,o)}),P(M);var te=H(M,2),ne=e=>{s2(e,{})},re=e=>{U2(e,{})},ie=e=>{Y2(e,{})},ae=e=>{a4(e,{})},oe=e=>{d4(e,{})},se=e=>{var t=m4(),n=B(t),a=H(B(n));ka(a,21,()=>W(r),e=>e.id,(e,t,n)=>{var r=p4(),i=B(r),a=B(i);ro(a),P(i);var c=H(i),l=B(c);ro(l),P(c);var u=H(c),d=V(u),f=H(u),p=B(f),m=H(p,2);P(f),P(r),U(()=>{J(d,`${W(t).stueck??``} Geräte · ${W(t).eintraege??``} Plätze`),p.disabled=W(t)._name===W(t).name&&W(t)._farbe===W(t).farbe}),uo(a,()=>W(t)._farbe,e=>W(t)._farbe=e),uo(l,()=>W(t)._name,e=>W(t)._name=e),G(`click`,p,()=>o(W(t))),G(`click`,m,()=>s(W(t))),q(e,r)}),P(a),P(n);var l=H(n,2),u=B(l);ro(u);var d=H(u,2);P(l),P(t),U(e=>d.disabled=e,[()=>!W(i).trim()]),Ui(`submit`,l,e=>{e.preventDefault(),c()}),uo(u,()=>W(i),e=>z(i,e)),q(e,t)},ce=e=>{var t=b4(),n=B(t),r=B(n);ro(r);var i=H(r,2),a=H(B(i));ro(a),P(i);var o=H(i,2),s=H(B(o));ro(s),P(o);var c=H(o,2),m=e=>{var t=h4();G(`click`,t,()=>{z(d,``),z(f,``),g()}),q(e,t)};Y(c,e=>{(W(d)||W(f))&&e(m)}),P(n);var h=H(n,2),y=B(h),b=V(y),x=H(y,2),C=H(x,2),T=H(C,2),E=e=>{var t=g4();G(`click`,t,S),q(e,t)},D=L(()=>f0());Y(T,e=>{W(D)&&e(E)}),P(h);var O=H(h,2),k=e=>{q(e,_4())},A=e=>{var t=y4(),n=H(B(t));ka(n,21,()=>W(l),e=>e.id,(e,t)=>{var n=v4(),r=B(n),i=V(r,!0),a=H(r),o=B(a),s=V(o,!0);P(a);var c=H(a),l=V(c,!0),u=H(c),d=V(u,!0),f=H(u),p=V(f,!0),m=H(f),h=V(m),g=V(H(m),!0);P(n),U(e=>{J(i,e),Ba(o,`--f:${j[W(t).aktion]??`#64748b`??``}`),J(s,W(t).aktion),J(l,W(t).geraet),J(d,W(t).konzern),J(p,W(t).anzahl??``),J(h,`${W(t).von??``}${W(t).von&&W(t).nach?` → `:``}${W(t).nach??``}`),J(g,W(t).person)},[()=>w(W(t).zeit)]),q(e,n)}),P(n),P(t),q(e,t)};Y(O,e=>{W(l).length===0?e(k):e(A,-1)}),P(t),U(()=>J(b,`${(W(l).length>=1e3?`Die neuesten 1000`:W(l).length)??``} Einträge${W(u)||W(d)||W(f)?` (gefiltert)`:``}`)),G(`input`,r,()=>{clearTimeout(p),p=setTimeout(g,200)}),uo(r,()=>W(u),e=>z(u,e)),G(`change`,a,g),uo(a,()=>W(d),e=>z(d,e)),G(`change`,s,g),uo(s,()=>W(f),e=>z(f,e)),G(`click`,x,_),G(`click`,C,v),q(e,t)},le=e=>{f2(e,{})},ue=e=>{O2(e,{})},de=e=>{L2(e,{})},fe=e=>{var t=x4(),n=B(t),r=H(B(n));ro(r),P(n);var i=H(n,2),a=H(B(i));ro(a),P(i);var o=H(i,2),s=H(B(o));ro(s),P(o);var c=H(o,2);P(t),U(()=>c.disabled=!W(T)||!W(E)||!W(D)),Ui(`submit`,t,e=>{e.preventDefault(),O()}),uo(r,()=>W(T),e=>z(T,e)),uo(a,()=>W(E),e=>z(E,e)),uo(s,()=>W(D),e=>z(D,e)),q(e,t)};Y(te,e=>{W(n)===`lagerplan`?e(ne):W(n)===`artikel`?e(re,1):W(n)===`nachbestellen`?e(ie,2):W(n)===`inventur`?e(ae,3):W(n)===`benutzer`?e(oe,4):W(n)===`konzerne`?e(se,5):W(n)===`verlauf`?e(ce,6):W(n)===`drucken`?e(le,7):W(n)===`daten`?e(ue,8):W(n)===`tablet`?e(de,9):W(n)===`pin`&&e(fe,10)});var pe=H(te,2),me=e=>{Ko(e,{titel:`Verlauf löschen`,onschliessen:()=>z(y,!1),fuss:e=>{var t=S4(),n=dn(t),r=H(n,2);U(()=>r.disabled=W(b)===`bis`&&!W(x)),G(`click`,n,()=>z(y,!1)),G(`click`,r,C),q(e,t)},children:(e,t)=>{var n=w4(),r=dn(n),i=B(r);let a;var o=H(i,2);let s;P(r);var c=H(r,2),l=e=>{var t=C4(),n=H(B(t));ro(n),P(t),uo(n,()=>W(x),e=>z(x,e)),q(e,t)};Y(c,e=>{W(b)===`bis`&&e(l)}),ye(2),U(()=>{a=Ra(i,1,``,null,a,{an:W(b)===`bis`}),s=Ra(o,1,``,null,s,{an:W(b)===`alles`})}),G(`click`,i,()=>z(b,`bis`)),G(`click`,o,()=>z(b,`alles`)),q(e,n)},$$slots:{fuss:!0,default:!0}})};Y(pe,e=>{W(y)&&e(me)}),q(e,ee),Ge()}Wi([`click`,`input`,`change`]);var D4=K(`<p class="fehler svelte-1phe6v1"> </p>`),O4=K(`<p class="leer svelte-1phe6v1">Dieses Fach ist leer.</p>`),k4=K(`<button class="zeile svelte-1phe6v1"><!> <span class="text svelte-1phe6v1"><b> </b> <small class="svelte-1phe6v1"> </small></span> <span class="anz svelte-1phe6v1"><b class="svelte-1phe6v1"> </b> Stück</span></button>`),A4=K(`<p class="grau svelte-1phe6v1"> </p> <div class="liste svelte-1phe6v1"></div>`,1),j4=K(`<div class="raster svelte-1phe6v1"><div><!></div> <!></div>`),M4=K(`<p>Lade …</p>`);function N4(e,t){We(t,!0);let n=R(Qt([])),r=R(null),i=R(``);bo(async()=>{try{await(async e=>{var t=m(e,2);z(n,t[0],!0),z(r,t[1],!0)})(await Promise.all([x0(`/api/faecher/${t.fachId}`),x0(`/api/regale`)]))}catch(e){z(i,e.message,!0)}});let a=L(()=>{if(!W(r))return null;for(let e of W(r).regale){let n=e.faecherliste.find(e=>e.id===t.fachId);if(n)return{regal:e,fach:n}}return null}),o=L(()=>W(a)?{regal_id:W(a).regal.id,ebene:W(a).fach.ebene,spalte:W(a).fach.spalte}:null),s=L(()=>W(r)&&W(o)?jv({raum:W(r).raum,regale:W(r).regale,elemente:W(r).elemente,ziel:W(o)}):null);{let c=L(()=>W(a)?`Regal ${W(a).regal.name} · Fach ${W(a).fach.ebene}${W(a).regal.faecher>1?` · Abschnitt ${W(a).fach.spalte}`:``}`:`Fach`);Ko(e,{get titel(){return W(c)},breit:!0,get onschliessen(){return t.onschliessen},children:(e,c)=>{var l=ra(),u=dn(l),d=e=>{var t=D4(),n=V(t,!0);U(()=>J(n,W(i))),q(e,t)},f=e=>{var i=j4(),a=B(i),c=B(a),l=e=>{q(e,O4())},u=e=>{var r=A4(),i=dn(r),a=V(i),o=H(i,2);ka(o,21,()=>W(n),e=>e.id,(e,n)=>{var r=k4(),i=B(r);Fo(i,{get artikel(){return W(n).artikel},groesse:40});var a=H(i,2),o=B(a),s=V(o,!0),c=V(H(o,2));P(a);var l=H(a,2),u=V(B(l),!0);ye(),P(l),P(r),U(()=>{Ba(r,`--farbe:${W(n).konzern.farbe??``}`),J(s,W(n).name),J(c,`${W(n).konzern.name??``}${W(n).artikel?.beschreibung?` · ${W(n).artikel.beschreibung}`:``}`),J(u,W(n).anzahl)}),G(`click`,r,()=>t.onoeffnen(W(n).id)),q(e,r)}),P(o),U(()=>J(a,`${W(n).length??``} ${W(n).length===1?`Gerät`:`Geräte`} in diesem Fach – zum Entnehmen oder Umlagern anklicken:`)),q(e,r)};Y(c,e=>{W(n).length===0?e(l):e(u,-1)}),P(a),z0(H(a,2),{get raum(){return W(r).raum},get regale(){return W(r).regale},get elemente(){return W(r).elemente},get ziel(){return W(o)},get weg(){return W(s)},hoehe:480}),P(i),q(e,i)},p=e=>{q(e,M4())};Y(u,e=>{W(i)?e(d):W(r)&&W(a)?e(f,1):e(p,-1)}),q(e,l)},$$slots:{default:!0}})}Ge()}Wi([`click`]);var P4=K(`<p>Dieser Code ist noch keinem Gerät zugeordnet. Bitte über die Suche nach dem Gerätenamen suchen
      oder jemanden mit PIN bitten, den Code zuzuordnen.</p>`),F4=K(`<button class="zeile svelte-1209ads"><!> <span class="text svelte-1209ads"><b> </b><small class="svelte-1209ads"> </small></span> <span class="los svelte-1209ads">zuordnen</span></button>`),I4=K(`<p>Zu welchem Gerät gehört dieser Code? Danach findet das Programm es beim Scannen sofort.</p> <input class="suche svelte-1209ads" placeholder="Gerät suchen, z. B. TM-T88 oder Scanner"/> <div class="liste svelte-1209ads"></div>`,1),L4=K(`<p class="code svelte-1209ads"> </p> <!>`,1);function R4(e,t){We(t,!0);let n=R(``),r=R(Qt([])),i;async function a(){!d0.token||W(n).trim().length<2?z(r,[],!0):z(r,await x0(`/api/admin/artikel?q=${encodeURIComponent(W(n))}&grenze=30`).catch(()=>[]),!0)}async function o(e){await S0(`/api/admin/artikel/${e.id}/code`,{method:`POST`,body:{code:t.code}})&&(v0(`Code ${t.code} gehört jetzt zu „${e.name}“. Beim nächsten Scan wird er sofort gefunden.`),b0(),t.onzugeordnet?.(e))}Ko(e,{titel:`Unbekannter Code`,get onschliessen(){return t.onschliessen},children:(e,s)=>{var c=L4(),l=dn(c),u=V(l,!0),d=H(l,2),f=e=>{q(e,P4())},p=e=>{var t=I4(),s=H(dn(t),2);ro(s),br(s,!0);var c=H(s,2);ka(c,21,()=>W(r),e=>e.id,(e,t)=>{var n=F4(),r=B(n);Fo(r,{get artikel(){return W(t)},groesse:36});var i=H(r,2),a=B(i),s=V(a,!0),c=V(H(a));P(i),ye(2),P(n),U(()=>{J(s,W(t).name),J(c,`${W(t).konzern.name??``} · ${W(t).bestand??``} im Lager${W(t).codes?` · hat schon Codes`:``}`)}),G(`click`,n,()=>o(W(t))),q(e,n)}),P(c),G(`input`,s,()=>{clearTimeout(i),i=setTimeout(a,200)}),uo(s,()=>W(n),e=>z(n,e)),q(e,t)};Y(d,e=>{d0.token?e(p,-1):e(f)}),U(()=>J(u,t.code)),q(e,c)},$$slots:{default:!0}}),Ge()}Wi([`input`,`click`]);var z4=K(`<div class="zeile svelte-8pa2gn"><span class="text svelte-8pa2gn"><b> </b> <small class="svelte-8pa2gn"> </small></span> <button class="knopf">Erledigen …</button></div>`),B4=K(`<section class="unterwegs svelte-8pa2gn"><h2 class="svelte-8pa2gn">Unterwegs <small class="svelte-8pa2gn">– mitgenommen, kommt evtl. zurück</small></h2> <div class="liste svelte-8pa2gn"></div></section>`),V4=K(`<button class="knopf">Abbrechen</button> <button class="knopf gruen">Übernehmen</button>`,1),H4=K(`<button> </button>`),U4=K(` <b> </b>.`,1),W4=K(`<p>Wie viele kommen zurück ins Lager? Der Rest gilt als verbaut.</p> <div class="wahl gross svelte-8pa2gn"></div> <p class="grau svelte-8pa2gn"><!> <!></p>`,1),G4=K(`<!> <!>`,1);function K4(e,t){We(t,!0);let n=R(Qt([])),r=R(null),i=R(0);async function a(){z(n,await x0(`/api/unterwegs`).catch(()=>[]),!0)}$n(()=>{g0.version,a()});function o(e){let[t,n]=e.split(` `),[,r,i]=t.split(`-`);return`${i}.${r}. ${n.slice(0,5)}`}function s(e){z(r,e,!0),z(i,Math.min(1,e.anzahl),!0)}async function c(){let e=W(r),t=await S0(`/api/unterwegs/${e.id}/zurueck`,{method:`POST`,body:{zurueck:W(i)}});if(!t)return;z(r,null),b0();let n=[];W(i)&&n.push(`${W(i)} zurück in ${e.fach}`),t.verbaut&&n.push(`${t.verbaut} verbaut`),v0(`${e.name}: ${n.join(`, `)}.`)}var l=G4(),u=dn(l),d=e=>{var t=B4(),r=H(B(t),2);ka(r,21,()=>W(n),e=>e.id,(e,t)=>{var n=z4(),r=B(n),i=B(r),a=V(i),c=V(H(i,2));P(r);var l=H(r,2);P(n),U(e=>{Ba(n,`--farbe:${W(t).konzern.farbe??``}`),J(a,`${W(t).anzahl??``} × ${W(t).name??``}`),J(c,`${W(t).konzern.name??``} · aus ${W(t).fach??``} · ${e??``}${W(t).person?` · ${W(t).person}`:``}`)},[()=>o(W(t).zeit)]),G(`click`,l,()=>s(W(t))),q(e,n)}),P(r),P(t),q(e,t)};Y(u,e=>{W(n).length&&e(d)});var f=H(u,2),p=e=>{{let t=e=>{var t=V4(),n=dn(t),i=H(n,2);G(`click`,n,()=>z(r,null)),G(`click`,i,c),q(e,t)},n=L(()=>`${W(r).anzahl} × ${W(r).name}`);Ko(e,{get titel(){return W(n)},onschliessen:()=>z(r,null),fuss:t,children:(e,t)=>{var n=W4(),a=H(dn(n),2);ka(a,21,()=>Array.from({length:W(r).anzahl+1},(e,t)=>t),xa,(e,t)=>{var n=H4();let a;var o=V(n,!0);U(()=>{a=Ra(n,1,`svelte-8pa2gn`,null,a,{an:W(i)===W(t)}),J(o,W(t)===0?`Keins`:W(t)===W(r).anzahl?`Alle ${W(t)}`:W(t))}),G(`click`,n,()=>z(i,W(t),!0)),q(e,n)}),P(a);var o=H(a,2),s=B(o),c=e=>{var t=U4(),n=dn(t),a=V(H(n),!0);ye(),U(()=>{J(n,`${W(i)??``} Stück kommen zurück in `),J(a,W(r).fach)}),q(e,t)};Y(s,e=>{W(i)&&e(c)});var l=H(s,2),u=e=>{var t=na();U(()=>J(t,`${W(r).anzahl-W(i)} Stück ${W(r).anzahl-W(i)===1?`wurde`:`wurden`} verbaut.`)),q(e,t)};Y(l,e=>{W(r).anzahl-W(i)&&e(u)}),P(o),q(e,n)},$$slots:{fuss:!0,default:!0}})}};Y(f,e=>{W(r)&&e(p)}),q(e,l),Ge()}Wi([`click`]);var q4=K(`<span class="angemeldet svelte-1n46o8q"><i class="svelte-1n46o8q"></i> </span>`),J4=K(`<div class="zahlen svelte-1n46o8q"><span><b class="svelte-1n46o8q"> </b> Geräte</span> <span><b class="svelte-1n46o8q"> </b> Regale</span></div>`),Y4=K(`<button class="knopf kopfknopf svelte-1n46o8q">Lagerplan & Verwaltung</button>`),X4=K(`<button class="knopf kopfknopf svelte-1n46o8q">Zur Suche</button>`),Z4=K(`<button class="knopf kopfknopf primaer svelte-1n46o8q">+ Gerät einlagern</button> <!> <button class="knopf kopfknopf svelte-1n46o8q">Abmelden</button>`,1),Q4=K(`<button class="knopf kopfknopf svelte-1n46o8q">Verwaltung</button>`),$4=ta(`<svg viewBox="0 0 24 24" class="svelte-1n46o8q"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path></svg>`),e3=ta(`<svg viewBox="0 0 24 24" class="svelte-1n46o8q"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"></path></svg>`),t3=K(`<div class="update svelte-1n46o8q" role="status"><span>Das Programm wurde aktualisiert.</span> <button class="knopf gelb">Jetzt neu laden</button></div>`),n3=K(`<div class="fehler svelte-1n46o8q" role="alert"><b>Das hat nicht geklappt.</b> <span> </span> <small class="svelte-1n46o8q">Details stehen im Programmordner in daten\\fehler.log.</small></div>`),r3=K(`<p class="leer svelte-1n46o8q"> </p>`),i3=K(`<p class="svelte-1n46o8q"> </p>`),a3=K(`<section class="gruppe svelte-1n46o8q"><h2 class="svelte-1n46o8q"><span class="punkt svelte-1n46o8q"></span> </h2> <div class="liste svelte-1n46o8q"></div></section>`),o3=K(`<div class="ergebniskopf svelte-1n46o8q"><!> <button class="knopf klein svelte-1n46o8q">Suche leeren</button></div> <!>`,1),s3=K(`<section class="neuanfang svelte-1n46o8q"><h2 class="svelte-1n46o8q">Willkommen – das Lager ist noch leer</h2> <p class="svelte-1n46o8q">Lager von einem anderen Rechner übernehmen? Dort unter <b>Verwaltung → Excel &amp; Backup → „Lagerpaket herunterladen“</b> eine Datei erzeugen und sie hier einspielen. Lagerplan, Bestand, Artikel, Benutzer und Fotos kommen dann mit –
            angemeldet wird sich danach mit den PINs aus dem Paket.</p> <label class="knopf haupt">Lagerpaket einspielen … <input type="file" accept=".lagerpaket,.zip" hidden=""/></label> <p class="grau klein svelte-1n46o8q">Oder neu anfangen: oben rechts auf „Verwaltung“, eine PIN festlegen und den Lagerplan anlegen.</p></section>`),c3=K(`<p class="grau svelte-1n46o8q"> </p>`),l3=K(`<button class="konzern svelte-1n46o8q"><span class="name svelte-1n46o8q"> </span> <span class="info svelte-1n46o8q"> </span></button>`),u3=K(`<!> <!> <h2 class="abschnitt svelte-1n46o8q">Nach Konzern stöbern</h2> <!> <div class="konzerne svelte-1n46o8q"></div>`,1),d3=K(`<p class="grau svelte-1n46o8q">Suche …</p>`),f3=K(`<!> <!> <!> <!>`,1),p3=K(`<button class="knopf">Abbrechen</button> <button> </button>`,1),m3=K(`<p class="frage svelte-1n46o8q"> </p>`),h3=K(`<button class="meldeknopf svelte-1n46o8q"> </button>`),g3=K(`<div role="status"><span> </span> <!></div>`),_3=K(`<header class="svelte-1n46o8q"><button class="marke svelte-1n46o8q" title="Zur Startseite"><span class="logo svelte-1n46o8q" aria-hidden="true"><svg viewBox="0 0 64 64" class="svelte-1n46o8q"><path d="M14 27.5 32 17l18 10.5V48H14z"></path><path d="M21 48V34h22v14M21 41h22"></path><path class="akz svelte-1n46o8q" d="M26 37.5h12"></path></svg></span> <span class="titel svelte-1n46o8q">Lager</span> <!></button> <div class="rechts svelte-1n46o8q"><!> <!> <button class="thema svelte-1n46o8q" aria-label="Hell/Dunkel umschalten"><!></button></div></header> <!> <main><!></main> <!> <!> <!> <!> <!> <!> <!>`,1);function v3(e,t){We(t,!0);let n=R(``),r=R(null),i=R(Qt([])),a=R(null),o=R(!1),s=R(``),c=R(`suche`),l=R(null),u=R(!1),d=R(!1),f=R(null),p=R(null);async function h(e){if(z(n,e,!0),z(s,``),!e.trim())z(r,null);else{z(o,!0);try{z(r,await x0(`/api/suche?q=${encodeURIComponent(e)}`),!0)}catch(e){z(r,null),z(s,e.message,!0)}finally{z(o,!1)}}}async function g(e){let t=e.currentTarget.files?.[0];if(e.currentTarget.value=``,t)try{let e=await fetch(`/api/einrichtung/paket`,{method:`POST`,body:await t.arrayBuffer()}),n=await e.json();if(!e.ok)throw Error(n.fehler||`Fehler ${e.status}`);v0(`Lager übernommen: ${n.regale} Regale, ${n.teile} Teile${n.fotos?`, ${n.fotos} Fotos`:``}.`),b0()}catch(e){v0(e.message,`fehler`)}}async function _(){try{await(async e=>{var t=m(e,2);z(i,t[0],!0),z(a,t[1],!0)})(await Promise.all([x0(`/api/konzerne`),x0(`/api/status`)]))}catch(e){z(s,e.message,!0)}}bo(_);let v=[],y=0,b=0;function x(e){let t=performance.now();if(e.key===`Enter`){let n=v.join(``),r=v.length>=4&&(t-y)/v.length<40&&t-b<120;if(v=[],!r)return;let i=document.activeElement;if(i?.closest?.(`[data-scan-ziel]`))return;e.preventDefault(),e.stopPropagation(),i&&`value`in i&&typeof i.value==`string`&&i.value.endsWith(n)&&(i.value=i.value.slice(0,-n.length),i.dispatchEvent(new Event(`input`,{bubbles:!0}))),S(n)}else e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t-b>80&&(v=[],y=t),v.push(e.key),b=t)}async function S(e){let t;try{t=await x0(`/api/code?c=${encodeURIComponent(e)}`)}catch(e){return v0(e.message,`fehler`)}if(z(l,null),t.typ===`fach`){z(f,t.fach_id,!0);return}if(t.typ===`unbekannt`){z(p,t.code,!0);return}let n=t.artikel.find(e=>e.bestand>0)??t.artikel[0];if(!n.bestand)return v0(`${n.name} (${n.konzern.name}) ist gerade nicht im Lager.`,`fehler`);let r=await x0(`/api/artikel/${n.id}`);r.faecher.length===1?z(l,r.faecher[0].geraet_id,!0):(z(c,`suche`),h(n.name),v0(`${n.name} liegt in ${r.faecher.length} Fächern.`))}function C(){let e=/fach=(\d+)/.exec(location.hash);e&&(z(f,Number(e[1]),!0),history.replaceState(null,``,location.pathname))}bo(C);let w=R(!1),T=null;$n(()=>{W(a)?.stand&&!T&&(T=W(a).stand)}),bo(()=>{let e=setInterval(async()=>{try{let e=await fetch(`/api/status`,{cache:`no-store`}).then(e=>e.json());T&&e.stand&&e.stand!==T&&z(w,!0)}catch{}},3e4);return()=>clearInterval(e)});let E=!0;$n(()=>{g0.version,E?E=!1:(_(),W(n).trim()&&h(W(n)))});async function D(e=`Abgemeldet.`){d0.token&&await S0(`/api/admin/abmelden`,{method:`POST`}),d0.token=null,d0.name=``,d0.rolle=``,z(c,`suche`),z(d,!1),v0(e)}let O;function k(){clearTimeout(O),d0.token&&(O=setTimeout(()=>D(`Automatisch abgemeldet (10 Minuten keine Eingabe).`),6e5))}$n(()=>{d0.token?k():(clearTimeout(O),W(c)===`verwaltung`&&z(c,`suche`))});function A(e){let t=p0.frage;p0.frage=null,t?.antwort(e)}var j=_3();Ui(`pointerdown`,tn,k),Ui(`keydown`,tn,k),Ui(`keydown`,tn,x,!0),Ui(`hashchange`,tn,C);var ee=dn(j),M=B(ee),te=H(B(M),4),ne=e=>{var t=q4(),n=H(B(t));P(t),U(()=>J(n,`${d0.name??``}${d0.rolle===`chef`?` · Chef`:``}`)),q(e,t)};Y(te,e=>{d0.token&&e(ne)}),P(M);var re=H(M,2),ie=B(re),ae=e=>{var t=J4(),n=B(t),r=V(B(n),!0);ye(),P(n);var i=H(n,2),o=V(B(i),!0);ye(),P(i),P(t),U(()=>{J(r,W(a).stueck),J(o,W(a).regale)}),q(e,t)};Y(ie,e=>{W(a)&&!d0.token&&e(ae)});var oe=H(ie,2),se=e=>{var t=Z4(),n=dn(t),r=H(n,2),i=e=>{var t=Y4();G(`click`,t,()=>z(c,`verwaltung`)),q(e,t)},a=e=>{var t=X4();G(`click`,t,()=>z(c,`suche`)),q(e,t)};Y(r,e=>{W(c)===`suche`?e(i):e(a,-1)});var o=H(r,2);G(`click`,n,()=>z(d,!0)),G(`click`,o,()=>D()),q(e,t)},ce=e=>{var t=Q4();G(`click`,t,()=>z(u,!0)),q(e,t)};Y(oe,e=>{d0.token?e(se):e(ce,-1)});var le=H(oe,2),ue=B(le),de=e=>{q(e,$4())},fe=e=>{q(e,e3())};Y(ue,e=>{p0.dunkel?e(de):e(fe,-1)}),P(le),P(re),P(ee);var pe=H(ee,2),me=e=>{var t=t3(),n=H(B(t),2);P(t),G(`click`,n,()=>location.reload()),q(e,t)};Y(pe,e=>{W(w)&&e(me)});var N=H(pe,2);let he;var ge=B(N),_e=e=>{E4(e,{})},ve=e=>{var t=f3(),c=dn(t);Do(c,{get wert(){return W(n)},onsuche:h});var u=H(c,2),d=e=>{var t=n3(),n=V(H(B(t),2),!0);ye(2),P(t),U(()=>J(n,W(s))),q(e,t)};Y(u,e=>{W(s)&&e(d)});var f=H(u,2),p=e=>{var t=o3(),i=dn(t),a=B(i),o=e=>{var t=r3(),r=V(t);U(()=>J(r,`Nichts gefunden für „${W(n)??``}“. Versuche ein kürzeres Wort, z. B. nur „Drucker“.`)),q(e,t)},s=e=>{var t=i3(),i=V(t);U(()=>J(i,`${W(r).anzahl??``} ${W(r).anzahl===1?`Lagerplatz`:`Lagerplätze`} für „${W(n)??``}“ – zum Anzeigen im Lager anklicken`)),q(e,t)};Y(a,e=>{W(r).anzahl===0?e(o):e(s,-1)});var c=H(a,2);P(i),ka(H(i,2),17,()=>W(r).gruppen,e=>e.konzern.id,(e,t)=>{var n=a3(),r=B(n),i=H(B(r),1,!0);P(r);var a=H(r,2);ka(a,21,()=>W(t).treffer,e=>e.id,(e,n)=>{Vo(e,{get treffer(){return W(n)},get farbe(){return W(t).konzern.farbe},onclick:()=>z(l,W(n).id,!0)})}),P(a),P(n),U(()=>{Ba(n,`--farbe: ${W(t).konzern.farbe??``}`),J(i,W(t).konzern.name)}),q(e,n)}),G(`click`,c,()=>h(``)),q(e,t)},m=e=>{var t=u3(),n=dn(t);K4(n,{});var r=H(n,2),o=e=>{var t=s3(),n=H(B(t),4),r=H(B(n));P(n),ye(2),P(t),G(`change`,r,g),q(e,t)};Y(r,e=>{W(a)?.neu&&e(o)});var s=H(r,4),c=e=>{var t=c3(),n=V(t);U(()=>J(n,`Noch keine Geräte erfasst.${d0.token?` Oben auf „+ Gerät einlagern“ klicken.`:``}`)),q(e,t)},l=L(()=>W(i).filter(e=>e.stueck>0).length===0);Y(s,e=>{W(l)&&e(c)});var u=H(s,2);ka(u,21,()=>W(i).filter(e=>e.stueck>0),e=>e.id,(e,t)=>{var n=l3(),r=B(n),i=V(r,!0),a=V(H(r,2));P(n),U(()=>{Ba(n,`--farbe: ${W(t).farbe??``}`),J(i,W(t).name),J(a,`${W(t).stueck??``} Geräte · ${W(t).eintraege??``} Lagerplätze`)}),G(`click`,n,()=>h(W(t).name)),q(e,n)}),P(u),q(e,t)};Y(f,e=>{W(r)?e(p):e(m,-1)});var _=H(f,2),v=e=>{q(e,d3())};Y(_,e=>{W(o)&&e(v)}),q(e,t)};Y(ge,e=>{W(c)===`verwaltung`&&d0.token?e(_e):e(ve,-1)}),P(N);var be=H(N,2),xe=e=>{var t=ra();fa(dn(t),()=>W(l),e=>{ey(e,{get gid(){return W(l)},onschliessen:()=>z(l,null)})}),q(e,t)};Y(be,e=>{W(l)&&e(xe)});var Se=H(be,2),Ce=e=>{var t=ra();fa(dn(t),()=>W(f),e=>{N4(e,{get fachId(){return W(f)},onschliessen:()=>z(f,null),onoeffnen:e=>{z(f,null),z(l,e,!0)}})}),q(e,t)};Y(Se,e=>{W(f)&&e(Ce)});var F=H(Se,2),we=e=>{R4(e,{get code(){return W(p)},onschliessen:()=>z(p,null),onzugeordnet:()=>{let e=W(p);z(p,null),S(e)}})};Y(F,e=>{W(p)&&e(we)});var Te=H(F,2),Ee=e=>{ay(e,{onschliessen:()=>z(u,!1)})};Y(Te,e=>{W(u)&&e(Ee)});var I=H(Te,2),De=e=>{Ko(e,{titel:`Gerät einlagern`,breit:!0,onschliessen:()=>z(d,!1),children:(e,t)=>{av(e,{onabbrechen:()=>z(d,!1)})},$$slots:{default:!0}})};Y(I,e=>{W(d)&&d0.token&&e(De)});var Oe=H(I,2),ke=e=>{Ko(e,{titel:`Bitte bestätigen`,onschliessen:()=>A(!1),fuss:e=>{var t=p3(),n=dn(t),r=H(n,2);br(r,!0);var i=V(r,!0);U(()=>{Ra(r,1,`knopf ${p0.frage.gefahr?`gefahr voll`:`haupt`}`),J(i,p0.frage.knopf)}),G(`click`,n,()=>A(!1)),G(`click`,r,()=>A(!0)),q(e,t)},children:(e,t)=>{var n=m3(),r=V(n,!0);U(()=>J(r,p0.frage.text)),q(e,n)},$$slots:{fuss:!0,default:!0}})};Y(Oe,e=>{p0.frage&&e(ke)});var Ae=H(Oe,2),je=e=>{var t=g3(),n=B(t),r=V(n,!0),i=H(n,2),a=e=>{var t=h3(),n=V(t,!0);U(()=>J(n,p0.meldung.knopf.text)),G(`click`,t,()=>{let e=p0.meldung.knopf;p0.meldung=null,e.aktion()}),q(e,t)};Y(i,e=>{p0.meldung.knopf&&e(a)}),P(t),U(()=>{Ra(t,1,`meldung ${p0.meldung.art??``}`,`svelte-1n46o8q`),J(r,p0.meldung.text)}),q(e,t)};Y(Ae,e=>{p0.meldung&&e(je)}),U(()=>{X(le,`title`,p0.dunkel?`Heller Modus`:`Dunkler Modus`),he=Ra(N,1,`svelte-1n46o8q`,null,he,{breit:W(c)===`verwaltung`})}),G(`click`,M,()=>{z(c,`suche`),h(``)}),G(`click`,le,()=>h0(p0.dunkel?`hell`:`dunkel`)),q(e,j),Ge()}Wi([`click`,`change`]),oa(v3,{target:document.getElementById(`app`)});