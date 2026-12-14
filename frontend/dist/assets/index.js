function Br(e,t){const r=Object.create(null),n=e.split(',')
for(let e=0;e<n.length;e++)r[n[e]]=!0
return t?e=>!!r[e.toLowerCase()]:e=>!!r[e]}!function(){var e=document.createElement('link').relList
if(!(e&&e.supports&&e.supports('modulepreload'))){for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t)
new MutationObserver(e=>{for(const t of e)if('childList'===t.type)for(const r of t.addedNodes)'LINK'===r.tagName&&'modulepreload'===r.rel&&n(r)}).observe(document,{childList:!0,subtree:!0})}function n(e){var t,r
e.ep||(e.ep=!0,r={},(t=e).integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),'use-credentials'===t.crossOrigin?r.credentials='include':'anonymous'===t.crossOrigin?r.credentials='omit':r.credentials='same-origin',fetch(e.href,r))}}()
const me={},ct=[],je=()=>{},Wi=()=>!1,Vi=/^on[^a-z]/,Zt=e=>Vi.test(e),Ur=e=>e.startsWith('onUpdate:'),Te=Object.assign,jr=(e,t)=>{t=e.indexOf(t);-1<t&&e.splice(t,1)},Ki=Object.prototype.hasOwnProperty,ge=(e,t)=>Ki.call(e,t),he=Array.isArray,ht=e=>'[object Map]'===er(e),jn=e=>'[object Set]'===er(e),de=e=>'function'==typeof e,Se=e=>'string'==typeof e,Nr=e=>'symbol'==typeof e,_e=e=>null!==e&&'object'==typeof e,Nn=e=>(_e(e)||de(e))&&de(e.then)&&de(e.catch),Fn=Object.prototype.toString,er=e=>Fn.call(e),$i=e=>er(e).slice(8,-1),Dn=e=>'[object Object]'===er(e),Fr=e=>Se(e)&&'NaN'!==e&&'-'!==e[0]&&''+parseInt(e,10)===e,Vt=Br(',key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted'),tr=t=>{const r=Object.create(null)
return e=>r[e]||(r[e]=t(e))},Qi=/-(\w)/g,yt=tr(e=>e.replace(Qi,(e,t)=>t?t.toUpperCase():'')),Yi=/\B([A-Z])/g,_t=tr(e=>e.replace(Yi,'-$1').toLowerCase()),zn=tr(e=>e.charAt(0).toUpperCase()+e.slice(1)),ur=tr(e=>e?'on'+zn(e):''),vt=(e,t)=>!Object.is(e,t),cr=(t,r)=>{for(let e=0;e<t.length;e++)t[e](r)},Yt=(e,t,r)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,value:r})},Gi=e=>{var t=parseFloat(e)
return isNaN(t)?e:t}
let on
const Er=()=>on=on||(typeof globalThis<'u'?globalThis:typeof self<'u'?self:typeof window<'u'?window:typeof global<'u'?global:{})
function Dr(t){if(he(t)){var r={}
for(let e=0;e<t.length;e++){var n=t[e],i=(Se(n)?eo:Dr)(n)
if(i)for(const o in i)r[o]=i[o]}return r}if(Se(t)||_e(t))return t}const Ji=/;(?![^(]*\))/g,Xi=/:([^]+)/,Zi=/\/\*[^]*?\*\//g
function eo(e){const t={}
return e.replace(Zi,'').split(Ji).forEach(e=>{e&&1<(e=e.split(Xi)).length&&(t[e[0].trim()]=e[1].trim())}),t}function It(t){let r=''
if(Se(t))r=t
else if(he(t))for(let e=0;e<t.length;e++){var n=It(t[e])
n&&(r+=n+' ')}else if(_e(t))for(const e in t)t[e]&&(r+=e+' ')
return r.trim()}const to='itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly',ro=Br(to)
function Hn(e){return!!e||''===e}const St=e=>Se(e)?e:null==e?'':he(e)||_e(e)&&(e.toString===Fn||!de(e.toString))?JSON.stringify(e,qn,2):String(e),qn=(e,t)=>t&&t.__v_isRef?qn(e,t.value):ht(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,r])=>(e[t+' =>']=r,e),{})}:jn(t)?{[`Set(${t.size})`]:[...t.values()]}:!_e(t)||he(t)||Dn(t)?t:String(t)
let Le
class no{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=Le,!e&&Le&&(this.index=(Le.scopes||(Le.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){var t=Le
try{return Le=this,e()}finally{Le=t}}}on(){Le=this}off(){Le=this.parent}stop(r){if(this._active){let e,t
for(e=0,t=this.effects.length;e<t;e++)this.effects[e].stop()
for(e=0,t=this.cleanups.length;e<t;e++)this.cleanups[e]()
if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].stop(!0)
this.detached||!this.parent||r||(r=this.parent.scopes.pop())&&r!==this&&((this.parent.scopes[this.index]=r).index=this.index),this.parent=void 0,this._active=!1}}}function io(e,t=Le){t&&t.active&&t.effects.push(e)}function oo(){return Le}const zr=e=>{e=new Set(e)
return e.w=0,e.n=0,e},Wn=e=>0<(e.w&et),Vn=e=>0<(e.n&et),so=({deps:t})=>{if(t.length)for(let e=0;e<t.length;e++)t[e].w|=et},lo=r=>{var n=r['deps']
if(n.length){let t=0
for(let e=0;e<n.length;e++){var i=n[e]
Wn(i)&&!Vn(i)?i.delete(r):n[t++]=i,i.w&=~et,i.n&=~et}n.length=t}},Sr=new WeakMap
let Ct=0,et=1
const Tr=30
let Be
const lt=Symbol(''),Cr=Symbol('')
class Hr{constructor(e,t=null,r){this.fn=e,this.scheduler=t,this.active=!0,this.deps=[],this.parent=void 0,io(this,r)}run(){if(!this.active)return this.fn()
let e=Be,t=Je
for(;e;){if(e===this)return
e=e.parent}try{return this.parent=Be,Be=this,Je=!0,et=1<<++Ct,(Ct<=Tr?so:sn)(this),this.fn()}finally{Ct<=Tr&&lo(this),et=1<<--Ct,Be=this.parent,Je=t,this.parent=void 0,this.deferStop&&this.stop()}}stop(){Be===this?this.deferStop=!0:this.active&&(sn(this),this.onStop&&this.onStop(),this.active=!1)}}function sn(t){var r=t['deps']
if(r.length){for(let e=0;e<r.length;e++)r[e].delete(t)
r.length=0}}let Je=!0
const Kn=[]
function wt(){Kn.push(Je),Je=!1}function Et(){var e=Kn.pop()
Je=void 0===e||e}function Pe(r,e,n){if(Je&&Be){let e=Sr.get(r),t=(e||Sr.set(r,e=new Map),e.get(n))
t||e.set(n,t=zr()),$n(t)}}function $n(e,t){let r=!1
Ct<=Tr?Vn(e)||(e.n|=et,r=!Wn(e)):r=!e.has(Be),r&&(e.add(Be),Be.deps.push(e))}function $e(e,t,n,i,r,o){var s=Sr.get(e)
if(s){let r=[]
if('clear'===t)r=[...s.values()]
else if('length'===n&&he(e)){const l=Number(i)
s.forEach((e,t)=>{('length'===t||t>=l)&&r.push(e)})}else switch(void 0!==n&&r.push(s.get(n)),t){case'add':he(e)?Fr(n)&&r.push(s.get('length')):(r.push(s.get(lt)),ht(e)&&r.push(s.get(Cr)))
break
case'delete':he(e)||(r.push(s.get(lt)),ht(e)&&r.push(s.get(Cr)))
break
case'set':ht(e)&&r.push(s.get(lt))}if(1===r.length)r[0]&&xr(r[0])
else{var a=[]
for(const u of r)u&&a.push(...u)
xr(zr(a))}}}function xr(e,t){e=he(e)?e:[...e]
for(const r of e)r.computed&&ln(r)
for(const n of e)n.computed||ln(n)}function ln(e,t){e===Be&&!e.allowRecurse||(e.scheduler?e.scheduler():e.run())}const ao=Br('__proto__,__v_isRef,__isVue'),Qn=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>'arguments'!==e&&'caller'!==e).map(e=>Symbol[e]).filter(Nr)),an=fo()
function fo(){const e={}
return['includes','indexOf','lastIndexOf'].forEach(n=>{e[n]=function(...e){var r=ve(this)
for(let e=0,t=this.length;e<t;e++)Pe(r,'get',e+'')
var t=r[n](...e)
return-1===t||!1===t?r[n](...e.map(ve)):t}}),['push','pop','shift','unshift','splice'].forEach(t=>{e[t]=function(...e){wt()
e=ve(this)[t].apply(this,e)
return Et(),e}}),e}function uo(e){var t=ve(this)
return Pe(t,'has',e),t.hasOwnProperty(e)}class Yn{constructor(e=!1,t=!1){this._isReadonly=e,this._shallow=t}get(e,t,r){var n=this._isReadonly,i=this._shallow
if('__v_isReactive'===t)return!n
if('__v_isReadonly'===t)return n
if('__v_isShallow'===t)return i
if('__v_raw'===t&&r===(n?i?To:Zn:i?Xn:Jn).get(e))return e
var o=he(e)
if(!n){if(o&&ge(an,t))return Reflect.get(an,t,r)
if('hasOwnProperty'===t)return uo}r=Reflect.get(e,t,r)
return(Nr(t)?Qn.has(t):ao(t))||(n||Pe(e,'get',t),i)?r:ke(r)?o&&Fr(t)?r:r.value:_e(r)?(n?ei:nr)(r):r}}class Gn extends Yn{constructor(e=!1){super(!1,e)}set(e,t,r,n){let i=e[t]
var o,s
return!(Rt(i)&&ke(i)&&!ke(r))&&(this._shallow||(Ar(r)||Rt(r)||(i=ve(i),r=ve(r)),he(e))||!ke(i)||ke(r)?(o=he(e)&&Fr(t)?Number(t)<e.length:ge(e,t),s=Reflect.set(e,t,r,n),e===ve(n)&&(o?vt(r,i)&&$e(e,'set',t,r):$e(e,'add',t,r)),s):(i.value=r,!0))}deleteProperty(e,t){var r=ge(e,t),n=(e[t],Reflect.deleteProperty(e,t))
return n&&r&&$e(e,'delete',t,void 0),n}has(e,t){var r=Reflect.has(e,t)
return Nr(t)&&Qn.has(t)||Pe(e,'has',t),r}ownKeys(e){return Pe(e,'iterate',he(e)?'length':lt),Reflect.ownKeys(e)}}class co extends Yn{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const ho=new Gn,po=new co,go=new Gn(!0),qr=e=>e,rr=e=>Reflect.getPrototypeOf(e)
function Nt(e,t,r=!1,n=!1){var i=ve(e=e.__v_raw),o=ve(t),s=(r||(vt(t,o)&&Pe(i,'get',t),Pe(i,'get',o)),rr(i))['has'],n=n?qr:r?$r:Kr
return s.call(i,t)?n(e.get(t)):s.call(i,o)?n(e.get(o)):void(e!==i&&e.get(t))}function Ft(e,t=!1){var r=this.__v_raw,n=ve(r),i=ve(e)
return t||(vt(e,i)&&Pe(n,'has',e),Pe(n,'has',i)),e===i?r.has(e):r.has(e)||r.has(i)}function Dt(e,t=!1){return e=e.__v_raw,t||Pe(ve(e),'iterate',lt),Reflect.get(e,'size',e)}function fn(e){e=ve(e)
var t=ve(this)
return rr(t).has.call(t,e)||(t.add(e),$e(t,'add',e,e)),this}function un(e,t){t=ve(t)
var r=ve(this),{has:n,get:i}=rr(r)
let o=n.call(r,e)
o||(e=ve(e),o=n.call(r,e))
n=i.call(r,e)
return r.set(e,t),o?vt(t,n)&&$e(r,'set',e,t):$e(r,'add',e,t),this}function cn(e){var t=ve(this),{has:r,get:n}=rr(t)
let i=r.call(t,e)
i||(e=ve(e),i=r.call(t,e)),n&&n.call(t,e)
r=t.delete(e)
return i&&$e(t,'delete',e,void 0),r}function hn(){var e=ve(this),t=0!==e.size,r=e.clear()
return t&&$e(e,'clear',void 0,void 0),r}function zt(s,a){return function(r,n){const i=this,e=i.__v_raw,t=ve(e),o=a?qr:s?$r:Kr
return s||Pe(t,'iterate',lt),e.forEach((e,t)=>r.call(n,o(e),o(t),i))}}function Ht(l,u,c){return function(...e){const t=this.__v_raw,r=ve(t),n=ht(r),i='entries'===l||l===Symbol.iterator&&n,o='keys'===l&&n,s=t[l](...e),a=c?qr:u?$r:Kr
return u||Pe(r,'iterate',o?Cr:lt),{next(){var{value:e,done:t}=s.next()
return t?{value:e,done:t}:{value:i?[a(e[0]),a(e[1])]:a(e),done:t}},[Symbol.iterator](){return this}}}}function Ye(e){return function(){return'delete'!==e&&this}}function yo(){const t={get(e){return Nt(this,e)},get size(){return Dt(this)},has:Ft,add:fn,set:un,delete:cn,clear:hn,forEach:zt(!1,!1)},r={get(e){return Nt(this,e,!1,!0)},get size(){return Dt(this)},has:Ft,add:fn,set:un,delete:cn,clear:hn,forEach:zt(!1,!0)},n={get(e){return Nt(this,e,!0)},get size(){return Dt(this,!0)},has(e){return Ft.call(this,e,!0)},add:Ye('add'),set:Ye('set'),delete:Ye('delete'),clear:Ye('clear'),forEach:zt(!0,!1)},i={get(e){return Nt(this,e,!0,!0)},get size(){return Dt(this,!0)},has(e){return Ft.call(this,e,!0)},add:Ye('add'),set:Ye('set'),delete:Ye('delete'),clear:Ye('clear'),forEach:zt(!0,!0)}
return['keys','values','entries',Symbol.iterator].forEach(e=>{t[e]=Ht(e,!1,!1),n[e]=Ht(e,!0,!1),r[e]=Ht(e,!1,!0),i[e]=Ht(e,!0,!0)}),[t,n,r,i]}const[vo,bo,mo,_o]=yo()
function Wr(n,e){const i=e?n?_o:mo:n?bo:vo
return(e,t,r)=>'__v_isReactive'===t?!n:'__v_isReadonly'===t?n:'__v_raw'===t?e:Reflect.get(ge(i,t)&&t in e?i:e,t,r)}const wo={get:Wr(!1,!1)},Eo={get:Wr(!1,!0)},So={get:Wr(!0,!1)},Jn=new WeakMap,Xn=new WeakMap,Zn=new WeakMap,To=new WeakMap
function Co(e){switch(e){case'Object':case'Array':return 1
case'Map':case'Set':case'WeakMap':case'WeakSet':return 2
default:return 0}}function xo(e){return e.__v_skip||!Object.isExtensible(e)?0:Co($i(e))}function nr(e){return Rt(e)?e:Vr(e,!1,ho,wo,Jn)}function Ao(e){return Vr(e,!1,go,Eo,Xn)}function ei(e){return Vr(e,!0,po,So,Zn)}function Vr(e,t,r,n,i){return _e(e)&&(!e.__v_raw||t&&e.__v_isReactive)?i.get(e)||(0===(t=xo(e))?e:(t=new Proxy(e,2===t?n:r),i.set(e,t),t)):e}function dt(e){return Rt(e)?dt(e.__v_raw):!(!e||!e.__v_isReactive)}function Rt(e){return!(!e||!e.__v_isReadonly)}function Ar(e){return!(!e||!e.__v_isShallow)}function ti(e){return dt(e)||Rt(e)}function ve(e){var t=e&&e.__v_raw
return t?ve(t):e}function ri(e){return Yt(e,'__v_skip',!0),e}const Kr=e=>_e(e)?nr(e):e,$r=e=>_e(e)?ei(e):e
function ko(e){Je&&Be&&$n((e=ve(e)).dep||(e.dep=zr()))}function Io(e,t){e=(e=ve(e)).dep
e&&xr(e)}function ke(e){return!(!e||!0!==e.__v_isRef)}function Ro(e){return ke(e)?e.value:e}const Po={get:(e,t,r)=>Ro(Reflect.get(e,t,r)),set:(e,t,r,n)=>{var i=e[t]
return ke(i)&&!ke(r)?(i.value=r,!0):Reflect.set(e,t,r,n)}}
function ni(e){return dt(e)?e:new Proxy(e,Po)}class Oo{constructor(e,t,r,n){this._setter=t,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this._dirty=!0,this.effect=new Hr(e,()=>{this._dirty||(this._dirty=!0,Io(this))}),(this.effect.computed=this).effect.active=this._cacheable=!n,this.__v_isReadonly=r}get value(){var e=ve(this)
return ko(e),!e._dirty&&e._cacheable||(e._dirty=!1,e._value=e.effect.run()),e._value}set value(e){this._setter(e)}}function Mo(e,t,r=!1){let n,i
var o=de(e)
return i=o?(n=e,je):(n=e.get,e.set),new Oo(n,i,o||!i,r)}function Xe(e,t,r,n){let i
try{i=n?e(...n):e()}catch(e){ir(e,t,r)}return i}function Ne(t,r,n,i){var e
if(de(t))return(e=Xe(t,r,n,i))&&Nn(e)&&e.catch(e=>{ir(e,r,n)}),e
var o=[]
for(let e=0;e<t.length;e++)o.push(Ne(t[e],r,n,i))
return o}function ir(t,r,n,e=!0){var i=r?r.vnode:null
if(r){let e=r.parent
for(var o=r.proxy,s=n;e;){var a=e.ec
if(a)for(let e=0;e<a.length;e++)if(!1===a[e](t,o,s))return
e=e.parent}r=r.appContext.config.errorHandler
if(r)return void Xe(r,null,10,[t,o,s])}Lo(t,n,i,e)}function Lo(e,t,r,n=0){console.error(e)}let Pt=!1,kr=!1
const Ce=[]
let We=0
const pt=[]
let Ke=null,ot=0
const ii=Promise.resolve()
let Qr=null
function Bo(e){var t=Qr||ii
return e?t.then(this?e.bind(this):e):t}function Uo(e){let t=We+1,r=Ce.length
for(;t<r;){var n=t+r>>>1
Ot(Ce[n])<e?t=1+n:r=n}return t}function Yr(e){Ce.length&&Ce.includes(e,Pt&&e.allowRecurse?We+1:We)||(null==e.id?Ce.push(e):Ce.splice(Uo(e.id),0,e),oi())}function oi(){Pt||kr||(kr=!0,Qr=ii.then(li))}function jo(e){e=Ce.indexOf(e)
e>We&&Ce.splice(e,1)}function No(e){he(e)?pt.push(...e):Ke&&Ke.includes(e,e.allowRecurse?ot+1:ot)||pt.push(e),oi()}function dn(e,t=Pt?We+1:0){for(;t<Ce.length;t++){var r=Ce[t]
r&&r.pre&&(Ce.splice(t,1),t--,r())}}function si(e){if(pt.length){var t=[...new Set(pt)]
if(pt.length=0,Ke)Ke.push(...t)
else{for((Ke=t).sort((e,t)=>Ot(e)-Ot(t)),ot=0;ot<Ke.length;ot++)Ke[ot]()
Ke=null,ot=0}}}const Ot=e=>null==e.id?1/0:e.id,Fo=(e,t)=>{var r=Ot(e)-Ot(t)
if(0==r){if(e.pre&&!t.pre)return-1
if(t.pre&&!e.pre)return 1}return r}
function li(e){kr=!1,Pt=!0,Ce.sort(Fo)
je
try{for(We=0;We<Ce.length;We++){var t=Ce[We]
t&&!1!==t.active&&Xe(t,null,14)}}finally{We=0,Ce.length=0,si(),Pt=!1,Qr=null,(Ce.length||pt.length)&&li()}}function Do(n,i,...o){if(!n.isUnmounted){var s=n.vnode.props||me
let e=o
var a=i.startsWith('update:'),l=a&&i.slice(7)
l&&l in s&&({number:l,trim:u}=s[`${'modelValue'===l?'model':l}Modifiers`]||me,u&&(e=o.map(e=>Se(e)?e.trim():e)),l)&&(e=o.map(Gi))
let t,r=s[t=ur(i)]||s[t=ur(yt(i))];(r=!r&&a?s[t=ur(_t(i))]:r)&&Ne(r,n,6,e)
var u=s[t+'Once']
if(u){if(n.emitted){if(n.emitted[t])return}else n.emitted={}
n.emitted[t]=!0,Ne(u,n,6,e)}}}function ai(e,t,r=!1){var n=t.emitsCache,i=n.get(e)
if(void 0!==i)return i
var o,i=e.emits
let s={},a=!1
return de(e)||(o=e=>{e=ai(e,t,!0)
e&&(a=!0,Te(s,e))},!r&&t.mixins.length&&t.mixins.forEach(o),e.extends&&o(e.extends),e.mixins&&e.mixins.forEach(o)),i||a?(he(i)?i.forEach(e=>s[e]=null):Te(s,i),_e(e)&&n.set(e,s),s):(_e(e)&&n.set(e,null),null)}function or(e,t){return!(!e||!Zt(t))&&(t=t.slice(2).replace(/Once$/,''),ge(e,t[0].toLowerCase()+t.slice(1))||ge(e,_t(t))||ge(e,t))}let Ve=null,sr=null
function Gt(e){var t=Ve
return Ve=e,sr=e&&e.type.__scopeId||null,t}function zo(e){sr=e}function Ho(){sr=null}function qo(n,i=Ve,e){if(!i||n._n)return n
const o=(...e)=>{o._d&&Sn(-1)
var t=Gt(i)
let r
try{r=n(...e)}finally{Gt(t),o._d&&Sn(1)}return r}
return o._n=!0,o._c=!0,o._d=!0,o}function hr(t){var{type:e,vnode:r,proxy:n,withProxy:i,props:o,propsOptions:[s],slots:a,attrs:l,emit:u,render:c,renderCache:h,data:f,setupState:p,ctx:d,inheritAttrs:g}=t
let y,v
var m,b,w=Gt(t)
try{v=4&r.shapeFlag?(m=i||n,y=qe(c.call(m,m,h,o,p,f,d)),l):(b=e,y=qe(1<b.length?b(o,{attrs:l,slots:a,emit:u}):b(o,null)),e.props?l:Wo(l))}catch(e){kt.length=0,ir(e,t,1),y=Ze(Mt)}let _=y
return v&&!1!==g&&(i=Object.keys(v),n=_['shapeFlag'],i.length)&&7&n&&(s&&i.some(Ur)&&(v=Vo(v,s)),_=bt(_,v)),r.dirs&&((_=bt(_)).dirs=_.dirs?_.dirs.concat(r.dirs):r.dirs),r.transition&&(_.transition=r.transition),y=_,Gt(w),y}const Wo=e=>{let t
for(const r in e)'class'!==r&&'style'!==r&&!Zt(r)||((t=t||{})[r]=e[r])
return t},Vo=(e,t)=>{var r={}
for(const n in e)Ur(n)&&n.slice(9)in t||(r[n]=e[n])
return r}
function Ko(e,t,r){var{props:n,children:e,component:i}=e,{props:o,children:s,patchFlag:a}=t,l=i.emitsOptions
if(t.dirs||t.transition)return!0
if(!(r&&0<=a))return!(!e&&!s||s&&s.$stable)||n!==o&&(n?!o||pn(n,o,l):!!o)
if(1024&a)return!0
if(16&a)return n?pn(n,o,l):!!o
if(8&a){var u=t.dynamicProps
for(let e=0;e<u.length;e++){var c=u[e]
if(o[c]!==n[c]&&!or(l,c))return!0}}return!1}function pn(t,r,n){var i=Object.keys(r)
if(i.length!==Object.keys(t).length)return!0
for(let e=0;e<i.length;e++){var o=i[e]
if(r[o]!==t[o]&&!or(n,o))return!0}return!1}function $o({vnode:e,parent:t},r){for(;t&&t.subTree===e;)(e=t.vnode).el=r,t=t.parent}const Qo=e=>e.__isSuspense
function Yo(e,t){t&&t.pendingBranch?he(e)?t.effects.push(...e):t.effects.push(e):No(e)}const qt={}
function dr(e,t,r){return fi(e,t,r)}function fi(e,t,{immediate:r,deep:n,flush:i}=me){const o=oo()===(null==(f=xe)?void 0:f.scope)?xe:null
let s,a=!1,l=!1
if(ke(e)?(s=()=>e.value,a=Ar(e)):dt(e)?(s=()=>e,n=!0):s=he(e)?(l=!0,a=e.some(e=>dt(e)||Ar(e)),()=>e.map(e=>ke(e)?e.value:dt(e)?ut(e):de(e)?Xe(e,o,2):void 0)):de(e)?t?()=>Xe(e,o,2):()=>{if(!o||!o.isUnmounted)return u&&u(),Ne(e,o,3,[c])}:je,t&&n){const v=s
s=()=>ut(v())}let u,c=e=>{u=y.onStop=()=>{Xe(e,o,4)}},h
if(Bt){if(c=je,t?r&&Ne(t,o,3,[s(),l?[]:void 0,c]):s(),'sync'!==i)return je
var f=Vs()
h=f.__watcherHandles||(f.__watcherHandles=[])}let p=l?new Array(e.length).fill(qt):qt
const d=()=>{var e
y.active&&(t?(e=y.run(),(n||a||(l?e.some((e,t)=>vt(e,p[t])):vt(e,p)))&&(u&&u(),Ne(t,o,3,[e,p===qt?void 0:l&&p[0]===qt?[]:p,c]),p=e)):y.run())}
d.allowRecurse=!!t
let g
g='sync'===i?d:'post'===i?()=>Re(d,o&&o.suspense):(d.pre=!0,o&&(d.id=o.uid),()=>Yr(d))
const y=new Hr(s,g)
t?r?d():p=y.run():'post'===i?Re(y.run.bind(y),o&&o.suspense):y.run()
f=()=>{y.stop(),o&&o.scope&&jr(o.scope.effects,y)}
return h&&h.push(f),f}function Go(e,t,r){const n=this.proxy,i=Se(e)?e.includes('.')?ui(n,e):()=>n[e]:e.bind(n,n)
let o
de(t)?o=t:(o=t.handler,r=t)
t=xe,mt(this),r=fi(i,o.bind(n),r)
return t?mt(t):at(),r}function ui(e,t){const r=t.split('.')
return()=>{let t=e
for(let e=0;e<r.length&&t;e++)t=t[r[e]]
return t}}function ut(t,r){if(_e(t)&&!t.__v_skip&&!(r=r||new Set).has(t))if(r.add(t),ke(t))ut(t.value,r)
else if(he(t))for(let e=0;e<t.length;e++)ut(t[e],r)
else if(jn(t)||ht(t))t.forEach(e=>{ut(e,r)})
else if(Dn(t))for(const e in t)ut(t[e],r)
return t}function nt(t,r,n,i){var o=t.dirs,s=r&&r.dirs
for(let e=0;e<o.length;e++){var a=o[e],l=(s&&(a.oldValue=s[e].value),a.dir[i])
l&&(wt(),Ne(l,n,8,[t.el,a,t,r]),Et())}}function ci(e,t){return de(e)?Te({name:e.name},t,{setup:e}):e}const Kt=e=>!!e.type.__asyncLoader,hi=e=>e.type.__isKeepAlive
function Jo(e,t){di(e,'a',t)}function Xo(e,t){di(e,'da',t)}function di(t,r,n=xe){var i=t.__wdc||(t.__wdc=()=>{let e=n
for(;e;){if(e.isDeactivated)return
e=e.parent}return t()})
if(lr(r,i,n),n){let e=n.parent
for(;e&&e.parent;)hi(e.parent.vnode)&&Zo(i,r,n,e),e=e.parent}}function Zo(e,t,r,n){const i=lr(t,e,n,!0)
gi(()=>{jr(n[t],i)},r)}function lr(t,r,n=xe,e=!1){var i,o
if(n)return i=n[t]||(n[t]=[]),o=r.__weh||(r.__weh=(...e)=>{if(!n.isUnmounted)return wt(),mt(n),e=Ne(r,n,t,e),at(),Et(),e}),e?i.unshift(o):i.push(o),o}const Qe=r=>(t,e=xe)=>(!Bt||'sp'===r)&&lr(r,(...e)=>t(...e),e),es=Qe('bm'),pi=Qe('m'),ts=Qe('bu'),rs=Qe('u'),ns=Qe('bum'),gi=Qe('um'),is=Qe('sp'),os=Qe('rtg'),ss=Qe('rtc')
function ls(e,t=xe){lr('ec',e,t)}const as=Symbol.for('v-ndc'),Ir=e=>e?Ai(e)?en(e)||e.proxy:Ir(e.parent):null,At=Te(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ir(e.parent),$root:e=>Ir(e.root),$emit:e=>e.emit,$options:e=>Gr(e),$forceUpdate:e=>e.f||(e.f=()=>Yr(e.update)),$nextTick:e=>e.n||(e.n=Bo.bind(e.proxy)),$watch:e=>Go.bind(e)}),pr=(e,t)=>e!==me&&!e.__isScriptSetup&&ge(e,t),fs={get({_:e},t){var{ctx:r,setupState:n,data:i,props:o,accessCache:s,type:a,appContext:l}=e
if('$'!==t[0]){var u=s[t]
if(void 0!==u)switch(u){case 1:return n[t]
case 2:return i[t]
case 4:return r[t]
case 3:return o[t]}else{if(pr(n,t))return s[t]=1,n[t]
if(i!==me&&ge(i,t))return s[t]=2,i[t]
if((u=e.propsOptions[0])&&ge(u,t))return s[t]=3,o[t]
if(r!==me&&ge(r,t))return s[t]=4,r[t]
Rr&&(s[t]=0)}}u=At[t]
let c,h
return u?('$attrs'===t&&Pe(e,'get',t),u(e)):(c=(c=a.__cssModules)&&c[t])||(r!==me&&ge(r,t)?(s[t]=4,r[t]):(h=l.config.globalProperties,ge(h,t)?h[t]:void 0))},set({_:e},t,r){var{data:n,setupState:i,ctx:o}=e
return pr(i,t)?(i[t]=r,!0):n!==me&&ge(n,t)?(n[t]=r,!0):!(ge(e.props,t)||'$'===t[0]&&t.slice(1)in e||(o[t]=r,0))},has({_:{data:e,setupState:t,accessCache:r,ctx:n,appContext:i,propsOptions:o}},s){return!!r[s]||e!==me&&ge(e,s)||pr(t,s)||(r=o[0])&&ge(r,s)||ge(n,s)||ge(At,s)||ge(i.config.globalProperties,s)},defineProperty(e,t,r){return null!=r.get?e._.accessCache[t]=0:ge(r,'value')&&this.set(e,t,r.value,null),Reflect.defineProperty(e,t,r)}}
function gn(e){return he(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}let Rr=!0
function us(e){const t=Gr(e),r=e.proxy,n=e.ctx
Rr=!1,t.beforeCreate&&yn(t.beforeCreate,e,'bc')
var{data:i,computed:o,methods:s,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:f,beforeUpdate:p,updated:d,activated:g,deactivated:y,beforeUnmount:v,unmounted:m,render:b,renderTracked:w,renderTriggered:L,errorCaptured:j,serverPrefetch:U,expose:_,inheritAttrs:k,components:S,directives:E}=t
if(u&&cs(u,n,null),s)for(const x in s){var C=s[x]
de(C)&&(n[x]=C.bind(r))}if(i&&(u=i.call(r,r),_e(u))&&(e.data=nr(u)),Rr=!0,o)for(const A in o){const I=o[A],P=de(I)?I.bind(r,r):de(I.get)?I.get.bind(r,r):je,O=!de(I)&&de(I.set)?I.set.bind(r):je,R=qs({get:P,set:O})
Object.defineProperty(n,A,{enumerable:!0,configurable:!0,get:()=>R.value,set:e=>R.value=e})}if(a)for(const M in a)yi(a[M],n,r,M)
if(l){const N=de(l)?l.call(r):l
Reflect.ownKeys(N).forEach(e=>{vs(e,N[e])})}function T(t,e){he(e)?e.forEach(e=>t(e.bind(r))):e&&t(e.bind(r))}if(c&&yn(c,e,'c'),T(es,h),T(pi,f),T(ts,p),T(rs,d),T(Jo,g),T(Xo,y),T(ls,j),T(ss,w),T(os,L),T(ns,v),T(gi,m),T(is,U),he(_))if(_.length){const B=e.exposed||(e.exposed={})
_.forEach(t=>{Object.defineProperty(B,t,{get:()=>r[t],set:e=>r[t]=e})})}else e.exposed||(e.exposed={})
b&&e.render===je&&(e.render=b),null!=k&&(e.inheritAttrs=k),S&&(e.components=S),E&&(e.directives=E)}function cs(e,r,t=je){for(const i in e=he(e)?Pr(e):e){var n=e[i]
let t
ke(t=_e(n)?'default'in n?$t(n.from||i,n.default,!0):$t(n.from||i):$t(n))?Object.defineProperty(r,i,{enumerable:!0,configurable:!0,get:()=>t.value,set:e=>t.value=e}):r[i]=t}}function yn(e,t,r){Ne(he(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,r)}function yi(e,t,r,n){var i,o=n.includes('.')?ui(r,n):()=>r[n]
Se(e)?(i=t[e],de(i)&&dr(o,i)):de(e)?dr(o,e.bind(r)):_e(e)&&(he(e)?e.forEach(e=>yi(e,t,r,n)):(i=de(e.handler)?e.handler.bind(r):t[e.handler],de(i)&&dr(o,i,e)))}function Gr(e){const t=e.type,{mixins:r,extends:n}=t,{mixins:i,optionsCache:o,config:{optionMergeStrategies:s}}=e.appContext,a=o.get(t)
let l
return a?l=a:i.length||r||n?(l={},i.length&&i.forEach(e=>Jt(l,e,s,!0)),Jt(l,t,s)):l=t,_e(t)&&o.set(t,l),l}function Jt(t,e,r,n=!1){var i,{mixins:o,extends:s}=e
s&&Jt(t,s,r,!0),o&&o.forEach(e=>Jt(t,e,r,!0))
for(const a in e)n&&'expose'===a||(i=hs[a]||r&&r[a],t[a]=i?i(t[a],e[a]):e[a])
return t}const hs={data:vn,props:bn,emits:bn,methods:xt,computed:xt,beforeCreate:Ae,created:Ae,beforeMount:Ae,mounted:Ae,beforeUpdate:Ae,updated:Ae,beforeDestroy:Ae,beforeUnmount:Ae,destroyed:Ae,unmounted:Ae,activated:Ae,deactivated:Ae,errorCaptured:Ae,serverPrefetch:Ae,components:xt,directives:xt,watch:ps,provide:vn,inject:ds}
function vn(e,t){return t?e?function(){return Te(de(e)?e.call(this,this):e,de(t)?t.call(this,this):t)}:t:e}function ds(e,t){return xt(Pr(e),Pr(t))}function Pr(t){if(he(t)){var r={}
for(let e=0;e<t.length;e++)r[t[e]]=t[e]
return r}return t}function Ae(e,t){return e?[...new Set([].concat(e,t))]:t}function xt(e,t){return e?Te(Object.create(null),e,t):t}function bn(e,t){return e?he(e)&&he(t)?[...new Set([...e,...t])]:Te(Object.create(null),gn(e),gn(t??{})):t}function ps(e,t){if(!e)return t
if(!t)return e
var r=Te(Object.create(null),e)
for(const n in t)r[n]=Ae(e[n],t[n])
return r}function vi(){return{app:null,config:{isNativeTag:Wi,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let gs=0
function ys(u,c){return function(i,o=null){de(i)||(i=Te({},i)),null==o||_e(o)||(o=null)
const s=vi(),r=new WeakSet
let a=!1
const l=s.app={_uid:gs++,_component:i,_props:o,_container:null,_context:s,_instance:null,version:Ks,get config(){return s.config},set config(e){},use(e,...t){return r.has(e)||(e&&de(e.install)?(r.add(e),e.install(l,...t)):de(e)&&(r.add(e),e(l,...t))),l},mixin(e){return s.mixins.includes(e)||s.mixins.push(e),l},component(e,t){return t?(s.components[e]=t,l):s.components[e]},directive(e,t){return t?(s.directives[e]=t,l):s.directives[e]},mount(e,t,r){var n
if(!a)return(n=Ze(i,o)).appContext=s,t&&c?c(n,e):u(n,e,r),a=!0,(l._container=e).__vue_app__=l,en(n.component)||n.component.proxy},unmount(){a&&(u(null,l._container),delete l._container.__vue_app__)},provide(e,t){return s.provides[e]=t,l},runWithContext(e){Xt=l
try{return e()}finally{Xt=null}}}
return l}}let Xt=null
function vs(t,r){if(xe){let e=xe.provides
var n=xe.parent&&xe.parent.provides;(e=n===e?xe.provides=Object.create(n):e)[t]=r}}function $t(e,t,r=!1){var n,i=xe||Ve
if(i||Xt)return(n=i?null==i.parent?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:Xt._context.provides)&&e in n?n[e]:1<arguments.length?r&&de(t)?t.call(i&&i.proxy):t:void 0}function bs(e,t,r,n=!1){var i={},o={}
Yt(o,fr,1),e.propsDefaults=Object.create(null),bi(e,t,i,o)
for(const s in e.propsOptions[0])s in i||(i[s]=void 0)
r?e.props=n?i:Ao(i):e.type.props?e.props=i:e.props=o,e.attrs=o}function ms(t,r,n,e){var{props:i,attrs:o,vnode:{patchFlag:s}}=t,a=ve(i),[l]=t.propsOptions
let u=!1
if(!(e||0<s)||16&s){bi(t,r,i,o)&&(u=!0)
let e
for(const p in a)r&&(ge(r,p)||(e=_t(p))!==p&&ge(r,e))||(l?!n||void 0===n[p]&&void 0===n[e]||(i[p]=Or(l,a,p,void 0,t,!0)):delete i[p])
if(o!==a)for(const d in o)r&&ge(r,d)||(delete o[d],u=!0)}else if(8&s){var c=t.vnode.dynamicProps
for(let e=0;e<c.length;e++){var h,f=c[e]
or(t.emitsOptions,f)||(h=r[f],!l||ge(o,f)?h!==o[f]&&(o[f]=h,u=!0):i[f=yt(f)]=Or(l,a,f,h,t,!1))}}u&&$e(t,'set','$attrs')}function bi(t,r,n,i){var[o,s]=t.propsOptions
let a=!1,l
if(r)for(var u in r)if(!Vt(u)){var c=r[u]
let e
o&&ge(o,e=yt(u))?s&&s.includes(e)?(l=l||{})[e]=c:n[e]=c:or(t.emitsOptions,u)||u in i&&c===i[u]||(i[u]=c,a=!0)}if(s){var h=ve(n),f=l||me
for(let e=0;e<s.length;e++){var p=s[e]
n[p]=Or(o,h,p,f[p],t,!ge(f,p))}}return a}function Or(e,t,r,n,i,o){var s,a,l,e=e[r]
return null!=e&&((s=ge(e,'default'))&&void 0===n&&(a=e.default,e.type!==Function&&!e.skipFactory&&de(a)?(l=i['propsDefaults'],r in l?n=l[r]:(mt(i),n=l[r]=a.call(null,t),at())):n=a),e[0])&&(o&&!s?n=!1:!e[1]||''!==n&&n!==_t(r)||(n=!0)),n}function mi(e,r,t=!1){var n=r.propsCache,i=n.get(e)
if(i)return i
const o=e.props,s={},a=[]
let l=!1
if(de(e)||(i=e=>{l=!0
var[e,t]=mi(e,r,!0)
Te(s,e),t&&a.push(...t)},!t&&r.mixins.length&&r.mixins.forEach(i),e.extends&&i(e.extends),e.mixins&&e.mixins.forEach(i)),!o&&!l)return _e(e)&&n.set(e,ct),ct
if(he(o))for(let e=0;e<o.length;e++){var u=yt(o[e])
mn(u)&&(s[u]=me)}else if(o)for(const d in o){var c,h,f,p=yt(d)
mn(p)&&(c=o[d],c=s[p]=he(c)||de(c)?{type:c}:Te({},c))&&(h=En(Boolean,c.type),f=En(String,c.type),c[0]=-1<h,c[1]=f<0||h<f,-1<h||ge(c,'default'))&&a.push(p)}t=[s,a]
return _e(e)&&n.set(e,t),t}function mn(e){return'$'!==e[0]}function _n(e){var t=e&&e.toString().match(/^\s*(function|class) (\w+)/)
return t?t[2]:null===e?'null':''}function wn(e,t){return _n(e)===_n(t)}function En(t,e){return he(e)?e.findIndex(e=>wn(e,t)):de(e)&&wn(e,t)?0:-1}const _i=e=>'_'===e[0]||'$stable'===e,Jr=e=>he(e)?e.map(qe):[qe(e)],_s=(e,t,r)=>{return t._n?t:((r=qo((...e)=>Jr(t(...e)),r))._c=!1,r)},wi=(e,t,r)=>{var n=e._ctx
for(const o in e)if(!_i(o)){var i=e[o]
if(de(i))t[o]=_s(o,i,n)
else if(null!=i){const s=Jr(i)
t[o]=()=>s}}},Ei=(e,t)=>{const r=Jr(t)
e.slots.default=()=>r},ws=(e,t)=>{var r
32&e.vnode.shapeFlag?(r=t._)?(e.slots=ve(t),Yt(t,'_',r)):wi(t,e.slots={}):(e.slots={},t&&Ei(e,t)),Yt(e.slots,fr,1)},Es=(e,t,r)=>{var{vnode:n,slots:i}=e
let o=!0,s=me
if(32&n.shapeFlag?((n=t._)?r&&1===n?o=!1:(Te(i,t),r||1!==n||delete i._):(o=!t.$stable,wi(t,i)),s=t):t&&(Ei(e,t),s={default:1}),o)for(const a in i)_i(a)||null!=s[a]||delete i[a]}
function Mr(t,r,n,i,o=!1){if(he(t))t.forEach((e,t)=>Mr(e,r&&(he(r)?r[t]:r),n,i,o))
else if(!Kt(i)||o){const s=4&i.shapeFlag?en(i.component)||i.component.proxy:i.el,a=o?null:s,{i:l,r:u}=t,c=r&&r.r,h=l.refs===me?l.refs={}:l.refs,f=l.setupState
if(null!=c&&c!==u&&(Se(c)?(h[c]=null,ge(f,c)&&(f[c]=null)):ke(c)&&(c.value=null)),de(u))Xe(u,l,12,[a,h])
else{const p=Se(u),d=ke(u)
var e;(p||d)&&(e=()=>{var e
t.f?(e=p?(ge(f,u)?f:h)[u]:u.value,o?he(e)&&jr(e,s):he(e)?e.includes(s)||e.push(s):p?(h[u]=[s],ge(f,u)&&(f[u]=h[u])):(u.value=[s],t.k&&(h[t.k]=u.value))):p?(h[u]=a,ge(f,u)&&(f[u]=a)):d&&(u.value=a,t.k)&&(h[t.k]=a)},a?(e.id=-1,Re(e,n)):e())}}}const Re=Yo
function Ss(e){return Ts(e)}function Ts(e,t){Er().__VUE__=!0
const{insert:L,remove:g,patchProp:b,createElement:v,createText:j,createComment:i,setText:U,setElementText:E,parentNode:m,nextSibling:w,setScopeId:o=je,insertStaticContent:q}=e,A=(n,i,o,s=null,a=null,l=null,u=!1,c=null,h=!!i.dynamicChildren)=>{if(n!==i){n&&!Tt(n,i)&&(s=$(n),Q(n,a,l,!0),n=null),-2===i.patchFlag&&(h=!1,i.dynamicChildren=null)
var e,t,r,f,p,d,g,y,{type:v,ref:m,shapeFlag:b}=i
switch(v){case ar:var w=n,_=i,k=o,S=s
if(w==null)L(_.el=j(_.children),k,S)
else{const M=_.el=w.el
_.children!==w.children&&U(M,_.children)}break
case Mt:F(n,i,o,s)
break
case gr:null==n&&(k=i,S=o,w=s,_=u,[k.el,k.anchor]=q(k.children,S,w,_,k.el,k.anchor))
break
case He:{var E=n
var C=i
var T=o
var x=s
var A=a
var I=l
var P=u
var O=c
var R=h
const N=C.el=E?E.el:j(''),B=C.anchor=E?E.anchor:j('')
let{patchFlag:e,dynamicChildren:t,slotScopeIds:r}=C
r&&(O=O?O.concat(r):r),E==null?(L(N,T,x),L(B,T,x),z(C.children,T,B,A,I,P,O,R)):e>0&&e&64&&t&&E.dynamicChildren?(H(E.dynamicChildren,t,T,A,I,P,O),(C.key!=null||A&&C===A.subTree)&&Si(E,C,!0)):K(E,C,T,B,A,I,P,O,R)}break
default:1&b?(x=n,E=i,C=o,T=s,A=a,I=l,P=c,O=h,R=(R=u)||'svg'===E.type,null==x?D(E,C,T,A,I,R,P,O):V(x,E,A,I,R,P,O)):6&b?(e=n,r=o,f=s,p=a,d=l,g=u,y=h,(t=i).slotScopeIds=c,null==e?512&t.shapeFlag?p.ctx.activate(t,r,f,g,y):W(t,r,f,p,d,g,y):Y(e,t,y)):(64&b||128&b)&&v.process(n,i,o,s,a,l,u,c,h,G)}null!=m&&a&&Mr(m,n&&n.ref,l,i||n,!i)}},F=(e,t,r,n)=>{null==e?L(t.el=i(t.children||''),r,n):t.el=e.el},D=(e,t,r,n,i,o,s,a)=>{let l,u
const{type:c,props:h,shapeFlag:f,transition:p,dirs:d}=e
if(l=e.el=v(e.type,o,h&&h.is,h),8&f?E(l,e.children):16&f&&z(e.children,l,null,n,i,o&&'foreignObject'!==c,s,a),d&&nt(e,null,n,'created'),_(l,e,e.scopeId,s,n),h){for(const y in h)'value'===y||Vt(y)||b(l,y,null,h[y],o,e.children,n,i,T)
'value'in h&&b(l,'value',null,h.value),(u=h.onVnodeBeforeMount)&&De(u,n,e)}d&&nt(e,null,n,'beforeMount')
const g=(!i||!i.pendingBranch)&&p&&!p.persisted
g&&p.beforeEnter(l),L(l,t,r),((u=h&&h.onVnodeMounted)||g||d)&&Re(()=>{u&&De(u,n,e),g&&p.enter(l),d&&nt(e,null,n,'mounted')},i)},_=(t,e,r,n,i)=>{if(r&&o(t,r),n)for(let e=0;e<n.length;e++)o(t,n[e])
i&&e===i.subTree&&(r=i.vnode,_(t,r,r.scopeId,r.slotScopeIds,i.parent))},z=(t,r,n,i,o,s,a,l,u=0)=>{for(let e=u;e<t.length;e++){var c=t[e]=(l?Ge:qe)(t[e])
A(null,c,r,n,i,o,s,a,l)}},V=(t,e,r,n,i,o,s)=>{var a=e.el=t.el
let{patchFlag:l,dynamicChildren:u,dirs:c}=e
l|=16&t.patchFlag
var h=t.props||me,f=e.props||me
let p
r&&it(r,!1),(p=f.onVnodeBeforeUpdate)&&De(p,r,e,t),c&&nt(e,t,r,'beforeUpdate'),r&&it(r,!0)
var d=i&&'foreignObject'!==e.type
if(u?H(t.dynamicChildren,u,a,r,n,d,o):s||K(t,e,a,null,r,n,d,o,!1),0<l){if(16&l)k(a,e,h,f,r,n,i)
else if(2&l&&h.class!==f.class&&b(a,'class',null,f.class,i),4&l&&b(a,'style',h.style,f.style,i),8&l){var g=e.dynamicProps
for(let e=0;e<g.length;e++){var y=g[e],v=h[y],m=f[y]
m===v&&'value'!==y||b(a,y,v,m,i,t.children,r,n,T)}}1&l&&t.children!==e.children&&E(a,e.children)}else s||null!=u||k(a,e,h,f,r,n,i);((p=f.onVnodeUpdated)||c)&&Re(()=>{p&&De(p,r,e,t),c&&nt(e,t,r,'updated')},n)},H=(t,r,n,i,o,s,a)=>{for(let e=0;e<r.length;e++){var l=t[e],u=r[e],c=l.el&&(l.type===He||!Tt(l,u)||70&l.shapeFlag)?m(l.el):n
A(l,u,c,null,i,o,s,a,!0)}},k=(e,t,r,n,i,o,s)=>{if(r!==n){if(r!==me)for(const u in r)Vt(u)||u in n||b(e,u,r[u],null,s,t.children,i,o,T)
for(const c in n){var a,l
Vt(c)||(a=n[c])!==(l=r[c])&&'value'!==c&&b(e,c,l,a,s,t.children,i,o,T)}'value'in n&&b(e,'value',r.value,n.value)}},W=(e,t,r,n,i,o,s)=>{var a,n=e.component=js(e,n,i)
hi(e)&&(n.ctx.renderer=G),Ns(n),n.asyncDep?(i&&i.registerDep(n,l),e.el||(a=n.subTree=Ze(Mt),F(null,a,t,r))):l(n,e,t,r,i,o,s)},Y=(e,t,r)=>{var n=t.component=e.component
Ko(e,t,r)?n.asyncDep&&!n.asyncResolved?S(n,t,r):(n.next=t,jo(n.update),n.update()):(t.el=e.el,n.vnode=t)},l=(h,f,p,d,g,y,v)=>{const e=h.effect=new Hr(()=>{if(h.isMounted){let{next:e,bu:t,u:r,parent:n,vnode:i}=h,o=e,s
it(h,!1),e?(e.el=i.el,S(h,e,v)):e=i,t&&cr(t),(s=e.props&&e.props.onVnodeBeforeUpdate)&&De(s,n,e,i),it(h,!0)
var a=hr(h),l=h.subTree
h.subTree=a,A(l,a,m(l.el),$(l),h,g,y),e.el=a.el,null===o&&$o(h,a.el),r&&Re(r,g),(s=e.props&&e.props.onVnodeUpdated)&&Re(()=>De(s,n,e,i),g)}else{let e
const{el:t,props:r}=f,{bm:n,m:i,parent:o}=h,s=Kt(f)
if(it(h,!1),n&&cr(n),!s&&(e=r&&r.onVnodeBeforeMount)&&De(e,o,f),it(h,!0),t&&x){const u=()=>{h.subTree=hr(h),x(t,h.subTree,h,g,null)}
s?f.type.__asyncLoader().then(()=>!h.isUnmounted&&u()):u()}else{l=h.subTree=hr(h)
A(null,l,p,d,h,g,y),f.el=l.el}if(i&&Re(i,g),!s&&(e=r&&r.onVnodeMounted)){const c=f
Re(()=>De(e,o,c),g)}(256&f.shapeFlag||o&&Kt(o.vnode)&&256&o.vnode.shapeFlag)&&h.a&&Re(h.a,g),h.isMounted=!0,f=p=d=null}},()=>Yr(t),h.scope),t=h.update=()=>e.run()
t.id=h.uid,it(h,!0),t()},S=(e,t,r)=>{var n=(t.component=e).vnode.props
e.vnode=t,e.next=null,ms(e,t.props,n,r),Es(e,t.children,r),wt(),dn(),Et()},K=(e,t,r,n,i,o,s,a,l=!1)=>{var u=e&&e.children,e=e?e.shapeFlag:0,c=t.children,{patchFlag:t,shapeFlag:h}=t
if(0<t){if(128&t)return void C(u,c,r,n,i,o,s,a,l)
if(256&t){{var f=u
var p=c
var d=r
t=n
var g=i
var y=o
var v=s
var m=a
var b=l
f=f||ct,p=p||ct
const w=f.length,_=p.length,k=Math.min(w,_)
let e
for(e=0;e<k;e++){const S=p[e]=b?Ge(p[e]):qe(p[e])
A(f[e],S,d,null,g,y,v,m,b)}w>_?T(f,g,y,!0,!1,k):z(p,d,t,g,y,v,m,b,k)}return}}8&h?(16&e&&T(u,i,o),c!==u&&E(r,c)):16&e?16&h?C(u,c,r,n,i,o,s,a,l):T(u,i,o,!0):(8&e&&E(r,''),16&h&&z(c,r,n,i,o,s,a,l))},C=(e,o,s,a,l,u,c,h,f)=>{let p=0
var d=o.length
let g=e.length-1,y=d-1
for(;p<=g&&p<=y;){var t=e[p],r=o[p]=(f?Ge:qe)(o[p])
if(!Tt(t,r))break
A(t,r,s,null,l,u,c,h,f),p++}for(;p<=g&&p<=y;){var n=e[g],i=o[y]=(f?Ge:qe)(o[y])
if(!Tt(n,i))break
A(n,i,s,null,l,u,c,h,f),g--,y--}if(p>g){if(p<=y)for(var v=y+1,m=v<d?o[v].el:a;p<=y;)A(null,o[p]=(f?Ge:qe)(o[p]),s,m,l,u,c,h,f),p++}else if(p>y)for(;p<=g;)Q(e[p],l,u,!0),p++
else{var v=p,b=p,w=new Map
for(p=b;p<=y;p++){var _=o[p]=(f?Ge:qe)(o[p])
null!=_.key&&w.set(_.key,p)}let t,r=0
var k=y-b+1
let n=!1,i=0
var S=new Array(k)
for(p=0;p<k;p++)S[p]=0
for(p=v;p<=g;p++){var E=e[p]
if(r>=k)Q(E,l,u,!0)
else{let e
if(null!=E.key)e=w.get(E.key)
else for(t=b;t<=y;t++)if(0===S[t-b]&&Tt(E,o[t])){e=t
break}void 0===e?Q(E,l,u,!0):(S[e-b]=p+1,e>=i?i=e:n=!0,A(E,o[e],s,null,l,u,c,h,f),r++)}}var C=n?Cs(S):ct
for(t=C.length-1,p=k-1;0<=p;p--){var T=b+p,x=o[T],T=T+1<d?o[T+1].el:a
0===S[p]?A(null,x,s,T,l,u,c,h,f):n&&(t<0||p!==C[t]?I(x,s,T,2):t--)}}},I=(e,t,r,n,i=null)=>{const{el:o,type:s,transition:a,children:l,shapeFlag:u}=e
if(6&u)I(e.component.subTree,t,r,n)
else if(128&u)e.suspense.move(t,r,n)
else if(64&u)s.move(e,t,r,G)
else if(s===He){L(o,t,r)
for(let e=0;e<l.length;e++)I(l[e],t,r,n)
L(e.anchor,t,r)}else if(s===gr){for(var c,[{el:h,anchor:f},p,d]=[e,t,r];h&&h!==f;)c=w(h),L(h,p,d),h=c
L(f,p,d)}else if(2!==n&&1&u&&a)if(0===n)a.beforeEnter(o),L(o,t,r),Re(()=>a.enter(o),i)
else{const{leave:g,delayLeave:y,afterLeave:v}=a,m=()=>L(o,t,r),b=()=>{g(o,()=>{m(),v&&v()})}
y?y(o,m,b):b()}else L(o,t,r)},Q=(t,r,n,i=!1,o=!1)=>{var{type:s,props:a,ref:e,children:l,dynamicChildren:u,shapeFlag:c,patchFlag:h,dirs:f}=t
if(null!=e&&Mr(e,null,n,t,!0),256&c)r.ctx.deactivate(t)
else{const p=1&c&&f,d=!Kt(t)
let e
if(d&&(e=a&&a.onVnodeBeforeUnmount)&&De(e,r,t),6&c)P(t.component,n,i)
else{if(128&c)return void t.suspense.unmount(n,i)
p&&nt(t,null,r,'beforeUnmount'),64&c?t.type.remove(t,r,n,o,G,i):u&&(s!==He||0<h&&64&h)?T(u,r,n,!1,!0):(s===He&&384&h||!o&&16&c)&&T(l,r,n),i&&y(t)}(d&&(e=a&&a.onVnodeUnmounted)||p)&&Re(()=>{e&&De(e,r,t),p&&nt(t,null,r,'unmounted')},n)}},y=e=>{const{type:t,el:r,anchor:n,transition:i}=e
if(t===He){for(var o,s=r,a=n;s!==a;)o=w(s),g(s),s=o
g(a)}else if(t===gr){for(var l,{el:u,anchor:c}=[e][0];u&&u!==c;)l=w(u),g(u),u=l
g(c)}else{const h=()=>{g(r),i&&!i.persisted&&i.afterLeave&&i.afterLeave()}
if(1&e.shapeFlag&&i&&!i.persisted){const{leave:f,delayLeave:p}=i,d=()=>f(r,h)
p?p(e.el,h,d):d()}else h()}},P=(e,t,r)=>{var{bum:n,scope:i,update:o,subTree:s,um:a}=e
n&&cr(n),i.stop(),o&&(o.active=!1,Q(s,e,t,r)),a&&Re(a,t),Re(()=>{e.isUnmounted=!0},t),t&&t.pendingBranch&&!t.isUnmounted&&e.asyncDep&&!e.asyncResolved&&e.suspenseId===t.pendingId&&(t.deps--,0===t.deps)&&t.resolve()},T=(t,r,n,i=!1,o=!1,s=0)=>{for(let e=s;e<t.length;e++)Q(t[e],r,n,i,o)},$=e=>6&e.shapeFlag?$(e.component.subTree):128&e.shapeFlag?e.suspense.next():w(e.anchor||e.el),r=(e,t,r)=>{null==e?t._vnode&&Q(t._vnode,null,null,!0):A(t._vnode||null,e,t,null,null,null,r),dn(),si(),t._vnode=e},G={p:A,um:Q,m:I,r:y,mt:W,mc:z,pc:K,pbc:H,n:$,o:e}
let n,x
return t&&([n,x]=t(G)),{render:r,hydrate:n,createApp:ys(r,n)}}function it({effect:e,update:t},r){e.allowRecurse=t.allowRecurse=r}function Si(e,t,r=!1){var n=e.children,i=t.children
if(he(n)&&he(i))for(let t=0;t<n.length;t++){var o=n[t]
let e=i[t]
1&e.shapeFlag&&!e.dynamicChildren&&((e.patchFlag<=0||32===e.patchFlag)&&((e=i[t]=Ge(i[t])).el=o.el),r||Si(o,e)),e.type===ar&&(e.el=o.el)}}function Cs(e){var t=e.slice(),r=[0]
let n,i,o,s,a
var l=e.length
for(n=0;n<l;n++){var u=e[n]
if(0!==u)if(e[i=r[r.length-1]]<u)t[n]=i,r.push(n)
else{for(o=0,s=r.length-1;o<s;)e[r[a=o+s>>1]]<u?o=1+a:s=a
u<e[r[o]]&&(0<o&&(t[n]=r[o-1]),r[o]=n)}}for(o=r.length,s=r[o-1];0<o--;)s=t[r[o]=s]
return r}const xs=e=>e.__isTeleport,He=Symbol.for('v-fgt'),ar=Symbol.for('v-txt'),Mt=Symbol.for('v-cmt'),gr=Symbol.for('v-stc'),kt=[]
let Ue=null
function Ti(e=!1){kt.push(Ue=e?null:[])}function As(){kt.pop(),Ue=kt[kt.length-1]||null}let Lt=1
function Sn(e){Lt+=e}function Ci(e){return e.dynamicChildren=0<Lt?Ue||ct:null,As(),0<Lt&&Ue&&Ue.push(e),e}function ks(e,t,r,n,i,o){return Ci(be(e,t,r,n,i,o,!0))}function Is(e,t,r,n,i){return Ci(Ze(e,t,r,n,i,!0))}function Rs(e){return!!e&&!0===e.__v_isVNode}function Tt(e,t){return e.type===t.type&&e.key===t.key}const fr='__vInternal',xi=({key:e})=>e??null,Qt=({ref:e,ref_key:t,ref_for:r})=>null!=(e='number'==typeof e?''+e:e)?Se(e)||ke(e)||de(e)?{i:Ve,r:e,k:t,f:!!r}:e:null
function be(e,t=null,r=null,n=0,i=null,o=e===He?0:1,s=!1,a=!1){t={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&xi(t),ref:t&&Qt(t),scopeId:sr,slotScopeIds:null,children:r,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:n,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ve}
return a?(Xr(t,r),128&o&&e.normalize(t)):r&&(t.shapeFlag|=Se(r)?8:16),0<Lt&&!s&&Ue&&(0<t.patchFlag||6&o)&&32!==t.patchFlag&&Ue.push(t),t}const Ze=Ps
function Ps(e,r=null,t=null,n=0,i=null,o=!1){var s
if(Rs(e=e&&e!==as?e:Mt))return s=bt(e,r,!0),t&&Xr(s,t),0<Lt&&!o&&Ue&&(6&s.shapeFlag?Ue[Ue.indexOf(e)]=s:Ue.push(s)),s.patchFlag|=-2,s
if(Hs(e)&&(e=e.__vccOpts),r){let{class:e,style:t}=r=Os(r)
e&&!Se(e)&&(r.class=It(e)),_e(t)&&(ti(t)&&!he(t)&&(t=Te({},t)),r.style=Dr(t))}return be(e,r,t,n,i,Se(e)?1:Qo(e)?128:xs(e)?64:_e(e)?4:de(e)?2:0,o,!0)}function Os(e){return e?ti(e)||fr in e?Te({},e):e:null}function bt(e,t,r=!1){var{props:n,ref:i,patchFlag:o,children:s}=e,n=t?Ls(n||{},t):n
return{__v_isVNode:!0,__v_skip:!0,type:e.type,props:n,key:n&&xi(n),ref:t&&t.ref?r&&i?he(i)?i.concat(Qt(t)):[i,Qt(t)]:Qt(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==He?-1===o?16:16|o:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:e.transition,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&bt(e.ssContent),ssFallback:e.ssFallback&&bt(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce}}function Ms(e=' ',t=0){return Ze(ar,null,e,t)}function qe(e){return null==e||'boolean'==typeof e?Ze(Mt):he(e)?Ze(He,null,e.slice()):'object'==typeof e?Ge(e):Ze(ar,null,String(e))}function Ge(e){return null===e.el&&-1!==e.patchFlag||e.memo?e:bt(e)}function Xr(e,t){let r=0
var n,i=e['shapeFlag']
if(null==t)t=null
else if(he(t))r=16
else if('object'==typeof t){if(65&i)return void((n=t.default)&&(n._c&&(n._d=!1),Xr(e,n()),n._c)&&(n._d=!0))
r=32,(n=t._)||fr in t?3===n&&Ve&&(1===Ve.slots._?t._=1:(t._=2,e.patchFlag|=1024)):t._ctx=Ve}else de(t)?(t={default:t,_ctx:Ve},r=32):(t=String(t),64&i?(r=16,t=[Ms(t)]):r=8)
e.children=t,e.shapeFlag|=r}function Ls(...t){var r={}
for(let e=0;e<t.length;e++){var n,i,o=t[e]
for(const s in o)'class'===s?r.class!==o.class&&(r.class=It([r.class,o.class])):'style'===s?r.style=Dr([r.style,o.style]):Zt(s)?(n=r[s],!(i=o[s])||n===i||he(n)&&n.includes(i)||(r[s]=n?[].concat(n,i):i)):''!==s&&(r[s]=o[s])}return r}function De(e,t,r,n=null){Ne(e,t,7,[r,n])}const Bs=vi()
let Us=0
function js(e,t,r){var n=e.type,i=(t||e).appContext||Bs,i={uid:Us++,vnode:e,type:n,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,scope:new no(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:mi(n,i),emitsOptions:ai(n,i),emit:null,emitted:null,propsDefaults:me,inheritAttrs:n.inheritAttrs,ctx:me,data:me,props:me,attrs:me,slots:me,refs:me,setupState:me,setupContext:null,attrsProxy:null,slotsProxy:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null}
return i.ctx={_:i},i.root=t?t.root:i,i.emit=Do.bind(null,i),e.ce&&e.ce(i),i}let xe=null,Zr,ft,Tn='__VUE_INSTANCE_SETTERS__';(ft=(ft=Er()[Tn])||(Er()[Tn]=[])).push(e=>xe=e),Zr=t=>{1<ft.length?ft.forEach(e=>e(t)):ft[0](t)}
const mt=e=>{Zr(e),e.scope.on()},at=()=>{xe&&xe.scope.off(),Zr(null)}
function Ai(e){return 4&e.vnode.shapeFlag}let Bt=!1
function Ns(e,t=!1){Bt=t
var{props:r,children:n}=e.vnode,i=Ai(e),r=(bs(e,r,i,t),ws(e,n),i?Fs(e,t):void 0)
return Bt=!1,r}function Fs(t,r){var e=t.type,e=(t.accessCache=Object.create(null),t.proxy=ri(new Proxy(t.ctx,fs)),e)['setup']
if(e){var n=t.setupContext=1<e.length?zs(t):null,e=(mt(t),wt(),Xe(e,t,0,[t.props,n]))
if(Et(),at(),Nn(e)){if(e.then(at,at),r)return e.then(e=>{Cn(t,e,r)}).catch(e=>{ir(e,t,0)})
t.asyncDep=e}else Cn(t,e,r)}else ki(t,r)}function Cn(e,t,r){de(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:_e(t)&&(e.setupState=ni(t)),ki(e,r)}let xn
function ki(e,t,r){var n,i,o,s,a=e.type
e.render||(t||!xn||a.render||(t=a.template||Gr(e).template)&&({isCustomElement:s,compilerOptions:n}=e.appContext.config,{delimiters:i,compilerOptions:o}=a,s=Te(Te({isCustomElement:s,delimiters:i},n),o),a.render=xn(t,s)),e.render=a.render||je),mt(e),wt()
try{us(e)}finally{Et(),at()}}function Ds(r){return r.attrsProxy||(r.attrsProxy=new Proxy(r.attrs,{get(e,t){return Pe(r,'get','$attrs'),e[t]}}))}function zs(t){return{get attrs(){return Ds(t)},slots:t.slots,emit:t.emit,expose:e=>{t.exposed=e||{}}}}function en(r){if(r.exposed)return r.exposeProxy||(r.exposeProxy=new Proxy(ni(ri(r.exposed)),{get(e,t){return t in e?e[t]:t in At?At[t](r):void 0},has(e,t){return t in e||t in At}}))}function Hs(e){return de(e)&&'__vccOpts'in e}const qs=(e,t)=>Mo(e,t,Bt),Ws=Symbol.for('v-scx'),Vs=()=>$t(Ws),Ks='3.3.6',$s='http://www.w3.org/2000/svg',st=typeof document<'u'?document:null,An=st&&st.createElement('template'),Qs={insert:(e,t,r)=>{t.insertBefore(e,r||null)},remove:e=>{var t=e.parentNode
t&&t.removeChild(e)},createElement:(e,t,r,n)=>{t=t?st.createElementNS($s,e):st.createElement(e,r?{is:r}:void 0)
return'select'===e&&n&&null!=n.multiple&&t.setAttribute('multiple',n.multiple),t},createText:e=>st.createTextNode(e),createComment:e=>st.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>st.querySelector(e),setScopeId(e,t){e.setAttribute(t,'')},insertStaticContent(e,t,r,n,i,o){var s=r?r.previousSibling:t.lastChild
if(i&&(i===o||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),r),i!==o&&(i=i.nextSibling););else{An.innerHTML=n?`<svg>${e}</svg>`:e
var a=An.content
if(n){for(var l=a.firstChild;l.firstChild;)a.appendChild(l.firstChild)
a.removeChild(l)}t.insertBefore(a,r)}return[s?s.nextSibling:t.firstChild,r?r.previousSibling:t.lastChild]}},Ys=Symbol('_vtc')
function Gs(e,t,r){var n=e[Ys]
null==(t=n?(t?[t,...n]:[...n]).join(' '):t)?e.removeAttribute('class'):r?e.setAttribute('class',t):e.className=t}const Js=Symbol('_vod')
function Xs(e,t,r){var n=e.style,i=Se(r)
if(r&&!i){if(t&&!Se(t))for(const s in t)null==r[s]&&Lr(n,s,'')
for(const a in r)Lr(n,a,r[a])}else{var o=n.display
i?t!==r&&(n.cssText=r):t&&e.removeAttribute('style'),Js in e&&(n.display=o)}}const kn=/\s*!important$/
function Lr(t,r,e){var n
he(e)?e.forEach(e=>Lr(t,r,e)):(null==e&&(e=''),r.startsWith('--')?t.setProperty(r,e):(n=Zs(t,r),kn.test(e)?t.setProperty(_t(n),e.replace(kn,''),'important'):t[n]=e))}const In=['Webkit','Moz','ms'],yr={}
function Zs(t,r){var e=yr[r]
if(e)return e
var n=yt(r)
if('filter'!==n&&n in t)return yr[r]=n
n=zn(n)
for(let e=0;e<In.length;e++){var i=In[e]+n
if(i in t)return yr[r]=i}return r}const Rn='http://www.w3.org/1999/xlink'
function el(e,t,r,n,i){n&&t.startsWith('xlink:')?null==r?e.removeAttributeNS(Rn,t.slice(6,t.length)):e.setAttributeNS(Rn,t,r):(n=ro(t),null==r||n&&!Hn(r)?e.removeAttribute(t):e.setAttribute(t,n?'':r))}function tl(t,r,n,i,e,o,s){if('innerHTML'===r||'textContent'===r)i&&s(i,e,o),t[r]=n??''
else{s=t.tagName
if('value'!==r||'PROGRESS'===s||s.includes('-')){let e=!1
''!==n&&null!=n||('boolean'==(i=typeof t[r])?n=Hn(n):null==n&&'string'==i?(n='',e=!0):'number'==i&&(n=0,e=!0))
try{t[r]=n}catch{}e&&t.removeAttribute(r)}else e=(t._value=n)??'',('OPTION'===s?t.getAttribute('value'):t.value)!==e&&(t.value=e),null==n&&t.removeAttribute(r)}}function rl(e,t,r,n){e.addEventListener(t,r,n)}function nl(e,t,r,n){e.removeEventListener(t,r,n)}const Pn=Symbol('_vei')
function il(e,t,r,n,i=null){var o,s,a=e[Pn]||(e[Pn]={}),l=a[t]
n&&l?l.value=n:([o,s]=ol(t),n?rl(e,o,a[t]=al(n,i),s):l&&(nl(e,o,l,s),a[t]=void 0))}const On=/(?:Once|Passive|Capture)$/
function ol(e){let t
var r
if(On.test(e))for(t={};r=e.match(On);)e=e.slice(0,e.length-r[0].length),t[r[0].toLowerCase()]=!0
return[':'===e[2]?e.slice(3):_t(e.slice(2)),t]}let vr=0
const sl=Promise.resolve(),ll=()=>vr||(sl.then(()=>vr=0),vr=Date.now())
function al(e,t){const r=e=>{if(e._vts){if(e._vts<=r.attached)return}else e._vts=Date.now()
Ne(fl(e,r.value),t,5,[e])}
return r.value=e,r.attached=ll(),r}function fl(e,t){if(he(t)){const r=e.stopImmediatePropagation
return e.stopImmediatePropagation=()=>{r.call(e),e._stopped=!0},t.map(t=>e=>!e._stopped&&t&&t(e))}return t}const Mn=/^on[a-z]/,ul=(e,t,r,n,i=!1,o,s,a,l)=>{'class'===t?Gs(e,n,i):'style'===t?Xs(e,r,n):Zt(t)?Ur(t)||il(e,t,r,n,s):('.'===t[0]?(t=t.slice(1),1):'^'===t[0]?(t=t.slice(1),0):cl(e,t,n,i))?tl(e,t,n,o,s,a,l):('true-value'===t?e._trueValue=n:'false-value'===t&&(e._falseValue=n),el(e,t,n,i))}
function cl(e,t,r,n){return n?!!('innerHTML'===t||'textContent'===t||t in e&&Mn.test(t)&&de(r)):!('spellcheck'===t||'draggable'===t||'translate'===t||'form'===t||'list'===t&&'INPUT'===e.tagName||'type'===t&&'TEXTAREA'===e.tagName||Mn.test(t)&&Se(r))&&t in e}const hl=Te({patchProp:ul},Qs)
let Ln
function dl(){return Ln=Ln||Ss(hl)}const pl=(...e)=>{const r=dl().createApp(...e),n=r['mount']
return r.mount=e=>{var t,e=gl(e)
if(e)return t=r._component,de(t)||t.render||t.template||(t.template=e.innerHTML),e.innerHTML='',t=n(e,!1,e instanceof SVGElement),e instanceof Element&&(e.removeAttribute('v-cloak'),e.setAttribute('data-v-app','')),t},r}
function gl(e){return Se(e)?document.querySelector(e):e}var yl=Object.defineProperty,vl=Object.defineProperties,bl=Object.getOwnPropertyDescriptors,Bn=Object.getOwnPropertySymbols,ml=Object.prototype.hasOwnProperty,_l=Object.prototype.propertyIsEnumerable,Un=(e,t,r)=>t in e?yl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,br=(e,t)=>{for(var r in t=t||{})ml.call(t,r)&&Un(e,r,t[r])
if(Bn)for(var r of Bn(t))_l.call(t,r)&&Un(e,r,t[r])
return e},mr=(e,t)=>vl(e,bl(t))
const wl=(e,t,r=!1)=>{var n=e.split('/'),i=(r&&2<n.length&&e.startsWith('$share/')&&n.splice(0,2),n.length),o=t.split('/')
for(let e=0;e<i;++e){var s=n[e],a=o[e]
if('#'===s)return o.length>=i-1
if('+'!==s&&s!==a)return!1}return i===o.length},El={log:()=>{},error:()=>{},warn:()=>{},info:()=>{}},Sl=()=>El
var Ut={eq:wl,debug:Sl},ze=typeof globalThis<'u'?globalThis:typeof window<'u'?window:typeof global<'u'?global:typeof self<'u'?self:{}
function Tl(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,'default')?e.default:e}function Wt(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ii={exports:{}},Cl=(Ii.exports=function n(i,o,s){function a(t,e){if(!o[t]){if(!i[t]){var r='function'==typeof Wt&&Wt
if(!e&&r)return r(t,!0)
if(l)return l(t,!0)
throw(e=new Error('Cannot find module \''+t+'\'')).code='MODULE_NOT_FOUND',e}r=o[t]={exports:{}},i[t][0].call(r.exports,function(e){return a(i[t][1][e]||e)},r,r.exports,n,i,o,s)}return o[t].exports}for(var l='function'==typeof Wt&&Wt,e=0;e<s.length;e++)a(s[e])
return a}({1:[function(C,T,e){!function(r,E){!function(){const n=C('events').EventEmitter,o=C('./store'),s=C('./topic-alias-recv'),i=C('./topic-alias-send'),l=C('mqtt-packet'),a=C('./default-message-id-provider'),u=C('readable-stream').Writable,e=C('inherits'),t=C('reinterval'),c=C('rfdc/default'),h=C('./validations'),f=C('xtend'),p=C('debug')('mqttjs:client'),d=r?r.nextTick:function(e){setTimeout(e,0)},g=E.setImmediate||function(e){d(e)},y={keepalive:60,reschedulePings:!0,protocolId:'MQTT',protocolVersion:4,reconnectPeriod:1e3,connectTimeout:3e4,clean:!0,resubscribe:!0},v=['ECONNREFUSED','EADDRINUSE','ECONNRESET','ENOTFOUND'],m={0:'',1:'Unacceptable protocol version',2:'Identifier rejected',3:'Server unavailable',4:'Bad username or password',5:'Not authorized',16:'No matching subscribers',17:'No subscription existed',128:'Unspecified error',129:'Malformed Packet',130:'Protocol Error',131:'Implementation specific error',132:'Unsupported Protocol Version',133:'Client Identifier not valid',134:'Bad User Name or Password',135:'Not authorized',136:'Server unavailable',137:'Server busy',138:'Banned',139:'Server shutting down',140:'Bad authentication method',141:'Keep Alive timeout',142:'Session taken over',143:'Topic Filter invalid',144:'Topic Name invalid',145:'Packet identifier in use',146:'Packet Identifier not found',147:'Receive Maximum exceeded',148:'Topic Alias invalid',149:'Packet too large',150:'Message rate too high',151:'Quota exceeded',152:'Administrative action',153:'Payload format invalid',154:'Retain not supported',155:'QoS not supported',156:'Use another server',157:'Server moved',158:'Shared Subscriptions not supported',159:'Connection rate exceeded',160:'Maximum connect time',161:'Subscription Identifiers not supported',162:'Wildcard Subscriptions not supported'}
function b(e,t){let r
if(t.properties&&(r=t.properties.topicAlias),0===t.topic.toString().length){if('u'<typeof r)return new Error('Unregistered Topic Alias')
if('u'<typeof(e=e.topicAliasSend.getTopicByAlias(r)))return new Error('Unregistered Topic Alias')
t.topic=e}r&&delete t.properties.topicAlias}function w(e,t,r){p('sendPacket :: packet: %O',t),p('sendPacket :: emitting `packetsend`'),e.emit('packetsend',t),p('sendPacket :: writing to stream')
t=l.writeToStream(t,e.stream,e.options)
p('sendPacket :: writeToStream result %s',t),!t&&r&&r!==k?(p('sendPacket :: handle events on `drain` once through callback.'),e.stream.once('drain',r)):r&&(p('sendPacket :: invoking cb'),r())}function _(t,r,n,i){p('storeAndSend :: store packet with cmd %s to outgoingStore',r.cmd)
let e=r,o
if('publish'===e.cmd&&(e=c(r),o=b(t,e)))return n&&n(o)
t.outgoingStore.put(e,function(e){if(e)return n&&n(e)
i(),w(t,r,n)})}function k(e){p('nop ::',e)}function S(e,t){let r
const i=this
if(!(this instanceof S))return new S(e,t)
for(r in this.options=t||{},y)'u'<typeof this.options[r]?this.options[r]=y[r]:this.options[r]=t[r]
p('MqttClient :: options.protocol',t.protocol),p('MqttClient :: options.protocolVersion',t.protocolVersion),p('MqttClient :: options.username',t.username),p('MqttClient :: options.keepalive',t.keepalive),p('MqttClient :: options.reconnectPeriod',t.reconnectPeriod),p('MqttClient :: options.rejectUnauthorized',t.rejectUnauthorized),p('MqttClient :: options.topicAliasMaximum',t.topicAliasMaximum),this.options.clientId='string'==typeof t.clientId?t.clientId:'mqttjs_'+Math.random().toString(16).substr(2,8),p('MqttClient :: clientId',this.options.clientId),this.options.customHandleAcks=5===t.protocolVersion&&t.customHandleAcks?t.customHandleAcks:function(){arguments[3](0)},this.streamBuilder=e,this.messageIdProvider='u'<typeof this.options.messageIdProvider?new a:this.options.messageIdProvider,this.outgoingStore=t.outgoingStore||new o,this.incomingStore=t.incomingStore||new o,this.queueQoSZero=void 0===t.queueQoSZero||t.queueQoSZero,this._resubscribeTopics={},this.messageIdToTopic={},this.pingTimer=null,this.connected=!1,this.disconnecting=!1,this.queue=[],this.connackTimer=null,this.reconnectTimer=null,this._storeProcessing=!1,this._packetIdsDuringStoreProcessing={},this._storeProcessingQueue=[],this.outgoing={},this._firstConnection=!0,0<t.topicAliasMaximum&&(65535<t.topicAliasMaximum?p('MqttClient :: options.topicAliasMaximum is out of range'):this.topicAliasRecv=new s(t.topicAliasMaximum)),this.on('connect',function(){const e=this.queue
p('connect :: sending queued packets'),function t(){const r=e.shift()
p('deliver :: entry %o',r)
var n
if(r){n=r.packet,p('deliver :: call _sendPacket for %o',n)
let e=!0;(e=!(n.messageId&&0!==n.messageId&&!i.messageIdProvider.register(n.messageId))&&e)?i._sendPacket(n,function(e){r.cb&&r.cb(e),t()}):(p('messageId: %d has already used. The message is skipped and removed.',n.messageId),t())}else i._resubscribe()}()}),this.on('close',function(){p('close :: connected set to `false`'),this.connected=!1,p('close :: clearing connackTimer'),clearTimeout(this.connackTimer),p('close :: clearing ping timer'),null!==i.pingTimer&&(i.pingTimer.clear(),i.pingTimer=null),this.topicAliasRecv&&this.topicAliasRecv.clear(),p('close :: calling _setupReconnect'),this._setupReconnect()}),n.call(this),p('MqttClient :: setting up stream'),this._setupStream()}e(S,n),S.prototype._setupStream=function(){const r=this,e=new u,n=l.parser(this.options)
let i=null
const t=[]
function o(){var e
t.length?d(s):(e=i,i=null,e())}function s(){p('work :: getting next packet in queue')
var e=t.shift()
e?(p('work :: packet pulled from queue'),r._handlePacket(e,o)):(p('work :: no packets in queue'),e=i,i=null,p('work :: done flag is %s',!!e),e&&e())}p('_setupStream :: calling method to clear reconnect'),this._clearReconnect(),p('_setupStream :: using streamBuilder provided to client to create stream'),this.stream=this.streamBuilder(this),n.on('packet',function(e){p('parser :: on packet push to packets array.'),t.push(e)}),e._write=function(e,t,r){i=r,p('writable stream :: parsing buffer'),n.parse(e),s()},p('_setupStream :: pipe stream to writable stream'),this.stream.pipe(e),this.stream.on('error',function(e){p('streamErrorHandler :: error',e.message),v.includes(e.code)?(p('streamErrorHandler :: emitting error'),r.emit('error',e)):k(e)}),this.stream.on('close',function(){var t
p('(%s)stream :: on close',r.options.clientId),(t=r.outgoing)&&(p('flushVolatile :: deleting volatile messages from the queue and setting their callbacks as error function'),Object.keys(t).forEach(function(e){t[e].volatile&&'function'==typeof t[e].cb&&(t[e].cb(new Error('Connection closed')),delete t[e])})),p('stream: emit close to MqttClient'),r.emit('close')}),p('_setupStream: sending packet `connect`')
var a=Object.create(this.options)
if(a.cmd='connect',this.topicAliasRecv&&(a.properties||(a.properties={}),this.topicAliasRecv)&&(a.properties.topicAliasMaximum=this.topicAliasRecv.max),w(this,a),n.on('error',this.emit.bind(this,'error')),this.options.properties){if(!this.options.properties.authenticationMethod&&this.options.properties.authenticationData)return r.end(()=>this.emit('error',new Error('Packet has no Authentication Method'))),this
this.options.properties.authenticationMethod&&this.options.authPacket&&'object'==typeof this.options.authPacket&&w(this,f({cmd:'auth',reasonCode:0},this.options.authPacket))}this.stream.setMaxListeners(1e3),clearTimeout(this.connackTimer),this.connackTimer=setTimeout(function(){p('!!connectTimeout hit!! Calling _cleanUp with force `true`'),r._cleanUp(!0)},this.options.connectTimeout)},S.prototype._handlePacket=function(e,t){var r=this.options
if(5===r.protocolVersion&&r.properties&&r.properties.maximumPacketSize&&r.properties.maximumPacketSize<e.length)return this.emit('error',new Error('exceeding packets size '+e.cmd)),this.end({reasonCode:149,properties:{reasonString:'Maximum packet size was exceeded'}}),this
switch(p('_handlePacket :: emitting packetreceive'),this.emit('packetreceive',e),e.cmd){case'publish':this._handlePublish(e,t)
break
case'puback':case'pubrec':case'pubcomp':case'suback':case'unsuback':this._handleAck(e),t()
break
case'pubrel':this._handlePubrel(e,t)
break
case'connack':this._handleConnack(e),t()
break
case'auth':this._handleAuth(e),t()
break
case'pingresp':this._handlePingresp(e),t()
break
case'disconnect':this._handleDisconnect(e),t()}},S.prototype._checkDisconnecting=function(e){return this.disconnecting&&(e&&e!==k?e(new Error('client disconnecting')):this.emit('error',new Error('client disconnecting'))),this.disconnecting},S.prototype.publish=function(r,n,i,o){p('publish :: message `%s` to topic `%s`',n,r)
const s=this.options
if('function'==typeof i&&(o=i,i=null),i=f({qos:0,retain:!1,dup:!1},i),!this._checkDisconnecting(o)){const a=this,e=function(){let e=0
if((1===i.qos||2===i.qos)&&null===(e=a._nextId()))return p('No messageId left'),!1
var t={cmd:'publish',topic:r,payload:n,qos:i.qos,retain:i.retain,messageId:e,dup:i.dup}
switch(5===s.protocolVersion&&(t.properties=i.properties),p('publish :: qos',i.qos),i.qos){case 1:case 2:a.outgoing[t.messageId]={volatile:!1,cb:o||k},p('MqttClient:publish: packet cmd: %s',t.cmd),a._sendPacket(t,void 0,i.cbStorePut)
break
default:p('MqttClient:publish: packet cmd: %s',t.cmd),a._sendPacket(t,o,i.cbStorePut)}return!0};(this._storeProcessing||0<this._storeProcessingQueue.length||!e())&&this._storeProcessingQueue.push({invoke:e,cbStorePut:i.cbStorePut,callback:o})}return this},S.prototype.subscribe=function(){const n=this,t=new Array(arguments.length)
for(let e=0;e<arguments.length;e++)t[e]=arguments[e]
const i=[]
let r=t.shift()
const o=r.resubscribe
let s=t.pop()||k,a=t.pop()
const l=this.options.protocolVersion
delete r.resubscribe,'string'==typeof r&&(r=[r]),'function'!=typeof s&&(a=s,s=k)
var e=h.validateTopics(r)
return null!==e?g(s,new Error('Invalid topic '+e)):this._checkDisconnecting(s)?p('subscribe: discconecting true'):(e={qos:0},5===l&&(e.nl=!1,e.rap=!1,e.rh=0),a=f(e,a),Array.isArray(r)?r.forEach(function(e){p('subscribe: array topic %s',e),(!Object.prototype.hasOwnProperty.call(n._resubscribeTopics,e)||n._resubscribeTopics[e].qos<a.qos||o)&&(e={topic:e,qos:a.qos},5===l&&(e.nl=a.nl,e.rap=a.rap,e.rh=a.rh,e.properties=a.properties),p('subscribe: pushing topic `%s` and qos `%s` to subs list',e.topic,e.qos),i.push(e))}):Object.keys(r).forEach(function(e){var t
p('subscribe: object topic %s',e),(!Object.prototype.hasOwnProperty.call(n._resubscribeTopics,e)||n._resubscribeTopics[e].qos<r[e].qos||o)&&(t={topic:e,qos:r[e].qos},5===l&&(t.nl=r[e].nl,t.rap=r[e].rap,t.rh=r[e].rh,t.properties=a.properties),p('subscribe: pushing `%s` to subs list',t),i.push(t))}),i.length?(e=function(){var e=n._nextId()
if(null===e)return p('No messageId left'),!1
e={cmd:'subscribe',subscriptions:i,qos:1,retain:!1,dup:!1,messageId:e}
if(a.properties&&(e.properties=a.properties),n.options.resubscribe){p('subscribe :: resubscribe true')
const r=[]
i.forEach(function(e){var t
0<n.options.reconnectPeriod&&(t={qos:e.qos},5===l&&(t.nl=e.nl||!1,t.rap=e.rap||!1,t.rh=e.rh||0,t.properties=e.properties),n._resubscribeTopics[e.topic]=t,r.push(e.topic))}),n.messageIdToTopic[e.messageId]=r}return n.outgoing[e.messageId]={volatile:!0,cb:function(e,t){if(!e){var r=t.granted
for(let e=0;e<r.length;e+=1)i[e].qos=r[e]}s(e,i)}},p('subscribe :: call _sendPacket'),n._sendPacket(e),!0},(this._storeProcessing||0<this._storeProcessingQueue.length||!e())&&this._storeProcessingQueue.push({invoke:e,callback:s})):s(null,[])),this},S.prototype.unsubscribe=function(){const t=this,r=new Array(arguments.length)
for(let e=0;e<arguments.length;e++)r[e]=arguments[e]
let n=r.shift(),i=r.pop()||k,o=r.pop()
'string'==typeof n&&(n=[n]),'function'!=typeof i&&(o=i,i=k)
var e=h.validateTopics(n)
return null!==e?g(i,new Error('Invalid topic '+e)):!t._checkDisconnecting(i)&&(e=function(){var e=t._nextId()
return null===e?(p('No messageId left'),!1):(e={cmd:'unsubscribe',qos:1,messageId:e},'string'==typeof n?e.unsubscriptions=[n]:Array.isArray(n)&&(e.unsubscriptions=n),t.options.resubscribe&&e.unsubscriptions.forEach(function(e){delete t._resubscribeTopics[e]}),'object'==typeof o&&o.properties&&(e.properties=o.properties),t.outgoing[e.messageId]={volatile:!0,cb:i},p('unsubscribe: call _sendPacket'),t._sendPacket(e),!0)},this._storeProcessing||0<this._storeProcessingQueue.length||!e())&&this._storeProcessingQueue.push({invoke:e,callback:i}),this},S.prototype.end=function(e,t,r){const n=this
function i(){p('end :: (%s) :: finish :: calling _cleanUp with force %s',n.options.clientId,e),n._cleanUp(e,()=>{p('end :: finish :: calling process.nextTick on closeStores'),d(function(){p('end :: closeStores: closing incoming and outgoing stores'),n.disconnected=!0,n.incomingStore.close(function(t){n.outgoingStore.close(function(e){p('end :: closeStores: emitting end'),n.emit('end'),r&&(e=t||e,p('end :: closeStores: invoking callback with args'),r(e))})}),n._deferredReconnect&&n._deferredReconnect()}.bind(n))},t)}return p('end :: (%s)',this.options.clientId),null!=e&&'boolean'==typeof e||(r=t||k,t=e,e=!1,'object'==typeof t)||(r=t,t=null,'function'==typeof r)||(r=k),'object'!=typeof t&&(r=t,t=null),p('end :: cb? %s',!!r),r=r||k,this.disconnecting?r():(this._clearReconnect(),this.disconnecting=!0,!e&&0<Object.keys(this.outgoing).length?(p('end :: (%s) :: calling finish in 10ms once outgoing is empty',n.options.clientId),this.once('outgoingEmpty',setTimeout.bind(null,i,10))):(p('end :: (%s) :: immediately calling finish',n.options.clientId),i())),this},S.prototype.removeOutgoingMessage=function(e){const t=this.outgoing[e]?this.outgoing[e].cb:null
return delete this.outgoing[e],this.outgoingStore.del({messageId:e},function(){t(new Error('Message removed'))}),this},S.prototype.reconnect=function(e){p('client reconnect')
function t(){e?(r.options.incomingStore=e.incomingStore,r.options.outgoingStore=e.outgoingStore):(r.options.incomingStore=null,r.options.outgoingStore=null),r.incomingStore=r.options.incomingStore||new o,r.outgoingStore=r.options.outgoingStore||new o,r.disconnecting=!1,r.disconnected=!1,r._deferredReconnect=null,r._reconnect()}const r=this
return this.disconnecting&&!this.disconnected?this._deferredReconnect=t:t(),this},S.prototype._reconnect=function(){p('_reconnect: emitting reconnect to client'),this.emit('reconnect'),this.connected?(this.end(()=>{this._setupStream()}),p('client already connected. disconnecting first.')):(p('_reconnect: calling _setupStream'),this._setupStream())},S.prototype._setupReconnect=function(){const e=this
!e.disconnecting&&!e.reconnectTimer&&0<e.options.reconnectPeriod?(this.reconnecting||(p('_setupReconnect :: emit `offline` state'),this.emit('offline'),p('_setupReconnect :: set `reconnecting` to `true`'),this.reconnecting=!0),p('_setupReconnect :: setting reconnectTimer for %d ms',e.options.reconnectPeriod),e.reconnectTimer=setInterval(function(){p('reconnectTimer :: reconnect triggered!'),e._reconnect()},e.options.reconnectPeriod)):p('_setupReconnect :: doing nothing...')},S.prototype._clearReconnect=function(){p('_clearReconnect : clearing reconnect timer'),this.reconnectTimer&&(clearInterval(this.reconnectTimer),this.reconnectTimer=null)},S.prototype._cleanUp=function(e,t){var r,n=arguments[2]
t&&(p('_cleanUp :: done callback provided for on stream close'),this.stream.on('close',t)),p('_cleanUp :: forced? %s',e),e?(0===this.options.reconnectPeriod&&this.options.clean&&(r=this.outgoing)&&(p('flush: queue exists? %b',!!r),Object.keys(r).forEach(function(e){'function'==typeof r[e].cb&&(r[e].cb(new Error('Connection closed')),delete r[e])})),p('_cleanUp :: (%s) :: destroying stream',this.options.clientId),this.stream.destroy()):(n=f({cmd:'disconnect'},n),p('_cleanUp :: (%s) :: call _sendPacket with disconnect packet',this.options.clientId),this._sendPacket(n,g.bind(null,this.stream.end.bind(this.stream)))),this.disconnecting||(p('_cleanUp :: client not disconnecting. Clearing and resetting reconnect.'),this._clearReconnect(),this._setupReconnect()),null!==this.pingTimer&&(p('_cleanUp :: clearing pingTimer'),this.pingTimer.clear(),this.pingTimer=null),t&&!this.connected&&(p('_cleanUp :: (%s) :: removing stream `done` callback `close` listener',this.options.clientId),this.stream.removeListener('close',t),t())},S.prototype._sendPacket=function(e,t,r){p('_sendPacket :: (%s) ::  start',this.options.clientId),r=r||k,t=t||k
var n=function(t,r){if(5===t.options.protocolVersion&&'publish'===r.cmd){let e
r.properties&&(e=r.properties.topicAlias)
var n=r.topic.toString()
if(t.topicAliasSend)if(e){if(0!==n.length&&(p('applyTopicAlias :: register topic: %s - alias: %d',n,e),!t.topicAliasSend.put(n,e)))return p('applyTopicAlias :: error out of range. topic: %s - alias: %d',n,e),new Error('Sending Topic Alias out of range')}else 0!==n.length&&(t.options.autoAssignTopicAlias?(e=t.topicAliasSend.getAliasByTopic(n))?(r.topic='',r.properties=mr(br({},r.properties),{topicAlias:e}),p('applyTopicAlias :: auto assign(use) topic: %s - alias: %d',n,e)):(e=t.topicAliasSend.getLruAlias(),t.topicAliasSend.put(n,e),r.properties=mr(br({},r.properties),{topicAlias:e}),p('applyTopicAlias :: auto assign topic: %s - alias: %d',n,e)):t.options.autoUseTopicAlias&&(e=t.topicAliasSend.getAliasByTopic(n))&&(r.topic='',r.properties=mr(br({},r.properties),{topicAlias:e}),p('applyTopicAlias :: auto use topic: %s - alias: %d',n,e)))
else if(e)return p('applyTopicAlias :: error out of range. topic: %s - alias: %d',n,e),new Error('Sending Topic Alias out of range')}}(this,e)
if(n)t(n)
else{if(!this.connected)return'auth'===e.cmd?(this._shiftPingInterval(),void w(this,e,t)):(p('_sendPacket :: client not connected. Storing packet offline.'),void this._storePacket(e,t,r))
switch(this._shiftPingInterval(),e.cmd){case'publish':break
case'pubrel':return void _(this,e,t,r)
default:return void w(this,e,t)}switch(e.qos){case 2:case 1:_(this,e,t,r)
break
default:w(this,e,t)}p('_sendPacket :: (%s) ::  end',this.options.clientId)}},S.prototype._storePacket=function(e,t,r){p('_storePacket :: packet: %o',e),p('_storePacket :: cb? %s',!!t),r=r||k
let n=e
if('publish'===n.cmd){e=b(this,n=c(e))
if(e)return t&&t(e)}0===(n.qos||0)&&this.queueQoSZero||'publish'!==n.cmd?this.queue.push({packet:n,cb:t}):0<n.qos?(t=this.outgoing[n.messageId]?this.outgoing[n.messageId].cb:null,this.outgoingStore.put(n,function(e){if(e)return t&&t(e)
r()})):t&&t(new Error('No connection to broker'))},S.prototype._setupPingTimer=function(){p('_setupPingTimer :: keepalive %d (seconds)',this.options.keepalive)
const e=this
!this.pingTimer&&this.options.keepalive&&(this.pingResp=!0,this.pingTimer=t(function(){e._checkPing()},1e3*this.options.keepalive))},S.prototype._shiftPingInterval=function(){this.pingTimer&&this.options.keepalive&&this.options.reschedulePings&&this.pingTimer.reschedule(1e3*this.options.keepalive)},S.prototype._checkPing=function(){p('_checkPing :: checking ping...'),this.pingResp?(p('_checkPing :: ping response received. Clearing flag and sending `pingreq`'),this.pingResp=!1,this._sendPacket({cmd:'pingreq'})):(p('_checkPing :: calling _cleanUp with force true'),this._cleanUp(!0))},S.prototype._handlePingresp=function(){this.pingResp=!0},S.prototype._handleConnack=function(e){p('_handleConnack')
var t=this.options,r=5===t.protocolVersion?e.reasonCode:e.returnCode
if(clearTimeout(this.connackTimer),delete this.topicAliasSend,e.properties){if(e.properties.topicAliasMaximum){if(65535<e.properties.topicAliasMaximum)return void this.emit('error',new Error('topicAliasMaximum from broker is out of range'))
0<e.properties.topicAliasMaximum&&(this.topicAliasSend=new i(e.properties.topicAliasMaximum))}e.properties.serverKeepAlive&&t.keepalive&&(t.keepalive=e.properties.serverKeepAlive,this._shiftPingInterval()),e.properties.maximumPacketSize&&(t.properties||(t.properties={}),t.properties.maximumPacketSize=e.properties.maximumPacketSize)}0===r?(this.reconnecting=!1,this._onConnect(e)):0<r&&((t=new Error('Connection refused: '+m[r])).code=r,this.emit('error',t))},S.prototype._handleAuth=function(e){const t=this.options.protocolVersion,r=5===t?e.reasonCode:e.returnCode
var n
if(5!==t)(n=new Error('Protocol error: Auth packets are only supported in MQTT 5. Your version:'+t)).code=r,this.emit('error',n)
else{const i=this
this.handleAuth(e,function(e,t){e?i.emit('error',e):24===r?(i.reconnecting=!1,i._sendPacket(t)):(t=new Error('Connection refused: '+m[r]),e.code=r,i.emit('error',t))})}},S.prototype.handleAuth=function(e,t){t()},S.prototype._handlePublish=function(r,n){p('_handlePublish: packet %o',r),n=typeof n<'u'?n:k
let i=r.topic.toString()
const o=r.payload,e=r.qos,s=r.messageId,a=this,t=this.options,l=[0,16,128,131,135,144,145,151,153]
if(5===this.options.protocolVersion){let e
if(typeof(e=r.properties?r.properties.topicAlias:e)<'u')if(0===i.length){if(!(0<e&&e<=65535))return p('_handlePublish :: topic alias out of range. alias: %d',e),void this.emit('error',new Error('Received Topic Alias is out of range'))
var u=this.topicAliasRecv.getTopicByAlias(e)
if(!u)return p('_handlePublish :: unregistered topic alias. alias: %d',e),void this.emit('error',new Error('Received unregistered Topic Alias'))
i=u,p('_handlePublish :: topic complemented by alias. topic: %s - alias: %d',i,e)}else{if(!this.topicAliasRecv.put(i,e))return p('_handlePublish :: topic alias out of range. alias: %d',e),void this.emit('error',new Error('Received Topic Alias is out of range'))
p('_handlePublish :: registered topic: %s - alias: %d',i,e)}}switch(p('_handlePublish: qos %d',e),e){case 2:t.customHandleAcks(i,o,r,function(e,t){return e instanceof Error||(t=e,e=null),e?a.emit('error',e):-1===l.indexOf(t)?a.emit('error',new Error('Wrong reason code for pubrec')):void(t?a._sendPacket({cmd:'pubrec',messageId:s,reasonCode:t},n):a.incomingStore.put(r,function(){a._sendPacket({cmd:'pubrec',messageId:s},n)}))})
break
case 1:t.customHandleAcks(i,o,r,function(e,t){return e instanceof Error||(t=e,e=null),e?a.emit('error',e):-1===l.indexOf(t)?a.emit('error',new Error('Wrong reason code for puback')):(t||a.emit('message',i,o,r),void a.handleMessage(r,function(e){if(e)return n&&n(e)
a._sendPacket({cmd:'puback',messageId:s,reasonCode:t},n)}))})
break
case 0:this.emit('message',i,o,r),this.handleMessage(r,n)
break
default:p('_handlePublish: unknown QoS. Doing nothing.')}},S.prototype.handleMessage=function(e,t){t()},S.prototype._handleAck=function(t){var r,n=t.messageId,e=t.cmd
const i=this.outgoing[n]?this.outgoing[n].cb:null,o=this
let s
if(i){switch(p('_handleAck :: packet type',e),e){case'pubcomp':case'puback':var a=t.reasonCode
a&&0<a&&16!==a&&((s=new Error('Publish error: '+m[a])).code=a,i(s,t)),delete this.outgoing[n],this.outgoingStore.del(t,i),this.messageIdProvider.deallocate(n),this._invokeStoreProcessingQueue()
break
case'pubrec':var a={cmd:'pubrel',qos:2,messageId:n},l=t.reasonCode
l&&0<l&&16!==l?((s=new Error('Publish error: '+m[l])).code=l,i(s,t)):this._sendPacket(a)
break
case'suback':delete this.outgoing[n],this.messageIdProvider.deallocate(n)
for(let e=0;e<t.granted.length;e++)128&t.granted[e]&&(r=this.messageIdToTopic[n])&&r.forEach(function(e){delete o._resubscribeTopics[e]})
this._invokeStoreProcessingQueue(),i(null,t)
break
case'unsuback':delete this.outgoing[n],this.messageIdProvider.deallocate(n),this._invokeStoreProcessingQueue(),i(null)
break
default:o.emit('error',new Error('unrecognized packet type'))}this.disconnecting&&0===Object.keys(this.outgoing).length&&this.emit('outgoingEmpty')}else p('_handleAck :: Server sent an ack in error. Ignoring.')},S.prototype._handlePubrel=function(e,r){p('handling pubrel packet'),r=typeof r<'u'?r:k
const t=e.messageId,n=this,i={cmd:'pubcomp',messageId:t}
n.incomingStore.get(e,function(e,t){e?n._sendPacket(i,r):(n.emit('message',t.topic,t.payload,t),n.handleMessage(t,function(e){if(e)return r(e)
n.incomingStore.del(t,k),n._sendPacket(i,r)}))})},S.prototype._handleDisconnect=function(e){this.emit('disconnect',e)},S.prototype._nextId=function(){return this.messageIdProvider.allocate()},S.prototype.getLastMessageId=function(){return this.messageIdProvider.getLastAllocated()},S.prototype._resubscribe=function(){p('_resubscribe')
var t=Object.keys(this._resubscribeTopics)
if(!this._firstConnection&&(this.options.clean||5===this.options.protocolVersion&&!this.connackPacket.sessionPresent)&&0<t.length)if(this.options.resubscribe)if(5===this.options.protocolVersion){p('_resubscribe: protocolVersion 5')
for(let e=0;e<t.length;e++){var r={}
r[t[e]]=this._resubscribeTopics[t[e]],r.resubscribe=!0,this.subscribe(r,{properties:r[t[e]].properties})}}else this._resubscribeTopics.resubscribe=!0,this.subscribe(this._resubscribeTopics)
else this._resubscribeTopics={}
this._firstConnection=!1},S.prototype._onConnect=function(o){if(this.disconnected)this.emit('connect',o)
else{const s=this
this.connackPacket=o,this.messageIdProvider.clear(),this._setupPingTimer(),this.connected=!0,!function r(){let t=s.outgoingStore.createStream()
function n(){s._storeProcessing=!1,s._packetIdsDuringStoreProcessing={}}function i(){t.destroy(),t=null,s._flushStoreProcessingQueue(),n()}s.once('close',i),t.on('error',function(e){n(),s._flushStoreProcessingQueue(),s.removeListener('close',i),s.emit('error',e)}),t.on('end',function(){let e=!0
for(const t in s._packetIdsDuringStoreProcessing)if(!s._packetIdsDuringStoreProcessing[t]){e=!1
break}e?(n(),s.removeListener('close',i),s._invokeAllStoreProcessingQueue(),s.emit('connect',o)):r()}),function n(){if(t){s._storeProcessing=!0
var e=t.read(1)
let r
e?s._packetIdsDuringStoreProcessing[e.messageId]?n():s.disconnecting||s.reconnectTimer?t.destroy&&t.destroy():(r=s.outgoing[e.messageId]?s.outgoing[e.messageId].cb:null,s.outgoing[e.messageId]={volatile:!1,cb:function(e,t){r&&r(e,t),n()}},s._packetIdsDuringStoreProcessing[e.messageId]=!0,s.messageIdProvider.register(e.messageId)?s._sendPacket(e):p('messageId: %d has already used.',e.messageId)):t.once('readable',n)}}()}()}},S.prototype._invokeStoreProcessingQueue=function(){if(0<this._storeProcessingQueue.length){var e=this._storeProcessingQueue[0]
if(e&&e.invoke())return this._storeProcessingQueue.shift(),!0}return!1},S.prototype._invokeAllStoreProcessingQueue=function(){for(;this._invokeStoreProcessingQueue(););},S.prototype._flushStoreProcessingQueue=function(){for(const e of this._storeProcessingQueue)e.cbStorePut&&e.cbStorePut(new Error('Connection closed')),e.callback&&e.callback(new Error('Connection closed'))
this._storeProcessingQueue.splice(0)},T.exports=S}.call(this)}.call(this,C('_process'),typeof ze<'u'?ze:typeof self<'u'?self:typeof window<'u'?window:{})},{'./default-message-id-provider':7,'./store':8,'./topic-alias-recv':9,'./topic-alias-send':10,'./validations':11,_process:50,debug:18,events:22,inherits:24,'mqtt-packet':40,'readable-stream':69,reinterval:70,'rfdc/default':71,xtend:81}],2:[function(e,t,r){const i=e('buffer')['Buffer'],o=e('readable-stream').Transform,s=e('duplexify')
let a,l,u,c=!1
t.exports=function(e,t){var r,n
if(t.hostname=t.hostname||t.host,t.hostname)return r='MQIsdp'===t.protocolId&&3===t.protocolVersion?'mqttv3.1':'mqtt',(n=t).hostname||(n.hostname='localhost'),n.path||(n.path='/'),n.wsOptions||(n.wsOptions={}),n=function(e,t){var r='alis'===e.protocol?'wss':'ws'
let n=r+'://'+e.hostname+e.path
return e.port&&80!==e.port&&443!==e.port&&(n=r+'://'+e.hostname+':'+e.port+e.path),n='function'==typeof e.transformWsUrl?e.transformWsUrl(n,e,t):n}(t,e),(a=t.my).connectSocket({url:n,protocols:r}),l=((e=new o)._write=function(e,t,r){a.sendSocketMessage({data:e.buffer,success:function(){r()},fail:function(){r(new Error)}})},e._flush=function(e){a.closeSocket({success:function(){e()}})},e),u=s.obj(),c||(c=!0,a.onSocketOpen(function(){u.setReadable(l),u.setWritable(l),u.emit('connect')}),a.onSocketMessage(function(e){if('string'==typeof e.data){var t=i.from(e.data,'base64')
l.push(t)}else{const r=new FileReader
r.addEventListener('load',function(){let e=r.result
e=e instanceof ArrayBuffer?i.from(e):i.from(e,'utf8'),l.push(e)}),r.readAsArrayBuffer(e.data)}}),a.onSocketClose(function(){u.end(),u.destroy()}),a.onSocketError(function(e){u.destroy(e)})),u
throw new Error('Could not determine host. Specify host manually.')}},{buffer:17,duplexify:20,'readable-stream':69}],3:[function(e,t,r){const n=e('net'),i=e('debug')('mqttjs:tcp')
t.exports=function(e,t){t.port=t.port||1883,t.hostname=t.hostname||t.host||'localhost'
var r=t.port,t=t.hostname
return i('port %d and host %s',r,t),n.createConnection(r,t)}},{debug:18,net:16}],4:[function(e,t,r){const i=e('tls'),o=e('net'),s=e('debug')('mqttjs:tls')
t.exports=function(t,r){r.port=r.port||8883,r.host=r.hostname||r.host||'localhost',0===o.isIP(r.host)&&(r.servername=r.host),r.rejectUnauthorized=!1!==r.rejectUnauthorized,delete r.path,s('port %d host %s rejectUnauthorized %b',r.port,r.host,r.rejectUnauthorized)
const n=i.connect(r)
function e(e){r.rejectUnauthorized&&t.emit('error',e),n.end()}return n.on('secureConnect',function(){r.rejectUnauthorized&&!n.authorized?n.emit('error',new Error('TLS not authorized')):n.removeListener('error',e)}),n.on('error',e),n}},{debug:18,net:16,tls:16}],5:[function(r,i,e){!function(t){!function(){const g=r('buffer')['Buffer'],a=r('ws'),y=r('debug')('mqttjs:ws'),v=r('duplexify'),m=r('readable-stream').Transform,e=['rejectUnauthorized','ca','cert','key','pfx','passphrase'],n=typeof t<'u'&&'browser'===t.title||'function'==typeof __webpack_require__
function b(e,t){let r=e.protocol+'://'+e.hostname+':'+e.port+e.path
return r='function'==typeof e.transformWsUrl?e.transformWsUrl(r,e,t):r}function w(t){const r=t
return t.hostname||(r.hostname='localhost'),t.port||('wss'===t.protocol?r.port=443:r.port=80),t.path||(r.path='/'),t.wsOptions||(r.wsOptions={}),n||'wss'!==t.protocol||e.forEach(function(e){Object.prototype.hasOwnProperty.call(t,e)&&!Object.prototype.hasOwnProperty.call(t.wsOptions,e)&&(r.wsOptions[e]=t[e])}),r}n?i.exports=function(e,t){y('browserStreamBuilder')
let r
const i=function(e){if((e=w(e)).hostname||(e.hostname=e.host),!e.hostname){if('u'<typeof document)throw new Error('Could not determine host. Specify host manually.')
var t=new URL(document.URL)
e.hostname=t.hostname,e.port||(e.port=t.port)}return void 0===e.objectMode&&(e.objectMode=!(!0===e.binary||void 0===e.binary)),e}(t).browserBufferSize||524288,o=t.browserBufferTimeout||1e3,s=!t.objectMode,a=(e=e,l='MQIsdp'===(u=t).protocolId&&3===u.protocolVersion?'mqttv3.1':'mqtt',u=b(u,e),(e=new WebSocket(u,[l])).binaryType='arraybuffer',e),n=function(e,t,r){e=new m({objectModeMode:e.objectMode})
return e._write=t,e._flush=r,e}(t,function e(t,r,n){a.bufferedAmount>i&&setTimeout(e,o,t,r,n),s&&'string'==typeof t&&(t=g.from(t,'utf8'))
try{a.send(t)}catch(e){return n(e)}n()},function(e){a.close(),e()})
t.objectMode||(n._writev=d),n.on('close',()=>{a.close()})
var l,u=typeof a.addEventListener<'u'
function c(){r.setReadable(n),r.setWritable(n),r.emit('connect')}function h(){r.end(),r.destroy()}function f(e){r.destroy(e)}function p(e){let t=e.data
t=t instanceof ArrayBuffer?g.from(t):g.from(t,'utf8'),n.push(t)}function d(t,e){var r=new Array(t.length)
for(let e=0;e<t.length;e++)'string'==typeof t[e].chunk?r[e]=g.from(t[e],'utf8'):r[e]=t[e].chunk
this._write(g.concat(r),'binary',e)}return a.readyState===a.OPEN?r=n:(r=r=v(void 0,void 0,t),t.objectMode||(r._writev=d),u?a.addEventListener('open',c):a.onopen=c),r.socket=a,u?(a.addEventListener('close',h),a.addEventListener('error',f),a.addEventListener('message',p)):(a.onclose=h,a.onerror=f,a.onmessage=p),r}:i.exports=function(e,t){y('streamBuilder')
const r=w(t),n=b(r,e),i=(t=n,e=r,y('createWebSocket'),y('protocol: '+e.protocolId+' '+e.protocolVersion),s='MQIsdp'===e.protocolId&&3===e.protocolVersion?'mqttv3.1':'mqtt',y('creating new Websocket for url: '+t+' and protocol: '+s),new a(t,[s],e.wsOptions)),o=a.createWebSocketStream(i,r.wsOptions)
var s
return o.url=n,i.on('close',()=>{o.destroy()}),o}}.call(this)}.call(this,r('_process'))},{_process:50,buffer:17,debug:18,duplexify:20,'readable-stream':69,ws:80}],6:[function(e,t,r){const o=e('buffer')['Buffer'],s=e('readable-stream').Transform,a=e('duplexify')
let l,u,c
t.exports=function(e,t){if(t.hostname=t.hostname||t.host,!t.hostname)throw new Error('Could not determine host. Specify host manually.')
var r='MQIsdp'===t.protocolId&&3===t.protocolVersion?'mqttv3.1':'mqtt',n=((n=t).hostname||(n.hostname='localhost'),n.path||(n.path='/'),n.wsOptions||(n.wsOptions={}),function(e,t){var r='wxs'===e.protocol?'wss':'ws'
let n=r+'://'+e.hostname+e.path
return e.port&&80!==e.port&&443!==e.port&&(n=r+'://'+e.hostname+':'+e.port+e.path),n='function'==typeof e.transformWsUrl?e.transformWsUrl(n,e,t):n}(t,e))
l=wx.connectSocket({url:n,protocols:[r]}),u=((t=new s)._write=function(e,t,r){l.send({data:e.buffer,success:function(){r()},fail:function(e){r(new Error(e))}})},t._flush=function(e){l.close({success:function(){e()}})},t),(c=a.obj())._destroy=function(e,t){l.close({success:function(){t&&t(e)}})}
const i=c.destroy
return c.destroy=function(){c.destroy=i
const e=this
setTimeout(function(){l.close({fail:function(){e._destroy(new Error)}})},0)}.bind(c),l.onOpen(function(){c.setReadable(u),c.setWritable(u),c.emit('connect')}),l.onMessage(function(e){let t=e.data
t=t instanceof ArrayBuffer?o.from(t):o.from(t,'utf8'),u.push(t)}),l.onClose(function(){c.end(),c.destroy()}),l.onError(function(e){c.destroy(new Error(e.errMsg))}),c}},{buffer:17,duplexify:20,'readable-stream':69}],7:[function(e,t,r){function n(){if(!(this instanceof n))return new n
this.nextId=Math.max(1,Math.floor(65535*Math.random()))}n.prototype.allocate=function(){var e=this.nextId++
return 65536===this.nextId&&(this.nextId=1),e},n.prototype.getLastAllocated=function(){return 1===this.nextId?65535:this.nextId-1},n.prototype.register=function(e){return!0},n.prototype.deallocate=function(e){},n.prototype.clear=function(){},t.exports=n},{}],8:[function(e,t,r){const n=e('xtend'),i=e('readable-stream').Readable,o={objectMode:!0},s={clean:!0}
function a(e){if(!(this instanceof a))return new a(e)
this.options=e||{},this.options=n(s,e),this._inflights=new Map}a.prototype.put=function(e,t){return this._inflights.set(e.messageId,e),t&&t(),this},a.prototype.createStream=function(){const e=new i(o),r=[]
let t=!1,n=0
return this._inflights.forEach(function(e,t){r.push(e)}),e._read=function(){!t&&n<r.length?this.push(r[n++]):this.push(null)},e.destroy=function(){if(!t){const e=this
t=!0,setTimeout(function(){e.emit('close')},0)}},e},a.prototype.del=function(e,t){return(e=this._inflights.get(e.messageId))?(this._inflights.delete(e.messageId),t(null,e)):t&&t(new Error('missing packet')),this},a.prototype.get=function(e,t){return(e=this._inflights.get(e.messageId))?t(null,e):t&&t(new Error('missing packet')),this},a.prototype.close=function(e){this.options.clean&&(this._inflights=null),e&&e()},t.exports=a},{'readable-stream':69,xtend:81}],9:[function(e,t,r){function n(e){if(!(this instanceof n))return new n(e)
this.aliasToTopic={},this.max=e}n.prototype.put=function(e,t){return!(0===t||t>this.max||(this.aliasToTopic[t]=e,this.length=Object.keys(this.aliasToTopic).length,0))},n.prototype.getTopicByAlias=function(e){return this.aliasToTopic[e]},n.prototype.clear=function(){this.aliasToTopic={}},t.exports=n},{}],10:[function(e,t,r){const n=e('lru-cache'),i=e('number-allocator').NumberAllocator
function o(e){if(!(this instanceof o))return new o(e)
0<e&&(this.aliasToTopic=new n({max:e}),this.topicToAlias={},this.numberAllocator=new i(1,e),this.max=e,this.length=0)}o.prototype.put=function(e,t){var r
return!(0===t||t>this.max||((r=this.aliasToTopic.get(t))&&delete this.topicToAlias[r],this.aliasToTopic.set(t,e),this.topicToAlias[e]=t,this.numberAllocator.use(t),this.length=this.aliasToTopic.length,0))},o.prototype.getTopicByAlias=function(e){return this.aliasToTopic.get(e)},o.prototype.getAliasByTopic=function(e){e=this.topicToAlias[e]
return typeof e<'u'&&this.aliasToTopic.get(e),e},o.prototype.clear=function(){this.aliasToTopic.reset(),this.topicToAlias={},this.numberAllocator.clear(),this.length=0},o.prototype.getLruAlias=function(){return this.numberAllocator.firstVacant()||this.aliasToTopic.keys()[this.aliasToTopic.length-1]},t.exports=o},{'lru-cache':37,'number-allocator':46}],11:[function(e,t,r){t.exports={validateTopics:function(t){if(0===t.length)return'empty_topic_list'
for(let e=0;e<t.length;e++)if(!function(e){var t=e.split('/')
for(let e=0;e<t.length;e++)if('+'!==t[e]){if('#'===t[e])return e===t.length-1
if(-1!==t[e].indexOf('+')||-1!==t[e].indexOf('#'))return}return 1}(t[e]))return t[e]
return null}}},{}],12:[function(n,u,e){!function(r){!function(){const i=n('../client'),e=n('../store'),o=n('url'),s=n('xtend'),a=n('debug')('mqttjs'),l={}
function t(e,t){if(a('connecting to an MQTT broker...'),'object'!=typeof e||t||(t=e,e=null),t=t||{},e){e=o.parse(e,!0)
if(null!=e.port&&(e.port=Number(e.port)),null===(t=s(e,t)).protocol)throw new Error('Missing protocol')
t.protocol=t.protocol.replace(/:$/,'')}if((e=t).auth&&((r=e.auth.match(/^(.+):(.+)$/))?(e.username=r[1],e.password=r[2]):e.username=e.auth),t.query&&'string'==typeof t.query.clientId&&(t.clientId=t.query.clientId),t.cert&&t.key){if(!t.protocol)throw new Error('Missing secure protocol key')
if(-1===['mqtts','wss','wxs','alis'].indexOf(t.protocol))switch(t.protocol){case'mqtt':t.protocol='mqtts'
break
case'ws':t.protocol='wss'
break
case'wx':t.protocol='wxs'
break
case'ali':t.protocol='alis'
break
default:throw new Error('Unknown protocol for secure connection: "'+t.protocol+'"!')}}if(!l[t.protocol]){const n=-1!==['mqtts','wss'].indexOf(t.protocol)
t.protocol=['mqtt','mqtts','ws','wss','wx','wxs','ali','alis'].filter(function(e,t){return(!n||t%2!=0)&&'function'==typeof l[e]})[0]}if(!1===t.clean&&!t.clientId)throw new Error('Missing clientId for unclean clients')
t.protocol&&(t.defaultProtocol=t.protocol)
var r=new i(function(e){return t.servers&&(e._reconnectCount&&e._reconnectCount!==t.servers.length||(e._reconnectCount=0),t.host=t.servers[e._reconnectCount].host,t.port=t.servers[e._reconnectCount].port,t.protocol=t.servers[e._reconnectCount].protocol||t.defaultProtocol,t.hostname=t.host,e._reconnectCount++),a('calling streambuilder for',t.protocol),l[t.protocol](e,t)},t)
return r.on('error',function(){}),r}typeof r<'u'&&'browser'!==r.title||'function'!=typeof __webpack_require__?(l.mqtt=n('./tcp'),l.tcp=n('./tcp'),l.ssl=n('./tls'),l.tls=n('./tls'),l.mqtts=n('./tls')):(l.wx=n('./wx'),l.wxs=n('./wx'),l.ali=n('./ali'),l.alis=n('./ali')),l.ws=n('./ws'),l.wss=n('./ws'),u.exports=t,u.exports.connect=t,u.exports.MqttClient=i,u.exports.Store=e}.call(this)}.call(this,n('_process'))},{'../client':1,'../store':8,'./ali':2,'./tcp':3,'./tls':4,'./ws':5,'./wx':6,_process:50,debug:18,url:76,xtend:81}],13:[function(e,t,r){r.byteLength=function(e){var e=c(e),t=e[0],e=e[1]
return 3*(t+e)/4-e},r.toByteArray=function(e){var t,r,n=c(e),i=n[0],n=n[1],o=new u(function(e,t){return 3*(e+t)/4-t}(i,n)),s=0,a=0<n?i-4:i
for(r=0;r<a;r+=4)t=l[e.charCodeAt(r)]<<18|l[e.charCodeAt(r+1)]<<12|l[e.charCodeAt(r+2)]<<6|l[e.charCodeAt(r+3)],o[s++]=t>>16&255,o[s++]=t>>8&255,o[s++]=255&t
return 2===n&&(t=l[e.charCodeAt(r)]<<2|l[e.charCodeAt(r+1)]>>4,o[s++]=255&t),1===n&&(t=l[e.charCodeAt(r)]<<10|l[e.charCodeAt(r+1)]<<4|l[e.charCodeAt(r+2)]>>2,o[s++]=t>>8&255,o[s++]=255&t),o},r.fromByteArray=function(e){for(var t,r=e.length,n=r%3,i=[],o=0,s=r-n;o<s;o+=16383)i.push(function(e,t,r){for(var n,i=[],o=t;o<r;o+=3)n=(e[o]<<16&16711680)+(e[o+1]<<8&65280)+(255&e[o+2]),i.push(function(e){return a[e>>18&63]+a[e>>12&63]+a[e>>6&63]+a[63&e]}(n))
return i.join('')}(e,o,s<o+16383?s:o+16383))
return 1==n?(t=e[r-1],i.push(a[t>>2]+a[t<<4&63]+'==')):2==n&&(t=(e[r-2]<<8)+e[r-1],i.push(a[t>>10]+a[t>>4&63]+a[t<<2&63]+'=')),i.join('')}
for(var a=[],l=[],u=typeof Uint8Array<'u'?Uint8Array:Array,n='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',i=0,o=n.length;i<o;++i)a[i]=n[i],l[n.charCodeAt(i)]=i
function c(e){var t=e.length
if(0<t%4)throw new Error('Invalid string. Length must be a multiple of 4')
e=e.indexOf('='),t=(e=-1===e?t:e)===t?0:4-e%4
return[e,t]}l['-'.charCodeAt(0)]=62,l['_'.charCodeAt(0)]=63},{}],14:[function(e,t,r){const h=e('buffer')['Buffer'],n=Symbol.for('BufferList')
function i(e){if(!(this instanceof i))return new i(e)
i._init.call(this,e)}i._init=function(e){Object.defineProperty(this,n,{value:!0}),this._bufs=[],this.length=0,e&&this.append(e)},i.prototype._new=function(e){return new i(e)},i.prototype._offset=function(t){if(0===t)return[0,0]
let r=0
for(let e=0;e<this._bufs.length;e++){var n=r+this._bufs[e].length
if(t<n||e===this._bufs.length-1)return[e,t-r]
r=n}},i.prototype._reverseOffset=function(e){var t=e[0]
let r=e[1]
for(let e=0;e<t;e++)r+=this._bufs[e].length
return r},i.prototype.get=function(e){if(!(e>this.length||e<0))return e=this._offset(e),this._bufs[e[0]][e[1]]},i.prototype.slice=function(e,t){return'number'==typeof e&&e<0&&(e+=this.length),'number'==typeof t&&t<0&&(t+=this.length),this.copy(null,0,e,t)},i.prototype.copy=function(t,e,r,n){if(('number'!=typeof n||n>this.length)&&(n=this.length),(r='number'!=typeof r||r<0?0:r)>=this.length||n<=0)return t||h.alloc(0)
var i=!!t,o=this._offset(r),s=n-r
let a=s,l=i&&e||0,u=o[1]
if(0===r&&n===this.length){if(!i)return 1===this._bufs.length?this._bufs[0]:h.concat(this._bufs,this.length)
for(let e=0;e<this._bufs.length;e++)this._bufs[e].copy(t,l),l+=this._bufs[e].length
return t}if(a<=this._bufs[o[0]].length-u)return i?this._bufs[o[0]].copy(t,e,u,u+a):this._bufs[o[0]].slice(u,u+a)
i||(t=h.allocUnsafe(s))
for(let e=o[0];e<this._bufs.length;e++){var c=this._bufs[e].length-u
if(!(a>c)){this._bufs[e].copy(t,l,u,u+a),l+=c
break}this._bufs[e].copy(t,l,u),l+=c,a-=c,u=u&&0}return t.length>l?t.slice(0,l):t},i.prototype.shallowSlice=function(e,t){var r
return t='number'!=typeof t?this.length:t,(e=e||0)<0&&(e+=this.length),t<0&&(t+=this.length),e===t?this._new():(e=this._offset(e),t=this._offset(t),r=this._bufs.slice(e[0],t[0]+1),0===t[1]?r.pop():r[r.length-1]=r[r.length-1].slice(0,t[1]),0!==e[1]&&(r[0]=r[0].slice(e[1])),this._new(r))},i.prototype.toString=function(e,t,r){return this.slice(t,r).toString(e)},i.prototype.consume=function(e){if(e=Math.trunc(e),!(Number.isNaN(e)||e<=0))for(;this._bufs.length;){if(!(e>=this._bufs[0].length)){this._bufs[0]=this._bufs[0].slice(e),this.length-=e
break}e-=this._bufs[0].length,this.length-=this._bufs[0].length,this._bufs.shift()}return this},i.prototype.duplicate=function(){var t=this._new()
for(let e=0;e<this._bufs.length;e++)t.append(this._bufs[e])
return t},i.prototype.append=function(t){if(null!=t)if(t.buffer)this._appendBuffer(h.from(t.buffer,t.byteOffset,t.byteLength))
else if(Array.isArray(t))for(let e=0;e<t.length;e++)this.append(t[e])
else if(this._isBufferList(t))for(let e=0;e<t._bufs.length;e++)this.append(t._bufs[e])
else'number'==typeof t&&(t=t.toString()),this._appendBuffer(h.from(t))
return this},i.prototype._appendBuffer=function(e){this._bufs.push(e),this.length+=e.length},i.prototype.indexOf=function(e,t,r){if(void 0===r&&'string'==typeof t&&(r=t,t=void 0),'function'==typeof e||Array.isArray(e))throw new TypeError('The "value" argument must be one of type string, Buffer, BufferList, or Uint8Array.')
if('number'==typeof e?e=h.from([e]):'string'==typeof e?e=h.from(e,r):this._isBufferList(e)?e=e.slice():Array.isArray(e.buffer)?e=h.from(e.buffer,e.byteOffset,e.byteLength):h.isBuffer(e)||(e=h.from(e)),t=Number(t||0),(t=(t=isNaN(t)?0:t)<0?this.length+t:t)<0&&(t=0),0===e.length)return t>this.length?this.length:t
r=this._offset(t)
let n=r[0],i=r[1]
for(;n<this._bufs.length;n++){for(var o=this._bufs[n];i<o.length;)if(o.length-i>=e.length){var s=o.indexOf(e,i)
if(-1!==s)return this._reverseOffset([n,s])
i=o.length-e.length+1}else{s=this._reverseOffset([n,i])
if(this._match(s,e))return s
i++}i=0}return-1},i.prototype._match=function(t,r){if(this.length-t<r.length)return!1
for(let e=0;e<r.length;e++)if(this.get(t+e)!==r[e])return!1
return!0}
{const o={readDoubleBE:8,readDoubleLE:8,readFloatBE:4,readFloatLE:4,readInt32BE:4,readInt32LE:4,readUInt32BE:4,readUInt32LE:4,readInt16BE:2,readInt16LE:2,readUInt16BE:2,readUInt16LE:2,readInt8:1,readUInt8:1,readIntBE:null,readIntLE:null,readUIntBE:null,readUIntLE:null}
for(const s in o)!function(r){null===o[r]?i.prototype[r]=function(e,t){return this.slice(e,e+t)[r](0,t)}:i.prototype[r]=function(e=0){return this.slice(e,e+o[r])[r](0)}}(s)}i.prototype._isBufferList=function(e){return e instanceof i||i.isBufferList(e)},i.isBufferList=function(e){return null!=e&&e[n]},t.exports=i},{buffer:17}],15:[function(e,t,r){const n=e('readable-stream').Duplex,i=e('inherits'),o=e('./BufferList')
function s(e){if(!(this instanceof s))return new s(e)
if('function'==typeof e){this._callback=e
const t=function(e){this._callback&&(this._callback(e),this._callback=null)}.bind(this)
this.on('pipe',function(e){e.on('error',t)}),this.on('unpipe',function(e){e.removeListener('error',t)}),e=null}o._init.call(this,e),n.call(this)}i(s,n),Object.assign(s.prototype,o.prototype),s.prototype._new=function(e){return new s(e)},s.prototype._write=function(e,t,r){this._appendBuffer(e),'function'==typeof r&&r()},s.prototype._read=function(e){if(!this.length)return this.push(null)
e=Math.min(e,this.length),this.push(this.slice(0,e)),this.consume(e)},s.prototype.end=function(e){n.prototype.end.call(this,e),this._callback&&(this._callback(null,this.slice()),this._callback=null)},s.prototype._destroy=function(e,t){this._bufs.length=0,this.length=0,t(e)},s.prototype._isBufferList=function(e){return e instanceof s||e instanceof o||s.isBufferList(e)},s.isBufferList=o.isBufferList,t.exports=s,t.exports.BufferListStream=s,t.exports.BufferList=o},{'./BufferList':14,inherits:24,'readable-stream':69}],16:[function(e,t,r){},{}],17:[function(O,e,R){!function(e){!function(){var E=O('base64-js'),o=O('ieee754'),t=(R.Buffer=h,R.SlowBuffer=function(e){return h.alloc(+(e=+e!=e?0:e))},R.INSPECT_MAX_BYTES=50,2147483647)
function l(e){if(t<e)throw new RangeError('The value "'+e+'" is invalid for option "size"')
e=new Uint8Array(e)
return e.__proto__=h.prototype,e}function h(e,t,r){if('number'!=typeof e)return n(e,t,r)
if('string'==typeof t)throw new TypeError('The "string" argument must be of type string. Received type number')
return s(e)}function n(e,t,r){if('string'==typeof e){var n=e,i=t
if(h.isEncoding(i='string'==typeof i&&''!==i?i:'utf8'))return o=0|f(n,i),s=l(o),s=(n=s.write(n,i))!==o?s.slice(0,n):s
throw new TypeError('Unknown encoding: '+i)}if(ArrayBuffer.isView(e))return u(e)
if(null==e)throw TypeError('The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type '+typeof e)
if(I(e,ArrayBuffer)||e&&I(e.buffer,ArrayBuffer)){var o=e,n=t,s=r
if(n<0||o.byteLength<n)throw new RangeError('"offset" is outside of buffer bounds')
if(o.byteLength<n+(s||0))throw new RangeError('"length" is outside of buffer bounds')
return(o=void 0===n&&void 0===s?new Uint8Array(o):void 0===s?new Uint8Array(o,n):new Uint8Array(o,n,s)).__proto__=h.prototype,o}if('number'==typeof e)throw new TypeError('The "value" argument must not be of type number. Received type number')
i=e.valueOf&&e.valueOf()
if(null!=i&&i!==e)return h.from(i,t,r)
var a=function(e){{var t,r
if(h.isBuffer(e))return t=0|c(e.length),0!==(r=l(t)).length&&e.copy(r,0,0,t),r}return void 0!==e.length?'number'!=typeof e.length||P(e.length)?l(0):u(e):'Buffer'===e.type&&Array.isArray(e.data)?u(e.data):void 0}(e)
if(a)return a
if(typeof Symbol<'u'&&null!=Symbol.toPrimitive&&'function'==typeof e[Symbol.toPrimitive])return h.from(e[Symbol.toPrimitive]('string'),t,r)
throw new TypeError('The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type '+typeof e)}function i(e){if('number'!=typeof e)throw new TypeError('"size" argument must be of type number')
if(e<0)throw new RangeError('The value "'+e+'" is invalid for option "size"')}function s(e){return i(e),l(e<0?0:0|c(e))}function u(e){for(var t=e.length<0?0:0|c(e.length),r=l(t),n=0;n<t;n+=1)r[n]=255&e[n]
return r}function c(e){if(t<=e)throw new RangeError('Attempt to allocate Buffer larger than maximum size: 0x'+t.toString(16)+' bytes')
return 0|e}function f(e,t){if(h.isBuffer(e))return e.length
if(ArrayBuffer.isView(e)||I(e,ArrayBuffer))return e.byteLength
if('string'!=typeof e)throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof e)
var r=e.length,n=2<arguments.length&&!0===arguments[2]
if(!n&&0===r)return 0
for(var i=!1;;)switch(t){case'ascii':case'latin1':case'binary':return r
case'utf8':case'utf-8':return T(e).length
case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':return 2*r
case'hex':return r>>>1
case'base64':return x(e).length
default:if(i)return n?-1:T(e).length
t=(''+t).toLowerCase(),i=!0}}function r(e,t,r){var n,i=!1
if((t=void 0===t||t<0?0:t)>this.length||(r=void 0===r||r>this.length?this.length:r)<=0||(r>>>=0)<=(t>>>=0))return''
for(e=e||'utf8';;)switch(e){case'hex':var o=this,s=t,a=r,l=o.length;(!a||a<0||l<a)&&(a=l)
for(var u='',c=s=!s||s<0?0:s;c<a;++c)u+=function(e){return e<16?'0'+e.toString(16):e.toString(16)}(o[c])
return u
case'utf8':case'utf-8':return C(this,t,r)
case'ascii':var h=this,l=t,f=r,p=''
f=Math.min(h.length,f)
for(var d=l;d<f;++d)p+=String.fromCharCode(127&h[d])
return p
case'latin1':case'binary':var g=this,s=t,y=r,v=''
y=Math.min(g.length,y)
for(var m=s;m<y;++m)v+=String.fromCharCode(g[m])
return v
case'base64':return b=this,n=r,0===(w=t)&&n===b.length?E.fromByteArray(b):E.fromByteArray(b.slice(w,n))
case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':for(var b=t,w=r,_=this.slice(b,w),k='',S=0;S<_.length;S+=2)k+=String.fromCharCode(_[S]+256*_[S+1])
return k
default:if(i)throw new TypeError('Unknown encoding: '+e)
e=(e+'').toLowerCase(),i=!0}}function a(e,t,r){var n=e[t]
e[t]=e[r],e[r]=n}function p(e,t,r,n,i){if(0===e.length)return-1
if('string'==typeof r?(n=r,r=0):2147483647<r?r=2147483647:r<-2147483648&&(r=-2147483648),(r=(r=P(r=+r)?i?0:e.length-1:r)<0?e.length+r:r)>=e.length){if(i)return-1
r=e.length-1}else if(r<0){if(!i)return-1
r=0}if('string'==typeof t&&(t=h.from(t,n)),h.isBuffer(t))return 0===t.length?-1:d(e,t,r,n,i)
if('number'==typeof t)return t&=255,'function'==typeof Uint8Array.prototype.indexOf?(i?Uint8Array.prototype.indexOf:Uint8Array.prototype.lastIndexOf).call(e,t,r):d(e,[t],r,n,i)
throw new TypeError('val must be string, number or Buffer')}function d(e,t,r,n,i){var o=1,s=e.length,a=t.length
if(void 0!==n&&('ucs2'===(n=String(n).toLowerCase())||'ucs-2'===n||'utf16le'===n||'utf-16le'===n)){if(e.length<2||t.length<2)return-1
s/=o=2,a/=2,r/=2}function l(e,t){return 1===o?e[t]:e.readUInt16BE(t*o)}if(i)for(var u=-1,c=r;c<s;c++)if(l(e,c)===l(t,-1===u?0:c-u)){if(c-(u=-1===u?c:u)+1===a)return u*o}else-1!==u&&(c-=c-u),u=-1
else for(c=r=s<r+a?s-a:r;0<=c;c--){for(var h=!0,f=0;f<a;f++)if(l(e,c+f)!==l(t,f)){h=!1
break}if(h)return c}return-1}function y(e,t,r,n){return A(function(e){for(var t=[],r=0;r<e.length;++r)t.push(255&e.charCodeAt(r))
return t}(t),e,r,n)}function v(e,t,r,n){return A(function(e,t){for(var r,n,i=[],o=0;o<e.length&&!((t-=2)<0);++o)r=e.charCodeAt(o),n=r>>8,i.push(r%256),i.push(n)
return i}(t,e.length-r),e,r,n)}function C(e,t,r){r=Math.min(e.length,r)
for(var n=[],i=t;i<r;){var o,s,a,l,u=e[i],c=null,h=239<u?4:223<u?3:191<u?2:1
if(i+h<=r)switch(h){case 1:u<128&&(c=u)
break
case 2:128==(192&(o=e[i+1]))&&127<(l=(31&u)<<6|63&o)&&(c=l)
break
case 3:o=e[i+1],s=e[i+2],128==(192&o)&&128==(192&s)&&2047<(l=(15&u)<<12|(63&o)<<6|63&s)&&(l<55296||57343<l)&&(c=l)
break
case 4:o=e[i+1],s=e[i+2],a=e[i+3],128==(192&o)&&128==(192&s)&&128==(192&a)&&65535<(l=(15&u)<<18|(63&o)<<12|(63&s)<<6|63&a)&&l<1114112&&(c=l)}null===c?(c=65533,h=1):65535<c&&(n.push((c-=65536)>>>10&1023|55296),c=56320|1023&c),n.push(c),i+=h}var f=n,p=f.length
if(p<=m)return String.fromCharCode.apply(String,f)
for(var d='',g=0;g<p;)d+=String.fromCharCode.apply(String,f.slice(g,g+=m))
return d}R.kMaxLength=t,!(h.TYPED_ARRAY_SUPPORT=function(){try{var e=new Uint8Array(1)
return e.__proto__={__proto__:Uint8Array.prototype,foo:function(){return 42}},42===e.foo()}catch{return!1}}())&&typeof console<'u'&&'function'==typeof console.error&&console.error('This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.'),Object.defineProperty(h.prototype,'parent',{enumerable:!0,get:function(){if(h.isBuffer(this))return this.buffer}}),Object.defineProperty(h.prototype,'offset',{enumerable:!0,get:function(){if(h.isBuffer(this))return this.byteOffset}}),typeof Symbol<'u'&&null!=Symbol.species&&h[Symbol.species]===h&&Object.defineProperty(h,Symbol.species,{value:null,configurable:!0,enumerable:!1,writable:!1}),h.poolSize=8192,h.from=n,h.prototype.__proto__=Uint8Array.prototype,h.__proto__=Uint8Array,h.alloc=function(e,t,r){return t=t,r=r,i(e=e),!(e<=0)&&void 0!==t?'string'==typeof r?l(e).fill(t,r):l(e).fill(t):l(e)},h.allocUnsafe=s,h.allocUnsafeSlow=s,h.isBuffer=function(e){return null!=e&&!0===e._isBuffer&&e!==h.prototype},h.compare=function(e,t){if(I(e,Uint8Array)&&(e=h.from(e,e.offset,e.byteLength)),I(t,Uint8Array)&&(t=h.from(t,t.offset,t.byteLength)),!h.isBuffer(e)||!h.isBuffer(t))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array')
if(e===t)return 0
for(var r=e.length,n=t.length,i=0,o=Math.min(r,n);i<o;++i)if(e[i]!==t[i]){r=e[i],n=t[i]
break}return r<n?-1:n<r?1:0},h.isEncoding=function(e){switch(String(e).toLowerCase()){case'hex':case'utf8':case'utf-8':case'ascii':case'latin1':case'binary':case'base64':case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':return!0
default:return!1}},h.concat=function(e,t){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers')
if(0===e.length)return h.alloc(0)
if(void 0===t)for(i=t=0;i<e.length;++i)t+=e[i].length
for(var r=h.allocUnsafe(t),n=0,i=0;i<e.length;++i){var o=e[i]
if(I(o,Uint8Array)&&(o=h.from(o)),!h.isBuffer(o))throw new TypeError('"list" argument must be an Array of Buffers')
o.copy(r,n),n+=o.length}return r},h.byteLength=f,h.prototype._isBuffer=!0,h.prototype.swap16=function(){var e=this.length
if(e%2!=0)throw new RangeError('Buffer size must be a multiple of 16-bits')
for(var t=0;t<e;t+=2)a(this,t,t+1)
return this},h.prototype.swap32=function(){var e=this.length
if(e%4!=0)throw new RangeError('Buffer size must be a multiple of 32-bits')
for(var t=0;t<e;t+=4)a(this,t,t+3),a(this,t+1,t+2)
return this},h.prototype.swap64=function(){var e=this.length
if(e%8!=0)throw new RangeError('Buffer size must be a multiple of 64-bits')
for(var t=0;t<e;t+=8)a(this,t,t+7),a(this,t+1,t+6),a(this,t+2,t+5),a(this,t+3,t+4)
return this},h.prototype.toLocaleString=h.prototype.toString=function(){var e=this.length
return 0===e?'':0===arguments.length?C(this,0,e):r.apply(this,arguments)},h.prototype.equals=function(e){if(h.isBuffer(e))return this===e||0===h.compare(this,e)
throw new TypeError('Argument must be a Buffer')},h.prototype.inspect=function(){var e='',t=R.INSPECT_MAX_BYTES,e=this.toString('hex',0,t).replace(/(.{2})/g,'$1 ').trim()
return this.length>t&&(e+=' ... '),'<Buffer '+e+'>'},h.prototype.compare=function(e,t,r,n,i){if(I(e,Uint8Array)&&(e=h.from(e,e.offset,e.byteLength)),!h.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e)
if(void 0===r&&(r=e?e.length:0),void 0===n&&(n=0),void 0===i&&(i=this.length),(t=void 0===t?0:t)<0||r>e.length||n<0||i>this.length)throw new RangeError('out of range index')
if(i<=n&&r<=t)return 0
if(i<=n)return-1
if(r<=t)return 1
if(this===e)return 0
for(var o=(i>>>=0)-(n>>>=0),s=(r>>>=0)-(t>>>=0),a=Math.min(o,s),l=this.slice(n,i),u=e.slice(t,r),c=0;c<a;++c)if(l[c]!==u[c]){o=l[c],s=u[c]
break}return o<s?-1:s<o?1:0},h.prototype.includes=function(e,t,r){return-1!==this.indexOf(e,t,r)},h.prototype.indexOf=function(e,t,r){return p(this,e,t,r,!0)},h.prototype.lastIndexOf=function(e,t,r){return p(this,e,t,r,!1)},h.prototype.write=function(e,t,r,n){if(void 0===t)n='utf8',r=this.length,t=0
else if(void 0===r&&'string'==typeof t)n=t,r=this.length,t=0
else{if(!isFinite(t))throw new Error('Buffer.write(string, encoding, offset[, length]) is no longer supported')
t>>>=0,isFinite(r)?(r>>>=0,void 0===n&&(n='utf8')):(n=r,r=void 0)}var i=this.length-t
if((void 0===r||i<r)&&(r=i),0<e.length&&(r<0||t<0)||t>this.length)throw new RangeError('Attempt to write outside buffer bounds')
n=n||'utf8'
for(var o,s,a,l=!1;;)switch(n){case'hex':var u=this,c=e,h=t,f=r,p=(h=Number(h)||0,u.length-h);(!f||p<(f=Number(f)))&&(f=p),(p=c.length)/2<f&&(f=p/2)
for(var d=0;d<f;++d){var g=parseInt(c.substr(2*d,2),16)
if(P(g))return d
u[h+d]=g}return d
case'utf8':case'utf-8':return p=t,a=r,A(T(e,(s=this).length-p),s,p,a)
case'ascii':return y(this,e,t,r)
case'latin1':case'binary':return y(this,e,t,r)
case'base64':return s=this,a=t,o=r,A(x(e),s,a,o)
case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':return v(this,e,t,r)
default:if(l)throw new TypeError('Unknown encoding: '+n)
n=(''+n).toLowerCase(),l=!0}},h.prototype.toJSON=function(){return{type:'Buffer',data:Array.prototype.slice.call(this._arr||this,0)}}
var m=4096
function g(e,t,r){if(e%1!=0||e<0)throw new RangeError('offset is not uint')
if(r<e+t)throw new RangeError('Trying to access beyond buffer length')}function b(e,t,r,n,i,o){if(!h.isBuffer(e))throw new TypeError('"buffer" argument must be a Buffer instance')
if(i<t||t<o)throw new RangeError('"value" argument is out of bounds')
if(r+n>e.length)throw new RangeError('Index out of range')}function w(e,t,r,n){if(r+n>e.length)throw new RangeError('Index out of range')
if(r<0)throw new RangeError('Index out of range')}function _(e,t,r,n,i){return t=+t,r>>>=0,i||w(e,0,r,4),o.write(e,t,r,n,23,4),r+4}function k(e,t,r,n,i){return t=+t,r>>>=0,i||w(e,0,r,8),o.write(e,t,r,n,52,8),r+8}h.prototype.slice=function(e,t){var r=this.length,r=((e=~~e)<0?(e+=r)<0&&(e=0):r<e&&(e=r),(t=void 0===t?r:~~t)<0?(t+=r)<0&&(t=0):r<t&&(t=r),t<e&&(t=e),this.subarray(e,t))
return r.__proto__=h.prototype,r},h.prototype.readUIntLE=function(e,t,r){e>>>=0,t>>>=0,r||g(e,t,this.length)
for(var n=this[e],i=1,o=0;++o<t&&(i*=256);)n+=this[e+o]*i
return n},h.prototype.readUIntBE=function(e,t,r){e>>>=0,t>>>=0,r||g(e,t,this.length)
for(var n=this[e+--t],i=1;0<t&&(i*=256);)n+=this[e+--t]*i
return n},h.prototype.readUInt8=function(e,t){return e>>>=0,t||g(e,1,this.length),this[e]},h.prototype.readUInt16LE=function(e,t){return e>>>=0,t||g(e,2,this.length),this[e]|this[e+1]<<8},h.prototype.readUInt16BE=function(e,t){return e>>>=0,t||g(e,2,this.length),this[e]<<8|this[e+1]},h.prototype.readUInt32LE=function(e,t){return e>>>=0,t||g(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+16777216*this[e+3]},h.prototype.readUInt32BE=function(e,t){return e>>>=0,t||g(e,4,this.length),16777216*this[e]+(this[e+1]<<16|this[e+2]<<8|this[e+3])},h.prototype.readIntLE=function(e,t,r){e>>>=0,t>>>=0,r||g(e,t,this.length)
for(var n=this[e],i=1,o=0;++o<t&&(i*=256);)n+=this[e+o]*i
return(i*=128)<=n&&(n-=Math.pow(2,8*t)),n},h.prototype.readIntBE=function(e,t,r){e>>>=0,t>>>=0,r||g(e,t,this.length)
for(var n=t,i=1,o=this[e+--n];0<n&&(i*=256);)o+=this[e+--n]*i
return(i*=128)<=o&&(o-=Math.pow(2,8*t)),o},h.prototype.readInt8=function(e,t){return e>>>=0,t||g(e,1,this.length),128&this[e]?-1*(255-this[e]+1):this[e]},h.prototype.readInt16LE=function(e,t){e>>>=0,t||g(e,2,this.length)
t=this[e]|this[e+1]<<8
return 32768&t?4294901760|t:t},h.prototype.readInt16BE=function(e,t){e>>>=0,t||g(e,2,this.length)
t=this[e+1]|this[e]<<8
return 32768&t?4294901760|t:t},h.prototype.readInt32LE=function(e,t){return e>>>=0,t||g(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},h.prototype.readInt32BE=function(e,t){return e>>>=0,t||g(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},h.prototype.readFloatLE=function(e,t){return e>>>=0,t||g(e,4,this.length),o.read(this,e,!0,23,4)},h.prototype.readFloatBE=function(e,t){return e>>>=0,t||g(e,4,this.length),o.read(this,e,!1,23,4)},h.prototype.readDoubleLE=function(e,t){return e>>>=0,t||g(e,8,this.length),o.read(this,e,!0,52,8)},h.prototype.readDoubleBE=function(e,t){return e>>>=0,t||g(e,8,this.length),o.read(this,e,!1,52,8)},h.prototype.writeUIntLE=function(e,t,r,n){e=+e,t>>>=0,r>>>=0,n||b(this,e,t,r,Math.pow(2,8*r)-1,0)
var i=1,o=0
for(this[t]=255&e;++o<r&&(i*=256);)this[t+o]=e/i&255
return t+r},h.prototype.writeUIntBE=function(e,t,r,n){e=+e,t>>>=0,r>>>=0,n||b(this,e,t,r,Math.pow(2,8*r)-1,0)
var i=r-1,o=1
for(this[t+i]=255&e;0<=--i&&(o*=256);)this[t+i]=e/o&255
return t+r},h.prototype.writeUInt8=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,1,255,0),this[t]=255&e,t+1},h.prototype.writeUInt16LE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,2,65535,0),this[t]=255&e,this[t+1]=e>>>8,t+2},h.prototype.writeUInt16BE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=255&e,t+2},h.prototype.writeUInt32LE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=255&e,t+4},h.prototype.writeUInt32BE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=255&e,t+4},h.prototype.writeIntLE=function(e,t,r,n){e=+e,t>>>=0,n||b(this,e,t,r,(n=Math.pow(2,8*r-1))-1,-n)
var i=0,o=1,s=0
for(this[t]=255&e;++i<r&&(o*=256);)e<0&&0===s&&0!==this[t+i-1]&&(s=1),this[t+i]=(e/o>>0)-s&255
return t+r},h.prototype.writeIntBE=function(e,t,r,n){e=+e,t>>>=0,n||b(this,e,t,r,(n=Math.pow(2,8*r-1))-1,-n)
var i=r-1,o=1,s=0
for(this[t+i]=255&e;0<=--i&&(o*=256);)e<0&&0===s&&0!==this[t+i+1]&&(s=1),this[t+i]=(e/o>>0)-s&255
return t+r},h.prototype.writeInt8=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,1,127,-128),this[t]=255&(e=e<0?255+e+1:e),t+1},h.prototype.writeInt16LE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,2,32767,-32768),this[t]=255&e,this[t+1]=e>>>8,t+2},h.prototype.writeInt16BE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=255&e,t+2},h.prototype.writeInt32LE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,4,2147483647,-2147483648),this[t]=255&e,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4},h.prototype.writeInt32BE=function(e,t,r){return e=+e,t>>>=0,r||b(this,e,t,4,2147483647,-2147483648),this[t]=(e=e<0?4294967295+e+1:e)>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=255&e,t+4},h.prototype.writeFloatLE=function(e,t,r){return _(this,e,t,!0,r)},h.prototype.writeFloatBE=function(e,t,r){return _(this,e,t,!1,r)},h.prototype.writeDoubleLE=function(e,t,r){return k(this,e,t,!0,r)},h.prototype.writeDoubleBE=function(e,t,r){return k(this,e,t,!1,r)},h.prototype.copy=function(e,t,r,n){if(!h.isBuffer(e))throw new TypeError('argument should be a Buffer')
if(r=r||0,n||0===n||(n=this.length),t>=e.length&&(t=e.length),(n=0<n&&n<r?r:n)===r||0===e.length||0===this.length)return 0
if((t=t||0)<0)throw new RangeError('targetStart out of bounds')
if(r<0||r>=this.length)throw new RangeError('Index out of range')
if(n<0)throw new RangeError('sourceEnd out of bounds')
n>this.length&&(n=this.length)
var i=(n=e.length-t<n-r?e.length-t+r:n)-r
if(this===e&&'function'==typeof Uint8Array.prototype.copyWithin)this.copyWithin(t,r,n)
else if(this===e&&r<t&&t<n)for(var o=i-1;0<=o;--o)e[o+t]=this[o+r]
else Uint8Array.prototype.set.call(e,this.subarray(r,n),t)
return i},h.prototype.fill=function(e,t,r,n){if('string'==typeof e){if('string'==typeof t?(n=t,t=0,r=this.length):'string'==typeof r&&(n=r,r=this.length),void 0!==n&&'string'!=typeof n)throw new TypeError('encoding must be a string')
if('string'==typeof n&&!h.isEncoding(n))throw new TypeError('Unknown encoding: '+n)
var i
1===e.length&&(i=e.charCodeAt(0),'utf8'===n&&i<128||'latin1'===n)&&(e=i)}else'number'==typeof e&&(e&=255)
if(t<0||this.length<t||this.length<r)throw new RangeError('Out of range index')
var o
if(!(r<=t))if(t>>>=0,r=void 0===r?this.length:r>>>0,'number'==typeof(e=e||0))for(o=t;o<r;++o)this[o]=e
else{var s=h.isBuffer(e)?e:h.from(e,n),a=s.length
if(0===a)throw new TypeError('The value "'+e+'" is invalid for argument "value"')
for(o=0;o<r-t;++o)this[o+t]=s[o%a]}return this}
var S=/[^+/0-9A-Za-z-_]/g
function T(e,t){t=t||1/0
for(var r,n=e.length,i=null,o=[],s=0;s<n;++s){if(55295<(r=e.charCodeAt(s))&&r<57344){if(!i){if(56319<r){-1<(t-=3)&&o.push(239,191,189)
continue}if(s+1===n){-1<(t-=3)&&o.push(239,191,189)
continue}i=r
continue}if(r<56320){-1<(t-=3)&&o.push(239,191,189),i=r
continue}r=65536+(i-55296<<10|r-56320)}else i&&-1<(t-=3)&&o.push(239,191,189)
if(i=null,r<128){if(--t<0)break
o.push(r)}else if(r<2048){if((t-=2)<0)break
o.push(r>>6|192,63&r|128)}else if(r<65536){if((t-=3)<0)break
o.push(r>>12|224,r>>6&63|128,63&r|128)}else{if(!(r<1114112))throw new Error('Invalid code point')
if((t-=4)<0)break
o.push(r>>18|240,r>>12&63|128,r>>6&63|128,63&r|128)}}return o}function x(e){return E.toByteArray(function(e){if((e=(e=e.split('=')[0]).trim().replace(S,'')).length<2)return''
for(;e.length%4!=0;)e+='='
return e}(e))}function A(e,t,r,n){for(var i=0;i<n&&!(i+r>=t.length||i>=e.length);++i)t[i+r]=e[i]
return i}function I(e,t){return e instanceof t||null!=e&&null!=e.constructor&&null!=e.constructor.name&&e.constructor.name===t.name}function P(e){return e!=e}}.call(this)}.call(this,O('buffer').Buffer)},{'base64-js':13,buffer:17,ieee754:23}],18:[function(r,i,n){!function(t){!function(){n.formatArgs=function(e){if(e[0]=(this.useColors?'%c':'')+this.namespace+(this.useColors?' %c':' ')+e[0]+(this.useColors?'%c ':' ')+'+'+i.exports.humanize(this.diff),this.useColors){var n='color: '+this.color
e.splice(1,0,n,'color: inherit')
let t=0,r=0
e[0].replace(/%[a-zA-Z%]/g,e=>{'%%'!==e&&(t++,'%c'===e)&&(r=t)}),e.splice(r,0,n)}},n.save=function(e){try{e?n.storage.setItem('debug',e):n.storage.removeItem('debug')}catch{}},n.load=function(){let e
try{e=n.storage.getItem('debug')}catch{}return e=!e&&typeof t<'u'&&'env'in t?{}.DEBUG:e},n.useColors=function(){return!(!(typeof window<'u'&&window.process)||'renderer'!==window.process.type&&!window.process.__nwjs)||!(typeof navigator<'u'&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))&&(typeof document<'u'&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<'u'&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<'u'&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)&&31<=parseInt(RegExp.$1,10)||typeof navigator<'u'&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/))},n.storage=function(){try{return localStorage}catch{}}(),n.destroy=(()=>{let e=!1
return()=>{e||(e=!0,console.warn('Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.'))}})(),n.colors=['#0000CC','#0000FF','#0033CC','#0033FF','#0066CC','#0066FF','#0099CC','#0099FF','#00CC00','#00CC33','#00CC66','#00CC99','#00CCCC','#00CCFF','#3300CC','#3300FF','#3333CC','#3333FF','#3366CC','#3366FF','#3399CC','#3399FF','#33CC00','#33CC33','#33CC66','#33CC99','#33CCCC','#33CCFF','#6600CC','#6600FF','#6633CC','#6633FF','#66CC00','#66CC33','#9900CC','#9900FF','#9933CC','#9933FF','#99CC00','#99CC33','#CC0000','#CC0033','#CC0066','#CC0099','#CC00CC','#CC00FF','#CC3300','#CC3333','#CC3366','#CC3399','#CC33CC','#CC33FF','#CC6600','#CC6633','#CC9900','#CC9933','#CCCC00','#CCCC33','#FF0000','#FF0033','#FF0066','#FF0099','#FF00CC','#FF00FF','#FF3300','#FF3333','#FF3366','#FF3399','#FF33CC','#FF33FF','#FF6600','#FF6633','#FF9900','#FF9933','#FFCC00','#FFCC33'],n.log=console.debug||console.log||(()=>{}),i.exports=r('./common')(n)
var e=i.exports['formatters']
e.j=function(e){try{return JSON.stringify(e)}catch(e){return'[UnexpectedJSONParseError]: '+e.message}}}.call(this)}.call(this,r('_process'))},{'./common':19,_process:50}],19:[function(e,t,r){t.exports=function(t){function a(e){let r,t=null,n,i
function s(...i){if(s.enabled){const o=s,e=Number(new Date),t=e-(r||e)
o.diff=t,o.prev=r,o.curr=e,r=e,i[0]=a.coerce(i[0]),'string'!=typeof i[0]&&i.unshift('%O')
let n=0
i[0]=i[0].replace(/%([a-zA-Z%])/g,(e,t)=>{if('%%'===e)return'%'
n++
var r,t=a.formatters[t]
return'function'==typeof t&&(r=i[n],e=t.call(o,r),i.splice(n,1),n--),e}),a.formatArgs.call(o,i),(o.log||a.log).apply(o,i)}}return s.namespace=e,s.useColors=a.useColors(),s.color=a.selectColor(e),s.extend=o,s.destroy=a.destroy,Object.defineProperty(s,'enabled',{enumerable:!0,configurable:!1,get:()=>null!==t?t:(n!==a.namespaces&&(n=a.namespaces,i=a.enabled(e)),i),set:e=>{t=e}}),'function'==typeof a.init&&a.init(s),s}function o(e,t){t=a(this.namespace+('u'<typeof t?':':t)+e)
return t.log=this.log,t}function r(e){return e.toString().substring(2,e.toString().length-2).replace(/\.\*\?$/,'*')}return((a.debug=a).default=a).coerce=function(e){return e instanceof Error?e.stack||e.message:e},a.disable=function(){var e=[...a.names.map(r),...a.skips.map(r).map(e=>'-'+e)].join(',')
return a.enable(''),e},a.enable=function(e){a.save(e),a.namespaces=e,a.names=[],a.skips=[]
let t
var r=('string'==typeof e?e:'').split(/[\s,]+/),n=r.length
for(t=0;t<n;t++)r[t]&&('-'===(e=r[t].replace(/\*/g,'.*?'))[0]?a.skips.push(new RegExp('^'+e.substr(1)+'$')):a.names.push(new RegExp('^'+e+'$')))},a.enabled=function(e){if('*'===e[e.length-1])return!0
let t,r
for(t=0,r=a.skips.length;t<r;t++)if(a.skips[t].test(e))return!1
for(t=0,r=a.names.length;t<r;t++)if(a.names[t].test(e))return!0
return!1},a.humanize=e('ms'),a.destroy=function(){console.warn('Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.')},Object.keys(t).forEach(e=>{a[e]=t[e]}),a.names=[],a.skips=[],a.formatters={},a.selectColor=function(t){let r=0
for(let e=0;e<t.length;e++)r=(r<<5)-r+t.charCodeAt(e),r|=0
return a.colors[Math.abs(r)%a.colors.length]},a.enable(a.load()),a}},{ms:45}],20:[function(h,f,e){!function(c,r){!function(){function i(e,t){e._corked?e.once('uncork',t):t()}function o(r,n){return function(e){var t
e?(t=r,e='premature close'===e.message?null:e,t._autoDestroy&&t.destroy(e)):n&&!r._ended&&r.end()}}function n(){}function s(e,t,r){if(!(this instanceof s))return new s(e,t,r)
a.Duplex.call(this,r),this._writable=null,this._readable=null,this._readable2=null,this._autoDestroy=!r||!1!==r.autoDestroy,this._forwardDestroy=!r||!1!==r.destroy,this._forwardEnd=!r||!1!==r.end,this._corked=1,this._ondrain=null,this._drained=!1,this._forwarding=!1,this._unwrite=null,this._unread=null,this._ended=!1,this.destroyed=!1,e&&this.setWritable(e),t&&this.setReadable(t)}var a=h('readable-stream'),l=h('end-of-stream'),e=h('inherits'),t=h('stream-shift'),u=r.from&&r.from!==Uint8Array.from?r.from([0]):new r([0])
e(s,a.Duplex),s.obj=function(e,t,r){return(r=r||{}).objectMode=!0,r.highWaterMark=16,new s(e,t,r)},s.prototype.cork=function(){1==++this._corked&&this.emit('cork')},s.prototype.uncork=function(){this._corked&&0==--this._corked&&this.emit('uncork')},s.prototype.setWritable=function(e){var t,r,n
this._unwrite&&this._unwrite(),this.destroyed?e&&e.destroy&&e.destroy():null===e||!1===e?this.end():(r=l(e,{writable:!0,readable:!1},o(t=this,this._forwardEnd)),n=function(){var e=t._ondrain
t._ondrain=null,e&&e()},this._unwrite&&c.nextTick(n),this._writable=e,this._writable.on('drain',n),this._unwrite=function(){t._writable.removeListener('drain',n),r()},this.uncork())},s.prototype.setReadable=function(e){var t,r,n,i
this._unread&&this._unread(),this.destroyed?e&&e.destroy&&e.destroy():null===e||!1===e?(this.push(null),this.resume()):(r=l(e,{writable:!1,readable:!0},o(t=this)),n=function(){t._forward()},i=function(){t.push(null)},this._drained=!0,this._readable=e,this._readable2=e._readableState?e:(e=e,new a.Readable({objectMode:!0,highWaterMark:16}).wrap(e)),this._readable2.on('readable',n),this._readable2.on('end',i),this._unread=function(){t._readable2.removeListener('readable',n),t._readable2.removeListener('end',i),r()},this._forward())},s.prototype._read=function(){this._drained=!0,this._forward()},s.prototype._forward=function(){if(!this._forwarding&&this._readable2&&this._drained){this._forwarding=!0
for(var e;this._drained&&null!==(e=t(this._readable2));)this.destroyed||(this._drained=this.push(e))
this._forwarding=!1}},s.prototype.destroy=function(e,t){if(t=t||n,this.destroyed)return t(null)
this.destroyed=!0
var r=this
c.nextTick(function(){r._destroy(e),t(null)})},s.prototype._destroy=function(e){var t
e&&(t=this._ondrain,this._ondrain=null,t?t(e):this.emit('error',e)),this._forwardDestroy&&(this._readable&&this._readable.destroy&&this._readable.destroy(),this._writable)&&this._writable.destroy&&this._writable.destroy(),this.emit('close')},s.prototype._write=function(e,t,r){if(!this.destroyed)return this._corked?i(this,this._write.bind(this,e,t,r)):e===u?this._finish(r):this._writable?void(!1===this._writable.write(e)?this._ondrain=r:this.destroyed||r()):r()},s.prototype._finish=function(r){var n=this
this.emit('preend'),i(this,function(){var e,t
e=n._forwardEnd&&n._writable,t=function(){!1===n._writableState.prefinished&&(n._writableState.prefinished=!0),n.emit('prefinish'),i(n,r)},!e||e._writableState&&e._writableState.finished?t():e._writableState?e.end(t):(e.end(),t())})},s.prototype.end=function(e,t,r){return'function'==typeof e?this.end(null,null,e):'function'==typeof t?this.end(e,null,t):(this._ended=!0,e&&this.write(e),this._writableState.ending||this._writableState.destroyed||this.write(u),a.Writable.prototype.end.call(this,r))},f.exports=s}.call(this)}.call(this,h('_process'),h('buffer').Buffer)},{_process:50,buffer:17,'end-of-stream':21,inherits:24,'readable-stream':69,'stream-shift':74}],21:[function(e,t,r){!function(w){!function(){function v(){}function m(t,e,r){if('function'==typeof e)return m(t,null,e)
function n(){t.writable||i()}function i(){g=!1,d||r.call(t)}function o(){d=!1,g||r.call(t)}function s(e){r.call(t,e?new Error('exited with error code: '+e):null)}function a(e){r.call(t,e)}function l(){w.nextTick(u)}function u(){return y||(!d||p&&p.ended&&!p.destroyed)&&(!g||f&&f.ended&&!f.destroyed)?void 0:r.call(t,new Error('premature close'))}function c(){t.req.on('finish',i)}e=e||{},r=b(r||v)
var h,f=t._writableState,p=t._readableState,d=e.readable||!1!==e.readable&&t.readable,g=e.writable||!1!==e.writable&&t.writable,y=!1
return(h=t).setHeader&&'function'==typeof h.abort?(t.on('complete',i),t.on('abort',l),t.req?c():t.on('request',c)):g&&!f&&(t.on('end',n),t.on('close',n)),(h=t).stdio&&Array.isArray(h.stdio)&&3===h.stdio.length&&t.on('exit',s),t.on('end',o),t.on('finish',i),!1!==e.error&&t.on('error',a),t.on('close',l),function(){y=!0,t.removeListener('complete',i),t.removeListener('abort',l),t.removeListener('request',c),t.req&&t.req.removeListener('finish',i),t.removeListener('end',n),t.removeListener('close',n),t.removeListener('finish',i),t.removeListener('exit',s),t.removeListener('end',o),t.removeListener('error',a),t.removeListener('close',l)}}var b=e('once')
t.exports=m}.call(this)}.call(this,e('_process'))},{_process:50,once:48}],22:[function(e,t,r){var f=Object.create||function(e){function t(){}return t.prototype=e,new t},s=Object.keys||function(e){for(var t in e)Object.prototype.hasOwnProperty.call(e,t)
return t},n=Function.prototype.bind||function(e){var t=this
return function(){return t.apply(e,arguments)}}
function i(){this._events&&Object.prototype.hasOwnProperty.call(this,'_events')||(this._events=f(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0}((t.exports=i).EventEmitter=i).prototype._events=void 0,i.prototype._maxListeners=void 0
var o,a=10
try{var l={}
Object.defineProperty&&Object.defineProperty(l,'x',{value:0}),o=0===l.x}catch{o=!1}function u(e){return void 0===e._maxListeners?i.defaultMaxListeners:e._maxListeners}function c(e,t,r,n){var i,o
if('function'!=typeof r)throw new TypeError('"listener" argument must be a function')
return(i=e._events)?(i.newListener&&(e.emit('newListener',t,r.listener||r),i=e._events),o=i[t]):(i=e._events=f(null),e._eventsCount=0),o?('function'==typeof o?o=i[t]=n?[r,o]:[o,r]:n?o.unshift(r):o.push(r),!o.warned&&(n=u(e))&&0<n&&o.length>n&&(o.warned=!0,(n=new Error('Possible EventEmitter memory leak detected. '+o.length+' "'+String(t)+'" listeners added. Use emitter.setMaxListeners() to increase limit.')).name='MaxListenersExceededWarning',n.emitter=e,n.type=t,n.count=o.length,'object'==typeof console)&&console.warn&&console.warn('%s: %s',n.name,n.message)):(o=i[t]=r,++e._eventsCount),e}function h(){if(!this.fired)switch(this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length){case 0:return this.listener.call(this.target)
case 1:return this.listener.call(this.target,arguments[0])
case 2:return this.listener.call(this.target,arguments[0],arguments[1])
case 3:return this.listener.call(this.target,arguments[0],arguments[1],arguments[2])
default:for(var e=new Array(arguments.length),t=0;t<e.length;++t)e[t]=arguments[t]
this.listener.apply(this.target,e)}}function p(e,t,r){e={fired:!1,wrapFn:void 0,target:e,type:t,listener:r},t=n.call(h,e)
return t.listener=r,e.wrapFn=t}function d(e,t,r){e=e._events
if(e){e=e[t]
if(e)if('function'==typeof e)return r?[e.listener||e]:[e]
else if(r){var n=e
for(var i=new Array(n.length),o=0;o<i.length;++o)i[o]=n[o].listener||n[o]
return i
return}else return z(e,e.length)
else;}return[]}function g(e){var t=this._events
if(t){t=t[e]
if('function'==typeof t)return 1
if(t)return t.length}return 0}function z(e,t){for(var r=new Array(t),n=0;n<t;++n)r[n]=e[n]
return r}o?Object.defineProperty(i,'defaultMaxListeners',{enumerable:!0,get:function(){return a},set:function(e){if('number'!=typeof e||e<0||e!=e)throw new TypeError('"defaultMaxListeners" must be a positive number')
a=e}}):i.defaultMaxListeners=a,i.prototype.setMaxListeners=function(e){if('number'!=typeof e||e<0||isNaN(e))throw new TypeError('"n" argument must be a positive number')
return this._maxListeners=e,this},i.prototype.getMaxListeners=function(){return u(this)},i.prototype.emit=function(e){var t,r,n,i,o='error'===e,s=this._events
if(s)o=o&&null==s.error
else if(!o)return!1
if(o){if((t=1<arguments.length?arguments[1]:t)instanceof Error)throw t
o=new Error('Unhandled "error" event. ('+t+')')
throw o.context=t,o}if(!(r=s[e]))return!1
var a,l='function'==typeof r
switch(a=arguments.length){case 1:var u=r,c=l,h=this
if(c)u.call(h)
else for(var f=u.length,B=z(u,f),p=0;p<f;++p)B[p].call(h)
break
case 2:var c=r,u=l,d=this,g=arguments[1]
if(u)c.call(d,g)
else for(var y=c.length,L=z(c,y),v=0;v<y;++v)L[v].call(d,g)
break
case 3:var m=r,b=l,w=this,_=arguments[1],k=arguments[2]
if(b)m.call(w,_,k)
else for(var S=m.length,j=z(m,S),E=0;E<S;++E)j[E].call(w,_,k)
break
case 4:var b=r,m=l,C=this,T=arguments[1],x=arguments[2],A=arguments[3]
if(m)b.call(C,T,x,A)
else for(var I=b.length,U=z(b,I),P=0;P<I;++P)U[P].call(C,T,x,A)
break
default:for(n=new Array(a-1),i=1;i<a;i++)n[i-1]=arguments[i]
var O=r,q=l,R=this,M=n
if(q)O.apply(R,M)
else for(var F=O.length,D=z(O,F),N=0;N<F;++N)D[N].apply(R,M)}return!0},i.prototype.on=i.prototype.addListener=function(e,t){return c(this,e,t,!1)},i.prototype.prependListener=function(e,t){return c(this,e,t,!0)},i.prototype.once=function(e,t){if('function'!=typeof t)throw new TypeError('"listener" argument must be a function')
return this.on(e,p(this,e,t)),this},i.prototype.prependOnceListener=function(e,t){if('function'!=typeof t)throw new TypeError('"listener" argument must be a function')
return this.prependListener(e,p(this,e,t)),this},i.prototype.removeListener=function(e,t){var r,n,i,o,s
if('function'!=typeof t)throw new TypeError('"listener" argument must be a function')
if((n=this._events)&&(r=n[e]))if(r===t||r.listener===t)0==--this._eventsCount?this._events=f(null):(delete n[e],n.removeListener&&this.emit('removeListener',e,r.listener||t))
else if('function'!=typeof r){for(i=-1,o=r.length-1;0<=o;o--)if(r[o]===t||r[o].listener===t){s=r[o].listener,i=o
break}if(i<0)return this
if(0===i)r.shift()
else{var a=r
var l=i
for(var u=l,c=u+1,h=a.length;c<h;u+=1,c+=1)a[u]=a[c]
a.pop()}1===r.length&&(n[e]=r[0]),n.removeListener&&this.emit('removeListener',e,s||t)}return this},i.prototype.removeAllListeners=function(e){var t,r=this._events
if(r)if(r.removeListener){if(0===arguments.length){for(var n,i=s(r),o=0;o<i.length;++o)'removeListener'!==(n=i[o])&&this.removeAllListeners(n)
this.removeAllListeners('removeListener'),this._events=f(null),this._eventsCount=0}else if('function'==typeof(t=r[e]))this.removeListener(e,t)
else if(t)for(o=t.length-1;0<=o;o--)this.removeListener(e,t[o])}else 0===arguments.length?(this._events=f(null),this._eventsCount=0):r[e]&&(0==--this._eventsCount?this._events=f(null):delete r[e])
return this},i.prototype.listeners=function(e){return d(this,e,!0)},i.prototype.rawListeners=function(e){return d(this,e,!1)},i.listenerCount=function(e,t){return'function'==typeof e.listenerCount?e.listenerCount(t):g.call(e,t)},i.prototype.listenerCount=g,i.prototype.eventNames=function(){return 0<this._eventsCount?Reflect.ownKeys(this._events):[]}},{}],23:[function(e,t,r){r.read=function(e,t,r,n,i){var o,s,a=8*i-n-1,l=(1<<a)-1,u=l>>1,c=-7,h=r?i-1:0,f=r?-1:1,i=e[t+h]
for(h+=f,o=i&(1<<-c)-1,i>>=-c,c+=a;0<c;o=256*o+e[t+h],h+=f,c-=8);for(s=o&(1<<-c)-1,o>>=-c,c+=n;0<c;s=256*s+e[t+h],h+=f,c-=8);if(0===o)o=1-u
else{if(o===l)return s?NaN:1/0*(i?-1:1)
s+=Math.pow(2,n),o-=u}return(i?-1:1)*s*Math.pow(2,o-n)},r.write=function(e,t,r,n,i,o){var s,a,l=8*o-i-1,u=(1<<l)-1,c=u>>1,h=23===i?Math.pow(2,-24)-Math.pow(2,-77):0,f=n?0:o-1,p=n?1:-1,o=t<0||0===t&&1/t<0?1:0
for(t=Math.abs(t),isNaN(t)||t===1/0?(a=isNaN(t)?1:0,s=u):(s=Math.floor(Math.log(t)/Math.LN2),t*(n=Math.pow(2,-s))<1&&(s--,n*=2),2<=(t+=1<=s+c?h/n:h*Math.pow(2,1-c))*n&&(s++,n/=2),u<=s+c?(a=0,s=u):1<=s+c?(a=(t*n-1)*Math.pow(2,i),s+=c):(a=t*Math.pow(2,c-1)*Math.pow(2,i),s=0));8<=i;e[r+f]=255&a,f+=p,a/=256,i-=8);for(s=s<<i|a,l+=i;0<l;e[r+f]=255&s,f+=p,s/=256,l-=8);e[r+f-p]|=128*o}},{}],24:[function(e,t,r){'function'==typeof Object.create?t.exports=function(e,t){t&&(e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:t.exports=function(e,t){var r
t&&(e.super_=t,(r=function(){}).prototype=t.prototype,e.prototype=new r,e.prototype.constructor=e)}},{}],25:[function(e,t,r){Object.defineProperty(r,'__esModule',{value:!0})
i.prototype.rotateLeft=function(){var e,t,r=this.parent,n=this.brother,i=this.leftChild,o=this.rightChild
if(o)return e=o.leftChild,t=o.rightChild,r&&(r.leftChild===this?r.leftChild=o:r.rightChild===this&&(r.rightChild=o)),o.parent=r,o.brother=n,o.leftChild=this,o.rightChild=t,n&&(n.brother=o),this.parent=o,this.brother=t,this.leftChild=i,this.rightChild=e,t&&(t.parent=o,t.brother=this),i&&(i.parent=this,i.brother=e),e&&(e.parent=this,e.brother=i),o
throw new Error('unknown error')},i.prototype.rotateRight=function(){var e,t,r,n=this.parent,i=this.brother,o=this.leftChild
if(o)return e=this.rightChild,t=o.leftChild,r=o.rightChild,n&&(n.leftChild===this?n.leftChild=o:n.rightChild===this&&(n.rightChild=o)),o.parent=n,o.brother=i,o.leftChild=t,o.rightChild=this,i&&(i.brother=o),t&&(t.parent=o,t.brother=this),this.parent=o,this.brother=t,this.leftChild=r,this.rightChild=e,r&&(r.parent=this,r.brother=e),e&&(e.parent=this,e.brother=r),o
throw new Error('unknown error')},i.prototype.remove=function(){if(this.leftChild||this.rightChild)throw new Error('can only remove leaf node')
this.parent&&(this===this.parent.leftChild?this.parent.leftChild=void 0:this===this.parent.rightChild&&(this.parent.rightChild=void 0)),this.brother&&(this.brother.brother=void 0),this.key=void 0,this.value=void 0,this.parent=void 0,this.brother=void 0},i.TreeNodeColorType={red:!0,black:!1}
var n=i
function i(e,t){this.color=!0,this.key=void 0,this.value=void 0,this.parent=void 0,this.brother=void 0,this.leftChild=void 0,this.rightChild=void 0,this.key=e,this.value=t}Object.freeze(n),r.default=n},{}],26:[function(e,t,r){var a=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}}
function y(e){function n(e){var t=c*y.bucketSize+h
if((e=t+e)<t||f*y.bucketSize+p<e)throw new Error('pos should more than 0 and less than queue\'s size')
return{curNodeBucketIndex:Math.floor(e/y.bucketSize),curNodePointerIndex:e%y.bucketSize}}var t=this,u=(void 0===e&&(e=[]),[]),c=0,h=0,f=0,p=0,d=0,g=0,r=(this.size=function(){return g},this.empty=function(){return 0===g},this.clear=function(){c=f=h=p=d=g=0,r.call(this,y.bucketSize),g=0},this.front=function(){return u[c][h]},this.back=function(){return u[f][p]},this.forEach=function(e){if(!this.empty()){var t=0
if(c===f)for(var r=h;r<=p;++r)e(u[c][r],t++)
else{for(r=h;r<y.bucketSize;++r)e(u[c][r],t++)
for(r=c+1;r<f;++r)for(var n=0;n<y.bucketSize;++n)e(u[r][n],t++)
for(r=0;r<=p;++r)e(u[f][r],t++)}}},this.getElementByPos=function(e){var e=n(e),t=e.curNodeBucketIndex,e=e.curNodePointerIndex
return u[t][e]},this.eraseElementByPos=function(e){var t=this
if(e<0||g<e)throw new Error('pos should more than 0 and less than queue\'s size')
if(0===e)this.popFront()
else if(e===this.size())this.popBack()
else{for(var r=[],n=e+1;n<g;++n)r.push(this.getElementByPos(n))
this.cut(e),this.popBack(),r.forEach(function(e){return t.pushBack(e)})}},this.eraseElementByValue=function(t){if(!this.empty()){var r=[]
this.forEach(function(e){e!==t&&r.push(e)})
for(var e=r.length,n=0;n<e;++n)this.setElementByPos(n,r[n])
this.cut(e-1)}},function(e){for(var t=[],r=Math.max(Math.ceil(e*y.sigma/y.bucketSize),2),n=0;n<r;++n)t.push(new Array(y.bucketSize))
var i=Math.ceil(e/y.bucketSize),o=Math.floor(r/2)-Math.floor(i/2),s=o,a=0
if(this.size())for(n=0;n<i;++n){for(var l=0;l<y.bucketSize;++l)if(t[o+n][l]=this.front(),this.popFront(),this.empty()){s=o+n,a=l
break}if(this.empty())break}u=t,c=o,h=0,f=s,p=a,d=r,g=e}),i=(this.pushBack=function(e){this.empty()||(f===d-1&&p===y.bucketSize-1&&r.call(this,this.size()),p<y.bucketSize-1?++p:f<d-1&&(++f,p=0)),++g,u[f][p]=e},this.popBack=function(){this.empty()||(1!==this.size()&&(0<p?--p:c<f&&(--f,p=y.bucketSize-1)),0<g&&--g)},this.setElementByPos=function(e,t){var e=n(e),r=e.curNodeBucketIndex,e=e.curNodePointerIndex
u[r][e]=t},this.insert=function(e,t,r){var n=this
if(void 0===r&&(r=1),0===e)for(;r--;)this.pushFront(t)
else if(e===this.size())for(;r--;)this.pushBack(t)
else{for(var i=[],o=e;o<g;++o)i.push(this.getElementByPos(o))
this.cut(e-1)
for(o=0;o<r;++o)this.pushBack(t)
i.forEach(function(e){return n.pushBack(e)})}},this.find=function(e){if(c===f){for(var t=h;t<=p;++t)if(u[c][t]===e)return!0}else{for(t=h;t<y.bucketSize;++t)if(u[c][t]===e)return!0
for(t=c+1;t<f;++t)for(var r=0;r<y.bucketSize;++r)if(u[t][r]===e)return!0
for(t=0;t<=p;++t)if(u[f][t]===e)return!0}return!1},this.reverse=function(){for(var e=0,t=g-1;e<t;){var r=this.getElementByPos(e)
this.setElementByPos(e,this.getElementByPos(t)),this.setElementByPos(t,r),++e,--t}},this.unique=function(){if(!this.empty()){var r=[],n=this.front()
this.forEach(function(e,t){0!==t&&e===n||(r.push(e),n=e)})
for(var e=0;e<g;++e)this.setElementByPos(e,r[e])
this.cut(r.length-1)}},this.sort=function(e){var t=[]
this.forEach(function(e){t.push(e)}),t.sort(e)
for(var r=0;r<g;++r)this.setElementByPos(r,t[r])},this.pushFront=function(e){this.empty()||(0===c&&0===h&&r.call(this,this.size()),0<h?--h:0<c&&(--c,h=y.bucketSize-1)),++g,u[c][h]=e},this.popFront=function(){this.empty()||(1!==this.size()&&(h<y.bucketSize-1?++h:c<f&&(++c,h=0)),0<g&&--g)},this.shrinkToFit=function(){var t=this,r=[],e=(this.forEach(function(e){r.push(e)}),r.length)
u=[]
for(var n=Math.ceil(e/y.bucketSize),i=0;i<n;++i)u.push(new Array(y.bucketSize))
this.clear(),r.forEach(function(e){return t.pushBack(e)})},this.cut=function(e){var t,r
e<0?this.clear():(t=(r=n(e)).curNodeBucketIndex,r=r.curNodePointerIndex,f=t,p=r,g=e+1)},this[Symbol.iterator]=function(){return function(){var t,r
return a(this,function(e){switch(e.label){case 0:if(0===g)return[2]
if(c!==f)return[3,5]
r=h,e.label=1
case 1:return r<=p?[4,u[c][r]]:[3,4]
case 2:e.sent(),e.label=3
case 3:return++r,[3,1]
case 4:return[2]
case 5:r=h,e.label=6
case 6:return r<y.bucketSize?[4,u[c][r]]:[3,9]
case 7:e.sent(),e.label=8
case 8:return++r,[3,6]
case 9:r=c+1,e.label=10
case 10:if(!(r<f))return[3,15]
t=0,e.label=11
case 11:return t<y.bucketSize?[4,u[r][t]]:[3,14]
case 12:e.sent(),e.label=13
case 13:return++t,[3,11]
case 14:return++r,[3,10]
case 15:r=0,e.label=16
case 16:return r<=p?[4,u[f][r]]:[3,19]
case 17:e.sent(),e.label=18
case 18:return++r,[3,16]
case 19:return[2]}})}()},y.bucketSize),o=(e.size?i=e.size():e.length&&(i=e.length),i*y.sigma)
d=Math.ceil(o/y.bucketSize),d=Math.max(d,3)
for(var s=0;s<d;++s)u.push(new Array(y.bucketSize))
o=Math.ceil(i/y.bucketSize),c=Math.floor(d/2)-Math.floor(o/2),f=c,e.forEach(function(e){return t.pushBack(e)}),Object.freeze(this)}Object.defineProperty(r,'__esModule',{value:!0}),y.sigma=3,y.bucketSize=5e3,Object.freeze(y),r.default=y},{}],27:[function(e,t,r){var a=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},p=this&&this.__values||function(e){var t='function'==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0
if(r)return r.call(e)
if(e&&'number'==typeof e.length)return{next:function(){return{value:(e=e&&n>=e.length?void 0:e)&&e[n++],done:!e}}}
throw new TypeError(t?'Object is not iterable.':'Symbol.iterator is not defined.')},d=(Object.defineProperty(r,'__esModule',{value:!0}),e('../LinkList/LinkList')),g=e('../Map/Map')
function y(e,t,c){var r=this
if(void 0===e&&(e=[]),c=c||function(e){var t,r,n=0,i=''
if('number'==typeof e)n=((n=Math.floor(e))<<5)-n,n&=n
else{i='string'!=typeof e?JSON.stringify(e):e
try{for(var o=p(i),s=o.next();!s.done;s=o.next()){n=(n<<5)-n+s.value.charCodeAt(0)
n&=n}}catch(e){t={error:e}}finally{try{s&&!s.done&&(r=o.return)&&r.call(o)}finally{if(t)throw t.error}}}return n^=n>>>16},(t=void 0===t?y.initSize:t)&t-1)throw new Error('initBucketNum must be 2 to the power of n')
var u=0,h=[],f=Math.max(y.initSize,Math.min(y.maxSize,t))
this.size=function(){return u},this.empty=function(){return 0===u},this.clear=function(){u=0,f=t,h=[]},this.forEach=function(t){var r=0
h.forEach(function(e){e.forEach(function(e){t(e,r++)})})}
this.setElement=function(e,t){var r
if(null==e)throw new Error('to avoid some unnecessary errors, we don\'t suggest you insert null or undefined here')
if(null==t)this.eraseElementByKey(e)
else{var n=c(e)&f-1
if(h[n]){var i=h[n].size()
if(h[n]instanceof d.default){try{for(var o=p(h[n]),s=o.next();!s.done;s=o.next()){var a=s.value
if(a.key===e)return void(a.value=t)}}catch(e){r={error:e}}finally{try{s&&!s.done&&(l=o.return)&&l.call(o)}finally{if(r)throw r.error}}h[n].pushBack({key:e,value:t}),h[n].size()>=y.treeifyThreshold&&(h[n]=new g.default(h[n]))}else h[n].setElement(e,t)
var l=h[n].size()
u+=l-i}else++u,h[n]=new d.default([{key:e,value:t}])
f*y.sigma<u&&function(l){var u
y.maxSize<=l||(f=2*l,u=[],h.forEach(function(e,t){var r,n,i,o,s,a
e.empty()||(e instanceof d.default&&1===e.size()?(r=(n=e.front()).key,n=n.value,u[c(r)&f-1]=new d.default([{key:r,value:n}])):e instanceof g.default?(i=new d.default,o=new d.default,e.forEach(function(e){(c(e.key)&l?o:i).pushBack(e)}),i.size()>y.untreeifyThreshold?u[t]=new g.default(i):i.size()&&(u[t]=i),o.size()>y.untreeifyThreshold?u[t+l]=new g.default(o):o.size()&&(u[t+l]=o)):(s=new d.default,a=new d.default,e.forEach(function(e){(c(e.key)&l?a:s).pushBack(e)}),s.size()&&(u[t]=s),a.size()&&(u[t+l]=a)),h[t].clear())}),h=u)}.call(this,f)}},this.getElementByKey=function(e){var t,r,n=c(e)&f-1
if(h[n]){if(h[n]instanceof g.default)return h[n].getElementByKey(e)
try{for(var i=p(h[n]),o=i.next();!o.done;o=i.next()){var s=o.value
if(s.key===e)return s.value}}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}}},this.eraseElementByKey=function(e){var t,r=c(e)&f-1
if(h[r]){var n=h[r].size()
if(h[r]instanceof g.default)h[r].eraseElementByKey(e),h[r].size()<=y.untreeifyThreshold&&(h[r]=new d.default(h[r]))
else{var i=-1
try{for(var o=p(h[r]),s=o.next();!s.done;s=o.next()){var a=s.value
if(++i,a.key===e){h[r].eraseElementByPos(i)
break}}}catch(e){t={error:e}}finally{try{s&&!s.done&&(l=o.return)&&l.call(o)}finally{if(t)throw t.error}}}var l=h[r].size()
u+=l-n}},this.find=function(e){var t,r,n=c(e)&f-1
if(h[n]){if(h[n]instanceof g.default)return h[n].find(e)
try{for(var i=p(h[n]),o=i.next();!o.done;o=i.next())if(o.value.key===e)return!0}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}}return!1},this[Symbol.iterator]=function(){return function(){var t,r,n,i,o,s
return a(this,function(e){switch(e.label){case 0:t=0,e.label=1
case 1:if(!(t<f))return[3,10]
for(;t<f&&!h[t];)++t
if(f<=t)return[3,10]
e.label=2
case 2:e.trys.push([2,7,8,9]),o=void 0,r=p(h[t]),n=r.next(),e.label=3
case 3:return n.done?[3,6]:[4,n.value]
case 4:e.sent(),e.label=5
case 5:return n=r.next(),[3,3]
case 6:return[3,9]
case 7:return i=e.sent(),o={error:i},[3,9]
case 8:try{n&&!n.done&&(s=r.return)&&s.call(r)}finally{if(o)throw o.error}return[7]
case 9:return++t,[3,1]
case 10:return[2]}})}()},e.forEach(function(e){var t=e.key,e=e.value
return r.setElement(t,e)}),Object.freeze(this)}y.initSize=16,y.maxSize=1<<30,y.sigma=.75,y.treeifyThreshold=8,y.untreeifyThreshold=6,y.minTreeifySize=64,Object.freeze(y),r.default=y},{'../LinkList/LinkList':29,'../Map/Map':30}],28:[function(e,t,r){var a=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},l=this&&this.__values||function(e){var t='function'==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0
if(r)return r.call(e)
if(e&&'number'==typeof e.length)return{next:function(){return{value:(e=e&&n>=e.length?void 0:e)&&e[n++],done:!e}}}
throw new TypeError(t?'Object is not iterable.':'Symbol.iterator is not defined.')},f=(Object.defineProperty(r,'__esModule',{value:!0}),e('../Set/Set')),p=e('../LinkList/LinkList')
function d(e,t,u){var r=this
if(void 0===e&&(e=[]),u=u||function(e){var t=0,r=''
if('number'==typeof e)t=((t=Math.floor(e))<<5)-t,t&=t
else for(var r='string'!=typeof e?JSON.stringify(e):e,n=0;n<r.length;n++){t=(t<<5)-t+r.charCodeAt(n)
t&=t}return t^=t>>>16},(t=void 0===t?d.initSize:t)&t-1)throw new Error('initBucketNum must be 2 to the power of n')
var i=0,c=[],h=Math.max(d.initSize,Math.min(d.maxSize,t))
this.size=function(){return i},this.empty=function(){return 0===i},this.clear=function(){i=0,h=t,c=[]},this.forEach=function(t){var r=0
c.forEach(function(e){e.forEach(function(e){t(e,r++)})})}
this.insert=function(e){if(null==e)throw new Error('to avoid some unnecessary errors, we don\'t suggest you insert null or undefined here')
var t=u(e)&h-1
if(c[t]){var r=c[t].size()
if(c[t]instanceof p.default){if(c[t].find(e))return
c[t].pushBack(e),c[t].size()>=d.treeifyThreshold&&(c[t]=new f.default(c[t]))}else c[t].insert(e)
var n=c[t].size()
i+=n-r}else c[t]=new p.default([e]),++i
h*d.sigma<i&&function(a){var l
d.maxSize<=a||(h=2*a,l=[],c.forEach(function(e,t){if(!e.empty()){if(e instanceof p.default&&1===e.size()){var r=e.front()
if(void 0===r)throw new Error('unknown error')
l[u(r)&h-1]=new p.default([r])}else{var n,i,o,s
e instanceof f.default?(n=new p.default,i=new p.default,e.forEach(function(e){(u(e)&a?i:n).pushBack(e)}),n.size()>d.untreeifyThreshold?l[t]=new f.default(n):n.size()&&(l[t]=n),i.size()>d.untreeifyThreshold?l[t+a]=new f.default(i):i.size()&&(l[t+a]=i)):(o=new p.default,s=new p.default,e.forEach(function(e){(u(e)&a?s:o).pushBack(e)}),o.size()&&(l[t]=o),s.size()&&(l[t+a]=s))}c[t].clear()}}),c=l)}.call(this,h)},this.eraseElementByValue=function(e){var t,r=u(e)&h-1
c[r]&&(t=c[r].size(),c[r].eraseElementByValue(e),c[r]instanceof f.default&&c[r].size()<=d.untreeifyThreshold&&(c[r]=new p.default(c[r])),e=c[r].size(),i+=e-t)},this.find=function(e){var t=u(e)&h-1
return!!c[t]&&c[t].find(e)},this[Symbol.iterator]=function(){return function(){var t,r,n,i,o,s
return a(this,function(e){switch(e.label){case 0:t=0,e.label=1
case 1:if(!(t<h))return[3,10]
for(;t<h&&!c[t];)++t
if(h<=t)return[3,10]
e.label=2
case 2:e.trys.push([2,7,8,9]),o=void 0,r=l(c[t]),n=r.next(),e.label=3
case 3:return n.done?[3,6]:[4,n.value]
case 4:e.sent(),e.label=5
case 5:return n=r.next(),[3,3]
case 6:return[3,9]
case 7:return i=e.sent(),o={error:i},[3,9]
case 8:try{n&&!n.done&&(s=r.return)&&s.call(r)}finally{if(o)throw o.error}return[7]
case 9:return++t,[3,1]
case 10:return[2]}})}()},e.forEach(function(e){return r.insert(e)}),Object.freeze(this)}d.initSize=16,d.maxSize=1<<30,d.sigma=.75,d.treeifyThreshold=8,d.untreeifyThreshold=6,d.minTreeifySize=64,Object.freeze(d),r.default=d},{'../LinkList/LinkList':29,'../Set/Set':33}],29:[function(e,t,r){var n=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},l=(Object.defineProperty(r,'__esModule',{value:!0}),function(e){this.value=void 0,this.pre=void 0,this.next=void 0,this.value=e})
function i(e){var t=this,s=(void 0===e&&(e=[]),0),a=void 0,i=void 0
this.size=function(){return s},this.empty=function(){return 0===s},this.clear=function(){a=i=void 0,s=0},this.front=function(){return null==a?void 0:a.value},this.back=function(){return null==i?void 0:i.value},this.forEach=function(e){for(var t=a,r=0;t;){if(void 0===t.value)throw new Error('unknown error')
e(t.value,r++),t=t.next}},this.getElementByPos=function(e){if(e<0||s<=e)throw new Error('pos must more then 0 and less then the list length')
for(var t=a;e--&&t;)t=t.next
if(t&&void 0!==t.value)return t.value
throw new Error('unknown error')},this.eraseElementByPos=function(e){if(e<0||s<=e)throw new Error('erase pos must more then 0 and less then the list length')
if(0===e)this.popFront()
else if(e===s-1)this.popBack()
else{for(var t=a;e--;){if(null==t||!t.next)throw new Error('unknown error')
t=t.next}if(!t||!t.pre||!t.next)throw new Error('unknown error')
var r=t.pre,n=t.next;(n.pre=r).next=n,0<s&&--s}},this.eraseElementByValue=function(e){for(;a&&a.value===e;)this.popFront()
for(;i&&i.value===e;)this.popBack()
if(a)for(var t=a;t;){var r,n
t.value===e&&(r=t.pre,(n=t.next)&&(n.pre=r),r&&(r.next=n),0<s)&&--s,t=t.next}},this.pushBack=function(e){if(null==e)throw new Error('you can\'t push null or undefined here');++s
e=new l(e)
i?((i.next=e).pre=i,i=e):a=i=e},this.popBack=function(){i&&(0<s&&--s,i)&&(a===i?a=i=void 0:(i=i.pre)&&(i.next=void 0))},this.setElementByPos=function(e,t){if(null==t)throw new Error('you can\'t set null or undefined here')
if(e<0||s<=e)throw new Error('pos must more then 0 and less then the list length')
for(var r=a;e--;){if(!r)throw new Error('unknown error')
r=r.next}r&&(r.value=t)},this.insert=function(e,t,r){if(void 0===r&&(r=1),null==t)throw new Error('you can\'t insert null or undefined here')
if(e<0||s<e)throw new Error('insert pos must more then 0 and less then or equal to the list length')
if(r<0)throw new Error('insert size must more than 0')
if(0===e)for(;r--;)this.pushFront(t)
else if(e===s)for(;r--;)this.pushBack(t)
else{for(var n=a,i=1;i<e;++i){if(null==n||!n.next)throw new Error('unknown error')
n=null==n?void 0:n.next}if(!n)throw new Error('unknown error')
var o=n.next
for(s+=r;r--;)n.next=new l(t),n=(n.next.pre=n).next;(n.next=o)&&(o.pre=n)}},this.find=function(e){for(var t=a;t;){if(t.value===e)return!0
t=t.next}return!1},this.reverse=function(){for(var e=a,t=i,r=0;e&&t&&2*r<s;){var n=e.value
e.value=t.value,t.value=n,e=e.next,t=t.pre,++r}},this.unique=function(){for(var e=a;e;){for(var t=e;t&&t.next&&t.value===t.next.value;)t=t.next,0<s&&--s
e.next=t.next,e.next&&(e.next.pre=e),e=e.next}},this.sort=function(e){var t=[],r=(this.forEach(function(e){t.push(e)}),t.sort(e),a)
t.forEach(function(e){r&&(r.value=e,r=r.next)})},this.pushFront=function(e){if(null==e)throw new Error('you can\'t push null or undefined here');++s
e=new l(e)
a=a?(e.next=a).pre=e:i=e},this.popFront=function(){a&&(0<s&&--s,a)&&(a===i?a=i=void 0:(a=a.next)&&(a.pre=void 0))},this.merge=function(e){var r=this,n=a
e.forEach(function(e){for(;n&&void 0!==n.value&&n.value<=e;)n=n.next
var t
void 0===n?(r.pushBack(e),n=i):n===a?(r.pushFront(e),n=a):(++s,(t=n.pre)&&(t.next=new l(e),(t.next.pre=t).next.next=n)&&(n.pre=t.next))})},this[Symbol.iterator]=function(){return function(){var t
return n(this,function(e){switch(e.label){case 0:t=a,e.label=1
case 1:if(void 0===t)return[3,3]
if(t.value)return[4,t.value]
throw new Error('unknown error')
case 2:return e.sent(),t=t.next,[3,1]
case 3:return[2]}})}()},e.forEach(function(e){return t.pushBack(e)}),Object.freeze(this)}Object.freeze(i),r.default=i},{}],30:[function(e,t,r){var b=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},w=this&&this.__values||function(e){var t='function'==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0
if(r)return r.call(e)
if(e&&'number'==typeof e.length)return{next:function(){return{value:(e=e&&n>=e.length?void 0:e)&&e[n++],done:!e}}}
throw new TypeError(t?'Object is not iterable.':'Symbol.iterator is not defined.')},_=(Object.defineProperty(r,'__esModule',{value:!0}),e('../Base/TreeNode'))
function n(e,n){function i(e){for(var t,r,n=e;n.leftChild||n.rightChild;)n.rightChild&&(n=a(n.rightChild),t=e.key,e.key=n.key,n.key=t,r=e.value,e.value=n.value,n.value=r,e=n),n.leftChild&&(n=l(n.leftChild),t=e.key,e.key=n.key,n.key=t,r=e.value,e.value=n.value,n.value=r,e=n)
p(n),n&&n.remove(),--o,s.color=_.default.TreeNodeColorType.black}var r=this,o=(void 0===e&&(e=[]),n=n||function(e,t){return e<t?-1:t<e?1:0},0),s=new _.default,a=(s.color=_.default.TreeNodeColorType.black,this.size=function(){return o},this.empty=function(){return 0===o},this.clear=function(){o=0,s.key=s.value=void 0,s.leftChild=s.rightChild=s.brother=void 0},function(e){if(e&&void 0!==e.key)return e.leftChild?a(e.leftChild):e
throw new Error('unknown error')}),l=function(e){if(e&&void 0!==e.key)return e.rightChild?l(e.rightChild):e
throw new Error('unknown error')},u=(this.front=function(){if(!this.empty()){var e=a(s)
if(void 0===e.key||void 0===e.value)throw new Error('unknown error')
return{key:e.key,value:e.value}}},this.back=function(){if(!this.empty()){var e=l(s)
if(void 0===e.key||void 0===e.value)throw new Error('unknown error')
return{key:e.key,value:e.value}}},this.forEach=function(e){var t,r,n=0
try{for(var i=w(this),o=i.next();!o.done;o=i.next())e(o.value,n++)}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}},this.getElementByPos=function(e){var t,r
if(e<0||e>=this.size())throw new Error('pos must more than 0 and less than set\'s size')
var n=0
try{for(var i=w(this),o=i.next();!o.done;o=i.next()){var s=o.value
if(n===e)return s;++n}}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}throw new Error('unknown Error')},function(e,t){var r
if(e&&void 0!==e.key&&void 0!==e.value)return 0===(r=n(e.key,t))?{key:e.key,value:e.value}:r<0?u(e.rightChild,t):u(e.leftChild,t)||{key:e.key,value:e.value}}),c=(this.lowerBound=function(e){return u(s,e)},function(e,t){if(e&&void 0!==e.key&&void 0!==e.value)return n(e.key,t)<=0?c(e.rightChild,t):c(e.leftChild,t)||{key:e.key,value:e.value}}),h=(this.upperBound=function(e){return c(s,e)},function(e,t){var r
if(e&&void 0!==e.key&&void 0!==e.value)return 0===(r=n(e.key,t))?{key:e.key,value:e.value}:0<r?h(e.leftChild,t):h(e.rightChild,t)||{key:e.key,value:e.value}}),f=(this.reverseLowerBound=function(e){return h(s,e)},function(e,t){if(e&&void 0!==e.key&&void 0!==e.value)return 0<=n(e.key,t)?f(e.leftChild,t):f(e.rightChild,t)||{key:e.key,value:e.value}}),p=(this.reverseUpperBound=function(e){return f(s,e)},function(e){var t=e.parent
if(!t){if(e===s)return
throw new Error('unknown error')}if(e.color===_.default.TreeNodeColorType.red)e.color=_.default.TreeNodeColorType.black
else{var r,n=e.brother
if(!n)throw new Error('unknown error')
e===t.leftChild?n.color===_.default.TreeNodeColorType.red?(n.color=_.default.TreeNodeColorType.black,t.color=_.default.TreeNodeColorType.red,r=t.rotateLeft(),s===t&&(s=r),p(e)):n.color===_.default.TreeNodeColorType.black&&(n.rightChild&&n.rightChild.color===_.default.TreeNodeColorType.red?(n.color=t.color,t.color=_.default.TreeNodeColorType.black,n.rightChild&&(n.rightChild.color=_.default.TreeNodeColorType.black),r=t.rotateLeft(),s===t&&(s=r),e.color=_.default.TreeNodeColorType.black):n.rightChild&&n.rightChild.color!==_.default.TreeNodeColorType.black||!n.leftChild||n.leftChild.color!==_.default.TreeNodeColorType.red?n.leftChild&&n.leftChild.color!==_.default.TreeNodeColorType.black||n.rightChild&&n.rightChild.color!==_.default.TreeNodeColorType.black||(n.color=_.default.TreeNodeColorType.red,p(t)):(n.color=_.default.TreeNodeColorType.red,n.leftChild&&(n.leftChild.color=_.default.TreeNodeColorType.black),r=n.rotateRight(),s===n&&(s=r),p(e))):e===t.rightChild&&(n.color===_.default.TreeNodeColorType.red?(n.color=_.default.TreeNodeColorType.black,t.color=_.default.TreeNodeColorType.red,r=t.rotateRight(),s===t&&(s=r),p(e)):n.color===_.default.TreeNodeColorType.black&&(n.leftChild&&n.leftChild.color===_.default.TreeNodeColorType.red?(n.color=t.color,t.color=_.default.TreeNodeColorType.black,n.leftChild&&(n.leftChild.color=_.default.TreeNodeColorType.black),r=t.rotateRight(),s===t&&(s=r),e.color=_.default.TreeNodeColorType.black):n.leftChild&&n.leftChild.color!==_.default.TreeNodeColorType.black||!n.rightChild||n.rightChild.color!==_.default.TreeNodeColorType.red?n.leftChild&&n.leftChild.color!==_.default.TreeNodeColorType.black||n.rightChild&&n.rightChild.color!==_.default.TreeNodeColorType.black||(n.color=_.default.TreeNodeColorType.red,p(t)):(n.color=_.default.TreeNodeColorType.red,n.rightChild&&(n.rightChild.color=_.default.TreeNodeColorType.black),r=n.rotateLeft(),s===n&&(s=r),p(e))))}}),d=function(e,t){return!(!e||void 0===e.key)&&(!(!d(e.leftChild,t)&&!t(e))||d(e.rightChild,t))},g=(this.eraseElementByPos=function(t){if(t<0||o<=t)throw new Error('pos must more than 0 and less than set\'s size')
var r=0
d(s,function(e){return t===r?(i(e),!0):(++r,!1)})},this.eraseElementByKey=function(e){var t
this.empty()||void 0!==(t=v(s,e))&&void 0!==t.key&&0===n(t.key,e)&&i(t)},function(e,t){var r
if(e&&void 0!==e.key)return(r=n(t,e.key))<0?e.leftChild?g(e.leftChild,t):(e.leftChild=new _.default,(e.leftChild.parent=e).leftChild.brother=e.rightChild,e.rightChild&&(e.rightChild.brother=e.leftChild),e.leftChild):0<r?e.rightChild?g(e.rightChild,t):(e.rightChild=new _.default,(e.rightChild.parent=e).rightChild.brother=e.leftChild,e.leftChild&&(e.leftChild.brother=e.rightChild),e.rightChild):e
throw new Error('unknown error')}),y=function(e){var t=e.parent
if(!t){if(e===s)return
throw new Error('unknown error')}if(t.color!==_.default.TreeNodeColorType.black&&t.color===_.default.TreeNodeColorType.red){var r,n=t.brother,i=t.parent
if(!i)throw new Error('unknown error')
n&&n.color===_.default.TreeNodeColorType.red?(n.color=t.color=_.default.TreeNodeColorType.black,i.color=_.default.TreeNodeColorType.red,y(i)):n&&n.color!==_.default.TreeNodeColorType.black||(t===i.leftChild?e===t.leftChild?(t.color=_.default.TreeNodeColorType.black,i.color=_.default.TreeNodeColorType.red,r=i.rotateRight(),i===s&&(s=r)):e===t.rightChild&&(r=t.rotateLeft(),i===s&&(s=r),y(t)):t===i.rightChild&&(e===t.leftChild?(r=t.rotateRight(),i===s&&(s=r),y(t)):e===t.rightChild&&(t.color=_.default.TreeNodeColorType.black,i.color=_.default.TreeNodeColorType.red,r=i.rotateLeft(),i===s)&&(s=r)))}},v=(this.setElement=function(e,t){if(null==e)throw new Error('to avoid some unnecessary errors, we don\'t suggest you insert null or undefined here')
var r
null==t?this.eraseElementByKey(e):this.empty()?(++o,s.key=e,s.value=t,s.color=_.default.TreeNodeColorType.black):void 0!==(r=g(s,e)).key&&0===n(r.key,e)?r.value=t:(++o,r.key=e,r.value=t,y(r),s.color=_.default.TreeNodeColorType.black)},function(e,t){var r
if(e&&void 0!==e.key)return(r=n(t,e.key))<0?v(e.leftChild,t):0<r?v(e.rightChild,t):e}),m=(this.find=function(e){return!!v(s,e)},this.getElementByKey=function(e){e=v(s,e)
if(void 0===(null==e?void 0:e.key)||void 0===(null==e?void 0:e.value))throw new Error('unknown error')
return e.value},this.union=function(e){var r=this
e.forEach(function(e){var t=e.key,e=e.value
return r.setElement(t,e)})},this.getHeight=function(){var t
return this.empty()?0:(t=function(e){return e?Math.max(t(e.leftChild),t(e.rightChild))+1:1})(s)},function(t){return b(this,function(e){switch(e.label){case 0:return t&&void 0!==t.key&&void 0!==t.value?[5,w(m(t.leftChild))]:[2]
case 1:return e.sent(),[4,{key:t.key,value:t.value}]
case 2:return e.sent(),[5,w(m(t.rightChild))]
case 3:return e.sent(),[2]}})})
this[Symbol.iterator]=function(){return m(s)},e.forEach(function(e){var t=e.key,e=e.value
return r.setElement(t,e)}),Object.freeze(this)}Object.freeze(n),r.default=n},{'../Base/TreeNode':25}],31:[function(e,t,r){function n(e,s){s=s||function(e,t){return t<e?-1:e<t?1:0}
for(var a=[],l=((e=void 0===e?[]:e).forEach(function(e){return a.push(e)}),a.length),u=function(e,t){if(e<0||l<=e)throw new Error('unknown error')
if(t<0||l<=t)throw new Error('unknown error')
var r=a[e]
a[e]=a[t],a[t]=r},t=Math.floor((l-1)/2);0<=t;--t)for(var r=t,n=2*r+1;n<l;){var i=n+1,o=n
if(i<l&&0<s(a[n],a[i])&&(o=i),s(a[r],a[o])<=0)break
u(r,o),n=2*(r=o)+1}this.size=function(){return l},this.empty=function(){return 0===l},this.clear=function(){l=0,a.length=0},this.push=function(e){if(a.push(e),1!==++l)for(var t=l-1;0<t;){var r=Math.floor((t-1)/2)
if(s(a[r],e)<=0)break
o=i=void 0
var n=r
if(n<0||l<=n)throw new Error('unknown error')
var i=2*n+1,o=2*n+2
i<l&&0<s(a[n],a[i])&&u(n,i),o<l&&0<s(a[n],a[o])&&u(n,o),t=r}},this.pop=function(){if(!this.empty())if(1===this.size())--l
else{var e=a[l-1];--l
for(var t=0;t<this.size();){var r=2*t+1,n=2*t+2
if(r>=this.size())break
var i=r
if(n<this.size()&&0<s(a[r],a[n])&&(i=n),0<=s(a[i],e))break
a[t]=a[i],t=i}a[t]=e}},this.top=function(){return a[0]},Object.freeze(this)}Object.defineProperty(r,'__esModule',{value:!0}),Object.freeze(n),r.default=n},{}],32:[function(e,t,r){Object.defineProperty(r,'__esModule',{value:!0})
var n=e('../LinkList/LinkList')
function i(e){var t=new n.default(e=void 0===e?[]:e)
this.size=function(){return t.size()},this.empty=function(){return t.empty()},this.clear=function(){t.clear()},this.push=function(e){t.pushBack(e)},this.pop=function(){t.popFront()},this.front=function(){return t.front()},Object.freeze(this)}Object.freeze(i),r.default=i},{'../LinkList/LinkList':29}],33:[function(e,t,r){var m=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},b=this&&this.__values||function(e){var t='function'==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0
if(r)return r.call(e)
if(e&&'number'==typeof e.length)return{next:function(){return{value:(e=e&&n>=e.length?void 0:e)&&e[n++],done:!e}}}
throw new TypeError(t?'Object is not iterable.':'Symbol.iterator is not defined.')},w=(Object.defineProperty(r,'__esModule',{value:!0}),e('../Base/TreeNode'))
function n(e,n){function i(e){for(var t,r=e;r.leftChild||r.rightChild;)r.rightChild&&(r=a(r.rightChild),t=e.key,e.key=r.key,r.key=t,e=r),r.leftChild&&(r=l(r.leftChild),t=e.key,e.key=r.key,r.key=t,e=r)
u(r),r&&r.remove(),--o,s.color=w.default.TreeNodeColorType.black}var t=this,o=(void 0===e&&(e=[]),n=n||function(e,t){return e<t?-1:t<e?1:0},0),s=new w.default,a=(s.color=w.default.TreeNodeColorType.black,this.size=function(){return o},this.empty=function(){return 0===o},this.clear=function(){o=0,s.key=void 0,s.leftChild=s.rightChild=s.brother=s.parent=void 0,s.color=w.default.TreeNodeColorType.black},function(e){if(e&&void 0!==e.key)return e.leftChild?a(e.leftChild):e
throw new Error('unknown error')}),l=function(e){if(e&&void 0!==e.key)return e.rightChild?l(e.rightChild):e
throw new Error('unknown error')},u=(this.front=function(){if(!this.empty())return a(s).key},this.back=function(){if(!this.empty())return l(s).key},this.forEach=function(e){var t,r,n=0
try{for(var i=b(this),o=i.next();!o.done;o=i.next())e(o.value,n++)}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}},this.getElementByPos=function(e){var t,r
if(e<0||e>=this.size())throw new Error('pos must more than 0 and less than set\'s size')
var n=0
try{for(var i=b(this),o=i.next();!o.done;o=i.next()){var s=o.value
if(n===e)return s;++n}}catch(e){t={error:e}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(t)throw t.error}}throw new Error('unknown error')},function(e){var t=e.parent
if(!t){if(e===s)return
throw new Error('unknown error')}if(e.color===w.default.TreeNodeColorType.red)e.color=w.default.TreeNodeColorType.black
else{var r,n=e.brother
if(!n)throw new Error('unknown error')
e===t.leftChild?n.color===w.default.TreeNodeColorType.red?(n.color=w.default.TreeNodeColorType.black,t.color=w.default.TreeNodeColorType.red,r=t.rotateLeft(),s===t&&(s=r),u(e)):n.color===w.default.TreeNodeColorType.black&&(n.rightChild&&n.rightChild.color===w.default.TreeNodeColorType.red?(n.color=t.color,t.color=w.default.TreeNodeColorType.black,n.rightChild&&(n.rightChild.color=w.default.TreeNodeColorType.black),r=t.rotateLeft(),s===t&&(s=r),e.color=w.default.TreeNodeColorType.black):n.rightChild&&n.rightChild.color!==w.default.TreeNodeColorType.black||!n.leftChild||n.leftChild.color!==w.default.TreeNodeColorType.red?n.leftChild&&n.leftChild.color!==w.default.TreeNodeColorType.black||n.rightChild&&n.rightChild.color!==w.default.TreeNodeColorType.black||(n.color=w.default.TreeNodeColorType.red,u(t)):(n.color=w.default.TreeNodeColorType.red,n.leftChild&&(n.leftChild.color=w.default.TreeNodeColorType.black),r=n.rotateRight(),s===n&&(s=r),u(e))):e===t.rightChild&&(n.color===w.default.TreeNodeColorType.red?(n.color=w.default.TreeNodeColorType.black,t.color=w.default.TreeNodeColorType.red,r=t.rotateRight(),s===t&&(s=r),u(e)):n.color===w.default.TreeNodeColorType.black&&(n.leftChild&&n.leftChild.color===w.default.TreeNodeColorType.red?(n.color=t.color,t.color=w.default.TreeNodeColorType.black,n.leftChild&&(n.leftChild.color=w.default.TreeNodeColorType.black),r=t.rotateRight(),s===t&&(s=r),e.color=w.default.TreeNodeColorType.black):n.leftChild&&n.leftChild.color!==w.default.TreeNodeColorType.black||!n.rightChild||n.rightChild.color!==w.default.TreeNodeColorType.red?n.leftChild&&n.leftChild.color!==w.default.TreeNodeColorType.black||n.rightChild&&n.rightChild.color!==w.default.TreeNodeColorType.black||(n.color=w.default.TreeNodeColorType.red,u(t)):(n.color=w.default.TreeNodeColorType.red,n.rightChild&&(n.rightChild.color=w.default.TreeNodeColorType.black),r=n.rotateLeft(),s===n&&(s=r),u(e))))}}),c=function(e,t){return!(!e||void 0===e.key)&&(!(!c(e.leftChild,t)&&!t(e))||c(e.rightChild,t))},h=(this.eraseElementByPos=function(t){if(t<0||o<=t)throw new Error('pos must more than 0 and less than set\'s size')
var r=0
c(s,function(e){return t===r?(i(e),!0):(++r,!1)})},this.eraseElementByValue=function(e){var t
this.empty()||void 0!==(t=p(s,e))&&void 0!==t.key&&0===n(t.key,e)&&i(t)},function(e,t){var r
if(e&&void 0!==e.key)return(r=n(t,e.key))<0?e.leftChild?h(e.leftChild,t):(e.leftChild=new w.default,(e.leftChild.parent=e).leftChild.brother=e.rightChild,e.rightChild&&(e.rightChild.brother=e.leftChild),e.leftChild):0<r?e.rightChild?h(e.rightChild,t):(e.rightChild=new w.default,(e.rightChild.parent=e).rightChild.brother=e.leftChild,e.leftChild&&(e.leftChild.brother=e.rightChild),e.rightChild):e
throw new Error('unknown error')}),f=function(e){var t=e.parent
if(!t){if(e===s)return
throw new Error('unknown error')}if(t.color!==w.default.TreeNodeColorType.black&&t.color===w.default.TreeNodeColorType.red){var r,n=t.brother,i=t.parent
if(!i)throw new Error('unknown error')
n&&n.color===w.default.TreeNodeColorType.red?(n.color=t.color=w.default.TreeNodeColorType.black,i.color=w.default.TreeNodeColorType.red,f(i)):n&&n.color!==w.default.TreeNodeColorType.black||(t===i.leftChild?e===t.leftChild?(t.color=w.default.TreeNodeColorType.black,i.color=w.default.TreeNodeColorType.red,r=i.rotateRight(),i===s&&(s=r)):e===t.rightChild&&(r=t.rotateLeft(),i===s&&(s=r),f(t)):t===i.rightChild&&(e===t.leftChild?(r=t.rotateRight(),i===s&&(s=r),f(t)):e===t.rightChild&&(t.color=w.default.TreeNodeColorType.black,i.color=w.default.TreeNodeColorType.red,r=i.rotateLeft(),i===s)&&(s=r)))}},p=(this.insert=function(e){if(null==e)throw new Error('to avoid some unnecessary errors, we don\'t suggest you insert null or undefined here')
var t
this.empty()?(++o,s.key=e,s.color=w.default.TreeNodeColorType.black):void 0!==(t=h(s,e)).key&&0===n(t.key,e)||(++o,t.key=e,f(t),s.color=w.default.TreeNodeColorType.black)},function(e,t){var r
if(e&&void 0!==e.key)return(r=n(t,e.key))<0?p(e.leftChild,t):0<r?p(e.rightChild,t):e}),d=(this.find=function(e){var t=p(s,e)
return void 0!==t&&void 0!==t.key&&0===n(t.key,e)},function(e,t){var r
if(e&&void 0!==e.key)return 0===(r=n(e.key,t))?e.key:r<0?d(e.rightChild,t):void 0!==(r=d(e.leftChild,t))?r:e.key}),r=(this.lowerBound=function(e){return d(s,e)},function(e,t){if(e&&void 0!==e.key)return n(e.key,t)<=0?r(e.rightChild,t):void 0!==(t=r(e.leftChild,t))?t:e.key}),g=(this.upperBound=function(e){return r(s,e)},function(e,t){var r
if(e&&void 0!==e.key)return 0===(r=n(e.key,t))?e.key:0<r?g(e.leftChild,t):void 0!==(r=g(e.rightChild,t))?r:e.key}),y=(this.reverseLowerBound=function(e){return g(s,e)},function(e,t){if(e&&void 0!==e.key)return 0<=n(e.key,t)?y(e.leftChild,t):void 0!==(t=y(e.rightChild,t))?t:e.key}),v=(this.reverseUpperBound=function(e){return y(s,e)},this.union=function(e){var t=this
e.forEach(function(e){return t.insert(e)})},this.getHeight=function(){var t
return this.empty()?0:(t=function(e){return e?Math.max(t(e.leftChild),t(e.rightChild))+1:1})(s)},function(t){return m(this,function(e){switch(e.label){case 0:return t&&void 0!==t.key?[5,b(v(t.leftChild))]:[2]
case 1:return e.sent(),[4,t.key]
case 2:return e.sent(),[5,b(v(t.rightChild))]
case 3:return e.sent(),[2]}})})
this[Symbol.iterator]=function(){return v(s)},e.forEach(function(e){return t.insert(e)}),Object.freeze(this)}Object.freeze(n),r.default=n},{'../Base/TreeNode':25}],34:[function(e,t,r){function n(e){var t=this,r=(void 0===e&&(e=[]),0),n=[]
this.size=function(){return r},this.empty=function(){return 0===r},this.clear=function(){r=0,n.length=0},this.push=function(e){n.push(e),++r},this.pop=function(){n.pop(),0<r&&--r},this.top=function(){return n[r-1]},e.forEach(function(e){return t.push(e)}),Object.freeze(this)}Object.defineProperty(r,'__esModule',{value:!0}),Object.freeze(n),r.default=n},{}],35:[function(e,t,r){var n=this&&this.__generator||function(n,i){var o,s,a,l={label:0,sent:function(){if(1&a[0])throw a[1]
return a[1]},trys:[],ops:[]},e={next:t(0),throw:t(1),return:t(2)}
return'function'==typeof Symbol&&(e[Symbol.iterator]=function(){return this}),e
function t(r){return function(e){var t=[r,e]
if(o)throw new TypeError('Generator is already executing.')
for(;l;)try{if(o=1,s&&(a=2&t[0]?s.return:t[0]?s.throw||((a=s.return)&&a.call(s),0):s.next)&&!(a=a.call(s,t[1])).done)return a
switch(s=0,(t=a?[2&t[0],a.value]:t)[0]){case 0:case 1:a=t
break
case 4:return l.label++,{value:t[1],done:!1}
case 5:l.label++,s=t[1],t=[0]
continue
case 7:t=l.ops.pop(),l.trys.pop()
continue
default:if(!(a=0<(a=l.trys).length&&a[a.length-1])&&(6===t[0]||2===t[0])){l=0
continue}if(3===t[0]&&(!a||t[1]>a[0]&&t[1]<a[3]))l.label=t[1]
else if(6===t[0]&&l.label<a[1])l.label=a[1],a=t
else{if(!(a&&l.label<a[2])){a[2]&&l.ops.pop(),l.trys.pop()
continue}l.label=a[2],l.ops.push(t)}}t=i.call(n,l)}catch(e){t=[6,e],s=0}finally{o=a=0}if(5&t[0])throw t[1]
return{value:t[0]?t[1]:void 0,done:!0}}}},s=this&&this.__read||function(e,t){var r='function'==typeof Symbol&&e[Symbol.iterator]
if(!r)return e
var n,i,o=r.call(e),s=[]
try{for(;(void 0===t||0<t--)&&!(n=o.next()).done;)s.push(n.value)}catch(e){i={error:e}}finally{try{n&&!n.done&&(r=o.return)&&r.call(o)}finally{if(i)throw i.error}}return s},a=this&&this.__spreadArray||function(e,t,r){if(r||2===arguments.length)for(var n,i=0,o=t.length;i<o;i++)!n&&i in t||((n=n||Array.prototype.slice.call(t,0,i))[i]=t[i])
return e.concat(n||Array.prototype.slice.call(t))},l=this&&this.__values||function(e){var t='function'==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0
if(r)return r.call(e)
if(e&&'number'==typeof e.length)return{next:function(){return{value:(e=e&&n>=e.length?void 0:e)&&e[n++],done:!e}}}
throw new TypeError(t?'Object is not iterable.':'Symbol.iterator is not defined.')}
function i(e){var t=this,i=(void 0===e&&(e=[]),0),o=[]
this.size=function(){return i},this.empty=function(){return 0===i},this.clear=function(){i=0,o.length=0},this.front=function(){if(!this.empty())return o[0]},this.back=function(){if(!this.empty())return o[i-1]},this.forEach=function(e){o.forEach(e)},this.getElementByPos=function(e){if(e<0||i<=e)throw new Error('pos must more than 0 and less than vector\'s size')
return o[e]},this.eraseElementByPos=function(e){if(e<0||i<=e)throw new Error('pos must more than 0 and less than vector\'s size')
for(var t=e;t<i-1;++t)o[t]=o[t+1]
this.popBack()},this.eraseElementByValue=function(t){var r=[]
this.forEach(function(e){e!==t&&r.push(e)}),r.forEach(function(e,t){o[t]=e})
for(var e=r.length;e<i;)this.popBack()},this.pushBack=function(e){o.push(e),++i},this.popBack=function(){o.pop(),0<i&&--i},this.setElementByPos=function(e,t){if(e<0||i<=e)throw new Error('pos must more than 0 and less than vector\'s size')
o[e]=t},this.insert=function(e,t,r){if(void 0===r&&(r=1),e<0||i<e)throw new Error('pos must more than 0 and less than or equal to vector\'s size')
o.splice.apply(o,a([e,0],s(new Array(r).fill(t)),!1)),i+=r},this.find=function(e){return o.includes(e)},this.reverse=function(){o.reverse()},this.unique=function(){var r,n=[]
this.forEach(function(e,t){0!==t&&e===r||(n.push(e),r=e)}),n.forEach(function(e,t){o[t]=e})
for(var e=n.length;e<i;)this.popBack()},this.sort=function(e){o.sort(e)},this[Symbol.iterator]=function(){return function(){return n(this,function(e){switch(e.label){case 0:return[5,l(o)]
case 1:return[2,e.sent()]}})}()},e.forEach(function(e){return t.pushBack(e)}),Object.freeze(this)}Object.defineProperty(r,'__esModule',{value:!0}),Object.freeze(i),r.default=i},{}],36:[function(e,t,r){Object.defineProperty(r,'__esModule',{value:!0}),r.HashMap=r.HashSet=r.Map=r.Set=r.PriorityQueue=r.Deque=r.LinkList=r.Queue=r.Stack=r.Vector=void 0
var n=e('./Vector/Vector'),n=(r.Vector=n.default,e('./Stack/Stack')),n=(r.Stack=n.default,e('./Queue/Queue')),n=(r.Queue=n.default,e('./LinkList/LinkList')),n=(r.LinkList=n.default,e('./Deque/Deque')),n=(r.Deque=n.default,e('./PriorityQueue/PriorityQueue')),n=(r.PriorityQueue=n.default,e('./Set/Set')),n=(r.Set=n.default,e('./Map/Map')),n=(r.Map=n.default,e('./HashSet/HashSet')),n=(r.HashSet=n.default,e('./HashMap/HashMap'))
r.HashMap=n.default},{'./Deque/Deque':26,'./HashMap/HashMap':27,'./HashSet/HashSet':28,'./LinkList/LinkList':29,'./Map/Map':30,'./PriorityQueue/PriorityQueue':31,'./Queue/Queue':32,'./Set/Set':33,'./Stack/Stack':34,'./Vector/Vector':35}],37:[function(e,t,r){const n=e('yallist'),s=Symbol('max'),a=Symbol('length'),l=Symbol('lengthCalculator'),o=Symbol('allowStale'),u=Symbol('maxAge'),c=Symbol('dispose'),h=Symbol('noDisposeOnSet'),f=Symbol('lruList'),p=Symbol('cache'),i=Symbol('updateAgeOnGet'),d=()=>1
const g=(e,t,r)=>{t=e[p].get(t)
if(t){var n=t.value
if(y(e,n)){if(m(e,t),!e[o])return}else r&&(e[i]&&(t.value.now=Date.now()),e[f].unshiftNode(t))
return n.value}},y=(e,t)=>{var r
return!(!t||!t.maxAge&&!e[u])&&(r=Date.now()-t.now,t.maxAge?r>t.maxAge:e[u]&&r>e[u])},v=t=>{if(t[a]>t[s])for(let e=t[f].tail;t[a]>t[s]&&null!==e;){var r=e.prev
m(t,e),e=r}},m=(e,t)=>{var r
t&&(r=t.value,e[c]&&e[c](r.key,r.value),e[a]-=r.length,e[p].delete(r.key),e[f].removeNode(t))}
class b{constructor(e,t,r,n,i){this.key=e,this.value=t,this.length=r,this.now=n,this.maxAge=i||0}}const w=(e,t,r,n)=>{let i=r.value
y(e,i)&&(m(e,r),e[o]||(i=void 0)),i&&t.call(n,i.value,i.key,e)}
t.exports=class{constructor(e){if((e=(e='number'==typeof e?{max:e}:e)||{}).max&&('number'!=typeof e.max||e.max<0))throw new TypeError('max must be a non-negative number')
this[s]=e.max||1/0
var t=e.length||d
if(this[l]='function'!=typeof t?d:t,this[o]=e.stale||!1,e.maxAge&&'number'!=typeof e.maxAge)throw new TypeError('maxAge must be a number')
this[u]=e.maxAge||0,this[c]=e.dispose,this[h]=e.noDisposeOnSet||!1,this[i]=e.updateAgeOnGet||!1,this.reset()}set max(e){if('number'!=typeof e||e<0)throw new TypeError('max must be a non-negative number')
this[s]=e||1/0,v(this)}get max(){return this[s]}set allowStale(e){this[o]=!!e}get allowStale(){return this[o]}set maxAge(e){if('number'!=typeof e)throw new TypeError('maxAge must be a non-negative number')
this[u]=e,v(this)}get maxAge(){return this[u]}set lengthCalculator(e){(e='function'!=typeof e?d:e)!==this[l]&&(this[l]=e,this[a]=0,this[f].forEach(e=>{e.length=this[l](e.value,e.key),this[a]+=e.length})),v(this)}get lengthCalculator(){return this[l]}get length(){return this[a]}get itemCount(){return this[f].length}rforEach(t,r){r=r||this
for(let e=this[f].tail;null!==e;){var n=e.prev
w(this,t,e,r),e=n}}forEach(t,r){r=r||this
for(let e=this[f].head;null!==e;){var n=e.next
w(this,t,e,r),e=n}}keys(){return this[f].toArray().map(e=>e.key)}values(){return this[f].toArray().map(e=>e.value)}reset(){this[c]&&this[f]&&this[f].length&&this[f].forEach(e=>this[c](e.key,e.value)),this[p]=new Map,this[f]=new n,this[a]=0}dump(){return this[f].map(e=>!y(this,e)&&{k:e.key,v:e.value,e:e.now+(e.maxAge||0)}).toArray().filter(e=>e)}dumpLru(){return this[f]}set(e,t,r){if((r=r||this[u])&&'number'!=typeof r)throw new TypeError('maxAge must be a number')
var n,i=r?Date.now():0,o=this[l](t,e)
return this[p].has(e)?o>this[s]?(m(this,this[p].get(e)),!1):(n=this[p].get(e).value,this[c]&&!this[h]&&this[c](e,n.value),n.now=i,n.maxAge=r,n.value=t,this[a]+=o-n.length,n.length=o,this.get(e),v(this),!0):(n=new b(e,t,o,i,r)).length>this[s]?(this[c]&&this[c](e,t),!1):(this[a]+=n.length,this[f].unshift(n),this[p].set(e,this[f].head),v(this),!0)}has(e){return!!this[p].has(e)&&(e=this[p].get(e).value,!y(this,e))}get(e){return g(this,e,!0)}peek(e){return g(this,e,!1)}pop(){var e=this[f].tail
return e?(m(this,e),e.value):null}del(e){m(this,this[p].get(e))}load(t){this.reset()
var r=Date.now()
for(let e=t.length-1;0<=e;e--){var n=t[e],i=n.e||0
0===i?this.set(n.k,n.v):0<(i=i-r)&&this.set(n.k,n.v,i)}}prune(){this[p].forEach((e,t)=>g(this,t,!1))}}},{yallist:83}],38:[function(e,a,t){!function(s){!function(){const o=a.exports
o.types={0:'reserved',1:'connect',2:'connack',3:'publish',4:'puback',5:'pubrec',6:'pubrel',7:'pubcomp',8:'subscribe',9:'suback',10:'unsubscribe',11:'unsuback',12:'pingreq',13:'pingresp',14:'disconnect',15:'auth'},o.codes={}
for(const n in o.types){var e=o.types[n]
o.codes[e]=n}o.CMD_SHIFT=4,o.CMD_MASK=240,o.DUP_MASK=8,o.QOS_MASK=3,o.QOS_SHIFT=1,o.RETAIN_MASK=1,o.VARBYTEINT_MASK=127,o.VARBYTEINT_FIN_MASK=128,o.VARBYTEINT_MAX=268435455,o.SESSIONPRESENT_MASK=1,o.SESSIONPRESENT_HEADER=s.from([o.SESSIONPRESENT_MASK]),o.CONNACK_HEADER=s.from([o.codes.connack<<o.CMD_SHIFT]),o.USERNAME_MASK=128,o.PASSWORD_MASK=64,o.WILL_RETAIN_MASK=32,o.WILL_QOS_MASK=24,o.WILL_QOS_SHIFT=3,o.WILL_FLAG_MASK=4,o.CLEAN_SESSION_MASK=2,o.CONNECT_HEADER=s.from([o.codes.connect<<o.CMD_SHIFT]),o.properties={sessionExpiryInterval:17,willDelayInterval:24,receiveMaximum:33,maximumPacketSize:39,topicAliasMaximum:34,requestResponseInformation:25,requestProblemInformation:23,userProperties:38,authenticationMethod:21,authenticationData:22,payloadFormatIndicator:1,messageExpiryInterval:2,contentType:3,responseTopic:8,correlationData:9,maximumQoS:36,retainAvailable:37,assignedClientIdentifier:18,reasonString:31,wildcardSubscriptionAvailable:40,subscriptionIdentifiersAvailable:41,sharedSubscriptionAvailable:42,serverKeepAlive:19,responseInformation:26,serverReference:28,topicAlias:35,subscriptionIdentifier:11},o.propertiesCodes={}
for(const i in o.properties){var t=o.properties[i]
o.propertiesCodes[t]=i}function r(i){return[0,1,2].map(n=>[0,1].map(r=>[0,1].map(e=>{var t=s.alloc(1)
return t.writeUInt8(o.codes[i]<<o.CMD_SHIFT|(r?o.DUP_MASK:0)|n<<o.QOS_SHIFT|e,0,!0),t})))}o.propertiesTypes={sessionExpiryInterval:'int32',willDelayInterval:'int32',receiveMaximum:'int16',maximumPacketSize:'int32',topicAliasMaximum:'int16',requestResponseInformation:'byte',requestProblemInformation:'byte',userProperties:'pair',authenticationMethod:'string',authenticationData:'binary',payloadFormatIndicator:'byte',messageExpiryInterval:'int32',contentType:'string',responseTopic:'string',correlationData:'binary',maximumQoS:'int8',retainAvailable:'byte',assignedClientIdentifier:'string',reasonString:'string',wildcardSubscriptionAvailable:'byte',subscriptionIdentifiersAvailable:'byte',sharedSubscriptionAvailable:'byte',serverKeepAlive:'int16',responseInformation:'string',serverReference:'string',topicAlias:'int16',subscriptionIdentifier:'var'},o.PUBLISH_HEADER=r('publish'),o.SUBSCRIBE_HEADER=r('subscribe'),o.SUBSCRIBE_OPTIONS_QOS_MASK=3,o.SUBSCRIBE_OPTIONS_NL_MASK=1,o.SUBSCRIBE_OPTIONS_NL_SHIFT=2,o.SUBSCRIBE_OPTIONS_RAP_MASK=1,o.SUBSCRIBE_OPTIONS_RAP_SHIFT=3,o.SUBSCRIBE_OPTIONS_RH_MASK=3,o.SUBSCRIBE_OPTIONS_RH_SHIFT=4,o.SUBSCRIBE_OPTIONS_RH=[0,16,32],o.SUBSCRIBE_OPTIONS_NL=4,o.SUBSCRIBE_OPTIONS_RAP=8,o.SUBSCRIBE_OPTIONS_QOS=[0,1,2],o.UNSUBSCRIBE_HEADER=r('unsubscribe'),o.ACKS={unsuback:r('unsuback'),puback:r('puback'),pubcomp:r('pubcomp'),pubrel:r('pubrel'),pubrec:r('pubrec')},o.SUBACK_HEADER=s.from([o.codes.suback<<o.CMD_SHIFT]),o.VERSION3=s.from([3]),o.VERSION4=s.from([4]),o.VERSION5=s.from([5]),o.VERSION131=s.from([131]),o.VERSION132=s.from([132]),o.QOS=[0,1,2].map(e=>s.from([e])),o.EMPTY={pingreq:s.from([o.codes.pingreq<<4,0]),pingresp:s.from([o.codes.pingresp<<4,0]),disconnect:s.from([o.codes.disconnect<<4,0])}}.call(this)}.call(this,e('buffer').Buffer)},{buffer:17}],39:[function(t,r,e){!function(s){!function(){const n=t('./writeToStream'),e=t('events')
class i extends e{constructor(){super(),this._array=new Array(20),this._i=0}write(e){return this._array[this._i++]=e,!0}concat(){let e=0
var t=new Array(this._array.length),r=this._array
let n=0,i
for(i=0;i<r.length&&void 0!==r[i];i++)'string'!=typeof r[i]?t[i]=r[i].length:t[i]=s.byteLength(r[i]),e+=t[i]
var o=s.allocUnsafe(e)
for(i=0;i<r.length&&void 0!==r[i];i++)'string'!=typeof r[i]?r[i].copy(o,n):o.write(r[i],n),n+=t[i]
return o}}r.exports=function(e,t){var r=new i
return n(e,r,t),r.concat()}}.call(this)}.call(this,t('buffer').Buffer)},{'./writeToStream':44,buffer:17,events:22}],40:[function(e,t,r){r.parser=e('./parser').parser,r.generate=e('./generate'),r.writeToStream=e('./writeToStream')},{'./generate':39,'./parser':43,'./writeToStream':44}],41:[function(e,n,t){!function(o){!function(){const t={},i=o.isBuffer(o.from([1,2]).subarray(0,1))
function r(e){var t=o.allocUnsafe(2)
return t.writeUInt8(e>>8,0),t.writeUInt8(255&e,1),t}n.exports={cache:t,generateCache:function(){for(let e=0;e<65536;e++)t[e]=r(e)},generateNumber:r,genBufVariableByteInt:function(e){let t=0,r=0
for(var n=o.allocUnsafe(4);t=e%128|0,0<(e=e/128|0)&&(t|=128),n.writeUInt8(t,r++),0<e&&r<4;);return 0<e&&(r=0),i?n.subarray(0,r):n.slice(0,r)},generate4ByteBuffer:function(e){var t=o.allocUnsafe(4)
return t.writeUInt32BE(e,0),t}}}.call(this)}.call(this,e('buffer').Buffer)},{buffer:17}],42:[function(e,t,r){t.exports=class{constructor(){this.cmd=null,this.retain=!1,this.qos=0,this.dup=!1,this.length=-1,this.topic=null,this.payload=null}}},{}],43:[function(e,t,r){const n=e('bl'),i=e('events'),o=e('./packet'),a=e('./constants'),l=e('debug')('mqtt-packet:parser')
class s extends i{constructor(){super(),this.parser=this.constructor.parser}static parser(e){return this instanceof s?(this.settings=e||{},this._states=['_parseHeader','_parseLength','_parsePayload','_newPacket'],this._resetState(),this):(new s).parser(e)}_resetState(){l('_resetState: resetting packet, error, _list, and _stateCounter'),this.packet=new o,this.error=null,this._list=n(),this._stateCounter=0}parse(e){for(this.error&&this._resetState(),this._list.append(e),l('parse: current state: %s',this._states[this._stateCounter]);(-1!==this.packet.length||0<this._list.length)&&this[this._states[this._stateCounter]]()&&!this.error;)this._stateCounter++,l('parse: state complete. _stateCounter is now: %d',this._stateCounter),l('parse: packet.length: %d, buffer list length: %d',this.packet.length,this._list.length),this._stateCounter>=this._states.length&&(this._stateCounter=0)
return l('parse: exited while loop. packet: %d, buffer list length: %d',this.packet.length,this._list.length),this._list.length}_parseHeader(){var e=this._list.readUInt8(0)
return this.packet.cmd=a.types[e>>a.CMD_SHIFT],this.packet.retain=0!=(e&a.RETAIN_MASK),this.packet.qos=e>>a.QOS_SHIFT&a.QOS_MASK,this.packet.dup=0!=(e&a.DUP_MASK),l('_parseHeader: packet: %o',this.packet),this._list.consume(1),!0}_parseLength(){var e=this._parseVarByteNum(!0)
return e&&(this.packet.length=e.value,this._list.consume(e.bytes)),l('_parseLength %d',e.value),!!e}_parsePayload(){l('_parsePayload: payload %O',this._list)
let e=!1
if(0===this.packet.length||this._list.length>=this.packet.length){switch(this._pos=0,this.packet.cmd){case'connect':this._parseConnect()
break
case'connack':this._parseConnack()
break
case'publish':this._parsePublish()
break
case'puback':case'pubrec':case'pubrel':case'pubcomp':this._parseConfirmation()
break
case'subscribe':this._parseSubscribe()
break
case'suback':this._parseSuback()
break
case'unsubscribe':this._parseUnsubscribe()
break
case'unsuback':this._parseUnsuback()
break
case'pingreq':case'pingresp':break
case'disconnect':this._parseDisconnect()
break
case'auth':this._parseAuth()
break
default:this._emitError(new Error('Not supported'))}e=!0}return l('_parsePayload complete result: %s',e),e}_parseConnect(){l('_parseConnect')
var e={},t=this.packet,r=this._parseString()
if(null===r)return this._emitError(new Error('Cannot parse protocolId'))
if('MQTT'!==r&&'MQIsdp'!==r)return this._emitError(new Error('Invalid protocolId'))
if(t.protocolId=r,this._pos>=this._list.length)return this._emitError(new Error('Packet too short'))
if(t.protocolVersion=this._list.readUInt8(this._pos),128<=t.protocolVersion&&(t.bridgeMode=!0,t.protocolVersion=t.protocolVersion-128),3!==t.protocolVersion&&4!==t.protocolVersion&&5!==t.protocolVersion)return this._emitError(new Error('Invalid protocol version'))
if(this._pos++,this._pos>=this._list.length)return this._emitError(new Error('Packet too short'))
if(e.username=this._list.readUInt8(this._pos)&a.USERNAME_MASK,e.password=this._list.readUInt8(this._pos)&a.PASSWORD_MASK,e.will=this._list.readUInt8(this._pos)&a.WILL_FLAG_MASK,e.will&&(t.will={},t.will.retain=0!=(this._list.readUInt8(this._pos)&a.WILL_RETAIN_MASK),t.will.qos=(this._list.readUInt8(this._pos)&a.WILL_QOS_MASK)>>a.WILL_QOS_SHIFT),t.clean=0!=(this._list.readUInt8(this._pos)&a.CLEAN_SESSION_MASK),this._pos++,t.keepalive=this._parseNum(),-1===t.keepalive)return this._emitError(new Error('Packet too short'))
5===t.protocolVersion&&(r=this._parseProperties(),Object.getOwnPropertyNames(r).length)&&(t.properties=r)
var r=this._parseString()
if(null===r)return this._emitError(new Error('Packet too short'))
if(t.clientId=r,l('_parseConnect: packet.clientId: %s',t.clientId),e.will){if(5===t.protocolVersion&&(r=this._parseProperties(),Object.getOwnPropertyNames(r).length)&&(t.will.properties=r),null===(r=this._parseString()))return this._emitError(new Error('Cannot parse will topic'))
if(t.will.topic=r,l('_parseConnect: packet.will.topic: %s',t.will.topic),null===(r=this._parseBuffer()))return this._emitError(new Error('Cannot parse will payload'))
t.will.payload=r,l('_parseConnect: packet.will.paylaod: %s',t.will.payload)}if(e.username){if(null===(r=this._parseString()))return this._emitError(new Error('Cannot parse username'))
t.username=r,l('_parseConnect: packet.username: %s',t.username)}if(e.password){if(null===(r=this._parseBuffer()))return this._emitError(new Error('Cannot parse password'))
t.password=r}return this.settings=t,l('_parseConnect: complete'),t}_parseConnack(){l('_parseConnack')
var e,t=this.packet
if(this._list.length<1)return null
if(t.sessionPresent=!!(this._list.readUInt8(this._pos++)&a.SESSIONPRESENT_MASK),5===this.settings.protocolVersion)2<=this._list.length?t.reasonCode=this._list.readUInt8(this._pos++):t.reasonCode=0
else{if(this._list.length<2)return null
t.returnCode=this._list.readUInt8(this._pos++)}if(-1===t.returnCode||-1===t.reasonCode)return this._emitError(new Error('Cannot parse return code'))
5===this.settings.protocolVersion&&(e=this._parseProperties(),Object.getOwnPropertyNames(e).length)&&(t.properties=e),l('_parseConnack: complete')}_parsePublish(){l('_parsePublish')
var e,t=this.packet
if(t.topic=this._parseString(),null===t.topic)return this._emitError(new Error('Cannot parse topic'))
0<t.qos&&!this._parseMessageId()||(5===this.settings.protocolVersion&&(e=this._parseProperties(),Object.getOwnPropertyNames(e).length)&&(t.properties=e),t.payload=this._list.slice(this._pos,t.length),l('_parsePublish: payload from buffer list: %o',t.payload))}_parseSubscribe(){l('_parseSubscribe')
var e,t,r,n,i,o,s=this.packet
if(1!==s.qos)return this._emitError(new Error('Wrong subscribe header'))
if(s.subscriptions=[],this._parseMessageId())for(5===this.settings.protocolVersion&&(o=this._parseProperties(),Object.getOwnPropertyNames(o).length)&&(s.properties=o);this._pos<s.length;){if(null===(i=this._parseString()))return this._emitError(new Error('Cannot parse topic'))
if(this._pos>=s.length)return this._emitError(new Error('Malformed Subscribe Payload'))
e=(t=this._parseByte())&a.SUBSCRIBE_OPTIONS_QOS_MASK,n=0!=(t>>a.SUBSCRIBE_OPTIONS_NL_SHIFT&a.SUBSCRIBE_OPTIONS_NL_MASK),r=0!=(t>>a.SUBSCRIBE_OPTIONS_RAP_SHIFT&a.SUBSCRIBE_OPTIONS_RAP_MASK),t=t>>a.SUBSCRIBE_OPTIONS_RH_SHIFT&a.SUBSCRIBE_OPTIONS_RH_MASK,i={topic:i,qos:e},5===this.settings.protocolVersion?(i.nl=n,i.rap=r,i.rh=t):this.settings.bridgeMode&&(i.rh=0,i.rap=!0,i.nl=!0),l('_parseSubscribe: push subscription `%s` to subscription',i),s.subscriptions.push(i)}}_parseSuback(){l('_parseSuback')
var e,t=this.packet
if(this.packet.granted=[],this._parseMessageId())for(5===this.settings.protocolVersion&&(e=this._parseProperties(),Object.getOwnPropertyNames(e).length)&&(t.properties=e);this._pos<this.packet.length;)this.packet.granted.push(this._list.readUInt8(this._pos++))}_parseUnsubscribe(){l('_parseUnsubscribe')
var e,t=this.packet
if(t.unsubscriptions=[],this._parseMessageId())for(5===this.settings.protocolVersion&&(e=this._parseProperties(),Object.getOwnPropertyNames(e).length)&&(t.properties=e);this._pos<t.length;){var r=this._parseString()
if(null===r)return this._emitError(new Error('Cannot parse topic'))
l('_parseUnsubscribe: push topic `%s` to unsubscriptions',r),t.unsubscriptions.push(r)}}_parseUnsuback(){l('_parseUnsuback')
var e=this.packet
if(!this._parseMessageId())return this._emitError(new Error('Cannot parse messageId'))
if(5===this.settings.protocolVersion){var t=this._parseProperties()
for(Object.getOwnPropertyNames(t).length&&(e.properties=t),e.granted=[];this._pos<this.packet.length;)this.packet.granted.push(this._list.readUInt8(this._pos++))}}_parseConfirmation(){l('_parseConfirmation: packet.cmd: `%s`',this.packet.cmd)
var e,t=this.packet
return this._parseMessageId(),5===this.settings.protocolVersion&&(2<t.length?(t.reasonCode=this._parseByte(),l('_parseConfirmation: packet.reasonCode `%d`',t.reasonCode)):t.reasonCode=0,3<t.length)&&(e=this._parseProperties(),Object.getOwnPropertyNames(e).length&&(t.properties=e)),!0}_parseDisconnect(){var e,t=this.packet
return l('_parseDisconnect'),5===this.settings.protocolVersion&&(0<this._list.length?t.reasonCode=this._parseByte():t.reasonCode=0,e=this._parseProperties(),Object.getOwnPropertyNames(e).length)&&(t.properties=e),l('_parseDisconnect result: true'),!0}_parseAuth(){l('_parseAuth')
var e=this.packet
if(5!==this.settings.protocolVersion)return this._emitError(new Error('Not supported auth packet for this version MQTT'))
e.reasonCode=this._parseByte()
var t=this._parseProperties()
return Object.getOwnPropertyNames(t).length&&(e.properties=t),l('_parseAuth: result: true'),!0}_parseMessageId(){var e=this.packet
return e.messageId=this._parseNum(),null===e.messageId?(this._emitError(new Error('Cannot parse messageId')),!1):(l('_parseMessageId: packet.messageId %d',e.messageId),!0)}_parseString(e){var t=this._parseNum(),r=t+this._pos
return-1===t||r>this._list.length||r>this.packet.length?null:(r=this._list.toString('utf8',this._pos,r),this._pos+=t,l('_parseString: result: %s',r),r)}_parseStringPair(){return l('_parseStringPair'),{name:this._parseString(),value:this._parseString()}}_parseBuffer(){var e=this._parseNum(),t=e+this._pos
return-1===e||t>this._list.length||t>this.packet.length?null:(t=this._list.slice(this._pos,t),this._pos+=e,l('_parseBuffer: result: %o',t),t)}_parseNum(){var e
return this._list.length-this._pos<2?-1:(e=this._list.readUInt16BE(this._pos),this._pos+=2,l('_parseNum: result: %s',e),e)}_parse4ByteNum(){var e
return this._list.length-this._pos<4?-1:(e=this._list.readUInt32BE(this._pos),this._pos+=4,l('_parse4ByteNum: result: %s',e),e)}_parseVarByteNum(e){l('_parseVarByteNum')
let t=0,r=1,n=0,i=!1,o
for(var s=this._pos||0;t<4&&s+t<this._list.length;){if(o=this._list.readUInt8(s+t++),n+=r*(o&a.VARBYTEINT_MASK),r*=128,!(o&a.VARBYTEINT_FIN_MASK)){i=!0
break}if(this._list.length<=t)break}return!i&&4===t&&this._list.length>=t&&this._emitError(new Error('Invalid variable byte integer')),s&&(this._pos+=t),i=!!i&&(e?{bytes:t,value:n}:n),l('_parseVarByteNum: result: %o',i),i}_parseByte(){let e
return this._pos<this._list.length&&(e=this._list.readUInt8(this._pos),this._pos++),l('_parseByte: result: %o',e),e}_parseByType(e){switch(l('_parseByType: type: %s',e),e){case'byte':return 0!==this._parseByte()
case'int8':return this._parseByte()
case'int16':return this._parseNum()
case'int32':return this._parse4ByteNum()
case'var':return this._parseVarByteNum()
case'string':return this._parseString()
case'pair':return this._parseStringPair()
case'binary':return this._parseBuffer()}}_parseProperties(){l('_parseProperties')
for(var e=this._parseVarByteNum(),t=this._pos+e,r={};this._pos<t;){var n=this._parseByte()
if(!n)return this._emitError(new Error('Cannot parse property code type')),!1
var i,o,n=a.propertiesCodes[n]
if(!n)return this._emitError(new Error('Unknown property')),!1
'userProperties'===n?(r[n]||(r[n]=Object.create(null)),i=this._parseByType(a.propertiesTypes[n]),r[n][i.name]?(Array.isArray(r[n][i.name])||(o=r[n][i.name],r[n][i.name]=[o]),r[n][i.name].push(i.value)):r[n][i.name]=i.value):r[n]?(Array.isArray(r[n])||(r[n]=[r[n]]),r[n].push(this._parseByType(a.propertiesTypes[n]))):r[n]=this._parseByType(a.propertiesTypes[n])}return r}_newPacket(){return l('_newPacket'),this.packet&&(this._list.consume(this.packet.length),l('_newPacket: parser emit packet: packet.cmd: %s, packet.payload: %s, packet.length: %d',this.packet.cmd,this.packet.payload,this.packet.length),this.emit('packet',this.packet)),l('_newPacket: new packet'),this.packet=new o,!(this._pos=0)}_emitError(e){l('_emitError'),this.error=e,this.emit('error',e)}}t.exports=s},{'./constants':38,'./packet':42,bl:15,debug:18,events:22}],44:[function(f,p,e){!function(ge){!function(){const X=f('./constants'),ee=ge.allocUnsafe(0),te=ge.from([0]),e=f('./numbers'),re=f('process-nextick-args').nextTick,ne=f('debug')('mqtt-packet:writeToStream'),r=e.cache,n=e.generateNumber,ie=e.generateCache,a=e.genBufVariableByteInt,o=e.generate4ByteBuffer
let oe=l,se=!0
function t(i,o,n){switch(ne('generate called'),o.cork&&(o.cork(),re(ae,o)),se&&(se=!1,ie()),ne('generate: packet.cmd: %s',i.cmd),i.cmd){case'connect':{var s=i
var a=o
var s=s||{},l=s.protocolId||'MQTT'
let e=s.protocolVersion||4
var u=s.will
let t=s.clean
var c=s.keepalive||0,h=s.clientId||'',f=s.username,p=s.password,d=s.properties
void 0===t&&(t=!0)
let r=0
if(!l||'string'!=typeof l&&!ge.isBuffer(l))return a.emit('error',new Error('Invalid protocolId')),!1
if(r+=l.length+2,3!==e&&4!==e&&5!==e)return a.emit('error',new Error('Invalid protocol version')),!1
if(r+=1,('string'==typeof h||ge.isBuffer(h))&&(h||4<=e)&&(h||t))r+=ge.byteLength(h)+2
else{if(e<4)return a.emit('error',new Error('clientId must be supplied before 3.1.1')),!1
if(0==+t)return a.emit('error',new Error('clientId must be given if cleanSession set to 0')),!1}if('number'!=typeof c||c<0||65535<c||c%1!=0)return a.emit('error',new Error('Invalid keepalive')),!1
if(r=r+2+1,5===e){var j=he(a,d)
if(!j)return!1
r+=j.length}if(u){if('object'!=typeof u)return a.emit('error',new Error('Invalid will')),!1
if(!u.topic||'string'!=typeof u.topic)return a.emit('error',new Error('Invalid will topic')),!1
if(r=r+(ge.byteLength(u.topic)+2)+2,u.payload){if(!(0<=u.payload.length))return a.emit('error',new Error('Invalid will payload')),!1
'string'==typeof u.payload?r+=ge.byteLength(u.payload):r+=u.payload.length}var g={}
if(5===e){if(!(g=he(a,u.properties)))return!1
r+=g.length}}let n=!1
if(null!=f){if(!de(f))return a.emit('error',new Error('Invalid username')),!1
n=!0,r+=ge.byteLength(f)+2}if(null!=p){if(!n)return a.emit('error',new Error('Username is required to use password')),!1
if(!de(p))return a.emit('error',new Error('Invalid password')),!1
r+=pe(p)+2}a.write(X.CONNECT_HEADER),le(a,r),ce(a,l),s.bridgeMode&&(e+=128),a.write(131===e?X.VERSION131:132===e?X.VERSION132:4===e?X.VERSION4:5===e?X.VERSION5:X.VERSION3)
d=0
return d=(d=(d=(d=(d=(d|=null!=f?X.USERNAME_MASK:0)|(null!=p?X.PASSWORD_MASK:0))|(u&&u.retain?X.WILL_RETAIN_MASK:0))|(u&&u.qos?u.qos<<X.WILL_QOS_SHIFT:0))|(u?X.WILL_FLAG_MASK:0))|(t?X.CLEAN_SESSION_MASK:0),a.write(ge.from([d])),oe(a,c),5===e&&j.write(),ce(a,h),u&&(5===e&&g.write(),ue(a,u.topic),ce(a,u.payload)),null!=f&&ce(a,f),null!=p&&ce(a,p),!0
return}case'connack':{l=i
s=o
d=n
d=d?d.protocolVersion:4,l=l||{},c=5===d?l.reasonCode:l.returnCode,j=l.properties
let e=2
if('number'!=typeof c)return s.emit('error',new Error('Invalid return code')),!1
let t=null
if(5===d){if(!(t=he(s,j)))return!1
e+=t.length}return s.write(X.CONNACK_HEADER),le(s,e),s.write(l.sessionPresent?X.SESSIONPRESENT_HEADER:te),s.write(ge.from([c])),null!=t&&t.write(),!0
return}case'publish':{h=i
g=o
u=n
ne('publish: packet: %o',h)
var u=u?u.protocolVersion:4,h=h||{},f=h.qos||0,a=h.retain?X.RETAIN_MASK:0,p=h.topic,y=h.payload||ee,v=h.messageId,m=h.properties
let e=0
if('string'==typeof p)e+=ge.byteLength(p)+2
else{if(!ge.isBuffer(p))return g.emit('error',new Error('Invalid topic')),!1
e+=p.length+2}if(ge.isBuffer(y)?e+=y.length:e+=ge.byteLength(y),f&&'number'!=typeof v)return g.emit('error',new Error('Invalid messageId')),!1
f&&(e+=2)
let t=null
if(5===u){if(!(t=he(g,m)))return!1
e+=t.length}return g.write(X.PUBLISH_HEADER[f][h.dup?1:0][a?1:0]),le(g,e),oe(g,pe(p)),g.write(p),0<f&&oe(g,v),null!=t&&t.write(),ne('publish: payload: %o',y),g.write(y)
return}case'puback':case'pubrec':case'pubrel':case'pubcomp':{m=i
v=o
y=n
var b=y?y.protocolVersion:4,m=m||{},w=m.cmd||'puback',U=m.messageId,_=m.dup&&'pubrel'===w?X.DUP_MASK:0
let e=0
var q=m.reasonCode,m=m.properties
let t=5===b?3:2
if('pubrel'===w&&(e=1),'number'!=typeof U)return v.emit('error',new Error('Invalid messageId')),!1
let r=null
if(5===b&&'object'==typeof m){if(!(r=fe(v,m,y,t)))return!1
t+=r.length}return v.write(X.ACKS[w][e][_][0]),le(v,t),oe(v,U),5===b&&v.write(ge.from([q])),null!==r&&r.write(),!0
return}case'subscribe':{w=i
var k=o
_=n
ne('subscribe: packet: ')
var F=_?_.protocolVersion:4,_=w||{},w=_.dup?X.DUP_MASK:0,U=_.messageId,S=_.subscriptions,_=_.properties
let t=0
if('number'!=typeof U)return k.emit('error',new Error('Invalid messageId')),!1
t+=2
let e=null
if(5===F){if(!(e=he(k,_)))return!1
t+=e.length}{if('object'!=typeof S||!S.length)return k.emit('error',new Error('Invalid subscriptions')),!1
for(let e=0;e<S.length;e+=1){var D=S[e].topic,z=S[e].qos
if('string'!=typeof D)return k.emit('error',new Error('Invalid subscriptions - invalid topic')),!1
if('number'!=typeof z)return k.emit('error',new Error('Invalid subscriptions - invalid qos')),!1
if(5===F){if('boolean'!=typeof(S[e].nl||!1))return k.emit('error',new Error('Invalid subscriptions - invalid No Local')),!1
if('boolean'!=typeof(S[e].rap||!1))return k.emit('error',new Error('Invalid subscriptions - invalid Retain as Published')),!1
z=S[e].rh||0
if('number'!=typeof z||2<z)return k.emit('error',new Error('Invalid subscriptions - invalid Retain Handling')),!1}t+=ge.byteLength(D)+2+1}}ne('subscribe: writing to stream: %o',X.SUBSCRIBE_HEADER),k.write(X.SUBSCRIBE_HEADER[1][w?1:0][0]),le(k,t),oe(k,U),null!==e&&e.write()
let r=!0
for(const L of S){var V=L.topic,H=L.qos,W=+L.nl,K=+L.rap,Q=L.rh
let e
ue(k,V),e=X.SUBSCRIBE_OPTIONS_QOS[H],5===F&&(e=(e=(e|=W?X.SUBSCRIBE_OPTIONS_NL:0)|(K?X.SUBSCRIBE_OPTIONS_RAP:0))|(Q?X.SUBSCRIBE_OPTIONS_RH[Q]:0)),r=k.write(ge.from([e]))}return r
return}case'suback':{b=i
var r=o
q=n
var E=q?q.protocolVersion:4,b=b||{},C=b.messageId,$=b.granted,b=b.properties
let t=0
if('number'!=typeof C)return r.emit('error',new Error('Invalid messageId')),!1
{if(t+=2,'object'!=typeof $||!$.length)return r.emit('error',new Error('Invalid qos vector')),!1
for(let e=0;e<$.length;e+=1){if('number'!=typeof $[e])return r.emit('error',new Error('Invalid qos vector')),!1
t+=1}}let e=null
if(5===E){if(!(e=fe(r,b,q,t)))return!1
t+=e.length}return r.write(X.SUBACK_HEADER),le(r,t),oe(r,C),null!==e&&e.write(),r.write(ge.from($))
return}case'unsubscribe':{E=i
var T=o
C=n
var C=C?C.protocolVersion:4,E=E||{},x=E.messageId,A=E.dup?X.DUP_MASK:0,I=E.unsubscriptions,E=E.properties
let t=0
if('number'!=typeof x)return T.emit('error',new Error('Invalid messageId')),!1
{if(t+=2,'object'!=typeof I||!I.length)return T.emit('error',new Error('Invalid unsubscriptions')),!1
for(let e=0;e<I.length;e+=1){if('string'!=typeof I[e])return T.emit('error',new Error('Invalid unsubscriptions')),!1
t+=ge.byteLength(I[e])+2}}let e=null
if(5===C){if(!(e=he(T,E)))return!1
t+=e.length}T.write(X.UNSUBSCRIBE_HEADER[1][A?1:0][0]),le(T,t),oe(T,x),null!==e&&e.write()
let r=!0
for(let e=0;e<I.length;e++)r=ue(T,I[e])
return r
return}case'unsuback':{A=i
var P=o
x=n
var O=x?x.protocolVersion:4,A=A||{},R=A.messageId,M=A.dup?X.DUP_MASK:0,G=A.granted,Y=A.properties,A=A.cmd
let t=2
if('number'!=typeof R)return P.emit('error',new Error('Invalid messageId')),!1
if(5===O){if('object'!=typeof G||!G.length)return P.emit('error',new Error('Invalid qos vector')),!1
for(let e=0;e<G.length;e+=1){if('number'!=typeof G[e])return P.emit('error',new Error('Invalid qos vector')),!1
t+=1}}let e=null
if(5===O){if(!(e=fe(P,Y,x,t)))return!1
t+=e.length}return P.write(X.ACKS[A][0][M][0]),le(P,t),oe(P,R),null!==e&&e.write(),5===O&&P.write(ge.from(G)),!0
return}case'pingreq':case'pingresp':return Y=i,o.write(X.EMPTY[Y.cmd])
case'disconnect':{M=i
R=o
O=n
var N=O?O.protocolVersion:4,M=M||{},B=M.reasonCode,M=M.properties
let e=5===N?1:0,t=null
if(5===N){if(!(t=fe(R,M,O,e)))return!1
e+=t.length}return R.write(ge.from([X.codes.disconnect<<4])),le(R,e),5===N&&R.write(ge.from([B])),null!==t&&t.write(),!0
return}case'auth':var N=i,B=o,t=n,e=t?t.protocolVersion:4,Z=(N=N||{}).reasonCode,N=N.properties,J=5===e?1:0
return 5!==e&&B.emit('error',new Error('Invalid mqtt version for auth packet')),!!(e=fe(B,N,t,J))&&(J+=e.length,B.write(ge.from([X.codes.auth<<4])),le(B,J),B.write(ge.from([Z])),null!==e&&e.write(),!0)
default:return o.emit('error',new Error('Unknown command')),!1}}function ae(e){e.uncork()}Object.defineProperty(t,'cacheNumbers',{get(){return oe===l},set(e){oe=e?(r&&0!==Object.keys(r).length||(se=!0),l):(se=!1,u)}})
const i={}
function le(e,t){if(t>X.VARBYTEINT_MAX)return e.emit('error',new Error('Invalid variable byte integer: '+t))
let r=i[t]
r||(r=a(t),t<16384&&(i[t]=r)),ne('writeVarByteInt: writing to stream: %o',r),e.write(r)}function ue(e,t){var r=ge.byteLength(t)
return oe(e,r),ne('writeString: %s',t),e.write(t,'utf8')}function s(e,t,r){ue(e,t),ue(e,r)}function l(e,t){return ne('writeNumberCached: number: %d',t),ne('writeNumberCached: %o',r[t]),e.write(r[t])}function u(e,t){t=n(t)
return ne('writeNumberGenerated: %o',t),e.write(t)}function ce(e,t){'string'==typeof t?ue(e,t):t?(oe(e,t.length),e.write(t)):oe(e,0)}function he(r,e){if('object'!=typeof e||null!=e.length)return{length:1,write(){h(r,{},0)}}
let n=0
function i(e,n){let t=0
switch(X.propertiesTypes[e]){case'byte':if('boolean'!=typeof n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=2
break
case'int8':if('number'!=typeof n||n<0||255<n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=2
break
case'binary':if(n&&null===n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=1+ge.byteLength(n)+2
break
case'int16':if('number'!=typeof n||n<0||65535<n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=3
break
case'int32':if('number'!=typeof n||n<0||4294967295<n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=5
break
case'var':if('number'!=typeof n||n<0||268435455<n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=1+ge.byteLength(a(n))
break
case'string':if('string'!=typeof n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=3+ge.byteLength(n.toString())
break
case'pair':if('object'!=typeof n)return r.emit('error',new Error(`Invalid ${e}: `+n)),!1
t+=Object.getOwnPropertyNames(n).reduce((e,r)=>{var t=n[r]
return Array.isArray(t)?e+=t.reduce((e,t)=>e+=3+ge.byteLength(r.toString())+2+ge.byteLength(t.toString()),0):e+=3+ge.byteLength(r.toString())+2+ge.byteLength(n[r].toString()),e},0)
break
default:return r.emit('error',new Error(`Invalid property ${e}: `+n)),!1}return t}if(e)for(const s in e){let t=0,r=0
var o=e[s]
if(Array.isArray(o))for(let e=0;e<o.length;e++){if(!(r=i(s,o[e])))return!1
t+=r}else{if(!(r=i(s,o)))return!1
t=r}if(!t)return!1
n+=t}return{length:ge.byteLength(a(n))+n,write(){h(r,e,n)}}}function fe(e,t,r,n){var i=['reasonString','userProperties'],o=r&&r.properties&&r.properties.maximumPacketSize?r.properties.maximumPacketSize:0
let s=he(e,t)
if(o)for(;n+s.length>o;){var a=i.shift()
if(!a||!t[a])return!1
delete t[a],s=he(e,t)}return s}function c(r,n,i){switch(X.propertiesTypes[n]){case'byte':r.write(ge.from([X.properties[n]])),r.write(ge.from([+i]))
break
case'int8':r.write(ge.from([X.properties[n]])),r.write(ge.from([i]))
break
case'binary':r.write(ge.from([X.properties[n]])),ce(r,i)
break
case'int16':r.write(ge.from([X.properties[n]])),oe(r,i)
break
case'int32':r.write(ge.from([X.properties[n]])),e=r,t=i,t=o(t),ne('write4ByteNumber: %o',t),e.write(t)
break
case'var':r.write(ge.from([X.properties[n]])),le(r,i)
break
case'string':r.write(ge.from([X.properties[n]])),ue(r,i)
break
case'pair':Object.getOwnPropertyNames(i).forEach(t=>{var e=i[t]
Array.isArray(e)?e.forEach(e=>{r.write(ge.from([X.properties[n]])),s(r,t.toString(),e.toString())}):(r.write(ge.from([X.properties[n]])),s(r,t.toString(),e.toString()))})
break
default:r.emit('error',new Error(`Invalid property ${n} value: `+i))}var e,t}function h(t,e,r){le(t,r)
for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&null!==e[i]){var n=e[i]
if(Array.isArray(n))for(let e=0;e<n.length;e++)c(t,i,n[e])
else c(t,i,n)}}function pe(e){return e?e instanceof ge?e.length:ge.byteLength(e):0}function de(e){return'string'==typeof e||e instanceof ge}p.exports=t}.call(this)}.call(this,f('buffer').Buffer)},{'./constants':38,'./numbers':41,buffer:17,debug:18,'process-nextick-args':49}],45:[function(e,t,r){var i=864e5
function o(e,t,r,n){t=1.5*r<=t
return Math.round(e/r)+' '+n+(t?'s':'')}t.exports=function(e,t){t=t||{}
var r=typeof e
if(!('string'==r&&0<e.length)){if('number'==r&&isFinite(e))return t.long?(r=e,t=Math.abs(r),i<=t?o(r,t,i,'day'):36e5<=t?o(r,t,36e5,'hour'):6e4<=t?o(r,t,6e4,'minute'):1e3<=t?o(r,t,1e3,'second'):r+' ms'):(t=e,r=Math.abs(t),i<=r?Math.round(t/i)+'d':36e5<=r?Math.round(t/36e5)+'h':6e4<=r?Math.round(t/6e4)+'m':1e3<=r?Math.round(t/1e3)+'s':t+'ms')
throw new Error('val is not a non-empty string or a valid number. val='+JSON.stringify(e))}r=e
if(!(100<(r=String(r)).length)){r=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(r)
if(r){var n=parseFloat(r[1])
switch((r[2]||'ms').toLowerCase()){case'years':case'year':case'yrs':case'yr':case'y':return 315576e5*n
case'weeks':case'week':case'w':return 6048e5*n
case'days':case'day':case'd':return n*i
case'hours':case'hour':case'hrs':case'hr':case'h':return 36e5*n
case'minutes':case'minute':case'mins':case'min':case'm':return 6e4*n
case'seconds':case'second':case'secs':case'sec':case's':return 1e3*n
case'milliseconds':case'millisecond':case'msecs':case'msec':case'ms':return n
default:return}}}}},{}],46:[function(e,t,r){e=e('./lib/number-allocator.js')
t.exports.NumberAllocator=e},{'./lib/number-allocator.js':47}],47:[function(e,t,r){const n=e('js-sdsl').Set,i=e('debug')('number-allocator:trace'),o=e('debug')('number-allocator:error')
function s(e,t){this.low=e,this.high=t}function a(e,t){if(!(this instanceof a))return new a(e,t)
this.min=e,this.max=t,this.ss=new n([],(e,t)=>e.compare(t)),i('Create'),this.clear()}s.prototype.equals=function(e){return this.low===e.low&&this.high===e.high},s.prototype.compare=function(e){return this.low<e.low&&this.high<e.low?-1:e.low<this.low&&e.high<this.low?1:0},a.prototype.firstVacant=function(){return 0===this.ss.size()?null:this.ss.front().low},a.prototype.alloc=function(){var e,t
return 0===this.ss.size()?(i('alloc():empty'),null):((t=(e=this.ss.front()).low)+1<=e.high?++e.low:this.ss.eraseElementByPos(0),i('alloc():'+t),t)},a.prototype.use=function(e){var t=new s(e,e),r=this.ss.lowerBound(t)
if(r){if(r.equals(t))this.ss.eraseElementByValue(r)
else{if(r.low>e)return!1
r.low===e?++r.low:r.high===e?--r.high:(t=r.low,r.low=e+1,this.ss.insert(new s(t,e-1)))}return i('use():'+e),!0}return i('use():failed'),!1},a.prototype.free=function(e){if(e<this.min||e>this.max)o('free():'+e+' is out of range')
else{var t=new s(e,e),r=this.ss.lowerBound(t)
if(r){if(r.low<=e&&e<=r.high)return void o('free():'+e+' has already been vacant')
r===this.ss.front()?e+1===r.low?--r.low:this.ss.insert(t):(n=this.ss.reverseLowerBound(t)).high+1===e?e+1===r.low?(this.ss.eraseElementByValue(n),r.low=n.low):n.high=e:e+1===r.low?r.low=e:this.ss.insert(t)}else{if(r===this.ss.front())return void this.ss.insert(t)
var n=this.ss.reverseLowerBound(t)
n.high+1===e?n.high=e:this.ss.insert(t)}i('free():'+e)}},a.prototype.clear=function(){i('clear()'),this.ss.clear(),this.ss.insert(new s(this.min,this.max))},a.prototype.intervalCount=function(){return this.ss.size()},a.prototype.dump=function(){console.log('length:'+this.ss.size())
for(const e of this.ss)console.log(e)},t.exports=a},{debug:18,'js-sdsl':36}],48:[function(e,t,r){e=e('wrappy')
function n(e){function t(){return t.called?t.value:(t.called=!0,t.value=e.apply(this,arguments))}return t.called=!1,t}function i(e){function t(){if(t.called)throw new Error(t.onceError)
return t.called=!0,t.value=e.apply(this,arguments)}var r=e.name||'Function wrapped with `once`'
return t.onceError=r+' shouldn\'t be called more than once',t.called=!1,t}t.exports=e(n),t.exports.strict=e(i),n.proto=n(function(){Object.defineProperty(Function.prototype,'once',{value:function(){return n(this)},configurable:!0}),Object.defineProperty(Function.prototype,'onceStrict',{value:function(){return i(this)},configurable:!0})})},{wrappy:79}],49:[function(e,t,r){!function(a){!function(){'u'<typeof a||!a.version||0===a.version.indexOf('v0.')||0===a.version.indexOf('v1.')&&0!==a.version.indexOf('v1.8.')?t.exports={nextTick:function(e,t,r,n){if('function'!=typeof e)throw new TypeError('"callback" argument must be a function')
var i,o,s=arguments.length
switch(s){case 0:case 1:return a.nextTick(e)
case 2:return a.nextTick(function(){e.call(null,t)})
case 3:return a.nextTick(function(){e.call(null,t,r)})
case 4:return a.nextTick(function(){e.call(null,t,r,n)})
default:for(i=new Array(s-1),o=0;o<i.length;)i[o++]=arguments[o]
return a.nextTick(function(){e.apply(null,i)})}}}:t.exports=a}.call(this)}.call(this,e('_process'))},{_process:50}],50:[function(e,t,r){var n,i,t=t.exports={}
function o(){throw new Error('setTimeout has not been defined')}function s(){throw new Error('clearTimeout has not been defined')}try{n='function'==typeof setTimeout?setTimeout:o}catch{n=o}try{i='function'==typeof clearTimeout?clearTimeout:s}catch{i=s}function a(e){if(n===setTimeout)return setTimeout(e,0)
if((n===o||!n)&&setTimeout)return(n=setTimeout)(e,0)
try{return n(e,0)}catch{try{return n.call(null,e,0)}catch{return n.call(this,e,0)}}}var l,u=[],c=!1,h=-1
function f(){c&&l&&(c=!1,l.length?u=l.concat(u):h=-1,u.length)&&p()}function p(){if(!c){var e=a(f)
c=!0
for(var t=u.length;t;){for(l=u,u=[];++h<t;)l&&l[h].run()
h=-1,t=u.length}l=null,c=!1,function(e){if(i===clearTimeout)return clearTimeout(e)
if((i===s||!i)&&clearTimeout)return(i=clearTimeout)(e)
try{i(e)}catch{try{return i.call(null,e)}catch{return i.call(this,e)}}}(e)}}function d(e,t){this.fun=e,this.array=t}function g(){}t.nextTick=function(e){var t=new Array(arguments.length-1)
if(1<arguments.length)for(var r=1;r<arguments.length;r++)t[r-1]=arguments[r]
u.push(new d(e,t)),1!==u.length||c||a(p)},d.prototype.run=function(){this.fun.apply(null,this.array)},t.title='browser',t.browser=!0,t.env={},t.argv=[],t.version='',t.versions={},t.on=g,t.addListener=g,t.once=g,t.off=g,t.removeListener=g,t.removeAllListeners=g,t.emit=g,t.prependListener=g,t.prependOnceListener=g,t.listeners=function(e){return[]},t.binding=function(e){throw new Error('process.binding is not supported')},t.cwd=function(){return'/'},t.chdir=function(e){throw new Error('process.chdir is not supported')},t.umask=function(){return 0}},{}],51:[function(e,A,I){!function(x){!function(){var e=this,t='object'==typeof I&&I&&!I.nodeType&&I,r='object'==typeof A&&A&&!A.nodeType&&A,n='object'==typeof x&&x
n.global!==n&&n.window!==n&&n.self!==n||(e=n)
var i,o,y=2147483647,v=36,m=26,s=38,a=700,l=/^xn--/,u=/[^\x20-\x7E]/,c=/[\x2E\u3002\uFF0E\uFF61]/g,h={overflow:'Overflow: input needs wider integers to process','not-basic':'Illegal input >= 0x80 (not a basic code point)','invalid-input':'Invalid input'},f=v-1,b=Math.floor,w=String.fromCharCode
function _(e){throw new RangeError(h[e])}function p(e,t){for(var r=e.length,n=[];r--;)n[r]=t(e[r])
return n}function d(e,t){var r=e.split('@'),n='',r=(1<r.length&&(n=r[0]+'@',e=r[1]),(e=e.replace(c,'.')).split('.'))
return n+p(r,t).join('.')}function k(e){for(var t,r,n=[],i=0,o=e.length;i<o;)55296<=(t=e.charCodeAt(i++))&&t<=56319&&i<o?56320==(64512&(r=e.charCodeAt(i++)))?n.push(((1023&t)<<10)+(1023&r)+65536):(n.push(t),i--):n.push(t)
return n}function g(e){return p(e,function(e){var t=''
return 65535<e&&(t+=w((e-=65536)>>>10&1023|55296),e=56320|1023&e),t+=w(e)}).join('')}function S(e,t){return e+22+75*(e<26)-((0!=t)<<5)}function E(e,t,r){var n=0
for(e=r?b(e/a):e>>1,e+=b(e/t);f*m>>1<e;n+=v)e=b(e/f)
return b(n+(f+1)*e/(e+s))}function C(e){var t,r,n,i,o,s,a,l=[],u=e.length,c=0,h=128,f=72,p=e.lastIndexOf('-')
for(p<0&&(p=0),r=0;r<p;++r)128<=e.charCodeAt(r)&&_('not-basic'),l.push(e.charCodeAt(r))
for(n=0<p?p+1:0;n<u;){for(i=c,o=1,s=v;u<=n&&_('invalid-input'),a=e.charCodeAt(n++),(v<=(a=a-48<10?a-22:a-65<26?a-65:a-97<26?a-97:v)||a>b((y-c)/o))&&_('overflow'),c+=a*o,!(a<(a=s<=f?1:f+m<=s?m:s-f));s+=v)o>b(y/(a=v-a))&&_('overflow'),o*=a
f=E(c-i,t=l.length+1,0==i),b(c/t)>y-h&&_('overflow'),h+=b(c/t),c%=t,l.splice(c++,0,h)}return g(l)}function T(e){for(var t,r,n,i,o,s,a,l,u,c,h=[],f=(e=k(e)).length,p=128,d=72,g=t=0;g<f;++g)(a=e[g])<128&&h.push(w(a))
for(r=n=h.length,n&&h.push('-');r<f;){for(i=y,g=0;g<f;++g)p<=(a=e[g])&&a<i&&(i=a)
for(i-p>b((y-t)/(l=r+1))&&_('overflow'),t+=(i-p)*l,p=i,g=0;g<f;++g)if((a=e[g])<p&&++t>y&&_('overflow'),a==p){for(o=t,s=v;!(o<(u=s<=d?1:d+m<=s?m:s-d));s+=v)h.push(w(S(u+(c=o-u)%(u=v-u),0))),o=b(c/u)
h.push(w(S(o,0))),d=E(t,l,r==n),t=0,++r}++t,++p}return h.join('')}if(i={version:'1.4.1',ucs2:{decode:k,encode:g},decode:C,encode:T,toASCII:function(e){return d(e,function(e){return u.test(e)?'xn--'+T(e):e})},toUnicode:function(e){return d(e,function(e){return l.test(e)?C(e.slice(4).toLowerCase()):e})}},t&&r)if(A.exports==t)r.exports=i
else for(o in i)i.hasOwnProperty(o)&&(t[o]=i[o])
else e.punycode=i}.call(this)}.call(this,typeof ze<'u'?ze:typeof self<'u'?self:typeof window<'u'?window:{})},{}],52:[function(e,t,r){t.exports=function(e,t,r,n){t=t||'&',r=r||'='
var i={}
if('string'==typeof e&&0!==e.length){var o=/\+/g,t=(e=e.split(t),1e3),s=(n&&'number'==typeof n.maxKeys&&(t=n.maxKeys),e.length)
0<t&&t<s&&(s=t)
for(var a=0;a<s;++a){var l,u=e[a].replace(o,'%20'),c=u.indexOf(r),c=0<=c?(l=u.substr(0,c),u.substr(c+1)):(l=u,''),u=decodeURIComponent(l),c=decodeURIComponent(c)
Object.prototype.hasOwnProperty.call(i,u)?h(i[u])?i[u].push(c):i[u]=[i[u],c]:i[u]=c}}return i}
var h=Array.isArray||function(e){return'[object Array]'===Object.prototype.toString.call(e)}},{}],53:[function(e,t,r){function o(e){switch(typeof e){case'string':return e
case'boolean':return e?'true':'false'
case'number':return isFinite(e)?e:''
default:return''}}t.exports=function(r,n,i,e){return n=n||'&',i=i||'=','object'==typeof(r=null===r?void 0:r)?a(l(r),function(e){var t=encodeURIComponent(o(e))+i
return s(r[e])?a(r[e],function(e){return t+encodeURIComponent(o(e))}).join(n):t+encodeURIComponent(o(r[e]))}).join(n):e?encodeURIComponent(o(e))+i+encodeURIComponent(o(r)):''}
var s=Array.isArray||function(e){return'[object Array]'===Object.prototype.toString.call(e)}
function a(e,t){if(e.map)return e.map(t)
for(var r=[],n=0;n<e.length;n++)r.push(t(e[n],n))
return r}var l=Object.keys||function(e){var t,r=[]
for(t in e)Object.prototype.hasOwnProperty.call(e,t)&&r.push(t)
return r}},{}],54:[function(e,t,r){r.decode=r.parse=e('./decode'),r.encode=r.stringify=e('./encode')},{'./decode':52,'./encode':53}],55:[function(e,t,r){var a={}
function n(e,n,t){t=t||Error
r=i=t,(o=s).prototype=Object.create(r.prototype),(o.prototype.constructor=o).__proto__=r
var i,r,o=s
function s(e,t,r){return i.call(this,(e=e,t=t,r=r,'string'==typeof n?n:n(e,t,r)))||this}o.prototype.name=t.name,o.prototype.code=e,a[e]=o}function l(e,t){var r
return Array.isArray(e)?(r=e.length,e=e.map(function(e){return String(e)}),2<r?'one of '.concat(t,' ').concat(e.slice(0,r-1).join(', '),', or ')+e[r-1]:2===r?'one of '.concat(t,' ').concat(e[0],' or ').concat(e[1]):'of '.concat(t,' ').concat(e[0])):'of '.concat(t,' ').concat(String(e))}n('ERR_INVALID_OPT_VALUE',function(e,t){return'The value "'+t+'" is invalid for option "'+e+'"'},TypeError),n('ERR_INVALID_ARG_TYPE',function(e,t,r){var n,i,o,s,a
return'string'==typeof t&&(s='not ',t.substr(!o||o<0?0:+o,s.length)===s)?(n='must not be',t=t.replace(/^not /,'')):n='must be',o=e,s=' argument',(void 0===a||a>o.length)&&(a=o.length),o=(o.substring(a-s.length,a)===s?'The '.concat(e,' '):(a=(i='number'!=typeof i?0:i)+(o='.').length>(a=e).length||-1===a.indexOf(o,i)?'argument':'property','The "'.concat(e,'" ').concat(a,' '))).concat(n,' ').concat(l(t,'type')),o+='. Received type '.concat(typeof r)},TypeError),n('ERR_STREAM_PUSH_AFTER_EOF','stream.push() after EOF'),n('ERR_METHOD_NOT_IMPLEMENTED',function(e){return'The '+e+' method is not implemented'}),n('ERR_STREAM_PREMATURE_CLOSE','Premature close'),n('ERR_STREAM_DESTROYED',function(e){return'Cannot call '+e+' after a stream was destroyed'}),n('ERR_MULTIPLE_CALLBACK','Callback called multiple times'),n('ERR_STREAM_CANNOT_PIPE','Cannot pipe, not readable'),n('ERR_STREAM_WRITE_AFTER_END','write after end'),n('ERR_STREAM_NULL_VALUES','May not write null values to stream',TypeError),n('ERR_UNKNOWN_ENCODING',function(e){return'Unknown encoding: '+e},TypeError),n('ERR_STREAM_UNSHIFT_AFTER_END_EVENT','stream.unshift() after end event'),t.exports.codes=a},{}],56:[function(c,h,e){!function(u){!function(){var e=Object.keys||function(e){var t,r=[]
for(t in e)r.push(t)
return r},t=(h.exports=s,c('./_stream_readable')),r=c('./_stream_writable')
c('inherits')(s,t)
for(var n=e(r.prototype),i=0;i<n.length;i++){var o=n[i]
s.prototype[o]||(s.prototype[o]=r.prototype[o])}function s(e){if(!(this instanceof s))return new s(e)
t.call(this,e),r.call(this,e),this.allowHalfOpen=!0,e&&(!1===e.readable&&(this.readable=!1),!1===e.writable&&(this.writable=!1),!1===e.allowHalfOpen)&&(this.allowHalfOpen=!1,this.once('end',a))}function a(){this._writableState.ended||u.nextTick(l,this)}function l(e){e.end()}Object.defineProperty(s.prototype,'writableHighWaterMark',{enumerable:!1,get:function(){return this._writableState.highWaterMark}}),Object.defineProperty(s.prototype,'writableBuffer',{enumerable:!1,get:function(){return this._writableState&&this._writableState.getBuffer()}}),Object.defineProperty(s.prototype,'writableLength',{enumerable:!1,get:function(){return this._writableState.length}}),Object.defineProperty(s.prototype,'destroyed',{enumerable:!1,get:function(){return void 0!==this._readableState&&void 0!==this._writableState&&this._readableState.destroyed&&this._writableState.destroyed},set:function(e){void 0!==this._readableState&&void 0!==this._writableState&&(this._readableState.destroyed=e,this._writableState.destroyed=e)}})}.call(this)}.call(this,c('_process'))},{'./_stream_readable':58,'./_stream_writable':60,_process:50,inherits:24}],57:[function(e,t,r){t.exports=i
var n=e('./_stream_transform')
function i(e){if(!(this instanceof i))return new i(e)
n.call(this,e)}e('inherits')(i,n),i.prototype._transform=function(e,t,r){r(null,e)}},{'./_stream_transform':59,inherits:24}],58:[function(q,F,e){!function(j,U){!function(){function d(e,t){return e.listeners(t).length}(F.exports=w).ReadableState=b,q('events').EventEmitter
var n,i=q('./internal/streams/stream'),h=q('buffer').Buffer,f=U.Uint8Array||function(){}
var o,e,r,t=q('util'),g=t&&t.debuglog?t.debuglog('stream'):function(){},s=q('./internal/streams/buffer_list'),t=q('./internal/streams/destroy'),a=q('./internal/streams/state').getHighWaterMark,l=q('../errors').codes,p=l.ERR_INVALID_ARG_TYPE,y=l.ERR_STREAM_PUSH_AFTER_EOF,u=l.ERR_METHOD_NOT_IMPLEMENTED,v=l.ERR_STREAM_UNSHIFT_AFTER_END_EVENT,m=(q('inherits')(w,i),t.errorOrDestroy),c=['error','close','destroy','pause','resume']
function b(e,t,r){n=n||q('./_stream_duplex'),e=e||{},'boolean'!=typeof r&&(r=t instanceof n),this.objectMode=!!e.objectMode,r&&(this.objectMode=this.objectMode||!!e.readableObjectMode),this.highWaterMark=a(this,e,'readableHighWaterMark',r),this.buffer=new s,this.length=0,this.pipes=null,this.pipesCount=0,this.flowing=null,this.ended=!1,this.endEmitted=!1,this.reading=!1,this.sync=!0,this.needReadable=!1,this.emittedReadable=!1,this.readableListening=!1,this.resumeScheduled=!1,this.paused=!0,this.emitClose=!1!==e.emitClose,this.autoDestroy=!!e.autoDestroy,this.destroyed=!1,this.defaultEncoding=e.defaultEncoding||'utf8',this.awaitDrain=0,this.readingMore=!1,this.decoder=null,this.encoding=null,e.encoding&&(o=o||q('string_decoder/').StringDecoder,this.decoder=new o(e.encoding),this.encoding=e.encoding)}function w(e){if(n=n||q('./_stream_duplex'),!(this instanceof w))return new w(e)
var t=this instanceof n
this._readableState=new b(e,this,t),this.readable=!0,e&&('function'==typeof e.read&&(this._read=e.read),'function'==typeof e.destroy)&&(this._destroy=e.destroy),i.call(this)}function _(e,t,r,n,i){g('readableAddChunk',t)
var o,s,a,l=e._readableState
if(null===t){l.reading=!1
{var u=e
var c=l
g('onEofChunk'),c.ended||(c.decoder&&(s=c.decoder.end())&&s.length&&(c.buffer.push(s),c.length+=c.objectMode?1:s.length),c.ended=!0,c.sync?C(u):(c.needReadable=!1,c.emittedReadable||(c.emittedReadable=!0,T(u))))}}else if(i||(s=l,o=a=function(e){return h.isBuffer(e)||e instanceof f}(c=t)||'string'==typeof c||void 0===c||s.objectMode?a:new p('chunk',['string','Buffer','Uint8Array'],c)),o)m(e,o)
else if(l.objectMode||t&&0<t.length)if('string'==typeof t||l.objectMode||Object.getPrototypeOf(t)===h.prototype||(u=t,t=h.from(u)),n)l.endEmitted?m(e,new v):k(e,l,t,!0)
else if(l.ended)m(e,new y)
else{if(l.destroyed)return!1
l.reading=!1,!l.decoder||r||(t=l.decoder.write(t),l.objectMode)||0!==t.length?k(e,l,t,!1):x(e,l)}else n||(l.reading=!1,x(e,l))
return!l.ended&&(l.length<l.highWaterMark||0===l.length)}function k(e,t,r,n){t.flowing&&0===t.length&&!t.sync?(t.awaitDrain=0,e.emit('data',r)):(t.length+=t.objectMode?1:r.length,n?t.buffer.unshift(r):t.buffer.push(r),t.needReadable&&C(e)),x(e,t)}Object.defineProperty(w.prototype,'destroyed',{enumerable:!1,get:function(){return void 0!==this._readableState&&this._readableState.destroyed},set:function(e){this._readableState&&(this._readableState.destroyed=e)}}),w.prototype.destroy=t.destroy,w.prototype._undestroy=t.undestroy,w.prototype._destroy=function(e,t){t(e)},w.prototype.push=function(e,t){var r,n=this._readableState
return n.objectMode?r=!0:'string'==typeof e&&((t=t||n.defaultEncoding)!==n.encoding&&(e=h.from(e,t),t=''),r=!0),_(this,e,t,!1,r)},w.prototype.unshift=function(e){return _(this,e,null,!0,!1)},w.prototype.isPaused=function(){return!1===this._readableState.flowing},w.prototype.setEncoding=function(e){var t=new(o=o||q('string_decoder/').StringDecoder)(e)
this._readableState.decoder=t,this._readableState.encoding=this._readableState.decoder.encoding
for(var r=this._readableState.buffer.head,n='';null!==r;)n+=t.write(r.data),r=r.next
return this._readableState.buffer.clear(),''!==n&&this._readableState.buffer.push(n),this._readableState.length=n.length,this}
var S=1073741824
function E(e,t){return e<=0||0===t.length&&t.ended?0:t.objectMode?1:e!=e?(t.flowing&&t.length?t.buffer.head.data:t).length:(e>t.highWaterMark&&(t.highWaterMark=(S<=(r=e)?r=S:(r--,r=(r=(r=(r=(r|=r>>>1)|r>>>2)|r>>>4)|r>>>8)|r>>>16,r++),r)),e<=t.length?e:t.ended?t.length:(t.needReadable=!0,0))
var r}function C(e){var t=e._readableState
g('emitReadable',t.needReadable,t.emittedReadable),t.needReadable=!1,t.emittedReadable||(g('emitReadable',t.flowing),t.emittedReadable=!0,j.nextTick(T,e))}function T(e){var t=e._readableState
g('emitReadable_',t.destroyed,t.length,t.ended),t.destroyed||!t.length&&!t.ended||(e.emit('readable'),t.emittedReadable=!1),t.needReadable=!t.flowing&&!t.ended&&t.length<=t.highWaterMark,R(e)}function x(e,t){t.readingMore||(t.readingMore=!0,j.nextTick(A,e,t))}function A(e,t){for(;!t.reading&&!t.ended&&(t.length<t.highWaterMark||t.flowing&&0===t.length);){var r=t.length
if(g('maybeReadMore read 0'),e.read(0),r===t.length)break}t.readingMore=!1}function I(e){var t=e._readableState
t.readableListening=0<e.listenerCount('readable'),t.resumeScheduled&&!t.paused?t.flowing=!0:0<e.listenerCount('data')&&e.resume()}function P(e){g('readable nexttick read 0'),e.read(0)}function O(e,t){g('resume',t.reading),t.reading||e.read(0),t.resumeScheduled=!1,e.emit('resume'),R(e),t.flowing&&!t.reading&&e.read(0)}function R(e){var t=e._readableState
for(g('flow',t.flowing);t.flowing&&null!==e.read(););}function M(e,t){var r
return 0===t.length?null:(t.objectMode?r=t.buffer.shift():!e||e>=t.length?(r=t.decoder?t.buffer.join(''):1===t.buffer.length?t.buffer.first():t.buffer.concat(t.length),t.buffer.clear()):r=t.buffer.consume(e,t.decoder),r)}function N(e){var t=e._readableState
g('endReadable',t.endEmitted),t.endEmitted||(t.ended=!0,j.nextTick(L,t,e))}function L(e,t){g('endReadableNT',e.endEmitted,e.length),!e.endEmitted&&0===e.length&&(e.endEmitted=!0,t.readable=!1,t.emit('end'),e.autoDestroy)&&(!(e=t._writableState)||e.autoDestroy&&e.finished)&&t.destroy()}function B(e,t){for(var r=0,n=e.length;r<n;r++)if(e[r]===t)return r
return-1}w.prototype.read=function(e){g('read',e),e=parseInt(e,10)
var t,r=this._readableState,n=e
return 0!==e&&(r.emittedReadable=!1),0===e&&r.needReadable&&((0!==r.highWaterMark?r.length>=r.highWaterMark:0<r.length)||r.ended)?(g('read: emitReadable',r.length,r.ended),(0===r.length&&r.ended?N:C)(this),null):0===(e=E(e,r))&&r.ended?(0===r.length&&N(this),null):(t=r.needReadable,g('need readable',t),(0===r.length||r.length-e<r.highWaterMark)&&g('length less than watermark',t=!0),r.ended||r.reading?g('reading or ended',t=!1):t&&(g('do read'),r.reading=!0,r.sync=!0,0===r.length&&(r.needReadable=!0),this._read(r.highWaterMark),r.sync=!1,r.reading||(e=E(n,r))),null===(t=0<e?M(e,r):null)?(r.needReadable=r.length<=r.highWaterMark,e=0):(r.length-=e,r.awaitDrain=0),0===r.length&&(r.ended||(r.needReadable=!0),n!==e)&&r.ended&&N(this),null!==t&&this.emit('data',t),t)},w.prototype._read=function(e){m(this,new u('_read()'))},w.prototype.pipe=function(r,e){var n=this,i=this._readableState
switch(i.pipesCount){case 0:i.pipes=r
break
case 1:i.pipes=[i.pipes,r]
break
default:i.pipes.push(r)}i.pipesCount+=1,g('pipe count=%d opts=%j',i.pipesCount,e)
e=(!e||!1!==e.end)&&r!==j.stdout&&r!==j.stderr?s:p
function o(e,t){g('onunpipe'),e===n&&t&&!1===t.hasUnpiped&&(t.hasUnpiped=!0,g('cleanup'),r.removeListener('close',h),r.removeListener('finish',f),r.removeListener('drain',a),r.removeListener('error',c),r.removeListener('unpipe',o),n.removeListener('end',s),n.removeListener('end',p),n.removeListener('data',u),l=!0,!i.awaitDrain||r._writableState&&!r._writableState.needDrain||a())}function s(){g('onend'),r.end()}i.endEmitted?j.nextTick(e):n.once('end',e),r.on('unpipe',o)
t=n
var t,a=function(){var e=t._readableState
g('pipeOnDrain',e.awaitDrain),e.awaitDrain&&e.awaitDrain--,0===e.awaitDrain&&d(t,'data')&&(e.flowing=!0,R(t))},l=(r.on('drain',a),!1)
function u(e){g('ondata')
e=r.write(e)
g('dest.write',e),!1===e&&((1===i.pipesCount&&i.pipes===r||1<i.pipesCount&&-1!==B(i.pipes,r))&&!l&&(g('false write response, pause',i.awaitDrain),i.awaitDrain++),n.pause())}function c(e){g('onerror',e),p(),r.removeListener('error',c),0===d(r,'error')&&m(r,e)}function h(){r.removeListener('finish',f),p()}function f(){g('onfinish'),r.removeListener('close',h),p()}function p(){g('unpipe'),n.unpipe(r)}return n.on('data',u),function(e,t,r){if('function'==typeof e.prependListener)return e.prependListener(t,r)
e._events&&e._events[t]?Array.isArray(e._events[t])?e._events[t].unshift(r):e._events[t]=[r,e._events[t]]:e.on(t,r)}(r,'error',c),r.once('close',h),r.once('finish',f),r.emit('pipe',n),i.flowing||(g('pipe resume'),n.resume()),r},w.prototype.unpipe=function(e){var t=this._readableState,r={hasUnpiped:!1}
if(0!==t.pipesCount)if(1===t.pipesCount)e&&e!==t.pipes||(e=e||t.pipes,t.pipes=null,t.pipesCount=0,t.flowing=!1,e&&e.emit('unpipe',this,r))
else if(e){var n=B(t.pipes,e);-1!==n&&(t.pipes.splice(n,1),--t.pipesCount,1===t.pipesCount&&(t.pipes=t.pipes[0]),e.emit('unpipe',this,r))}else{var i=t.pipes,o=t.pipesCount
t.pipes=null,t.pipesCount=0,t.flowing=!1
for(var s=0;s<o;s++)i[s].emit('unpipe',this,{hasUnpiped:!1})}return this},w.prototype.addListener=w.prototype.on=function(e,t){var t=i.prototype.on.call(this,e,t),r=this._readableState
return'data'===e?(r.readableListening=0<this.listenerCount('readable'),!1!==r.flowing&&this.resume()):'readable'!==e||r.endEmitted||r.readableListening||(r.readableListening=r.needReadable=!0,r.flowing=!1,r.emittedReadable=!1,g('on readable',r.length,r.reading),r.length?C(this):r.reading||j.nextTick(P,this)),t},w.prototype.removeListener=function(e,t){t=i.prototype.removeListener.call(this,e,t)
return'readable'===e&&j.nextTick(I,this),t},w.prototype.removeAllListeners=function(e){var t=i.prototype.removeAllListeners.apply(this,arguments)
return'readable'!==e&&void 0!==e||j.nextTick(I,this),t},w.prototype.resume=function(){var e,t,r=this._readableState
return r.flowing||(g('resume'),r.flowing=!r.readableListening,e=this,(t=r).resumeScheduled||(t.resumeScheduled=!0,j.nextTick(O,e,t))),r.paused=!1,this},w.prototype.pause=function(){return g('call pause flowing=%j',this._readableState.flowing),!1!==this._readableState.flowing&&(g('pause'),this._readableState.flowing=!1,this.emit('pause')),this._readableState.paused=!0,this},w.prototype.wrap=function(t){var e,r=this,n=this._readableState,i=!1
for(e in t.on('end',function(){var e
g('wrapped end'),n.decoder&&!n.ended&&(e=n.decoder.end())&&e.length&&r.push(e),r.push(null)}),t.on('data',function(e){g('wrapped data'),n.decoder&&(e=n.decoder.write(e)),n.objectMode&&null==e||!(n.objectMode||e&&e.length)||r.push(e)||(i=!0,t.pause())}),t)void 0===this[e]&&'function'==typeof t[e]&&(this[e]=function(e){return function(){return t[e].apply(t,arguments)}}(e))
for(var o=0;o<c.length;o++)t.on(c[o],this.emit.bind(this,c[o]))
return this._read=function(e){g('wrapped _read',e),i&&(i=!1,t.resume())},this},'function'==typeof Symbol&&(w.prototype[Symbol.asyncIterator]=function(){return(e=void 0===e?q('./internal/streams/async_iterator'):e)(this)}),Object.defineProperty(w.prototype,'readableHighWaterMark',{enumerable:!1,get:function(){return this._readableState.highWaterMark}}),Object.defineProperty(w.prototype,'readableBuffer',{enumerable:!1,get:function(){return this._readableState&&this._readableState.buffer}}),Object.defineProperty(w.prototype,'readableFlowing',{enumerable:!1,get:function(){return this._readableState.flowing},set:function(e){this._readableState&&(this._readableState.flowing=e)}}),w._fromList=M,Object.defineProperty(w.prototype,'readableLength',{enumerable:!1,get:function(){return this._readableState.length}}),'function'==typeof Symbol&&(w.from=function(e,t){return(r=void 0===r?q('./internal/streams/from'):r)(w,e,t)})}.call(this)}.call(this,q('_process'),typeof ze<'u'?ze:typeof self<'u'?self:typeof window<'u'?window:{})},{'../errors':55,'./_stream_duplex':56,'./internal/streams/async_iterator':61,'./internal/streams/buffer_list':62,'./internal/streams/destroy':63,'./internal/streams/from':65,'./internal/streams/state':67,'./internal/streams/stream':68,_process:50,buffer:17,events:22,inherits:24,'string_decoder/':75,util:16}],59:[function(e,t,r){t.exports=l
var t=e('../errors').codes,n=t.ERR_METHOD_NOT_IMPLEMENTED,i=t.ERR_MULTIPLE_CALLBACK,o=t.ERR_TRANSFORM_ALREADY_TRANSFORMING,s=t.ERR_TRANSFORM_WITH_LENGTH_0,a=e('./_stream_duplex')
function l(e){if(!(this instanceof l))return new l(e)
a.call(this,e),this._transformState={afterTransform:function(e,t){var r=this._transformState,n=(r.transforming=!1,r.writecb)
if(null===n)return this.emit('error',new i)
r.writechunk=null,(r.writecb=null)!=t&&this.push(t),n(e),(r=this._readableState).reading=!1,(r.needReadable||r.length<r.highWaterMark)&&this._read(r.highWaterMark)}.bind(this),needTransform:!1,transforming:!1,writecb:null,writechunk:null,writeencoding:null},this._readableState.needReadable=!0,this._readableState.sync=!1,e&&('function'==typeof e.transform&&(this._transform=e.transform),'function'==typeof e.flush)&&(this._flush=e.flush),this.on('prefinish',u)}function u(){var r=this
'function'!=typeof this._flush||this._readableState.destroyed?c(this,null,null):this._flush(function(e,t){c(r,e,t)})}function c(e,t,r){if(t)return e.emit('error',t)
if(null!=r&&e.push(r),e._writableState.length)throw new s
if(e._transformState.transforming)throw new o
e.push(null)}e('inherits')(l,a),l.prototype.push=function(e,t){return this._transformState.needTransform=!1,a.prototype.push.call(this,e,t)},l.prototype._transform=function(e,t,r){r(new n('_transform()'))},l.prototype._write=function(e,t,r){var n=this._transformState
n.writecb=r,n.writechunk=e,n.writeencoding=t,!n.transforming&&(r=this._readableState,n.needTransform||r.needReadable||r.length<r.highWaterMark)&&this._read(r.highWaterMark)},l.prototype._read=function(e){var t=this._transformState
null===t.writechunk||t.transforming?t.needTransform=!0:(t.transforming=!0,this._transform(t.writechunk,t.writeencoding,t.afterTransform))},l.prototype._destroy=function(e,t){a.prototype._destroy.call(this,e,function(e){t(e)})}},{'../errors':55,'./_stream_duplex':56,inherits:24}],60:[function(P,O,e){!function(A,I){!function(){function h(o){var s=this
this.next=null,this.entry=null,this.finish=function(){var e=s,t=o,r=void 0,n=e.entry
for(e.entry=null;n;){var i=n.callback
t.pendingcb--,i(r),n=n.next}t.corkedRequestsFree.next=e}}(O.exports=_).WritableState=w
var r,e={deprecate:P('util-deprecate')},n=P('./internal/streams/stream'),f=P('buffer').Buffer,p=I.Uint8Array||function(){}
var i,t=P('./internal/streams/destroy'),o=P('./internal/streams/state').getHighWaterMark,s=P('../errors').codes,d=s.ERR_INVALID_ARG_TYPE,a=s.ERR_METHOD_NOT_IMPLEMENTED,g=s.ERR_MULTIPLE_CALLBACK,l=s.ERR_STREAM_CANNOT_PIPE,u=s.ERR_STREAM_DESTROYED,y=s.ERR_STREAM_NULL_VALUES,v=s.ERR_STREAM_WRITE_AFTER_END,c=s.ERR_UNKNOWN_ENCODING,m=t.errorOrDestroy
function b(){}function w(e,c,t){r=r||P('./_stream_duplex'),e=e||{},'boolean'!=typeof t&&(t=c instanceof r),this.objectMode=!!e.objectMode,t&&(this.objectMode=this.objectMode||!!e.writableObjectMode),this.highWaterMark=o(this,e,'writableHighWaterMark',t),this.finalCalled=!1,this.needDrain=!1,this.ending=!1,this.ended=!1,this.finished=!1
t=(this.destroyed=!1)===e.decodeStrings
this.decodeStrings=!t,this.defaultEncoding=e.defaultEncoding||'utf8',this.length=0,this.writing=!1,this.corked=0,this.sync=!0,this.bufferProcessing=!1,this.onwrite=function(e){var t=c,r=t._writableState,n=r.sync,i=r.writecb
if('function'!=typeof i)throw new g
var o,s,a,l,u=r
u.writing=!1,u.writecb=null,u.length-=u.writelen,u.writelen=0,e?(u=t,s=n,a=e,l=i,--(o=r).pendingcb,s?(A.nextTick(l,a),A.nextTick(x,u,o),u._writableState.errorEmitted=!0,m(u,a)):(l(a),u._writableState.errorEmitted=!0,m(u,a),x(u,o))):((e=C(r)||t.destroyed)||r.corked||r.bufferProcessing||!r.bufferedRequest||E(t,r),n?A.nextTick(S,t,r,e,i):S(t,r,e,i))},this.writecb=null,this.writelen=0,this.bufferedRequest=null,this.lastBufferedRequest=null,this.pendingcb=0,this.prefinished=!1,this.errorEmitted=!1,this.emitClose=!1!==e.emitClose,this.autoDestroy=!!e.autoDestroy,this.bufferedRequestCount=0,this.corkedRequestsFree=new h(this)}P('inherits')(_,n),w.prototype.getBuffer=function(){for(var e=this.bufferedRequest,t=[];e;)t.push(e),e=e.next
return t}
try{Object.defineProperty(w.prototype,'buffer',{get:e.deprecate(function(){return this.getBuffer()},'_writableState.buffer is deprecated. Use _writableState.getBuffer instead.','DEP0003')})}catch{}function _(e){var t=this instanceof(r=r||P('./_stream_duplex'))
if(!t&&!i.call(_,this))return new _(e)
this._writableState=new w(e,this,t),this.writable=!0,e&&('function'==typeof e.write&&(this._write=e.write),'function'==typeof e.writev&&(this._writev=e.writev),'function'==typeof e.destroy&&(this._destroy=e.destroy),'function'==typeof e.final)&&(this._final=e.final),n.call(this)}function k(e,t,r,n,i,o,s){t.writelen=n,t.writecb=s,t.writing=!0,t.sync=!0,t.destroyed?t.onwrite(new u('write')):r?e._writev(i,t.onwrite):e._write(i,o,t.onwrite),t.sync=!1}function S(e,t,r,n){var i
r||(r=e,0===(i=t).length&&i.needDrain&&(i.needDrain=!1,r.emit('drain'))),t.pendingcb--,n(),x(e,t)}function E(e,t){t.bufferProcessing=!0
var r=t.bufferedRequest
if(e._writev&&r&&r.next){var n=t.bufferedRequestCount,i=new Array(n),n=t.corkedRequestsFree
n.entry=r
for(var o=0,s=!0;r;)(i[o]=r).isBuf||(s=!1),r=r.next,o+=1
i.allBuffers=s,k(e,t,!0,t.length,i,'',n.finish),t.pendingcb++,t.lastBufferedRequest=null,n.next?(t.corkedRequestsFree=n.next,n.next=null):t.corkedRequestsFree=new h(t),t.bufferedRequestCount=0}else{for(;r;){var a=r.chunk,l=r.encoding,u=r.callback
if(k(e,t,!1,t.objectMode?1:a.length,a,l,u),r=r.next,t.bufferedRequestCount--,t.writing)break}null===r&&(t.lastBufferedRequest=null)}t.bufferedRequest=r,t.bufferProcessing=!1}function C(e){return e.ending&&0===e.length&&null===e.bufferedRequest&&!e.finished&&!e.writing}function T(t,r){t._final(function(e){r.pendingcb--,e&&m(t,e),r.prefinished=!0,t.emit('prefinish'),x(t,r)})}function x(e,t){var r,n,i=C(t)
return i&&(r=e,(n=t).prefinished||n.finalCalled||('function'!=typeof r._final||n.destroyed?(n.prefinished=!0,r.emit('prefinish')):(n.pendingcb++,n.finalCalled=!0,A.nextTick(T,r,n))),0===t.pendingcb)&&(t.finished=!0,e.emit('finish'),t.autoDestroy)&&((!(r=e._readableState)||r.autoDestroy&&r.endEmitted)&&e.destroy()),i}'function'==typeof Symbol&&Symbol.hasInstance&&'function'==typeof Function.prototype[Symbol.hasInstance]?(i=Function.prototype[Symbol.hasInstance],Object.defineProperty(_,Symbol.hasInstance,{value:function(e){return!!i.call(this,e)||this===_&&e&&e._writableState instanceof w}})):i=function(e){return e instanceof this},_.prototype.pipe=function(){m(this,new l)},_.prototype.write=function(e,t,r){var n,i,o,s,a,l,u=this._writableState,c=!1,h=!u.objectMode&&(h=e,f.isBuffer(h)||h instanceof p)
return h&&!f.isBuffer(e)&&(l=e,e=f.from(l)),'function'==typeof t&&(r=t,t=null),t=h?'buffer':t||u.defaultEncoding,'function'!=typeof r&&(r=b),u.ending?(l=this,s=r,a=new v,m(l,a),A.nextTick(s,a)):h||(s=this,a=u,i=r,null===(n=e)?o=new y:'string'==typeof n||a.objectMode||(o=new d('chunk',['string','Buffer'],n)),!o)?(u.pendingcb++,c=function(e,t,r,n,i,o){r||(s=function(e,t,r){return t=e.objectMode||!1===e.decodeStrings||'string'!=typeof t?t:f.from(t,r)}(t,n,i),n!==s&&(r=!0,i='buffer',n=s))
var s=t.objectMode?1:n.length,a=(t.length+=s,t.length<t.highWaterMark)
{var l
a||(t.needDrain=!0),t.writing||t.corked?(l=t.lastBufferedRequest,t.lastBufferedRequest={chunk:n,encoding:i,isBuf:r,callback:o,next:null},l?l.next=t.lastBufferedRequest:t.bufferedRequest=t.lastBufferedRequest,t.bufferedRequestCount+=1):k(e,t,!1,s,n,i,o)}return a}(this,u,h,e,t,r)):(m(s,o),A.nextTick(i,o)),c},_.prototype.cork=function(){this._writableState.corked++},_.prototype.uncork=function(){var e=this._writableState
!e.corked||(e.corked--,e.writing)||e.corked||e.bufferProcessing||!e.bufferedRequest||E(this,e)},_.prototype.setDefaultEncoding=function(e){if('string'==typeof e&&(e=e.toLowerCase()),-1<['hex','utf8','utf-8','ascii','binary','base64','ucs2','ucs-2','utf16le','utf-16le','raw'].indexOf((e+'').toLowerCase()))return this._writableState.defaultEncoding=e,this
throw new c(e)},Object.defineProperty(_.prototype,'writableBuffer',{enumerable:!1,get:function(){return this._writableState&&this._writableState.getBuffer()}}),Object.defineProperty(_.prototype,'writableHighWaterMark',{enumerable:!1,get:function(){return this._writableState.highWaterMark}}),_.prototype._write=function(e,t,r){r(new a('_write()'))},_.prototype._writev=null,_.prototype.end=function(e,t,r){var n=this._writableState
return'function'==typeof e?(r=e,t=e=null):'function'==typeof t&&(r=t,t=null),null!=e&&this.write(e,t),n.corked&&(n.corked=1,this.uncork()),n.ending||(e=this,t=r,(r=n).ending=!0,x(e,r),t&&(r.finished?A.nextTick(t):e.once('finish',t)),r.ended=!0,e.writable=!1),this},Object.defineProperty(_.prototype,'writableLength',{enumerable:!1,get:function(){return this._writableState.length}}),Object.defineProperty(_.prototype,'destroyed',{enumerable:!1,get:function(){return void 0!==this._writableState&&this._writableState.destroyed},set:function(e){this._writableState&&(this._writableState.destroyed=e)}}),_.prototype.destroy=t.destroy,_.prototype._undestroy=t.undestroy,_.prototype._destroy=function(e,t){t(e)}}.call(this)}.call(this,P('_process'),typeof ze<'u'?ze:typeof self<'u'?self:typeof window<'u'?window:{})},{'../errors':55,'./_stream_duplex':56,'./internal/streams/destroy':63,'./internal/streams/state':67,'./internal/streams/stream':68,_process:50,buffer:17,inherits:24,'util-deprecate':78}],61:[function(n,y,e){!function(g){!function(){var e
function r(e,t,r){t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r}var i=n('./end-of-stream'),o=Symbol('lastResolve'),s=Symbol('lastReject'),a=Symbol('error'),l=Symbol('ended'),u=Symbol('lastPromise'),c=Symbol('handlePromise'),h=Symbol('stream')
function f(e,t){return{value:e,done:t}}function p(e){var t,r=e[o]
null!==r&&null!==(t=e[h].read())&&(e[u]=null,e[o]=null,e[s]=null,r(f(t,!1)))}var t=Object.getPrototypeOf(function(){}),d=Object.setPrototypeOf((r(e={get stream(){return this[h]},next:function(){var r=this,e=this[a]
if(null!==e)return Promise.reject(e)
if(this[l])return Promise.resolve(f(void 0,!0))
if(this[h].destroyed)return new Promise(function(e,t){g.nextTick(function(){r[a]?t(r[a]):e(f(void 0,!0))})})
var t,n,i,e=this[u]
if(e)t=new Promise((n=e,i=this,function(e,t){n.then(function(){i[l]?e(f(void 0,!0)):i[c](e,t)},t)}))
else{e=this[h].read()
if(null!==e)return Promise.resolve(f(e,!1))
t=new Promise(this[c])}return this[u]=t}},Symbol.asyncIterator,function(){return this}),r(e,'return',function(){var e=this
return new Promise(function(t,r){e[h].destroy(null,function(e){e?r(e):t(f(void 0,!0))})})}),e),t)
y.exports=function(e){var t,n=Object.create(d,(r(t={},h,{value:e,writable:!0}),r(t,o,{value:null,writable:!0}),r(t,s,{value:null,writable:!0}),r(t,a,{value:null,writable:!0}),r(t,l,{value:e._readableState.endEmitted,writable:!0}),r(t,c,{value:function(e,t){var r=n[h].read()
r?(n[u]=null,n[o]=null,n[s]=null,e(f(r,!1))):(n[o]=e,n[s]=t)},writable:!0}),t))
return n[u]=null,i(e,function(e){var t
e&&'ERR_STREAM_PREMATURE_CLOSE'!==e.code?(null!==(t=n[s])&&(n[u]=null,n[o]=null,n[s]=null,t(e)),n[a]=e):(null!==(t=n[o])&&(n[u]=null,n[o]=null,t(f(void 0,!(n[s]=null)))),n[l]=!0)}),e.on('readable',function(e){g.nextTick(p,e)}.bind(null,n)),n}}.call(this)}.call(this,n('_process'))},{'./end-of-stream':64,_process:50}],62:[function(e,t,r){function o(t,e){var r,n=Object.keys(t)
return Object.getOwnPropertySymbols&&(r=Object.getOwnPropertySymbols(t),e&&(r=r.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,r)),n}function n(n){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{}
e%2?o(Object(i),!0).forEach(function(e){var t,r
t=n,r=i[e=e],e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(i)):o(Object(i)).forEach(function(e){Object.defineProperty(n,e,Object.getOwnPropertyDescriptor(i,e))})}return n}function i(e,t){for(var r=0;r<t.length;r++){var n=t[r]
n.enumerable=n.enumerable||!1,n.configurable=!0,'value'in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}var s,a=e('buffer').Buffer,l=e('util').inspect,e=l&&l.custom||'inspect'
function u(){if(!(this instanceof u))throw new TypeError('Cannot call a class as a function')
this.head=null,this.tail=null,this.length=0}t.exports=(t=u,(e=[{key:'push',value:function(e){e={data:e,next:null}
0<this.length?this.tail.next=e:this.head=e,this.tail=e,++this.length}},{key:'unshift',value:function(e){e={data:e,next:this.head}
0===this.length&&(this.tail=e),this.head=e,++this.length}},{key:'shift',value:function(){var e
if(0!==this.length)return e=this.head.data,1===this.length?this.head=this.tail=null:this.head=this.head.next,--this.length,e}},{key:'clear',value:function(){this.head=this.tail=null,this.length=0}},{key:'join',value:function(e){if(0===this.length)return''
for(var t=this.head,r=''+t.data;t=t.next;)r+=e+t.data
return r}},{key:'concat',value:function(e){if(0===this.length)return a.alloc(0)
for(var t,r,n=a.allocUnsafe(e>>>0),i=this.head,o=0;i;)t=i.data,r=o,a.prototype.copy.call(t,n,r),o+=i.data.length,i=i.next
return n}},{key:'consume',value:function(e,t){var r
return e<this.head.data.length?(r=this.head.data.slice(0,e),this.head.data=this.head.data.slice(e)):r=e===this.head.data.length?this.shift():t?this._getString(e):this._getBuffer(e),r}},{key:'first',value:function(){return this.head.data}},{key:'_getString',value:function(e){var t=this.head,r=1,n=t.data
for(e-=n.length;t=t.next;){var i=t.data,o=e>i.length?i.length:e
if(o===i.length?n+=i:n+=i.slice(0,e),0===(e-=o)){o===i.length?(++r,t.next?this.head=t.next:this.head=this.tail=null):(this.head=t).data=i.slice(o)
break}++r}return this.length-=r,n}},{key:'_getBuffer',value:function(e){var t=a.allocUnsafe(e),r=this.head,n=1
for(r.data.copy(t),e-=r.data.length;r=r.next;){var i=r.data,o=e>i.length?i.length:e
if(i.copy(t,t.length-e,0,o),0===(e-=o)){o===i.length?(++n,r.next?this.head=r.next:this.head=this.tail=null):(this.head=r).data=i.slice(o)
break}++n}return this.length-=n,t}},{key:e,value:function(e,t){return l(this,n({},t,{depth:0,customInspect:!1}))}}])&&i(t.prototype,e),s&&i(t,s),u)},{buffer:17,util:16}],63:[function(e,t,r){!function(l){!function(){function o(e,t){a(e,t),s(e)}function s(e){e._writableState&&!e._writableState.emitClose||e._readableState&&!e._readableState.emitClose||e.emit('close')}function a(e,t){e.emit('error',t)}t.exports={destroy:function(e,t){var r=this,n=this._readableState&&this._readableState.destroyed,i=this._writableState&&this._writableState.destroyed
return n||i?t?t(e):e&&(this._writableState?this._writableState.errorEmitted||(this._writableState.errorEmitted=!0,l.nextTick(a,this,e)):l.nextTick(a,this,e)):(this._readableState&&(this._readableState.destroyed=!0),this._writableState&&(this._writableState.destroyed=!0),this._destroy(e||null,function(e){!t&&e?r._writableState?r._writableState.errorEmitted?l.nextTick(s,r):(r._writableState.errorEmitted=!0,l.nextTick(o,r,e)):l.nextTick(o,r,e):t?(l.nextTick(s,r),t(e)):l.nextTick(s,r)})),this},undestroy:function(){this._readableState&&(this._readableState.destroyed=!1,this._readableState.reading=!1,this._readableState.ended=!1,this._readableState.endEmitted=!1),this._writableState&&(this._writableState.destroyed=!1,this._writableState.ended=!1,this._writableState.ending=!1,this._writableState.finalCalled=!1,this._writableState.prefinished=!1,this._writableState.finished=!1,this._writableState.errorEmitted=!1)},errorOrDestroy:function(e,t){var r=e._readableState,n=e._writableState
r&&r.autoDestroy||n&&n.autoDestroy?e.destroy(t):e.emit('error',t)}}}.call(this)}.call(this,e('_process'))},{_process:50}],64:[function(e,t,r){var v=e('../../../errors').codes.ERR_STREAM_PREMATURE_CLOSE
function m(){}t.exports=function e(t,r,n){var i,o,s,a,l,u,c,h,f,p,d,g,y
return'function'==typeof r?e(t,null,r):(i=n||m,o=!1,n=function(){if(!o){o=!0
for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r]
i.apply(this,t)}},s=(r=r||{}).readable||!1!==r.readable&&t.readable,a=r.writable||!1!==r.writable&&t.writable,l=function(){t.writable||c()},u=t._writableState&&t._writableState.finished,c=function(){u=!(a=!1),s||n.call(t)},h=t._readableState&&t._readableState.endEmitted,f=function(){h=!(s=!1),a||n.call(t)},p=function(e){n.call(t,e)},d=function(){var e
return s&&!h?(t._readableState&&t._readableState.ended||(e=new v),n.call(t,e)):a&&!u?(t._writableState&&t._writableState.ended||(e=new v),n.call(t,e)):void 0},g=function(){t.req.on('finish',c)},(y=t).setHeader&&'function'==typeof y.abort?(t.on('complete',c),t.on('abort',d),t.req?g():t.on('request',g)):a&&!t._writableState&&(t.on('end',l),t.on('close',l)),t.on('end',f),t.on('finish',c),!1!==r.error&&t.on('error',p),t.on('close',d),function(){t.removeListener('complete',c),t.removeListener('abort',d),t.removeListener('request',g),t.req&&t.req.removeListener('finish',c),t.removeListener('end',l),t.removeListener('close',l),t.removeListener('finish',c),t.removeListener('end',f),t.removeListener('error',p),t.removeListener('close',d)})}},{'../../../errors':55}],65:[function(e,t,r){t.exports=function(){throw new Error('Readable.from is not available in the browser')}},{}],66:[function(l,e,t){var u
var r=l('../../../errors').codes,a=r.ERR_MISSING_ARGS,c=r.ERR_STREAM_DESTROYED
function h(e){if(e)throw e}function f(r,e,t,n){i=n,o=!1
var i,o,s=!(n=function(){o||(o=!0,i.apply(void 0,arguments))}),a=(r.on('close',function(){s=!0}),(u=void 0===u?l('./end-of-stream'):u)(r,{readable:e,writable:t},function(e){if(e)return n(e)
s=!0,n()}),!1)
return function(e){if(!s&&!a)return a=!0,(t=r).setHeader&&'function'==typeof t.abort?r.abort():'function'==typeof r.destroy?r.destroy():void n(e||new c('pipe'))
var t}}function p(e){e()}function d(e,t){return e.pipe(t)}e.exports=function(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t]
var r,i=(r=n).length&&'function'==typeof r[r.length-1]?r.pop():h
if((n=Array.isArray(n[0])?n[0]:n).length<2)throw new a('streams')
var o,s=n.map(function(e,t){var r=t<n.length-1
return f(e,r,0<t,function(e){o=o||e,e&&s.forEach(p),r||(s.forEach(p),i(o))})})
return n.reduce(d)}},{'../../../errors':55,'./end-of-stream':64}],67:[function(e,t,r){var s=e('../../../errors').codes.ERR_INVALID_OPT_VALUE
t.exports={getHighWaterMark:function(e,t,r,n){o=n,i=r
var i,o=null!=(t=t).highWaterMark?t.highWaterMark:o?t[i]:null
if(null==o)return e.objectMode?16:16384
if(!isFinite(o)||Math.floor(o)!==o||o<0)throw new s(n?r:'highWaterMark',o)
return Math.floor(o)}}},{'../../../errors':55}],68:[function(e,t,r){t.exports=e('events').EventEmitter},{events:22}],69:[function(e,t,r){(((r=t.exports=e('./lib/_stream_readable.js')).Stream=r).Readable=r).Writable=e('./lib/_stream_writable.js'),r.Duplex=e('./lib/_stream_duplex.js'),r.Transform=e('./lib/_stream_transform.js'),r.PassThrough=e('./lib/_stream_passthrough.js'),r.finished=e('./lib/internal/streams/end-of-stream.js'),r.pipeline=e('./lib/internal/streams/pipeline.js')},{'./lib/_stream_duplex.js':56,'./lib/_stream_passthrough.js':57,'./lib/_stream_readable.js':58,'./lib/_stream_transform.js':59,'./lib/_stream_writable.js':60,'./lib/internal/streams/end-of-stream.js':64,'./lib/internal/streams/pipeline.js':66}],70:[function(e,t,r){function n(e,t,r){var n=this
this._callback=e,this._args=r,this._interval=setInterval(e,t,this._args),this.reschedule=function(e){e=e||n._interval,n._interval&&clearInterval(n._interval),n._interval=setInterval(n._callback,e,n._args)},this.clear=function(){n._interval&&(clearInterval(n._interval),n._interval=void 0)},this.destroy=function(){n._interval&&clearInterval(n._interval),n._callback=void 0,n._interval=void 0,n._args=void 0}}t.exports=function(){if('function'!=typeof arguments[0])throw new Error('callback needed')
if('number'!=typeof arguments[1])throw new Error('interval needed')
if(0<arguments.length)for(var e=new Array(arguments.length-2),t=0;t<e.length;t++)e[t]=arguments[t+2]
return new n(arguments[0],arguments[1],e)}},{}],71:[function(e,t,r){t.exports=e('./index.js')()},{'./index.js':72}],72:[function(e,r,t){!function(t){!function(){function c(e){return e instanceof t?t.from(e):new e.constructor(e.buffer.slice(),e.byteOffset,e.length)}r.exports=function(e){var l,u
if((e=e||{}).circles)return l=[],u=[],e.proto?function e(t){if('object'!=typeof t||null===t)return t
if(t instanceof Date)return new Date(t)
if(Array.isArray(t))return s(t,e)
if(t instanceof Map)return new Map(s(Array.from(t),e))
if(t instanceof Set)return new Set(s(Array.from(t),e))
var r={}
l.push(t),u.push(r)
for(var n in t){var i,o=t[n]
'object'!=typeof o||null===o?r[n]=o:o instanceof Date?r[n]=new Date(o):o instanceof Map?r[n]=new Map(s(Array.from(o),e)):o instanceof Set?r[n]=new Set(s(Array.from(o),e)):ArrayBuffer.isView(o)?r[n]=c(o):(i=l.indexOf(o),r[n]=-1!==i?u[i]:e(o))}return l.pop(),u.pop(),r}:function e(t){if('object'!=typeof t||null===t)return t
if(t instanceof Date)return new Date(t)
if(Array.isArray(t))return s(t,e)
if(t instanceof Map)return new Map(s(Array.from(t),e))
if(t instanceof Set)return new Set(s(Array.from(t),e))
var r={}
l.push(t),u.push(r)
for(var n in t){var i,o
!1!==Object.hasOwnProperty.call(t,n)&&('object'!=typeof(i=t[n])||null===i?r[n]=i:i instanceof Date?r[n]=new Date(i):i instanceof Map?r[n]=new Map(s(Array.from(i),e)):i instanceof Set?r[n]=new Set(s(Array.from(i),e)):ArrayBuffer.isView(i)?r[n]=c(i):(o=l.indexOf(i),r[n]=-1!==o?u[o]:e(i)))}return l.pop(),u.pop(),r}
return e.proto?function e(t){if('object'!=typeof t||null===t)return t
if(t instanceof Date)return new Date(t)
if(Array.isArray(t))return o(t,e)
if(t instanceof Map)return new Map(o(Array.from(t),e))
if(t instanceof Set)return new Set(o(Array.from(t),e))
var r={}
for(var n in t){var i=t[n]
'object'!=typeof i||null===i?r[n]=i:i instanceof Date?r[n]=new Date(i):i instanceof Map?r[n]=new Map(o(Array.from(i),e)):i instanceof Set?r[n]=new Set(o(Array.from(i),e)):ArrayBuffer.isView(i)?r[n]=c(i):r[n]=e(i)}return r}:function e(t){if('object'!=typeof t||null===t)return t
if(t instanceof Date)return new Date(t)
if(Array.isArray(t))return o(t,e)
if(t instanceof Map)return new Map(o(Array.from(t),e))
if(t instanceof Set)return new Set(o(Array.from(t),e))
var r={}
for(var n in t){var i
!1!==Object.hasOwnProperty.call(t,n)&&('object'!=typeof(i=t[n])||null===i?r[n]=i:i instanceof Date?r[n]=new Date(i):i instanceof Map?r[n]=new Map(o(Array.from(i),e)):i instanceof Set?r[n]=new Set(o(Array.from(i),e)):ArrayBuffer.isView(i)?r[n]=c(i):r[n]=e(i))}return r}
function s(e,t){for(var r=Object.keys(e),n=new Array(r.length),i=0;i<r.length;i++){var o,s=r[i],a=e[s]
'object'!=typeof a||null===a?n[s]=a:a instanceof Date?n[s]=new Date(a):ArrayBuffer.isView(a)?n[s]=c(a):(o=l.indexOf(a),n[s]=-1!==o?u[o]:t(a))}return n}function o(e,t){for(var r=Object.keys(e),n=new Array(r.length),i=0;i<r.length;i++){var o=r[i],s=e[o]
'object'!=typeof s||null===s?n[o]=s:s instanceof Date?n[o]=new Date(s):ArrayBuffer.isView(s)?n[o]=c(s):n[o]=t(s)}return n}}}.call(this)}.call(this,e('buffer').Buffer)},{buffer:17}],73:[function(e,t,r){var n=e('buffer'),i=n.Buffer
function o(e,t){for(var r in e)t[r]=e[r]}function s(e,t,r){return i(e,t,r)}i.from&&i.alloc&&i.allocUnsafe&&i.allocUnsafeSlow?t.exports=n:(o(n,r),r.Buffer=s),s.prototype=Object.create(i.prototype),o(i,s),s.from=function(e,t,r){if('number'==typeof e)throw new TypeError('Argument must not be a number')
return i(e,t,r)},s.alloc=function(e,t,r){if('number'!=typeof e)throw new TypeError('Argument must be a number')
e=i(e)
return void 0!==t?'string'==typeof r?e.fill(t,r):e.fill(t):e.fill(0),e},s.allocUnsafe=function(e){if('number'!=typeof e)throw new TypeError('Argument must be a number')
return i(e)},s.allocUnsafeSlow=function(e){if('number'!=typeof e)throw new TypeError('Argument must be a number')
return n.SlowBuffer(e)}},{buffer:17}],74:[function(e,t,r){t.exports=function(e){var t=e._readableState
return t?t.objectMode||'number'==typeof e._duplexState?e.read():e.read(function(e){return(e.buffer.length?e.buffer.head?e.buffer.head.data:e.buffer[0]:e).length}(t)):null}},{}],75:[function(e,t,r){var n=e('safe-buffer').Buffer,i=n.isEncoding||function(e){switch((e=''+e)&&e.toLowerCase()){case'hex':case'utf8':case'utf-8':case'ascii':case'binary':case'base64':case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':case'raw':return!0
default:return!1}}
function o(e){var t=function(e){if(!e)return'utf8'
for(var t;;)switch(e){case'utf8':case'utf-8':return'utf8'
case'ucs2':case'ucs-2':case'utf16le':case'utf-16le':return'utf16le'
case'latin1':case'binary':return'latin1'
case'base64':case'ascii':case'hex':return e
default:if(t)return
e=(''+e).toLowerCase(),t=!0}}(e)
if('string'==typeof t||n.isEncoding!==i&&i(e))return t||e
throw new Error('Unknown encoding: '+e)}function s(e){var t
switch(this.encoding=o(e),this.encoding){case'utf16le':this.text=u,this.end=c,t=4
break
case'utf8':this.fillLast=l,t=4
break
case'base64':this.text=h,this.end=f,t=3
break
default:return this.write=p,void(this.end=d)}this.lastNeed=0,this.lastTotal=0,this.lastChar=n.allocUnsafe(t)}function a(e){return e<=127?0:e>>5==6?2:e>>4==14?3:e>>3==30?4:e>>6==2?-1:-2}function l(e){var t,r=this.lastTotal-this.lastNeed,n=(t=this,128!=(192&(n=e)[0])?(t.lastNeed=0,'�'):1<t.lastNeed&&1<n.length?128!=(192&n[1])?(t.lastNeed=1,'�'):2<t.lastNeed&&2<n.length&&128!=(192&n[2])?(t.lastNeed=2,'�'):void 0:void 0)
return void 0!==n?n:this.lastNeed<=e.length?(e.copy(this.lastChar,r,0,this.lastNeed),this.lastChar.toString(this.encoding,0,this.lastTotal)):(e.copy(this.lastChar,r,0,e.length),void(this.lastNeed-=e.length))}function u(e,t){if((e.length-t)%2!=0)return this.lastNeed=1,this.lastTotal=2,this.lastChar[0]=e[e.length-1],e.toString('utf16le',t,e.length-1)
t=e.toString('utf16le',t)
if(t){var r=t.charCodeAt(t.length-1)
if(55296<=r&&r<=56319)return this.lastNeed=2,this.lastTotal=4,this.lastChar[0]=e[e.length-2],this.lastChar[1]=e[e.length-1],t.slice(0,-1)}return t}function c(e){var t,e=e&&e.length?this.write(e):''
return this.lastNeed?(t=this.lastTotal-this.lastNeed,e+this.lastChar.toString('utf16le',0,t)):e}function h(e,t){var r=(e.length-t)%3
return 0==r?e.toString('base64',t):(this.lastNeed=3-r,this.lastTotal=3,1==r?this.lastChar[0]=e[e.length-1]:(this.lastChar[0]=e[e.length-2],this.lastChar[1]=e[e.length-1]),e.toString('base64',t,e.length-r))}function f(e){e=e&&e.length?this.write(e):''
return this.lastNeed?e+this.lastChar.toString('base64',0,3-this.lastNeed):e}function p(e){return e.toString(this.encoding)}function d(e){return e&&e.length?this.write(e):''}(r.StringDecoder=s).prototype.write=function(e){if(0===e.length)return''
var t,r
if(this.lastNeed){if(void 0===(t=this.fillLast(e)))return''
r=this.lastNeed,this.lastNeed=0}else r=0
return r<e.length?t?t+this.text(e,r):this.text(e,r):t||''},s.prototype.end=function(e){e=e&&e.length?this.write(e):''
return this.lastNeed?e+'�':e},s.prototype.text=function(e,t){var r=function(e,t,r){var n,i=t.length-1
return i<r?0:0<=(n=a(t[i]))?(0<n&&(e.lastNeed=n-1),n):--i<r||-2===n?0:0<=(n=a(t[i]))?(0<n&&(e.lastNeed=n-2),n):!(--i<r||-2===n)&&0<=(n=a(t[i]))?(0<n&&(2===n?n=0:e.lastNeed=n-3),n):0}(this,e,t)
if(!this.lastNeed)return e.toString('utf8',t)
this.lastTotal=r
r=e.length-(r-this.lastNeed)
return e.copy(this.lastChar,0,r),e.toString('utf8',t,r)},s.prototype.fillLast=function(e){if(this.lastNeed<=e.length)return e.copy(this.lastChar,this.lastTotal-this.lastNeed,0,this.lastNeed),this.lastChar.toString(this.encoding,0,this.lastTotal)
e.copy(this.lastChar,this.lastTotal-this.lastNeed,0,e.length),this.lastNeed-=e.length}},{'safe-buffer':73}],76:[function(e,t,r){var S=e('punycode'),E=e('./util')
function _(){this.protocol=null,this.slashes=null,this.auth=null,this.host=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.query=null,this.pathname=null,this.path=null,this.href=null}r.parse=i,r.resolve=function(e,t){return i(e,!1,!0).resolve(t)},r.resolveObject=function(e,t){return e?i(e,!1,!0).resolveObject(t):t},r.format=function(e){return(e=E.isString(e)?i(e):e)instanceof _?e.format():_.prototype.format.call(e)},r.Url=_
var C=/^([a-z0-9.+-]+:)/i,n=/:[0-9]*$/,T=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,r=['{','}','|','\\','^','`'].concat(['<','>','"','`',' ','\r',`
`,'\t']),x=['\''].concat(r),A=['%','/','?',';','#'].concat(x),I=['/','?','#'],P=/^[+a-z0-9A-Z_-]{0,63}$/,O=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,R={javascript:!0,'javascript:':!0},M={javascript:!0,'javascript:':!0},N={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,'http:':!0,'https:':!0,'ftp:':!0,'gopher:':!0,'file:':!0},B=e('querystring')
function i(e,t,r){var n
return e&&E.isObject(e)&&e instanceof _?e:((n=new _).parse(e,t,r),n)}_.prototype.parse=function(e,t,r){if(!E.isString(e))throw new TypeError('Parameter \'url\' must be a string, not '+typeof e)
var n=e.indexOf('?'),n=-1!==n&&n<e.indexOf('#')?'?':'#',i=e.split(n)
i[0]=i[0].replace(/\\/g,'/')
var o=(o=e=i.join(n)).trim()
if(!r&&1===e.split('#').length){i=T.exec(o)
if(i)return this.path=o,this.href=o,this.pathname=i[1],i[2]?(this.search=i[2],this.query=t?B.parse(this.search.substr(1)):this.search.substr(1)):t&&(this.search='',this.query={}),this}var s,n=C.exec(o)
if(n&&(s=(n=n[0]).toLowerCase(),this.protocol=s,o=o.substr(n.length)),!(r||n||o.match(/^\/\/[^@\/]+@[^@\/]+/))||!(w='//'===o.substr(0,2))||n&&M[n]||(o=o.substr(2),this.slashes=!0),!M[n]&&(w||n&&!N[n])){for(var a=-1,l=0;l<I.length;l++)-1!==(u=o.indexOf(I[l]))&&(-1===a||u<a)&&(a=u);-1!==(e=-1===a?o.lastIndexOf('@'):o.lastIndexOf('@',a))&&(i=o.slice(0,e),o=o.slice(e+1),this.auth=decodeURIComponent(i))
for(var u,a=-1,l=0;l<A.length;l++)-1!==(u=o.indexOf(A[l]))&&(-1===a||u<a)&&(a=u);-1===a&&(a=o.length),this.host=o.slice(0,a),o=o.slice(a),this.parseHost(),this.hostname=this.hostname||''
r='['===this.hostname[0]&&']'===this.hostname[this.hostname.length-1]
if(!r)for(var c=this.hostname.split(/\./),l=0,h=c.length;l<h;l++){var f=c[l]
if(f&&!f.match(P)){for(var p='',d=0,g=f.length;d<g;d++)127<f.charCodeAt(d)?p+='x':p+=f[d]
if(!p.match(P)){var y=c.slice(0,l),v=c.slice(l+1),m=f.match(O)
m&&(y.push(m[1]),v.unshift(m[2])),v.length&&(o='/'+v.join('.')+o),this.hostname=y.join('.')
break}}}255<this.hostname.length?this.hostname='':this.hostname=this.hostname.toLowerCase(),r||(this.hostname=S.toASCII(this.hostname))
var b=this.port?':'+this.port:'',w=this.hostname||''
this.host=w+b,this.href+=this.host,r&&(this.hostname=this.hostname.substr(1,this.hostname.length-2),'/'!==o[0])&&(o='/'+o)}if(!R[s])for(l=0,h=x.length;l<h;l++){var _,k=x[l];-1!==o.indexOf(k)&&((_=encodeURIComponent(k))===k&&(_=escape(k)),o=o.split(k).join(_))}n=o.indexOf('#'),-1!==n&&(this.hash=o.substr(n),o=o.slice(0,n)),e=o.indexOf('?')
return-1!==e?(this.search=o.substr(e),this.query=o.substr(e+1),t&&(this.query=B.parse(this.query)),o=o.slice(0,e)):t&&(this.search='',this.query={}),o&&(this.pathname=o),N[s]&&this.hostname&&!this.pathname&&(this.pathname='/'),(this.pathname||this.search)&&(b=this.pathname||'',i=this.search||'',this.path=b+i),this.href=this.format(),this},_.prototype.format=function(){var e=this.auth||'',t=(e&&(e=(e=encodeURIComponent(e)).replace(/%3A/i,':'),e+='@'),this.protocol||''),r=this.pathname||'',n=this.hash||'',i=!1,o='',e=(this.host?i=e+this.host:this.hostname&&(i=e+(-1===this.hostname.indexOf(':')?this.hostname:'['+this.hostname+']'),this.port)&&(i+=':'+this.port),this.query&&E.isObject(this.query)&&Object.keys(this.query).length&&(o=B.stringify(this.query)),this.search||o&&'?'+o||'')
return t&&':'!==t.substr(-1)&&(t+=':'),this.slashes||(!t||N[t])&&!1!==i?(i='//'+(i||''),r&&'/'!==r.charAt(0)&&(r='/'+r)):i=i||'',n&&'#'!==n.charAt(0)&&(n='#'+n),e&&'?'!==e.charAt(0)&&(e='?'+e),t+i+(r=r.replace(/[?#]/g,function(e){return encodeURIComponent(e)}))+(e=e.replace('#','%23'))+n},_.prototype.resolve=function(e){return this.resolveObject(i(e,!1,!0)).format()},_.prototype.resolveObject=function(e){E.isString(e)&&((f=new _).parse(e,!1,!0),e=f)
for(var t=new _,r=Object.keys(this),n=0;n<r.length;n++){var i=r[n]
t[i]=this[i]}if(t.hash=e.hash,''!==e.href)if(e.slashes&&!e.protocol){for(var o=Object.keys(e),s=0;s<o.length;s++){var a=o[s]
'protocol'!==a&&(t[a]=e[a])}N[t.protocol]&&t.hostname&&!t.pathname&&(t.path=t.pathname='/')}else if(e.protocol&&e.protocol!==t.protocol)if(N[e.protocol]){if(t.protocol=e.protocol,e.host||M[e.protocol])t.pathname=e.pathname
else{for(var l=(e.pathname||'').split('/');l.length&&!(e.host=l.shift()););e.host||(e.host=''),e.hostname||(e.hostname=''),''!==l[0]&&l.unshift(''),l.length<2&&l.unshift(''),t.pathname=l.join('/')}t.search=e.search,t.query=e.query,t.host=e.host||'',t.auth=e.auth,t.hostname=e.hostname||e.host,t.port=e.port,(t.pathname||t.search)&&(f=t.pathname||'',p=t.search||'',t.path=f+p),t.slashes=t.slashes||e.slashes}else for(var u=Object.keys(e),c=0;c<u.length;c++){var h=u[c]
t[h]=e[h]}else{var f=t.pathname&&'/'===t.pathname.charAt(0),p=e.host||e.pathname&&'/'===e.pathname.charAt(0),f=p||f||t.host&&e.pathname,d=f,g=t.pathname&&t.pathname.split('/')||[],l=e.pathname&&e.pathname.split('/')||[],y=t.protocol&&!N[t.protocol]
if(y&&(t.hostname='',t.port=null,t.host&&(''===g[0]?g[0]=t.host:g.unshift(t.host)),t.host='',e.protocol&&(e.hostname=null,e.port=null,e.host&&(''===l[0]?l[0]=e.host:l.unshift(e.host)),e.host=null),f=f&&(''===l[0]||''===g[0])),p)t.host=(e.host||''===e.host?e:t).host,t.hostname=(e.hostname||''===e.hostname?e:t).hostname,t.search=e.search,t.query=e.query,g=l
else if(l.length)(g=g||[]).pop(),g=g.concat(l),t.search=e.search,t.query=e.query
else if(!E.isNullOrUndefined(e.search))return y&&(t.hostname=t.host=g.shift(),w=!!(t.host&&0<t.host.indexOf('@'))&&t.host.split('@'))&&(t.auth=w.shift(),t.host=t.hostname=w.shift()),t.search=e.search,t.query=e.query,E.isNull(t.pathname)&&E.isNull(t.search)||(t.path=(t.pathname||'')+(t.search||'')),t.href=t.format(),t
if(g.length){for(var v=g.slice(-1)[0],p=(t.host||e.host||1<g.length)&&('.'===v||'..'===v)||''===v,m=0,b=g.length;0<=b;b--)'.'===(v=g[b])?g.splice(b,1):'..'===v?(g.splice(b,1),m++):m&&(g.splice(b,1),m--)
if(!f&&!d)for(;m--;)g.unshift('..')
!f||''===g[0]||g[0]&&'/'===g[0].charAt(0)||g.unshift(''),p&&'/'!==g.join('/').substr(-1)&&g.push('')
var w,d=''===g[0]||g[0]&&'/'===g[0].charAt(0)
y&&(t.hostname=t.host=!d&&g.length?g.shift():'',w=!!(t.host&&0<t.host.indexOf('@'))&&t.host.split('@'))&&(t.auth=w.shift(),t.host=t.hostname=w.shift()),(f=f||t.host&&g.length)&&!d&&g.unshift(''),g.length?t.pathname=g.join('/'):(t.pathname=null,t.path=null),E.isNull(t.pathname)&&E.isNull(t.search)||(t.path=(t.pathname||'')+(t.search||'')),t.auth=e.auth||t.auth,t.slashes=t.slashes||e.slashes}else t.pathname=null,t.search?t.path='/'+t.search:t.path=null}return t.href=t.format(),t},_.prototype.parseHost=function(){var e=this.host,t=n.exec(e)
t&&(':'!==(t=t[0])&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)}},{'./util':77,punycode:51,querystring:54}],77:[function(e,t,r){t.exports={isString:function(e){return'string'==typeof e},isObject:function(e){return'object'==typeof e&&null!==e},isNull:function(e){return null===e},isNullOrUndefined:function(e){return null==e}}},{}],78:[function(e,r,t){!function(t){!function(){function n(e){try{if(!t.localStorage)return}catch{return}e=t.localStorage[e]
return null!=e&&'true'===String(e).toLowerCase()}r.exports=function(e,t){var r
return n('noDeprecation')?e:(r=!1,function(){if(!r){if(n('throwDeprecation'))throw new Error(t)
n('traceDeprecation')?console.trace(t):console.warn(t),r=!0}return e.apply(this,arguments)})}}.call(this)}.call(this,typeof ze<'u'?ze:typeof self<'u'?self:typeof window<'u'?window:{})},{}],79:[function(e,t,r){t.exports=function e(i,t){if(i&&t)return e(i)(t)
if('function'!=typeof i)throw new TypeError('need wrapper function')
return Object.keys(i).forEach(function(e){r[e]=i[e]}),r
function r(){for(var e=new Array(arguments.length),t=0;t<e.length;t++)e[t]=arguments[t]
var r=i.apply(this,e),n=e[e.length-1]
return'function'==typeof r&&r!==n&&Object.keys(n).forEach(function(e){r[e]=n[e]}),r}}},{}],80:[function(e,t,r){t.exports=function(){throw new Error('ws does not work in the browser. Browser clients must use the native WebSocket object')}},{}],81:[function(e,t,r){t.exports=function(){for(var e={},t=0;t<arguments.length;t++){var r,n=arguments[t]
for(r in n)i.call(n,r)&&(e[r]=n[r])}return e}
var i=Object.prototype.hasOwnProperty},{}],82:[function(e,t,r){t.exports=function(e){e.prototype[Symbol.iterator]=function*(){for(let e=this.head;e;e=e.next)yield e.value}}},{}],83:[function(e,t,r){function o(e){var t=this
if((t=t instanceof o?t:new o).tail=null,t.head=null,t.length=0,e&&'function'==typeof e.forEach)e.forEach(function(e){t.push(e)})
else if(0<arguments.length)for(var r=0,n=arguments.length;r<n;r++)t.push(arguments[r])
return t}function s(e,t,r,n){if(!(this instanceof s))return new s(e,t,r,n)
this.list=n,this.value=e,t?(t.next=this).prev=t:this.prev=null,r?(r.prev=this).next=r:this.next=null}(t.exports=o).Node=s,(o.create=o).prototype.removeNode=function(e){if(e.list!==this)throw new Error('removing node which does not belong to this list')
var t=e.next,r=e.prev
return t&&(t.prev=r),r&&(r.next=t),e===this.head&&(this.head=t),e===this.tail&&(this.tail=r),e.list.length--,e.next=null,e.prev=null,e.list=null,t},o.prototype.unshiftNode=function(e){var t
e!==this.head&&(e.list&&e.list.removeNode(e),t=this.head,e.list=this,(e.next=t)&&(t.prev=e),this.head=e,this.tail||(this.tail=e),this.length++)},o.prototype.pushNode=function(e){var t
e!==this.tail&&(e.list&&e.list.removeNode(e),t=this.tail,e.list=this,(e.prev=t)&&(t.next=e),this.tail=e,this.head||(this.head=e),this.length++)},o.prototype.push=function(){for(var e,t,r=0,n=arguments.length;r<n;r++)e=this,t=arguments[r],e.tail=new s(t,e.tail,null,e),e.head||(e.head=e.tail),e.length++
return this.length},o.prototype.unshift=function(){for(var e,t,r=0,n=arguments.length;r<n;r++)e=this,t=arguments[r],e.head=new s(t,null,e.head,e),e.tail||(e.tail=e.head),e.length++
return this.length},o.prototype.pop=function(){var e
if(this.tail)return e=this.tail.value,this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,e},o.prototype.shift=function(){var e
if(this.head)return e=this.head.value,this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,e},o.prototype.forEach=function(e,t){t=t||this
for(var r=this.head,n=0;null!==r;n++)e.call(t,r.value,n,this),r=r.next},o.prototype.forEachReverse=function(e,t){t=t||this
for(var r=this.tail,n=this.length-1;null!==r;n--)e.call(t,r.value,n,this),r=r.prev},o.prototype.get=function(e){for(var t=0,r=this.head;null!==r&&t<e;t++)r=r.next
if(t===e&&null!==r)return r.value},o.prototype.getReverse=function(e){for(var t=0,r=this.tail;null!==r&&t<e;t++)r=r.prev
if(t===e&&null!==r)return r.value},o.prototype.map=function(e,t){t=t||this
for(var r=new o,n=this.head;null!==n;)r.push(e.call(t,n.value,this)),n=n.next
return r},o.prototype.mapReverse=function(e,t){t=t||this
for(var r=new o,n=this.tail;null!==n;)r.push(e.call(t,n.value,this)),n=n.prev
return r},o.prototype.reduce=function(e,t){var r,n=this.head
if(1<arguments.length)r=t
else{if(!this.head)throw new TypeError('Reduce of empty list with no initial value')
n=this.head.next,r=this.head.value}for(var i=0;null!==n;i++)r=e(r,n.value,i),n=n.next
return r},o.prototype.reduceReverse=function(e,t){var r,n=this.tail
if(1<arguments.length)r=t
else{if(!this.tail)throw new TypeError('Reduce of empty list with no initial value')
n=this.tail.prev,r=this.tail.value}for(var i=this.length-1;null!==n;i--)r=e(r,n.value,i),n=n.prev
return r},o.prototype.toArray=function(){for(var e=new Array(this.length),t=0,r=this.head;null!==r;t++)e[t]=r.value,r=r.next
return e},o.prototype.toArrayReverse=function(){for(var e=new Array(this.length),t=0,r=this.tail;null!==r;t++)e[t]=r.value,r=r.prev
return e},o.prototype.slice=function(e,t){(t=t||this.length)<0&&(t+=this.length),(e=e||0)<0&&(e+=this.length)
var r=new o
if(!(t<e||t<0)){e<0&&(e=0),t>this.length&&(t=this.length)
for(var n=0,i=this.head;null!==i&&n<e;n++)i=i.next
for(;null!==i&&n<t;n++,i=i.next)r.push(i.value)}return r},o.prototype.sliceReverse=function(e,t){(t=t||this.length)<0&&(t+=this.length),(e=e||0)<0&&(e+=this.length)
var r=new o
if(!(t<e||t<0)){e<0&&(e=0),t>this.length&&(t=this.length)
for(var n=this.length,i=this.tail;null!==i&&t<n;n--)i=i.prev
for(;null!==i&&e<n;n--,i=i.prev)r.push(i.value)}return r},o.prototype.splice=function(e,t,...r){(e=e>this.length?this.length-1:e)<0&&(e=this.length+e)
for(var n=0,i=this.head;null!==i&&n<e;n++)i=i.next
for(var o=[],n=0;i&&n<t;n++)o.push(i.value),i=this.removeNode(i);(i=null===i?this.tail:i)!==this.head&&i!==this.tail&&(i=i.prev)
for(n=0;n<r.length;n++)i=function(e,t,r){r=t===e.head?new s(r,null,t,e):new s(r,t,t.next,e)
return null===r.next&&(e.tail=r),null===r.prev&&(e.head=r),e.length++,r}(this,i,r[n])
return o},o.prototype.reverse=function(){for(var e=this.head,t=this.tail,r=e;null!==r;r=r.prev){var n=r.prev
r.prev=r.next,r.next=n}return this.head=t,this.tail=e,this}
try{e('./iterator.js')(o)}catch{}},{'./iterator.js':82}]},{},[12])(12),Tl(Ii.exports))
const gt={},xl=(e,r,n,i)=>{e=gt[e]
if(e)for(var[t,o]of e)Ut.eq(t,r)&&o&&o.length&&o.forEach(t=>{try{t.callback(r,n,i)}catch(e){Ut.debug().error({topic:r,vm:t.vm,error:e})}})},Ri=async(e,t,r='none')=>{e=gt[e]
if(e){const i=e.get(t)
if(i&&i.length){var n=[]
for(let e=i.length-1;0<=e;--e)i[e].vm===r&&n.push(e)
n.length&&(n.forEach(e=>i.splice(e,1)),0<i.length?e.set(t,i):e.delete(t))}}},Al=async(e,t,r,n='none')=>{let i=gt[e]
i||(gt[e]=new Map,i=gt[e]),await Ri(e,t,n),i.has(t)||i.set(t,[]),null!=(e=i.get(t))&&e.push({callback:r,vm:n})},kl=async e=>{e=gt[e]
e&&e.clear()},Pi=()=>({runEvent:xl,unRegisterEvent:Ri,registerEvent:Al,clearEvent:kl}),jt=Pi(),we={},_r={},wr={},Oi=e=>(_r[e]||(_r[e]=[]),_r[e]),Mi=e=>(wr[e]||(wr[e]=[]),wr[e]),Il=e=>{return!(null==(e=we[e])||!e.connected)},Li=async(e,t,r=1,n={qos:1,nl:!1,rap:!1,rh:0,properties:{}},i)=>{var o
n.qos=r,null!=we[e]&&null!=(o=we[e])&&o.connected?null!=(o=we[e])&&o.subscribe(t,n,i):Mi(e).push({topicArray:t,qos:r,opts:n,callback:i})},Rl=async(e,t,r={},n)=>{var i
n?null!=(i=we[e])&&i.unsubscribe(t,r,n):null!=(i=we[e])&&i.unsubscribe(t,r,()=>{})},Bi=async(e,t,r,n=0,i={qos:0,retain:!1,dup:!1,properties:{}},o)=>{var s
i.qos=n,null!=we[e]&&null!=(s=we[e])&&s.connected?we[e].publish(t,r,i,o):Oi(e).push({topic:t,message:r,qos:n,opts:i,callback:o})},Pl=async r=>{var e
null!=(e=we[r])&&e.on('error',e=>{var t
null!=(t=we[r])&&t.end(),jt.runEvent(r,'on-connect-fail',String(e))})},Ol=async n=>{var e
null!=(e=we[n])&&e.on('message',(e,t,r)=>{t&&jt.runEvent(n,e,t,r)})},Ml=async(o,e)=>{var t
null!=(t=we[o])&&t.on('connect',()=>{var e=Mi(o),e=(e.forEach(({topicArray:e,qos:t,opts:r,callback:n})=>Li(o,e,t,r,n)),e.length=0,Oi(o))
e.forEach(({topic:e,message:t,qos:r,opts:n,callback:i})=>Bi(o,e,t,r,n,i)),e.length=0,jt.runEvent(o,'on-connect','')})},Ll=async t=>{var e
null!=(e=we[t])&&e.on('reconnect',()=>{var e
Ut.debug().log('try to reconnect:',null==(e=null==(e=we[t])?void 0:e.options)?void 0:e.hostname),jt.runEvent(t,'on-reconnect','')})},Bl=async e=>{var t
null!=(t=we[e])&&t.on('end',()=>{jt.runEvent(e,'on-disconnect','')})},tn=async e=>{var t=we[e]
null!=t&&t.end(),delete we[e]},Ui=async(e,t,r)=>{we[e]&&await tn(e),we[e]=Cl.connect(t,r),Ml(e),Ol(e),Ll(e),Bl(e),Pl(e)},Ul=async(e,t,r)=>{tn(e),Ui(e,t,r)},jl=async()=>Object.keys(we),Nl=()=>({isConnected:Il,connect:Ui,disconnect:tn,reconnect:Ul,subscribe:Li,unSubscribe:Rl,publish:Bi,showAllClient:jl}),Fl=()=>Nl(),tt=Fl(),rn=Pi(),Dl=e=>(e=e||'default',tt.isConnected(e)),ji=async(e,t,r,n,i)=>(t=t||1,r=r||{qos:t,nl:!1,rap:!1,rh:0,properties:{}},n=n||(()=>{}),i=i||'default',tt.subscribe(i,e,t,r,n)),Ni=async(e,t,r,n)=>(t=t||{},r=r||(()=>{}),n=n||'default',tt.unSubscribe(n,e,t,r)),zl=async(e,t,r,n,i,o)=>(r=r||0,n=n||{qos:r,retain:!1,dup:!1,properties:{}},i=i||(()=>{}),o=o||'default',tt.publish(o,e,t,r,n,i)),Fi=async e=>(e=e||'default',tt.disconnect(e)),Hl=async(e,t,r)=>(r=r||'default',tt.connect(r,e,t)),Di=async(e,t,r)=>(r=r||'default',tt.reconnect(r,e,t)),ql=async()=>tt.showAllClient(),zi=async(e,t='none',r)=>{r=r||'default',rn.unRegisterEvent(r,e,t)},Hi=async(e,t,r='none',n)=>{n=n||'default',rn.registerEvent(n,e,t,r)},qi=async e=>{e=e||'default',rn.clearEvent(e)},Wl=async()=>{var e=Ut.eq('+/test/#','1/test/erw/2342')
return Di('wss://broker.emqx.io:8084',{clean:!1,keepalive:60,clientId:'mqtt_client_'+Math.random().toString(16).substring(2,10),path:'/mqtt',connectTimeout:4e3}),ji(['mqtt-vue-hook/test','mqtt-vue-hook/test2']),Hi('mqtt-vue-hook/test',(e,t)=>{Ut.debug().log(e,t.toString())}),Ni('mqtt-vue-hook/test2'),zi('mqtt-vue-hook/test'),qi(),Fi(),e},Vl=()=>({isConnected:Dl,connect:Hl,disconnect:Fi,reconnect:Di,subscribe:ji,unSubscribe:Ni,publish:zl,showAllClient:ql,registerEvent:Hi,unRegisterEvent:zi,clearEvent:qi,test:Wl}),Kl=()=>Vl(),rt=e=>(zo('data-v-9e945add'),e=e(),Ho(),e),$l={class:'container mx-auto'},Ql={class:'flex flex-col justify-between px-5 text-bold title text-white bg-green-900 rounded-b-3xl'},Yl={class:'pt-12'},Gl={class:'py-2 text-2xl'},Jl=rt(()=>be('i',{class:'fas fa-temperature-low'},null,-1)),Xl={class:''},Zl={class:'py-2 text-2xl'},ea=rt(()=>be('i',{class:'fas fa-tint'},null,-1)),ta={class:''},ra={class:'py-2 text-xl flex items-center'},na=rt(()=>be('div',{class:'signal-bar'},null,-1)),ia=rt(()=>be('div',{class:'signal-bar'},null,-1)),oa=rt(()=>be('div',{class:'signal-bar'},null,-1)),sa=[na,ia,oa],la={class:'ml-4 text-xl'},aa={class:'py-2 text-xl'},fa=rt(()=>be('i',{class:'fas fa-shower'},null,-1)),ua={class:'text-xl'},ca=rt(()=>be('p',{class:'uppercase text-2xl pb-10'},'โรงเพาะเห็ด',-1)),ha={class:'container mx-auto my-5'},da={class:'grid grid-cols-2 gap-4 px-5'},pa=rt(()=>be('i',{class:'fas fa-power-off text-4xl'},null,-1)),ga={class:'mt-3 text-lg'},ya='ws',va='broker.hivemq.com',ba=8e3,ma=ci({__name:'Dashboard',setup(e){const t=Kl(),r=nr({isConnected:!1,humidity:0,temperature:0,wifiInfo:{ssid:'',level:0},isPumpOn:!1}),n=e=>'IAM_YORK/'+e,i=(e,t)=>{},o=()=>{t.publish(n('relay/'+(r.isPumpOn?'off':'on')),'PUMP')},s=()=>{t.subscribe([n('status/connected')],1),t.registerEvent(n('status/connected'),i),t.subscribe([n('sensor/temperature/get')],1),t.registerEvent(n('sensor/temperature/get'),(e,t)=>{r.temperature=+t}),t.subscribe([n('sensor/humidity/get')],1),t.registerEvent(n('sensor/humidity/get'),(e,t)=>{r.humidity=+t}),t.subscribe([n('wifi/info')],1),t.registerEvent(n('wifi/info'),(e,t)=>{var t=(new TextEncoder).encode(t),t=(new TextDecoder).decode(t),t=JSON.parse(t)
r.wifiInfo={...null==(t=null==t?void 0:t.data)?void 0:t.wifi}}),t.subscribe([n('relay/status/on')],1),t.registerEvent(n('relay/status/on'),(e,t)=>{t=(new TextEncoder).encode(t)
'PUMP'===(new TextDecoder).decode(t)&&(r.isPumpOn=!0)}),t.subscribe([n('relay/status/off')],1),t.registerEvent(n('relay/status/off'),(e,t)=>{t=(new TextEncoder).encode(t)
'PUMP'===(new TextDecoder).decode(t)&&(r.isPumpOn=!1)})}
return pi(async()=>{t.isConnected()||t.connect(`${ya}://${va}:${ba}/mqtt`,{clean:!1,keepalive:60,clientId:'mqtt_client_'+Math.random().toString(16).substring(2,10),connectTimeout:4e3}),s()}),(e,t)=>(Ti(),ks(He,null,[be('section',$l,[be('div',Ql,[be('div',Yl,[be('div',Gl,[Jl,be('span',Xl,St(r.temperature.toFixed(1))+'°C',1)]),be('div',Zl,[ea,be('span',ta,St(r.humidity.toFixed(1))+'%',1)]),be('div',ra,[be('div',{class:It(['signal-icon',{weak:0<r.wifiInfo.level,medium:33<r.wifiInfo.level,strong:66<r.wifiInfo.level}])},sa,2),be('span',la,St(r.wifiInfo.ssid||'กำลังเชื่อมต่อ...'),1)]),be('div',aa,[fa,be('span',ua,St(r.isPumpOn?'กำลังรดน้ำ':'รอรดน้ำ'),1)])]),ca])]),be('section',ha,[be('div',da,[be('div',{class:It([{'text-green-700':!r.isPumpOn,'text-red-700':r.isPumpOn},'flex flex-col items-center border rounded bg-white control py-8']),onClick:o},[pa,be('p',ga,St(r.isPumpOn?'ปิด':'เปิด')+'ปั้มน้ำ',1)],2)])])],64))}}),_a=(e,t)=>{var r,n,i=e.__vccOpts||e
for([r,n]of t)i[r]=n
return i},wa=_a(ma,[['__scopeId','data-v-9e945add']]),Ea=ci({__name:'App',setup(e){return(e,t)=>(Ti(),Is(wa))}})
pl(Ea).mount('#app')
