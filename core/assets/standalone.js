/* Third-party license notices
react 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


react-dom 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


scheduler 0.28.0
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use strict";(()=>{var TA=Object.create;var ox=Object.defineProperty;var AA=Object.getOwnPropertyDescriptor;var CA=Object.getOwnPropertyNames;var EA=Object.getPrototypeOf,MA=Object.prototype.hasOwnProperty;var Xa=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var RA=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of CA(t))!MA.call(e,r)&&r!==n&&ox(e,r,{get:()=>t[r],enumerable:!(a=AA(t,r))||a.enumerable});return e};var S=(e,t,n)=>(n=e!=null?TA(EA(e)):{},RA(t||!e||!e.__esModule?ox(n,"default",{value:e,enumerable:!0}):n,e));var xx=Xa(ee=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th=Symbol.for("react.transitional.element"),BA=Symbol.for("react.portal"),OA=Symbol.for("react.fragment"),zA=Symbol.for("react.strict_mode"),_A=Symbol.for("react.profiler"),DA=Symbol.for("react.consumer"),LA=Symbol.for("react.context"),HA=Symbol.for("react.forward_ref"),$A=Symbol.for("react.suspense"),UA=Symbol.for("react.memo"),ux=Symbol.for("react.lazy"),IA=Symbol.for("react.activity"),jA=Symbol.for("react.view_transition"),ix=Symbol.iterator;function GA(e){return e===null||typeof e!="object"?null:(e=ix&&e[ix]||e["@@iterator"],typeof e=="function"?e:null)}var dx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},px=Object.assign,hx={};function qi(e,t,n){this.props=e,this.context=t,this.refs=hx,this.updater=n||dx}qi.prototype.isReactComponent={};qi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};qi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function fx(){}fx.prototype=qi.prototype;function nh(e,t,n){this.props=e,this.context=t,this.refs=hx,this.updater=n||dx}var ah=nh.prototype=new fx;ah.constructor=nh;px(ah,qi.prototype);ah.isPureReactComponent=!0;var lx=Array.isArray;function eh(){}var He={H:null,A:null,T:null,S:null},bx=Object.prototype.hasOwnProperty;function rh(e,t,n){var a=n.ref;return{$$typeof:th,type:e,key:t,ref:a!==void 0?a:null,props:n}}function YA(e,t){return rh(e.type,t,e.props)}function oh(e){return typeof e=="object"&&e!==null&&e.$$typeof===th}function qA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var sx=/\/+/g;function Jp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?qA(""+e.key):t.toString(36)}function XA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(eh,eh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Yi(e,t,n,a,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case th:case BA:i=!0;break;case ux:return i=e._init,Yi(i(e._payload),t,n,a,r)}}if(i)return r=r(e),i=a===""?"."+Jp(e,0):a,lx(r)?(n="",i!=null&&(n=i.replace(sx,"$&/")+"/"),Yi(r,t,n,"",function(c){return c})):r!=null&&(oh(r)&&(r=YA(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(sx,"$&/")+"/")+i)),t.push(r)),1;i=0;var l=a===""?".":a+":";if(lx(e))for(var s=0;s<e.length;s++)a=e[s],o=l+Jp(a,s),i+=Yi(a,t,n,o,r);else if(s=GA(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=l+Jp(a,s++),i+=Yi(a,t,n,o,r);else if(o==="object"){if(typeof e.then=="function")return Yi(XA(e),t,n,a,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Zc(e,t,n){if(e==null)return e;var a=[],r=0;return Yi(e,a,"","",function(o){return t.call(n,o,r++)}),a}function VA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var cx=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function mx(e){var t=He.T,n={};n.types=t!==null?t.types:null,He.T=n;try{var a=e(),r=He.S;r!==null&&r(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(eh,cx)}catch(o){cx(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),He.T=t}}function gx(e){var t=He.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else mx(gx.bind(null,e))}var KA={map:Zc,forEach:function(e,t,n){Zc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Zc(e,function(){t++}),t},toArray:function(e){return Zc(e,function(t){return t})||[]},only:function(e){if(!oh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ee.Activity=IA;ee.Children=KA;ee.Component=qi;ee.Fragment=OA;ee.Profiler=_A;ee.PureComponent=nh;ee.StrictMode=zA;ee.Suspense=$A;ee.ViewTransition=jA;ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=He;ee.__COMPILER_RUNTIME={__proto__:null,c:function(e){return He.H.useMemoCache(e)}};ee.addTransitionType=gx;ee.cache=function(e){return function(){return e.apply(null,arguments)}};ee.cacheSignal=function(){return null};ee.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=px({},e.props),r=e.key;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)!bx.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];a.children=i}return rh(e.type,r,a)};ee.createContext=function(e){return e={$$typeof:LA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:DA,_context:e},e};ee.createElement=function(e,t,n){var a,r={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)bx.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=t[a]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)r[a]===void 0&&(r[a]=i[a]);return rh(e,o,r)};ee.createRef=function(){return{current:null}};ee.forwardRef=function(e){return{$$typeof:HA,render:e}};ee.isValidElement=oh;ee.lazy=function(e){return{$$typeof:ux,_payload:{_status:-1,_result:e},_init:VA}};ee.memo=function(e,t){return{$$typeof:UA,type:e,compare:t===void 0?null:t}};ee.startTransition=mx;ee.unstable_useCacheRefresh=function(){return He.H.useCacheRefresh()};ee.use=function(e){return He.H.use(e)};ee.useActionState=function(e,t,n){return He.H.useActionState(e,t,n)};ee.useCallback=function(e,t){return He.H.useCallback(e,t)};ee.useContext=function(e){return He.H.useContext(e)};ee.useDebugValue=function(){};ee.useDeferredValue=function(e,t){return He.H.useDeferredValue(e,t)};ee.useEffect=function(e,t){return He.H.useEffect(e,t)};ee.useEffectEvent=function(e){return He.H.useEffectEvent(e)};ee.useId=function(){return He.H.useId()};ee.useImperativeHandle=function(e,t,n){return He.H.useImperativeHandle(e,t,n)};ee.useInsertionEffect=function(e,t){return He.H.useInsertionEffect(e,t)};ee.useLayoutEffect=function(e,t){return He.H.useLayoutEffect(e,t)};ee.useMemo=function(e,t){return He.H.useMemo(e,t)};ee.useOptimistic=function(e,t){return He.H.useOptimistic(e,t)};ee.useReducer=function(e,t,n){return He.H.useReducer(e,t,n)};ee.useRef=function(e){return He.H.useRef(e)};ee.useState=function(e){return He.H.useState(e)};ee.useSyncExternalStore=function(e,t,n){return He.H.useSyncExternalStore(e,t,n)};ee.useTransition=function(){return He.H.useTransition()};ee.version="19.3.1"});var I=Xa((_D,yx)=>{"use strict";yx.exports=xx()});var Mx=Xa(je=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function ch(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,r=e[a];if(0<Qc(r,t))e[a]=t,e[n]=r,n=a;else break e}}function Va(e){return e.length===0?null:e[0]}function Pc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,r=e.length,o=r>>>1;a<o;){var i=2*(a+1)-1,l=e[i],s=i+1,c=e[s];if(0>Qc(l,n))s<r&&0>Qc(c,l)?(e[a]=c,e[s]=n,a=s):(e[a]=l,e[i]=n,a=i);else if(s<r&&0>Qc(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function Qc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}je.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(vx=performance,je.unstable_now=function(){return vx.now()}):(ih=Date,wx=ih.now(),je.unstable_now=function(){return ih.now()-wx});var vx,ih,wx,wr=[],Qr=[],FA=1,ta=null,Qt=3,uh=!1,ds=!1,ps=!1,dh=!1,Nx=typeof setTimeout=="function"?setTimeout:null,Tx=typeof clearTimeout=="function"?clearTimeout:null,kx=typeof setImmediate<"u"?setImmediate:null;function Wc(e){for(var t=Va(Qr);t!==null;){if(t.callback===null)Pc(Qr);else if(t.startTime<=e)Pc(Qr),t.sortIndex=t.expirationTime,ch(wr,t);else break;t=Va(Qr)}}function ph(e){if(ps=!1,Wc(e),!ds)if(Va(wr)!==null)ds=!0,Vi||(Vi=!0,Xi());else{var t=Va(Qr);t!==null&&hh(ph,t.startTime-e)}}var Vi=!1,hs=-1,Ax=5,Cx=-1;function Ex(){return dh?!0:!(je.unstable_now()-Cx<Ax)}function lh(){if(dh=!1,Vi){var e=je.unstable_now();Cx=e;var t=!0;try{e:{ds=!1,ps&&(ps=!1,Tx(hs),hs=-1),uh=!0;var n=Qt;try{t:{for(Wc(e),ta=Va(wr);ta!==null&&!(ta.expirationTime>e&&Ex());){var a=ta.callback;if(typeof a=="function"){ta.callback=null,Qt=ta.priorityLevel;var r=a(ta.expirationTime<=e);if(e=je.unstable_now(),typeof r=="function"){ta.callback=r,Wc(e),t=!0;break t}ta===Va(wr)&&Pc(wr),Wc(e)}else Pc(wr);ta=Va(wr)}if(ta!==null)t=!0;else{var o=Va(Qr);o!==null&&hh(ph,o.startTime-e),t=!1}}break e}finally{ta=null,Qt=n,uh=!1}t=void 0}}finally{t?Xi():Vi=!1}}}var Xi;typeof kx=="function"?Xi=function(){kx(lh)}:typeof MessageChannel<"u"?(sh=new MessageChannel,Sx=sh.port2,sh.port1.onmessage=lh,Xi=function(){Sx.postMessage(null)}):Xi=function(){Nx(lh,0)};var sh,Sx;function hh(e,t){hs=Nx(function(){e(je.unstable_now())},t)}je.unstable_IdlePriority=5;je.unstable_ImmediatePriority=1;je.unstable_LowPriority=4;je.unstable_NormalPriority=3;je.unstable_Profiling=null;je.unstable_UserBlockingPriority=2;je.unstable_cancelCallback=function(e){e.callback=null};je.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ax=0<e?Math.floor(1e3/e):5};je.unstable_getCurrentPriorityLevel=function(){return Qt};je.unstable_next=function(e){switch(Qt){case 1:case 2:case 3:var t=3;break;default:t=Qt}var n=Qt;Qt=t;try{return e()}finally{Qt=n}};je.unstable_requestPaint=function(){dh=!0};je.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Qt;Qt=e;try{return t()}finally{Qt=n}};je.unstable_scheduleCallback=function(e,t,n){var a=je.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:FA++,callback:t,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>a?(e.sortIndex=n,ch(Qr,e),Va(wr)===null&&e===Va(Qr)&&(ps?(Tx(hs),hs=-1):ps=!0,hh(ph,n-a))):(e.sortIndex=r,ch(wr,e),ds||uh||(ds=!0,Vi||(Vi=!0,Xi()))),e};je.unstable_shouldYield=Ex;je.unstable_wrapCallback=function(e){var t=Qt;return function(){var n=Qt;Qt=t;try{return e.apply(this,arguments)}finally{Qt=n}}}});var Bx=Xa((LD,Rx)=>{"use strict";Rx.exports=Mx()});var _x=Xa(Wt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ZA=I();function zx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wr(){}var pn={d:{f:Wr,r:function(){throw Error(zx(522))},D:Wr,C:Wr,L:Wr,m:Wr,X:Wr,S:Wr,M:Wr},p:0,findDOMNode:null},QA=Symbol.for("react.portal"),WA=Symbol.for("react.recoverable"),Ox=Symbol.for("react.optimistic_key");function PA(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:QA,key:a==null?null:a===Ox?Ox:""+a,children:e,containerInfo:t,implementation:n}}var fs=ZA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Jc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pn;Wt.browser=function(e){return{$$typeof:WA,_reason:e}};Wt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(zx(299));return PA(e,t,null,n)};Wt.flushSync=function(e){var t=fs.T,n=pn.p;try{if(fs.T=null,pn.p=2,e)return e()}finally{fs.T=t,pn.p=n,pn.d.f()}};Wt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,pn.d.C(e,t))};Wt.prefetchDNS=function(e){typeof e=="string"&&pn.d.D(e)};Wt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Jc(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?pn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:o}):n==="script"&&pn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Wt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Jc(t.as,t.crossOrigin);pn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&pn.d.M(e)};Wt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Jc(n,t.crossOrigin);pn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Wt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Jc(t.as,t.crossOrigin);pn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else pn.d.m(e)};Wt.requestFormReset=function(e){pn.d.r(e)};Wt.unstable_batchedUpdates=function(e,t){return e(t)};Wt.useFormState=function(e,t,n){return fs.H.useFormState(e,t,n)};Wt.useFormStatus=function(){return fs.H.useHostTransitionStatus()};Wt.version="19.3.1"});var Hx=Xa(($D,Lx)=>{"use strict";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(e){console.error(e)}}Dx(),Lx.exports=_x()});var Sw=Xa(_d=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yt=Bx(),k0=I(),JA=Hx();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function S0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function tc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function N0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function T0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $x(e){if(tc(e)!==e)throw Error(z(188))}function eC(e){var t=e.alternate;if(!t){if(t=tc(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(a=r.return,a!==null){n=a;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return $x(r),e;if(o===a)return $x(r),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=r,a=o;else{for(var i=!1,l=r.child;l;){if(l===n){i=!0,n=r,a=o;break}if(l===a){i=!0,a=r,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,a=r;break}if(l===a){i=!0,a=o,n=r;break}l=l.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function A0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=A0(e),t!==null)return t;e=e.sibling}return null}function Bn(e,t,n,a,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,r,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Bn(e.child,t,n,a,r,o))return!0;e=e.sibling}return!1}function hi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ux(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function C0(e){var t=[null,null],n=hi(e);return n===null||E0(t,e,n.child,{foundSelf:!1}),t}function E0(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&E0(e,t,n.child,a))return!0;n=n.sibling}return!1}function xt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Ji=null,Xh=null;function tC(e,t,n){return e===n?!0:e===t?(Ji=e,!0):!1}function nC(e,t,n){return e===n?(Xh=e,!1):e===t?(Xh!==null&&(Ji=e),!0):!1}function Ix(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Vh(e,t,n){for(var a=0,r=e;r;r=n(r))a++;r=0;for(var o=t;o;o=n(o))r++;for(;0<a-r;)e=n(e),a--;for(;0<r-a;)t=n(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var _e=Object.assign,aC=Symbol.for("react.element"),eu=Symbol.for("react.transitional.element"),ws=Symbol.for("react.portal"),el=Symbol.for("react.fragment"),M0=Symbol.for("react.strict_mode"),Kh=Symbol.for("react.profiler"),R0=Symbol.for("react.consumer"),Pa=Symbol.for("react.context"),ab=Symbol.for("react.forward_ref"),Fh=Symbol.for("react.suspense"),Zh=Symbol.for("react.suspense_list"),rb=Symbol.for("react.memo"),to=Symbol.for("react.lazy"),Qh=Symbol.for("react.activity"),rC=Symbol.for("react.legacy_hidden"),oC=Symbol.for("react.memo_cache_sentinel"),Wh=Symbol.for("react.view_transition"),iC=Symbol.for("react.recoverable"),jx=Symbol.iterator;function bs(e){return e===null||typeof e!="object"?null:(e=jx&&e[jx]||e["@@iterator"],typeof e=="function"?e:null)}var lC=Symbol.for("react.client.reference");function Ph(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===lC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case el:return"Fragment";case Kh:return"Profiler";case M0:return"StrictMode";case Fh:return"Suspense";case Zh:return"SuspenseList";case Qh:return"Activity";case Wh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ws:return"Portal";case Pa:return e.displayName||"Context";case R0:return(e._context.displayName||"Context")+".Consumer";case ab:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case rb:return t=e.displayName||null,t!==null?t:Ph(e.type)||"Memo";case to:t=e._payload,e=e._init;try{return Ph(e(t))}catch{}}return null}var ks=Array.isArray,W=k0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=JA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ei={pending:!1,data:null,method:null,action:null},Jh=[],tl=-1;function or(e){return{current:e}}function Ht(e){0>tl||(e.current=Jh[tl],Jh[tl]=null,tl--)}function Ie(e,t){tl++,Jh[tl]=e.current,e.current=t}var nr=or(null),Us=or(null),uo=or(null),Iu=or(null);function ju(e,t){switch(Ie(uo,t),Ie(Us,e),Ie(nr,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?t0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=t0(t),e=P1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ht(nr),Ie(nr,e)}function wl(){Ht(nr),Ht(Us),Ht(uo)}function ef(e){var t=e.memoizedState;t!==null&&(Bl._currentValue=t.memoizedState,Ie(Iu,e)),t=nr.current;var n=P1(t,e.type);t!==n&&(Ie(Us,e),Ie(nr,n))}function Gu(e){Us.current===e&&(Ht(nr),Ht(Us)),Iu.current===e&&(Ht(Iu),Bl._currentValue=ei)}var fh,Gx;function Jr(e){if(fh===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);fh=t&&t[1]||"",Gx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fh+e+Gx}var bh=!1;function mh(e,t){if(!e||bh)return"";bh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(f){var d=f}Reflect.construct(e,[],p)}else{try{p.call()}catch(f){d=f}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(f){d=f}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(f){if(f&&d&&typeof f.stack=="string")return[f.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),c=l.split(`
`);for(r=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(a===s.length||r===c.length)for(a=s.length-1,r=c.length-1;1<=a&&0<=r&&s[a]!==c[r];)r--;for(;1<=a&&0<=r;a--,r--)if(s[a]!==c[r]){if(a!==1||r!==1)do if(a--,r--,0>r||s[a]!==c[r]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=r);break}}}finally{bh=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Jr(n):""}function sC(e,t){switch(e.tag){case 26:case 27:case 5:return Jr(e.type);case 16:return Jr("Lazy");case 13:return e.child!==t&&t!==null?Jr("Suspense Fallback"):Jr("Suspense");case 19:return Jr("SuspenseList");case 0:case 15:return mh(e.type,!1);case 11:return mh(e.type.render,!1);case 1:return mh(e.type,!0);case 31:return Jr("Activity");case 30:return Jr("ViewTransition");default:return""}}function Yx(e){try{var t="",n=null;do t+=sC(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var tf=Object.prototype.hasOwnProperty,ob=yt.unstable_scheduleCallback,gh=yt.unstable_cancelCallback,cC=yt.unstable_shouldYield,uC=yt.unstable_requestPaint,Xn=yt.unstable_now,dC=yt.unstable_getCurrentPriorityLevel,B0=yt.unstable_ImmediatePriority,O0=yt.unstable_UserBlockingPriority,Yu=yt.unstable_NormalPriority,pC=yt.unstable_LowPriority,z0=yt.unstable_IdlePriority,hC=yt.log,fC=yt.unstable_setDisableYieldValue,nc=null,Vn=null;function ro(e){if(typeof hC=="function"&&fC(e),Vn&&typeof Vn.setStrictMode=="function")try{Vn.setStrictMode(nc,e)}catch{}}var Kn=Math.clz32?Math.clz32:gC,bC=Math.log,mC=Math.LN2;function gC(e){return e>>>=0,e===0?32:31-(bC(e)/mC|0)|0}var tu=256,nu=262144,au=4194304;function Zo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bd(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~o,a!==0?r=Zo(a):(i&=l,i!==0?r=Zo(i):n||(n=l&~e,n!==0&&(r=Zo(n))))):(l=a&~o,l!==0?r=Zo(l):i!==0?r=Zo(i):n||(n=a&~e,n!==0&&(r=Zo(n)))),r===0?0:t!==0&&t!==r&&(t&o)===0&&(o=r&-r,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:r}function ac(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _0(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kn(n),r=1<<a;t|=e[a],n&=~r}return t}function xC(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D0(){var e=au;return au<<=1,(au&62914560)===0&&(au=4194304),e}function xh(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function rc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yC(e,t,n,a,r,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=i&~n;0<n;){var u=31-Kn(n),p=1<<u;l[u]=0,s[u]=-1;var d=c[u];if(d!==null)for(c[u]=null,u=0;u<d.length;u++){var h=d[u];h!==null&&(h.lane&=-536870913)}n&=~p}a!==0&&L0(e,a,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function L0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Kn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function H0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Kn(n),r=1<<a;r&t|e[a]&t&&(e[a]|=t),n&=~r}}function $0(e,t){var n=t&-t;return n=(n&42)!==0?1:ib(n),(n&(e.suspendedLanes|t))!==0?0:n}function ib(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lb(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function U0(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:vw(e.type))}function qx(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var _r=Math.random().toString(36).slice(2),Dt="__reactFiber$"+_r,On="__reactProps$"+_r,_l="__reactContainer$"+_r,Xx="__reactEvents$"+_r,vC="__reactListeners$"+_r,wC="__reactHandles$"+_r,Vx="__reactResources$"+_r,oc="__reactMarker$"+_r,qu="__reactLoad$"+_r;function md(e){delete e[Dt],delete e[On],delete e[vC],delete e[wC]}function Po(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[_l]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=c0(e);e!==null;){if(n=e[Dt])return n;e=c0(e)}return t}e=n,n=e.parentNode}return null}function Dl(e){if(e=e[Dt]||e[_l]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ss(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function dl(e){var t=e[Vx];return t||(t=e[Vx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Tt(e){e[oc]=!0}function I0(e){e[qu]=void 0}var j0=new Set,G0={};function fi(e,t){kl(e,t),kl(e+"Capture",t)}function kl(e,t){for(G0[e]=t,e=0;e<t.length;e++)j0.add(t[e])}var kC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Kx={},Fx={};function SC(e){return tf.call(Fx,e)?!0:tf.call(Kx,e)?!1:kC.test(e)?Fx[e]=!0:(Kx[e]=!0,!1)}var be=!1;function Zx(){var e=be;return be=!1,e}function wu(e,t,n){if(SC(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ru(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function kr(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function jn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Y0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function NC(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function nf(e){if(!e._valueTracker){var t=Y0(e)?"checked":"value";e._valueTracker=NC(e,t,""+e[t])}}function q0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Y0(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var TC=/[\n"\\]/g;function ia(e){return e.replace(TC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function af(e,t,n,a,r,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jn(t)):e.value!==""+jn(t)&&(e.value=""+jn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?yh(e,jn(e.value)):yh(e,jn(t)):n!=null?yh(e,jn(n)):a!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+jn(l):e.removeAttribute("name")}function X0(e,t,n,a,r,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){nf(e);return}n=n!=null?""+jn(n):"",t=t!=null?""+jn(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),nf(e)}function yh(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function pl(e,t,n,a){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&a&&(e[n].defaultSelected=!0)}else{for(n=""+jn(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function V0(e,t,n){if(t!=null&&(t=""+jn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jn(n):""}function K0(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(ks(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=jn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),nf(e)}function Sl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var AC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qx(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||AC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function F0(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",be=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&n[r]!==a&&(Qx(e,r,a),be=!0)}else for(var o in t)t.hasOwnProperty(o)&&Qx(e,o,t[o])}function sb(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var CC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),EC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ku(e){return EC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ja(){}var rf=null;function cb(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nl=null,hl=null;function Wx(e){var t=Dl(e);if(t&&(e=t.stateNode)){var n=e[On]||null;e:switch(e=t.stateNode,t.type){case"input":if(af(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ia(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var r=a[On]||null;if(!r)throw Error(z(90));af(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&q0(a)}break e;case"textarea":V0(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&pl(e,!!n.multiple,t,!1)}}}var vh=!1;function Z0(e,t,n){if(vh)return e(t,n);vh=!0;try{var a=e(t);return a}finally{if(vh=!1,(nl!==null||hl!==null)&&(Rd(),nl&&(t=nl,e=hl,hl=nl=null,Wx(t),e)))for(t=0;t<e.length;t++)Wx(e[t])}}function Is(e,t){var n=e.stateNode;if(n===null)return null;var a=n[On]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=!1;if(Er)try{Ki={},Object.defineProperty(Ki,"passive",{get:function(){of=!0}}),window.addEventListener("test",Ki,Ki),window.removeEventListener("test",Ki,Ki)}catch{of=!1}var Ki,oo=null,ub=null,Su=null;function Q0(){if(Su)return Su;var e,t=ub,n=t.length,a,r="value"in oo?oo.value:oo.textContent,o=r.length;for(e=0;e<n&&t[e]===r[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===r[o-a];a++);return Su=r.slice(e,1<a?1-a:void 0)}function Nu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ou(){return!0}function Px(){return!1}function mn(e){function t(n,a,r,o,i){this._reactName=n,this._targetInst=r,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ou:Px,this.isPropagationStopped=Px,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ou)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ou)},persist:function(){},isPersistent:ou}),t}var Ao={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gd=mn(Ao),ic=_e({},Ao,{view:0,detail:0}),MC=mn(ic),wh,kh,ms,xd=_e({},ic,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:db,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ms&&(ms&&e.type==="mousemove"?(wh=e.screenX-ms.screenX,kh=e.screenY-ms.screenY):kh=wh=0,ms=e),wh)},movementY:function(e){return"movementY"in e?e.movementY:kh}}),Jx=mn(xd),RC=_e({},xd,{dataTransfer:0}),BC=mn(RC),OC=_e({},ic,{relatedTarget:0}),Sh=mn(OC),zC=_e({},Ao,{animationName:0,elapsedTime:0,pseudoElement:0}),_C=mn(zC),DC=_e({},Ao,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),LC=mn(DC),HC=_e({},Ao,{data:0}),ey=mn(HC),$C={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},UC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=IC[e])?!!t[e]:!1}function db(){return jC}var GC=_e({},ic,{key:function(e){if(e.key){var t=$C[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Nu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?UC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:db,charCode:function(e){return e.type==="keypress"?Nu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),YC=mn(GC),qC=_e({},xd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ty=mn(qC),XC=_e({},Ao,{submitter:0}),VC=mn(XC),KC=_e({},ic,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:db}),FC=mn(KC),ZC=_e({},Ao,{propertyName:0,elapsedTime:0,pseudoElement:0}),QC=mn(ZC),WC=_e({},xd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),PC=mn(WC),JC=_e({},Ao,{newState:0,oldState:0,source:0}),e6=mn(JC),t6=[9,13,27,32],pb=Er&&"CompositionEvent"in window,As=null;Er&&"documentMode"in document&&(As=document.documentMode);var n6=Er&&"TextEvent"in window&&!As,W0=Er&&(!pb||As&&8<As&&11>=As),ny=" ",ay=!1;function P0(e,t){switch(e){case"keyup":return t6.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function J0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var al=!1;function a6(e,t){switch(e){case"compositionend":return J0(t);case"keypress":return t.which!==32?null:(ay=!0,ny);case"textInput":return e=t.data,e===ny&&ay?null:e;default:return null}}function r6(e,t){if(al)return e==="compositionend"||!pb&&P0(e,t)?(e=Q0(),Su=ub=oo=null,al=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return W0&&t.locale!=="ko"?null:t.data;default:return null}}var o6={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ry(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!o6[e.type]:t==="textarea"}function ev(e,t,n,a){nl?hl?hl.push(a):hl=[a]:nl=a,t=pd(t,"onChange"),0<t.length&&(n=new gd("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Cs=null,js=null;function i6(e){Z1(e,0)}function yd(e){var t=Ss(e);if(q0(t))return e}function oy(e,t){if(e==="change")return t}var tv=!1;Er&&(Er?(lu="oninput"in document,lu||(Nh=document.createElement("div"),Nh.setAttribute("oninput","return;"),lu=typeof Nh.oninput=="function"),iu=lu):iu=!1,tv=iu&&(!document.documentMode||9<document.documentMode));var iu,lu,Nh;function iy(){Cs&&(Cs.detachEvent("onpropertychange",nv),js=Cs=null)}function nv(e){if(e.propertyName==="value"&&yd(js)){var t=[];ev(t,js,e,cb(e)),Z0(i6,t)}}function l6(e,t,n){e==="focusin"?(iy(),Cs=t,js=n,Cs.attachEvent("onpropertychange",nv)):e==="focusout"&&iy()}function s6(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return yd(js)}function c6(e,t){if(e==="click")return yd(t)}function u6(e,t){if(e==="input"||e==="change")return yd(t)}function d6(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zn=typeof Object.is=="function"?Object.is:d6;function Gs(e,t){if(Zn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var r=n[a];if(!tf.call(t,r)||!Zn(e[r],t[r]))return!1}return!0}function lf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ly(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sy(e,t){var n=ly(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ly(n)}}function av(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?av(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lf(e.document)}return t}function hb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var p6=Er&&"documentMode"in document&&11>=document.documentMode,rl=null,sf=null,Es=null,cf=!1;function cy(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;cf||rl==null||rl!==lf(a)||(a=rl,"selectionStart"in a&&hb(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Es&&Gs(Es,a)||(Es=a,a=pd(sf,"onSelect"),0<a.length&&(t=new gd("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=rl)))}function Ko(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ol={animationend:Ko("Animation","AnimationEnd"),animationiteration:Ko("Animation","AnimationIteration"),animationstart:Ko("Animation","AnimationStart"),transitionrun:Ko("Transition","TransitionRun"),transitionstart:Ko("Transition","TransitionStart"),transitioncancel:Ko("Transition","TransitionCancel"),transitionend:Ko("Transition","TransitionEnd")},Th={},ov={};Er&&(ov=document.createElement("div").style,"AnimationEvent"in window||(delete ol.animationend.animation,delete ol.animationiteration.animation,delete ol.animationstart.animation),"TransitionEvent"in window||delete ol.transitionend.transition);function bi(e){if(Th[e])return Th[e];if(!ol[e])return e;var t=ol[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ov)return Th[e]=t[n];return e}var iv=bi("animationend"),lv=bi("animationiteration"),sv=bi("animationstart"),h6=bi("transitionrun"),f6=bi("transitionstart"),b6=bi("transitioncancel"),cv=bi("transitionend"),uv=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function La(e,t){uv.set(e,t),fi(t,[e])}var m6=0;function Mr(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Da.identifierPrefix;var n=m6++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function uy(e){if(e==null||typeof e=="string")return e;var t=null,n=vl;if(n!==null)for(var a=0;a<n.length;a++){var r=e[n[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Dr(e,t){return e=uy(e),t=uy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Xu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},aa=[],il=0,fb=0;function vd(){for(var e=il,t=fb=il=0;t<e;){var n=aa[t];aa[t++]=null;var a=aa[t];aa[t++]=null;var r=aa[t];aa[t++]=null;var o=aa[t];if(aa[t++]=null,a!==null&&r!==null){var i=a.pending;i===null?r.next=r:(r.next=i.next,i.next=r),a.pending=r}o!==0&&dv(n,r,o)}}function wd(e,t,n,a){aa[il++]=e,aa[il++]=t,aa[il++]=n,aa[il++]=a,fb|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function bb(e,t,n,a){return wd(e,t,n,a),Vu(e)}function mi(e,t){return wd(e,null,null,t),Vu(e)}function dv(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var r=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&t!==null&&(r=31-Kn(n),e=o.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=n|536870912),o):null}function Vu(e){if(50<$s)throw $s=0,_u=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ll={};function g6(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mn(e,t,n,a){return new g6(e,t,n,a)}function mb(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ar(e,t){var n=e.alternate;return n===null?(n=Mn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pv(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Tu(e,t,n,a,r,o){var i=0;if(a=e,typeof a=="function")mb(a)&&(i=1);else if(typeof a=="string")i=Y3(e,n,nr.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Qh:return e=Mn(31,n,t,r),e.elementType=Qh,e.lanes=o,e;case el:return ti(n.children,r,o,t);case M0:i=8,r|=24;break;case Kh:return e=Mn(12,n,t,r|2),e.elementType=Kh,e.lanes=o,e;case Fh:return e=Mn(13,n,t,r),e.elementType=Fh,e.lanes=o,e;case Zh:return e=Mn(19,n,t,r),e.elementType=Zh,e.lanes=o,e;case rC:case Wh:return e=r|32,e=Mn(30,n,t,e),e.elementType=Wh,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Pa:i=10;break e;case R0:i=9;break e;case ab:i=11;break e;case rb:i=14;break e;case to:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=Mn(i,n,t,r),t.elementType=e,t.type=a,t.lanes=o,t}function ti(e,t,n,a){return e=Mn(7,e,a,t),e.lanes=n,e}function Ah(e,t,n){return e=Mn(6,e,null,t),e.lanes=n,e}function hv(e){var t=Mn(18,null,null,0);return t.stateNode=e,t}function Ch(e,t,n){return t=Mn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var dy=new WeakMap;function la(e,t){if(typeof e=="object"&&e!==null){var n=dy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Yx(t)},dy.set(e,t),t)}return{value:e,source:t,stack:Yx(t)}}var sl=[],cl=0,Ku=null,Ys=0,ra=[],oa=0,wo=null,er=1,tr="";function Nr(e,t){sl[cl++]=Ys,sl[cl++]=Ku,Ku=e,Ys=t}function fv(e,t,n){ra[oa++]=er,ra[oa++]=tr,ra[oa++]=wo,wo=e;var a=er;e=tr;var r=32-Kn(a)-1;a&=~(1<<r),n+=1;var o=32-Kn(t)+r;if(30<o){var i=r-r%5;o=(a&(1<<i)-1).toString(32),a>>=i,r-=i,er=1<<32-Kn(t)+r|n<<r|a,tr=o+e}else er=1<<o|n<<r|a,tr=e}function kd(e){e.return!==null&&(Nr(e,1),fv(e,1,0))}function gb(e){for(;e===Ku;)Ku=sl[--cl],sl[cl]=null,Ys=sl[--cl],sl[cl]=null;for(;e===wo;)wo=ra[--oa],ra[oa]=null,tr=ra[--oa],ra[oa]=null,er=ra[--oa],ra[oa]=null}function bv(e,t){ra[oa++]=er,ra[oa++]=tr,ra[oa++]=wo,er=t.id,tr=t.overflow,wo=e}var At=null,Ue=null,re=!1,po=null,sa=!1,df=Error(z(519));function ko(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qs(la(t,e)),df}function py(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Dt]=e,t[On]=a,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Fs.length;n++)le(Fs[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),X0(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),K0(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||W1(t.textContent,n)?(a.popover!=null&&(le("beforetoggle",t),le("toggle",t)),a.onScroll!=null&&le("scroll",t),a.onScrollEnd!=null&&le("scrollend",t),a.onClick!=null&&(t.onclick=Ja),t=!0):t=!1,t||ko(e,!0)}function Fu(e){for(At=e.return;At;)switch(At.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:At=At.return}}function Fi(e){if(e!==At)return!1;if(!re)return Fu(e),re=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Zf(e.type,e.memoizedProps)),n=!n),n&&Ue&&ko(e),Fu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ue=s0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ue=s0(e)}else t===27?(t=Ue,Co(e.type)?(e=Jf,Jf=null,Ue=e):Ue=t):Ue=At?ca(e.stateNode.nextSibling):null;return!0}function oi(){Ue=At=null,re=!1}function Eh(){var e=po;return e!==null&&(Cn===null?Cn=e:Cn.push.apply(Cn,e),po=null),e}function qs(e){po===null?po=[e]:po.push(e)}var pf=or(null),gi=null,Tr=null;function io(e,t,n){Ie(pf,t._currentValue),t._currentValue=n}function Cr(e){e._currentValue=pf.current,Ht(pf)}function Au(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function hf(e,t,n,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var i=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Au(o.return,n,e),a||(i=null);break e}o=l.next}}else if(r.tag===18){if(i=r.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Au(i,n,e),i=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Au(r.return,n,e),i=r.child,i=i!==null?i.sibling:null):i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function ii(e,t,n,a){e=null;for(var r=t,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var i=r.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var l=r.type;Zn(r.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(r===Iu.current){if(i=r.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Bl):e=[Bl])}r=r.return}return e!==null&&hf(t,e,n,a),t.flags|=262144,e!==null}function Zu(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function li(e){gi=e,Tr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Lt(e){return mv(gi,e)}function su(e,t){return gi===null&&li(e),mv(e,t)}function mv(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Tr===null){if(e===null)throw Error(z(308));Tr=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Tr=Tr.next=t;return n}var x6=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},y6=yt.unstable_scheduleCallback,v6=yt.unstable_NormalPriority,ct={$$typeof:Pa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xb(){return{controller:new x6,data:new Map,refCount:0}}function lc(e){e.refCount--,e.refCount===0&&y6(v6,function(){e.controller.abort()})}function hy(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Ns=null;function w6(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ms=null,ff=0,si=0,fl=null;function k6(e,t){if(Ms===null){var n=Ms=[];ff=0,si=Vb(),fl={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ff++,t.then(fy,fy),t}function fy(){if(--ff===0&&(Ns=null,Ms!==null)){fl!==null&&(fl.status="fulfilled");var e=Ms;Ms=null,si=0,fl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function S6(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),a}var by=W.S;W.S=function(e,t){if(_1=Xn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&k6(e,t),Ns!==null)for(var n=El;n!==null;)hy(n,Ns),n=n.next;if(n=e.types,n!==null){for(var a=El;a!==null;)hy(a,n),a=a.next;if(si!==0){a=Ns,a===null&&(a=Ns=[]);for(var r=0;r<n.length;r++){var o=n[r];a.indexOf(o)===-1&&a.push(o)}}}by!==null&&by(e,t)};var ni=or(null);function yb(){var e=ni.current;return e!==null?e:ze.pooledCache}function Cu(e,t){t===null?Ie(ni,ni.current):Ie(ni,t.pool)}function gv(){var e=yb();return e===null?null:{parent:ct._currentValue,pool:e}}var Ll=Error(z(460)),vb=Error(z(474)),Sd=Error(z(542)),Qu={then:function(){}};function my(e){return e=e.status,e==="fulfilled"||e==="rejected"}function xv(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ja,Ja),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xy(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Ja,Ja);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xy(e),e}throw ai=t,Ll}}function Qo(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ai=n,Ll):n}}var ai=null;function gy(){if(ai===null)throw Error(z(459));var e=ai;return ai=null,e}function xy(e){if(e===Ll||e===Sd)throw Error(z(483))}var bl=null,Xs=0;function cu(e){var t=Xs;return Xs+=1,bl===null&&(bl=[]),xv(bl,e,t)}function Pr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function uu(e,t){throw t.$$typeof===aC?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function yv(e){function t(b,m){if(e){var g=b.deletions;g===null?(b.deletions=[m],b.flags|=16):g.push(m)}}function n(b,m){if(!e)return null;for(;m!==null;)t(b,m),m=m.sibling;return null}function a(b){for(var m=new Map;b!==null;)b.key===null?m.set(b.index,b):m.set(b.key,b),b=b.sibling;return m}function r(b,m){return b=Ar(b,m),b.index=0,b.sibling=null,b}function o(b,m,g){return b.index=g,e?(g=b.alternate,g!==null?(g=g.index,g<m?(b.flags|=2,m):g):(b.flags|=134217730,m)):(b.flags|=1048576,m)}function i(b){return e&&b.alternate===null&&(b.flags|=134217730),b}function l(b,m,g,y){return m===null||m.tag!==6?(m=Ah(g,b.mode,y),m.return=b,m):(m=r(m,g),m.return=b,m)}function s(b,m,g,y){var w=g.type;return w===el?(b=u(b,m,g.props.children,y,g.key),Pr(b,g),b):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===to&&Qo(w)===m.type)?(m=r(m,g.props),Pr(m,g),m.return=b,m):(m=Tu(g.type,g.key,g.props,null,b.mode,y),Pr(m,g),m.return=b,m)}function c(b,m,g,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=Ch(g,b.mode,y),m.return=b,m):(m=r(m,g.children||[]),m.return=b,m)}function u(b,m,g,y,w){return m===null||m.tag!==7?(m=ti(g,b.mode,y,w),m.return=b,m):(m=r(m,g),m.return=b,m)}function p(b,m,g){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Ah(""+m,b.mode,g),m.return=b,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case eu:return g=Tu(m.type,m.key,m.props,null,b.mode,g),Pr(g,m),g.return=b,g;case ws:return m=Ch(m,b.mode,g),m.return=b,m;case to:return m=Qo(m),p(b,m,g)}if(ks(m)||bs(m))return m=ti(m,b.mode,g,null),m.return=b,m;if(typeof m.then=="function")return p(b,cu(m),g);if(m.$$typeof===Pa)return p(b,su(b,m),g);uu(b,m)}return null}function d(b,m,g,y){var w=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return w!==null?null:l(b,m,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case eu:return g.key===w?s(b,m,g,y):null;case ws:return g.key===w?c(b,m,g,y):null;case to:return g=Qo(g),d(b,m,g,y)}if(ks(g)||bs(g))return w!==null?null:u(b,m,g,y,null);if(typeof g.then=="function")return d(b,m,cu(g),y);if(g.$$typeof===Pa)return d(b,m,su(b,g),y);uu(b,g)}return null}function h(b,m,g,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return b=b.get(g)||null,l(m,b,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case eu:return b=b.get(y.key===null?g:y.key)||null,s(m,b,y,w);case ws:return b=b.get(y.key===null?g:y.key)||null,c(m,b,y,w);case to:return y=Qo(y),h(b,m,g,y,w)}if(ks(y)||bs(y))return b=b.get(g)||null,u(m,b,y,w,null);if(typeof y.then=="function")return h(b,m,g,cu(y),w);if(y.$$typeof===Pa)return h(b,m,g,su(m,y),w);uu(m,y)}return null}function f(b,m,g,y){for(var w=null,k=null,N=m,B=m=0,O=null;N!==null&&B<g.length;B++){N.index>B?(O=N,N=null):O=N.sibling;var E=d(b,N,g[B],y);if(E===null){N===null&&(N=O);break}e&&N&&E.alternate===null&&t(b,N),m=o(E,m,B),k===null?w=E:k.sibling=E,k=E,N=O}if(B===g.length)return n(b,N),re&&Nr(b,B),w;if(N===null){for(;B<g.length;B++)N=p(b,g[B],y),N!==null&&(m=o(N,m,B),k===null?w=N:k.sibling=N,k=N);return re&&Nr(b,B),w}for(N=a(N);B<g.length;B++)O=h(N,b,B,g[B],y),O!==null&&(e&&(E=O.alternate,E!==null&&N.delete(E.key===null?B:E.key)),m=o(O,m,B),k===null?w=O:k.sibling=O,k=O);return e&&N.forEach(function($){return t(b,$)}),re&&Nr(b,B),w}function x(b,m,g,y){if(g==null)throw Error(z(151));for(var w=null,k=null,N=m,B=m=0,O=null,E=g.next();N!==null&&!E.done;B++,E=g.next()){N.index>B?(O=N,N=null):O=N.sibling;var $=d(b,N,E.value,y);if($===null){N===null&&(N=O);break}e&&N&&$.alternate===null&&t(b,N),m=o($,m,B),k===null?w=$:k.sibling=$,k=$,N=O}if(E.done)return n(b,N),re&&Nr(b,B),w;if(N===null){for(;!E.done;B++,E=g.next())E=p(b,E.value,y),E!==null&&(m=o(E,m,B),k===null?w=E:k.sibling=E,k=E);return re&&Nr(b,B),w}for(N=a(N);!E.done;B++,E=g.next())E=h(N,b,B,E.value,y),E!==null&&(e&&(O=E.alternate,O!==null&&N.delete(O.key===null?B:O.key)),m=o(E,m,B),k===null?w=E:k.sibling=E,k=E);return e&&N.forEach(function(H){return t(b,H)}),re&&Nr(b,B),w}function v(b,m,g,y){if(typeof g=="object"&&g!==null&&g.type===el&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case eu:e:{for(var w=g.key;m!==null;){if(m.key===w){if(w=g.type,w===el){if(m.tag===7){n(b,m.sibling),y=r(m,g.props.children),Pr(y,g),y.return=b,b=y;break e}}else if(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===to&&Qo(w)===m.type){n(b,m.sibling),y=r(m,g.props),Pr(y,g),y.return=b,b=y;break e}n(b,m);break}else t(b,m);m=m.sibling}g.type===el?(y=ti(g.props.children,b.mode,y,g.key),Pr(y,g),y.return=b,b=y):(y=Tu(g.type,g.key,g.props,null,b.mode,y),Pr(y,g),y.return=b,b=y)}return i(b);case ws:e:{for(w=g.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){n(b,m.sibling),y=r(m,g.children||[]),y.return=b,b=y;break e}else{n(b,m);break}else t(b,m);m=m.sibling}y=Ch(g,b.mode,y),y.return=b,b=y}return i(b);case to:return g=Qo(g),v(b,m,g,y)}if(ks(g))return f(b,m,g,y);if(bs(g)){if(w=bs(g),typeof w!="function")throw Error(z(150));return g=w.call(g),x(b,m,g,y)}if(typeof g.then=="function")return v(b,m,cu(g),y);if(g.$$typeof===Pa)return v(b,m,su(b,g),y);uu(b,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,m!==null&&m.tag===6?(n(b,m.sibling),y=r(m,g),y.return=b,b=y):(n(b,m),y=Ah(g,b.mode,y),y.return=b,b=y),i(b)):n(b,m)}return function(b,m,g,y){try{Xs=0;var w=v(b,m,g,y);return bl=null,w}catch(N){if(N===Ll||N===Sd)throw N;var k=Mn(29,N,null,b.mode);return k.lanes=y,k.return=b,k}}}var ci=yv(!0),vv=yv(!1),no=!1;function wb(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ho(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function fo(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ye&2)!==0){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=Vu(e),dv(e,null,n),t}return wd(e,a,t,n),Vu(e)}function Rs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,H0(e,n)}}function Mh(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?r=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?r=o=t:o=o.next=t}else r=o=t;n={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var mf=!1;function Bs(){if(mf){var e=fl;if(e!==null)throw e}}function Os(e,t,n,a){mf=!1;var r=e.updateQueue;no=!1;var o=r.firstBaseUpdate,i=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==i&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(o!==null){var p=r.baseState;i=0,u=c=s=null,l=o;do{var d=l.lane&-536870913,h=d!==l.lane;if(h?(de&d)===d:(a&d)===d){d!==0&&d===si&&(mf=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var f=e,x=l;d=t;var v=n;switch(x.tag){case 1:if(f=x.payload,typeof f=="function"){p=f.call(v,p,d);break e}p=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=x.payload,d=typeof f=="function"?f.call(v,p,d):f,d==null)break e;p=_e({},p,d);break e;case 2:no=!0}}d=l.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=r.callbacks,h===null?r.callbacks=[d]:h.push(d))}else h={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=h,s=p):u=u.next=h,i|=d;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;h=l,l=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);u===null&&(s=p),r.baseState=s,r.firstBaseUpdate=c,r.lastBaseUpdate=u,o===null&&(r.shared.lanes=0),To|=i,e.lanes=i,e.memoizedState=p}}function wv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function kv(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wv(n[e],t)}var So=or(null),Wu=or(0);function yy(e,t){e=zr,Ie(Wu,e),Ie(So,t),zr=e|t.baseLanes}function gf(){Ie(Wu,zr),Ie(So,So.current)}function kb(){zr=Wu.current,Ht(So),Ht(Wu)}var It=or(null),Pt=null;function bo(e){var t=e.alternate;Ie($t,$t.current&1),Ie(It,e),Pt===null&&(t===null||So.current!==null||t.memoizedState!==null)&&(Pt=e)}function xf(e){Ie($t,$t.current),Ie(It,e),Pt===null&&(Pt=e)}function Sv(e){e.tag===22?(Ie($t,$t.current),Ie(It,e),Pt===null&&(Pt=e)):mo()}function mo(){Ie($t,$t.current),Ie(It,It.current)}function Gn(e){Ht(It),Pt===e&&(Pt=null),Ht($t)}var $t=or(0);function Vs(e,t){Ie(It,It.current),Ie($t,t)}function Sb(e){Ht($t),Ht(It),Pt===e&&(Pt=null)}function Pu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Pf(n)||Qb(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rr=0,ae=null,Re=null,st=null,Ju=!1,ml=!1,ui=!1,ed=0,Ks=0,gl=null,N6=0;function Pe(){throw Error(z(321))}function Nb(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zn(e[n],t[n]))return!1;return!0}function Tb(e,t,n,a,r,o){return Rr=o,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,W.H=e===null||e.memoizedState===null?e1:t1,ui=!1,o=n(a,r),ui=!1,ml&&(o=Tv(t,n,a,r)),Nv(e),o}function Nv(e){W.H=td;var t=Re!==null&&Re.next!==null;if(Rr=0,st=Re=ae=null,Ju=!1,Ks=0,gl=null,t)throw Error(z(300));e===null||ut||(e=e.dependencies,e!==null&&Zu(e)&&(ut=!0))}function Tv(e,t,n,a){ae=e;var r=0;do{if(ml&&(gl=null),Ks=0,ml=!1,25<=r)throw Error(z(301));if(r+=1,st=Re=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}W.H=O6,o=t(n,a)}while(ml);return o}function T6(){var e=W.H,t=e.useState()[0];return t=typeof t.then=="function"?sc(t):t,e=e.useState()[0],(Re!==null?Re.memoizedState:null)!==e&&(ae.flags|=1024),t}function Ab(){var e=ed!==0;return ed=0,e}function Cb(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Eb(e){if(Ju){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ju=!1}Rr=0,st=Re=ae=null,ml=!1,Ks=ed=0,gl=null}function bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?ae.memoizedState=st=e:st=st.next=e,st}function ot(){if(Re===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var t=st===null?ae.memoizedState:st.next;if(t!==null)st=t,Re=e;else{if(e===null)throw ae.alternate===null?Error(z(467)):Error(z(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},st===null?ae.memoizedState=st=e:st=st.next=e}return st}function Nd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function sc(e){var t=Ks;return Ks+=1,gl===null&&(gl=[]),e=xv(gl,e,t),t=ae,(st===null?t.memoizedState:st.next)===null&&(t=t.alternate,W.H=t===null||t.memoizedState===null?e1:t1),e}function Td(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return sc(e);if(e.$$typeof===iC)return;if(e.$$typeof===Pa)return Lt(e)}throw Error(z(438,String(e)))}function Mb(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ae.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Nd(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=oC;return t.index++,n}function Br(e,t){return typeof t=="function"?t(e):t}function Eu(e){var t=ot();return Rb(t,Re,e)}function Rb(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var r=e.baseQueue,o=a.pending;if(o!==null){if(r!==null){var i=r.next;r.next=o.next,o.next=i}t.baseQueue=r=o,a.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{t=r.next;var l=i=null,s=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(de&p)===p:(Rr&p)===p){var d=c.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===si&&(u=!0);else if((Rr&d)===d){c=c.next,d===si&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=p,i=o):s=s.next=p,ae.lanes|=d,To|=d;p=c.action,ui&&n(o,p),o=c.hasEagerState?c.eagerState:n(o,p)}else d={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,ae.lanes|=p,To|=p;c=c.next}while(c!==null&&c!==t);if(s===null?i=o:s.next=l,!Zn(o,e.memoizedState)&&(ut=!0,u&&(n=fl,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Rh(e){var t=ot(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,r=n.pending,o=t.memoizedState;if(r!==null){n.pending=null;var i=r=r.next;do o=e(o,i.action),i=i.next;while(i!==r);Zn(o,t.memoizedState)||(ut=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Av(e,t,n){var a=ae,r=ot(),o=re;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Zn((Re||r).memoizedState,n);if(i&&(r.memoizedState=n,ut=!0),r=r.queue,Bb(Mv.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||i||st!==null&&(st.memoizedState.tag&1)!==0,Nl(e?9:8,{destroy:void 0},Ev.bind(null,a,r,n,t),null),e){if(a.flags|=2048,ze===null)throw Error(z(349));o||(Rr&127)!==0||Cv(a,t,n)}return n}function Cv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=Nd(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ev(e,t,n,a){t.value=n,t.getSnapshot=a,Rv(t)&&Bv(e)}function Mv(e,t,n){return n(function(){Rv(t)&&Bv(e)})}function Rv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zn(e,n)}catch{return!0}}function Bv(e){var t=mi(e,2);t!==null&&Rn(t,e,2)}function yf(e){var t=bn();if(typeof e=="function"){var n=e;if(e=n(),ui){ro(!0);try{n()}finally{ro(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Br,lastRenderedState:e},t}function Ov(e,t,n,a){return e.baseState=n,Rb(e,Re,typeof a=="function"?a:Br)}function A6(e,t,n,a,r){if(Cd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};W.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,zv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function zv(e,t){var n=t.action,a=t.payload,r=e.state;if(t.isTransition){var o=W.T,i={};i.types=o!==null?o.types:null,W.T=i;try{var l=n(r,a),s=W.S;s!==null&&s(i,l),vy(e,t,l)}catch(c){vf(e,t,c)}finally{o!==null&&i.types!==null&&(o.types=i.types),W.T=o}}else try{o=n(r,a),vy(e,t,o)}catch(c){vf(e,t,c)}}function vy(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){wy(e,t,a)},function(a){return vf(e,t,a)}):wy(e,t,n)}function wy(e,t,n){t.status="fulfilled",t.value=n,_v(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,zv(e,n)))}function vf(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,_v(t),t=t.next;while(t!==a)}e.action=null}function _v(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Dv(e,t){return t}function ky(e,t){if(re){var n=ze.formState;if(n!==null){e:{var a=ae;if(re){if(Ue){t:{for(var r=Ue,o=sa;r.nodeType!==8;){if(!o){r=null;break t}if(r=ca(r.nextSibling),r===null){r=null;break t}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){Ue=ca(r.nextSibling),a=r.data==="F!";break e}}ko(a)}a=!1}a&&(t=n[0])}}return n=bn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dv,lastRenderedState:t},n.queue=a,n=Wv.bind(null,ae,a),a.dispatch=n,a=yf(!1),o=Db.bind(null,ae,!1,a.queue),a=bn(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,n=A6.bind(null,ae,r,o,n),r.dispatch=n,a.memoizedState=e,[t,n,!1]}function Sy(e){var t=ot();return Lv(t,Re,e)}function Lv(e,t,n){if(t=Rb(e,t,Dv)[0],e=Eu(Br)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=sc(t)}catch(i){throw i===Ll?Sd:i}else a=t;t=ot();var r=t.queue,o=r.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,Nl(9,{destroy:void 0},C6.bind(null,r,n),null)),[a,o,e]}function C6(e,t){e.action=t}function Ny(e){var t=ot(),n=Re;if(n!==null)return Lv(t,n,e);ot(),t=t.memoizedState,n=ot();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Nl(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ae.updateQueue,t===null&&(t=Nd(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Hv(){return ot().memoizedState}function Mu(e,t,n,a){var r=bn();ae.flags|=e,r.memoizedState=Nl(1|t,{destroy:void 0},n,a===void 0?null:a)}function Ad(e,t,n,a){var r=ot();a=a===void 0?null:a;var o=r.memoizedState.inst;Re!==null&&a!==null&&Nb(a,Re.memoizedState.deps)?r.memoizedState=Nl(t,o,n,a):(ae.flags|=e,r.memoizedState=Nl(1|t,o,n,a))}function Ty(e,t){Mu(8390656,8,e,t)}function Bb(e,t){Ad(2048,8,e,t)}function E6(e){ae.flags|=4;var t=ae.updateQueue;if(t===null)t=Nd(),ae.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function $v(e){var t=ot().memoizedState;return E6({ref:t,nextImpl:e}),function(){if((ye&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Uv(e,t){return Ad(4,2,e,t)}function Iv(e,t){return Ad(4,4,e,t)}function jv(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gv(e,t,n){n=n!=null?n.concat([e]):null,Ad(4,4,jv.bind(null,t,e),n)}function Ob(){}function Yv(e,t){var n=ot();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Nb(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function qv(e,t){var n=ot();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Nb(t,a[1]))return a[0];if(a=e(),ui){ro(!0);try{e()}finally{ro(!1)}}return n.memoizedState=[a,t],a}function zb(e,t,n){return n===void 0||(Rr&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=L1(),ae.lanes|=e,To|=e,n)}function Xv(e,t,n,a){return Zn(n,t)?n:So.current!==null?(e=zb(e,n,a),Zn(e,t)||(ut=!0),e):(Rr&106)===0||(Rr&1073741824)!==0&&(de&261930)===0?(ut=!0,e.memoizedState=n):(e=L1(),ae.lanes|=e,To|=e,t)}function Vv(e,t,n,a,r){var o=ve.p;ve.p=o!==0&&8>o?o:8;var i=W.T,l={};l.types=i!==null?i.types:null,W.T=l,Db(e,!1,t,n);try{var s=r(),c=W.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=S6(s,a);zs(e,t,u,Fn(e))}else zs(e,t,a,Fn(e))}catch(p){zs(e,t,{then:function(){},status:"rejected",reason:p},Fn())}finally{ve.p=o,i!==null&&l.types!==null&&(i.types=l.types),W.T=i}}function M6(){}function wf(e,t,n,a){if(e.tag!==5)throw Error(z(476));var r=Kv(e).queue;Vv(e,r,t,ei,n===null?M6:function(){return Fv(e),n(a)})}function Kv(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ei,baseState:ei,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Br,lastRenderedState:ei},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Br,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Fv(e){var t=Kv(e);t.next===null&&(t=e.alternate.memoizedState),zs(e,t.next.queue,{},Fn())}function _b(){return Lt(Bl)}function Zv(){return ot().memoizedState}function Qv(){return ot().memoizedState}function R6(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Fn();e=ho(n);var a=fo(t,e,n);a!==null&&(Rn(a,t,n),Rs(a,t,n)),t={cache:xb()},e.payload=t;return}t=t.return}}function B6(e,t,n){var a=Fn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Cd(e)?Pv(t,n):(n=bb(e,t,n,a),n!==null&&(Rn(n,e,a),Jv(n,t,a)))}function Wv(e,t,n){var a=Fn();zs(e,t,n,a)}function zs(e,t,n,a){var r={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Cd(e))Pv(t,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(r.hasEagerState=!0,r.eagerState=l,Zn(l,i))return wd(e,t,r,0),ze===null&&vd(),!1}catch{}if(n=bb(e,t,r,a),n!==null)return Rn(n,e,a),Jv(n,t,a),!0}return!1}function Db(e,t,n,a){if(a={lane:2,revertLane:Vb(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cd(e)){if(t)throw Error(z(479))}else t=bb(e,n,a,2),t!==null&&Rn(t,e,2)}function Cd(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Pv(e,t){ml=Ju=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Jv(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,H0(e,n)}}var td={readContext:Lt,use:Td,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useLayoutEffect:Pe,useInsertionEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useSyncExternalStore:Pe,useId:Pe,useHostTransitionStatus:Pe,useFormState:Pe,useActionState:Pe,useOptimistic:Pe,useMemoCache:Pe,useCacheRefresh:Pe,useEffectEvent:Pe},e1={readContext:Lt,use:Td,useCallback:function(e,t){return bn().memoizedState=[e,t===void 0?null:t],e},useContext:Lt,useEffect:Ty,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Mu(4194308,4,jv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Mu(4194308,4,e,t)},useInsertionEffect:function(e,t){Mu(4,2,e,t)},useMemo:function(e,t){var n=bn();t=t===void 0?null:t;var a=e();if(ui){ro(!0);try{e()}finally{ro(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=bn();if(n!==void 0){var r=n(t);if(ui){ro(!0);try{n(t)}finally{ro(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=B6.bind(null,ae,e),[a.memoizedState,e]},useRef:function(e){var t=bn();return e={current:e},t.memoizedState=e},useState:function(e){e=yf(e);var t=e.queue,n=Wv.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ob,useDeferredValue:function(e,t){var n=bn();return zb(n,e,t)},useTransition:function(){var e=yf(!1);return e=Vv.bind(null,ae,e.queue,!0,!1),bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ae,r=bn();if(re){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),ze===null)throw Error(z(349));(de&127)!==0||Cv(a,t,n)}r.memoizedState=n;var o={value:n,getSnapshot:t};return r.queue=o,Ty(Mv.bind(null,a,o,e),[e]),a.flags|=2048,Nl(9,{destroy:void 0},Ev.bind(null,a,o,n,t),null),n},useId:function(){var e=bn(),t=ze.identifierPrefix;if(re){var n=tr,a=er;n=(a&~(1<<32-Kn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ed++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=N6++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:_b,useFormState:ky,useActionState:ky,useOptimistic:function(e){var t=bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Db.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:Mb,useCacheRefresh:function(){return bn().memoizedState=R6.bind(null,ae)},useEffectEvent:function(e){var t=bn(),n={impl:e};return t.memoizedState=n,function(){if((ye&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},t1={readContext:Lt,use:Td,useCallback:Yv,useContext:Lt,useEffect:Bb,useImperativeHandle:Gv,useInsertionEffect:Uv,useLayoutEffect:Iv,useMemo:qv,useReducer:Eu,useRef:Hv,useState:function(){return Eu(Br)},useDebugValue:Ob,useDeferredValue:function(e,t){var n=ot();return Xv(n,Re.memoizedState,e,t)},useTransition:function(){var e=Eu(Br)[0],t=ot().memoizedState;return[typeof e=="boolean"?e:sc(e),t]},useSyncExternalStore:Av,useId:Zv,useHostTransitionStatus:_b,useFormState:Sy,useActionState:Sy,useOptimistic:function(e,t){var n=ot();return Ov(n,Re,e,t)},useMemoCache:Mb,useCacheRefresh:Qv,useEffectEvent:$v},O6={readContext:Lt,use:Td,useCallback:Yv,useContext:Lt,useEffect:Bb,useImperativeHandle:Gv,useInsertionEffect:Uv,useLayoutEffect:Iv,useMemo:qv,useReducer:Rh,useRef:Hv,useState:function(){return Rh(Br)},useDebugValue:Ob,useDeferredValue:function(e,t){var n=ot();return Re===null?zb(n,e,t):Xv(n,Re.memoizedState,e,t)},useTransition:function(){var e=Rh(Br)[0],t=ot().memoizedState;return[typeof e=="boolean"?e:sc(e),t]},useSyncExternalStore:Av,useId:Zv,useHostTransitionStatus:_b,useFormState:Ny,useActionState:Ny,useOptimistic:function(e,t){var n=ot();return Re!==null?Ov(n,Re,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Mb,useCacheRefresh:Qv,useEffectEvent:$v};function Bh(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kf={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Fn(),r=ho(a);r.payload=t,n!=null&&(r.callback=n),t=fo(e,r,a),t!==null&&(Rn(t,e,a),Rs(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Fn(),r=ho(a);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=fo(e,r,a),t!==null&&(Rn(t,e,a),Rs(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Fn(),a=ho(n);a.tag=2,t!=null&&(a.callback=t),t=fo(e,a,n),t!==null&&(Rn(t,e,n),Rs(t,e,n))}};function Ay(e,t,n,a,r,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!Gs(n,a)||!Gs(r,o):!0}function Cy(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&kf.enqueueReplaceState(t,t.state,null)}function di(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=_e({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function n1(e){Xu(e)}function a1(e){console.error(e)}function r1(e){Xu(e)}function nd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Ey(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Sf(e,t,n){return n=ho(n),n.tag=3,n.payload={element:null},n.callback=function(){nd(e,t)},n}function o1(e){return e=ho(e),e.tag=3,e}function i1(e,t,n,a){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var o=a.value;e.payload=function(){return r(o)},e.callback=function(){Ey(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Ey(t,n,a),typeof r!="function"&&(go===null?go=new Set([this]):go.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function z6(e,t,n,a,r){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ii(t,n,r,!0),n=It.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Pt===null?ud():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=r,a===Qu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),$h(e,a,r)),!1;case 22:return n.flags|=65536,a===Qu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),$h(e,a,r)),!1}throw Error(z(435,n.tag))}return $h(e,a,r),ud(),!1}if(re)return t=It.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==df&&(e=Error(z(422),{cause:a}),qs(la(e,n)))):(a!==df&&(t=Error(z(423),{cause:a}),qs(la(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=la(a,n),r=Sf(e.stateNode,a,r),Mh(e,r),Je!==4&&(Je=2)),!1;var o=Error(z(520),{cause:a});if(o=la(o,n),Hs===null?Hs=[o]:Hs.push(o),Je!==4&&(Je=2),t===null)return!0;a=la(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=Sf(n.stateNode,a,e),Mh(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(go===null||!go.has(o))))return n.flags|=65536,r&=-r,n.lanes|=r,r=o1(r),i1(r,e,n,a),Mh(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Lb=Error(z(461)),ut=!1;function gt(e,t,n,a){t.child=e===null?vv(t,null,n,a):ci(t,e.child,n,a)}function My(e,t,n,a,r){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var l in a)l!=="ref"&&(i[l]=a[l])}else i=a;return li(t),a=Tb(e,t,n,i,o,r),l=Ab(),e!==null&&!ut?(Cb(e,t,r),Or(e,t,r)):(re&&l&&kd(t),t.flags|=1,gt(e,t,a,r),t.child)}function Ry(e,t,n,a,r){if(e===null){var o=n.type;return typeof o=="function"&&!mb(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,l1(e,t,o,a,r)):(e=Tu(n.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!$b(e,r)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Gs,n(i,a)&&e.ref===t.ref)return Or(e,t,r)}return t.flags|=1,e=Ar(o,a),e.ref=t.ref,e.return=t,t.child=e}function l1(e,t,n,a,r){if(e!==null){var o=e.memoizedProps;if(Gs(o,a)&&e.ref===t.ref)if(ut=!1,t.pendingProps=a=o,$b(e,r))(e.flags&131072)!==0&&(ut=!0);else return t.lanes=e.lanes,Or(e,t,r)}return Nf(e,t,n,a,r)}function s1(e,t,n,a){var r=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~o}else a=0,t.child=null;return By(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cu(t,o!==null?o.cachePool:null),o!==null?yy(t,o):gf(),Sv(t);else return a=t.lanes=536870912,By(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Cu(t,o.cachePool),yy(t,o),mo(),t.memoizedState=null):(e!==null&&Cu(t,null),gf(),mo());return gt(e,t,r,n),t.child}function _s(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function By(e,t,n,a,r){var o=yb();return o=o===null?null:{parent:ct._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Cu(t,null),gf(),Sv(t),e!==null&&ii(e,t,a,!0),t.childLanes=r,null}function Ru(e,t){return t=Ed({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Oy(e,t,n){return ci(t,e.child,null,n),e=Ru(t,t.pendingProps),e.flags|=2,Gn(t),t.memoizedState=null,e}function _6(e,t,n){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(re){if(a.mode==="hidden")return e=Ru(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},_s(null,e);if(xf(t),(e=Ue)?(e=sw(e,sa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wo!==null?{id:er,overflow:tr}:null,retryLane:536870912,hydrationErrors:null},n=hv(e),n.return=t,t.child=n,At=t,Ue=null)):e=null,e===null)throw ko(t);return t.lanes=536870912,null}return Ru(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(xf(t),r)if(t.flags&256)t.flags&=-257,t=Oy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ut||ii(e,t,n,!1),r=(n&e.childLanes)!==0,ut||r){if(So.current===null){if(a=ze,a!==null&&(i=$0(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,mi(e,i),Rn(a,e,i),Lb;ud()}t=Oy(e,t,n)}else e=o.treeContext,Ue=ca(i.nextSibling),At=t,re=!0,po=null,sa=!1,e!==null&&bv(t,e),t=Ru(t,a),t.flags|=134221824;return t}return e=Ar(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Qi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Nf(e,t,n,a,r){return li(t),n=Tb(e,t,n,a,void 0,r),a=Ab(),e!==null&&!ut?(Cb(e,t,r),Or(e,t,r)):(re&&a&&kd(t),t.flags|=1,gt(e,t,n,r),t.child)}function zy(e,t,n,a,r,o){return li(t),t.updateQueue=null,n=Tv(t,a,n,r),Nv(e),a=Ab(),e!==null&&!ut?(Cb(e,t,o),Or(e,t,o)):(re&&a&&kd(t),t.flags|=1,gt(e,t,n,o),t.child)}function _y(e,t,n,a,r){if(li(t),t.stateNode===null){var o=ll,i=n.contextType;typeof i=="object"&&i!==null&&(o=Lt(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=kf,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},wb(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Lt(i):ll,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Bh(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&kf.enqueueReplaceState(o,o.state,null),Os(t,a,o,r),Bs(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=di(n,l);o.props=s;var c=o.context,u=n.contextType;i=ll,typeof u=="object"&&u!==null&&(i=Lt(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||c!==i)&&Cy(t,o,a,i),no=!1;var d=t.memoizedState;o.state=d,Os(t,a,o,r),Bs(),c=t.memoizedState,l||d!==c||no?(typeof p=="function"&&(Bh(t,n,p,a),c=t.memoizedState),(s=no||Ay(t,n,s,a,d,c,i))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),o.props=a,o.state=c,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,bf(e,t),i=t.memoizedProps,u=di(n,i),o.props=u,p=t.pendingProps,d=o.context,c=n.contextType,s=ll,typeof c=="object"&&c!==null&&(s=Lt(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||d!==s)&&Cy(t,o,a,s),no=!1,d=t.memoizedState,o.state=d,Os(t,a,o,r),Bs();var h=t.memoizedState;i!==p||d!==h||no||e!==null&&e.dependencies!==null&&Zu(e.dependencies)?(typeof l=="function"&&(Bh(t,n,l,a),h=t.memoizedState),(u=no||Ay(t,n,u,a,d,h,s)||e!==null&&e.dependencies!==null&&Zu(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,h,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,h,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),o.props=a,o.state=h,o.context=s,a=u):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Qi(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=ci(t,e.child,null,r),t.child=ci(t,null,n,r)):gt(e,t,n,r),t.memoizedState=o.state,e=t.child):e=Or(e,t,r),e}function Dy(e,t,n,a){return oi(),t.flags|=256,gt(e,t,n,a),t.child}var Tf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Af(e){return{baseLanes:e,cachePool:gv()}}function Cf(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=qn),e}function c1(e,t,n){var a=t.pendingProps,r=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:($t.current&2)!==0),i&&(r=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(re){if(r?bo(t):mo(),(e=Ue)?(e=sw(e,sa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wo!==null?{id:er,overflow:tr}:null,retryLane:536870912,hydrationErrors:null},n=hv(e),n.return=t,t.child=n,At=t,Ue=null)):e=null,e===null)throw ko(t);return Qb(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,r?(mo(),r=t.mode,o=Ed({mode:"hidden",children:o},r),a=ti(a,r,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=Af(n),a.childLanes=Cf(e,i,n),t.memoizedState=Tf,_s(null,a)):(bo(t),Hb(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return D6(e,t,o,i,a,s,l,n)}return r?(mo(),r=a.fallback,o=t.mode,l=e.child,s=l.sibling,a=Ar(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=Ar(s,r):(r=ti(r,o,n,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,_s(null,a),a=t.child,r=e.child.memoizedState,r===null?r=Af(n):(o=r.cachePool,o!==null?(l=ct._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=gv(),r={baseLanes:r.baseLanes|n,cachePool:o}),a.memoizedState=r,a.childLanes=Cf(e,i,n),t.memoizedState=Tf,_s(e.child,a)):(bo(t),n=e.child,e=n.sibling,n=Ar(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Hb(e,t){return t=Ed({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ed(e,t){return e=Mn(22,e,null,t),e.lanes=0,e}function du(e,t,n){return ci(t,e.child,null,n),e=Hb(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function D6(e,t,n,a,r,o,i,l){if(n)return t.flags&256?(bo(t),t.flags&=-257,du(e,t,l)):t.memoizedState!==null?(mo(),t.child=e.child,t.flags|=128,null):(mo(),o=r.fallback,i=t.mode,r=Ed({mode:"visible",children:r.children},i),o=ti(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,ci(t,e.child,null,l),r=t.child,r.memoizedState=Af(l),r.childLanes=Cf(e,a,l),t.memoizedState=Tf,_s(null,r));if(bo(t),Qb(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(r=Error(z(419)),r.stack="",r.digest=a,qs({value:r,source:null,stack:null})),du(e,t,l)}if(ut||ii(e,t,l,!1),a=(l&e.childLanes)!==0,ut||a){if(So.current!==null)return du(e,t,l);if(a=ze,a!==null&&(r=$0(a,l),r!==0&&r!==i.retryLane))throw i.retryLane=r,mi(e,r),Rn(a,e,r),Lb;return Pf(o)||ud(),du(e,t,l)}return Pf(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Ue=ca(o.nextSibling),At=t,re=!0,po=null,sa=!1,e!==null&&bv(t,e),t=Hb(t,r.children),t.flags|=134221824,t)}function Ly(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Au(e.return,t,n)}function Hy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Pu(n)===null&&(t=e),e=e.sibling}return t}function pu(e,t,n,a,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:r,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=r,i.treeForkCount=o)}function Oh(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Ef(e,t,n){var a=t.pendingProps,r=a.revealOrder,o=a.tail;a=a.children;var i=$t.current;if(t.flags&128)return Vs(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Vs(t,i),r==="backwards"&&e!==null?(Oh(e),gt(e,t,a,n),Oh(e)):gt(e,t,a,n),a=re?Ys:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ly(e,n,t);else if(e.tag===19)Ly(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=Hy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,Oh(t)),pu(t,!0,r,null,o,a);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Pu(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}pu(t,!0,n,null,o,a);break;case"together":pu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Hy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),pu(t,!1,r,n,o,a)}return t.child}function $y(e,t,n){var a=t.pendingProps;return io(t,t.type,a.value),gt(e,t,a.children,n),t.child}function Or(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),To|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ii(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=Ar(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ar(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function $b(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Zu(e)))}function L6(e,t,n){switch(t.tag){case 3:ju(t,t.stateNode.containerInfo),io(t,ct,e.memoizedState.cache),oi();break;case 27:case 5:ef(t);break;case 4:ju(t,t.stateNode.containerInfo);break;case 10:io(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,xf(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return bo(t),t.flags|=128,null;a=ii(e,t,n,!1);var r=t.child.childLanes;return a||(n&r)!==0?c1(e,t,n):(bo(t),e=Or(e,t,n),e!==null?e.sibling:null)}bo(t);break;case 19:if(t.flags&128)return Ef(e,t,n);if(r=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ii(e,t,n,!1),a=(n&t.childLanes)!==0),r){if(a)return Ef(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Vs(t,$t.current),a)break;return null;case 22:return t.lanes=0,s1(e,t,n,t.pendingProps);case 24:io(t,ct,e.memoizedState.cache)}return Or(e,t,n)}function u1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ut=!0;else{if(!$b(e,n)&&(t.flags&128)===0)return ut=!1,L6(e,t,n);ut=(e.flags&131072)!==0}else ut=!1,re&&(t.flags&1048576)!==0&&fv(t,Ys,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Qo(t.elementType),t.type=e,typeof e=="function")mb(e)?(a=di(e,a),t.tag=1,t=_y(null,t,e,a,n)):(t.tag=0,t=Nf(null,t,e,a,n));else{if(e!=null){var r=e.$$typeof;if(r===ab){t.tag=11,t=My(null,t,e,a,n);break e}else if(r===rb){t.tag=14,t=Ry(null,t,e,a,n);break e}else if(r===Pa){t.tag=10,t.type=e,t=$y(null,t,n);break e}}throw t=Ph(e)||e,Error(z(306,t,""))}}return t;case 0:return Nf(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,r=di(a,t.pendingProps),_y(e,t,a,r,n);case 3:e:{if(ju(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;r=o.element,bf(e,t),Os(t,a,null,n);var i=t.memoizedState;if(a=i.cache,io(t,ct,a),a!==o.cache&&hf(t,[ct],n,!0),Bs(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Dy(e,t,a,n);break e}else if(a!==r){r=la(Error(z(424)),t),qs(r),t=Dy(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=ca(e.firstChild),At=t,re=!0,po=null,sa=!0,n=vv(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(oi(),a===r){t=Or(e,t,n);break e}gt(e,t,a,n)}t=t.child}return t;case 26:return Qi(e,t),e===null?(n=d0(t.type,null,t.pendingProps,null))?t.memoizedState=n:re||(t.stateNode=J1(t.type,t.pendingProps,uo.current,t)):t.memoizedState=d0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ef(t),e===null&&re&&(a=t.stateNode=cw(t.type,t.pendingProps,uo.current),At=t,sa=!0,r=Ue,Co(t.type)?(Jf=r,Ue=ca(a.firstChild)):Ue=r),gt(e,t,t.pendingProps.children,n),Qi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&re&&((r=a=Ue)&&(a=E3(a,t.type,t.pendingProps,sa),a!==null?(t.stateNode=a,At=t,Ue=ca(a.firstChild),sa=!1,r=!0):r=!1),r||ko(t)),ef(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,Zf(r,o)?a=null:i!==null&&Zf(r,i)&&(t.flags|=32),t.memoizedState!==null&&(r=Tb(e,t,T6,null,null,n),Bl._currentValue=r),Qi(e,t),gt(e,t,a,n),t.child;case 6:return e===null&&re&&((e=n=Ue)&&(n=M3(n,t.pendingProps,sa),n!==null?(t.stateNode=n,At=t,Ue=null,e=!0):e=!1),e||ko(t)),null;case 13:return c1(e,t,n);case 4:return ju(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ci(t,null,a,n):gt(e,t,a,n),t.child;case 11:return My(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Qi(e,t),gt(e,t,a,n),t.child;case 8:return gt(e,t,t.pendingProps.children,n),t.child;case 12:return gt(e,t,t.pendingProps.children,n),t.child;case 10:return $y(e,t,n);case 9:return r=t.type._context,a=t.pendingProps.children,li(t),r=Lt(r),a=a(r),t.flags|=1,gt(e,t,a,n),t.child;case 14:return Ry(e,t,t.type,t.pendingProps,n);case 15:return l1(e,t,t.type,t.pendingProps,n);case 19:return Ef(e,t,n);case 31:return _6(e,t,n);case 22:return s1(e,t,n,t.pendingProps);case 24:return li(t),a=Lt(ct),e===null?(r=yb(),r===null&&(r=ze,o=xb(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=n),r=o),t.memoizedState={parent:a,cache:r},wb(t),io(t,ct,r)):((e.lanes&n)!==0&&(bf(e,t),Os(t,null,null,n),Bs()),r=e.memoizedState,o=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),io(t,ct,a)):(a=o.cache,io(t,ct,a),a!==r.cache&&hf(t,[ct],n,!0))),gt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:re&&kd(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Qi(e,t),gt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function Sr(e){e.flags|=4}function zh(e,t,n,a,r){var o;if((o=(e.mode&32)!==0)&&(o=n===null?f0(t,a):f0(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(U1())e.flags|=8192;else throw ai=Qu,vb}else e.flags&=-16777217}function Uy(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!hw(t))if(U1())e.flags|=8192;else throw ai=Qu,vb}function hu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?D0():536870912,e.lanes|=t,Tl|=t)}function gs(e,t){if(!re)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function H6(e,t,n){var a=t.pendingProps;switch(gb(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return $e(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Cr(ct),wl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Fi(t)?Sr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Eh())),$e(t),null;case 26:var r=t.type,o=t.memoizedState;return e===null?(Sr(t),o!==null?($e(t),Uy(t,o)):($e(t),zh(t,r,null,a,n))):o?o!==e.memoizedState?(Sr(t),$e(t),Uy(t,o)):($e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Sr(t),$e(t),zh(t,r,e,a,n)),null;case 27:if(Gu(t),n=uo.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return $e(t),t.subtreeFlags&=-33554433,null}e=nr.current,Fi(t)?py(t,e):(e=cw(r,a,n),t.stateNode=e,Sr(t))}return $e(t),t.subtreeFlags&=-33554433,null;case 5:if(Gu(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return $e(t),t.subtreeFlags&=-33554433,null}if(o=nr.current,Fi(t))py(t,o);else{var i=Qs(uo.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(r,{is:a.is}):i.createElement(r)}}o[Dt]=t,o[On]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(Ut(o,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Sr(t)}}return $e(t),t.subtreeFlags&=-33554433,zh(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Sr(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=uo.current,Fi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,r=At,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||W1(e.nodeValue,n)),e||ko(t,!0)}else e=Qs(e).createTextNode(a),e[Dt]=t,t.stateNode=e}return $e(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Fi(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Dt]=t}else oi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),e=!1}else n=Eh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Gn(t),t):(Gn(t),null);if((t.flags&128)!==0)throw Error(z(558))}return $e(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Fi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(z(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(z(317));r[Dt]=t}else oi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),r=!1}else r=Eh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Gn(t),t):(Gn(t),null)}return Gn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==r&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hu(t,t.updateQueue),$e(t),null);case 4:return wl(),e===null&&Kb(t.stateNode.containerInfo),t.flags|=67108864,$e(t),null;case 10:return Cr(t.type),$e(t),null;case 19:if(Sb(t),a=t.memoizedState,a===null)return $e(t),null;if(r=(t.flags&128)!==0,o=a.rendering,o===null)if(r)gs(a,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Pu(e),o!==null){for(t.flags|=128,gs(a,!1),e=o.updateQueue,t.updateQueue=e,hu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pv(n,e),n=n.sibling;return Vs(t,$t.current&1|2),re&&Nr(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Xn()>sd&&(t.flags|=128,r=!0,gs(a,!1),t.lanes=4194304)}else{if(!r)if(e=Pu(o),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,hu(t,e),gs(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!re)return $e(t),null}else 2*Xn()-a.renderingStartTime>sd&&n!==536870912&&(t.flags|=128,r=!0,gs(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Xn(),e.sibling=null,o=$t.current,o=r?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||re?Vs(t,o):(n=o,Ie(It,t),Ie($t,n),Pt===null&&(Pt=t)),re&&Nr(t,a.treeForkCount),e}return $e(t),null;case 22:case 23:return Gn(t),kb(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),n=t.updateQueue,n!==null&&hu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Ht(ni),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Cr(ct),$e(t),null;case 25:return null;case 30:return t.flags|=33554432,$e(t),null}throw Error(z(156,t.tag))}function $6(e,t){switch(gb(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Cr(ct),wl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Gu(t),null;case 31:if(t.memoizedState!==null){if(Gn(t),t.alternate===null)throw Error(z(340));oi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));oi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Sb(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return wl(),null;case 10:return Cr(t.type),null;case 22:case 23:return Gn(t),kb(),e!==null&&Ht(ni),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Cr(ct),null;case 25:return null;default:return null}}function d1(e,t){switch(gb(t),t.tag){case 3:Cr(ct),wl();break;case 26:case 27:case 5:Gu(t);break;case 4:wl();break;case 31:t.memoizedState!==null&&Gn(t);break;case 13:Gn(t);break;case 19:Sb(t);break;case 10:Cr(t.type);break;case 22:case 23:Gn(t),kb(),e!==null&&Ht(ni);break;case 24:Cr(ct)}}function cc(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var r=a.next;n=r;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==r)}}catch(l){Ae(t,t.return,l)}}function No(e,t,n){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var o=r.next;a=o;do{if((a.tag&e)===e){var i=a.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,r=t;var s=n,c=l;try{c()}catch(u){Ae(r,s,u)}}}a=a.next}while(a!==o)}}catch(u){Ae(t,t.return,u)}}function p1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{kv(t,n)}catch(a){Ae(e,e.return,a)}}}function h1(e,t,n){n.props=di(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ae(e,t,a)}}function Qa(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,o=Mr(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=aw(o)),a=r.ref;break;case 7:if(e.stateNode===null){var i=new Qn(e);Bn(e.child,!1,A3,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Ae(e,t,l)}}function _t(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(r){Ae(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function ad(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)lw(e.stateNode,t[n])}function Iy(e){for(var t=e.return;t!==null&&(Ib(t)&&lw(e.stateNode,t.stateNode),!Ub(t));)t=t.return}function Ds(e){for(var t=e.return;t!==null&&(Ib(t)&&C3(e.stateNode,t.stateNode),!Ub(t));)t=t.return}function Ub(e){return e.tag===5||e.tag===3||e.tag===27}function Ib(e){return e&&e.tag===7&&e.stateNode!==null}function Mf(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(r){Ae(e,e.return,r)}}function _h(e,t,n){try{var a=e.stateNode;s3(a,e.type,n,t),a[On]=t}catch(r){Ae(e,e.return,r)}}function f1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Co(e.type)||e.tag===4}function Dh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||f1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Co(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rf(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ja)),ad(e,a),be=!0;else if(r!==4&&(r===27&&(ad(e,a),a=null,Co(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rf(e,t,n,a),e=e.sibling;e!==null;)Rf(e,t,n,a),e=e.sibling}function rd(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),ad(e,a),be=!0;else if(r!==4&&(r===27&&(ad(e,a),a=null,Co(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(rd(e,t,n,a),e=e.sibling;e!==null;)rd(e,t,n,a),e=e.sibling}function b1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Ut(t,a,n),t[Dt]=e,t[On]=n}catch(o){Ae(e,e.return,o)}}var od=!1,Yn=null;function jy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(od=!0)}var Wa=null;function Gy(){var e=Wa;return Wa=null,e}var En=0;function Hl(e,t,n,a,r){return En=0,m1(e.child,t,n,a,r)}function m1(e,t,n,a,r){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var l=Qf(i);a.push(l),l.view&&(o=!0)}else o||Qf(i).view&&(o=!0);od=!0,ew(i,En===0?t:t+"_"+En,n),En++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||m1(e.child,t,n,a,r)&&(o=!0));e=e.sibling}return o}function rr(e,t){for(;e!==null;)e.tag===5?tw(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||rr(e.child,t)),e=e.sibling}function Bu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Dr(t.default,t.share),t!=="none"&&(Hl(e,n,t,null,!1)||rr(e.child,!1))}e=e.sibling}}function Bf(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,r=Mr(a,n),o=Dr(a.default,n.paired?a.share:a.enter);o!=="none"?Hl(e,r,o,null,!1)?(Bu(e),n.paired||t||Al(e,a.onEnter)):rr(e.child,!1):Bu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bf(e,t),e=e.sibling;else Bu(e)}function Of(e){if(Yn!==null&&Yn.size!==0){var t=Yn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var o=Dr(n.default,n.share);if(o!=="none"&&(Hl(e,a,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,Al(e,n.onShare)):rr(e.child,!1)),t.delete(a),t.size===0)break}}}Of(e)}e=e.sibling}}}function zf(e){if(e.tag===30){var t=e.memoizedProps,n=Mr(t,e.stateNode),a=Yn!==null?Yn.get(n):void 0,r=Dr(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(Hl(e,n,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Yn.delete(n),Al(e,t.onShare)):Al(e,t.onExit):rr(e.child,!1)),Yn!==null&&Of(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zf(e),e=e.sibling;else Yn!==null&&Of(e)}function g1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Mr(t,e.stateNode);t=Dr(t.default,t.update),e.flags&=-5,t!=="none"&&Hl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&g1(e);e=e.sibling}}function _f(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,rr(e.child,!1))}_f(e)}e=e.sibling}}function Ou(e){if(e.tag===30)e.stateNode.paired=null,rr(e.child,!1),_f(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ou(e),e=e.sibling;else _f(e)}function x1(e){for(e=e.child;e!==null;)e.tag===30?rr(e.child,!1):(e.subtreeFlags&33554432)!==0&&x1(e),e=e.sibling}function jb(e,t,n,a,r,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&En<o.length){var c=o[En],u=Qf(s);(c.view||u.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var d=u.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&ew(s,En===0?n:n+"_"+En,r),l&&(e.flags&4)!==0||(Wa===null&&(Wa=[]),Wa.push(s,En===0?a:a+"_"+En,t.memoizedProps)),En++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:jb(e,t.child,n,a,r,o,i)&&(l=!0));t=t.sibling}return l}function y1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,r=Mr(n,a),o=Dr(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(f3)}else i=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;En=0,r=jb(a,l,r,r,o,i,!1),(e.flags&4)!==0&&r&&(t||Al(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&y1(e,t);e=e.sibling}}var St=!1,Se=!1,Ka=!1,Lh=!1,Yy=typeof WeakSet=="function"?WeakSet:Set,Nt=null,Fa=!1,Ts=!1,id=!1,Df=!1;function U6(e,t,n){if(e=e.containerInfo,Kf=Ol,e=rv(e),hb(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var l=0,s=-1,c=-1,u=0,p=0,d=e,h=null;t:for(;;){for(var f;d!==a||o!==0&&d.nodeType!==3||(s=l+o),d!==i||r!==0&&d.nodeType!==3||(c=l+r),d.nodeType===3&&(l+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===e)break t;if(h===a&&++u===o&&(s=l),h===i&&++p===r&&(c=l),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}a=s===-1||c===-1?null:{start:s,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ff={focusedElem:e,selectionRange:a},Ol=!1,n=(n&335544064)===n,Nt=t,t=n?9270:1024;Nt!==null;){if(e=Nt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&zf(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&jy(e),fu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&zf(a),fu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&jy(e),fu(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Nt=a):(n&&g1(e),fu(n))}}Yn=null}function fu(e){for(;Nt!==null;){var t=Nt,n=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){n=void 0,r=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=di(t.type,r);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ae(t,t.return,l)}}break;case 3:if((r&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Wf(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Wf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Mr(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Dr(r.default,r.update),r!=="none"&&Hl(a,n,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,Nt=a;break}Nt=t.return}}function v1(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Za(e,n),a&4&&cc(5,n);break;case 1:if(Za(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ae(n,n.return,i)}else{var r=di(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ae(n,n.return,i)}}a&64&&p1(n),a&512&&Qa(n,n.return);break;case 3:if(Za(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{kv(e,t)}catch(i){Ae(n,n.return,i)}}break;case 27:t===null&&a&4&&b1(n);case 26:case 5:Za(e,n),t===null&&a&4&&Mf(n),a&512&&Qa(n,n.return);break;case 12:Za(e,n);break;case 31:Za(e,n),a&4&&N1(e,n);break;case 13:Za(e,n),a&4&&T1(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=W6.bind(null,n),R3(e,n))));break;case 22:if(a=n.memoizedState!==null||St,!a){var o=t!==null&&t.memoizedState!==null||Se;t=St,r=Se,St=a,(Se=o)&&!r?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Oa(e,n,a)):Za(e,n),St=t,Se=r}break;case 30:Za(e,n),a&512&&Qa(n,n.return);break;case 7:a&512&&Qa(n,n.return);default:Za(e,n)}}function Lf(e,t){for(e=e.child;e!==null;)w1(e,t),e=e.sibling}function w1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ae(e,e.return,s)}Hf(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(s){Ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?o0(l,!0):o0(e.stateNode,!1)}catch(s){Ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Lf(e,t);break;default:Lf(e,t)}}function Hf(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:w1(n,a);break e;case 22:n.memoizedState===null&&Hf(n,a);break e;default:Hf(n,a)}}e=e.sibling}}function k1(e){var t=e.alternate;t!==null&&(e.alternate=null,k1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&md(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,An=!1;function Ba(e,t,n){for(n=n.child;n!==null;)S1(e,t,n),n=n.sibling}function S1(e,t,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(nc,n)}catch{}switch(n.tag){case 26:Se||_t(n,t),Ba(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||_t(n,t),Ds(n);var a=Ge,r=An;Co(n.type)&&(Ge=n.stateNode,An=!1),Ba(e,t,n),uw(n.stateNode,n.type,n.memoizedProps),Ge=a,An=r;break;case 5:Se||_t(n,t),Ds(n);case 6:if(n.tag===6&&Ds(n),a=Ge,r=An,Ge=null,Ba(e,t,n),Ge=a,An=r,Ge!==null)if(An)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}else try{Ge.removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}break;case 18:Ge!==null&&(An?(e=Ge,r0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),zl(e)):r0(Ge,n.stateNode));break;case 4:a=Ge,r=An,Ge=n.stateNode.containerInfo,An=!0,Ba(e,t,n),Ge=a,An=r;break;case 0:case 11:case 14:case 15:No(2,n,t),Se||No(4,n,t),Ba(e,t,n);break;case 1:Se||(_t(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&h1(n,t,a)),Ba(e,t,n);break;case 21:Ba(e,t,n);break;case 22:Se=(a=Se)||n.memoizedState!==null,Ba(e,t,n),Se=a;break;case 30:_t(n,t),Ba(e,t,n);break;case 7:Se||_t(n,t),Ba(e,t,n);break;default:Ba(e,t,n)}}function N1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{zl(e)}catch(n){Ae(t,t.return,n)}}}function T1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{zl(e)}catch(n){Ae(t,t.return,n)}}function I6(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Yy),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Yy),t;default:throw Error(z(435,e.tag))}}function bu(e,t){var n=I6(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var r=P6.bind(null,e,a);a.then(r,r)}})}function hn(e,t,n){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var o=a[r],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(Co(s.type)){Ge=s.stateNode,An=!1;break e}break;case 5:Ge=s.stateNode,An=!1;break e;case 3:case 4:Ge=s.stateNode.containerInfo,An=!0;break e}s=s.return}if(Ge===null)throw Error(z(160));S1(i,l,o),Ge=null,An=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)A1(t,e,n),t=t.sibling}var za=null;function A1(e,t,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}hn(t,e,n),fn(e),r&4&&(No(3,e,e.return),cc(3,e),No(5,e,e.return));break;case 1:hn(t,e,n),fn(e),r&512&&(Se||a===null||_t(a,a.return)),r&64&&St&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=za,hn(t,e,n),fn(e),r&512&&(Se||a===null||_t(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(St)e.stateNode=J1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,r=o.ownerDocument||o;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[oc]||a[Dt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),Ut(a,t,n),a[Dt]=e,Tt(a),t=a;break e;case"link":if(o=h0("link","href",r).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=r.createElement(t),Ut(a,t,n),r.head.appendChild(a);break;case"meta":if(o=h0("meta","content",r).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=r.createElement(t),Ut(a,t,n),r.head.appendChild(a);break;default:throw Error(z(468,t))}a[Dt]=e,Tt(a),t=a}e.stateNode=t}else St||eb(o,e.type,e.stateNode);else e.stateNode=p0(o,n,e.memoizedProps);else r!==n?(r===null?(t=a.stateNode,t===null||Se||t.parentNode.removeChild(t)):r.count--,n===null?St||eb(o,e.type,e.stateNode):p0(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&_h(e,e.memoizedProps,a.memoizedProps);break;case 27:hn(t,e,n),fn(e),r&512&&(Se||a===null||_t(a,a.return)),a!==null&&r&4&&_h(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Ka,Ka=!1,hn(t,e,n),Ka=o,fn(e),r&512&&(Se||a===null||_t(a,a.return)),e.flags&32){t=e.stateNode;try{Sl(t,""),be=!0}catch(u){Ae(e,e.return,u)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,_h(e,t,a!==null?a.memoizedProps:t)),r&1024&&(Lh=!0);break;case 6:if(hn(t,e,n),fn(e),r&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(u){Ae(e,e.return,u)}}break;case 3:if(be=!1,Lu=null,o=za,za=Ws(t.containerInfo),hn(t,e,n),za=o,fn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{zl(t.containerInfo)}catch(u){Ae(e,e.return,u)}Lh&&(Lh=!1,C1(e)),be=!1;break;case 4:r=Ka,Ka=St,a=Zx(),o=za,za=Ws(e.stateNode.containerInfo),hn(t,e,n),fn(e),za=o,be&&Ts&&(id=!0),be=a,Ka=r;break;case 12:hn(t,e,n),fn(e);break;case 31:hn(t,e,n),fn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 13:hn(t,e,n),fn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Md=Xn()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var l=St,s=Se,c=Ka;St=l||o,Ka=c||o,Se=s||i,hn(t,e,n),Se=s,Ka=c,St=l,fn(e),r&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||St||Se||(t=i||Se,n=St,a=Se,St=o||St,Se=t,eo(e,2),St=n,Se=a),!o&&Ka||Lf(e,o)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bu(e,n))));break;case 19:hn(t,e,n),fn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 30:r&512&&(Se||a===null||_t(a,a.return)),r=Zx(),o=Ts,i=(n&335544064)===n,l=e.memoizedProps,Ts=i&&Dr(l.default,l.update)!=="none",hn(t,e,n),fn(e),i&&a!==null&&be&&(e.flags|=4),Ts=o,be=r;break;case 21:break;case 7:r&512&&(Se||a===null||_t(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:hn(t,e,n),fn(e)}}function fn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(f1(a)){n=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Ib(r)){var o=r.stateNode;a===null?a=[o]:a.push(o)}if(Ub(r))break;r=r.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=Dh(e);rd(e,s,l,i);break;case 5:var c=n.stateNode;n.flags&32&&(Sl(c,""),n.flags&=-33);var u=Dh(e);rd(e,u,c,i);break;case 3:case 4:var p=n.stateNode.containerInfo,d=Dh(e);Rf(e,d,p,i);break;default:throw Error(z(161))}}catch(h){Ae(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function C1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;C1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ol=!0,t.reset(),Ol=!1),e=e.sibling}}function Zi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)E1(t,e),t=t.sibling;else y1(t,!1)}function E1(e,t){var n=e.alternate;if(n===null)Bf(e,!1);else switch(e.tag){case 3:if(Df=Fa=!1,Gy(),Zi(t,e),!Fa&&!id){if(e=Wa,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var r=e[a+1];tw(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Df=!0}Wa=null;break;case 5:Zi(t,e);break;case 4:a=Fa,Fa=!1,Zi(t,e),Fa&&(id=!0),Fa=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Bf(e,!1):Zi(t,e));break;case 30:a=Fa,r=Gy(),Fa=!1,Zi(t,e),Fa&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=Mr(o,i),i=Mr(n.memoizedProps,i);var l=Dr(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,En=0,t=jb(e,n,t,i,l,o,!0),En!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Al(e,e.memoizedProps.onUpdate),Wa=r):r!==null&&(r.push.apply(r,Wa),Wa=r),Fa=(e.flags&32)!==0?!0:a;break;default:Zi(t,e)}}function Za(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)v1(e,t.alternate,t),t=t.sibling}function eo(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:No(4,n,n.return),eo(n,a);break;case 1:_t(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&h1(n,n.return,r),eo(n,a);break;case 27:(a&2)!==0&&uw(n.stateNode,n.type,n.memoizedProps);case 5:_t(n,n.return),n.tag!==5&&n.tag!==27||Ds(n),eo(n,a);break;case 6:Ds(n);break;case 26:_t(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Se||r.parentNode.removeChild(r),eo(n,a);break;case 22:n.memoizedState===null&&eo(n,a);break;case 30:_t(n,n.return),eo(n,a);break;case 7:_t(n,n.return);default:eo(n,a)}e=e.sibling}}function Oa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,r=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Oa(r,o,n),cc(4,o);break;case 1:if(Oa(r,o,n),a=o,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(u){Ae(a,a.return,u)}if(a=o,r=a.updateQueue,r!==null){var s=a.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)wv(c[r],s)}catch(u){Ae(a,a.return,u)}}l&&i&64&&p1(o),Qa(o,o.return);break;case 27:(n&2)!==0&&b1(o);case 5:o.tag!==5&&o.tag!==27||Iy(o),Oa(r,o,n),l&&a===null&&i&4&&Mf(o),Qa(o,o.return);break;case 6:Iy(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||St||eb(Ws(s.ownerDocument),o.type,s),Oa(r,o,n),l&&a===null&&i&4&&Mf(o),Qa(o,o.return);break;case 12:Oa(r,o,n);break;case 31:Oa(r,o,n),l&&i&4&&N1(r,o);break;case 13:Oa(r,o,n),l&&i&4&&T1(r,o);break;case 22:o.memoizedState===null&&Oa(r,o,n),Qa(o,o.return);break;case 30:Oa(r,o,n),Qa(o,o.return);break;case 7:Qa(o,o.return);default:Oa(r,o,n)}t=t.sibling}}function Gb(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&lc(n))}function Yb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&lc(e))}function na(e,t,n,a){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)M1(e,t,n,a),t=t.sibling;else r&&x1(t)}function M1(e,t,n,a){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ou(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:na(e,t,n,a),o&2048&&cc(9,t);break;case 1:na(e,t,n,a);break;case 3:na(e,t,n,a),r&&Df&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&lc(o)));break;case 12:if(o&2048){na(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){Ae(t,t.return,c)}}else na(e,t,n,a);break;case 31:na(e,t,n,a);break;case 13:na(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&Ou(l),i._visibility&2?na(e,t,n,a):Ls(e,t)):(r&&l!==null&&l.memoizedState!==null&&Ou(t),i._visibility&2?na(e,t,n,a):(i._visibility|=2,Wi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Gb(l,t);break;case 24:na(e,t,n,a),o&2048&&Yb(t.alternate,t);break;case 30:r&&(o=t.alternate,o!==null&&(rr(o.child,!0),rr(t.child,!0))),na(e,t,n,a);break;default:na(e,t,n,a)}}function Wi(e,t,n,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=a,c=i.flags;switch(i.tag){case 0:case 11:case 15:Wi(o,i,l,s,r),cc(8,i);break;case 23:break;case 22:var u=i.stateNode;i.memoizedState!==null?u._visibility&2?Wi(o,i,l,s,r):Ls(o,i):(u._visibility|=2,Wi(o,i,l,s,r)),r&&c&2048&&Gb(i.alternate,i);break;case 24:Wi(o,i,l,s,r),r&&c&2048&&Yb(i.alternate,i);break;default:Wi(o,i,l,s,r)}t=t.sibling}}function Ls(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,r=a.flags;switch(a.tag){case 22:Ls(n,a),r&2048&&Gb(a.alternate,a);break;case 24:Ls(n,a),r&2048&&Yb(a.alternate,a);break;default:Ls(n,a)}t=t.sibling}}var Wo=8192;function Fo(e,t,n){if(e.subtreeFlags&Wo)for(e=e.child;e!==null;)R1(e,t,n),e=e.sibling}function R1(e,t,n){switch(e.tag){case 26:Fo(e,t,n),e.flags&Wo&&(e.memoizedState!==null?q3(n,za,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&b0(n,e)));break;case 5:Fo(e,t,n),e.flags&Wo&&(e=e.stateNode,(t&335544128)===t&&b0(n,e));break;case 3:case 4:var a=za;za=Ws(e.stateNode.containerInfo),Fo(e,t,n),za=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Wo,Wo=16777216,Fo(e,t,n),Wo=a):Fo(e,t,n));break;case 30:if((e.flags&Wo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Yn===null&&(Yn=new Map),Yn.set(a,r)}Fo(e,t,n);break;default:Fo(e,t,n)}}function B1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function xs(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Nt=a,z1(a,e)}B1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)O1(e),e=e.sibling}function O1(e){switch(e.tag){case 0:case 11:case 15:xs(e),e.flags&2048&&No(9,e,e.return);break;case 3:xs(e);break;case 12:xs(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,zu(e)):xs(e);break;default:xs(e)}}function zu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Nt=a,z1(a,e)}B1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:No(8,t,t.return),zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,zu(t));break;default:zu(t)}e=e.sibling}}function z1(e,t){for(;Nt!==null;){var n=Nt;switch(n.tag){case 0:case 11:case 15:No(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:lc(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Nt=a;else e:for(n=e;Nt!==null;){a=Nt;var r=a.sibling,o=a.return;if(k1(a),a===n){Nt=null;break e}if(r!==null){r.return=o,Nt=r;break e}Nt=o}}}var j6={getCacheForType:function(e){var t=Lt(ct),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Lt(ct).controller.signal}},G6=typeof WeakMap=="function"?WeakMap:Map,ye=0,ze=null,se=null,de=0,Ne=0,In=null,lo=!1,$l=!1,qb=!1,zr=0,Je=0,To=0,ri=0,ld=0,qn=0,Tl=0,Hs=null,Cn=null,$f=!1,Md=0,_1=0,sd=1/0,cd=null,go=null,Ve=0,Da=null,pi=null,ar=0,Uf=0,If=null,D1=null,xl=null,yl=null,vl=null,$s=0,_u=null;function Fn(){return(ye&2)!==0&&de!==0?de&-de:W.T!==null?Vb():U0()}function L1(){if(qn===0)if((de&536870912)===0||re){var e=nu;nu<<=1,(nu&3932160)===0&&(nu=262144),qn=e}else qn=536870912;return e=It.current,e!==null&&(e.flags|=32),qn}function Al(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=aw(Mr(e.memoizedProps,n))),yl===null&&(yl=[]),yl.push(t.bind(null,a))}}function Rn(e,t,n){(e===ze&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(Cl(e,0),so(e,de,qn,!1)),rc(e,n),((ye&2)===0||e!==ze)&&(e===ze&&((ye&2)===0&&(ri|=n),Je===4&&so(e,de,qn,!1)),ir(e))}function H1(e,t,n){if((ye&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ac(e,t),r=a?X6(e,t):Hh(e,t,!0),o=a;do{if(r===0){$l&&!a&&so(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!Y6(n)){r=Hh(e,t,!1),o=!1;continue}if(r===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;r=Hs;var s=l.current.memoizedState.isDehydrated;if(s&&(Cl(l,i).flags|=256),i=Hh(l,i,!1),i!==2&&i!==6){if(qb&&!s){l.errorRecoveryDisabledLanes|=o,ri|=o,r=4;break e}o=Cn,Cn=r,o!==null&&(Cn===null?Cn=o:Cn.push.apply(Cn,o))}r=i}if(o=!1,r!==2)continue}}if(r===1){Cl(e,0),so(e,t,0,!0);break}e:{switch(a=e,o=r,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:so(a,t,qn,!lo);break e;case 2:Cn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(r=Md+300-Xn(),10<r)){if(so(a,t,qn,!lo),bd(a,0,!0)!==0)break e;ar=t,a.timeoutHandle=Fb(qy.bind(null,a,n,Cn,cd,$f,t,qn,ri,Tl,lo,o,"Throttled",-0,0),r);break e}qy(a,n,Cn,cd,$f,t,qn,ri,Tl,lo,o,null,-0,0)}}break}while(!0);ir(e)}function qy(e,t,n,a,r,o,i,l,s,c,u,p,d,h){e.timeoutHandle=-1;var f=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||f&8192||(f&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ja},Yn=null,R1(t,o,p),x&&(f=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(f.count++,f.waitingForViewTransition=!0,f=Ps.bind(f),x.finished.then(f,f))),f=(o&62914560)===o?Md-Xn():(o&4194048)===o?_1-Xn():0,f=X3(p,f),f!==null)){ar=o,e.cancelPendingCommit=f(Vy.bind(null,e,t,o,n,a,r,i,l,s,c,u,p,null,d,h)),so(e,o,i,!c);return}Vy(e,t,o,n,a,r,i,l,s,c,u,p)}function Y6(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var r=n[a],o=r.getSnapshot;r=r.value;try{if(!Zn(o(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function so(e,t,n,a){t=_0(e,t),t&=~ld,t&=~ri,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var o=31-Kn(r),i=1<<o;a[o]=-1,r&=~i}n!==0&&L0(e,n,t)}function Rd(){return(ye&6)===0?(uc(0,!1),!1):!0}function Xb(){if(se!==null){if(Ne===0)var e=se.return;else e=se,Tr=gi=null,Eb(e),bl=null,Xs=0,e=se;for(;e!==null;)d1(e.alternate,e),e=e.return;se=null}}function Cl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,d3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ar=0,Xb(),ze=e,se=n=Ar(e.current,null),de=t,Ne=0,In=null,lo=!1,$l=ac(e,t),qb=!1,Tl=qn=ld=ri=To=Je=0,Cn=Hs=null,$f=!1,zr=_0(e,t),vd(),n}function $1(e,t){ae=null,W.H=td,t===Ll||t===Sd?(t=gy(),Ne=3):t===vb?(t=gy(),Ne=4):Ne=t===Lb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,In=t,se===null&&(Je=1,nd(e,la(t,e.current)))}function U1(){var e=It.current;return e===null?!0:(de&4194048)===de?Pt===null:(de&62914560)===de||(de&536870912)!==0?e===Pt:!1}function I1(){var e=W.H;return W.H=td,e===null?td:e}function j1(){var e=W.A;return W.A=j6,e}function ud(){Je=4,lo||(de&4194048)!==de&&It.current!==null||($l=!0),(To&134217727)===0&&(ri&134217727)===0||ze===null||so(ze,de,qn,!1)}function Hh(e,t,n){var a=ye;ye|=2;var r=I1(),o=j1();(ze!==e||de!==t)&&(cd=null,Cl(e,t)),t=!1;var i=Je;e:do try{if(Ne!==0&&se!==null){var l=se,s=In;switch(Ne){case 8:Xb(),i=6;break e;case 3:case 2:case 9:case 6:It.current===null&&(t=!0);var c=Ne;if(Ne=0,In=null,ul(e,l,s,c),n&&$l){i=0;break e}break;default:c=Ne,Ne=0,In=null,ul(e,l,s,c)}}q6(),i=Je;break}catch(u){$1(e,u)}while(!0);return t&&e.shellSuspendCounter++,Tr=gi=null,ye=a,W.H=r,W.A=o,se===null&&(ze=null,de=0,vd()),i}function q6(){for(;se!==null;)G1(se)}function X6(e,t){var n=ye;ye|=2;var a=I1(),r=j1();ze!==e||de!==t?(cd=null,sd=Xn()+500,Cl(e,t)):$l=ac(e,t);e:do try{if(Ne!==0&&se!==null){t=se;var o=In;t:switch(Ne){case 1:Ne=0,In=null,ul(e,t,o,1);break;case 2:case 9:if(my(o)){Ne=0,In=null,Xy(t);break}t=function(){Ne!==2&&Ne!==9||ze!==e||(Ne=7),ir(e)},o.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:my(o)?(Ne=0,In=null,Xy(t)):(Ne=0,In=null,ul(e,t,o,7));break;case 5:var i=null;switch(se.tag){case 26:i=se.memoizedState;case 5:case 27:var l=se;if(i?hw(i):l.stateNode.complete){Ne=0,In=null;var s=l.sibling;if(s!==null)se=s;else{var c=l.return;c!==null?(se=c,Bd(c)):se=null}break t}}Ne=0,In=null,ul(e,t,o,5);break;case 6:Ne=0,In=null,ul(e,t,o,6);break;case 8:Xb(),Je=6;break e;default:throw Error(z(462))}}V6();break}catch(u){$1(e,u)}while(!0);return Tr=gi=null,W.H=a,W.A=r,ye=n,se!==null?0:(ze=null,de=0,vd(),Je)}function V6(){for(;se!==null&&!cC();)G1(se)}function G1(e){var t=u1(e.alternate,e,zr);e.memoizedProps=e.pendingProps,t===null?Bd(e):se=t}function Xy(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=zy(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=zy(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:Eb(t);var a=t;a===At&&(re?(Fu(a),a.tag===5&&a.stateNode!=null&&(Ue=a.stateNode)):(Fu(a),re=!0));default:d1(n,t),t=se=pv(t,zr),t=u1(n,t,zr)}e.memoizedProps=e.pendingProps,t===null?Bd(e):se=t}function ul(e,t,n,a){Tr=gi=null,Eb(t),bl=null,Xs=0;var r=t.return;try{if(z6(e,r,t,n,de)){Je=1,nd(e,la(n,e.current)),se=null;return}}catch(o){if(r!==null)throw se=r,o;Je=1,nd(e,la(n,e.current)),se=null;return}t.flags&32768?(re||a===1?e=!0:$l||(de&536870912)!==0?e=!1:(lo=e=!0,(a===2||a===9||a===3||a===6)&&(a=It.current,a!==null&&a.tag===13&&(a.flags|=16384))),Y1(t,e)):Bd(t)}function Bd(e){var t=e;do{if((t.flags&32768)!==0){Y1(t,lo);return}e=t.return;var n=H6(t.alternate,t,zr);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Je===0&&(Je=5)}function Y1(e,t){do{var n=$6(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);Je=6,se=null}function Vy(e,t,n,a,r,o,i,l,s,c,u,p){e.cancelPendingCommit=null;do Od();while(Ve!==0);if((ye&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===ze&&(se=ze=null,de=0),pi=t,Da=e,ar=n,If=r,D1=a,K6(e,t,n,i,l,s,p)}}function K6(e,t,n,a,r,o,i){var l=t.lanes|t.childLanes;if(Uf=l,l|=fb,yC(e,n,l,a,r,o),yl=null,(n&335544064)===n?(vl=w6(e),a=10262):(vl=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,J6(Yu,function(){return qf(),null})):(e.callbackNode=null,e.callbackPriority=0),od=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=W.T,W.T=null,r=ve.p,ve.p=2,o=ye,ye|=4;try{U6(e,t,n)}finally{ye=o,ve.p=r,W.T=a}}Ve=1,od?xl=g3(i,e.containerInfo,vl,jf,Gf,Z6,Yf,qf,F6,null,null):(jf(),Gf(),Yf())}function F6(e){if(Ve!==0){var t=Da.onRecoverableError;t(e,{componentStack:null})}}function Z6(){Ve===3&&(Ve=0,E1(pi,Da),Ve=4)}function jf(){if(Ve===1){Ve=0;var e=Da,t=pi,n=ar,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=W.T,W.T=null;var r=ve.p;ve.p=2;var o=ye;ye|=4;try{Ts=id=!1,A1(t,e,n),n=Ff;var i=rv(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&av(l.ownerDocument.documentElement,l)){if(s!==null&&hb(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),f=l.textContent.length,x=Math.min(s.start,f),v=s.end===void 0?x:Math.min(s.end,f);!h.extend&&x>v&&(i=v,v=x,x=i);var b=sy(l,x),m=sy(l,v);if(b&&m&&(h.rangeCount!==1||h.anchorNode!==b.node||h.anchorOffset!==b.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var g=p.createRange();g.setStart(b.node,b.offset),h.removeAllRanges(),x>v?(h.addRange(g),h.extend(m.node,m.offset)):(g.setEnd(m.node,m.offset),h.addRange(g))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Ol=!!Kf,Ff=Kf=null}finally{ye=o,ve.p=r,W.T=a}}e.current=t,Ve=2}}function Gf(){if(Ve===2){Ve=0;var e=Da,t=pi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=W.T,W.T=null;var a=ve.p;ve.p=2;var r=ye;ye|=4;try{v1(e,t.alternate,t)}finally{ye=r,ve.p=a,W.T=n}}Ve=3}}function Yf(){if(Ve===4||Ve===3){Ve=0;var e=xl;xl=null,uC();var t=Da,n=pi,a=ar,r=D1,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ve=5:(Ve=0,pi=Da=null,q1(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(go=null),lb(a),n=n.stateNode,Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(nc,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=W.T,o=ve.p,ve.p=2,W.T=null;try{for(var i=t.onRecoverableError,l=0;l<r.length;l++){var s=r[l];i(s.value,{componentStack:s.stack})}}finally{W.T=n,ve.p=o}}if(r=yl,i=vl,vl=null,r!==null&&(yl=null,i===null&&(i=[]),e!==null))for(s=0;s<r.length;s++)n=(0,r[s])(i),n!==void 0&&e.finished.finally(n);(ar&3)!==0&&Od(),ir(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===_u?$s++:($s=0,_u=t):($s=0,_u=null),uc(0,!1)}}function q1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,lc(t)))}function Od(){return xl!==null&&(xl.skipTransition(),xl=null),jf(),Gf(),Yf(),qf()}function qf(){if(Ve!==5)return!1;var e=Da,t=Uf;Uf=0;var n=lb(ar),a=W.T,r=ve.p;try{ve.p=32>n?32:n,W.T=null,n=If,If=null;var o=Da,i=ar;if(Ve=0,pi=Da=null,ar=0,(ye&6)!==0)throw Error(z(331));var l=ye;if(ye|=4,O1(o.current),M1(o,o.current,i,n),ye=l,uc(0,!1),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(nc,o)}catch{}return!0}finally{ve.p=r,W.T=a,q1(e,t)}}function Ky(e,t,n){t=la(n,t),t=Sf(e.stateNode,t,2),e=fo(e,t,2),e!==null&&(rc(e,2),ir(e))}function Ae(e,t,n){if(e.tag===3)Ky(e,e,n);else for(;t!==null;){if(t.tag===3){Ky(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(go===null||!go.has(a))){e=la(n,e),n=o1(2),a=fo(t,n,2),a!==null&&(i1(n,a,t,e),rc(a,2),ir(a));break}}t=t.return}}function $h(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new G6;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(n)||(qb=!0,r.add(n),e=Q6.bind(null,e,t,n),t.then(e,e))}function Q6(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ze===e&&(de&n)===n&&((Je===4||Je===3&&(de&62914560)===de&&300>Xn()-Md)&&(ye&2)===0?Cl(e,0):ld|=n,Tl===de&&(Tl=0)),ir(e)}function X1(e,t){t===0&&(t=D0()),e=mi(e,t),e!==null&&(rc(e,t),ir(e))}function W6(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),X1(e,n)}function P6(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),X1(e,n)}function J6(e,t){return ob(e,t)}var El=null,Pi=null,Xf=!1,dd=!1,Uh=!1,co=0;function ir(e){e!==Pi&&e.next===null&&(Pi===null?El=Pi=e:Pi=Pi.next=e),dd=!0,Xf||(Xf=!0,t3())}function uc(e,t){if(!Uh&&dd){Uh=!0;do for(var n=!1,a=El;a!==null;){if(!t)if(e!==0){var r=a.pendingLanes;if(r===0)var o=0;else{var i=a.suspendedLanes,l=a.pingedLanes;o=(1<<31-Kn(42|e)+1)-1,o&=r&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Fy(a,o))}else o=de,o=bd(a,a===ze?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||ac(a,o)||(n=!0,Fy(a,o));a=a.next}while(n);Uh=!1}}function e3(){V1()}function V1(){dd=Xf=!1;var e=0;co!==0&&u3()&&(e=co);for(var t=Xn(),n=null,a=El;a!==null;){var r=a.next,o=K1(a,t);o===0?(a.next=null,n===null?El=r:n.next=r,r===null&&(Pi=n)):(n=a,(e!==0||(o&3)!==0)&&(dd=!0)),a=r}Ve!==0&&Ve!==5||uc(e,!1),co!==0&&(co=0)}function K1(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Kn(o),l=1<<i,s=r[i];s===-1?((l&n)===0||(l&a)!==0)&&(r[i]=xC(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=ze,n=de,n=bd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&gh(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ac(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&gh(a),lb(n)){case 2:case 8:n=O0;break;case 32:n=Yu;break;case 268435456:n=z0;break;default:n=Yu}return a=F1.bind(null,e),n=ob(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&gh(a),e.callbackPriority=2,e.callbackNode=null,2}function F1(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Od()&&e.callbackNode!==n)return null;var a=de;return a=bd(e,e===ze?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(H1(e,a,t),K1(e,Xn()),e.callbackNode!=null&&e.callbackNode===n?F1.bind(null,e):null)}function Fy(e,t){if(Od())return null;H1(e,t,!0)}function t3(){p3(function(){(ye&6)!==0?ob(B0,e3):V1()})}function Vb(){if(co===0){var e=si;e===0&&(e=tu,tu<<=1,(tu&261888)===0&&(tu=256)),co=e}return co}function Zy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ku(e)}function n3(e,t,n,a,r){if(t==="submit"&&n&&n.stateNode===r){var o=Zy((r[On]||null).action),i=a.submitter;i&&(t=(t=i[On]||null)?Zy(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new gd("action","action",null,a,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(co!==0){var s=new FormData(r,i);wf(n,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,i),wf(n,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(mu=0;mu<uf.length;mu++)gu=uf[mu],Qy=gu.toLowerCase(),Wy=gu[0].toUpperCase()+gu.slice(1),La(Qy,"on"+Wy);var gu,Qy,Wy,mu;La(iv,"onAnimationEnd");La(lv,"onAnimationIteration");La(sv,"onAnimationStart");La("dblclick","onDoubleClick");La("focusin","onFocus");La("focusout","onBlur");La(h6,"onTransitionRun");La(f6,"onTransitionStart");La(b6,"onTransitionCancel");La(cv,"onTransitionEnd");kl("onMouseEnter",["mouseout","mouseover"]);kl("onMouseLeave",["mouseout","mouseover"]);kl("onPointerEnter",["pointerout","pointerover"]);kl("onPointerLeave",["pointerout","pointerover"]);fi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fi("onBeforeInput",["compositionend","keypress","textInput","paste"]);fi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fs));function Z1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],r=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var l=a[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(u){Xu(u)}r.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(l=a[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(u){Xu(u)}r.currentTarget=null,o=s}}}}function le(e,t){var n=t[Xx];n===void 0&&(n=t[Xx]=new Set);var a=e+"__bubble";n.has(a)||(Q1(t,e,2,!1),n.add(a))}function Ih(e,t,n){var a=0;t&&(a|=4),Q1(n,e,a,t)}var xu="_reactListening"+Math.random().toString(36).slice(2);function Kb(e){if(!e[xu]){e[xu]=!0,j0.forEach(function(n){n!=="selectionchange"&&(a3.has(n)||Ih(n,!1,e),Ih(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xu]||(t[xu]=!0,Ih("selectionchange",!1,t))}}function Q1(e,t,n,a){switch(vw(t)){case 2:var r=Z3;break;case 8:r=Q3;break;default:r=em}n=r.bind(null,t,n,e),r=void 0,!of||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function jh(e,t,n,a,r){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var l=a.stateNode.containerInfo;if(l===r)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===r)return;i=i.return}for(;l!==null;){if(i=Po(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}l=l.parentNode}}a=a.return}Z0(function(){var c=o,u=cb(n),p=[];e:{var d=uv.get(e);if(d!==void 0){var h=gd,f=e;switch(e){case"keypress":if(Nu(n)===0)break e;case"keydown":case"keyup":h=YC;break;case"focusin":f="focus",h=Sh;break;case"focusout":f="blur",h=Sh;break;case"beforeblur":case"afterblur":h=Sh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Jx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=BC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=FC;break;case iv:case lv:case sv:h=_C;break;case cv:h=QC;break;case"scroll":case"scrollend":h=MC;break;case"wheel":h=PC;break;case"copy":case"cut":case"paste":h=LC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=ty;break;case"submit":h=VC;break;case"toggle":case"beforetoggle":h=e6}var x=(t&4)!==0,v=!x&&(e==="scroll"||e==="scrollend"),b=x?d!==null?d+"Capture":null:d;x=[];for(var m=c,g;m!==null;){var y=m;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||b===null||(y=Is(m,b),y!=null&&x.push(Zs(m,y,g))),v)break;m=m.return}0<x.length&&(d=new h(d,f,null,n,u),p.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==rf&&(f=n.relatedTarget||n.fromElement)&&(Po(f)||f[_l]))break e;(d||h)&&(f=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=c,h=h?Po(h):null,h!==null&&(v=tc(h),x=h.tag,h!==v||x!==5&&x!==27&&x!==6)&&(h=null)):(d=null,h=c),d!==h&&(x=Jx,y="onMouseLeave",b="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=ty,y="onPointerLeave",b="onPointerEnter",m="pointer"),v=d==null?f:Ss(d),g=h==null?f:Ss(h),f=new x(y,m+"leave",d,n,u),f.target=v,f.relatedTarget=g,y=null,Po(u)===c&&(x=new x(b,m+"enter",h,n,u),x.target=g,x.relatedTarget=v,y=x),v=y,x=d&&h?Vh(d,h,r3):null,d!==null&&Py(p,f,d,x,!1),h!==null&&v!==null&&Py(p,v,h,x,!0)))}e:{if(d=c?Ss(c):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var w=oy;else if(ry(d))if(tv)w=u6;else{w=s6;var k=l6}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&sb(c.elementType)&&(w=oy):w=c6;if(w&&(w=w(e,c))){ev(p,w,n,u);break e}k&&k(e,d,c)}switch(k=c?Ss(c):window,e){case"focusin":(ry(k)||k.contentEditable==="true")&&(rl=k,sf=c,Es=null);break;case"focusout":Es=sf=rl=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,cy(p,n,u);break;case"selectionchange":if(p6)break;case"keydown":case"keyup":cy(p,n,u)}var N;if(pb)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else al?P0(e,n)&&(B="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(B="onCompositionStart");B&&(W0&&n.locale!=="ko"&&(al||B!=="onCompositionStart"?B==="onCompositionEnd"&&al&&(N=Q0()):(oo=u,ub="value"in oo?oo.value:oo.textContent,al=!0)),k=pd(c,B),0<k.length&&(B=new ey(B,e,null,n,u),p.push({event:B,listeners:k}),N?B.data=N:(N=J0(n),N!==null&&(B.data=N)))),(N=n6?a6(e,n):r6(e,n))&&(B=pd(c,"onBeforeInput"),0<B.length&&(k=new ey("onBeforeInput","beforeinput",null,n,u),p.push({event:k,listeners:B}),k.data=N)),n3(p,e,c,n,u)}Z1(p,t)})}function Zs(e,t,n){return{instance:e,listener:t,currentTarget:n}}function pd(e,t){for(var n=t+"Capture",a=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=Is(e,n),r!=null&&a.unshift(Zs(e,r,o)),r=Is(e,t),r!=null&&a.push(Zs(e,r,o))),e.tag===3)return a;e=e.return}return[]}function r3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Py(e,t,n,a,r){for(var o=t._reactName,i=[];n!==null&&n!==a;){var l=n,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||c===null||(s=c,r?(c=Is(n,o),c!=null&&i.unshift(Zs(n,c,s))):r||(c=Is(n,o),c!=null&&i.push(Zs(n,c,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var o3=/\r\n?/g,i3=/\u0000|\uFFFD/g;function Jy(e){return(typeof e=="string"?e:""+e).replace(o3,`
`).replace(i3,"")}function W1(e,t){return t=Jy(t),Jy(e)===t}function Te(e,t,n,a,r,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Sl(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Sl(e,""+a);else return;break;case"className":ru(e,"class",a);break;case"tabIndex":ru(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ru(e,n,a);break;case"style":F0(e,a,o);return;case"data":if(t!=="object"){ru(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ku(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Te(e,t,"name",r.name,r,null),Te(e,t,"formEncType",r.formEncType,r,null),Te(e,t,"formMethod",r.formMethod,r,null),Te(e,t,"formTarget",r.formTarget,r,null)):(Te(e,t,"encType",r.encType,r,null),Te(e,t,"method",r.method,r,null),Te(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ku(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Ja);return;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ku(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":le("beforetoggle",e),le("toggle",e),wu(e,"popover",a);break;case"xlinkActuate":kr(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":kr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":kr(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":kr(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":kr(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":kr(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":kr(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":kr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":kr(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":wu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=CC.get(n)||n,wu(e,n,a);else return}be=!0}function Vf(e,t,n,a,r,o){switch(n){case"style":F0(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Sl(e,a);else if(typeof a=="number"||typeof a=="bigint")Sl(e,""+a);else return;break;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ja);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!G0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),o=n.slice(2,r?n.length-7:void 0),t=e[On]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,r);break e}be=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):wu(e,n,a)}return}be=!0}function Ut(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var a=!1,r=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Te(e,t,o,i,n,null)}}r&&Te(e,t,"srcSet",n.srcSet,n,null),a&&Te(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var l=o=i=r=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var u=n[a];if(u!=null)switch(a){case"name":r=u;break;case"type":i=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":o=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(z(137,t));break;default:Te(e,t,a,u,n,null)}}X0(e,o,l,s,c,i,r,!1);return;case"select":le("invalid",e),a=i=o=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":a=l;default:Te(e,t,r,l,n,null)}t=o,n=i,e.multiple=!!a,t!=null?pl(e,!!a,t,!1):n!=null&&pl(e,!!a,n,!0);return;case"textarea":le("invalid",e),o=r=a=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":a=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Te(e,t,i,l,n,null)}K0(e,a,r,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Te(e,t,s,a,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(a=0;a<Fs.length;a++)le(Fs[a],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Te(e,t,c,a,n,null)}return;default:if(sb(t)){for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!==void 0&&Vf(e,t,u,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Te(e,t,l,a,n,null))}var l3={};function s3(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,i=null,l=null,s=null,c=null,u=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(h)||Te(e,t,h,null,a,p)}}for(var d in a){var h=a[d];if(p=n[d],a.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(be=!0),o=h;break;case"name":h!==p&&(be=!0),r=h;break;case"checked":h!==p&&(be=!0),c=h;break;case"defaultChecked":h!==p&&(be=!0),u=h;break;case"value":h!==p&&(be=!0),i=h;break;case"defaultValue":h!==p&&(be=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(z(137,t));break;default:h!==p&&Te(e,t,d,h,a,p)}}af(e,i,l,s,c,u,o,r);return;case"select":h=i=l=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(o)||Te(e,t,o,null,a,s)}for(r in a)if(o=a[r],s=n[r],a.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(be=!0),d=o;break;case"defaultValue":o!==s&&(be=!0),l=o;break;case"multiple":o!==s&&(be=!0),i=o;default:o!==s&&Te(e,t,r,o,a,s)}t=l,n=i,a=h,d!=null?pl(e,!!n,d,!1):!!a!=!!n&&(t!=null?pl(e,!!n,t,!0):pl(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(l in n)if(r=n[l],n.hasOwnProperty(l)&&r!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Te(e,t,l,null,a,r)}for(i in a)if(r=a[i],o=n[i],a.hasOwnProperty(i)&&(r!=null||o!=null))switch(i){case"value":r!==o&&(be=!0),d=r;break;case"defaultValue":r!==o&&(be=!0),h=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:r!==o&&Te(e,t,i,r,a,o)}V0(e,d,h);return;case"option":for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&(f==="selected"?e.selected=!1:Te(e,t,f,null,a,d));for(s in a)d=a[s],h=n[s],a.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null)&&(s==="selected"?(d!==h&&(be=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Te(e,t,s,d,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x)&&Te(e,t,x,null,a,d);for(c in a)if(d=a[c],h=n[c],a.hasOwnProperty(c)&&d!==h&&(d!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:Te(e,t,c,d,a,h)}return;default:if(sb(t)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!a.hasOwnProperty(v)&&Vf(e,t,v,void 0,a,d);for(u in a)d=a[u],h=n[u],!a.hasOwnProperty(u)||d===h||d===void 0&&h===void 0||Vf(e,t,u,d,a,h);return}}for(var b in n)d=n[b],n.hasOwnProperty(b)&&d!=null&&!a.hasOwnProperty(b)&&Te(e,t,b,null,a,d);for(p in a)d=a[p],h=n[p],!a.hasOwnProperty(p)||d===h||d==null&&h==null||Te(e,t,p,d,a,h)}function e0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function c3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var r=n[a],o=r.transferSize,i=r.initiatorType,l=r.duration;if(o&&l&&e0(i)){for(i=0,l=r.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>l)break;var u=s.transferSize,p=s.initiatorType;u&&e0(p)&&(s=s.responseEnd,i+=u*(s<l?1:(l-c)/(s-c)))}if(--a,t+=8*(o+i)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kf=null,Ff=null;function Qs(e){return e.nodeType===9?e:e.ownerDocument}function t0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function J1(e,t,n,a){return n=Qs(n).createElement(e),n[Dt]=a,n[On]=t,Ut(n,e,t),Tt(n),n}function Zf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Gh=null;function u3(){var e=window.event;return e&&e.type==="popstate"?e===Gh?!1:(Gh=e,!0):(Gh=null,!1)}var Fb=typeof setTimeout=="function"?setTimeout:void 0,d3=typeof clearTimeout=="function"?clearTimeout:void 0,n0=typeof Promise=="function"?Promise:void 0,a0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Fb,p3=typeof queueMicrotask=="function"?queueMicrotask:typeof n0<"u"?function(e){return n0.resolve(null).then(e).catch(h3)}:Fb;function h3(e){setTimeout(function(){throw e})}function Co(e){return e==="head"}function r0(e,t){var n=t,a=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(r),zl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")qh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,qh(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[oc]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&qh(e.ownerDocument.body);n=r}while(n);zl(t)}function o0(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function ew(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var o=t[r];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function tw(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function nw(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Qf(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return nw(t,n,e)}function f3(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return nw(t,n,e)}function b3(e){return e.documentElement.clientHeight}function m3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function g3(e,t,n,a,r,o,i,l,s){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var d=c.defaultView,h=d.navigation&&d.navigation.transition,f=c.fonts.status;a();var x=[];if(f==="loaded"&&(b3(c),c.fonts.status==="loading"&&x.push(c.fonts.ready)),f=x.length,e!==null)for(var v=e.suspenseyImages,b=0,m=0;m<v.length;m++){var g=v[m];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(b+=fw(g),b>Hu){x.length=f;break}g=new Promise(m3.bind(g)),x.push(g)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(r,r),(h?Promise.allSettled([h.finished,d]):d).then(o,o);if(r(),h)return h.finished.then(o,o);o()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var d=c.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var f=d[h],x=f.effect,v=x.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(f),f=x.getKeyframes();for(var b=v=void 0,m=!0,g=0;g<f.length;g++){var y=f[g],w=y.width;if(v===void 0)v=w;else if(v!==w){m=!1;break}if(w=y.height,b===void 0)b=w;else if(b!==w){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&v!==void 0&&b!==void 0&&(x.setKeyframes(f),m=getComputedStyle(x.target,x.pseudoElement),m.width!==v||m.height!==b)&&(m=f[0],m.width=v,m.height=b,m=f[f.length-1],m.width=v,m.height=b,x.setKeyframes(f))}}i()},function(d){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&s(d)}finally{a(),r(),i()}}),u.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),l()}),u}catch{return a(),r(),i(),null}}function Jo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Jo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:_e({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Jo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],r=0;r<n.length;r++){var o=n[r].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[r])}return a};Jo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function aw(e){return{name:e,group:new Jo("group",e),imagePair:new Jo("image-pair",e),old:new Jo("old",e),new:new Jo("new",e)}}function Qn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Qn.prototype.addEventListener=function(e,t,n){var a=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(rw(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(r=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Ml(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:r}),Bn(this._fragmentFiber.child,!1,x3,e,l,a)}this._eventListeners=o}};function x3(e,t,n,a){return xt(e).addEventListener(t,n,a),!1}Qn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=rw(a,e,t,n),t!==-1)){var r=a[t];n=r.attachedListener;var o=r.cleanup;r=Ml(r.optionsOrUseCapture),Bn(this._fragmentFiber.child,!1,y3,e,n,r),a.splice(t,1),o!==null&&o()}};function y3(e,t,n,a){return xt(e).removeEventListener(t,n,a),!1}function Ml(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function i0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function rw(e,t,n,a){if(e.length===0)return-1;a=i0(a);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===t&&o.listener===n&&i0(o.optionsOrUseCapture)===a)return r}return-1}Qn.prototype.dispatchEvent=function(e){var t=hi(this._fragmentFiber);if(t===null)return!0;t=xt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var o=n[r];a.addEventListener(o.type,o.attachedListener,Ml(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(r=0;r<n.length;r++)o=n[r],a.removeEventListener(o.type,o.attachedListener,Ml(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Qn.prototype.focus=function(e){Bn(this._fragmentFiber.child,!0,ow,e,void 0,void 0)};function ow(e,t){return e.tag===6?!1:(e=xt(e),B3(e,t))}Qn.prototype.focusLast=function(e){var t=[];Bn(this._fragmentFiber.child,!0,Zb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!ow(t[n],e);n--);};function Zb(e,t){return t.push(e),!1}Qn.prototype.blur=function(){var e=hi(this._fragmentFiber);e!==null&&(e=xt(e),e=Qs(e).activeElement,e!==null&&Bn(this._fragmentFiber.child,!1,v3,e,void 0,void 0))};function v3(e,t){return e.tag===6?!1:(e=xt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Qn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Bn(this._fragmentFiber.child,!1,w3,e,void 0,void 0)};function w3(e,t){return e.tag===6||(e=xt(e),t.observe(e)),!1}Qn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Bn(this._fragmentFiber.child,!1,k3,e,void 0,void 0);for(var n=t=0;n<_a.length;n++){var a=_a[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):_a[t++]=a}_a.length=t}};function k3(e,t){return e.tag===6||(e=xt(e),t.unobserve(e)),!1}var _a=[],Yh=!1;function S3(e,t,n){_a.push({fragmentInstance:e,observer:t,instance:n}),Yh||(Yh=!0,O3(function(){Yh=!1;var a=_a;_a=[];for(var r=0;r<a.length;r++){var o=a[r];o.observer.unobserve(o.instance)}}))}Qn.prototype.getClientRects=function(){var e=[];return Bn(this._fragmentFiber.child,!1,N3,e,void 0,void 0),e};function N3(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=xt(e),t.push.apply(t,e.getClientRects());return!1}Qn.prototype.getRootNode=function(e){var t=hi(this._fragmentFiber);return t===null?this:xt(t).getRootNode(e)};Qn.prototype.compareDocumentPosition=function(e){var t=hi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Bn(this._fragmentFiber.child,!1,Zb,n,void 0,void 0);var a=xt(t);if(n.length===0){if(n=a,Ux(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=a=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=C0(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=xt(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=xt(n[0]),r=xt(n[n.length-1]);var o=Ux(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||T3(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function T3(e,t,n,a,r){var o=Po(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=t,t=hi(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Vh(n,o,Ix),t===null?t=!1:(Bn(t,!0,tC,o,n),o=Ji,Ji=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Vh(a,o,Ix),t===null?t=!1:(Bn(t,!0,nC,o,a),o=Ji,Xh=Ji=null,t=o!==null)),t):!1}function l0(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Qn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Bn(this._fragmentFiber.child,!1,Zb,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=C0(this._fragmentFiber);if(a=n?a[1]||a[0]||hi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=xt(a),l0(e,n);return}if(a=xt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var r=t[a];r.tag===6?(r=xt(r),l0(r,n)):xt(r).scrollIntoView(e),a+=n?-1:1}};function A3(e,t){return e=xt(e),iw(e,t),!1}function iw(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function lw(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.addEventListener(r.type,r.attachedListener,Ml(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<_a.length;l++){var s=_a[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(_a[i++]=s)}_a.length=i,o.observe(e)}),iw(e,t))}function C3(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.removeEventListener(r.type,r.attachedListener,Ml(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?S3(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Wf(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Wf(n),md(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function E3(e,t,n,a){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[oc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=ca(e.nextSibling),e===null)break}return null}function M3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ca(e.nextSibling),e===null))return null;return e}function sw(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ca(e.nextSibling),e===null))return null;return e}function Pf(e){return e.data==="$?"||e.data==="$~"}function Qb(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function R3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ca(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Jf=null;function s0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ca(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function c0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function B3(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function O3(e){a0(function(){a0(function(t){return e(t)})})}function cw(e,t,n){switch(t=Qs(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function uw(e,t,n){for(var a in n){var r=n[a];n.hasOwnProperty(a)&&r!=null&&Te(e,t,a,null,l3,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ja&&(e.onclick=null),md(e)}function qh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);md(e)}var ua=new Map,u0=new Set;function Ws(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Lr=ve.d;ve.d={f:z3,r:_3,D:D3,C:L3,L:H3,m:$3,X:I3,S:U3,M:j3};function z3(){var e=Lr.f(),t=Rd();return e||t}function _3(e){var t=Dl(e);t!==null&&t.tag===5&&t.type==="form"?Fv(t):Lr.r(e)}var Ul=typeof document>"u"?null:document;function dw(e,t,n){var a=Ul;if(a&&typeof t=="string"&&t){var r=ia(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),u0.has(r)||(u0.add(r),e={rel:e,crossOrigin:n,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),Ut(t,"link",e),Tt(t),a.head.appendChild(t)))}}function D3(e){Lr.D(e),dw("dns-prefetch",e,null)}function L3(e,t){Lr.C(e,t),dw("preconnect",e,t)}function H3(e,t,n){Lr.L(e,t,n);var a=Ul;if(a&&e&&t){var r='link[rel="preload"][as="'+ia(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+ia(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+ia(n.imageSizes)+'"]')):r+='[href="'+ia(e)+'"]';var o=r;switch(t){case"style":o=Rl(e);break;case"script":o=Il(e)}if(!(ua.has(o)||(e=_e({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ua.set(o,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(dc(o))||t==="script"&&a.querySelector(pc(o))))){var i=a.createElement("link");Ut(i,"link",e),t==="style"&&(i[qu]=!0,i.onload=i.onerror=function(){I0(i)}),Tt(i),a.head.appendChild(i)}}}function $3(e,t){Lr.m(e,t);var n=Ul;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+ia(a)+'"][href="'+ia(e)+'"]',o=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Il(e)}if(!ua.has(o)&&(e=_e({rel:"modulepreload",href:e},t),ua.set(o,e),n.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(pc(o)))return}a=n.createElement("link"),Ut(a,"link",e),Tt(a),n.head.appendChild(a)}}}function U3(e,t,n){Lr.S(e,t,n);var a=Ul;if(a&&e){var r=dl(a).hoistableStyles,o=Rl(e);t=t||"default";var i=r.get(o);if(!i){var l={loading:0,preload:null};if(i=a.querySelector(dc(o)))l.loading=5;else{e=_e({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ua.get(o))&&Wb(e,n);var s=i=a.createElement("link");Tt(s),Ut(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Du(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:l},r.set(o,i)}}}function I3(e,t){Lr.X(e,t);var n=Ul;if(n&&e){var a=dl(n).hoistableScripts,r=Il(e),o=a.get(r);o||(o=n.querySelector(pc(r)),o||(e=_e({src:e,async:!0},t),(t=ua.get(r))&&Pb(e,t),o=n.createElement("script"),Tt(o),Ut(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function j3(e,t){Lr.M(e,t);var n=Ul;if(n&&e){var a=dl(n).hoistableScripts,r=Il(e),o=a.get(r);o||(o=n.querySelector(pc(r)),o||(e=_e({src:e,async:!0,type:"module"},t),(t=ua.get(r))&&Pb(e,t),o=n.createElement("script"),Tt(o),Ut(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function d0(e,t,n,a){var r=(r=uo.current)?Ws(r):null;if(!r)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Rl(n.href),t=dl(r).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Rl(n.href);var o=dl(r).hoistableStyles,i=o.get(e);if(i||(r=r.ownerDocument||r,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=r.querySelector(dc(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ua.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ua.set(e,o)),G3(r,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Il(n),t=dl(r).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Rl(e){return'href="'+ia(e)+'"'}function dc(e){return'link[rel="stylesheet"]['+e+"]"}function pw(e){return _e({},e,{"data-precedence":e.precedence,precedence:null})}function G3(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[qu]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[qu]=!0,t.onload=t.onerror=I0.bind(null,t),Ut(t,"link",n),Tt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Il(e){return'[src="'+ia(e)+'"]'}function pc(e){return"script[async]"+e}function p0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+ia(n.href)+'"]');if(a)return t.instance=a,Tt(a),a;var r=_e({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Tt(a),Ut(a,"style",r),Du(a,n.precedence,e),t.instance=a;case"stylesheet":r=Rl(n.href);var o=e.querySelector(dc(r));if(o)return t.state.loading|=4,t.instance=o,Tt(o),o;a=pw(n),(r=ua.get(r))&&Wb(a,r),o=(e.ownerDocument||e).createElement("link"),Tt(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Ut(o,"link",a),t.state.loading|=4,Du(o,n.precedence,e),t.instance=o;case"script":return o=Il(n.src),(r=e.querySelector(pc(o)))?(t.instance=r,Tt(r),r):(a=n,(r=ua.get(o))&&(a=_e({},n),Pb(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Tt(r),Ut(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Du(a,n.precedence,e));return t.instance}function Du(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,o=r,i=0;i<a.length;i++){var l=a[i];if(l.dataset.precedence===t)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Wb(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Pb(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Lu=null;function h0(e,t,n){if(Lu===null){var a=new Map,r=Lu=new Map;r.set(n,a)}else r=Lu,a=r.get(n),a||(a=new Map,r.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var o=n[r];if(!(o[oc]||o[Dt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=a.get(i);l?l.push(o):a.set(i,[o])}}return a}function eb(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Y3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function f0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function hw(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function fw(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function b0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=fw(t),e.suspenseyImages.push(t)),e=V3.bind(e),t.decode().then(e,e))}function q3(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=Rl(a.href),o=t.querySelector(dc(r));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ps.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Tt(o);return}o=t.ownerDocument||t,a=pw(a),(r=ua.get(r))&&Wb(a,r),o=o.createElement("link"),Tt(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Ut(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ps.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Hu=0;function X3(e,t){return e.stylesheets&&e.count===0&&$u(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&$u(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Hu===0&&(Hu=62500*c3());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$u(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Hu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function bw(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)$u(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ps(){this.count--,bw(this)}function V3(){this.imgCount--,bw(this)}var hd=null;function $u(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,hd=new Map,t.forEach(K3,e),hd=null,Ps.call(e))}function K3(e,t){if(!(t.state.loading&4)){var n=hd.get(e);if(n)var a=n.get(null);else{n=new Map,hd.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var i=r[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}r=t.instance,i=r.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,r),n.set(i,r),this.count++,a=Ps.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Bl={$$typeof:Pa,Provider:null,Consumer:null,_currentValue:ei,_currentValue2:ei,_threadCount:0};function F3(e,t,n,a,r,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xh(0),this.hiddenUpdates=xh(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function mw(e,t,n,a,r,o,i,l,s,c,u,p){return e=new F3(e,t,n,i,s,c,u,p,l),t=1,o===!0&&(t|=24),o=Mn(3,null,null,t),e.current=o,o.stateNode=e,t=xb(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},wb(o),e}function gw(e){return e?(e=ll,e):ll}function xw(e,t,n,a,r,o){r=gw(r),a.context===null?a.context=r:a.pendingContext=r,a=ho(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=fo(e,a,t),n!==null&&(Rn(n,e,t),Rs(n,e,t))}function m0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Jb(e,t){m0(e,t),(e=e.alternate)&&m0(e,t)}function yw(e){if(e.tag===13||e.tag===31){var t=mi(e,67108864);t!==null&&Rn(t,e,67108864),Jb(e,67108864)}}function g0(e){if(e.tag===13||e.tag===31){var t=Fn();t=ib(t);var n=mi(e,t);n!==null&&Rn(n,e,t),Jb(e,t)}}var Ol=!0;function Z3(e,t,n,a){var r=W.T;W.T=null;var o=ve.p;try{ve.p=2,em(e,t,n,a)}finally{ve.p=o,W.T=r}}function Q3(e,t,n,a){var r=W.T;W.T=null;var o=ve.p;try{ve.p=8,em(e,t,n,a)}finally{ve.p=o,W.T=r}}function em(e,t,n,a){if(Ol){var r=tb(a);if(r===null)jh(e,t,a,fd,n),x0(e,a);else if(P3(r,e,t,n,a))a.stopPropagation();else if(x0(e,a),t&4&&-1<W3.indexOf(e)){for(;r!==null;){var o=Dl(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Zo(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Kn(i);l.entanglements[1]|=s,i&=~s}ir(o),(ye&6)===0&&(sd=Xn()+500,uc(0,!1))}}break;case 31:case 13:l=mi(o,2),l!==null&&Rn(l,o,2),Rd(),Jb(o,2)}if(o=tb(a),o===null&&jh(e,t,a,fd,n),o===r)break;r=o}r!==null&&a.stopPropagation()}else jh(e,t,a,null,n)}}function tb(e){return e=cb(e),tm(e)}var fd=null;function tm(e){if(fd=null,e=Po(e),e!==null){var t=tc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=N0(t),e!==null)return e;e=null}else if(n===31){if(e=T0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fd=e,null}function vw(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dC()){case B0:return 2;case O0:return 8;case Yu:case pC:return 32;case z0:return 268435456;default:return 32}default:return 32}}var nb=!1,xo=null,yo=null,vo=null,Js=new Map,ec=new Map,ao=[],W3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function x0(e,t){switch(e){case"focusin":case"focusout":xo=null;break;case"dragenter":case"dragleave":yo=null;break;case"mouseover":case"mouseout":vo=null;break;case"pointerover":case"pointerout":Js.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ec.delete(t.pointerId)}}function ys(e,t,n,a,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[r]},t!==null&&(t=Dl(t),t!==null&&yw(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function P3(e,t,n,a,r){switch(t){case"focusin":return xo=ys(xo,e,t,n,a,r),!0;case"dragenter":return yo=ys(yo,e,t,n,a,r),!0;case"mouseover":return vo=ys(vo,e,t,n,a,r),!0;case"pointerover":var o=r.pointerId;return Js.set(o,ys(Js.get(o)||null,e,t,n,a,r)),!0;case"gotpointercapture":return o=r.pointerId,ec.set(o,ys(ec.get(o)||null,e,t,n,a,r)),!0}return!1}function ww(e){var t=Po(e.target);if(t!==null){var n=tc(t);if(n!==null){if(t=n.tag,t===13){if(t=N0(n),t!==null){e.blockedOn=t,qx(e.priority,function(){g0(n)});return}}else if(t===31){if(t=T0(n),t!==null){e.blockedOn=t,qx(e.priority,function(){g0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Uu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=tb(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);rf=a,n.target.dispatchEvent(a),rf=null}else return t=Dl(n),t!==null&&yw(t),e.blockedOn=n,!1;t.shift()}return!0}function y0(e,t,n){Uu(e)&&n.delete(t)}function J3(){nb=!1,xo!==null&&Uu(xo)&&(xo=null),yo!==null&&Uu(yo)&&(yo=null),vo!==null&&Uu(vo)&&(vo=null),Js.forEach(y0),ec.forEach(y0)}function yu(e,t){e.blockedOn===t&&(e.blockedOn=null,nb||(nb=!0,yt.unstable_scheduleCallback(yt.unstable_NormalPriority,J3)))}var vu=null;function v0(e){vu!==e&&(vu=e,yt.unstable_scheduleCallback(yt.unstable_NormalPriority,function(){vu===e&&(vu=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(tm(a||n)===null)continue;break}var o=Dl(n);o!==null&&(e.splice(t,3),t-=3,wf(o,{pending:!0,data:r,method:n.method,action:a},a,r))}}))}function zl(e){function t(s){return yu(s,e)}xo!==null&&yu(xo,e),yo!==null&&yu(yo,e),vo!==null&&yu(vo,e),Js.forEach(t),ec.forEach(t);for(var n=0;n<ao.length;n++){var a=ao[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ao.length&&(n=ao[0],n.blockedOn===null);)ww(n),n.blockedOn===null&&ao.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var r=n[a],o=n[a+1],i=r[On]||null;if(typeof o=="function")i||v0(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,i=o[On]||null)l=i.formAction;else if(tm(r)!==null)continue}else l=i.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),v0(n)}}}function kw(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return r=i})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function nm(e){this._internalRoot=e}zd.prototype.render=nm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Fn();xw(n,a,e,t,null,null)};zd.prototype.unmount=nm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xw(e.current,2,null,e,null,null),Rd(),t[_l]=null}};function zd(e){this._internalRoot=e}zd.prototype.unstable_scheduleHydration=function(e){if(e){var t=U0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ao.length&&t!==0&&t<ao[n].priority;n++);ao.splice(n,0,e),n===0&&ww(e)}};var w0=k0.version;if(w0!=="19.3.1")throw Error(z(527,w0,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=eC(t),e=e!==null?A0(e):null,e=e===null?null:e.stateNode,e};var e5={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:W,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(vs=__REACT_DEVTOOLS_GLOBAL_HOOK__,!vs.isDisabled&&vs.supportsFiber))try{nc=vs.inject(e5),Vn=vs}catch{}var vs;_d.createRoot=function(e,t){if(!S0(e))throw Error(z(299));var n=!1,a="",r=n1,o=a1,i=r1;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=mw(e,1,!1,null,null,n,a,null,r,o,i,kw),e[_l]=t.current,Kb(e),new nm(t)};_d.hydrateRoot=function(e,t,n){if(!S0(e))throw Error(z(299));var a=!1,r="",o=n1,i=a1,l=r1,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=mw(e,1,!0,t,n??null,a,r,s,o,i,l,kw),t.context=gw(null),n=t.current,a=Fn(),a=ib(a),r=ho(a),r.callback=null,fo(n,r,a),n=a,t.current.lanes=n,rc(t,n),ir(t),e[_l]=t.current,Kb(e),new zd(t)};_d.version="19.3.1"});var Aw=Xa((ID,Tw)=>{"use strict";function Nw(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nw)}catch(e){console.error(e)}}Nw(),Tw.exports=Sw()});var yk=Xa(Dd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V5=Symbol.for("react.transitional.element"),K5=Symbol.for("react.fragment");function xk(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var r in t)r!=="key"&&(n[r]=t[r])}else n=t;return t=n.ref,{$$typeof:V5,type:e,key:a,ref:t!==void 0?t:null,props:n}}Dd.Fragment=K5;Dd.jsx=xk;Dd.jsxs=xk});var T=Xa((S7,vk)=>{"use strict";vk.exports=yk()});var tx=S(I(),1),kA=S(Aw(),1);var Cw=`/* Labels wrap in place. Each arrow occupies its own column, even at double text size. */
.hb-dependency, .hb-graph-data, .hb-graph-toggle { overflow-wrap: anywhere; min-width: 0; }
.hb-dependency { display: grid; grid-template-columns: minmax(0, 1fr); gap: .5em; }
.hb-branch { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); align-items: center; }
.hb-job, .hb-dependent span { padding: .4em; border-radius: .5em; background: var(--hb-well); }
.hb-job { border: 1px solid var(--hb-line); }
.hb-job[data-failed=true] { border: 2px solid currentColor; background: var(--hb-accent-soft); }
.hb-branches { display: grid; gap: .25em; text-align: center; }
.hb-dependent { display: grid; grid-template-columns: 1.6em minmax(0, 1fr); align-items: center; text-align: left; }
.hb-dependent svg { width: 100%; }
.hb-sequence { min-width: 0; overflow-wrap: anywhere; }
.hb-actors { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); text-align: center; }
.hb-actors strong { margin: 0 .1em; background: var(--hb-well); border-radius: .35em; }
.hb-sequence ol { list-style: none; margin: 0; padding: 0; }
.hb-sequence li { padding-top: .5em; border-bottom: 1px solid var(--hb-line); }
.hb-sequence svg { display: block; }
.hb-graph-data { white-space: pre-wrap; font-size: inherit; }
.hb-graph-toggle {
  align-self: flex-start; max-width: 100%; color: inherit; background: var(--hb-well); font: inherit;
  border: 1px solid currentColor; border-radius: .5em; padding: .4em .7em; cursor: pointer;
}
.hb-graph-toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

/* The same day always lands at the same x, including a diamond at either endpoint. */
.hb-gantt { display: grid; gap: .5em; min-width: 0; overflow-wrap: anywhere; padding-inline: .6em; }
.hb-gantt-axis { display: flex; justify-content: space-between; gap: .5em; }
.hb-gantt-axis span:last-child { text-align: right; }
.hb-gantt-row { border-top: 1px solid var(--hb-line); padding-top: .4em; }
.hb-gantt-track { position: relative; height: .7em; margin-block: .4em; background: var(--hb-well); }
.hb-gantt-track span { position: absolute; height: 100%; background: currentColor; }
.hb-gantt-milestone { width: .7em; transform: translateX(-50%) rotate(45deg); }
`;var Ew=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
   Colours come from Hermes's own theme variables, so blocks follow the active theme (built in or installed) and light
   and dark mode. A theme only gives Hermes a few seed colours; Hermes mixes them into its --ui-* variables, and its own
   buttons, lines and cards use those. Blocks read the same variables, so they match any theme without knowing its
   name. Each one keeps a fallback, for older hosts and pages drawn outside Hermes. */
/* Type follows the chat. Hermes Desktop keeps a reply's text size in --conversation-text-font-size (14px at 100%,
   times the reader's text-size setting), and --hb-px is one pixel of it. Every size in the blocks is written
   calc(N * var(--hb-px, 1px)), so a board at 150% is the board at 100% made 1.5x, its tables and paragraphs too.
   Where the variable is missing (hermes dashboard, a page, anything drawn outside a board) N px is exactly what
   always shipped. The unit never drops below 1px: smaller chat text (compact density, a text size under 100%)
   leaves a board at the size it always drew, bigger text still grows it. The host draws three pieces beside a board
   rather than inside it, the drawing note, the living row and the send note, so they carry the unit too. Measured
   in real Chrome by tests/test_text_scale_chrome.py. */
.hb-blocks, .hb-tag, .hb-state, .hb-live, .hb-send-note { --hb-px: max(1px, calc(var(--conversation-text-font-size, 14px) / 14)); }
.hb-blocks {
  --hb-ink: var(--foreground, #1f2328);
  --hb-ink-2: var(--ui-text-secondary, color-mix(in srgb, var(--hb-ink) 80%, transparent));
  --hb-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-ink) 55%, transparent));
  --hb-line: var(--ui-stroke-tertiary, color-mix(in srgb, var(--hb-ink) 10%, transparent));
  --hb-card: var(--ui-bg-card, color-mix(in srgb, var(--hb-ink) 3%, transparent));
  --hb-well: var(--ui-bg-quaternary, color-mix(in srgb, var(--hb-ink) 6%, transparent));
  /* The theme's accent: Hermes's own controls use --ui-accent. Some themes keep a pale "primary" for text on dark
     chrome (Midnight, Ember, Mono, Slate), so the primary is only the fallback. */
  --hb-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-accent-soft: color-mix(in srgb, var(--hb-accent) 13%, transparent);
  --hb-accent-ink: color-mix(in srgb, var(--hb-accent) 85%, var(--hb-ink));
  /* Text on a solid accent fill: Hermes picks black or white to read on the theme's accent; white only as a fallback. */
  --hb-on-accent: var(--dt-midground-foreground, #fff);
  --hb-good: var(--ui-success, #1a7f37);
  --hb-warn: #c2410c;
  /* A red for a value in a bad band (a load over its limit): the theme's destructive colour. */
  --hb-bad: var(--ui-danger, var(--dt-destructive, #b42318));
  /* The page behind the blocks, for the few marks that must hide what's under them (a progress checkpoint). */
  --hb-surface: var(--background, Canvas);
  /* A raised card (a chart's hover card). */
  --hb-shadow: 0 8px 28px rgba(15, 20, 30, 0.14), 0 1px 3px rgba(15, 20, 30, 0.1);
  /* One curve for everything that moves: transform, opacity and entrance animations. A colour or border
     fade keeps the browser's own ease, which is right for a tint. */
  --hb-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  /* Series colours in the order they are handed out, checked so neighbours stay apart for colour-blind readers:
     blue, amber, green, violet, cyan, red, lime, pink. */
  --hb-chart-1: #4f7cff;
  --hb-chart-2: #f59e0b;
  --hb-chart-3: #10b981;
  --hb-chart-4: #8b5cf6;
  --hb-chart-5: #06b6d4;
  --hb-chart-6: #ef4444;
  --hb-chart-7: #84cc16;
  --hb-chart-8: #ec4899;

  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 8px 0;
  /* A board stops at a comfortable reading width on a wide screen. A host can lift this cap when it gives
     the board a whole page or wide pane. */
  max-width: 1100px;
  color: var(--hb-ink);
  font-family: var(--dt-font-sans, inherit);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
}
/* A host that gives a board a wide page or pane can opt into filling that space; chat leaves the 1100px
   reading width unchanged. */
[data-hb-fill] .hb-blocks, .hb-blocks[data-hb-fill] { max-width: none; }
/* Dark mode (Hermes puts .dark on the page): the warning orange lightened to read on a dark background, a deeper
   shadow. */
.dark .hb-blocks {
  --hb-warn: #f0883e;
  --hb-bad: var(--ui-danger, var(--dt-destructive, #f0796c));
  --hb-shadow: 0 8px 28px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.4);
}
/* A stronger line, for chart axes, checkboxes and inputs. */
.hb-blocks { --hb-line-strong: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-ink) 18%, transparent)); }
.hb-blocks * { box-sizing: border-box; }
/* The chat wraps text "anywhere", which lets a label in a flex row shrink to one letter per line. Blocks wrap only
   between words (long words still break when they must). */
.hb-blocks { overflow-wrap: break-word; }
/* The chat's prose styles give images, figures and tables their own margins; blocks place their own. */
.hb-blocks img, .hb-blocks figure, .hb-blocks table { margin: 0; }
/* Block placement: a board puts a block off the left by drawing it inside a .hb-place box, which fills the column
   or cell just as the block did and keeps a plain block layout inside. That is the point: a block in a plain block
   context sizes exactly as it sized unwrapped (a capped card stays its cap, a fit-content table keeps hugging), and
   the auto margin then shares out only the space the block left over. A block that fills the width (a long line, a
   table card, prose) shifts by nothing. Never auto-margin a block in a flex column: the margin stops the stretch
   and the block collapses to its content. Left is how blocks sit already, so a board with no ask anywhere grows no
   .hb-place at all.
   The two classes compound on purpose: a block's own root reset (.hb-chart { margin: 0 } in chart.css, the host's
   figure margin in the line above) ties a single placement class on specificity and wins on load order alone \u2014
   block css is joined after tokens. Compounded, the ask (0,2,0) outranks every root reset (0,1,0 and 0,1,1), so a
   chart asked to center centers like every other card (measured in real Chrome: symmetric margins, never flush
   left). Placed cards keep the width caps their own rules give them; those are duplicated through the wrapper in
   each block's css. */
.hb-place { display: flow-root; }
.hb-place.hb-place-center > * { margin-inline: auto; }
.hb-place.hb-place-right > * { margin-inline-start: auto; margin-inline-end: 0; }
/* Text voice: how the words inside a block read (the model's \`text_align\`, the block's word or the board's
   default). The voice is a class on the block's wrapper and reaches the words by inheritance; a text-align only
   moves words that sit in a line box filling the available width, so where a block keeps its words in a
   shrink-wrapped box, the voice first opens that box (below). The box stays exactly where placement put it, and
   only blocks whose draw is words (heading, text, stat, callout) ever carry it. Left is how words read anyway,
   so a board with no ask grows no class and no wrapper. */
.hb-ta-center { text-align: center; }
.hb-ta-right { text-align: right; }
/* The line width a voice needs: text-align is no property of a shrink-wrapped flex item \u2014 a body that hugs its
   words has no free line for the words to travel on. heading and text are block boxes that already fill their
   column; a lone stat card fills its column and its label, value and change lines stretch across the card; only
   the callout sets its words in a non-growing body beside the fixed icon, so where a voice asks, that body is
   opened to the row beside the icon. Scoped to the voice classes on purpose: a callout nobody asked about keeps
   every rect it always had. A new text-bearing kind joins TEXT_BEARING (core/Blocks.tsx) only once its words
   measure at their voice in the Chrome probe (tests/test_layout_alignment.py). */
.hb-ta-center .hb-callout-body, .hb-ta-right .hb-callout-body { flex: 1 1 auto; min-width: 0; }
/* A placed kpis row (maintainer note 2): the cards are no ordinary card \u2014 the row is one grid whose auto-fill
   tracks eat the whole column and park the cards left, so an auto margin on a box that wide never moves
   (and the wrapper, display:flow-root, fills the width by design). Placed, the empty tracks collapse
   (auto-fit) and the used ones gather where the ask put them; the grid's box keeps filling the column and a
   card's own rects stay exactly as the unplaced row measured them. Left asks grow no wrapper at all, so the
   shipped default row is untouched by these rules \u2014 every selector here sits under a placement class. */
.hb-place.hb-place-center > .hb-kpis,
.hb-place.hb-place-right > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-kpis { justify-content: end; }
/* The follow-up strip: the quiet line of taps (core/FollowUps.tsx) a board grows when its envelope offers
   follow-ups. The row is width:0 + min-width:100% on purpose \u2014 the same trick a shipped tools row uses:
   it fills the board's column without ever contributing its own width to a fit-content hug, so the strip can
   never widen a board that hugs. Pills WRAP their labels and the row WRAPS its pills: the whole message is the
   point of the tap, so no board is too narrow to read one \u2014 height may grow, width never, nothing clips, no
   nowrap and no ellipsis. Pinned in real Chrome by tests/test_follow_ups_chrome.py. */
.hb-followups {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 8px;
  width: 0;
  min-width: 100%;
  box-sizing: border-box;
  padding: 2px 0 0;
}
.hb-followups .hb-pill {
  flex: 0 1 auto;
  min-width: 0;
  min-height: 28px;
  padding: 4px 12px;
  font-size: calc(12 * var(--hb-px, 1px));
}
.hb-followups .hb-followup-label { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
/* The word the strip says is only ever the host's own answer to the LAST tap (core/FollowUps.tsx), and it
   follows the row's rule: WRAP, never clip \u2014 height may grow, width never. At rest it carries no text and
   costs the board nothing. */
.hb-followups-said {
  flex: 0 1 auto;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
}

/* The provenance footer: one quiet line a board grows under itself. It speaks only the board's own source
   data that the flow has not already shown \u2014 a board drawing a source block says its sources there, once,
   and the line echoes nothing (maintainer note 2026-11-25) \u2014 plus, when and only when the plugin host itself
   knows this view keeps refreshing (a kept dashboard), the word Live, which stands alone when the page has
   no source block at all (Today's shape). Nothing new is asked of the model; the parts are plain spans of
   the line's own voice. The badge always carries its word; colour (the existing good green for Live) only
   sits beside it. A board with nothing to say and no live host never grows this node at all. */
.hb-provenance {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin-top: 2px;
  font-size: calc(11.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-provenance-dot { opacity: 0.7; }
.hb-provenance-badge {
  padding: 0 7px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  font-size: calc(10.5 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
.hb-provenance-badge[data-live="live"] {
  color: var(--hb-good);
  border-color: color-mix(in srgb, var(--hb-good) 45%, transparent);
}
`;var Mw=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
/* A block that threw while drawing: a quiet one-line note in its place (core/Blocks.tsx). */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-block-failed, :is(.hb-blocks, .hb-tag) p.hb-block-failed {
  margin: 0;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
/* Cards */
.hb-card {
  background: var(--hb-card);
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  padding: 14px 16px;
}
.hb-card-title {
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: calc(22 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}
/* Chips */
.hb-chip {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-chip-soft { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-chip-good { background: color-mix(in srgb, var(--hb-good) 14%, transparent); color: var(--hb-good); }
.hb-chip-warn { background: color-mix(in srgb, var(--hb-warn) 13%, transparent); color: var(--hb-warn); }
.hb-chip-plain { background: var(--hb-well); color: var(--hb-ink-2); }
/* Pill buttons that act (actions, button, a form's Send): soft for buttons in a reply, solid for a form's Send. */
.hb-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  max-width: 100%;
  padding: 7px 14px;
  border: 0;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s var(--hb-ease-out);
}
.hb-pill svg { flex: none; }
.hb-pill:hover { background: color-mix(in srgb, var(--hb-accent) 22%, transparent); }
.hb-pill:active { transform: scale(0.97); }
.hb-pill:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-pill-solid { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-pill-solid:hover { background: color-mix(in srgb, var(--hb-accent) 86%, #000); }
.hb-pill:disabled { opacity: 0.45; cursor: default; transform: none; }
.hb-pill-solid:disabled:hover { background: var(--hb-accent); }
/* Motion: a panel appearing (section, tabs, photo overlay) and a bar growing (bar, progress). */
.hb-appear { animation: hb-appear 0.22s var(--hb-ease-out); }
@keyframes hb-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-grow { from { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) {
  .hb-pill { transition: none; }
  .hb-appear { animation: none; }
}
`;var Rw=`/* The block tag's own states */
.hb-state {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
  padding: 10px 14px;
  max-width: 100%;
  border-radius: 14px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 5%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-pulse { animation: hb-pulse 1.2s ease-in-out infinite; }
@keyframes hb-pulse { 50% { opacity: 0.45; } }
@media (prefers-reduced-motion: reduce) {
  .hb-pulse { animation: none; }
}

/* --- Living Boards ---------------------------------------------------------------------------
   The quiet row a live board says under itself, and the pointer a later tag of the same address
   draws instead of a second board. Both sit OUTSIDE .hb-blocks (the board's own DOM is untouched)
   and animate nothing: with no motion of their own there is nothing for prefers-reduced-motion
   to still. Colors ride the app's own variables with fallbacks, as the chrome row's do. */
.hb-live {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  align-items: center;
  margin-top: 10px;
  padding: 6px 10px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 10%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--background, #ffffff) 60%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.hb-live-line { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-live-mark { color: var(--ui-success, #1a7f37); }
.hb-live-version { font-weight: 600; color: var(--foreground, #1f2328); }
.hb-live-addr {
  font-family: ui-monospace, monospace;
  font-size: calc(11 * var(--hb-px, 1px));
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-live-history, .hb-live-back, .hb-link-chip {
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 1px 10px;
  cursor: pointer;
}
.hb-live-history[aria-pressed="true"], .hb-link-chip[aria-expanded="true"] {
  border-color: var(--theme-primary, #e0a83c);
  color: var(--foreground, #1f2328);
}
.hb-links { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-links-label { font-style: italic; }
.hb-link { display: contents; }
.hb-linked {
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  border: 1px dashed color-mix(in srgb, var(--foreground, #1f2328) 22%, transparent);
  border-radius: 10px;
}
.hb-linked-head {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
.hb-linked-gone { color: var(--ui-text-tertiary, #6b7280); font-style: italic; }
.hb-live-pointer {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin: 6px 0;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
/* Export affordance (host/ExportChrome.tsx): deterministic host acts \u2014 a chart's PNG (the SVG kinds and
   the DOM-drawn bars alike), a table's CSV, and the whole board's Markdown (from the ONE host writer, the
   /blocks/<id>/markdown door) or JSON (the stored envelope the page already holds). The board menu sits in
   the tag's top corner, in ONE STACK with #72's expand button: the expand owns the
   very top (6px), the board menu rides below it (42px), its popover below both (74px) \u2014 all at the tag's right
   edge, never sharing a spot. A block's own corner control (host/ExportChrome.tsx cornerOf) knows this stack's
   width and band and slides LEFT of it, clamped inside its own block. The per-block corner buttons live in a layer OUTSIDE .hb-blocks: the
   board's drawing stays exactly what it always was, the one mounted instance is never re-rendered by the
   chrome, and the walk pairs data with the elements the reader is looking at. Every exportable block's
   button is ALWAYS in the DOM and in the tab order (keyboard readers reach it without a mouse); at rest
   it is merely invisible and unreachable to the pointer (opacity 0, pointer-events none \u2014 neither keeps
   focus away), and the pointer lights its corner while any focus, especially a keyboard one, shows it
   whole. The menu's word (a failure) and the corner's word (no 2D painting here) WRAP: they may grow
   taller, never wider than their box, the rule every status word here keeps. Controls sit outside
   .hb-blocks, so --hb-* tokens are undefined here: the app tokens, with fallbacks. The tag itself takes
   position:relative and no part in layout beyond what it had \u2014 it only anchors the layer and the menu. */
.hb-export {
  position: absolute;
  top: 42px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}

/* Expand / full-screen board (host/BlockTag.tsx): the images strip's full-size overlay pattern, raised to a
   whole board \u2014 the photo scrim's own numbers (fixed, same z, same appear animation) and the same way of
   closing (Escape, the scrim, a close control). One honest correction: a stateless photo may be re-drawn at
   full size, a board may not \u2014 its blocks carry live state. So the host wrapper (.hb-board-host) is a plain
   block container at rest, costing the inline board nothing, and IS the dialog while expanded: the ONE drawn
   .hb-blocks is lifted into it, not duplicated, and settles back into flow on close. The control lives
   OUTSIDE .hb-blocks and out of flow (absolute); it stays quiet until the pointer is on the board or the key
   reaches it. Inside the dialog the board's 1100px reading cap lifts, so full-width blocks ride the wider
   container, while every .hb-blocks > X cap (the 720px cards, the fit-content table) is the board's own rule
   and keeps its number in both views. Chrome measures exactly that (tests/test_expand_fullscreen.py). */
.hb-tag { position: relative; }
.hb-expand {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}
.hb-tag:hover .hb-expand, .hb-expand:focus-visible { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .hb-expand { transition: none; }
}
.hb-board-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
}
/* The wider container, in the ONE shipped rule: the expanded board box is a single element \u2014 it sheds the
   reading cap and its margin (folded into the panel's own padding) and carries the paper of its own accord.
   The caps are .hb-blocks > X rules, scoped to the blocks themselves \u2014 this selector reaches none of them. */
.hb-board-overlay .hb-blocks {
  box-sizing: border-box;
  width: min(1600px, 100%);
  max-width: none;
  max-height: 100%;
  overflow: auto;
  margin: 0;
  padding: 24px;
  border-radius: 16px;
  background: var(--background, Canvas);
}
/* The expanded box caps its height and scrolls, so its blocks keep their own height: as flex items they would
   otherwise shrink to fit, and a card that clips its overflow (a table) collapses to a thin strip. */
.hb-board-overlay .hb-blocks > *,
.hb-board-overlay .hb-blocks > .hb-slot > * { flex-shrink: 0; }  /* a slot draws no box: its block is the item */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }

.hb-tag:hover .hb-export, .hb-export:focus-visible, .hb-export[aria-expanded="true"] { opacity: 1; }
.hb-export-menu {
  position: absolute;
  top: 74px;
  right: 6px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 150px;
  max-width: 240px;
  padding: 4px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 10px;
  background: var(--background, #ffffff);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}
.hb-export-menu > button {
  display: block;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--foreground, #1f2328);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-export-menu > button:hover, .hb-export-menu > button:focus-visible {
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-export-failed {
  padding: 4px 10px 6px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-export-layer { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.hb-export-btn {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 88%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;              /* invisible at rest, never in the pointer's way \u2014 and still in the tab order */
  pointer-events: none;
}
.hb-export-btn.lit, .hb-export-btn:hover, .hb-export-btn:focus-visible {
  opacity: 1;
  pointer-events: auto;
  color: var(--foreground, #1f2328);
  background: var(--background, #ffffff);
}
.hb-export-said {
  position: absolute;
  max-width: 220px;
  padding: 4px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 90%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. It sits in the
   reply beside the board, outside .hb-blocks and .hb-tag, and is a div, not a paragraph, so the host rules for
   reply paragraphs (their font size and gap) never reach it. */
.hb-send-note { margin: 6px 2px 0; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var Bw=`/* Small pieces: heading, text, divider, badge, link, image, bar */
.hb-heading { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; margin-top: 4px; }
.hb-text { color: var(--hb-ink-2); }
.hb-text strong { color: var(--hb-ink); font-weight: 650; }
.hb-divider { height: 1px; background: var(--hb-line); margin: 2px 0; }

.hb-badge { display: flex; align-items: center; }
.hb-link a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-accent-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.hb-image { margin: 0; display: flex; flex-direction: column; gap: 6px; }
.hb-image img {
  display: block;
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-well);
}
.hb-image figcaption { padding: 0 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-bar { display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: 11px 14px; }
.hb-bar-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: calc(13 * var(--hb-px, 1px)); }
.hb-bar-label { flex: 1 0 auto; font-weight: 600; color: var(--hb-ink-2); }
.hb-bar-amount { color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-bar-track { height: 8px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
.hb-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-bar-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
@media (prefers-reduced-motion: reduce) {
  .hb-bar-fill { animation: none; }
}
`;var Ow=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-source a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.hb-source-list { display: flex; flex-direction: column; gap: 5px; }
.hb-source-head { color: var(--hb-ink-2); font-weight: 600; }
.hb-source-rows { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-source-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px; min-width: 0; }
.hb-source-n { color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-source-kind {
  padding: 1px 6px; border-radius: 999px; font-size: calc(10 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px));
  background: var(--hb-well); color: var(--hb-ink-2);
}
.hb-source-kind-web { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-source-kind-tool { color: var(--hb-good); }
.hb-source-kind-derived { color: var(--hb-warn); }
.hb-source-accessed { color: var(--hb-muted); }
.hb-source-note { flex-basis: 100%; padding-left: 16px; color: var(--hb-ink-2); }
`;var zw=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
.hb-callout {
  display: flex;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-callout-icon { flex: none; margin-top: 1px; }
.hb-callout-body { min-width: 0; color: var(--hb-ink-2); }
.hb-callout-title { font-weight: 700; color: var(--hb-ink); }
.hb-callout-info { background: var(--hb-accent-soft); }
.hb-callout-info .hb-callout-icon { color: var(--hb-accent-ink); }
.hb-callout-tip { background: color-mix(in srgb, var(--hb-good) 11%, transparent); }
.hb-callout-tip .hb-callout-icon { color: var(--hb-good); }
.hb-callout-warn { background: color-mix(in srgb, var(--hb-warn) 10%, transparent); }
.hb-callout-warn .hb-callout-icon { color: var(--hb-warn); }
`;var _w=`/* Headline numbers */
/* Cards keep a readable width (130-200px) instead of stretching across a wide chat. */
.hb-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 200px));
  gap: 8px;
}
.hb-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 12px; }
.hb-kpi-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 500; color: var(--hb-muted); }
.hb-kpi-value {
  font-size: calc(22 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-kpi-value-text { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; }
/* A value nobody measured: the words in the quiet text colour, so the card doesn't read as a figure. */
.hb-kpi-value-empty { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-kpi-change { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; }
.hb-kpi-up { color: var(--hb-good); }
.hb-kpi-down { color: var(--hb-warn); }
.hb-kpi-flat { color: var(--hb-muted); }
/* A card where a fall is the good news (invert_tone): the two directions keep their class and swap their tone. */
.hb-kpi-change.hb-kpi-invert.hb-kpi-up { color: var(--hb-warn); }
.hb-kpi-change.hb-kpi-invert.hb-kpi-down { color: var(--hb-good); }
.hb-kpi-spark { display: block; width: 100%; height: 28px; margin-top: 6px; overflow: visible; }
.hb-kpi-spark path {
  fill: none;
  stroke: var(--hb-chart-1);
  stroke-width: 1.75;
  stroke-linejoin: round;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
/* A tile with details: a tap anywhere on it opens them, the \u24D8 is in its top-right corner (the label keeps clear of it),
   and the open details take the one place after the row (core/info/ItemPeek.tsx). */
.hb-kpi-info { position: relative; cursor: pointer; }
.hb-kpi-info > .hb-kpi-label { padding-inline-end: 22px; }
.hb-kpi-info > .hb-info-mark { position: absolute; top: 8px; right: 8px; }
`;var Dw=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
   on a wide board, a single column when narrow. Colours are tokens only, so light/dark and every theme follow. */
.hb-cards { display: grid; gap: var(--hb-gap, 10px); align-items: start; }  /* a short card keeps its own height */
/* A board that states columns: 2, and a board that says nothing at all, keep the auto-fit that shipped boards draw. */
.hb-cards-2,
.hb-cards-auto { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
.hb-cards-1 { grid-template-columns: minmax(0, 1fr); }
/* Three up needs about 1100px of THE WALL, not of the window: the same board is drawn in a chat column, in the
   Mission Control pane (~380-700px) and in the webapp, so the wall measures its own frame and collapses to two
   below ~1100px and to one below ~720px. 1099 (not 1100) because a board stops at a 1100px reading width in chat
   (tokens.css): that board is exactly the consumer's ask \u2014 three 360px cards, six on a screen \u2014 and must not
   collapse. The media queries are the fallback for engines without container queries; the container rules come
   last, so a narrow pane wins over a wide window. */
.hb-cards-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }
.hb-cards-frame { container-type: inline-size; }
@container (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }

/* A two-up wall that holds a hero: the hero takes the whole row and the cards beside it sit in exactly two tracks.
   An auto-fit would put three ordinary cards on a 1000px wall, which is not what "2-up beside a hero" means (the spec
   asks for the hero full width and the rest 2-up). The wall measures itself, so a chat column, a narrow pane and the
   webapp all collapse to one track below ~620px \u2014 about the width where two 300px cards stop fitting. */
.hb-cards-2.hb-cards-hero,
.hb-cards-auto.hb-cards-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); }
@media (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }
@container (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }

/* Shelves: labelled groups of cards inside one block, each group its own wall. */
.hb-cards-shelves { display: flex; flex-direction: column; gap: 18px; }
.hb-card-shelf { display: flex; flex-direction: column; gap: 8px; }
.hb-card-shelf-label {
  margin: 0;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--hb-muted);
}

.hb-cards > .hb-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: var(--hb-card-pad-y, 14px) var(--hb-card-pad-x, 16px);
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  min-width: 0;
}

/* A card that asks for the whole row (span 2 on a two-up wall): same anatomy, a slightly larger title. */
.hb-card-wide { grid-column: 1 / -1; }
.hb-card-wide .hb-card-title { font-size: calc(17 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }

.hb-card-head { display: flex; align-items: flex-start; gap: 10px; }
.hb-card-titles { min-width: 0; flex: 1; }
:where(.hb-cards > .hb-card) .hb-card-title { margin: 0; font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 650; letter-spacing: -0.01em; }

.hb-card-chip {
  flex: none;
  align-self: flex-start;
  padding: 2px 10px;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 700;
  line-height: calc(18 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
  text-transform: capitalize;
}

/* The status chip is the card's headline word (12px, bold, tone-coloured); the tags beside it are the small print. Up to three tiny tags: muted and unchanging, never the colour of \`needs\`. They truncate
   instead of wrapping, and the row does not exist at all when a card has none. */
.hb-card-tags { display: flex; flex: none; gap: 4px; margin: 0; padding: 0; list-style: none; max-width: 45%; }
.hb-card-tag, :is(.hb-blocks, .hb-tag) li.hb-card-tag {
  min-width: 0;
  padding: 1px 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  background: var(--hb-well);
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 500;
  line-height: calc(14 * var(--hb-px, 1px));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hb-card-band { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.hb-card-ring-wrap { flex: 0 0 auto; min-width: 64px; max-width: 100%; display: flex; flex-direction: column; align-items: center; }
.hb-card-ring { flex: none; }
.hb-card-ring-caption { margin: 0; text-align: center; white-space: normal; overflow-wrap: break-word; word-break: keep-all; max-width: 100%; hyphens: none; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(14 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
/* The stage word is ONE caption line under the ring (11px, whole). It may be as wide as the card's content; only a label
   with spaces may wrap, and only at the spaces. Never truncated, abbreviated, ellipsised or broken inside a word. */
.hb-card-ring-wrap-sm { min-width: 52px; margin-right: 12px; /* the 12px the small ring gives up stay as margin */ }

.hb-card-metrics { flex: 1 1 120px; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 3px; }
.hb-card-metric { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-metric dt { color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-card-metric dd { margin: 0; display: flex; align-items: center; gap: 6px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-card-spark { flex: none; width: 64px; height: 20px; overflow: visible; }
.hb-card-spark path { fill: none; stroke: var(--hb-accent); stroke-width: 1.5; opacity: 0.75; vector-effect: non-scaling-stroke; }

/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-card-needs, :is(.hb-blocks, .hb-tag) p.hb-card-needs { display: flex; align-items: center; gap: 7px; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-dot { flex: none; width: 7px; height: 7px; border-radius: 999px; background: currentColor; }

.hb-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px; }
.hb-card-fresh { font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
/* A stale card's figures are old: the freshness line dims and a plain word says so (never colour alone). */
.hb-card-fresh-dim { opacity: 0.65; }
.hb-card-stale {
  flex: none;
  padding: 0 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(15 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
}
.hb-card-acts { display: flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
.hb-card-action {
  flex: none;
  padding: 3px 9px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: transparent;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}
.hb-card-action:hover { background: var(--hb-accent-soft); }
.hb-card-action:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }

/* A card's second action is the quieter one: a plain text link, no border, no fill. */
.hb-card-secondary {
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.hb-card-secondary:hover { color: var(--hb-accent-ink); }
.hb-card-secondary:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Compact boards retighten the card's own rhythm (the padding already follows the density tokens). */
.hb-blocks[data-density="compact"] .hb-cards > .hb-card { gap: 6px; }
.hb-blocks[data-density="compact"] .hb-card-metrics { gap: 2px; }

.hb-tone-good { color: var(--hb-good); }
.hb-tone-warn { color: var(--hb-warn); }
.hb-tone-bad { color: var(--hb-warn); }
.hb-tone-neutral { color: var(--hb-muted); }

@media (prefers-reduced-motion: reduce) {
  .hb-card-action { transition: none; }
}


/* Card facts: owner \xB7 milestone \xB7 trend \xB7 budget \xB7 ARR (only the ones set). */
.hb-card-facts { display: flex; flex-wrap: wrap; gap: 10px 16px; margin: 8px 0 0; padding: 8px 0 0; border-top: 1px dashed var(--hb-line); }
.hb-card-facts > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.hb-card-facts dt { font-size: calc(9.5 * var(--hb-px, 1px)); text-transform: uppercase; letter-spacing: 0.05em; color: var(--hb-muted); }
.hb-card-facts dd { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink); }

/* Keep headers and actions inside cards in narrow containers. */
.hb-card-foot { flex-wrap: wrap; }
.hb-card-acts { flex: 0 1 auto; min-width: 0; max-width: 100%; flex-wrap: wrap; }
.hb-card-action, .hb-card-secondary {
  max-width: 100%;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-card-head { flex-wrap: wrap; }
.hb-card-titles { flex: 1 1 120px; }

/* A card with details: a tap on its body opens them (its buttons and links keep their own), the \u24D8 ends its head row, and
   the open details take a row of their own right after it, the notch under the \u24D8 (ItemPeek.tsx). */
.hb-card-open { cursor: pointer; }
.hb-card-head > .hb-info-mark { margin: -1px -4px -1px 0; }
.hb-cards > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var Lw=`/* Tasks: work-order / action-item cards. */
.hb-tasks { margin: 0; padding: 14px 16px 10px; }
.hb-task-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.hb-task-hit { display: flex; gap: 10px; align-items: flex-start; width: 100%; text-align: left; background: none; border: 0; padding: 6px 8px; border-radius: 10px; font: inherit; color: inherit; }
button.hb-task-hit { cursor: pointer; }
button.hb-task-hit:hover { background: var(--hb-well); }
.hb-task-box { flex: none; width: 18px; text-align: center; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; line-height: calc(20 * var(--hb-px, 1px)); }
.hb-task-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.hb-task-title { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; line-height: calc(19 * var(--hb-px, 1px)); }
.hb-task-done { text-decoration: line-through; color: var(--hb-muted); }
.hb-task-meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-task-owner { color: var(--hb-ink-2); }
.hb-task-prio { text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; font-size: calc(10 * var(--hb-px, 1px)); }
.hb-task-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A task with details: the \u24D8 ends its row, level with the title; the open details take a line of their own under it,
   the notch under the \u24D8. A task without \`run\` opens them on a tap anywhere. */
.hb-task-has { display: flex; flex-wrap: wrap; align-items: flex-start; }
.hb-task-has > .hb-task-hit { flex: 1 1 0; width: auto; min-width: 0; }
.hb-task-has > .hb-info-mark { margin: 4px 8px 0 0; }
.hb-task-has > .hb-info-peek { flex: 1 0 100%; margin: 4px 0 8px; }
.hb-task-open { cursor: pointer; }
.hb-task-open:hover { background: var(--hb-well); }
`;var Hw=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var $w=`/* Suggestions: proposed changes to accept or skip. */
.hb-suggestions { margin: 0; padding: 14px 16px 10px; }
.hb-sug-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-sug { display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border: 1px solid var(--hb-line); border-radius: 10px; background: var(--hb-card); }
.hb-sug-text { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; }
.hb-sug-reason { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-sug-actions { display: flex; gap: 8px; margin-top: 4px; }
.hb-sug-btn { padding: 3px 11px; border-radius: 8px; font: inherit; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; cursor: pointer; border: 1px solid var(--hb-line); background: transparent; }
.hb-sug-accept { color: var(--hb-good); border-color: color-mix(in srgb, var(--hb-good) 45%, transparent); }
.hb-sug-accept:hover { background: color-mix(in srgb, var(--hb-good) 12%, transparent); }
.hb-sug-skip { color: var(--hb-muted); }
.hb-sug-skip:hover { background: var(--hb-well); }
.hb-sug-btn:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Uw=`/* Timeline */
.hb-timeline { display: flex; flex-direction: column; gap: 14px; }
.hb-timeline-group { display: flex; flex-direction: column; }
.hb-timeline-group > .hb-chip { margin-bottom: 10px; }
.hb-stop { display: grid; grid-template-columns: 46px 22px 1fr; column-gap: 8px; }
.hb-stop-time {
  padding-top: 2px;
  text-align: right;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-stop-rail { display: flex; flex-direction: column; align-items: center; }
.hb-stop-dot {
  display: grid;
  place-items: center;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-stop-pip { width: 6px; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-stop-line { flex: 1; width: 1px; margin: 4px 0; background: var(--hb-line); }
.hb-stop-body { min-width: 0; }
.hb-stop-body-gap { padding-bottom: 14px; }
.hb-stop-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 600; }
.hb-stop-place {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 1px;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-stop-note { margin-top: 3px; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A stop with details: the \u24D8 sits after the title, a tap anywhere on the stop opens them, and the open details sit
   under the stop, in line with the rail. */
.hb-stop-open { cursor: pointer; }
.hb-stop-title .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-timeline-group > .hb-info-peek { margin: 0 0 14px 54px; }
`;var Iw=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
   (layout/read.ts draws that row as a stack). */
.hb-row { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
.hb-row-cell { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell > * { flex: 1; }
/* A block placed inside a row cell: the wrapper takes the flex:1 above and the block fills it, ending at the same
   height it would have sitting there directly. */
.hb-row-cell > .hb-place > * { height: 100%; }
/* Grid: each cell keeps its block's own height, top-aligned in its row. */
.hb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; align-items: start; }
.hb-grid-cell { min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell-own { flex: none; align-self: center; }
.hb-section { display: flex; flex-direction: column; gap: 8px; }
.hb-section-body { display: flex; flex-direction: column; gap: 10px; }
.hb-section .hb-card { background: var(--hb-well); border-color: transparent; }
.hb-section-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.hb-section-toggle .hb-card-title { flex: 1; min-width: 0; }
.hb-chevron { flex: none; color: var(--hb-muted); transition: transform 0.2s var(--hb-ease-out); }
.hb-chevron-open { transform: rotate(90deg); }
/* Tabs: underlined tab buttons in a bar that scrolls sideways when they don't fit, above one panel of blocks. */
.hb-tabs { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tab-bar {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--hb-line);
}
.hb-tab-bar::-webkit-scrollbar { display: none; }
.hb-tab {
  flex: none;
  margin-bottom: -1px;
  padding: 7px 12px 8px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 8px 8px 0 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
}
.hb-tab:hover { color: var(--hb-ink-2); background: var(--hb-well); }
.hb-tab-on, .hb-tab-on:hover { color: var(--hb-accent-ink); border-bottom-color: var(--hb-accent); background: none; }
.hb-tab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-tab-badge { display: inline-block; min-width: 18px; margin-left: 6px; padding: 0 5px; border-radius: 99px;
  background: var(--hb-well); color: var(--hb-ink-2); font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); text-align: center;
  font-variant-numeric: tabular-nums; vertical-align: 1px; }
.hb-tab-on .hb-tab-badge { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-tab-panel { display: flex; flex-direction: column; gap: 10px; min-width: 0; }

/* Columns: dashboards side by side, each block at its own height (a short card beside a tall one stays short). */
.hb-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 10px; align-items: start; }
.hb-column { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
/* Beside other blocks a table's card fills its column or cell (on its own it hugs its columns); a place around it
   changes nothing about that. */
:is(.hb-column, .hb-grid-cell) > .hb-table-card,
:is(.hb-column, .hb-grid-cell) > .hb-place > .hb-table-card { width: auto; }
`;var jw=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
   top of a reply, placed or not, they stop at 720px; a long line (60+ points) takes the board's full width. */
.hb-chart { margin: 0; padding: 14px 16px 10px; }
.hb-blocks > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-place > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-place > .hb-chart:not(.hb-chart-wide) { max-width: 720px; }
.hb-chart-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hb-chart-title {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-chart-figure { display: flex; align-items: baseline; gap: 8px; margin-top: 2px; min-width: 0; }
.hb-chart-big {
  font-size: calc(28 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-chart-at {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-chart-other { margin-left: 8px; }
.hb-chart-plot { position: relative; margin-top: 8px; }
.hb-chart-svg { display: block; width: 100%; overflow: visible; touch-action: pan-y; user-select: none; }
.hb-chart-svg:focus-visible, .hb-pie-svg:focus-visible, .hb-hbar-grid:focus-visible {
  outline: 2px solid var(--hb-accent);
  outline-offset: 4px;
  border-radius: 4px;
}
.hb-chart-source { margin-top: 2px; text-align: right; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-chart-caveat { margin-top: 6px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.35; color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-chart-axis-note { margin-top: 4px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* Marks and text inside the drawings */
.hb-chart-axis, .hb-chart-tick { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-chart-value { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 500; fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-chart-end { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
/* Text drawn over lines (a change line's Start label): a rim of the page's colour behind the letters. */
.hb-chart-halo { paint-order: stroke; stroke: var(--hb-surface); stroke-width: 3px; stroke-linejoin: round; }
.hb-chart-rule { stroke: var(--hb-line); }
.hb-chart-rule-strong { stroke: var(--hb-line-strong); }
/* A waterfall's connector: the balance carried across to the next bar. A guide, so the gridline's colour, not the
   darker one an axis takes. */
.hb-waterfall-link { stroke: var(--hb-line); stroke-width: 1; }
.hb-chart-dot { stroke: var(--hb-surface); stroke-width: 2; }
/* Where a column has no value: a tick on the baseline in the no-data colour, so an unknown is not read as a zero. */
.hb-chart-gap { fill: var(--hb-well); }
/* A range's band: its series colour, soft, with the line colour as its edge. */
.hb-chart-band { fill-opacity: 0.2; stroke: var(--hb-line-strong); stroke-width: 1.25; }
.hb-chart-svg g, .hb-hbar-bar { transition: opacity 0.15s var(--hb-ease-out); }
.hb-chart-draw { animation: hb-chart-draw 1.2s var(--hb-ease-out) forwards; }
@keyframes hb-chart-draw { to { stroke-dashoffset: 0; } }

/* The hover card (ChartTip) */
.hb-tip {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 120px;
  padding: 8px 10px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 120ms var(--hb-ease-out);
}
.hb-tip-on { opacity: 1; }
.hb-tip-title, .hb-tip-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tip-row { display: flex; align-items: center; gap: 8px; }
.hb-tip-row i { flex: none; width: 8px; height: 8px; border-radius: 2px; }
.hb-tip-name { flex: 1; color: var(--hb-ink-2); }
.hb-tip-value { margin-left: 12px; font-weight: 600; }
/* A point with details says so, and the chart shows a hand over it: "Tap" on a touch screen, "Click" with a mouse. */
.hb-tip-more { margin-top: 2px; padding-top: 5px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600;
  color: var(--hb-accent-ink); }
.hb-tip-click { display: none; }
@media (hover: hover) and (pointer: fine) {
  .hb-tip-tap { display: none; }
  .hb-tip-click { display: inline; }
}
.hb-chart:has(.hb-tip-on .hb-tip-more) { cursor: pointer; }

@media (prefers-reduced-motion: reduce) {
  .hb-chart-draw { animation: none; stroke-dashoffset: 0; }
  .hb-tip, .hb-chart-svg g, .hb-hbar-bar, .hb-slice, .hb-pie-legend tr { transition: none; }
}

.hb-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 6px;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-legend-item { display: inline-flex; align-items: center; gap: 6px; }
.hb-legend-dot { flex: none; width: 10px; height: 10px; border-radius: 999px; }
.hb-legend-value { color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }

/* Pie and donut: the legend sits beside the drawing from 440px wide, below it when narrower. It stops at 420px so
   amounts stay near their names when the donut fills a wide section. */
.hb-pie { container-type: inline-size; }
.hb-pie-body { position: relative; display: flex; flex-direction: column; gap: 14px; margin-top: 10px; }
@container (min-width: 440px) {
  .hb-pie-body { flex-direction: row; align-items: center; gap: 20px; }
  .hb-pie-body .hb-pie-svg { margin: 0; }
}
.hb-pie-svg { display: block; flex: none; margin: 0 auto; user-select: none; }
.hb-pie-total { font-size: calc(17 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-slice { cursor: pointer; stroke: var(--hb-surface); stroke-width: 2; stroke-linejoin: round; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend { flex: 1; min-width: 0; max-width: 420px; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-variant-numeric: tabular-nums; }
.hb-pie-legend tr { cursor: pointer; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend td { font-size: calc(13 * var(--hb-px, 1px)); padding: 3px 12px 3px 0; vertical-align: top; }
.hb-pie-legend td:last-child { padding-right: 0; }
.hb-pie-swatch { width: 10px; }
.hb-pie-swatch i { display: block; width: 10px; height: 10px; margin-top: 4px; border-radius: 3px; }
.hb-pie-name { width: 100%; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-pie-value { text-align: right; font-weight: 600; white-space: nowrap; }
.hb-pie-share { text-align: right; color: var(--hb-muted); white-space: nowrap; }

/* Horizontal bars: label | bar | value on each row. */
.hb-hbar-box { position: relative; margin: 10px 0 4px; }
.hb-hbar-grid {
  display: grid;
  grid-template-columns: fit-content(40%) minmax(0, 1fr) max-content;
  gap: 8px 12px;
  align-items: center;
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-hbar-label { min-width: 64px; line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-hbar-tracks, .hb-hbar-values { display: flex; flex-direction: column; gap: 4px; }
/* A bar is as tall as the line of its value, so the two stay level when the type grows with the chat. */
.hb-hbar-track { position: relative; height: calc(14 * var(--hb-px, 1px)); }
.hb-hbar-zero { position: absolute; top: -4px; bottom: -4px; width: 1px; background: var(--hb-line-strong); }
.hb-hbar-bar { position: absolute; top: 0; bottom: 0; border-radius: 3px; }
.hb-hbar-value { line-height: calc(14 * var(--hb-px, 1px)); text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-hbar-many .hb-hbar-track { height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-many .hb-hbar-value { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-up { color: var(--hb-good); }
.hb-hbar-down { color: var(--hb-warn); }

/* The drill-down detail (ChartDetail.tsx): one datum, focused, over the whole window \u2014 the same scrim, the same
   z and appear as the photo strip's full-size view. It mounts BESIDE the chart figure, never inside the card: a
   card that transforms or contains its own box \u2014 every entrance animation does, and Chrome measures a fixed
   descendant then resolving to that box, not the window (probed on Chrome 157; the container-type the pie already
   carries alone does NOT contain fixed) \u2014 would shrink an inside-mounted overlay to the card. Out of flow, the
   sibling mount costs the board's widths nothing \u2014 Chrome measures exactly that (tests/test_chart_drilldown_overlay.py). */
.hb-chart-detail {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
}
/* Gate its own entrance AFTER the rule that declares it, so the cascade actually settles it: with reduced
   motion the scrim rests at the window's true corner (Chrome measures the -4px the animation starts at). */
@media (prefers-reduced-motion: reduce) {
  .hb-chart-detail { animation: none; }
}
.hb-chart-detail-card {
  box-sizing: border-box;
  width: min(440px, 100%);
  max-height: 100%;  /* long details scroll inside the card, within the window, never off-screen */
  overflow: auto;
  overscroll-behavior: contain;
  padding: 20px 22px 18px;
  border-radius: 16px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
}
.hb-chart-detail-where { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-chart-detail-title { margin-top: 2px; font-size: calc(24 * var(--hb-px, 1px)); line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; overflow-wrap: anywhere; }
/* A point's details (point_info), drawn with the board's blocks under the values. */
.hb-chart-detail-info { display: flex; flex-direction: column; gap: 12px; min-width: 0; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--hb-line); }
.hb-chart-detail-ask { margin-top: 14px; }
.hb-detail-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--hb-line);
  font-size: calc(14 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
.hb-detail-row i { flex: none; width: 10px; height: 10px; border-radius: 3px; }
.hb-detail-name { flex: 1; min-width: 0; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-detail-value { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
.hb-detail-note { margin-top: 10px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-detail-source { margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); text-align: right; color: var(--hb-muted); }

/* The dialog's close control, riding in its corner over the scrim \u2014 the same shape the photo strip and the
   host's own full-size layers use (the class is shared so one rule styles every corner close). */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }

/* The stats kinds (gauge, bullet, funnel, pareto, radar, control, bubble, box, treemap \u2014 StatFrame.tsx): every one is a
   single svg drawn at the card's measured width, so nothing here scales text or shapes; type is 11px and up. */
.hb-stat .hb-chart-plot { margin-top: 10px; }
.hb-gauge-big { font-weight: 800; letter-spacing: -0.03em; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-gauge-sub { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-muted); }
.hb-funnel-label, .hb-bullet-label { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-funnel-value { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 650; font-variant-numeric: tabular-nums; }
.hb-funnel-conv { font-variant-numeric: tabular-nums; }
.hb-bullet-num { font-size: calc(12 * var(--hb-px, 1px)); }
.hb-radar-name { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-bubble-name { fill: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-treemap-label { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); pointer-events: none; }
.hb-treemap-value { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; pointer-events: none; }
.hb-treemap-tile { cursor: pointer; }
.hb-pareto-bar, .hb-box-box { transition: opacity 0.15s var(--hb-ease-out); }
`;var Gw=`/* Photos */
.hb-photos { margin: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-photo-strip {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.hb-photo {
  position: relative;
  flex: 0 0 220px;
  min-width: 0;
  height: auto;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  color: inherit;
  font: inherit;
  scroll-snap-align: start;
}
.hb-photo-open {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-open:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-photo-download {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font: inherit;
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: 1;
  text-decoration: none;
  opacity: 0;
  transition: opacity 0.12s var(--hb-ease-out);
}
.hb-photo:hover .hb-photo-download,
.hb-photo:focus-within .hb-photo-download { opacity: 1; }
.hb-photo-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-label:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-photo-download:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: none) { .hb-photo-download { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .hb-photo-download { transition: none; } }
/* Four or more pictures read better as a grid: same cards and tokens, no sideways scroll. No model-written field. */
.hb-photos-grid .hb-photo-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); overflow: visible; }
.hb-photos-grid .hb-photo { flex: initial; width: auto; }
/* In the full gallery the control sits on the right of the caption row, centred with it; the strip keeps it on the image. */
.hb-photos-grid .hb-photo-text { flex-direction: row; align-items: center; gap: 8px; }
.hb-photos-grid .hb-photo-download { position: static; flex: 0 0 28px; opacity: 1; }
@media (max-width: 520px) { .hb-photos-grid .hb-photo-strip { grid-template-columns: 1fr; } }
.hb-photo img { display: block; width: 100%; height: 150px; object-fit: cover; background: var(--hb-well); }
/* In the gallery each photo keeps the shape of a photo: the width sets the height, so a wide window adds columns. */
.hb-photos-grid .hb-photo img { height: auto; aspect-ratio: 4 / 3; }
.hb-photo-text { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px 10px; }
.hb-photo-caption {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(17 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-photo-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-photo-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  cursor: zoom-out;
  animation: hb-appear 0.18s var(--hb-ease-out);
}
.hb-photo-overlay img { margin: 0; max-width: 100%; max-height: calc(100% - 48px); border-radius: 10px; object-fit: contain; }
.hb-photo-overlay-text { max-width: 720px; text-align: center; font-size: calc(14 * var(--hb-px, 1px)); color: rgba(255, 255, 255, 0.92); }
.hb-photo-overlay-text span { color: rgba(255, 255, 255, 0.6); }
/* A photo with details: the \u24D8 rides its top-right corner on a frosted dot (it lies over the picture; the download
   control keeps the bottom-right). In a sideways strip the open details take the one place after it; in the grid
   they are a row right after the photo's own row (spanning every column, the photo's row filled first), so on a
   phone, where the grid is one column, they open under the photo tapped. */
.hb-photo-info > .hb-info-mark { position: absolute; top: 8px; right: 8px; z-index: 1; }
.hb-photo-info > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-photos .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-photos-grid .hb-photo-strip:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-photos-grid .hb-photo-strip > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var Yw=`/* Tables */
/* A table keeps its natural width (columns close together); the card hugs it. It scrolls inside the card: sideways
   when wider than the chat, down past 520px with the header kept in view. */
.hb-table-card { width: fit-content; max-width: 100%; padding: 4px 0 0; overflow: hidden; }
.hb-table-caption { padding: 10px 16px 2px; }
/* A structured table puts its caption in a real caption element, which would take its size from the table and so
   from the Desktop rule that sets every table in a reply to the smaller tool size. It carries the grid size itself. */
.hb-table-structured .hb-table-caption { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-scroll { max-height: 520px; overflow: auto; }
.hb-table {
  border-collapse: separate;
  border-spacing: 0;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(20 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
/* With 3 or more columns, a narrow chat scrolls the table rather than squeezing every column. */
.hb-table-wide { min-width: 420px; }
/* The size sits on the cells, not only on the table: Desktop gives every <table> in a reply its own smaller
   tool size (redesign.css, .aui-md table), which cells would otherwise inherit. */
.hb-table th, .hb-table td {
  font-size: calc(13.5 * var(--hb-px, 1px));
  height: 36px;
  padding: 8px 12px;
  border: 0;
  border-bottom: 1px solid var(--hb-line);
  background: none;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}
/* The header stays in view as the rows scroll; it is painted like the card so rows don't show through. */
.hb-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  height: 34px;
  padding: 0;
  border-bottom-color: var(--hb-line-strong);
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
}
.hb-table th button {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
}
.hb-table th.hb-num button { justify-content: flex-end; }
.hb-table .hb-first, .hb-table th.hb-first button { padding-left: 16px; }
.hb-table td:last-child, .hb-table th:last-child button { padding-right: 16px; }
.hb-table tbody tr:last-child td { border-bottom: 0; }
.hb-table td.hb-first { font-weight: 600; }
.hb-table td.hb-num { text-align: right; }
.hb-table td.hb-wrap { min-width: 180px; white-space: normal; }
/* Keep controls before the text so expanding a tall cell leaves the focused button in view. */
.hb-long-cell { display: block; min-width: 10em; max-width: min(36em, 70vw); white-space: normal;
  overflow-wrap: anywhere; text-align: left; cursor: text; }
.hb-cell-text { white-space: pre-wrap; user-select: text; }
.hb-cell-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 4px; }
.hb-cell-tools button, .hb-table-scope { min-height: 28px; padding: 3px 8px; border: 1px solid var(--hb-line-strong);
  border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); font: inherit; cursor: pointer; }
.hb-table-scope { margin: 6px 10px; }
.hb-cell-tools button:focus-visible, .hb-table-scope:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* Sorting: a faint \u2195 on the header under the pointer, \u2191 or \u2193 on the sorted one. */
.hb-sort { opacity: 0; font-weight: 400; letter-spacing: 0; transition: opacity 0.12s var(--hb-ease-out); }
.hb-table th:hover .hb-sort, .hb-table th button:focus-visible .hb-sort { opacity: 0.6; }
.hb-table th.hb-sorted .hb-sort { opacity: 1; color: var(--hb-ink-2); }
/* The best row: an accent edge on its first cell and a chip; the best column: an accent line under its header. */
.hb-table tr.hb-best td.hb-first { box-shadow: inset 3px 0 0 var(--hb-accent); }
.hb-table th.hb-best-col { box-shadow: inset 0 -2px 0 var(--hb-accent); }
.hb-table .hb-chip { margin-left: 8px; vertical-align: 1px; padding: 0 7px; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); letter-spacing: 0; text-transform: none; }
.hb-table th .hb-chip { margin-left: 4px; }
/* Changes: green for a rise, orange for a fall, with a small bar growing from the middle. */
.hb-table td.hb-up { color: var(--hb-good); }
.hb-table td.hb-down { color: var(--hb-warn); }
.hb-mini { display: inline-block; position: relative; width: 56px; height: 8px; margin-right: 8px; vertical-align: 0; }
.hb-mini-zero { position: absolute; top: -3px; bottom: -3px; left: 50%; width: 1px; background: var(--hb-line-strong); }
.hb-mini-bar { position: absolute; top: 0; bottom: 0; border-radius: 2px; background: currentColor; }
.hb-table td.hb-table-empty { color: var(--hb-muted); font-weight: 400; text-align: center; }
@media (prefers-reduced-motion: reduce) { .hb-sort { transition: none; } }
.hb-section .hb-table-card { background: none; border: 0; }
/* Structured tables: typed columns, local filter, pages, aggregates and source chips. */
/* Wider than the chat (a phone), the table scrolls sideways inside its card instead of being cut off. */
.hb-table-structured .hb-table-x { overflow-x: auto; overflow-y: hidden; }
.hb-table-structured .hb-table-grid > tbody > tr > td.hb-wrap { overflow-wrap: anywhere; }
.hb-table-structured .hb-table-grid { width: 100%; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); }
/* The cell size is set on the cells of the grid itself, not on every cell below the card: a plain table opened in
   the details of a row is still a plain table and keeps its 13.5. */
.hb-table-grid > :is(thead, tbody, tfoot) > tr > td { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-structured th, .hb-table-structured td { padding: 7px 10px; border-bottom: 1px solid var(--hb-line); text-align: left; vertical-align: top; }
.hb-table-structured th { color: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 700; }
.hb-table-structured .hb-align-right { text-align: right; font-variant-numeric: tabular-nums; }
.hb-table-structured .hb-align-center { text-align: center; }
.hb-table-structured tfoot td { white-space: normal; overflow-wrap: anywhere; color: var(--hb-ink-2); font-weight: 600; border-top: 1px solid var(--hb-line-strong); }
.hb-table-aggregate-label { color: var(--hb-muted); font-size: calc(11 * var(--hb-px, 1px)); font-weight: 400; }
.hb-table-sources { display: flex; flex-wrap: wrap; gap: 3px 8px; }
.hb-table-sources a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-table-source-hint { margin-left: 4px; color: var(--hb-muted); }
.hb-table-bar { display: flex; align-items: center; gap: 6px; min-width: 90px; }
.hb-table-bar-fill { display: block; flex: 1 1 auto; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-table-bar-value { flex: none; font-variant-numeric: tabular-nums; }
.hb-table-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; }
.hb-table-tools input { min-width: 140px; max-width: 240px; padding: 5px 9px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); font: inherit; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-table-tools input:focus-visible, .hb-table-pages button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-pages { display: flex; align-items: center; gap: 8px; color: var(--hb-muted); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-table-pages button { min-width: 26px; min-height: 26px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); cursor: pointer; }
.hb-table-pages button:disabled { opacity: 0.4; cursor: default; }
/* The interactive card hugs its table. Both rows below it fill the card without contributing a width of their
   own, so the search field, the send pill and the page buttons wrap INSIDE the hug: opting in costs the tick
   column, never the width of a control, and a narrow card grows taller instead of wider. Scoped to the card
   that asked for ticks, so a plain structured table keeps #41's geometry exactly. */
.hb-table-interactive .hb-table-tools { width: 0; min-width: 100%; }
.hb-table-interactive .hb-table-tools input { flex: 1 1 140px; min-width: 0; }
/* The tick column: one checkbox, vertically centred, with the full row still clickable through its label-free cell. */
.hb-table-structured .hb-pick { width: 1%; padding-right: 0; vertical-align: middle; }
.hb-table-structured .hb-pick input { width: 15px; height: 15px; margin: 0; cursor: pointer; accent-color: var(--hb-accent); }
.hb-table-structured .hb-pick input:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-send { flex: none; }
/* The word after a tap WRAPS: a card hugging a narrow table grows taller rather than ever cutting the recovery
   instructions off, and it costs no width because it is pinned to the card it was given. The region is always
   there (and always announced); empty, it takes no space at all. */
.hb-table-status { width: 0; min-width: 100%; color: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px));
  white-space: normal; overflow-wrap: anywhere; }
.hb-table-status:not(:empty) { padding: 4px 16px 10px; }
/* A row with details: a tap on it opens them (not on its tick box or a link), in a row of their own under it. The
   first column stays in view while the table scrolls sideways, painted like the sticky header (the card's colour on
   the page's) so cells don't show through: the card's colour and a picked row's tint can both be see-through, and on
   a phone a tapped row stays hovered. Its header sits over the headers that slide under it. */
.hb-table-structured .hb-table-row-open { cursor: pointer; }
.hb-table-structured .hb-table-row-open:hover > td { background: var(--hb-well); }
.hb-table-structured .hb-table-sticky-first { position: sticky; left: 0; z-index: 1;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured .hb-table-row-open:hover > td.hb-table-sticky-first {
  background: linear-gradient(var(--hb-well), var(--hb-well)), linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured th.hb-table-sticky-first { z-index: 2; }
.hb-table-structured .hb-table-sticky-first .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-table-structured .hb-info-peek-row > td { padding: 0 8px 10px; border-bottom: 1px solid var(--hb-line); cursor: auto; }
/* While a row's details are open, the card fills the board (a narrow table's details get the board's width, not the
   table's) and is their size container: the details are as wide as the part of the table in view (100cqw) and stay put
   at its left edge while a wide table scrolls sideways. */
.hb-table-structured:has(.hb-info-peek-row) { width: 100%; container-type: inline-size; }
.hb-table-structured .hb-info-peek-row .hb-info-peek { margin-top: 4px; white-space: normal; position: sticky; left: 8px;
  box-sizing: border-box; width: calc(100cqw - 16px); }
`;var qw=`/* List */
/* The list measures itself, so a narrow one (a phone, a side column) can drop what the words cannot spare. */
.hb-list { padding: 4px 0; overflow: hidden; container-type: inline-size; }
.hb-list-heading { padding: 8px 16px 2px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-top: 1px solid var(--hb-line);
  color: inherit;
  text-decoration: none;
}
.hb-list > .hb-list-row:first-child, .hb-list-heading + .hb-list-row { border-top: 0; }
.hb-list-link, .hb-list-open { cursor: pointer; transition: background 0.15s; }
.hb-list-link:hover, .hb-list-open:hover { background: var(--hb-well); }
/* A row with details: the \u24D8 closes the row at its right end. A row that sends or links keeps its own tap, so its \u24D8
   sits beside it: this wrapper draws the row line, and the button or link inside fills the rest. */
.hb-list-split { display: flex; align-items: center; border-top: 1px solid var(--hb-line); }
.hb-list > .hb-list-split:first-child, .hb-list-heading + .hb-list-split { border-top: 0; }
.hb-list-split > .hb-list-row { flex: 1 1 auto; min-width: 0; border-top: 0; padding-inline-end: 10px; }
.hb-list-split > .hb-info-mark { margin-inline-end: 16px; }
/* The open details sit under their row, inset like the row's own padding, the notch over the \u24D8. */
.hb-list > .hb-info-peek { margin: 4px 12px 10px; }
.hb-list-rank {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.hb-list-photo { flex: none; width: 44px; height: 44px; border-radius: 12px; object-fit: cover; background: var(--hb-well); }
.hb-list-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-list-initial {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: #fff;
  font-size: calc(15 * var(--hb-px, 1px));
  font-weight: 700;
}
.hb-list-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.hb-list-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 600; overflow-wrap: anywhere; }
.hb-list-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 1px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-list-value { flex: none; font-size: calc(14 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* The bar and the value share one right-hand block, so every track starts at the same x. In a list with bars the value
   column has a fixed width; a list without bars keeps the value at its natural width, as before. */
.hb-list-tail { flex: none; display: flex; align-items: center; gap: 8px; }
.hb-list-bars .hb-list-value { width: 6.5rem; text-align: right; overflow: hidden; text-overflow: ellipsis; }
.hb-list-bar { flex: none; width: 64px; height: 6px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
/* A narrow list keeps the names readable: the bars go (the value says the same), the value takes its natural width
   and the row tightens, so a 320px phone row reads "Apollo Hospitals \xB7 +28.9%", not one letter a line. */
@container (max-width: 380px) {
  .hb-list-row { gap: 10px; }
  .hb-list-bars .hb-list-bar { display: none; }
  .hb-list-bars .hb-list-value { width: auto; }
}
.hb-list-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-list-chevron { flex: none; color: var(--hb-muted); }
.hb-section .hb-list { padding: 0; }

/* List rows that send a message when tapped */
.hb-list-button {
  width: 100%;
  margin: 0;
  border: 0;
  border-top: 1px solid var(--hb-line);
  background: none;
  font: inherit;
  text-align: left;
}
.hb-list-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
`;var Xw=`/* Heatmap */
.hb-heatmap { display: flex; flex-direction: column; gap: 8px; }
.hb-heat-grid { display: grid; gap: 4px; align-items: center; }
.hb-heat-col {
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-heat-row {
  max-width: 96px;
  padding-right: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-heat-cell {
  display: grid;
  place-items: center;
  min-width: 0;
  height: 32px;
  margin: 0;
  padding: 0 2px;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.hb-heat-cell:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-heat-picked { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-heat-picked b { font-weight: 600; color: var(--hb-ink); }
`;var Vw=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
   text: both faces sit in one grid cell, so the longer side sets its height, and the cards in a row share the row's. */
.hb-flip { display: flex; flex-direction: column; gap: 8px; }
/* At most --hb-flip-cols columns (set from the card count so the last row isn't a lone card), at least 200px each. */
.hb-flip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(max(200px, calc((100% - (var(--hb-flip-cols, 4) - 1) * 10px) / var(--hb-flip-cols, 4))), 1fr));
  gap: 10px;
}
.hb-flip-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  perspective: 1000px;
}
.hb-flip-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 150px;
  transform-style: preserve-3d;
  transition: transform 0.5s var(--hb-ease-out);
}
/* A photo on any card makes every card at least as tall as a photo card needs, so the rows stay even. */
.hb-flip-tall .hb-flip-inner { min-height: 220px; }
.hb-flip-turned { transform: rotateY(180deg); }
.hb-flip-face {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--hb-line);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.hb-flip-front { background: var(--hb-card); }
.hb-flip-card:hover .hb-flip-front { border-color: var(--hb-line-strong); }
/* The answer side: a soft wash of the accent over the page colour, text in the normal ink. */
.hb-flip-back {
  transform: rotateY(180deg);
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border-color: color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flip-card:focus-visible .hb-flip-face { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flip-label {
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-flip-back .hb-flip-label { color: var(--hb-accent-ink); }
.hb-flip-question, .hb-flip-answer { flex: 1; display: flex; align-items: center; min-height: 0; }
.hb-flip-question { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.35; font-weight: 600; }
.hb-flip-answer { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.45; }
.hb-flip-foot { display: flex; justify-content: space-between; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-flip-back img { display: block; flex: none; width: calc(100% + 28px); height: 96px; margin: -12px -14px 4px; object-fit: cover; }
@media (prefers-reduced-motion: reduce) {
  .hb-flip-inner, .hb-flip-turned { transition: none; transform: none; }
  .hb-flip-face, .hb-flip-back { transform: none; backface-visibility: visible; -webkit-backface-visibility: visible; transition: opacity 0.2s var(--hb-ease-out); }
  .hb-flip-inner:not(.hb-flip-turned) .hb-flip-back, .hb-flip-turned .hb-flip-front { opacity: 0; }
}
`;var Kw=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
   frame with its label (and count) on top; the lit box (from a steps block) gets the accent outline; boxes a walk
   hasn't reached are dimmed; a box's chips fade in when they change; a tapped box's note opens in a panel under the
   diagram. */
.hb-flow { display: flex; flex-direction: column; gap: 10px; }
.hb-flow-box { position: relative; width: 100%; min-width: 0; }
.hb-flow-chain { display: flex; margin: 0; padding: 0; list-style: none; }
.hb-flow-step { display: flex; align-items: center; min-width: 0; }
.hb-flow-right { flex-direction: row; align-items: stretch; }
.hb-flow-right .hb-flow-chain { flex-direction: row; }
.hb-flow-right .hb-flow-step { flex: 1 1 0; align-items: stretch; }
.hb-flow-right .hb-flow-arrow { align-self: center; }
.hb-flow-down, .hb-flow-down .hb-flow-chain { flex-direction: column; align-items: stretch; }
.hb-flow-down .hb-flow-step { flex-direction: column; align-items: stretch; }
.hb-flow-arrow { display: grid; place-items: center; flex: none; width: 24px; color: var(--hb-muted); }
.hb-flow-down .hb-flow-arrow { width: auto; height: 22px; }
.hb-flow-down .hb-flow-arrow svg { transform: rotate(90deg); }
.hb-flow-node {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 10px;
  background: var(--hb-surface);
  color: inherit;
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: 1.3;
  font-weight: 600;
  text-align: left;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}
.hb-flow-right .hb-flow-node { flex-direction: column; justify-content: center; text-align: center; }
button.hb-flow-node { cursor: pointer; }
button.hb-flow-node:hover { border-color: var(--hb-accent); }
button.hb-flow-node:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flow-open { background: var(--hb-accent-soft); border-color: color-mix(in srgb, var(--hb-accent) 45%, transparent); }
.hb-flow-lit { border-color: var(--hb-accent); box-shadow: 0 0 0 2px var(--hb-accent); }
.hb-flow-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-flow-label { min-width: 0; }
.hb-flow-more { margin-left: auto; color: var(--hb-muted); font-weight: 400; }
.hb-flow-right .hb-flow-more { position: absolute; top: 2px; right: 6px; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-flow-group {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 6px;
  border: 1px dashed var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-card);
}
.hb-flow-group-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.hb-flow-down .hb-flow-group-head { justify-content: flex-start; }
.hb-flow-group-label { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); text-align: center; }
.hb-flow-down .hb-flow-group-label { text-align: left; }
.hb-flow-down .hb-flow-node { flex-wrap: wrap; }
.hb-flow-holds { display: flex; flex-wrap: wrap; gap: 3px; animation: hb-flow-fade 0.2s var(--hb-ease-out); }
.hb-flow-right .hb-flow-holds { justify-content: center; }
.hb-flow-down .hb-flow-holds { flex-basis: 100%; }
@keyframes hb-flow-fade { from { opacity: 0; transform: translateY(-2px); } }
.hb-flow-chip {
  padding: 1px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: var(--hb-well);
  color: var(--hb-ink-2);
  font: calc(11.5 * var(--hb-px, 1px))/calc(16 * var(--hb-px, 1px)) ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 400;
  white-space: nowrap;
}
.hb-flow-chip-accent { background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 700; }
/* A box the pass hasn't reached yet: faint, its chips only outlined. */
.hb-flow-idle { color: var(--hb-muted); }
.hb-flow-idle .hb-flow-holds { opacity: 0.6; }
.hb-flow-idle .hb-flow-chip { border-style: dashed; border-color: var(--hb-line-strong); background: none; color: var(--hb-muted); font-family: inherit; }
.hb-flow-packet {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 999px;
  background: var(--hb-accent);
  box-shadow: 0 0 0 4px var(--hb-accent-soft), 0 0 14px var(--hb-accent);
  opacity: 0;
  pointer-events: none;
}
.hb-flow-right .hb-flow-group > .hb-flow-chain { flex: 1; }
.hb-flow-panel {
  padding: 10px 12px;
  border-radius: 10px;
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border: 1px solid color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flow-panel-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent-ink); }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-flow-note, :is(.hb-blocks, .hb-tag) p.hb-flow-note { margin: 2px 0 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .hb-flow-node { transition: none; }
  .hb-flow-holds { animation: none; }
}
`;var Fw=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
   and Back / Next. */
.hb-steps { display: flex; flex-direction: column; gap: 10px; }
.hb-steps-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hb-steps-place {
  margin-left: auto;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-steps-body { display: flex; flex-direction: column; gap: 4px; min-height: 64px; }
.hb-steps-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 650; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-steps-text, :is(.hb-blocks, .hb-tag) p.hb-steps-text { margin: 0; font-size: calc(14 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink-2); }
.hb-steps-photo { display: block; width: 100%; max-height: 220px; margin-top: 6px; border-radius: 10px; object-fit: cover; }
.hb-steps-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.hb-steps-dots { display: flex; flex-wrap: wrap; gap: 2px; }
/* Each dot is a 24px target with a small mark inside. */
.hb-steps-dot {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hb-steps-dot::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--hb-line-strong);
  transition: background 0.15s;
}
.hb-steps-dot-on::after { width: 18px; background: var(--hb-accent); }
.hb-steps-dot:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; border-radius: 999px; }
.hb-steps-moves { display: flex; gap: 6px; margin-left: auto; }
@media (prefers-reduced-motion: reduce) {
  .hb-steps-dot::after { transition: none; }
}
`;var Zw=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
   room, else the list under the drawing). The note and Back / Next use the steps block's classes. */
.hb-layers { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-layers-body { display: grid; gap: 14px; }
@container (min-width: 640px) { .hb-layers-body { grid-template-columns: minmax(0, 1fr) 230px; align-items: start; } }
.hb-layers-stage { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-layers-canvas {
  display: block;
  width: 100%;
  height: clamp(280px, 52cqi, 440px);
  border: 1px solid var(--hb-line);
  border-radius: 12px;
  background: var(--hb-surface);
  cursor: grab;
  touch-action: pan-y;
}
.hb-layers-canvas:active { cursor: grabbing; }
.hb-layers-canvas:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-layers-hint, .hb-layers-caption, :is(.hb-blocks, .hb-tag) :is(p.hb-layers-hint, p.hb-layers-caption) { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-layers-caption, :is(.hb-blocks, .hb-tag) p.hb-layers-caption { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-layers-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
/* Top slab first, as in the drawing. */
.hb-layers-list { display: flex; flex-direction: column-reverse; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-layers-slab {
  width: 100%;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 8px;
  background: var(--hb-surface);
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-layers-slab[aria-pressed="true"] { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 650; }
.hb-layers-slab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var Qw=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
.hb-progress {
  /* The card, its icon, the fill and the ring take the tone of the value: good by default, warn or bad from a band. */
  --hb-tone: var(--hb-good);
  background: color-mix(in srgb, var(--hb-tone) 9%, transparent);
  border-color: color-mix(in srgb, var(--hb-tone) 22%, transparent);
}
.hb-progress-tone-warn { --hb-tone: var(--hb-warn); }
.hb-progress-tone-bad { --hb-tone: var(--hb-bad); }
.hb-progress-head { display: flex; align-items: center; gap: 8px; }
.hb-progress-head .hb-card-title { min-width: 0; }
.hb-progress-icon { display: flex; color: var(--hb-tone); }
.hb-progress-amount {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-amount svg { color: var(--hb-tone); }
.hb-progress-pct {
  margin-left: 10px;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 650;
  color: var(--hb-tone);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-track {
  display: block;
  height: 8px;
  margin: 16px 0 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--hb-tone) 20%, transparent);
}
.hb-progress-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
.hb-progress-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-tone); }
.hb-progress-nodes { position: relative; height: 24px; margin-top: 16px; }
.hb-progress-track-steps { position: absolute; top: 8px; margin: 0; }
.hb-progress-fill-steps { position: absolute; top: 8px; height: 8px; }

/* A marked track: the ticks and their labels are placed over and under the bar, so the wrapper holds the positions. */
.hb-progress-line { position: relative; margin: 16px 0 4px; }
.hb-progress-line .hb-progress-track { position: relative; margin: 0; }
.hb-progress-track-zoned { position: relative; }
.hb-progress-band { position: absolute; top: 0; bottom: 0; }
.hb-progress-band-good { background: color-mix(in srgb, var(--hb-good) 34%, transparent); }
.hb-progress-band-warn { background: color-mix(in srgb, var(--hb-warn) 34%, transparent); }
.hb-progress-band-bad { background: color-mix(in srgb, var(--hb-bad) 34%, transparent); }
.hb-progress-mark {
  position: absolute;
  top: -3px;
  width: 2px;
  height: 14px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--hb-ink-2);
  opacity: 0.55;
  pointer-events: none;
}
.hb-progress-mark-labels { position: relative; height: 15px; margin-top: 6px; }
.hb-progress-mark-labels span {
  position: absolute;
  transform: translateX(-50%);
  max-width: 45%;
  overflow: hidden;
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(15 * var(--hb-px, 1px));
  font-weight: 500;
  color: var(--hb-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Parts of one track: each starts where the last ended, cut apart by a hairline of the panel behind them. The track
   under them stays neutral, so the part that is still empty never reads as another green stage. */
.hb-progress-track-parts { background: var(--hb-well); }
.hb-progress-seg { position: absolute; top: 0; bottom: 0; }
.hb-progress-seg + .hb-progress-seg { border-left: 2px solid var(--hb-surface); }
.hb-progress-seg-good { background: var(--hb-good); }
.hb-progress-seg-warn { background: var(--hb-warn); }
.hb-progress-seg-bad { background: var(--hb-bad); }
.hb-progress-dot-good { background: var(--hb-good); }
.hb-progress-dot-warn { background: var(--hb-warn); }
.hb-progress-dot-bad { background: var(--hb-bad); }

/* Ring and gauge: one stroked path, the toned part drawn over the track, the figure in the middle. */
.hb-progress-ring { position: relative; width: 132px; margin: 10px auto 2px; }
.hb-progress-ring svg { display: block; width: 100%; height: auto; overflow: visible; }
.hb-progress-ring-track {
  fill: none;
  stroke: color-mix(in srgb, var(--hb-tone) 20%, transparent);
  stroke-width: 10;
  stroke-linecap: round;
}
.hb-progress-ring-fill { fill: none; stroke: var(--hb-tone); stroke-width: 10; }
.hb-progress-ring-good { stroke: var(--hb-good); }
.hb-progress-ring-warn { stroke: var(--hb-warn); }
.hb-progress-ring-bad { stroke: var(--hb-bad); }
/* A tick across the ring, in the same ink as the bar's mark, so it reads on a pale and on a dark card. */
.hb-progress-ring-mark { stroke: var(--hb-ink-2); stroke-width: 3; stroke-linecap: round; opacity: 0.55; }
.hb-progress-ring-pct {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: calc(20 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
}
.hb-progress-ring-dash .hb-progress-ring-pct { padding-bottom: 12px; }

@media (prefers-reduced-motion: reduce) {
  .hb-progress-fill { animation: none; }
}
`;var Ww=`/* Streak */
.hb-streak { padding: 0; overflow: hidden; }
.hb-streak-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px 12px; }
.hb-streak-label {
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-accent-ink);
}
.hb-streak-count {
  font-size: calc(32 * var(--hb-px, 1px));
  line-height: calc(38 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-streak-count span { text-transform: capitalize; }
.hb-streak-medal {
  flex: none;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-left: auto;
  border-radius: 999px;
  color: #fff;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--hb-chart-2) 45%, #fff), var(--hb-chart-2) 55%,
    color-mix(in srgb, var(--hb-chart-2) 75%, #000));
  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--hb-chart-2) 70%, transparent);
}
.hb-streak-week { display: grid; padding: 12px 8px; border-top: 1px solid var(--hb-line); }
.hb-streak-day { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.hb-streak-day-label { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-streak-done {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-streak-date {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  font-size: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-streak-dot { width: 4px; height: 4px; border-radius: 999px; }
.hb-streak-today .hb-streak-day-label, .hb-streak-today .hb-streak-date { font-weight: 700; color: var(--hb-ink); }
.hb-streak-today .hb-streak-dot { background: var(--hb-ink-2); }
`;var Pw=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var Jw=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
   text, so rows stay even however long a reason is. The reason reads in up to three lines (the reader cuts it to
   about 120 characters between words), in full white with a shadow, and the photo stays bright: only the caption
   block darkens behind the text, there is no overlay over the whole card. */
.hb-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.hb-tile {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1.05;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 20px;
  color: #fff;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.15s var(--hb-ease-out);
}
.hb-tile:hover { transform: translateY(-1px); }
.hb-tile:active { transform: scale(0.98); }
.hb-tile:disabled { cursor: default; transform: none; }
.hb-tile-static { cursor: default; }
.hb-tile-static:hover,
.hb-tile-static:active { transform: none; }
/* A tile with details sits in a cell that takes its place in the grid, the \u24D8 in the cell's top-right corner on a
   frosted dot (it lies over a photo). A tile with neither run nor ask opens its details on a tap. The open details
   are a row of the grid right after the tile's own row: they span every column, and dense packing fills the tile's
   row first, so on a phone, where the grid wraps, they open under the tile tapped. */
.hb-tile-cell { position: relative; min-width: 0; }
.hb-tile-cell > .hb-tile { width: 100%; }
.hb-tile-open { cursor: pointer; }
.hb-tile-cell > .hb-info-mark { position: absolute; top: 8px; right: 8px; z-index: 1; }
.hb-tile-cell > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-tiles:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-tiles > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
.hb-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-tile-icon {
  position: absolute;
  top: 12px;
  left: 12px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
}
/* The scrim is localized: it is the caption block's own background, so it fades in over the text and nowhere
   else \u2014 the photo above the caption keeps its full brightness. It is already dark by the title (the top third of
   the fade does most of the work), so a title over snow or sky reads as well as the lines under it. */
.hb-tile-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 30px 12px 12px 14px;
  background: linear-gradient(180deg, rgba(12, 8, 24, 0) 0%, rgba(12, 8, 24, 0.46) 34%, rgba(12, 8, 24, 0.72) 100%);
}
.hb-tile-title { font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.3); }
.hb-tile-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: #fff;
  text-shadow: 0 1px 2px rgba(12, 8, 24, 0.55);
}
@media (prefers-reduced-motion: reduce) {
  .hb-tile { transition: none; }
}
`;var ek=`/* Checklist */
.hb-checklist { display: flex; flex-direction: column; }
.hb-checklist-head { display: flex; align-items: baseline; gap: 8px; }
.hb-checklist-head .hb-card-title { flex: 1; min-width: 0; }
.hb-checklist-count {
  margin-left: auto;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-checklist-count-done { color: var(--hb-good); }
.hb-checklist-track { display: block; height: 6px; margin: 8px 0 4px; overflow: hidden; border-radius: 999px; background: var(--hb-well); }
.hb-checklist-fill { display: block; width: 100%; height: 100%; border-radius: 999px; background: var(--hb-good); transform-origin: left; transition: transform 0.3s var(--hb-ease-out); }
.hb-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.hb-checklist-compact { display: flex; gap: 4px; margin: 8px 0 4px; }
.hb-check-seg {
  flex: 1 1 0; min-width: 8px; height: 18px; padding: 0; border: 1px solid var(--hb-line-strong);
  border-radius: 5px; background: var(--hb-well); cursor: pointer; transition: background 0.15s, border-color 0.15s;
}
.hb-check-seg.hb-check-active { border-color: var(--hb-accent); background: var(--hb-accent-soft); }
.hb-check-seg.hb-check-blocked { border-color: var(--hb-warn); background: color-mix(in srgb, var(--hb-warn) 22%, transparent); }
.hb-check-seg.hb-check-skipped { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-seg.hb-check-on { border-color: var(--hb-good); background: var(--hb-good); }
.hb-check-seg.hb-check-pointer { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-check-seg:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-checklist-group-label { padding: 10px 0 2px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-check {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 7px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
/* An item with details: the \u24D8 ends the row, level with the first line; the tick button takes the rest. The open details
   sit under the row, the notch under the \u24D8. */
.hb-checklist-row-info { display: flex; align-items: flex-start; }
.hb-checklist-row-info > .hb-check { flex: 1 1 0; width: auto; min-width: 0; }
.hb-checklist-row-info > .hb-info-mark { margin: 6px 0 0 8px; }
.hb-checklist-group > .hb-info-peek, .hb-checklist-plain > .hb-info-peek { margin: 2px 0 8px; }
.hb-check:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 8px; }
.hb-check-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-top: 0.5px;
  border: 2px solid var(--hb-line-strong);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background 0.15s, border-color 0.15s;
}
/* The state is a shape on the same 22px mark, so no icon has to carry it: a dot for the item being worked on, a bar
   for one that cannot move, a dashed ring for one dropped on purpose. */
.hb-check-mark::after { content: ""; display: block; border-radius: 999px; }
.hb-check-active .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-active .hb-check-mark::after { width: 8px; height: 8px; background: var(--hb-accent); }
.hb-check-blocked .hb-check-mark { border-color: var(--hb-warn); }
.hb-check-blocked .hb-check-mark::after { width: 10px; height: 2px; background: var(--hb-warn); }
.hb-check-skipped .hb-check-mark { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-pointer .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-on .hb-check-mark { border-color: var(--hb-good); background: var(--hb-good); color: var(--hb-surface); }
.hb-check-text { flex: 1; min-width: 0; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); transition: color 0.15s; }
.hb-check-line { display: flex; align-items: baseline; gap: 8px; }
.hb-check-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.hb-check-state { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); white-space: nowrap; }
.hb-check-blocked .hb-check-state { color: var(--hb-warn); }
.hb-check-owner { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-check-note { display: block; margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-check-source { display: block; margin-top: 1px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-check-on .hb-check-text { color: var(--hb-muted); }
.hb-check-on .hb-check-label { text-decoration: line-through; text-decoration-thickness: 1px; }
@media (prefers-reduced-motion: reduce) {
  .hb-checklist-fill, .hb-check-mark, .hb-check-text, .hb-check-seg { transition: none; }
}
`;var tk=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
.hb-calc { display: flex; flex-direction: column; }
/* At the top of a reply sliders stop at 720px rather than stretching across a wide board, placed or not; in a
   layout block they fill their place. */
.hb-blocks > .hb-calc, .hb-blocks > .hb-place > .hb-calc,
.hb-blocks > .hb-slot > .hb-calc, .hb-blocks > .hb-slot > .hb-place > .hb-calc { max-width: 720px; }
.hb-calc-slider { display: block; padding: 8px 0; }
.hb-calc-head { display: flex; align-items: baseline; gap: 8px; }
.hb-calc-label { flex: 1; min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-calc-value { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-range { display: block; width: 100%; margin: 8px 0 0; accent-color: var(--hb-accent); cursor: pointer; }
.hb-calc-ends { display: flex; justify-content: space-between; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-calc-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }
/* A calculator's live chart sits in the calculator's card, so it drops its own card look. */
.hb-calc > .hb-chart { margin-top: 10px; padding: 10px 0 0; border: 0; border-top: 1px solid var(--hb-line); border-radius: 0; background: none; }
.hb-calc-result { min-width: 0; padding: 10px 14px; border-radius: 14px; background: var(--hb-accent-soft); }
.hb-calc-result-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-accent-ink); }
.hb-calc-result-value {
  margin-top: 2px;
  font-size: calc(20 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`;var nk=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
   the line chart. The sliders use the calculator's .hb-calc-slider and .hb-range; the legend the chart's. */
.hb-sim { display: flex; flex-direction: column; gap: 12px; container-type: inline-size; }
.hb-blocks > .hb-sim, .hb-blocks > .hb-place > .hb-sim,
.hb-blocks > .hb-slot > .hb-sim, .hb-blocks > .hb-slot > .hb-place > .hb-sim { max-width: 720px; }
.hb-sim-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
.hb-sim-switch { display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-sim-switch button {
  min-height: 30px;
  padding: 5px 12px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-sim-switch button[aria-pressed="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 2px var(--hb-line-strong); }
.hb-sim-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-sim-controls { display: grid; grid-template-columns: 1fr; gap: 0 18px; align-items: center; }
@container (min-width: 560px) { .hb-sim-controls { grid-template-columns: auto 1fr 1fr; } }
.hb-sim-play { justify-self: start; }
.hb-sim-piles { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
.hb-sim-pile { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-sim-pile-name { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-sim-amount { font-size: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
.hb-sim-canvas { display: block; width: 100%; border-bottom: 1px solid var(--hb-line-strong); }
.hb-sim-chart { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-sim-chart svg { display: block; overflow: visible; }
.hb-sim-chart text { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-sim-grid { stroke: var(--hb-line); }
.hb-sim-line { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.hb-sim-point { fill: currentColor; stroke: var(--hb-surface); stroke-width: 2; }
`;var ak=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
   layout block. */
.hb-blocks > .hb-form, .hb-blocks > .hb-place > .hb-form,
.hb-blocks > .hb-slot > .hb-form, .hb-blocks > .hb-slot > .hb-place > .hb-form { max-width: 720px; }
.hb-form-field { display: block; padding: 8px 0; }
.hb-form fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.hb-form-sent fieldset { opacity: 0.6; }
.hb-form-label { display: block; margin-bottom: 6px; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-input {
  display: block;
  width: 100%;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(14 * var(--hb-px, 1px));
  color-scheme: light dark;
}
textarea.hb-input { height: auto; padding: 8px 12px; line-height: calc(20 * var(--hb-px, 1px)); resize: vertical; }
.hb-input:focus { outline: 2px solid var(--hb-accent); outline-offset: -1px; }
.hb-input::placeholder { color: var(--hb-muted); }
.hb-options { display: flex; flex-wrap: wrap; gap: 8px; }
.hb-option {
  min-height: 34px;
  max-width: 100%;
  margin: 0;
  padding: 6px 14px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  background: none;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.hb-option:hover { background: var(--hb-well); }
.hb-option-on, .hb-option-on:hover { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 600; }
.hb-option:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-option:disabled { cursor: default; }
.hb-form-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.hb-form-done { flex: 1; font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-good); }
/* Form extras: group headings, option notes, a select's note and a slider's end words */
.hb-form-group { padding: 12px 0 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-option-note { display: block; font-size: calc(11.5 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px)); font-weight: 400; color: var(--hb-muted); }
.hb-option-on .hb-option-note { color: var(--hb-accent-ink); }
.hb-form-note { display: block; margin-top: 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-form-ends { display: flex; justify-content: space-between; gap: 8px; margin-top: 2px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) {
  .hb-option { transition: none; }
}
`;var rk=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
   sit on soft tinted chips, not loud badges. */
.hb-brief { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px; padding: 14px 18px;
  border-radius: 18px; color: #fff; background: linear-gradient(160deg, #1d4fa3, #3a6cc0); }
.hb-brief::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5; }
.hb-brief > * { position: relative; z-index: 1; }
.hb-brief-clear { background: linear-gradient(160deg, #1d4fa3 0%, #2c62bd 60%, #3a6cc0 100%); }
.hb-brief-cloud { background: linear-gradient(160deg, #3f4c63 0%, #55637c 60%, #66748c 100%); }
.hb-brief-rain { background: linear-gradient(160deg, #34435b 0%, #4d5e78 55%, #5f708a 100%); }
.hb-brief-rain::after { background: repeating-linear-gradient(105deg, transparent 0 13px, rgba(255, 255, 255, .08) 13px 14px); }
.hb-brief-snow { background: linear-gradient(160deg, #4a5d7c 0%, #5a6d8c 60%, #627592 100%); }
.hb-brief-storm { background: linear-gradient(160deg, #262f45 0%, #44506b 60%, #5a6680 100%); }
.hb-brief-fog { background: linear-gradient(160deg, #525a68 0%, #646d7b 60%, #6b7482 100%); }
.hb-brief-night { background: linear-gradient(160deg, #141b38 0%, #2a3566 60%, #45508a 100%); }
.hb-brief-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 6px 16px; }
.hb-brief-hello { display: flex; flex-direction: column; min-width: 0; }
.hb-brief-date { font-size: calc(12 * var(--hb-px, 1px)); opacity: .85; }
.hb-brief h2 { margin: 2px 0 0; font-size: calc(19 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 700; letter-spacing: -0.01em; color: #fff; }
.hb-brief-wx { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.hb-brief-temp { font-size: calc(26 * var(--hb-px, 1px)); line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-brief-sky { margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); opacity: .9; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-brief-line, :is(.hb-blocks, .hb-tag) p.hb-brief-line { margin: 0; font-size: calc(15 * var(--hb-px, 1px)); line-height: 1.4; font-weight: 600; }
.hb-brief-bad, .hb-brief-good { padding: 1px 6px; border-radius: 6px; }
.hb-brief-bad { background: rgba(255, 110, 110, .3); }
.hb-brief-good { background: rgba(110, 230, 160, .26); }
`;var ok=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
   state, outline help buttons, one solid pay link. */
.hb-tr { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tr-switch { align-self: flex-start; display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-tr-switch button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;
  border-radius: 999px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-tr-switch button[aria-selected="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 3px rgba(15, 20, 30, .14); }
.hb-tr-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-badge { min-width: 18px; height: 18px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center;
  font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; background: var(--hb-line-strong); color: var(--hb-ink); }
.hb-tr-badge-red { background: #d63b2f; color: #fff; }
.hb-tr-badge-green { background: var(--hb-good); color: #fff; }
.hb-tr-pulse { animation: hb-tr-pulse 1.2s ease 1; }
@keyframes hb-tr-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--hb-good) 60%, transparent); }
  100% { box-shadow: 0 0 0 8px transparent; } }
.hb-tr-list { display: flex; flex-direction: column; gap: 8px; }
.hb-tr-card, .hb-tr-row { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 12px;
  border: 1px solid var(--hb-line); border-left: 3px solid var(--hb-line-strong); border-radius: 12px; background: var(--hb-card); }
.hb-tr-overdue { border-left-color: #d63b2f; }
.hb-tr-today, .hb-tr-soon { border-left-color: #e08a1e; }
.hb-tr-closed { border-left-color: var(--hb-good); background: color-mix(in srgb, var(--hb-good) 7%, var(--hb-card)); }
.hb-tr-protected { border-left-color: #d63b2f; }
.hb-tr-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-tr-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; line-height: 1.3; min-width: 0; overflow-wrap: anywhere; }
.hb-tr-amount { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-tr-pill { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 999px;
  font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600; background: var(--hb-well); color: var(--hb-muted); }
.hb-tr-pill::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-tr-pill-overdue { color: #c4321f; background: color-mix(in srgb, #d63b2f 12%, transparent); }
.hb-tr-pill-today, .hb-tr-pill-soon { color: #9a5a00; background: color-mix(in srgb, #e08a1e 14%, transparent); }
.dark .hb-tr-pill-overdue { color: #ff9a8a; }
.dark .hb-tr-pill-today, .dark .hb-tr-pill-soon { color: #ffc46b; }
.hb-tr-acts { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.hb-tr-go, .hb-tr-help { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 4px 10px; border-radius: 999px; line-height: 1.3; }
.hb-tr-go { background: var(--hb-accent); color: var(--hb-on-accent); text-decoration: none; }
.hb-tr-help { all: unset; cursor: pointer; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px; border-radius: 999px;
  border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-tr-go:focus-visible, .hb-tr-help:focus-visible, .hb-tr-link:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-verb { font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); white-space: nowrap; }
.hb-tr-closed .hb-tr-verb { color: var(--hb-good); }
.hb-tr-protected .hb-tr-verb { color: #c4321f; }
.dark .hb-tr-protected .hb-tr-verb { color: #ff9a8a; }
.hb-tr-why { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-link { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); text-decoration: underline;
  text-underline-offset: 3px; }
.hb-tr-details summary { cursor: pointer; width: max-content; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-details dl { display: grid; grid-template-columns: max-content 1fr; gap: 3px 10px; margin: 6px 0 0; padding: 8px 10px;
  border-radius: 8px; background: var(--hb-well); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-tr-details dt { color: var(--hb-muted); }
.hb-tr-details dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-tr-empty, :is(.hb-blocks, .hb-tag) p.hb-tr-empty { margin: 0; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) { .hb-tr-pulse { animation: none; } }
`;var ik=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
.hb-prep { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-prep-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-prep-group { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--hb-line);
  border-radius: 12px; background: var(--hb-card); }
.hb-prep-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-prep-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; }
.hb-prep-date { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-prep-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.hb-prep-idea { all: unset; cursor: pointer; position: relative; overflow: hidden; border-radius: 10px; aspect-ratio: 4 / 3;
  max-width: 100%; background: linear-gradient(140deg, #6b7a99, #a3b0c7); }
.hb-prep-idea img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-prep-idea:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-prep-cap { position: absolute; inset: auto 0 0 0; padding: 16px 8px 6px; color: #fff; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600;
  line-height: 1.25; background: linear-gradient(180deg, transparent, rgba(10, 8, 20, .72)); display: flex; flex-direction: column; }
.hb-prep-cap small { font-size: calc(10.5 * var(--hb-px, 1px)); font-weight: 500; opacity: .85; }
.hb-prep-ask { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px;
  border-radius: 999px; border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-prep-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var lk=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
   a phone. */
.hb-blocks .hb-cal { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 18px;
  padding: 12px 16px; border-radius: 22px;
  background: linear-gradient(110deg, color-mix(in srgb, #8a63d2 12%, var(--hb-card)),
    color-mix(in srgb, #e86aa6 9%, var(--hb-card)) 80%); }
@media (max-width: 760px) { .hb-blocks .hb-cal { grid-template-columns: auto minmax(0, 1fr); }
  .hb-cal-week { grid-column: 1 / -1; } }

.hb-cal-date { display: flex; flex-direction: column; align-items: center; min-width: 76px; padding-right: 16px;
  border-right: 1px solid var(--hb-line); }
.hb-cal-weekday { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--hb-ink-2); }
.hb-cal-day { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-cal-month { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }

.hb-cal-mid { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hb-cal-next-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.hb-cal-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-cal-next { display: inline-flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-cal-next-when { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent); }
.hb-cal-next-time { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-cal-next-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-cal-ask { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px;
  border-radius: 99px; background: var(--hb-ink); color: var(--hb-surface, #fff); font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600;
  margin-left: auto; }
.hb-cal-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-cal-events { list-style: none; margin: 0; padding: 0 28px 2px 0; display: flex; gap: 5px; overflow-x: auto; overflow-y: hidden;
  scrollbar-width: none; mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
.hb-cal-events li { flex: 0 0 auto; display: inline-flex; align-items: baseline; gap: 4px; padding: 2px 8px;
  border-radius: 99px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent);
  border: 1px solid var(--hb-line); font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.5; white-space: nowrap; }
.hb-cal-event-time { font-weight: 700; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-event-title { font-weight: 500; }
.hb-cal-empty { font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }

.hb-cal-week { list-style: none; margin: 0; padding: 3px; display: grid; grid-template-columns: repeat(7, 30px); gap: 2px;
  border-radius: 16px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent); border: 1px solid var(--hb-line); }
@media (max-width: 760px) { .hb-cal-week { grid-template-columns: repeat(7, minmax(0, 1fr)); } }
.hb-cal-week li { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 3px 0; border-radius: 10px;
  font-size: calc(10 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-cal-week li b { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-week li i { width: 4px; height: 4px; border-radius: 50%; }
.hb-cal-week li.has-events i { background: var(--hb-accent); }
.hb-cal-week li.is-selected { background: var(--hb-ink); color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected b { color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected.has-events i { background: var(--hb-surface, #fff); }
/* An event with details: a tap anywhere on it opens them, the \u24D8 follows its name (smaller than elsewhere, with no
   height of its own, so the pill keeps its size; its centre stays within 2px of where the peek's notch aims), and the
   open details take one full-width row of the card (core/info/ItemPeek.tsx): after the strip when wide, between the
   events and the week when stacked on a phone. Shut, the row draws nothing (info.css), so it adds no grid gap. */
.hb-cal-event-open { cursor: pointer; }
.hb-cal-event-open > .hb-info-mark { width: 18px; height: 18px; margin: -4px 0; }
.hb-cal-event-open > .hb-info-mark svg { width: 14px; height: 14px; }
.hb-cal > .hb-info-peeks { grid-column: 1 / -1; }
.hb-cal > .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
@media (max-width: 760px) { .hb-cal > .hb-info-peeks { order: 1; } .hb-cal > .hb-cal-week { order: 2; } }
`;var sk=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
   and the deep night pair in dark mode (--kda, --kdb). */
.hb-up { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-up-row { --up-n: 2; }
/* Only whole cards: as many as fit the width (about 160px or more each), never one sliced at the edge. The rest
   scroll in, a card at a time. */
@container (min-width: 520px) { .hb-up-row { --up-n: 3; } }
@container (min-width: 700px) { .hb-up-row { --up-n: 4; } }
@container (min-width: 880px) { .hb-up-row { --up-n: 5; } }
@container (min-width: 1060px) { .hb-up-row { --up-n: 6; } }
.hb-up-heading { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-up-row { display: flex; gap: 12px; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; padding: 2px 0 8px;
  scrollbar-width: none; }
.hb-up-card { all: unset; box-sizing: border-box; cursor: pointer; scroll-snap-align: start; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n));
  min-width: 0; min-height: 168px; padding: 12px; border-radius: 24px; display: flex; flex-direction: column;
  background: linear-gradient(150deg, var(--ka), var(--kb)); color: #1d1a2c; border: 1px solid rgba(255, 255, 255, .6);
  box-shadow: 0 14px 30px -22px rgba(40, 30, 70, .45); transition: transform .15s var(--hb-ease-out); }
.dark .hb-up-card { background: linear-gradient(150deg, var(--kda), var(--kdb)); color: #f4f2fb; border-color: rgba(255, 255, 255, .08); }
.hb-up-card:hover { transform: translateY(-2px); }
.hb-up-card:active { transform: scale(.98); }
.hb-up-card:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* A card with details sits in a cell that takes its place in the row; the \u24D8 is in the cell's bottom-right corner,
   where nothing else of the card is (the art is top-right). The open details sit once after the row (in the compact
   grid, right after the card: see there). */
.hb-up-cell { position: relative; display: flex; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n)); min-width: 0;
  scroll-snap-align: start; }
.hb-up-cell > .hb-up-card { flex: 1 1 auto; }
.hb-up-cell > .hb-info-mark { position: absolute; right: 8px; bottom: 8px; z-index: 1; opacity: .7; }
.hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #1d1a2c; }
.dark .hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #f4f2fb; }
.hb-up-cell > .hb-info-mark:hover, .hb-up-cell > .hb-info-mark[aria-expanded="true"] { opacity: 1; }
.hb-up .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-up-top { display: flex; align-items: flex-start; justify-content: space-between; }
.hb-up-top > span { display: flex; flex-direction: column; }
.hb-up-weekday { display: inline-flex; align-items: center; gap: 6px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; opacity: .75; }
.hb-up-source { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: rgba(255, 255, 255, .85); color: #4a4560; }
.dark .hb-up-source { background: rgba(255, 255, 255, .14); color: #f4f2fb; }
.hb-up-day { font-size: calc(32 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-up-title { margin-top: 10px; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.25; font-weight: 600; display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 36px; }
.hb-up-meta { margin-top: auto; padding-top: 6px; font-size: calc(12.5 * var(--hb-px, 1px)); opacity: .7; font-variant-numeric: tabular-nums; }
/* A tracked item's state: a small pill (dot + words) on a translucent ground, so the card's own colours stay. Red only
   for overdue; amber for today and soon. */
.hb-up-state { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; margin-top: 6px;
  padding: 3px 7px; border-radius: 999px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600;
  background: rgba(255, 255, 255, .78); }
.dark .hb-up-state { background: rgba(0, 0, 0, .32); }
.hb-up-state::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-up-state-overdue { color: #c4321f; }
.hb-up-state-today, .hb-up-state-soon { color: #9a5a00; }
.dark .hb-up-state-overdue { color: #ff9a8a; }
.dark .hb-up-state-today, .dark .hb-up-state-soon { color: #ffc46b; }
/* Compact (Today): smaller cards in rows that fit the width, no sideways scroll; at most two rows. */
.hb-up-compact { display: grid; grid-template-columns: repeat(auto-fit, minmax(124px, 1fr)); gap: 8px; overflow: visible;
  padding: 0; grid-auto-rows: auto; }
.hb-up-compact .hb-up-card { min-height: 112px; padding: 10px; border-radius: 16px; }
.hb-up-compact .hb-up-day { font-size: calc(22 * var(--hb-px, 1px)); }
.hb-up-compact .hb-up-title { margin-top: 6px; font-size: calc(13 * var(--hb-px, 1px)); min-height: 0; }
.hb-up-compact .hb-up-meta { font-size: calc(11.5 * var(--hb-px, 1px)); }
/* At most 8 cards (4 at 480px or less). Only cards count: an open peek's wrapper is a child of the grid too, and
   would otherwise push the last card shown out. */
.hb-up-compact > :nth-child(n+9 of .hb-up-card, .hb-up-cell) { display: none; }
@container (max-width: 480px) {
  .hb-up-compact { grid-template-columns: 1fr 1fr; }
  .hb-up-compact > :nth-child(n+5 of .hb-up-card, .hb-up-cell) { display: none; }
}
/* The compact grid wraps, so a card's open details sit right after it, as a full-width row under the card's own row;
   dense lets the cards after it fill the rest of that row. (The grid is auto-fit: while the peek is open, a grid with
   fewer cards than fit in a row keeps its empty tracks, so those cards are narrower until it closes.) */
.hb-up-compact:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-up-compact > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
@media (prefers-reduced-motion: reduce) { .hb-up-card { transition: none; } .hb-up-card:hover { transform: none; } }
`;var ck=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var uk=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
   plugin's own pieces (cards, chips, pills, the chart and table blocks) and the shared tokens; a widget carries no
   style of its own, so nothing here is written by the model. */
.hb-widget {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* The gap a layout element asked for; xs through lg keep to the spacing the rest of the blocks use. */
.hb-widget-gap-xs { gap: 4px; }
.hb-widget-gap-sm { gap: 6px; }
.hb-widget-gap-md { gap: 10px; }
.hb-widget-gap-lg { gap: 14px; }
.hb-widget-stack, .hb-widget-row, .hb-widget-grid, .hb-widget-surface { display: flex; flex-direction: column; min-width: 0; }
.hb-widget-row { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
/* A row shares its width between the parts, as the block rows do; a pill or a chip keeps its own. */
.hb-widget-row > * { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-widget-row > .hb-widget-button, .hb-widget-row > .hb-widget-badge { flex: 0 0 auto; }
.hb-widget-grid { display: grid; align-items: start; }
.hb-widget-grid-1 { grid-template-columns: minmax(0, 1fr); }
.hb-widget-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-widget-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.hb-widget-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 560px) {
  .hb-widget-grid-3, .hb-widget-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.hb-widget-surface {
  gap: 10px;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* Content */
.hb-widget-text { min-width: 0; }
.hb-widget-tone-muted { color: var(--hb-muted); }
.hb-widget-tone-good { color: var(--hb-good); }
.hb-widget-tone-warn { color: var(--hb-warn); }
.hb-widget-tone-bad { color: var(--hb-bad); }
.hb-widget-tone-info { color: var(--hb-accent-ink); }
.hb-widget-figure { min-width: 0; padding: 2px 0; }
.hb-widget-figure-label { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-widget-figure-value {
  font-size: calc(24 * var(--hb-px, 1px));
  line-height: calc(30 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.hb-widget-badge { display: flex; align-items: center; gap: 6px; }
.hb-widget-chip-bad { background: color-mix(in srgb, var(--hb-bad) 14%, transparent); color: var(--hb-bad); }
/* Controls: the shared input and range pieces, with the label and the value now on one line above. */
.hb-widget-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 6px 0; }
.hb-widget-field-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.hb-widget-label { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-widget-value { font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-widget-check { flex-direction: row; align-items: center; gap: 8px; }
.hb-widget-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--hb-accent); }
.hb-widget-button { display: flex; align-items: center; }
/* A figure the expression could not produce, or a binding that could not be evaluated: one quiet line. */
.hb-widget-note { display: block; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-warn); }
.hb-widget-repeat { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
`;var dk=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
.hb-cal-add {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 11px 14px;
  border-radius: 14px;
  background: var(--hb-well);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-cal-add-title { font-weight: 700; color: var(--hb-ink); }
.hb-cal-add-when { color: var(--hb-accent-ink); font-weight: 600; }
.hb-cal-add-place, .hb-cal-add-note { color: var(--hb-ink-2); }
.hb-cal-add-button { margin-top: 8px; }
`;var pk=`/* person: a round photo or initials, then the name and the role. */
.hb-person { display: flex; align-items: center; gap: 12px; min-width: 0; }
.hb-person-photo {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: 0.02em;
}
.hb-person-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-person-words { min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(19 * var(--hb-px, 1px)); }
.hb-person-name { font-weight: 700; color: var(--hb-ink); overflow-wrap: anywhere; }
.hb-person-name a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-person-role { color: var(--hb-ink-2); }
`;var hk=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
.hb-quote {
  margin: 0;
  padding: 2px 0 2px 12px;
  border-left: 3px solid var(--hb-accent-soft);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-quote-text { margin: 0; color: var(--hb-ink); font-style: italic; overflow-wrap: anywhere; }
.hb-quote-by {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 4px;
  color: var(--hb-muted);
  font-size: calc(12.5 * var(--hb-px, 1px));
}
.hb-quote-by a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-quote-stars {
  position: relative;
  display: inline-block;
  color: var(--hb-line-strong);
  font-size: calc(13 * var(--hb-px, 1px));
  letter-spacing: 1px;
  line-height: 1;
}
.hb-quote-stars-fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  white-space: nowrap;
  color: var(--hb-warn);
}
`;var fk=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
   wide board (direction A of mockups/popover-ux-2026-12-06.html) and the inline peek it opens under the item on a
   narrow board, or when the panel has no room (direction C). */

/* The board's panel is placed in board coordinates (InfoPanel.tsx). */
.hb-blocks { position: relative; }

/* The mark: a quiet 22px circle, accent-tinted on hover and filled while its details are open. The ::after grows
   the tap target to 40px without moving anything around it. */
.hb-info-mark {
  appearance: none;
  box-sizing: border-box;
  position: relative;
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  line-height: 0;
  vertical-align: middle;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.hb-info-mark::after { content: ""; position: absolute; inset: -9px; border-radius: 999px; }
.hb-info-mark:hover { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-info-mark:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-info-mark[aria-expanded="true"] { background: var(--hb-accent); color: var(--hb-on-accent); }

/* A block with details of its own: the mark sits in its top-right corner and the open details right under it.
   The wrapper is a column, so the block keeps filling its row cell when it sits in a row.
   --hb-info-end is how far the mark sits from the block's right edge; the words that run to that edge keep clear of it
   (end padding, below). Controls of the host own the same corner, so the mark moves left of them (checked in a
   browser against the real stylesheets):
     - the board's Expand button (and the board menu under it) sit 6px\u201334px from the board's right edge, on the first
       block's top right: the first block's mark moves to 42px;
     - the Export button (host/ExportChrome.tsx: every chart and every table, and only those) sits at its block's own
       corner, 8px\u201334px, or, for a block whose top is within 80px of the board's top (the first block, or the one
       after a short heading), slid left of Expand at 46px\u201372px (cornerOf). CSS cannot know which, so a chart's or a
       table's mark always sits at 76px, clear of both.
   A kpis row's tiles carry marks of their own in their corners, so a kpis row with details of its own makes a strip
   above the row for its mark. */
.hb-info-corner { --hb-info-end: 8px; position: relative; display: flex; flex-direction: column; min-width: 0; }
.hb-info-corner > :first-child { flex: 1 1 auto; }
.hb-info-corner > .hb-info-mark { position: absolute; top: 8px; right: var(--hb-info-end); z-index: 1; }
/* The first block, plain or inside the .hb-place box an aligned board gives it. :where() keeps this rule at the weight
   of one class, so the chart and table rule under it wins however the first block is wrapped. */
:where(.hb-blocks > .hb-slot:first-child, .hb-blocks > .hb-slot:first-child > .hb-place) > .hb-info-corner { --hb-info-end: 42px; }
.hb-info-corner:has(> :is(.hb-chart, .hb-table-card)) { --hb-info-end: 76px; }
.hb-info-corner:has(> .hb-kpis) { padding-top: 30px; }
/* Words that run to the right edge keep clear of the mark. */
.hb-blocks .hb-info-corner > .hb-callout, .hb-blocks .hb-info-corner > .hb-kpi, .hb-blocks .hb-info-corner > .hb-weather {
  padding-inline-end: calc(var(--hb-info-end) + 28px);
}
/* A chart's headline row (its title and change chip; a pie's or a bar list's title stands alone), a table's caption,
   a calculator's title and its first slider's label row. */
.hb-info-corner > .hb-chart .hb-chart-head, .hb-info-corner > .hb-chart > .hb-chart-title,
.hb-info-corner > .hb-table-card .hb-table-caption, .hb-info-corner > .hb-calc > .hb-card-title,
.hb-info-corner > .hb-calc > .hb-calc-slider:first-child .hb-calc-head { padding-inline-end: calc(var(--hb-info-end) + 14px); }
/* A table with no caption starts with its header row: the mark gets a strip of its own above it. */
.hb-info-corner > .hb-table-card:not(:has(.hb-table-caption)) { padding-top: 30px; }
/* The width caps a top-level block takes as a direct child of its slot (chart.css, calculator.css, form.css,
   simulate.css) move to the wrapper, so the mark stays on the card's own corner. */
.hb-blocks > .hb-slot > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim),
.hb-blocks > .hb-slot > .hb-place > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim) {
  max-width: 720px;
}
/* A placed kpis row (tokens.css) gathers its cards the same way through the wrapper. */
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis,
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { justify-content: end; }

/* The inline peek: part of the board's own flow, under its item, with a notch pointing up at it. The notch sits at
   --hb-info-notch-x across the peek: InfoPeek.tsx moves it under the \u24D8 the details belong to (22px is only where it
   stands until then). When it opens it scrolls into view (InfoPeek.tsx), stopping this far short of the chat's
   edges: the chat's composer floats over the bottom of the chat (about 55px on a phone), so its foot stays clear. */
.hb-info-peek {
  --hb-info-notch-x: 22px;
  scroll-margin: 12px 0 80px;
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
  animation: hb-info-appear 0.22s var(--hb-ease-out);
}
/* An item in a strip or a grid (ItemPeek.tsx) sends its peek through a wrapper that draws no box. A sideways strip's
   open details sit once, after the strip, in this place of their own; a grid's follow their item as a row. */
.hb-info-peek-at { display: contents; }
.hb-info-peeks:empty { display: none; }
.hb-info-peek-notch {
  position: absolute;
  top: -7px;
  left: calc(var(--hb-info-notch-x) - 6px);
  width: 12px;
  height: 12px;
  transform: rotate(45deg);
  border: 1px solid var(--hb-line);
  border-right: 0;
  border-bottom: 0;
  background: var(--hb-surface);
}
.hb-info-peek > .hb-info-head { padding: 10px 8px 0 14px; }
.hb-info-peek .hb-info-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); }
.hb-info-peek > .hb-info-body { padding: 8px 14px 14px; }

/* The anchored panel: floats over the board beside its \u24D8, at most 560px tall (the details scroll inside it), with a
   notch on the side facing the \u24D8 at --hb-info-notch along that side. Its width (340px, or 480px with a chart or a
   table inside) and its place are set by InfoPanel.tsx. */
.hb-info-panel {
  position: absolute;
  z-index: 10;
  display: flex;
  flex-direction: column;
  max-height: min(560px, calc(100vh - 16px));
  border: 1px solid var(--hb-line-strong);
  border-radius: 16px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  box-shadow: var(--hb-shadow);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
}
/* While a photo (or a chart's detail) is open large from inside the panel, the panel stops being a stacking context,
   so the full-window layer stacks against the whole page rather than under the panel's own z-index. */
.hb-info-panel:has(.hb-photo-overlay, .hb-chart-detail) { z-index: auto; }
/* It slides in from its \u24D8: the animation starts once it is placed (data-side), never while it is measured. */
.hb-info-panel[data-side] { animation: hb-info-slide 0.2s var(--hb-ease-out); }
.hb-info-panel[data-side="right"] { --hb-info-from: translateX(-6px); }
.hb-info-panel[data-side="left"] { --hb-info-from: translateX(6px); }
.hb-info-panel[data-side="below"] { --hb-info-from: translateY(-6px); }
.hb-info-panel[data-side="above"] { --hb-info-from: translateY(6px); }
.hb-info-panel-notch {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1px solid var(--hb-line-strong);
  border-top: 0;
  border-right: 0;
  background: var(--hb-surface);
}
.hb-info-panel[data-side="right"] > .hb-info-panel-notch {
  left: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(45deg);
}
.hb-info-panel[data-side="left"] > .hb-info-panel-notch {
  right: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(225deg);
}
.hb-info-panel[data-side="below"] > .hb-info-panel-notch {
  top: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(135deg);
}
.hb-info-panel[data-side="above"] > .hb-info-panel-notch {
  bottom: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(-45deg);
}
.hb-info-panel > .hb-info-head { align-items: flex-start; padding: 14px 12px 0 16px; }
.hb-info-panel .hb-info-title { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }
.hb-info-panel > .hb-info-body {
  min-height: 0;
  padding: 12px 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* What the peek and the panel share: the head (title, the item's time or place, \u2715) and the body. The title takes
   focus only by script, when the panel opens. */
.hb-info-head { flex: none; display: flex; align-items: center; gap: 6px; }
.hb-info-heading { flex: 1; min-width: 0; }
.hb-info-title { font-weight: 700; letter-spacing: -0.01em; }
.hb-info-title:focus { outline: none; }
.hb-info-meta { margin-top: 1px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-info-close {
  appearance: none;
  box-sizing: border-box;
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  cursor: pointer;
}
.hb-info-close:hover { background: var(--hb-well); color: var(--hb-ink); }
.hb-info-close:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-info-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }

/* Details laid out by GenUI (InfoContent.tsx): the collage, the captions line, the facts list and the action row.
   The peek's body is .hb-info-compact: photos two side by side, tighter facts, buttons full width. */

/* The collage: one large photo and two small beside it (direction A), or two side by side in the peek (C). Over a
   photo, words are white on a dark fade whatever the theme, as on the images block's own strip and overlay. */
.hb-collage {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
  height: 156px;
}
.hb-collage-3 > :first-child { grid-row: 1 / 3; }
.hb-collage-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr); }
.hb-collage-1 { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); height: 176px; }
.hb-collage-compact { height: 116px; }
.hb-collage-compact.hb-collage-1 { height: 150px; }
.hb-collage-tile {
  appearance: none;
  position: relative;
  display: block;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--hb-well);
  color: #fff;
  font: inherit;
  text-align: start;
  cursor: zoom-in;
}
.hb-collage-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-collage-tile img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-collage-text {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  padding: 18px 8px 6px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(14 * var(--hb-px, 1px));
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
}
.hb-collage-caption, .hb-collage-source { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-collage-caption { font-weight: 600; }
.hb-collage-source { font-size: calc(10 * var(--hb-px, 1px)); opacity: 0.8; }
.hb-collage-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
  font-size: calc(18 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}

/* Opened out ("+N" tapped): every photo in an even grid, three across (two in the peek), and the way back under it. */
.hb-collage-all { height: auto; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: none; }
.hb-collage-all > .hb-collage-tile { height: 96px; }
.hb-collage-all.hb-collage-compact { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-collage-all.hb-collage-compact > .hb-collage-tile { height: 104px; }
.hb-collage-fewer {
  appearance: none;
  grid-column: 1 / -1;
  justify-self: start;
  align-self: start;
  margin: 0;
  padding: 2px 0;
  border: 0;
  background: none;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-collage-fewer:hover { text-decoration: underline; text-underline-offset: 3px; }
.hb-collage-fewer:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Photos the host doesn't load leave their captions behind, as one quiet line. */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-info-captions, :is(.hb-blocks, .hb-tag) p.hb-info-captions { margin: 0; font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* The facts list: a quiet label and its value per line, hairlines between, labels in one column. */
.hb-info-facts {
  display: grid;
  grid-template-columns: fit-content(45%) minmax(0, 1fr);
  margin: 0;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
}
.hb-info-fact { display: contents; }
/* (margin: 0 because the chat around a board gives a bare dt a top margin, which would drop each label below its
   value; tests/test_info_layout.py, TestFactsInTheHostChat.) */
.hb-info-facts dt { margin: 0; padding: 6px 14px 6px 0; font-weight: 500; color: var(--hb-muted); }
.hb-info-facts dd {
  margin: 0;
  padding: 6px 0;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-info-fact + .hb-info-fact > dt,
.hb-info-fact + .hb-info-fact > dd { border-top: 1px solid var(--hb-line); }
.hb-info-compact .hb-info-facts { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); }
.hb-info-compact .hb-info-facts dt { padding: 3px 12px 3px 0; }
.hb-info-compact .hb-info-facts dd { padding: 3px 0; }

/* The action row: the links, buttons and calendar_add the details end with, on one line that wraps. A calendar_add
   card takes a line of its own. In the peek every button is full width, one under the other. */
.hb-info-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
.hb-info-actions > * { min-width: 0; }
.hb-info-actions > .hb-cal-add { flex-basis: 100%; }
.hb-info-actions .hb-link a { min-height: 36px; }
.hb-info-compact .hb-info-actions { flex-direction: column; align-items: stretch; gap: 8px; }
/* (A link line's box may be display: contents, host/blockTag.css, so its own link is centred too.) */
.hb-info-compact .hb-info-actions > .hb-link,
.hb-info-compact .hb-info-actions > .hb-link > a { align-self: center; }
.hb-info-compact .hb-info-actions .hb-pill { width: 100%; justify-content: center; }

@keyframes hb-info-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-info-slide { from { opacity: 0; transform: var(--hb-info-from, none); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .hb-info-mark { transition: none; }
  .hb-info-peek, .hb-info-panel[data-side] { animation: none; }
}
`;var bk=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
.hb-dash { box-sizing: border-box; height: 100%; overflow-y: auto; padding: 28px clamp(16px, 4vw, 40px) 48px;
  background: var(--hb-surface); color: var(--hb-ink); }
/* The page takes the whole window: no chat-column cap on it or the board inside it. */
.hb-blocks.hb-dash, .hb-dash > .hb-blocks { max-width: none; }
.hb-dash-head { margin-bottom: 18px; }
.hb-dash-date { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-dash-head h1 { margin: 6px 0 0; font-size: clamp(28px, 4vw, 36px); line-height: 1.12; font-weight: 700;
  letter-spacing: -0.025em; }
.hb-dash-sub { color: var(--hb-muted); }
/* On the Today page, a row of numbers spans the page's width; in chat it keeps its compact 200px cards. */
.hb-dash .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
/* A lone number (one stock's price) stays a card, not a banner. */
.hb-dash .hb-kpis:has(> :only-child) { grid-template-columns: minmax(150px, 320px); }
/* A designed page's snapshot line under the header: label \xB7 updated 09:12 \xB7 (why it failed) \xB7 \u21BB Refresh. */
.hb-refresh { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: -6px 0 16px; font-size: calc(13 * var(--hb-px, 1px));
  color: var(--hb-muted); }
.hb-refresh-label { font-weight: 700; color: var(--hb-ink-2); }
.hb-refresh-error { color: var(--hb-warn, #b7791f); }
.hb-refresh-button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 28px;
  padding: 0 12px; border-radius: 99px; border: 1px solid var(--hb-line); color: var(--hb-ink); font-weight: 600; }
.hb-refresh-button:disabled { cursor: default; opacity: .6; }
.hb-refresh-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var mk=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
   look: the button copies the composer's ghost icon buttons (control-classes.ts: GHOST_ICON_BTN) and the panel copies
   the app's floating menus (components/ui/menu.ts: menuSurfaceClass, menuItemClass), through the same CSS variables,
   with fallbacks for older hosts and pages outside Hermes. */
.hb-prompts-anchor {
  --hb-pr-ink: var(--foreground, var(--color-foreground, #1f2328));
  --hb-pr-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-pr-ink) 54%, transparent));
  --hb-pr-line: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-pr-ink) 14%, transparent));
  --hb-pr-row-hover: var(--ui-control-active-background, color-mix(in srgb, var(--hb-pr-ink) 7%, transparent));
  --hb-pr-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-pr-danger: var(--ui-danger, var(--dt-destructive, #b42318));
  --hb-pr-surface: var(--ui-bg-elevated, var(--popover, var(--background, Canvas)));
  --hb-pr-radius: var(--radius-md, 0.375rem);
  /* The theme's field colour. Hermes's older --ui-bg-input is #fcfcfc in the dark theme too, which left the blanks
     and the prompt box white, their light text hard to read. */
  --hb-pr-field: var(--portal-surface-field, var(--ui-bg-input, var(--background, Canvas)));
  display: inline-flex;
  color: var(--hb-pr-ink);
  font-family: var(--dt-font-sans, inherit);
}
.hb-prompts-anchor button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; margin: 0;
  padding: 0; }
.hb-prompts-anchor button:disabled { opacity: 0.5; cursor: default; }
.hb-prompts-anchor button:focus-visible { outline: 2px solid var(--hb-pr-accent); outline-offset: 1px; }

/* The button: the same box, icon size, muted colour and hover as the mic beside it. The accent only while the list is
   open, or for the one turn. */
.hb-prompts-anchor .hb-pr-spark {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted);
}
.hb-prompts-anchor .hb-pr-spark:hover {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}
.hb-prompts-anchor .hb-pr-spark.hb-pr-on,
.hb-prompts-anchor .hb-pr-spark.hb-pr-on:hover {
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); color: var(--hb-pr-accent);
}
/* A phone: Hermes widens --composer-control-size to 2.75rem itself; this is only for hosts that don't. */
.hb-prompts-anchor .hb-pr-spark.hb-pr-narrow { min-width: 2.5rem; min-height: 2.5rem; }
.hb-pr-glyph { width: 0.875rem; height: 0.875rem; fill: currentColor; display: block; }
/* The turn: only the middle and end frames are given, so the start is the button's own look, and with no fill mode
   nothing of it stays once it ends or is cut short (PromptButton also drops the class after 1s). */
@keyframes hb-pr-turn {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin {
  animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
}
/* The same turn under a second name: a tap mid-turn switches to it, and a new name starts the turn over. */
@keyframes hb-pr-turn-again {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin.hb-pr-again { animation-name: hb-pr-turn-again; }
/* With a mouse, the \u2726 turns and takes the accent as the pointer comes onto it ("you're looking at me"); a tap or click
   turns it too (PromptButton). Not on touch screens, where :hover sticks after a tap. */
@media (hover: hover) and (pointer: fine) {
  .hb-prompts-anchor .hb-pr-spark:hover { color: var(--hb-pr-accent); }
  .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hb-pr-glyph.hb-pr-spin, .hb-pr-glyph.hb-pr-spin.hb-pr-again, .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: none;
  }
}

/* The panel above the button (placed in PromptButton.tsx), or a bottom sheet on a phone: the app's menu surface. */
.hb-pr-panel {
  position: fixed; z-index: 60; display: flex; flex-direction: column; overflow: hidden; outline: none; padding: 0;
  border: 1px solid var(--hb-pr-line); border-radius: var(--radius-lg, 0.5rem);
  background: color-mix(in srgb, var(--hb-pr-surface) 96%, transparent);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  color: var(--color-popover-foreground, var(--hb-pr-ink));
  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.08), 0 16px 32px -24px rgba(0, 0, 0, 0.18));
  font-size: var(--conversation-text-font-size, 0.875rem); text-align: left;
}
/* The panel renders inside the composer's actions slot, so the Webapp's rule that centres composer buttons in the
   message-box row (margin-block on every \`button\` there, very specific) hits our list buttons too and makes the rows
   overlap. Nothing inside the panel belongs to that row. */
.hb-pr-panel button { margin-block: 0 !important; }
/* The sheet keeps one height, so it doesn't jump between the list and a row's screen. Its bottom padding keeps the
   rows and the sticky bar clear of the home indicator. */
.hb-pr-panel.hb-pr-sheet {
  width: 100vw; height: 72vh; border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  border-width: 1px 0 0; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* Plugins get no portals, so the sheet lives inside the message box's own layer, and the Webapp's coloured edge
   line under the box (a higher layer) would cut across the sheet's first row. Hide that line while the sheet is open;
   where there is no such line, this matches nothing. */
body:has(.hb-pr-sheet) .portal-composer-edge { visibility: hidden; }
.hb-pr-scrim { position: fixed; z-index: 59; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.4); }

/* The phone sheet in the app's page layer (host/pageLayer.tsx). A real iPhone cut the in-box sheet down to the message
   box, so the sheet goes into the app's own dialog, drawn at page level with its own dim. The dialog's centred box
   becomes a tall bottom sheet: a strip of the dimmed chat stays above it, to show where you are and to tap closed.
   The app styles its box with utility classes in a cascade layer, and under 640px wide makes every dialog the whole
   window with a rule of four attributes and classes (portal-floating.css). This selector is one stronger, so the \u2726
   sheet keeps its own shape without !important; other dialogs are untouched. */
:root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) {
  inset: auto 0 0 0; translate: none; transform: none; animation: hb-pr-rise 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
  width: 100%; max-width: none; height: 88dvh; max-height: calc(100dvh - env(safe-area-inset-top, 0px) - 44px);
  padding: 0; overflow: hidden; border-width: 1px 0 0;
  border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  --dialog-body-padding: 0; --dialog-max-h: 100dvh;
}
.hb-pr-layer > :has(> .hb-pr-paged) { display: flex; flex-direction: column; flex: 1; min-height: 0; padding: 0;
  overflow: hidden; }
@keyframes hb-pr-rise { from { transform: translateY(100%); } }
@media (prefers-reduced-motion: reduce) {
  :root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) { animation: none; }
}
/* The sheet inside it carries the \u2726 list's own variables (the anchor class), so it looks the same out of the box. */
.hb-pr-panel.hb-pr-sheet.hb-pr-paged {
  position: relative; inset: auto; display: flex; flex: 1; min-height: 0; width: 100%; height: auto;
  border: 0; border-radius: inherit; box-shadow: none; background: var(--hb-pr-surface);
  -webkit-backdrop-filter: none; backdrop-filter: none; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* A grab pill, as a cue only: the dim above and \u2715 close it. */
.hb-pr-paged::before { content: ""; flex: none; width: 36px; height: 4px; margin: 8px auto 2px; border-radius: 2px;
  background: var(--hb-pr-line); }
.hb-pr-paged .hb-pr-list, .hb-pr-paged .hb-pr-scroll { overscroll-behavior: contain; }
.hb-pr-paged .hb-pr-tablist { display: flex; flex: 1; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-tab { flex: 1; height: 2.25rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-icon { width: 2.75rem; height: 2.75rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-row { min-height: 60px; gap: 12px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-glyph-box { width: 36px; height: 36px; font-size: 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-phead b { font-size: 1.0625rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-scroll { padding: 4px 16px 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-fold summary { min-height: 44px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-bar { padding: 10px 16px; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-btn { height: 3rem; font-size: 1rem;
  border-radius: 0.625rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-primary { flex: 1.6; }

.hb-prompts { position: relative; display: flex; flex-direction: column; min-height: 0; flex: 1; font-size: 0.75rem;
  line-height: 1.4; }

/* Tabs: the app's segmented tab list (components/ui/tabs.tsx), made compact, over a hairline. */
.hb-pr-tabs { display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 8px; flex: none;
  border-bottom: 1px solid var(--hb-pr-line); }
.hb-pr-tablist { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: var(--radius-lg, 0.5rem);
  background: var(--color-muted, var(--dt-muted, color-mix(in srgb, var(--hb-pr-ink) 6%, transparent))); }
.hb-prompts-anchor .hb-pr-tab {
  height: 1.375rem; padding: 0 10px; border-radius: var(--hb-pr-radius); font-weight: 500; white-space: nowrap;
  color: var(--color-muted-foreground, var(--hb-pr-muted));
}
.hb-prompts-anchor .hb-pr-tab[aria-selected="true"] {
  background: var(--background, Canvas); color: var(--hb-pr-ink);
  box-shadow: var(--shadow-xs, 0 1px 2px rgba(0, 0, 0, 0.05));
}
.hb-pr-count { margin-left: 5px; color: var(--hb-pr-muted); }
.hb-pr-grow { flex: 1; }
.hb-prompts-anchor .hb-pr-icon {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted); font-size: 1rem; line-height: 1;
}
.hb-prompts-anchor .hb-pr-icon:hover:not(:disabled) {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}

/* Two panes: the rows, a hairline, the selected row's preview. */
.hb-pr-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 232px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr); }
.hb-pr-left { min-height: 0; display: flex; flex-direction: column; border-right: 1px solid var(--hb-pr-line); }
.hb-pr-pane { min-height: 0; display: flex; flex-direction: column; }
.hb-pr-scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 10px; }

/* Rows: glyph, bold title, one muted line of the blocks it draws. Only the selected row is lit (hover selects): no
   :hover or :focus-within highlight of its own, so two rows never light at once. */
.hb-pr-list { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 4px; outline: none; }
.hb-pr-row { display: flex; align-items: flex-start; gap: 10px; padding: 7px 8px; border-radius: var(--hb-pr-radius);
  cursor: pointer; user-select: none; }
.hb-pr-row[aria-selected="true"] { background: var(--hb-pr-row-hover); }
.hb-pr-list:focus-visible .hb-pr-row[aria-selected="true"] { box-shadow: inset 0 0 0 1.5px var(--hb-pr-accent); }
/* One pane (a phone) has no preview to follow the selection, so the first row would only look pressed: there the tint
   is for the keyboard, and a tap shows its own. */
.hb-pr-onepane .hb-pr-list:not(:focus-visible) .hb-pr-row[aria-selected="true"] { background: none; }
.hb-pr-onepane .hb-pr-row:active { background: var(--hb-pr-row-hover); }
.hb-pr-glyph-box { width: 26px; height: 26px; flex: none; margin-top: 1px; display: grid; place-items: center;
  border-radius: var(--hb-pr-radius); font-size: 13px; color: var(--hb-pr-accent);
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); }
.hb-pr-rowtext { display: flex; flex-direction: column; min-width: 0; }
.hb-pr-title { font-weight: 600; font-size: 0.78rem; line-height: 1.3; overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap; }
.hb-pr-sub { font-size: 0.6875rem; color: var(--hb-pr-muted); line-height: 1.35; margin-top: 1px;
  display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }

/* The preview: title and block count, the blanks as fields, the sketch, the full prompt folded. */
.hb-pr-phead { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-pr-phead b { font-size: 0.875rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-pr-phead span { font-size: 0.6875rem; color: var(--hb-pr-muted); white-space: nowrap; }
.hb-pr-fields { display: flex; flex-wrap: wrap; gap: 6px; }
.hb-pr-field { display: inline-flex; align-items: stretch; max-width: 100%; overflow: hidden; cursor: text;
  border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius); font-size: 0.72rem;
  background: var(--hb-pr-field); }
.hb-pr-field:focus-within { border-color: var(--hb-pr-accent); }
.hb-pr-flabel { padding: 3px 7px; color: var(--hb-pr-muted); white-space: nowrap; border-right: 1px solid var(--hb-pr-line);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }
.hb-pr-field input { min-width: 3ch; max-width: 100%; border: 0; outline: 0; margin: 0; padding: 3px 7px; font: inherit;
  font-weight: 500; color: var(--hb-pr-accent); background: none; }
.hb-pr-blank { color: var(--hb-pr-accent); font-weight: 500; }
.hb-pr-fold summary { cursor: pointer; color: var(--hb-pr-muted); font-size: 0.72rem; list-style: none; width: max-content; }
.hb-pr-fold summary::-webkit-details-marker { display: none; }
.hb-pr-fold summary::before { content: "\u25B8 "; }
.hb-pr-fold[open] summary::before { content: "\u25BE "; }
.hb-pr-full { white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 6px; padding: 8px 10px; font-size: 0.72rem;
  line-height: 1.5; border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }

/* The action bar, pinned to the bottom of the preview (and of a row's screen in one pane). */
.hb-pr-bar { flex: none; display: flex; align-items: center; gap: 6px; padding: 8px 14px;
  border-top: 1px solid var(--hb-pr-line); }
.hb-pr-ask { color: var(--hb-pr-muted); }
.hb-pr-use kbd { margin-left: 6px; font: inherit; font-size: 0.625rem; opacity: 0.6; }

.hb-pr-empty { padding: 16px 12px 12px; text-align: center; color: var(--hb-pr-muted); }
.hb-pr-empty .hb-pr-btn { margin-top: 10px; }
.hb-prompts-anchor .hb-pr-btn {
  height: 1.625rem; padding: 0 12px; border-radius: var(--hb-pr-radius); border: 1px solid var(--hb-pr-line); flex: none;
  font-weight: 500; display: inline-flex; align-items: center; justify-content: center;
}
.hb-prompts-anchor .hb-pr-btn:hover:not(:disabled) { background: var(--hb-pr-row-hover); }
.hb-prompts-anchor .hb-pr-primary { background: var(--hb-pr-ink); border-color: var(--hb-pr-ink);
  color: var(--background, Canvas); }
.hb-prompts-anchor .hb-pr-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--hb-pr-ink) 90%, transparent);
}
.hb-prompts-anchor .hb-pr-danger { border-color: var(--hb-pr-danger); color: var(--hb-pr-danger); }
.hb-pr-error { padding: 4px 14px; color: var(--hb-pr-danger); }

/* The paste box: the preview pane on a wide window, its own screen in one pane. */
.hb-pr-paste { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-addhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 14px 4px; }
.hb-pr-box { flex: 1; min-height: 6rem; margin: 6px 14px; resize: none; padding: 8px 10px; font: inherit;
  border-radius: var(--hb-pr-radius); color: var(--hb-pr-ink); background: var(--hb-pr-field);
  border: 1px solid var(--hb-pr-line); }
.hb-pr-box:focus { border-color: var(--hb-pr-accent); outline: none; }
.hb-pr-hint { flex: 1; color: var(--hb-pr-muted); }
.hb-pr-hint kbd { font: 0.6875rem ui-monospace, Menlo, monospace; padding: 0 4px; border: 1px solid var(--hb-pr-line);
  border-radius: 4px; }

/* One pane: the rows fill the panel; a row's screen (or the paste screen) slides over them from the right. */
.hb-pr-under { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-screen { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; outline: none;
  background: var(--hb-pr-surface); animation: hb-pr-slide 0.22s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)); }
@keyframes hb-pr-slide { from { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .hb-pr-screen { animation: none; } }
.hb-pr-dhead { flex: none; display: flex; align-items: center; gap: 4px; padding: 6px 8px; min-width: 0; }
.hb-prompts-anchor .hb-pr-back { font-size: 1.25rem; }
.hb-pr-onepane .hb-pr-scroll { padding-top: 4px; }

/* A phone: rows at least 44px with room for two lines of blocks, targets of 40px or more, 16px in the fields and
   the box so the browser does not zoom in. */
.hb-pr-narrow { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-tabs { border-bottom: 0; padding: 8px 8px 4px 10px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-tab { height: 2.5rem; padding: 0 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-icon { width: 2.5rem; height: 2.5rem; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-btn { height: 2.5rem; padding: 0 14px; }
.hb-pr-narrow .hb-pr-list { padding: 0 8px 8px; }
.hb-pr-narrow .hb-pr-row { min-height: 44px; padding: 10px 8px; align-items: center; }
.hb-pr-narrow .hb-pr-glyph-box { width: 32px; height: 32px; font-size: 15px; }
.hb-pr-narrow .hb-pr-title { font-size: 0.9375rem; }
.hb-pr-narrow .hb-pr-sub { font-size: 0.75rem; -webkit-line-clamp: 2; }
.hb-pr-narrow .hb-pr-phead b { font-size: 1rem; }
.hb-pr-narrow .hb-pr-field { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-field input { font-size: 16px; padding: 9px 8px; }
.hb-pr-narrow .hb-pr-flabel { display: flex; align-items: center; padding: 0 8px; }
.hb-pr-narrow .hb-pr-fold summary { display: flex; align-items: center; min-height: 40px; font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-full { font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-bar { gap: 8px; padding: 10px 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-bar .hb-pr-btn { flex: 1; height: 2.75rem; border-radius: var(--radius-lg, 0.5rem); }
.hb-pr-narrow .hb-pr-bar .hb-pr-grow { display: none; }
.hb-pr-narrow .hb-pr-addhead { padding: 8px 10px; }
.hb-pr-narrow .hb-pr-box { font-size: 16px; }

/* The sketch: one plain shape per block, in the text colour at low strength and the accent, so it reads on light
   and dark themes alike. Hover a shape for its name. */
.hb-pr-sketch {
  --sk: color-mix(in srgb, currentColor 9%, transparent);
  --sk2: color-mix(in srgb, currentColor 18%, transparent);
  --ska: color-mix(in srgb, var(--hb-pr-accent) 28%, transparent);
  --skb: color-mix(in srgb, var(--hb-pr-accent) 62%, transparent);
  display: flex; flex-direction: column; gap: 6px; padding: 8px; border: 1px solid var(--hb-pr-line);
  border-radius: var(--radius-lg, 0.5rem); background: color-mix(in srgb, currentColor 2%, transparent);
}
.hb-pr-sketch i { display: block; font-style: normal; }
.hb-pr-sb { position: relative; border-radius: 6px; transition: box-shadow 0.15s; }
.hb-pr-sb:hover { box-shadow: 0 0 0 1.5px var(--hb-pr-accent); }
.hb-pr-sb:hover::after { content: attr(data-name); position: absolute; right: 4px; top: -9px; z-index: 2;
  padding: 1px 5px; border-radius: 4px; font-size: 0.6rem; white-space: nowrap; pointer-events: none;
  background: var(--hb-pr-accent); color: var(--background, Canvas); }
.hb-pr-sk-strip { display: flex; gap: 3px; }
.hb-pr-sk-strip i { flex: 1; height: 26px; border-radius: 4px; background: var(--sk); position: relative; }
.hb-pr-sk-strip i::after { content: ""; position: absolute; right: 3px; top: 3px; width: 5px; height: 5px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-cal { display: grid; grid-template-columns: repeat(8, 1fr); gap: 2px; }
.hb-pr-sk-cal i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-cal i.on { background: var(--ska); }
.hb-pr-sk-tabs { display: flex; gap: 3px; }
.hb-pr-sk-tabs i { width: 34px; height: 8px; border-radius: 3px; background: var(--sk); }
.hb-pr-sk-tabs i:first-child { background: var(--sk2); }
.hb-pr-sk-tl { display: flex; flex-direction: column; gap: 3px; margin: 5px 0 0 3px; padding-left: 9px;
  border-left: 2px solid var(--sk); }
.hb-pr-sk-tl i { height: 7px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-tl i::before { content: ""; position: absolute; left: -13px; top: 0; width: 7px; height: 7px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-tbl { display: flex; flex-direction: column; gap: 2px; }
.hb-pr-sk-tbl i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-tbl i:first-child { background: var(--sk2); }
.hb-pr-sk-svg { display: block; width: 100%; height: 46px; }
.hb-pr-sk-svg.hb-pr-sk-short { height: 24px; }
.hb-pr-sk-stroke { fill: none; stroke: var(--skb); stroke-width: 2; vector-effect: non-scaling-stroke; }
.hb-pr-sk-axis { stroke: var(--sk2); vector-effect: non-scaling-stroke; }
.hb-pr-sk-fill { fill: var(--sk2); }
.hb-pr-sk-hot { fill: var(--skb); }
.hb-pr-sk-btns { display: flex; gap: 4px; }
.hb-pr-sk-btns i { width: 58px; height: 12px; border-radius: 999px; border: 1.5px solid var(--sk2); }
.hb-pr-sk-kp { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.hb-pr-sk-kp i { height: 22px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-call { height: 14px; border-radius: 5px; background: color-mix(in srgb, var(--hb-pr-accent) 14%, transparent);
  border-left: 3px solid var(--hb-pr-accent); }
.hb-pr-sk-wx { height: 20px; border-radius: 5px; background: linear-gradient(90deg, var(--ska), var(--sk)); }
.hb-pr-sk-flow { display: flex; align-items: center; gap: 3px; }
.hb-pr-sk-flow i { flex: 1; height: 14px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-flow b { font-size: 9px; font-weight: 400; color: var(--sk2); }
.hb-pr-sk-flip { display: flex; gap: 3px; }
.hb-pr-sk-flip i { width: 22px; height: 28px; border-radius: 4px; background: var(--sk); transform: rotate(-4deg); }
.hb-pr-sk-flip i:nth-child(2) { transform: rotate(3deg); }
.hb-pr-sk-prog { height: 8px; border-radius: 4px; background: var(--sk); overflow: hidden; }
.hb-pr-sk-prog i { width: 62%; height: 100%; background: var(--ska); }
.hb-pr-sk-calc { display: flex; flex-direction: column; gap: 6px; padding: 3px 0; }
.hb-pr-sk-calc i { height: 4px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-calc i::after { content: ""; position: absolute; left: var(--p); top: -3px; width: 10px; height: 10px;
  box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--sk2); background: var(--hb-pr-surface); }
.hb-pr-sk-heat { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2px; }
.hb-pr-sk-heat i { height: 6px; border-radius: 1px; background: var(--sk); }
.hb-pr-sk-heat i.on { background: var(--ska); }
.hb-pr-sk-heat i.hot { background: var(--skb); }
.hb-pr-sk-streak { display: flex; gap: 3px; }
.hb-pr-sk-streak i { width: 14px; height: 14px; border-radius: 50%; background: var(--sk); }
.hb-pr-sk-streak i.on { background: var(--skb); }
.hb-pr-sk-sec { display: flex; flex-direction: column; gap: 3px; padding: 4px 6px; border: 1px solid var(--sk2);
  border-radius: 6px; }
.hb-pr-sk-sec + .hb-pr-sk-sec { margin-top: 3px; }
.hb-pr-sk-sec u { display: block; width: 40%; height: 6px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.hb-pr-sk-tiles i { height: 34px; border-radius: 5px; background: linear-gradient(160deg, var(--sk), var(--sk2)); }
.hb-pr-sk-chk { display: flex; flex-direction: column; gap: 3px; }
.hb-pr-sk-chk i { height: 7px; margin-left: 11px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-chk i::before { content: ""; position: absolute; left: -11px; top: 0; width: 7px; height: 7px;
  box-sizing: border-box; border: 1.5px solid var(--sk2); border-radius: 2px; }
`;var X5=[Ew,Mw,Rw,Bw,Ow,zw,_w,Dw,Lw,Hw,$w,Uw,Iw,jw,Gw,Yw,qw,Xw,Vw,Kw,Fw,Zw,Qw,Ww,Pw,Jw,ek,tk,nk,ak,rk,ok,ik,lk,sk,ck,uk,dk,pk,hk,fk,bk,mk,Cw],gk=X5.join(`
`);var cn=S(I(),1);var yr=S(I(),1);var Tk=S(I(),1);var zn=S(T(),1);function wk(e,t){let n=new Set,a=[e];for(;a.length;){let r=a.pop();for(let[o,i]of t)o===r&&!n.has(i)&&(n.add(i),a.push(i))}return n}function kk({graph:e}){let{nodes:t,edges:n,failed:a}=e,r=new Map(t.map(({id:i,label:l})=>[i,`${l} (${i})`])),o=a&&wk(a,n);return(0,zn.jsxs)("div",{className:"hb-dependency",dir:"ltr",children:[(0,zn.jsx)("strong",{children:"Job dependencies"}),(0,zn.jsx)("div",{children:"Arrows point from each prerequisite to the jobs that need it."}),t.map(({id:i})=>{let l=wk(i,n).has(i),s=o?i===a?"Failed":o.has(i)?"Downstream":`No path from ${a}`:"",c=n.filter(([u])=>u===i);return(0,zn.jsxs)("div",{className:"hb-branch",children:[(0,zn.jsxs)("div",{className:"hb-job","data-failed":i===a,children:[(0,zn.jsx)("strong",{children:r.get(i)}),(0,zn.jsx)("div",{children:[s,l&&"Cycle"].filter(Boolean).join(" \xB7 ")})]}),(0,zn.jsxs)("div",{className:"hb-branches",children:[c.map(([,u])=>(0,zn.jsxs)("div",{className:"hb-dependent",children:[(0,zn.jsx)("svg",{viewBox:"0 0 24 16",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:(0,zn.jsx)("path",{d:"M0 8 H22 M15 1 L22 8 L15 15"})}),(0,zn.jsx)("span",{children:r.get(u)})]},u)),!c.length&&"No dependents"]})]},i)})]})}var _n=S(T(),1);function Sk({graph:{actors:e,events:t}}){let n=r=>`${(r+.5)*100/e.length}%`,a=r=>e.findIndex(o=>o.id===r);return(0,_n.jsxs)("div",{className:"hb-sequence",dir:"ltr",children:[(0,_n.jsx)("div",{className:"hb-actors",children:e.map(r=>(0,_n.jsxs)("strong",{children:[r.label," (",r.id,")"]},r.id))}),(0,_n.jsx)("ol",{"aria-label":"Events in trace order",role:"list",children:t.map((r,o)=>{let{id:i,at:l,sender:s,receiver:c,label:u}=r,p=a(s),d=a(c),h=r.type==="call"?"call":r.type==="retry"?`retry of ${r.ref}`:`response to ${r.ref}`;return(0,_n.jsxs)("li",{children:[(0,_n.jsx)("span",{children:`Event ${o+1} (${i}) ${l}: ${s} to ${c}, ${h}: ${u}`}),(0,_n.jsxs)("svg",{width:"100%",height:"24","aria-hidden":"true",children:[e.map((f,x)=>(0,_n.jsx)("rect",{x:n(x),width:"1",height:"24",fill:"currentColor",opacity:".45"},f.id)),(0,_n.jsx)("line",{x1:n(p),x2:n(d),y1:"12",y2:"12",stroke:"currentColor",strokeWidth:"2",strokeDasharray:r.type==="response"?"5 3":void 0}),(0,_n.jsx)("circle",{cx:n(p),cy:"12",r:"3",fill:"currentColor"}),(0,_n.jsx)("svg",{x:n(d),overflow:"visible",children:(0,_n.jsx)("path",{d:p<d?"M0 12L-9 6V18Z":"M0 12L9 6V18Z",fill:"currentColor"})})]})]},i)})})]})}var gn=S(T(),1);function Nk({graph:e}){let{items:t,zone:n}=e,a=t.flatMap(s=>"at"in s?[s.at]:[s.start,s.end]).sort(),r=a[0],o=a[a.length-1],i=Date.parse(o)-Date.parse(r),l=s=>`${100*(Date.parse(s)-Date.parse(r))/i}%`;return(0,gn.jsxs)("div",{className:"hb-gantt",dir:"ltr",children:[(0,gn.jsxs)("strong",{children:["Schedule \xB7 ",n]}),(0,gn.jsx)("div",{children:"All days count. Start included, end excluded. Diamonds mark milestones."}),(0,gn.jsxs)("div",{className:"hb-gantt-axis",children:[(0,gn.jsx)("span",{children:r}),(0,gn.jsx)("span",{children:o})]}),t.map(s=>{let c="at"in s?[]:t.filter(u=>"start"in u&&u.id!==s.id&&u.start<s.end&&s.start<u.end);return(0,gn.jsxs)("div",{className:"hb-gantt-row",children:[(0,gn.jsxs)("strong",{children:[s.label," (",s.id,")"]}),(0,gn.jsx)("div",{children:"at"in s?`Milestone \xB7 ${s.at}`:`${s.start} to ${s.end}`}),(0,gn.jsx)("div",{className:"hb-gantt-track","aria-hidden":"true",children:"at"in s?(0,gn.jsx)("span",{className:"hb-gantt-milestone",style:{left:l(s.at)}}):(0,gn.jsx)("span",{style:{left:l(s.start),right:`calc(100% - ${l(s.end)})`}})}),"start"in s&&(0,gn.jsx)("div",{children:c.length?`Overlaps: ${c.map(u=>u.id).join(", ")}`:"No overlaps"})]},s.id)})]})}var da=S(T(),1);function Ak({graph:e}){switch(e.kind){case"sequence":return(0,da.jsx)(Sk,{graph:e});case"gantt":return(0,da.jsx)(Nk,{graph:e});case"dependency":return(0,da.jsx)(kk,{graph:e})}}function Ck({graph:e,lines:t,children:n}){let[a,r]=(0,Tk.useState)(!1);return(0,da.jsxs)(da.Fragment,{children:[t.slice(0,3),n,(0,da.jsx)("button",{type:"button",className:"hb-graph-toggle","aria-expanded":a,onClick:()=>r(!a),children:"Full graph data"}),a&&(0,da.jsxs)(da.Fragment,{children:[t.slice(3),(0,da.jsx)("pre",{className:"hb-graph-data",children:JSON.stringify(e,null,2)})]})]})}var Ek=new WeakSet;function Rk(e){return e==="auto"||e==="scroll"||e==="overlay"}function Mk(e,t){return!Rk(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function F5(e){return Rk(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function Z5(e,t){if(e.defaultPrevented||e.ctrlKey||Ek.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,a=e.deltaY*n;if(!a||Math.abs(a)<=Math.abs(e.deltaX*n))return;let r=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(Mk(o,a))return;!r&&F5(o)&&(r=o)}if(r){for(let o=r.parentElement;o;o=o.parentElement)if(Mk(o,a)){Ek.add(e),e.preventDefault(),o.scrollTop+=a;return}}}function Bk(e){let t=n=>Z5(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var Ha=S(I(),1),Dk=S(T(),1),am=(0,Ha.createContext)({walks:new Map,setWalk:()=>{}});function Ok({children:e}){let[t,n]=(0,Ha.useState)(()=>new Map),a=(0,Ha.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let c=new Map(l);return i===void 0?c.delete(o):c.set(o,i),c})},[]),r=(0,Ha.useMemo)(()=>({walks:t,setWalk:a}),[t,a]);return(0,Dk.jsx)(am.Provider,{value:r,children:e})}function zk(e){let{walks:t}=(0,Ha.useContext)(am);return e===void 0?void 0:t.get(e)}function _k(){return(0,Ha.useContext)(am).setWalk}var bc=S(I(),1);var Ik=S(I(),1);var Lk=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function L(e){return typeof e=="number"&&isFinite(e)?e:null}function rm(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function D(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return rm(n,t)}var Q5=/^[\s\u001c-\u001f\u0085]*$/;function Ld(e){return[...e.filter(t=>typeof t=="string"&&!Q5.test(t)),...e]}function M(e,t=120){for(let n of e){let a=D(n,t);if(a!==void 0)return a}}function Hr(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let a=n.search(/\s\S*$/);return`${(a>t/2?n.slice(0,a):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function it(e,t=120){let n=M(e,1/0);return n===void 0?void 0:Hr(n,t)}function te(e){return e.find(t=>Array.isArray(t))}function Eo(e){if(Lk.includes(e))return e}function Hk(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function $k(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function hc(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function Mo(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function we(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function fc(e,t,n){if(e==null)return;let a=we(e);return a||t.at(n).drop(`${n} must be an https link; left out`),a}var W5=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function Uk(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||W5.test(t))return t}function _(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var jl=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function U(e,t,n,a){return e.length>t&&n.drop(`kept the first ${t} ${a} of ${e.length}`),e.slice(0,t)}function lr(e,t=120){return L(e)!==null?String(e):D(e,t)}function $r(e,t=120){for(let n of e){let a=lr(n,t);if(a!==void 0)return a}}var P5=/@\w[\w-]*:|@(?:diff|staged)\b/,xn="a button's message can't start with / @ or ! or carry @-references";function De(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||P5.test(t)}var om=()=>{},ce=(0,Ik.createContext)({send:async()=>"nowhere",fill:om}),jk=120,$a={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Hd=S(I(),1),J=(0,Hd.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function jt(){let{remoteImages:e,externalResources:t}=(0,Hd.useContext)(J);return e??t}var Gk=S(T(),1),J5={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function fe({name:e,size:t=16,stroke:n=2}){return(0,Gk.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:J5[e]}})}var pa=S(T(),1);function Yk({items:e}){let{send:t}=(0,bc.useContext)(ce),{chatActions:n}=(0,bc.useContext)(J);return(0,pa.jsx)("div",{className:"hb-actions",children:e.map((a,r)=>(0,pa.jsxs)("button",{type:"button",className:"hb-pill",title:n?a.run:"No chat here.",disabled:!n,onClick:n?()=>t(a.run):void 0,children:[(0,pa.jsx)(fe,{name:"spark",size:14,stroke:2.2}),a.label]},r))})}function qk({label:e,run:t,url:n}){let{send:a}=(0,bc.useContext)(ce),{externalResources:r,chatActions:o}=(0,bc.useContext)(J);return t?(0,pa.jsx)("div",{className:"hb-actions",children:(0,pa.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>a(t):void 0,children:[(0,pa.jsx)(fe,{name:"spark",size:14,stroke:2.2}),e]})}):(0,pa.jsx)("div",{className:"hb-actions",children:r?(0,pa.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,pa.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]}):(0,pa.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var eE=3;function Xk(e,t){let n=te([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let a=[];return n.forEach((r,o)=>{let i=M([r?.label,r?.text],40),l=M([r?.run,r?.ask,r?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(De(l)){t.at("items").at(o).drop(xn);return}a.push({label:i,run:l})}),a.length?{type:"actions",items:U(a,eE,t,"buttons")}:t.drop("actions has no usable button")}function Vk(e,t){let n=M([e.label,e.text],40);if(!n)return t.drop("button needs a label");let a=M([e.run,e.ask,e.message],300),r=we(e.url);return!a&&!r?t.drop("button needs run or an https url"):De(a)?t.drop(xn):_({type:"button",label:n,run:a,url:r})}var Id=S(I(),1);function $d(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function Kk(){return/-IN$/.test($d())}function mc(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Ud(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),a=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${a}`:e<0?`\u25BC ${n}${a}`:`${n}${a}`}var tE=/^([$₹€£¥])(Cr|K|M|B)?$/,nE=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function Ro(e,t){let n=tE.exec(t??""),a=n??nE.exec(t??"");if(!a)return null;let[,r,o=""]=a,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=r==="\u20B9"?mc(i,l):Gt(i,{digits:l});return`${e<0?"-":""}${r}${s}${o==="Cr"?" Cr":o}`}function Gt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString($d(),{maximumFractionDigits:t})}function Fk(e,t=$d()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Zk(e,t=1){return`${Gt(e,{digits:t})}%`}function Ua(e,t){let n=Ro(e,t);if(n!==null)return n;let a=Gt(e);if(t==="%")return`${a}%`;if(!t)return a;let r=/^[a-z]{3,}s$/i.test(t);return e===1&&r?`${a} ${t.slice(0,-1)}`:`${a} ${t}`}var gc=S(T(),1);function F({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,a=0;for(let r of e.matchAll(n))r.index>a&&t.push(e.slice(a,r.index)),t.push((0,gc.jsx)("strong",{children:r[1]},r.index)),a=r.index+r[0].length;return a<e.length&&t.push(e.slice(a)),(0,gc.jsx)(gc.Fragment,{children:t})}var Ye=S(T(),1);function Qk({text:e}){return(0,Ye.jsx)("div",{className:"hb-heading",children:(0,Ye.jsx)(F,{text:e})})}function Wk({text:e}){return(0,Ye.jsx)("div",{className:"hb-text",children:(0,Ye.jsx)(F,{text:e})})}function Pk(){return(0,Ye.jsx)("div",{className:"hb-divider",role:"separator"})}function Jk({text:e,tone:t}){return(0,Ye.jsx)("div",{className:"hb-badge",children:(0,Ye.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function jd({text:e,url:t}){let{externalResources:n}=(0,Id.useContext)(J);return n?(0,Ye.jsx)("div",{className:"hb-link",children:(0,Ye.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,Ye.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]})}):(0,Ye.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function e2({url:e,caption:t}){let n=jt(),[a,r]=(0,Id.useState)(!1);return n?a?null:(0,Ye.jsxs)("figure",{className:"hb-image",children:[(0,Ye.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>r(!0)}),t&&(0,Ye.jsx)("figcaption",{children:t})]}):(0,Ye.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,Ye.jsx)("div",{children:t}),"Image unavailable in this view."]})}function aE(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let a=Ro(e,n);if(a!==null)return`${a} / ${Ro(t,n)}`;let r=`${Gt(e,{digits:3})} / ${Gt(t,{digits:3})}`;return n?`${r} ${n}`:r}function Gd({label:e,value:t,max:n,unit:a}){let r=t===null?0:Math.max(0,Math.min(1,t/n));return(0,Ye.jsxs)("div",{className:"hb-card hb-bar",children:[(0,Ye.jsxs)("div",{className:"hb-bar-head",children:[(0,Ye.jsx)("span",{className:"hb-bar-label",children:e}),(0,Ye.jsx)("span",{className:"hb-bar-amount",children:aE(t,n,a)})]}),(0,Ye.jsx)("div",{className:"hb-bar-track",children:(0,Ye.jsx)("span",{className:"hb-bar-fill",style:{width:`${r*100}%`}})})]})}function t2(e,t){let n=M([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function n2(e,t){let n=it([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function a2(){return{type:"divider"}}function rE(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function r2(e,t){let n=it([e.text,e.label],40);return n?_({type:"badge",text:n,tone:rE(e.tone)}):t.drop("badge needs text")}function o2(e,t){let n=we(e.url)??we(e.href);return n?{type:"link",text:M([e.text,e.label,e.title],80)??oE(n),url:n}:t.drop("link needs an https url")}function oE(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function i2(e,t){let n=we(e.url)??we(e.src)??we(e.image);return n?_({type:"image",url:n,caption:M([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Yd(e,t){let n=M([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let a=L(e.value);if(a===null&&e.value!==null)return t.drop("bar needs a numeric value");let r=L(e.max)??L(e.goal)??L(e.total)??100;return r<=0&&(r=100),_({type:"bar",label:n,value:a,max:r,unit:D(e.unit,12)})}var Im=S(I(),1);var Yt=S(I(),1);var iE=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function im(e){return Array.isArray(e)?e.some(im):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(im)}function lm(e,t){if(!t&&im(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>lm(o,!1)).join(",")}]`;let n=e,a=typeof n.type=="string"&&typeof n.path=="string"&&iE.test(n.path);return`{${Object.keys(n).filter(o=>!(a&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${lm(n[o],!1)}`).join(",")}}`}function sm(e){let t=lm(e,!0),n=2166136261;for(let a=0;a<t.length;a++)n^=t.charCodeAt(a),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var lE=0,sE=e=>`${sm(e)}:~${lE+=1}`,cE=new WeakMap,uE=new WeakMap;function qd(e,t){cE.set(e,t)}function cm(e){return uE.get(e)}function l2(e){return sE(e)}function um(e){return`k:${e}`}var xi=new Map,dE=new Set;var hm=new Map,dm=new Map,pm=new Map,pE=150;function hE(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function fm(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,a=t,r=Object.keys(n);return r.length===Object.keys(a).length&&r.every(o=>Object.prototype.hasOwnProperty.call(a,o)&&fm(n[o],a[o]))}async function fE(e,t,n,a){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:a}}),n.confirmed={...a};for(let r of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(a,r)&&n.failedEdits.delete(r)}function bm(e,t){let n=xi.get(t);if(n&&!n.released)return n.loaded;let a={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},r=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(r):r();return a.loaded=o.then(i=>{let l=hE(i);a.confirmed=l,Object.assign(a.state,l);for(let[s,c]of a.failedEdits){let u=l[s];fm(u,c.value)||!fm(u,c.previous)?xi.get(t)===a&&!a.released&&a.failedEdits.delete(s):a.state[s]=c.value}return a.ready=!0,a.state},()=>(xi.get(t)===a&&(a.failedEdits.size>0?a.released=!0:xi.delete(t)),{})),xi.set(t,a),a.loaded}function bE(e){let t=xi.get(e);return t!==void 0&&t.ready?t.state:null}async function s2(e,t,n,a){let r=bm(e,t),o=xi.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=a,{...o.state}},l=o.ready?Promise.resolve(i()):r.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await fE(e,t,o,s)}catch{o.failedEdits.set(n,{value:a,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function c2(e){return dE.has(e)}function u2(e,t){return e[t]}function d2(e,t){let n=`${e}\0${t}`;return hm.has(n)?{value:hm.get(n)}:void 0}function mm(e,t,n,a,r,o){n!==null&&hm.set(`${t}\0${n}`,r);let i=bE(t);if(i!==null&&o!=="never"&&(i[a]=r),!e||o==="never")return;if(o==="now"){s2(e,t,a,r);return}let l=`${t}\0${a}`;dm.set(l,{rest:e,value:r}),pm.has(l)||pm.set(l,setTimeout(()=>{pm.delete(l);let s=dm.get(l);if(s!==void 0){dm.delete(l);let c=l.indexOf("\0");s2(s.rest,l.slice(0,c),l.slice(c+1),s.value)}},pE))}function p2(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,a)=>n-a)}function h2(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let a of e)Number.isInteger(a)&&a>=0&&a<t&&n.add(a);return[...n].sort((a,r)=>a-r)}var sr=(0,Yt.createContext)(null),Bo=(0,Yt.createContext)(null),cr=(0,Yt.createContext)(""),Ur=(0,Yt.createContext)(null);function ha(e){let{rest:t,blockId:n}=(0,Yt.useContext)(ce),a=(0,Yt.useContext)(sr),r=(0,Yt.useContext)(Bo),o=(0,Yt.useContext)(Ur),i=(0,Yt.useContext)(cr),l=a===null?null:JSON.stringify([i,a,e.field??""]),s=n!==void 0&&a!==null&&c2(n),c=a===null?null:`${a}${e.field??""}`,u=`${e.path??""}${e.field??""}`,p=e.door==="identity",d=e.standaloneDurable===!0&&!p&&e.path!==void 0&&e.path.length>0?u:null,h=(p||s)&&c!==null,f=h&&c!==null?um(c):u,x=(0,Yt.useRef)(!1),[v,b]=(0,Yt.useState)(()=>{if(r!==null)return l===null?e.initial():r.has(l)?e.revive(r.get(l))??e.initial():d!==null&&o!==null?e.revive(o.read(d))??e.initial():e.initial();if(n===void 0||c===null||!h)return e.initial();let g=d2(n,c);return g===void 0?e.initial():e.revive(g.value)??e.initial()});return(0,Yt.useEffect)(()=>{if(r!==null||!t||n===void 0||p&&c===null)return;let g=!0;return bm(t,n).then(y=>{if(!g||x.current||(e.skip?.()??!1))return;let w=u2(y,f);if(w===void 0)return;let k=e.revive(w);k!==null&&(b(k),c!==null&&mm(void 0,n,c,f,e.stored(k),"never"))}),()=>{g=!1}},[t,n,f,s,r]),[v,(g,y=!0)=>{if(y&&(x.current=!0),b(g),r!==null){if(y&&l!==null){let k=e.stored(g);r.set(l,k),d!==null&&o!==null&&o.edit(d,k)}return}if(n===void 0||!y||p&&c===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";mm(t,n,c,f,e.stored(g),w)}]}var mE=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],gE={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function xc(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=mE.find(a=>a===t);return n||(gE[t]??"line")}function Fd(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function g2(e,t,n,a,r){return e!=="combo"||t===0?!1:a==="right"?!0:n!==void 0&&n!==r}var gm="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",Vd="('?\\d{2}|\\d{4})",f2=`(fy\\s*)?${Vd}([-/]\\d{2,4})?`,xE=["-?\\d+(\\.\\d+)?",`${gm}(\\s*[-'\u2019/]?\\s*${Vd})?`,`\\d{1,2}\\s+${gm}(,?\\s+${Vd})?`,`${gm}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${f2})?`,`${f2}\\s*-?\\s*q[1-4]`,`fy\\s*${Vd}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function yE(e){let t=String(e).trim();return xE.some(n=>n.test(t))}function yi(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(yE)?"bar":t.some(a=>String(a).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Yl(e){let t=yi(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],a=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(a||t==="hbar")&&n.push(`${e.xLabel}${a?" along the bottom":" along the bars"}`),e.yLabel&&a&&n.push(`${e.yLabel} up the side`);let r=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=xm(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${A(o[0],r)} to ${A(o[o.length-1],r)}${s}`)}let i=wE(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function xm(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var b2=8;function x2(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=b2)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let a=[...n].sort((l,s)=>s.value-l.value),r=new Set(a.slice(0,b2-1)),o=n.filter(l=>r.has(l)),i=0;for(let l of n)r.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function y2(e,t){let n=new Array(t).fill(0),a=new Array(t).fill(0);return e.map(r=>{let o=[];for(let i=0;i<t;i++){let l=r.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:a[i],to:a[i]+l}),a[i]+=l)}return o})}function v2(e,t){let n=null;for(let a of e){let r=a.data[t]??null;r!==null&&(n=(n??0)+r)}return n}function yc(e){let t=[];return e.forEach((n,a)=>{for(let r of n.points??[])Kd(r.x)===null||Kd(r.y)===null||t.push({series:a,point:r,x:r.x,y:r.y})}),t.sort((n,a)=>n.x-a.x||n.y-a.y||n.series-a.series)}var Kd=e=>typeof e=="number"&&isFinite(e)?e:null,ym=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function vm(e){let t=e.x.length>0&&e.x.every(ym);return e.x.map((n,a)=>e.labels?.[a]||(t?void 0:String(n))||void 0)}function Zd(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?vm(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function Qd(e){let t=0,n=!1,a=!1;return e.map(r=>{if(n)return null;if(r.total===!0){let l=Kd(r.value);return!a&&l!==null&&(t=l),{label:r.label,from:0,to:t,total:!0}}let o=Kd(r.value);if(o===null)return n=!0,null;let i={label:r.label,from:t,to:t+o,total:!1};return t+=o,a=!0,i})}var vE=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function vc(e){let t=typeof e=="string"?vE.exec(e.trim()):null;if(!t)return{};let n=m2(t[1]),a=m2(t[2]);return a&&n?{x:a,y:n}:{}}function m2(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function Gl(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),a=Math.max(...e);t&&(n=Math.min(0,n));let r=(a-n||Math.abs(a)||1)*.08;return{min:t&&n>=0?0:n-r,max:a+r}}function oe(e){return`var(--hb-chart-${e%8+1})`}function Wd(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function wm(e,t){let n=e.filter(r=>r!==null),a=n.reduce((r,o)=>r+o,0);if(!(n.some(r=>r<0)||a<=0))return`${Wd(t/a)} of total`}function Ct(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function wE(e){return e.x.filter((t,n)=>e.series.every(a=>a.data[n]===null||a.data[n]===void 0)).map(String)}function Pd(e,t){if(e.type==="scatter"){let i=yc(e.series);return{left:Gl(i.map(l=>l.y),!1),right:null,x:Gl(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:Gl(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?Xd([s.low,s.high,s.now]):[]));return{left:Gl(i.length?i:Xd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>Xd(i.data)),a=e.series.filter(i=>i.right).flatMap(i=>Xd(i.data)),r=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=a.length?Gl(a,!1):null;return{left:Gl(n,r),right:o}}function km(e){let t=0,n=-1,a=-1;return e.forEach((r,o)=>{r!==null&&(t+=r,r>a&&(a=r,n=o))}),{total:t,tallest:n}}function Xd(e){return e.filter(t=>t!==null)}var wc=1e5,kE=12;function A(e,t,{full:n=!1}={}){let a=(t?.length??0)>1?Ro(e,t):null;if(a!==null)return a;if(t==="%")return Zk(e);let r=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&r>=wc,s=r>=1e3?0:2,c=l?Fk(r,o||Kk()?"en-IN":void 0):o?mc(r,s):Gt(r,{digits:s}),u=`${e<0?"-":""}${i}${c}`;return i||!t||t==="pts"||t.length>kE?u:`${u} ${t}`}function kc(e,t,n,{full:a=!1}={}){if(e===null||t===null){let r=e??t;return r===null?"\u2013":A(r,n,{full:a})}return`${A(e,n,{full:a})}\u2013${A(t,n,{full:a})}`}var N2={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function Oo(e){return Object.hasOwn(N2,e)}var Jd=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function SE(e){if(e.length>300)throw new Error("formula too long");let t=[];for(Jd.lastIndex=0;Jd.lastIndex<e.length;){let n=Jd.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let a=Jd.exec(e);if(!a)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(a[1]??a[2]??a[3])}return t}function dr(e){let t=SE(e),n=0,a=0,r=()=>t[n],o=f=>{let x=t[n];if(f!==void 0&&x!==f)throw new Error(`expected ${f}`);return n+=1,x},i=()=>{if(a+=1,a>30)throw new Error("formula nests too deep")};function l(){let f=s();return["<","<=",">",">=","==","!="].includes(r())?{kind:"binary",op:o(),left:f,right:s()}:f}function s(){let f=c();for(;r()==="+"||r()==="-";)f={kind:"binary",op:o(),left:f,right:c()};return f}function c(){let f=u();for(;r()==="*"||r()==="/";)f={kind:"binary",op:o(),left:f,right:u()};return f}function u(){i();let f;return r()==="-"?(o(),f={kind:"negate",arg:u()}):r()==="+"?(o(),f=u()):f=p(),a-=1,f}function p(){let f=d();return r()==="^"?(o(),{kind:"binary",op:"^",left:f,right:u()}):f}function d(){let f=o();if(f===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(f))return{kind:"number",value:Number(f)};if(f==="("){let m=l();return o(")"),m}if(!/^[A-Za-z_]/.test(f))throw new Error(`unexpected "${f}"`);if(r()!=="(")return{kind:"name",name:f};if(!Oo(f))throw new Error(`unknown helper ${f}()`);o("(");let x=[l()];for(;r()===",";)o(),x.push(l());o(")");let[v,b]=N2[f];if(x.length<v||x.length>b)throw new Error(`${f}() takes ${v===b?v:`${v}-${b}`} values`);return{kind:"call",fn:f,args:x}}let h=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return h}function ur(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&ur(e.arg,t),e.kind==="binary"&&(ur(e.left,t),ur(e.right,t)),e.kind==="call"&&e.args.forEach(n=>ur(n,t)),[...t]}function ep(e){return{left:e}}function T2(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function vi(e,t,n){try{let a=typeof e=="string"?dr(e):e,r=A2(a,t,n);return Number.isFinite(r)?r:null}catch{return null}}function A2(e,t,n){T2(n);let a=r=>A2(r,t,n);switch(e.kind){case"number":return e.value;case"name":{let r=t.get(e.name);if(r===void 0)throw new Error(`unknown name ${e.name}`);return r}case"negate":return-a(e.arg);case"binary":return NE(e.op,a(e.left),a(e.right));case"call":return e.fn==="if"?a(e.args[0])!==0?a(e.args[1]):a(e.args[2]):TE(e.fn,e.args.map(a),n)}}function NE(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?C2(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function C2(e,t){if(t===0)throw new Error("division by zero");return e/t}function TE(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return AE(t[0],t[1]??0);case"pct":return C2(t[0],t[1])*100;case"emi":return tp(t[0],t[1],t[2]);case"sip":return k2(t[0],t[1],t[2]);case"prepay_years":return S2(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return S2(t[0],t[1],t[2],t[3],n).interest;case"balance":return E2(t[0],t[1],t[2],t[3]);case"principal_paid":return M2(t[0],t[1],t[2],t[3]);case"interest_paid":return CE(t[0],t[1],t[2],t[3]);case"sip_value":return k2(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function AE(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var w2=100;function Sm(e){if(!(e<=w2))throw new Error(`a loan term is at most ${w2} years`);return e*12}function tp(e,t,n){let a=Sm(n);if(a<=0)throw new Error("emi needs a term");let r=t/12/100;if(r===0)return e/a;let o=(1+r)**a;return e*r*o/(o-1)}function k2(e,t,n){let a=n*12,r=t/12/100;return r===0?e*a:e*((1+r)**a-1)/r*(1+r)}function E2(e,t,n,a){let r=Sm(n);if(r<=0)throw new Error("balance needs a term");let o=a*12;if(o<=0)return e;if(o>=r)return 0;let i=t/12/100;if(i===0)return e*(1-o/r);let l=(1+i)**o;return Math.max(0,e*l-tp(e,t,n)*(l-1)/i)}function M2(e,t,n,a){return e-E2(e,t,n,a)}function CE(e,t,n,a){let r=Math.min(Math.max(a*12,0),n*12);return tp(e,t,n)*r-M2(e,t,n,a)}function S2(e,t,n,a,r){if(a<0)throw new Error("the yearly extra can't be negative");let o=tp(e,t,n),i=t/12/100,l=Math.ceil(Sm(n)),s=e,c=0,u=0;for(;s>.005&&u<l;){T2(r),u+=1;let p=s*i;c+=p,s=Math.max(0,s+p-o),u%12===0&&(s=Math.max(0,s-a))}return{months:u,interest:c}}var Nm=200,EE=3,Am=1e6,ME=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function R2(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let a=e.x&&typeof e.x=="object"?e.x:{},r=D(a.name,24),o=!r||!ME.test(r)?'x needs a name like "y"':t.includes(r)?`x name "${r}" is an input's id`:Oo(r)?`x name "${r}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=Tm(a.from)??0,l=Tm(a.to),s=Tm(a.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let c=[];if((te([e.series])??[]).forEach((p,d)=>{let h=n.at("series").at(d),f=M([p?.name,p?.label],40),x=M([p?.formula,p?.expr],300);if(!f||!x)return h.drop("series needs a name and a formula");BE(x,[...t,r],h),c.push({name:f,formula:x})}),!c.length)return n.drop("chart has no usable series")??void 0;let u=xc(e.kind);return _({kind:u==="area"||u==="bar"?u:"line",title:M([e.title],80),unit:M([e.unit],12),x:_({name:r,from:i,to:l,step:s,label:RE(M([a.label],40),r)}),series:U(c,EE,n,"series")})}function RE(e,t){if(!e)return;let n=`{${t}}`,a=e.match(/\{[^{}]*\}/g)??[];return(a.length===1?e.replace(a[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function Tm(e){return L(e)??D(e,300)??null}function BE(e,t,n){try{let a=ur(dr(e)).filter(r=>!t.includes(r));a.length&&n.drop(`formula uses ${a.join(", ")}, which no input has; leaves gaps`)}catch(a){n.drop(`formula can't be read (${a.message}); leaves gaps`)}}function B2(e,t){let n=ep(Am),a=d=>typeof d=="number"?d:vi(d,t,n),r=a(e.x.from),o=a(e.x.to),i=a(e.x.step);if(r===null||o===null||i===null)return null;let l=OE(r,o,i);if(!l.length)return null;let s=e.series.map(d=>zE(d.formula)),c=e.series.map((d,h)=>{let f=l.map(x=>{let v=s[h];return v?vi(v,new Map(t).set(e.x.name,x),n):null});return{name:d.name,data:f,right:!1}});if(c.every(d=>d.data.every(h=>h===null)))return null;let u=d=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(d)):String(d),p=e.kind==="area"&&c.length>1?"line":e.kind;return _({type:p,title:e.title,x:l.map(u),series:c,unit:e.unit,figure:!1})}function OE(e,t,n){if(!(n>0)||t<e)return[];let a=i=>Math.floor((t-e)/i+1e-9)+1,r=n;if(a(r)>Nm&&(r=n*Math.ceil(a(r)/Nm)),!Number.isFinite(a(r)))return[];let o=Math.min(a(r),Nm);return Array.from({length:o},(i,l)=>Math.round((e+l*r)*1e9)/1e9)}function zE(e){try{return dr(e)}catch{return null}}var nn=S(I(),1);var np=S(I(),1),Et=(0,np.createContext)(!1),zo=(0,np.createContext)(null),pr=(0,np.createContext)({remoteImages:!0,openOutside:!0});function Jt(e,t=11){return e.length*t*.6}function ap(e,t,n){if(e<=1||t<=0)return[0];let a=Math.max(1,Math.ceil(n/t)),r=[];for(let o=0;o<e;o+=a)r.push(o);return r}var _E=96,DE=14,LE=56;function Cm(e,t,n){let a=Math.min(e/Math.max(t,1),_E),r=Math.min(Math.max(a*.6/n,DE),LE),o=Math.min(r,a*.9/n);return{slot:a,bar:o,start:(e-a*t)/2}}function Sc(e,t,n,a,r=4){let o=c=>+c.toFixed(1),i=Math.min(r,t/2,Math.abs(n-a)),l=a<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(a+l*i)}Q${o(e)},${o(a)} ${o(e+i)},${o(a)}H${o(s-i)}Q${o(s)},${o(a)} ${o(s)},${o(a+l*i)}V${o(n)}Z`}var HE=12;function _o(e){let t=[],n=null;return e.forEach((a,r)=>{if(a===null){n=null;return}n||(n={from:r,pts:[]},t.push(n)),n.pts.push(a)}),t}function wi(e,t=!1){if(t)return $E(e);if(e.length>HE)return UE(e);let n=a=>+a.toFixed(1);return e.map(([a,r],o)=>`${o?"L":"M"}${n(a)},${n(r)}`).join("")}function $E(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=1;a<e.length;a++)n+=`L${t(e[a][0])},${t(e[a-1][1])}L${t(e[a][0])},${t(e[a][1])}`;return n}function UE(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=0;a<e.length-1;a++){let r=e[a-1]??e[a],o=e[a],i=e[a+1],l=e[a+2]??i;n+=` C${t(o[0]+(i[0]-r[0])/6)},${t(o[1]+(i[1]-r[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function rp(e,t=14,n=1/0){let a=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),r=a.map(i=>e[i]);for(let i=1;i<r.length;i++)r[i]=Math.max(r[i],r[i-1]+t);if(r.length&&r[r.length-1]>n){r[r.length-1]=n;for(let i=r.length-2;i>=0;i--)r[i]=Math.min(r[i],r[i+1]-t)}let o=new Array(e.length);return a.forEach((i,l)=>o[i]=r[l]),o}function Wn(e,t,n=3){t-e<=1e-12*Math.max(Math.abs(e),Math.abs(t))&&([e,t]=[e-1,t+1]);let a=(t-e)/n,r=10**Math.floor(Math.log10(a)),o=r*([1,2,2.5,5].find(l=>a/r<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var _2=210,IE=220,Em=10,D2=26,L2=16,op=8,jE=16,GE=14,YE=12,qE=80,O2=16,Ke=8;function Mm(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function ki(e){let t=e.find(a=>a!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function ip(e,t,n){if(!Mm(e))return oe(t);let a=ki(e.series[0].data).first??n;return n>=a?"var(--hb-good)":"var(--hb-warn)"}var Nc=(e,t)=>t.unit??e.unit;function H2(e,t,n){let a=e.x.length,r=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=yi(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?jE:0,s=i&&e.yLabel?GE:0,c=(e.height??(r?_2:IE))+l+s,u=c-D2-l,p=e.type==="line"?WE(e):[],d=XE(e),h=d.length?Ke+Math.max(...d.map(P=>Jt(A(P,e.unit)))):0,f=(r?4:op)+h,x=p.length?Math.min(110,14+Math.max(...p.map(P=>Jt(P.text,11.5)))):0,v=t-(x||(r?4:op)),b=v-f,m=e.type==="bar"?e.series.length:1,g=Cm(b,a,m),y=P=>r?f+g.start+g.slot*(P+.5):f+(a===1?b/2:b*P/(a-1)),w=r?g.slot:a>1?b/(a-1):0,k=(e.type==="bar"||e.type==="histogram")&&a*m<=YE&&e.series.every(P=>P.data.every(un=>un===null||Jt(A(un,Nc(e,P)),11.5)<=g.slot/m)),N=Em+(k?L2:0)+s,B=({min:P,max:un})=>dn=>N+(u-N)*(1-(dn-P)/(un-P||1)),O=B(d.length?{min:d[0],max:d[d.length-1]}:n.left),E=n.right?B(n.right):O,$=P=>P.right?E:O,H=Math.max(...e.x.map(P=>Jt(String(P)))),C=r?H+8:Math.max(qE,H+12),q=ap(a,w,C),he=p.map(P=>O(P.value)),xe=rp(he,14,u),j=p.map((P,un)=>({series:P.series,at:P.at,text:P.text,dotY:he[un],y:xe[un],dot:ip(e,P.series,P.value),ink:e.series.length===1?"var(--hb-ink)":oe(P.series)}));return{W:t,H:c,left:f,right:v,top:N,base:u,slotted:r,slot:g.slot,bar:g.bar,xAt:y,yAt:O,yOf:$,xLabels:q,valueLabels:k,ends:j,ticks:d}}function XE(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(a=>a?[a.low,a.high,a.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(a=>a!==null));return t.length?Wn(Math.min(...t),Math.max(...t)):[]}var VE=6,KE=14,FE=9,ZE=6;function $2(e,t,n,a,r){let o=QE(e,t,n),i=a-Math.min(a,...o),l=Math.max(a,...o)-a,s=a-VE,c=a+KE;return i>l?c<=r+ZE?c:s:s-FE>=0?s:c}function QE(e,t,n){let a=[];return e.forEach(([r,o],i)=>{r>=t&&r<=n&&a.push(o);let l=e[i+1];if(l)for(let s of[t,n])r<s&&l[0]>s&&a.push(o+(l[1]-o)*(s-r)/(l[0]-r))}),a}function WE(e){let t=e.series.length===1;return e.series.flatMap((n,a)=>{let r=ki(n.data).last;if(r<0)return[];let o=n.data[r],i=Ct(e.series,a),l=t?A(o,Nc(e,n)):i.length>O2?`${i.slice(0,O2-1)}\u2026`:i;return[{series:a,at:r,value:o,text:l}]})}function Rm(e,t,n){if(e.type==="histogram")return nM(e,t,n);if(e.type==="range")return aM(e,t,n);let a=[],r=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(a.push({colour:ip(e,l,s),name:Ct(e.series,l),value:A(s,Nc(e,i),{full:!0})}),o+=Math.max(s,0),r=Math.min(r,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:r,title:String(e.x[t]),rows:a,note:a.length?PE(e,t):"no data"}}function PE(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,a=n[t]??null,r=n.findIndex(i=>i!==null),o=n[r];if(!(a===null||t<=r||o===0))return`${Ud((a-o)/Math.abs(o)*100)} since start`}var JE=230,eM=30;function z2(e){return Wn(e.min,e.max)}function U2(e,t,n){let a=z2(n.x??{min:0,max:1}),r=z2(n.left),o=JE,i=o-eM,l=Em+6,s=r.length?Ke+Math.max(...r.map(m=>Jt(A(m,e.unit)))):0,c=op+s,u=t-op,p=a[0]??0,d=a[a.length-1]??1,h=r[0]??0,f=r[r.length-1]??1,x=m=>c+(u-c)*(m-p)/(d-p||1),v=m=>i-(i-l)*(m-h)/(f-h||1),b=yc(e.series).map(m=>({...m,cx:x(m.x),cy:v(m.y)}));return{W:t,H:o,left:c,right:u,top:l,base:i,xAt:x,yAt:v,xTicks:a,yTicks:r,dots:b}}function Bm(e,t,n){let a=n.dots[t],r=vc(e.title),o=e.series[a.series].unit??e.unit;return{x:a.cx,y:a.cy,title:a.point.label??Ct(e.series,a.series),rows:[{colour:oe(a.series),name:`${r.x??"x"} ${A(a.x)}`,value:`${r.y??"y"} ${A(a.y,o,{full:!0})}`}]}}var tM=8;function I2(e,t){let n=Qd(e.series[0]?.points??[]),a=n.length,r=n.flatMap(g=>g===null?[]:[g.from,g.to]),o=r.length?Wn(Math.min(0,...r),Math.max(0,...r)):[0],i=_2,l=i-D2,c=4+(Ke+Math.max(...o.map(g=>Jt(A(g,e.unit))))),u=t-4,p=Cm(u-c,a,1),d=g=>c+p.start+p.slot*(g+.5),h=n.filter(g=>g!==null),f=h.map(g=>lp(g,e.unit)),x=h.length<=tM&&f.every(g=>Jt(g,11.5)<=p.slot-4),v=Em+(x?L2:0),b=g=>l-(l-v)*(g-o[0])/(o[o.length-1]-o[0]||1),m=e.x.map(g=>Hr(String(g),Math.max(6,Math.floor((p.slot-6)/(11*.6)))));return{W:t,H:i,left:c,right:u,top:v,base:l,slot:p.slot,bar:p.bar,xAt:d,yAt:b,ticks:o,valueLabels:x,labels:m,bars:n}}function lp(e,t){if(e.total)return A(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${A(n,t)}`}function Om(e,t,n){let a=n.bars[t],r=e.series[0]?.unit??e.unit,i=a.to-a.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(a.from,a.to)),title:String(e.x[t]),rows:[{colour:a.total?oe(0):i?"var(--hb-good)":"var(--hb-warn)",name:a.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:lp(a,r)}],note:`balance ${A(a.to,r,{full:!0})}`}}function nM(e,t,n){let a=e.series[0],r=a.data[t]??null,o=r===null?[]:[{colour:oe(0),name:a.name??"Count",value:A(r,Nc(e,a),{full:!0})}];return{x:n.xAt(t),y:r===null?n.base:n.yAt(r),title:String(e.x[t]),rows:o,note:r===null?"not counted":void 0}}function aM(e,t,n){let a=e.series[0],r=a.span?.[t]??{low:null,high:null,now:null},o=Nc(e,a),l=r.low!==null&&r.high!==null?[{colour:oe(0),name:a.name??"Range",value:kc(r.low,r.high,o,{full:!0})}]:[],s=[r.high,r.now].flatMap(c=>c===null?[]:[n.yAt(c)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:rM(r,o)}}function rM(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${A(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var sp=S(I(),1),oM=560;function en(e){let[t,n]=(0,sp.useState)(0);return(0,sp.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t||oM}function iM(e,t,n,a=!1){let r=t==="ArrowRight"||a&&t==="ArrowDown",o=t==="ArrowLeft"||a&&t==="ArrowUp";if(t==="Escape")return null;if(r)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function fa(e,t,n,a=!1,r){return{tabIndex:0,onKeyDown:o=>{if(r&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),r();return}let i=iM(t,o.key,e,a);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var Ir=S(I(),1);var Kl=S(I(),1);var Dn=S(I(),1);var cp=S(I(),1),Y2=S(T(),1),j2=(0,cp.createContext)({board:void 0,text:void 0});function ql({board:e,text:t,children:n}){return(0,Y2.jsx)(j2.Provider,{value:{board:e,text:t},children:n})}function G2(){return(0,cp.useContext)(j2)}var lM=new Set(["link","button","calendar_add"]),sM=new Set(["link","calendar_add"]);function q2(e,t){let n=[],a=zm(e,t,n),r,o=a[0];t.remoteImages&&o?.type==="images"&&(r=o.images,a.shift());let i=a.length;for(;i>0&&lM.has(a[i-1].type);)i-=1;let l=a.slice(0,i),s=a.slice(i),c,u=l.findIndex(_m);if(u>=0){let[p]=l.splice(u,1);c=p.rows.map(([d,h])=>[d??"",h??""])}return{...r&&{collage:r},...n.length&&{captions:n},...c&&{facts:c,factsAt:u},body:l,actions:s}}function X2(e,t){let n=[];return{blocks:zm(e,t,n),captions:n}}function zm(e,t,n){let a=[],r=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&sM.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;a.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;a.push(s);continue}if(i.type==="list"&&i.items.some(l=>r&&l.image||o&&l.url)){a.push({...i,items:i.items.map(({image:l,url:s,...c})=>({...c,...l&&!r?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=zm(i.children,t,n);if(!l.length)continue;a.push(l.length===i.children.length&&l.every((s,c)=>s===i.children[c])?i:{...i,children:l});continue}a.push(i)}return a}function _m(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var Do=S(I(),1);var V2=S(I(),1),Xl=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let a={},r={...n,rows:[...n.rows]};return this.pending.set(a,{path:t,record:r}),a}finish(t,n,a){let r=this.pending.get(t);if(this.pending.delete(t),!r||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=r;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&a?.(o,i)}},Si=(0,V2.createContext)(null),K2=()=>()=>{};var Ni=S(T(),1);function up({children:e}){let t=(0,Do.useContext)(Bo)!==null;return(0,Ni.jsx)(Et.Provider,{value:!0,children:t?(0,Ni.jsx)(cM,{children:e}):e})}function cM({children:e}){let t=(0,Do.useContext)(Si),[n]=(0,Do.useState)(()=>new Map),[a]=(0,Do.useState)(()=>new Xl(()=>t?.available()??!1));return(0,Do.useLayoutEffect)(()=>(a.activate(),()=>{a.dispose(),n.clear()}),[a,n]),(0,Ni.jsx)(Ur.Provider,{value:null,children:(0,Ni.jsx)(Bo.Provider,{value:n,children:(0,Ni.jsx)(cr.Provider,{value:"",children:(0,Ni.jsx)(Si.Provider,{value:a,children:e})})})})}var F2=0,Vl=[];function Lo(){return Vl.push(++F2),F2}function Ho(e){let t=Vl.indexOf(e);t>=0&&Vl.splice(t,1)}function hr(e){return Vl.length>0&&Vl[Vl.length-1]===e}var dt=S(T(),1),ba={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},uM='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Z2({detail:e,onClose:t,info:n,ask:a}){let r=(0,Dn.useRef)(null),o=(0,Dn.useRef)(null),i=(0,Dn.useContext)(zo),l=(0,Dn.useContext)(pr),s=(0,Dn.useMemo)(()=>n?X2(n,l):void 0,[n,l]),{fill:c,canFill:u}=(0,Dn.useContext)(ce),{chatActions:p}=(0,Dn.useContext)(J),d=(0,Dn.useRef)(0);return(0,Dn.useEffect)(()=>{let h=Lo();return d.current=h,()=>Ho(h)},[]),(0,Dn.useEffect)(()=>{r.current?.focus();let h=f=>{if(f.key==="Escape"){if(!hr(d.current))return;f.stopImmediatePropagation(),t()}else if(f.key==="Tab"){if(!hr(d.current))return;f.preventDefault(),f.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(uM)??[]],v=x.indexOf(document.activeElement),b=v<0?0:(v+(f.shiftKey?-1:1)+x.length)%x.length;x[b]?.focus()}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[t]),(0,dt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:h=>h.target===h.currentTarget&&t(),children:[(0,dt.jsx)("button",{ref:r,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,dt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,dt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,dt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,dt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((h,f)=>(0,dt.jsxs)("div",{className:"hb-detail-row",children:[(0,dt.jsx)("i",{style:{background:h.colour}}),(0,dt.jsx)("span",{className:"hb-detail-name",children:h.name}),(0,dt.jsx)("b",{className:"hb-detail-value",children:h.value})]},f)),e.note&&(0,dt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,dt.jsx)("div",{className:"hb-chart-detail-info",children:(0,dt.jsx)(ql,{children:(0,dt.jsxs)(up,{children:[s.captions.length>0&&(0,dt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),a&&(!p||c!==om&&u!==!1)&&(0,dt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!p,title:p?void 0:"No chat here.",onClick:p?()=>{c(a),t()}:void 0,children:"Ask about this point"}),e.source&&(0,dt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var Q2=S(T(),1),Tc=(0,Kl.createContext)(void 0),dM=(e,t,n=[],a=n.length)=>{let r=n.slice(0,10),o=Math.max(0,a-r.length),i=r.length?`${r.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${a?` (${a}): ${i}`:""}`};function pM(e){let t=n=>{for(let a of n){if(a.type==="table"){let r=a,o=r.rows??[],i=r.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(a.type==="list"){let o=(a.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(a.type)){let r=t(a.children??[]);if(r)return r}}};return t(e)??{names:[],total:0}}function ma({detail:e,onClose:t}){let n=(0,Kl.useContext)(Tc),[a]=(0,Kl.useState)(n),r=e.x,o=a&&r!==void 0&&Object.hasOwn(a,r)?a[r]:void 0,i=o?pM(o):{names:[],total:0},{names:l,total:s}=i,c=r!==void 0?dM(e.datum,e.chartTitle,l,s):void 0;return(0,Q2.jsx)(Z2,{detail:e,onClose:t,info:o,ask:c})}var yn=S(T(),1),Dm=12;function hM(e,t,n,a,r){let o=e+Dm;o+n>r-2&&(o=Math.max(2,e-Dm-n));let i=t-a-Dm;return i<-8&&(i=t+14),{left:o,top:i}}function ga({tip:e}){let t=(0,Ir.useRef)(null),[n,a]=(0,Ir.useState)(e);e&&e!==n&&a(e);let r=e??n,o=(0,Ir.useContext)(Tc),l=!(0,Ir.useContext)(Et)&&!!o&&r?.key!==void 0&&Object.hasOwn(o,r.key);return(0,Ir.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let c=s.offsetParent,{left:u,top:p}=hM(e.x,e.y,s.offsetWidth,s.offsetHeight,c?.clientWidth??0);s.style.left=`${u}px`,s.style.top=`${p}px`},[e]),(0,yn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:r&&(0,yn.jsxs)(yn.Fragment,{children:[(0,yn.jsx)("div",{className:"hb-tip-title",children:r.title}),r.rows.map((s,c)=>(0,yn.jsxs)("div",{className:"hb-tip-row",children:[(0,yn.jsx)("i",{style:{background:s.colour}}),(0,yn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,yn.jsx)("b",{className:"hb-tip-value",children:s.value})]},c)),r.note&&(0,yn.jsx)("div",{className:"hb-tip-note",children:r.note}),l&&(0,yn.jsxs)("div",{className:"hb-tip-more",children:[(0,yn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,yn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var Ti=S(T(),1);function Ai({series:e,at:t,unit:n}){return(0,Ti.jsx)("div",{className:"hb-legend",children:e.map((a,r)=>{let o=t===void 0?null:a.data[t]??null;return(0,Ti.jsxs)("span",{className:"hb-legend-item",children:[(0,Ti.jsx)("i",{className:"hb-legend-dot",style:{background:oe(r)}}),Ct(e,r),o!==null&&(0,Ti.jsx)("span",{className:"hb-legend-value",children:A(o,a.unit??n)}),a.right&&(0,Ti.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},r)})})}var Be=S(T(),1);function W2({spec:e,layout:t,gid:n,hover:a}){let{xAt:r,yAt:o,left:i,right:l,top:s,base:c}=t,u=e.series.length===1,p=Mm(e)?ki(e.series[0].data).first:null,d=o(0),h=!u&&d>s&&d<c;return(0,Be.jsxs)("g",{children:[t.ticks.length?(0,Be.jsx)(Lm,{spec:e,layout:t}):(0,Be.jsx)("line",{x1:i,x2:l,y1:c,y2:c,className:"hb-chart-rule"}),h&&(0,Be.jsx)("line",{x1:i,x2:l,y1:d,y2:d,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),p!==null&&(0,Be.jsx)(mM,{spec:e,layout:t,gid:n,start:p}),e.series.map((f,x)=>{let v=_o(bM(f.data,t));if(!v.length)return null;let b=p!==null?`url(#change-${n})`:oe(x),m=ki(f.data).last;return(0,Be.jsxs)("g",{children:[v.filter(g=>g.pts.length>1).map((g,y)=>(0,Be.jsx)("path",{d:wi(g.pts,e.stepped),fill:"none",stroke:b,strokeWidth:u?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},y)),v.filter(g=>g.pts.length===1&&g.from!==m).map((g,y)=>(0,Be.jsx)("circle",{cx:g.pts[0][0],cy:g.pts[0][1],r:"2.5",fill:b,className:"hb-chart-dot"},y))]},x)}),t.ends.map(f=>(0,Be.jsxs)("g",{children:[(0,Be.jsx)("circle",{cx:r(f.at),cy:f.dotY,r:"3.5",fill:f.dot,className:"hb-chart-dot"}),(0,Be.jsx)("text",{x:r(f.at)+8,y:f.y+4,className:"hb-chart-end",style:{fill:f.ink},children:f.text})]},f.series)),a!==null&&(0,Be.jsxs)("g",{children:[(0,Be.jsx)(Hm,{layout:t,at:a}),e.series.map((f,x)=>{let v=f.data[a]??null;return v===null?null:(0,Be.jsx)("circle",{cx:r(a),cy:o(v),r:"4",fill:ip(e,x,v),className:"hb-chart-dot"},x)})]})]})}function Lm({spec:e,layout:t}){let{left:n,right:a,yAt:r}=t;return(0,Be.jsx)("g",{children:t.ticks.map(o=>(0,Be.jsxs)("g",{children:[(0,Be.jsx)("line",{x1:n,x2:a,y1:r(o),y2:r(o),className:"hb-chart-rule"}),(0,Be.jsx)("text",{x:n-Ke,y:r(o)+4,textAnchor:"end",className:"hb-chart-tick",children:A(o,e.unit)})]},o))})}function fM(e,{xAt:t,yAt:n}){return e.flatMap((a,r)=>a===null?[]:[[t(r),n(a)]])}function bM(e,{xAt:t,yAt:n}){return e.map((a,r)=>a===null?null:[t(r),n(a)])}function mM({spec:e,layout:t,gid:n,start:a}){let{left:r,right:o,top:i,base:l,yAt:s}=t,c=s(a),u=Math.min(1,Math.max(0,(c-i)/(l-i||1))),p=`Start ${A(a,e.series[0].unit??e.unit)}`,d=$2(fM(e.series[0].data,t),r,r+2+Jt(p),c,l);return(0,Be.jsxs)("g",{children:[(0,Be.jsx)("defs",{children:(0,Be.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Be.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-good)"}}),(0,Be.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Be.jsx)("line",{x1:r,x2:o,y1:c,y2:c,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Be.jsx)("text",{x:r+2,y:d,className:"hb-chart-axis hb-chart-halo",children:p})]})}function Hm({layout:e,at:t}){let n=e.xAt(t);return(0,Be.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var me=S(T(),1),gM=2,Ci=(e,t)=>e===null||e===t?1:.55;function P2({x:e,width:t,zero:n}){let a=Math.min(4,t);return(0,me.jsx)("rect",{x:e+(t-a)/2,y:n-4,width:a,height:8,rx:"1",className:"hb-chart-gap"})}function dp({layout:e}){let t=e.yAt(0);return(0,me.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function J2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=e.series.length,l=r(0);return(0,me.jsxs)("g",{children:[e.series.map((s,c)=>s.data.map((u,p)=>{let d=a(p)-o*i/2+c*o,h=i>1?o-gM:o;if(u===null)return(0,me.jsx)("g",{opacity:Ci(n,p),children:(0,me.jsx)(P2,{x:d,width:h,zero:l})},`${c}-${p}`);let f=r(u);return(0,me.jsxs)("g",{opacity:Ci(n,p),children:[(0,me.jsx)("path",{d:Sc(d,h,l,f),fill:oe(c),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:d+h/2,y:u<0?f+14:f-6,textAnchor:"middle",className:"hb-chart-value",children:A(u,s.unit??e.unit)})]},`${c}-${p}`)})),(0,me.jsx)(dp,{layout:t})]})}function eS({bands:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t;return(0,me.jsxs)("g",{children:[e.map((i,l)=>i.map((s,c)=>s===null||s.from===s.to?null:(0,me.jsx)("rect",{x:a(c)-o/2,y:Math.min(r(s.from),r(s.to)),width:o,height:Math.max(Math.abs(r(s.from)-r(s.to))-2,1),rx:"3",fill:oe(l),opacity:Ci(n,c)},`${l}-${c}`))),(0,me.jsx)(dp,{layout:t})]})}function tS({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=r(0);return(0,me.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,me.jsx)("g",{opacity:Ci(n,s),children:(0,me.jsx)(P2,{x:a(s)-o/2,width:o,zero:i})},s):(0,me.jsx)("path",{d:Sc(a(s)-o/2,o,i,r(l)),fill:oe(0),opacity:Ci(n,s),className:"hb-chart-bar"},s)),(0,me.jsx)(dp,{layout:t}),e.series.slice(1).map((l,s)=>{let c=t.yOf(l),u=l.data.map((h,f)=>h===null?null:[a(f),c(h)]),p=_o(u);if(!p.length)return null;let d=oe(s+1);return(0,me.jsxs)("g",{children:[p.filter(h=>h.pts.length>1).map((h,f)=>(0,me.jsx)("path",{d:wi(h.pts,e.stepped),fill:"none",stroke:d,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},f)),p.flatMap(h=>h.pts).map(([h,f],x)=>(0,me.jsx)("circle",{cx:h,cy:f,r:"3.5",fill:d,className:"hb-chart-dot"},x))]},s)})]})}function nS({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,slot:o}=t,i=r(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,me.jsxs)("g",{children:[e.series[0].data.map((c,u)=>c===null?null:(0,me.jsxs)("g",{opacity:Ci(n,u),children:[c!==0&&(0,me.jsx)("rect",{x:a(u)-l/2,y:Math.min(r(c),i),width:l,height:Math.max(Math.abs(i-r(c)),1),rx:"2",fill:oe(0),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:a(u),y:r(c)-6,textAnchor:"middle",className:"hb-chart-value",children:A(c,s)})]},u)),(0,me.jsx)(dp,{layout:t})]})}function aS({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o,left:i,right:l,base:s}=t;return(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((c,u)=>{if(!c||c.low===null&&c.high===null&&c.now===null)return null;let p=a(u),d=c.low,h=c.high;return(0,me.jsxs)("g",{opacity:Ci(n,u),children:[d!==null&&h!==null&&(0,me.jsx)("rect",{x:p-o/2,y:r(h),width:o,height:Math.max(r(d)-r(h),1),rx:"3",fill:oe(0),className:"hb-chart-band"}),c.now!==null&&(0,me.jsx)("circle",{cx:p,cy:r(c.now),r:"4",fill:oe(0),className:"hb-chart-dot"})]},u)})]})}var jr=S(T(),1);function rS({bands:e,layout:t}){return(0,jr.jsxs)("g",{children:[(0,jr.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,a)=>(0,jr.jsx)(xM,{bands:n,layout:t,colour:oe(a)},a))]})}function xM({bands:e,layout:t,colour:n}){let a=e.map((r,o)=>r===null?null:[t.xAt(o),t.yAt(r.to)]);return(0,jr.jsx)("g",{children:_o(a).filter(r=>r.pts.length>1).map((r,o)=>{let i=r.pts.map((c,u)=>t.yAt(e[r.from+u].from)),l=wi(r.pts.map(([c],u)=>[c,i[u]]).reverse()).replace(/^M/,"L"),s=wi(r.pts);return(0,jr.jsxs)("g",{children:[(0,jr.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,jr.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var xa=S(I(),1);function oS(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),a=Math.max(0,...t),r=a-n||1;return{lo:n,hi:a,span:r,zeroAt:-n/r*100}}function iS(e,t,n){let a=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-a:n,width:a}}var Fe=S(T(),1);function lS({spec:e}){let[t,n]=(0,xa.useState)(null),[a,r]=(0,xa.useState)(null),[o,i]=(0,xa.useState)(null),l=(0,xa.useContext)(Et),s=(0,xa.useRef)(null),c=(0,xa.useRef)(null),u=(0,xa.useRef)([]),{lo:p,span:d,zeroAt:h}=oS(e),f=e.series.length===1,x=p<0,v=(E,$)=>!f||!x?oe(E):$>=0?"var(--hb-good)":"var(--hb-warn)",b=E=>e.series[E].unit??e.unit,m=E=>iS(E,d,h);function g(E){let $=[];return e.series.forEach((H,C)=>{let q=H.data[E]??null;q!==null&&$.push({colour:v(C,q),name:Ct(e.series,C),value:A(q,b(C),{full:!0})})}),$}function y(E){r(E);let $=E===null?null:u.current[E];if(E===null||!$||!s.current)return n(null);let H=h;e.series.forEach(he=>{let xe=he.data[E]??null;if(xe===null)return;let{left:j,width:P}=m(xe);H=Math.max(H,j+P)});let C=$.getBoundingClientRect(),q=s.current.getBoundingClientRect();n({x:C.left-q.left+C.width*H/100,y:C.top-q.top,title:String(e.x[E]),rows:g(E),key:String(e.x[E])})}function w(E){y(E),!l&&i({at:E,detail:{datum:String(e.x[E]),x:String(e.x[E]),chartTitle:e.title,kind:ba.hbar,rows:g(E),source:e.source}})}let k=()=>{i(null),c.current?.focus()},N=E=>{(E!==null||!o)&&y(E)},B=E=>a===null||a===E?1:.55,O=E=>({onPointerEnter:()=>N(E),onPointerDown:()=>N(E),onClick:()=>w(E)});return(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Fe.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Fe.jsx)(Ai,{series:e.series}),(0,Fe.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,Fe.jsx)("div",{ref:c,className:`hb-hbar-grid${f?"":" hb-hbar-many"}`,role:"img","aria-label":Yl(e),style:e.height?{minHeight:e.height}:void 0,...fa(e.x.length,a,N,!0,()=>a!==null&&w(a)),onPointerLeave:()=>N(null),children:e.x.map((E,$)=>(0,Fe.jsxs)(xa.Fragment,{children:[(0,Fe.jsx)("div",{className:"hb-hbar-label",...O($),children:E}),(0,Fe.jsx)("div",{className:"hb-hbar-tracks",ref:H=>{u.current[$]=H},...O($),children:e.series.map((H,C)=>{let q=H.data[$]??null,he=q===null?null:m(q);return(0,Fe.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,Fe.jsx)("div",{className:"hb-hbar-zero",style:{left:`${h}%`}}),q!==null&&he&&(0,Fe.jsx)("div",{className:"hb-hbar-bar",style:{left:`${he.left}%`,width:`${he.width}%`,background:v(C,q),opacity:B($)}})]},C)})}),(0,Fe.jsx)("div",{className:"hb-hbar-values",...O($),children:e.series.map((H,C)=>{let q=H.data[$]??null,he=f&&x&&q!==null?q>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,Fe.jsx)("span",{className:`hb-hbar-value${he}`,children:q===null?"\u2013":A(q,b(C))},C)})})]},$))}),(0,Fe.jsx)(ga,{tip:t})]}),e.xLabel&&(0,Fe.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,Fe.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Fe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Fe.jsx)(ma,{detail:o.detail,onClose:k})]})}var tn=(e,t,n)=>Math.min(n,Math.max(t,e)),Cc=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),$o=e=>e.series[0]?.unit??e.unit;function Ec(e,t,n=11){if(Jt(e,n)<=t)return e;let a=Math.max(1,Math.floor(t/(n*.6))-1);return a>=e.length?e:`${e.slice(0,a).trimEnd()}\u2026`}function yM(e,t){let n=A(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var fr=(e,t=11)=>e.reduce((n,a)=>Math.max(n,Jt(a,t)),0);function vM(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function sS(e,t){let n=e.series[0]?.data[0]??null,a=typeof n=="number"&&isFinite(n)?n:null,r=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>r?e.max:Math.max(r+1,a??0,o??0),l=b=>tn((b-r)/(i-r||1),0,1),s=tn(Math.round(Math.min(t/2,150)*.2),12,26),c=Math.max(40,Math.min(t/2-s/2-4,150)),u=t/2,p=Math.round(c+s/2+6),d=(b,m=c)=>{let g=Math.PI*(1-b);return[u+m*Math.cos(g),p-m*Math.sin(g)]},h=(b,m)=>{let[g,y]=d(b),[w,k]=d(m);return`M ${g.toFixed(2)} ${y.toFixed(2)} A ${c} ${c} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},f=(e.bands??[]).map(l),x=f.map((b,m)=>({from:m===0?0:f[m-1],to:b,tone:vM(m,f.length)})).filter(b=>b.to>b.from),v=p+s/2+16;return{W:t,H:v+6,cx:u,cy:p,R:c,sw:s,min:r,max:i,value:a,target:o,t:l,pt:d,arc:h,bands:x,bigSize:Math.round(tn(c*.34,20,36)),minLabel:{x:d(0)[0]-s/2,y:v,text:A(r,e.unit),anchor:"start"},maxLabel:{x:d(1)[0]+s/2,y:v,text:A(i,e.unit),anchor:"end"}}}function cS(e,t){let n=e.x.map(String),a=Math.max(n.length,1),r=e.series.slice(0,3),o=tn(Math.round(e.height??t*.72),280,440),i=Math.min(120,fr(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,c=o/2,u=(x,v)=>{let b=Math.PI*2*x/a-Math.PI/2;return[s+Math.cos(b)*v,c+Math.sin(b)*v]},p=Math.max(1,...r.flatMap(x=>Cc(x.data))),d=Wn(0,p,4).at(-1),h=n.map((x,v)=>{let[b,m]=u(v,l),g=Math.PI*2*v/a-Math.PI/2,y=Math.cos(g),w=Math.sin(g),k=Math.abs(y)<.25?"middle":y>0?"start":"end",[N,B]=u(v,l+10);return{i:v,label:x,x:b,y:m,lx:N,ly:w<-.5?B-4:w>.5?B+12:B+4,anchor:k}}),f=r.map(x=>({points:n.map((v,b)=>{let m=x.data[b];return u(b,l*tn(typeof m=="number"?m/d:0,0,1))})}));return{W:t,H:o,cx:s,cy:c,R:l,n:a,top:c-l,niceMax:d,axes:h,polys:f,at:u,rings:[.25,.5,.75,1].map(x=>({f:x,label:A(d*x,$o(e))}))}}function uS(e,t){let n=e.series[0]?.data??[],a=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),r=a.reduce((w,k)=>w+k.v,0),o=Wn(0,a[0]?.v??1,4),i=o[o.length-1],l=$o(e),s=Math.round(fr(o.map(w=>A(w,l))))+Ke+6,c=t-44,u=22,p=tn(Math.round(e.height??280),200,480),d=p-36,h=Math.max(a.length,1),f=(c-s)/h,x=w=>d-w/i*(d-u),v=w=>d-w*(d-u),b=fr(a.map(w=>w.label)),m=f>=Math.min(b,96)?1:Math.ceil(56/f),g=0,y=a.map((w,k)=>{g+=w.v;let N=r>0?g/r:0;return{src:w.src,label:w.label,text:Ec(w.label,Math.max(f-2,36)),shown:k%m===0,v:w.v,cum:N,share:r>0?w.v/r:0,x:s+f*(k+.5),w:tn(f*.62,8,64),barTop:x(w.v),cumY:v(N),valueLabel:A(w.v,l)}});return{W:t,H:p,left:s,right:c,top:u,base:d,slot:f,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:v,items:y}}function dS(e,t){let n=e.series[0]?.data??[],a=Cc(n),r=a.length?a.reduce((E,$)=>E+$,0)/a.length:0,o=a.slice(1).map((E,$)=>Math.abs(E-a[$])),i=o.length?2.66*o.reduce((E,$)=>E+$,0)/o.length:0,l=r+i,s=r-i,c=$o(e),u=Wn(Math.min(s,...a),Math.max(l,...a),4),p=u[0],d=u[u.length-1],h=[`UCL ${A(l,c)}`,`mean ${A(r,c)}`,`LCL ${A(s,c)}`],f=Math.round(fr(u.map(E=>A(E,c))))+Ke+6,x=t-Math.round(fr(h))-14,v=14,b=tn(Math.round(e.height??260),180,480),m=b-32,g=e.x.length,y=E=>m-(E-p)/(d-p||1)*(m-v),w=E=>g<=1?(f+x)/2:f+E/(g-1)*(x-f),k=n.flatMap((E,$)=>typeof E=="number"&&isFinite(E)?[{i:$,v:E,x:w($),y:y(E),out:i>0&&E>l?"above":i>0&&E<s?"below":null}]:[]),[N,B,O]=rp([y(l),y(r),y(s)],13);return{W:t,H:b,left:f,right:x,top:v,base:m,mean:r,ucl:l,lcl:s,meanY:y(r),uclY:y(l),lclY:y(s),limitLabels:[{text:h[0],y:N},{text:h[1],y:B},{text:h[2],y:O}],ticks:u,yAt:y,xAt:w,points:k,outside:k.filter(E=>E.out).length,xLabels:ap(g,g>1?(x-f)/(g-1):0,56)}}function pS(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.x.length>0&&e.x.every(ym),o=e.x.map((C,q)=>({i:q,x:r?Number(C):q,y:n[q],s:a[q]})).filter(C=>typeof C.y=="number"&&isFinite(C.y)),i=$o(e),l=Wn(Math.min(...o.map(C=>C.y),0),Math.max(...o.map(C=>C.y),1),4),s=Math.round(fr(l.map(C=>A(C,i))))+Ke+8,c=t-10,u=20,p=tn(Math.round(e.height??t*.55),260,440),d=p-34,h=tn(t*.05,14,28),f=5,x=Math.max(1,...o.map(C=>typeof C.s=="number"?C.s:0)),v=Math.min(...o.map(C=>C.x)),b=Math.max(...o.map(C=>C.x)),m=Math.min(...o.map(C=>C.y)),g=Math.max(...o.map(C=>C.y)),y=C=>b===v?(s+c)/2:s+h+(C-v)/(b-v)*(c-s-2*h),w=C=>g===m?(u+d)/2:d-h-(C-m)/(g-m)*(d-u-2*h),k=C=>typeof C=="number"&&C>0?f+Math.sqrt(C/x)*(h-f):6,N=new Set(o.slice().sort((C,q)=>(q.s??0)-(C.s??0)).slice(0,8).map(C=>C.i)),B=vm(e),O=o.map(C=>{let q=B[C.i];return{i:C.i,x:C.x,y:C.y,size:typeof C.s=="number"?C.s:null,cx:y(C.x),cy:w(C.y),r:k(C.s??null),name:q,showName:!!q&&(o.length<=12||N.has(C.i))}}),E=(C,q,he)=>{let xe=C.filter(j=>j>=q&&j<=he);return xe.length>=2?xe:[q,he]},$=r?E(Wn(v,b,4),v,b).map(C=>({text:A(C),x:y(C)})):O.filter((C,q,he)=>q%Math.max(1,Math.ceil(64/((c-s)/Math.max(he.length,1))))===0).map(C=>({text:Ec(String(e.x[C.i]),72),x:C.cx})),H=E(Wn(m,g,4),m,g).map(C=>({v:C,y:w(C),text:A(C,i)}));return{W:t,H:p,left:s,right:c,top:u,base:d,rMax:h,numericX:r,dots:O,xTicks:$,yTicks:H}}function $m(e,t){if(!e.length)return 0;let n=(e.length-1)*t,a=Math.floor(n),r=e[Math.min(a+1,e.length-1)];return e[a]+(r-e[a])*(n-a)}function hS(e,t){let n=e.series.map((v,b)=>({label:String(e.x[b]??v.name??`Group ${b+1}`),v:Cc(v.data).sort((m,g)=>m-g)})).filter(v=>v.v.length),a=n.flatMap(v=>v.v),r=$o(e),o=Wn(Math.min(...a),Math.max(...a),4),i=o[0],l=o[o.length-1],s=Math.round(fr(o.map(v=>A(v,r))))+Ke+6,c=t-10,u=14,p=tn(Math.round(e.height??280),200,480),d=p-32,h=(c-s)/Math.max(n.length,1),f=v=>d-(v-i)/(l-i||1)*(d-u),x=n.map((v,b)=>({label:v.label,n:v.v.length,min:v.v[0],q1:$m(v.v,.25),med:$m(v.v,.5),q3:$m(v.v,.75),max:v.v[v.v.length-1],x:s+h*(b+.5),w:tn(h*.5,14,72)}));return{W:t,H:p,left:s,right:c,top:u,base:d,ticks:o,yAt:f,groups:x}}function fS(e,t){let n=e.series[0]?.data??[],a=e.x.map((h,f)=>({src:f,label:String(h),v:n[f]})).filter(h=>typeof h.v=="number"&&h.v>=0),r=Math.max(1,...a.map(h=>h.v)),o=Math.round(tn(fr(a.map(h=>h.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),c=i+s/2,u=38,p=26,d=$o(e);return{W:t,H:a.length*u+8,labelW:o,convX:t-4,rowH:u,barH:p,rows:a.map((h,f)=>{let x=f>0?a[f-1].v:h.v,v=Math.max(4,h.v/r*s),b=A(h.v,d);return{src:h.src,label:h.label,text:Ec(h.label,o),v:h.v,conv:f>0&&x>0?Math.round(h.v/x*100):null,ofFirst:a[0].v>0?h.v/a[0].v:null,y:4+f*u,x:c-v/2,w:v,valueText:b,inside:v>=Jt(b,12)+14}})}}function bS(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.bands??[],o=Math.max(1,...Cc([...n,...a]),...r),i=Wn(0,o,4),l=i[i.length-1],s=$o(e),c=e.x.map((g,y)=>{let w=n[y],k=a[y];return`${typeof w=="number"?A(w,s):"\u2013"}${typeof k=="number"?` / ${A(k,s)}`:""}`}),u=Math.round(tn(fr(e.x.map(String))+4,56,t*.3)),p=Math.round(fr(c,12))+8,d=u+12,h=Math.max(t-p-12,d+40),f=g=>d+tn(g,0,l)/l*(h-d),x=36,v=e.x.map((g,y)=>{let w=typeof n[y]=="number"&&isFinite(n[y])?n[y]:null,k=typeof a[y]=="number"&&isFinite(a[y])?a[y]:null;return{i:y,label:String(g),text:Ec(String(g),u),y:4+y*x,x:d,barW:w===null?0:f(w)-d,value:w,target:k,targetX:k===null?null:f(k),valueText:c[y],hit:w!==null&&k!==null&&w>=k}}),b=r.map((g,y)=>({from:y===0?0:r[y-1],to:g})).filter(g=>g.to>g.from),m=4+v.length*x+10;return{W:t,H:m+10,x0:d,x1:h,labelW:u,valueW:p,rowH:x,rows:v,bands:b.map(g=>({from:f(g.from),to:f(g.to)})),ticks:i.map(g=>({text:A(g,s),x:f(g)})),axisY:m}}function Ac(e,t,n){if(e.length===1){n.push(t);return}let a=e.reduce((c,u)=>c+u,0)||1,r=0,o=1;for(let c=0;c<e.length-1;c++)if(r+=e[c],r>=a/2){o=c+1;break}let i=e.slice(0,o).reduce((c,u)=>c+u,0)/a,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(Ac(l,{...t,w:t.w*i},n),Ac(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(Ac(l,{...t,h:t.h*i},n),Ac(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function mS(e,t){let n=e.series[0]?.data??[],a=e.change??null,r=a!==null,o=e.x.map((f,x)=>({i:x,label:String(f),w:n[x]??null})).filter(f=>typeof f.w=="number"&&f.w>0).sort((f,x)=>x.w-f.w),i=tn(Math.round(e.height??t*.56),240,420),l=[];o.length&&Ac(o.map(f=>f.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((f,x)=>f+x.w,0)||1,c=o[0]?.w??1,u=Math.max(0,...Cc(a??[]).map(Math.abs)),p=e.changeUnit??"%",d=$o(e),h=o.map((f,x)=>{let v=a?a[f.i]??null:null,b=l[x],m=b.x+1,g=b.y+1,y=Math.max(b.w-2,1),w=Math.max(b.h-2,1),k=r?v===null||u===0?0:Math.min(1,Math.abs(v)/u):f.w/c,N=(he,xe)=>`color-mix(in srgb, var(${he}) ${Math.round(xe)}%, var(--hb-surface))`,B=r?v===null||v===0?"var(--hb-well)":N(v>0?"--hb-good":"--hb-bad",16+54*k):N("--hb-accent",14+34*k),O=v===null?"":yM(v,p),E=e.sizeBy==="move"?"":A(f.w,d),$=r?O:E,H=f.w/s,C=y>=46&&w>=24,q=[f.label,O,E?`size ${E}`:"",`${Math.round(H*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:f.i,label:f.label,x:m,y:g,w:y,h:w,weight:f.w,change:v,changeText:O,weightText:E,share:H,fill:B,depth:k,showLabel:C,showSecond:C&&!!$&&w>=42&&y>=54,text:Ec(f.label,y-14,12),second:$,tip:q}});return{W:t,H:i,heat:r,tiles:h,maxAbs:u}}var ya=S(I(),1);var Ln=S(T(),1);function Mt(e,t){let n=(0,ya.useRef)(null),a=(0,ya.useRef)(null),r=en(n),[o,i]=(0,ya.useState)(null),[l,s]=(0,ya.useState)(null),c=(0,ya.useContext)(Et),u=(0,ya.useRef)(null),p=(0,ya.useMemo)(()=>t(r),[e,r]),d=w=>{let k=a.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:p.locate((w.clientX-k.left)/k.width*r,(w.clientY-k.top)/k.height*p.H)},h=(0,ya.useMemo)(()=>new Set(Zd(e)),[e]),f=w=>{let k=p.tip(w);return k&&{...k,key:h.has(k.title)?k.title:void 0}},x=o===null?null:f(o),v=w=>{let k=f(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:ba[e.type],rows:k.rows,note:p.note?.(w)??k.note,source:e.source}},b=w=>{let k=w===null?null:v(w);k&&!c&&s(k)},m=()=>{s(null),a.current?.focus()},g=w=>{(w!==null||!l)&&i(w)},y={ref:a,...fa(p.n,o,g,p.vertical??!1,()=>b(o)),onPointerDown:w=>{u.current={x:w.clientX,y:w.clientY},i(d(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(d(w))},onPointerLeave:()=>g(null),onClick:w=>{let k=u.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&b(d(w))}};return{plot:n,width:r,hover:o,tip:x,drill:l,close:m,svgProps:y,m:p}}function Rt({spec:e,fallback:t,frame:n,height:a,label:r,children:o,legend:i,note:l}){return(0,Ln.jsxs)(Ln.Fragment,{children:[(0,Ln.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,Ln.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ln.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,Ln.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,Ln.jsx)("svg",{...n.svgProps,width:"100%",height:a,viewBox:`0 0 ${n.width} ${a}`,className:"hb-chart-svg",role:"img","aria-label":r,children:o}),(0,Ln.jsx)(ga,{tip:n.tip})]}),i,l,e.caveat&&(0,Ln.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Ln.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,Ln.jsx)(ma,{detail:n.drill,onClose:n.close})]})}var Hn=(e,t)=>e===null||e===t?1:.55;var va=S(T(),1);function gS({spec:e}){let t=Mt(e,o=>{let i=sS(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",c=f=>i.pt(i.t(f)),u=`${A(i.min,e.unit)} to ${A(i.max,e.unit)}`,p=i.value!==null&&i.target!==void 0?l?`${A(i.value-i.target,e.unit)} past the target`:`${A(i.target-i.value,e.unit)} short of the target`:void 0,d=[];if(i.value!==null){let[f,x]=c(i.value);d.push({x:f,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:A(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:A(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:u}],note:p})}if(i.target!==void 0){let[f,x]=c(i.target);d.push({x:f,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:A(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:A(i.value,e.unit)}]:[]],note:p})}let h=(f,x)=>{if(i.target!==void 0){let[v,b]=c(i.target);if(Math.hypot(v-f,b-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(f-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:d.length,locate:h,tip:f=>d[f]??null,tone:s}}),n=t.m,[a,r]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,va.jsx)(Rt,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:wM(e,n.value,n.min,n.max,n.target),children:(0,va.jsxs)("g",{"aria-hidden":"true",children:[(0,va.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,va.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,va.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),a&&r&&(0,va.jsx)("line",{className:"hb-gauge-target",x1:a[0],y1:a[1],x2:r[0],y2:r[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,va.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":A(n.value,e.unit)}),n.target!==void 0&&(0,va.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",A(n.target,e.unit)]}),(0,va.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,va.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function wM(e,t,n,a,r){let o=t===null?"no value":A(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${A(n,e.unit)} to ${A(a,e.unit)}${r!==void 0?`, target ${A(r,e.unit)}`:""}`}var $n=S(T(),1);function xS({spec:e}){let t=Mt(e,a=>{let r=bS(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${A(l.value-l.target,o)} past the target`:`${A(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":A(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:A(l.target,o)}]:[]]}}}}),n=t.m;return(0,$n.jsx)(Rt,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,$n.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((a,r)=>(0,$n.jsxs)("g",{children:[(0,$n.jsx)("line",{x1:a.x,x2:a.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,$n.jsx)("text",{x:a.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:a.text})]},r)),n.rows.map((a,r)=>(0,$n.jsxs)("g",{opacity:Hn(t.hover,r),children:[(0,$n.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:a.y+18,children:a.text}),(0,$n.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:a.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,$n.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:a.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),a.value!==null&&(0,$n.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:a.y+11,width:Math.max(a.barW,0),height:8,rx:2,fill:a.hit?"var(--hb-good)":"var(--hb-accent)"}),a.targetX!==null&&(0,$n.jsx)("line",{className:"hb-bullet-target",x1:a.targetX,x2:a.targetX,y1:a.y+3,y2:a.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,$n.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:a.y+19,textAnchor:"end",children:a.valueText})]},r))]})})}var br=S(T(),1);function yS({spec:e}){let t=Mt(e,a=>{let r=fS(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:A(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,br.jsx)(Rt,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,br.jsx)("g",{"aria-hidden":"true",children:n.rows.map((a,r)=>(0,br.jsxs)("g",{opacity:Hn(t.hover,r),children:[(0,br.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:a.y+n.barH/2+4,children:a.text}),(0,br.jsx)("rect",{className:"hb-funnel-bar",x:a.x,y:a.y,width:a.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,br.jsxs)("title",{children:[a.label,": ",a.valueText]})}),(0,br.jsx)("text",{className:a.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:a.y+n.barH/2+4.5,x:a.inside?a.x+a.w/2:a.x+a.w+6,textAnchor:a.inside?"middle":"start",fill:a.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:a.valueText}),(0,br.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:a.y+n.barH/2+4,textAnchor:"end",children:a.conv===null?"":`${a.conv}%`})]},r))})})}var vn=S(T(),1);function vS({spec:e}){let t=Mt(e,r=>{let o=uS(e,r),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:A(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,a=n.items.map(r=>`${r.x},${r.cumY}`).join(" ");return(0,vn.jsx)(Rt,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(r=>`${r.label} ${r.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(r=>r.cum>=.8)+1:0} make 80%`,children:(0,vn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,vn.jsxs)("g",{children:[(0,vn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,vn.jsx)("text",{x:n.left-Ke,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:A(r,e.unit)})]},r)),n.cumTicks.map(r=>(0,vn.jsx)("text",{x:n.right+Ke,y:n.cumAt(r)+4,className:"hb-chart-tick",children:`${Math.round(r*100)}%`},r)),n.items.map((r,o)=>(0,vn.jsxs)("g",{opacity:Hn(t.hover,o),children:[(0,vn.jsx)("rect",{className:"hb-pareto-bar",x:r.x-r.w/2,y:r.barTop,width:r.w,height:Math.max(n.base-r.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,vn.jsx)("title",{children:`${r.label}: ${r.valueLabel} \xB7 ${Math.round(r.cum*100)}% cumulative`})}),(0,vn.jsx)("text",{className:"hb-chart-value",x:r.x,y:r.barTop-5,textAnchor:"middle",children:r.valueLabel}),r.shown&&(0,vn.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+17,textAnchor:"middle",children:r.text})]},o)),(0,vn.jsx)("polyline",{className:"hb-pareto-cum",points:a,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((r,o)=>(0,vn.jsx)("circle",{className:"hb-pareto-dot",cx:r.x,cy:r.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var Un=S(T(),1),Mc=e=>e===0?"var(--hb-accent)":oe(e);function wS({spec:e}){let t=e.series.slice(0,3),n=Mt(e,r=>{let o=cS(e,r);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,c=1/0;return o.axes.forEach((u,p)=>{let d=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(u.y-o.cy,u.x-o.cx));d>Math.PI&&(d=2*Math.PI-d),d<c&&([s,c]=[p,d])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(p=>typeof p.data[i]=="number"?p.data[i]:0),0),[c,u]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:c,y:u,title:l.label,rows:t.map((p,d)=>({colour:Mc(d),name:Ct(t,d),value:typeof p.data[i]=="number"?A(p.data[i],p.unit??e.unit):"\u2013"}))}}}}),a=n.m;return(0,Un.jsx)(Rt,{spec:e,fallback:"Radar",frame:n,height:a.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,Un.jsx)("div",{className:"hb-legend",children:t.map((r,o)=>(0,Un.jsxs)("span",{className:"hb-legend-item",children:[(0,Un.jsx)("i",{className:"hb-legend-dot",style:{background:Mc(o)}}),Ct(t,o)]},o))}):void 0,children:(0,Un.jsxs)("g",{"aria-hidden":"true",children:[a.rings.map(r=>(0,Un.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:a.axes.map((o,i)=>a.at(i,a.R*r.f).join(",")).join(" ")},r.f)),a.axes.map(r=>(0,Un.jsx)("line",{x1:a.cx,y1:a.cy,x2:r.x,y2:r.y,className:"hb-chart-rule",strokeWidth:1},r.i)),a.rings.map(r=>(0,Un.jsx)("text",{x:a.cx+4,y:a.cy-a.R*r.f-3,className:"hb-chart-tick hb-chart-halo",children:r.label},r.f)),a.polys.map((r,o)=>(0,Un.jsxs)("g",{children:[(0,Un.jsx)("polygon",{className:"hb-radar-area",points:r.points.map(i=>i.join(",")).join(" "),fill:Mc(o),fillOpacity:.18,stroke:Mc(o),strokeWidth:2,strokeLinejoin:"round"}),r.points.map((i,l)=>(0,Un.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:Mc(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),a.axes.map(r=>(0,Un.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:r.lx,y:r.ly,textAnchor:r.anchor,style:n.hover===r.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:r.label},r.i))]})})}var Bt=S(T(),1);function kS({spec:e}){let t=Mt(e,o=>{let i=dS(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,c)=>{if(c<i.top-10||c>i.H)return null;let u=-1,p=1/0;return i.points.forEach((d,h)=>{let f=Math.abs(d.x-s);f<p&&([u,p]=[h,f])}),u<0?null:u},tip:s=>{let c=i.points[s];return c?{x:c.x,y:c.y,title:String(e.x[c.i]),rows:[{colour:c.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:A(c.v,l)}],note:c.out?`${c.out==="above"?"above the upper":"below the lower"} limit (${A(c.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${A(i.mean,l)})`}:null}}}),n=t.m,a=e.x.length-1,r=o=>o===0&&a>0?"start":o===a&&a>0?"end":"middle";return(0,Bt.jsx)(Rt,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${A(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,Bt.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",A(n.mean,e.unit)," \xB7 UCL ",A(n.ucl,e.unit)," \xB7 LCL ",A(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,Bt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,Bt.jsxs)("g",{children:[(0,Bt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,Bt.jsx)("text",{x:n.left-Ke,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:A(o,e.unit)})]},o)),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Bt.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,Bt.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,Bt.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,Bt.jsxs)("g",{opacity:Hn(t.hover,i),children:[(0,Bt.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,Bt.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,Bt.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,Bt.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:r(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var wn=S(T(),1);function SS({spec:e}){let t=Mt(e,i=>{let l=pS(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(c,u)=>{let p=-1,d=1/0,h=1/0;return l.dots.forEach((f,x)=>{let v=Math.hypot(f.cx-c,f.cy-u)-f.r;v<=0?f.r<=d&&([p,d,h]=[x,f.r,-1/0]):v<=10&&h!==-1/0&&v<h&&([p,h]=[x,v])}),p<0?null:p},tip:c=>{let u=l.dots[c];return u?{x:u.cx,y:u.cy-u.r,title:u.name??`Point ${u.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:A(u.x)}]:[],{colour:"var(--hb-accent)",name:Ct(e.series,0),value:A(u.y,s)},...u.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?Ct(e.series,1):"Size",value:A(u.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,a=e.series[0]?.unit??e.unit,r=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,wn.jsx)(Rt,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${Ct(e.series,1)}`:""}`,note:e.series[1]?(0,wn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",Ct(e.series,1)]}):void 0,children:(0,wn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,wn.jsxs)("g",{children:[(0,wn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,wn.jsx)("text",{x:n.left-Ke,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,wn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,wn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,wn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,wn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),r.map(i=>{let l=n.dots[i];return(0,wn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:Hn(t.hover,i),children:(0,wn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${A(l.y,a)}${l.size!==null?` \xB7 size ${A(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+Jt(i.name)<=n.W;return(0,wn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var qt=S(T(),1);function NS({spec:e}){let t=Mt(e,r=>{let o=hS(e,r),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,c)=>c<o.top-8||c>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let c=o.groups[s];return c?{x:c.x,y:o.yAt(c.max),title:c.label,note:`${c.n} value${c.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:A(c.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:A(c.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:A(c.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:A(c.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:A(c.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let a=n.groups.map(r=>r.med).sort((r,o)=>r-o);return(0,qt.jsx)(Rt,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(r=>`${r.label} median ${A(r.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,qt.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",A((a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2,e.unit),")"]}):(0,qt.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,qt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,qt.jsxs)("g",{children:[(0,qt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,qt.jsx)("text",{x:n.left-Ke,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:A(r,e.unit)})]},r)),n.groups.map((r,o)=>(0,qt.jsxs)("g",{opacity:Hn(t.hover,o),children:[(0,qt.jsx)("line",{className:"hb-box-whisker",x1:r.x,x2:r.x,y1:n.yAt(r.min),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,qt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.max),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,qt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.min),y2:n.yAt(r.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,qt.jsx)("rect",{className:"hb-box-box",x:r.x-r.w/2,y:n.yAt(r.q3),width:r.w,height:Math.max(2,n.yAt(r.q1)-n.yAt(r.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,qt.jsx)("line",{className:"hb-box-median",x1:r.x-r.w/2,x2:r.x+r.w/2,y1:n.yAt(r.med),y2:n.yAt(r.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,qt.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:r.x+r.w/2+5,y:n.yAt(r.med)+4,children:A(r.med,e.unit)}),(0,qt.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+19,textAnchor:"middle",children:r.label})]},o))]})})}var kn=S(T(),1);function TS({spec:e}){let t=Mt(e,a=>{let r=mS(e,a);return{...r,n:r.tiles.length,locate:(o,i)=>{let l=r.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=r.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...r.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,kn.jsx)(Rt,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,kn.jsxs)("div",{className:"hb-legend",children:[(0,kn.jsxs)("span",{className:"hb-legend-item",children:[(0,kn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,kn.jsxs)("span",{className:"hb-legend-item",children:[(0,kn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,kn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,kn.jsx)("g",{children:n.tiles.map((a,r)=>(0,kn.jsxs)("g",{opacity:Hn(t.hover,r),children:[(0,kn.jsx)("rect",{className:"hb-treemap-tile",x:a.x,y:a.y,width:a.w,height:a.h,rx:3,fill:a.fill,stroke:t.hover===r?"var(--hb-ink)":"none",strokeWidth:2,children:(0,kn.jsx)("title",{children:a.tip})}),a.showLabel&&(0,kn.jsx)("text",{className:"hb-treemap-label",x:a.x+7,y:a.y+17,children:a.text}),a.showSecond&&(0,kn.jsx)("text",{className:"hb-treemap-value",x:a.x+7,y:a.y+33,children:a.second})]},a.i))})}):null}var jo=S(I(),1);var Oe=S(T(),1),Rc=168,Io=Rc/2,Uo=80,AS=52;function Bc(e,t){let n=e*2*Math.PI;return[+(Io+t*Math.sin(n)).toFixed(2),+(Io-t*Math.cos(n)).toFixed(2)]}function kM(e,t,n){let a=Math.min(t,e+.9999),r=a-e>.5?1:0,[o,i]=Bc(e,Uo),[l,s]=Bc(a,Uo);if(n===0)return`M${Io},${Io} L${o},${i} A${Uo},${Uo} 0 ${r} 1 ${l},${s} Z`;let[c,u]=Bc(a,n),[p,d]=Bc(e,n);return`M${o},${i} A${Uo},${Uo} 0 ${r} 1 ${l},${s} L${c},${u} A${n},${n} 0 ${r} 0 ${p},${d} Z`}function SM(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function Um(e,t){return e==="Other"?"var(--hb-muted)":oe(t)}function CS({spec:e}){let[t,n]=(0,jo.useState)(null),[a,r]=(0,jo.useState)(null),[o,i]=(0,jo.useState)(null),l=(0,jo.useContext)(Et),s=(0,jo.useRef)(null),c=e.height??Rc,u=c/Rc,p=e.series[0].data,d=p.reduce((H,C)=>H+C,0),h=e.series[0].unit??e.unit,f=e.type==="donut",x=f?AS:0,v=[],b=0;for(let H of p)v.push({start:b,end:b+H/d}),b+=H/d;let m=h==="%",g=p.indexOf(Math.max(...p)),y=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:m?{value:Wd(p[g]/d),label:String(e.x[g])}:{value:A(d,h),label:"Total"};function w(H){let C=String(e.x[H]);return[{colour:Um(C,H),name:Ct(e.series,0),value:A(p[H],h,{full:!0})}]}function k(H){n(H);let C=s.current,q=C?.parentElement;if(H===null||!C||!q)return r(null);let[he,xe]=Bc((v[H].start+v[H].end)/2,f?(Uo+AS)/2:Uo*.6),j=C.getBoundingClientRect(),P=q.getBoundingClientRect();r({x:j.left-P.left+he*u,y:j.top-P.top+xe*u,title:String(e.x[H]),rows:w(H),note:m?void 0:wm(p,p[H]),key:String(e.x[H])})}function N(H){k(H),!l&&i({at:H,detail:{datum:String(e.x[H]),x:String(e.x[H]),chartTitle:e.title,kind:ba[e.type],rows:w(H),note:m?void 0:wm(p,p[H]),source:e.source}})}let B=()=>{i(null),s.current?.focus()},O=H=>{(H!==null||!o)&&k(H)},E=H=>t!==null?t===H?1:.5:e.highlight!==void 0?e.highlight===H?1:.55:1,$=H=>C=>C.pointerType==="mouse"&&O(H);return(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,Oe.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Oe.jsxs)("div",{className:"hb-chart-figure",children:[(0,Oe.jsx)("span",{className:"hb-chart-big",children:y.value}),(0,Oe.jsx)("span",{className:"hb-chart-at",children:y.label})]}),(0,Oe.jsxs)("div",{className:"hb-pie-body",children:[(0,Oe.jsxs)("svg",{ref:s,width:c,height:c,viewBox:`0 0 ${Rc} ${Rc}`,className:"hb-pie-svg",role:"img","aria-label":Yl(e),...fa(p.length,t,O,!1,()=>t!==null&&N(t)),children:[v.map((H,C)=>(0,Oe.jsx)("path",{d:kM(H.start,H.end,x),fill:Um(String(e.x[C]),C),opacity:E(C),className:"hb-slice",onClick:()=>N(C),onPointerEnter:$(C),onPointerLeave:$(null)},C)),f&&(0,Oe.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,Oe.jsx)("text",{x:Io,y:Io-2,className:"hb-pie-total",children:y.value}),(0,Oe.jsx)("text",{x:Io,y:Io+15,className:"hb-chart-axis",children:SM(y.label)})]})]}),(0,Oe.jsx)("table",{className:"hb-pie-legend",children:(0,Oe.jsx)("tbody",{children:p.map((H,C)=>(0,Oe.jsxs)("tr",{onClick:()=>N(C),onPointerEnter:$(C),onPointerLeave:$(null),style:{opacity:E(C)},children:[(0,Oe.jsx)("td",{className:"hb-pie-swatch",children:(0,Oe.jsx)("i",{style:{background:Um(String(e.x[C]),C)}})}),(0,Oe.jsx)("td",{className:"hb-pie-name",children:e.x[C]}),!m&&(0,Oe.jsx)("td",{className:"hb-pie-value",children:A(H,h)}),(0,Oe.jsx)("td",{className:"hb-pie-share",children:Wd(H/d)})]},C))})}),(0,Oe.jsx)(ga,{tip:a})]}),e.caveat&&(0,Oe.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Oe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Oe.jsx)(ma,{detail:o.detail,onClose:B})]})}var Pn=S(I(),1);var Ze=S(T(),1),NM=28;function MS({spec:e}){let t=(0,Pn.useRef)(null),n=(0,Pn.useRef)(null),a=en(t),[r,o]=(0,Pn.useState)(null),[i,l]=(0,Pn.useState)(null),s=(0,Pn.useContext)(Et),c=(0,Pn.useRef)(null),u=(0,Pn.useMemo)(()=>Pd(e,null),[e]),p=(0,Pn.useMemo)(()=>U2(e,a,u),[e,a,u]),d=(0,Pn.useMemo)(()=>r===null||!p.dots[r]?null:{...Bm(e,r,p),key:ES(p.dots[r])},[e,r,p]);function h(g){let y=f(g);y!==void 0&&o(y)}function f(g){let y=n.current?.getBoundingClientRect();if(!y||!y.width)return;let w=(g.clientX-y.left)/y.width*p.W,k=(g.clientY-y.top)/y.height*p.H,N=-1,B=NM;return p.dots.forEach((O,E)=>{let $=Math.hypot(O.cx-w,O.cy-k);$<=B&&([N,B]=[E,$])}),N<0?null:N}function x(g){let y=Bm(e,g,p);return{datum:y.title,x:ES(p.dots[g]),chartTitle:e.title,kind:ba.scatter,rows:y.rows,note:`Point ${g+1} of ${p.dots.length}`,source:e.source}}let v=g=>g!==null&&!s&&l({at:g,detail:x(g)}),b=()=>{l(null),n.current?.focus()},m=g=>{(g!==null||!i)&&o(g)};return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ze.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ze.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,Ze.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ze.jsxs)("svg",{ref:n,width:"100%",height:p.H,viewBox:`0 0 ${p.W} ${p.H}`,className:"hb-chart-svg",role:"img","aria-label":CM(e,p),...fa(p.dots.length,r,m,!1,()=>v(r)),onPointerDown:g=>{c.current={x:g.clientX,y:g.clientY},h(g)},onPointerMove:g=>(g.buttons||g.pointerType==="mouse")&&h(g),onPointerLeave:()=>m(null),onClick:g=>{let y=c.current;if(y&&Math.abs(g.clientX-y.x)+Math.abs(g.clientY-y.y)<8){let w=f(g)??null;w!==null&&(o(w),v(w))}},children:[(0,Ze.jsx)(TM,{spec:e,layout:p}),p.dots.map((g,y)=>(0,Ze.jsx)("circle",{cx:g.cx,cy:g.cy,r:"4",fill:oe(g.series),opacity:r===null||r===y?1:.55,className:"hb-chart-dot",children:(0,Ze.jsx)("title",{children:AM(e,g)})},`${g.series}-${y}`))]}),(0,Ze.jsx)(ga,{tip:d})]}),e.series.length>1&&(0,Ze.jsx)(Ai,{series:e.series}),e.source&&(0,Ze.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ze.jsx)(ma,{detail:i.detail,onClose:b})]})}function TM({spec:e,layout:t}){return(0,Ze.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,Ze.jsxs)("g",{children:[(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ze.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:A(n,e.unit)})]},n)),(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,Ze.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:A(n)},n))]})}function ES(e){return e.series===0?e.point.label:void 0}function AM(e,t){let n=vc(e.title),a=`${n.x??"x"} ${A(t.x)}, ${n.y??"y"} ${A(t.y)}`;return t.point.label?`${a}, ${t.point.label}`:a}function CM(e,t){let n=e.title??"Scatter",a=t.dots;if(!a.length)return`${n}: no points with two numbers`;let r=vc(e.title),o=l=>{let s=Math.min(...l),c=Math.max(...l);return s===c?A(s):`${A(s)} to ${A(c)}`},i=`${a.length} point${a.length===1?"":"s"}`;return`${n}: ${r.x??"x"} ${o(a.map(l=>l.x))}, ${r.y??"y"} ${o(a.map(l=>l.y))}, ${i}`}var Ia=S(I(),1);var Ce=S(T(),1);function RS({spec:e}){let t=(0,Ia.useRef)(null),n=(0,Ia.useRef)(null),a=en(t),[r,o]=(0,Ia.useState)(null),[i,l]=(0,Ia.useState)(null),s=(0,Ia.useContext)(Et),c=(0,Ia.useRef)(null),u=(0,Ia.useMemo)(()=>I2(e,a),[e,a]),p=r===null||!u.bars[r]?null:{...Om(e,r,u),key:String(e.x[r])},d=e.series[0]?.unit??e.unit,h=u.bars.length-1,f=r??(u.bars[h]?h:null),x=f===null?null:u.bars[f];function v(k){let N=b(k);N!==void 0&&o(N)}function b(k){let N=n.current?.getBoundingClientRect();if(!N||!N.width)return;let B=(k.clientX-N.left)/N.width*u.W,O=-1,E=u.slot/2;return u.bars.forEach(($,H)=>{if($===null)return;let C=Math.abs(u.xAt(H)-B);C<=E&&([O,E]=[H,C])}),O<0?null:O}function m(k){let N=Om(e,k,u),B=u.bars[k]?.total?"Total":ba.waterfall;return{datum:N.title,x:String(e.x[k]),chartTitle:e.title,kind:B,rows:N.rows,note:N.note,source:e.source}}let g=k=>{k===null||s||!u.bars[k]||l({at:k,detail:m(k)})},y=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ce.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ce.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Ce.jsxs)("div",{className:"hb-chart-figure",children:[(0,Ce.jsx)("span",{className:"hb-chart-big",children:A(x.to,d)}),(0,Ce.jsx)("span",{className:"hb-chart-at",children:e.x[f]})]}),(0,Ce.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ce.jsxs)("svg",{ref:n,width:"100%",height:u.H,viewBox:`0 0 ${u.W} ${u.H}`,className:"hb-chart-svg",role:"img","aria-label":BM(e,u),...fa(u.bars.length,r,w,!1,()=>g(r)),onPointerDown:k=>{c.current={x:k.clientX,y:k.clientY},v(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&v(k),onPointerLeave:()=>w(null),onClick:k=>{let N=c.current;if(N&&Math.abs(k.clientX-N.x)+Math.abs(k.clientY-N.y)<8){let B=b(k)??null;B!==null&&(o(B),g(B))}},children:[(0,Ce.jsx)(MM,{spec:e,layout:u}),(0,Ce.jsx)("g",{"aria-hidden":"true",children:u.bars.map((k,N)=>{let B=N?u.bars[N-1]:null;if(!k||!B)return null;let O=u.yAt(B.to);return(0,Ce.jsx)("line",{x1:u.xAt(N-1)+u.bar/2,x2:u.xAt(N)-u.bar/2,y1:O,y2:O,className:"hb-waterfall-link"},N)})}),u.bars.map((k,N)=>k===null?null:(0,Ce.jsx)("path",{d:Sc(u.xAt(N)-u.bar/2,u.bar,u.yAt(k.from),u.yAt(k.to)),fill:EM(k),opacity:r===null||r===N?1:.55,className:"hb-chart-bar",children:(0,Ce.jsx)("title",{children:RM(k,String(e.x[N]),d)})},N)),u.valueLabels&&u.bars.map((k,N)=>k===null?null:(0,Ce.jsx)("text",{x:u.xAt(N),y:k.to>=k.from?u.yAt(k.to)-6:u.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:lp(k,d)},N)),(0,Ce.jsx)("g",{"aria-hidden":"true",children:u.labels.map((k,N)=>(0,Ce.jsx)("text",{x:u.xAt(N),y:u.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},N))})]}),(0,Ce.jsx)(ga,{tip:p})]}),e.source&&(0,Ce.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ce.jsx)(ma,{detail:i.detail,onClose:y})]})}function EM(e){return e.total?oe(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function MM({spec:e,layout:t}){return(0,Ce.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Ce.jsxs)("g",{children:[(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ce.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:A(n,e.unit)})]},n)),(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function RM(e,t,n){if(e.total)return`${t}, total ${A(e.to,n)}`;let a=e.to-e.from;return`${t}, ${a<0?"minus":"plus"} ${A(Math.abs(a),n)}, balance ${A(e.to,n)}`}function BM(e,t){let n=t.bars.filter(o=>o!==null),a=e.title??"Waterfall";if(!n.length)return`${a}: no point with a value`;let r=e.series[0]?.unit??e.unit;return`${a}: ${n.length} of ${e.x.length} bars, balance ${A(n[n.length-1].to,r)}`}var X=S(T(),1),OM=60;function Fl({spec:e,pointInfo:t}){return(0,X.jsx)(Tc.Provider,{value:t,children:(0,X.jsx)(zM,{spec:e})})}function zM({spec:e}){return e.type==="gauge"?(0,X.jsx)(gS,{spec:e}):e.type==="bullet"?(0,X.jsx)(xS,{spec:e}):e.type==="funnel"?(0,X.jsx)(yS,{spec:e}):e.type==="pareto"?(0,X.jsx)(vS,{spec:e}):e.type==="radar"?(0,X.jsx)(wS,{spec:e}):e.type==="control"?(0,X.jsx)(kS,{spec:e}):e.type==="bubble"?(0,X.jsx)(SS,{spec:e}):e.type==="box"?(0,X.jsx)(NS,{spec:e}):e.type==="treemap"?(0,X.jsx)(TS,{spec:e}):e.type==="pie"||e.type==="donut"?(0,X.jsx)(CS,{spec:e}):e.type==="scatter"?(0,X.jsx)(MS,{spec:e}):e.type==="waterfall"?(0,X.jsx)(RS,{spec:e}):yi(e)==="hbar"?(0,X.jsx)(lS,{spec:e}):(0,X.jsx)(_M,{spec:e})}function _M({spec:e}){let t=(0,nn.useRef)(null),n=(0,nn.useRef)(null),a=en(t),[r,o]=(0,nn.useState)(null),[i,l]=(0,nn.useState)(null),s=(0,nn.useRef)(null),c=(0,nn.useContext)(Et),u=(0,nn.useId)().replace(/[^a-zA-Z0-9]/g,""),p=e.x.length,d=e.type==="stacked"||e.type==="area",h=(0,nn.useMemo)(()=>d?y2(e.series,p):null,[e,p,d]),f=(0,nn.useMemo)(()=>Pd(e,h),[e,h]),x=(0,nn.useMemo)(()=>H2(e,a,f),[e,a,f]),v=(0,nn.useMemo)(()=>r===null?null:{...Rm(e,r,x),key:String(e.x[r])},[e,r,x]);function b(O){let E=m(O);E!==null&&o(E)}function m(O){let E=n.current?.getBoundingClientRect();if(!E||!E.width)return null;let $=(O.clientX-E.left)/E.width*x.W,H=0;for(let C=1;C<p;C++)Math.abs(x.xAt(C)-$)<Math.abs(x.xAt(H)-$)&&(H=C);return H}function g(O){let E=Rm(e,O,x);return{datum:E.title,x:String(e.x[O]),chartTitle:e.title,kind:ba[e.type],rows:E.rows,note:E.note,source:e.source}}let y=O=>O!==null&&!c&&l({at:O,detail:g(O)}),w=()=>{l(null),n.current?.focus()},k=O=>{(O!==null||!i)&&o(O)},N=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,B=e.type==="line"&&p>=OM;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figure",{className:`hb-card hb-chart${B?" hb-chart-wide":""}`,children:[(0,X.jsx)(LM,{spec:e,hover:r}),(0,X.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,X.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":Yl(e),...fa(p,r,k,!1,()=>y(r)),onPointerDown:O=>{s.current={x:O.clientX,y:O.clientY},b(O)},onPointerMove:O=>(O.buttons||O.pointerType==="mouse")&&b(O),onPointerLeave:()=>k(null),onClick:O=>{let E=s.current;if(E&&Math.abs(O.clientX-E.x)+Math.abs(O.clientY-E.y)<8){let $=m(O);$!==null&&(o($),y($))}},children:[(0,X.jsx)(HM,{spec:e,layout:x}),(0,X.jsx)($M,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,X.jsx)(Lm,{spec:e,layout:x}),e.type==="line"&&(0,X.jsx)(W2,{spec:e,layout:x,gid:u,hover:r}),e.type==="bar"&&(0,X.jsx)(J2,{spec:e,layout:x,hover:r}),e.type==="stacked"&&h&&(0,X.jsx)(eS,{bands:h,layout:x,hover:r}),e.type==="area"&&h&&(0,X.jsx)(rS,{bands:h,layout:x}),e.type==="combo"&&(0,X.jsx)(tS,{spec:e,layout:x,hover:r}),e.type==="histogram"&&(0,X.jsx)(nS,{spec:e,layout:x,hover:r}),e.type==="range"&&(0,X.jsx)(aS,{spec:e,layout:x,hover:r}),(e.type==="area"||e.type==="combo")&&r!==null&&(0,X.jsx)(Hm,{layout:x,at:r})]}),(0,X.jsx)(ga,{tip:v})]}),N&&(0,X.jsx)(Ai,{series:e.series}),d&&e.series.length>1&&(0,X.jsx)(Ai,{series:e.series,at:r??BS(e),unit:e.unit}),e.caveat&&(0,X.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,X.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,X.jsx)(ma,{detail:i.detail,onClose:w})]})}function BS(e){let{last:t}=ki(e.series[0].data);return t<0?e.x.length-1:t}function DM(e){return e.type!=="histogram"?BS(e):Math.max(km(e.series[0].data).tallest,0)}function LM({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",a=e.type==="line"?xm(e.series[0].data):null,r=t??DM(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[r]??null:null,c=l?km(o.data):null,u=l?o.data[r]??null:s?s.now??kc(s.low,s.high,i):n?v2(e.series,r):o.data[r]??null,p=n?[]:e.series.slice(1),d=e.figure!==!1,h=[t!==null||l||s?String(e.x[r]):"",c?`${c.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?kc(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,X.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),a!==null&&d&&(0,X.jsxs)("span",{className:`hb-chip ${a>=0?"hb-chip-good":"hb-chip-warn"}`,children:[a>=0?"\u25B2":"\u25BC"," ",Math.abs(a).toFixed(1),"%"]})]}),d&&(0,X.jsxs)("div",{className:"hb-chart-figure",children:[(0,X.jsx)("span",{className:"hb-chart-big",children:u===null?"\u2013":typeof u=="string"?u:A(u,i)}),(0,X.jsxs)("span",{className:"hb-chart-at",children:[h,p.map((f,x)=>{let v=f.data[r]??null;return v===null?null:(0,X.jsxs)("span",{className:"hb-chart-other",children:[f.name?`${f.name} `:"",A(v,f.unit??e.unit)]},x)})]})]})]})}function HM({spec:e,layout:t}){let n=e.x.length-1,a=r=>t.slotted?"middle":r===0&&n>0?"start":r===n&&n>0?"end":"middle";return(0,X.jsx)("g",{children:t.xLabels.map(r=>(0,X.jsx)("text",{x:t.xAt(r),y:t.base+19,textAnchor:a(r),className:"hb-chart-axis",children:String(e.x[r])},r))})}function $M({spec:e,layout:t}){return(0,X.jsxs)("g",{children:[e.yLabel&&(0,X.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,X.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var et=S(T(),1);function OS({title:e,inputs:t,outputs:n,chart:a}){let[r,o]=ha({door:"identity",initial:()=>Object.fromEntries(t.map(c=>[c.id,c.value])),revive:c=>{if(!c||typeof c!="object"||Array.isArray(c))return null;let u=new Set(t.map(d=>d.id)),p={};for(let[d,h]of Object.entries(c))u.has(d)&&typeof h=="number"&&isFinite(h)&&(p[d]=h);return p},stored:c=>c}),i=(0,Im.useMemo)(()=>new Map(t.map(c=>[c.id,r[c.id]??c.value])),[t,r]),l=(c,u)=>o({...r,[c]:u}),s=(0,Im.useMemo)(()=>a?B2(a,i):null,[a,i]);return(0,et.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,et.jsx)("div",{className:"hb-card-title",children:(0,et.jsx)(F,{text:e})}),t.map(c=>(0,et.jsx)(jm,{input:c,value:i.get(c.id)??c.value,onMove:u=>l(c.id,u)},c.id)),n.length>0&&(0,et.jsx)("div",{className:"hb-calc-results",children:n.map((c,u)=>(0,et.jsx)(UM,{output:c,values:i},u))}),s&&(0,et.jsx)(Fl,{spec:s})]})}function jm({input:e,value:t,onMove:n}){return(0,et.jsxs)("label",{className:"hb-calc-slider",children:[(0,et.jsxs)("span",{className:"hb-calc-head",children:[(0,et.jsx)("span",{className:"hb-calc-label",children:(0,et.jsx)(F,{text:e.label})}),(0,et.jsx)("span",{className:"hb-calc-value",children:Ua(t,e.unit)})]}),(0,et.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:a=>n(Number(a.target.value))}),(0,et.jsxs)("span",{className:"hb-calc-ends",children:[(0,et.jsx)("span",{children:Ua(e.min,e.unit)}),(0,et.jsx)("span",{children:Ua(e.max,e.unit)})]})]})}function UM({output:e,values:t}){let n=vi(e.formula,t);return(0,et.jsxs)("div",{className:"hb-calc-result",children:[(0,et.jsx)("div",{className:"hb-calc-result-label",children:(0,et.jsx)(F,{text:e.label})}),(0,et.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":Ua(n,e.unit)})]})}var IM=6,jM=6,GM=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function zS(e,t){let n=[];if((te([e.inputs,e.sliders])??[]).forEach((u,p)=>{let d=t.at("inputs").at(p),h=Gm(u,d);if(h){if(n.some(f=>f.id===h.id)){d.drop(`input id "${h.id}" is used twice`);return}n.push(h)}}),!n.length)return t.drop("calculator has no usable input");let r=U(n,IM,t,"inputs"),o=r.map(u=>u.id),i=[];(te([e.outputs,e.results])??[]).forEach((u,p)=>{let d=YM(u,o,t.at("outputs").at(p));d&&i.push(d)});let s=M([e.title],80),c=e.chart===void 0?void 0:R2(e.chart,o,t.at("chart"));return _({type:"calculator",title:s,inputs:r,outputs:U(i,jM,t,"outputs"),chart:c})}function Gm(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=M([e.id,e.name,e.key],24);if(!n||!GM.test(n)||Oo(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let a=M([e.label,e.title],40)??n,r=L(e.value)??L(e.default),o=L(e.min)??0,i=L(e.max)??qM(r);if(i<=o)return t.drop("input's max must be above its min");let l=XM(L(e.step))??Ym((i-o)/100),s=Math.min(i,Math.max(o,r??o));return _({id:n,label:a,min:o,max:i,step:l,value:s,unit:M([e.unit],12)})}function YM(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let a=M([e.label,e.title,e.name],40),r=M([e.formula,e.expr,e.value],300);if(!a||!r)return n.drop("output needs a label and a formula");try{let o=ur(dr(r)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return _({label:a,formula:r,unit:M([e.unit],12)})}function qM(e){return e!==null&&e>0?e*2:100}function XM(e){return e!==null&&e>0?e:null}function Ym(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var Zm=S(I(),1);var Jn=S(I(),1),Zl=S(T(),1),_S=(0,Jn.createContext)(null);function Go({has:e,inline:t=!1,children:n}){let[a,r]=(0,Jn.useState)(null),o=(0,Jn.useCallback)((i,l)=>{r(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,Zl.jsxs)(_S.Provider,{value:t?null:o,children:[n,e&&!t&&(0,Zl.jsx)("div",{className:"hb-info-peeks",children:a&&(0,Zl.jsx)("div",{className:"hb-info-peek-at",children:a.peek},a.owner)})]})}function wa({peek:e}){let t=(0,Jn.useContext)(_S),n=(0,Jn.useId)();return(0,Jn.useLayoutEffect)(()=>{t?.(n,e)}),(0,Jn.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,Zl.jsx)("div",{className:"hb-info-peek-at",children:e})}var Sa=S(I(),1);var tt=S(I(),1),qm=S(T(),1),VM=560,Ei=(0,tt.createContext)(null),Xm=(0,tt.createContext)(0);function DS({boardRef:e,children:t}){let n=FM(e),a=n>=VM,[r,o]=(0,tt.useState)(null),i=(0,tt.useRef)(0),l=(0,tt.useCallback)(h=>{let f=++i.current;o(x=>x?.id===h.id?null:{...h,mode:a?"panel":"peek",opening:f})},[a]),s=(0,tt.useCallback)(()=>o(null),[]),c=(0,tt.useCallback)((h,f)=>{o(x=>x&&pp(x,h.id,h.anchor,f)&&!KM(x,h)?{...h,mode:x.mode,opening:x.opening}:x)},[]),u=(0,tt.useCallback)(h=>{o(f=>f&&f.id===h&&f.mode!=="peek"?{...f,mode:"peek"}:f)},[]);(0,tt.useLayoutEffect)(()=>{let h=a?"panel":"peek";o(f=>f&&f.mode!==h?{...f,mode:h}:f)},[a]);let[,p]=(0,tt.useReducer)(h=>h+1,0);(0,tt.useLayoutEffect)(()=>{o(h=>h&&!h.anchor.isConnected?null:h)});let d=(0,tt.useMemo)(()=>({wide:a,open:r,toggle:l,close:s,update:c,showPeek:u,recheck:p}),[a,r,l,s,c,u]);return(0,qm.jsx)(Ei.Provider,{value:d,children:(0,qm.jsx)(Xm.Provider,{value:n,children:t})})}function pp(e,t,n,a){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(a===void 0||a===e.anchor)}function KM(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function FM(e){let[t,n]=(0,tt.useState)(0);return(0,tt.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t}var Mi=S(T(),1);function Vm(e){return e==="Details"?e:`Details: ${e}`}function LS({title:e,expanded:t,onToggle:n,ref:a}){let r=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,Mi.jsx)("button",{ref:a,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":Vm(e),onClick:r,onKeyDown:o,children:(0,Mi.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Mi.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Mi.jsx)("path",{d:"M12 11v5.5"}),(0,Mi.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var ka=S(I(),1);var Oc=S(I(),1);var Ga=S(I(),1);var Ri=S(I(),1);var ke=S(T(),1),ZM=4;function HS({block:e}){let t=jt(),[n,a]=(0,Ri.useState)(new Set),[r,o]=(0,Ri.useState)(null);if(!t)return(0,ke.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((c,u)=>({photo:c,i:u})).filter(({photo:c})=>!n.has(c.url));if(!i.length)return null;let l=c=>a(u=>new Set(u).add(c)),s=i.length>=ZM;return(0,ke.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,ke.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,ke.jsx)(Go,{has:i.some(({photo:c})=>c.info?.length),inline:s,children:(0,ke.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:c,i:u})=>(0,ke.jsx)(QM,{photo:c,grid:s,id:`images.${u}`,onOpen:()=>o(c),onFail:()=>l(c.url)},c.url))})}),r&&(0,ke.jsx)(Km,{photo:r,onClose:()=>o(null)})]})}function QM({photo:e,grid:t,id:n,onOpen:a,onFail:r}){let o=qe({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,Ri.useContext)(J),l=i?(0,ke.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:p=>p.stopPropagation(),children:(0,ke.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:r}),c=(0,ke.jsxs)(ke.Fragment,{children:[e.caption&&(0,ke.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,ke.jsx)("span",{className:"hb-photo-source",children:e.source})]}),u=t?(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:s}),(0,ke.jsxs)("div",{className:"hb-photo-text",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-label",onClick:a,children:c}),l]}),o.mark]}):(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,ke.jsx)("span",{className:"hb-photo-text",children:c})]}),l,o.mark]});return o.has?(0,ke.jsxs)(ke.Fragment,{children:[u,(0,ke.jsx)(wa,{peek:o.peek})]}):u}function Km({photo:e,onClose:t}){return(0,Ri.useEffect)(()=>{let n=Lo(),a=r=>{r.key!=="Escape"||!hr(n)||(r.stopImmediatePropagation(),t())};return window.addEventListener("keydown",a),()=>{window.removeEventListener("keydown",a),Ho(n)}},[t]),(0,ke.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,ke.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,ke.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var ja=S(T(),1);function $S({photos:e,compact:t}){let[n,a]=(0,Ga.useState)(new Set),[r,o]=(0,Ga.useState)(null),[i,l]=(0,Ga.useState)(!1),s=(0,Ga.useRef)(null),c=(0,Ga.useRef)(null),u=(0,Ga.useCallback)(()=>o(null),[]);(0,Ga.useLayoutEffect)(()=>{let y=c.current;c.current=null,y!==null&&s.current?.querySelectorAll(".hb-collage-tile")[y]?.focus()},[i]);let p=e.filter(y=>!n.has(y.url));if(!p.length)return null;let d=t?2:3,h=p.slice(0,d),f=p.length-h.length,x=y=>a(w=>new Set(w).add(y)),v=()=>{c.current=d-1,l(!0)},b=(y,w=0)=>(0,ja.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:v,"aria-label":`Show all ${p.length} photos`,"aria-expanded":!1}:{onClick:()=>o(y),"aria-label":y.caption??"Open photo"},children:[(0,ja.jsx)("img",{src:y.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(y.url)}),w>0?(0,ja.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(y.caption||y.source)&&(0,ja.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[y.caption&&(0,ja.jsx)("span",{className:"hb-collage-caption",children:y.caption}),y.source&&(0,ja.jsx)("span",{className:"hb-collage-source",children:y.source})]})]},y.url),m=i&&f>0,g=m?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${h.length}`];return t&&g.push("hb-collage-compact"),(0,ja.jsxs)("div",{ref:s,className:g.join(" "),children:[m?p.map(y=>b(y)):h.map((y,w)=>b(y,w===h.length-1?f:0)),m&&(0,ja.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{c.current=d-1,l(!1)},children:"Fewer photos"}),r&&(0,ja.jsx)(Km,{photo:r,onClose:u})]})}var Gr=S(T(),1);function US({title:e,meta:t,onClose:n,titleId:a,titleRef:r}){return(0,Gr.jsxs)("div",{className:"hb-info-head",children:[(0,Gr.jsxs)("div",{className:"hb-info-heading",children:[(0,Gr.jsx)("div",{className:"hb-info-title",id:a,ref:r,...r?{tabIndex:-1}:{},children:e}),t&&(0,Gr.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,Gr.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,Gr.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Gr.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var vt=S(T(),1);function hp({title:e,meta:t,info:n,compact:a,onClose:r,titleId:o,titleRef:i}){let l=(0,Oc.useContext)(zo),s=(0,Oc.useContext)(pr),{collage:c,captions:u,facts:p,factsAt:d,body:h,actions:f}=(0,Oc.useMemo)(()=>q2(n,s),[n,s]),x=l?l([...h,...f]):[],v=d??h.length;return(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsx)(US,{title:e,meta:t,onClose:r,titleId:o,titleRef:i}),(0,vt.jsx)("div",{className:a?"hb-info-body hb-info-compact":"hb-info-body",children:(0,vt.jsx)(ql,{children:(0,vt.jsxs)(up,{children:[c&&(0,vt.jsx)($S,{photos:c,compact:a}),u&&(0,vt.jsx)("p",{className:"hb-info-captions",children:u.join(" \xB7 ")}),x.slice(0,v),p&&(0,vt.jsx)(WM,{facts:p}),x.slice(v,h.length),f.length>0&&(0,vt.jsx)("div",{className:"hb-info-actions",children:x.slice(h.length)})]})})})]})}function WM({facts:e}){return(0,vt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],a)=>(0,vt.jsxs)("div",{className:"hb-info-fact",children:[(0,vt.jsx)("dt",{children:(0,vt.jsx)(F,{text:t})}),(0,vt.jsx)("dd",{children:(0,vt.jsx)(F,{text:n})})]},a))})}var zc=S(T(),1),IS=14;function jS({title:e,meta:t,info:n,onClose:a}){let r=(0,ka.useRef)(null),o=(0,ka.useContext)(Ei)?.open?.anchor,i=(0,ka.useRef)(o);i.current=o;let l=()=>{let c=r.current,u=i.current;if(!c||!u?.isConnected)return;let p=u.getBoundingClientRect(),d=c.getBoundingClientRect(),h=p.left+p.width/2-(d.left+c.clientLeft),f=IS,x=Math.max(d.width-IS,f);c.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(h,f),x))}px`)};(0,ka.useLayoutEffect)(l),(0,ka.useEffect)(()=>{window.addEventListener("scroll",l,!0),window.addEventListener("resize",l);let c=typeof ResizeObserver>"u"||!r.current?null:new ResizeObserver(l);return c?.observe(r.current),()=>{window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),c?.disconnect()}},[]);let s=(0,ka.useRef)(a);return s.current=a,(0,ka.useEffect)(()=>{let c=Lo(),u=p=>{if(p.key!=="Escape"||!hr(c))return;let d=document.activeElement;d&&d!==document.body&&!d.closest(".hb-blocks")||(p.stopImmediatePropagation(),s.current())};return window.addEventListener("keydown",u),()=>{window.removeEventListener("keydown",u),Ho(c)}},[]),(0,ka.useEffect)(()=>{let c=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.current?.scrollIntoView?.({block:"nearest",behavior:c?"auto":"smooth"})},[]),(0,zc.jsxs)("section",{ref:r,className:"hb-info-peek",role:"region","aria-label":Vm(e),children:[(0,zc.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,zc.jsx)(hp,{title:e,meta:t,info:n,compact:!0,onClose:a})]})}var Fm=S(T(),1),PM={has:!1,mark:null,peek:null,open:()=>{}};function qe({info:e,title:t,meta:n,id:a}){let r=(0,Sa.useContext)(Et),o=(0,Sa.useContext)(zo),i=(0,Sa.useContext)(sr),l=(0,Sa.useContext)(Ei),s=(0,Sa.useRef)(null),c=`${i??""}#${a}`,u=(0,Sa.useRef)(void 0);(0,Sa.useLayoutEffect)(()=>{let x=s.current,v=u.current;u.current=x,!(r||!l||!o||!l.open||!pp(l.open,c,x,v))&&(!e?.length||!x?l.close():l.update({id:c,info:e,title:t,...n?{meta:n}:{},anchor:x},v))});let p=(0,Sa.useRef)(l?.recheck);if(p.current=l?.recheck,(0,Sa.useLayoutEffect)(()=>()=>p.current?.(),[]),!e?.length||r||!l||!o)return PM;let d=!!l.open&&pp(l.open,c,s.current,u.current),h=()=>{let x=s.current;x&&l.toggle({id:c,info:e,title:t,...n?{meta:n}:{},anchor:x})},f=()=>{l.close(),s.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,Fm.jsx)(LS,{ref:s,title:t,expanded:d,onToggle:h}),peek:d&&l.open?.mode==="peek"?(0,Fm.jsx)(jS,{title:t,meta:n,info:e,onClose:f}):null,open:h}}var pe=S(T(),1),fp=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)},Qm=(e,t)=>e.toDateString()===t.toDateString();function JM(e,t){let n=fp(e);if(Qm(n,t))return"Today";let a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(Qm(n,a))return"Tomorrow";let r=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return r>0&&r<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function e8(e,t,n){if(!Qm(fp(t),n))return e[0];let a=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(r=>(r.end??r.start)>a)??e.at(-1)}function t8({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,a=qe({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return a.has?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:a.open,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),a.mark]}),(0,pe.jsx)(wa,{peek:a.peek})]}):(0,pe.jsxs)("li",{title:e.place,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function GS({date:e,title:t,events:n,week:a,ask:r}){let{fill:o}=(0,Zm.useContext)(ce),{chatActions:i}=(0,Zm.useContext)(J),l=new Date,s=fp(e),c=e8(n,e,l);return(0,pe.jsx)("div",{className:"hb-card hb-cal",children:(0,pe.jsxs)(Go,{has:n.some(u=>u.info?.length),children:[(0,pe.jsxs)("div",{className:"hb-cal-date",children:[(0,pe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,pe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,pe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,pe.jsxs)("div",{className:"hb-cal-mid",children:[(0,pe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,pe.jsx)("span",{className:"hb-cal-title",children:t}),c&&(0,pe.jsxs)("span",{className:"hb-cal-next",children:[(0,pe.jsx)("span",{className:"hb-cal-next-when",children:JM(e,l)}),(0,pe.jsx)("span",{className:"hb-cal-next-time",children:c.end?`${c.start}\u2013${c.end}`:c.start}),(0,pe.jsx)("span",{className:"hb-cal-next-title",children:c.title})]}),r&&(0,pe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(r):void 0,children:[(0,pe.jsx)(fe,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,pe.jsx)("ul",{className:"hb-cal-events",children:n.map((u,p)=>(0,pe.jsx)(t8,{event:u,id:`events.${p}`},p))}):(0,pe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),a.length>0&&(0,pe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:a.map(u=>{let p=fp(u.date),d=[u.date===e?"is-selected":"",u.count>0?"has-events":""].filter(Boolean).join(" ");return(0,pe.jsxs)("li",{className:d,"aria-label":`${p.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${u.count} events`,children:[(0,pe.jsx)("span",{children:p.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,pe.jsx)("b",{children:p.getDate()}),(0,pe.jsx)("i",{"aria-hidden":"true"})]},u.date)})})]})})}var YS=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),bp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function Wm(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var n8=6,a8=12,r8=60,_c=0;function qS(){return _c>0}function Pm(e,t){return typeof e=="string"&&YS.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function XS(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let a=[];_c++;try{e.forEach((r,o)=>{let i=t.at(o);r&&typeof r=="object"&&Pm(r.type,i)||a.push(...n(r,i,0))})}finally{_c--}for(let r of a)r.type==="section"&&(r.collapsed=!1);if(!a.length){t.drop("details have no block it can draw");return}return U(a,n8,t,"blocks")}function o8(e,t,n,a){if(e!=null){if(_c>0){t.drop("details inside details are left out");return}return XS(e,t,a)}}function Xe(e,t,n,a){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let r=o8(e.info,t.at("info"),n,a);if(!r)return{};let o=D(e.info_title,r8);return o?{info:r,infoTitle:o}:{info:r}}function VS(e,t,n,a,r){if(e==null)return;if(_c>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,c]of Object.entries(e)){let u=n.at(s);if(!o.has(s)){u.drop(`no such x label: ${s}`);continue}let p=XS(c,u,r);p&&i.push([s,p])}let l=U(i,a8,n,"labels");return l.length?Object.fromEntries(l):void 0}var i8=/^\d{4}-\d{2}-\d{2}$/;function KS(e){let t=M([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var FS=e=>{let t=M([e],40)?.slice(0,10);return t&&i8.test(t)?t:void 0};function ZS(e,t,n,a){let r=FS(e.date??e.day);if(!r)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(te([e.events,e.items])??[]).forEach((l,s)=>{let c=M([l?.title,l?.name],80),u=KS(l?.start??l?.time);if(!c||!u){t.at("events").at(s).drop("event needs a title and a start");return}o.push(_({title:c,start:u,end:KS(l?.end),place:M([l?.place,l?.location],60),...Xe(l,t.at("events").at(s),n,a)}))});let i=[];return(te([e.week])??[]).forEach(l=>{let s=FS(l?.date);s&&i.push({date:s,count:Math.max(0,L(l?.count)??0)})}),_({type:"calendar",date:r,title:M([e.title],60),events:U(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:U(i,7,t,"week"),ask:M([e.ask],120)})}function QS(e){return null}var l8=/^(\d{4})-(\d{2})-(\d{2})$/,s8=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,c8=160,u8=160,d8=600;function WS(e){if(typeof e!="string")return!1;let t=l8.exec(e)??s8.exec(e);if(!t)return!1;let[n,a,r,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,a-1,r,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===a-1&&l.getUTCDate()===r&&o<24&&i<60}function PS(e,t){let n=it([e.title,e.name,e.summary],c8);if(!n)return t.drop("calendar_add needs a title");let a=M([e.start,e.starts,e.date],40);if(!WS(a))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let r=M([e.end,e.ends],40);return r!==void 0&&!WS(r)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),r=void 0):r!==void 0&&p8(a,r)&&(t.at("end").drop("end is before start; left out"),r=void 0),_({type:"calendar_add",title:n,start:a,end:r,place:it([e.place,e.location],u8),note:it([e.note,e.description],d8)})}function p8(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var mp=S(I(),1);var Yr=S(T(),1);function h8(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",a=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+a).toLocaleUpperCase()}function JS({name:e,role:t,image:n,url:a}){let{remoteImages:r,openOutside:o}=(0,mp.useContext)(pr),[i,l]=(0,mp.useState)(!1);return(0,Yr.jsxs)("div",{className:"hb-person",children:[(0,Yr.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&r&&!i?(0,Yr.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):h8(e)}),(0,Yr.jsxs)("div",{className:"hb-person-words",children:[(0,Yr.jsx)("div",{className:"hb-person-name",children:a&&o?(0,Yr.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,Yr.jsx)("div",{className:"hb-person-role",children:t})]})]})}var f8=120,b8=160;function eN(e,t){let n=it([e.name],f8);return n?_({type:"person",name:n,role:M(Ld([e.role,e.subtitle]),b8),image:fc(e.image??e.photo,t,"image"),url:fc(e.url,t,"url")}):t.drop("person needs a name")}var tN=S(I(),1);var Sn=S(T(),1),gp=5;function m8(e){return`Rated ${Math.round(e*10)/10} of ${gp}`}function nN({text:e,source:t,author:n,rating:a,url:r}){let{openOutside:o}=(0,tN.useContext)(pr),i=r&&o?(0,Sn.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:t}):t;return(0,Sn.jsxs)("figure",{className:"hb-quote",children:[(0,Sn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,Sn.jsxs)("figcaption",{className:"hb-quote-by",children:[a!==void 0&&(0,Sn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":m8(a),children:[(0,Sn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${a/gp*100}%`},"aria-hidden":"true",children:"\u2605".repeat(gp)}),(0,Sn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(gp)})]}),(0,Sn.jsx)("span",{children:n?(0,Sn.jsxs)(Sn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,Sn.jsxs)(Sn.Fragment,{children:["\u2014 ",i]})})]})]})}var g8=600,x8=120,y8=120;function aN(e,t){let n=it(Ld([e.text,e.quote]),g8);if(!n)return t.drop("quote needs text");let a=it([e.source],x8);if(!a)return t.drop("quote needs a source: the site or person it came from");let r=L(e.rating)??void 0;return e.rating!=null&&(r===void 0||r<0||r>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),r=void 0),_({type:"quote",text:n,source:a,author:M([e.author],y8),rating:r,url:fc(e.url,t,"url")})}var mr=S(T(),1),v8={info:"info",tip:"spark",warn:"alert"};function rN({tone:e,title:t,text:n}){return(0,mr.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,mr.jsx)("span",{className:"hb-callout-icon",children:(0,mr.jsx)(fe,{name:v8[e],size:17,stroke:2.2})}),(0,mr.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,mr.jsx)("div",{className:"hb-callout-title",children:(0,mr.jsx)(F,{text:t})}),(0,mr.jsx)("div",{children:(0,mr.jsx)(F,{text:n})})]})]})}var Jm=S(I(),1);var oN=S(I(),1),R=S(T(),1),xp={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function iN(e){let t=xp[e]??xp.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function lN({kind:e,size:t=120}){let n=(0,oN.useId)().replace(/[^a-zA-Z0-9]/g,""),a=r=>`url(#${n}${r})`;return(0,R.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,R.jsxs)("defs",{children:[(0,R.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,R.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,R.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,R.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,R.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,R.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,R.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,R.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,R.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,R.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,R.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,R.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),w8(e,a)]})}function w8(e,t){switch(e){case"medical":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,R.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,R.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,R.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,R.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,R.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,R.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,R.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,R.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,R.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,R.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,R.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,R.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,R.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,R.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,R.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,R.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,R.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,R.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,R.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,R.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,R.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,R.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,R.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,R.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,R.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,R.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,R.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,R.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,R.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,R.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,R.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,R.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,R.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,R.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,a)=>(0,R.jsx)("path",{d:`M40 ${n} h${a===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,R.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,R.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,R.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,R.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,R.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,R.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,R.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,R.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,R.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,R.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,R.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,R.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(a=>(0,R.jsx)("rect",{x:34+a*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&a===2?"#f0636b":"#d8dceb"},`${n}${a}`)))]})}}var Qe=S(T(),1),k8=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)};function S8({item:e,compact:t,id:n}){let{fill:a}=(0,Jm.useContext)(ce),{chatActions:r}=(0,Jm.useContext)(J),o=qe({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=k8(e.date),l=(0,Qe.jsxs)("button",{type:"button",className:"hb-up-card",style:iN(e.kind),disabled:!r,onClick:r?()=>a(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,Qe.jsxs)("span",{className:"hb-up-top",children:[(0,Qe.jsxs)("span",{children:[(0,Qe.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,Qe.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,Qe.jsx)(fe,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,Qe.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,Qe.jsx)(lN,{kind:e.kind,size:t?36:56})]}),(0,Qe.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,Qe.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,Qe.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,Qe.jsx)(wa,{peek:o.peek})]}):l}function sN({title:e,items:t,compact:n}){return(0,Qe.jsxs)("div",{className:"hb-up",children:[e&&(0,Qe.jsx)("div",{className:"hb-up-heading",children:e}),(0,Qe.jsx)(Go,{has:t.some(a=>a.info?.length),inline:n,children:(0,Qe.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((a,r)=>(0,Qe.jsx)(S8,{item:a,compact:n,id:`items.${r}`},r))})})]})}var N8=["overdue","today","soon"],T8={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function A8(e){let t=M([e],30)?.toLowerCase()??"";return t in xp?t:T8[t]??"general"}function cN(e,t,n,a){let r=[];return(te([e.items,e.events])??[]).forEach((o,i)=>{let l=M([o?.date],40)?.slice(0,10),s=M([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let c=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,u=N8.includes(o?.state)?o.state:void 0;r.push(_({date:l,title:s,kind:A8(o?.kind),time:M([o?.time],20),amount:$r([o?.amount],20),source:c,ask:M([o?.ask],160),state:u,stateText:u?M([o?.stateText],40):void 0,...Xe(o,t.at("items").at(i),n,a)}))}),r.length?_({type:"upnext",title:M([e.title],60),items:U(r,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var Bi=S(T(),1),eg=e=>`${Math.round(e)}\xB0`;function uN({temp:e,place:t,condition:n,high:a,low:r}){let o=[a!==void 0?`High ${eg(a)}`:null,r!==void 0?`${eg(r)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,Bi.jsxs)("div",{className:"hb-card hb-weather",children:[(0,Bi.jsx)("span",{className:"hb-weather-temp",children:eg(e)}),(0,Bi.jsxs)("span",{className:"hb-weather-text",children:[(0,Bi.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,Bi.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function dN(e,t){let n=L(e.temp),a=M([e.place,e.city],80);return n===null||!a?(t.drop("weather needs a temp and a place"),null):_({type:"weather",temp:n,place:a,condition:M([e.condition,e.sky],40),high:L(e.high)??void 0,low:L(e.low)??void 0})}var Na=S(I(),1);var Ot=S(T(),1);function C8(e){return typeof e.value=="number"&&!e.unit&&Number.isInteger(e.value)&&e.value>=1800&&e.value<=2100}var E8=/^[$₹€£¥]$/;function pN(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(C8(e))return String(e.value);let n=!t&&Math.abs(e.value)>=wc;if(n&&e.unit&&E8.test(e.unit))return A(e.value,e.unit);let a=Ro(e.value,e.unit);if(a!==null)return a;let r=n?A(e.value):Gt(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${r}${e.unit}`:e.unit?`${r} ${e.unit}`:r}function Ql({item:e,trendColour:t,mark:n,onTap:a}){let r=pN(e),o=pN(e,{full:!0}),i=Ud(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,c=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":""].filter(Boolean).join(" ");return(0,Ot.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:a,children:[(0,Ot.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Ot.jsx)("div",{className:c,title:o!==r?o:void 0,children:r}),i&&(0,Ot.jsx)("div",{className:R8(e),children:i}),e.trend&&(0,Ot.jsx)(B8,{values:e.trend,colour:t}),n]})}function M8({item:e,trendColour:t,id:n}){let a=qe({info:e.info,title:e.infoTitle??e.label,id:n});return a.has?(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)(Ql,{item:e,trendColour:t,mark:a.mark,onTap:a.open}),(0,Ot.jsx)(wa,{peek:a.peek})]}):(0,Ot.jsx)(Ql,{item:e,trendColour:t})}function bN({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Ot.jsx)(Go,{has:e.some(n=>n.info?.length),children:(0,Ot.jsx)("div",{className:"hb-kpis",children:e.map((n,a)=>(0,Ot.jsx)(M8,{item:n,trendColour:t?oe(a):void 0,id:`items.${a}`},a))})})}function R8(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var mN=120,tg=28,hN=2;function B8({values:e,colour:t}){return(0,Ot.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${mN} ${tg}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Ot.jsx)("path",{d:O8(e),style:t?{stroke:t}:void 0})})}function O8(e){let t=e.filter(c=>c!==null);if(!t.length)return"";let n=Math.min(...t),a=Math.max(...t),r=tg-2*hN,o=c=>a===n?tg/2:hN+(1-(c-n)/(a-n))*r,i=c=>c/(e.length-1)*mN,l="",s=!1;return e.forEach((c,u)=>{if(c===null){s=!1;return}l+=`${s?"L":"M"}${fN(i(u))} ${fN(o(c))}`,s=!0}),l}function fN(e){return Math.round(e*10)/10}var ng=S(I(),1);var Xt=S(T(),1);function z8({item:e,index:t}){let{externalResources:n}=(0,ng.useContext)(J),a=e.url&&n?(0,Xt.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,Xt.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,Xt.jsxs)("li",{className:"hb-source-row",children:[(0,Xt.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),a,e.kind&&(0,Xt.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,Xt.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,Xt.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Wl({text:e,url:t,title:n,items:a}){let{externalResources:r}=(0,ng.useContext)(J);return a?.length?(0,Xt.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,Xt.jsx)("div",{className:"hb-source-head",children:n}),(0,Xt.jsx)("ol",{className:"hb-source-rows",children:a.map((o,i)=>(0,Xt.jsx)(z8,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?r?(0,Xt.jsx)("div",{className:"hb-source",children:(0,Xt.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,Xt.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,Xt.jsx)("div",{className:"hb-source",children:e}):null}var LN=S(I(),1);var Dc=S(I(),1);var qr=S(T(),1),Oi=500;function _8(e){let t=Hr(e,Oi);if(!Intl.Segmenter)return t;let n=new Intl.Segmenter().segment(e).containing(t.length-1);return n?e.slice(0,n.index)+"\u2026":t}function Lc({text:e,location:t,href:n}){let a=(0,Dc.useId)(),[r,o]=(0,Dc.useState)(!1),[i,l]=(0,Dc.useState)(""),s=r?e:_8(e),c=r?"Collapse":"Expand";async function u(){l("");try{await navigator.clipboard.writeText(e),l("Copied")}catch{o(!0),l("Copy unavailable. Select and copy the text below.")}}return(0,qr.jsxs)("span",{className:"hb-long-cell",children:[(0,qr.jsxs)("span",{className:"hb-cell-tools",children:[(0,qr.jsx)("button",{type:"button","aria-expanded":r,"aria-controls":a,"aria-label":`${c} cell, ${t}`,onClick:()=>{o(!r),l("")},children:c}),(0,qr.jsx)("button",{type:"button","aria-label":`Copy cell, ${t}`,onClick:u,children:"Copy"}),(0,qr.jsx)("span",{role:"status",children:i})]}),(0,qr.jsx)("span",{id:a,className:"hb-cell-text",children:n?(0,qr.jsx)("a",{href:n,target:"_blank",rel:"noreferrer",children:s}):s})]})}var ht=S(I(),1);function zi(e){return!e||e==="\u2013"}function Xr(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let a=Number(n[2]);return n[1]==="-"?-a:a}function gN(e,t){let n=e.map((r,o)=>o);if(!t)return n;let a=t.direction==="up"?1:-1;return n.sort((r,o)=>{let i=e[r][t.column]??"",l=e[o][t.column]??"";return zi(i)||zi(l)?D8(i,l):a*L8(i,l)})}function D8(e,t){let n=zi(e),a=zi(t);return n&&a?0:n?1:-1}function L8(e,t){let n=Xr(e),a=Xr(t);return n!==null&&a!==null?n-a:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function xN(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function yp(e,t){let n=e.map(a=>a[t]??"").filter(a=>!zi(a));return n.length>0&&n.every(a=>Xr(a)!==null)}function vp(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function ea(e,t){return e?e.value===void 0?e.text:["number","currency","percent","bar"].includes(t.kind)?ag(e.value,t):e.text:"\u2013"}function ag(e,t){let n=t.unit??(t.kind==="percent"?"%":""),a=Math.abs(e),r=a&&a<1e-12?String(a):n.startsWith("\u20B9")?mc(a,12):Gt(a,{digits:12}),o=e<0?"-":"";return/^[$₹€£¥]/.test(n)?o+n[0]+r+(n.slice(1)==="Cr"?" Cr":n.slice(1)):o+r+(n&&n!=="%"?` ${n}`:n)}function yN(e,t){if(!yp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!zi(o)),a=n.every(o=>o.endsWith("%")),r=n.every(o=>/^[-+−]/.test(o)||Xr(o)===0);return a||r}function vN(e){let t=Xr(e);return t===null||t===0?null:t>0?"up":"down"}function wN(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var H8=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function kN(e){let t=H8.exec(e.trim());if(!t)return null;let[,n,a,r,o=""]=t;if(!a&&!r.includes(","))return null;let i=Number(r.replace(/,/g,"")+o);if(i<wc)return null;let l=n==="-"||n==="\u2212"?-i:i,s=a||void 0,c=n==="+"?"+":"";return{short:c+A(l,s),full:c+A(l,s,{full:!0})}}function $8(e,t){let n=[];for(let a of t){let r=e.cells[a.id];r&&(n.push(r.text,ea(r,a)),r.qualification&&n.push(r.qualification),r.value!==void 0&&n.push(String(r.value)))}for(let a of e.sources)n.push(a.label);return n.filter(Boolean).join(" ")}function SN(e,t,n){let a=n.trim().toLowerCase();return a?$8(e,t).toLowerCase().includes(a):!0}function gr(e,t){return JSON.stringify([t.map(n=>{let a=e.cells[n.id];return a?[n.id,a.text,a.value??null,a.url??null,a.qualification??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function NN(e,t,n){if(!n.length)return n;let a=new Set(e.map(r=>gr(r,t)));return n.filter(r=>a.has(r))}function rg(e,t,n){let a=new Set(n);return e.filter(r=>a.has(gr(r,t)))}function U8(e,t){let n=e.sources.map(o=>o.label).join(", "),a=t.some(o=>o.kind==="sources"),r=t.map(o=>o.kind==="sources"?n||ea(void 0,o):ea(e.cells[o.id],o));return!a&&n&&r.push(`[${n}]`),r.join(" | ")}function TN(e,t,n,a){let r=rg(n,t,a);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...r.map(o=>U8(o,t))].join(`
`)}var I8=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function xr(e,t){return e>>>t|e<<32-t}function j8(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let a=new DataView(n.buffer),r=t.length*8;a.setUint32(n.length-8,Math.floor(r/4294967296)),a.setUint32(n.length-4,r>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let v=0;v<16;v++)i[v]=a.getUint32(l+v*4);for(let v=16;v<64;v++){let b=i[v-15],m=i[v-2],g=xr(b,7)^xr(b,18)^b>>>3,y=xr(m,17)^xr(m,19)^m>>>10;i[v]=i[v-16]+g+i[v-7]+y>>>0}let s=o[0],c=o[1],u=o[2],p=o[3],d=o[4],h=o[5],f=o[6],x=o[7];for(let v=0;v<64;v++){let b=xr(d,6)^xr(d,11)^xr(d,25),m=d&h^~d&f,g=x+b+m+I8[v]+i[v]>>>0,y=xr(s,2)^xr(s,13)^xr(s,22),w=s&c^s&u^c&u,k=y+w>>>0;x=f,f=h,h=d,d=p+g>>>0,p=u,u=c,c=s,s=g+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+c>>>0,o[2]=o[2]+u>>>0,o[3]=o[3]+p>>>0,o[4]=o[4]+d>>>0,o[5]=o[5]+h>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function AN(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(a=>{let r=n.cells[a.id];return r?[r.text,r.value??null,r.url??null,r.tone??null,...r.qualification?[r.qualification]:[]]:null}),n.sources.map(a=>[a.label,a.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${j8(JSON.stringify(t))}`}function CN(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),a=[];return e.rows.forEach((r,o)=>{n.has(gr(r,e.columns))&&a.push(o)}),a.length===0?null:{kind:"sentRows",version:1,table:AN(e),rows:a}}function EN(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==AN(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let a=[],r=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=r)return null;a.push(l),r=l}let o=new Set(a.map(l=>gr(t.rows[l],t.columns))),i=new Set(a);for(let l=0;l<t.rows.length;l++)if(o.has(gr(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:a}}var Jl=S(I(),1);var Pl=S(I(),1);var G8=new WeakMap;function MN(e,t,n="test"){G8.set(e,{state:t,origin:n})}var og=S(T(),1);function Y8(e,t){return`s:${((0,Pl.isValidElement)(e)?e.key:null)??t}`}function q8({child:e}){let t=(0,Pl.useRef)(null);return(0,Pl.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let a=()=>MN(n,n.firstElementChild?"ready":"skipped","renderer");a();let r=new MutationObserver(a);return r.observe(n,{childList:!0}),()=>r.disconnect()},[]),(0,og.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Vr(e){return(Array.isArray(e)?e:[e]).map((n,a)=>(0,og.jsx)(q8,{child:n},Y8(n,a)))}var pt=S(T(),1);function ig(e,t){return`c:${((0,Jl.isValidElement)(e)?e.key:null)??t}`}var X8=["badge","button","link"];function RN({kinds:e,children:t}){return(0,pt.jsx)("div",{className:"hb-row",children:t.map((n,a)=>(0,pt.jsx)("div",{className:X8.includes(e[a])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},ig(n,a)))})}function BN({children:e}){return(0,pt.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,pt.jsx)("div",{className:"hb-grid-cell",children:t},ig(t,n)))})}function ON({children:e}){return(0,pt.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,pt.jsx)("div",{className:"hb-column",children:t},ig(t,n)))})}var lg=(0,Jl.createContext)(!1);function zN({title:e,collapsed:t,children:n}){let[a,r]=(0,Jl.useState)(!t);return t?(0,pt.jsxs)("div",{className:"hb-card hb-section",children:[(0,pt.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>r(!a),"aria-expanded":a,children:[(0,pt.jsx)("span",{className:"hb-card-title",children:(0,pt.jsx)(F,{text:e??""})}),(0,pt.jsx)("svg",{className:a?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,pt.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),a&&(0,pt.jsx)("div",{className:"hb-section-body hb-appear",children:(0,pt.jsx)(lg.Provider,{value:!0,children:Vr(n)})})]}):(0,pt.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,pt.jsx)("div",{className:"hb-card-title",children:(0,pt.jsx)(F,{text:e})}),(0,pt.jsx)("div",{className:"hb-section-body",children:Vr(n)})]})}var G=S(T(),1),wp=10;function V8(e){let t=e.map(r=>{let[o,i]=String(r).split("e"),l=(o.split(".")[1]?.length??0)-Number(i??0);return{units:BigInt(o.replace(".","")),scale:l}}),n=Math.max(...t.map(r=>r.scale));return+`${t.reduce((r,o)=>r+o.units*10n**BigInt(n-o.scale),0n)}e${-n}`}function K8(e,t,n,a){let r=[],o=new Map;for(let p of e){let d=p.cells[t.id];if(d?.value!==void 0)r.push(d.value);else{let h=d?.gap??"missing";o.set(h,(o.get(h)??0)+1)}}let i=r.length,l=!i||o.has("conflict"),s={sum:"Total",avg:"Average",min:"Minimum",max:"Maximum",count:"Count"}[n.op],c=a?`Filter \u201C${a}\u201D`:"All rows";if(l||o.size){let p=[...o].map(([h,f])=>`${f} ${h}`).join(", ")||"no matches";c+=`; ${i} of ${e.length}, ${e.length-i} omitted (${p})`;let d=l?"Withheld":"Subtotal";s=n.op==="sum"?l?"Withheld \xB7 Sum":d:`${d} \xB7 ${s}`}else n.label!==t.label&&n.label!==s&&(s=`${n.label} \xB7 ${s}`);let u="";if(n.op==="count")u=`: ${i}`;else if(!l){let p=V8(r),d={sum:p,avg:p/i,min:Math.min(...r),max:Math.max(...r)}[n.op];u=`: ${ag(d,t)}`}return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("span",{className:"hb-table-aggregate-label",children:s}),u," (",c,")"]})}function F8(e){return e?"Send":"Select"}function _N(e){let{caption:t,columns:n,rows:a,filterable:r,page:o,aggregates:i,interactive:l,path:s}=e,c=(0,ht.useContext)(Si),u=(0,ht.useContext)(Ur),p=c!==null&&l&&typeof s=="string"&&s.length>0?s:null,d=(0,ht.useSyncExternalStore)(c?.subscribe??K2,()=>p!==null&&c!==null?c.getRecord(p):null,()=>null),h=p!==null?EN(d??u?.read(p),e):null,f=new Set(h?.rows??[]),[x,v]=(0,ht.useState)(""),[b,m]=(0,ht.useState)(o),g=(0,ht.useContext)(lg),[y,w]=(0,ht.useState)(g),[k,N]=(0,ht.useState)([]),[B,O]=(0,ht.useState)(null),E=(0,ht.useRef)(0),{send:$}=(0,ht.useContext)(ce),{chatActions:H}=(0,ht.useContext)(J),C=NN(a,n,k);C.length!==k.length&&N(C);let q=r||l,he=(0,ht.useMemo)(()=>q?a.filter(Me=>SN(Me,n,x)):a,[a,n,x,q]),xe=Math.max(1,Math.ceil(he.length/wp)),j=Math.min(b,xe),P=y?he:he.slice((j-1)*wp,j*wp),un=(0,ht.useMemo)(()=>{let Me=new Map,Zt=new Map;for(let vr of a){let Ra=gr(vr,n),qa=Me.get(Ra)??0;Me.set(Ra,qa+1),Zt.set(vr,`${Ra}#${qa}`)}return Zt},[a,n]),dn=rg(a,n,k),Ma=TN(t,n,a,k),ax=n.length+(l?1:0),rx=a.some(Me=>Me.info?.length);return(0,G.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[xe>1&&(0,G.jsx)("button",{className:"hb-table-scope",type:"button","aria-expanded":y,onClick:()=>w(!y),children:y?`Show ${wp} per page`:`Show all ${he.length}${x.trim()?" matching":""} rows`}),(0,G.jsx)("div",{className:"hb-table-x",children:(0,G.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,G.jsx)("caption",{className:"hb-table-caption",children:t}),(0,G.jsx)("thead",{children:(0,G.jsxs)("tr",{children:[l&&(0,G.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((Me,Zt)=>(0,G.jsx)("th",{scope:"col",className:DN(Me.align,rx&&Zt===0),children:Me.label},Me.id))]})}),(0,G.jsxs)("tbody",{children:[P.map(Me=>{let Zt=gr(Me,n),vr=n[0]?Hr(ea(Me.cells[n[0].id],n[0]),Oi):"";return(0,G.jsx)(Z8,{row:Me,rows:a,columns:n,id:`rows.${a.indexOf(Me)}`,first:vr,span:ax,sticky:rx,previouslySent:f.has(a.indexOf(Me)),pick:l?{checked:k.includes(Zt),onChange:()=>N(Ra=>Ra.includes(Zt)?Ra.filter(qa=>qa!==Zt):[...Ra,Zt]),label:`Select row ${vr||`#${a.indexOf(Me)+1}`}`}:null},un.get(Me)??gr(Me,n))}),!P.length&&(0,G.jsx)("tr",{children:(0,G.jsx)("td",{colSpan:ax,className:"hb-table-empty-cell",children:q&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,G.jsx)("tfoot",{children:(0,G.jsxs)("tr",{children:[l&&(0,G.jsx)("td",{className:"hb-pick"}),n.map(Me=>(0,G.jsx)("td",{children:i.filter(Zt=>Zt.column===Me.id).map((Zt,vr)=>(0,G.jsx)("div",{children:K8(he,Me,Zt,q?x.trim():"")},vr))},Me.id))]})})]})}),(q||!y&&xe>1)&&(0,G.jsxs)("div",{className:"hb-table-tools",children:[q&&(0,G.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:Me=>{v(Me.target.value),m(1)}}),l&&(0,G.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:H?dn.length?Ma:"Tick a row, then send it":"No chat here.","aria-label":dn.length?`Send ${dn.length} selected ${dn.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!H||!dn.length,onClick:async()=>{if(!H||!dn.length)return;let Me=p!==null?CN(e,k):null,Zt=c!==null&&p!==null&&Me!==null?c.begin(p,Me):null,vr=++E.current;O({text:Ma,where:"pending"});let Ra="unknown";try{let qa=await $(Ma,{force:!0});typeof qa=="string"&&Object.prototype.hasOwnProperty.call($a,qa)&&(Ra=qa)}catch{}c!==null&&Zt!==null&&c.finish(Zt,Ra,u!==null?(qa,NA)=>{u.edit(qa,NA)}:void 0),vr===E.current&&O({text:Ma,where:Ra})},children:[(0,G.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,G.jsx)("span",{className:"hb-pill-label",children:F8(dn.length)})]}),!y&&xe>1&&(0,G.jsxs)("div",{className:"hb-table-pages",children:[(0,G.jsx)("button",{type:"button",disabled:j===1,onClick:()=>m(Math.max(1,j-1)),"aria-label":"Previous page",children:"\u2039"}),(0,G.jsxs)("span",{children:["Page ",j," of ",xe]}),(0,G.jsx)("button",{type:"button",disabled:j===xe,onClick:()=>m(Math.min(xe,j+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,G.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:H?B&&B.text===Ma?B.where==="pending"?"Pending\u2026":$a[B.where]:"":"Sending unavailable in this view."})]})}function DN(e,t,n=!1){let a=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return a.length?a.join(" "):void 0}function Z8({row:e,rows:t,columns:n,id:a,first:r,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:c}=(0,ht.useContext)(J),u=t.indexOf(e)+1,p=qe({info:e.info,title:e.infoTitle??r,id:a}),d=h=>{h.target.closest("a, button, input, .hb-pick, .hb-long-cell")||p.open()};return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("tr",{className:p.has?"hb-table-row-open":void 0,onClick:p.has?d:void 0,children:[l&&(0,G.jsx)("td",{className:"hb-pick",children:(0,G.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((h,f)=>{let x=e.cells[h.id],v=x?.qualification??x?.text;return(0,G.jsxs)("td",{className:DN(h.align,i&&f===0,vp(x?.text??"",h.kind)),children:[h.kind==="sources"?(0,G.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((b,m)=>b.label.length>Oi?(0,G.jsx)(Lc,{text:b.label,href:c?b.url:void 0,location:`row ${u}, ${h.label}, source ${m+1}`},m):c&&b.url?(0,G.jsx)("a",{href:b.url,target:"_blank",rel:"noreferrer",children:b.label},m):(0,G.jsx)("span",{children:b.label},m)):(0,G.jsx)("span",{className:"hb-table-empty",children:ea(void 0,h)})}):v&&v.length>Oi?(0,G.jsxs)(G.Fragment,{children:[ea(x,h)!==v&&(0,G.jsx)("span",{children:ea(x,h)}),(0,G.jsx)(Lc,{text:v,location:`row ${u}, ${h.label}`,href:c&&h.kind==="link"?x.url:void 0})]}):h.kind==="bar"?(0,G.jsxs)("span",{className:"hb-table-bar",children:[(0,G.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(x?.value??0)/(h.max??Math.max(1,...t.map(b=>b.cells[h.id]?.value??0)))*100))}%`}}),(0,G.jsx)("span",{className:"hb-table-bar-value",children:ea(x,h)})]}):h.kind==="badge"?(0,G.jsx)("span",{className:`hb-chip hb-chip-${x?.tone??h.tone??"plain"}`,children:ea(x,h)}):h.kind==="link"&&c&&x?.url?(0,G.jsx)("a",{href:x.url,target:"_blank",rel:"noreferrer",children:ea(x,h)}):(0,G.jsx)("span",{children:ea(x,h)}),f===0&&s&&(0,G.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${r||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),f===0&&e.sources.length>0&&h.kind!=="sources"&&(0,G.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(b=>b.label).join(", ")}`,children:"\u2022"}),f===0&&p.mark]},h.id)})]}),p.peek&&(0,G.jsx)("tr",{className:"hb-info-peek-row",children:(0,G.jsx)("td",{colSpan:o,children:p.peek})})]})}var Le=S(T(),1),Q8=3;function kp(e){if("structured"in e&&e.structured)return(0,Le.jsx)(_N,{...e});let{columns:t,rows:n,highlight:a,caption:r}=e,[o,i]=(0,LN.useState)(null),l=gN(n,o),s=a&&"row"in a?a.row:-1,c=a&&"column"in a?a.column:-1,u=t.map((v,b)=>yp(n,b)),p=t.map((v,b)=>yN(n,b)),d=t.map((v,b)=>p[b]?P8(n,b):0),h=n.length>=Q8,f=t.every(v=>!v.trim()),x=(v,b,m="")=>[u[v]?"hb-num":"",v===0?"hb-first":"",v===c?"hb-best-col":"",vp(b)?"hb-wrap":"",m].filter(Boolean).join(" ");return(0,Le.jsxs)("div",{className:"hb-card hb-table-card",children:[r&&(0,Le.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,Le.jsx)(F,{text:r})}),(0,Le.jsx)("div",{className:"hb-table-scroll",children:(0,Le.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!f&&(0,Le.jsx)("thead",{children:(0,Le.jsx)("tr",{children:t.map((v,b)=>(0,Le.jsx)("th",{"aria-sort":eR(o,b),className:x(b,v,o?.column===b?"hb-sorted":""),children:(0,Le.jsxs)("button",{type:"button",onClick:()=>i(xN(o,b)),children:[(0,Le.jsx)("span",{children:v}),(0,Le.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:J8(o,b)}),b===c&&(0,Le.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},b))})}),(0,Le.jsxs)("tbody",{children:[!n.length&&(0,Le.jsx)("tr",{children:(0,Le.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(v=>(0,Le.jsx)("tr",{className:v===s?"hb-best":void 0,children:n[v].map((b,m)=>{let g=b.length>Oi,y=g?null:kN(b),w=p[m]?vN(b):null,k=p[m]&&h?Xr(b):null;return(0,Le.jsxs)("td",{className:x(m,b,w?`hb-${w}`:""),title:y?.full,children:[k!==null&&(0,Le.jsx)(W8,{value:k,largest:d[m]}),g?(0,Le.jsx)(Lc,{text:b,location:`row ${v+1}, ${t[m]||`column ${m+1}`}`},b):y?y.short:(0,Le.jsx)(F,{text:b}),m===0&&v===s&&(0,Le.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},m)})},v))]})]})})]})}function W8({value:e,largest:t}){let{left:n,width:a}=wN(e,t);return(0,Le.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,Le.jsx)("span",{className:"hb-mini-zero"}),(0,Le.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${a}%`}})]})}function P8(e,t){return Math.max(0,...e.map(n=>Math.abs(Xr(n[t])??0)))}function J8(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function eR(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var tR="divided by zero",UN="non-finite result",Sp="unknown reference",nR="unknown operator",Yo="wrong operand type",Hc={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},_j=Object.keys(Hc),aR=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,HN=new Set(["__proto__","prototype","constructor"]),rR=200,oR=6,nt=e=>({value:e,error:null}),an=e=>({value:null,error:e});function Np(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function es(e){return typeof e=="number"&&isFinite(e)}function Tp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,a]=t;return HN.has(n)||HN.has(a)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&aR.test(a)}function sg(e,t=[]){if(!Np(e))return t;if(typeof e.get=="string"){let a=e.get;return a.startsWith("computed.")&&t.push(a.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let a of n)sg(a,t);return t}function Ap(e,t=0){if(t>oR)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=rR?null:"string too long";if(!Np(e))return"not an expression";if("get"in e)return Tp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Hc,n))return"unknown operator";let a=e.args;if(!Array.isArray(a)||a.length!==Hc[n])return"wrong arity";for(let r of a){let o=Ap(r,t+1);if(o)return o}return null}function _i(e,t,n){if(e===null)return nt(null);if(typeof e=="boolean"||typeof e=="string")return nt(e);if(typeof e=="number")return isFinite(e)?nt(e):an(UN);if(!Np(e))return an(Yo);if("get"in e)return iR(e.get,t,n);let a=e.op;if(typeof a!="string"||!Object.hasOwn(Hc,a))return an(nR);let r=e.args,o=Hc[a];if(!Array.isArray(r)||r.length!==o)return an(Yo);let i=l=>_i(r[l],t,n);switch(a){case"add":case"sub":case"mul":case"div":return lR(a,i(0),i(1));case"eq":return sR(i(0),i(1));case"lt":case"lte":return cR(a,i(0),i(1));case"and":case"or":return uR(a,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?nt(null):typeof l.value!="boolean"?an(Yo):nt(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?nt(null):typeof l.value!="boolean"?an(Yo):i(l.value?1:2)}}}function iR(e,t,n){if(!Tp(e))return an(Sp);let[a,r]=e.split(".");if(a==="computed"&&n){let l=n(r);if(l)return l}let o=a==="data"?t.data:a==="state"?t.state:a==="computed"?t.computed:t.item;if(!Np(o)||!Object.hasOwn(o,r))return an(Sp);let i=o[r];return i===void 0?an(Sp):nt(i)}function lR(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return nt(null);if(!es(t.value)||!es(n.value))return an(Yo);if(e==="div"&&n.value===0)return an(tR);let a=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(a)?nt(a):an(UN)}function sR(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?nt(null):es(e.value)&&es(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?nt(e.value===t.value):$N(e.value)&&$N(t.value)?nt(!1):nt(null)}function cR(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return nt(null);let a=es(t.value)&&es(n.value),r=typeof t.value=="string"&&typeof n.value=="string";if(!a&&!r)return an(Yo);let o=t.value,i=n.value;return nt(e==="lt"?o<i:o<=i)}function uR(e,t,n){return t.error?t:t.value===null?nt(null):typeof t.value!="boolean"?an(Yo):e==="and"&&!t.value?nt(!1):e==="or"&&t.value?nt(!0):n.error?n:n.value===null?nt(null):typeof n.value!="boolean"?an(Yo):nt(e==="and"?t.value&&n.value:t.value||n.value)}function $N(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function IN(e,t){let n={},a={},r=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:a[i]};if(r.has(i))return an(Sp);r.add(i);let l=_i(e[i],{...t,computed:n},o);return r.delete(i),n[i]=l.value,a[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:a}}var dR=200;function Ep(e,t,n=0,a){let r=xc(e?.kind),o;if(r==="gauge")o=fR(e,t);else if(r==="box")o=bR(e,t);else if(r==="treemap")o=mR(e,t);else{let l=r==="scatter"||r==="waterfall";if(o=l?hR(e,r,t):pR(e),!o)return l?null:t.drop("chart needs x labels and at least one series");r==="bubble"&&gR(e,o),r==="bullet"&&jN(e,o)}if(!o)return null;let i=a?VS(e?.point_info,Zd(o),t.at("point_info"),n,a):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function Cp(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${rm(n,t-1).trimEnd()}\u2026`:n}function pR(e){let t=Array.isArray(e.series)?e.series:[],n=xc(e.kind),a=typeof e.unit=="string"?e.unit:void 0,r=n==="range",o=t;if(r&&Array.isArray(e.points)){let c=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(c.points)&&!Array.isArray(c.low)&&!Array.isArray(c.high)&&(o=[{...c,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(c=>c&&(Array.isArray(c.data)||r&&(Array.isArray(c.low)||Array.isArray(c.high)||Array.isArray(c.points)))).slice(0,Fd(n)).map((c,u)=>r?TR(c,i):vR(c,u,n,a));if(r&&!i.length&&l[0]?.span?.length){let c=o[0]?.points;i=l[0].span.map((u,p)=>{let d=Array.isArray(c)?c[p]:void 0,h=d&&typeof d=="object"?d.label??d.x:void 0;return h==null?`Point ${p+1}`:String(h)})}if(!i.length||!l.length||l.every(c=>c.data.every(u=>u===null)))return null;if(n==="pie"||n==="donut"){let c=x2(i,l[0].data);if(!c.x.length)return null;i=c.x,l=[{...l[0],data:c.data}]}let s=ts(e,n,i,l,a);return(n==="pie"||n==="donut")&&yR(s,e,i),s}function hR(e,t,n){let a=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=a[0]&&typeof a[0]=="object"?a[0]:{};Array.isArray(l.points)||(a=[{...l,points:e.points},...a.slice(1)])}if(!a.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let r=U(a,Fd(t),n,`${t} series`).map((l,s)=>t==="scatter"?wR(l,s,n):SR(l,n));if(t==="scatter")return yc(r).length?ts(e,t,[],r,e.unit):n.drop("scatter needs a point with a number on both scales");let o=r[0].points??[];if(Qd(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return ts(e,t,i,r,e.unit)}function fR(e,t){let n=Array.isArray(e.series)?e.series:[],a=n[0]&&typeof n[0]=="object"?n[0]:null,r=a&&Array.isArray(a.data)?a.data:null,o=r?r.map(l=>L(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=ts(e,"gauge",[],[{data:[o]}],e.unit);return jN(e,i),i}function bR(e,t){let n=Array.isArray(e.series)?e.series:[],a=Array.isArray(e.x)?e.x.map(String):[],r=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>L(l)).filter(l=>l!==null),label:a[i]})).filter(o=>o.data.length).slice(0,Fd("box"));return r.length?ts(e,"box",r.map((o,i)=>o.label??o.name??`Group ${i+1}`),r.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function mR(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let r=(Array.isArray(e.series)?e.series:[]).find(u=>u&&Array.isArray(u.data)),o=n.map((u,p)=>L(r?.data?.[p])),i=Array.isArray(e.change)?n.map((u,p)=>L(e.change[p])):null;i&&!i.some(u=>u!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(u=>u!==null&&u<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(u=>u!==null&&u>0))&&(o=i.map(u=>u===null?null:Math.abs(u)),s="move"),!o||!o.some(u=>u!==null&&u>0))return t.drop("a treemap needs a positive size or a change");let c=ts(e,"treemap",n,[{name:typeof r?.name=="string"?r.name:void 0,data:o}],e.unit);return i&&(c.change=i,c.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(c.sizeBy=s)),c}function gR(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((a,r)=>Cp(e.labels[r],40)??"");n.some(Boolean)&&(t.labels=n)}function jN(e,t){for(let n of["min","max","target"]){let a=L(e[n]);a!==null&&(t[n]=a)}if(Array.isArray(e.bands)){let n=e.bands.map(a=>L(a)).filter(a=>a!==null);n.length&&(t.bands=n)}}function ts(e,t,n,a,r){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:a,unit:typeof r=="string"?r:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=Cp(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=Cp(e.xLabel,40),s=Cp(e.yLabel,40),c=yi(o);if(l&&c!=="hbar"&&(o.xLabel=l),s&&c!=="hbar"&&(o.yLabel=s),c==="hbar"){let u=l??s;u&&(o.xLabel=u)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&xR(o),o}function xR(e){let t=e.series[0]?.data??[],n=e.x.map((a,r)=>r).sort((a,r)=>{let o=t[a]??null,i=t[r]??null;return o===null&&i===null?a-r:o===null?1:i===null?-1:i-o||a-r});e.x=n.map(a=>e.x[a]),e.series=e.series.map(a=>({...a,data:n.map(r=>a.data[r]??null)}))}function yR(e,t,n){let a=t.center;if(a&&typeof a=="object"){let i=typeof a.label=="string"?a.label.trim().slice(0,24):"",l=typeof a.value=="string"?a.value.trim().slice(0,12):typeof a.value=="number"&&isFinite(a.value)?String(a.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let r=t.x[t.highlight];if(typeof r>"u")return;let o=n.indexOf(String(r));o<0||(e.highlight=o)}function vR(e,t,n,a){let r=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let c=L(s);return c!==null&&n==="histogram"&&c<0?null:c}),i=typeof e.unit=="string"?e.unit:void 0,l=g2(n,t,i,e.axis,a);return{name:r,data:o,unit:i,right:l}}function wR(e,t,n){let a=Array.isArray(e?.points)?e.points:[],r=U(a,dR,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=kR(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function kR(e,t){let n=L(e?.x);return n===null?t.drop("a point needs a number on both scales"):_({x:n,y:L(e?.y),label:D(e?.label,40)})}function SR(e,t){let a=(Array.isArray(e?.points)?e.points:[]).flatMap((r,o)=>{let i=NR(r,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function NR(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):_({label:D(e.label,40),value:L(e.value),total:e.total===!0?!0:void 0})}function TR(e,t){let n=Array.isArray(e.points)?e.points:null,a=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),r=a?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:r},(d,h)=>{let f=a&&n[h]&&typeof n[h]=="object"?n[h]:null,x=L(a?f?.low:o[h]),v=L(a?f?.high:i[h]),b=L(a?f?.now:l[h]);return x===null||v===null?{low:null,high:null,now:b}:x<=v?{low:x,high:v,now:b}:{low:v,high:x,now:b}}),c=s.map(d=>d.low!==null&&d.high!==null?(d.low+d.high)/2:d.now),u=typeof e.name=="string"?e.name:void 0,p=typeof e.unit=="string"?e.unit:void 0;return{name:u,data:c,unit:p,right:!1,span:s}}var AR=2,CR=60,ER=1e15;function GN(e){let t=L(e.value);t===null&&(t=D(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,a="previous"in e,r=MR(e.change_unit,n,a),o=a?RR(e.previous,t,r):L(e.change);o!==null&&Math.abs(o)>=ER&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:r};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=BR(e.trend);return l&&(i.trend=l),i}function MR(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function RR(e,t,n){let a=L(e);if(a===null||typeof t!="number")return null;let r=t-a;return n==="pt"?r:a===0?null:r/Math.abs(a)*100}function BR(e){if(!Array.isArray(e))return;let t=e.slice(-CR).map(a=>L(a));return t.filter(a=>a!==null).length>=AR?t:void 0}function YN(e,t,n,a){if(!Array.isArray(e.items))return t.drop("kpis needs items");let r=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}r.push({...GN(o),...Xe(o,t.at("items").at(i),n,a)})}),r.length?{type:"kpis",items:U(r,4,t,"items")}:t.drop("kpis has no item with a label")}function Mp(e,t){let n=M([e.label,e.title],40);return n?{type:"stat",...GN({...e,label:n})}:t.drop("stat needs a label")}var OR=["web","file","tool","derived"],qN=32,zR=/^(\d{4}-\d{2}-\d{2})/;function qo(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function _R(e){let t=qo(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function DR(e,t){let n=qo(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let a=OR.find(s=>s===e?.kind),r=zR.exec(qo(e?.accessed,32)??"")?.[1],o={label:n},i=_R(e?.url),l=qo(e?.note,160);return i&&(o.url=i),a&&(o.kind=a),r&&(o.accessed=r),l&&(o.note=l),o}function Rp(e,t){let n=qo(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((c,u)=>DR(c,t.at("items").at(u))).filter(c=>c!==null).slice(0,qN);if(e.items.length>qN&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let a=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&qo(l.name??l.title??l.label,80)&&a.push(l);let r=qo(e.text,500)??"";if(r||(r=a.map(l=>qo(l.name??l.title??l.label,80)).join(" \xB7 ")),!r)return t.drop("source needs text");let i=[e.url,...a.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:r,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var ug=8,dg=30;function ns(...e){return e.find(t=>typeof t=="string"&&!!t.trim())}var LR=["text","number","currency","percent","date","badge","link","bar","sources"],HR=["sum","avg","min","max","count"],KN=["accent","good","warn","neutral"];function Vt(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function pg(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function FN(e){let t=pg(e,1/0);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function XN(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let a=Vt(n)?ns(n.label,n.name,n.title):ns(n);if(!a)continue;let r={label:a},o=FN(Vt(n)?n.url:void 0);o&&(r.url=o),t.push(r)}return t}function $R(e,t){let n=Array.isArray(e)?e.slice(0,ug):[],a=new Set,r=n.map((o,i)=>{if(!Vt(o))return{id:`c${i}`,label:pg(o,40)??`Column ${i+1}`,kind:"text"};let l=M([o.label,o.title,o.name,o.id],1/0)??`Column ${i+1}`,s=Op(o.id??o.key)||`c${i}`;a.has(s)&&(s=`${s}-${i}`),a.add(s);let c={id:s,label:l,kind:LR.find(f=>f===o.kind)??"text"},u=["left","right","center"].find(f=>f===o.align),p=KN.find(f=>f===o.tone),d=L(o.max),h=pg(o.unit,1/0);return u&&(c.align=u),p&&(c.tone=p),d!==null&&d>0&&(c.max=d),h&&(c.unit=h),c});return Array.isArray(e)&&e.length>ug&&t.drop("table keeps 8 columns"),r}function hg(e,t){if(Vt(e)){let a=L(e.value??e.number),o={text:ns(e.text,e.label,e.value,e.number)??""};a!==null&&(o.value=a);let i=FN(e.url??e.href);i&&(o.url=i);let l=KN.find(s=>s===e.tone);return l&&(o.tone=l),o.text||o.value!==void 0?o:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=ns(e);return n?{text:n}:null}function Op(e){return typeof e=="string"?e.trim().replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase():""}function UR(e){if(typeof e=="string"){let t=/^[ \t\r\n]*([+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]+)?)[ \t\r\n]*$/.exec(e);if(!t)return"unreadable";let n=t[1].replaceAll(",",""),[a,r]=n.split(".");if(Math.abs(Number(a))===Number.MAX_SAFE_INTEGER&&/[1-9]/.test(r??""))return"unreadable";e=Number(n)}return typeof e=="number"&&Math.abs(e)<=Number.MAX_SAFE_INTEGER?e:"unreadable"}function Bp(e){return{text:e,gap:e}}function IR(e,t){let n=new Set,a;for(let i of e){let l=Vt(i)?["value","number"].filter(s=>Object.hasOwn(i,s)).map(s=>i[s]):[];for(let s of l.length?l:[i])s!==null&&(n.add(UR(s)),a??=i)}if(n.size>1)return Bp("conflict");let[r]=n;if(r===void 0)return Bp(e.length?"null":"missing");if(r==="unreadable")return Bp(r);let o=hg(a,t);return{...o,text:o?.text||String(r),value:r}}function jR(e,t,n,a){let r=Object.create(null),o=Vt(e)?e.sources??e.sourceIds:void 0,i=XN(o),l=Vt(e)&&Object.hasOwn(e,"cells")?e.cells:{},s=[...Object.entries(Vt(l)?l:{}),...Object.entries(Vt(e)?e:{}).filter(([c])=>c!=="cells")].map(([c,u])=>({value:u,owners:t.filter((p,d)=>Op(c)===p.id||c===n[d])}));return t.forEach((c,u)=>{let p=s.filter(x=>x.owners.includes(c)),d=p.map(x=>x.value);if(Array.isArray(e)&&u<e.length&&d.push(e[u]),c.kind==="sources"){for(let x of d)Array.isArray(x)&&x===o||i.push(...XN(Array.isArray(x)?x:[x]));return}let h=d.find(x=>x!=null),f=["number","currency","percent","bar"].includes(c.kind);if(f||a.some(x=>x.column===c.id)){Vt(l)||d.push({});let x=p.some(b=>b.owners.length>1)?Bp("conflict"):IR(d,c);if(f&&x.gap){let b=Vt(h)?ns(h.text,h.label,h.value,h.number):ns(h);r[c.id]=b?{...x,qualification:b}:x;return}let v=!f&&x.gap?hg(h,c):null;r[c.id]=v?{...v,value:void 0,gap:x.gap}:x}else{let x=hg(h,c);x&&(r[c.id]=x)}}),{cells:r,sources:i}}function GR(e,t,n){if(!Array.isArray(e))return[];let a=[];return e.slice(0,4).forEach(r=>{let o=Op(Vt(r)?r.column:void 0),i=t.find(c=>c.id===o);if(!i){n.drop("aggregate points to an unknown column");return}let l=HR.find(c=>c===(Vt(r)?r.op:void 0));if(!l)return n.drop("unknown aggregate operation");let s=M([Vt(r)?r.label:void 0,i.label],40)??l;a.push({column:i.id,op:l,label:s})}),a}function YR(e,t,n,a,r){let o=Array.isArray(e.columns)&&e.columns.some(h=>Vt(h)&&["number","currency","percent","bar"].some(f=>h.kind===f));if(e.interactive===!0||o||e.aggregates?.length){let h=e.interactive===!0?"interactive":"numeric table",f=Array.isArray(e.columns)?e.columns.map(x=>Vt(x)&&Op(x.id)):[];if(!f.every(Boolean))return t.drop(`${h} needs a column object with an id for every column`);if(new Set(f).size!==f.length)return t.drop(`${h} needs a different id for every column`)}let i=$R(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=i.map((h,f)=>e.columns[f]?.label),s=Array.isArray(e.rows)?e.rows:[],c=i.some(h=>h.id==="info"),u=GR(e.aggregates,i,t.at("aggregates")),p=[];if(s.slice(0,dg).forEach((h,f)=>{let{cells:x,sources:v}=jR(h,i,l,u);if(Object.keys(x).length||v.length){let b=r&&!c&&Xe(h,t.at("rows").at(f),a,r);p.push({cells:x,sources:v,...b})}}),s.length>dg&&t.drop("table keeps 30 rows"),!p.length)return t.drop("table needs at least one row");let d=L(e.page);return _({type:"table",caption:n,structured:!0,columns:i,rows:p,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:d!==null&&d>=1&&d<=10?Math.floor(d):1,aggregates:u})}function zp(e,t,n=0,a){let r=M([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(Vt)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return YR(e,t,r,n,a);let i=te([e.rows,e.data])??[],l=cg(te([e.columns,e.headers,e.header])),s=i;if(!l.length){let d=i[0];Array.isArray(d)?(l=cg(d),s=i.slice(1)):d&&typeof d=="object"&&(l=cg(Object.keys(d)))}if(!l.length)return t.drop("table needs columns");l=U(l,ug,t.at("columns"),"columns");let c=[];s.forEach((d,h)=>{let f=qR(d,l,t.at("rows").at(h));f&&c.push(f)}),c.length||t.drop("table has no rows");let u=U(c,dg,t.at("rows"),"rows"),p=VR(e.highlight,l,u,t.at("highlight"));return _({type:"table",columns:l,rows:u,highlight:p,caption:r})}function cg(e){return e?e.map(t=>t&&typeof t=="object"?M([t.label,t.name,t.title],40)??"":lr(t,40)??""):[]}function qR(e,t,n){let a;if(Array.isArray(e))a=e;else if(e&&typeof e=="object")a=XR(e,t);else return n.drop("row is not a list of cells");if(a.length>t.length)return n.drop(`row has ${a.length} cells, table has ${t.length} columns`);let r=a.map(ZN);for(;r.length<t.length;)r.push("");return r}function XR(e,t){let n=new Map(Object.entries(e).map(([a,r])=>[a.toLowerCase(),r]));return t.map(a=>n.get(a.toLowerCase()))}function ZN(e){return e===null?"\u2013":e===!0?"Yes":e===!1?"No":typeof e=="string"?e:lr(e,1/0)??""}function VR(e,t,n,a){if(e==null)return;let r;if(L(e)!==null)r={row:e};else if(typeof e=="string")r=KR(e,t,n);else if(typeof e=="object"){L(e.row)!==null&&(r={row:e.row});let i=L(e.column)??L(e.col);!r&&i!==null&&(r={column:i})}if(!r){a.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in r?VN(r.row,n.length):VN(r.column,t.length))){a.drop("highlight is outside the table");return}return r}function KR(e,t,n){let a=ZN(e).toLowerCase(),r=a?n.findIndex(l=>l[0].toLowerCase()===a):-1;if(r>=0)return{row:r};let o=D(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function VN(e,t){return Number.isInteger(e)&&e>=0&&e<t}var QN=1,WN=16,PN=32,JN=200,eT=8,_p=100,tT=8,Dp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,mg=new Set(["__proto__","prototype","constructor"]),FR=new Set(["fetch","tool","tools","include"]),Xo=Symbol("invalid expression"),ZR=["xs","sm","md","lg"],QR=["muted","good","warn","bad","info"],WR=["number","slider","select","checkbox","text"],PR=["stat","bar","chart","table","source"];function rn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function gg(e){return typeof e=="string"&&Dp.test(e)?e:void 0}function JR(e){return ZR.includes(e)?e:void 0}function xg(e){return QR.includes(e)?e:void 0}function nT(e,t){if(!rn(e))return t.drop("widget must be an object");if(e.version!==QN)return t.drop("widget version must be 1");let n=gg(e.id);if(!n)return t.drop("widget needs an id");let a=M([e.title],120);if(!a)return t.drop("widget needs a title");let r=eB(e.data,t.at("data"));if(!r)return null;let o=tB(e.state,t.at("state"));if(!o)return null;let i=rB(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:r,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=as(e.view,t.at("view"),l);return{type:"widget",version:QN,id:n,title:a,data:r,state:o,computed:i,view:s}}function eB(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget data must be an object");let n=fg(e,0);return n?t.drop(n):e}function fg(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let a=fg(n,t+1);if(a)return a}return null}if(!rn(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,a]of Object.entries(e)){if(FR.has(n))return`widget data can't carry "${n}"`;let r=fg(a,t+1);if(r)return r}return null}function tB(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>WN)return t.drop(`widget state keeps ${WN} entries`);let a={};for(let r of n){if(!Dp.test(r)||mg.has(r))return t.at(r).drop("state name must be a letter, then letters, digits, _ or -");let o=nB(e[r],t.at(r));if(!o)return null;a[r]=o}return a}function nB(e,t){if(!rn(e))return t.drop("a state entry must be an object");let n=M([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let a=L(e.initial),r=L(e.min),o=L(e.max),i=L(e.step);return a===null||r===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):r>o?t.drop("a number's min is above its max"):a<r||a>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:a,min:r,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let a=L(e.maxLength);if(a===null||a<1||!Number.isInteger(a))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>a)return t.drop("a string's initial is longer than maxLength");let r={type:"string",label:n,initial:e.initial,maxLength:a},o=aB(e.options,a,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");r.options=o}return r}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function aB(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let a=[];for(let r of e){let o=D(r,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}a.includes(o)||a.push(o)}return a.length>24&&n.drop("options keeps 24 entries"),a.slice(0,24)}function rB(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>PN)return t.drop(`widget computed keeps ${PN} entries`);let a={};for(let o of n){if(!Dp.test(o)||mg.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=Ap(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);a[o]=e[o]}let r=oB(a);return r?t.drop(`computed has a cycle through "${r}"`):a}function oB(e){let t=new Map,n=a=>{if(t.get(a)==="done")return null;if(t.get(a)==="open")return a;t.set(a,"open");for(let r of sg(e[a])){if(!Object.hasOwn(e,r))continue;let o=n(r);if(o)return o}return t.set(a,"done"),null};for(let a of Object.keys(e)){let r=n(a);if(r)return r}return null}function as(e,t,n){let a=[];return e.forEach((r,o)=>{let i=iB(r,t.at(o),n);i&&a.push(i)}),a}function iB(e,t,n){if(!rn(e))return t.drop("an element must be an object");if(n.depth>eT)return t.drop(`widget elements nest ${eT} deep`);if(n.budget.used>=JN)return t.drop(`widget keeps ${JN} elements`);let a=gg(e.id);if(!a)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(a))return t.drop(`element id "${a}" is used twice`);switch(n.seen.add(a),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return lB(e,t,n,a);case"text":return sB(e,t,a);case"number":return cB(e,t,a);case"badge":return uB(e,t,a);case"divider":return{kind:"divider",id:a};case"image":return dB(e,t,a);case"link":return pB(e,t,a);case"input":return hB(e,t,n,a);case"button":return fB(e,t,n,a);case"when":return gB(e,t,n,a);case"repeat":return xB(e,t,n,a);case"block":return yB(e,t,a);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function lB(e,t,n,a){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let r=as(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:a,gap:JR(e.gap),children:r};if(e.kind==="grid"){let i=L(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function sB(e,t,n){let a=D(e.text,600),r=Di(e.expr);return r===Xo?t.drop("text expression is malformed"):a===void 0&&r===void 0?t.drop("text needs text or an expression"):vg({kind:"text",id:n,text:a,expr:r,tone:xg(e.tone)})}function cB(e,t,n){let a=Di(e.expr);return a===Xo?t.drop("number expression is malformed"):a===void 0?t.drop("number needs an expression"):vg({kind:"number",id:n,expr:a,label:D(e.label,40),unit:D(e.unit,12),tone:xg(e.tone)})}function uB(e,t,n){let a=D(e.text,40),r=Di(e.expr);return r===Xo?t.drop("badge expression is malformed"):a===void 0&&r===void 0?t.drop("badge needs text or an expression"):vg({kind:"badge",id:n,text:a,expr:r,tone:xg(e.tone)})}function dB(e,t,n){let a=we(e.url);if(!a)return t.drop("image needs a literal https url");let r=D(e.alt,200);return r?{kind:"image",id:n,url:a,alt:r}:t.drop("image needs alt text")}function pB(e,t,n){let a=we(e.url);if(!a)return t.drop("link needs a literal https url");let r=D(e.text,80);return r?{kind:"link",id:n,text:r,url:a}:t.drop("link needs text")}function hB(e,t,n,a){let r=WR.includes(e.control)?e.control:null;if(!r)return t.drop("input control must be number, slider, select, checkbox or text");let o=yg(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=r==="number"||r==="slider"?"number":r==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${r} input needs a ${l} state entry`);if(r==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(r==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=D(e.label,40);return s?{kind:"input",id:a,control:r,state:o,label:s}:t.drop("input needs a visible label")}function fB(e,t,n,a){let r=D(e.label,60);if(!r)return t.drop("button needs a label");let o=bB(e.action,t.at("action"),n);return o?{kind:"button",id:a,label:r,action:o}:null}function bB(e,t,n){if(!rn(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let a=yg(e.state);if(!a||!Object.hasOwn(n.state,a))return t.drop("set needs a declared state name");let r=Di(e.value);return r===Xo?t.drop("set value expression is malformed"):r===void 0?t.drop("set needs a value expression"):{op:"set",state:a,value:r}}if(e.op==="fill"){let a=D(e.message,300);if(!a)return t.drop("fill needs a message");if(De(a))return t.drop("a fill message can't start with / @ or ! or carry @-references");let r=mB(e.fields,n,t);return r?{op:"fill",message:a,fields:r}:null}return t.drop("a button action must be set, reset or fill")}function mB(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let a=[];for(let r of e){let o=yg(r);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");a.includes(o)||a.push(o)}return a.length>tT?n.drop(`fill keeps ${tT} fields`):a}function gB(e,t,n,a){let r=Di(e.test);if(r===Xo)return t.drop("when test expression is malformed");if(r===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:a,test:r,then:as(e.then,t.at("then"),o),else:Array.isArray(e.else)?as(e.else,t.at("else"),o):[]}}function xB(e,t,n,a){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let r=Di(e.items);if(r===Xo)return t.drop("repeat items expression is malformed");let o=r===void 0?"":r.get;if(!Tp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=gg(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>_p&&t.drop(`repeat keeps the first ${_p} items`);let s=i.slice(0,_p);if(s.length&&!SB({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let c={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:a,items:r,key:l,template:as(e.template,t.at("template"),c),empty:Array.isArray(e.empty)?as(e.empty,t.at("empty"),c):[]}}function aT(e,t){let n=t.items.get,a=e.data[n.slice(5)];return Array.isArray(a)?a.slice(0,_p):[]}function yB(e,t,n){if(!rn(e.spec))return t.drop("block needs a spec object");let a=e.spec.type;if(a==="include"||a==="widget")return t.drop(`widget can't embed ${a}`);if(!PR.includes(a))return t.drop("widget can embed stat, bar, chart, table or source");let r=a,o=vB(e.bindings,r,e.spec,t.at("bindings"));if(o===null)return null;let i=oT(e.spec);for(let l of Object.keys(o))bg(i,l.split("/").slice(1),wB(r));return wg(r,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${r} doesn't read`)}function vB(e,t,n,a){if(e===void 0)return{};if(!rn(e))return a.drop("bindings must be an object of pointer \u2192 expression");let r={};for(let[o,i]of Object.entries(e)){let l=kB(o,t);if(!l){a.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Di(i);if(s===Xo){a.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){a.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){a.drop(`binding "${o}" points outside the ${t}`);continue}r[o]=s}return r}function wB(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function kB(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!rn(i[a]))return!1;let l=i[a].data;return Array.isArray(l)&&r<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[a];return Array.isArray(l)?Number(r)<l.length:rn(l)}}}return null}function Di(e){if(e!==void 0)return Ap(e)===null?e:Xo}function yg(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return Dp.test(n)&&!mg.has(n)?n:void 0}function vg(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function rT(e,t,n,a){let r=oT(e),o=[];for(let[i,l]of Object.entries(t)){let s=_i(l,n,a),c=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),c[0]!=="max"&&bg(r,c,null);continue}let u=bg(r,c,s.value);u&&o.push(`${i}: ${u}`)}return{spec:r,errors:o}}function bg(e,t,n){let a=t[0];if(a==="value"||a==="max")return n===null?a!=="value"?"max needs a number":(e[a]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":a==="max"&&n<=0?"max must be above zero":(e[a]=n,null);if(a==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let r=e.series;if(!Array.isArray(r))return"the chart has no series";let o=r[Number(t[1])];return!rn(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(a==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(rn(i)){let l=rn(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function oT(e){return JSON.parse(JSON.stringify(e))}function wg(e,t){let n=new jl;switch(e){case"stat":return Mp(t,n);case"bar":return Yd(t,n);case"chart":return Ep(t,n);case"table":return zp(t,n);case"source":return Rp(t,n)}}function kg(e,t){if(!rn(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function SB(e,t){let n=new Set;for(let a of t){let r=kg(e,a);if(r===null||n.has(r))return!1;n.add(r)}return!0}function $c(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function Sg(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?$c(n,n.initial):n.initial]))}var V=S(T(),1);function iT({block:e}){return(0,V.jsx)(NB,{block:e},e.id)}function NB({block:e}){let{fill:t}=(0,Na.useContext)(ce),{chatActions:n}=(0,Na.useContext)(J),a=jt(),r=`hb-widget-${(0,Na.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,Na.useState)(()=>Sg(e.state)),l=(0,Na.useMemo)(()=>IN(e.computed,{data:e.data,state:o}),[e,o]),s=u=>Object.hasOwn(e.computed,u)?{value:l.values[u],error:l.errors[u]??null}:void 0,c={block:e,remoteImages:a,chatActions:n,values:o,computed:l.values,uid:r,resolve:s,set:(u,p)=>i(d=>({...d,[u]:p})),reset:()=>i(Sg(e.state)),fill:t};return(0,V.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:rs(e.view,c,null,[])})}function rs(e,t,n,a){return e.map(r=>(0,V.jsx)(Na.Fragment,{children:TB(r,t,n,a)},`${a.join("/")}/${r.id}`))}function TB(e,t,n,a){let r={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>_i(l??null,r,t.resolve),i=[...a,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,V.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:rs(e.children,t,n,i)});case"grid":return(0,V.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:rs(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,V.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,V.jsx)(F,{text:Lp(l.value)}),l.error&&(0,V.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,V.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,V.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,V.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?Ua(l.value,e.unit):Lp(l.value)}),l.error&&(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,V.jsxs)("div",{className:"hb-widget-badge",children:[(0,V.jsx)("span",{className:`hb-chip ${RB(e.tone)}`,children:Lp(l.value)}),l.error&&(0,V.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,V.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,V.jsx)("figure",{className:"hb-image",children:(0,V.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,V.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,V.jsx)(jd,{type:"link",text:e.text,url:e.url});case"input":return AB(e.state,e.control,e.label,t,i);case"button":return(0,V.jsx)("div",{className:"hb-widget-button",children:(0,V.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>EB(e.action,t,n,r),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,V.jsxs)(V.Fragment,{children:[rs(s,t,n,i),l.error&&(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=aT(t.block,e);return l.length?(0,V.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,c)=>{let u=kg(e,s)??String(c),p=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,V.jsx)(Na.Fragment,{children:rs(e.template,t,p,[...i,u])},u)})}):(0,V.jsx)(V.Fragment,{children:rs(e.empty,t,n,i)})}case"block":return(0,V.jsx)(BB,{spec:e.spec,bindings:e.bindings,scope:r,resolve:t.resolve})}}function AB(e,t,n,a,r){let o=a.block.state[e],i=`${a.uid}-${r.join("-")}`,l=a.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,V.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,V.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>a.set(e,s.target.checked)}),(0,V.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=$c(o,typeof l=="number"?l:o.initial);return(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsxs)("span",{className:"hb-widget-field-head",children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("span",{className:"hb-widget-value",children:Gt(s)})]}),(0,V.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:c=>{let u=Number(c.target.value);c.target.value!==""&&isFinite(u)&&a.set(e,$c(o,u))}})]})}return o.type==="string"&&t==="select"?(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value),children:(o.options??[]).map(s=>(0,V.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function CB(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?$c(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function EB(e,t,n,a){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(MB(e,t));return}let r=t.block.state[e.state];if(!r)return;let o=_i(e.value,{...a,item:n},t.resolve);if(o.error||o.value===null)return;let i=CB(r,o.value);i!==null&&t.set(e.state,i)}function MB(e,t){let n=e.fields.map(a=>`${t.block.state[a]?.label??a}: ${Lp(t.values[a])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function Lp(e){return typeof e=="number"?Gt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function RB(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function BB({spec:e,bindings:t,scope:n,resolve:a}){let{spec:r,errors:o}=rT(e,t,n,a),i=wg(e.type,r);return(0,V.jsxs)(V.Fragment,{children:[i&&OB(i),o.map(l=>(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function OB(e){switch(e.type){case"stat":return(0,V.jsx)(Ql,{item:e});case"bar":return(0,V.jsx)(Gd,{...e});case"chart":return(0,V.jsx)(Fl,{spec:e.spec});case"table":return(0,V.jsx)(kp,{...e});case"source":return(0,V.jsx)(Wl,{...e})}}var zB={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function lT(e,t){let n=M([e.tone,e.variant],20)?.toLowerCase()??"info",a=zB[n]??"info",r=M([e.title],80),o=it([e.text,e.body,e.message,e.content],400);return!o&&r&&(o=r,r=void 0),o?_({type:"callout",tone:a,title:r,text:o}):t.drop("callout needs text")}var Ng=S(I(),1);var Y=S(T(),1),_B={active:"good",done:"good",parked:"warn",archived:"neutral"},DB={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function uT(e){return e===2||e==="auto"}function dT({items:e,columns:t,shelves:n}){let a=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,Y.jsx)("div",{className:"hb-cards-shelves",children:n.map((r,o)=>(0,Y.jsx)(LB,{shelf:r,layout:a,path:`shelves.${o}.items`},o))}):(0,Y.jsx)(pT,{cards:e??[],layout:a,path:"items"})}function pT({cards:e,layout:t,path:n}){let a=uT(t)&&e.some(o=>o.span===2),r=(0,Y.jsx)("div",{className:a?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,Y.jsx)(HB,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||a?(0,Y.jsx)("div",{className:"hb-cards-frame",children:r}):r}function LB({shelf:e,layout:t,path:n}){return(0,Y.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,Y.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,Y.jsx)(pT,{cards:e.items,layout:t,path:n})]})}function HB({card:e,layout:t,id:n}){let{send:a}=(0,Ng.useContext)(ce),{chatActions:r,externalResources:o}=(0,Ng.useContext)(J),i=qe({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?f=>{f.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,c=e.action,u=e.secondary,d=["hb-card",e.span===2&&uT(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),h=(0,Y.jsxs)("article",{className:d,"aria-label":VB(e),onClick:l,children:[(0,Y.jsxs)("header",{className:"hb-card-head",children:[(0,Y.jsx)("div",{className:"hb-card-titles",children:(0,Y.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,Y.jsx)("span",{className:`hb-card-chip hb-tone-${_B[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,Y.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((f,x)=>(0,Y.jsx)("li",{className:"hb-card-tag",children:f},x))}),i.mark]}),s&&(0,Y.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,Y.jsx)(GB,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,Y.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((f,x)=>(0,Y.jsxs)("div",{className:"hb-card-metric",children:[(0,Y.jsx)("dt",{children:f.label}),(0,Y.jsxs)("dd",{className:Ag(f.value)?"hb-tone-neutral":`hb-tone-${f.tone??"neutral"}`,children:[(0,Y.jsx)("span",{className:"hb-card-value",children:f.value}),f.trend&&f.trend.length>1&&(0,Y.jsx)(qB,{values:f.trend})]})]},x))})]}),(0,Y.jsx)($B,{card:e}),(0,Y.jsx)(IB,{card:e}),(e.freshness||e.stale||c||u)&&(0,Y.jsxs)("footer",{className:"hb-card-foot",children:[(0,Y.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,Y.jsx)("span",{className:"hb-card-stale",children:"stale"}),(c||u)&&(0,Y.jsxs)("span",{className:"hb-card-acts",children:[c&&(c.run?(0,Y.jsx)("button",{type:"button",className:"hb-card-action",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(c.run):void 0,children:c.label}):c.url?o?(0,Y.jsx)("a",{className:"hb-card-action",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,Y.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:c.label}):null),u&&(u.run?(0,Y.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(u.run):void 0,children:u.label}):u.url?o?(0,Y.jsx)("a",{className:"hb-card-secondary",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,Y.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:u.label}):null)]})]})]});return i.has?(0,Y.jsxs)(Y.Fragment,{children:[h,(0,Y.jsx)(wa,{peek:i.peek})]}):h}function $B({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,a])=>a);return n.length?(0,Y.jsx)("dl",{className:"hb-card-facts",children:n.map(([a,r])=>(0,Y.jsxs)("div",{children:[(0,Y.jsx)("dt",{children:a}),(0,Y.jsx)("dd",{className:a==="trend"?UB(r):void 0,children:r})]},a))}):null}function UB(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),a=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":a?"good":"neutral"}`}function IB({card:e}){return e.needs?.text?(0,Y.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,Y.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):XB(e)?(0,Y.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,Y.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var jB={sm:52,md:64};function GB({ring:e}){let n=2*Math.PI*16,a=n/4*.9,r=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=DB[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=jB[i?"sm":"md"];return(0,Y.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,Y.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":cT(e),children:[(0,Y.jsx)("title",{children:cT(e)}),e.stages.map((s,c)=>{let u=e.at===c;return(0,Y.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:u?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:u?1:.55,strokeWidth:u?4.6:3,strokeLinecap:"round",strokeDasharray:`${a} ${n-a}`,transform:`rotate(${c*90-90} 20 20)`},c)})]}),(0,Y.jsx)("span",{className:"hb-card-ring-caption",title:r,children:r})]})}var hT=64,Tg=20;function YB(e){let t=Math.min(...e),n=Math.max(...e),a=1.5,r=Tg-2*a,o=l=>n===t?Tg/2:a+(1-(l-t)/(n-t))*r,i=l=>l/(e.length-1)*hT;return e.map((l,s)=>`${s?"L":"M"}${sT(i(s))} ${sT(o(l))}`).join("")}function sT(e){return Math.round(e*10)/10}function qB({values:e}){return(0,Y.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${hT} ${Tg}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Y.jsx)("path",{d:YB(e)})})}function Ag(e){return e.trim().toLowerCase()==="unknown"}function XB(e){let t=(e.metrics??[]).some(a=>Ag(a.value)),n=e.ring?.label?Ag(e.ring.label):!1;return t||n}function cT(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",a=e.label?`, health ${e.label}`:"";return`${t}${n}${a}`}function VB(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",a=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",r=e.stale?", stale":"";return`${e.title}${t}${n}${a}${r}`}var KB=14,FB=3,ZB=3,QB=24,WB=["active","parked","done","archived"],PB=["good","warn","bad","neutral"],JB=2,eO=60;function Cg(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return PB.includes(t)?t:void 0}function tO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return WB.includes(t)?t:void 0}function nO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function bT(e,t,n,a){let r=te([e.items,e.cards]),o=r?mT(r,t.at("items"),n,a):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?aO(e.shelves,t.at("shelves"),n,a):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return _({type:"cards",columns:s,items:i,shelves:l})}function mT(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=rO(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(c=>c?.run&&De(c.run))){t.at(i).drop(xn);return}r.push({...l,...Xe(o,t.at(i),n,a)})}),r.length?U(r,KB,t,"cards"):[]}function aO(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?D(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?mT(o.items,t.at(i).at("items"),n,a):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}r.push({label:l,items:s})}),r.length?r:void 0}function rO(e){if(!e||typeof e!="object")return null;let t=D(e.title,80);return t?_({title:t,id:D(e.id,40),status:tO(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:iO(e.ring),metrics:lO(e.metrics),needs:uO(e.needs),freshness:D(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:cO(e.tags),action:fT(e.action),secondary:fT(e.secondary),owner:D(e.owner,40),milestone:D(e.milestone,60),trend:D(e.trend,20),budget:D(e.budget,40),arr:D(e.arr,40)}):null}function oO(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function iO(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(r=>typeof r=="string"&&r.trim()!=="").map(r=>r.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,a=nO(e.size);return _({stages:t,at:n,label:oO(e.label),tone:Cg(e.tone),size:a})}function lO(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let a=D(n.label,60),r=D(n.value,60)??(L(n.value)!==null?String(n.value):void 0);if(!(!a||r===void 0)&&(t.push(_({label:a,value:r,tone:Cg(n.tone),trend:sO(n.trend)})),t.length>=FB))break}return t.length?t:void 0}function sO(e){if(!Array.isArray(e))return;let t=e.map(L).filter(n=>n!==null);return t.length>=JB?t.slice(-eO):void 0}function cO(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let a=D(n,QB);if(a&&t.push(a),t.length>=ZB)break}return t.length?t:void 0}function uO(e){if(!e||typeof e!="object")return;let t=D(e.text,160);return t?_({text:t,tone:Cg(e.tone)}):void 0}function fT(e){if(!e||typeof e!="object")return;let t=D(e.label,60);if(t)return _({label:t,run:D(e.run,300),url:Uk(e.url)})}var Eg=S(I(),1);var lt=S(T(),1),dO={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},pO={todo:"neutral",doing:"good",blocked:"bad",done:"good"},hO={low:"neutral",med:"warn",high:"bad"};function gT({items:e,title:t}){let{send:n}=(0,Eg.useContext)(ce),{chatActions:a}=(0,Eg.useContext)(J);return(0,lt.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,lt.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,lt.jsx)("ul",{className:"hb-task-list",children:e.map((r,o)=>(0,lt.jsx)(fO,{task:r,id:`items.${o}`,onRun:a&&r.run?()=>n(r.run):void 0},o))})]})}function fO({task:e,id:t,onRun:n}){let a=qe({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),r=e.status??"todo",o=(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("span",{className:`hb-task-box hb-tone-${pO[r]}`,"aria-hidden":"true",children:dO[r]}),(0,lt.jsxs)("span",{className:"hb-task-text",children:[(0,lt.jsx)("span",{className:`hb-task-title${r==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,lt.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,lt.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,lt.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,lt.jsx)("span",{className:`hb-task-prio hb-tone-${hO[e.priority]}`,children:e.priority})]}),e.note&&(0,lt.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${r}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,lt.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):a.has?(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:a.open,children:o}):(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,lt.jsxs)("li",{className:a.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,a.mark,a.peek]})}var bO=40,mO=["todo","doing","blocked","done"],gO=["low","med","high"];function xO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return mO.includes(t)?t:void 0}function yO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return gO.includes(t)?t:void 0}function xT(e,t,n,a){let r=Array.isArray(e.items)?e.items:void 0;if(!r)return t.drop("tasks needs items");let o=[];return r.forEach((i,l)=>{let s=i&&typeof i=="object"?D(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(De(i.run)){t.at("items").at(l).drop(xn);return}o.push(_({title:s,owner:D(i.owner,40),due:D(i.due,40),status:xO(i.status),priority:yO(i.priority),note:D(i.note,200),run:D(i.run,300),...Xe(i,t.at("items").at(l),n,a)}))}),o.length?_({type:"tasks",title:D(e.title,80),items:U(o,bO,t,"tasks")}):t.drop("tasks has no titled task")}var yT=S(I(),1);var Kr=S(T(),1);function vT({title:e,body:t,sources:n,model:a}){let{externalResources:r}=(0,yT.useContext)(J);return(0,Kr.jsxs)("figure",{className:"hb-result",children:[e&&(0,Kr.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Kr.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Kr.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Kr.jsx)("li",{children:r&&o.url?(0,Kr.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),a&&(0,Kr.jsxs)("div",{className:"hb-result-model",children:["by ",a]})]})}var vO=6;function wT(e,t){let n=D(e.body,2e3);if(!n)return t.drop("result needs body text");let a=Array.isArray(e.sources)?e.sources.map(r=>{let o=r&&typeof r=="object"?D(r.label,80):void 0;return o?_({label:o,url:we(r.url)}):null}).filter(Boolean).slice(0,vO):[];return _({type:"result",title:D(e.title,80),body:n,sources:a.length?a:void 0,model:D(e.model,60)})}var Mg=S(I(),1);var Ya=S(T(),1);function kT({items:e,title:t}){let{send:n}=(0,Mg.useContext)(ce),{chatActions:a}=(0,Mg.useContext)(J);return(0,Ya.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,Ya.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,Ya.jsx)("ul",{className:"hb-sug-list",children:e.map((r,o)=>(0,Ya.jsxs)("li",{className:"hb-sug",children:[(0,Ya.jsx)("span",{className:"hb-sug-text",children:r.text}),r.reason&&(0,Ya.jsx)("span",{className:"hb-sug-reason",children:r.reason}),(r.accept||r.skip)&&(0,Ya.jsxs)("span",{className:"hb-sug-actions",children:[r.accept&&(0,Ya.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.accept):void 0,children:"Accept"}),r.skip&&(0,Ya.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.skip):void 0,children:"Skip"})]})]},o))})]})}var wO=20;function ST(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let a=[];return n.forEach((r,o)=>{if(!r||typeof r!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=D(r.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(De(r.accept)||De(r.skip)){t.at("items").at(o).drop(xn);return}a.push(_({text:i,reason:D(r.reason,200),accept:D(r.accept,300),skip:D(r.skip,300)}))}),a.length?_({type:"suggestions",title:D(e.title,80),items:U(a,wO,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var NT=S(I(),1);var ge=S(T(),1),TT={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function Rg(e,t){let n=t?"done":e.state?TT[e.state]?.toLowerCase()??e.state:"not started",a=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${a}`}function AT({title:e,numbered:t,items:n,ticked:a,path:r,density:o}){let[i,l]=AO(r,a,n.length),s=(0,NT.useId)(),c=i.length,u=c===n.length,p=n.filter((b,m)=>!i.includes(m)),d=p.filter(b=>b.state==="blocked").length,h=p.filter(b=>b.state==="skipped").length,f=n.some(b=>b.state)?NO(n,i):-1,x=o==="compact"&&!n.some(b=>b.info?.length);function v(b,m){let g=i.includes(m),y=g?void 0:b.state,w=y?TT[y]:void 0,k=`${s}-label-${m}`,N=w?`${s}-state-${m}`:void 0,B=b.owner?`${s}-owner-${m}`:void 0,O=b.note?`${s}-note-${m}`:void 0,E=b.sourceIds?.length?`${s}-source-${m}`:void 0,$=[N,B,O,E].filter(Boolean).join(" ")||void 0,H=["hb-check",g?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)(kO,{item:b,id:`items.${m}`,children:(0,ge.jsxs)("button",{type:"button",role:"checkbox","aria-checked":g,"aria-current":f===m?"step":void 0,"aria-labelledby":k,"aria-describedby":$,onClick:()=>l(m),className:H.join(" ").trim(),children:[(0,ge.jsx)("span",{className:"hb-check-mark",children:g?(0,ge.jsx)(fe,{name:"check",size:13,stroke:3}):t?m+1:null}),(0,ge.jsxs)("span",{className:"hb-check-text",children:[(0,ge.jsxs)("span",{className:"hb-check-line",children:[(0,ge.jsx)("span",{className:"hb-check-label",id:k,children:(0,ge.jsx)(F,{text:b.text})}),w&&(0,ge.jsx)("span",{className:"hb-check-state",id:N,children:w}),b.owner&&(0,ge.jsx)("span",{className:"hb-check-owner",id:B,children:b.owner})]}),b.note&&(0,ge.jsx)("span",{className:"hb-check-note",id:O,children:b.note}),b.sourceIds?.length&&(0,ge.jsxs)("span",{className:"hb-check-source",id:E,children:["sources ",b.sourceIds.join(", ")]})]})]})},m)}return(0,ge.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,ge.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,ge.jsx)("span",{className:"hb-card-title",children:(0,ge.jsx)(F,{text:e})}),(0,ge.jsx)("span",{className:u?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:SO(c,n.length,d,h)})]}),(0,ge.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,ge.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${c/(n.length||1)})`}})}),x&&(0,ge.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((b,m)=>{let g=i.includes(m),y=g?void 0:b.state,w=["hb-check-seg",g?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)("button",{type:"button",role:"checkbox","aria-checked":g,"aria-current":f===m?"step":void 0,"aria-label":Rg(b,g),title:Rg(b,g),onClick:()=>l(m),className:w.join(" ").trim(),children:(0,ge.jsx)("span",{className:"hb-sr",children:Rg(b,g)})},m)})}),!x&&TO(n).map((b,m)=>b.label?(0,ge.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${m}`,children:[(0,ge.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${m}`,children:(0,ge.jsx)(F,{text:b.label})}),b.rows.map(({item:g,index:y})=>v(g,y))]},m):(0,ge.jsx)("div",{className:"hb-checklist-plain",children:b.rows.map(({item:g,index:y})=>v(g,y))},m))]})}function kO({item:e,id:t,children:n}){let a=qe({info:e.info,title:e.infoTitle??e.text,id:t});return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:a.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,a.mark]}),a.peek]})}function SO(e,t,n,a){let r=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",a?`${a} skipped`:""].filter(Boolean);return o.length?`${r}, ${o.join(", ")}`:r}function NO(e,t){let n=r=>!t.includes(r),a=e.findIndex((r,o)=>r.state==="active"&&n(o));return a>=0?a:e.findIndex((r,o)=>r.state==="pending"&&n(o))}function TO(e){let t=[];return e.forEach((n,a)=>{let r=t[t.length-1],o={item:n,index:a};n.group?r?.label===n.group?r.rows.push(o):t.push({label:n.group,rows:[o]}):r&&!r.label?r.rows.push(o):t.push({rows:[o]})}),t}function AO(e,t,n){let[a,r]=ha({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>h2(o,n),stored:o=>o});return[a,o=>r(p2(a,o))]}var CO="item state is pending, active, done, blocked or skipped",EO={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},MO=40;function ET(e,t,n,a){let r=RO(e,t,n,a);if(!r.length)return t.drop("checklist has no item with text");let o=U(r,MO,t,"items"),i=[],l=[];o.forEach((p,d)=>{i.push(_({text:p.text,group:p.group,id:p.id,state:p.state,owner:p.owner,note:p.note,sourceIds:p.sourceIds,info:p.info,infoTitle:p.infoTitle})),p.done&&l.push(d)});let s=e.numbered===!0||e.ordered===!0,c=M([e.title,e.label],80),u=OO(e.density);return _({type:"checklist",title:c,numbered:s,items:i,ticked:l,path:t.path,density:u})}function RO(e,t,n,a){let r=[];return te([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let c=CT(l,void 0,t.at("items").at(s),n,a);c?r.push(c):t.at("items").at(s).drop("item has no text")}),(te([e.groups,e.sections])??[]).forEach((l,s)=>{let c=M([l?.label,l?.title,l?.name],60);(te([l?.items,l?.tasks])??[]).forEach((p,d)=>{let h=CT(p,c,t.at("groups").at(s).at("items").at(d),n,a);h?r.push(h):t.at("groups").at(s).at("items").at(d).drop("item has no text")})}),r}function CT(e,t,n,a,r){if(typeof e=="string"){let c=M([e],160);return c?{text:c,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=M([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=M([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=zO(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:M([e.owner],40),note:M([e.note],120),sourceIds:BO(e.sourceIds??e.sources,n),...Xe(e,n,a,r)}}function BO(e,t){if(!Array.isArray(e))return;let n=e.map(a=>typeof a=="string"&&a.trim()?a.trim().slice(0,40):void 0).filter(a=>a!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function OO(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function zO(e,t){if(e!=null){if(typeof e=="string"){let n=EO[e.trim().toLowerCase()];if(n)return n}t.drop(CO)}}var Bg=S(I(),1);function MT(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var ft=S(T(),1);function RT({title:e,cards:t}){let n=jt(),[a,r]=(0,Bg.useState)(()=>t.map(()=>!1)),o=l=>r(s=>s.map((c,u)=>u===l?!c:c)),i=n&&t.some(l=>l.image);return(0,ft.jsxs)("div",{className:"hb-flip",children:[e&&(0,ft.jsx)("div",{className:"hb-card-title",children:e}),(0,ft.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":MT(t.length)},children:t.map((l,s)=>(0,ft.jsx)(_O,{card:l,place:`${s+1} of ${t.length}`,turned:a[s]===!0,onTurn:()=>o(s)},s))})]})}function _O({card:e,place:t,turned:n,onTurn:a}){let r=jt(),[o,i]=(0,Bg.useState)(!1),l=r&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,ft.jsx)("button",{type:"button",className:"hb-flip-card",onClick:a,"aria-pressed":n,"aria-label":s,children:(0,ft.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,ft.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,ft.jsx)("span",{className:"hb-flip-label",children:t}),(0,ft.jsx)("span",{className:"hb-flip-question",children:(0,ft.jsx)(F,{text:e.front})}),(0,ft.jsxs)("span",{className:"hb-flip-foot",children:[(0,ft.jsx)("span",{children:"Tap to turn"}),(0,ft.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,ft.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,ft.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,ft.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,ft.jsx)("span",{className:"hb-flip-answer",children:(0,ft.jsx)(F,{text:e.back})})]})]})})}var DO=140,LO=260;function BT(e,t){let n=Array.isArray(e.cards)?e.cards:[],a=[];return n.forEach((r,o)=>{let i=it([r?.front,r?.question],DO),l=it([r?.back,r?.answer],LO);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}a.push(_({front:i,back:l,image:we(r.image)}))}),a.length?_({type:"flip",title:D(e.title,60),cards:U(a,12,t,"cards")}):t.drop("flip has no cards")}var Nn=S(I(),1);function os(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function zT(e,t,n){let a=t.left>=e.right-1||e.left>=t.right-1,r=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return a?[{x:e.right,y:r(e).y},{x:t.left,y:r(e).y}]:[{x:r(e).x,y:e.bottom},{x:r(t).x,y:t.top}];if(a){let l={x:r(e).x,y:e.top},s={x:r(t).x,y:t.top};return OT(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:r(e).y},i={x:t.right,y:r(t).y};return OT(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function OT(e,t,n,a=16){return Array.from({length:a+1},(r,o)=>{let i=o/a,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function Og(e,t,n,a){let r=e.map(u=>u.holds??[]),o=u=>u===void 0?-1:e.findIndex(p=>p.id===u),i=zg(e,n),l=new Set,s=t.map(()=>0),c;for(let u of n.slice(0,a+1)){let p=o(u.node);p===0&&l.size&&(l=new Set,s=t.map(()=>0)),p>=0&&l.add(p);for(let[h,f]of Object.entries(u.holds??{})){let x=o(h);x>=0&&(r[x]=f)}let d=t.findIndex(h=>p>=h.from&&p<=h.to);if(d>=0){let h=t[d].count??1/0;s[d]=Math.min(h,Math.max(1,s[d])+(u.tick??0))}c=p>=0?p:void 0}return{holds:r,seen:i&&n.length?l:null,lit:c,layers:s}}function zg(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var ie=S(T(),1),HO=88,$O=24,UO=16,IO=104,jO=420,GO=260,YO=3e3,qO=[];function XO(e,t,n,a=!1){return e*(a?IO:HO)+(e-1)*$O+t*UO<=n}function VO(e,t){let n=[];for(let a=0;a<e;a++){let r=t.find(o=>o.from===a);r?(n.push({start:a,end:r.to,group:r}),a=r.to):n.push({start:a,end:a})}return n}function DT({id:e,title:t,direction:n,nodes:a,groups:r=[]}){let o=(0,Nn.useRef)(null),i=(0,Nn.useRef)(null),l=(0,Nn.useRef)([]),s=en(o),[c,u]=(0,Nn.useState)(null),p=zk(e),d=p?.steps??qO,h=(0,Nn.useMemo)(()=>Og(a,r,d,p?.at??0),[a,r,d,p?.at]),x=FO(p,a,r,h,i,l,o)??h,v=zg(a,d),b=x.holds.some(N=>N.length>0),m=(0,Nn.useId)(),g=n==="down"||!XO(a.length,r.length,s,b),y=c===null?void 0:a[c],w=(N,B,O)=>(0,ie.jsxs)("li",{className:"hb-flow-step",children:[O&&(0,ie.jsx)(_T,{}),(0,ie.jsx)(ZO,{node:N,chips:x.holds[B],lit:x.lit===B,idle:x.seen!==null&&!x.seen.has(B),open:c===B,panelId:m,boxRef:E=>{l.current[B]=E},onTap:()=>u(E=>E===B?null:B)})]},B);function k(N){N.key==="Escape"&&c!==null&&u(null)}return(0,ie.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,ie.jsx)("div",{className:"hb-card-title",children:t}),(0,ie.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,ie.jsx)("ol",{className:`hb-flow-chain ${g?"hb-flow-down":"hb-flow-right"}`,children:VO(a.length,r).map(({start:N,end:B,group:O})=>O?(0,ie.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:B-N+1},children:[N>0&&(0,ie.jsx)(_T,{}),(0,ie.jsxs)("div",{className:"hb-flow-group",children:[(0,ie.jsxs)("div",{className:"hb-flow-group-head",children:[(0,ie.jsx)("span",{className:"hb-flow-group-label",children:O.label}),O.count!==void 0&&(0,ie.jsx)(KO,{layer:x.layers[r.indexOf(O)],count:O.count})]}),(0,ie.jsx)("ol",{className:"hb-flow-chain",children:a.slice(N,B+1).map((E,$)=>w(E,N+$,$>0))})]})]},N):(0,ie.jsx)(Nn.Fragment,{children:w(a[N],N,N>0)},N))}),v&&p&&(0,ie.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),y?.note&&(0,ie.jsxs)("div",{id:m,className:"hb-flow-panel",role:"region","aria-label":y.label,children:[(0,ie.jsx)("div",{className:"hb-flow-panel-title",children:y.label}),(0,ie.jsx)("p",{className:"hb-flow-note",children:(0,ie.jsx)(F,{text:y.note})})]})]})}function KO({layer:e,count:t}){return(0,ie.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function FO(e,t,n,a,r,o,i){let[l,s]=(0,Nn.useState)(null);return(0,Nn.useLayoutEffect)(()=>{let c=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,u=r.current;if(!e||!c||!(c.send||c.tick)||!u||typeof u.animate!="function"||os()){s(null);return}let p=Og(t,n,e.steps,e.from),d=!0,h=null,f=v=>{let b=o.current[v],m=i.current?.getBoundingClientRect();if(!b||!m)return null;let g=b.getBoundingClientRect();return{left:g.left-m.left,top:g.top-m.top,right:g.right-m.left,bottom:g.bottom-m.top}},x=async(v,b,m)=>{let g=f(v),y=f(b);if(!g||!y)return d;let w=zT(g,y,b<=v);u.style.opacity="1",h=u.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:m,easing:"ease-in-out",fill:"forwards"});try{return await h.finished,d}catch{return!1}finally{u.style.opacity="0"}};return s(p),(async()=>{let v=c.tick?n.findIndex(b=>a.lit!==void 0&&a.lit>=b.from&&a.lit<=b.to):-1;if(v>=0){let{from:b,to:m}=n[v],g=Math.min(GO,YO/(2*c.tick));for(let y=1;y<=c.tick;y++){let w=p.layers.map((k,N)=>N===v?Math.min(n[v].count??1/0,Math.max(1,k)+y):k);if(!await x(m,b,g)||(s({...p,lit:b,layers:w}),!await x(b,m,g)))return;s({...p,lit:m,layers:w})}}c.send&&p.lit!==void 0&&a.lit!==void 0&&!await x(p.lit,a.lit,jO)||d&&s(null)})(),()=>{d=!1,h?.cancel()}},[e]),l}function ZO({node:e,chips:t,lit:n,idle:a,open:r,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${r?" hb-flow-open":""}${a?" hb-flow-idle":""}`,c=t.length>0&&(0,ie.jsx)(QO,{chips:t},JSON.stringify(t)),u=(0,ie.jsxs)(ie.Fragment,{children:[e.icon&&(0,ie.jsx)("span",{className:"hb-flow-icon",children:(0,ie.jsx)(fe,{name:e.icon,size:14})}),(0,ie.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,ie.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":r,"aria-controls":r?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[u,(0,ie.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:r?"\u2212":"+"}),c]}):(0,ie.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[u,c]})}function QO({chips:e}){return(0,ie.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,ie.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function _T(){return(0,ie.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ie.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var WO=10,PO=3,JO=10,ez=16,tz="group needs a label and a run of node ids next to each other";function LT(e,t){let n=te([e.nodes,e.stages])??[],a=[],r=new Set;if(n.forEach((l,s)=>{let c=M([l?.label,l?.title,l?.name],40);if(!c){t.at("nodes").at(s).drop("node needs a label");return}let u=Mo(l.id);u!==void 0&&r.has(u)&&(u=void 0),u!==void 0&&r.add(u);let p=_g(l.holds,t.at("nodes").at(s).at("holds"));a.push(_({id:u,label:c,icon:Eo(l.icon),note:M([l.note,l.text,l.description],280),holds:p}))}),a.length<2)return t.drop("flow needs at least 2 nodes");let o=U(a,WO,t,"nodes"),i=nz(e.groups,o,t);return _({type:"flow",id:Mo(e.id),title:D(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function nz(e,t,n){if(!Array.isArray(e))return[];let a=[],r=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=D(o?.label,40),u=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(v=>v.id!==void 0&&v.id===x)),p=u[0],d=u.length>0&&u.every((x,v)=>x>=0&&x===p+v);if(!s||!d){l.drop(tz);return}if(u.some(x=>r.has(x))){l.drop("groups can't share nodes");return}u.forEach(x=>r.add(x));let h=L(o.count),f=h!==null&&Number.isInteger(h)&&h>=2&&h<=100?h:void 0;o.count!==void 0&&f===void 0&&l.drop("count is a whole number from 2 to 100; left out"),a.push(_({label:s,from:p,to:u[u.length-1],count:f}))}),U(a,PO,n,"groups")}function _g(e,t){if(!Array.isArray(e))return;let n=[];for(let a of e){let r=lr(a&&typeof a=="object"?a.text:a,ez);r!==void 0&&n.push(_({text:r,accent:a?.tone==="accent"?!0:void 0}))}return U(n,JO,t,"chips")}var zt=S(I(),1);var $T=S(I(),1),Uc=Object.freeze({status:null,record:null}),UT=()=>()=>{};function HT(e){return e==="pending"||e==="sent"||e==="unknown"}var Hp=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Uc}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let a of[...this.listeners])if(this.listeners.has(a))try{a()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||HT(n.status)||n.status==="drafted"||n.status==="blocked")return null;let a={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:a}),a}finish(t,n,a,r,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:a,record:a==="sent"?r:null}),token:null};this.publish(t,i),a==="sent"&&this.active&&this.entries.get(t)===i&&o?.(r)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||HT(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Uc,token:null}),!0)}},$p=(0,$T.createContext)(null);var az=12,rz=60,oz=100,Dg=80,iz=80,lz=40,IT=20,sz=60,Ic=500,cz=["select","radio","checkbox","text","slider"],uz=/^[A-Za-z_][\w-]{0,39}$/,dz=["__proto__","constructor","prototype"],pz={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function GT(e,t){let n=te([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let a=[];if(n.forEach((l,s)=>{let c=t.at("fields").at(s),u=bz(l,c);if(u){if(a.some(p=>p.id===u.id)){c.drop(`field id "${u.id}" is used twice`);return}a.push(u)}}),!a.length)return t.drop("form has no usable field");let r=M([e.title,e.label],80),o=hz(M([e.id,e.name],60),r),i=M([e.submit,e.button],24)??"Send";return _({type:"form",id:o,title:r,submit:i,fields:U(a,az,t,"fields"),path:t.path})}function hz(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function fz(e,t=oz){if(e.length<=t)return e;let n=e.slice(0,t-1),a=n.lastIndexOf(" ");return`${(a>t/2?n.slice(0,a):n).trimEnd()}\u2026`}function bz(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),a=pz[n];if(!a)return t.drop(`field kind "${n}" isn't one of ${cz.join(", ")}`);let r=M([e.id,e.name,e.key],200);if(!r)return t.drop("field needs an id");if(!uz.test(r))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(dz.includes(r))return t.drop(`field id "${r}" is reserved`);let o=M([e.label,e.title],400),i=M([e.group,e.section],lz),l=_({id:r,label:o?fz(o):r,group:i,required:e.required===!0});if(a==="text")return xz(e,n,l);if(a==="slider")return yz(e,l,t);let s=gz(te([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${a} needs options`);let c=s.map(d=>d.value);if(a==="checkbox"){let d=mz(e.value).map(h=>String(h)).filter(h=>c.includes(h));return{...l,kind:a,options:s,value:[...new Set(d)]}}let u=$r([e.value,e.default]),p=u!==void 0&&c.includes(u)?u:void 0;return _({...l,kind:a,options:s,value:p})}function mz(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function gz(e,t){let n=[];for(let a of e){let r=!!a&&typeof a=="object",o=r?$r([a.value,a.id,a.label],Dg):$r([a],Dg);if(o===void 0||n.some(s=>s.value===o))continue;let i=(r?M([a.label,a.name],Dg):void 0)??o,l=r?M([a.note,a.description],iz):void 0;n.push(_({value:o,label:i,note:l}))}return U(n,rz,t,"options")}function xz(e,t,n){let a=M([e.placeholder,e.hint],sz),r=e.multiline===!0||t==="textarea",o=M([e.value,e.default],Ic);return _({...n,kind:"text",placeholder:a,multiline:r,value:o})}function yz(e,t,n){let a=L(e.min)??0,r=L(e.max)??100;if(a>=r)return n.drop("slider needs min below max");let o=L(e.step),i=o!==null&&o>0?o:Ym((r-a)/100),l=Lg(L(e.value)??L(e.default)??a,a,r,i);return _({...t,kind:"slider",min:a,max:r,step:i,value:l,unit:M([e.unit],12),ends:vz(e.ends)})}function vz(e){if(!Array.isArray(e)||e.length!==2)return;let t=M([e[0]],IT),n=M([e[1]],IT);return t&&n?[t,n]:void 0}function Lg(e,t,n,a){let r=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((r-t)/a)*a);return Number(o.toFixed(Math.max(jT(a),jT(t))))}function jT(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function jc(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function YT(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function qT(e,t,n){return n?!1:e.fields.every(a=>!a.required||YT(t[a.id]))}function wz(e,t){if(!YT(t??null))return"";if(e.kind==="slider")return Ua(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=a=>e.options.find(r=>r.value===a)?.label??a;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function Hg(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function XT(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((a,r)=>{Hg(e.fields,r)&&n.push(`\u2014 ${a.group} \u2014`),n.push(`${a.label}: ${wz(a,t[a.id])||"(none)"}`)}),n.join(`
`)}function VT(e){return{sent:!0,values:{...e}}}function $g(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,a=jc(t);if(!n||typeof n!="object"||Array.isArray(n))return a;for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=FT(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function KT(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=jc(t);for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=FT(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function FT(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?Lg(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=Ic?t:void 0;let n=e.options.map(a=>a.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(a=>t.includes(a)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var ne=S(T(),1);function ZT(e){let{send:t,blockId:n,sessionScope:a}=(0,zt.useContext)(ce),r=(0,zt.useContext)(sr),{chatActions:o,completeDraftedForms:i}=(0,zt.useContext)(J),l=(0,zt.useContext)($p),s=(0,zt.useContext)(Ur),c=(0,zt.useContext)(cr),u=JSON.stringify(e),p=l!==null&&r!==null?JSON.stringify([c,r,u]):null,d=(0,zt.useSyncExternalStore)(l?.subscribe??UT,()=>l!==null&&p!==null?l.getSnapshot(p):Uc,()=>Uc),[h,f]=ha({door:"identity",field:"~v",initial:()=>jc(e),revive:j=>KT(j,e),stored:j=>j}),[x,v]=ha({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:j=>$g(j,e)!==null?j:null,stored:j=>j}),b=x??d.record,[m,g]=(0,zt.useState)(null),y=p===null?m:d.status,w=(0,zt.useRef)(null),k=(0,zt.useRef)(null),N=(0,zt.useRef)({record:b,setRecord:v});(0,zt.useLayoutEffect)(()=>{N.current={record:b,setRecord:v}});function B(j){w.current=j,g(j)}(0,zt.useLayoutEffect)(()=>{let j={};return k.current=j,w.current==="pending"&&B("unknown"),()=>{k.current=null}},[n,a,r,u,o]);let O=b!==null,$=(b!==null?$g(b,e):null)??h,H=O||y==="pending"||y==="unknown"||y==="sent",q=o&&!H&&!(y==="drafted"||y==="blocked")&&qT(e,$,O);function he(j,P){if(l!==null&&p!==null){if(N.current.record!==null||!l.edit(p))return;f({...$,[j]:P});return}N.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&B(null),f({...$,[j]:P}))}async function xe(){let j=k.current;if(!q||N.current.record!==null)return;let P=null;if(l!==null&&p!==null){if(P=l.begin(p),P===null)return}else{if(j===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;B("pending")}let un=VT($),dn="unknown";try{let Ma=await t(XT(e,un.values));typeof Ma=="string"&&Object.prototype.hasOwnProperty.call($a,Ma)&&(dn=Ma)}catch{}if(l!==null&&p!==null&&P!==null){l.finish(p,P,dn,un,s!==null&&e.path.length>0?Ma=>{s.edit(e.path,Ma)}:void 0);return}if(k.current===j){if(N.current.record!==null){B("sent");return}(dn==="sent"||dn==="drafted"&&i===!0&&l===null)&&N.current.setRecord(un),B(dn)}}return(0,ne.jsxs)("form",{className:O?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":H,onSubmit:j=>{j.preventDefault(),xe()},onKeyDown:j=>{let P=j.target;j.defaultPrevented||j.key!=="Enter"||j.nativeEvent.isComposing||j.keyCode===229||j.altKey||j.ctrlKey||j.metaKey||j.shiftKey||!(P instanceof HTMLInputElement)||P.type!=="text"||P.form!==j.currentTarget||(j.preventDefault(),j.repeat||xe())},children:[e.title&&(0,ne.jsx)("div",{className:"hb-card-title",children:(0,ne.jsx)(F,{text:e.title})}),(0,ne.jsx)("fieldset",{disabled:H,children:e.fields.map((j,P)=>(0,ne.jsxs)("div",{children:[Hg(e.fields,P)&&(0,ne.jsx)("div",{className:"hb-form-group",children:(0,ne.jsx)(F,{text:j.group})}),(0,ne.jsx)(kz,{field:j,value:$[j.id],onChange:un=>he(j.id,un)})]},j.id))}),(0,ne.jsxs)("div",{className:"hb-form-foot",children:[!o&&!O&&(0,ne.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),O&&(0,ne.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!O&&y!==null&&y!=="sent"&&(0,ne.jsx)("span",{className:"hb-form-note",role:"status",children:y==="pending"?"Sending\u2026":$a[y]}),(0,ne.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!q,onClick:j=>{j.preventDefault(),xe()},children:e.submit})]})]})}function kz({field:e,value:t,onChange:n}){if(e.kind==="slider"){let a=typeof t=="number"?t:e.value;return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsxs)("span",{className:"hb-calc-head",children:[(0,ne.jsx)("span",{className:"hb-calc-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsx)("span",{className:"hb-calc-value",children:Ua(a,e.unit)})]}),(0,ne.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:a,onChange:r=>n(Number(r.target.value))}),e.ends&&(0,ne.jsxs)("span",{className:"hb-form-ends",children:[(0,ne.jsx)("span",{children:e.ends[0]}),(0,ne.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let r={className:"hb-input",value:typeof t=="string"?t:"",maxLength:Ic,placeholder:e.placeholder};return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),e.multiline?(0,ne.jsx)("textarea",{...r,rows:3,onChange:o=>n(o.target.value)}):(0,ne.jsx)("input",{type:"text",...r,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let a=e.options.find(r=>r.value===t);return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsxs)("select",{className:"hb-input",value:a?a.value:"",onChange:r=>n(r.target.value),children:[!a&&(0,ne.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(r=>(0,ne.jsx)("option",{value:r.value,children:r.label},r.value))]}),a?.note&&(0,ne.jsx)("span",{className:"hb-form-note",children:a.note})]})}return(0,ne.jsx)(Sz,{field:e,value:t,onChange:n})}function Sz({field:e,value:t,onChange:n}){let a=e.kind==="radio",r=a?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(a)return n(i.value);let l=r.includes(i.value)?r.filter(s=>s!==i.value):[...r,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,ne.jsxs)("div",{className:"hb-form-field",role:a?"radiogroup":"group","aria-label":e.label,children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=r.includes(i.value);return(0,ne.jsxs)("button",{type:"button",role:a?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,ne.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Ip=S(I(),1);function QT(e){let t=1/0,n=-1/0;for(let a of e)for(let r of a)r!==null&&(t=Math.min(t,r),n=Math.max(n,r));return t===1/0?{low:0,high:0}:{low:t,high:n}}function WT(e,t,n){if(e===null)return"var(--hb-well)";let a,r;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));a=e<0?"--hb-warn":"--hb-good",r=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;a="--hb-accent",r=i===0?1:(e-t.low)/i}let o=Math.round(10+60*r);return`color-mix(in srgb, var(${a}) ${o}%, transparent)`}function Up(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var Ta=S(T(),1),Nz=6;function PT({title:e,rows:t,cols:n,values:a,unit:r,scale:o}){let[i,l]=(0,Ip.useState)(null),s=QT(a),c=n.length<=Nz;return(0,Ta.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,Ta.jsx)("div",{className:"hb-card-title",children:e}),(0,Ta.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,Ta.jsx)("span",{}),n.map((u,p)=>(0,Ta.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:u},p)),t.map((u,p)=>(0,Ta.jsxs)(Ip.Fragment,{children:[(0,Ta.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:u}),n.map((d,h)=>{let f=a[p][h];return(0,Ta.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:WT(f,s,o)},onClick:()=>l({row:p,col:h}),"aria-label":`${u}, ${d}: ${f===null?"no data":Up(f,r)}`,children:c&&f!==null?Up(f,r):""},h)})]},p))]}),i&&(0,Ta.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,Ta.jsx)("b",{children:Up(a[i.row][i.col],r)})]})]})}var JT=12;function t4(e,t){let n=e4(e.cols),a=e4(e.rows),r=Array.isArray(e.values)?e.values:[];if(!n.length||!a.length||!r.length)return t.drop("heatmap needs rows, cols and values");let o=U(n,JT,t,"cols"),i=[],l=[];if(a.forEach((u,p)=>{let d=r[p];if(!Array.isArray(d)){t.at("values").at(p).drop(`no values for row "${u}"`);return}if(d.length<o.length){t.at("values").at(p).drop(`row "${u}" has ${d.length} values, the heatmap has ${o.length} columns`);return}i.push(u),l.push(o.map((h,f)=>L(d[f])))}),!i.length)return t.drop("heatmap has no usable row");let s=U(i,JT,t,"rows"),c=l.slice(0,s.length);return _({type:"heatmap",title:D(e.title,80),rows:s,cols:o,values:c,unit:D(e.unit,12),scale:Tz(e.scale,c)})}function e4(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let a=lr(n,24);a!==void 0&&t.push(a)}return t}function Tz(e,t){return e==="sequential"||e==="diverging"?e:t.some(a=>a.some(r=>r!==null&&r<0))?"diverging":"sequential"}function n4(e,t,n,a){let r=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return r.forEach((i,l)=>{let s=we(i?.url)??we(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(_({url:s,caption:M([i.caption,i.alt,i.title],120),source:M([i.source,i.credit],60),...Xe(i,t.at("images").at(l),n,a)}))}),o.length?_({type:"images",title:D(e.title,60),images:U(o,12,t,"photos")}):t.drop("images has no https photo")}var Az=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],Cz=3,Ez=6,Mz=3;function Gc(e,t,n,a){let r=e.type,o=te([e.children,e.items,e.blocks,e.content])??[],l=n>(r==="section"||r==="columns"?0:1),s=l?n:n+1,c=[];if(o.forEach((d,h)=>{c.push(...a(d,t.at("children").at(h),s))}),!c.length)return t.drop(`${r} has no children it can draw`),[];let u=M([e.title,e.label],60);if(l)return t.drop(`${r} nested too deep; drawn in place`),r==="section"&&u?[{type:"heading",text:u},...c]:c;if(r==="section"){let d=e.collapsed===!0,h=u;return!h&&d&&(h="Details"),[_({type:"section",title:h,collapsed:d,children:c})]}if(r==="columns")return c.length===1?c:[{type:"columns",children:U(c,Mz,t,"children")}];let p=c.find(d=>Az.includes(d.type));return r==="row"&&p?(t.drop(`a ${p.type} can't sit in a row; drawn as a stack`),c):c.length===1?c:r==="row"?(c=U(c,Cz,t,"children"),[{type:"row",children:c}]):(c=U(c,Ez,t,"children"),[{type:"grid",children:c}])}var Rz=6,Bz=30,Oz=999;function Ug(e,t,n,a,r=!1){let o=te([e.tabs,e.items])??[],i=n>0||r,l=[];for(let s=0;s<o.length;s++){let c=zz(o[s],t.at("tabs").at(s),n,a);if(c&&(l.push(c),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:U(l,Rz,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function zz(e,t,n,a){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let r=M([e.label,e.title],Bz);if(!r)return t.drop("tab needs a label");let o=_z(te([e.children,e.items,e.blocks,e.content])??[],t,n,a);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=Oz?{label:r,children:o,badge:i}:{label:r,children:o}}function _z(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?r.push(...Ug(o,l,0,a,!0)):r.push(...a(o,l,n))}),r}var Li=S(I(),1);var Fr=S(T(),1);function Dz(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function a4({labels:e,badges:t=[],panel:n}){let a=(0,Li.useContext)(Bo),r=(0,Li.useContext)(cr),[o,i]=ha({door:"identity",initial:()=>0,revive:p=>Number.isInteger(p)&&p>=0?p:null,stored:p=>p}),l=o<e.length?o:0,s=(0,Li.useRef)([]),c=(0,Li.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,Fr.jsxs)("div",{className:"hb-tabs",children:[(0,Fr.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:p=>{let d=Dz(l,e.length,p.key);d!==l&&(p.preventDefault(),i(d),s.current[d]?.focus())},children:e.map((p,d)=>(0,Fr.jsxs)("button",{type:"button",role:"tab",id:`${c}-tab-${d}`,"aria-controls":`${c}-panel`,"aria-selected":d===l,tabIndex:d===l?0:-1,className:d===l?"hb-tab hb-tab-on":"hb-tab",ref:h=>{s.current[d]=h},onClick:()=>i(d),"aria-label":t[d]?`${p}, ${t[d]} open`:void 0,children:[(0,Fr.jsx)(F,{text:p}),t[d]?(0,Fr.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[d]}):null]},d))}),(0,Fr.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${c}-panel`,"aria-labelledby":`${c}-tab-${l}`,children:a===null?Vr(n(l)):(0,Fr.jsx)(cr.Provider,{value:`${r}/${l}`,children:Vr(n(l))})},l)]})}var Yc=S(I(),1);var r4=[1,3,8,4,6];function o4(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Ig(e.title)===null?"none":"initial"}function Ig(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function i4(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let a of t)n=(n*31+a.codePointAt(0))%1000003;return`var(--hb-chart-${r4[n%r4.length]})`}var ue=S(T(),1);function l4({title:e,ranked:t,items:n,max:a}){let r=n.some(i=>i.bar!==void 0),o=a??Math.max(0,...n.map(i=>i.bar??0));return(0,ue.jsxs)("div",{className:r?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,ue.jsx)("div",{className:"hb-list-heading",children:(0,ue.jsx)(F,{text:e})}),n.map((i,l)=>(0,ue.jsx)(Lz,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function Lz({item:e,rank:t,ceiling:n,id:a}){let{send:r}=(0,Yc.useContext)(ce),{externalResources:o,chatActions:i}=(0,Yc.useContext)(J),l=jt(),s=qe({info:e.info,title:e.infoTitle??e.title,id:a}),[c,u]=(0,Yc.useState)(!1),p=o4(e,t!==null,c||!l),d=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,h=(0,ue.jsxs)(ue.Fragment,{children:[t!==null&&(0,ue.jsx)("span",{className:"hb-list-rank",children:t}),p==="image"&&(0,ue.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),p==="icon"&&e.icon&&(0,ue.jsx)("span",{className:"hb-list-icon",children:(0,ue.jsx)(fe,{name:e.icon,size:17,stroke:2.2})}),p==="initial"&&(0,ue.jsx)("span",{className:"hb-list-initial",style:{background:i4(e.title)},"aria-hidden":"true",children:Ig(e.title)}),(0,ue.jsxs)("span",{className:"hb-list-body",children:[(0,ue.jsx)("span",{className:"hb-list-title",children:(0,ue.jsx)(F,{text:e.title})}),e.subtitle&&(0,ue.jsx)("span",{className:"hb-list-subtitle",children:(0,ue.jsx)(F,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,ue.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,ue.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,ue.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${d}%`}})}),e.value&&(0,ue.jsx)("span",{className:"hb-list-value",children:(0,ue.jsx)(F,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,ue.jsx)(Hz,{})]});if(e.run||o&&e.url){let f=e.run,x=f?(0,ue.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>r(f):void 0,children:h}):(0,ue.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:h});return s.has?(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("div",{className:"hb-list-split",children:[x,s.mark]}),s.peek]}):(0,ue.jsxs)(ue.Fragment,{children:[x,s.peek]})}return(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[h,s.mark]}),s.peek]})}function Hz(){return(0,ue.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ue.jsx)("path",{d:"M9 6l6 6-6 6"})})}var Ca=S(I(),1);var jp=S(I(),1);function Gp(e,t){let n=e.getContext?.("2d");if(!n)return null;let a=window.devicePixelRatio||1,r=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(r*a),e.height=Math.round(o*a),n.setTransform(a,0,0,a,0,0),{ctx:n,width:r,height:o}}function Hi(e,t){let n=e.style.color;e.style.color=`var(${t})`;let a=getComputedStyle(e).color;return e.style.color=n,a}function Yp(){let[e,t]=(0,jp.useState)(0);return(0,jp.useEffect)(()=>{let n=()=>t(o=>o+1),a=typeof MutationObserver>"u"?null:new MutationObserver(n);a?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let r=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return r?.addEventListener?.("change",n),()=>{a?.disconnect(),r?.removeEventListener?.("change",n)}},[]),e}var Aa={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function $z([e,t,n],a,r){let o=e*Math.cos(a)+n*Math.sin(a),i=-e*Math.sin(a)+n*Math.cos(a);return{x:o,y:t*Math.cos(r)-i*Math.sin(r),depth:t*Math.sin(r)+i*Math.cos(r)}}function s4(e,t,n,a,r,o){let i=e*Aa.thick+(e-1)*Aa.gap+Aa.open,l=Math.hypot(Aa.width,Aa.depth+Aa.pull),s=Math.min(r*.6/l,o*.9/(i*Math.cos(a)+l*Math.sin(a))),c=r*.36,u=o/2,p=([x,v,b])=>{let m=$z([x,v-i/2,b],n,a);return{x:c+m.x*s,y:u-m.y*s}},d=Aa.width/2,h=Aa.depth/2,f=0;return Array.from({length:e},(x,v)=>{let b=(t[v]??0)*Aa.pull,m=Aa.open*(t[v]??0)/2,g=f+m,y=g+Aa.thick;f=y+Aa.gap+m;let w=(E,$)=>({corners:E.map(p),strength:$}),k=[],N=Math.sin(n)>0?-d:d;Math.sin(n)!==0&&k.push(w([[N,g,b-h],[N,g,b+h],[N,y,b+h],[N,y,b-h]],.62)),k.push(w([[-d,g,b+h],[d,g,b+h],[d,y,b+h],[-d,y,b+h]],.5));let B=w([[-d,y,b-h],[d,y,b-h],[d,y,b+h],[-d,y,b+h]],.22);k.push(B);let O=B.corners.reduce((E,$)=>$.x>E.x?$:E);return{faces:k,label:{x:O.x+12,y:O.y+2}}})}function Uz(e,t,n){let a=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let i=e[r],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(a=!a)}return a}function c4(e,t,n){for(let a=e.length-1;a>=0;a--)if(e[a].faces.some(r=>Uz(r.corners,t,n)))return a;return null}var We=S(T(),1),u4=40,Iz=28,jz=30,Gz=340,Yz={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},d4=e=>e*Math.PI/180;function p4({title:e,caption:t,layers:n}){let a=(0,Ca.useRef)(null),r=(0,Ca.useRef)([]),o=(0,Ca.useRef)(null),[i,l]=(0,Ca.useState)(0),[s,c]=(0,Ca.useState)(Iz),u=qz(i,n.length),p=en(a),d=Yp(),h=n[i],f=k=>l(Math.max(0,Math.min(n.length-1,k))),x=k=>c(N=>Math.max(-u4,Math.min(u4,N+k)));(0,Ca.useEffect)(()=>{let k=a.current,N=k&&Gp(k);!k||!N||(r.current=s4(n.length,u,d4(s),d4(jz),N.width,N.height),Xz(N.ctx,k,N.width,N.height,r.current,n.map(B=>B.tone),n.map(B=>B.label),u))},[u,s,p,d,n]);function v(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function b(k){if(!o.current)return;let N=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(N)},x(N*.5)}function m(k){if(o.current&&o.current.moved<5){let N=k.currentTarget.getBoundingClientRect(),B=c4(r.current,k.clientX-N.left,k.clientY-N.top);B!==null&&f(B)}o.current=null}function g(k){let N={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>f(i+1),ArrowDown:()=>f(i-1)};N[k.key]&&(k.preventDefault(),k.stopPropagation(),N[k.key]())}function y(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),f(i+(k.key==="ArrowRight"?1:-1)))}let w=h.note?` ${h.note.replace(/\*\*/g,"")}`:"";return(0,We.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,We.jsx)("div",{className:"hb-card-title",children:e}),(0,We.jsxs)("div",{className:"hb-layers-body",children:[(0,We.jsxs)("div",{className:"hb-layers-stage",children:[(0,We.jsx)("canvas",{ref:a,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${h.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:v,onPointerMove:b,onPointerUp:m,onPointerCancel:()=>{o.current=null},onKeyDown:g}),(0,We.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,We.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,We.jsxs)("div",{className:"hb-layers-side",onKeyDown:y,children:[(0,We.jsxs)("div",{className:"hb-steps-head",children:[(0,We.jsx)("div",{className:"hb-steps-title",children:h.label}),(0,We.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,We.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:h.note&&(0,We.jsx)("p",{className:"hb-steps-text",children:(0,We.jsx)(F,{text:h.note})})}),(0,We.jsx)("div",{className:"hb-steps-foot",children:(0,We.jsxs)("div",{className:"hb-steps-moves",children:[(0,We.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>f(i-1),children:"Back"}),(0,We.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>f(i+1),children:"Next"})]})}),(0,We.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,N)=>(0,We.jsx)("li",{children:(0,We.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":N===i,onClick:()=>f(N),children:k.label})},N))})]})]})]})}function qz(e,t){let[n,a]=(0,Ca.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),r=(0,Ca.useRef)(n);return r.current=n,(0,Ca.useEffect)(()=>{let o=Array.from({length:t},(c,u)=>u===e?1:0);if(os()||typeof requestAnimationFrame!="function")return a(o);let i=r.current,l=performance.now(),s=requestAnimationFrame(function c(u){let p=Math.min(1,(u-l)/Gz),d=p<.5?2*p*p:1-(-2*p+2)**2/2;a(o.map((h,f)=>(i[f]??0)+(h-(i[f]??0))*d)),p<1&&(s=requestAnimationFrame(c))});return()=>cancelAnimationFrame(s)},[e,t]),n}function Xz(e,t,n,a,r,o,i,l){let s=Hi(t,"--hb-surface"),c=Hi(t,"--hb-ink"),u=Hi(t,"--hb-accent"),p=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,a),e.lineWidth=1,e.textBaseline="middle",r.forEach((d,h)=>{let f=(l[h]??0)>.5,x=f?u:Hi(t,Yz[o[h]]);d.faces.forEach((v,b)=>{let m=b===d.faces.length-1;e.beginPath(),v.corners.forEach((g,y)=>y?e.lineTo(g.x,g.y):e.moveTo(g.x,g.y)),e.closePath(),e.shadowColor=u,e.shadowBlur=f&&m?18*(l[h]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=m&&f?.45:v.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=c,e.stroke()}),e.globalAlpha=f?1:.65,e.fillStyle=f?u:c,e.font=`${f?700:600} 12.5px ${p}`,e.fillText(i[h],d.label.x,d.label.y)}),e.globalAlpha=1}var Vz=["blue","amber","green","violet","accent","grey"];function h4(e,t){let n=[];return(te([e.layers,e.levels])??[]).forEach((a,r)=>{let o=M([a?.label,a?.title,a?.name],24);if(!o)return t.at("layers").at(r).drop("layer needs a label");let i=Vz.includes(a.tone)?a.tone:"blue";n.push(_({label:o,tone:i,note:M([a.note,a.text,a.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):_({type:"layers",title:D(e.title,80),caption:D(e.caption,200),layers:U(n,12,t,"layers")})}var Kz=12;function f4(e,t,n,a){let r=te([e.items,e.rows]);if(!r)return t.drop("list needs items");let o=[];if(r.forEach((s,c)=>{let u=Fz(s);if(!u){t.at("items").at(c).drop("row has no title");return}if(De(u.run)){t.at("items").at(c).drop(xn);return}o.push({...u,...Xe(s,t.at("items").at(c),n,a)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return _({type:"list",title:M([e.title],60),ranked:i,max:l,items:U(o,Kz,t,"rows")})}function Fz(e){if(typeof e=="string"){let o=M([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label],80),n=t??M([e.text],160);if(!n)return null;let a=t?e.text:void 0,r=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return _({title:n,subtitle:it([e.subtitle,e.description,e.detail,e.note,a],160),value:Zz(e,r),bar:r,icon:Eo(e.icon),image:we(e.image),run:M([e.run],300),url:we(e.url)})}function Zz(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let a=$r([e[n]],30);if(a!==void 0)return a}return t===void 0?void 0:$r([t],30)}var Z=S(T(),1);function Qz(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let a=1;a<n.length;a++)if(e<n[a].at)return(a-1+(e-n[a-1].at)/(n[a].at-n[a-1].at))/(n.length-1);return 1}function Wz(e,t,n){let a=e===null?"no data":A(e,n);if(t===null)return e===null?"no data / no data":`${a} / no data`;let r=A(t),o=A(t,n);return!n||o!==r&&o!==`${r} ${n}`?`${a} / ${o}`:`${e===null?a:A(e)} / ${r} ${n}`}function Pz(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function Jz(e,t,n="good",a=1/0){if(e===null)return n;let r=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!r.length)return n;let o=0,i;for(let l of r){let s=Math.min(l.at,a);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var ls=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),$i=e=>`${Math.round(e*1e4)/100}%`;function e_(e,t){let n=[],a=0;for(let r of[...e].sort((o,i)=>o.at-i.at)){if(!r.tone)continue;let o=Math.max(a,ls(r.at,t));o>a&&n.push({from:a,to:o,tone:r.tone}),a=o}return n}function g4({title:e,value:t,goal:n,unit:a,steps:r,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:c=[]}){let u=s.length?s:[],p=u.length?[]:r,d=o==="circle"||o==="dashboard",h=d?ls(t,n):Qz(t,n,p),f=Pz(t,n),x=Jz(t,u,l??"good",n??1/0);return(0,Z.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,Z.jsxs)("div",{className:"hb-progress-head",children:[(0,Z.jsx)("span",{className:"hb-progress-icon",children:(0,Z.jsx)(fe,{name:"trophy",size:19,stroke:2.2})}),(0,Z.jsx)("span",{className:"hb-card-title",children:e}),(0,Z.jsxs)("span",{className:"hb-progress-amount",children:[(0,Z.jsx)(fe,{name:"flame",size:15,stroke:2.2}),Wz(t,n,a)]}),i&&!d&&(0,Z.jsxs)("span",{className:"hb-progress-pct",children:[f,"%"]})]}),d?(0,Z.jsx)(i_,{shape:o,share:h,percent:i?f:null,marks:u,segments:c,goal:n}):c.length?(0,Z.jsx)(a_,{segments:c,goal:n,unit:a}):p.length?(0,Z.jsx)(r_,{steps:p,value:t,share:h,unit:a}):(0,Z.jsx)(t_,{share:h,marks:u,goal:n,unit:a})]})}function t_({share:e,marks:t,goal:n,unit:a}){let r=e_(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:o,children:[r.map((l,s)=>(0,Z.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:$i(l.from),width:$i(l.to-l.from)}},s)),(0,Z.jsx)("span",{className:"hb-progress-fill",style:{width:$i(e)}})]}),t.map((l,s)=>(0,Z.jsx)("span",{className:"hb-progress-mark",style:{left:$i(ls(l.at,n))}},s)),(0,Z.jsx)(n_,{marks:t,goal:n,unit:a})]});return t.length?(0,Z.jsx)("div",{className:"hb-progress-line",children:i}):i}function n_({marks:e,goal:t,unit:n}){let a=e.filter(r=>r.label!==void 0);return a.length?(0,Z.jsx)("div",{className:"hb-progress-mark-labels",children:a.map((r,o)=>(0,Z.jsx)("span",{style:{left:$i(Math.min(.96,Math.max(.04,ls(r.at,t))))},children:typeof r.label=="number"?A(r.label,n):r.label},o))}):null}function a_({segments:e,goal:t,unit:n}){let a=0,r=e.map((o,i)=>{let l=a;return a=Math.min(1,a+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:a-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:r.filter(o=>o.width>0).map(o=>(0,Z.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:$i(o.left),width:$i(o.width)}},o.key))}),r.some(o=>o.label)&&(0,Z.jsx)("div",{className:"hb-legend",children:r.filter(o=>o.label).map(o=>(0,Z.jsxs)("span",{className:"hb-legend-item",children:[(0,Z.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,Z.jsx)("span",{className:"hb-legend-value",children:A(o.value,n)})]},o.key))})]})}function r_({steps:e,value:t,share:n,unit:a}){let r=e.length,o=`${50/r}%`,i=(r-1)/r*100;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:"hb-progress-nodes",children:[(0,Z.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,Z.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let c=t!==null&&t>=l.at;return(0,Z.jsx)("span",{className:c?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/r*100}%`},children:(0,Z.jsx)(fe,{name:c?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,Z.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${r}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,Z.jsx)("span",{children:typeof l.label=="number"?A(l.label,a):l.label},s))})]})}var is=50;function b4(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function o_(e){return 2*Math.PI*is*(e==="dashboard"?270/360:1)}function m4(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function i_({shape:e,share:t,percent:n,marks:a,segments:r,goal:o}){let i=o_(e),l=e==="dashboard"?(0,Z.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,Z.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:is}),s=0,c=r.map(u=>{let p=s;return s=Math.min(1,s+(o===null?0:Math.max(0,u.value/o))),{from:p,to:s,tone:u.tone??"good"}});return(0,Z.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,Z.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,c.length?c.filter(u=>u.to>u.from).map((u,p)=>(0,Z.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${u.tone}`,cx:"60",cy:"60",r:is,transform:m4(e),strokeDasharray:`${i*(u.to-u.from)} ${i}`,strokeDashoffset:-i*u.from},p)):(0,Z.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:is,transform:m4(e),strokeDasharray:`${i*t} ${i}`}),a.map((u,p)=>{let[d,h]=b4(ls(u.at,o),is-9,e),[f,x]=b4(ls(u.at,o),is+9,e);return(0,Z.jsx)("line",{className:"hb-progress-ring-mark",x1:d,y1:h,x2:f,y2:x},p)})]}),n!==null&&(0,Z.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var l_={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},s_={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function jg(e){return typeof e=="string"?l_[e.toLowerCase()]:void 0}function c_(e){return typeof e=="string"?s_[e.toLowerCase()]:void 0}function u_(e,t){let n=D(e?.label,28)??L(e?.label),a=L(e?.at);return n==null||a===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:a}}function d_(e,t){let n=L(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let a=D(e?.label,28)??L(e?.label);return _({at:n,label:a===null?void 0:a,tone:jg(e?.tone)})}function p_(e,t){let n=L(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):_({value:n,label:D(e?.label,28),tone:jg(e?.tone)})}function x4(e,t){let n=D(e.title,40);if(!n)return t.drop("progress needs a title");let a=L(e.value);if(a===null&&e.value!==null)return t.drop("progress needs a numeric value");let r=L(e.goal);if(r===null&&e.goal!==null||r!==null&&r<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((p,d)=>{let h=d_(p,t.at("thresholds").at(d));h&&o.push(h)}),o.sort((p,d)=>p.at-d.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((p,d)=>{let h=u_(p,t.at("steps").at(d));h&&l.push(h)}),l.sort((p,d)=>p.at-d.at));let c=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((p,d)=>{let h=p_(p,t.at("segments").at(d));h&&c.push(h)}),_({type:"progress",title:n,value:a,goal:r,unit:D(e.unit,12),shape:c_(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:jg(e.tone),steps:U(l,6,t,"checkpoints"),thresholds:o.length?U(o,6,t,"thresholds"):void 0,segments:c.length?U(c,5,t,"segments"):void 0})}var y4=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,h_=4,f_=8,b_=3,m_=1e3,g_=60,x_=10;function v4(e,t){let n=y_(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let a=new Set([n.name]),r=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[u,p]of Object.entries(o)){let d=L(p);if(!y4.test(u)||Oo(u)||a.has(u)||d===null){t.at("values").drop(`value "${u}" left out: a new name and a number, please`);continue}a.add(u),r.push([u,d])}let i=[];(te([e.inputs,e.sliders])??[]).forEach((u,p)=>{let d=Gm(u,t.at("inputs").at(p));if(d){if(a.has(d.id))return t.at("inputs").at(p).drop(`name "${d.id}" is used twice`);a.add(d.id),i.push(d)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((te([l.piles,l.series,e.piles,e.series])??[]).forEach((u,p)=>{let d=v_(u,a,t.at("view").at("piles").at(p));d&&s.push(d)}),!s.length)return t.drop("simulate has no pile it can work out");let c=L(l.per);return _({type:"simulate",title:M([e.title],80),t:n,inputs:U(i,h_,t,"inputs"),values:U(r,f_,t,"values"),view:l.kind==="chart"?"chart":"dots",per:c!==null&&c>0?c:void 0,start:D(l.start,40),piles:U(s,b_,t,"piles"),unit:D(e.unit,12),source:D(e.source,120)})}function y_(e){if(!e||typeof e!="object")return null;let t=D(e.name,24),n=L(e.to);if(!t||!y4.test(t)||Oo(t)||n===null||n<=0)return null;let a=L(e.step),r=Math.max(a!==null&&a>0?a:1,n/m_),o=L(e.speed),i=o!==null&&o>0?Math.min(g_,n/o):x_;return _({name:t,to:n,step:r,unit:D(e.unit,12),seconds:i})}function v_(e,t,n){let a=M([e?.name,e?.label],40),r=M([e?.formula,e?.expr],300);if(!a||!r)return n.drop("pile needs a name and a formula");try{let o=ur(dr(r)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return _({name:a,formula:r,adds:M([e.adds],40)})}var ln=S(I(),1);var qc=S(I(),1);function Gg(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function w4(e,t){let n=[];for(let a=0;a*t<=e+1e-9;a++)n.push(Gg(a*t,t));return n}function qp(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function k4(e,t){return t>0?e!==void 0&&t/e<=600?e:qp(t/(e===void 0?150:600)):e??1}function S4(e,t,n,a){let o=[t,...n.slice(0,a+1)].findIndex(i=>e<i);return o<0?a+1:o}var on=S(T(),1),w_=280,k_=14;function N4({piles:e,amounts:t,start:n,per:a,most:r,playing:o,unit:i,label:l}){let s=t.map(p=>Math.max(0,Math.round((p??0)/a))),c=Math.max(0,Math.round(n/a)),u=Math.max(1,...r.map(p=>Math.round(p/a)));return(0,on.jsxs)(on.Fragment,{children:[(0,on.jsx)("div",{className:"hb-sim-piles",children:e.map((p,d)=>(0,on.jsx)(S_,{k:d,name:p.name,amount:t[d],counts:s,startDots:c,tallest:u,playing:o,unit:i},d))}),(0,on.jsxs)("div",{className:"hb-legend",children:[(0,on.jsxs)("span",{className:"hb-legend-item",children:[(0,on.jsx)("i",{className:"hb-legend-dot",style:{background:oe(0)}}),`${l??"Start"} (a dot is ${A(a,i,{full:!0})})`]}),e.map((p,d)=>(0,on.jsxs)("span",{className:"hb-legend-item",children:[(0,on.jsx)("i",{className:"hb-legend-dot",style:{background:oe(d+1)}}),p.adds??p.name]},d))]})]})}function S_({k:e,name:t,amount:n,counts:a,startDots:r,tallest:o,playing:i,unit:l}){let s=(0,qc.useRef)(null),c=(0,qc.useRef)([]),u=en(s),p=Yp(),d=a[e],h=Math.max(20,Math.floor(u/k_)),f=u/h,x=Math.ceil(o/h)*f,v=n===null?"\u2013":A(n,l,{full:!0});return(0,qc.useEffect)(()=>{let b=s.current;if(!b)return;let m=i&&!os(),g=0,y=()=>{let w=Gp(b,x);if(!w)return;let k=performance.now(),N=[1,2,3,4].map(O=>Hi(b,`--hb-chart-${O}`));for(c.current.length=Math.min(c.current.length,d);c.current.length<d;)c.current.push(m?k:0);let B=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let O=0;O<d;O++){let E=Math.min(1,(k-c.current[O])/w_);E<1&&(B=!0),w.ctx.fillStyle=N[S4(O,r,a,e)],w.ctx.beginPath(),w.ctx.arc(O%h*f+f/2,w.height-(Math.floor(O/h)*f+f/2),f*.38*E,0,Math.PI*2),w.ctx.fill()}B&&(g=requestAnimationFrame(y))};return y(),()=>cancelAnimationFrame(g)},[d,a.join(),r,u,x,p]),(0,on.jsxs)("div",{className:"hb-sim-pile",children:[(0,on.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,on.jsx)("div",{className:"hb-sim-amount",children:v}),(0,on.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${v}, ${d} dots`})]})}var A4=S(I(),1);var Tn=S(T(),1),Xc=220,Zr={left:52,right:12,top:10,bottom:22};function C4({piles:e,lines:t,times:n,index:a,unit:r}){let o=(0,A4.useRef)(null),i=en(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(m=>m??0)),c=qp(s/4),u=Math.ceil(s/c)*c,p=qp(l/5),d=m=>Zr.left+m/l*(i-Zr.left-Zr.right),h=m=>Xc-Zr.bottom-m/u*(Xc-Zr.top-Zr.bottom),f=Array.from({length:Math.round(u/c)+1},(m,g)=>g*c),x=Array.from({length:Math.floor(l/p+1e-9)+1},(m,g)=>g*p),v=n[a],b=e.map((m,g)=>`${m.name} ${T4(t[g][a],r)}`).join(", ");return(0,Tn.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,Tn.jsxs)("svg",{width:"100%",height:Xc,viewBox:`0 0 ${i} ${Xc}`,role:"img","aria-label":`Line chart at ${A(v)}: ${b}`,children:[f.map(m=>(0,Tn.jsxs)("g",{children:[(0,Tn.jsx)("line",{x1:Zr.left,x2:i-Zr.right,y1:h(m),y2:h(m),className:"hb-sim-grid"}),(0,Tn.jsx)("text",{x:Zr.left-6,y:h(m)+4,textAnchor:"end",children:A(m,r)})]},m)),x.map(m=>(0,Tn.jsx)("text",{x:d(m),y:Xc-6,textAnchor:"middle",children:A(m)},m)),e.map((m,g)=>{let y=_o(t[g].slice(0,a+1).map((k,N)=>k===null?null:[d(n[N]),h(k)])),w=t[g][a];return(0,Tn.jsxs)("g",{style:{color:oe(g+1)},children:[y.map((k,N)=>(0,Tn.jsx)("polyline",{points:k.pts.map(([B,O])=>`${B.toFixed(1)},${O.toFixed(1)}`).join(" "),className:"hb-sim-line"},N)),w!==null&&(0,Tn.jsx)("circle",{cx:d(v),cy:h(w),r:4.5,className:"hb-sim-point"})]},g)})]}),(0,Tn.jsx)("div",{className:"hb-legend",children:e.map((m,g)=>(0,Tn.jsxs)("span",{className:"hb-legend-item",children:[(0,Tn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(g+1)}}),m.name,(0,Tn.jsx)("span",{className:"hb-legend-value",children:T4(t[g][a],r)})]},g))})]})}function T4(e,t){return e==null?"\u2013":A(e,t,{full:!0})}var at=S(T(),1);function M4(e){let{title:t,t:n,inputs:a,values:r,piles:o,unit:i,source:l}=e,s=(0,ln.useRef)(null),c=(0,ln.useRef)(n.to),[u,p]=ha({door:"identity",initial:()=>Object.fromEntries(a.map(C=>[C.id,C.value])),revive:C=>{if(!C||typeof C!="object"||Array.isArray(C))return null;let q=new Set(a.map(xe=>xe.id)),he={};for(let[xe,j]of Object.entries(C))q.has(xe)&&typeof j=="number"&&isFinite(j)&&(he[xe]=j);return he},stored:C=>C}),d=(0,ln.useMemo)(()=>new Map(Object.entries(u)),[u]),[h,f]=ha({door:"identity",field:"~view",initial:()=>e.view,revive:C=>C==="dots"||C==="chart"?C:null,stored:C=>C}),[x,v]=(0,ln.useState)(n.to),[b,m]=(0,ln.useState)(!1),g=(0,ln.useMemo)(()=>o.map(C=>dr(C.formula)),[o]),y=(0,ln.useMemo)(()=>new Map([...r,...d]),[r,d]),w=(0,ln.useMemo)(()=>w4(n.to,n.step),[n]),k=(0,ln.useMemo)(()=>E4(g,y,n.name,w),[g,y,n.name,w]),N=(0,ln.useMemo)(()=>{let C=new Map([...r,...a.map(he=>[he.id,he.max])]),q=E4(g,C,n.name,[n.to]);return g.map((he,xe)=>Math.max(0,q[xe][0]??0,...k[xe].map(j=>j??0)))},[g,r,a,k,n]),B=k4(e.per,N.reduce((C,q)=>C+q,0)),O=Math.round(x/n.step),E=k.map(C=>C[O]??null);T_(b,()=>m(!1),c,n,v),A_(s,b,()=>m(!1));function $(){if(b)return m(!1);c.current>=n.to&&(c.current=0,v(0)),m(!0)}function H(C){m(!1),c.current=C,v(C)}return(0,at.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,at.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,at.jsx)("div",{className:"hb-card-title",children:(0,at.jsx)(F,{text:t})}),(0,at.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,at.jsx)("button",{type:"button","aria-pressed":h==="dots",onClick:()=>f("dots"),children:"Dots"}),(0,at.jsx)("button",{type:"button","aria-pressed":h==="chart",onClick:()=>f("chart"),children:"Line chart"})]})]}),(0,at.jsxs)("div",{className:"hb-sim-controls",children:[(0,at.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:$,children:[(0,at.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,at.jsx)("path",{d:b?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),b?"Pause":"Play"]}),(0,at.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,at.jsxs)("span",{className:"hb-calc-head",children:[(0,at.jsx)("span",{className:"hb-calc-label",children:n.unit?N_(n.unit):n.name}),(0,at.jsx)("span",{className:"hb-calc-value",children:`${A(x)} of ${A(n.to)}`})]}),(0,at.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:C=>H(Number(C.target.value))})]}),a.map(C=>(0,at.jsx)(jm,{input:C,value:d.get(C.id)??C.value,onMove:q=>p({...u,[C.id]:q})},C.id))]}),h==="dots"?(0,at.jsx)(N4,{piles:o,amounts:E,start:k[0][0]??0,per:B,most:N,playing:b,unit:i,label:e.start}):(0,at.jsx)(C4,{piles:o,lines:k,times:w,index:O,unit:i}),l&&(0,at.jsx)(Wl,{text:l})]})}function N_(e){return e.charAt(0).toUpperCase()+e.slice(1)}function E4(e,t,n,a){let r=ep(Am);return e.map(o=>a.map(i=>vi(o,new Map(t).set(n,i),r)))}function T_(e,t,n,a,r){(0,ln.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(a.to,n.current+(s-o)/1e3*(a.to/a.seconds)),o=s,r(Gg(n.current,a.step)),n.current>=a.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function A_(e,t,n){(0,ln.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let a=new IntersectionObserver(([r])=>{r.isIntersecting||n()});return a.observe(e.current),()=>a.disconnect()},[t])}function R4(e,t){let n=te([e.items,e.steps])??[],a=[];return n.forEach((r,o)=>{let i=M([r?.title,r?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=L(r.tick);a.push(_({title:i,text:M([r.text,r.body,r.description],600),node:Mo(r.node),image:we(r.image),holds:C_(r.holds,t.at("items").at(o).at("holds")),send:r.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),a.length?_({type:"steps",title:D(e.title,80),for:Mo(e.for)??Mo(e.flow),items:U(a,12,t,"steps")}):t.drop("steps has no titled step")}function C_(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[a,r]of Object.entries(e).slice(0,10)){let o=Mo(a),i=o===void 0?void 0:_g(r,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var Vo=S(I(),1);var Kt=S(T(),1);function B4({title:e,for:t,items:n}){let a=jt(),[r,o]=(0,Vo.useState)(0),[i,l]=(0,Vo.useState)(()=>new Set),s=_k(),c=(0,Vo.useRef)(null),u=n[r],p=f=>o(Math.max(0,Math.min(n.length-1,f)));(0,Vo.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:r,from:c.current}),c.current=r},[t,n,r,s]),(0,Vo.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function d(f){if(f.key==="ArrowRight")p(r+1);else if(f.key==="ArrowLeft")p(r-1);else return;f.preventDefault()}let h=a&&u.image&&!i.has(r)?u.image:void 0;return(0,Kt.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:d,children:[(0,Kt.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,Kt.jsx)("div",{className:"hb-card-title",children:e}),(0,Kt.jsx)("span",{className:"hb-steps-place",children:`${r+1} of ${n.length}`})]}),(0,Kt.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,Kt.jsx)("div",{className:"hb-steps-title",children:u.title}),u.text&&(0,Kt.jsx)("p",{className:"hb-steps-text",children:(0,Kt.jsx)(F,{text:u.text})}),h&&(0,Kt.jsx)("img",{className:"hb-steps-photo",src:h,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(f=>new Set(f).add(r))},r)]}),(0,Kt.jsxs)("div",{className:"hb-steps-foot",children:[(0,Kt.jsx)("div",{className:"hb-steps-dots",children:n.map((f,x)=>(0,Kt.jsx)("button",{type:"button",className:x===r?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${f.title}`,"aria-current":x===r?"step":void 0,onClick:()=>p(x)},x))}),(0,Kt.jsxs)("div",{className:"hb-steps-moves",children:[(0,Kt.jsx)("button",{type:"button",className:"hb-pill",disabled:r===0,onClick:()=>p(r-1),children:"Back"}),(0,Kt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:r===n.length-1,onClick:()=>p(r+1),children:"Next"})]})]})]})}function O4(e,t){let n=L(e.count);if(n===null)return t.drop("streak needs a numeric count");let a=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let c=D(l?.label,4);if(!c){t.at("days").at(s).drop("day has no label");return}a.push(_({label:c,date:D(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=D(e.label,30)??"Current streak",i=D(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:U(a,7,t,"days")}}var Ft=S(T(),1);function E_(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function z4({count:e,label:t,unit:n,days:a}){return(0,Ft.jsxs)("div",{className:"hb-card hb-streak",children:[(0,Ft.jsxs)("div",{className:"hb-streak-head",children:[(0,Ft.jsxs)("div",{children:[(0,Ft.jsx)("div",{className:"hb-streak-label",children:t}),(0,Ft.jsxs)("div",{className:"hb-streak-count",children:[Gt(e,{digits:3})," ",(0,Ft.jsx)("span",{children:E_(e,n)})]})]}),(0,Ft.jsx)("span",{className:"hb-streak-medal",children:(0,Ft.jsx)(fe,{name:"star",size:24,stroke:2.4})})]}),a.length>0&&(0,Ft.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${a.length}, minmax(0, 1fr))`},children:a.map((r,o)=>(0,Ft.jsxs)("div",{className:r.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,Ft.jsx)("span",{className:"hb-streak-day-label",children:r.label}),r.done?(0,Ft.jsx)("span",{className:"hb-streak-done",children:(0,Ft.jsx)(fe,{name:"check",size:15,stroke:2.6})}):(0,Ft.jsx)("span",{className:"hb-streak-date",children:r.date??"\xB7"}),(0,Ft.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var M_=8,Yg=120,R_=["title","label","name","caption","text"],B_=["subtitle","value","text","caption","note","description"];function O_(e){let t=Hr(e,Yg);if(t===e)return t;let n=e.slice(0,Yg-1),a=n.search(/\s\S*$/);if(a>Yg/2)return t;let r=n.slice(0,Math.max(a,0)).replace(/[\s,;:.–—-]+$/,"");return r?`${r}\u2026`:""}function _4(e,t,n,a){let r=te([e.items,e.tiles]);if(!r)return t.drop("tiles needs items");let o=[];return r.forEach((i,l)=>{let s=z_(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(De(s.ask)||De(s.run)){t.at("items").at(l).drop(xn);return}o.push({...s,...Xe(i,t.at("items").at(l),n,a)})}),o.length?{type:"tiles",items:U(o,M_,t,"tiles")}:t.drop("tiles has no item with a title")}function z_(e){if(!e||typeof e!="object")return null;let t=R_.find(r=>D(e[r])!==void 0);if(!t)return null;let n=[];for(let r of B_){let o=lr(e[r],1/0);r!==t&&o!==void 0&&n.push(o)}let a=n.length&&O_(n.join(" \xB7 "))||void 0;return _({title:D(e[t],40),subtitle:a,image:we(e.image),icon:Eo(e.icon),ask:D(e.ask,300),run:D(e.run,300)})}var Vc=S(I(),1);var wt=S(T(),1),D4=[1,4,8,3,6];function L4({items:e}){return(0,wt.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,wt.jsx)(D_,{tile:t,wash:D4[n%D4.length],id:`items.${n}`},n))})}function __(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function D_({tile:e,wash:t,id:n}){let{send:a,fill:r}=(0,Vc.useContext)(ce),{chatActions:o}=(0,Vc.useContext)(J),i=jt(),l=qe({info:e.info,title:e.infoTitle??e.title,id:n}),[s,c]=(0,Vc.useState)(!1),u=__(e,a,r),p=`var(--hb-chart-${t})`,d=(0,wt.jsxs)(wt.Fragment,{children:[i&&e.image&&!s&&(0,wt.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),e.icon&&(0,wt.jsx)("span",{className:"hb-tile-icon",children:(0,wt.jsx)(fe,{name:e.icon,size:18,stroke:2.2})}),(0,wt.jsxs)("span",{className:"hb-tile-text",children:[(0,wt.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,wt.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),h={background:`linear-gradient(140deg, ${p}, color-mix(in srgb, ${p} 55%, #140c24))`},f=l.has&&!u?l.open:void 0,x=u?(0,wt.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?u:void 0,title:o?e.run:"No chat here.",style:h,children:d}):(0,wt.jsx)("div",{className:f?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:h,onClick:f,children:d});return l.has?(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,wt.jsx)(wa,{peek:l.peek})]}):x}var H4=12;function $4(e,t,n,a){let r=L_(e,t);if(!r)return t.drop("timeline needs groups");let o=[];return r.forEach(({group:i,at:l})=>{let s=te([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let c=[];if(s.forEach((u,p)=>{let d=H_(u);if(!d){l.at("items").at(p).drop("stop has no title");return}c.push({...d,...Xe(u,l.at("items").at(p),n,a)})}),!c.length){l.drop("group has no stop with a title");return}o.push({label:D(i.label,50)??"",items:U(c,12,l,"stops")})}),o.length?_({type:"timeline",title:D(e.title,60),groups:U(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function L_(e,t){if(Array.isArray(e.groups))return e.groups.map((a,r)=>({group:a,at:t.at("groups").at(r)}));let n=te([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function H_(e){if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label,e.activity,e.event],80),n=D(e.time,60),a=it([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>H4&&(t=n,n=void 0),t?_({time:n?.slice(0,H4),title:t,place:M([e.place,e.location],60),note:a,icon:Eo(e.icon)}):null}var kt=S(T(),1),qg=e=>`${Math.round(e)}\xB0`;function $_({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,kt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,kt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,kt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,kt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,a=t.flatMap((r,o)=>o?[", ",r]:[r]);return(0,kt.jsxs)("p",{className:"hb-brief-line",children:[a,n&&(0,kt.jsxs)(kt.Fragment,{children:[", and ",n]}),"."]})}function U4({greeting:e,date:t,place:n,temp:a,condition:r,high:o,low:i,sky:l,counts:s}){let c=[o!==void 0?`H ${qg(o)}`:null,i!==void 0?`L ${qg(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,kt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,kt.jsxs)("div",{className:"hb-brief-top",children:[(0,kt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,kt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,kt.jsx)("h2",{children:e})]}),a!==void 0&&(0,kt.jsxs)("div",{className:"hb-brief-wx",children:[(0,kt.jsx)("span",{className:"hb-brief-temp",children:qg(a)}),(0,kt.jsx)("span",{className:"hb-brief-sky",children:[r,c].filter(Boolean).join(" \xB7 ")})]})]}),(0,kt.jsx)($_,{counts:s})]})}var U_=["clear","cloud","rain","snow","storm","fog","night"],Xg=e=>{let t=L(e);return t!==null&&t>=0?Math.floor(t):0};function I4(e,t){let n=M([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let a=e.counts??{};return _({type:"briefing",greeting:n,date:M([e.date],40),place:M([e.place],60),temp:L(e.temp)??void 0,condition:M([e.condition],40),high:L(e.high)??void 0,low:L(e.low)??void 0,sky:U_.includes(e.sky)?e.sky:"clear",counts:{overdue:Xg(a.overdue),need:Xg(a.need),handled:Xg(a.handled)}})}var Ui=S(I(),1);var sn=S(T(),1);function I_({idea:e,group:t}){let{fill:n}=(0,Ui.useContext)(ce),{chatActions:a}=(0,Ui.useContext)(J),r=jt(),[o,i]=(0,Ui.useState)(!1);return(0,sn.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!a,onClick:a?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[r&&!o&&(0,sn.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,sn.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,sn.jsx)("small",{children:e.note})]})]})}function j_({group:e}){let{fill:t}=(0,Ui.useContext)(ce),{chatActions:n}=(0,Ui.useContext)(J);return(0,sn.jsxs)("article",{className:"hb-prep-group",children:[(0,sn.jsxs)("div",{className:"hb-prep-head",children:[(0,sn.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,sn.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,sn.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((a,r)=>(0,sn.jsx)(I_,{idea:a,group:e.title},r))}),e.ask&&(0,sn.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function j4({groups:e}){return(0,sn.jsxs)("div",{className:"hb-prep",children:[(0,sn.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,sn.jsx)(j_,{group:t},n))]})}function G4(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((a,r)=>{let o=M([a?.title],60),i=(Array.isArray(a?.ideas)?a.ideas:[]).map(c=>{let u=M([c?.title],40),p=we(c?.photo);return!u||!p||De(u)?null:_({title:u,note:M([c?.note],80),photo:p,link:we(c?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(r).drop("a group needs a title and 2-4 ideas");return}let l=M([a?.ask?.label],40),s=M([a?.ask?.text],160);n.push(_({title:o,date:M([a?.date],30),ideas:i,ask:l&&s&&!De(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var G_=["overdue","today","soon","open"],Y_=["closed","tracking","protected"],Y4=(e,t,n)=>(Array.isArray(e)?e:[]).map(a=>M([a],n)).filter(a=>!!a).slice(0,t);function q4(e){if(!e||typeof e!="object")return;let t=_({from:M([e.from],120),received:M([e.received],40),about:Y4(e.about,4,60),trail:Y4(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function X4(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((r,o)=>{let i=M([r?.id],40),l=M([r?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=M([r?.help],120),c=we(r?.link?.url),u=M([r?.link?.label],40);n.push(_({id:i,title:l,amount:M([r?.amount],20),state:G_.includes(r?.state)?r.state:"open",stateText:M([r?.stateText],60),help:s&&!De(s)?s:void 0,link:c&&u?{label:u,url:c}:void 0,details:q4(r?.details)}))});let a=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((r,o)=>{let i=M([r?.id],40),l=M([r?.title],80);if(!i||!l||!Y_.includes(r?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}a.push(_({id:i,title:l,amount:M([r?.amount],20),kind:r.kind,verb:M([r?.verb],30)??"",why:M([r?.why],120),reopen:r?.reopen===!0?!0:void 0,details:q4(r?.details)}))}),{type:"tracker",need:n,handled:a}}var Ea=S(I(),1);var K=S(T(),1),V4="hermes-genui.tracker.view",Vg="hermes-genui.tracker.handled";function Kg(e){try{return localStorage.getItem(e)}catch{return null}}function K4(e,t){try{localStorage.setItem(e,t)}catch{}}function F4({d:e}){return e?(0,K.jsxs)("details",{className:"hb-tr-details",children:[(0,K.jsx)("summary",{children:"Details"}),(0,K.jsxs)("dl",{children:[e.from&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"From"}),(0,K.jsx)("dd",{children:e.from})]}),e.received&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"Received"}),(0,K.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"About"}),(0,K.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"So far"}),(0,K.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function q_({card:e}){let{fill:t}=(0,Ea.useContext)(ce),{externalResources:n,chatActions:a}=(0,Ea.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,K.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,K.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,K.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,K.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,K.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,K.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!a,onClick:a?()=>t(e.help):void 0,children:e.help})]}),(0,K.jsx)(F4,{d:e.details})]})}function X_({row:e,onReopen:t}){let{trackerManagement:n}=(0,Ea.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,K.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,K.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,K.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,K.jsx)(F4,{d:e.details})]})}function Z4({need:e,handled:t}){let{rest:n}=(0,Ea.useContext)(ce),{trackerManagement:a}=(0,Ea.useContext)(J),[r,o]=(0,Ea.useState)(()=>a&&Kg(V4)==="done"?"done":"need"),[i,l]=(0,Ea.useState)([]),[s,c]=(0,Ea.useState)(!1),u=a?t.filter(f=>!i.includes(f.id)):t;(0,Ea.useEffect)(()=>{if(!a)return;let f=Number(Kg(Vg));K4(Vg,String(t.length)),Kg(Vg)!==null&&Number.isFinite(f)&&t.length>f&&f>0&&c(!0)},[t.length,a]);let p=f=>{o(f),a&&K4(V4,f)},d=f=>{a&&(l(x=>[...x,f]),n?.(`/assistant/items/${f}`,{method:"POST",body:{status:"suggested"}}))},h=e.some(f=>f.state==="overdue");return(0,K.jsxs)("div",{className:"hb-tr",children:[!a&&(0,K.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,K.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="need",onClick:()=>p("need"),children:["Needs you ",(0,K.jsx)("span",{className:`hb-tr-badge${h?" hb-tr-badge-red":""}`,children:e.length})]}),(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="done",onClick:()=>p("done"),children:["Handled ",(0,K.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${a&&s?" hb-tr-pulse":""}`,children:["\u2713 ",u.length]})]})]}),(0,K.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:r==="need"?e.length?e.map(f=>(0,K.jsx)(q_,{card:f},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):u.length?u.map(f=>(0,K.jsx)(X_,{row:f,onReopen:d},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var rt=S(T(),1);function Q4({title:e,groups:t}){return(0,rt.jsxs)("div",{className:"hb-card hb-timeline",children:[e&&(0,rt.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,a)=>(0,rt.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,rt.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((r,o)=>(0,rt.jsx)(V_,{stop:r,last:o===n.items.length-1,id:`groups.${a}.items.${o}`},o))]},a))]})}function V_({stop:e,last:t,id:n}){let a=qe({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),r=(0,rt.jsxs)("div",{className:a.has?"hb-stop hb-stop-open":"hb-stop",onClick:a.has?a.open:void 0,children:[(0,rt.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,rt.jsxs)("span",{className:"hb-stop-rail",children:[(0,rt.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,rt.jsx)(fe,{name:e.icon,size:12,stroke:2.4}):(0,rt.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,rt.jsx)("span",{className:"hb-stop-line"})]}),(0,rt.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,rt.jsxs)("div",{className:"hb-stop-title",children:[e.title,a.mark]}),e.place&&(0,rt.jsxs)("div",{className:"hb-stop-place",children:[(0,rt.jsx)(fe,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,rt.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,rt.jsxs)(rt.Fragment,{children:[r,a.peek]})}var Q=S(T(),1);var ss={chart:{read:Ep,Component:({block:e})=>(0,Q.jsx)(Fl,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:YN,Component:({block:e})=>(0,Q.jsx)(bN,{items:e.items})},source:{read:Rp,Component:({block:e})=>(0,Q.jsx)(Wl,{...e})},timeline:{read:$4,Component:({block:e})=>(0,Q.jsx)(Q4,{...e})},images:{read:n4,Component:({block:e})=>(0,Q.jsx)(HS,{block:e})},callout:{read:lT,Component:({block:e})=>(0,Q.jsx)(rN,{...e})},calendar_add:{read:PS,Component:({block:e})=>(0,Q.jsx)(QS,{...e})},person:{read:eN,Component:({block:e})=>(0,Q.jsx)(JS,{...e})},quote:{read:aN,Component:({block:e})=>(0,Q.jsx)(nN,{...e})},calendar:{read:ZS,Component:({block:e})=>(0,Q.jsx)(GS,{...e})},upnext:{read:cN,Component:({block:e})=>(0,Q.jsx)(sN,{...e})},weather:{read:dN,Component:({block:e})=>(0,Q.jsx)(uN,{...e})},widget:{read:nT,Component:({block:e})=>(0,Q.jsx)(iT,{block:e})},briefing:{read:I4,Component:({block:e})=>(0,Q.jsx)(U4,{...e})},tracker:{read:X4,Component:({block:e})=>(0,Q.jsx)(Z4,{...e})},prepared:{read:G4,Component:({block:e})=>(0,Q.jsx)(j4,{...e})},table:{read:zp,Component:({block:e})=>(0,Q.jsx)(kp,{...e})},list:{read:f4,Component:({block:e})=>(0,Q.jsx)(l4,{...e})},progress:{read:x4,Component:({block:e})=>(0,Q.jsx)(g4,{...e})},streak:{read:O4,Component:({block:e})=>(0,Q.jsx)(z4,{...e})},heatmap:{read:t4,Component:({block:e})=>(0,Q.jsx)(PT,{...e})},flip:{read:BT,Component:({block:e})=>(0,Q.jsx)(RT,{...e})},flow:{read:LT,Component:({block:e})=>(0,Q.jsx)(DT,{...e})},steps:{read:R4,Component:({block:e})=>(0,Q.jsx)(B4,{...e})},layers:{read:h4,Component:({block:e})=>(0,Q.jsx)(p4,{...e})},heading:{read:t2,Component:({block:e})=>(0,Q.jsx)(Qk,{text:e.text})},text:{read:n2,Component:({block:e})=>(0,Q.jsx)(Wk,{text:e.text})},stat:{read:Mp,Component:({block:e})=>(0,Q.jsx)(Ql,{item:e})},divider:{read:a2,Component:()=>(0,Q.jsx)(Pk,{})},badge:{read:r2,Component:({block:e})=>(0,Q.jsx)(Jk,{...e})},link:{read:o2,Component:({block:e})=>(0,Q.jsx)(jd,{...e})},image:{read:i2,Component:({block:e})=>(0,Q.jsx)(e2,{...e})},bar:{read:Yd,Component:({block:e})=>(0,Q.jsx)(Gd,{...e})},actions:{read:Xk,Component:({block:e})=>(0,Q.jsx)(Yk,{items:e.items})},button:{read:Vk,Component:({block:e})=>(0,Q.jsx)(qk,{...e})},tiles:{read:_4,Component:({block:e})=>(0,Q.jsx)(L4,{items:e.items})},cards:{read:bT,Component:({block:e})=>(0,Q.jsx)(dT,{...e})},tasks:{read:xT,Component:({block:e})=>(0,Q.jsx)(gT,{...e})},result:{read:wT,Component:({block:e})=>(0,Q.jsx)(vT,{...e})},suggestions:{read:ST,Component:({block:e})=>(0,Q.jsx)(kT,{...e})},checklist:{read:ET,Component:({block:e})=>(0,Q.jsx)(AT,{...e})},calculator:{read:zS,Component:({block:e})=>(0,Q.jsx)(OS,{...e})},simulate:{read:v4,Component:({block:e})=>(0,Q.jsx)(M4,{...e})},form:{read:GT,Component:({block:e})=>(0,Q.jsx)(ZT,{...e})},row:{read:Gc,Component:({block:e,draw:t})=>(0,Q.jsx)(RN,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Gc,Component:({block:e,draw:t})=>(0,Q.jsx)(zN,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Gc,Component:({block:e,draw:t})=>(0,Q.jsx)(BN,{children:t(e.children)})},columns:{read:Gc,Component:({block:e,draw:t})=>(0,Q.jsx)(ON,{children:t(e.children)})},tabs:{read:Ug,Component:({block:e,draw:t})=>(0,Q.jsx)(a4,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var ji=S(I(),1);var Ii=S(T(),1),K_="Pending\u2026";function W4({items:e}){let{send:t}=(0,ji.useContext)(ce),{chatActions:n}=(0,ji.useContext)(J),[a,r]=(0,ji.useState)(null),o=(0,ji.useRef)(0);return(0,Ii.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,Ii.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;r("pending");let c="unknown";try{let u=await t(i.run,{force:!0});typeof u=="string"&&Object.prototype.hasOwnProperty.call($a,u)&&(c=u)}catch{}s===o.current&&r(c)},children:[(0,Ii.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,Ii.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,Ii.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?a==="pending"?K_:a?$a[a]:"":""})]})}function Xp(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function us(e){return typeof e=="string"&&!!e.trim()&&e.length<=600}function cs(e){return typeof e=="string"&&/^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(e)}function P4(e){let t=new Set;for(let n of e){if(!Xp(n)||!cs(n.id)||t.has(n.id)||!us(n.label))return;t.add(n.id)}return t}function F_(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(e)||e.startsWith("0000"))return!1;let t=Date.parse(e);return Number.isFinite(t)&&new Date(t).toISOString()===e.slice(0,-1)+".000Z"}function Z_(e){let{actors:t,events:n}=e;if(!Array.isArray(t)||t.length<2||t.length>8||!Array.isArray(n)||!n.length||t.length+n.length>37)return!1;let a=P4(t);if(!a)return!1;let r=new Map,o=new Set,i="";for(let l of n){if(!Xp(l))return!1;let{id:s,label:c,at:u,sender:p,receiver:d,type:h,ref:f}=l;if(!cs(s)||o.has(s)||!us(c)||!F_(u)||u<i||!cs(p)||!cs(d)||!a.has(p)||!a.has(d)||p===d)return!1;if(h==="call"){if("ref"in l)return!1}else{if(h!=="response"&&h!=="retry"||!cs(f))return!1;let x=r.get(f);if(!x||(h==="retry"?x[0]!==p||x[1]!==d:x[0]!==d||x[1]!==p))return!1}h!=="response"&&r.set(s,[p,d]),o.add(s),i=u}return!0}function Q_(e){let{nodes:t,edges:n,failed:a}=e;if(!Array.isArray(t)||!Array.isArray(n)||!t.length||!n.length||t.length+n.length>37)return!1;let r=P4(t);if(!r||a!==void 0&&(typeof a!="string"||!r.has(a)))return!1;let o=new Set;for(let i of n){if(!Array.isArray(i)||i.length!==2||!i.every(s=>r.has(s)))return!1;let l=i.join(":");if(o.has(l))return!1;o.add(l)}return!0}function Fg(e){return typeof e=="string"&&/^\d{4}-\d\d-\d\d$/.test(e)&&!e.startsWith("0000")&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e}function W_(e){let{zone:t,calendar:n,items:a}=e;if(Object.keys(e).length!==8||n!=="all-days"||typeof t!="string"||t.length>80||!/^(UTC|[A-Z][a-z]+(?:\/[A-Za-z0-9_+-]+){1,2})$/.test(t)||!Array.isArray(a)||!a.length||a.length>36)return!1;try{new Intl.DateTimeFormat("en",{timeZone:t})}catch{return!1}let r=new Set,o=[];for(let i of a){if(!Xp(i)||!cs(i.id)||r.has(i.id)||!us(i.label))return!1;if(r.add(i.id),"at"in i){if(Object.keys(i).length!==3||!Fg(i.at))return!1;o.push(Date.parse(i.at))}else{if(Object.keys(i).length!==4||!Fg(i.start)||!Fg(i.end)||i.start>=i.end)return!1;o.push(Date.parse(i.start),Date.parse(i.end))}}return o.length>a.length&&Math.max(...o)-Math.min(...o)<=92*864e5}function J4(e){if(!(!Xp(e)||e.schema!==2||!us(e.finding)||!us(e.caveat)||!us(e.source))&&(e.kind==="sequence"&&Z_(e)||e.kind==="gantt"&&W_(e)||e.kind==="dependency"&&Q_(e)))return e}var fK=Object.keys(ss);function Vp(e){let t=e,n,a,r,o,i,l,s=new jl;Zg(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=$k(t.version),a=D(t.updated_at,40),r=P_(t.links,s.at("links")),o=hc(t.align),i=hc(t.text_align),l=J_(t.follow_ups,s.at("follow_ups"))),t=t.blocks),Zg(t)&&typeof t.type=="string"&&(t=[t]);let c=[];Array.isArray(t)&&t.forEach((p,d)=>{c.push(...Qg(p,s.at(d),0))});let u={blocks:c,dropped:s.dropped};if(e&&typeof e=="object"&&"pp_graph"in e&&"blocks"in e&&!("type"in e)){let p=J4(e.pp_graph);p&&!s.dropped.length&&c.length>3&&c.every(d=>d.type==="text")&&(u.graph=p)}return n!==void 0&&(u.version=n),a!==void 0&&(u.updatedAt=a),r!==void 0&&(u.links=r),o!==void 0&&(u.align=o),i!==void 0&&(u.textAlign=i),l!==void 0&&(u.followUps=l),u}function Wg(e){return e.align}function Pg(e){return e.text_align}function Zg(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function P_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=Hk(typeof r=="string"?r:r?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof r=="object"&&r!==null?D(r.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let a=U(n,3,t,"links");return a.length?a:void 0}function J_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=M([r?.label,r?.text],1/0),l=M([r?.run,r?.ask,r?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(De(l)){t.at(o).drop(xn);return}n.push({label:i,run:l})});let a=U(n,4,t,"follow-ups");return a.length?a:void 0}function Qg(e,t,n){if(!Zg(e))return t.drop("not a block object"),[];let a=e.type;if(qS()&&Pm(a,t))return[];let r=Object.hasOwn(ss,a)?ss[a]:void 0;if(!r)return t.drop(`unknown type "${a}"`),[];let o=r.read(e,t,n,Qg);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&bp.has(a)?t.at("info").drop(`${a} takes no details of its own`):i.length===1&&Object.assign(i[0],Xe(e,t,n,Qg));let l=hc(e.align);if(l)for(let c of i)Wg(c)===void 0&&Object.assign(c,{align:l});let s=hc(e.text_align);if(s)for(let c of i)Pg(c)===void 0&&Object.assign(c,{text_align:s});return i}var bt=S(I(),1);var eD=24,tD=8,Kp=(e,t,n)=>Math.max(t,Math.min(n,e));function eA(e,t,n,a,r=8,o=tD){let i=Math.max(t.left,a.left)+o,l=Math.max(t.top,a.top)+o,s=Math.min(t.left+t.width,a.left+a.width)-o,c=Math.min(t.top+t.height,a.top+a.height)-o,{width:u,height:p}=n,d=e.left+e.width/2,h=e.top+e.height/2,f=(m,g)=>m>=i&&g>=l&&m+u<=s&&g+p<=c,x=(m,g,y)=>f(g,y)?{side:m,left:g-t.left,top:y-t.top}:null,v=Kp(h-eD,l,c-p),b=Kp(d-u/2,i,s-u);return x("right",e.left+e.width+r,v)??x("left",e.left-r-u,v)??x("below",b,e.top+e.height+r)??x("above",b,e.top-r-p)}function tA(e){let t=e.find(_m),n=a=>a.type==="chart"||a.type==="table"&&a!==t||(a.type==="row"||a.type==="section")&&a.children.some(n);return e.some(n)?480:340}var Gi=S(T(),1);function rA(){let e=(0,bt.useContext)(Ei);(0,bt.useContext)(Xm);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Gi.jsx)(rD,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var nA=18,aA=({left:e,top:t,width:n,height:a})=>({left:e,top:t,width:n,height:a});function nD(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var aD=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function rD({open:e,onClose:t,onNoRoom:n}){let a=(0,bt.useRef)(null),r=(0,bt.useRef)(null),o=(0,bt.useId)(),[i,l]=(0,bt.useState)(null),s=(0,bt.useRef)(e.anchor);s.current=e.anchor,(0,bt.useLayoutEffect)(()=>{let d=a.current,h=d?.parentElement;if(!d||!h||!e.anchor.isConnected)return;let f=e.anchor.getBoundingClientRect(),x=h.getBoundingClientRect(),v=d.getBoundingClientRect(),b={left:0,top:0,width:window.innerWidth,height:window.innerHeight},m=eA(aA(f),aA(x),{width:v.width,height:v.height},b);if(!m){n(e.id);return}let g=m.side==="right"||m.side==="left",y=g?f.top+f.height/2-x.top-m.top:f.left+f.width/2-x.left-m.left,w={...m,notch:Kp(y,nA,(g?v.height:v.width)-nA)};l(k=>k&&aD(k,w)?k:w)});let[,c]=(0,bt.useReducer)(d=>d+1,0);(0,bt.useEffect)(()=>{let d=h=>{let f=a.current,x=f?.parentElement;x&&h.target instanceof Node&&x.contains(h.target)&&!f.contains(h.target)&&c()};return window.addEventListener("scroll",d,!0),window.addEventListener("resize",c),()=>{window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",c)}},[]);let u=i!==null;(0,bt.useLayoutEffect)(()=>{u&&r.current?.focus({preventScroll:!0})},[u]),(0,bt.useLayoutEffect)(()=>{let d=a.current;return()=>{let h=s.current;d?.contains(document.activeElement)&&h.isConnected&&h.focus({preventScroll:!0})}},[]),(0,bt.useEffect)(()=>{let d=Lo(),h=x=>{x.key!=="Escape"||!hr(d)||(x.stopImmediatePropagation(),t())},f=x=>{if(!hr(d))return;let v=x.target;v&&(a.current?.contains(v)||s.current.contains(v))||t()};return window.addEventListener("keydown",h),document.addEventListener("pointerdown",f,!0),()=>{window.removeEventListener("keydown",h),document.removeEventListener("pointerdown",f,!0),Ho(d)}},[t]);let p={width:tA(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Gi.jsxs)("div",{ref:a,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:p,children:[(0,Gi.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Gi.jsx)(sr.Provider,{value:nD(e.id),children:(0,Gi.jsx)(hp,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:r})})]})}var Ee=S(T(),1),oD=new Set(["heading","text","stat","callout"]);function iD({block:e}){let t=ss[e.type];if(!t)return null;let{Component:n}=t,a=(0,Ee.jsx)(Zp,{block:e,children:(0,Ee.jsx)(n,{block:e,draw:Fp})});return lD(e)?(0,Ee.jsx)(cD,{block:e,children:a}):a}function lD(e){return!!Wm(e).info?.length&&!bp.has(e.type)}function sD(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function cD({block:e,children:t}){let{info:n,infoTitle:a}=Wm(e),{has:r,mark:o,peek:i}=qe({info:n,title:a??sD(e),id:"block"});return r?(0,Ee.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var Zp=class extends yr.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,Ee.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function uD(e,t,n){let a=cm(e);if(a!==void 0)return qd(e,a),a;if(n){let r=l2(e);return qd(e,r),r}return qd(e,String(t)),t}function dD({block:e,flat:t}){let n=(0,yr.useContext)(sr),a=n===null?t:`${n}/${t}`;return(0,Ee.jsx)(sr.Provider,{value:a,children:(0,Ee.jsx)(pD,{block:e})})}function Fp(e){let t=new Map,n=e.some(a=>cm(a)!==void 0);return e.map((a,r)=>{let o=sm(a),i=t.get(o)??0;return t.set(o,i+1),(0,Ee.jsx)(dD,{block:a,flat:`${o}:${i}`},uD(a,r,n))})}function pD({block:e}){let{board:t,text:n}=G2(),a=Wg(e)??t??"left",r=oD.has(e.type)?Pg(e)??n??"left":"left",o=(0,Ee.jsx)(iD,{block:e});if(a==="left"&&r==="left")return o;let i=["hb-place"];return a!=="left"&&i.push(`hb-place-${a}`),r!=="left"&&i.push(`hb-ta-${r}`),(0,Ee.jsx)("div",{className:i.join(" "),...a!=="left"?{"data-align":a}:{},...r!=="left"?{"data-text-align":r}:{},children:o})}function oA({blocks:e,graph:t,boardAlign:n,boardTextAlign:a,live:r,boardFollowUps:o}){let i=hD(e)?[]:gD(e),l=(0,yr.useRef)(null);return(0,yr.useEffect)(()=>l.current?Bk(l.current):void 0,[]),(0,Ee.jsx)(ql,{board:n,text:a,children:(0,Ee.jsx)(zo.Provider,{value:Fp,children:(0,Ee.jsx)(DS,{boardRef:l,children:(0,Ee.jsxs)("div",{className:"hb-blocks",ref:l,children:[(0,Ee.jsx)(Ok,{children:t?(0,Ee.jsx)(Ck,{graph:t,lines:Vr(Fp(e)),children:(0,Ee.jsx)(Zp,{block:{type:"graph"},children:(0,Ee.jsx)(Ak,{graph:t})})}):Vr(Fp(e))}),!!o?.length&&(0,Ee.jsx)(W4,{items:o}),(i.length>0||r===!0)&&(0,Ee.jsx)(xD,{parts:i,live:r}),(0,Ee.jsx)(rA,{})]})})})})}function hD(e){return e.some(t=>t.type==="source")}var fD=8,bD=/^\d{4}-\d{2}-\d{2}$/;function mD(e){return e.replace(/\s+/g," ").trim()}function gD(e){let t=new Set,n=[],a=r=>{let o=r?mD(r):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let r of e)if(r.type==="source")if(r.items?.length)for(let o of r.items)a(o.label),a(o.accessed);else a(r.text);return n}function xD({parts:e,live:t}){let n=[],a=(r,o)=>{n.length&&n.push((0,Ee.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${r}-dot`)),n.push((0,Ee.jsx)(yr.Fragment,{children:o},r))};for(let[r,o]of e.entries()){if(r>=fD){a("more",(0,Ee.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}a(`part-${r}`,(0,Ee.jsx)("span",{className:bD.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&a("live",(0,Ee.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,Ee.jsx)("div",{className:"hb-provenance",children:n})}var yD="hb-standalone-state";function Qp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Kc(e){return Qp(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function iA(e,t){try{let n=e.querySelectorAll(`[id="${yD}"]`);if(n.length!==1)return;let a=n[0];if(a.tagName!=="SCRIPT"||a.getAttribute("type")!=="application/json")return;let r=JSON.parse(a.textContent??"");if(!Qp(r)||r.current!==!0||r.boardVersion!==1||!Object.hasOwn(r,"state")||!Qp(r.state)||Qp(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=Vp(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:r.state}catch{return}}var mt=S(T(),1),vD={send:async()=>"nowhere",fill:()=>{}},wD=Object.freeze({available:!1,status:"idle"}),lA=()=>wD,sA=()=>()=>{},cA=()=>"unavailable";function dA(e){let t=Kc(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,a]=(0,cn.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&a({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,mt.jsx)(kD,{...t},n.generation)}function kD(e){let{persistence:t}=e,[n]=(0,cn.useState)(()=>({})),[a,r]=(0,cn.useState)(void 0);return(0,cn.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(r(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,mt.jsx)(uA,{...e}):a===void 0?null:(0,mt.jsx)(uA,{...e,persistence:a===null?void 0:t,snapshotRead:a?.read})}function uA({data:e,remoteImages:t,coordinator:n,persistence:a,snapshotRead:r}){let[o]=(0,cn.useState)(()=>new Map),[i]=(0,cn.useState)(()=>new Xl(()=>n?.getSnapshot().available===!0));(0,cn.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,cn.useState)(()=>new Hp);(0,cn.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,c]=(0,cn.useState)(()=>new Set),[u]=(0,cn.useState)(()=>a!==void 0&&a.getStatus()!=="unavailable"),p=(0,cn.useSyncExternalStore)(a?.subscribe??sA,a?.getStatus??cA,cA),d=a===void 0?null:{read:r??(w=>a.read(w)),edit:(w,k)=>{let N=a.edit(w,k);return c(B=>{if(B.has(w)===!N)return B;let O=new Set(B);return N?O.delete(w):O.add(w),O}),N}},h=s.size>0,f=p==="unknown"?"Save unconfirmed":p==="unavailable"?h||u?"Local only":"":p==="saving"?h?"Saving\u2026 (some changes not saved)":"Saving\u2026":p==="failed"||h?"Not saved":p==="saved"?"Saved":"",x=(0,cn.useSyncExternalStore)(n?.subscribe??sA,n?.getSnapshot??lA,lA),v=Vp(e);if(v.blocks.length===0)return(0,mt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let b=x.available&&n!==void 0,m=b?{send:n.send,fill:w=>{n.fill(w)}}:vD,g=x.status,y=g==="idle"?"":g==="pending"?"Pending\u2026":$a[g];return(0,mt.jsx)(pr.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,mt.jsx)(J.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:b,completeDraftedForms:!1},children:(0,mt.jsxs)(ce.Provider,{value:m,children:[(0,mt.jsxs)("div",{className:"hb-standalone-action-status","data-status":g,children:[n&&(b||g!=="idle")&&(0,mt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[y&&`Board action: ${y}`,g==="pending"&&" Wait for this action to finish."]}),Kc(e)?(0,mt.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!b&&(0,mt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,mt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":p,children:`Board state: ${f}`}),(0,mt.jsx)(Ur.Provider,{value:d,children:(0,mt.jsx)(Bo.Provider,{value:o,children:(0,mt.jsx)(cr.Provider,{value:"",children:(0,mt.jsx)($p.Provider,{value:l,children:(0,mt.jsx)(Si.Provider,{value:i,children:(0,mt.jsx)(oA,{blocks:v.blocks,graph:v.graph,boardAlign:v.align,boardTextAlign:v.textAlign,boardFollowUps:v.followUps})})})})})})]})})})}var pA=new TextEncoder,SD=/[\uD800-\uDFFF]/u;function hA(e){if(SD.test(e))throw new Error("Invalid Unicode string");return e}function Fc(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return hA(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Fc(l.value,t,n+1))}return o}let a=Object.getPrototypeOf(e);if(a!==Object.prototype&&a!==null)throw new Error("Not a plain JSON object");let r=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");hA(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");r[o]=Fc(i.value,t,n+1)}return r}finally{t.delete(e)}}function ND(e){let t=JSON.stringify(e),a=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),r=pA.encode(t).length+a,o=pA.encode(JSON.stringify({state:e})).length;return r<=20480&&o<=32768}function Wp(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Fc(e);return ND(t)?t:null}catch{return null}}var Pp=class{constructor(t,n){this.transport=n;this.state=Wp(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:Wp(this.state);return a=>{if(!(n===null||!Object.hasOwn(n,a)))return Fc(n[a])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Fc(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let a=Object.assign(Object.create(null),this.state);a[t]=n;let r=Wp(a);return r===null?!1:(this.state=r,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=Wp(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,a){let r="unknown";try{r=await a(n)}catch{r="unknown"}this.finish(t,r)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let a=n==="saved"||n==="failed"?n:"unknown";if(a==="saved"&&this.dirty){this.dispatch();return}this.setStatus(a)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function fA(e,t){let n;try{if(t!==null&&typeof t=="object"){let a=t,r=a.saveState;if(typeof r=="function"){let o=r.bind(a);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new Pp(e,n)}var TD=500,bA=256*1024,AD=3e4;function mA(e){return typeof e=="string"&&e.length<=bA&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=bA}function Jg(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function CD(e){return e==="sent"||e==="blocked"?e:Jg(e)}function gA(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,a=new Set;function r(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!mA(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let c=!1,u,p=h=>{c||(c=!0,clearTimeout(u),a.delete(d),s(h))},d=()=>p("unknown");a.add(d),u=setTimeout(d,AD);try{let h=l(i);if(h===null||typeof h!="object"&&typeof h!="function"||typeof h.then!="function"){p("unknown");return}Promise.resolve(h).then(f=>p(o==="send"?CD(f):Jg(f)),d)}catch{d()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!mA(o))return"failed";let l=De(o),s=l||o.length>TD||i?.force!==!0&&o.length>jk,c=await r(s?"draft":"send",o);return l&&c==="drafted"?"blocked":c},async draft(o){let i=await r("draft",o);return i==="nowhere"?i:Jg(i)},dispose(){if(!n){n=!0;for(let o of[...a])o();a.clear(),t=void 0}}}}function xA(e){let t=gA(e),n=new Set,a=!1,r=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let c=!a&&t.available;if(!(o.status===s&&o.available===c)){o=Object.freeze({available:c,status:s});for(let u of[...n])if(n.has(u))try{u()}catch{}}}async function l(s){if(a)return"closed";if(!t.available)return"nowhere";if(r)return"failed";if(r=!0,i("pending"),a)return r=!1,"closed";let c="unknown";try{c=await s()}catch{}return r=!1,a?"unknown":(i(c),c)}return{getSnapshot:()=>o,subscribe(s){return a?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,c){return l(()=>t.send(s,c))},fill(s){return l(()=>t.draft(s))},dispose(){a||(a=!0,t.dispose(),i(r?"unknown":o.status),n.clear())}}}function ED(e,t){let n=e.trim().toLowerCase().split(/\s+/),a=n.includes("light"),r=n.includes("dark");return r&&!a?!0:a&&!r?!1:t}function yA(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let a=t.classList.contains("hb-standalone-page"),r=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",ED(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",a),t.classList.toggle("dark",r)}}function vA(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let a=0,r=!1,o=()=>{if(r)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===a||(a=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{r||(r=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var wA=`/* Host declarations win over these zero-specificity defaults.
   Keep the shared GenUI stylesheet as the actual block theme. */
:where(html.hb-standalone-page) {
  color-scheme: light dark;
  --foreground: #1f2328;
  --background: #ffffff;

  /* Older hosts may supply the contract's original variable names
     without the newer Hermes aliases. */
  --ui-text-tertiary: var(
    --muted-foreground,
    color-mix(in srgb, var(--foreground) 70%, transparent)
  );
  --ui-accent: var(--accent, var(--theme-primary, #2f6fed));
  --ui-stroke-tertiary: var(
    --border,
    color-mix(in srgb, var(--foreground) 10%, transparent)
  );
  --ui-bg-card: var(
    --card,
    color-mix(in srgb, var(--foreground) 3%, transparent)
  );

  color: var(--foreground);
  background-color: var(--background);
  font-family: system-ui, sans-serif;
}

:where(html.hb-standalone-page.dark) {
  --foreground: #e6edf3;
  --background: #0d1117;
  --ui-success: #3fb950;
}

/* Use a contrasting accent foreground where the browser supports
   it. Otherwise the shared renderer retains its existing fallback.
   An explicit host foreground token still takes precedence. */
@supports (color: contrast-color(red)) {
  :where(html.hb-standalone-page) {
    --dt-midground-foreground: contrast-color(var(--ui-accent));
  }
}

/* Natural content height, independent of the host viewport.
   A formatting context contains the board's outer margins without
   creating a new containing block for fixed chart overlays. */
:where(html.hb-standalone-page) > body {
  margin: 0;
}

:where(html.hb-standalone-page) #hb-standalone-root {
  display: flow-root;
  box-sizing: border-box;
  min-width: 0;
}

/* Disabled controls retain their labels and data but must not advertise
   an available action. Scope this presentation to standalone pages:
   the shared/native renderer keeps its existing styles. */
html.hb-standalone-page .hb-blocks button:disabled {
  cursor: default;
  transform: none;
  transition: none;
}

/* Quiet action controls, including a disabled Send button. Keep the
   foreground legible rather than fading the entire control. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-card-action,
  .hb-card-secondary,
  .hb-sug-btn,
  .hb-pill,
  .hb-cal-ask,
  .hb-prep-ask,
  .hb-tr-help
) {
  color: var(--hb-ink-2);
  background: var(--hb-well);
  border-color: var(--hb-line-strong);
  text-decoration: none;
  opacity: 1;
  box-shadow: none;
}

/* Secondary actions retain their quieter, unfilled form. */
html.hb-standalone-page .hb-blocks button.hb-card-secondary:disabled {
  background: transparent;
}

/* These rows still convey meaningful information. Suppress their
   interactive highlight without dimming status or priority colors. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-task-hit,
  .hb-list-button
) {
  background-color: transparent;
}

/* Standalone acknowledgement presentation.
   Keep these rules outside the shared native form stylesheet. */

html.hb-standalone-page
.hb-standalone-action-feedback:empty {
  margin: 0;
  padding: 0;
}

/* Use the host's theme tokens here: this status area lives
   outside the shared hb-blocks container. */
html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"]) {
  box-sizing: border-box;
  max-width: 720px;
  margin: 0 0 12px;
  padding: 12px 14px;
  border: 1px solid var(--ui-stroke-tertiary);
  border-radius: 12px;
  background: var(--ui-bg-card);
  color: var(--foreground);
  overflow-wrap: anywhere;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> .hb-standalone-action-feedback {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 500;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> [role="note"] {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--ui-text-tertiary);
}

/* Let the acknowledgement occupy the available width instead
   of competing with the submit button in a narrow flex row. */
html.hb-standalone-page .hb-form-foot {
  flex-wrap: wrap;
  gap: 8px 12px;
  min-width: 0;
}

html.hb-standalone-page
.hb-form-foot > :is(.hb-form-note, [role="note"]) {
  flex: 1 1 100%;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

html.hb-standalone-page .hb-form-foot > [role="note"] {
  color: var(--hb-muted);
}

html.hb-standalone-page .hb-form-foot > .hb-form-done {
  min-width: 0;
}

html.hb-standalone-page .hb-form-foot > button {
  flex: 0 1 auto;
  max-width: 100%;
  margin-left: auto;
  overflow-wrap: anywhere;
}

/* A locked form with its own pending or uncertain status
   already explains why submission is unavailable.
   Keep the board-wide connection notice visible. */
html.hb-standalone-page
.hb-form[aria-disabled="true"]
.hb-form-foot:has(> .hb-form-note[role="status"])
> [role="note"] {
  display: none;
}
`;var nx=S(T(),1),ex=new WeakSet;function RD(e){try{return e.defaultView?.hermes}catch{return}}function BD({doc:e,data:t,target:n,onHeight:a,coordinator:r,persistence:o,remoteImages:i}){return(0,tx.useLayoutEffect)(()=>yA(e),[e]),(0,tx.useLayoutEffect)(()=>{if(a)return vA(n,a)},[n,a]),(0,nx.jsx)(dA,{data:t,remoteImages:i,coordinator:r,persistence:o})}function SA(e,t){let n=e.getElementById("hb-standalone-root");if(!n||ex.has(e))return null;let a=n.getAttribute("data-remote-images")==="1",r=e.getElementById("hb-standalone-data"),o=null;if(r?.tagName==="SCRIPT"&&r.getAttribute("type")==="application/json")try{o=JSON.parse(r.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=wA+`
`+gk,e.head.append(f)}let i=(0,kA.createRoot)(n),l=Kc(o)?void 0:RD(e),s=xA(l),c=fA(iA(e,o),l),u=e.defaultView;ex.add(e);let p=()=>{c.dispose(),s.dispose()};u?.addEventListener("pagehide",p);let d=!1,h={render(f){i.render(f)},unmount(){if(!d){d=!0,u?.removeEventListener("pagehide",p),p();try{i.unmount()}finally{ex.delete(e)}}}};try{i.render((0,nx.jsx)(BD,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:c,remoteImages:a}))}catch(f){throw h.unmount(),f}return h}SA(document);})();
