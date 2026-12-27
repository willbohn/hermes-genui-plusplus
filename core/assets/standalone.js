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
"use strict";(()=>{var jA=Object.create;var bx=Object.defineProperty;var GA=Object.getOwnPropertyDescriptor;var YA=Object.getOwnPropertyNames;var qA=Object.getPrototypeOf,XA=Object.prototype.hasOwnProperty;var Fr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var VA=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of YA(t))!XA.call(e,a)&&a!==n&&bx(e,a,{get:()=>t[a],enumerable:!(r=GA(t,a))||r.enumerable});return e};var w=(e,t,n)=>(n=e!=null?jA(qA(e)):{},VA(t||!e||!e.__esModule?bx(n,"default",{value:e,enumerable:!0}):n,e));var Ex=Fr(ee=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uh=Symbol.for("react.transitional.element"),KA=Symbol.for("react.portal"),FA=Symbol.for("react.fragment"),ZA=Symbol.for("react.strict_mode"),QA=Symbol.for("react.profiler"),WA=Symbol.for("react.consumer"),PA=Symbol.for("react.context"),JA=Symbol.for("react.forward_ref"),eC=Symbol.for("react.suspense"),tC=Symbol.for("react.memo"),vx=Symbol.for("react.lazy"),nC=Symbol.for("react.activity"),rC=Symbol.for("react.view_transition"),mx=Symbol.iterator;function aC(e){return e===null||typeof e!="object"?null:(e=mx&&e[mx]||e["@@iterator"],typeof e=="function"?e:null)}var wx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kx=Object.assign,Sx={};function Pi(e,t,n){this.props=e,this.context=t,this.refs=Sx,this.updater=n||wx}Pi.prototype.isReactComponent={};Pi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Pi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Nx(){}Nx.prototype=Pi.prototype;function ch(e,t,n){this.props=e,this.context=t,this.refs=Sx,this.updater=n||wx}var dh=ch.prototype=new Nx;dh.constructor=ch;kx(dh,Pi.prototype);dh.isPureReactComponent=!0;var gx=Array.isArray;function sh(){}var $e={H:null,A:null,T:null,S:null},Tx=Object.prototype.hasOwnProperty;function ph(e,t,n){var r=n.ref;return{$$typeof:uh,type:e,key:t,ref:r!==void 0?r:null,props:n}}function oC(e,t){return ph(e.type,t,e.props)}function hh(e){return typeof e=="object"&&e!==null&&e.$$typeof===uh}function iC(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var xx=/\/+/g;function lh(e,t){return typeof e=="object"&&e!==null&&e.key!=null?iC(""+e.key):t.toString(36)}function lC(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(sh,sh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Wi(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case uh:case KA:i=!0;break;case vx:return i=e._init,Wi(i(e._payload),t,n,r,a)}}if(i)return a=a(e),i=r===""?"."+lh(e,0):r,gx(a)?(n="",i!=null&&(n=i.replace(xx,"$&/")+"/"),Wi(a,t,n,"",function(u){return u})):a!=null&&(hh(a)&&(a=oC(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(xx,"$&/")+"/")+i)),t.push(a)),1;i=0;var l=r===""?".":r+":";if(gx(e))for(var s=0;s<e.length;s++)r=e[s],o=l+lh(r,s),i+=Wi(r,t,n,o,a);else if(s=aC(e),typeof s=="function")for(e=s.call(e),s=0;!(r=e.next()).done;)r=r.value,o=l+lh(r,s++),i+=Wi(r,t,n,o,a);else if(o==="object"){if(typeof e.then=="function")return Wi(lC(e),t,n,r,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function tc(e,t,n){if(e==null)return e;var r=[],a=0;return Wi(e,r,"","",function(o){return t.call(n,o,a++)}),r}function sC(e){if(e._status===-1){var t=e._result,n=t();n.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var yx=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ax(e){var t=$e.T,n={};n.types=t!==null?t.types:null,$e.T=n;try{var r=e(),a=$e.S;a!==null&&a(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(sh,yx)}catch(o){yx(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),$e.T=t}}function Cx(e){var t=$e.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Ax(Cx.bind(null,e))}var uC={map:tc,forEach:function(e,t,n){tc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return tc(e,function(){t++}),t},toArray:function(e){return tc(e,function(t){return t})||[]},only:function(e){if(!hh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ee.Activity=nC;ee.Children=uC;ee.Component=Pi;ee.Fragment=FA;ee.Profiler=QA;ee.PureComponent=ch;ee.StrictMode=ZA;ee.Suspense=eC;ee.ViewTransition=rC;ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$e;ee.__COMPILER_RUNTIME={__proto__:null,c:function(e){return $e.H.useMemoCache(e)}};ee.addTransitionType=Cx;ee.cache=function(e){return function(){return e.apply(null,arguments)}};ee.cacheSignal=function(){return null};ee.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=kx({},e.props),a=e.key;if(t!=null)for(o in t.key!==void 0&&(a=""+t.key),t)!Tx.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(r[o]=t[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];r.children=i}return ph(e.type,a,r)};ee.createContext=function(e){return e={$$typeof:PA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:WA,_context:e},e};ee.createElement=function(e,t,n){var r,a={},o=null;if(t!=null)for(r in t.key!==void 0&&(o=""+t.key),t)Tx.call(t,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(a[r]=t[r]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];a.children=l}if(e&&e.defaultProps)for(r in i=e.defaultProps,i)a[r]===void 0&&(a[r]=i[r]);return ph(e,o,a)};ee.createRef=function(){return{current:null}};ee.forwardRef=function(e){return{$$typeof:JA,render:e}};ee.isValidElement=hh;ee.lazy=function(e){return{$$typeof:vx,_payload:{_status:-1,_result:e},_init:sC}};ee.memo=function(e,t){return{$$typeof:tC,type:e,compare:t===void 0?null:t}};ee.startTransition=Ax;ee.unstable_useCacheRefresh=function(){return $e.H.useCacheRefresh()};ee.use=function(e){return $e.H.use(e)};ee.useActionState=function(e,t,n){return $e.H.useActionState(e,t,n)};ee.useCallback=function(e,t){return $e.H.useCallback(e,t)};ee.useContext=function(e){return $e.H.useContext(e)};ee.useDebugValue=function(){};ee.useDeferredValue=function(e,t){return $e.H.useDeferredValue(e,t)};ee.useEffect=function(e,t){return $e.H.useEffect(e,t)};ee.useEffectEvent=function(e){return $e.H.useEffectEvent(e)};ee.useId=function(){return $e.H.useId()};ee.useImperativeHandle=function(e,t,n){return $e.H.useImperativeHandle(e,t,n)};ee.useInsertionEffect=function(e,t){return $e.H.useInsertionEffect(e,t)};ee.useLayoutEffect=function(e,t){return $e.H.useLayoutEffect(e,t)};ee.useMemo=function(e,t){return $e.H.useMemo(e,t)};ee.useOptimistic=function(e,t){return $e.H.useOptimistic(e,t)};ee.useReducer=function(e,t,n){return $e.H.useReducer(e,t,n)};ee.useRef=function(e){return $e.H.useRef(e)};ee.useState=function(e){return $e.H.useState(e)};ee.useSyncExternalStore=function(e,t,n){return $e.H.useSyncExternalStore(e,t,n)};ee.useTransition=function(){return $e.H.useTransition()};ee.version="19.3.1"});var I=Fr((tL,Mx)=>{"use strict";Mx.exports=Ex()});var Ux=Fr(je=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function gh(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<nc(a,t))e[r]=t,e[n]=a,n=r;else break e}}function Zr(e){return e.length===0?null:e[0]}function ac(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,u=e[s];if(0>nc(l,n))s<a&&0>nc(u,l)?(e[r]=u,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>nc(u,n))e[r]=u,e[s]=n,r=s;else break e}}return t}function nc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}je.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Rx=performance,je.unstable_now=function(){return Rx.now()}):(fh=Date,Bx=fh.now(),je.unstable_now=function(){return fh.now()-Bx});var Rx,fh,Bx,Aa=[],no=[],cC=1,or=null,Pt=3,xh=!1,ms=!1,gs=!1,yh=!1,_x=typeof setTimeout=="function"?setTimeout:null,Dx=typeof clearTimeout=="function"?clearTimeout:null,Ox=typeof setImmediate<"u"?setImmediate:null;function rc(e){for(var t=Zr(no);t!==null;){if(t.callback===null)ac(no);else if(t.startTime<=e)ac(no),t.sortIndex=t.expirationTime,gh(Aa,t);else break;t=Zr(no)}}function vh(e){if(gs=!1,rc(e),!ms)if(Zr(Aa)!==null)ms=!0,el||(el=!0,Ji());else{var t=Zr(no);t!==null&&wh(vh,t.startTime-e)}}var el=!1,xs=-1,Lx=5,$x=-1;function Hx(){return yh?!0:!(je.unstable_now()-$x<Lx)}function bh(){if(yh=!1,el){var e=je.unstable_now();$x=e;var t=!0;try{e:{ms=!1,gs&&(gs=!1,Dx(xs),xs=-1),xh=!0;var n=Pt;try{t:{for(rc(e),or=Zr(Aa);or!==null&&!(or.expirationTime>e&&Hx());){var r=or.callback;if(typeof r=="function"){or.callback=null,Pt=or.priorityLevel;var a=r(or.expirationTime<=e);if(e=je.unstable_now(),typeof a=="function"){or.callback=a,rc(e),t=!0;break t}or===Zr(Aa)&&ac(Aa),rc(e)}else ac(Aa);or=Zr(Aa)}if(or!==null)t=!0;else{var o=Zr(no);o!==null&&wh(vh,o.startTime-e),t=!1}}break e}finally{or=null,Pt=n,xh=!1}t=void 0}}finally{t?Ji():el=!1}}}var Ji;typeof Ox=="function"?Ji=function(){Ox(bh)}:typeof MessageChannel<"u"?(mh=new MessageChannel,zx=mh.port2,mh.port1.onmessage=bh,Ji=function(){zx.postMessage(null)}):Ji=function(){_x(bh,0)};var mh,zx;function wh(e,t){xs=_x(function(){e(je.unstable_now())},t)}je.unstable_IdlePriority=5;je.unstable_ImmediatePriority=1;je.unstable_LowPriority=4;je.unstable_NormalPriority=3;je.unstable_Profiling=null;je.unstable_UserBlockingPriority=2;je.unstable_cancelCallback=function(e){e.callback=null};je.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Lx=0<e?Math.floor(1e3/e):5};je.unstable_getCurrentPriorityLevel=function(){return Pt};je.unstable_next=function(e){switch(Pt){case 1:case 2:case 3:var t=3;break;default:t=Pt}var n=Pt;Pt=t;try{return e()}finally{Pt=n}};je.unstable_requestPaint=function(){yh=!0};je.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Pt;Pt=e;try{return t()}finally{Pt=n}};je.unstable_scheduleCallback=function(e,t,n){var r=je.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:cC++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,gh(no,e),Zr(Aa)===null&&e===Zr(no)&&(gs?(Dx(xs),xs=-1):gs=!0,wh(vh,n-r))):(e.sortIndex=a,gh(Aa,e),ms||xh||(ms=!0,el||(el=!0,Ji()))),e};je.unstable_shouldYield=Hx;je.unstable_wrapCallback=function(e){var t=Pt;return function(){var n=Pt;Pt=t;try{return e.apply(this,arguments)}finally{Pt=n}}}});var jx=Fr((rL,Ix)=>{"use strict";Ix.exports=Ux()});var qx=Fr(Jt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dC=I();function Yx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ro(){}var fn={d:{f:ro,r:function(){throw Error(Yx(522))},D:ro,C:ro,L:ro,m:ro,X:ro,S:ro,M:ro},p:0,findDOMNode:null},pC=Symbol.for("react.portal"),hC=Symbol.for("react.recoverable"),Gx=Symbol.for("react.optimistic_key");function fC(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pC,key:r==null?null:r===Gx?Gx:""+r,children:e,containerInfo:t,implementation:n}}var ys=dC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function oc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Jt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=fn;Jt.browser=function(e){return{$$typeof:hC,_reason:e}};Jt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Yx(299));return fC(e,t,null,n)};Jt.flushSync=function(e){var t=ys.T,n=fn.p;try{if(ys.T=null,fn.p=2,e)return e()}finally{ys.T=t,fn.p=n,fn.d.f()}};Jt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,fn.d.C(e,t))};Jt.prefetchDNS=function(e){typeof e=="string"&&fn.d.D(e)};Jt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,r=oc(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n==="script"&&fn.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Jt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=oc(t.as,t.crossOrigin);fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&fn.d.M(e)};Jt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,r=oc(n,t.crossOrigin);fn.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Jt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=oc(t.as,t.crossOrigin);fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else fn.d.m(e)};Jt.requestFormReset=function(e){fn.d.r(e)};Jt.unstable_batchedUpdates=function(e,t){return e(t)};Jt.useFormState=function(e,t,n){return ys.H.useFormState(e,t,n)};Jt.useFormStatus=function(){return ys.H.useHostTransitionStatus()};Jt.version="19.3.1"});var Kx=Fr((oL,Vx)=>{"use strict";function Xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xx)}catch(e){console.error(e)}}Xx(),Vx.exports=qx()});var zw=Fr(Id=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vt=jx(),O0=I(),bC=Kx();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function z0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function iu(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function _0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function D0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Fx(e){if(iu(e)!==e)throw Error(z(188))}function mC(e){var t=e.alternate;if(!t){if(t=iu(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return Fx(a),e;if(o===r)return Fx(a),t;o=o.sibling}throw Error(z(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==r)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function L0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=L0(e),t!==null)return t;e=e.sibling}return null}function zn(e,t,n,r,a,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,a,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&zn(e.child,t,n,r,a,o))return!0;e=e.sibling}return!1}function wi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Zx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function $0(e){var t=[null,null],n=wi(e);return n===null||H0(t,e,n.child,{foundSelf:!1}),t}function H0(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&H0(e,t,n.child,r))return!0;n=n.sibling}return!1}function yt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var ll=null,Jh=null;function gC(e,t,n){return e===n?!0:e===t?(ll=e,!0):!1}function xC(e,t,n){return e===n?(Jh=e,!1):e===t?(Jh!==null&&(ll=e),!0):!1}function Qx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ef(e,t,n){for(var r=0,a=e;a;a=n(a))r++;a=0;for(var o=t;o;o=n(o))a++;for(;0<r-a;)e=n(e),r--;for(;0<a-r;)t=n(t),a--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var _e=Object.assign,yC=Symbol.for("react.element"),ic=Symbol.for("react.transitional.element"),As=Symbol.for("react.portal"),sl=Symbol.for("react.fragment"),U0=Symbol.for("react.strict_mode"),tf=Symbol.for("react.profiler"),I0=Symbol.for("react.consumer"),ta=Symbol.for("react.context"),db=Symbol.for("react.forward_ref"),nf=Symbol.for("react.suspense"),rf=Symbol.for("react.suspense_list"),pb=Symbol.for("react.memo"),lo=Symbol.for("react.lazy"),af=Symbol.for("react.activity"),vC=Symbol.for("react.legacy_hidden"),wC=Symbol.for("react.memo_cache_sentinel"),of=Symbol.for("react.view_transition"),kC=Symbol.for("react.recoverable"),Wx=Symbol.iterator;function vs(e){return e===null||typeof e!="object"?null:(e=Wx&&e[Wx]||e["@@iterator"],typeof e=="function"?e:null)}var SC=Symbol.for("react.client.reference");function lf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===SC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case sl:return"Fragment";case tf:return"Profiler";case U0:return"StrictMode";case nf:return"Suspense";case rf:return"SuspenseList";case af:return"Activity";case of:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case As:return"Portal";case ta:return e.displayName||"Context";case I0:return(e._context.displayName||"Context")+".Consumer";case db:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pb:return t=e.displayName||null,t!==null?t:lf(e.type)||"Memo";case lo:t=e._payload,e=e._init;try{return lf(e(t))}catch{}}return null}var Cs=Array.isArray,W=O0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=bC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,si={pending:!1,data:null,method:null,action:null},sf=[],ul=-1;function sa(e){return{current:e}}function Ut(e){0>ul||(e.current=sf[ul],sf[ul]=null,ul--)}function Ie(e,t){ul++,sf[ul]=e.current,e.current=t}var oa=sa(null),qs=sa(null),go=sa(null),Vc=sa(null);function Kc(e,t){switch(Ie(go,t),Ie(qs,e),Ie(oa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?d0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=d0(t),e=sw(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ut(oa),Ie(oa,e)}function Ml(){Ut(oa),Ut(qs),Ut(go)}function uf(e){var t=e.memoizedState;t!==null&&(Ul._currentValue=t.memoizedState,Ie(Vc,e)),t=oa.current;var n=sw(t,e.type);t!==n&&(Ie(qs,e),Ie(oa,n))}function Fc(e){qs.current===e&&(Ut(oa),Ut(qs)),Vc.current===e&&(Ut(Vc),Ul._currentValue=si)}var kh,Px;function oo(e){if(kh===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);kh=t&&t[1]||"",Px=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kh+e+Px}var Sh=!1;function Nh(e,t){if(!e||Sh)return"";Sh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(f){var d=f}Reflect.construct(e,[],p)}else{try{p.call()}catch(f){d=f}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(f){d=f}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(f){if(f&&d&&typeof f.stack=="string")return[f.stack,d.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),u=l.split(`
`);for(a=r=0;r<s.length&&!s[r].includes("DetermineComponentFrameRoot");)r++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(r===s.length||a===u.length)for(r=s.length-1,a=u.length-1;1<=r&&0<=a&&s[r]!==u[a];)a--;for(;1<=r&&0<=a;r--,a--)if(s[r]!==u[a]){if(r!==1||a!==1)do if(r--,a--,0>a||s[r]!==u[a]){var c=`
`+s[r].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=r&&0<=a);break}}}finally{Sh=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?oo(n):""}function NC(e,t){switch(e.tag){case 26:case 27:case 5:return oo(e.type);case 16:return oo("Lazy");case 13:return e.child!==t&&t!==null?oo("Suspense Fallback"):oo("Suspense");case 19:return oo("SuspenseList");case 0:case 15:return Nh(e.type,!1);case 11:return Nh(e.type.render,!1);case 1:return Nh(e.type,!0);case 31:return oo("Activity");case 30:return oo("ViewTransition");default:return""}}function Jx(e){try{var t="",n=null;do t+=NC(e,n),n=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var cf=Object.prototype.hasOwnProperty,hb=vt.unstable_scheduleCallback,Th=vt.unstable_cancelCallback,TC=vt.unstable_shouldYield,AC=vt.unstable_requestPaint,Kn=vt.unstable_now,CC=vt.unstable_getCurrentPriorityLevel,j0=vt.unstable_ImmediatePriority,G0=vt.unstable_UserBlockingPriority,Zc=vt.unstable_NormalPriority,EC=vt.unstable_LowPriority,Y0=vt.unstable_IdlePriority,MC=vt.log,RC=vt.unstable_setDisableYieldValue,lu=null,Fn=null;function co(e){if(typeof MC=="function"&&RC(e),Fn&&typeof Fn.setStrictMode=="function")try{Fn.setStrictMode(lu,e)}catch{}}var Zn=Math.clz32?Math.clz32:zC,BC=Math.log,OC=Math.LN2;function zC(e){return e>>>=0,e===0?32:31-(BC(e)/OC|0)|0}var lc=256,sc=262144,uc=4194304;function ri(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function wd(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=r&134217727;return l!==0?(r=l&~o,r!==0?a=ri(r):(i&=l,i!==0?a=ri(i):n||(n=l&~e,n!==0&&(a=ri(n))))):(l=r&~o,l!==0?a=ri(l):i!==0?a=ri(i):n||(n=r&~e,n!==0&&(a=ri(n)))),a===0?0:t!==0&&t!==a&&(t&o)===0&&(o=a&-a,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:a}function su(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function q0(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Zn(n),a=1<<r;t|=e[r],n&=~a}return t}function _C(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function X0(){var e=uc;return uc<<=1,(uc&62914560)===0&&(uc=4194304),e}function Ah(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function uu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function DC(e,t,n,r,a,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Zn(n),p=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var h=d[c];h!==null&&(h.lane&=-536870913)}n&=~p}r!==0&&V0(e,r,0),o!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function V0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Zn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function K0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Zn(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function F0(e,t){var n=t&-t;return n=(n&42)!==0?1:fb(n),(n&(e.suspendedLanes|t))!==0?0:n}function fb(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function bb(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Z0(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:Rw(e.type))}function ey(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Ua=Math.random().toString(36).slice(2),$t="__reactFiber$"+Ua,_n="__reactProps$"+Ua,Gl="__reactContainer$"+Ua,ty="__reactEvents$"+Ua,LC="__reactListeners$"+Ua,$C="__reactHandles$"+Ua,ny="__reactResources$"+Ua,cu="__reactMarker$"+Ua,Qc="__reactLoad$"+Ua;function kd(e){delete e[$t],delete e[_n],delete e[LC],delete e[$C]}function ii(e){var t;if(t=e[$t])return t;for(var n=e.parentNode;n;){if(t=n[Gl]||n[$t]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=y0(e);e!==null;){if(n=e[$t])return n;e=y0(e)}return t}e=n,n=e.parentNode}return null}function Yl(e){if(e=e[$t]||e[Gl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Es(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function yl(e){var t=e[ny];return t||(t=e[ny]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ct(e){e[cu]=!0}function Q0(e){e[Qc]=void 0}var W0=new Set,P0={};function ki(e,t){Rl(e,t),Rl(e+"Capture",t)}function Rl(e,t){for(P0[e]=t,e=0;e<t.length;e++)W0.add(t[e])}var HC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ry={},ay={};function UC(e){return cf.call(ay,e)?!0:cf.call(ry,e)?!1:HC.test(e)?ay[e]=!0:(ry[e]=!0,!1)}var be=!1;function oy(){var e=be;return be=!1,e}function Cc(e,t,n){if(UC(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function cc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ca(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Yn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function J0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function IC(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,o=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function df(e){if(!e._valueTracker){var t=J0(e)?"checked":"value";e._valueTracker=IC(e,t,""+e[t])}}function ev(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=J0(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}var jC=/[\n"\\]/g;function cr(e){return e.replace(jC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function pf(e,t,n,r,a,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Yn(t)):e.value!==""+Yn(t)&&(e.value=""+Yn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Ch(e,Yn(e.value)):Ch(e,Yn(t)):n!=null?Ch(e,Yn(n)):r!=null&&e.removeAttribute("value"),a==null&&o!=null&&(e.defaultChecked=!!o),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Yn(l):e.removeAttribute("name")}function tv(e,t,n,r,a,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){df(e);return}n=n!=null?""+Yn(n):"",t=t!=null?""+Yn(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}r=r??a,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),df(e)}function Ch(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function vl(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Yn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function nv(e,t,n){if(t!=null&&(t=""+Yn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Yn(n):""}function rv(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(z(92));if(Cs(r)){if(1<r.length)throw Error(z(93));r=r[0]}n=r}n==null&&(n=""),t=n}n=Yn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==""&&r!==null&&(e.value=r),df(e)}function Bl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var GC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function iy(e,t,n){var r=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,n):typeof n!="number"||n===0||GC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function av(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",be=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(iy(e,a,r),be=!0)}else for(var o in t)t.hasOwnProperty(o)&&iy(e,o,t[o])}function mb(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var YC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ec(e){return qC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function na(){}var hf=null;function gb(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cl=null,wl=null;function ly(e){var t=Yl(e);if(t&&(e=t.stateNode)){var n=e[_n]||null;e:switch(e=t.stateNode,t.type){case"input":if(pf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+cr(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[_n]||null;if(!a)throw Error(z(90));pf(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&ev(r)}break e;case"textarea":nv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&vl(e,!!n.multiple,t,!1)}}}var Eh=!1;function ov(e,t,n){if(Eh)return e(t,n);Eh=!0;try{var r=e(t);return r}finally{if(Eh=!1,(cl!==null||wl!==null)&&(Ld(),cl&&(t=cl,e=wl,wl=cl=null,ly(t),e)))for(t=0;t<e.length;t++)ly(e[t])}}function Xs(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_n]||null;if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ff=!1;if(za)try{tl={},Object.defineProperty(tl,"passive",{get:function(){ff=!0}}),window.addEventListener("test",tl,tl),window.removeEventListener("test",tl,tl)}catch{ff=!1}var tl,po=null,xb=null,Mc=null;function iv(){if(Mc)return Mc;var e,t=xb,n=t.length,r,a="value"in po?po.value:po.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return Mc=a.slice(e,1<r?1-r:void 0)}function Rc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function dc(){return!0}function sy(){return!1}function xn(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?dc:sy,this.isPropagationStopped=sy,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dc)},persist:function(){},isPersistent:dc}),t}var Oo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sd=xn(Oo),du=_e({},Oo,{view:0,detail:0}),XC=xn(du),Mh,Rh,ws,Nd=_e({},du,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yb,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ws&&(ws&&e.type==="mousemove"?(Mh=e.screenX-ws.screenX,Rh=e.screenY-ws.screenY):Rh=Mh=0,ws=e),Mh)},movementY:function(e){return"movementY"in e?e.movementY:Rh}}),uy=xn(Nd),VC=_e({},Nd,{dataTransfer:0}),KC=xn(VC),FC=_e({},du,{relatedTarget:0}),Bh=xn(FC),ZC=_e({},Oo,{animationName:0,elapsedTime:0,pseudoElement:0}),QC=xn(ZC),WC=_e({},Oo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),PC=xn(WC),JC=_e({},Oo,{data:0}),cy=xn(JC),e6={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},t6={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},n6={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function r6(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=n6[e])?!!t[e]:!1}function yb(){return r6}var a6=_e({},du,{key:function(e){if(e.key){var t=e6[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Rc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?t6[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yb,charCode:function(e){return e.type==="keypress"?Rc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Rc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),o6=xn(a6),i6=_e({},Nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dy=xn(i6),l6=_e({},Oo,{submitter:0}),s6=xn(l6),u6=_e({},du,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yb}),c6=xn(u6),d6=_e({},Oo,{propertyName:0,elapsedTime:0,pseudoElement:0}),p6=xn(d6),h6=_e({},Nd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),f6=xn(h6),b6=_e({},Oo,{newState:0,oldState:0,source:0}),m6=xn(b6),g6=[9,13,27,32],vb=za&&"CompositionEvent"in window,Bs=null;za&&"documentMode"in document&&(Bs=document.documentMode);var x6=za&&"TextEvent"in window&&!Bs,lv=za&&(!vb||Bs&&8<Bs&&11>=Bs),py=" ",hy=!1;function sv(e,t){switch(e){case"keyup":return g6.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var dl=!1;function y6(e,t){switch(e){case"compositionend":return uv(t);case"keypress":return t.which!==32?null:(hy=!0,py);case"textInput":return e=t.data,e===py&&hy?null:e;default:return null}}function v6(e,t){if(dl)return e==="compositionend"||!vb&&sv(e,t)?(e=iv(),Mc=xb=po=null,dl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lv&&t.locale!=="ko"?null:t.data;default:return null}}var w6={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fy(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!w6[e.type]:t==="textarea"}function cv(e,t,n,r){cl?wl?wl.push(r):wl=[r]:cl=r,t=xd(t,"onChange"),0<t.length&&(n=new Sd("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Os=null,Vs=null;function k6(e){ow(e,0)}function Td(e){var t=Es(e);if(ev(t))return e}function by(e,t){if(e==="change")return t}var dv=!1;za&&(za?(hc="oninput"in document,hc||(Oh=document.createElement("div"),Oh.setAttribute("oninput","return;"),hc=typeof Oh.oninput=="function"),pc=hc):pc=!1,dv=pc&&(!document.documentMode||9<document.documentMode));var pc,hc,Oh;function my(){Os&&(Os.detachEvent("onpropertychange",pv),Vs=Os=null)}function pv(e){if(e.propertyName==="value"&&Td(Vs)){var t=[];cv(t,Vs,e,gb(e)),ov(k6,t)}}function S6(e,t,n){e==="focusin"?(my(),Os=t,Vs=n,Os.attachEvent("onpropertychange",pv)):e==="focusout"&&my()}function N6(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Td(Vs)}function T6(e,t){if(e==="click")return Td(t)}function A6(e,t){if(e==="input"||e==="change")return Td(t)}function C6(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wn=typeof Object.is=="function"?Object.is:C6;function Ks(e,t){if(Wn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!cf.call(t,a)||!Wn(e[a],t[a]))return!1}return!0}function bf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xy(e,t){var n=gy(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gy(n)}}function hv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?hv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function fv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=bf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=bf(e.document)}return t}function wb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var E6=za&&"documentMode"in document&&11>=document.documentMode,pl=null,mf=null,zs=null,gf=!1;function yy(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gf||pl==null||pl!==bf(r)||(r=pl,"selectionStart"in r&&wb(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zs&&Ks(zs,r)||(zs=r,r=xd(mf,"onSelect"),0<r.length&&(t=new Sd("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=pl)))}function ti(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hl={animationend:ti("Animation","AnimationEnd"),animationiteration:ti("Animation","AnimationIteration"),animationstart:ti("Animation","AnimationStart"),transitionrun:ti("Transition","TransitionRun"),transitionstart:ti("Transition","TransitionStart"),transitioncancel:ti("Transition","TransitionCancel"),transitionend:ti("Transition","TransitionEnd")},zh={},bv={};za&&(bv=document.createElement("div").style,"AnimationEvent"in window||(delete hl.animationend.animation,delete hl.animationiteration.animation,delete hl.animationstart.animation),"TransitionEvent"in window||delete hl.transitionend.transition);function Si(e){if(zh[e])return zh[e];if(!hl[e])return e;var t=hl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in bv)return zh[e]=t[n];return e}var mv=Si("animationend"),gv=Si("animationiteration"),xv=Si("animationstart"),M6=Si("transitionrun"),R6=Si("transitionstart"),B6=Si("transitioncancel"),yv=Si("transitionend"),vv=new Map,xf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xf.push("scrollEnd");function Ur(e,t){vv.set(e,t),ki(t,[e])}var O6=0;function _a(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Hr.identifierPrefix;var n=O6++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function vy(e){if(e==null||typeof e=="string")return e;var t=null,n=El;if(n!==null)for(var r=0;r<n.length;r++){var a=e[n[r]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Ia(e,t){return e=vy(e),t=vy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Wc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},lr=[],fl=0,kb=0;function Ad(){for(var e=fl,t=kb=fl=0;t<e;){var n=lr[t];lr[t++]=null;var r=lr[t];lr[t++]=null;var a=lr[t];lr[t++]=null;var o=lr[t];if(lr[t++]=null,r!==null&&a!==null){var i=r.pending;i===null?a.next=a:(a.next=i.next,i.next=a),r.pending=a}o!==0&&wv(n,a,o)}}function Cd(e,t,n,r){lr[fl++]=e,lr[fl++]=t,lr[fl++]=n,lr[fl++]=r,kb|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Sb(e,t,n,r){return Cd(e,t,n,r),Pc(e)}function Ni(e,t){return Cd(e,null,null,t),Pc(e)}function wv(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var a=!1,o=e.return;o!==null;)o.childLanes|=n,r=o.alternate,r!==null&&(r.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(a=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,a&&t!==null&&(a=31-Zn(n),e=o.hiddenUpdates,r=e[a],r===null?e[a]=[t]:r.push(t),t.lane=n|536870912),o):null}function Pc(e){if(50<Ys)throw Ys=0,Ic=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bl={};function z6(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bn(e,t,n,r){return new z6(e,t,n,r)}function Nb(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ba(e,t){var n=e.alternate;return n===null?(n=Bn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function kv(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bc(e,t,n,r,a,o){var i=0;if(r=e,typeof r=="function")Nb(r)&&(i=1);else if(typeof r=="string")i=o5(e,n,oa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case af:return e=Bn(31,n,t,a),e.elementType=af,e.lanes=o,e;case sl:return ui(n.children,a,o,t);case U0:i=8,a|=24;break;case tf:return e=Bn(12,n,t,a|2),e.elementType=tf,e.lanes=o,e;case nf:return e=Bn(13,n,t,a),e.elementType=nf,e.lanes=o,e;case rf:return e=Bn(19,n,t,a),e.elementType=rf,e.lanes=o,e;case vC:case of:return e=a|32,e=Bn(30,n,t,e),e.elementType=of,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ta:i=10;break e;case I0:i=9;break e;case db:i=11;break e;case pb:i=14;break e;case lo:i=16,r=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),r=null}return t=Bn(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ui(e,t,n,r){return e=Bn(7,e,r,t),e.lanes=n,e}function _h(e,t,n){return e=Bn(6,e,null,t),e.lanes=n,e}function Sv(e){var t=Bn(18,null,null,0);return t.stateNode=e,t}function Dh(e,t,n){return t=Bn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wy=new WeakMap;function dr(e,t){if(typeof e=="object"&&e!==null){var n=wy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Jx(t)},wy.set(e,t),t)}return{value:e,source:t,stack:Jx(t)}}var ml=[],gl=0,Jc=null,Fs=0,sr=[],ur=0,Co=null,ra=1,aa="";function Ma(e,t){ml[gl++]=Fs,ml[gl++]=Jc,Jc=e,Fs=t}function Nv(e,t,n){sr[ur++]=ra,sr[ur++]=aa,sr[ur++]=Co,Co=e;var r=ra;e=aa;var a=32-Zn(r)-1;r&=~(1<<a),n+=1;var o=32-Zn(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,ra=1<<32-Zn(t)+a|n<<a|r,aa=o+e}else ra=1<<o|n<<a|r,aa=e}function Ed(e){e.return!==null&&(Ma(e,1),Nv(e,1,0))}function Tb(e){for(;e===Jc;)Jc=ml[--gl],ml[gl]=null,Fs=ml[--gl],ml[gl]=null;for(;e===Co;)Co=sr[--ur],sr[ur]=null,aa=sr[--ur],sr[ur]=null,ra=sr[--ur],sr[ur]=null}function Tv(e,t){sr[ur++]=ra,sr[ur++]=aa,sr[ur++]=Co,ra=t.id,aa=t.overflow,Co=e}var Et=null,Ue=null,ae=!1,xo=null,pr=!1,yf=Error(z(519));function Eo(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Zs(dr(t,e)),yf}function ky(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[$t]=e,t[_n]=r,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Js.length;n++)le(Js[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),tv(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),rv(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||r.suppressHydrationWarning===!0||lw(t.textContent,n)?(r.popover!=null&&(le("beforetoggle",t),le("toggle",t)),r.onScroll!=null&&le("scroll",t),r.onScrollEnd!=null&&le("scrollend",t),r.onClick!=null&&(t.onclick=na),t=!0):t=!1,t||Eo(e,!0)}function ed(e){for(Et=e.return;Et;)switch(Et.tag){case 5:case 31:case 13:pr=!1;return;case 27:case 3:pr=!0;return;default:Et=Et.return}}function nl(e){if(e!==Et)return!1;if(!ae)return ed(e),ae=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||rb(e.type,e.memoizedProps)),n=!n),n&&Ue&&Eo(e),ed(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ue=x0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ue=x0(e)}else t===27?(t=Ue,zo(e.type)?(e=lb,lb=null,Ue=e):Ue=t):Ue=Et?hr(e.stateNode.nextSibling):null;return!0}function hi(){Ue=Et=null,ae=!1}function Lh(){var e=xo;return e!==null&&(Mn===null?Mn=e:Mn.push.apply(Mn,e),xo=null),e}function Zs(e){xo===null?xo=[e]:xo.push(e)}var vf=sa(null),Ti=null,Ra=null;function ho(e,t,n){Ie(vf,t._currentValue),t._currentValue=n}function Oa(e){e._currentValue=vf.current,Ut(vf)}function Oc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function wf(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var i=a.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=a;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Oc(o.return,n,e),r||(i=null);break e}o=l.next}}else if(a.tag===18){if(i=a.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Oc(i,n,e),i=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,i=a.alternate,i!==null&&(i.lanes|=n),Oc(a.return,n,e),i=a.child,i=i!==null?i.sibling:null):i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===e){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}}function fi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if((a.flags&524288)!==0)o=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var i=a.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var l=a.type;Wn(a.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(a===Vc.current){if(i=a.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ul):e=[Ul])}a=a.return}return e!==null&&wf(t,e,n,r),t.flags|=262144,e!==null}function td(e){for(e=e.firstContext;e!==null;){if(!Wn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function bi(e){Ti=e,Ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ht(e){return Av(Ti,e)}function fc(e,t){return Ti===null&&bi(e),Av(e,t)}function Av(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ra===null){if(e===null)throw Error(z(308));Ra=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ra=Ra.next=t;return n}var _6=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},D6=vt.unstable_scheduleCallback,L6=vt.unstable_NormalPriority,ct={$$typeof:ta,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ab(){return{controller:new _6,data:new Map,refCount:0}}function pu(e){e.refCount--,e.refCount===0&&D6(L6,function(){e.controller.abort()})}function Sy(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ms=null;function $6(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var _s=null,kf=0,mi=0,kl=null;function H6(e,t){if(_s===null){var n=_s=[];kf=0,mi=em(),kl={status:"pending",value:void 0,then:function(r){n.push(r)}}}return kf++,t.then(Ny,Ny),t}function Ny(){if(--kf===0&&(Ms=null,_s!==null)){kl!==null&&(kl.status="fulfilled");var e=_s;_s=null,mi=0,kl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function U6(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(r.status="rejected",r.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),r}var Ty=W.S;W.S=function(e,t){if(q1=Kn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&H6(e,t),Ms!==null)for(var n=Ll;n!==null;)Sy(n,Ms),n=n.next;if(n=e.types,n!==null){for(var r=Ll;r!==null;)Sy(r,n),r=r.next;if(mi!==0){r=Ms,r===null&&(r=Ms=[]);for(var a=0;a<n.length;a++){var o=n[a];r.indexOf(o)===-1&&r.push(o)}}}Ty!==null&&Ty(e,t)};var ci=sa(null);function Cb(){var e=ci.current;return e!==null?e:ze.pooledCache}function zc(e,t){t===null?Ie(ci,ci.current):Ie(ci,t.pool)}function Cv(){var e=Cb();return e===null?null:{parent:ct._currentValue,pool:e}}var ql=Error(z(460)),Eb=Error(z(474)),Md=Error(z(542)),nd={then:function(){}};function Ay(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ev(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(na,na),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ey(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(na,na);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=r}},function(r){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ey(e),e}throw di=t,ql}}function ai(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(di=n,ql):n}}var di=null;function Cy(){if(di===null)throw Error(z(459));var e=di;return di=null,e}function Ey(e){if(e===ql||e===Md)throw Error(z(483))}var Sl=null,Qs=0;function bc(e){var t=Qs;return Qs+=1,Sl===null&&(Sl=[]),Ev(Sl,e,t)}function ao(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function mc(e,t){throw t.$$typeof===yC?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Mv(e){function t(b,m){if(e){var g=b.deletions;g===null?(b.deletions=[m],b.flags|=16):g.push(m)}}function n(b,m){if(!e)return null;for(;m!==null;)t(b,m),m=m.sibling;return null}function r(b){for(var m=new Map;b!==null;)b.key===null?m.set(b.index,b):m.set(b.key,b),b=b.sibling;return m}function a(b,m){return b=Ba(b,m),b.index=0,b.sibling=null,b}function o(b,m,g){return b.index=g,e?(g=b.alternate,g!==null?(g=g.index,g<m?(b.flags|=2,m):g):(b.flags|=134217730,m)):(b.flags|=1048576,m)}function i(b){return e&&b.alternate===null&&(b.flags|=134217730),b}function l(b,m,g,y){return m===null||m.tag!==6?(m=_h(g,b.mode,y),m.return=b,m):(m=a(m,g),m.return=b,m)}function s(b,m,g,y){var k=g.type;return k===sl?(b=c(b,m,g.props.children,y,g.key),ao(b,g),b):m!==null&&(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===lo&&ai(k)===m.type)?(m=a(m,g.props),ao(m,g),m.return=b,m):(m=Bc(g.type,g.key,g.props,null,b.mode,y),ao(m,g),m.return=b,m)}function u(b,m,g,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=Dh(g,b.mode,y),m.return=b,m):(m=a(m,g.children||[]),m.return=b,m)}function c(b,m,g,y,k){return m===null||m.tag!==7?(m=ui(g,b.mode,y,k),m.return=b,m):(m=a(m,g),m.return=b,m)}function p(b,m,g){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=_h(""+m,b.mode,g),m.return=b,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ic:return g=Bc(m.type,m.key,m.props,null,b.mode,g),ao(g,m),g.return=b,g;case As:return m=Dh(m,b.mode,g),m.return=b,m;case lo:return m=ai(m),p(b,m,g)}if(Cs(m)||vs(m))return m=ui(m,b.mode,g,null),m.return=b,m;if(typeof m.then=="function")return p(b,bc(m),g);if(m.$$typeof===ta)return p(b,fc(b,m),g);mc(b,m)}return null}function d(b,m,g,y){var k=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return k!==null?null:l(b,m,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ic:return g.key===k?s(b,m,g,y):null;case As:return g.key===k?u(b,m,g,y):null;case lo:return g=ai(g),d(b,m,g,y)}if(Cs(g)||vs(g))return k!==null?null:c(b,m,g,y,null);if(typeof g.then=="function")return d(b,m,bc(g),y);if(g.$$typeof===ta)return d(b,m,fc(b,g),y);mc(b,g)}return null}function h(b,m,g,y,k){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return b=b.get(g)||null,l(m,b,""+y,k);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ic:return b=b.get(y.key===null?g:y.key)||null,s(m,b,y,k);case As:return b=b.get(y.key===null?g:y.key)||null,u(m,b,y,k);case lo:return y=ai(y),h(b,m,g,y,k)}if(Cs(y)||vs(y))return b=b.get(g)||null,c(m,b,y,k,null);if(typeof y.then=="function")return h(b,m,g,bc(y),k);if(y.$$typeof===ta)return h(b,m,g,fc(m,y),k);mc(m,y)}return null}function f(b,m,g,y){for(var k=null,S=null,N=m,B=m=0,O=null;N!==null&&B<g.length;B++){N.index>B?(O=N,N=null):O=N.sibling;var E=d(b,N,g[B],y);if(E===null){N===null&&(N=O);break}e&&N&&E.alternate===null&&t(b,N),m=o(E,m,B),S===null?k=E:S.sibling=E,S=E,N=O}if(B===g.length)return n(b,N),ae&&Ma(b,B),k;if(N===null){for(;B<g.length;B++)N=p(b,g[B],y),N!==null&&(m=o(N,m,B),S===null?k=N:S.sibling=N,S=N);return ae&&Ma(b,B),k}for(N=r(N);B<g.length;B++)O=h(N,b,B,g[B],y),O!==null&&(e&&(E=O.alternate,E!==null&&N.delete(E.key===null?B:E.key)),m=o(O,m,B),S===null?k=O:S.sibling=O,S=O);return e&&N.forEach(function(H){return t(b,H)}),ae&&Ma(b,B),k}function x(b,m,g,y){if(g==null)throw Error(z(151));for(var k=null,S=null,N=m,B=m=0,O=null,E=g.next();N!==null&&!E.done;B++,E=g.next()){N.index>B?(O=N,N=null):O=N.sibling;var H=d(b,N,E.value,y);if(H===null){N===null&&(N=O);break}e&&N&&H.alternate===null&&t(b,N),m=o(H,m,B),S===null?k=H:S.sibling=H,S=H,N=O}if(E.done)return n(b,N),ae&&Ma(b,B),k;if(N===null){for(;!E.done;B++,E=g.next())E=p(b,E.value,y),E!==null&&(m=o(E,m,B),S===null?k=E:S.sibling=E,S=E);return ae&&Ma(b,B),k}for(N=r(N);!E.done;B++,E=g.next())E=h(N,b,B,E.value,y),E!==null&&(e&&(O=E.alternate,O!==null&&N.delete(O.key===null?B:O.key)),m=o(E,m,B),S===null?k=E:S.sibling=E,S=E);return e&&N.forEach(function($){return t(b,$)}),ae&&Ma(b,B),k}function v(b,m,g,y){if(typeof g=="object"&&g!==null&&g.type===sl&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case ic:e:{for(var k=g.key;m!==null;){if(m.key===k){if(k=g.type,k===sl){if(m.tag===7){n(b,m.sibling),y=a(m,g.props.children),ao(y,g),y.return=b,b=y;break e}}else if(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===lo&&ai(k)===m.type){n(b,m.sibling),y=a(m,g.props),ao(y,g),y.return=b,b=y;break e}n(b,m);break}else t(b,m);m=m.sibling}g.type===sl?(y=ui(g.props.children,b.mode,y,g.key),ao(y,g),y.return=b,b=y):(y=Bc(g.type,g.key,g.props,null,b.mode,y),ao(y,g),y.return=b,b=y)}return i(b);case As:e:{for(k=g.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){n(b,m.sibling),y=a(m,g.children||[]),y.return=b,b=y;break e}else{n(b,m);break}else t(b,m);m=m.sibling}y=Dh(g,b.mode,y),y.return=b,b=y}return i(b);case lo:return g=ai(g),v(b,m,g,y)}if(Cs(g))return f(b,m,g,y);if(vs(g)){if(k=vs(g),typeof k!="function")throw Error(z(150));return g=k.call(g),x(b,m,g,y)}if(typeof g.then=="function")return v(b,m,bc(g),y);if(g.$$typeof===ta)return v(b,m,fc(b,g),y);mc(b,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,m!==null&&m.tag===6?(n(b,m.sibling),y=a(m,g),y.return=b,b=y):(n(b,m),y=_h(g,b.mode,y),y.return=b,b=y),i(b)):n(b,m)}return function(b,m,g,y){try{Qs=0;var k=v(b,m,g,y);return Sl=null,k}catch(N){if(N===ql||N===Md)throw N;var S=Bn(29,N,null,b.mode);return S.lanes=y,S.return=b,S}}}var gi=Mv(!0),Rv=Mv(!1),so=!1;function Mb(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ye&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=Pc(e),wv(e,null,n),t}return Cd(e,r,t,n),Pc(e)}function Ds(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,K0(e,n)}}function $h(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Nf=!1;function Ls(){if(Nf){var e=kl;if(e!==null)throw e}}function $s(e,t,n,r){Nf=!1;var a=e.updateQueue;so=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==i&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=a.baseState;i=0,c=u=s=null,l=o;do{var d=l.lane&-536870913,h=d!==l.lane;if(h?(de&d)===d:(r&d)===d){d!==0&&d===mi&&(Nf=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var f=e,x=l;d=t;var v=n;switch(x.tag){case 1:if(f=x.payload,typeof f=="function"){p=f.call(v,p,d);break e}p=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=x.payload,d=typeof f=="function"?f.call(v,p,d):f,d==null)break e;p=_e({},p,d);break e;case 2:so=!0}}d=l.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=a.callbacks,h===null?a.callbacks=[d]:h.push(d))}else h={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=h,s=p):c=c.next=h,i|=d;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;h=l,l=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);c===null&&(s=p),a.baseState=s,a.firstBaseUpdate=u,a.lastBaseUpdate=c,o===null&&(a.shared.lanes=0),Bo|=i,e.lanes=i,e.memoizedState=p}}function Bv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Ov(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Bv(n[e],t)}var Mo=sa(null),rd=sa(0);function My(e,t){e=Ha,Ie(rd,e),Ie(Mo,t),Ha=e|t.baseLanes}function Tf(){Ie(rd,Ha),Ie(Mo,Mo.current)}function Rb(){Ha=rd.current,Ut(Mo),Ut(rd)}var Gt=sa(null),en=null;function wo(e){var t=e.alternate;Ie(It,It.current&1),Ie(Gt,e),en===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(en=e)}function Af(e){Ie(It,It.current),Ie(Gt,e),en===null&&(en=e)}function zv(e){e.tag===22?(Ie(It,It.current),Ie(Gt,e),en===null&&(en=e)):ko()}function ko(){Ie(It,It.current),Ie(Gt,Gt.current)}function qn(e){Ut(Gt),en===e&&(en=null),Ut(It)}var It=sa(0);function Ws(e,t){Ie(Gt,Gt.current),Ie(It,t)}function Bb(e){Ut(It),Ut(Gt),en===e&&(en=null)}function ad(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ib(n)||am(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Da=0,re=null,Re=null,ut=null,od=!1,Nl=!1,xi=!1,id=0,Ps=0,Tl=null,I6=0;function Pe(){throw Error(z(321))}function Ob(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wn(e[n],t[n]))return!1;return!0}function zb(e,t,n,r,a,o){return Da=o,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,W.H=e===null||e.memoizedState===null?c1:d1,xi=!1,o=n(r,a),xi=!1,Nl&&(o=Dv(t,n,r,a)),_v(e),o}function _v(e){W.H=ld;var t=Re!==null&&Re.next!==null;if(Da=0,ut=Re=re=null,od=!1,Ps=0,Tl=null,t)throw Error(z(300));e===null||dt||(e=e.dependencies,e!==null&&td(e)&&(dt=!0))}function Dv(e,t,n,r){re=e;var a=0;do{if(Nl&&(Tl=null),Ps=0,Nl=!1,25<=a)throw Error(z(301));if(a+=1,ut=Re=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}W.H=F6,o=t(n,r)}while(Nl);return o}function j6(){var e=W.H,t=e.useState()[0];return t=typeof t.then=="function"?hu(t):t,e=e.useState()[0],(Re!==null?Re.memoizedState:null)!==e&&(re.flags|=1024),t}function _b(){var e=id!==0;return id=0,e}function Db(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Lb(e){if(od){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}od=!1}Da=0,ut=Re=re=null,Nl=!1,Ps=id=0,Tl=null}function gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?re.memoizedState=ut=e:ut=ut.next=e,ut}function it(){if(Re===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var t=ut===null?re.memoizedState:ut.next;if(t!==null)ut=t,Re=e;else{if(e===null)throw re.alternate===null?Error(z(467)):Error(z(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},ut===null?re.memoizedState=ut=e:ut=ut.next=e}return ut}function Rd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hu(e){var t=Ps;return Ps+=1,Tl===null&&(Tl=[]),e=Ev(Tl,e,t),t=re,(ut===null?t.memoizedState:ut.next)===null&&(t=t.alternate,W.H=t===null||t.memoizedState===null?c1:d1),e}function Bd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return hu(e);if(e.$$typeof===kC)return;if(e.$$typeof===ta)return Ht(e)}throw Error(z(438,String(e)))}function $b(e){var t=null,n=re.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=re.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Rd(),re.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=wC;return t.index++,n}function La(e,t){return typeof t=="function"?t(e):t}function _c(e){var t=it();return Hb(t,Re,e)}function Hb(e,t,n){var r=e.queue;if(r===null)throw Error(z(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var l=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(de&p)===p:(Da&p)===p){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===mi&&(c=!0);else if((Da&d)===d){u=u.next,d===mi&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,i=o):s=s.next=p,re.lanes|=d,Bo|=d;p=u.action,xi&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,re.lanes|=p,Bo|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=l,!Wn(o,e.memoizedState)&&(dt=!0,c&&(n=kl,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Hh(e){var t=it(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);Wn(o,t.memoizedState)||(dt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Lv(e,t,n){var r=re,a=it(),o=ae;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Wn((Re||a).memoizedState,n);if(i&&(a.memoizedState=n,dt=!0),a=a.queue,Ub(Uv.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||i||ut!==null&&(ut.memoizedState.tag&1)!==0,Ol(e?9:8,{destroy:void 0},Hv.bind(null,r,a,n,t),null),e){if(r.flags|=2048,ze===null)throw Error(z(349));o||(Da&127)!==0||$v(r,t,n)}return n}function $v(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=re.updateQueue,t===null?(t=Rd(),re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Hv(e,t,n,r){t.value=n,t.getSnapshot=r,Iv(t)&&jv(e)}function Uv(e,t,n){return n(function(){Iv(t)&&jv(e)})}function Iv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wn(e,n)}catch{return!0}}function jv(e){var t=Ni(e,2);t!==null&&On(t,e,2)}function Cf(e){var t=gn();if(typeof e=="function"){var n=e;if(e=n(),xi){co(!0);try{n()}finally{co(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:e},t}function Gv(e,t,n,r){return e.baseState=n,Hb(e,Re,typeof r=="function"?r:La)}function G6(e,t,n,r,a){if(zd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};W.T!==null?n(!0):o.isTransition=!1,r(o),n=t.pending,n===null?(o.next=t.pending=o,Yv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yv(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var o=W.T,i={};i.types=o!==null?o.types:null,W.T=i;try{var l=n(a,r),s=W.S;s!==null&&s(i,l),Ry(e,t,l)}catch(u){Ef(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),W.T=o}}else try{o=n(a,r),Ry(e,t,o)}catch(u){Ef(e,t,u)}}function Ry(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(r){By(e,t,r)},function(r){return Ef(e,t,r)}):By(e,t,n)}function By(e,t,n){t.status="fulfilled",t.value=n,qv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yv(e,n)))}function Ef(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=n,qv(t),t=t.next;while(t!==r)}e.action=null}function qv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Xv(e,t){return t}function Oy(e,t){if(ae){var n=ze.formState;if(n!==null){e:{var r=re;if(ae){if(Ue){t:{for(var a=Ue,o=pr;a.nodeType!==8;){if(!o){a=null;break t}if(a=hr(a.nextSibling),a===null){a=null;break t}}o=a.data,a=o==="F!"||o==="F"?a:null}if(a){Ue=hr(a.nextSibling),r=a.data==="F!";break e}}Eo(r)}r=!1}r&&(t=n[0])}}return n=gn(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xv,lastRenderedState:t},n.queue=r,n=l1.bind(null,re,r),r.dispatch=n,r=Cf(!1),o=Yb.bind(null,re,!1,r.queue),r=gn(),a={state:t,dispatch:null,action:e,pending:null},r.queue=a,n=G6.bind(null,re,a,o,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function zy(e){var t=it();return Vv(t,Re,e)}function Vv(e,t,n){if(t=Hb(e,t,Xv)[0],e=_c(La)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=hu(t)}catch(i){throw i===ql?Md:i}else r=t;t=it();var a=t.queue,o=a.dispatch;return n!==t.memoizedState&&(re.flags|=2048,Ol(9,{destroy:void 0},Y6.bind(null,a,n),null)),[r,o,e]}function Y6(e,t){e.action=t}function _y(e){var t=it(),n=Re;if(n!==null)return Vv(t,n,e);it(),t=t.memoizedState,n=it();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ol(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=re.updateQueue,t===null&&(t=Rd(),re.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Kv(){return it().memoizedState}function Dc(e,t,n,r){var a=gn();re.flags|=e,a.memoizedState=Ol(1|t,{destroy:void 0},n,r===void 0?null:r)}function Od(e,t,n,r){var a=it();r=r===void 0?null:r;var o=a.memoizedState.inst;Re!==null&&r!==null&&Ob(r,Re.memoizedState.deps)?a.memoizedState=Ol(t,o,n,r):(re.flags|=e,a.memoizedState=Ol(1|t,o,n,r))}function Dy(e,t){Dc(8390656,8,e,t)}function Ub(e,t){Od(2048,8,e,t)}function q6(e){re.flags|=4;var t=re.updateQueue;if(t===null)t=Rd(),re.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Fv(e){var t=it().memoizedState;return q6({ref:t,nextImpl:e}),function(){if((ye&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Zv(e,t){return Od(4,2,e,t)}function Qv(e,t){return Od(4,4,e,t)}function Wv(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Pv(e,t,n){n=n!=null?n.concat([e]):null,Od(4,4,Wv.bind(null,t,e),n)}function Ib(){}function Jv(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ob(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function e1(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ob(t,r[1]))return r[0];if(r=e(),xi){co(!0);try{e()}finally{co(!1)}}return n.memoizedState=[r,t],r}function jb(e,t,n){return n===void 0||(Da&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=V1(),re.lanes|=e,Bo|=e,n)}function t1(e,t,n,r){return Wn(n,t)?n:Mo.current!==null?(e=jb(e,n,r),Wn(e,t)||(dt=!0),e):(Da&106)===0||(Da&1073741824)!==0&&(de&261930)===0?(dt=!0,e.memoizedState=n):(e=V1(),re.lanes|=e,Bo|=e,t)}function n1(e,t,n,r,a){var o=ve.p;ve.p=o!==0&&8>o?o:8;var i=W.T,l={};l.types=i!==null?i.types:null,W.T=l,Yb(e,!1,t,n);try{var s=a(),u=W.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=U6(s,r);Hs(e,t,c,Qn(e))}else Hs(e,t,r,Qn(e))}catch(p){Hs(e,t,{then:function(){},status:"rejected",reason:p},Qn())}finally{ve.p=o,i!==null&&l.types!==null&&(i.types=l.types),W.T=i}}function X6(){}function Mf(e,t,n,r){if(e.tag!==5)throw Error(z(476));var a=r1(e).queue;n1(e,a,t,si,n===null?X6:function(){return a1(e),n(r)})}function r1(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:si,baseState:si,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:si},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function a1(e){var t=r1(e);t.next===null&&(t=e.alternate.memoizedState),Hs(e,t.next.queue,{},Qn())}function Gb(){return Ht(Ul)}function o1(){return it().memoizedState}function i1(){return it().memoizedState}function V6(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Qn();e=yo(n);var r=vo(t,e,n);r!==null&&(On(r,t,n),Ds(r,t,n)),t={cache:Ab()},e.payload=t;return}t=t.return}}function K6(e,t,n){var r=Qn();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zd(e)?s1(t,n):(n=Sb(e,t,n,r),n!==null&&(On(n,e,r),u1(n,t,r)))}function l1(e,t,n){var r=Qn();Hs(e,t,n,r)}function Hs(e,t,n,r){var a={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zd(e))s1(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,Wn(l,i))return Cd(e,t,a,0),ze===null&&Ad(),!1}catch{}if(n=Sb(e,t,a,r),n!==null)return On(n,e,r),u1(n,t,r),!0}return!1}function Yb(e,t,n,r){if(r={lane:2,revertLane:em(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},zd(e)){if(t)throw Error(z(479))}else t=Sb(e,n,r,2),t!==null&&On(t,e,2)}function zd(e){var t=e.alternate;return e===re||t!==null&&t===re}function s1(e,t){Nl=od=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function u1(e,t,n){if((n&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,K0(e,n)}}var ld={readContext:Ht,use:Bd,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useLayoutEffect:Pe,useInsertionEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useSyncExternalStore:Pe,useId:Pe,useHostTransitionStatus:Pe,useFormState:Pe,useActionState:Pe,useOptimistic:Pe,useMemoCache:Pe,useCacheRefresh:Pe,useEffectEvent:Pe},c1={readContext:Ht,use:Bd,useCallback:function(e,t){return gn().memoizedState=[e,t===void 0?null:t],e},useContext:Ht,useEffect:Dy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Dc(4194308,4,Wv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Dc(4194308,4,e,t)},useInsertionEffect:function(e,t){Dc(4,2,e,t)},useMemo:function(e,t){var n=gn();t=t===void 0?null:t;var r=e();if(xi){co(!0);try{e()}finally{co(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=gn();if(n!==void 0){var a=n(t);if(xi){co(!0);try{n(t)}finally{co(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=K6.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var t=gn();return e={current:e},t.memoizedState=e},useState:function(e){e=Cf(e);var t=e.queue,n=l1.bind(null,re,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ib,useDeferredValue:function(e,t){var n=gn();return jb(n,e,t)},useTransition:function(){var e=Cf(!1);return e=n1.bind(null,re,e.queue,!0,!1),gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=re,a=gn();if(ae){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),ze===null)throw Error(z(349));(de&127)!==0||$v(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Dy(Uv.bind(null,r,o,e),[e]),r.flags|=2048,Ol(9,{destroy:void 0},Hv.bind(null,r,o,n,t),null),n},useId:function(){var e=gn(),t=ze.identifierPrefix;if(ae){var n=aa,r=ra;n=(r&~(1<<32-Zn(r)-1)).toString(32)+n,t="_"+t+"R_"+n,n=id++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=I6++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Gb,useFormState:Oy,useActionState:Oy,useOptimistic:function(e){var t=gn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Yb.bind(null,re,!0,n),n.dispatch=t,[e,t]},useMemoCache:$b,useCacheRefresh:function(){return gn().memoizedState=V6.bind(null,re)},useEffectEvent:function(e){var t=gn(),n={impl:e};return t.memoizedState=n,function(){if((ye&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},d1={readContext:Ht,use:Bd,useCallback:Jv,useContext:Ht,useEffect:Ub,useImperativeHandle:Pv,useInsertionEffect:Zv,useLayoutEffect:Qv,useMemo:e1,useReducer:_c,useRef:Kv,useState:function(){return _c(La)},useDebugValue:Ib,useDeferredValue:function(e,t){var n=it();return t1(n,Re.memoizedState,e,t)},useTransition:function(){var e=_c(La)[0],t=it().memoizedState;return[typeof e=="boolean"?e:hu(e),t]},useSyncExternalStore:Lv,useId:o1,useHostTransitionStatus:Gb,useFormState:zy,useActionState:zy,useOptimistic:function(e,t){var n=it();return Gv(n,Re,e,t)},useMemoCache:$b,useCacheRefresh:i1,useEffectEvent:Fv},F6={readContext:Ht,use:Bd,useCallback:Jv,useContext:Ht,useEffect:Ub,useImperativeHandle:Pv,useInsertionEffect:Zv,useLayoutEffect:Qv,useMemo:e1,useReducer:Hh,useRef:Kv,useState:function(){return Hh(La)},useDebugValue:Ib,useDeferredValue:function(e,t){var n=it();return Re===null?jb(n,e,t):t1(n,Re.memoizedState,e,t)},useTransition:function(){var e=Hh(La)[0],t=it().memoizedState;return[typeof e=="boolean"?e:hu(e),t]},useSyncExternalStore:Lv,useId:o1,useHostTransitionStatus:Gb,useFormState:_y,useActionState:_y,useOptimistic:function(e,t){var n=it();return Re!==null?Gv(n,Re,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:$b,useCacheRefresh:i1,useEffectEvent:Fv};function Uh(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Rf={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Qn(),a=yo(r);a.payload=t,n!=null&&(a.callback=n),t=vo(e,a,r),t!==null&&(On(t,e,r),Ds(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Qn(),a=yo(r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=vo(e,a,r),t!==null&&(On(t,e,r),Ds(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Qn(),r=yo(n);r.tag=2,t!=null&&(r.callback=t),t=vo(e,r,n),t!==null&&(On(t,e,n),Ds(t,e,n))}};function Ly(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Ks(n,r)||!Ks(a,o):!0}function $y(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Rf.enqueueReplaceState(t,t.state,null)}function yi(e,t){var n=t;if("ref"in t){n={};for(var r in t)r!=="ref"&&(n[r]=t[r])}if(e=e.defaultProps){n===t&&(n=_e({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function p1(e){Wc(e)}function h1(e){console.error(e)}function f1(e){Wc(e)}function sd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function Hy(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Bf(e,t,n){return n=yo(n),n.tag=3,n.payload={element:null},n.callback=function(){sd(e,t)},n}function b1(e){return e=yo(e),e.tag=3,e}function m1(e,t,n,r){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){Hy(t,n,r)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Hy(t,n,r),typeof a!="function"&&(So===null?So=new Set([this]):So.add(this));var l=r.stack;this.componentDidCatch(r.value,{componentStack:l!==null?l:""})})}function Z6(e,t,n,r,a){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=n.alternate,t!==null&&fi(t,n,a,!0),n=Gt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return en===null?md():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===nd?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Vh(e,r,a)),!1;case 22:return n.flags|=65536,r===nd?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Vh(e,r,a)),!1}throw Error(z(435,n.tag))}return Vh(e,r,a),md(),!1}if(ae)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==yf&&(e=Error(z(422),{cause:r}),Zs(dr(e,n)))):(r!==yf&&(t=Error(z(423),{cause:r}),Zs(dr(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=dr(r,n),a=Bf(e.stateNode,r,a),$h(e,a),Je!==4&&(Je=2)),!1;var o=Error(z(520),{cause:r});if(o=dr(o,n),Gs===null?Gs=[o]:Gs.push(o),Je!==4&&(Je=2),t===null)return!0;r=dr(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Bf(n.stateNode,r,e),$h(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(So===null||!So.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=b1(a),m1(a,e,n,r),$h(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var qb=Error(z(461)),dt=!1;function xt(e,t,n,r){t.child=e===null?Rv(t,null,n,r):gi(t,e.child,n,r)}function Uy(e,t,n,r,a){n=n.render;var o=t.ref;if("ref"in r){var i={};for(var l in r)l!=="ref"&&(i[l]=r[l])}else i=r;return bi(t),r=zb(e,t,n,i,o,a),l=_b(),e!==null&&!dt?(Db(e,t,a),$a(e,t,a)):(ae&&l&&Ed(t),t.flags|=1,xt(e,t,r,a),t.child)}function Iy(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!Nb(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,g1(e,t,o,r,a)):(e=Bc(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Vb(e,a)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ks,n(i,r)&&e.ref===t.ref)return $a(e,t,a)}return t.flags|=1,e=Ba(o,r),e.ref=t.ref,e.return=t,t.child=e}function g1(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Ks(o,r)&&e.ref===t.ref)if(dt=!1,t.pendingProps=r=o,Vb(e,a))(e.flags&131072)!==0&&(dt=!0);else return t.lanes=e.lanes,$a(e,t,a)}return Of(e,t,n,r,a)}function x1(e,t,n,r){var a=r.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(r=t.child=e.child,a=0;r!==null;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,t.child=null;return jy(e,t,o,n,r)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&zc(t,o!==null?o.cachePool:null),o!==null?My(t,o):Tf(),zv(t);else return r=t.lanes=536870912,jy(e,t,o!==null?o.baseLanes|n:n,n,r)}else o!==null?(zc(t,o.cachePool),My(t,o),ko(),t.memoizedState=null):(e!==null&&zc(t,null),Tf(),ko());return xt(e,t,a,n),t.child}function Us(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jy(e,t,n,r,a){var o=Cb();return o=o===null?null:{parent:ct._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&zc(t,null),Tf(),zv(t),e!==null&&fi(e,t,r,!0),t.childLanes=a,null}function Lc(e,t){return t=_d({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gy(e,t,n){return gi(t,e.child,null,n),e=Lc(t,t.pendingProps),e.flags|=2,qn(t),t.memoizedState=null,e}function Q6(e,t,n){var r=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(r.mode==="hidden")return e=Lc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Us(null,e);if(Af(t),(e=Ue)?(e=xw(e,pr),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Co!==null?{id:ra,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},n=Sv(e),n.return=t,t.child=n,Et=t,Ue=null)):e=null,e===null)throw Eo(t);return t.lanes=536870912,null}return Lc(t,r)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(Af(t),a)if(t.flags&256)t.flags&=-257,t=Gy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(dt||fi(e,t,n,!1),a=(n&e.childLanes)!==0,dt||a){if(Mo.current===null){if(r=ze,r!==null&&(i=F0(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ni(e,i),On(r,e,i),qb;md()}t=Gy(e,t,n)}else e=o.treeContext,Ue=hr(i.nextSibling),Et=t,ae=!0,xo=null,pr=!1,e!==null&&Tv(t,e),t=Lc(t,r),t.flags|=134221824;return t}return e=Ba(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function al(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Of(e,t,n,r,a){return bi(t),n=zb(e,t,n,r,void 0,a),r=_b(),e!==null&&!dt?(Db(e,t,a),$a(e,t,a)):(ae&&r&&Ed(t),t.flags|=1,xt(e,t,n,a),t.child)}function Yy(e,t,n,r,a,o){return bi(t),t.updateQueue=null,n=Dv(t,r,n,a),_v(e),r=_b(),e!==null&&!dt?(Db(e,t,o),$a(e,t,o)):(ae&&r&&Ed(t),t.flags|=1,xt(e,t,n,o),t.child)}function qy(e,t,n,r,a){if(bi(t),t.stateNode===null){var o=bl,i=n.contextType;typeof i=="object"&&i!==null&&(o=Ht(i)),o=new n(r,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Rf,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=r,o.state=t.memoizedState,o.refs={},Mb(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Ht(i):bl,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Uh(t,n,i,r),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&Rf.enqueueReplaceState(o,o.state,null),$s(t,r,o,a),Ls(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=yi(n,l);o.props=s;var u=o.context,c=n.contextType;i=bl,typeof c=="object"&&c!==null&&(i=Ht(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||u!==i)&&$y(t,o,r,i),so=!1;var d=t.memoizedState;o.state=d,$s(t,r,o,a),Ls(),u=t.memoizedState,l||d!==u||so?(typeof p=="function"&&(Uh(t,n,p,r),u=t.memoizedState),(s=so||Ly(t,n,s,r,d,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=i,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Sf(e,t),i=t.memoizedProps,c=yi(n,i),o.props=c,p=t.pendingProps,d=o.context,u=n.contextType,s=bl,typeof u=="object"&&u!==null&&(s=Ht(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||d!==s)&&$y(t,o,r,s),so=!1,d=t.memoizedState,o.state=d,$s(t,r,o,a),Ls();var h=t.memoizedState;i!==p||d!==h||so||e!==null&&e.dependencies!==null&&td(e.dependencies)?(typeof l=="function"&&(Uh(t,n,l,r),h=t.memoizedState),(c=so||Ly(t,n,c,r,d,h,s)||e!==null&&e.dependencies!==null&&td(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,h,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,h,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=h),o.props=r,o.state=h,o.context=s,r=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),r=!1)}return o=r,al(e,t),r=(t.flags&128)!==0,o||r?(o=t.stateNode,n=r&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&r?(t.child=gi(t,e.child,null,a),t.child=gi(t,null,n,a)):xt(e,t,n,a),t.memoizedState=o.state,e=t.child):e=$a(e,t,a),e}function Xy(e,t,n,r){return hi(),t.flags|=256,xt(e,t,n,r),t.child}var zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _f(e){return{baseLanes:e,cachePool:Cv()}}function Df(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Vn),e}function y1(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(It.current&2)!==0),i&&(a=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(a?wo(t):ko(),(e=Ue)?(e=xw(e,pr),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Co!==null?{id:ra,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},n=Sv(e),n.return=t,t.child=n,Et=t,Ue=null)):e=null,e===null)throw Eo(t);return am(e)?t.lanes=32:t.lanes=536870912,null}return o=r.children,r=r.fallback,a?(ko(),a=t.mode,o=_d({mode:"hidden",children:o},a),r=ui(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=_f(n),r.childLanes=Df(e,i,n),t.memoizedState=zf,Us(null,r)):(wo(t),Xb(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return W6(e,t,o,i,r,s,l,n)}return a?(ko(),a=r.fallback,o=t.mode,l=e.child,s=l.sibling,r=Ba(l,{mode:"hidden",children:r.children}),r.subtreeFlags=l.subtreeFlags&1206910976,s!==null?a=Ba(s,a):(a=ui(a,o,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,Us(null,r),r=t.child,a=e.child.memoizedState,a===null?a=_f(n):(o=a.cachePool,o!==null?(l=ct._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=Cv(),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=Df(e,i,n),t.memoizedState=zf,Us(e.child,r)):(wo(t),n=e.child,e=n.sibling,n=Ba(n,{mode:"visible",children:r.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Xb(e,t){return t=_d({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function _d(e,t){return e=Bn(22,e,null,t),e.lanes=0,e}function gc(e,t,n){return gi(t,e.child,null,n),e=Xb(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function W6(e,t,n,r,a,o,i,l){if(n)return t.flags&256?(wo(t),t.flags&=-257,gc(e,t,l)):t.memoizedState!==null?(ko(),t.child=e.child,t.flags|=128,null):(ko(),o=a.fallback,i=t.mode,a=_d({mode:"visible",children:a.children},i),o=ui(o,i,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,gi(t,e.child,null,l),a=t.child,a.memoizedState=_f(l),a.childLanes=Df(e,r,l),t.memoizedState=zf,Us(null,a));if(wo(t),am(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,r!==""&&(a=Error(z(419)),a.stack="",a.digest=r,Zs({value:a,source:null,stack:null})),gc(e,t,l)}if(dt||fi(e,t,l,!1),r=(l&e.childLanes)!==0,dt||r){if(Mo.current!==null)return gc(e,t,l);if(r=ze,r!==null&&(a=F0(r,l),a!==0&&a!==i.retryLane))throw i.retryLane=a,Ni(e,a),On(r,e,a),qb;return ib(o)||md(),gc(e,t,l)}return ib(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Ue=hr(o.nextSibling),Et=t,ae=!0,xo=null,pr=!1,e!==null&&Tv(t,e),t=Xb(t,a.children),t.flags|=134221824,t)}function Vy(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Oc(e.return,t,n)}function Ky(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ad(n)===null&&(t=e),e=e.sibling}return t}function xc(e,t,n,r,a,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a,i.treeForkCount=o)}function Ih(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Lf(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var i=It.current;if(t.flags&128)return Ws(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Ws(t,i),a==="backwards"&&e!==null?(Ih(e),xt(e,t,r,n),Ih(e)):xt(e,t,r,n),r=ae?Fs:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vy(e,n,t);else if(e.tag===19)Vy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Ky(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Ih(t)),xc(t,!0,a,null,o,r);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ad(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}xc(t,!0,n,null,o,r);break;case"together":xc(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:n=Ky(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),xc(t,!1,a,n,o,r)}return t.child}function Fy(e,t,n){var r=t.pendingProps;return ho(t,t.type,r.value),xt(e,t,r.children,n),t.child}function $a(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Bo|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(fi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=Ba(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ba(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Vb(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&td(e)))}function P6(e,t,n){switch(t.tag){case 3:Kc(t,t.stateNode.containerInfo),ho(t,ct,e.memoizedState.cache),hi();break;case 27:case 5:uf(t);break;case 4:Kc(t,t.stateNode.containerInfo);break;case 10:ho(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Af(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return wo(t),t.flags|=128,null;r=fi(e,t,n,!1);var a=t.child.childLanes;return r||(n&a)!==0?y1(e,t,n):(wo(t),e=$a(e,t,n),e!==null?e.sibling:null)}wo(t);break;case 19:if(t.flags&128)return Lf(e,t,n);if(a=(e.flags&128)!==0,r=(n&t.childLanes)!==0,r||(fi(e,t,n,!1),r=(n&t.childLanes)!==0),a){if(r)return Lf(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ws(t,It.current),r)break;return null;case 22:return t.lanes=0,x1(e,t,n,t.pendingProps);case 24:ho(t,ct,e.memoizedState.cache)}return $a(e,t,n)}function v1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)dt=!0;else{if(!Vb(e,n)&&(t.flags&128)===0)return dt=!1,P6(e,t,n);dt=(e.flags&131072)!==0}else dt=!1,ae&&(t.flags&1048576)!==0&&Nv(t,Fs,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ai(t.elementType),t.type=e,typeof e=="function")Nb(e)?(r=yi(e,r),t.tag=1,t=qy(null,t,e,r,n)):(t.tag=0,t=Of(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===db){t.tag=11,t=Uy(null,t,e,r,n);break e}else if(a===pb){t.tag=14,t=Iy(null,t,e,r,n);break e}else if(a===ta){t.tag=10,t.type=e,t=Fy(null,t,n);break e}}throw t=lf(e)||e,Error(z(306,t,""))}}return t;case 0:return Of(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=yi(r,t.pendingProps),qy(e,t,r,a,n);case 3:e:{if(Kc(t,t.stateNode.containerInfo),e===null)throw Error(z(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Sf(e,t),$s(t,r,null,n);var i=t.memoizedState;if(r=i.cache,ho(t,ct,r),r!==o.cache&&wf(t,[ct],n,!0),Ls(),r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xy(e,t,r,n);break e}else if(r!==a){a=dr(Error(z(424)),t),Zs(a),t=Xy(e,t,r,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=hr(e.firstChild),Et=t,ae=!0,xo=null,pr=!0,n=Rv(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(hi(),r===a){t=$a(e,t,n);break e}xt(e,t,r,n)}t=t.child}return t;case 26:return al(e,t),e===null?(n=w0(t.type,null,t.pendingProps,null))?t.memoizedState=n:ae||(t.stateNode=uw(t.type,t.pendingProps,go.current,t)):t.memoizedState=w0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return uf(t),e===null&&ae&&(r=t.stateNode=yw(t.type,t.pendingProps,go.current),Et=t,pr=!0,a=Ue,zo(t.type)?(lb=a,Ue=hr(r.firstChild)):Ue=a),xt(e,t,t.pendingProps.children,n),al(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((a=r=Ue)&&(r=q3(r,t.type,t.pendingProps,pr),r!==null?(t.stateNode=r,Et=t,Ue=hr(r.firstChild),pr=!1,a=!0):a=!1),a||Eo(t)),uf(t),a=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,r=o.children,rb(a,o)?r=null:i!==null&&rb(a,i)&&(t.flags|=32),t.memoizedState!==null&&(a=zb(e,t,j6,null,null,n),Ul._currentValue=a),al(e,t),xt(e,t,r,n),t.child;case 6:return e===null&&ae&&((e=n=Ue)&&(n=X3(n,t.pendingProps,pr),n!==null?(t.stateNode=n,Et=t,Ue=null,e=!0):e=!1),e||Eo(t)),null;case 13:return y1(e,t,n);case 4:return Kc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=gi(t,null,r,n):xt(e,t,r,n),t.child;case 11:return Uy(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,al(e,t),xt(e,t,r,n),t.child;case 8:return xt(e,t,t.pendingProps.children,n),t.child;case 12:return xt(e,t,t.pendingProps.children,n),t.child;case 10:return Fy(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,bi(t),a=Ht(a),r=r(a),t.flags|=1,xt(e,t,r,n),t.child;case 14:return Iy(e,t,t.type,t.pendingProps,n);case 15:return g1(e,t,t.type,t.pendingProps,n);case 19:return Lf(e,t,n);case 31:return Q6(e,t,n);case 22:return x1(e,t,n,t.pendingProps);case 24:return bi(t),r=Ht(ct),e===null?(a=Cb(),a===null&&(a=ze,o=Ab(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Mb(t),ho(t,ct,a)):((e.lanes&n)!==0&&(Sf(e,t),$s(t,null,null,n),Ls()),a=e.memoizedState,o=t.memoizedState,a.parent!==r?(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ho(t,ct,r)):(r=o.cache,ho(t,ct,r),r!==a.cache&&wf(t,[ct],n,!0))),xt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:ae&&Ed(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:al(e,t),xt(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function Ea(e){e.flags|=4}function jh(e,t,n,r,a){var o;if((o=(e.mode&32)!==0)&&(o=n===null?N0(t,r):N0(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Z1())e.flags|=8192;else throw di=nd,Eb}else e.flags&=-16777217}function Zy(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sw(t))if(Z1())e.flags|=8192;else throw di=nd,Eb}function yc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?X0():536870912,e.lanes|=t,zl|=t)}function ks(e,t){if(!ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&1206910976,r|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function J6(e,t,n){var r=t.pendingProps;switch(Tb(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Oa(ct),Ml(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(nl(t)?Ea(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Lh())),He(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Ea(t),o!==null?(He(t),Zy(t,o)):(He(t),jh(t,a,null,r,n))):o?o!==e.memoizedState?(Ea(t),He(t),Zy(t,o)):(He(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ea(t),He(t),jh(t,a,e,r,n)),null;case 27:if(Fc(t),n=go.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ea(t);else{if(!r){if(t.stateNode===null)throw Error(z(166));return He(t),t.subtreeFlags&=-33554433,null}e=oa.current,nl(t)?ky(t,e):(e=yw(a,r,n),t.stateNode=e,Ea(t))}return He(t),t.subtreeFlags&=-33554433,null;case 5:if(Fc(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ea(t);else{if(!r){if(t.stateNode===null)throw Error(z(166));return He(t),t.subtreeFlags&=-33554433,null}if(o=oa.current,nl(t))ky(t,o);else{var i=tu(go.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof r.is=="string"?i.createElement("select",{is:r.is}):i.createElement("select"),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is=="string"?i.createElement(a,{is:r.is}):i.createElement(a)}}o[$t]=t,o[_n]=r;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(jt(o,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ea(t)}}return He(t),t.subtreeFlags&=-33554433,jh(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Ea(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(z(166));if(e=go.current,nl(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Et,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[$t]=t,e=!!(e.nodeValue===n||r!==null&&r.suppressHydrationWarning===!0||lw(e.nodeValue,n)),e||Eo(t,!0)}else e=tu(e).createTextNode(r),e[$t]=t,t.stateNode=e}return He(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=nl(t),n!==null){if(e===null){if(!r)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[$t]=t}else hi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),e=!1}else n=Lh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(qn(t),t):(qn(t),null);if((t.flags&128)!==0)throw Error(z(558))}return He(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=nl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(z(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(z(317));a[$t]=t}else hi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),a=!1}else a=Lh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(qn(t),t):(qn(t),null)}return qn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yc(t,t.updateQueue),He(t),null);case 4:return Ml(),e===null&&tm(t.stateNode.containerInfo),t.flags|=67108864,He(t),null;case 10:return Oa(t.type),He(t),null;case 19:if(Bb(t),r=t.memoizedState,r===null)return He(t),null;if(a=(t.flags&128)!==0,o=r.rendering,o===null)if(a)ks(r,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=ad(e),o!==null){for(t.flags|=128,ks(r,!1),e=o.updateQueue,t.updateQueue=e,yc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)kv(n,e),n=n.sibling;return Ws(t,It.current&1|2),ae&&Ma(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Kn()>fd&&(t.flags|=128,a=!0,ks(r,!1),t.lanes=4194304)}else{if(!a)if(e=ad(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yc(t,e),ks(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!o.alternate&&!ae)return He(t),null}else 2*Kn()-r.renderingStartTime>fd&&n!==536870912&&(t.flags|=128,a=!0,ks(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e!==null?e.sibling=o:t.child=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Kn(),e.sibling=null,o=It.current,o=a?o&1|2:o&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!n||ae?Ws(t,o):(n=o,Ie(Gt,t),Ie(It,n),en===null&&(en=t)),ae&&Ma(t,r.treeForkCount),e}return He(t),null;case 22:case 23:return qn(t),Rb(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(n&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),n=t.updateQueue,n!==null&&yc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ut(ci),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Oa(ct),He(t),null;case 25:return null;case 30:return t.flags|=33554432,He(t),null}throw Error(z(156,t.tag))}function e3(e,t){switch(Tb(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Oa(ct),Ml(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fc(t),null;case 31:if(t.memoizedState!==null){if(qn(t),t.alternate===null)throw Error(z(340));hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(qn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Bb(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ml(),null;case 10:return Oa(t.type),null;case 22:case 23:return qn(t),Rb(),e!==null&&Ut(ci),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Oa(ct),null;case 25:return null;default:return null}}function w1(e,t){switch(Tb(t),t.tag){case 3:Oa(ct),Ml();break;case 26:case 27:case 5:Fc(t);break;case 4:Ml();break;case 31:t.memoizedState!==null&&qn(t);break;case 13:qn(t);break;case 19:Bb(t);break;case 10:Oa(t.type);break;case 22:case 23:qn(t),Rb(),e!==null&&Ut(ci);break;case 24:Oa(ct)}}function fu(e,t){try{var n=t.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var o=n.create,i=n.inst;r=o(),i.destroy=r}n=n.next}while(n!==a)}}catch(l){Ae(t,t.return,l)}}function Ro(e,t,n){try{var r=t.updateQueue,a=r!==null?r.lastEffect:null;if(a!==null){var o=a.next;r=o;do{if((r.tag&e)===e){var i=r.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,a=t;var s=n,u=l;try{u()}catch(c){Ae(a,s,c)}}}r=r.next}while(r!==o)}}catch(c){Ae(t,t.return,c)}}function k1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ov(t,n)}catch(r){Ae(e,e.return,r)}}}function S1(e,t,n){n.props=yi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){Ae(e,t,r)}}function Jr(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var a=e.stateNode,o=_a(e.memoizedProps,a);(a.ref===null||a.ref.name!==o)&&(a.ref=hw(o)),r=a.ref;break;case 7:if(e.stateNode===null){var i=new Pn(e);zn(e.child,!1,G3,i,void 0,void 0),e.stateNode=i}r=e.stateNode;break;default:r=e.stateNode}typeof n=="function"?e.refCleanup=n(r):n.current=r}}catch(l){Ae(e,t,l)}}function Lt(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(a){Ae(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ae(e,t,a)}else n.current=null}function ud(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)gw(e.stateNode,t[n])}function Qy(e){for(var t=e.return;t!==null&&(Fb(t)&&gw(e.stateNode,t.stateNode),!Kb(t));)t=t.return}function Is(e){for(var t=e.return;t!==null&&(Fb(t)&&Y3(e.stateNode,t.stateNode),!Kb(t));)t=t.return}function Kb(e){return e.tag===5||e.tag===3||e.tag===27}function Fb(e){return e&&e.tag===7&&e.stateNode!==null}function $f(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){Ae(e,e.return,a)}}function Gh(e,t,n){try{var r=e.stateNode;N3(r,e.type,n,t),r[_n]=t}catch(a){Ae(e,e.return,a)}}function N1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&zo(e.type)||e.tag===4}function Yh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||N1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&zo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hf(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=na)),ud(e,r),be=!0;else if(a!==4&&(a===27&&(ud(e,r),r=null,zo(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Hf(e,t,n,r),e=e.sibling;e!==null;)Hf(e,t,n,r),e=e.sibling}function cd(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),ud(e,r),be=!0;else if(a!==4&&(a===27&&(ud(e,r),r=null,zo(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(cd(e,t,n,r),e=e.sibling;e!==null;)cd(e,t,n,r),e=e.sibling}function T1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);jt(t,r,n),t[$t]=e,t[_n]=n}catch(o){Ae(e,e.return,o)}}var dd=!1,Xn=null;function Wy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(dd=!0)}var ea=null;function Py(){var e=ea;return ea=null,e}var Rn=0;function Xl(e,t,n,r,a){return Rn=0,A1(e.child,t,n,r,a)}function A1(e,t,n,r,a){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(r!==null){var l=ab(i);r.push(l),l.view&&(o=!0)}else o||ab(i).view&&(o=!0);dd=!0,cw(i,Rn===0?t:t+"_"+Rn,n),Rn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||A1(e.child,t,n,r,a)&&(o=!0));e=e.sibling}return o}function la(e,t){for(;e!==null;)e.tag===5?dw(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||la(e.child,t)),e=e.sibling}function $c(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&($c(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Ia(t.default,t.share),t!=="none"&&(Xl(e,n,t,null,!1)||la(e.child,!1))}e=e.sibling}}function Uf(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,a=_a(r,n),o=Ia(r.default,n.paired?r.share:r.enter);o!=="none"?Xl(e,a,o,null,!1)?($c(e),n.paired||t||_l(e,r.onEnter)):la(e.child,!1):$c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Uf(e,t),e=e.sibling;else $c(e)}function If(e){if(Xn!==null&&Xn.size!==0){var t=Xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,r=n.name;if(r!=null&&r!=="auto"){var a=t.get(r);if(a!==void 0){var o=Ia(n.default,n.share);if(o!=="none"&&(Xl(e,r,o,null,!1)?(o=e.stateNode,a.paired=o,o.paired=a,_l(e,n.onShare)):la(e.child,!1)),t.delete(r),t.size===0)break}}}If(e)}e=e.sibling}}}function jf(e){if(e.tag===30){var t=e.memoizedProps,n=_a(t,e.stateNode),r=Xn!==null?Xn.get(n):void 0,a=Ia(t.default,r!==void 0?t.share:t.exit);a!=="none"&&(Xl(e,n,a,null,!1)?r!==void 0?(a=e.stateNode,r.paired=a,a.paired=r,Xn.delete(n),_l(e,t.onShare)):_l(e,t.onExit):la(e.child,!1)),Xn!==null&&If(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jf(e),e=e.sibling;else Xn!==null&&If(e)}function C1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=_a(t,e.stateNode);t=Ia(t.default,t.update),e.flags&=-5,t!=="none"&&Xl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&C1(e);e=e.sibling}}function Gf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,la(e.child,!1))}Gf(e)}e=e.sibling}}function Hc(e){if(e.tag===30)e.stateNode.paired=null,la(e.child,!1),Gf(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hc(e),e=e.sibling;else Gf(e)}function E1(e){for(e=e.child;e!==null;)e.tag===30?la(e.child,!1):(e.subtreeFlags&33554432)!==0&&E1(e),e=e.sibling}function Zb(e,t,n,r,a,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Rn<o.length){var u=o[Rn],c=ab(s);(u.view||c.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var d=c.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&cw(s,Rn===0?n:n+"_"+Rn,a),l&&(e.flags&4)!==0||(ea===null&&(ea=[]),ea.push(s,Rn===0?r:r+"_"+Rn,t.memoizedProps)),Rn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Zb(e,t.child,n,r,a,o,i)&&(l=!0));t=t.sibling}return l}function M1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,a=_a(n,r),o=Ia(n.default,n.update);if(t){r=r.clones;var i=r===null?null:r.map(R3)}else i=e.memoizedState,e.memoizedState=null;r=e;var l=e.child;Rn=0,a=Zb(r,l,a,a,o,i,!1),(e.flags&4)!==0&&a&&(t||_l(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&M1(e,t);e=e.sibling}}var Tt=!1,Se=!1,Qr=!1,qh=!1,Jy=typeof WeakSet=="function"?WeakSet:Set,At=null,Wr=!1,Rs=!1,pd=!1,Yf=!1;function t3(e,t,n){if(e=e.containerInfo,tb=Il,e=fv(e),wb(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var o=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var l=0,s=-1,u=-1,c=0,p=0,d=e,h=null;t:for(;;){for(var f;d!==r||o!==0&&d.nodeType!==3||(s=l+o),d!==i||a!==0&&d.nodeType!==3||(u=l+a),d.nodeType===3&&(l+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===e)break t;if(h===r&&++c===o&&(s=l),h===i&&++p===a&&(u=l),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}r=s===-1||u===-1?null:{start:s,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},Il=!1,n=(n&335544064)===n,At=t,t=n?9270:1024;At!==null;){if(e=At,n&&(r=e.deletions,r!==null))for(o=0;o<r.length;o++)n&&jf(r[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Wy(e),vc(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&jf(r),vc(n);continue}else if(r!==null&&r.memoizedState!==null){n&&Wy(e),vc(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,At=r):(n&&C1(e),vc(n))}}Xn=null}function vc(e){for(;At!==null;){var t=At,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var i=yi(t.type,a);n=o.getSnapshotBeforeUpdate(i,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ae(t,t.return,l)}}break;case 3:if((a&1024)!==0){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)ob(r);else if(n===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ob(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=_a(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ia(a.default,a.update),a!=="none"&&Xl(r,n,a,r.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(z(163))}if(r=t.sibling,r!==null){r.return=t.return,At=r;break}At=t.return}}function R1(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Pr(e,n),r&4&&fu(5,n);break;case 1:if(Pr(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ae(n,n.return,i)}else{var a=yi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ae(n,n.return,i)}}r&64&&k1(n),r&512&&Jr(n,n.return);break;case 3:if(Pr(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ov(e,t)}catch(i){Ae(n,n.return,i)}}break;case 27:t===null&&r&4&&T1(n);case 26:case 5:Pr(e,n),t===null&&r&4&&$f(n),r&512&&Jr(n,n.return);break;case 12:Pr(e,n);break;case 31:Pr(e,n),r&4&&_1(e,n);break;case 13:Pr(e,n),r&4&&D1(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=h3.bind(null,n),V3(e,n))));break;case 22:if(r=n.memoizedState!==null||Tt,!r){var o=t!==null&&t.memoizedState!==null||Se;t=Tt,a=Se,Tt=r,(Se=o)&&!a?(r=2,(n.subtreeFlags&8772)!==0&&(r|=1),Dr(e,n,r)):Pr(e,n),Tt=t,Se=a}break;case 30:Pr(e,n),r&512&&Jr(n,n.return);break;case 7:r&512&&Jr(n,n.return);default:Pr(e,n)}}function qf(e,t){for(e=e.child;e!==null;)B1(e,t),e=e.sibling}function B1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var a=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;a.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ae(e,e.return,s)}Xf(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(s){Ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?b0(l,!0):b0(e.stateNode,!1)}catch(s){Ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&qf(e,t);break;default:qf(e,t)}}function Xf(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:B1(n,r);break e;case 22:n.memoizedState===null&&Xf(n,r);break e;default:Xf(n,r)}}e=e.sibling}}function O1(e){var t=e.alternate;t!==null&&(e.alternate=null,O1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&kd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,En=!1;function _r(e,t,n){for(n=n.child;n!==null;)z1(e,t,n),n=n.sibling}function z1(e,t,n){if(Fn&&typeof Fn.onCommitFiberUnmount=="function")try{Fn.onCommitFiberUnmount(lu,n)}catch{}switch(n.tag){case 26:Se||Lt(n,t),_r(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||Lt(n,t),Is(n);var r=Ge,a=En;zo(n.type)&&(Ge=n.stateNode,En=!1),_r(e,t,n),vw(n.stateNode,n.type,n.memoizedProps),Ge=r,En=a;break;case 5:Se||Lt(n,t),Is(n);case 6:if(n.tag===6&&Is(n),r=Ge,a=En,Ge=null,_r(e,t,n),Ge=r,En=a,Ge!==null)if(En)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}else try{Ge.removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}break;case 18:Ge!==null&&(En?(e=Ge,f0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),jl(e)):f0(Ge,n.stateNode));break;case 4:r=Ge,a=En,Ge=n.stateNode.containerInfo,En=!0,_r(e,t,n),Ge=r,En=a;break;case 0:case 11:case 14:case 15:Ro(2,n,t),Se||Ro(4,n,t),_r(e,t,n);break;case 1:Se||(Lt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"&&S1(n,t,r)),_r(e,t,n);break;case 21:_r(e,t,n);break;case 22:Se=(r=Se)||n.memoizedState!==null,_r(e,t,n),Se=r;break;case 30:Lt(n,t),_r(e,t,n);break;case 7:Se||Lt(n,t),_r(e,t,n);break;default:_r(e,t,n)}}function _1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{jl(e)}catch(n){Ae(t,t.return,n)}}}function D1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{jl(e)}catch(n){Ae(t,t.return,n)}}function n3(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Jy),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Jy),t;default:throw Error(z(435,e.tag))}}function wc(e,t){var n=n3(e);t.forEach(function(r){if(!n.has(r)){n.add(r);var a=f3.bind(null,e,r);r.then(a,a)}})}function bn(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(zo(s.type)){Ge=s.stateNode,En=!1;break e}break;case 5:Ge=s.stateNode,En=!1;break e;case 3:case 4:Ge=s.stateNode.containerInfo,En=!0;break e}s=s.return}if(Ge===null)throw Error(z(160));z1(i,l,o),Ge=null,En=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)L1(t,e,n),t=t.sibling}var Lr=null;function L1(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var o=0;o<r.length;o++){var i=r[o];i.ref.impl=i.nextImpl}bn(t,e,n),mn(e),a&4&&(Ro(3,e,e.return),fu(3,e),Ro(5,e,e.return));break;case 1:bn(t,e,n),mn(e),a&512&&(Se||r===null||Lt(r,r.return)),a&64&&Tt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Lr,bn(t,e,n),mn(e),a&512&&(Se||r===null||Lt(r,r.return)),a&4)if(a=r!==null?r.memoizedState:null,n=e.memoizedState,r===null)if(n===null)if(e.stateNode===null)if(Tt)e.stateNode=uw(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case"title":r=a.getElementsByTagName("title")[0],(!r||r[cu]||r[$t]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector("head > title"))),jt(r,t,n),r[$t]=e,Ct(r),t=r;break e;case"link":if(o=S0("link","href",a).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}r=a.createElement(t),jt(r,t,n),a.head.appendChild(r);break;case"meta":if(o=S0("meta","content",a).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}r=a.createElement(t),jt(r,t,n),a.head.appendChild(r);break;default:throw Error(z(468,t))}r[$t]=e,Ct(r),t=r}e.stateNode=t}else Tt||sb(o,e.type,e.stateNode);else e.stateNode=k0(o,n,e.memoizedProps);else a!==n?(a===null?(t=r.stateNode,t===null||Se||t.parentNode.removeChild(t)):a.count--,n===null?Tt||sb(o,e.type,e.stateNode):k0(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Gh(e,e.memoizedProps,r.memoizedProps);break;case 27:bn(t,e,n),mn(e),a&512&&(Se||r===null||Lt(r,r.return)),r!==null&&a&4&&Gh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=Qr,Qr=!1,bn(t,e,n),Qr=o,mn(e),a&512&&(Se||r===null||Lt(r,r.return)),e.flags&32){t=e.stateNode;try{Bl(t,""),be=!0}catch(c){Ae(e,e.return,c)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Gh(e,t,r!==null?r.memoizedProps:t)),a&1024&&(qh=!0);break;case 6:if(bn(t,e,n),mn(e),a&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(c){Ae(e,e.return,c)}}break;case 3:if(be=!1,Gc=null,o=Lr,Lr=nu(t.containerInfo),bn(t,e,n),Lr=o,mn(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{jl(t.containerInfo)}catch(c){Ae(e,e.return,c)}qh&&(qh=!1,$1(e)),be=!1;break;case 4:a=Qr,Qr=Tt,r=oy(),o=Lr,Lr=nu(e.stateNode.containerInfo),bn(t,e,n),mn(e),Lr=o,be&&Rs&&(pd=!0),be=r,Qr=a;break;case 12:bn(t,e,n),mn(e);break;case 31:bn(t,e,n),mn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wc(e,t)));break;case 13:bn(t,e,n),mn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Dd=Kn()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wc(e,t)));break;case 22:o=e.memoizedState!==null,i=r!==null&&r.memoizedState!==null;var l=Tt,s=Se,u=Qr;Tt=l||o,Qr=u||o,Se=s||i,bn(t,e,n),Se=s,Qr=u,Tt=l,mn(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||i||Tt||Se||(t=i||Se,n=Tt,r=Se,Tt=o||Tt,Se=t,io(e,2),Tt=n,Se=r),!o&&Qr||qf(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,wc(e,n))));break;case 19:bn(t,e,n),mn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wc(e,t)));break;case 30:a&512&&(Se||r===null||Lt(r,r.return)),a=oy(),o=Rs,i=(n&335544064)===n,l=e.memoizedProps,Rs=i&&Ia(l.default,l.update)!=="none",bn(t,e,n),mn(e),i&&r!==null&&be&&(e.flags|=4),Rs=o,be=a;break;case 21:break;case 7:a&512&&(Se||r===null||Lt(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:bn(t,e,n),mn(e)}}function mn(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(N1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Fb(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Kb(a))break;a=a.return}var i=r;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=Yh(e);cd(e,s,l,i);break;case 5:var u=n.stateNode;n.flags&32&&(Bl(u,""),n.flags&=-33);var c=Yh(e);cd(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,d=Yh(e);Hf(e,d,p,i);break;default:throw Error(z(161))}}catch(h){Ae(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function $1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;$1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Il=!0,t.reset(),Il=!1),e=e.sibling}}function rl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)H1(t,e),t=t.sibling;else M1(t,!1)}function H1(e,t){var n=e.alternate;if(n===null)Uf(e,!1);else switch(e.tag){case 3:if(Yf=Wr=!1,Py(),rl(t,e),!Wr&&!pd){if(e=ea,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var a=e[r+1];dw(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Yf=!0}ea=null;break;case 5:rl(t,e);break;case 4:r=Wr,Wr=!1,rl(t,e),Wr&&(pd=!0),Wr=r;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Uf(e,!1):rl(t,e));break;case 30:r=Wr,a=Py(),Wr=!1,rl(t,e),Wr&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=_a(o,i),i=_a(n.memoizedProps,i);var l=Ia(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Rn=0,t=Zb(e,n,t,i,l,o,!0),Rn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(_l(e,e.memoizedProps.onUpdate),ea=a):a!==null&&(a.push.apply(a,ea),ea=a),Wr=(e.flags&32)!==0?!0:r;break;default:rl(t,e)}}function Pr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)R1(e,t.alternate,t),t=t.sibling}function io(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Ro(4,n,n.return),io(n,r);break;case 1:Lt(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&S1(n,n.return,a),io(n,r);break;case 27:(r&2)!==0&&vw(n.stateNode,n.type,n.memoizedProps);case 5:Lt(n,n.return),n.tag!==5&&n.tag!==27||Is(n),io(n,r);break;case 6:Is(n);break;case 26:Lt(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Se||a.parentNode.removeChild(a),io(n,r);break;case 22:n.memoizedState===null&&io(n,r);break;case 30:Lt(n,n.return),io(n,r);break;case 7:Lt(n,n.return);default:io(n,r)}e=e.sibling}}function Dr(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var r=t.alternate,a=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Dr(a,o,n),fu(4,o);break;case 1:if(Dr(a,o,n),r=o,a=r.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){Ae(r,r.return,c)}if(r=o,a=r.updateQueue,a!==null){var s=r.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)Bv(u[a],s)}catch(c){Ae(r,r.return,c)}}l&&i&64&&k1(o),Jr(o,o.return);break;case 27:(n&2)!==0&&T1(o);case 5:o.tag!==5&&o.tag!==27||Qy(o),Dr(a,o,n),l&&r===null&&i&4&&$f(o),Jr(o,o.return);break;case 6:Qy(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||Tt||sb(nu(s.ownerDocument),o.type,s),Dr(a,o,n),l&&r===null&&i&4&&$f(o),Jr(o,o.return);break;case 12:Dr(a,o,n);break;case 31:Dr(a,o,n),l&&i&4&&_1(a,o);break;case 13:Dr(a,o,n),l&&i&4&&D1(a,o);break;case 22:o.memoizedState===null&&Dr(a,o,n),Jr(o,o.return);break;case 30:Dr(a,o,n),Jr(o,o.return);break;case 7:Jr(o,o.return);default:Dr(a,o,n)}t=t.sibling}}function Qb(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pu(n))}function Wb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pu(e))}function ir(e,t,n,r){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)U1(e,t,n,r),t=t.sibling;else a&&E1(t)}function U1(e,t,n,r){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Hc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:ir(e,t,n,r),o&2048&&fu(9,t);break;case 1:ir(e,t,n,r);break;case 3:ir(e,t,n,r),a&&Yf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&pu(o)));break;case 12:if(o&2048){ir(e,t,n,r),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Ae(t,t.return,u)}}else ir(e,t,n,r);break;case 31:ir(e,t,n,r);break;case 13:ir(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(a&&l!==null&&l.memoizedState===null&&Hc(l),i._visibility&2?ir(e,t,n,r):js(e,t)):(a&&l!==null&&l.memoizedState!==null&&Hc(t),i._visibility&2?ir(e,t,n,r):(i._visibility|=2,ol(e,t,n,r,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Qb(l,t);break;case 24:ir(e,t,n,r),o&2048&&Wb(t.alternate,t);break;case 30:a&&(o=t.alternate,o!==null&&(la(o.child,!0),la(t.child,!0))),ir(e,t,n,r);break;default:ir(e,t,n,r)}}function ol(e,t,n,r,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=r,u=i.flags;switch(i.tag){case 0:case 11:case 15:ol(o,i,l,s,a),fu(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?ol(o,i,l,s,a):js(o,i):(c._visibility|=2,ol(o,i,l,s,a)),a&&u&2048&&Qb(i.alternate,i);break;case 24:ol(o,i,l,s,a),a&&u&2048&&Wb(i.alternate,i);break;default:ol(o,i,l,s,a)}t=t.sibling}}function js(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:js(n,r),a&2048&&Qb(r.alternate,r);break;case 24:js(n,r),a&2048&&Wb(r.alternate,r);break;default:js(n,r)}t=t.sibling}}var oi=8192;function ni(e,t,n){if(e.subtreeFlags&oi)for(e=e.child;e!==null;)I1(e,t,n),e=e.sibling}function I1(e,t,n){switch(e.tag){case 26:ni(e,t,n),e.flags&oi&&(e.memoizedState!==null?i5(n,Lr,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&T0(n,e)));break;case 5:ni(e,t,n),e.flags&oi&&(e=e.stateNode,(t&335544128)===t&&T0(n,e));break;case 3:case 4:var r=Lr;Lr=nu(e.stateNode.containerInfo),ni(e,t,n),Lr=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=oi,oi=16777216,ni(e,t,n),oi=r):ni(e,t,n));break;case 30:if((e.flags&oi)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var a=e.stateNode;a.paired=null,Xn===null&&(Xn=new Map),Xn.set(r,a)}ni(e,t,n);break;default:ni(e,t,n)}}function j1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ss(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];At=r,Y1(r,e)}j1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)G1(e),e=e.sibling}function G1(e){switch(e.tag){case 0:case 11:case 15:Ss(e),e.flags&2048&&Ro(9,e,e.return);break;case 3:Ss(e);break;case 12:Ss(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Uc(e)):Ss(e);break;default:Ss(e)}}function Uc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];At=r,Y1(r,e)}j1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ro(8,t,t.return),Uc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Uc(t));break;default:Uc(t)}e=e.sibling}}function Y1(e,t){for(;At!==null;){var n=At;switch(n.tag){case 0:case 11:case 15:Ro(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:pu(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,At=r;else e:for(n=e;At!==null;){r=At;var a=r.sibling,o=r.return;if(O1(r),r===n){At=null;break e}if(a!==null){a.return=o,At=a;break e}At=o}}}var r3={getCacheForType:function(e){var t=Ht(ct),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ht(ct).controller.signal}},a3=typeof WeakMap=="function"?WeakMap:Map,ye=0,ze=null,se=null,de=0,Ne=0,Gn=null,fo=!1,Vl=!1,Pb=!1,Ha=0,Je=0,Bo=0,pi=0,hd=0,Vn=0,zl=0,Gs=null,Mn=null,Vf=!1,Dd=0,q1=0,fd=1/0,bd=null,So=null,Ve=0,Hr=null,vi=null,ia=0,Kf=0,Ff=null,X1=null,Al=null,Cl=null,El=null,Ys=0,Ic=null;function Qn(){return(ye&2)!==0&&de!==0?de&-de:W.T!==null?em():Z0()}function V1(){if(Vn===0)if((de&536870912)===0||ae){var e=sc;sc<<=1,(sc&3932160)===0&&(sc=262144),Vn=e}else Vn=536870912;return e=Gt.current,e!==null&&(e.flags|=32),Vn}function _l(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=hw(_a(e.memoizedProps,n))),Cl===null&&(Cl=[]),Cl.push(t.bind(null,r))}}function On(e,t,n){(e===ze&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(Dl(e,0),bo(e,de,Vn,!1)),uu(e,n),((ye&2)===0||e!==ze)&&(e===ze&&((ye&2)===0&&(pi|=n),Je===4&&bo(e,de,Vn,!1)),ua(e))}function K1(e,t,n){if((ye&6)!==0)throw Error(z(327));var r=!n&&(t&127)===0&&(t&e.expiredLanes)===0||su(e,t),a=r?l3(e,t):Xh(e,t,!0),o=r;do{if(a===0){Vl&&!r&&bo(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!o3(n)){a=Xh(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;a=Gs;var s=l.current.memoizedState.isDehydrated;if(s&&(Dl(l,i).flags|=256),i=Xh(l,i,!1),i!==2&&i!==6){if(Pb&&!s){l.errorRecoveryDisabledLanes|=o,pi|=o,a=4;break e}o=Mn,Mn=a,o!==null&&(Mn===null?Mn=o:Mn.push.apply(Mn,o))}a=i}if(o=!1,a!==2)continue}}if(a===1){Dl(e,0),bo(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:bo(r,t,Vn,!fo);break e;case 2:Mn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(a=Dd+300-Kn(),10<a)){if(bo(r,t,Vn,!fo),wd(r,0,!0)!==0)break e;ia=t,r.timeoutHandle=nm(e0.bind(null,r,n,Mn,bd,Vf,t,Vn,pi,zl,fo,o,"Throttled",-0,0),a);break e}e0(r,n,Mn,bd,Vf,t,Vn,pi,zl,fo,o,null,-0,0)}}break}while(!0);ua(e)}function e0(e,t,n,r,a,o,i,l,s,u,c,p,d,h){e.timeoutHandle=-1;var f=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||f&8192||(f&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:na},Xn=null,I1(t,o,p),x&&(f=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(f.count++,f.waitingForViewTransition=!0,f=ru.bind(f),x.finished.then(f,f))),f=(o&62914560)===o?Dd-Kn():(o&4194048)===o?q1-Kn():0,f=l5(p,f),f!==null)){ia=o,e.cancelPendingCommit=f(n0.bind(null,e,t,o,n,r,a,i,l,s,u,c,p,null,d,h)),bo(e,o,i,!u);return}n0(e,t,o,n,r,a,i,l,s,u,c,p)}function o3(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!Wn(o(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bo(e,t,n,r){t=q0(e,t),t&=~hd,t&=~pi,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var o=31-Zn(a),i=1<<o;r[o]=-1,a&=~i}n!==0&&V0(e,n,t)}function Ld(){return(ye&6)===0?(bu(0,!1),!1):!0}function Jb(){if(se!==null){if(Ne===0)var e=se.return;else e=se,Ra=Ti=null,Lb(e),Sl=null,Qs=0,e=se;for(;e!==null;)w1(e.alternate,e),e=e.return;se=null}}function Dl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,C3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ia=0,Jb(),ze=e,se=n=Ba(e.current,null),de=t,Ne=0,Gn=null,fo=!1,Vl=su(e,t),Pb=!1,zl=Vn=hd=pi=Bo=Je=0,Mn=Gs=null,Vf=!1,Ha=q0(e,t),Ad(),n}function F1(e,t){re=null,W.H=ld,t===ql||t===Md?(t=Cy(),Ne=3):t===Eb?(t=Cy(),Ne=4):Ne=t===qb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Gn=t,se===null&&(Je=1,sd(e,dr(t,e.current)))}function Z1(){var e=Gt.current;return e===null?!0:(de&4194048)===de?en===null:(de&62914560)===de||(de&536870912)!==0?e===en:!1}function Q1(){var e=W.H;return W.H=ld,e===null?ld:e}function W1(){var e=W.A;return W.A=r3,e}function md(){Je=4,fo||(de&4194048)!==de&&Gt.current!==null||(Vl=!0),(Bo&134217727)===0&&(pi&134217727)===0||ze===null||bo(ze,de,Vn,!1)}function Xh(e,t,n){var r=ye;ye|=2;var a=Q1(),o=W1();(ze!==e||de!==t)&&(bd=null,Dl(e,t)),t=!1;var i=Je;e:do try{if(Ne!==0&&se!==null){var l=se,s=Gn;switch(Ne){case 8:Jb(),i=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var u=Ne;if(Ne=0,Gn=null,xl(e,l,s,u),n&&Vl){i=0;break e}break;default:u=Ne,Ne=0,Gn=null,xl(e,l,s,u)}}i3(),i=Je;break}catch(c){F1(e,c)}while(!0);return t&&e.shellSuspendCounter++,Ra=Ti=null,ye=r,W.H=a,W.A=o,se===null&&(ze=null,de=0,Ad()),i}function i3(){for(;se!==null;)P1(se)}function l3(e,t){var n=ye;ye|=2;var r=Q1(),a=W1();ze!==e||de!==t?(bd=null,fd=Kn()+500,Dl(e,t)):Vl=su(e,t);e:do try{if(Ne!==0&&se!==null){t=se;var o=Gn;t:switch(Ne){case 1:Ne=0,Gn=null,xl(e,t,o,1);break;case 2:case 9:if(Ay(o)){Ne=0,Gn=null,t0(t);break}t=function(){Ne!==2&&Ne!==9||ze!==e||(Ne=7),ua(e)},o.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:Ay(o)?(Ne=0,Gn=null,t0(t)):(Ne=0,Gn=null,xl(e,t,o,7));break;case 5:var i=null;switch(se.tag){case 26:i=se.memoizedState;case 5:case 27:var l=se;if(i?Sw(i):l.stateNode.complete){Ne=0,Gn=null;var s=l.sibling;if(s!==null)se=s;else{var u=l.return;u!==null?(se=u,$d(u)):se=null}break t}}Ne=0,Gn=null,xl(e,t,o,5);break;case 6:Ne=0,Gn=null,xl(e,t,o,6);break;case 8:Jb(),Je=6;break e;default:throw Error(z(462))}}s3();break}catch(c){F1(e,c)}while(!0);return Ra=Ti=null,W.H=r,W.A=a,ye=n,se!==null?0:(ze=null,de=0,Ad(),Je)}function s3(){for(;se!==null&&!TC();)P1(se)}function P1(e){var t=v1(e.alternate,e,Ha);e.memoizedProps=e.pendingProps,t===null?$d(e):se=t}function t0(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yy(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=Yy(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:Lb(t);var r=t;r===Et&&(ae?(ed(r),r.tag===5&&r.stateNode!=null&&(Ue=r.stateNode)):(ed(r),ae=!0));default:w1(n,t),t=se=kv(t,Ha),t=v1(n,t,Ha)}e.memoizedProps=e.pendingProps,t===null?$d(e):se=t}function xl(e,t,n,r){Ra=Ti=null,Lb(t),Sl=null,Qs=0;var a=t.return;try{if(Z6(e,a,t,n,de)){Je=1,sd(e,dr(n,e.current)),se=null;return}}catch(o){if(a!==null)throw se=a,o;Je=1,sd(e,dr(n,e.current)),se=null;return}t.flags&32768?(ae||r===1?e=!0:Vl||(de&536870912)!==0?e=!1:(fo=e=!0,(r===2||r===9||r===3||r===6)&&(r=Gt.current,r!==null&&r.tag===13&&(r.flags|=16384))),J1(t,e)):$d(t)}function $d(e){var t=e;do{if((t.flags&32768)!==0){J1(t,fo);return}e=t.return;var n=J6(t.alternate,t,Ha);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Je===0&&(Je=5)}function J1(e,t){do{var n=e3(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);Je=6,se=null}function n0(e,t,n,r,a,o,i,l,s,u,c,p){e.cancelPendingCommit=null;do Hd();while(Ve!==0);if((ye&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===ze&&(se=ze=null,de=0),vi=t,Hr=e,ia=n,Ff=a,X1=r,u3(e,t,n,i,l,s,p)}}function u3(e,t,n,r,a,o,i){var l=t.lanes|t.childLanes;if(Kf=l,l|=kb,DC(e,n,l,r,a,o),Cl=null,(n&335544064)===n?(El=$6(e),r=10262):(El=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,b3(Zc,function(){return Pf(),null})):(e.callbackNode=null,e.callbackPriority=0),dd=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=W.T,W.T=null,a=ve.p,ve.p=2,o=ye,ye|=4;try{t3(e,t,n)}finally{ye=o,ve.p=a,W.T=r}}Ve=1,dd?Al=z3(i,e.containerInfo,El,Zf,Qf,d3,Wf,Pf,c3,null,null):(Zf(),Qf(),Wf())}function c3(e){if(Ve!==0){var t=Hr.onRecoverableError;t(e,{componentStack:null})}}function d3(){Ve===3&&(Ve=0,H1(vi,Hr),Ve=4)}function Zf(){if(Ve===1){Ve=0;var e=Hr,t=vi,n=ia,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=W.T,W.T=null;var a=ve.p;ve.p=2;var o=ye;ye|=4;try{Rs=pd=!1,L1(t,e,n),n=nb;var i=fv(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&hv(l.ownerDocument.documentElement,l)){if(s!==null&&wb(l)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),f=l.textContent.length,x=Math.min(s.start,f),v=s.end===void 0?x:Math.min(s.end,f);!h.extend&&x>v&&(i=v,v=x,x=i);var b=xy(l,x),m=xy(l,v);if(b&&m&&(h.rangeCount!==1||h.anchorNode!==b.node||h.anchorOffset!==b.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var g=p.createRange();g.setStart(b.node,b.offset),h.removeAllRanges(),x>v?(h.addRange(g),h.extend(m.node,m.offset)):(g.setEnd(m.node,m.offset),h.addRange(g))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Il=!!tb,nb=tb=null}finally{ye=o,ve.p=a,W.T=r}}e.current=t,Ve=2}}function Qf(){if(Ve===2){Ve=0;var e=Hr,t=vi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=W.T,W.T=null;var r=ve.p;ve.p=2;var a=ye;ye|=4;try{R1(e,t.alternate,t)}finally{ye=a,ve.p=r,W.T=n}}Ve=3}}function Wf(){if(Ve===4||Ve===3){Ve=0;var e=Al;Al=null,AC();var t=Hr,n=vi,r=ia,a=X1,o=(r&335544064)===r?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ve=5:(Ve=0,vi=Hr=null,ew(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(So=null),bb(r),n=n.stateNode,Fn&&typeof Fn.onCommitFiberRoot=="function")try{Fn.onCommitFiberRoot(lu,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=W.T,o=ve.p,ve.p=2,W.T=null;try{for(var i=t.onRecoverableError,l=0;l<a.length;l++){var s=a[l];i(s.value,{componentStack:s.stack})}}finally{W.T=n,ve.p=o}}if(a=Cl,i=El,El=null,a!==null&&(Cl=null,i===null&&(i=[]),e!==null))for(s=0;s<a.length;s++)n=(0,a[s])(i),n!==void 0&&e.finished.finally(n);(ia&3)!==0&&Hd(),ua(t),o=t.pendingLanes,(r&261930)!==0&&(o&42)!==0?t===Ic?Ys++:(Ys=0,Ic=t):(Ys=0,Ic=null),bu(0,!1)}}function ew(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pu(t)))}function Hd(){return Al!==null&&(Al.skipTransition(),Al=null),Zf(),Qf(),Wf(),Pf()}function Pf(){if(Ve!==5)return!1;var e=Hr,t=Kf;Kf=0;var n=bb(ia),r=W.T,a=ve.p;try{ve.p=32>n?32:n,W.T=null,n=Ff,Ff=null;var o=Hr,i=ia;if(Ve=0,vi=Hr=null,ia=0,(ye&6)!==0)throw Error(z(331));var l=ye;if(ye|=4,G1(o.current),U1(o,o.current,i,n),ye=l,bu(0,!1),Fn&&typeof Fn.onPostCommitFiberRoot=="function")try{Fn.onPostCommitFiberRoot(lu,o)}catch{}return!0}finally{ve.p=a,W.T=r,ew(e,t)}}function r0(e,t,n){t=dr(n,t),t=Bf(e.stateNode,t,2),e=vo(e,t,2),e!==null&&(uu(e,2),ua(e))}function Ae(e,t,n){if(e.tag===3)r0(e,e,n);else for(;t!==null;){if(t.tag===3){r0(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(So===null||!So.has(r))){e=dr(n,e),n=b1(2),r=vo(t,n,2),r!==null&&(m1(n,r,t,e),uu(r,2),ua(r));break}}t=t.return}}function Vh(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new a3;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(Pb=!0,a.add(n),e=p3.bind(null,e,t,n),t.then(e,e))}function p3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ze===e&&(de&n)===n&&((Je===4||Je===3&&(de&62914560)===de&&300>Kn()-Dd)&&(ye&2)===0?Dl(e,0):hd|=n,zl===de&&(zl=0)),ua(e)}function tw(e,t){t===0&&(t=X0()),e=Ni(e,t),e!==null&&(uu(e,t),ua(e))}function h3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),tw(e,n)}function f3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(z(314))}r!==null&&r.delete(t),tw(e,n)}function b3(e,t){return hb(e,t)}var Ll=null,il=null,Jf=!1,gd=!1,Kh=!1,mo=0;function ua(e){e!==il&&e.next===null&&(il===null?Ll=il=e:il=il.next=e),gd=!0,Jf||(Jf=!0,g3())}function bu(e,t){if(!Kh&&gd){Kh=!0;do for(var n=!1,r=Ll;r!==null;){if(!t)if(e!==0){var a=r.pendingLanes;if(a===0)var o=0;else{var i=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-Zn(42|e)+1)-1,o&=a&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,a0(r,o))}else o=de,o=wd(r,r===ze?o:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(o&3)===0||su(r,o)||(n=!0,a0(r,o));r=r.next}while(n);Kh=!1}}function m3(){nw()}function nw(){gd=Jf=!1;var e=0;mo!==0&&A3()&&(e=mo);for(var t=Kn(),n=null,r=Ll;r!==null;){var a=r.next,o=rw(r,t);o===0?(r.next=null,n===null?Ll=a:n.next=a,a===null&&(il=n)):(n=r,(e!==0||(o&3)!==0)&&(gd=!0)),r=a}Ve!==0&&Ve!==5||bu(e,!1),mo!==0&&(mo=0)}function rw(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Zn(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=_C(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=ze,n=de,n=wd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Th(r),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||su(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Th(r),bb(n)){case 2:case 8:n=G0;break;case 32:n=Zc;break;case 268435456:n=Y0;break;default:n=Zc}return r=aw.bind(null,e),n=hb(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Th(r),e.callbackPriority=2,e.callbackNode=null,2}function aw(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hd()&&e.callbackNode!==n)return null;var r=de;return r=wd(e,e===ze?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(K1(e,r,t),rw(e,Kn()),e.callbackNode!=null&&e.callbackNode===n?aw.bind(null,e):null)}function a0(e,t){if(Hd())return null;K1(e,t,!0)}function g3(){E3(function(){(ye&6)!==0?hb(j0,m3):nw()})}function em(){if(mo===0){var e=mi;e===0&&(e=lc,lc<<=1,(lc&261888)===0&&(lc=256)),mo=e}return mo}function o0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ec(e)}function x3(e,t,n,r,a){if(t==="submit"&&n&&n.stateNode===a){var o=o0((a[_n]||null).action),i=r.submitter;i&&(t=(t=i[_n]||null)?o0(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new Sd("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(mo!==0){var s=new FormData(a,i);Mf(n,{pending:!0,data:s,method:a.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(a,i),Mf(n,{pending:!0,data:s,method:a.method,action:o},o,s))},currentTarget:a}]})}}for(kc=0;kc<xf.length;kc++)Sc=xf[kc],i0=Sc.toLowerCase(),l0=Sc[0].toUpperCase()+Sc.slice(1),Ur(i0,"on"+l0);var Sc,i0,l0,kc;Ur(mv,"onAnimationEnd");Ur(gv,"onAnimationIteration");Ur(xv,"onAnimationStart");Ur("dblclick","onDoubleClick");Ur("focusin","onFocus");Ur("focusout","onBlur");Ur(M6,"onTransitionRun");Ur(R6,"onTransitionStart");Ur(B6,"onTransitionCancel");Ur(yv,"onTransitionEnd");Rl("onMouseEnter",["mouseout","mouseover"]);Rl("onMouseLeave",["mouseout","mouseover"]);Rl("onPointerEnter",["pointerout","pointerover"]);Rl("onPointerLeave",["pointerout","pointerover"]);ki("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ki("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ki("onBeforeInput",["compositionend","keypress","textInput","paste"]);ki("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ki("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Js="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),y3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Js));function ow(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Wc(c)}a.currentTarget=null,o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,u=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Wc(c)}a.currentTarget=null,o=s}}}}function le(e,t){var n=t[ty];n===void 0&&(n=t[ty]=new Set);var r=e+"__bubble";n.has(r)||(iw(t,e,2,!1),n.add(r))}function Fh(e,t,n){var r=0;t&&(r|=4),iw(n,e,r,t)}var Nc="_reactListening"+Math.random().toString(36).slice(2);function tm(e){if(!e[Nc]){e[Nc]=!0,W0.forEach(function(n){n!=="selectionchange"&&(y3.has(n)||Fh(n,!1,e),Fh(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Nc]||(t[Nc]=!0,Fh("selectionchange",!1,t))}}function iw(e,t,n,r){switch(Rw(t)){case 2:var a=d5;break;case 8:a=p5;break;default:a=sm}n=a.bind(null,t,n,e),a=void 0,!ff||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Zh(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===a)return;i=i.return}for(;l!==null;){if(i=ii(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){r=o=i;continue e}l=l.parentNode}}r=r.return}ov(function(){var u=o,c=gb(n),p=[];e:{var d=vv.get(e);if(d!==void 0){var h=Sd,f=e;switch(e){case"keypress":if(Rc(n)===0)break e;case"keydown":case"keyup":h=o6;break;case"focusin":f="focus",h=Bh;break;case"focusout":f="blur",h=Bh;break;case"beforeblur":case"afterblur":h=Bh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=uy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=KC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=c6;break;case mv:case gv:case xv:h=QC;break;case yv:h=p6;break;case"scroll":case"scrollend":h=XC;break;case"wheel":h=f6;break;case"copy":case"cut":case"paste":h=PC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=dy;break;case"submit":h=s6;break;case"toggle":case"beforetoggle":h=m6}var x=(t&4)!==0,v=!x&&(e==="scroll"||e==="scrollend"),b=x?d!==null?d+"Capture":null:d;x=[];for(var m=u,g;m!==null;){var y=m;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||b===null||(y=Xs(m,b),y!=null&&x.push(eu(m,y,g))),v)break;m=m.return}0<x.length&&(d=new h(d,f,null,n,c),p.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==hf&&(f=n.relatedTarget||n.fromElement)&&(ii(f)||f[Gl]))break e;(d||h)&&(f=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=u,h=h?ii(h):null,h!==null&&(v=iu(h),x=h.tag,h!==v||x!==5&&x!==27&&x!==6)&&(h=null)):(d=null,h=u),d!==h&&(x=uy,y="onMouseLeave",b="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=dy,y="onPointerLeave",b="onPointerEnter",m="pointer"),v=d==null?f:Es(d),g=h==null?f:Es(h),f=new x(y,m+"leave",d,n,c),f.target=v,f.relatedTarget=g,y=null,ii(c)===u&&(x=new x(b,m+"enter",h,n,c),x.target=g,x.relatedTarget=v,y=x),v=y,x=d&&h?ef(d,h,v3):null,d!==null&&s0(p,f,d,x,!1),h!==null&&v!==null&&s0(p,v,h,x,!0)))}e:{if(d=u?Es(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var k=by;else if(fy(d))if(dv)k=A6;else{k=N6;var S=S6}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&mb(u.elementType)&&(k=by):k=T6;if(k&&(k=k(e,u))){cv(p,k,n,c);break e}S&&S(e,d,u)}switch(S=u?Es(u):window,e){case"focusin":(fy(S)||S.contentEditable==="true")&&(pl=S,mf=u,zs=null);break;case"focusout":zs=mf=pl=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,yy(p,n,c);break;case"selectionchange":if(E6)break;case"keydown":case"keyup":yy(p,n,c)}var N;if(vb)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else dl?sv(e,n)&&(B="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(B="onCompositionStart");B&&(lv&&n.locale!=="ko"&&(dl||B!=="onCompositionStart"?B==="onCompositionEnd"&&dl&&(N=iv()):(po=c,xb="value"in po?po.value:po.textContent,dl=!0)),S=xd(u,B),0<S.length&&(B=new cy(B,e,null,n,c),p.push({event:B,listeners:S}),N?B.data=N:(N=uv(n),N!==null&&(B.data=N)))),(N=x6?y6(e,n):v6(e,n))&&(B=xd(u,"onBeforeInput"),0<B.length&&(S=new cy("onBeforeInput","beforeinput",null,n,c),p.push({event:S,listeners:B}),S.data=N)),x3(p,e,u,n,c)}ow(p,t)})}function eu(e,t,n){return{instance:e,listener:t,currentTarget:n}}function xd(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||o===null||(a=Xs(e,n),a!=null&&r.unshift(eu(e,a,o)),a=Xs(e,t),a!=null&&r.push(eu(e,a,o))),e.tag===3)return r;e=e.return}return[]}function v3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function s0(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===r)break;l!==5&&l!==26&&l!==27||u===null||(s=u,a?(u=Xs(n,o),u!=null&&i.unshift(eu(n,u,s))):a||(u=Xs(n,o),u!=null&&i.push(eu(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var w3=/\r\n?/g,k3=/\u0000|\uFFFD/g;function u0(e){return(typeof e=="string"?e:""+e).replace(w3,`
`).replace(k3,"")}function lw(e,t){return t=u0(t),u0(e)===t}function Te(e,t,n,r,a,o){switch(n){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||Bl(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&Bl(e,""+r);else return;break;case"className":cc(e,"class",r);break;case"tabIndex":cc(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":cc(e,n,r);break;case"style":av(e,r,o);return;case"data":if(t!=="object"){cc(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=Ec(r),e.setAttribute(n,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Te(e,t,"name",a.name,a,null),Te(e,t,"formEncType",a.formEncType,a,null),Te(e,t,"formMethod",a.formMethod,a,null),Te(e,t,"formTarget",a.formTarget,a,null)):(Te(e,t,"encType",a.encType,a,null),Te(e,t,"method",a.method,a,null),Te(e,t,"target",a.target,a,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=Ec(r),e.setAttribute(n,r);break;case"onClick":r!=null&&(e.onclick=na);return;case"onScroll":r!=null&&le("scroll",e);return;case"onScrollEnd":r!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(z(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}n=Ec(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":r===!0?e.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"popover":le("beforetoggle",e),le("toggle",e),Cc(e,"popover",r);break;case"xlinkActuate":Ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ca(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ca(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ca(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ca(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Cc(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=YC.get(n)||n,Cc(e,n,r);else return}be=!0}function eb(e,t,n,r,a,o){switch(n){case"style":av(e,r,o);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(z(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof r=="string")Bl(e,r);else if(typeof r=="number"||typeof r=="bigint")Bl(e,""+r);else return;break;case"onScroll":r!=null&&le("scroll",e);return;case"onScrollEnd":r!=null&&le("scrollend",e);return;case"onClick":r!=null&&(e.onclick=na);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!P0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),o=n.slice(2,a?n.length-7:void 0),t=e[_n]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,a),typeof r=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}be=!0,n in e?e[n]=r:r===!0?e.setAttribute(n,""):Cc(e,n,r)}return}be=!0}function jt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":r=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Te(e,t,o,i,n,null)}}a&&Te(e,t,"srcSet",n.srcSet,n,null),r&&Te(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var l=o=i=a=null,s=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var c=n[r];if(c!=null)switch(r){case"name":a=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Te(e,t,r,c,n,null)}}tv(e,o,l,s,u,i,a,!1);return;case"select":le("invalid",e),r=i=o=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":r=l;default:Te(e,t,a,l,n,null)}t=o,n=i,e.multiple=!!r,t!=null?vl(e,!!r,t,!1):n!=null&&vl(e,!!r,n,!0);return;case"textarea":le("invalid",e),o=a=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":a=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Te(e,t,i,l,n,null)}rv(e,r,a,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(r=n[s],r!=null)&&(s==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Te(e,t,s,r,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(r=0;r<Js.length;r++)le(Js[r],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Te(e,t,u,r,n,null)}return;default:if(mb(t)){for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!==void 0&&eb(e,t,c,r,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null&&Te(e,t,l,r,n,null))}var S3={};function N3(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,i=null,l=null,s=null,u=null,c=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=p;default:r.hasOwnProperty(h)||Te(e,t,h,null,r,p)}}for(var d in r){var h=r[d];if(p=n[d],r.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(be=!0),o=h;break;case"name":h!==p&&(be=!0),a=h;break;case"checked":h!==p&&(be=!0),u=h;break;case"defaultChecked":h!==p&&(be=!0),c=h;break;case"value":h!==p&&(be=!0),i=h;break;case"defaultValue":h!==p&&(be=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(z(137,t));break;default:h!==p&&Te(e,t,d,h,r,p)}}pf(e,i,l,s,u,c,o,a);return;case"select":h=i=l=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":h=s;default:r.hasOwnProperty(o)||Te(e,t,o,null,r,s)}for(a in r)if(o=r[a],s=n[a],r.hasOwnProperty(a)&&(o!=null||s!=null))switch(a){case"value":o!==s&&(be=!0),d=o;break;case"defaultValue":o!==s&&(be=!0),l=o;break;case"multiple":o!==s&&(be=!0),i=o;default:o!==s&&Te(e,t,a,o,r,s)}t=l,n=i,r=h,d!=null?vl(e,!!n,d,!1):!!r!=!!n&&(t!=null?vl(e,!!n,t,!0):vl(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!r.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Te(e,t,l,null,r,a)}for(i in r)if(a=r[i],o=n[i],r.hasOwnProperty(i)&&(a!=null||o!=null))switch(i){case"value":a!==o&&(be=!0),d=a;break;case"defaultValue":a!==o&&(be=!0),h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(z(91));break;default:a!==o&&Te(e,t,i,a,r,o)}nv(e,d,h);return;case"option":for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!r.hasOwnProperty(f)&&(f==="selected"?e.selected=!1:Te(e,t,f,null,r,d));for(s in r)d=r[s],h=n[s],r.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null)&&(s==="selected"?(d!==h&&(be=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Te(e,t,s,d,r,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!r.hasOwnProperty(x)&&Te(e,t,x,null,r,d);for(u in r)if(d=r[u],h=n[u],r.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:Te(e,t,u,d,r,h)}return;default:if(mb(t)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!r.hasOwnProperty(v)&&eb(e,t,v,void 0,r,d);for(c in r)d=r[c],h=n[c],!r.hasOwnProperty(c)||d===h||d===void 0&&h===void 0||eb(e,t,c,d,r,h);return}}for(var b in n)d=n[b],n.hasOwnProperty(b)&&d!=null&&!r.hasOwnProperty(b)&&Te(e,t,b,null,r,d);for(p in r)d=r[p],h=n[p],!r.hasOwnProperty(p)||d===h||d==null&&h==null||Te(e,t,p,d,r,h)}function c0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function T3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var a=n[r],o=a.transferSize,i=a.initiatorType,l=a.duration;if(o&&l&&c0(i)){for(i=0,l=a.responseEnd,r+=1;r<n.length;r++){var s=n[r],u=s.startTime;if(u>l)break;var c=s.transferSize,p=s.initiatorType;c&&c0(p)&&(s=s.responseEnd,i+=c*(s<l?1:(l-u)/(s-u)))}if(--r,t+=8*(o+i)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var tb=null,nb=null;function tu(e){return e.nodeType===9?e:e.ownerDocument}function d0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sw(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function uw(e,t,n,r){return n=tu(n).createElement(e),n[$t]=r,n[_n]=t,jt(n,e,t),Ct(n),n}function rb(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Qh=null;function A3(){var e=window.event;return e&&e.type==="popstate"?e===Qh?!1:(Qh=e,!0):(Qh=null,!1)}var nm=typeof setTimeout=="function"?setTimeout:void 0,C3=typeof clearTimeout=="function"?clearTimeout:void 0,p0=typeof Promise=="function"?Promise:void 0,h0=typeof requestAnimationFrame=="function"?requestAnimationFrame:nm,E3=typeof queueMicrotask=="function"?queueMicrotask:typeof p0<"u"?function(e){return p0.resolve(null).then(e).catch(M3)}:nm;function M3(e){setTimeout(function(){throw e})}function zo(e){return e==="head"}function f0(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(r===0){e.removeChild(a),jl(t);return}r--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")r++;else if(n==="html")Ph(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ph(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[cu]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Ph(e.ownerDocument.body);n=a}while(n);jl(t)}function b0(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=r}while(n)}function cw(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var a=r=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function dw(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function pw(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ab(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return pw(t,n,e)}function R3(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return pw(t,n,e)}function B3(e){return e.documentElement.clientHeight}function O3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function z3(e,t,n,r,a,o,i,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,h=d.navigation&&d.navigation.transition,f=u.fonts.status;r();var x=[];if(f==="loaded"&&(B3(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),f=x.length,e!==null)for(var v=e.suspenseyImages,b=0,m=0;m<v.length;m++){var g=v[m];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(b+=Nw(g),b>Yc){x.length=f;break}g=new Promise(O3.bind(g)),x.push(g)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(k){return setTimeout(k,500)})]).then(a,a),(h?Promise.allSettled([h.finished,d]):d).then(o,o);if(a(),h)return h.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var f=d[h],x=f.effect,v=x.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(f),f=x.getKeyframes();for(var b=v=void 0,m=!0,g=0;g<f.length;g++){var y=f[g],k=y.width;if(v===void 0)v=k;else if(v!==k){m=!1;break}if(k=y.height,b===void 0)b=k;else if(b!==k){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&v!==void 0&&b!==void 0&&(x.setKeyframes(f),m=getComputedStyle(x.target,x.pseudoElement),m.width!==v||m.height!==b)&&(m=f[0],m.width=v,m.height=b,m=f[f.length-1],m.width=v,m.height=b,x.setKeyframes(f))}}i()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&s(d)}finally{r(),a(),i()}}),c.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch{return r(),a(),i(),null}}function li(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}li.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:_e({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};li.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],a=0;a<n.length;a++){var o=n[a].effect;o!==null&&o.target===e&&o.pseudoElement===t&&r.push(n[a])}return r};li.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function hw(e){return{name:e,group:new li("group",e),imagePair:new li("image-pair",e),old:new li("old",e),new:new li("new",e)}}function Pn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Pn.prototype.addEventListener=function(e,t,n){var r=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(fw(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),r!==null&&(a=i.removeEventListener.bind(i,e,t,n),r.addEventListener("abort",a,{once:!0}),a=r.removeEventListener.bind(r,"abort",a)),r=$l(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:a}),zn(this._fragmentFiber.child,!1,_3,e,l,r)}this._eventListeners=o}};function _3(e,t,n,r){return yt(e).addEventListener(t,n,r),!1}Pn.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=fw(r,e,t,n),t!==-1)){var a=r[t];n=a.attachedListener;var o=a.cleanup;a=$l(a.optionsOrUseCapture),zn(this._fragmentFiber.child,!1,D3,e,n,a),r.splice(t,1),o!==null&&o()}};function D3(e,t,n,r){return yt(e).removeEventListener(t,n,r),!1}function $l(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function m0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function fw(e,t,n,r){if(e.length===0)return-1;r=m0(r);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===n&&m0(o.optionsOrUseCapture)===r)return a}return-1}Pn.prototype.dispatchEvent=function(e){var t=wi(this._fragmentFiber);if(t===null)return!0;t=yt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var o=n[a];r.addEventListener(o.type,o.attachedListener,$l(o.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(a=0;a<n.length;a++)o=n[a],r.removeEventListener(o.type,o.attachedListener,$l(o.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)};Pn.prototype.focus=function(e){zn(this._fragmentFiber.child,!0,bw,e,void 0,void 0)};function bw(e,t){return e.tag===6?!1:(e=yt(e),K3(e,t))}Pn.prototype.focusLast=function(e){var t=[];zn(this._fragmentFiber.child,!0,rm,t,void 0,void 0);for(var n=t.length-1;0<=n&&!bw(t[n],e);n--);};function rm(e,t){return t.push(e),!1}Pn.prototype.blur=function(){var e=wi(this._fragmentFiber);e!==null&&(e=yt(e),e=tu(e).activeElement,e!==null&&zn(this._fragmentFiber.child,!1,L3,e,void 0,void 0))};function L3(e,t){return e.tag===6?!1:(e=yt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Pn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),zn(this._fragmentFiber.child,!1,$3,e,void 0,void 0)};function $3(e,t){return e.tag===6||(e=yt(e),t.observe(e)),!1}Pn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),zn(this._fragmentFiber.child,!1,H3,e,void 0,void 0);for(var n=t=0;n<$r.length;n++){var r=$r[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):$r[t++]=r}$r.length=t}};function H3(e,t){return e.tag===6||(e=yt(e),t.unobserve(e)),!1}var $r=[],Wh=!1;function U3(e,t,n){$r.push({fragmentInstance:e,observer:t,instance:n}),Wh||(Wh=!0,F3(function(){Wh=!1;var r=$r;$r=[];for(var a=0;a<r.length;a++){var o=r[a];o.observer.unobserve(o.instance)}}))}Pn.prototype.getClientRects=function(){var e=[];return zn(this._fragmentFiber.child,!1,I3,e,void 0,void 0),e};function I3(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=yt(e),t.push.apply(t,e.getClientRects());return!1}Pn.prototype.getRootNode=function(e){var t=wi(this._fragmentFiber);return t===null?this:yt(t).getRootNode(e)};Pn.prototype.compareDocumentPosition=function(e){var t=wi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];zn(this._fragmentFiber.child,!1,rm,n,void 0,void 0);var r=yt(t);if(n.length===0){if(n=r,Zx(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=r=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=$0(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=yt(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=yt(n[0]),a=yt(n[n.length-1]);var o=Zx(this._fragmentFiber)?t.parentElement:r;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=a.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=r&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||o&&a===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!o&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||j3(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function j3(e,t,n,r,a){var o=ii(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=a.ownerDocument,a===o||a===o.documentElement||a===o.body;e:{for(o=t,t=wi(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=ef(n,o,Qx),t===null?t=!1:(zn(t,!0,gC,o,n),o=ll,ll=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===r)&&(t=ef(r,o,Qx),t===null?t=!1:(zn(t,!0,xC,o,r),o=ll,Jh=ll=null,t=o!==null)),t):!1}function g0(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Pn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];zn(this._fragmentFiber.child,!1,rm,t,void 0,void 0);var n=e!==!1;if(t.length===0){var r=$0(this._fragmentFiber);if(r=n?r[1]||r[0]||wi(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=yt(r),g0(e,n);return}if(r=yt(r),r.nodeType!==9){if(r.nodeType===11){n="host"in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=yt(a),g0(a,n)):yt(a).scrollIntoView(e),r+=n?-1:1}};function G3(e,t){return e=yt(e),mw(e,t),!1}function mw(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function gw(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.addEventListener(a.type,a.attachedListener,$l(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<$r.length;l++){var s=$r[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&($r[i++]=s)}$r.length=i,o.observe(e)}),mw(e,t))}function Y3(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.removeEventListener(a.type,a.attachedListener,$l(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?U3(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ob(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ob(n),kd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function q3(e,t,n,r){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[cu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=hr(e.nextSibling),e===null)break}return null}function X3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=hr(e.nextSibling),e===null))return null;return e}function xw(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=hr(e.nextSibling),e===null))return null;return e}function ib(e){return e.data==="$?"||e.data==="$~"}function am(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function V3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function hr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var lb=null;function x0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return hr(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function y0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function K3(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return r}function F3(e){h0(function(){h0(function(t){return e(t)})})}function yw(e,t,n){switch(t=tu(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function vw(e,t,n){for(var r in n){var a=n[r];n.hasOwnProperty(r)&&a!=null&&Te(e,t,r,null,S3,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===na&&(e.onclick=null),kd(e)}function Ph(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);kd(e)}var fr=new Map,v0=new Set;function nu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ja=ve.d;ve.d={f:Z3,r:Q3,D:W3,C:P3,L:J3,m:e5,X:n5,S:t5,M:r5};function Z3(){var e=ja.f(),t=Ld();return e||t}function Q3(e){var t=Yl(e);t!==null&&t.tag===5&&t.type==="form"?a1(t):ja.r(e)}var Kl=typeof document>"u"?null:document;function ww(e,t,n){var r=Kl;if(r&&typeof t=="string"&&t){var a=cr(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),v0.has(a)||(v0.add(a),e={rel:e,crossOrigin:n,href:t},r.querySelector(a)===null&&(t=r.createElement("link"),jt(t,"link",e),Ct(t),r.head.appendChild(t)))}}function W3(e){ja.D(e),ww("dns-prefetch",e,null)}function P3(e,t){ja.C(e,t),ww("preconnect",e,t)}function J3(e,t,n){ja.L(e,t,n);var r=Kl;if(r&&e&&t){var a='link[rel="preload"][as="'+cr(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+cr(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+cr(n.imageSizes)+'"]')):a+='[href="'+cr(e)+'"]';var o=a;switch(t){case"style":o=Hl(e);break;case"script":o=Fl(e)}if(!(fr.has(o)||(e=_e({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),fr.set(o,e),r.querySelector(a)!==null||t==="style"&&r.querySelector(mu(o))||t==="script"&&r.querySelector(gu(o))))){var i=r.createElement("link");jt(i,"link",e),t==="style"&&(i[Qc]=!0,i.onload=i.onerror=function(){Q0(i)}),Ct(i),r.head.appendChild(i)}}}function e5(e,t){ja.m(e,t);var n=Kl;if(n&&e){var r=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+cr(r)+'"][href="'+cr(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Fl(e)}if(!fr.has(o)&&(e=_e({rel:"modulepreload",href:e},t),fr.set(o,e),n.querySelector(a)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(gu(o)))return}r=n.createElement("link"),jt(r,"link",e),Ct(r),n.head.appendChild(r)}}}function t5(e,t,n){ja.S(e,t,n);var r=Kl;if(r&&e){var a=yl(r).hoistableStyles,o=Hl(e);t=t||"default";var i=a.get(o);if(!i){var l={loading:0,preload:null};if(i=r.querySelector(mu(o)))l.loading=5;else{e=_e({rel:"stylesheet",href:e,"data-precedence":t},n),(n=fr.get(o))&&om(e,n);var s=i=r.createElement("link");Ct(s),jt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,jc(i,t,r)}i={type:"stylesheet",instance:i,count:1,state:l},a.set(o,i)}}}function n5(e,t){ja.X(e,t);var n=Kl;if(n&&e){var r=yl(n).hoistableScripts,a=Fl(e),o=r.get(a);o||(o=n.querySelector(gu(a)),o||(e=_e({src:e,async:!0},t),(t=fr.get(a))&&im(e,t),o=n.createElement("script"),Ct(o),jt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function r5(e,t){ja.M(e,t);var n=Kl;if(n&&e){var r=yl(n).hoistableScripts,a=Fl(e),o=r.get(a);o||(o=n.querySelector(gu(a)),o||(e=_e({src:e,async:!0,type:"module"},t),(t=fr.get(a))&&im(e,t),o=n.createElement("script"),Ct(o),jt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function w0(e,t,n,r){var a=(a=go.current)?nu(a):null;if(!a)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Hl(n.href),t=yl(a).hoistableStyles,r=t.get(n),r||(r={type:"style",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Hl(n.href);var o=yl(a).hoistableStyles,i=o.get(e);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=a.querySelector(mu(e)))?o._p||(i.instance=o,i.state.loading=5):(o=fr.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},fr.set(e,o)),a5(a,e,o,i.state))),t&&r===null)throw Error(z(528,""));return i}if(t&&r!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Fl(n),t=yl(a).hoistableScripts,r=t.get(n),r||(r={type:"script",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Hl(e){return'href="'+cr(e)+'"'}function mu(e){return'link[rel="stylesheet"]['+e+"]"}function kw(e){return _e({},e,{"data-precedence":e.precedence,precedence:null})}function a5(e,t,n,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Qc]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Qc]=!0,t.onload=t.onerror=Q0.bind(null,t),jt(t,"link",n),Ct(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function Fl(e){return'[src="'+cr(e)+'"]'}function gu(e){return"script[async]"+e}function k0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+cr(n.href)+'"]');if(r)return t.instance=r,Ct(r),r;var a=_e({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ct(r),jt(r,"style",a),jc(r,n.precedence,e),t.instance=r;case"stylesheet":a=Hl(n.href);var o=e.querySelector(mu(a));if(o)return t.state.loading|=4,t.instance=o,Ct(o),o;r=kw(n),(a=fr.get(a))&&om(r,a),o=(e.ownerDocument||e).createElement("link"),Ct(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),jt(o,"link",r),t.state.loading|=4,jc(o,n.precedence,e),t.instance=o;case"script":return o=Fl(n.src),(a=e.querySelector(gu(o)))?(t.instance=a,Ct(a),a):(r=n,(a=fr.get(o))&&(r=_e({},n),im(r,a)),e=e.ownerDocument||e,a=e.createElement("script"),Ct(a),jt(a,"link",r),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,jc(r,n.precedence,e));return t.instance}function jc(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,i=0;i<r.length;i++){var l=r[i];if(l.dataset.precedence===t)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function om(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function im(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Gc=null;function S0(e,t,n){if(Gc===null){var r=new Map,a=Gc=new Map;a.set(n,r)}else a=Gc,r=a.get(n),r||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var o=n[a];if(!(o[cu]||o[$t]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=r.get(i);l?l.push(o):r.set(i,[o])}}return r}function sb(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function o5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function N0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Sw(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Nw(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function T0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Nw(t),e.suspenseyImages.push(t)),e=s5.bind(e),t.decode().then(e,e))}function i5(e,t,n,r){if(n.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Hl(r.href),o=t.querySelector(mu(a));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ru.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Ct(o);return}o=t.ownerDocument||t,r=kw(r),(a=fr.get(a))&&om(r,a),o=o.createElement("link"),Ct(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),jt(o,"link",r),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ru.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Yc=0;function l5(e,t){return e.stylesheets&&e.count===0&&qc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&qc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Yc===0&&(Yc=62500*T3());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&qc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Yc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(a)}}:null}function Tw(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)qc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ru(){this.count--,Tw(this)}function s5(){this.imgCount--,Tw(this)}var yd=null;function qc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,yd=new Map,t.forEach(u5,e),yd=null,ru.call(e))}function u5(e,t){if(!(t.state.loading&4)){var n=yd.get(e);if(n)var r=n.get(null);else{n=new Map,yd.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),r=i)}r&&n.set(null,r)}a=t.instance,i=a.getAttribute("data-precedence"),o=n.get(i)||r,o===r&&n.set(null,a),n.set(i,a),this.count++,r=ru.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ul={$$typeof:ta,Provider:null,Consumer:null,_currentValue:si,_currentValue2:si,_threadCount:0};function c5(e,t,n,r,a,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ah(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ah(0),this.hiddenUpdates=Ah(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Aw(e,t,n,r,a,o,i,l,s,u,c,p){return e=new c5(e,t,n,i,s,u,c,p,l),t=1,o===!0&&(t|=24),o=Bn(3,null,null,t),e.current=o,o.stateNode=e,t=Ab(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:r,isDehydrated:n,cache:t},Mb(o),e}function Cw(e){return e?(e=bl,e):bl}function Ew(e,t,n,r,a,o){a=Cw(a),r.context===null?r.context=a:r.pendingContext=a,r=yo(t),r.payload={element:n},o=o===void 0?null:o,o!==null&&(r.callback=o),n=vo(e,r,t),n!==null&&(On(n,e,t),Ds(n,e,t))}function A0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function lm(e,t){A0(e,t),(e=e.alternate)&&A0(e,t)}function Mw(e){if(e.tag===13||e.tag===31){var t=Ni(e,67108864);t!==null&&On(t,e,67108864),lm(e,67108864)}}function C0(e){if(e.tag===13||e.tag===31){var t=Qn();t=fb(t);var n=Ni(e,t);n!==null&&On(n,e,t),lm(e,t)}}var Il=!0;function d5(e,t,n,r){var a=W.T;W.T=null;var o=ve.p;try{ve.p=2,sm(e,t,n,r)}finally{ve.p=o,W.T=a}}function p5(e,t,n,r){var a=W.T;W.T=null;var o=ve.p;try{ve.p=8,sm(e,t,n,r)}finally{ve.p=o,W.T=a}}function sm(e,t,n,r){if(Il){var a=ub(r);if(a===null)Zh(e,t,r,vd,n),E0(e,r);else if(f5(a,e,t,n,r))r.stopPropagation();else if(E0(e,r),t&4&&-1<h5.indexOf(e)){for(;a!==null;){var o=Yl(a);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=ri(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Zn(i);l.entanglements[1]|=s,i&=~s}ua(o),(ye&6)===0&&(fd=Kn()+500,bu(0,!1))}}break;case 31:case 13:l=Ni(o,2),l!==null&&On(l,o,2),Ld(),lm(o,2)}if(o=ub(r),o===null&&Zh(e,t,r,vd,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else Zh(e,t,r,null,n)}}function ub(e){return e=gb(e),um(e)}var vd=null;function um(e){if(vd=null,e=ii(e),e!==null){var t=iu(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=_0(t),e!==null)return e;e=null}else if(n===31){if(e=D0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return vd=e,null}function Rw(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(CC()){case j0:return 2;case G0:return 8;case Zc:case EC:return 32;case Y0:return 268435456;default:return 32}default:return 32}}var cb=!1,No=null,To=null,Ao=null,au=new Map,ou=new Map,uo=[],h5="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function E0(e,t){switch(e){case"focusin":case"focusout":No=null;break;case"dragenter":case"dragleave":To=null;break;case"mouseover":case"mouseout":Ao=null;break;case"pointerover":case"pointerout":au.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ou.delete(t.pointerId)}}function Ns(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=Yl(t),t!==null&&Mw(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function f5(e,t,n,r,a){switch(t){case"focusin":return No=Ns(No,e,t,n,r,a),!0;case"dragenter":return To=Ns(To,e,t,n,r,a),!0;case"mouseover":return Ao=Ns(Ao,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return au.set(o,Ns(au.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,ou.set(o,Ns(ou.get(o)||null,e,t,n,r,a)),!0}return!1}function Bw(e){var t=ii(e.target);if(t!==null){var n=iu(t);if(n!==null){if(t=n.tag,t===13){if(t=_0(n),t!==null){e.blockedOn=t,ey(e.priority,function(){C0(n)});return}}else if(t===31){if(t=D0(n),t!==null){e.blockedOn=t,ey(e.priority,function(){C0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ub(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hf=r,n.target.dispatchEvent(r),hf=null}else return t=Yl(n),t!==null&&Mw(t),e.blockedOn=n,!1;t.shift()}return!0}function M0(e,t,n){Xc(e)&&n.delete(t)}function b5(){cb=!1,No!==null&&Xc(No)&&(No=null),To!==null&&Xc(To)&&(To=null),Ao!==null&&Xc(Ao)&&(Ao=null),au.forEach(M0),ou.forEach(M0)}function Tc(e,t){e.blockedOn===t&&(e.blockedOn=null,cb||(cb=!0,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,b5)))}var Ac=null;function R0(e){Ac!==e&&(Ac=e,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,function(){Ac===e&&(Ac=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],a=e[t+2];if(typeof r!="function"){if(um(r||n)===null)continue;break}var o=Yl(n);o!==null&&(e.splice(t,3),t-=3,Mf(o,{pending:!0,data:a,method:n.method,action:r},r,a))}}))}function jl(e){function t(s){return Tc(s,e)}No!==null&&Tc(No,e),To!==null&&Tc(To,e),Ao!==null&&Tc(Ao,e),au.forEach(t),ou.forEach(t);for(var n=0;n<uo.length;n++){var r=uo[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<uo.length&&(n=uo[0],n.blockedOn===null);)Bw(n),n.blockedOn===null&&uo.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var a=n[r],o=n[r+1],i=a[_n]||null;if(typeof o=="function")i||R0(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[_n]||null)l=i.formAction;else if(um(a)!==null)continue}else l=i.action;typeof l=="function"?n[r+1]=l:(n.splice(r,3),r-=3),R0(n)}}}function Ow(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return a=i})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function cm(e){this._internalRoot=e}Ud.prototype.render=cm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,r=Qn();Ew(n,r,e,t,null,null)};Ud.prototype.unmount=cm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ew(e.current,2,null,e,null,null),Ld(),t[Gl]=null}};function Ud(e){this._internalRoot=e}Ud.prototype.unstable_scheduleHydration=function(e){if(e){var t=Z0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<uo.length&&t!==0&&t<uo[n].priority;n++);uo.splice(n,0,e),n===0&&Bw(e)}};var B0=O0.version;if(B0!=="19.3.1")throw Error(z(527,B0,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=mC(t),e=e!==null?L0(e):null,e=e===null?null:e.stateNode,e};var m5={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:W,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ts=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ts.isDisabled&&Ts.supportsFiber))try{lu=Ts.inject(m5),Fn=Ts}catch{}var Ts;Id.createRoot=function(e,t){if(!z0(e))throw Error(z(299));var n=!1,r="",a=p1,o=h1,i=f1;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Aw(e,1,!1,null,null,n,r,null,a,o,i,Ow),e[Gl]=t.current,tm(e),new cm(t)};Id.hydrateRoot=function(e,t,n){if(!z0(e))throw Error(z(299));var r=!1,a="",o=p1,i=h1,l=f1,s=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Aw(e,1,!0,t,n??null,r,a,s,o,i,l,Ow),t.context=Cw(null),n=t.current,r=Qn(),r=fb(r),a=yo(r),a.callback=null,vo(n,a,r),n=r,t.current.lanes=n,uu(t,n),ua(t),e[Gl]=t.current,tm(e),new Ud(t)};Id.version="19.3.1"});var Lw=Fr((lL,Dw)=>{"use strict";function _w(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_w)}catch(e){console.error(e)}}_w(),Dw.exports=zw()});var Mk=Fr(jd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sE=Symbol.for("react.transitional.element"),uE=Symbol.for("react.fragment");function Ek(e,t,n){var r=null;if(n!==void 0&&(r=""+n),t.key!==void 0&&(r=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:sE,type:e,key:r,ref:t!==void 0?t:null,props:n}}jd.Fragment=uE;jd.jsx=Ek;jd.jsxs=Ek});var T=Fr((q7,Rk)=>{"use strict";Rk.exports=Mk()});var dx=w(I(),1),HA=w(Lw(),1);var $w=`/* Labels wrap in place. Each arrow occupies its own column, even at double text size. */
.hb-dependency, .hb-state-diagram, .hb-graph-data, .hb-graph-toggle { overflow-wrap: anywhere; min-width: 0; }
.hb-dependency, .hb-state-diagram { display: grid; grid-template-columns: minmax(0, 1fr); gap: .5em; }
.hb-branch { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); align-items: center; }
.hb-job, .hb-dependent span { padding: .4em; border-radius: .5em; background: var(--hb-well); }
.hb-job { border: 1px solid var(--hb-line); }
.hb-job[data-failed=true] { border: 2px solid currentColor; background: var(--hb-accent-soft); }
.hb-branches { display: grid; gap: .25em; text-align: center; }
.hb-dependent { display: grid; grid-template-columns: 1.6em minmax(0, 1fr); align-items: center; text-align: left; }
.hb-dependent svg, .hb-state-diagram svg { width: 100%; }
.hb-state-diagram section { border: 1px solid var(--hb-line); border-radius: .5em; padding: .5em; }
.hb-state-diagram section[data-terminal=true] { border: 3px double currentColor; }
.hb-state-diagram h4 { margin: 0; font-size: inherit; }
.hb-state-diagram ul { list-style: none; margin: .4em 0 0; padding: 0; display: grid; gap: .25em; }
.hb-state-diagram li { display: grid; grid-template-columns: minmax(0, 1fr) 1.6em minmax(0, 1fr); align-items: center; }
.hb-state-diagram li b { background: var(--hb-well); border-radius: .4em; padding: .35em; margin-left: .3em; }
.hb-sankey { min-width: 0; overflow-wrap: anywhere; }
.hb-sankey-stage { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); text-align: center; }
.hb-sankey-stage strong { background: var(--hb-well); border-radius: .3em; padding-block: .2em; }
.hb-sankey svg { display: block; width: 100%; height: 5em; }
.hb-sequence { min-width: 0; overflow-wrap: anywhere; }
.hb-actors { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); text-align: center; }
.hb-actors strong { margin: 0 .1em; background: var(--hb-well); border-radius: .35em; }
/* Chat indents both list levels. Keep the event SVGs on the actors' coordinate grid. */
.hb-sequence ol { list-style: none; margin: 0; padding: 0; }
.hb-sequence > ol, .hb-sequence > ol > li { padding-inline: 0 !important; }
.hb-sequence li { padding-top: .5em; border-bottom: 1px solid var(--hb-line); }
.hb-sequence svg { display: block; }
.hb-multiples {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 19em), 1fr)); gap: .75em;
  overflow-wrap: anywhere;
}
.hb-multiple {
  min-width: 0; padding: .75em; border: 1px solid var(--hb-line); border-radius: .6em;
  /* A wrapped warning must not move one plot down relative to its neighbours. */
  display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: .25em;
  font-variant-numeric: tabular-nums;
}
.hb-multiple svg {
  display: block; width: 100%; height: 6em; overflow: visible; margin: .75em 0 2em;
  background: var(--hb-well); box-shadow: 0 1px var(--hb-line), 0 -1px var(--hb-line);
}
.hb-multiple ol { margin: 0; padding-inline-start: 2em; list-style: decimal; }
.hb-violin { min-width: 0; overflow-wrap: anywhere; }
.hb-violin section { padding: .6em 5px; border-bottom: 1px solid var(--hb-line); }
.hb-violin svg { display: block; overflow: visible; }
.hb-violin-scale { display: flex; gap: 1em; justify-content: space-between; }
.hb-violin-scale span:only-child { margin: auto; }
.hb-graph-data { white-space: pre-wrap; font-size: inherit; }
.hb-graph-toggle {
  align-self: flex-start; max-width: 100%; color: inherit; background: var(--hb-well); font: inherit;
  border: 1px solid currentColor; border-radius: .5em; padding: .4em .7em; cursor: pointer;
}
.hb-graph-toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

.hb-uncertainty { min-width: 0; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
.hb-observation { margin-top: .75em; }
.hb-band-track { position: relative; margin: .3em .6em; height: 1em; }
.hb-band, .hb-estimate { position: absolute; top: 50%; background: currentColor; }
.hb-band { height: .45em; transform: translateY(-50%); }
.hb-band::before, .hb-band::after {
  content: ""; position: absolute; top: -.2em; height: .85em; border-left: 2px solid currentColor;
}
.hb-band::before { left: 0; }
.hb-band::after { right: 0; }
.hb-estimate {
  box-sizing: border-box; width: 1em; height: 1em; border-radius: 50%; border: .13em solid var(--hb-well);
  transform: translate(-50%, -50%);
}
/* The same day always lands at the same x, including a diamond at either endpoint. */
.hb-gantt { display: grid; gap: .5em; min-width: 0; overflow-wrap: anywhere; padding-inline: .6em; }
.hb-gantt-axis { display: flex; justify-content: space-between; gap: .5em; }
.hb-gantt-axis span:last-child { text-align: right; }
.hb-gantt-row { border-top: 1px solid var(--hb-line); padding-top: .4em; }
.hb-gantt-track { position: relative; height: .7em; margin-block: .4em; background: var(--hb-well); }
.hb-gantt-track span { position: absolute; height: 100%; background: currentColor; }
.hb-gantt-milestone { width: .7em; transform: translateX(-50%) rotate(45deg); }
`;var Hw=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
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
`;var Uw=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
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
`;var Iw=`/* The block tag's own states */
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
/* The composer paints over fixed descendants of the thread. Portal shells without
   a published dock height still need room for the last control and data line. */
[data-slot="aui_thread-viewport"] .hb-board-overlay {
  padding-bottom: calc(32px + min(35vh, var(--composer-measured-height, 16vh)));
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
.hb-export-scope, .hb-export-failed {
  padding: 4px 10px 6px;
  color: var(--foreground, #1f2328);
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
.hb-export-btn[title]:focus-visible::after, .hb-export-btn[title]:hover::after {
  content: attr(title);
  position: absolute;
  top: 100%;
  right: 0;
  width: max-content;
  max-width: 145px;
  padding: 4px;
  border-radius: 6px;
  background: var(--background, #fff);
  color: var(--foreground, #1f2328);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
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
  color: var(--foreground, #1f2328);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. It sits in the
   reply beside the board, outside .hb-blocks and .hb-tag, and is a div, not a paragraph, so the host rules for
   reply paragraphs (their font size and gap) never reach it. */
.hb-send-note { margin: 6px 2px 0; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var jw=`/* Small pieces: heading, text, divider, badge, link, image, bar */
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
`;var Gw=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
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
`;var Yw=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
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
`;var qw=`/* Headline numbers */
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
`;var Xw=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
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
`;var Vw=`/* Tasks: work-order / action-item cards. */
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
`;var Kw=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var Fw=`/* Suggestions: proposed changes to accept or skip. */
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
`;var Zw=`/* Timeline */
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
`;var Qw=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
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
`;var Ww=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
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
`;var Pw=`/* Photos */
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
`;var Jw=`/* Tables */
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
`;var ek=`/* List */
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
`;var tk=`/* Heatmap */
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
`;var nk=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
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
`;var rk=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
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
`;var ak=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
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
`;var ok=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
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
`;var ik=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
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
`;var lk=`/* Streak */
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
`;var sk=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var uk=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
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
`;var ck=`/* Checklist */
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
`;var dk=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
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
`;var pk=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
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
`;var hk=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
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
`;var fk=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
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
`;var bk=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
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
`;var mk=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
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
`;var gk=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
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
`;var xk=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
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
`;var yk=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var vk=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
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
`;var wk=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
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
`;var kk=`/* person: a round photo or initials, then the name and the role. */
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
`;var Sk=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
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
`;var Nk=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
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
`;var Tk=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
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
`;var Ak=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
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
`;var lE=[Hw,Uw,Iw,jw,Gw,Yw,qw,Xw,Vw,Kw,Fw,Zw,Qw,Ww,Pw,Jw,ek,tk,nk,rk,ak,ok,ik,lk,sk,uk,ck,dk,pk,hk,fk,bk,mk,gk,xk,yk,vk,wk,kk,Sk,Nk,Tk,Ak,$w],Ck=lE.join(`
`);var dn=w(I(),1);var Na=w(I(),1);var jk=w(I(),1);var Dn=w(T(),1);function Bk(e,t){let n=new Set,r=[e];for(;r.length;){let a=r.pop();for(let[o,i]of t)o===a&&!n.has(i)&&(n.add(i),r.push(i))}return n}function Ok({graph:e}){let{nodes:t,edges:n,failed:r}=e,a=new Map(t.map(({id:i,label:l})=>[i,`${l} (${i})`])),o=r&&Bk(r,n);return(0,Dn.jsxs)("div",{className:"hb-dependency",dir:"ltr",children:[(0,Dn.jsx)("strong",{children:"Job dependencies"}),(0,Dn.jsx)("div",{children:"Arrows point from each prerequisite to the jobs that need it."}),t.map(({id:i})=>{let l=Bk(i,n).has(i),s=o?i===r?"Failed":o.has(i)?"Downstream":`No path from ${r}`:"",u=n.filter(([c])=>c===i);return(0,Dn.jsxs)("div",{className:"hb-branch",children:[(0,Dn.jsxs)("div",{className:"hb-job","data-failed":i===r,children:[(0,Dn.jsx)("strong",{children:a.get(i)}),(0,Dn.jsx)("div",{children:[s,l&&"Cycle"].filter(Boolean).join(" \xB7 ")})]}),(0,Dn.jsxs)("div",{className:"hb-branches",children:[u.map(([,c])=>(0,Dn.jsxs)("div",{className:"hb-dependent",children:[(0,Dn.jsx)("svg",{viewBox:"0 0 24 16",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:(0,Dn.jsx)("path",{d:"M0 8 H22 M15 1 L22 8 L15 15"})}),(0,Dn.jsx)("span",{children:a.get(c)})]},c)),!u.length&&"No dependents"]})]},i)})]})}var Jn=w(T(),1);function zk({graph:e}){let{nodes:t,initial:n,terminals:r,transitions:a}=e,o=new Map(t.map(({id:i,label:l})=>[i,`${l} (${i})`]));return(0,Jn.jsxs)("div",{className:"hb-state-diagram",dir:"ltr",children:[(0,Jn.jsx)("strong",{children:"State transitions"}),(0,Jn.jsx)("div",{children:"Follow the matching condition to the next state. Terminal states have no exits."}),t.map(({id:i})=>{let l=r.includes(i);return(0,Jn.jsxs)("section",{"data-terminal":l,children:[(0,Jn.jsxs)("h4",{children:[o.get(i),n===i&&" \xB7 Initial",l&&" \xB7 Terminal"]}),!l&&(0,Jn.jsx)("ul",{role:"list",children:a.filter(([s])=>s===i).map(([,s,u])=>(0,Jn.jsxs)("li",{children:[(0,Jn.jsx)("span",{children:u}),(0,Jn.jsx)("svg",{viewBox:"0 0 24 16",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:(0,Jn.jsx)("path",{d:"M0 8 H22 M15 1 L22 8 L15 15"})}),(0,Jn.jsxs)("b",{children:[i===s?"Stay in":"Go to"," ",o.get(s)]})]},`${s}:${u}`))})]},i)})]})}var _k=w(I(),1),ca=w(T(),1);function Dk({graph:{stages:e,flows:t,unit:n}}){let r=e.map(o=>o.map(({id:i},l)=>{let s=t.filter(c=>c.target===i).reduce((c,p)=>c+p.value,0),u=t.filter(c=>c.source===i).reduce((c,p)=>c+p.value,0);return{id:i,incoming:s,outgoing:u,center:(l+.5)*100/o.length,count:o.length}})),a=90/Math.max(1,...r.flat().map(o=>o.count*Math.max(o.incoming,o.outgoing)));return(0,ca.jsxs)("div",{className:"hb-sankey",dir:"ltr",role:"group","aria-label":"Sankey diagram",children:[(0,ca.jsxs)("div",{children:["Flow runs top to bottom \u2193. Wider bands carry more (",n,"). Exact amounts and gaps follow."]}),r.map((o,i)=>{let l=r[i+1],s=[];if(l){let u=l.map(c=>c.center-c.incoming*a/2);for(let c of o){let p=c.center-c.outgoing*a/2;for(let[d,h]of l.entries()){let f=t.find(b=>b.source===c.id&&b.target===h.id);if(!f?.value)continue;let x=f.value*a,v=u[d];s.push((0,ca.jsx)("path",{fill:"var(--hb-accent-ink)",opacity:d%2?1:.7,d:`M${p} 0 h${x} C${p+x} 50 ${v+x} 50 ${v+x} 100 h${-x} C${v} 50 ${p} 50 ${p} 0Z`,children:(0,ca.jsx)("title",{children:`${c.id} to ${h.id}: ${f.value} ${n}`})},`${c.id}:${h.id}`)),p+=x,u[d]+=x}}}return(0,ca.jsxs)(_k.Fragment,{children:[(0,ca.jsx)("div",{className:"hb-sankey-stage",children:o.map(u=>(0,ca.jsx)("strong",{children:u.id},u.id))}),l&&(0,ca.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:s})]},o[0].id)})]})}var Ln=w(T(),1);function Lk({graph:{actors:e,events:t}}){let n=a=>`${(a+.5)*100/e.length}%`,r=a=>e.findIndex(o=>o.id===a);return(0,Ln.jsxs)("div",{className:"hb-sequence",dir:"ltr",children:[(0,Ln.jsx)("div",{className:"hb-actors",children:e.map(a=>(0,Ln.jsxs)("strong",{children:[a.label," (",a.id,")"]},a.id))}),(0,Ln.jsx)("ol",{"aria-label":"Events in trace order",role:"list",children:t.map((a,o)=>{let{id:i,at:l,sender:s,receiver:u,label:c}=a,p=r(s),d=r(u),h=a.type==="call"?"call":a.type==="retry"?`retry of ${a.ref}`:`response to ${a.ref}`;return(0,Ln.jsxs)("li",{children:[(0,Ln.jsx)("span",{children:`Event ${o+1} (${i}) ${l}: ${s} to ${u}, ${h}: ${c}`}),(0,Ln.jsxs)("svg",{width:"100%",height:"24","aria-hidden":"true",children:[e.map((f,x)=>(0,Ln.jsx)("rect",{x:n(x),width:"1",height:"24",fill:"currentColor",opacity:".6"},f.id)),(0,Ln.jsx)("line",{x1:n(p),x2:n(d),y1:"12",y2:"12",stroke:"currentColor",strokeWidth:"2",strokeDasharray:a.type==="response"?"5 3":void 0}),(0,Ln.jsx)("circle",{cx:n(p),cy:"12",r:"3",fill:"currentColor"}),(0,Ln.jsx)("svg",{x:n(d),overflow:"visible",children:(0,Ln.jsx)("path",{d:p<d?"M0 12L-9 6V18Z":"M0 12L9 6V18Z",fill:"currentColor"})})]})]},i)})})]})}var er=w(T(),1);function $k({graph:{panels:e,schedule:t}}){let n=e.flatMap(l=>l.values).filter(l=>l!==null),r=Math.min(0,...n),a=Math.max(0,...n),o=l=>`${100*(l+.5)/t.length}%`,i=l=>a===r?"50%":`${100*((a-l)/(a-r))}%`;return(0,er.jsx)("div",{dir:"ltr",className:"hb-multiples",children:e.map(({service:l,values:s,unit:u})=>{let c=s.filter(p=>p!==null).length;return(0,er.jsxs)("section",{className:"hb-multiple","aria-label":l,children:[(0,er.jsxs)("strong",{children:[l," \xB7 ",c,"/",s.length," readings",c<s.length&&" \xB7 Warning: missing readings"]}),(0,er.jsx)("div",{className:"hb-range",children:n.length?`${r} to ${a} ${u}`:`No readings (${u})`}),(0,er.jsx)("svg",{"aria-hidden":"true",fill:"currentColor",children:s.map((p,d)=>{let h=s[d-1];return(0,er.jsxs)("g",{children:[p!==null&&d>0&&h!==null&&(0,er.jsx)("line",{x1:o(d-1),y1:i(h),x2:o(d),y2:i(p),stroke:"currentColor",strokeWidth:"2"}),p!==null&&(0,er.jsx)("circle",{cx:o(d),cy:i(p),r:"4"}),(t.length<=6||d===0||d===t.length-1)&&(0,er.jsx)("text",{x:o(d),y:"100%",dy:"1.4em",textAnchor:"middle",children:d+1})]},t[d])})}),(0,er.jsx)("ol",{children:s.map((p,d)=>(0,er.jsxs)("li",{children:[t[d],": ",p===null?"missing":`${p} ${u}`]},t[d]))})]},l)})})}var Ga=w(T(),1);function Hk({graph:e}){let{points:t,bounds:n,unit:r}=e,a=t.flatMap(s=>s.value===null?[]:[s.lower??s.value,s.upper??s.value]),o=Math.min(...a),i=Math.max(...a),l=s=>o===i?50:(s-o)/(i-o)*100;return(0,Ga.jsxs)("div",{className:"hb-uncertainty",role:"group","aria-label":"Uncertainty bands",children:[(0,Ga.jsxs)("strong",{children:["Bounds (",r,"): ",n]}),a.length>0&&(0,Ga.jsxs)("div",{children:["Dot: estimate. Band: lower to upper. ",o===i?`All reported values: ${o} ${r}`:`Shared scale: ${o} to ${i} ${r}`]}),t.map(({at:s,value:u,lower:c,upper:p})=>{let d=u===null?"missing":`${u} ${r}`,h=c===null?`bounds missing (${r})`:`lower ${c} ${r}, upper ${p} ${r}`;return(0,Ga.jsxs)("div",{className:"hb-observation",children:[`${s}: estimate ${d}, ${h}`,(0,Ga.jsxs)("div",{className:"hb-band-track","aria-hidden":"true",children:[c!==null&&(0,Ga.jsx)("span",{className:"hb-band",style:{left:`${l(c)}%`,width:`${l(p)-l(c)}%`}}),u!==null&&(0,Ga.jsx)("span",{className:"hb-estimate",style:{left:`${l(u)}%`}})]})]},s)})]})}var yn=w(T(),1);function Uk({graph:e}){let{items:t,zone:n}=e,r=t.flatMap(s=>"at"in s?[s.at]:[s.start,s.end]).sort(),a=r[0],o=r[r.length-1],i=Date.parse(o)-Date.parse(a),l=s=>`${100*(Date.parse(s)-Date.parse(a))/i}%`;return(0,yn.jsxs)("div",{className:"hb-gantt",dir:"ltr",children:[(0,yn.jsxs)("strong",{children:["Schedule \xB7 ",n]}),(0,yn.jsx)("div",{children:"All days count. Start included, end excluded. Diamonds mark milestones."}),(0,yn.jsxs)("div",{className:"hb-gantt-axis",children:[(0,yn.jsx)("span",{children:a}),(0,yn.jsx)("span",{children:o})]}),t.map(s=>{let u="at"in s?[]:t.filter(c=>"start"in c&&c.id!==s.id&&c.start<s.end&&s.start<c.end);return(0,yn.jsxs)("div",{className:"hb-gantt-row",children:[(0,yn.jsxs)("strong",{children:[s.label," (",s.id,")"]}),(0,yn.jsx)("div",{children:"at"in s?`Milestone \xB7 ${s.at}`:`${s.start} to ${s.end}`}),(0,yn.jsx)("div",{className:"hb-gantt-track","aria-hidden":"true",children:"at"in s?(0,yn.jsx)("span",{className:"hb-gantt-milestone",style:{left:l(s.at)}}):(0,yn.jsx)("span",{style:{left:l(s.start),right:`calc(100% - ${l(s.end)})`}})}),"start"in s&&(0,yn.jsx)("div",{children:u.length?`Overlaps: ${u.map(c=>c.id).join(", ")}`:"No overlaps"})]},s.id)})]})}var et=w(T(),1);function cE(e){let t=new Set(e).size;if(!e.length)return{mode:"No samples",heights:[]};if(t===1&&e.length>1)return{mode:"Raw points only (constant)",heights:[]};if(e.length<10)return{mode:"Raw points only (small sample)",heights:[]};if(t<5)return{mode:"Raw points only (few distinct values)",heights:[]};let n=Math.min(...e),r=Math.max(...e)-n,a=e.map(l=>(l-n)/r),o=Array.from({length:101},(l,s)=>a.reduce((u,c)=>{let p=(s/100-c)/.1;return u+Math.exp(-.5*p*p)},0)),i=Math.max(...o);return{mode:"Gaussian density and raw points",heights:o.map(l=>l/i)}}function dE({xs:e,heights:t}){let n=Math.min(...e),r=Math.max(...e),a=u=>t.map((c,p)=>`${n+(r-n)*p/100},${50+u*c*46}`),o=[...a(-1),...a(1).reverse()].join(" "),i=[],l=e.map(u=>{let c=i.findIndex(p=>p.every(d=>Math.abs(d-u)>=4));return c<0?i.push([u])-1:(i[c].push(u),c)}),s=Math.max(24,i.length*9);return(0,et.jsxs)(et.Fragment,{children:[t.length>0&&(0,et.jsx)("svg",{width:"100%",height:72,viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:(0,et.jsx)("polygon",{points:o,fill:"currentColor",fillOpacity:"0.12",stroke:"currentColor",strokeWidth:"1.5",vectorEffect:"non-scaling-stroke"})}),(0,et.jsx)("svg",{width:"100%",height:s,"aria-hidden":"true",children:e.map((u,c)=>(0,et.jsx)("circle",{cx:`${u}%`,cy:s/2+(l[c]-(i.length-1)/2)*9,r:"3",fill:"currentColor"},c))})]})}function Ik({graph:{groups:e,unit:t}}){let n=e.flatMap(i=>i.values),r=Math.min(...n),a=Math.max(...n),o=i=>r===a?50:100*((i-r)/(a-r));return(0,et.jsxs)("div",{className:"hb-violin",dir:"ltr",children:[n.length>0&&(0,et.jsx)("div",{children:"Dots show samples. Curve height shows density relative to each group's peak, not count."}),e.map(({label:i,values:l})=>{let{mode:s,heights:u}=cE(l);return(0,et.jsxs)("section",{children:[(0,et.jsxs)("strong",{children:["Group: ",i," (n=",l.length,", ",t,"): ",s]}),l.length>0&&(0,et.jsxs)(et.Fragment,{children:[(0,et.jsx)(dE,{xs:l.map(o),heights:u}),(0,et.jsx)("div",{className:"hb-violin-scale",children:r===a?(0,et.jsxs)("span",{children:[r," ",t]}):(0,et.jsxs)(et.Fragment,{children:[(0,et.jsxs)("span",{children:[r," ",t]}),(0,et.jsxs)("span",{children:[a," ",t]})]})})]})]},i)})]})}var Yt=w(T(),1);function Gk({graph:e}){switch(e.kind){case"state":return(0,Yt.jsx)(zk,{graph:e});case"sankey":return(0,Yt.jsx)(Dk,{graph:e});case"sequence":return(0,Yt.jsx)(Lk,{graph:e});case"small_multiples":return(0,Yt.jsx)($k,{graph:e});case"gantt":return(0,Yt.jsx)(Uk,{graph:e});case"violin":return(0,Yt.jsx)(Ik,{graph:e});case"dependency":return(0,Yt.jsx)(Ok,{graph:e});case"uncertainty":return(0,Yt.jsx)(Hk,{graph:e})}}function Yk({graph:e,lines:t,children:n}){let[r,a]=(0,jk.useState)(!1);return(0,Yt.jsxs)(Yt.Fragment,{children:[t.slice(0,3),n,e.kind==="sankey"&&t.slice(3),(0,Yt.jsx)("button",{type:"button",className:"hb-graph-toggle","aria-expanded":r,onClick:()=>a(!r),children:"Full graph data"}),r&&(0,Yt.jsxs)(Yt.Fragment,{children:[e.kind!=="sankey"&&t.slice(3),(0,Yt.jsx)("pre",{className:"hb-graph-data",children:JSON.stringify(e,null,2)})]})]})}var qk=new WeakSet;function Vk(e){return e==="auto"||e==="scroll"||e==="overlay"}function Xk(e,t){return!Vk(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function pE(e){return Vk(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function hE(e,t){if(e.defaultPrevented||e.ctrlKey||qk.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,r=e.deltaY*n;if(!r||Math.abs(r)<=Math.abs(e.deltaX*n))return;let a=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(Xk(o,r))return;!a&&pE(o)&&(a=o)}if(a){for(let o=a.parentElement;o;o=o.parentElement)if(Xk(o,r)){qk.add(e),e.preventDefault(),o.scrollTop+=r;return}}}function Kk(e){let t=n=>hE(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var Ir=w(I(),1),Wk=w(T(),1),dm=(0,Ir.createContext)({walks:new Map,setWalk:()=>{}});function Fk({children:e}){let[t,n]=(0,Ir.useState)(()=>new Map),r=(0,Ir.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let u=new Map(l);return i===void 0?u.delete(o):u.set(o,i),u})},[]),a=(0,Ir.useMemo)(()=>({walks:t,setWalk:r}),[t,r]);return(0,Wk.jsx)(dm.Provider,{value:a,children:e})}function Zk(e){let{walks:t}=(0,Ir.useContext)(dm);return e===void 0?void 0:t.get(e)}function Qk(){return(0,Ir.useContext)(dm).setWalk}var vu=w(I(),1);var n2=w(I(),1);var Pk=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function L(e){return typeof e=="number"&&isFinite(e)?e:null}function pm(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function D(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return pm(n,t)}var fE=/^[\s\u001c-\u001f\u0085]*$/;function Gd(e){return[...e.filter(t=>typeof t=="string"&&!fE.test(t)),...e]}function M(e,t=120){for(let n of e){let r=D(n,t);if(r!==void 0)return r}}function Ya(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let r=n.search(/\s\S*$/);return`${(r>t/2?n.slice(0,r):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function lt(e,t=120){let n=M(e,1/0);return n===void 0?void 0:Ya(n,t)}function te(e){return e.find(t=>Array.isArray(t))}function _o(e){if(Pk.includes(e))return e}function Jk(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function e2(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function xu(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function Do(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function we(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function yu(e,t,n){if(e==null)return;let r=we(e);return r||t.at(n).drop(`${n} must be an https link; left out`),r}var bE=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function t2(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||bE.test(t))return t}function _(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var Zl=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function U(e,t,n,r){return e.length>t&&n.drop(`kept the first ${t} ${r} of ${e.length}`),e.slice(0,t)}function da(e,t=120){return L(e)!==null?String(e):D(e,t)}function qa(e,t=120){for(let n of e){let r=da(n,t);if(r!==void 0)return r}}var mE=/@\w[\w-]*:|@(?:diff|staged)\b/,vn="a button's message can't start with / @ or ! or carry @-references";function De(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||mE.test(t)}var hm=()=>{},ue=(0,n2.createContext)({send:async()=>"nowhere",fill:hm}),r2=120,jr={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Yd=w(I(),1),J=(0,Yd.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function qt(){let{remoteImages:e,externalResources:t}=(0,Yd.useContext)(J);return e??t}var a2=w(T(),1),gE={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function fe({name:e,size:t=16,stroke:n=2}){return(0,a2.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:gE[e]}})}var br=w(T(),1);function o2({items:e}){let{send:t}=(0,vu.useContext)(ue),{chatActions:n}=(0,vu.useContext)(J);return(0,br.jsx)("div",{className:"hb-actions",children:e.map((r,a)=>(0,br.jsxs)("button",{type:"button",className:"hb-pill",title:n?r.run:"No chat here.",disabled:!n,onClick:n?()=>t(r.run):void 0,children:[(0,br.jsx)(fe,{name:"spark",size:14,stroke:2.2}),r.label]},a))})}function i2({label:e,run:t,url:n}){let{send:r}=(0,vu.useContext)(ue),{externalResources:a,chatActions:o}=(0,vu.useContext)(J);return t?(0,br.jsx)("div",{className:"hb-actions",children:(0,br.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>r(t):void 0,children:[(0,br.jsx)(fe,{name:"spark",size:14,stroke:2.2}),e]})}):(0,br.jsx)("div",{className:"hb-actions",children:a?(0,br.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,br.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]}):(0,br.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var xE=3;function l2(e,t){let n=te([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let r=[];return n.forEach((a,o)=>{let i=M([a?.label,a?.text],40),l=M([a?.run,a?.ask,a?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(De(l)){t.at("items").at(o).drop(vn);return}r.push({label:i,run:l})}),r.length?{type:"actions",items:U(r,xE,t,"buttons")}:t.drop("actions has no usable button")}function s2(e,t){let n=M([e.label,e.text],40);if(!n)return t.drop("button needs a label");let r=M([e.run,e.ask,e.message],300),a=we(e.url);return!r&&!a?t.drop("button needs run or an https url"):De(r)?t.drop(vn):_({type:"button",label:n,run:r,url:a})}var Vd=w(I(),1);function qd(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function u2(){return/-IN$/.test(qd())}function wu(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Xd(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),r=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${r}`:e<0?`\u25BC ${n}${r}`:`${n}${r}`}var yE=/^([$₹€£¥])(Cr|K|M|B)?$/,vE=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function Lo(e,t){let n=yE.exec(t??""),r=n??vE.exec(t??"");if(!r)return null;let[,a,o=""]=r,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=a==="\u20B9"?wu(i,l):Xt(i,{digits:l});return`${e<0?"-":""}${a}${s}${o==="Cr"?" Cr":o}`}function Xt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString(qd(),{maximumFractionDigits:t})}function c2(e,t=qd()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function d2(e,t=1){return`${Xt(e,{digits:t})}%`}function Gr(e,t){let n=Lo(e,t);if(n!==null)return n;let r=Xt(e);if(t==="%")return`${r}%`;if(!t)return r;let a=/^[a-z]{3,}s$/i.test(t);return e===1&&a?`${r} ${t.slice(0,-1)}`:`${r} ${t}`}var ku=w(T(),1);function F({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,r=0;for(let a of e.matchAll(n))a.index>r&&t.push(e.slice(r,a.index)),t.push((0,ku.jsx)("strong",{children:a[1]},a.index)),r=a.index+a[0].length;return r<e.length&&t.push(e.slice(r)),(0,ku.jsx)(ku.Fragment,{children:t})}var Ye=w(T(),1);function p2({text:e}){return(0,Ye.jsx)("div",{className:"hb-heading",children:(0,Ye.jsx)(F,{text:e})})}function h2({text:e}){return(0,Ye.jsx)("div",{className:"hb-text",children:(0,Ye.jsx)(F,{text:e})})}function f2(){return(0,Ye.jsx)("div",{className:"hb-divider",role:"separator"})}function b2({text:e,tone:t}){return(0,Ye.jsx)("div",{className:"hb-badge",children:(0,Ye.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function Kd({text:e,url:t}){let{externalResources:n}=(0,Vd.useContext)(J);return n?(0,Ye.jsx)("div",{className:"hb-link",children:(0,Ye.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,Ye.jsx)(fe,{name:"globe",size:14,stroke:2.2}),e]})}):(0,Ye.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function m2({url:e,caption:t}){let n=qt(),[r,a]=(0,Vd.useState)(!1);return n?r?null:(0,Ye.jsxs)("figure",{className:"hb-image",children:[(0,Ye.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,Ye.jsx)("figcaption",{children:t})]}):(0,Ye.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,Ye.jsx)("div",{children:t}),"Image unavailable in this view."]})}function wE(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let r=Lo(e,n);if(r!==null)return`${r} / ${Lo(t,n)}`;let a=`${Xt(e,{digits:3})} / ${Xt(t,{digits:3})}`;return n?`${a} ${n}`:a}function Fd({label:e,value:t,max:n,unit:r}){let a=t===null?0:Math.max(0,Math.min(1,t/n));return(0,Ye.jsxs)("div",{className:"hb-card hb-bar",children:[(0,Ye.jsxs)("div",{className:"hb-bar-head",children:[(0,Ye.jsx)("span",{className:"hb-bar-label",children:e}),(0,Ye.jsx)("span",{className:"hb-bar-amount",children:wE(t,n,r)})]}),(0,Ye.jsx)("div",{className:"hb-bar-track",children:(0,Ye.jsx)("span",{className:"hb-bar-fill",style:{width:`${a*100}%`}})})]})}function g2(e,t){let n=M([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function x2(e,t){let n=lt([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function y2(){return{type:"divider"}}function kE(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function v2(e,t){let n=lt([e.text,e.label],40);return n?_({type:"badge",text:n,tone:kE(e.tone)}):t.drop("badge needs text")}function w2(e,t){let n=we(e.url)??we(e.href);return n?{type:"link",text:M([e.text,e.label,e.title],80)??SE(n),url:n}:t.drop("link needs an https url")}function SE(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function k2(e,t){let n=we(e.url)??we(e.src)??we(e.image);return n?_({type:"image",url:n,caption:M([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Zd(e,t){let n=M([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let r=L(e.value);if(r===null&&e.value!==null)return t.drop("bar needs a numeric value");let a=L(e.max)??L(e.goal)??L(e.total)??100;return a<=0&&(a=100),_({type:"bar",label:n,value:r,max:a,unit:D(e.unit,12)})}var Fm=w(I(),1);var Vt=w(I(),1);var NE=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function fm(e){return Array.isArray(e)?e.some(fm):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(fm)}function bm(e,t){if(!t&&fm(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>bm(o,!1)).join(",")}]`;let n=e,r=typeof n.type=="string"&&typeof n.path=="string"&&NE.test(n.path);return`{${Object.keys(n).filter(o=>!(r&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${bm(n[o],!1)}`).join(",")}}`}function mm(e){let t=bm(e,!0),n=2166136261;for(let r=0;r<t.length;r++)n^=t.charCodeAt(r),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var TE=0,AE=e=>`${mm(e)}:~${TE+=1}`,CE=new WeakMap,EE=new WeakMap;function Qd(e,t){CE.set(e,t)}function gm(e){return EE.get(e)}function S2(e){return AE(e)}function xm(e){return`k:${e}`}var Ai=new Map,ME=new Set;var wm=new Map,ym=new Map,vm=new Map,RE=150;function BE(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function km(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,r=t,a=Object.keys(n);return a.length===Object.keys(r).length&&a.every(o=>Object.prototype.hasOwnProperty.call(r,o)&&km(n[o],r[o]))}async function OE(e,t,n,r){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:r}}),n.confirmed={...r};for(let a of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(r,a)&&n.failedEdits.delete(a)}function Sm(e,t){let n=Ai.get(t);if(n&&!n.released)return n.loaded;let r={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},a=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(a):a();return r.loaded=o.then(i=>{let l=BE(i);r.confirmed=l,Object.assign(r.state,l);for(let[s,u]of r.failedEdits){let c=l[s];km(c,u.value)||!km(c,u.previous)?Ai.get(t)===r&&!r.released&&r.failedEdits.delete(s):r.state[s]=u.value}return r.ready=!0,r.state},()=>(Ai.get(t)===r&&(r.failedEdits.size>0?r.released=!0:Ai.delete(t)),{})),Ai.set(t,r),r.loaded}function zE(e){let t=Ai.get(e);return t!==void 0&&t.ready?t.state:null}async function N2(e,t,n,r){let a=Sm(e,t),o=Ai.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=r,{...o.state}},l=o.ready?Promise.resolve(i()):a.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await OE(e,t,o,s)}catch{o.failedEdits.set(n,{value:r,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function T2(e){return ME.has(e)}function A2(e,t){return e[t]}function C2(e,t){let n=`${e}\0${t}`;return wm.has(n)?{value:wm.get(n)}:void 0}function Nm(e,t,n,r,a,o){n!==null&&wm.set(`${t}\0${n}`,a);let i=zE(t);if(i!==null&&o!=="never"&&(i[r]=a),!e||o==="never")return;if(o==="now"){N2(e,t,r,a);return}let l=`${t}\0${r}`;ym.set(l,{rest:e,value:a}),vm.has(l)||vm.set(l,setTimeout(()=>{vm.delete(l);let s=ym.get(l);if(s!==void 0){ym.delete(l);let u=l.indexOf("\0");N2(s.rest,l.slice(0,u),l.slice(u+1),s.value)}},RE))}function E2(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,r)=>n-r)}function M2(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let r of e)Number.isInteger(r)&&r>=0&&r<t&&n.add(r);return[...n].sort((r,a)=>r-a)}var pa=(0,Vt.createContext)(null),$o=(0,Vt.createContext)(null),ha=(0,Vt.createContext)(""),Xa=(0,Vt.createContext)(null);function mr(e){let{rest:t,blockId:n}=(0,Vt.useContext)(ue),r=(0,Vt.useContext)(pa),a=(0,Vt.useContext)($o),o=(0,Vt.useContext)(Xa),i=(0,Vt.useContext)(ha),l=r===null?null:JSON.stringify([i,r,e.field??""]),s=n!==void 0&&r!==null&&T2(n),u=r===null?null:`${r}${e.field??""}`,c=`${e.path??""}${e.field??""}`,p=e.door==="identity",d=e.standaloneDurable===!0&&!p&&e.path!==void 0&&e.path.length>0?c:null,h=(p||s)&&u!==null,f=h&&u!==null?xm(u):c,x=(0,Vt.useRef)(!1),[v,b]=(0,Vt.useState)(()=>{if(a!==null)return l===null?e.initial():a.has(l)?e.revive(a.get(l))??e.initial():d!==null&&o!==null?e.revive(o.read(d))??e.initial():e.initial();if(n===void 0||u===null||!h)return e.initial();let g=C2(n,u);return g===void 0?e.initial():e.revive(g.value)??e.initial()});return(0,Vt.useEffect)(()=>{if(a!==null||!t||n===void 0||p&&u===null)return;let g=!0;return Sm(t,n).then(y=>{if(!g||x.current||(e.skip?.()??!1))return;let k=A2(y,f);if(k===void 0)return;let S=e.revive(k);S!==null&&(b(S),u!==null&&Nm(void 0,n,u,f,e.stored(S),"never"))}),()=>{g=!1}},[t,n,f,s,a]),[v,(g,y=!0)=>{if(y&&(x.current=!0),b(g),a!==null){if(y&&l!==null){let S=e.stored(g);a.set(l,S),d!==null&&o!==null&&o.edit(d,S)}return}if(n===void 0||!y||p&&u===null)return;let k=t?e.door==="always"?"now":"coalesce":"never";Nm(t,n,u,f,e.stored(g),k)}]}var _E=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],DE={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function Su(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=_E.find(r=>r===t);return n||(DE[t]??"line")}function ep(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function z2(e,t,n,r,a){return e!=="combo"||t===0?!1:r==="right"?!0:n!==void 0&&n!==a}var Tm="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",Pd="('?\\d{2}|\\d{4})",R2=`(fy\\s*)?${Pd}([-/]\\d{2,4})?`,LE=["-?\\d+(\\.\\d+)?",`${Tm}(\\s*[-'\u2019/]?\\s*${Pd})?`,`\\d{1,2}\\s+${Tm}(,?\\s+${Pd})?`,`${Tm}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${R2})?`,`${R2}\\s*-?\\s*q[1-4]`,`fy\\s*${Pd}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function $E(e){let t=String(e).trim();return LE.some(n=>n.test(t))}function Ci(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every($E)?"bar":t.some(r=>String(r).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Wl(e){let t=Ci(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],r=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(r||t==="hbar")&&n.push(`${e.xLabel}${r?" along the bottom":" along the bars"}`),e.yLabel&&r&&n.push(`${e.yLabel} up the side`);let a=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=Am(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${A(o[0],a)} to ${A(o[o.length-1],a)}${s}`)}let i=UE(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function Am(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var B2=8;function _2(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=B2)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let r=[...n].sort((l,s)=>s.value-l.value),a=new Set(r.slice(0,B2-1)),o=n.filter(l=>a.has(l)),i=0;for(let l of n)a.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function D2(e,t){let n=new Array(t).fill(0),r=new Array(t).fill(0);return e.map(a=>{let o=[];for(let i=0;i<t;i++){let l=a.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:r[i],to:r[i]+l}),r[i]+=l)}return o})}function L2(e,t){let n=null;for(let r of e){let a=r.data[t]??null;a!==null&&(n=(n??0)+a)}return n}function Nu(e){let t=[];return e.forEach((n,r)=>{for(let a of n.points??[])Jd(a.x)===null||Jd(a.y)===null||t.push({series:r,point:a,x:a.x,y:a.y})}),t.sort((n,r)=>n.x-r.x||n.y-r.y||n.series-r.series)}var Jd=e=>typeof e=="number"&&isFinite(e)?e:null,Cm=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function Em(e){let t=e.x.length>0&&e.x.every(Cm);return e.x.map((n,r)=>e.labels?.[r]||(t?void 0:String(n))||void 0)}function tp(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?Em(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function np(e){let t=0,n=!1,r=!1;return e.map(a=>{if(n)return null;if(a.total===!0){let l=Jd(a.value);return!r&&l!==null&&(t=l),{label:a.label,from:0,to:t,total:!0}}let o=Jd(a.value);if(o===null)return n=!0,null;let i={label:a.label,from:t,to:t+o,total:!1};return t+=o,r=!0,i})}var HE=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function Tu(e){let t=typeof e=="string"?HE.exec(e.trim()):null;if(!t)return{};let n=O2(t[1]),r=O2(t[2]);return r&&n?{x:r,y:n}:{}}function O2(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function Ql(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),r=Math.max(...e);t&&(n=Math.min(0,n));let a=(r-n||Math.abs(r)||1)*.08;return{min:t&&n>=0?0:n-a,max:r+a}}function oe(e){return`var(--hb-chart-${e%8+1})`}function rp(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function Mm(e,t){let n=e.filter(a=>a!==null),r=n.reduce((a,o)=>a+o,0);if(!(n.some(a=>a<0)||r<=0))return`${rp(t/r)} of total`}function Mt(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function UE(e){return e.x.filter((t,n)=>e.series.every(r=>r.data[n]===null||r.data[n]===void 0)).map(String)}function ap(e,t){if(e.type==="scatter"){let i=Nu(e.series);return{left:Ql(i.map(l=>l.y),!1),right:null,x:Ql(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:Ql(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?Wd([s.low,s.high,s.now]):[]));return{left:Ql(i.length?i:Wd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>Wd(i.data)),r=e.series.filter(i=>i.right).flatMap(i=>Wd(i.data)),a=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=r.length?Ql(r,!1):null;return{left:Ql(n,a),right:o}}function Rm(e){let t=0,n=-1,r=-1;return e.forEach((a,o)=>{a!==null&&(t+=a,a>r&&(r=a,n=o))}),{total:t,tallest:n}}function Wd(e){return e.filter(t=>t!==null)}var Au=1e5,IE=12;function A(e,t,{full:n=!1}={}){let r=(t?.length??0)>1?Lo(e,t):null;if(r!==null)return r;if(t==="%")return d2(e);let a=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&a>=Au,s=a>=1e3?0:2,u=l?c2(a,o||u2()?"en-IN":void 0):o?wu(a,s):Xt(a,{digits:s}),c=`${e<0?"-":""}${i}${u}`;return i||!t||t==="pts"||t.length>IE?c:`${c} ${t}`}function Cu(e,t,n,{full:r=!1}={}){if(e===null||t===null){let a=e??t;return a===null?"\u2013":A(a,n,{full:r})}return`${A(e,n,{full:r})}\u2013${A(t,n,{full:r})}`}var I2={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function Ho(e){return Object.hasOwn(I2,e)}var op=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function jE(e){if(e.length>300)throw new Error("formula too long");let t=[];for(op.lastIndex=0;op.lastIndex<e.length;){let n=op.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let r=op.exec(e);if(!r)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(r[1]??r[2]??r[3])}return t}function ba(e){let t=jE(e),n=0,r=0,a=()=>t[n],o=f=>{let x=t[n];if(f!==void 0&&x!==f)throw new Error(`expected ${f}`);return n+=1,x},i=()=>{if(r+=1,r>30)throw new Error("formula nests too deep")};function l(){let f=s();return["<","<=",">",">=","==","!="].includes(a())?{kind:"binary",op:o(),left:f,right:s()}:f}function s(){let f=u();for(;a()==="+"||a()==="-";)f={kind:"binary",op:o(),left:f,right:u()};return f}function u(){let f=c();for(;a()==="*"||a()==="/";)f={kind:"binary",op:o(),left:f,right:c()};return f}function c(){i();let f;return a()==="-"?(o(),f={kind:"negate",arg:c()}):a()==="+"?(o(),f=c()):f=p(),r-=1,f}function p(){let f=d();return a()==="^"?(o(),{kind:"binary",op:"^",left:f,right:c()}):f}function d(){let f=o();if(f===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(f))return{kind:"number",value:Number(f)};if(f==="("){let m=l();return o(")"),m}if(!/^[A-Za-z_]/.test(f))throw new Error(`unexpected "${f}"`);if(a()!=="(")return{kind:"name",name:f};if(!Ho(f))throw new Error(`unknown helper ${f}()`);o("(");let x=[l()];for(;a()===",";)o(),x.push(l());o(")");let[v,b]=I2[f];if(x.length<v||x.length>b)throw new Error(`${f}() takes ${v===b?v:`${v}-${b}`} values`);return{kind:"call",fn:f,args:x}}let h=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return h}function fa(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&fa(e.arg,t),e.kind==="binary"&&(fa(e.left,t),fa(e.right,t)),e.kind==="call"&&e.args.forEach(n=>fa(n,t)),[...t]}function ip(e){return{left:e}}function j2(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function Ei(e,t,n){try{let r=typeof e=="string"?ba(e):e,a=G2(r,t,n);return Number.isFinite(a)?a:null}catch{return null}}function G2(e,t,n){j2(n);let r=a=>G2(a,t,n);switch(e.kind){case"number":return e.value;case"name":{let a=t.get(e.name);if(a===void 0)throw new Error(`unknown name ${e.name}`);return a}case"negate":return-r(e.arg);case"binary":return GE(e.op,r(e.left),r(e.right));case"call":return e.fn==="if"?r(e.args[0])!==0?r(e.args[1]):r(e.args[2]):YE(e.fn,e.args.map(r),n)}}function GE(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?Y2(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function Y2(e,t){if(t===0)throw new Error("division by zero");return e/t}function YE(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return qE(t[0],t[1]??0);case"pct":return Y2(t[0],t[1])*100;case"emi":return lp(t[0],t[1],t[2]);case"sip":return H2(t[0],t[1],t[2]);case"prepay_years":return U2(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return U2(t[0],t[1],t[2],t[3],n).interest;case"balance":return q2(t[0],t[1],t[2],t[3]);case"principal_paid":return X2(t[0],t[1],t[2],t[3]);case"interest_paid":return XE(t[0],t[1],t[2],t[3]);case"sip_value":return H2(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function qE(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var $2=100;function Bm(e){if(!(e<=$2))throw new Error(`a loan term is at most ${$2} years`);return e*12}function lp(e,t,n){let r=Bm(n);if(r<=0)throw new Error("emi needs a term");let a=t/12/100;if(a===0)return e/r;let o=(1+a)**r;return e*a*o/(o-1)}function H2(e,t,n){let r=n*12,a=t/12/100;return a===0?e*r:e*((1+a)**r-1)/a*(1+a)}function q2(e,t,n,r){let a=Bm(n);if(a<=0)throw new Error("balance needs a term");let o=r*12;if(o<=0)return e;if(o>=a)return 0;let i=t/12/100;if(i===0)return e*(1-o/a);let l=(1+i)**o;return Math.max(0,e*l-lp(e,t,n)*(l-1)/i)}function X2(e,t,n,r){return e-q2(e,t,n,r)}function XE(e,t,n,r){let a=Math.min(Math.max(r*12,0),n*12);return lp(e,t,n)*a-X2(e,t,n,r)}function U2(e,t,n,r,a){if(r<0)throw new Error("the yearly extra can't be negative");let o=lp(e,t,n),i=t/12/100,l=Math.ceil(Bm(n)),s=e,u=0,c=0;for(;s>.005&&c<l;){j2(a),c+=1;let p=s*i;u+=p,s=Math.max(0,s+p-o),c%12===0&&(s=Math.max(0,s-r))}return{months:c,interest:u}}var Om=200,VE=3,_m=1e6,KE=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function V2(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let r=e.x&&typeof e.x=="object"?e.x:{},a=D(r.name,24),o=!a||!KE.test(a)?'x needs a name like "y"':t.includes(a)?`x name "${a}" is an input's id`:Ho(a)?`x name "${a}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=zm(r.from)??0,l=zm(r.to),s=zm(r.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let u=[];if((te([e.series])??[]).forEach((p,d)=>{let h=n.at("series").at(d),f=M([p?.name,p?.label],40),x=M([p?.formula,p?.expr],300);if(!f||!x)return h.drop("series needs a name and a formula");ZE(x,[...t,a],h),u.push({name:f,formula:x})}),!u.length)return n.drop("chart has no usable series")??void 0;let c=Su(e.kind);return _({kind:c==="area"||c==="bar"?c:"line",title:M([e.title],80),unit:M([e.unit],12),x:_({name:a,from:i,to:l,step:s,label:FE(M([r.label],40),a)}),series:U(u,VE,n,"series")})}function FE(e,t){if(!e)return;let n=`{${t}}`,r=e.match(/\{[^{}]*\}/g)??[];return(r.length===1?e.replace(r[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function zm(e){return L(e)??D(e,300)??null}function ZE(e,t,n){try{let r=fa(ba(e)).filter(a=>!t.includes(a));r.length&&n.drop(`formula uses ${r.join(", ")}, which no input has; leaves gaps`)}catch(r){n.drop(`formula can't be read (${r.message}); leaves gaps`)}}function K2(e,t){let n=ip(_m),r=d=>typeof d=="number"?d:Ei(d,t,n),a=r(e.x.from),o=r(e.x.to),i=r(e.x.step);if(a===null||o===null||i===null)return null;let l=QE(a,o,i);if(!l.length)return null;let s=e.series.map(d=>WE(d.formula)),u=e.series.map((d,h)=>{let f=l.map(x=>{let v=s[h];return v?Ei(v,new Map(t).set(e.x.name,x),n):null});return{name:d.name,data:f,right:!1}});if(u.every(d=>d.data.every(h=>h===null)))return null;let c=d=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(d)):String(d),p=e.kind==="area"&&u.length>1?"line":e.kind;return _({type:p,title:e.title,x:l.map(c),series:u,unit:e.unit,figure:!1})}function QE(e,t,n){if(!(n>0)||t<e)return[];let r=i=>Math.floor((t-e)/i+1e-9)+1,a=n;if(r(a)>Om&&(a=n*Math.ceil(r(a)/Om)),!Number.isFinite(r(a)))return[];let o=Math.min(r(a),Om);return Array.from({length:o},(i,l)=>Math.round((e+l*a)*1e9)/1e9)}function WE(e){try{return ba(e)}catch{return null}}var an=w(I(),1);var sp=w(I(),1),Rt=(0,sp.createContext)(!1),Uo=(0,sp.createContext)(null),ma=(0,sp.createContext)({remoteImages:!0,openOutside:!0});function tn(e,t=11){return e.length*t*.6}function up(e,t,n){if(e<=1||t<=0)return[0];let r=Math.max(1,Math.ceil(n/t)),a=[];for(let o=0;o<e;o+=r)a.push(o);return a}var PE=96,JE=14,eM=56;function Dm(e,t,n){let r=Math.min(e/Math.max(t,1),PE),a=Math.min(Math.max(r*.6/n,JE),eM),o=Math.min(a,r*.9/n);return{slot:r,bar:o,start:(e-r*t)/2}}function Eu(e,t,n,r,a=4){let o=u=>+u.toFixed(1),i=Math.min(a,t/2,Math.abs(n-r)),l=r<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(r+l*i)}Q${o(e)},${o(r)} ${o(e+i)},${o(r)}H${o(s-i)}Q${o(s)},${o(r)} ${o(s)},${o(r+l*i)}V${o(n)}Z`}var tM=12;function Io(e){let t=[],n=null;return e.forEach((r,a)=>{if(r===null){n=null;return}n||(n={from:a,pts:[]},t.push(n)),n.pts.push(r)}),t}function Mi(e,t=!1){if(t)return nM(e);if(e.length>tM)return rM(e);let n=r=>+r.toFixed(1);return e.map(([r,a],o)=>`${o?"L":"M"}${n(r)},${n(a)}`).join("")}function nM(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=1;r<e.length;r++)n+=`L${t(e[r][0])},${t(e[r-1][1])}L${t(e[r][0])},${t(e[r][1])}`;return n}function rM(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=0;r<e.length-1;r++){let a=e[r-1]??e[r],o=e[r],i=e[r+1],l=e[r+2]??i;n+=` C${t(o[0]+(i[0]-a[0])/6)},${t(o[1]+(i[1]-a[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function cp(e,t=14,n=1/0){let r=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),a=r.map(i=>e[i]);for(let i=1;i<a.length;i++)a[i]=Math.max(a[i],a[i-1]+t);if(a.length&&a[a.length-1]>n){a[a.length-1]=n;for(let i=a.length-2;i>=0;i--)a[i]=Math.min(a[i],a[i+1]-t)}let o=new Array(e.length);return r.forEach((i,l)=>o[i]=a[l]),o}function tr(e,t,n=3){t-e<=1e-12*Math.max(Math.abs(e),Math.abs(t))&&([e,t]=[e-1,t+1]);let r=(t-e)/n,a=10**Math.floor(Math.log10(r)),o=a*([1,2,2.5,5].find(l=>r/a<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var Q2=210,aM=220,Lm=10,W2=26,P2=16,dp=8,oM=16,iM=14,lM=12,sM=80,F2=16,Ke=8;function $m(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function Ri(e){let t=e.find(r=>r!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function pp(e,t,n){if(!$m(e))return oe(t);let r=Ri(e.series[0].data).first??n;return n>=r?"var(--hb-good)":"var(--hb-warn)"}var Mu=(e,t)=>t.unit??e.unit;function J2(e,t,n){let r=e.x.length,a=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=Ci(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?oM:0,s=i&&e.yLabel?iM:0,u=(e.height??(a?Q2:aM))+l+s,c=u-W2-l,p=e.type==="line"?bM(e):[],d=uM(e),h=d.length?Ke+Math.max(...d.map(P=>tn(A(P,e.unit)))):0,f=(a?4:dp)+h,x=p.length?Math.min(110,14+Math.max(...p.map(P=>tn(P.text,11.5)))):0,v=t-(x||(a?4:dp)),b=v-f,m=e.type==="bar"?e.series.length:1,g=Dm(b,r,m),y=P=>a?f+g.start+g.slot*(P+.5):f+(r===1?b/2:b*P/(r-1)),k=a?g.slot:r>1?b/(r-1):0,S=(e.type==="bar"||e.type==="histogram")&&r*m<=lM&&e.series.every(P=>P.data.every(pn=>pn===null||tn(A(pn,Mu(e,P)),11.5)<=g.slot/m)),N=Lm+(S?P2:0)+s,B=({min:P,max:pn})=>hn=>N+(c-N)*(1-(hn-P)/(pn-P||1)),O=B(d.length?{min:d[0],max:d[d.length-1]}:n.left),E=n.right?B(n.right):O,H=P=>P.right?E:O,$=Math.max(...e.x.map(P=>tn(String(P)))),C=a?$+8:Math.max(sM,$+12),q=up(r,k,C),he=p.map(P=>O(P.value)),xe=cp(he,14,c),j=p.map((P,pn)=>({series:P.series,at:P.at,text:P.text,dotY:he[pn],y:xe[pn],dot:pp(e,P.series,P.value),ink:e.series.length===1?"var(--hb-ink)":oe(P.series)}));return{W:t,H:u,left:f,right:v,top:N,base:c,slotted:a,slot:g.slot,bar:g.bar,xAt:y,yAt:O,yOf:H,xLabels:q,valueLabels:S,ends:j,ticks:d}}function uM(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(r=>r?[r.low,r.high,r.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(r=>r!==null));return t.length?tr(Math.min(...t),Math.max(...t)):[]}var cM=6,dM=14,pM=9,hM=6;function eS(e,t,n,r,a){let o=fM(e,t,n),i=r-Math.min(r,...o),l=Math.max(r,...o)-r,s=r-cM,u=r+dM;return i>l?u<=a+hM?u:s:s-pM>=0?s:u}function fM(e,t,n){let r=[];return e.forEach(([a,o],i)=>{a>=t&&a<=n&&r.push(o);let l=e[i+1];if(l)for(let s of[t,n])a<s&&l[0]>s&&r.push(o+(l[1]-o)*(s-a)/(l[0]-a))}),r}function bM(e){let t=e.series.length===1;return e.series.flatMap((n,r)=>{let a=Ri(n.data).last;if(a<0)return[];let o=n.data[a],i=Mt(e.series,r),l=t?A(o,Mu(e,n)):i.length>F2?`${i.slice(0,F2-1)}\u2026`:i;return[{series:r,at:a,value:o,text:l}]})}function Hm(e,t,n){if(e.type==="histogram")return vM(e,t,n);if(e.type==="range")return wM(e,t,n);let r=[],a=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(r.push({colour:pp(e,l,s),name:Mt(e.series,l),value:A(s,Mu(e,i),{full:!0})}),o+=Math.max(s,0),a=Math.min(a,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:a,title:String(e.x[t]),rows:r,note:r.length?mM(e,t):"no data"}}function mM(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,r=n[t]??null,a=n.findIndex(i=>i!==null),o=n[a];if(!(r===null||t<=a||o===0))return`${Xd((r-o)/Math.abs(o)*100)} since start`}var gM=230,xM=30;function Z2(e){return tr(e.min,e.max)}function tS(e,t,n){let r=Z2(n.x??{min:0,max:1}),a=Z2(n.left),o=gM,i=o-xM,l=Lm+6,s=a.length?Ke+Math.max(...a.map(m=>tn(A(m,e.unit)))):0,u=dp+s,c=t-dp,p=r[0]??0,d=r[r.length-1]??1,h=a[0]??0,f=a[a.length-1]??1,x=m=>u+(c-u)*(m-p)/(d-p||1),v=m=>i-(i-l)*(m-h)/(f-h||1),b=Nu(e.series).map(m=>({...m,cx:x(m.x),cy:v(m.y)}));return{W:t,H:o,left:u,right:c,top:l,base:i,xAt:x,yAt:v,xTicks:r,yTicks:a,dots:b}}function Um(e,t,n){let r=n.dots[t],a=Tu(e.title),o=e.series[r.series].unit??e.unit;return{x:r.cx,y:r.cy,title:r.point.label??Mt(e.series,r.series),rows:[{colour:oe(r.series),name:`${a.x??"x"} ${A(r.x)}`,value:`${a.y??"y"} ${A(r.y,o,{full:!0})}`}]}}var yM=8;function nS(e,t){let n=np(e.series[0]?.points??[]),r=n.length,a=n.flatMap(g=>g===null?[]:[g.from,g.to]),o=a.length?tr(Math.min(0,...a),Math.max(0,...a)):[0],i=Q2,l=i-W2,u=4+(Ke+Math.max(...o.map(g=>tn(A(g,e.unit))))),c=t-4,p=Dm(c-u,r,1),d=g=>u+p.start+p.slot*(g+.5),h=n.filter(g=>g!==null),f=h.map(g=>hp(g,e.unit)),x=h.length<=yM&&f.every(g=>tn(g,11.5)<=p.slot-4),v=Lm+(x?P2:0),b=g=>l-(l-v)*(g-o[0])/(o[o.length-1]-o[0]||1),m=e.x.map(g=>Ya(String(g),Math.max(6,Math.floor((p.slot-6)/(11*.6)))));return{W:t,H:i,left:u,right:c,top:v,base:l,slot:p.slot,bar:p.bar,xAt:d,yAt:b,ticks:o,valueLabels:x,labels:m,bars:n}}function hp(e,t){if(e.total)return A(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${A(n,t)}`}function Im(e,t,n){let r=n.bars[t],a=e.series[0]?.unit??e.unit,i=r.to-r.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(r.from,r.to)),title:String(e.x[t]),rows:[{colour:r.total?oe(0):i?"var(--hb-good)":"var(--hb-warn)",name:r.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:hp(r,a)}],note:`balance ${A(r.to,a,{full:!0})}`}}function vM(e,t,n){let r=e.series[0],a=r.data[t]??null,o=a===null?[]:[{colour:oe(0),name:r.name??"Count",value:A(a,Mu(e,r),{full:!0})}];return{x:n.xAt(t),y:a===null?n.base:n.yAt(a),title:String(e.x[t]),rows:o,note:a===null?"not counted":void 0}}function wM(e,t,n){let r=e.series[0],a=r.span?.[t]??{low:null,high:null,now:null},o=Mu(e,r),l=a.low!==null&&a.high!==null?[{colour:oe(0),name:r.name??"Range",value:Cu(a.low,a.high,o,{full:!0})}]:[],s=[a.high,a.now].flatMap(u=>u===null?[]:[n.yAt(u)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:kM(a,o)}}function kM(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${A(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var fp=w(I(),1),SM=560;function nn(e){let[t,n]=(0,fp.useState)(0);return(0,fp.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t||SM}function NM(e,t,n,r=!1){let a=t==="ArrowRight"||r&&t==="ArrowDown",o=t==="ArrowLeft"||r&&t==="ArrowUp";if(t==="Escape")return null;if(a)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function gr(e,t,n,r=!1,a){return{tabIndex:0,onKeyDown:o=>{if(a&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),a();return}let i=NM(t,o.key,e,r);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var Va=w(I(),1);var ts=w(I(),1);var $n=w(I(),1);var bp=w(I(),1),oS=w(T(),1),rS=(0,bp.createContext)({board:void 0,text:void 0});function Pl({board:e,text:t,children:n}){return(0,oS.jsx)(rS.Provider,{value:{board:e,text:t},children:n})}function aS(){return(0,bp.useContext)(rS)}var TM=new Set(["link","button","calendar_add"]),AM=new Set(["link","calendar_add"]);function iS(e,t){let n=[],r=jm(e,t,n),a,o=r[0];t.remoteImages&&o?.type==="images"&&(a=o.images,r.shift());let i=r.length;for(;i>0&&TM.has(r[i-1].type);)i-=1;let l=r.slice(0,i),s=r.slice(i),u,c=l.findIndex(Gm);if(c>=0){let[p]=l.splice(c,1);u=p.rows.map(([d,h])=>[d??"",h??""])}return{...a&&{collage:a},...n.length&&{captions:n},...u&&{facts:u,factsAt:c},body:l,actions:s}}function lS(e,t){let n=[];return{blocks:jm(e,t,n),captions:n}}function jm(e,t,n){let r=[],a=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&AM.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;r.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;r.push(s);continue}if(i.type==="list"&&i.items.some(l=>a&&l.image||o&&l.url)){r.push({...i,items:i.items.map(({image:l,url:s,...u})=>({...u,...l&&!a?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=jm(i.children,t,n);if(!l.length)continue;r.push(l.length===i.children.length&&l.every((s,u)=>s===i.children[u])?i:{...i,children:l});continue}r.push(i)}return r}function Gm(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var jo=w(I(),1);var sS=w(I(),1),Jl=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let r={},a={...n,rows:[...n.rows]};return this.pending.set(r,{path:t,record:a}),r}finish(t,n,r){let a=this.pending.get(t);if(this.pending.delete(t),!a||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=a;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&r?.(o,i)}},Bi=(0,sS.createContext)(null),uS=()=>()=>{};var Oi=w(T(),1);function mp({children:e}){let t=(0,jo.useContext)($o)!==null;return(0,Oi.jsx)(Rt.Provider,{value:!0,children:t?(0,Oi.jsx)(CM,{children:e}):e})}function CM({children:e}){let t=(0,jo.useContext)(Bi),[n]=(0,jo.useState)(()=>new Map),[r]=(0,jo.useState)(()=>new Jl(()=>t?.available()??!1));return(0,jo.useLayoutEffect)(()=>(r.activate(),()=>{r.dispose(),n.clear()}),[r,n]),(0,Oi.jsx)(Xa.Provider,{value:null,children:(0,Oi.jsx)($o.Provider,{value:n,children:(0,Oi.jsx)(ha.Provider,{value:"",children:(0,Oi.jsx)(Bi.Provider,{value:r,children:e})})})})}var cS=0,es=[];function Go(){return es.push(++cS),cS}function Yo(e){let t=es.indexOf(e);t>=0&&es.splice(t,1)}function ga(e){return es.length>0&&es[es.length-1]===e}var pt=w(T(),1),xr={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},EM='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function dS({detail:e,onClose:t,info:n,ask:r}){let a=(0,$n.useRef)(null),o=(0,$n.useRef)(null),i=(0,$n.useContext)(Uo),l=(0,$n.useContext)(ma),s=(0,$n.useMemo)(()=>n?lS(n,l):void 0,[n,l]),{fill:u,canFill:c}=(0,$n.useContext)(ue),{chatActions:p}=(0,$n.useContext)(J),d=(0,$n.useRef)(0);return(0,$n.useEffect)(()=>{let h=Go();return d.current=h,()=>Yo(h)},[]),(0,$n.useEffect)(()=>{a.current?.focus();let h=f=>{if(f.key==="Escape"){if(!ga(d.current))return;f.stopImmediatePropagation(),t()}else if(f.key==="Tab"){if(!ga(d.current))return;f.preventDefault(),f.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(EM)??[]],v=x.indexOf(document.activeElement),b=v<0?0:(v+(f.shiftKey?-1:1)+x.length)%x.length;x[b]?.focus()}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[t]),(0,pt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:h=>h.target===h.currentTarget&&t(),children:[(0,pt.jsx)("button",{ref:a,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,pt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,pt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,pt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,pt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,pt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((h,f)=>(0,pt.jsxs)("div",{className:"hb-detail-row",children:[(0,pt.jsx)("i",{style:{background:h.colour}}),(0,pt.jsx)("span",{className:"hb-detail-name",children:h.name}),(0,pt.jsx)("b",{className:"hb-detail-value",children:h.value})]},f)),e.note&&(0,pt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,pt.jsx)("div",{className:"hb-chart-detail-info",children:(0,pt.jsx)(Pl,{children:(0,pt.jsxs)(mp,{children:[s.captions.length>0&&(0,pt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),r&&(!p||u!==hm&&c!==!1)&&(0,pt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!p,title:p?void 0:"No chat here.",onClick:p?()=>{u(r),t()}:void 0,children:"Ask about this point"}),e.source&&(0,pt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var pS=w(T(),1),Ru=(0,ts.createContext)(void 0),MM=(e,t,n=[],r=n.length)=>{let a=n.slice(0,10),o=Math.max(0,r-a.length),i=a.length?`${a.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${r?` (${r}): ${i}`:""}`};function RM(e){let t=n=>{for(let r of n){if(r.type==="table"){let a=r,o=a.rows??[],i=a.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(r.type==="list"){let o=(r.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(r.type)){let a=t(r.children??[]);if(a)return a}}};return t(e)??{names:[],total:0}}function yr({detail:e,onClose:t}){let n=(0,ts.useContext)(Ru),[r]=(0,ts.useState)(n),a=e.x,o=r&&a!==void 0&&Object.hasOwn(r,a)?r[a]:void 0,i=o?RM(o):{names:[],total:0},{names:l,total:s}=i,u=a!==void 0?MM(e.datum,e.chartTitle,l,s):void 0;return(0,pS.jsx)(dS,{detail:e,onClose:t,info:o,ask:u})}var wn=w(T(),1),Ym=12;function BM(e,t,n,r,a){let o=e+Ym;o+n>a-2&&(o=Math.max(2,e-Ym-n));let i=t-r-Ym;return i<-8&&(i=t+14),{left:o,top:i}}function vr({tip:e}){let t=(0,Va.useRef)(null),[n,r]=(0,Va.useState)(e);e&&e!==n&&r(e);let a=e??n,o=(0,Va.useContext)(Ru),l=!(0,Va.useContext)(Rt)&&!!o&&a?.key!==void 0&&Object.hasOwn(o,a.key);return(0,Va.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let u=s.offsetParent,{left:c,top:p}=BM(e.x,e.y,s.offsetWidth,s.offsetHeight,u?.clientWidth??0);s.style.left=`${c}px`,s.style.top=`${p}px`},[e]),(0,wn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:a&&(0,wn.jsxs)(wn.Fragment,{children:[(0,wn.jsx)("div",{className:"hb-tip-title",children:a.title}),a.rows.map((s,u)=>(0,wn.jsxs)("div",{className:"hb-tip-row",children:[(0,wn.jsx)("i",{style:{background:s.colour}}),(0,wn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,wn.jsx)("b",{className:"hb-tip-value",children:s.value})]},u)),a.note&&(0,wn.jsx)("div",{className:"hb-tip-note",children:a.note}),l&&(0,wn.jsxs)("div",{className:"hb-tip-more",children:[(0,wn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,wn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var zi=w(T(),1);function _i({series:e,at:t,unit:n}){return(0,zi.jsx)("div",{className:"hb-legend",children:e.map((r,a)=>{let o=t===void 0?null:r.data[t]??null;return(0,zi.jsxs)("span",{className:"hb-legend-item",children:[(0,zi.jsx)("i",{className:"hb-legend-dot",style:{background:oe(a)}}),Mt(e,a),o!==null&&(0,zi.jsx)("span",{className:"hb-legend-value",children:A(o,r.unit??n)}),r.right&&(0,zi.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},a)})})}var Be=w(T(),1);function hS({spec:e,layout:t,gid:n,hover:r}){let{xAt:a,yAt:o,left:i,right:l,top:s,base:u}=t,c=e.series.length===1,p=$m(e)?Ri(e.series[0].data).first:null,d=o(0),h=!c&&d>s&&d<u;return(0,Be.jsxs)("g",{children:[t.ticks.length?(0,Be.jsx)(qm,{spec:e,layout:t}):(0,Be.jsx)("line",{x1:i,x2:l,y1:u,y2:u,className:"hb-chart-rule"}),h&&(0,Be.jsx)("line",{x1:i,x2:l,y1:d,y2:d,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),p!==null&&(0,Be.jsx)(_M,{spec:e,layout:t,gid:n,start:p}),e.series.map((f,x)=>{let v=Io(zM(f.data,t));if(!v.length)return null;let b=p!==null?`url(#change-${n})`:oe(x),m=Ri(f.data).last;return(0,Be.jsxs)("g",{children:[v.filter(g=>g.pts.length>1).map((g,y)=>(0,Be.jsx)("path",{d:Mi(g.pts,e.stepped),fill:"none",stroke:b,strokeWidth:c?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},y)),v.filter(g=>g.pts.length===1&&g.from!==m).map((g,y)=>(0,Be.jsx)("circle",{cx:g.pts[0][0],cy:g.pts[0][1],r:"2.5",fill:b,className:"hb-chart-dot"},y))]},x)}),t.ends.map(f=>(0,Be.jsxs)("g",{children:[(0,Be.jsx)("circle",{cx:a(f.at),cy:f.dotY,r:"3.5",fill:f.dot,className:"hb-chart-dot"}),(0,Be.jsx)("text",{x:a(f.at)+8,y:f.y+4,className:"hb-chart-end",style:{fill:f.ink},children:f.text})]},f.series)),r!==null&&(0,Be.jsxs)("g",{children:[(0,Be.jsx)(Xm,{layout:t,at:r}),e.series.map((f,x)=>{let v=f.data[r]??null;return v===null?null:(0,Be.jsx)("circle",{cx:a(r),cy:o(v),r:"4",fill:pp(e,x,v),className:"hb-chart-dot"},x)})]})]})}function qm({spec:e,layout:t}){let{left:n,right:r,yAt:a}=t;return(0,Be.jsx)("g",{children:t.ticks.map(o=>(0,Be.jsxs)("g",{children:[(0,Be.jsx)("line",{x1:n,x2:r,y1:a(o),y2:a(o),className:"hb-chart-rule"}),(0,Be.jsx)("text",{x:n-Ke,y:a(o)+4,textAnchor:"end",className:"hb-chart-tick",children:A(o,e.unit)})]},o))})}function OM(e,{xAt:t,yAt:n}){return e.flatMap((r,a)=>r===null?[]:[[t(a),n(r)]])}function zM(e,{xAt:t,yAt:n}){return e.map((r,a)=>r===null?null:[t(a),n(r)])}function _M({spec:e,layout:t,gid:n,start:r}){let{left:a,right:o,top:i,base:l,yAt:s}=t,u=s(r),c=Math.min(1,Math.max(0,(u-i)/(l-i||1))),p=`Start ${A(r,e.series[0].unit??e.unit)}`,d=eS(OM(e.series[0].data,t),a,a+2+tn(p),u,l);return(0,Be.jsxs)("g",{children:[(0,Be.jsx)("defs",{children:(0,Be.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Be.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-good)"}}),(0,Be.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Be.jsx)("line",{x1:a,x2:o,y1:u,y2:u,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Be.jsx)("text",{x:a+2,y:d,className:"hb-chart-axis hb-chart-halo",children:p})]})}function Xm({layout:e,at:t}){let n=e.xAt(t);return(0,Be.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var me=w(T(),1),DM=2,Di=(e,t)=>e===null||e===t?1:.55;function fS({x:e,width:t,zero:n}){let r=Math.min(4,t);return(0,me.jsx)("rect",{x:e+(t-r)/2,y:n-4,width:r,height:8,rx:"1",className:"hb-chart-gap"})}function gp({layout:e}){let t=e.yAt(0);return(0,me.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function bS({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=e.series.length,l=a(0);return(0,me.jsxs)("g",{children:[e.series.map((s,u)=>s.data.map((c,p)=>{let d=r(p)-o*i/2+u*o,h=i>1?o-DM:o;if(c===null)return(0,me.jsx)("g",{opacity:Di(n,p),children:(0,me.jsx)(fS,{x:d,width:h,zero:l})},`${u}-${p}`);let f=a(c);return(0,me.jsxs)("g",{opacity:Di(n,p),children:[(0,me.jsx)("path",{d:Eu(d,h,l,f),fill:oe(u),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:d+h/2,y:c<0?f+14:f-6,textAnchor:"middle",className:"hb-chart-value",children:A(c,s.unit??e.unit)})]},`${u}-${p}`)})),(0,me.jsx)(gp,{layout:t})]})}function mS({bands:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t;return(0,me.jsxs)("g",{children:[e.map((i,l)=>i.map((s,u)=>s===null||s.from===s.to?null:(0,me.jsx)("rect",{x:r(u)-o/2,y:Math.min(a(s.from),a(s.to)),width:o,height:Math.max(Math.abs(a(s.from)-a(s.to))-2,1),rx:"3",fill:oe(l),opacity:Di(n,u)},`${l}-${u}`))),(0,me.jsx)(gp,{layout:t})]})}function gS({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=a(0);return(0,me.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,me.jsx)("g",{opacity:Di(n,s),children:(0,me.jsx)(fS,{x:r(s)-o/2,width:o,zero:i})},s):(0,me.jsx)("path",{d:Eu(r(s)-o/2,o,i,a(l)),fill:oe(0),opacity:Di(n,s),className:"hb-chart-bar"},s)),(0,me.jsx)(gp,{layout:t}),e.series.slice(1).map((l,s)=>{let u=t.yOf(l),c=l.data.map((h,f)=>h===null?null:[r(f),u(h)]),p=Io(c);if(!p.length)return null;let d=oe(s+1);return(0,me.jsxs)("g",{children:[p.filter(h=>h.pts.length>1).map((h,f)=>(0,me.jsx)("path",{d:Mi(h.pts,e.stepped),fill:"none",stroke:d,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},f)),p.flatMap(h=>h.pts).map(([h,f],x)=>(0,me.jsx)("circle",{cx:h,cy:f,r:"3.5",fill:d,className:"hb-chart-dot"},x))]},s)})]})}function xS({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,slot:o}=t,i=a(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,me.jsxs)("g",{children:[e.series[0].data.map((u,c)=>u===null?null:(0,me.jsxs)("g",{opacity:Di(n,c),children:[u!==0&&(0,me.jsx)("rect",{x:r(c)-l/2,y:Math.min(a(u),i),width:l,height:Math.max(Math.abs(i-a(u)),1),rx:"2",fill:oe(0),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:r(c),y:a(u)-6,textAnchor:"middle",className:"hb-chart-value",children:A(u,s)})]},c)),(0,me.jsx)(gp,{layout:t})]})}function yS({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o,left:i,right:l,base:s}=t;return(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((u,c)=>{if(!u||u.low===null&&u.high===null&&u.now===null)return null;let p=r(c),d=u.low,h=u.high;return(0,me.jsxs)("g",{opacity:Di(n,c),children:[d!==null&&h!==null&&(0,me.jsx)("rect",{x:p-o/2,y:a(h),width:o,height:Math.max(a(d)-a(h),1),rx:"3",fill:oe(0),className:"hb-chart-band"}),u.now!==null&&(0,me.jsx)("circle",{cx:p,cy:a(u.now),r:"4",fill:oe(0),className:"hb-chart-dot"})]},c)})]})}var Ka=w(T(),1);function vS({bands:e,layout:t}){return(0,Ka.jsxs)("g",{children:[(0,Ka.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,r)=>(0,Ka.jsx)(LM,{bands:n,layout:t,colour:oe(r)},r))]})}function LM({bands:e,layout:t,colour:n}){let r=e.map((a,o)=>a===null?null:[t.xAt(o),t.yAt(a.to)]);return(0,Ka.jsx)("g",{children:Io(r).filter(a=>a.pts.length>1).map((a,o)=>{let i=a.pts.map((u,c)=>t.yAt(e[a.from+c].from)),l=Mi(a.pts.map(([u],c)=>[u,i[c]]).reverse()).replace(/^M/,"L"),s=Mi(a.pts);return(0,Ka.jsxs)("g",{children:[(0,Ka.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,Ka.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var wr=w(I(),1);function wS(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),r=Math.max(0,...t),a=r-n||1;return{lo:n,hi:r,span:a,zeroAt:-n/a*100}}function kS(e,t,n){let r=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-r:n,width:r}}var Fe=w(T(),1);function SS({spec:e}){let[t,n]=(0,wr.useState)(null),[r,a]=(0,wr.useState)(null),[o,i]=(0,wr.useState)(null),l=(0,wr.useContext)(Rt),s=(0,wr.useRef)(null),u=(0,wr.useRef)(null),c=(0,wr.useRef)([]),{lo:p,span:d,zeroAt:h}=wS(e),f=e.series.length===1,x=p<0,v=(E,H)=>!f||!x?oe(E):H>=0?"var(--hb-good)":"var(--hb-warn)",b=E=>e.series[E].unit??e.unit,m=E=>kS(E,d,h);function g(E){let H=[];return e.series.forEach(($,C)=>{let q=$.data[E]??null;q!==null&&H.push({colour:v(C,q),name:Mt(e.series,C),value:A(q,b(C),{full:!0})})}),H}function y(E){a(E);let H=E===null?null:c.current[E];if(E===null||!H||!s.current)return n(null);let $=h;e.series.forEach(he=>{let xe=he.data[E]??null;if(xe===null)return;let{left:j,width:P}=m(xe);$=Math.max($,j+P)});let C=H.getBoundingClientRect(),q=s.current.getBoundingClientRect();n({x:C.left-q.left+C.width*$/100,y:C.top-q.top,title:String(e.x[E]),rows:g(E),key:String(e.x[E])})}function k(E){y(E),!l&&i({at:E,detail:{datum:String(e.x[E]),x:String(e.x[E]),chartTitle:e.title,kind:xr.hbar,rows:g(E),source:e.source}})}let S=()=>{i(null),u.current?.focus()},N=E=>{(E!==null||!o)&&y(E)},B=E=>r===null||r===E?1:.55,O=E=>({onPointerEnter:()=>N(E),onPointerDown:()=>N(E),onClick:()=>k(E)});return(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Fe.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Fe.jsx)(_i,{series:e.series}),(0,Fe.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,Fe.jsx)("div",{ref:u,className:`hb-hbar-grid${f?"":" hb-hbar-many"}`,role:"img","aria-label":Wl(e),style:e.height?{minHeight:e.height}:void 0,...gr(e.x.length,r,N,!0,()=>r!==null&&k(r)),onPointerLeave:()=>N(null),children:e.x.map((E,H)=>(0,Fe.jsxs)(wr.Fragment,{children:[(0,Fe.jsx)("div",{className:"hb-hbar-label",...O(H),children:E}),(0,Fe.jsx)("div",{className:"hb-hbar-tracks",ref:$=>{c.current[H]=$},...O(H),children:e.series.map(($,C)=>{let q=$.data[H]??null,he=q===null?null:m(q);return(0,Fe.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,Fe.jsx)("div",{className:"hb-hbar-zero",style:{left:`${h}%`}}),q!==null&&he&&(0,Fe.jsx)("div",{className:"hb-hbar-bar",style:{left:`${he.left}%`,width:`${he.width}%`,background:v(C,q),opacity:B(H)}})]},C)})}),(0,Fe.jsx)("div",{className:"hb-hbar-values",...O(H),children:e.series.map(($,C)=>{let q=$.data[H]??null,he=f&&x&&q!==null?q>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,Fe.jsx)("span",{className:`hb-hbar-value${he}`,children:q===null?"\u2013":A(q,b(C))},C)})})]},H))}),(0,Fe.jsx)(vr,{tip:t})]}),e.xLabel&&(0,Fe.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,Fe.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Fe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Fe.jsx)(yr,{detail:o.detail,onClose:S})]})}var rn=(e,t,n)=>Math.min(n,Math.max(t,e)),Ou=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),qo=e=>e.series[0]?.unit??e.unit;function zu(e,t,n=11){if(tn(e,n)<=t)return e;let r=Math.max(1,Math.floor(t/(n*.6))-1);return r>=e.length?e:`${e.slice(0,r).trimEnd()}\u2026`}function $M(e,t){let n=A(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var xa=(e,t=11)=>e.reduce((n,r)=>Math.max(n,tn(r,t)),0);function HM(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function NS(e,t){let n=e.series[0]?.data[0]??null,r=typeof n=="number"&&isFinite(n)?n:null,a=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>a?e.max:Math.max(a+1,r??0,o??0),l=b=>rn((b-a)/(i-a||1),0,1),s=rn(Math.round(Math.min(t/2,150)*.2),12,26),u=Math.max(40,Math.min(t/2-s/2-4,150)),c=t/2,p=Math.round(u+s/2+6),d=(b,m=u)=>{let g=Math.PI*(1-b);return[c+m*Math.cos(g),p-m*Math.sin(g)]},h=(b,m)=>{let[g,y]=d(b),[k,S]=d(m);return`M ${g.toFixed(2)} ${y.toFixed(2)} A ${u} ${u} 0 0 1 ${k.toFixed(2)} ${S.toFixed(2)}`},f=(e.bands??[]).map(l),x=f.map((b,m)=>({from:m===0?0:f[m-1],to:b,tone:HM(m,f.length)})).filter(b=>b.to>b.from),v=p+s/2+16;return{W:t,H:v+6,cx:c,cy:p,R:u,sw:s,min:a,max:i,value:r,target:o,t:l,pt:d,arc:h,bands:x,bigSize:Math.round(rn(u*.34,20,36)),minLabel:{x:d(0)[0]-s/2,y:v,text:A(a,e.unit),anchor:"start"},maxLabel:{x:d(1)[0]+s/2,y:v,text:A(i,e.unit),anchor:"end"}}}function TS(e,t){let n=e.x.map(String),r=Math.max(n.length,1),a=e.series.slice(0,3),o=rn(Math.round(e.height??t*.72),280,440),i=Math.min(120,xa(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,u=o/2,c=(x,v)=>{let b=Math.PI*2*x/r-Math.PI/2;return[s+Math.cos(b)*v,u+Math.sin(b)*v]},p=Math.max(1,...a.flatMap(x=>Ou(x.data))),d=tr(0,p,4).at(-1),h=n.map((x,v)=>{let[b,m]=c(v,l),g=Math.PI*2*v/r-Math.PI/2,y=Math.cos(g),k=Math.sin(g),S=Math.abs(y)<.25?"middle":y>0?"start":"end",[N,B]=c(v,l+10);return{i:v,label:x,x:b,y:m,lx:N,ly:k<-.5?B-4:k>.5?B+12:B+4,anchor:S}}),f=a.map(x=>({points:n.map((v,b)=>{let m=x.data[b];return c(b,l*rn(typeof m=="number"?m/d:0,0,1))})}));return{W:t,H:o,cx:s,cy:u,R:l,n:r,top:u-l,niceMax:d,axes:h,polys:f,at:c,rings:[.25,.5,.75,1].map(x=>({f:x,label:A(d*x,qo(e))}))}}function AS(e,t){let n=e.series[0]?.data??[],r=e.x.map((k,S)=>({src:S,label:String(k),v:n[S]})).filter(k=>typeof k.v=="number"&&k.v>0).sort((k,S)=>S.v-k.v),a=r.reduce((k,S)=>k+S.v,0),o=tr(0,r[0]?.v??1,4),i=o[o.length-1],l=qo(e),s=Math.round(xa(o.map(k=>A(k,l))))+Ke+6,u=t-44,c=22,p=rn(Math.round(e.height??280),200,480),d=p-36,h=Math.max(r.length,1),f=(u-s)/h,x=k=>d-k/i*(d-c),v=k=>d-k*(d-c),b=xa(r.map(k=>k.label)),m=f>=Math.min(b,96)?1:Math.ceil(56/f),g=0,y=r.map((k,S)=>{g+=k.v;let N=a>0?g/a:0;return{src:k.src,label:k.label,text:zu(k.label,Math.max(f-2,36)),shown:S%m===0,v:k.v,cum:N,share:a>0?k.v/a:0,x:s+f*(S+.5),w:rn(f*.62,8,64),barTop:x(k.v),cumY:v(N),valueLabel:A(k.v,l)}});return{W:t,H:p,left:s,right:u,top:c,base:d,slot:f,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:v,items:y}}function CS(e,t){let n=e.series[0]?.data??[],r=Ou(n),a=r.length?r.reduce((E,H)=>E+H,0)/r.length:0,o=r.slice(1).map((E,H)=>Math.abs(E-r[H])),i=o.length?2.66*o.reduce((E,H)=>E+H,0)/o.length:0,l=a+i,s=a-i,u=qo(e),c=tr(Math.min(s,...r),Math.max(l,...r),4),p=c[0],d=c[c.length-1],h=[`UCL ${A(l,u)}`,`mean ${A(a,u)}`,`LCL ${A(s,u)}`],f=Math.round(xa(c.map(E=>A(E,u))))+Ke+6,x=t-Math.round(xa(h))-14,v=14,b=rn(Math.round(e.height??260),180,480),m=b-32,g=e.x.length,y=E=>m-(E-p)/(d-p||1)*(m-v),k=E=>g<=1?(f+x)/2:f+E/(g-1)*(x-f),S=n.flatMap((E,H)=>typeof E=="number"&&isFinite(E)?[{i:H,v:E,x:k(H),y:y(E),out:i>0&&E>l?"above":i>0&&E<s?"below":null}]:[]),[N,B,O]=cp([y(l),y(a),y(s)],13);return{W:t,H:b,left:f,right:x,top:v,base:m,mean:a,ucl:l,lcl:s,meanY:y(a),uclY:y(l),lclY:y(s),limitLabels:[{text:h[0],y:N},{text:h[1],y:B},{text:h[2],y:O}],ticks:c,yAt:y,xAt:k,points:S,outside:S.filter(E=>E.out).length,xLabels:up(g,g>1?(x-f)/(g-1):0,56)}}function ES(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.x.length>0&&e.x.every(Cm),o=e.x.map((C,q)=>({i:q,x:a?Number(C):q,y:n[q],s:r[q]})).filter(C=>typeof C.y=="number"&&isFinite(C.y)),i=qo(e),l=tr(Math.min(...o.map(C=>C.y),0),Math.max(...o.map(C=>C.y),1),4),s=Math.round(xa(l.map(C=>A(C,i))))+Ke+8,u=t-10,c=20,p=rn(Math.round(e.height??t*.55),260,440),d=p-34,h=rn(t*.05,14,28),f=5,x=Math.max(1,...o.map(C=>typeof C.s=="number"?C.s:0)),v=Math.min(...o.map(C=>C.x)),b=Math.max(...o.map(C=>C.x)),m=Math.min(...o.map(C=>C.y)),g=Math.max(...o.map(C=>C.y)),y=C=>b===v?(s+u)/2:s+h+(C-v)/(b-v)*(u-s-2*h),k=C=>g===m?(c+d)/2:d-h-(C-m)/(g-m)*(d-c-2*h),S=C=>typeof C=="number"&&C>0?f+Math.sqrt(C/x)*(h-f):6,N=new Set(o.slice().sort((C,q)=>(q.s??0)-(C.s??0)).slice(0,8).map(C=>C.i)),B=Em(e),O=o.map(C=>{let q=B[C.i];return{i:C.i,x:C.x,y:C.y,size:typeof C.s=="number"?C.s:null,cx:y(C.x),cy:k(C.y),r:S(C.s??null),name:q,showName:!!q&&(o.length<=12||N.has(C.i))}}),E=(C,q,he)=>{let xe=C.filter(j=>j>=q&&j<=he);return xe.length>=2?xe:[q,he]},H=a?E(tr(v,b,4),v,b).map(C=>({text:A(C),x:y(C)})):O.filter((C,q,he)=>q%Math.max(1,Math.ceil(64/((u-s)/Math.max(he.length,1))))===0).map(C=>({text:zu(String(e.x[C.i]),72),x:C.cx})),$=E(tr(m,g,4),m,g).map(C=>({v:C,y:k(C),text:A(C,i)}));return{W:t,H:p,left:s,right:u,top:c,base:d,rMax:h,numericX:a,dots:O,xTicks:H,yTicks:$}}function Vm(e,t){if(!e.length)return 0;let n=(e.length-1)*t,r=Math.floor(n),a=e[Math.min(r+1,e.length-1)];return e[r]+(a-e[r])*(n-r)}function MS(e,t){let n=e.series.map((v,b)=>({label:String(e.x[b]??v.name??`Group ${b+1}`),v:Ou(v.data).sort((m,g)=>m-g)})).filter(v=>v.v.length),r=n.flatMap(v=>v.v),a=qo(e),o=tr(Math.min(...r),Math.max(...r),4),i=o[0],l=o[o.length-1],s=Math.round(xa(o.map(v=>A(v,a))))+Ke+6,u=t-10,c=14,p=rn(Math.round(e.height??280),200,480),d=p-32,h=(u-s)/Math.max(n.length,1),f=v=>d-(v-i)/(l-i||1)*(d-c),x=n.map((v,b)=>({label:v.label,n:v.v.length,min:v.v[0],q1:Vm(v.v,.25),med:Vm(v.v,.5),q3:Vm(v.v,.75),max:v.v[v.v.length-1],x:s+h*(b+.5),w:rn(h*.5,14,72)}));return{W:t,H:p,left:s,right:u,top:c,base:d,ticks:o,yAt:f,groups:x}}function RS(e,t){let n=e.series[0]?.data??[],r=e.x.map((h,f)=>({src:f,label:String(h),v:n[f]})).filter(h=>typeof h.v=="number"&&h.v>=0),a=Math.max(1,...r.map(h=>h.v)),o=Math.round(rn(xa(r.map(h=>h.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),u=i+s/2,c=38,p=26,d=qo(e);return{W:t,H:r.length*c+8,labelW:o,convX:t-4,rowH:c,barH:p,rows:r.map((h,f)=>{let x=f>0?r[f-1].v:h.v,v=Math.max(4,h.v/a*s),b=A(h.v,d);return{src:h.src,label:h.label,text:zu(h.label,o),v:h.v,conv:f>0&&x>0?Math.round(h.v/x*100):null,ofFirst:r[0].v>0?h.v/r[0].v:null,y:4+f*c,x:u-v/2,w:v,valueText:b,inside:v>=tn(b,12)+14}})}}function BS(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.bands??[],o=Math.max(1,...Ou([...n,...r]),...a),i=tr(0,o,4),l=i[i.length-1],s=qo(e),u=e.x.map((g,y)=>{let k=n[y],S=r[y];return`${typeof k=="number"?A(k,s):"\u2013"}${typeof S=="number"?` / ${A(S,s)}`:""}`}),c=Math.round(rn(xa(e.x.map(String))+4,56,t*.3)),p=Math.round(xa(u,12))+8,d=c+12,h=Math.max(t-p-12,d+40),f=g=>d+rn(g,0,l)/l*(h-d),x=36,v=e.x.map((g,y)=>{let k=typeof n[y]=="number"&&isFinite(n[y])?n[y]:null,S=typeof r[y]=="number"&&isFinite(r[y])?r[y]:null;return{i:y,label:String(g),text:zu(String(g),c),y:4+y*x,x:d,barW:k===null?0:f(k)-d,value:k,target:S,targetX:S===null?null:f(S),valueText:u[y],hit:k!==null&&S!==null&&k>=S}}),b=a.map((g,y)=>({from:y===0?0:a[y-1],to:g})).filter(g=>g.to>g.from),m=4+v.length*x+10;return{W:t,H:m+10,x0:d,x1:h,labelW:c,valueW:p,rowH:x,rows:v,bands:b.map(g=>({from:f(g.from),to:f(g.to)})),ticks:i.map(g=>({text:A(g,s),x:f(g)})),axisY:m}}function Bu(e,t,n){if(e.length===1){n.push(t);return}let r=e.reduce((u,c)=>u+c,0)||1,a=0,o=1;for(let u=0;u<e.length-1;u++)if(a+=e[u],a>=r/2){o=u+1;break}let i=e.slice(0,o).reduce((u,c)=>u+c,0)/r,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(Bu(l,{...t,w:t.w*i},n),Bu(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(Bu(l,{...t,h:t.h*i},n),Bu(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function OS(e,t){let n=e.series[0]?.data??[],r=e.change??null,a=r!==null,o=e.x.map((f,x)=>({i:x,label:String(f),w:n[x]??null})).filter(f=>typeof f.w=="number"&&f.w>0).sort((f,x)=>x.w-f.w),i=rn(Math.round(e.height??t*.56),240,420),l=[];o.length&&Bu(o.map(f=>f.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((f,x)=>f+x.w,0)||1,u=o[0]?.w??1,c=Math.max(0,...Ou(r??[]).map(Math.abs)),p=e.changeUnit??"%",d=qo(e),h=o.map((f,x)=>{let v=r?r[f.i]??null:null,b=l[x],m=b.x+1,g=b.y+1,y=Math.max(b.w-2,1),k=Math.max(b.h-2,1),S=a?v===null||c===0?0:Math.min(1,Math.abs(v)/c):f.w/u,N=(he,xe)=>`color-mix(in srgb, var(${he}) ${Math.round(xe)}%, var(--hb-surface))`,B=a?v===null||v===0?"var(--hb-well)":N(v>0?"--hb-good":"--hb-bad",16+54*S):N("--hb-accent",14+34*S),O=v===null?"":$M(v,p),E=e.sizeBy==="move"?"":A(f.w,d),H=a?O:E,$=f.w/s,C=y>=46&&k>=24,q=[f.label,O,E?`size ${E}`:"",`${Math.round($*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:f.i,label:f.label,x:m,y:g,w:y,h:k,weight:f.w,change:v,changeText:O,weightText:E,share:$,fill:B,depth:S,showLabel:C,showSecond:C&&!!H&&k>=42&&y>=54,text:zu(f.label,y-14,12),second:H,tip:q}});return{W:t,H:i,heat:a,tiles:h,maxAbs:c}}var kr=w(I(),1);var Hn=w(T(),1);function Bt(e,t){let n=(0,kr.useRef)(null),r=(0,kr.useRef)(null),a=nn(n),[o,i]=(0,kr.useState)(null),[l,s]=(0,kr.useState)(null),u=(0,kr.useContext)(Rt),c=(0,kr.useRef)(null),p=(0,kr.useMemo)(()=>t(a),[e,a]),d=k=>{let S=r.current?.getBoundingClientRect();return!S||!S.width||!S.height?null:p.locate((k.clientX-S.left)/S.width*a,(k.clientY-S.top)/S.height*p.H)},h=(0,kr.useMemo)(()=>new Set(tp(e)),[e]),f=k=>{let S=p.tip(k);return S&&{...S,key:h.has(S.title)?S.title:void 0}},x=o===null?null:f(o),v=k=>{let S=f(k);return S&&{datum:S.title,x:S.key,chartTitle:e.title,kind:xr[e.type],rows:S.rows,note:p.note?.(k)??S.note,source:e.source}},b=k=>{let S=k===null?null:v(k);S&&!u&&s(S)},m=()=>{s(null),r.current?.focus()},g=k=>{(k!==null||!l)&&i(k)},y={ref:r,...gr(p.n,o,g,p.vertical??!1,()=>b(o)),onPointerDown:k=>{c.current={x:k.clientX,y:k.clientY},i(d(k))},onPointerMove:k=>{(k.buttons||k.pointerType==="mouse")&&i(d(k))},onPointerLeave:()=>g(null),onClick:k=>{let S=c.current;S&&Math.abs(k.clientX-S.x)+Math.abs(k.clientY-S.y)<8&&b(d(k))}};return{plot:n,width:a,hover:o,tip:x,drill:l,close:m,svgProps:y,m:p}}function Ot({spec:e,fallback:t,frame:n,height:r,label:a,children:o,legend:i,note:l}){return(0,Hn.jsxs)(Hn.Fragment,{children:[(0,Hn.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,Hn.jsx)("figcaption",{className:"hb-chart-head",children:(0,Hn.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,Hn.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,Hn.jsx)("svg",{...n.svgProps,width:"100%",height:r,viewBox:`0 0 ${n.width} ${r}`,className:"hb-chart-svg",role:"img","aria-label":a,children:o}),(0,Hn.jsx)(vr,{tip:n.tip})]}),i,l,e.caveat&&(0,Hn.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Hn.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,Hn.jsx)(yr,{detail:n.drill,onClose:n.close})]})}var Un=(e,t)=>e===null||e===t?1:.55;var Sr=w(T(),1);function zS({spec:e}){let t=Bt(e,o=>{let i=NS(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",u=f=>i.pt(i.t(f)),c=`${A(i.min,e.unit)} to ${A(i.max,e.unit)}`,p=i.value!==null&&i.target!==void 0?l?`${A(i.value-i.target,e.unit)} past the target`:`${A(i.target-i.value,e.unit)} short of the target`:void 0,d=[];if(i.value!==null){let[f,x]=u(i.value);d.push({x:f,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:A(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:A(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:c}],note:p})}if(i.target!==void 0){let[f,x]=u(i.target);d.push({x:f,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:A(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:A(i.value,e.unit)}]:[]],note:p})}let h=(f,x)=>{if(i.target!==void 0){let[v,b]=u(i.target);if(Math.hypot(v-f,b-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(f-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:d.length,locate:h,tip:f=>d[f]??null,tone:s}}),n=t.m,[r,a]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,Sr.jsx)(Ot,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:UM(e,n.value,n.min,n.max,n.target),children:(0,Sr.jsxs)("g",{"aria-hidden":"true",children:[(0,Sr.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,Sr.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,Sr.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),r&&a&&(0,Sr.jsx)("line",{className:"hb-gauge-target",x1:r[0],y1:r[1],x2:a[0],y2:a[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,Sr.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":A(n.value,e.unit)}),n.target!==void 0&&(0,Sr.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",A(n.target,e.unit)]}),(0,Sr.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,Sr.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function UM(e,t,n,r,a){let o=t===null?"no value":A(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${A(n,e.unit)} to ${A(r,e.unit)}${a!==void 0?`, target ${A(a,e.unit)}`:""}`}var In=w(T(),1);function _S({spec:e}){let t=Bt(e,r=>{let a=BS(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${A(l.value-l.target,o)} past the target`:`${A(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":A(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:A(l.target,o)}]:[]]}}}}),n=t.m;return(0,In.jsx)(Ot,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,In.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((r,a)=>(0,In.jsxs)("g",{children:[(0,In.jsx)("line",{x1:r.x,x2:r.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,In.jsx)("text",{x:r.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:r.text})]},a)),n.rows.map((r,a)=>(0,In.jsxs)("g",{opacity:Un(t.hover,a),children:[(0,In.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:r.y+18,children:r.text}),(0,In.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:r.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,In.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:r.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),r.value!==null&&(0,In.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:r.y+11,width:Math.max(r.barW,0),height:8,rx:2,fill:r.hit?"var(--hb-good)":"var(--hb-accent)"}),r.targetX!==null&&(0,In.jsx)("line",{className:"hb-bullet-target",x1:r.targetX,x2:r.targetX,y1:r.y+3,y2:r.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,In.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:r.y+19,textAnchor:"end",children:r.valueText})]},a))]})})}var ya=w(T(),1);function DS({spec:e}){let t=Bt(e,r=>{let a=RS(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:A(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,ya.jsx)(Ot,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,ya.jsx)("g",{"aria-hidden":"true",children:n.rows.map((r,a)=>(0,ya.jsxs)("g",{opacity:Un(t.hover,a),children:[(0,ya.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:r.y+n.barH/2+4,children:r.text}),(0,ya.jsx)("rect",{className:"hb-funnel-bar",x:r.x,y:r.y,width:r.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,ya.jsxs)("title",{children:[r.label,": ",r.valueText]})}),(0,ya.jsx)("text",{className:r.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:r.y+n.barH/2+4.5,x:r.inside?r.x+r.w/2:r.x+r.w+6,textAnchor:r.inside?"middle":"start",fill:r.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:r.valueText}),(0,ya.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:r.y+n.barH/2+4,textAnchor:"end",children:r.conv===null?"":`${r.conv}%`})]},a))})})}var kn=w(T(),1);function LS({spec:e}){let t=Bt(e,a=>{let o=AS(e,a),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:A(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,r=n.items.map(a=>`${a.x},${a.cumY}`).join(" ");return(0,kn.jsx)(Ot,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(a=>`${a.label} ${a.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(a=>a.cum>=.8)+1:0} make 80%`,children:(0,kn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,kn.jsxs)("g",{children:[(0,kn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,kn.jsx)("text",{x:n.left-Ke,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:A(a,e.unit)})]},a)),n.cumTicks.map(a=>(0,kn.jsx)("text",{x:n.right+Ke,y:n.cumAt(a)+4,className:"hb-chart-tick",children:`${Math.round(a*100)}%`},a)),n.items.map((a,o)=>(0,kn.jsxs)("g",{opacity:Un(t.hover,o),children:[(0,kn.jsx)("rect",{className:"hb-pareto-bar",x:a.x-a.w/2,y:a.barTop,width:a.w,height:Math.max(n.base-a.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,kn.jsx)("title",{children:`${a.label}: ${a.valueLabel} \xB7 ${Math.round(a.cum*100)}% cumulative`})}),(0,kn.jsx)("text",{className:"hb-chart-value",x:a.x,y:a.barTop-5,textAnchor:"middle",children:a.valueLabel}),a.shown&&(0,kn.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+17,textAnchor:"middle",children:a.text})]},o)),(0,kn.jsx)("polyline",{className:"hb-pareto-cum",points:r,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((a,o)=>(0,kn.jsx)("circle",{className:"hb-pareto-dot",cx:a.x,cy:a.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var jn=w(T(),1),_u=e=>e===0?"var(--hb-accent)":oe(e);function $S({spec:e}){let t=e.series.slice(0,3),n=Bt(e,a=>{let o=TS(e,a);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,u=1/0;return o.axes.forEach((c,p)=>{let d=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(c.y-o.cy,c.x-o.cx));d>Math.PI&&(d=2*Math.PI-d),d<u&&([s,u]=[p,d])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(p=>typeof p.data[i]=="number"?p.data[i]:0),0),[u,c]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:u,y:c,title:l.label,rows:t.map((p,d)=>({colour:_u(d),name:Mt(t,d),value:typeof p.data[i]=="number"?A(p.data[i],p.unit??e.unit):"\u2013"}))}}}}),r=n.m;return(0,jn.jsx)(Ot,{spec:e,fallback:"Radar",frame:n,height:r.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,jn.jsx)("div",{className:"hb-legend",children:t.map((a,o)=>(0,jn.jsxs)("span",{className:"hb-legend-item",children:[(0,jn.jsx)("i",{className:"hb-legend-dot",style:{background:_u(o)}}),Mt(t,o)]},o))}):void 0,children:(0,jn.jsxs)("g",{"aria-hidden":"true",children:[r.rings.map(a=>(0,jn.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:r.axes.map((o,i)=>r.at(i,r.R*a.f).join(",")).join(" ")},a.f)),r.axes.map(a=>(0,jn.jsx)("line",{x1:r.cx,y1:r.cy,x2:a.x,y2:a.y,className:"hb-chart-rule",strokeWidth:1},a.i)),r.rings.map(a=>(0,jn.jsx)("text",{x:r.cx+4,y:r.cy-r.R*a.f-3,className:"hb-chart-tick hb-chart-halo",children:a.label},a.f)),r.polys.map((a,o)=>(0,jn.jsxs)("g",{children:[(0,jn.jsx)("polygon",{className:"hb-radar-area",points:a.points.map(i=>i.join(",")).join(" "),fill:_u(o),fillOpacity:.18,stroke:_u(o),strokeWidth:2,strokeLinejoin:"round"}),a.points.map((i,l)=>(0,jn.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:_u(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),r.axes.map(a=>(0,jn.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:a.lx,y:a.ly,textAnchor:a.anchor,style:n.hover===a.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:a.label},a.i))]})})}var zt=w(T(),1);function HS({spec:e}){let t=Bt(e,o=>{let i=CS(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,u)=>{if(u<i.top-10||u>i.H)return null;let c=-1,p=1/0;return i.points.forEach((d,h)=>{let f=Math.abs(d.x-s);f<p&&([c,p]=[h,f])}),c<0?null:c},tip:s=>{let u=i.points[s];return u?{x:u.x,y:u.y,title:String(e.x[u.i]),rows:[{colour:u.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:A(u.v,l)}],note:u.out?`${u.out==="above"?"above the upper":"below the lower"} limit (${A(u.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${A(i.mean,l)})`}:null}}}),n=t.m,r=e.x.length-1,a=o=>o===0&&r>0?"start":o===r&&r>0?"end":"middle";return(0,zt.jsx)(Ot,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${A(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,zt.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",A(n.mean,e.unit)," \xB7 UCL ",A(n.ucl,e.unit)," \xB7 LCL ",A(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,zt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,zt.jsxs)("g",{children:[(0,zt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,zt.jsx)("text",{x:n.left-Ke,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:A(o,e.unit)})]},o)),(0,zt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,zt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,zt.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,zt.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,zt.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,zt.jsxs)("g",{opacity:Un(t.hover,i),children:[(0,zt.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,zt.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,zt.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,zt.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:a(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var Sn=w(T(),1);function US({spec:e}){let t=Bt(e,i=>{let l=ES(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(u,c)=>{let p=-1,d=1/0,h=1/0;return l.dots.forEach((f,x)=>{let v=Math.hypot(f.cx-u,f.cy-c)-f.r;v<=0?f.r<=d&&([p,d,h]=[x,f.r,-1/0]):v<=10&&h!==-1/0&&v<h&&([p,h]=[x,v])}),p<0?null:p},tip:u=>{let c=l.dots[u];return c?{x:c.cx,y:c.cy-c.r,title:c.name??`Point ${c.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:A(c.x)}]:[],{colour:"var(--hb-accent)",name:Mt(e.series,0),value:A(c.y,s)},...c.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?Mt(e.series,1):"Size",value:A(c.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,r=e.series[0]?.unit??e.unit,a=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,Sn.jsx)(Ot,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${Mt(e.series,1)}`:""}`,note:e.series[1]?(0,Sn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",Mt(e.series,1)]}):void 0,children:(0,Sn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,Sn.jsxs)("g",{children:[(0,Sn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,Sn.jsx)("text",{x:n.left-Ke,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,Sn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,Sn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,Sn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,Sn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),a.map(i=>{let l=n.dots[i];return(0,Sn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:Un(t.hover,i),children:(0,Sn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${A(l.y,r)}${l.size!==null?` \xB7 size ${A(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+tn(i.name)<=n.W;return(0,Sn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var Kt=w(T(),1);function IS({spec:e}){let t=Bt(e,a=>{let o=MS(e,a),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,u)=>u<o.top-8||u>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let u=o.groups[s];return u?{x:u.x,y:o.yAt(u.max),title:u.label,note:`${u.n} value${u.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:A(u.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:A(u.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:A(u.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:A(u.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:A(u.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let r=n.groups.map(a=>a.med).sort((a,o)=>a-o);return(0,Kt.jsx)(Ot,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(a=>`${a.label} median ${A(a.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,Kt.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",A((r[Math.floor((r.length-1)/2)]+r[Math.ceil((r.length-1)/2)])/2,e.unit),")"]}):(0,Kt.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,Kt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,Kt.jsxs)("g",{children:[(0,Kt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,Kt.jsx)("text",{x:n.left-Ke,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:A(a,e.unit)})]},a)),n.groups.map((a,o)=>(0,Kt.jsxs)("g",{opacity:Un(t.hover,o),children:[(0,Kt.jsx)("line",{className:"hb-box-whisker",x1:a.x,x2:a.x,y1:n.yAt(a.min),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Kt.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.max),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Kt.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.min),y2:n.yAt(a.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Kt.jsx)("rect",{className:"hb-box-box",x:a.x-a.w/2,y:n.yAt(a.q3),width:a.w,height:Math.max(2,n.yAt(a.q1)-n.yAt(a.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,Kt.jsx)("line",{className:"hb-box-median",x1:a.x-a.w/2,x2:a.x+a.w/2,y1:n.yAt(a.med),y2:n.yAt(a.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,Kt.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:a.x+a.w/2+5,y:n.yAt(a.med)+4,children:A(a.med,e.unit)}),(0,Kt.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+19,textAnchor:"middle",children:a.label})]},o))]})})}var Nn=w(T(),1);function jS({spec:e}){let t=Bt(e,r=>{let a=OS(e,r);return{...a,n:a.tiles.length,locate:(o,i)=>{let l=a.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=a.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...a.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,Nn.jsx)(Ot,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,Nn.jsxs)("div",{className:"hb-legend",children:[(0,Nn.jsxs)("span",{className:"hb-legend-item",children:[(0,Nn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,Nn.jsxs)("span",{className:"hb-legend-item",children:[(0,Nn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,Nn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,Nn.jsx)("g",{children:n.tiles.map((r,a)=>(0,Nn.jsxs)("g",{opacity:Un(t.hover,a),children:[(0,Nn.jsx)("rect",{className:"hb-treemap-tile",x:r.x,y:r.y,width:r.w,height:r.h,rx:3,fill:r.fill,stroke:t.hover===a?"var(--hb-ink)":"none",strokeWidth:2,children:(0,Nn.jsx)("title",{children:r.tip})}),r.showLabel&&(0,Nn.jsx)("text",{className:"hb-treemap-label",x:r.x+7,y:r.y+17,children:r.text}),r.showSecond&&(0,Nn.jsx)("text",{className:"hb-treemap-value",x:r.x+7,y:r.y+33,children:r.second})]},r.i))})}):null}var Ko=w(I(),1);var Oe=w(T(),1),Du=168,Vo=Du/2,Xo=80,GS=52;function Lu(e,t){let n=e*2*Math.PI;return[+(Vo+t*Math.sin(n)).toFixed(2),+(Vo-t*Math.cos(n)).toFixed(2)]}function IM(e,t,n){let r=Math.min(t,e+.9999),a=r-e>.5?1:0,[o,i]=Lu(e,Xo),[l,s]=Lu(r,Xo);if(n===0)return`M${Vo},${Vo} L${o},${i} A${Xo},${Xo} 0 ${a} 1 ${l},${s} Z`;let[u,c]=Lu(r,n),[p,d]=Lu(e,n);return`M${o},${i} A${Xo},${Xo} 0 ${a} 1 ${l},${s} L${u},${c} A${n},${n} 0 ${a} 0 ${p},${d} Z`}function jM(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function Km(e,t){return e==="Other"?"var(--hb-muted)":oe(t)}function YS({spec:e}){let[t,n]=(0,Ko.useState)(null),[r,a]=(0,Ko.useState)(null),[o,i]=(0,Ko.useState)(null),l=(0,Ko.useContext)(Rt),s=(0,Ko.useRef)(null),u=e.height??Du,c=u/Du,p=e.series[0].data,d=p.reduce(($,C)=>$+C,0),h=e.series[0].unit??e.unit,f=e.type==="donut",x=f?GS:0,v=[],b=0;for(let $ of p)v.push({start:b,end:b+$/d}),b+=$/d;let m=h==="%",g=p.indexOf(Math.max(...p)),y=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:m?{value:rp(p[g]/d),label:String(e.x[g])}:{value:A(d,h),label:"Total"};function k($){let C=String(e.x[$]);return[{colour:Km(C,$),name:Mt(e.series,0),value:A(p[$],h,{full:!0})}]}function S($){n($);let C=s.current,q=C?.parentElement;if($===null||!C||!q)return a(null);let[he,xe]=Lu((v[$].start+v[$].end)/2,f?(Xo+GS)/2:Xo*.6),j=C.getBoundingClientRect(),P=q.getBoundingClientRect();a({x:j.left-P.left+he*c,y:j.top-P.top+xe*c,title:String(e.x[$]),rows:k($),note:m?void 0:Mm(p,p[$]),key:String(e.x[$])})}function N($){S($),!l&&i({at:$,detail:{datum:String(e.x[$]),x:String(e.x[$]),chartTitle:e.title,kind:xr[e.type],rows:k($),note:m?void 0:Mm(p,p[$]),source:e.source}})}let B=()=>{i(null),s.current?.focus()},O=$=>{($!==null||!o)&&S($)},E=$=>t!==null?t===$?1:.5:e.highlight!==void 0?e.highlight===$?1:.55:1,H=$=>C=>C.pointerType==="mouse"&&O($);return(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,Oe.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Oe.jsxs)("div",{className:"hb-chart-figure",children:[(0,Oe.jsx)("span",{className:"hb-chart-big",children:y.value}),(0,Oe.jsx)("span",{className:"hb-chart-at",children:y.label})]}),(0,Oe.jsxs)("div",{className:"hb-pie-body",children:[(0,Oe.jsxs)("svg",{ref:s,width:u,height:u,viewBox:`0 0 ${Du} ${Du}`,className:"hb-pie-svg",role:"img","aria-label":Wl(e),...gr(p.length,t,O,!1,()=>t!==null&&N(t)),children:[v.map(($,C)=>(0,Oe.jsx)("path",{d:IM($.start,$.end,x),fill:Km(String(e.x[C]),C),opacity:E(C),className:"hb-slice",onClick:()=>N(C),onPointerEnter:H(C),onPointerLeave:H(null)},C)),f&&(0,Oe.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,Oe.jsx)("text",{x:Vo,y:Vo-2,className:"hb-pie-total",children:y.value}),(0,Oe.jsx)("text",{x:Vo,y:Vo+15,className:"hb-chart-axis",children:jM(y.label)})]})]}),(0,Oe.jsx)("table",{className:"hb-pie-legend",children:(0,Oe.jsx)("tbody",{children:p.map(($,C)=>(0,Oe.jsxs)("tr",{onClick:()=>N(C),onPointerEnter:H(C),onPointerLeave:H(null),style:{opacity:E(C)},children:[(0,Oe.jsx)("td",{className:"hb-pie-swatch",children:(0,Oe.jsx)("i",{style:{background:Km(String(e.x[C]),C)}})}),(0,Oe.jsx)("td",{className:"hb-pie-name",children:e.x[C]}),!m&&(0,Oe.jsx)("td",{className:"hb-pie-value",children:A($,h)}),(0,Oe.jsx)("td",{className:"hb-pie-share",children:rp($/d)})]},C))})}),(0,Oe.jsx)(vr,{tip:r})]}),e.caveat&&(0,Oe.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Oe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Oe.jsx)(yr,{detail:o.detail,onClose:B})]})}var nr=w(I(),1);var Ze=w(T(),1),GM=28;function XS({spec:e}){let t=(0,nr.useRef)(null),n=(0,nr.useRef)(null),r=nn(t),[a,o]=(0,nr.useState)(null),[i,l]=(0,nr.useState)(null),s=(0,nr.useContext)(Rt),u=(0,nr.useRef)(null),c=(0,nr.useMemo)(()=>ap(e,null),[e]),p=(0,nr.useMemo)(()=>tS(e,r,c),[e,r,c]),d=(0,nr.useMemo)(()=>a===null||!p.dots[a]?null:{...Um(e,a,p),key:qS(p.dots[a])},[e,a,p]);function h(g){let y=f(g);y!==void 0&&o(y)}function f(g){let y=n.current?.getBoundingClientRect();if(!y||!y.width)return;let k=(g.clientX-y.left)/y.width*p.W,S=(g.clientY-y.top)/y.height*p.H,N=-1,B=GM;return p.dots.forEach((O,E)=>{let H=Math.hypot(O.cx-k,O.cy-S);H<=B&&([N,B]=[E,H])}),N<0?null:N}function x(g){let y=Um(e,g,p);return{datum:y.title,x:qS(p.dots[g]),chartTitle:e.title,kind:xr.scatter,rows:y.rows,note:`Point ${g+1} of ${p.dots.length}`,source:e.source}}let v=g=>g!==null&&!s&&l({at:g,detail:x(g)}),b=()=>{l(null),n.current?.focus()},m=g=>{(g!==null||!i)&&o(g)};return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ze.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ze.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,Ze.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ze.jsxs)("svg",{ref:n,width:"100%",height:p.H,viewBox:`0 0 ${p.W} ${p.H}`,className:"hb-chart-svg",role:"img","aria-label":XM(e,p),...gr(p.dots.length,a,m,!1,()=>v(a)),onPointerDown:g=>{u.current={x:g.clientX,y:g.clientY},h(g)},onPointerMove:g=>(g.buttons||g.pointerType==="mouse")&&h(g),onPointerLeave:()=>m(null),onClick:g=>{let y=u.current;if(y&&Math.abs(g.clientX-y.x)+Math.abs(g.clientY-y.y)<8){let k=f(g)??null;k!==null&&(o(k),v(k))}},children:[(0,Ze.jsx)(YM,{spec:e,layout:p}),p.dots.map((g,y)=>(0,Ze.jsx)("circle",{cx:g.cx,cy:g.cy,r:"4",fill:oe(g.series),opacity:a===null||a===y?1:.55,className:"hb-chart-dot",children:(0,Ze.jsx)("title",{children:qM(e,g)})},`${g.series}-${y}`))]}),(0,Ze.jsx)(vr,{tip:d})]}),e.series.length>1&&(0,Ze.jsx)(_i,{series:e.series}),e.source&&(0,Ze.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ze.jsx)(yr,{detail:i.detail,onClose:b})]})}function YM({spec:e,layout:t}){return(0,Ze.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,Ze.jsxs)("g",{children:[(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ze.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:A(n,e.unit)})]},n)),(0,Ze.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,Ze.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:A(n)},n))]})}function qS(e){return e.series===0?e.point.label:void 0}function qM(e,t){let n=Tu(e.title),r=`${n.x??"x"} ${A(t.x)}, ${n.y??"y"} ${A(t.y)}`;return t.point.label?`${r}, ${t.point.label}`:r}function XM(e,t){let n=e.title??"Scatter",r=t.dots;if(!r.length)return`${n}: no points with two numbers`;let a=Tu(e.title),o=l=>{let s=Math.min(...l),u=Math.max(...l);return s===u?A(s):`${A(s)} to ${A(u)}`},i=`${r.length} point${r.length===1?"":"s"}`;return`${n}: ${a.x??"x"} ${o(r.map(l=>l.x))}, ${a.y??"y"} ${o(r.map(l=>l.y))}, ${i}`}var Yr=w(I(),1);var Ce=w(T(),1);function VS({spec:e}){let t=(0,Yr.useRef)(null),n=(0,Yr.useRef)(null),r=nn(t),[a,o]=(0,Yr.useState)(null),[i,l]=(0,Yr.useState)(null),s=(0,Yr.useContext)(Rt),u=(0,Yr.useRef)(null),c=(0,Yr.useMemo)(()=>nS(e,r),[e,r]),p=a===null||!c.bars[a]?null:{...Im(e,a,c),key:String(e.x[a])},d=e.series[0]?.unit??e.unit,h=c.bars.length-1,f=a??(c.bars[h]?h:null),x=f===null?null:c.bars[f];function v(S){let N=b(S);N!==void 0&&o(N)}function b(S){let N=n.current?.getBoundingClientRect();if(!N||!N.width)return;let B=(S.clientX-N.left)/N.width*c.W,O=-1,E=c.slot/2;return c.bars.forEach((H,$)=>{if(H===null)return;let C=Math.abs(c.xAt($)-B);C<=E&&([O,E]=[$,C])}),O<0?null:O}function m(S){let N=Im(e,S,c),B=c.bars[S]?.total?"Total":xr.waterfall;return{datum:N.title,x:String(e.x[S]),chartTitle:e.title,kind:B,rows:N.rows,note:N.note,source:e.source}}let g=S=>{S===null||s||!c.bars[S]||l({at:S,detail:m(S)})},y=()=>{l(null),n.current?.focus()},k=S=>{(S!==null||!i)&&o(S)};return(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ce.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ce.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Ce.jsxs)("div",{className:"hb-chart-figure",children:[(0,Ce.jsx)("span",{className:"hb-chart-big",children:A(x.to,d)}),(0,Ce.jsx)("span",{className:"hb-chart-at",children:e.x[f]})]}),(0,Ce.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ce.jsxs)("svg",{ref:n,width:"100%",height:c.H,viewBox:`0 0 ${c.W} ${c.H}`,className:"hb-chart-svg",role:"img","aria-label":ZM(e,c),...gr(c.bars.length,a,k,!1,()=>g(a)),onPointerDown:S=>{u.current={x:S.clientX,y:S.clientY},v(S)},onPointerMove:S=>(S.buttons||S.pointerType==="mouse")&&v(S),onPointerLeave:()=>k(null),onClick:S=>{let N=u.current;if(N&&Math.abs(S.clientX-N.x)+Math.abs(S.clientY-N.y)<8){let B=b(S)??null;B!==null&&(o(B),g(B))}},children:[(0,Ce.jsx)(KM,{spec:e,layout:c}),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.bars.map((S,N)=>{let B=N?c.bars[N-1]:null;if(!S||!B)return null;let O=c.yAt(B.to);return(0,Ce.jsx)("line",{x1:c.xAt(N-1)+c.bar/2,x2:c.xAt(N)-c.bar/2,y1:O,y2:O,className:"hb-waterfall-link"},N)})}),c.bars.map((S,N)=>S===null?null:(0,Ce.jsx)("path",{d:Eu(c.xAt(N)-c.bar/2,c.bar,c.yAt(S.from),c.yAt(S.to)),fill:VM(S),opacity:a===null||a===N?1:.55,className:"hb-chart-bar",children:(0,Ce.jsx)("title",{children:FM(S,String(e.x[N]),d)})},N)),c.valueLabels&&c.bars.map((S,N)=>S===null?null:(0,Ce.jsx)("text",{x:c.xAt(N),y:S.to>=S.from?c.yAt(S.to)-6:c.yAt(S.to)+14,textAnchor:"middle",className:"hb-chart-value",children:hp(S,d)},N)),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.labels.map((S,N)=>(0,Ce.jsx)("text",{x:c.xAt(N),y:c.H-7,textAnchor:"middle",className:"hb-chart-axis",children:S},N))})]}),(0,Ce.jsx)(vr,{tip:p})]}),e.source&&(0,Ce.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ce.jsx)(yr,{detail:i.detail,onClose:y})]})}function VM(e){return e.total?oe(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function KM({spec:e,layout:t}){return(0,Ce.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Ce.jsxs)("g",{children:[(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ce.jsx)("text",{x:t.left-Ke,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:A(n,e.unit)})]},n)),(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function FM(e,t,n){if(e.total)return`${t}, total ${A(e.to,n)}`;let r=e.to-e.from;return`${t}, ${r<0?"minus":"plus"} ${A(Math.abs(r),n)}, balance ${A(e.to,n)}`}function ZM(e,t){let n=t.bars.filter(o=>o!==null),r=e.title??"Waterfall";if(!n.length)return`${r}: no point with a value`;let a=e.series[0]?.unit??e.unit;return`${r}: ${n.length} of ${e.x.length} bars, balance ${A(n[n.length-1].to,a)}`}var X=w(T(),1),QM=60;function ns({spec:e,pointInfo:t}){return(0,X.jsx)(Ru.Provider,{value:t,children:(0,X.jsx)(WM,{spec:e})})}function WM({spec:e}){return e.type==="gauge"?(0,X.jsx)(zS,{spec:e}):e.type==="bullet"?(0,X.jsx)(_S,{spec:e}):e.type==="funnel"?(0,X.jsx)(DS,{spec:e}):e.type==="pareto"?(0,X.jsx)(LS,{spec:e}):e.type==="radar"?(0,X.jsx)($S,{spec:e}):e.type==="control"?(0,X.jsx)(HS,{spec:e}):e.type==="bubble"?(0,X.jsx)(US,{spec:e}):e.type==="box"?(0,X.jsx)(IS,{spec:e}):e.type==="treemap"?(0,X.jsx)(jS,{spec:e}):e.type==="pie"||e.type==="donut"?(0,X.jsx)(YS,{spec:e}):e.type==="scatter"?(0,X.jsx)(XS,{spec:e}):e.type==="waterfall"?(0,X.jsx)(VS,{spec:e}):Ci(e)==="hbar"?(0,X.jsx)(SS,{spec:e}):(0,X.jsx)(PM,{spec:e})}function PM({spec:e}){let t=(0,an.useRef)(null),n=(0,an.useRef)(null),r=nn(t),[a,o]=(0,an.useState)(null),[i,l]=(0,an.useState)(null),s=(0,an.useRef)(null),u=(0,an.useContext)(Rt),c=(0,an.useId)().replace(/[^a-zA-Z0-9]/g,""),p=e.x.length,d=e.type==="stacked"||e.type==="area",h=(0,an.useMemo)(()=>d?D2(e.series,p):null,[e,p,d]),f=(0,an.useMemo)(()=>ap(e,h),[e,h]),x=(0,an.useMemo)(()=>J2(e,r,f),[e,r,f]),v=(0,an.useMemo)(()=>a===null?null:{...Hm(e,a,x),key:String(e.x[a])},[e,a,x]);function b(O){let E=m(O);E!==null&&o(E)}function m(O){let E=n.current?.getBoundingClientRect();if(!E||!E.width)return null;let H=(O.clientX-E.left)/E.width*x.W,$=0;for(let C=1;C<p;C++)Math.abs(x.xAt(C)-H)<Math.abs(x.xAt($)-H)&&($=C);return $}function g(O){let E=Hm(e,O,x);return{datum:E.title,x:String(e.x[O]),chartTitle:e.title,kind:xr[e.type],rows:E.rows,note:E.note,source:e.source}}let y=O=>O!==null&&!u&&l({at:O,detail:g(O)}),k=()=>{l(null),n.current?.focus()},S=O=>{(O!==null||!i)&&o(O)},N=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,B=e.type==="line"&&p>=QM;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figure",{className:`hb-card hb-chart${B?" hb-chart-wide":""}`,children:[(0,X.jsx)(e8,{spec:e,hover:a}),(0,X.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,X.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":Wl(e),...gr(p,a,S,!1,()=>y(a)),onPointerDown:O=>{s.current={x:O.clientX,y:O.clientY},b(O)},onPointerMove:O=>(O.buttons||O.pointerType==="mouse")&&b(O),onPointerLeave:()=>S(null),onClick:O=>{let E=s.current;if(E&&Math.abs(O.clientX-E.x)+Math.abs(O.clientY-E.y)<8){let H=m(O);H!==null&&(o(H),y(H))}},children:[(0,X.jsx)(t8,{spec:e,layout:x}),(0,X.jsx)(n8,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,X.jsx)(qm,{spec:e,layout:x}),e.type==="line"&&(0,X.jsx)(hS,{spec:e,layout:x,gid:c,hover:a}),e.type==="bar"&&(0,X.jsx)(bS,{spec:e,layout:x,hover:a}),e.type==="stacked"&&h&&(0,X.jsx)(mS,{bands:h,layout:x,hover:a}),e.type==="area"&&h&&(0,X.jsx)(vS,{bands:h,layout:x}),e.type==="combo"&&(0,X.jsx)(gS,{spec:e,layout:x,hover:a}),e.type==="histogram"&&(0,X.jsx)(xS,{spec:e,layout:x,hover:a}),e.type==="range"&&(0,X.jsx)(yS,{spec:e,layout:x,hover:a}),(e.type==="area"||e.type==="combo")&&a!==null&&(0,X.jsx)(Xm,{layout:x,at:a})]}),(0,X.jsx)(vr,{tip:v})]}),N&&(0,X.jsx)(_i,{series:e.series}),d&&e.series.length>1&&(0,X.jsx)(_i,{series:e.series,at:a??KS(e),unit:e.unit}),e.caveat&&(0,X.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,X.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,X.jsx)(yr,{detail:i.detail,onClose:k})]})}function KS(e){let{last:t}=Ri(e.series[0].data);return t<0?e.x.length-1:t}function JM(e){return e.type!=="histogram"?KS(e):Math.max(Rm(e.series[0].data).tallest,0)}function e8({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",r=e.type==="line"?Am(e.series[0].data):null,a=t??JM(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[a]??null:null,u=l?Rm(o.data):null,c=l?o.data[a]??null:s?s.now??Cu(s.low,s.high,i):n?L2(e.series,a):o.data[a]??null,p=n?[]:e.series.slice(1),d=e.figure!==!1,h=[t!==null||l||s?String(e.x[a]):"",u?`${u.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?Cu(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,X.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),r!==null&&d&&(0,X.jsxs)("span",{className:`hb-chip ${r>=0?"hb-chip-good":"hb-chip-warn"}`,children:[r>=0?"\u25B2":"\u25BC"," ",Math.abs(r).toFixed(1),"%"]})]}),d&&(0,X.jsxs)("div",{className:"hb-chart-figure",children:[(0,X.jsx)("span",{className:"hb-chart-big",children:c===null?"\u2013":typeof c=="string"?c:A(c,i)}),(0,X.jsxs)("span",{className:"hb-chart-at",children:[h,p.map((f,x)=>{let v=f.data[a]??null;return v===null?null:(0,X.jsxs)("span",{className:"hb-chart-other",children:[f.name?`${f.name} `:"",A(v,f.unit??e.unit)]},x)})]})]})]})}function t8({spec:e,layout:t}){let n=e.x.length-1,r=a=>t.slotted?"middle":a===0&&n>0?"start":a===n&&n>0?"end":"middle";return(0,X.jsx)("g",{children:t.xLabels.map(a=>(0,X.jsx)("text",{x:t.xAt(a),y:t.base+19,textAnchor:r(a),className:"hb-chart-axis",children:String(e.x[a])},a))})}function n8({spec:e,layout:t}){return(0,X.jsxs)("g",{children:[e.yLabel&&(0,X.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,X.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var tt=w(T(),1);function FS({title:e,inputs:t,outputs:n,chart:r}){let[a,o]=mr({door:"identity",initial:()=>Object.fromEntries(t.map(u=>[u.id,u.value])),revive:u=>{if(!u||typeof u!="object"||Array.isArray(u))return null;let c=new Set(t.map(d=>d.id)),p={};for(let[d,h]of Object.entries(u))c.has(d)&&typeof h=="number"&&isFinite(h)&&(p[d]=h);return p},stored:u=>u}),i=(0,Fm.useMemo)(()=>new Map(t.map(u=>[u.id,a[u.id]??u.value])),[t,a]),l=(u,c)=>o({...a,[u]:c}),s=(0,Fm.useMemo)(()=>r?K2(r,i):null,[r,i]);return(0,tt.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,tt.jsx)("div",{className:"hb-card-title",children:(0,tt.jsx)(F,{text:e})}),t.map(u=>(0,tt.jsx)(Zm,{input:u,value:i.get(u.id)??u.value,onMove:c=>l(u.id,c)},u.id)),n.length>0&&(0,tt.jsx)("div",{className:"hb-calc-results",children:n.map((u,c)=>(0,tt.jsx)(r8,{output:u,values:i},c))}),s&&(0,tt.jsx)(ns,{spec:s})]})}function Zm({input:e,value:t,onMove:n}){return(0,tt.jsxs)("label",{className:"hb-calc-slider",children:[(0,tt.jsxs)("span",{className:"hb-calc-head",children:[(0,tt.jsx)("span",{className:"hb-calc-label",children:(0,tt.jsx)(F,{text:e.label})}),(0,tt.jsx)("span",{className:"hb-calc-value",children:Gr(t,e.unit)})]}),(0,tt.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:r=>n(Number(r.target.value))}),(0,tt.jsxs)("span",{className:"hb-calc-ends",children:[(0,tt.jsx)("span",{children:Gr(e.min,e.unit)}),(0,tt.jsx)("span",{children:Gr(e.max,e.unit)})]})]})}function r8({output:e,values:t}){let n=Ei(e.formula,t);return(0,tt.jsxs)("div",{className:"hb-calc-result",children:[(0,tt.jsx)("div",{className:"hb-calc-result-label",children:(0,tt.jsx)(F,{text:e.label})}),(0,tt.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":Gr(n,e.unit)})]})}var a8=6,o8=6,i8=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function ZS(e,t){let n=[];if((te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=t.at("inputs").at(p),h=Qm(c,d);if(h){if(n.some(f=>f.id===h.id)){d.drop(`input id "${h.id}" is used twice`);return}n.push(h)}}),!n.length)return t.drop("calculator has no usable input");let a=U(n,a8,t,"inputs"),o=a.map(c=>c.id),i=[];(te([e.outputs,e.results])??[]).forEach((c,p)=>{let d=l8(c,o,t.at("outputs").at(p));d&&i.push(d)});let s=M([e.title],80),u=e.chart===void 0?void 0:V2(e.chart,o,t.at("chart"));return _({type:"calculator",title:s,inputs:a,outputs:U(i,o8,t,"outputs"),chart:u})}function Qm(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=M([e.id,e.name,e.key],24);if(!n||!i8.test(n)||Ho(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let r=M([e.label,e.title],40)??n,a=L(e.value)??L(e.default),o=L(e.min)??0,i=L(e.max)??s8(a);if(i<=o)return t.drop("input's max must be above its min");let l=u8(L(e.step))??Wm((i-o)/100),s=Math.min(i,Math.max(o,a??o));return _({id:n,label:r,min:o,max:i,step:l,value:s,unit:M([e.unit],12)})}function l8(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let r=M([e.label,e.title,e.name],40),a=M([e.formula,e.expr,e.value],300);if(!r||!a)return n.drop("output needs a label and a formula");try{let o=fa(ba(a)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return _({label:r,formula:a,unit:M([e.unit],12)})}function s8(e){return e!==null&&e>0?e*2:100}function u8(e){return e!==null&&e>0?e:null}function Wm(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var rg=w(I(),1);var rr=w(I(),1),rs=w(T(),1),QS=(0,rr.createContext)(null);function Fo({has:e,inline:t=!1,children:n}){let[r,a]=(0,rr.useState)(null),o=(0,rr.useCallback)((i,l)=>{a(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,rs.jsxs)(QS.Provider,{value:t?null:o,children:[n,e&&!t&&(0,rs.jsx)("div",{className:"hb-info-peeks",children:r&&(0,rs.jsx)("div",{className:"hb-info-peek-at",children:r.peek},r.owner)})]})}function Nr({peek:e}){let t=(0,rr.useContext)(QS),n=(0,rr.useId)();return(0,rr.useLayoutEffect)(()=>{t?.(n,e)}),(0,rr.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,rs.jsx)("div",{className:"hb-info-peek-at",children:e})}var Ar=w(I(),1);var nt=w(I(),1),Pm=w(T(),1),c8=560,Li=(0,nt.createContext)(null),Jm=(0,nt.createContext)(0);function WS({boardRef:e,children:t}){let n=p8(e),r=n>=c8,[a,o]=(0,nt.useState)(null),i=(0,nt.useRef)(0),l=(0,nt.useCallback)(h=>{let f=++i.current;o(x=>x?.id===h.id?null:{...h,mode:r?"panel":"peek",opening:f})},[r]),s=(0,nt.useCallback)(()=>o(null),[]),u=(0,nt.useCallback)((h,f)=>{o(x=>x&&xp(x,h.id,h.anchor,f)&&!d8(x,h)?{...h,mode:x.mode,opening:x.opening}:x)},[]),c=(0,nt.useCallback)(h=>{o(f=>f&&f.id===h&&f.mode!=="peek"?{...f,mode:"peek"}:f)},[]);(0,nt.useLayoutEffect)(()=>{let h=r?"panel":"peek";o(f=>f&&f.mode!==h?{...f,mode:h}:f)},[r]);let[,p]=(0,nt.useReducer)(h=>h+1,0);(0,nt.useLayoutEffect)(()=>{o(h=>h&&!h.anchor.isConnected?null:h)});let d=(0,nt.useMemo)(()=>({wide:r,open:a,toggle:l,close:s,update:u,showPeek:c,recheck:p}),[r,a,l,s,u,c]);return(0,Pm.jsx)(Li.Provider,{value:d,children:(0,Pm.jsx)(Jm.Provider,{value:n,children:t})})}function xp(e,t,n,r){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(r===void 0||r===e.anchor)}function d8(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function p8(e){let[t,n]=(0,nt.useState)(0);return(0,nt.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t}var $i=w(T(),1);function eg(e){return e==="Details"?e:`Details: ${e}`}function PS({title:e,expanded:t,onToggle:n,ref:r}){let a=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,$i.jsx)("button",{ref:r,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":eg(e),onClick:a,onKeyDown:o,children:(0,$i.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,$i.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,$i.jsx)("path",{d:"M12 11v5.5"}),(0,$i.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var Tr=w(I(),1);var $u=w(I(),1);var Xr=w(I(),1);var Hi=w(I(),1);var ke=w(T(),1),h8=4;function JS({block:e}){let t=qt(),[n,r]=(0,Hi.useState)(new Set),[a,o]=(0,Hi.useState)(null);if(!t)return(0,ke.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((u,c)=>({photo:u,i:c})).filter(({photo:u})=>!n.has(u.url));if(!i.length)return null;let l=u=>r(c=>new Set(c).add(u)),s=i.length>=h8;return(0,ke.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,ke.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,ke.jsx)(Fo,{has:i.some(({photo:u})=>u.info?.length),inline:s,children:(0,ke.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:u,i:c})=>(0,ke.jsx)(f8,{photo:u,grid:s,id:`images.${c}`,onOpen:()=>o(u),onFail:()=>l(u.url)},u.url))})}),a&&(0,ke.jsx)(tg,{photo:a,onClose:()=>o(null)})]})}function f8({photo:e,grid:t,id:n,onOpen:r,onFail:a}){let o=qe({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,Hi.useContext)(J),l=i?(0,ke.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:p=>p.stopPropagation(),children:(0,ke.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:a}),u=(0,ke.jsxs)(ke.Fragment,{children:[e.caption&&(0,ke.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,ke.jsx)("span",{className:"hb-photo-source",children:e.source})]}),c=t?(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:s}),(0,ke.jsxs)("div",{className:"hb-photo-text",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-label",onClick:r,children:u}),l]}),o.mark]}):(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,ke.jsx)("span",{className:"hb-photo-text",children:u})]}),l,o.mark]});return o.has?(0,ke.jsxs)(ke.Fragment,{children:[c,(0,ke.jsx)(Nr,{peek:o.peek})]}):c}function tg({photo:e,onClose:t}){return(0,Hi.useEffect)(()=>{let n=Go(),r=a=>{a.key!=="Escape"||!ga(n)||(a.stopImmediatePropagation(),t())};return window.addEventListener("keydown",r),()=>{window.removeEventListener("keydown",r),Yo(n)}},[t]),(0,ke.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,ke.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,ke.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var qr=w(T(),1);function eN({photos:e,compact:t}){let[n,r]=(0,Xr.useState)(new Set),[a,o]=(0,Xr.useState)(null),[i,l]=(0,Xr.useState)(!1),s=(0,Xr.useRef)(null),u=(0,Xr.useRef)(null),c=(0,Xr.useCallback)(()=>o(null),[]);(0,Xr.useLayoutEffect)(()=>{let y=u.current;u.current=null,y!==null&&s.current?.querySelectorAll(".hb-collage-tile")[y]?.focus()},[i]);let p=e.filter(y=>!n.has(y.url));if(!p.length)return null;let d=t?2:3,h=p.slice(0,d),f=p.length-h.length,x=y=>r(k=>new Set(k).add(y)),v=()=>{u.current=d-1,l(!0)},b=(y,k=0)=>(0,qr.jsxs)("button",{type:"button",className:"hb-collage-tile",...k?{onClick:v,"aria-label":`Show all ${p.length} photos`,"aria-expanded":!1}:{onClick:()=>o(y),"aria-label":y.caption??"Open photo"},children:[(0,qr.jsx)("img",{src:y.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(y.url)}),k>0?(0,qr.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",k]}):(y.caption||y.source)&&(0,qr.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[y.caption&&(0,qr.jsx)("span",{className:"hb-collage-caption",children:y.caption}),y.source&&(0,qr.jsx)("span",{className:"hb-collage-source",children:y.source})]})]},y.url),m=i&&f>0,g=m?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${h.length}`];return t&&g.push("hb-collage-compact"),(0,qr.jsxs)("div",{ref:s,className:g.join(" "),children:[m?p.map(y=>b(y)):h.map((y,k)=>b(y,k===h.length-1?f:0)),m&&(0,qr.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{u.current=d-1,l(!1)},children:"Fewer photos"}),a&&(0,qr.jsx)(tg,{photo:a,onClose:c})]})}var Fa=w(T(),1);function tN({title:e,meta:t,onClose:n,titleId:r,titleRef:a}){return(0,Fa.jsxs)("div",{className:"hb-info-head",children:[(0,Fa.jsxs)("div",{className:"hb-info-heading",children:[(0,Fa.jsx)("div",{className:"hb-info-title",id:r,ref:a,...a?{tabIndex:-1}:{},children:e}),t&&(0,Fa.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,Fa.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,Fa.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Fa.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var wt=w(T(),1);function yp({title:e,meta:t,info:n,compact:r,onClose:a,titleId:o,titleRef:i}){let l=(0,$u.useContext)(Uo),s=(0,$u.useContext)(ma),{collage:u,captions:c,facts:p,factsAt:d,body:h,actions:f}=(0,$u.useMemo)(()=>iS(n,s),[n,s]),x=l?l([...h,...f]):[],v=d??h.length;return(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsx)(tN,{title:e,meta:t,onClose:a,titleId:o,titleRef:i}),(0,wt.jsx)("div",{className:r?"hb-info-body hb-info-compact":"hb-info-body",children:(0,wt.jsx)(Pl,{children:(0,wt.jsxs)(mp,{children:[u&&(0,wt.jsx)(eN,{photos:u,compact:r}),c&&(0,wt.jsx)("p",{className:"hb-info-captions",children:c.join(" \xB7 ")}),x.slice(0,v),p&&(0,wt.jsx)(b8,{facts:p}),x.slice(v,h.length),f.length>0&&(0,wt.jsx)("div",{className:"hb-info-actions",children:x.slice(h.length)})]})})})]})}function b8({facts:e}){return(0,wt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],r)=>(0,wt.jsxs)("div",{className:"hb-info-fact",children:[(0,wt.jsx)("dt",{children:(0,wt.jsx)(F,{text:t})}),(0,wt.jsx)("dd",{children:(0,wt.jsx)(F,{text:n})})]},r))})}var Hu=w(T(),1),nN=14;function rN({title:e,meta:t,info:n,onClose:r}){let a=(0,Tr.useRef)(null),o=(0,Tr.useContext)(Li)?.open?.anchor,i=(0,Tr.useRef)(o);i.current=o;let l=()=>{let u=a.current,c=i.current;if(!u||!c?.isConnected)return;let p=c.getBoundingClientRect(),d=u.getBoundingClientRect(),h=p.left+p.width/2-(d.left+u.clientLeft),f=nN,x=Math.max(d.width-nN,f);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(h,f),x))}px`)};(0,Tr.useLayoutEffect)(l),(0,Tr.useEffect)(()=>{window.addEventListener("scroll",l,!0),window.addEventListener("resize",l);let u=typeof ResizeObserver>"u"||!a.current?null:new ResizeObserver(l);return u?.observe(a.current),()=>{window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),u?.disconnect()}},[]);let s=(0,Tr.useRef)(r);return s.current=r,(0,Tr.useEffect)(()=>{let u=Go(),c=p=>{if(p.key!=="Escape"||!ga(u))return;let d=document.activeElement;d&&d!==document.body&&!d.closest(".hb-blocks")||(p.stopImmediatePropagation(),s.current())};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c),Yo(u)}},[]),(0,Tr.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;a.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,Hu.jsxs)("section",{ref:a,className:"hb-info-peek",role:"region","aria-label":eg(e),children:[(0,Hu.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,Hu.jsx)(yp,{title:e,meta:t,info:n,compact:!0,onClose:r})]})}var ng=w(T(),1),m8={has:!1,mark:null,peek:null,open:()=>{}};function qe({info:e,title:t,meta:n,id:r}){let a=(0,Ar.useContext)(Rt),o=(0,Ar.useContext)(Uo),i=(0,Ar.useContext)(pa),l=(0,Ar.useContext)(Li),s=(0,Ar.useRef)(null),u=`${i??""}#${r}`,c=(0,Ar.useRef)(void 0);(0,Ar.useLayoutEffect)(()=>{let x=s.current,v=c.current;c.current=x,!(a||!l||!o||!l.open||!xp(l.open,u,x,v))&&(!e?.length||!x?l.close():l.update({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x},v))});let p=(0,Ar.useRef)(l?.recheck);if(p.current=l?.recheck,(0,Ar.useLayoutEffect)(()=>()=>p.current?.(),[]),!e?.length||a||!l||!o)return m8;let d=!!l.open&&xp(l.open,u,s.current,c.current),h=()=>{let x=s.current;x&&l.toggle({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x})},f=()=>{l.close(),s.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,ng.jsx)(PS,{ref:s,title:t,expanded:d,onToggle:h}),peek:d&&l.open?.mode==="peek"?(0,ng.jsx)(rN,{title:t,meta:n,info:e,onClose:f}):null,open:h}}var pe=w(T(),1),vp=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)},ag=(e,t)=>e.toDateString()===t.toDateString();function g8(e,t){let n=vp(e);if(ag(n,t))return"Today";let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(ag(n,r))return"Tomorrow";let a=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return a>0&&a<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function x8(e,t,n){if(!ag(vp(t),n))return e[0];let r=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(a=>(a.end??a.start)>r)??e.at(-1)}function y8({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,r=qe({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return r.has?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:r.open,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),r.mark]}),(0,pe.jsx)(Nr,{peek:r.peek})]}):(0,pe.jsxs)("li",{title:e.place,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function aN({date:e,title:t,events:n,week:r,ask:a}){let{fill:o}=(0,rg.useContext)(ue),{chatActions:i}=(0,rg.useContext)(J),l=new Date,s=vp(e),u=x8(n,e,l);return(0,pe.jsx)("div",{className:"hb-card hb-cal",children:(0,pe.jsxs)(Fo,{has:n.some(c=>c.info?.length),children:[(0,pe.jsxs)("div",{className:"hb-cal-date",children:[(0,pe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,pe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,pe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,pe.jsxs)("div",{className:"hb-cal-mid",children:[(0,pe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,pe.jsx)("span",{className:"hb-cal-title",children:t}),u&&(0,pe.jsxs)("span",{className:"hb-cal-next",children:[(0,pe.jsx)("span",{className:"hb-cal-next-when",children:g8(e,l)}),(0,pe.jsx)("span",{className:"hb-cal-next-time",children:u.end?`${u.start}\u2013${u.end}`:u.start}),(0,pe.jsx)("span",{className:"hb-cal-next-title",children:u.title})]}),a&&(0,pe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(a):void 0,children:[(0,pe.jsx)(fe,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,pe.jsx)("ul",{className:"hb-cal-events",children:n.map((c,p)=>(0,pe.jsx)(y8,{event:c,id:`events.${p}`},p))}):(0,pe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),r.length>0&&(0,pe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:r.map(c=>{let p=vp(c.date),d=[c.date===e?"is-selected":"",c.count>0?"has-events":""].filter(Boolean).join(" ");return(0,pe.jsxs)("li",{className:d,"aria-label":`${p.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${c.count} events`,children:[(0,pe.jsx)("span",{children:p.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,pe.jsx)("b",{children:p.getDate()}),(0,pe.jsx)("i",{"aria-hidden":"true"})]},c.date)})})]})})}var oN=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),wp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function og(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var v8=6,w8=12,k8=60,Uu=0;function iN(){return Uu>0}function ig(e,t){return typeof e=="string"&&oN.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function lN(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let r=[];Uu++;try{e.forEach((a,o)=>{let i=t.at(o);a&&typeof a=="object"&&ig(a.type,i)||r.push(...n(a,i,0))})}finally{Uu--}for(let a of r)a.type==="section"&&(a.collapsed=!1);if(!r.length){t.drop("details have no block it can draw");return}return U(r,v8,t,"blocks")}function S8(e,t,n,r){if(e!=null){if(Uu>0){t.drop("details inside details are left out");return}return lN(e,t,r)}}function Xe(e,t,n,r){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let a=S8(e.info,t.at("info"),n,r);if(!a)return{};let o=D(e.info_title,k8);return o?{info:a,infoTitle:o}:{info:a}}function sN(e,t,n,r,a){if(e==null)return;if(Uu>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,u]of Object.entries(e)){let c=n.at(s);if(!o.has(s)){c.drop(`no such x label: ${s}`);continue}let p=lN(u,c,a);p&&i.push([s,p])}let l=U(i,w8,n,"labels");return l.length?Object.fromEntries(l):void 0}var N8=/^\d{4}-\d{2}-\d{2}$/;function uN(e){let t=M([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var cN=e=>{let t=M([e],40)?.slice(0,10);return t&&N8.test(t)?t:void 0};function dN(e,t,n,r){let a=cN(e.date??e.day);if(!a)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(te([e.events,e.items])??[]).forEach((l,s)=>{let u=M([l?.title,l?.name],80),c=uN(l?.start??l?.time);if(!u||!c){t.at("events").at(s).drop("event needs a title and a start");return}o.push(_({title:u,start:c,end:uN(l?.end),place:M([l?.place,l?.location],60),...Xe(l,t.at("events").at(s),n,r)}))});let i=[];return(te([e.week])??[]).forEach(l=>{let s=cN(l?.date);s&&i.push({date:s,count:Math.max(0,L(l?.count)??0)})}),_({type:"calendar",date:a,title:M([e.title],60),events:U(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:U(i,7,t,"week"),ask:M([e.ask],120)})}function pN(e){return null}var T8=/^(\d{4})-(\d{2})-(\d{2})$/,A8=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,C8=160,E8=160,M8=600;function hN(e){if(typeof e!="string")return!1;let t=T8.exec(e)??A8.exec(e);if(!t)return!1;let[n,r,a,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,r-1,a,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===r-1&&l.getUTCDate()===a&&o<24&&i<60}function fN(e,t){let n=lt([e.title,e.name,e.summary],C8);if(!n)return t.drop("calendar_add needs a title");let r=M([e.start,e.starts,e.date],40);if(!hN(r))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let a=M([e.end,e.ends],40);return a!==void 0&&!hN(a)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),a=void 0):a!==void 0&&R8(r,a)&&(t.at("end").drop("end is before start; left out"),a=void 0),_({type:"calendar_add",title:n,start:r,end:a,place:lt([e.place,e.location],E8),note:lt([e.note,e.description],M8)})}function R8(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var kp=w(I(),1);var Za=w(T(),1);function B8(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",r=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+r).toLocaleUpperCase()}function bN({name:e,role:t,image:n,url:r}){let{remoteImages:a,openOutside:o}=(0,kp.useContext)(ma),[i,l]=(0,kp.useState)(!1);return(0,Za.jsxs)("div",{className:"hb-person",children:[(0,Za.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&a&&!i?(0,Za.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):B8(e)}),(0,Za.jsxs)("div",{className:"hb-person-words",children:[(0,Za.jsx)("div",{className:"hb-person-name",children:r&&o?(0,Za.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,Za.jsx)("div",{className:"hb-person-role",children:t})]})]})}var O8=120,z8=160;function mN(e,t){let n=lt([e.name],O8);return n?_({type:"person",name:n,role:M(Gd([e.role,e.subtitle]),z8),image:yu(e.image??e.photo,t,"image"),url:yu(e.url,t,"url")}):t.drop("person needs a name")}var gN=w(I(),1);var Tn=w(T(),1),Sp=5;function _8(e){return`Rated ${Math.round(e*10)/10} of ${Sp}`}function xN({text:e,source:t,author:n,rating:r,url:a}){let{openOutside:o}=(0,gN.useContext)(ma),i=a&&o?(0,Tn.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:t}):t;return(0,Tn.jsxs)("figure",{className:"hb-quote",children:[(0,Tn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,Tn.jsxs)("figcaption",{className:"hb-quote-by",children:[r!==void 0&&(0,Tn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":_8(r),children:[(0,Tn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${r/Sp*100}%`},"aria-hidden":"true",children:"\u2605".repeat(Sp)}),(0,Tn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(Sp)})]}),(0,Tn.jsx)("span",{children:n?(0,Tn.jsxs)(Tn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,Tn.jsxs)(Tn.Fragment,{children:["\u2014 ",i]})})]})]})}var D8=600,L8=120,$8=120;function yN(e,t){let n=lt(Gd([e.text,e.quote]),D8);if(!n)return t.drop("quote needs text");let r=lt([e.source],L8);if(!r)return t.drop("quote needs a source: the site or person it came from");let a=L(e.rating)??void 0;return e.rating!=null&&(a===void 0||a<0||a>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),a=void 0),_({type:"quote",text:n,source:r,author:M([e.author],$8),rating:a,url:yu(e.url,t,"url")})}var va=w(T(),1),H8={info:"info",tip:"spark",warn:"alert"};function vN({tone:e,title:t,text:n}){return(0,va.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,va.jsx)("span",{className:"hb-callout-icon",children:(0,va.jsx)(fe,{name:H8[e],size:17,stroke:2.2})}),(0,va.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,va.jsx)("div",{className:"hb-callout-title",children:(0,va.jsx)(F,{text:t})}),(0,va.jsx)("div",{children:(0,va.jsx)(F,{text:n})})]})]})}var lg=w(I(),1);var wN=w(I(),1),R=w(T(),1),Np={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function kN(e){let t=Np[e]??Np.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function SN({kind:e,size:t=120}){let n=(0,wN.useId)().replace(/[^a-zA-Z0-9]/g,""),r=a=>`url(#${n}${a})`;return(0,R.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,R.jsxs)("defs",{children:[(0,R.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,R.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,R.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,R.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,R.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,R.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,R.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,R.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,R.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,R.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,R.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,R.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),U8(e,r)]})}function U8(e,t){switch(e){case"medical":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,R.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,R.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,R.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,R.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,R.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,R.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,R.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,R.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,R.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,R.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,R.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,R.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,R.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,R.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,R.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,R.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,R.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,R.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,R.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,R.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,R.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,R.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,R.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,R.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,R.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,R.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,R.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,R.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,R.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,R.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,R.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,R.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,R.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,R.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,r)=>(0,R.jsx)("path",{d:`M40 ${n} h${r===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,R.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,R.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,R.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,R.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,R.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,R.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,R.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,R.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,R.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,R.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,R.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,R.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(r=>(0,R.jsx)("rect",{x:34+r*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&r===2?"#f0636b":"#d8dceb"},`${n}${r}`)))]})}}var Qe=w(T(),1),I8=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)};function j8({item:e,compact:t,id:n}){let{fill:r}=(0,lg.useContext)(ue),{chatActions:a}=(0,lg.useContext)(J),o=qe({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=I8(e.date),l=(0,Qe.jsxs)("button",{type:"button",className:"hb-up-card",style:kN(e.kind),disabled:!a,onClick:a?()=>r(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,Qe.jsxs)("span",{className:"hb-up-top",children:[(0,Qe.jsxs)("span",{children:[(0,Qe.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,Qe.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,Qe.jsx)(fe,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,Qe.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,Qe.jsx)(SN,{kind:e.kind,size:t?36:56})]}),(0,Qe.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,Qe.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,Qe.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,Qe.jsx)(Nr,{peek:o.peek})]}):l}function NN({title:e,items:t,compact:n}){return(0,Qe.jsxs)("div",{className:"hb-up",children:[e&&(0,Qe.jsx)("div",{className:"hb-up-heading",children:e}),(0,Qe.jsx)(Fo,{has:t.some(r=>r.info?.length),inline:n,children:(0,Qe.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((r,a)=>(0,Qe.jsx)(j8,{item:r,compact:n,id:`items.${a}`},a))})})]})}var G8=["overdue","today","soon"],Y8={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function q8(e){let t=M([e],30)?.toLowerCase()??"";return t in Np?t:Y8[t]??"general"}function TN(e,t,n,r){let a=[];return(te([e.items,e.events])??[]).forEach((o,i)=>{let l=M([o?.date],40)?.slice(0,10),s=M([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let u=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,c=G8.includes(o?.state)?o.state:void 0;a.push(_({date:l,title:s,kind:q8(o?.kind),time:M([o?.time],20),amount:qa([o?.amount],20),source:u,ask:M([o?.ask],160),state:c,stateText:c?M([o?.stateText],40):void 0,...Xe(o,t.at("items").at(i),n,r)}))}),a.length?_({type:"upnext",title:M([e.title],60),items:U(a,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var Ui=w(T(),1),sg=e=>`${Math.round(e)}\xB0`;function AN({temp:e,place:t,condition:n,high:r,low:a}){let o=[r!==void 0?`High ${sg(r)}`:null,a!==void 0?`${sg(a)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,Ui.jsxs)("div",{className:"hb-card hb-weather",children:[(0,Ui.jsx)("span",{className:"hb-weather-temp",children:sg(e)}),(0,Ui.jsxs)("span",{className:"hb-weather-text",children:[(0,Ui.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,Ui.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function CN(e,t){let n=L(e.temp),r=M([e.place,e.city],80);return n===null||!r?(t.drop("weather needs a temp and a place"),null):_({type:"weather",temp:n,place:r,condition:M([e.condition,e.sky],40),high:L(e.high)??void 0,low:L(e.low)??void 0})}var Cr=w(I(),1);var _t=w(T(),1);function X8(e){return typeof e.value=="number"&&!e.unit&&Number.isInteger(e.value)&&e.value>=1800&&e.value<=2100}var V8=/^[$₹€£¥]$/;function EN(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(X8(e))return String(e.value);let n=!t&&Math.abs(e.value)>=Au;if(n&&e.unit&&V8.test(e.unit))return A(e.value,e.unit);let r=Lo(e.value,e.unit);if(r!==null)return r;let a=n?A(e.value):Xt(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${a}${e.unit}`:e.unit?`${a} ${e.unit}`:a}function as({item:e,trendColour:t,mark:n,onTap:r}){let a=EN(e),o=EN(e,{full:!0}),i=Xd(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,u=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":""].filter(Boolean).join(" ");return(0,_t.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:r,children:[(0,_t.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,_t.jsx)("div",{className:u,title:o!==a?o:void 0,children:a}),i&&(0,_t.jsx)("div",{className:F8(e),children:i}),e.trend&&(0,_t.jsx)(Z8,{values:e.trend,colour:t}),n]})}function K8({item:e,trendColour:t,id:n}){let r=qe({info:e.info,title:e.infoTitle??e.label,id:n});return r.has?(0,_t.jsxs)(_t.Fragment,{children:[(0,_t.jsx)(as,{item:e,trendColour:t,mark:r.mark,onTap:r.open}),(0,_t.jsx)(Nr,{peek:r.peek})]}):(0,_t.jsx)(as,{item:e,trendColour:t})}function BN({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,_t.jsx)(Fo,{has:e.some(n=>n.info?.length),children:(0,_t.jsx)("div",{className:"hb-kpis",children:e.map((n,r)=>(0,_t.jsx)(K8,{item:n,trendColour:t?oe(r):void 0,id:`items.${r}`},r))})})}function F8(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var ON=120,ug=28,MN=2;function Z8({values:e,colour:t}){return(0,_t.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${ON} ${ug}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,_t.jsx)("path",{d:Q8(e),style:t?{stroke:t}:void 0})})}function Q8(e){let t=e.filter(u=>u!==null);if(!t.length)return"";let n=Math.min(...t),r=Math.max(...t),a=ug-2*MN,o=u=>r===n?ug/2:MN+(1-(u-n)/(r-n))*a,i=u=>u/(e.length-1)*ON,l="",s=!1;return e.forEach((u,c)=>{if(u===null){s=!1;return}l+=`${s?"L":"M"}${RN(i(c))} ${RN(o(u))}`,s=!0}),l}function RN(e){return Math.round(e*10)/10}var cg=w(I(),1);var Ft=w(T(),1);function W8({item:e,index:t}){let{externalResources:n}=(0,cg.useContext)(J),r=e.url&&n?(0,Ft.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,Ft.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,Ft.jsxs)("li",{className:"hb-source-row",children:[(0,Ft.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),r,e.kind&&(0,Ft.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,Ft.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,Ft.jsx)("span",{className:"hb-source-note",children:e.note})]})}function os({text:e,url:t,title:n,items:r}){let{externalResources:a}=(0,cg.useContext)(J);return r?.length?(0,Ft.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,Ft.jsx)("div",{className:"hb-source-head",children:n}),(0,Ft.jsx)("ol",{className:"hb-source-rows",children:r.map((o,i)=>(0,Ft.jsx)(W8,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?a?(0,Ft.jsx)("div",{className:"hb-source",children:(0,Ft.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,Ft.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,Ft.jsx)("div",{className:"hb-source",children:e}):null}var PN=w(I(),1);var Iu=w(I(),1);var Qa=w(T(),1),Ii=500;function P8(e){let t=Ya(e,Ii);if(!Intl.Segmenter)return t;let n=new Intl.Segmenter().segment(e).containing(t.length-1);return n?e.slice(0,n.index)+"\u2026":t}function ju({text:e,location:t,href:n}){let r=(0,Iu.useId)(),[a,o]=(0,Iu.useState)(!1),[i,l]=(0,Iu.useState)(""),s=a?e:P8(e),u=a?"Collapse":"Expand";async function c(){l("");try{await navigator.clipboard.writeText(e),l("Copied")}catch{o(!0),l("Copy unavailable. Select and copy the text below.")}}return(0,Qa.jsxs)("span",{className:"hb-long-cell",children:[(0,Qa.jsxs)("span",{className:"hb-cell-tools",children:[(0,Qa.jsx)("button",{type:"button","aria-expanded":a,"aria-controls":r,"aria-label":`${u} cell, ${t}`,onClick:()=>{o(!a),l("")},children:u}),(0,Qa.jsx)("button",{type:"button","aria-label":`Copy cell, ${t}`,onClick:c,children:"Copy"}),(0,Qa.jsx)("span",{role:"status",children:i})]}),(0,Qa.jsx)("span",{id:r,className:"hb-cell-text",children:n?(0,Qa.jsx)("a",{href:n,target:"_blank",rel:"noreferrer",children:s}):s})]})}var ft=w(I(),1);function ji(e){return!e||e==="\u2013"}function Wa(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let r=Number(n[2]);return n[1]==="-"?-r:r}function zN(e,t){let n=e.map((a,o)=>o);if(!t)return n;let r=t.direction==="up"?1:-1;return n.sort((a,o)=>{let i=e[a][t.column]??"",l=e[o][t.column]??"";return ji(i)||ji(l)?J8(i,l):r*eR(i,l)})}function J8(e,t){let n=ji(e),r=ji(t);return n&&r?0:n?1:-1}function eR(e,t){let n=Wa(e),r=Wa(t);return n!==null&&r!==null?n-r:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function _N(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function Tp(e,t){let n=e.map(r=>r[t]??"").filter(r=>!ji(r));return n.length>0&&n.every(r=>Wa(r)!==null)}function Ap(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function ar(e,t){return e?e.value===void 0?e.text:["number","currency","percent","bar"].includes(t.kind)?dg(e.value,t):e.text:"\u2013"}function dg(e,t){let n=t.unit??(t.kind==="percent"?"%":""),r=Math.abs(e),a=r&&r<1e-12?String(r):n.startsWith("\u20B9")?wu(r,12):Xt(r,{digits:12}),o=e<0?"-":"";return/^[$₹€£¥]/.test(n)?o+n[0]+a+(n.slice(1)==="Cr"?" Cr":n.slice(1)):o+a+(n&&n!=="%"?` ${n}`:n)}function DN(e,t){if(!Tp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!ji(o)),r=n.every(o=>o.endsWith("%")),a=n.every(o=>/^[-+−]/.test(o)||Wa(o)===0);return r||a}function LN(e){let t=Wa(e);return t===null||t===0?null:t>0?"up":"down"}function $N(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var tR=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function HN(e){let t=tR.exec(e.trim());if(!t)return null;let[,n,r,a,o=""]=t;if(!r&&!a.includes(","))return null;let i=Number(a.replace(/,/g,"")+o);if(i<Au)return null;let l=n==="-"||n==="\u2212"?-i:i,s=r||void 0,u=n==="+"?"+":"";return{short:u+A(l,s),full:u+A(l,s,{full:!0})}}function nR(e,t){let n=[];for(let r of t){let a=e.cells[r.id];a&&(n.push(a.text,ar(a,r)),a.qualification&&n.push(a.qualification),a.value!==void 0&&n.push(String(a.value)))}for(let r of e.sources)n.push(r.label);return n.filter(Boolean).join(" ")}function UN(e,t,n){let r=n.trim().toLowerCase();return r?nR(e,t).toLowerCase().includes(r):!0}function wa(e,t){return JSON.stringify([t.map(n=>{let r=e.cells[n.id];return r?[n.id,r.text,r.value??null,r.url??null,r.qualification??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function IN(e,t,n){if(!n.length)return n;let r=new Set(e.map(a=>wa(a,t)));return n.filter(a=>r.has(a))}function pg(e,t,n){let r=new Set(n);return e.filter(a=>r.has(wa(a,t)))}function rR(e,t){let n=e.sources.map(o=>o.label).join(", "),r=t.some(o=>o.kind==="sources"),a=t.map(o=>o.kind==="sources"?n||ar(void 0,o):ar(e.cells[o.id],o));return!r&&n&&a.push(`[${n}]`),a.join(" | ")}function jN(e,t,n,r){let a=pg(n,t,r);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...a.map(o=>rR(o,t))].join(`
`)}var aR=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function ka(e,t){return e>>>t|e<<32-t}function oR(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let r=new DataView(n.buffer),a=t.length*8;r.setUint32(n.length-8,Math.floor(a/4294967296)),r.setUint32(n.length-4,a>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let v=0;v<16;v++)i[v]=r.getUint32(l+v*4);for(let v=16;v<64;v++){let b=i[v-15],m=i[v-2],g=ka(b,7)^ka(b,18)^b>>>3,y=ka(m,17)^ka(m,19)^m>>>10;i[v]=i[v-16]+g+i[v-7]+y>>>0}let s=o[0],u=o[1],c=o[2],p=o[3],d=o[4],h=o[5],f=o[6],x=o[7];for(let v=0;v<64;v++){let b=ka(d,6)^ka(d,11)^ka(d,25),m=d&h^~d&f,g=x+b+m+aR[v]+i[v]>>>0,y=ka(s,2)^ka(s,13)^ka(s,22),k=s&u^s&c^u&c,S=y+k>>>0;x=f,f=h,h=d,d=p+g>>>0,p=c,c=u,u=s,s=g+S>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+u>>>0,o[2]=o[2]+c>>>0,o[3]=o[3]+p>>>0,o[4]=o[4]+d>>>0,o[5]=o[5]+h>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function GN(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(r=>{let a=n.cells[r.id];return a?[a.text,a.value??null,a.url??null,a.tone??null,...a.qualification?[a.qualification]:[]]:null}),n.sources.map(r=>[r.label,r.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${oR(JSON.stringify(t))}`}function YN(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),r=[];return e.rows.forEach((a,o)=>{n.has(wa(a,e.columns))&&r.push(o)}),r.length===0?null:{kind:"sentRows",version:1,table:GN(e),rows:r}}function qN(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==GN(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let r=[],a=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=a)return null;r.push(l),a=l}let o=new Set(r.map(l=>wa(t.rows[l],t.columns))),i=new Set(r);for(let l=0;l<t.rows.length;l++)if(o.has(wa(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:r}}var ls=w(I(),1);var is=w(I(),1);var iR=new WeakMap;function XN(e,t,n="test"){iR.set(e,{state:t,origin:n})}var hg=w(T(),1);function lR(e,t){return`s:${((0,is.isValidElement)(e)?e.key:null)??t}`}function sR({child:e}){let t=(0,is.useRef)(null);return(0,is.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let r=()=>XN(n,n.firstElementChild?"ready":"skipped","renderer");r();let a=new MutationObserver(r);return a.observe(n,{childList:!0}),()=>a.disconnect()},[]),(0,hg.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Pa(e){return(Array.isArray(e)?e:[e]).map((n,r)=>(0,hg.jsx)(sR,{child:n},lR(n,r)))}var ht=w(T(),1);function fg(e,t){return`c:${((0,ls.isValidElement)(e)?e.key:null)??t}`}var uR=["badge","button","link"];function VN({kinds:e,children:t}){return(0,ht.jsx)("div",{className:"hb-row",children:t.map((n,r)=>(0,ht.jsx)("div",{className:uR.includes(e[r])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},fg(n,r)))})}function KN({children:e}){return(0,ht.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,ht.jsx)("div",{className:"hb-grid-cell",children:t},fg(t,n)))})}function FN({children:e}){return(0,ht.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,ht.jsx)("div",{className:"hb-column",children:t},fg(t,n)))})}var bg=(0,ls.createContext)(!1);function ZN({title:e,collapsed:t,children:n}){let[r,a]=(0,ls.useState)(!t);return t?(0,ht.jsxs)("div",{className:"hb-card hb-section",children:[(0,ht.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>a(!r),"aria-expanded":r,children:[(0,ht.jsx)("span",{className:"hb-card-title",children:(0,ht.jsx)(F,{text:e??""})}),(0,ht.jsx)("svg",{className:r?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ht.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),r&&(0,ht.jsx)("div",{className:"hb-section-body hb-appear",children:(0,ht.jsx)(bg.Provider,{value:!0,children:Pa(n)})})]}):(0,ht.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,ht.jsx)("div",{className:"hb-card-title",children:(0,ht.jsx)(F,{text:e})}),(0,ht.jsx)("div",{className:"hb-section-body",children:Pa(n)})]})}var G=w(T(),1),Cp=10;function cR(e){let t=e.map(a=>{let[o,i]=String(a).split("e"),l=(o.split(".")[1]?.length??0)-Number(i??0);return{units:BigInt(o.replace(".","")),scale:l}}),n=Math.max(...t.map(a=>a.scale));return+`${t.reduce((a,o)=>a+o.units*10n**BigInt(n-o.scale),0n)}e${-n}`}function dR(e,t,n,r){let a=[],o=new Map;for(let p of e){let d=p.cells[t.id];if(d?.value!==void 0)a.push(d.value);else{let h=d?.gap??"missing";o.set(h,(o.get(h)??0)+1)}}let i=a.length,l=!i||o.has("conflict"),s={sum:"Total",avg:"Average",min:"Minimum",max:"Maximum",count:"Count"}[n.op],u=r?`Filter \u201C${r}\u201D`:"All rows";if(l||o.size){let p=[...o].map(([h,f])=>`${f} ${h}`).join(", ")||"no matches";u+=`; ${i} of ${e.length}, ${e.length-i} omitted (${p})`;let d=l?"Withheld":"Subtotal";s=n.op==="sum"?l?"Withheld \xB7 Sum":d:`${d} \xB7 ${s}`}else n.label!==t.label&&n.label!==s&&(s=`${n.label} \xB7 ${s}`);let c="";if(n.op==="count")c=`: ${i}`;else if(!l){let p=cR(a),d={sum:p,avg:p/i,min:Math.min(...a),max:Math.max(...a)}[n.op];c=`: ${dg(d,t)}`}return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("span",{className:"hb-table-aggregate-label",children:s}),c," (",u,")"]})}function pR(e){return e?"Send":"Select"}function QN(e){let{caption:t,columns:n,rows:r,filterable:a,page:o,aggregates:i,interactive:l,path:s}=e,u=(0,ft.useContext)(Bi),c=(0,ft.useContext)(Xa),p=u!==null&&l&&typeof s=="string"&&s.length>0?s:null,d=(0,ft.useSyncExternalStore)(u?.subscribe??uS,()=>p!==null&&u!==null?u.getRecord(p):null,()=>null),h=p!==null?qN(d??c?.read(p),e):null,f=new Set(h?.rows??[]),[x,v]=(0,ft.useState)(""),[b,m]=(0,ft.useState)(o),g=(0,ft.useContext)(bg),[y,k]=(0,ft.useState)(g),[S,N]=(0,ft.useState)([]),[B,O]=(0,ft.useState)(null),E=(0,ft.useRef)(0),{send:H}=(0,ft.useContext)(ue),{chatActions:$}=(0,ft.useContext)(J),C=IN(r,n,S);C.length!==S.length&&N(C);let q=a||l,he=(0,ft.useMemo)(()=>q?r.filter(Me=>UN(Me,n,x)):r,[r,n,x,q]),xe=Math.max(1,Math.ceil(he.length/Cp)),j=Math.min(b,xe),P=y?he:he.slice((j-1)*Cp,j*Cp),pn=(0,ft.useMemo)(()=>{let Me=new Map,Wt=new Map;for(let Ta of r){let zr=wa(Ta,n),Kr=Me.get(zr)??0;Me.set(zr,Kr+1),Wt.set(Ta,`${zr}#${Kr}`)}return Wt},[r,n]),hn=pg(r,n,S),Or=jN(t,n,r,S),hx=n.length+(l?1:0),fx=r.some(Me=>Me.info?.length);return(0,G.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[xe>1&&(0,G.jsx)("button",{className:"hb-table-scope",type:"button","aria-expanded":y,onClick:()=>k(!y),children:y?`Show ${Cp} per page`:`Show all ${he.length}${x.trim()?" matching":""} rows`}),(0,G.jsx)("div",{className:"hb-table-x",children:(0,G.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,G.jsx)("caption",{className:"hb-table-caption",children:t}),(0,G.jsx)("thead",{children:(0,G.jsxs)("tr",{children:[l&&(0,G.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((Me,Wt)=>(0,G.jsx)("th",{scope:"col",className:WN(Me.align,fx&&Wt===0),children:Me.label},Me.id))]})}),(0,G.jsxs)("tbody",{children:[P.map(Me=>{let Wt=wa(Me,n),Ta=n[0]?Ya(ar(Me.cells[n[0].id],n[0]),Ii):"";return(0,G.jsx)(hR,{row:Me,rows:r,columns:n,id:`rows.${r.indexOf(Me)}`,first:Ta,span:hx,sticky:fx,previouslySent:f.has(r.indexOf(Me)),pick:l?{checked:S.includes(Wt),onChange:()=>N(zr=>zr.includes(Wt)?zr.filter(Kr=>Kr!==Wt):[...zr,Wt]),label:`Select row ${Ta||`#${r.indexOf(Me)+1}`}`}:null},pn.get(Me)??wa(Me,n))}),!P.length&&(0,G.jsx)("tr",{children:(0,G.jsx)("td",{colSpan:hx,className:"hb-table-empty-cell",children:q&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,G.jsx)("tfoot",{children:(0,G.jsxs)("tr",{children:[l&&(0,G.jsx)("td",{className:"hb-pick"}),n.map(Me=>(0,G.jsx)("td",{children:i.filter(Wt=>Wt.column===Me.id).map((Wt,Ta)=>(0,G.jsx)("div",{children:dR(he,Me,Wt,q?x.trim():"")},Ta))},Me.id))]})})]})}),(q||!y&&xe>1)&&(0,G.jsxs)("div",{className:"hb-table-tools",children:[q&&(0,G.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:Me=>{v(Me.target.value),m(1)}}),l&&(0,G.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:$?hn.length?Or:"Tick a row, then send it":"No chat here.","aria-label":hn.length?`Send ${hn.length} selected ${hn.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!$||!hn.length,onClick:async()=>{if(!$||!hn.length)return;let Me=p!==null?YN(e,S):null,Wt=u!==null&&p!==null&&Me!==null?u.begin(p,Me):null,Ta=++E.current;O({text:Or,where:"pending"});let zr="unknown";try{let Kr=await H(Or,{force:!0});typeof Kr=="string"&&Object.prototype.hasOwnProperty.call(jr,Kr)&&(zr=Kr)}catch{}u!==null&&Wt!==null&&u.finish(Wt,zr,c!==null?(Kr,IA)=>{c.edit(Kr,IA)}:void 0),Ta===E.current&&O({text:Or,where:zr})},children:[(0,G.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,G.jsx)("span",{className:"hb-pill-label",children:pR(hn.length)})]}),!y&&xe>1&&(0,G.jsxs)("div",{className:"hb-table-pages",children:[(0,G.jsx)("button",{type:"button",disabled:j===1,onClick:()=>m(Math.max(1,j-1)),"aria-label":"Previous page",children:"\u2039"}),(0,G.jsxs)("span",{children:["Page ",j," of ",xe]}),(0,G.jsx)("button",{type:"button",disabled:j===xe,onClick:()=>m(Math.min(xe,j+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,G.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:$?B&&B.text===Or?B.where==="pending"?"Pending\u2026":jr[B.where]:"":"Sending unavailable in this view."})]})}function WN(e,t,n=!1){let r=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return r.length?r.join(" "):void 0}function hR({row:e,rows:t,columns:n,id:r,first:a,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:u}=(0,ft.useContext)(J),c=t.indexOf(e)+1,p=qe({info:e.info,title:e.infoTitle??a,id:r}),d=h=>{h.target.closest("a, button, input, .hb-pick, .hb-long-cell")||p.open()};return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("tr",{className:p.has?"hb-table-row-open":void 0,onClick:p.has?d:void 0,children:[l&&(0,G.jsx)("td",{className:"hb-pick",children:(0,G.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((h,f)=>{let x=e.cells[h.id],v=x?.qualification??x?.text;return(0,G.jsxs)("td",{className:WN(h.align,i&&f===0,Ap(x?.text??"",h.kind)),children:[h.kind==="sources"?(0,G.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((b,m)=>b.label.length>Ii?(0,G.jsx)(ju,{text:b.label,href:u?b.url:void 0,location:`row ${c}, ${h.label}, source ${m+1}`},m):u&&b.url?(0,G.jsx)("a",{href:b.url,target:"_blank",rel:"noreferrer",children:b.label},m):(0,G.jsx)("span",{children:b.label},m)):(0,G.jsx)("span",{className:"hb-table-empty",children:ar(void 0,h)})}):v&&v.length>Ii?(0,G.jsxs)(G.Fragment,{children:[ar(x,h)!==v&&(0,G.jsx)("span",{children:ar(x,h)}),(0,G.jsx)(ju,{text:v,location:`row ${c}, ${h.label}`,href:u&&h.kind==="link"?x.url:void 0})]}):h.kind==="bar"?(0,G.jsxs)("span",{className:"hb-table-bar",children:[(0,G.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(x?.value??0)/(h.max??Math.max(1,...t.map(b=>b.cells[h.id]?.value??0)))*100))}%`}}),(0,G.jsx)("span",{className:"hb-table-bar-value",children:ar(x,h)})]}):h.kind==="badge"?(0,G.jsx)("span",{className:`hb-chip hb-chip-${x?.tone??h.tone??"plain"}`,children:ar(x,h)}):h.kind==="link"&&u&&x?.url?(0,G.jsx)("a",{href:x.url,target:"_blank",rel:"noreferrer",children:ar(x,h)}):(0,G.jsx)("span",{children:ar(x,h)}),f===0&&s&&(0,G.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${a||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),f===0&&e.sources.length>0&&h.kind!=="sources"&&(0,G.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(b=>b.label).join(", ")}`,children:"\u2022"}),f===0&&p.mark]},h.id)})]}),p.peek&&(0,G.jsx)("tr",{className:"hb-info-peek-row",children:(0,G.jsx)("td",{colSpan:o,children:p.peek})})]})}var Le=w(T(),1),fR=3;function Ep(e){if("structured"in e&&e.structured)return(0,Le.jsx)(QN,{...e});let{columns:t,rows:n,highlight:r,caption:a}=e,[o,i]=(0,PN.useState)(null),l=zN(n,o),s=r&&"row"in r?r.row:-1,u=r&&"column"in r?r.column:-1,c=t.map((v,b)=>Tp(n,b)),p=t.map((v,b)=>DN(n,b)),d=t.map((v,b)=>p[b]?mR(n,b):0),h=n.length>=fR,f=t.every(v=>!v.trim()),x=(v,b,m="")=>[c[v]?"hb-num":"",v===0?"hb-first":"",v===u?"hb-best-col":"",Ap(b)?"hb-wrap":"",m].filter(Boolean).join(" ");return(0,Le.jsxs)("div",{className:"hb-card hb-table-card",children:[a&&(0,Le.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,Le.jsx)(F,{text:a})}),(0,Le.jsx)("div",{className:"hb-table-scroll",children:(0,Le.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!f&&(0,Le.jsx)("thead",{children:(0,Le.jsx)("tr",{children:t.map((v,b)=>(0,Le.jsx)("th",{"aria-sort":xR(o,b),className:x(b,v,o?.column===b?"hb-sorted":""),children:(0,Le.jsxs)("button",{type:"button",onClick:()=>i(_N(o,b)),children:[(0,Le.jsx)("span",{children:v}),(0,Le.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:gR(o,b)}),b===u&&(0,Le.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},b))})}),(0,Le.jsxs)("tbody",{children:[!n.length&&(0,Le.jsx)("tr",{children:(0,Le.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(v=>(0,Le.jsx)("tr",{className:v===s?"hb-best":void 0,children:n[v].map((b,m)=>{let g=b.length>Ii,y=g?null:HN(b),k=p[m]?LN(b):null,S=p[m]&&h?Wa(b):null;return(0,Le.jsxs)("td",{className:x(m,b,k?`hb-${k}`:""),title:y?.full,children:[S!==null&&(0,Le.jsx)(bR,{value:S,largest:d[m]}),g?(0,Le.jsx)(ju,{text:b,location:`row ${v+1}, ${t[m]||`column ${m+1}`}`},b):y?y.short:(0,Le.jsx)(F,{text:b}),m===0&&v===s&&(0,Le.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},m)})},v))]})]})})]})}function bR({value:e,largest:t}){let{left:n,width:r}=$N(e,t);return(0,Le.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,Le.jsx)("span",{className:"hb-mini-zero"}),(0,Le.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${r}%`}})]})}function mR(e,t){return Math.max(0,...e.map(n=>Math.abs(Wa(n[t])??0)))}function gR(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function xR(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var yR="divided by zero",tT="non-finite result",Mp="unknown reference",vR="unknown operator",Zo="wrong operand type",Gu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},dG=Object.keys(Gu),wR=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,JN=new Set(["__proto__","prototype","constructor"]),kR=200,SR=6,rt=e=>({value:e,error:null}),on=e=>({value:null,error:e});function Rp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ss(e){return typeof e=="number"&&isFinite(e)}function Bp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,r]=t;return JN.has(n)||JN.has(r)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&wR.test(r)}function mg(e,t=[]){if(!Rp(e))return t;if(typeof e.get=="string"){let r=e.get;return r.startsWith("computed.")&&t.push(r.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let r of n)mg(r,t);return t}function Op(e,t=0){if(t>SR)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=kR?null:"string too long";if(!Rp(e))return"not an expression";if("get"in e)return Bp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Gu,n))return"unknown operator";let r=e.args;if(!Array.isArray(r)||r.length!==Gu[n])return"wrong arity";for(let a of r){let o=Op(a,t+1);if(o)return o}return null}function Gi(e,t,n){if(e===null)return rt(null);if(typeof e=="boolean"||typeof e=="string")return rt(e);if(typeof e=="number")return isFinite(e)?rt(e):on(tT);if(!Rp(e))return on(Zo);if("get"in e)return NR(e.get,t,n);let r=e.op;if(typeof r!="string"||!Object.hasOwn(Gu,r))return on(vR);let a=e.args,o=Gu[r];if(!Array.isArray(a)||a.length!==o)return on(Zo);let i=l=>Gi(a[l],t,n);switch(r){case"add":case"sub":case"mul":case"div":return TR(r,i(0),i(1));case"eq":return AR(i(0),i(1));case"lt":case"lte":return CR(r,i(0),i(1));case"and":case"or":return ER(r,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?rt(null):typeof l.value!="boolean"?on(Zo):rt(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?rt(null):typeof l.value!="boolean"?on(Zo):i(l.value?1:2)}}}function NR(e,t,n){if(!Bp(e))return on(Mp);let[r,a]=e.split(".");if(r==="computed"&&n){let l=n(a);if(l)return l}let o=r==="data"?t.data:r==="state"?t.state:r==="computed"?t.computed:t.item;if(!Rp(o)||!Object.hasOwn(o,a))return on(Mp);let i=o[a];return i===void 0?on(Mp):rt(i)}function TR(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return rt(null);if(!ss(t.value)||!ss(n.value))return on(Zo);if(e==="div"&&n.value===0)return on(yR);let r=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(r)?rt(r):on(tT)}function AR(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?rt(null):ss(e.value)&&ss(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?rt(e.value===t.value):eT(e.value)&&eT(t.value)?rt(!1):rt(null)}function CR(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return rt(null);let r=ss(t.value)&&ss(n.value),a=typeof t.value=="string"&&typeof n.value=="string";if(!r&&!a)return on(Zo);let o=t.value,i=n.value;return rt(e==="lt"?o<i:o<=i)}function ER(e,t,n){return t.error?t:t.value===null?rt(null):typeof t.value!="boolean"?on(Zo):e==="and"&&!t.value?rt(!1):e==="or"&&t.value?rt(!0):n.error?n:n.value===null?rt(null):typeof n.value!="boolean"?on(Zo):rt(e==="and"?t.value&&n.value:t.value||n.value)}function eT(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function nT(e,t){let n={},r={},a=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:r[i]};if(a.has(i))return on(Mp);a.add(i);let l=Gi(e[i],{...t,computed:n},o);return a.delete(i),n[i]=l.value,r[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:r}}var MR=200;function _p(e,t,n=0,r){let a=Su(e?.kind),o;if(a==="gauge")o=OR(e,t);else if(a==="box")o=zR(e,t);else if(a==="treemap")o=_R(e,t);else{let l=a==="scatter"||a==="waterfall";if(o=l?BR(e,a,t):RR(e),!o)return l?null:t.drop("chart needs x labels and at least one series");a==="bubble"&&DR(e,o),a==="bullet"&&rT(e,o)}if(!o)return null;let i=r?sN(e?.point_info,tp(o),t.at("point_info"),n,r):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function zp(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${pm(n,t-1).trimEnd()}\u2026`:n}function RR(e){let t=Array.isArray(e.series)?e.series:[],n=Su(e.kind),r=typeof e.unit=="string"?e.unit:void 0,a=n==="range",o=t;if(a&&Array.isArray(e.points)){let u=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(u.points)&&!Array.isArray(u.low)&&!Array.isArray(u.high)&&(o=[{...u,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(u=>u&&(Array.isArray(u.data)||a&&(Array.isArray(u.low)||Array.isArray(u.high)||Array.isArray(u.points)))).slice(0,ep(n)).map((u,c)=>a?YR(u,i):HR(u,c,n,r));if(a&&!i.length&&l[0]?.span?.length){let u=o[0]?.points;i=l[0].span.map((c,p)=>{let d=Array.isArray(u)?u[p]:void 0,h=d&&typeof d=="object"?d.label??d.x:void 0;return h==null?`Point ${p+1}`:String(h)})}if(!i.length||!l.length||l.every(u=>u.data.every(c=>c===null)))return null;if(n==="pie"||n==="donut"){let u=_2(i,l[0].data);if(!u.x.length)return null;i=u.x,l=[{...l[0],data:u.data}]}let s=us(e,n,i,l,r);return(n==="pie"||n==="donut")&&$R(s,e,i),s}function BR(e,t,n){let r=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=r[0]&&typeof r[0]=="object"?r[0]:{};Array.isArray(l.points)||(r=[{...l,points:e.points},...r.slice(1)])}if(!r.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let a=U(r,ep(t),n,`${t} series`).map((l,s)=>t==="scatter"?UR(l,s,n):jR(l,n));if(t==="scatter")return Nu(a).length?us(e,t,[],a,e.unit):n.drop("scatter needs a point with a number on both scales");let o=a[0].points??[];if(np(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return us(e,t,i,a,e.unit)}function OR(e,t){let n=Array.isArray(e.series)?e.series:[],r=n[0]&&typeof n[0]=="object"?n[0]:null,a=r&&Array.isArray(r.data)?r.data:null,o=a?a.map(l=>L(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=us(e,"gauge",[],[{data:[o]}],e.unit);return rT(e,i),i}function zR(e,t){let n=Array.isArray(e.series)?e.series:[],r=Array.isArray(e.x)?e.x.map(String):[],a=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>L(l)).filter(l=>l!==null),label:r[i]})).filter(o=>o.data.length).slice(0,ep("box"));return a.length?us(e,"box",a.map((o,i)=>o.label??o.name??`Group ${i+1}`),a.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function _R(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let a=(Array.isArray(e.series)?e.series:[]).find(c=>c&&Array.isArray(c.data)),o=n.map((c,p)=>L(a?.data?.[p])),i=Array.isArray(e.change)?n.map((c,p)=>L(e.change[p])):null;i&&!i.some(c=>c!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(c=>c!==null&&c<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(c=>c!==null&&c>0))&&(o=i.map(c=>c===null?null:Math.abs(c)),s="move"),!o||!o.some(c=>c!==null&&c>0))return t.drop("a treemap needs a positive size or a change");let u=us(e,"treemap",n,[{name:typeof a?.name=="string"?a.name:void 0,data:o}],e.unit);return i&&(u.change=i,u.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(u.sizeBy=s)),u}function DR(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((r,a)=>zp(e.labels[a],40)??"");n.some(Boolean)&&(t.labels=n)}function rT(e,t){for(let n of["min","max","target"]){let r=L(e[n]);r!==null&&(t[n]=r)}if(Array.isArray(e.bands)){let n=e.bands.map(r=>L(r)).filter(r=>r!==null);n.length&&(t.bands=n)}}function us(e,t,n,r,a){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:r,unit:typeof a=="string"?a:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=zp(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=zp(e.xLabel,40),s=zp(e.yLabel,40),u=Ci(o);if(l&&u!=="hbar"&&(o.xLabel=l),s&&u!=="hbar"&&(o.yLabel=s),u==="hbar"){let c=l??s;c&&(o.xLabel=c)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&LR(o),o}function LR(e){let t=e.series[0]?.data??[],n=e.x.map((r,a)=>a).sort((r,a)=>{let o=t[r]??null,i=t[a]??null;return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a});e.x=n.map(r=>e.x[r]),e.series=e.series.map(r=>({...r,data:n.map(a=>r.data[a]??null)}))}function $R(e,t,n){let r=t.center;if(r&&typeof r=="object"){let i=typeof r.label=="string"?r.label.trim().slice(0,24):"",l=typeof r.value=="string"?r.value.trim().slice(0,12):typeof r.value=="number"&&isFinite(r.value)?String(r.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let a=t.x[t.highlight];if(typeof a>"u")return;let o=n.indexOf(String(a));o<0||(e.highlight=o)}function HR(e,t,n,r){let a=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let u=L(s);return u!==null&&n==="histogram"&&u<0?null:u}),i=typeof e.unit=="string"?e.unit:void 0,l=z2(n,t,i,e.axis,r);return{name:a,data:o,unit:i,right:l}}function UR(e,t,n){let r=Array.isArray(e?.points)?e.points:[],a=U(r,MR,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=IR(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function IR(e,t){let n=L(e?.x);return n===null?t.drop("a point needs a number on both scales"):_({x:n,y:L(e?.y),label:D(e?.label,40)})}function jR(e,t){let r=(Array.isArray(e?.points)?e.points:[]).flatMap((a,o)=>{let i=GR(a,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function GR(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):_({label:D(e.label,40),value:L(e.value),total:e.total===!0?!0:void 0})}function YR(e,t){let n=Array.isArray(e.points)?e.points:null,r=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),a=r?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:a},(d,h)=>{let f=r&&n[h]&&typeof n[h]=="object"?n[h]:null,x=L(r?f?.low:o[h]),v=L(r?f?.high:i[h]),b=L(r?f?.now:l[h]);return x===null||v===null?{low:null,high:null,now:b}:x<=v?{low:x,high:v,now:b}:{low:v,high:x,now:b}}),u=s.map(d=>d.low!==null&&d.high!==null?(d.low+d.high)/2:d.now),c=typeof e.name=="string"?e.name:void 0,p=typeof e.unit=="string"?e.unit:void 0;return{name:c,data:u,unit:p,right:!1,span:s}}var qR=2,XR=60,VR=1e15;function aT(e){let t=L(e.value);t===null&&(t=D(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,r="previous"in e,a=KR(e.change_unit,n,r),o=r?FR(e.previous,t,a):L(e.change);o!==null&&Math.abs(o)>=VR&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:a};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=ZR(e.trend);return l&&(i.trend=l),i}function KR(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function FR(e,t,n){let r=L(e);if(r===null||typeof t!="number")return null;let a=t-r;return n==="pt"?a:r===0?null:a/Math.abs(r)*100}function ZR(e){if(!Array.isArray(e))return;let t=e.slice(-XR).map(r=>L(r));return t.filter(r=>r!==null).length>=qR?t:void 0}function oT(e,t,n,r){if(!Array.isArray(e.items))return t.drop("kpis needs items");let a=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}a.push({...aT(o),...Xe(o,t.at("items").at(i),n,r)})}),a.length?{type:"kpis",items:U(a,4,t,"items")}:t.drop("kpis has no item with a label")}function Dp(e,t){let n=M([e.label,e.title],40);return n?{type:"stat",...aT({...e,label:n})}:t.drop("stat needs a label")}var QR=["web","file","tool","derived"],iT=32,WR=/^(\d{4}-\d{2}-\d{2})/;function Qo(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function PR(e){let t=Qo(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function JR(e,t){let n=Qo(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let r=QR.find(s=>s===e?.kind),a=WR.exec(Qo(e?.accessed,32)??"")?.[1],o={label:n},i=PR(e?.url),l=Qo(e?.note,160);return i&&(o.url=i),r&&(o.kind=r),a&&(o.accessed=a),l&&(o.note=l),o}function Lp(e,t){let n=Qo(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((u,c)=>JR(u,t.at("items").at(c))).filter(u=>u!==null).slice(0,iT);if(e.items.length>iT&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let r=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Qo(l.name??l.title??l.label,80)&&r.push(l);let a=Qo(e.text,500)??"";if(a||(a=r.map(l=>Qo(l.name??l.title??l.label,80)).join(" \xB7 ")),!a)return t.drop("source needs text");let i=[e.url,...r.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:a,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var xg=8,yg=30;function Hp(...e){return e.find(t=>typeof t=="string"&&!!t.trim())}function Up(...e){return Hp(...e)??kg(e.find(t=>typeof t=="boolean"||L(t)!==null))}var eB=["text","number","currency","percent","date","badge","link","bar","sources"],tB=["sum","avg","min","max","count"],cT=["accent","good","warn","neutral"];function kt(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function vg(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function dT(e){let t=vg(e,1/0);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function lT(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let r=kt(n)?Up(n.label,n.name,n.title):Up(n);if(!r)continue;let a={label:r},o=dT(kt(n)?n.url:void 0);o&&(a.url=o),t.push(a)}return t}function nB(e,t){let n=Array.isArray(e)?e.slice(0,xg):[],r=new Set,a=n.map((o,i)=>{if(!kt(o))return{id:`c${i}`,label:vg(o,40)??`Column ${i+1}`,kind:"text"};let l=M([o.label,o.title,o.name,o.id],1/0)??`Column ${i+1}`,s=Ip(o.id??o.key)||`c${i}`;r.has(s)&&(s=`${s}-${i}`),r.add(s);let u={id:s,label:l,kind:eB.find(f=>f===o.kind)??"text"},c=["left","right","center"].find(f=>f===o.align),p=cT.find(f=>f===o.tone),d=L(o.max),h=vg(o.unit,1/0);return c&&(u.align=c),p&&(u.tone=p),d!==null&&d>0&&(u.max=d),h&&(u.unit=h),u});return Array.isArray(e)&&e.length>xg&&t.drop("table keeps 8 columns"),a}function sT(e){return kt(e)?Hp(e.text,e.label,e.value,e.number):Hp(e)}function wg(e,t){if(kt(e)){let r=L(e.value??e.number),o={text:Up(e.text,e.label,e.value,e.number)};r!==null&&(o.value=r);let i=dT(e.url??e.href);i&&(o.url=i);let l=cT.find(s=>s===e.tone);return l&&(o.tone=l),o.text||o.value!==void 0?o:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=Up(e);return n?{text:n}:null}function Ip(e){return typeof e=="string"?e.trim().replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase():""}function rB(e){if(typeof e=="string"){let t=/^[ \t\r\n]*([+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]+)?)[ \t\r\n]*$/.exec(e);if(!t)return"unreadable";let n=t[1].replaceAll(",",""),[r,a]=n.split(".");if(Math.abs(Number(r))===Number.MAX_SAFE_INTEGER&&/[1-9]/.test(a??""))return"unreadable";e=Number(n)}return typeof e=="number"&&Math.abs(e)<=Number.MAX_SAFE_INTEGER?e:"unreadable"}function $p(e){return{text:e,gap:e}}function aB(e,t){let n=new Set,r;for(let i of e){let l=kt(i)?["value","number"].filter(s=>Object.hasOwn(i,s)).map(s=>i[s]):[];for(let s of l.length?l:[i])s!==null&&(n.add(rB(s)),r??=i)}if(n.size>1)return $p("conflict");let[a]=n;if(a===void 0)return $p(e.length?"null":"missing");if(a==="unreadable")return $p(a);let o=wg(r,t);return{...o,text:o?.text||String(a),value:a}}function oB(e,t,n,r){let a=Object.create(null),o=kt(e)?e.sources??e.sourceIds:void 0,i=lT(o),l=kt(e)&&Object.hasOwn(e,"cells")?e.cells:{},s=[...Object.entries(kt(l)?l:{}),...Object.entries(kt(e)?e:{}).filter(([u])=>u!=="cells")].map(([u,c])=>({value:c,owners:t.filter((p,d)=>Ip(u)===p.id||u===n[d])}));return t.forEach((u,c)=>{let p=s.filter(x=>x.owners.includes(u)),d=p.map(x=>x.value);if(Array.isArray(e)&&c<e.length&&d.push(e[c]),u.kind==="sources"){for(let x of d)Array.isArray(x)&&x===o||i.push(...lT(Array.isArray(x)?x:[x]));return}let h=d.find(x=>x!=null),f=["number","currency","percent","bar"].includes(u.kind);if(f||r.some(x=>x.column===u.id)){kt(l)||d.push({});let x=p.some(b=>b.owners.length>1)?$p("conflict"):aB(d,u);if(f){let b=new Set;for(let g of d){let y=x.gap?sT(g):kt(g)&&Hp(g.text,g.label);y&&b.add(y)}b.size&&(x.note=[...b].join(`
`));let m=x.gap&&sT(h);m&&(x.qualification=m),a[u.id]=x;return}let v=x.gap?wg(h,u):null;a[u.id]=v?{...v,value:void 0,gap:x.gap}:x}else{let x=wg(h,u);x&&(a[u.id]=x)}}),{cells:a,sources:i}}function iB(e,t,n){if(!Array.isArray(e))return[];let r=[];return e.slice(0,4).forEach(a=>{let o=Ip(kt(a)?a.column:void 0),i=t.find(u=>u.id===o);if(!i){n.drop("aggregate points to an unknown column");return}let l=tB.find(u=>u===(kt(a)?a.op:void 0));if(!l)return n.drop("unknown aggregate operation");let s=M([kt(a)?a.label:void 0,i.label],40)??l;r.push({column:i.id,op:l,label:s})}),r}function lB(e,t,n,r,a){let o=Array.isArray(e.columns)&&e.columns.some(f=>kt(f)&&["number","currency","percent","bar"].some(x=>f.kind===x));if(e.interactive===!0||o||e.aggregates?.length){let f=e.interactive===!0?"interactive":"numeric table",x=Array.isArray(e.columns)?e.columns.map(v=>kt(v)&&Ip(v.id)):[];if(!x.every(Boolean))return t.drop(`${f} needs a column object with an id for every column`);if(new Set(x).size!==x.length)return t.drop(`${f} needs a different id for every column`)}let i=nB(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=i.map((f,x)=>e.columns[x]?.label),s=Array.isArray(e.rows)?e.rows:[],u=i.some(f=>f.id==="info"),c=iB(e.aggregates,i,t.at("aggregates")),p=[];if(s.slice(0,yg).forEach((f,x)=>{let{cells:v,sources:b}=oB(f,i,l,c);if(Object.keys(v).length||b.length){let m=a&&!u&&Xe(f,t.at("rows").at(x),r,a);p.push({cells:v,sources:b,...m})}}),s.length>yg&&t.drop("table keeps 30 rows"),!p.length)return t.drop("table needs at least one row");let d=L(e.page),h=s.length!==p.length||e.columns.length!==i.length||e.truncated===!0||e.incomplete===!0;return _({type:"table",caption:n,structured:!0,columns:i,rows:p,incomplete:h?!0:void 0,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:d!==null&&d>=1&&d<=10?Math.floor(d):1,aggregates:c})}function jp(e,t,n=0,r){let a=M([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(kt)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return lB(e,t,a,n,r);let i=te([e.rows,e.data])??[],l=gg(te([e.columns,e.headers,e.header])),s=i;if(!l.length){let x=i[0];Array.isArray(x)?(l=gg(x),s=i.slice(1)):x&&typeof x=="object"&&(l=gg(Object.keys(x)))}if(!l.length)return t.drop("table needs columns");let u=l.length;l=U(l,xg,t.at("columns"),"columns");let c=[],p=!1;s.forEach((x,v)=>{let b=sB(x,l,t.at("rows").at(v));b&&(c.push(b.cells),p||=b.ambiguous)}),c.length||t.drop("table has no rows");let d=U(c,yg,t.at("rows"),"rows"),h=uB(e.highlight,l,d,t.at("highlight")),f=p||s.length!==d.length||u!==l.length||e.truncated===!0||e.incomplete===!0;return _({type:"table",columns:l,rows:d,highlight:h,caption:a,incomplete:f&&d.length?!0:void 0})}function gg(e){return e?e.map(t=>t&&typeof t=="object"?M([t.label,t.name,t.title],40)??"":typeof t=="string"?t:da(t,1/0)??""):[]}function sB(e,t,n){let r,a=!1;if(Array.isArray(e))r=e;else if(kt(e)){let i=new Map(Object.entries(e)),l=new Map;for(let s of Object.keys(e)){let u=s.toLowerCase();l.set(u,(l.get(u)??0)+1)}for(let s of Object.keys(e)){if(t.includes(s))continue;let u=s.toLowerCase(),c=t.filter(p=>p.toLowerCase()===u);c.length&&(c.length===1&&l.get(u)===1?i.set(c[0],e[s]):a=!0)}r=t.map(s=>i.get(s))}else return n.drop("row is not a list of cells");if(r.length>t.length)return n.drop(`row has ${r.length} cells, table has ${t.length} columns`);let o=r.map(kg);for(;o.length<t.length;)o.push("");return{cells:o,ambiguous:a}}function kg(e){return e===null?"\u2013":e===!0?"Yes":e===!1?"No":typeof e=="string"?e:da(e,1/0)??""}function uB(e,t,n,r){if(e==null)return;let a;if(L(e)!==null)a={row:e};else if(typeof e=="string")a=cB(e,t,n);else if(typeof e=="object"){L(e.row)!==null&&(a={row:e.row});let i=L(e.column)??L(e.col);!a&&i!==null&&(a={column:i})}if(!a){r.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in a?uT(a.row,n.length):uT(a.column,t.length))){r.drop("highlight is outside the table");return}return a}function cB(e,t,n){let r=kg(e).toLowerCase(),a=r?n.findIndex(l=>l[0].toLowerCase()===r):-1;if(a>=0)return{row:a};let o=D(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function uT(e,t){return Number.isInteger(e)&&e>=0&&e<t}var pT=1,hT=16,fT=32,bT=200,mT=8,Gp=100,gT=8,Yp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,Tg=new Set(["__proto__","prototype","constructor"]),dB=new Set(["fetch","tool","tools","include"]),Wo=Symbol("invalid expression"),pB=["xs","sm","md","lg"],hB=["muted","good","warn","bad","info"],fB=["number","slider","select","checkbox","text"],bB=["stat","bar","chart","table","source"];function ln(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Ag(e){return typeof e=="string"&&Yp.test(e)?e:void 0}function mB(e){return pB.includes(e)?e:void 0}function Cg(e){return hB.includes(e)?e:void 0}function xT(e,t){if(!ln(e))return t.drop("widget must be an object");if(e.version!==pT)return t.drop("widget version must be 1");let n=Ag(e.id);if(!n)return t.drop("widget needs an id");let r=M([e.title],120);if(!r)return t.drop("widget needs a title");let a=gB(e.data,t.at("data"));if(!a)return null;let o=xB(e.state,t.at("state"));if(!o)return null;let i=wB(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:a,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=cs(e.view,t.at("view"),l);return{type:"widget",version:pT,id:n,title:r,data:a,state:o,computed:i,view:s}}function gB(e,t){if(e==null)return{};if(!ln(e))return t.drop("widget data must be an object");let n=Sg(e,0);return n?t.drop(n):e}function Sg(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let r=Sg(n,t+1);if(r)return r}return null}if(!ln(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,r]of Object.entries(e)){if(dB.has(n))return`widget data can't carry "${n}"`;let a=Sg(r,t+1);if(a)return a}return null}function xB(e,t){if(e==null)return{};if(!ln(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>hT)return t.drop(`widget state keeps ${hT} entries`);let r={};for(let a of n){if(!Yp.test(a)||Tg.has(a))return t.at(a).drop("state name must be a letter, then letters, digits, _ or -");let o=yB(e[a],t.at(a));if(!o)return null;r[a]=o}return r}function yB(e,t){if(!ln(e))return t.drop("a state entry must be an object");let n=M([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let r=L(e.initial),a=L(e.min),o=L(e.max),i=L(e.step);return r===null||a===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):a>o?t.drop("a number's min is above its max"):r<a||r>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:r,min:a,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let r=L(e.maxLength);if(r===null||r<1||!Number.isInteger(r))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>r)return t.drop("a string's initial is longer than maxLength");let a={type:"string",label:n,initial:e.initial,maxLength:r},o=vB(e.options,r,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");a.options=o}return a}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function vB(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let r=[];for(let a of e){let o=D(a,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}r.includes(o)||r.push(o)}return r.length>24&&n.drop("options keeps 24 entries"),r.slice(0,24)}function wB(e,t){if(e==null)return{};if(!ln(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>fT)return t.drop(`widget computed keeps ${fT} entries`);let r={};for(let o of n){if(!Yp.test(o)||Tg.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=Op(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);r[o]=e[o]}let a=kB(r);return a?t.drop(`computed has a cycle through "${a}"`):r}function kB(e){let t=new Map,n=r=>{if(t.get(r)==="done")return null;if(t.get(r)==="open")return r;t.set(r,"open");for(let a of mg(e[r])){if(!Object.hasOwn(e,a))continue;let o=n(a);if(o)return o}return t.set(r,"done"),null};for(let r of Object.keys(e)){let a=n(r);if(a)return a}return null}function cs(e,t,n){let r=[];return e.forEach((a,o)=>{let i=SB(a,t.at(o),n);i&&r.push(i)}),r}function SB(e,t,n){if(!ln(e))return t.drop("an element must be an object");if(n.depth>mT)return t.drop(`widget elements nest ${mT} deep`);if(n.budget.used>=bT)return t.drop(`widget keeps ${bT} elements`);let r=Ag(e.id);if(!r)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(r))return t.drop(`element id "${r}" is used twice`);switch(n.seen.add(r),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return NB(e,t,n,r);case"text":return TB(e,t,r);case"number":return AB(e,t,r);case"badge":return CB(e,t,r);case"divider":return{kind:"divider",id:r};case"image":return EB(e,t,r);case"link":return MB(e,t,r);case"input":return RB(e,t,n,r);case"button":return BB(e,t,n,r);case"when":return _B(e,t,n,r);case"repeat":return DB(e,t,n,r);case"block":return LB(e,t,r);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function NB(e,t,n,r){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let a=cs(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:r,gap:mB(e.gap),children:a};if(e.kind==="grid"){let i=L(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function TB(e,t,n){let r=D(e.text,600),a=Yi(e.expr);return a===Wo?t.drop("text expression is malformed"):r===void 0&&a===void 0?t.drop("text needs text or an expression"):Mg({kind:"text",id:n,text:r,expr:a,tone:Cg(e.tone)})}function AB(e,t,n){let r=Yi(e.expr);return r===Wo?t.drop("number expression is malformed"):r===void 0?t.drop("number needs an expression"):Mg({kind:"number",id:n,expr:r,label:D(e.label,40),unit:D(e.unit,12),tone:Cg(e.tone)})}function CB(e,t,n){let r=D(e.text,40),a=Yi(e.expr);return a===Wo?t.drop("badge expression is malformed"):r===void 0&&a===void 0?t.drop("badge needs text or an expression"):Mg({kind:"badge",id:n,text:r,expr:a,tone:Cg(e.tone)})}function EB(e,t,n){let r=we(e.url);if(!r)return t.drop("image needs a literal https url");let a=D(e.alt,200);return a?{kind:"image",id:n,url:r,alt:a}:t.drop("image needs alt text")}function MB(e,t,n){let r=we(e.url);if(!r)return t.drop("link needs a literal https url");let a=D(e.text,80);return a?{kind:"link",id:n,text:a,url:r}:t.drop("link needs text")}function RB(e,t,n,r){let a=fB.includes(e.control)?e.control:null;if(!a)return t.drop("input control must be number, slider, select, checkbox or text");let o=Eg(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=a==="number"||a==="slider"?"number":a==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${a} input needs a ${l} state entry`);if(a==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(a==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=D(e.label,40);return s?{kind:"input",id:r,control:a,state:o,label:s}:t.drop("input needs a visible label")}function BB(e,t,n,r){let a=D(e.label,60);if(!a)return t.drop("button needs a label");let o=OB(e.action,t.at("action"),n);return o?{kind:"button",id:r,label:a,action:o}:null}function OB(e,t,n){if(!ln(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let r=Eg(e.state);if(!r||!Object.hasOwn(n.state,r))return t.drop("set needs a declared state name");let a=Yi(e.value);return a===Wo?t.drop("set value expression is malformed"):a===void 0?t.drop("set needs a value expression"):{op:"set",state:r,value:a}}if(e.op==="fill"){let r=D(e.message,300);if(!r)return t.drop("fill needs a message");if(De(r))return t.drop("a fill message can't start with / @ or ! or carry @-references");let a=zB(e.fields,n,t);return a?{op:"fill",message:r,fields:a}:null}return t.drop("a button action must be set, reset or fill")}function zB(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let r=[];for(let a of e){let o=Eg(a);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");r.includes(o)||r.push(o)}return r.length>gT?n.drop(`fill keeps ${gT} fields`):r}function _B(e,t,n,r){let a=Yi(e.test);if(a===Wo)return t.drop("when test expression is malformed");if(a===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:r,test:a,then:cs(e.then,t.at("then"),o),else:Array.isArray(e.else)?cs(e.else,t.at("else"),o):[]}}function DB(e,t,n,r){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let a=Yi(e.items);if(a===Wo)return t.drop("repeat items expression is malformed");let o=a===void 0?"":a.get;if(!Bp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=Ag(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>Gp&&t.drop(`repeat keeps the first ${Gp} items`);let s=i.slice(0,Gp);if(s.length&&!IB({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let u={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:r,items:a,key:l,template:cs(e.template,t.at("template"),u),empty:Array.isArray(e.empty)?cs(e.empty,t.at("empty"),u):[]}}function yT(e,t){let n=t.items.get,r=e.data[n.slice(5)];return Array.isArray(r)?r.slice(0,Gp):[]}function LB(e,t,n){if(!ln(e.spec))return t.drop("block needs a spec object");let r=e.spec.type;if(r==="include"||r==="widget")return t.drop(`widget can't embed ${r}`);if(!bB.includes(r))return t.drop("widget can embed stat, bar, chart, table or source");let a=r,o=$B(e.bindings,a,e.spec,t.at("bindings"));if(o===null)return null;let i=wT(e.spec);for(let l of Object.keys(o))Ng(i,l.split("/").slice(1),HB(a));return Rg(a,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${a} doesn't read`)}function $B(e,t,n,r){if(e===void 0)return{};if(!ln(e))return r.drop("bindings must be an object of pointer \u2192 expression");let a={};for(let[o,i]of Object.entries(e)){let l=UB(o,t);if(!l){r.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Yi(i);if(s===Wo){r.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){r.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){r.drop(`binding "${o}" points outside the ${t}`);continue}a[o]=s}return a}function HB(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function UB(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!ln(i[r]))return!1;let l=i[r].data;return Array.isArray(l)&&a<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[r];return Array.isArray(l)?Number(a)<l.length:ln(l)}}}return null}function Yi(e){if(e!==void 0)return Op(e)===null?e:Wo}function Eg(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return Yp.test(n)&&!Tg.has(n)?n:void 0}function Mg(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function vT(e,t,n,r){let a=wT(e),o=[];for(let[i,l]of Object.entries(t)){let s=Gi(l,n,r),u=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),u[0]!=="max"&&Ng(a,u,null);continue}let c=Ng(a,u,s.value);c&&o.push(`${i}: ${c}`)}return{spec:a,errors:o}}function Ng(e,t,n){let r=t[0];if(r==="value"||r==="max")return n===null?r!=="value"?"max needs a number":(e[r]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":r==="max"&&n<=0?"max must be above zero":(e[r]=n,null);if(r==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let a=e.series;if(!Array.isArray(a))return"the chart has no series";let o=a[Number(t[1])];return!ln(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(r==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(ln(i)){let l=ln(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function wT(e){return JSON.parse(JSON.stringify(e))}function Rg(e,t){let n=new Zl;switch(e){case"stat":return Dp(t,n);case"bar":return Zd(t,n);case"chart":return _p(t,n);case"table":return jp(t,n);case"source":return Lp(t,n)}}function Bg(e,t){if(!ln(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function IB(e,t){let n=new Set;for(let r of t){let a=Bg(e,r);if(a===null||n.has(a))return!1;n.add(a)}return!0}function Yu(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function Og(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Yu(n,n.initial):n.initial]))}var V=w(T(),1);function kT({block:e}){return(0,V.jsx)(jB,{block:e},e.id)}function jB({block:e}){let{fill:t}=(0,Cr.useContext)(ue),{chatActions:n}=(0,Cr.useContext)(J),r=qt(),a=`hb-widget-${(0,Cr.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,Cr.useState)(()=>Og(e.state)),l=(0,Cr.useMemo)(()=>nT(e.computed,{data:e.data,state:o}),[e,o]),s=c=>Object.hasOwn(e.computed,c)?{value:l.values[c],error:l.errors[c]??null}:void 0,u={block:e,remoteImages:r,chatActions:n,values:o,computed:l.values,uid:a,resolve:s,set:(c,p)=>i(d=>({...d,[c]:p})),reset:()=>i(Og(e.state)),fill:t};return(0,V.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:ds(e.view,u,null,[])})}function ds(e,t,n,r){return e.map(a=>(0,V.jsx)(Cr.Fragment,{children:GB(a,t,n,r)},`${r.join("/")}/${a.id}`))}function GB(e,t,n,r){let a={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>Gi(l??null,a,t.resolve),i=[...r,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,V.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:ds(e.children,t,n,i)});case"grid":return(0,V.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:ds(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,V.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,V.jsx)(F,{text:qp(l.value)}),l.error&&(0,V.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,V.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,V.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,V.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?Gr(l.value,e.unit):qp(l.value)}),l.error&&(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,V.jsxs)("div",{className:"hb-widget-badge",children:[(0,V.jsx)("span",{className:`hb-chip ${KB(e.tone)}`,children:qp(l.value)}),l.error&&(0,V.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,V.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,V.jsx)("figure",{className:"hb-image",children:(0,V.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,V.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,V.jsx)(Kd,{type:"link",text:e.text,url:e.url});case"input":return YB(e.state,e.control,e.label,t,i);case"button":return(0,V.jsx)("div",{className:"hb-widget-button",children:(0,V.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>XB(e.action,t,n,a),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,V.jsxs)(V.Fragment,{children:[ds(s,t,n,i),l.error&&(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=yT(t.block,e);return l.length?(0,V.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,u)=>{let c=Bg(e,s)??String(u),p=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,V.jsx)(Cr.Fragment,{children:ds(e.template,t,p,[...i,c])},c)})}):(0,V.jsx)(V.Fragment,{children:ds(e.empty,t,n,i)})}case"block":return(0,V.jsx)(FB,{spec:e.spec,bindings:e.bindings,scope:a,resolve:t.resolve})}}function YB(e,t,n,r,a){let o=r.block.state[e],i=`${r.uid}-${a.join("-")}`,l=r.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,V.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,V.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>r.set(e,s.target.checked)}),(0,V.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Yu(o,typeof l=="number"?l:o.initial);return(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsxs)("span",{className:"hb-widget-field-head",children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("span",{className:"hb-widget-value",children:Xt(s)})]}),(0,V.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:u=>{let c=Number(u.target.value);u.target.value!==""&&isFinite(c)&&r.set(e,Yu(o,c))}})]})}return o.type==="string"&&t==="select"?(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value),children:(o.options??[]).map(s=>(0,V.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,V.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,V.jsx)("span",{className:"hb-widget-label",children:n}),(0,V.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function qB(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Yu(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function XB(e,t,n,r){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(VB(e,t));return}let a=t.block.state[e.state];if(!a)return;let o=Gi(e.value,{...r,item:n},t.resolve);if(o.error||o.value===null)return;let i=qB(a,o.value);i!==null&&t.set(e.state,i)}function VB(e,t){let n=e.fields.map(r=>`${t.block.state[r]?.label??r}: ${qp(t.values[r])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function qp(e){return typeof e=="number"?Xt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function KB(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function FB({spec:e,bindings:t,scope:n,resolve:r}){let{spec:a,errors:o}=vT(e,t,n,r),i=Rg(e.type,a);return(0,V.jsxs)(V.Fragment,{children:[i&&ZB(i),o.map(l=>(0,V.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function ZB(e){switch(e.type){case"stat":return(0,V.jsx)(as,{item:e});case"bar":return(0,V.jsx)(Fd,{...e});case"chart":return(0,V.jsx)(ns,{spec:e.spec});case"table":return(0,V.jsx)(Ep,{...e});case"source":return(0,V.jsx)(os,{...e})}}var QB={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function ST(e,t){let n=M([e.tone,e.variant],20)?.toLowerCase()??"info",r=QB[n]??"info",a=M([e.title],80),o=lt([e.text,e.body,e.message,e.content],400);return!o&&a&&(o=a,a=void 0),o?_({type:"callout",tone:r,title:a,text:o}):t.drop("callout needs text")}var zg=w(I(),1);var Y=w(T(),1),WB={active:"good",done:"good",parked:"warn",archived:"neutral"},PB={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function AT(e){return e===2||e==="auto"}function CT({items:e,columns:t,shelves:n}){let r=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,Y.jsx)("div",{className:"hb-cards-shelves",children:n.map((a,o)=>(0,Y.jsx)(JB,{shelf:a,layout:r,path:`shelves.${o}.items`},o))}):(0,Y.jsx)(ET,{cards:e??[],layout:r,path:"items"})}function ET({cards:e,layout:t,path:n}){let r=AT(t)&&e.some(o=>o.span===2),a=(0,Y.jsx)("div",{className:r?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,Y.jsx)(eO,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||r?(0,Y.jsx)("div",{className:"hb-cards-frame",children:a}):a}function JB({shelf:e,layout:t,path:n}){return(0,Y.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,Y.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,Y.jsx)(ET,{cards:e.items,layout:t,path:n})]})}function eO({card:e,layout:t,id:n}){let{send:r}=(0,zg.useContext)(ue),{chatActions:a,externalResources:o}=(0,zg.useContext)(J),i=qe({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?f=>{f.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,u=e.action,c=e.secondary,d=["hb-card",e.span===2&&AT(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),h=(0,Y.jsxs)("article",{className:d,"aria-label":uO(e),onClick:l,children:[(0,Y.jsxs)("header",{className:"hb-card-head",children:[(0,Y.jsx)("div",{className:"hb-card-titles",children:(0,Y.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,Y.jsx)("span",{className:`hb-card-chip hb-tone-${WB[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,Y.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((f,x)=>(0,Y.jsx)("li",{className:"hb-card-tag",children:f},x))}),i.mark]}),s&&(0,Y.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,Y.jsx)(oO,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,Y.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((f,x)=>(0,Y.jsxs)("div",{className:"hb-card-metric",children:[(0,Y.jsx)("dt",{children:f.label}),(0,Y.jsxs)("dd",{className:Dg(f.value)?"hb-tone-neutral":`hb-tone-${f.tone??"neutral"}`,children:[(0,Y.jsx)("span",{className:"hb-card-value",children:f.value}),f.trend&&f.trend.length>1&&(0,Y.jsx)(lO,{values:f.trend})]})]},x))})]}),(0,Y.jsx)(tO,{card:e}),(0,Y.jsx)(rO,{card:e}),(e.freshness||e.stale||u||c)&&(0,Y.jsxs)("footer",{className:"hb-card-foot",children:[(0,Y.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,Y.jsx)("span",{className:"hb-card-stale",children:"stale"}),(u||c)&&(0,Y.jsxs)("span",{className:"hb-card-acts",children:[u&&(u.run?(0,Y.jsx)("button",{type:"button",className:"hb-card-action",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(u.run):void 0,children:u.label}):u.url?o?(0,Y.jsx)("a",{className:"hb-card-action",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,Y.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:u.label}):null),c&&(c.run?(0,Y.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(c.run):void 0,children:c.label}):c.url?o?(0,Y.jsx)("a",{className:"hb-card-secondary",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,Y.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:c.label}):null)]})]})]});return i.has?(0,Y.jsxs)(Y.Fragment,{children:[h,(0,Y.jsx)(Nr,{peek:i.peek})]}):h}function tO({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,r])=>r);return n.length?(0,Y.jsx)("dl",{className:"hb-card-facts",children:n.map(([r,a])=>(0,Y.jsxs)("div",{children:[(0,Y.jsx)("dt",{children:r}),(0,Y.jsx)("dd",{className:r==="trend"?nO(a):void 0,children:a})]},r))}):null}function nO(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),r=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":r?"good":"neutral"}`}function rO({card:e}){return e.needs?.text?(0,Y.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,Y.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):sO(e)?(0,Y.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,Y.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var aO={sm:52,md:64};function oO({ring:e}){let n=2*Math.PI*16,r=n/4*.9,a=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=PB[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=aO[i?"sm":"md"];return(0,Y.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,Y.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":TT(e),children:[(0,Y.jsx)("title",{children:TT(e)}),e.stages.map((s,u)=>{let c=e.at===u;return(0,Y.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:c?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:c?1:.55,strokeWidth:c?4.6:3,strokeLinecap:"round",strokeDasharray:`${r} ${n-r}`,transform:`rotate(${u*90-90} 20 20)`},u)})]}),(0,Y.jsx)("span",{className:"hb-card-ring-caption",title:a,children:a})]})}var MT=64,_g=20;function iO(e){let t=Math.min(...e),n=Math.max(...e),r=1.5,a=_g-2*r,o=l=>n===t?_g/2:r+(1-(l-t)/(n-t))*a,i=l=>l/(e.length-1)*MT;return e.map((l,s)=>`${s?"L":"M"}${NT(i(s))} ${NT(o(l))}`).join("")}function NT(e){return Math.round(e*10)/10}function lO({values:e}){return(0,Y.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${MT} ${_g}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Y.jsx)("path",{d:iO(e)})})}function Dg(e){return e.trim().toLowerCase()==="unknown"}function sO(e){let t=(e.metrics??[]).some(r=>Dg(r.value)),n=e.ring?.label?Dg(e.ring.label):!1;return t||n}function TT(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",r=e.label?`, health ${e.label}`:"";return`${t}${n}${r}`}function uO(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",r=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",a=e.stale?", stale":"";return`${e.title}${t}${n}${r}${a}`}var cO=14,dO=3,pO=3,hO=24,fO=["active","parked","done","archived"],bO=["good","warn","bad","neutral"],mO=2,gO=60;function Lg(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return bO.includes(t)?t:void 0}function xO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return fO.includes(t)?t:void 0}function yO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function BT(e,t,n,r){let a=te([e.items,e.cards]),o=a?OT(a,t.at("items"),n,r):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?vO(e.shelves,t.at("shelves"),n,r):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return _({type:"cards",columns:s,items:i,shelves:l})}function OT(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=wO(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(u=>u?.run&&De(u.run))){t.at(i).drop(vn);return}a.push({...l,...Xe(o,t.at(i),n,r)})}),a.length?U(a,cO,t,"cards"):[]}function vO(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?D(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?OT(o.items,t.at(i).at("items"),n,r):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}a.push({label:l,items:s})}),a.length?a:void 0}function wO(e){if(!e||typeof e!="object")return null;let t=D(e.title,80);return t?_({title:t,id:D(e.id,40),status:xO(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:SO(e.ring),metrics:NO(e.metrics),needs:CO(e.needs),freshness:D(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:AO(e.tags),action:RT(e.action),secondary:RT(e.secondary),owner:D(e.owner,40),milestone:D(e.milestone,60),trend:D(e.trend,20),budget:D(e.budget,40),arr:D(e.arr,40)}):null}function kO(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function SO(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(a=>typeof a=="string"&&a.trim()!=="").map(a=>a.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,r=yO(e.size);return _({stages:t,at:n,label:kO(e.label),tone:Lg(e.tone),size:r})}function NO(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let r=D(n.label,60),a=D(n.value,60)??(L(n.value)!==null?String(n.value):void 0);if(!(!r||a===void 0)&&(t.push(_({label:r,value:a,tone:Lg(n.tone),trend:TO(n.trend)})),t.length>=dO))break}return t.length?t:void 0}function TO(e){if(!Array.isArray(e))return;let t=e.map(L).filter(n=>n!==null);return t.length>=mO?t.slice(-gO):void 0}function AO(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let r=D(n,hO);if(r&&t.push(r),t.length>=pO)break}return t.length?t:void 0}function CO(e){if(!e||typeof e!="object")return;let t=D(e.text,160);return t?_({text:t,tone:Lg(e.tone)}):void 0}function RT(e){if(!e||typeof e!="object")return;let t=D(e.label,60);if(t)return _({label:t,run:D(e.run,300),url:t2(e.url)})}var $g=w(I(),1);var st=w(T(),1),EO={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},MO={todo:"neutral",doing:"good",blocked:"bad",done:"good"},RO={low:"neutral",med:"warn",high:"bad"};function zT({items:e,title:t}){let{send:n}=(0,$g.useContext)(ue),{chatActions:r}=(0,$g.useContext)(J);return(0,st.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,st.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,st.jsx)("ul",{className:"hb-task-list",children:e.map((a,o)=>(0,st.jsx)(BO,{task:a,id:`items.${o}`,onRun:r&&a.run?()=>n(a.run):void 0},o))})]})}function BO({task:e,id:t,onRun:n}){let r=qe({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),a=e.status??"todo",o=(0,st.jsxs)(st.Fragment,{children:[(0,st.jsx)("span",{className:`hb-task-box hb-tone-${MO[a]}`,"aria-hidden":"true",children:EO[a]}),(0,st.jsxs)("span",{className:"hb-task-text",children:[(0,st.jsx)("span",{className:`hb-task-title${a==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,st.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,st.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,st.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,st.jsx)("span",{className:`hb-task-prio hb-tone-${RO[e.priority]}`,children:e.priority})]}),e.note&&(0,st.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${a}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,st.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):r.has?(0,st.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:r.open,children:o}):(0,st.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,st.jsxs)("li",{className:r.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,r.mark,r.peek]})}var OO=40,zO=["todo","doing","blocked","done"],_O=["low","med","high"];function DO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return zO.includes(t)?t:void 0}function LO(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return _O.includes(t)?t:void 0}function _T(e,t,n,r){let a=Array.isArray(e.items)?e.items:void 0;if(!a)return t.drop("tasks needs items");let o=[];return a.forEach((i,l)=>{let s=i&&typeof i=="object"?D(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(De(i.run)){t.at("items").at(l).drop(vn);return}o.push(_({title:s,owner:D(i.owner,40),due:D(i.due,40),status:DO(i.status),priority:LO(i.priority),note:D(i.note,200),run:D(i.run,300),...Xe(i,t.at("items").at(l),n,r)}))}),o.length?_({type:"tasks",title:D(e.title,80),items:U(o,OO,t,"tasks")}):t.drop("tasks has no titled task")}var DT=w(I(),1);var Ja=w(T(),1);function LT({title:e,body:t,sources:n,model:r}){let{externalResources:a}=(0,DT.useContext)(J);return(0,Ja.jsxs)("figure",{className:"hb-result",children:[e&&(0,Ja.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Ja.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Ja.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Ja.jsx)("li",{children:a&&o.url?(0,Ja.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),r&&(0,Ja.jsxs)("div",{className:"hb-result-model",children:["by ",r]})]})}var $O=6;function $T(e,t){let n=D(e.body,2e3);if(!n)return t.drop("result needs body text");let r=Array.isArray(e.sources)?e.sources.map(a=>{let o=a&&typeof a=="object"?D(a.label,80):void 0;return o?_({label:o,url:we(a.url)}):null}).filter(Boolean).slice(0,$O):[];return _({type:"result",title:D(e.title,80),body:n,sources:r.length?r:void 0,model:D(e.model,60)})}var Hg=w(I(),1);var Vr=w(T(),1);function HT({items:e,title:t}){let{send:n}=(0,Hg.useContext)(ue),{chatActions:r}=(0,Hg.useContext)(J);return(0,Vr.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,Vr.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,Vr.jsx)("ul",{className:"hb-sug-list",children:e.map((a,o)=>(0,Vr.jsxs)("li",{className:"hb-sug",children:[(0,Vr.jsx)("span",{className:"hb-sug-text",children:a.text}),a.reason&&(0,Vr.jsx)("span",{className:"hb-sug-reason",children:a.reason}),(a.accept||a.skip)&&(0,Vr.jsxs)("span",{className:"hb-sug-actions",children:[a.accept&&(0,Vr.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.accept):void 0,children:"Accept"}),a.skip&&(0,Vr.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.skip):void 0,children:"Skip"})]})]},o))})]})}var HO=20;function UT(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let r=[];return n.forEach((a,o)=>{if(!a||typeof a!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=D(a.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(De(a.accept)||De(a.skip)){t.at("items").at(o).drop(vn);return}r.push(_({text:i,reason:D(a.reason,200),accept:D(a.accept,300),skip:D(a.skip,300)}))}),r.length?_({type:"suggestions",title:D(e.title,80),items:U(r,HO,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var IT=w(I(),1);var ge=w(T(),1),jT={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function Ug(e,t){let n=t?"done":e.state?jT[e.state]?.toLowerCase()??e.state:"not started",r=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${r}`}function GT({title:e,numbered:t,items:n,ticked:r,path:a,density:o}){let[i,l]=YO(a,r,n.length),s=(0,IT.useId)(),u=i.length,c=u===n.length,p=n.filter((b,m)=>!i.includes(m)),d=p.filter(b=>b.state==="blocked").length,h=p.filter(b=>b.state==="skipped").length,f=n.some(b=>b.state)?jO(n,i):-1,x=o==="compact"&&!n.some(b=>b.info?.length);function v(b,m){let g=i.includes(m),y=g?void 0:b.state,k=y?jT[y]:void 0,S=`${s}-label-${m}`,N=k?`${s}-state-${m}`:void 0,B=b.owner?`${s}-owner-${m}`:void 0,O=b.note?`${s}-note-${m}`:void 0,E=b.sourceIds?.length?`${s}-source-${m}`:void 0,H=[N,B,O,E].filter(Boolean).join(" ")||void 0,$=["hb-check",g?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)(UO,{item:b,id:`items.${m}`,children:(0,ge.jsxs)("button",{type:"button",role:"checkbox","aria-checked":g,"aria-current":f===m?"step":void 0,"aria-labelledby":S,"aria-describedby":H,onClick:()=>l(m),className:$.join(" ").trim(),children:[(0,ge.jsx)("span",{className:"hb-check-mark",children:g?(0,ge.jsx)(fe,{name:"check",size:13,stroke:3}):t?m+1:null}),(0,ge.jsxs)("span",{className:"hb-check-text",children:[(0,ge.jsxs)("span",{className:"hb-check-line",children:[(0,ge.jsx)("span",{className:"hb-check-label",id:S,children:(0,ge.jsx)(F,{text:b.text})}),k&&(0,ge.jsx)("span",{className:"hb-check-state",id:N,children:k}),b.owner&&(0,ge.jsx)("span",{className:"hb-check-owner",id:B,children:b.owner})]}),b.note&&(0,ge.jsx)("span",{className:"hb-check-note",id:O,children:b.note}),b.sourceIds?.length&&(0,ge.jsxs)("span",{className:"hb-check-source",id:E,children:["sources ",b.sourceIds.join(", ")]})]})]})},m)}return(0,ge.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,ge.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,ge.jsx)("span",{className:"hb-card-title",children:(0,ge.jsx)(F,{text:e})}),(0,ge.jsx)("span",{className:c?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:IO(u,n.length,d,h)})]}),(0,ge.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,ge.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${u/(n.length||1)})`}})}),x&&(0,ge.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((b,m)=>{let g=i.includes(m),y=g?void 0:b.state,k=["hb-check-seg",g?"hb-check-on":y?`hb-check-${y}`:"",f===m?"hb-check-pointer":""];return(0,ge.jsx)("button",{type:"button",role:"checkbox","aria-checked":g,"aria-current":f===m?"step":void 0,"aria-label":Ug(b,g),title:Ug(b,g),onClick:()=>l(m),className:k.join(" ").trim(),children:(0,ge.jsx)("span",{className:"hb-sr",children:Ug(b,g)})},m)})}),!x&&GO(n).map((b,m)=>b.label?(0,ge.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${m}`,children:[(0,ge.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${m}`,children:(0,ge.jsx)(F,{text:b.label})}),b.rows.map(({item:g,index:y})=>v(g,y))]},m):(0,ge.jsx)("div",{className:"hb-checklist-plain",children:b.rows.map(({item:g,index:y})=>v(g,y))},m))]})}function UO({item:e,id:t,children:n}){let r=qe({info:e.info,title:e.infoTitle??e.text,id:t});return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:r.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,r.mark]}),r.peek]})}function IO(e,t,n,r){let a=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",r?`${r} skipped`:""].filter(Boolean);return o.length?`${a}, ${o.join(", ")}`:a}function jO(e,t){let n=a=>!t.includes(a),r=e.findIndex((a,o)=>a.state==="active"&&n(o));return r>=0?r:e.findIndex((a,o)=>a.state==="pending"&&n(o))}function GO(e){let t=[];return e.forEach((n,r)=>{let a=t[t.length-1],o={item:n,index:r};n.group?a?.label===n.group?a.rows.push(o):t.push({label:n.group,rows:[o]}):a&&!a.label?a.rows.push(o):t.push({rows:[o]})}),t}function YO(e,t,n){let[r,a]=mr({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>M2(o,n),stored:o=>o});return[r,o=>a(E2(r,o))]}var qO="item state is pending, active, done, blocked or skipped",XO={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},VO=40;function qT(e,t,n,r){let a=KO(e,t,n,r);if(!a.length)return t.drop("checklist has no item with text");let o=U(a,VO,t,"items"),i=[],l=[];o.forEach((p,d)=>{i.push(_({text:p.text,group:p.group,id:p.id,state:p.state,owner:p.owner,note:p.note,sourceIds:p.sourceIds,info:p.info,infoTitle:p.infoTitle})),p.done&&l.push(d)});let s=e.numbered===!0||e.ordered===!0,u=M([e.title,e.label],80),c=ZO(e.density);return _({type:"checklist",title:u,numbered:s,items:i,ticked:l,path:t.path,density:c})}function KO(e,t,n,r){let a=[];return te([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let u=YT(l,void 0,t.at("items").at(s),n,r);u?a.push(u):t.at("items").at(s).drop("item has no text")}),(te([e.groups,e.sections])??[]).forEach((l,s)=>{let u=M([l?.label,l?.title,l?.name],60);(te([l?.items,l?.tasks])??[]).forEach((p,d)=>{let h=YT(p,u,t.at("groups").at(s).at("items").at(d),n,r);h?a.push(h):t.at("groups").at(s).at("items").at(d).drop("item has no text")})}),a}function YT(e,t,n,r,a){if(typeof e=="string"){let u=M([e],160);return u?{text:u,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=M([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=M([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=QO(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:M([e.owner],40),note:M([e.note],120),sourceIds:FO(e.sourceIds??e.sources,n),...Xe(e,n,r,a)}}function FO(e,t){if(!Array.isArray(e))return;let n=e.map(r=>typeof r=="string"&&r.trim()?r.trim().slice(0,40):void 0).filter(r=>r!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function ZO(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function QO(e,t){if(e!=null){if(typeof e=="string"){let n=XO[e.trim().toLowerCase()];if(n)return n}t.drop(qO)}}var Ig=w(I(),1);function XT(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var bt=w(T(),1);function VT({title:e,cards:t}){let n=qt(),[r,a]=(0,Ig.useState)(()=>t.map(()=>!1)),o=l=>a(s=>s.map((u,c)=>c===l?!u:u)),i=n&&t.some(l=>l.image);return(0,bt.jsxs)("div",{className:"hb-flip",children:[e&&(0,bt.jsx)("div",{className:"hb-card-title",children:e}),(0,bt.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":XT(t.length)},children:t.map((l,s)=>(0,bt.jsx)(WO,{card:l,place:`${s+1} of ${t.length}`,turned:r[s]===!0,onTurn:()=>o(s)},s))})]})}function WO({card:e,place:t,turned:n,onTurn:r}){let a=qt(),[o,i]=(0,Ig.useState)(!1),l=a&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,bt.jsx)("button",{type:"button",className:"hb-flip-card",onClick:r,"aria-pressed":n,"aria-label":s,children:(0,bt.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,bt.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,bt.jsx)("span",{className:"hb-flip-label",children:t}),(0,bt.jsx)("span",{className:"hb-flip-question",children:(0,bt.jsx)(F,{text:e.front})}),(0,bt.jsxs)("span",{className:"hb-flip-foot",children:[(0,bt.jsx)("span",{children:"Tap to turn"}),(0,bt.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,bt.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,bt.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,bt.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,bt.jsx)("span",{className:"hb-flip-answer",children:(0,bt.jsx)(F,{text:e.back})})]})]})})}var PO=140,JO=260;function KT(e,t){let n=Array.isArray(e.cards)?e.cards:[],r=[];return n.forEach((a,o)=>{let i=lt([a?.front,a?.question],PO),l=lt([a?.back,a?.answer],JO);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}r.push(_({front:i,back:l,image:we(a.image)}))}),r.length?_({type:"flip",title:D(e.title,60),cards:U(r,12,t,"cards")}):t.drop("flip has no cards")}var An=w(I(),1);function ps(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ZT(e,t,n){let r=t.left>=e.right-1||e.left>=t.right-1,a=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return r?[{x:e.right,y:a(e).y},{x:t.left,y:a(e).y}]:[{x:a(e).x,y:e.bottom},{x:a(t).x,y:t.top}];if(r){let l={x:a(e).x,y:e.top},s={x:a(t).x,y:t.top};return FT(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:a(e).y},i={x:t.right,y:a(t).y};return FT(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function FT(e,t,n,r=16){return Array.from({length:r+1},(a,o)=>{let i=o/r,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function jg(e,t,n,r){let a=e.map(c=>c.holds??[]),o=c=>c===void 0?-1:e.findIndex(p=>p.id===c),i=Gg(e,n),l=new Set,s=t.map(()=>0),u;for(let c of n.slice(0,r+1)){let p=o(c.node);p===0&&l.size&&(l=new Set,s=t.map(()=>0)),p>=0&&l.add(p);for(let[h,f]of Object.entries(c.holds??{})){let x=o(h);x>=0&&(a[x]=f)}let d=t.findIndex(h=>p>=h.from&&p<=h.to);if(d>=0){let h=t[d].count??1/0;s[d]=Math.min(h,Math.max(1,s[d])+(c.tick??0))}u=p>=0?p:void 0}return{holds:a,seen:i&&n.length?l:null,lit:u,layers:s}}function Gg(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var ie=w(T(),1),ez=88,tz=24,nz=16,rz=104,az=420,oz=260,iz=3e3,lz=[];function sz(e,t,n,r=!1){return e*(r?rz:ez)+(e-1)*tz+t*nz<=n}function uz(e,t){let n=[];for(let r=0;r<e;r++){let a=t.find(o=>o.from===r);a?(n.push({start:r,end:a.to,group:a}),r=a.to):n.push({start:r,end:r})}return n}function WT({id:e,title:t,direction:n,nodes:r,groups:a=[]}){let o=(0,An.useRef)(null),i=(0,An.useRef)(null),l=(0,An.useRef)([]),s=nn(o),[u,c]=(0,An.useState)(null),p=Zk(e),d=p?.steps??lz,h=(0,An.useMemo)(()=>jg(r,a,d,p?.at??0),[r,a,d,p?.at]),x=dz(p,r,a,h,i,l,o)??h,v=Gg(r,d),b=x.holds.some(N=>N.length>0),m=(0,An.useId)(),g=n==="down"||!sz(r.length,a.length,s,b),y=u===null?void 0:r[u],k=(N,B,O)=>(0,ie.jsxs)("li",{className:"hb-flow-step",children:[O&&(0,ie.jsx)(QT,{}),(0,ie.jsx)(pz,{node:N,chips:x.holds[B],lit:x.lit===B,idle:x.seen!==null&&!x.seen.has(B),open:u===B,panelId:m,boxRef:E=>{l.current[B]=E},onTap:()=>c(E=>E===B?null:B)})]},B);function S(N){N.key==="Escape"&&u!==null&&c(null)}return(0,ie.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:S,children:[t&&(0,ie.jsx)("div",{className:"hb-card-title",children:t}),(0,ie.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,ie.jsx)("ol",{className:`hb-flow-chain ${g?"hb-flow-down":"hb-flow-right"}`,children:uz(r.length,a).map(({start:N,end:B,group:O})=>O?(0,ie.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:B-N+1},children:[N>0&&(0,ie.jsx)(QT,{}),(0,ie.jsxs)("div",{className:"hb-flow-group",children:[(0,ie.jsxs)("div",{className:"hb-flow-group-head",children:[(0,ie.jsx)("span",{className:"hb-flow-group-label",children:O.label}),O.count!==void 0&&(0,ie.jsx)(cz,{layer:x.layers[a.indexOf(O)],count:O.count})]}),(0,ie.jsx)("ol",{className:"hb-flow-chain",children:r.slice(N,B+1).map((E,H)=>k(E,N+H,H>0))})]})]},N):(0,ie.jsx)(An.Fragment,{children:k(r[N],N,N>0)},N))}),v&&p&&(0,ie.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),y?.note&&(0,ie.jsxs)("div",{id:m,className:"hb-flow-panel",role:"region","aria-label":y.label,children:[(0,ie.jsx)("div",{className:"hb-flow-panel-title",children:y.label}),(0,ie.jsx)("p",{className:"hb-flow-note",children:(0,ie.jsx)(F,{text:y.note})})]})]})}function cz({layer:e,count:t}){return(0,ie.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function dz(e,t,n,r,a,o,i){let[l,s]=(0,An.useState)(null);return(0,An.useLayoutEffect)(()=>{let u=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,c=a.current;if(!e||!u||!(u.send||u.tick)||!c||typeof c.animate!="function"||ps()){s(null);return}let p=jg(t,n,e.steps,e.from),d=!0,h=null,f=v=>{let b=o.current[v],m=i.current?.getBoundingClientRect();if(!b||!m)return null;let g=b.getBoundingClientRect();return{left:g.left-m.left,top:g.top-m.top,right:g.right-m.left,bottom:g.bottom-m.top}},x=async(v,b,m)=>{let g=f(v),y=f(b);if(!g||!y)return d;let k=ZT(g,y,b<=v);c.style.opacity="1",h=c.animate(k.map(S=>({transform:`translate(${S.x}px, ${S.y}px)`})),{duration:m,easing:"ease-in-out",fill:"forwards"});try{return await h.finished,d}catch{return!1}finally{c.style.opacity="0"}};return s(p),(async()=>{let v=u.tick?n.findIndex(b=>r.lit!==void 0&&r.lit>=b.from&&r.lit<=b.to):-1;if(v>=0){let{from:b,to:m}=n[v],g=Math.min(oz,iz/(2*u.tick));for(let y=1;y<=u.tick;y++){let k=p.layers.map((S,N)=>N===v?Math.min(n[v].count??1/0,Math.max(1,S)+y):S);if(!await x(m,b,g)||(s({...p,lit:b,layers:k}),!await x(b,m,g)))return;s({...p,lit:m,layers:k})}}u.send&&p.lit!==void 0&&r.lit!==void 0&&!await x(p.lit,r.lit,az)||d&&s(null)})(),()=>{d=!1,h?.cancel()}},[e]),l}function pz({node:e,chips:t,lit:n,idle:r,open:a,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${a?" hb-flow-open":""}${r?" hb-flow-idle":""}`,u=t.length>0&&(0,ie.jsx)(hz,{chips:t},JSON.stringify(t)),c=(0,ie.jsxs)(ie.Fragment,{children:[e.icon&&(0,ie.jsx)("span",{className:"hb-flow-icon",children:(0,ie.jsx)(fe,{name:e.icon,size:14})}),(0,ie.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,ie.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":a,"aria-controls":a?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[c,(0,ie.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:a?"\u2212":"+"}),u]}):(0,ie.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[c,u]})}function hz({chips:e}){return(0,ie.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,ie.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function QT(){return(0,ie.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ie.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var fz=10,bz=3,mz=10,gz=16,xz="group needs a label and a run of node ids next to each other";function PT(e,t){let n=te([e.nodes,e.stages])??[],r=[],a=new Set;if(n.forEach((l,s)=>{let u=M([l?.label,l?.title,l?.name],40);if(!u){t.at("nodes").at(s).drop("node needs a label");return}let c=Do(l.id);c!==void 0&&a.has(c)&&(c=void 0),c!==void 0&&a.add(c);let p=Yg(l.holds,t.at("nodes").at(s).at("holds"));r.push(_({id:c,label:u,icon:_o(l.icon),note:M([l.note,l.text,l.description],280),holds:p}))}),r.length<2)return t.drop("flow needs at least 2 nodes");let o=U(r,fz,t,"nodes"),i=yz(e.groups,o,t);return _({type:"flow",id:Do(e.id),title:D(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function yz(e,t,n){if(!Array.isArray(e))return[];let r=[],a=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=D(o?.label,40),c=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(v=>v.id!==void 0&&v.id===x)),p=c[0],d=c.length>0&&c.every((x,v)=>x>=0&&x===p+v);if(!s||!d){l.drop(xz);return}if(c.some(x=>a.has(x))){l.drop("groups can't share nodes");return}c.forEach(x=>a.add(x));let h=L(o.count),f=h!==null&&Number.isInteger(h)&&h>=2&&h<=100?h:void 0;o.count!==void 0&&f===void 0&&l.drop("count is a whole number from 2 to 100; left out"),r.push(_({label:s,from:p,to:c[c.length-1],count:f}))}),U(r,bz,n,"groups")}function Yg(e,t){if(!Array.isArray(e))return;let n=[];for(let r of e){let a=da(r&&typeof r=="object"?r.text:r,gz);a!==void 0&&n.push(_({text:a,accent:r?.tone==="accent"?!0:void 0}))}return U(n,mz,t,"chips")}var Dt=w(I(),1);var e4=w(I(),1),qu=Object.freeze({status:null,record:null}),t4=()=>()=>{};function JT(e){return e==="pending"||e==="sent"||e==="unknown"}var Xp=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??qu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let r of[...this.listeners])if(this.listeners.has(r))try{r()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||JT(n.status)||n.status==="drafted"||n.status==="blocked")return null;let r={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:r}),r}finish(t,n,r,a,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:r,record:r==="sent"?a:null}),token:null};this.publish(t,i),r==="sent"&&this.active&&this.entries.get(t)===i&&o?.(a)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||JT(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:qu,token:null}),!0)}},Vp=(0,e4.createContext)(null);var vz=12,wz=60,kz=100,qg=80,Sz=80,Nz=40,n4=20,Tz=60,Xu=500,Az=["select","radio","checkbox","text","slider"],Cz=/^[A-Za-z_][\w-]{0,39}$/,Ez=["__proto__","constructor","prototype"],Mz={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function a4(e,t){let n=te([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let r=[];if(n.forEach((l,s)=>{let u=t.at("fields").at(s),c=Oz(l,u);if(c){if(r.some(p=>p.id===c.id)){u.drop(`field id "${c.id}" is used twice`);return}r.push(c)}}),!r.length)return t.drop("form has no usable field");let a=M([e.title,e.label],80),o=Rz(M([e.id,e.name],60),a),i=M([e.submit,e.button],24)??"Send";return _({type:"form",id:o,title:a,submit:i,fields:U(r,vz,t,"fields"),path:t.path})}function Rz(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function Bz(e,t=kz){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.lastIndexOf(" ");return`${(r>t/2?n.slice(0,r):n).trimEnd()}\u2026`}function Oz(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),r=Mz[n];if(!r)return t.drop(`field kind "${n}" isn't one of ${Az.join(", ")}`);let a=M([e.id,e.name,e.key],200);if(!a)return t.drop("field needs an id");if(!Cz.test(a))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(Ez.includes(a))return t.drop(`field id "${a}" is reserved`);let o=M([e.label,e.title],400),i=M([e.group,e.section],Nz),l=_({id:a,label:o?Bz(o):a,group:i,required:e.required===!0});if(r==="text")return Dz(e,n,l);if(r==="slider")return Lz(e,l,t);let s=_z(te([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${r} needs options`);let u=s.map(d=>d.value);if(r==="checkbox"){let d=zz(e.value).map(h=>String(h)).filter(h=>u.includes(h));return{...l,kind:r,options:s,value:[...new Set(d)]}}let c=qa([e.value,e.default]),p=c!==void 0&&u.includes(c)?c:void 0;return _({...l,kind:r,options:s,value:p})}function zz(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function _z(e,t){let n=[];for(let r of e){let a=!!r&&typeof r=="object",o=a?qa([r.value,r.id,r.label],qg):qa([r],qg);if(o===void 0||n.some(s=>s.value===o))continue;let i=(a?M([r.label,r.name],qg):void 0)??o,l=a?M([r.note,r.description],Sz):void 0;n.push(_({value:o,label:i,note:l}))}return U(n,wz,t,"options")}function Dz(e,t,n){let r=M([e.placeholder,e.hint],Tz),a=e.multiline===!0||t==="textarea",o=M([e.value,e.default],Xu);return _({...n,kind:"text",placeholder:r,multiline:a,value:o})}function Lz(e,t,n){let r=L(e.min)??0,a=L(e.max)??100;if(r>=a)return n.drop("slider needs min below max");let o=L(e.step),i=o!==null&&o>0?o:Wm((a-r)/100),l=Xg(L(e.value)??L(e.default)??r,r,a,i);return _({...t,kind:"slider",min:r,max:a,step:i,value:l,unit:M([e.unit],12),ends:$z(e.ends)})}function $z(e){if(!Array.isArray(e)||e.length!==2)return;let t=M([e[0]],n4),n=M([e[1]],n4);return t&&n?[t,n]:void 0}function Xg(e,t,n,r){let a=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((a-t)/r)*r);return Number(o.toFixed(Math.max(r4(r),r4(t))))}function r4(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Vu(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function o4(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function i4(e,t,n){return n?!1:e.fields.every(r=>!r.required||o4(t[r.id]))}function Hz(e,t){if(!o4(t??null))return"";if(e.kind==="slider")return Gr(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=r=>e.options.find(a=>a.value===r)?.label??r;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function Vg(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function l4(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((r,a)=>{Vg(e.fields,a)&&n.push(`\u2014 ${r.group} \u2014`),n.push(`${r.label}: ${Hz(r,t[r.id])||"(none)"}`)}),n.join(`
`)}function s4(e){return{sent:!0,values:{...e}}}function Kg(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,r=Vu(t);if(!n||typeof n!="object"||Array.isArray(n))return r;for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=c4(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function u4(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,r=Vu(t);for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=c4(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function c4(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?Xg(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=Xu?t:void 0;let n=e.options.map(r=>r.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(r=>t.includes(r)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var ne=w(T(),1);function d4(e){let{send:t,blockId:n,sessionScope:r}=(0,Dt.useContext)(ue),a=(0,Dt.useContext)(pa),{chatActions:o,completeDraftedForms:i}=(0,Dt.useContext)(J),l=(0,Dt.useContext)(Vp),s=(0,Dt.useContext)(Xa),u=(0,Dt.useContext)(ha),c=JSON.stringify(e),p=l!==null&&a!==null?JSON.stringify([u,a,c]):null,d=(0,Dt.useSyncExternalStore)(l?.subscribe??t4,()=>l!==null&&p!==null?l.getSnapshot(p):qu,()=>qu),[h,f]=mr({door:"identity",field:"~v",initial:()=>Vu(e),revive:j=>u4(j,e),stored:j=>j}),[x,v]=mr({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:j=>Kg(j,e)!==null?j:null,stored:j=>j}),b=x??d.record,[m,g]=(0,Dt.useState)(null),y=p===null?m:d.status,k=(0,Dt.useRef)(null),S=(0,Dt.useRef)(null),N=(0,Dt.useRef)({record:b,setRecord:v});(0,Dt.useLayoutEffect)(()=>{N.current={record:b,setRecord:v}});function B(j){k.current=j,g(j)}(0,Dt.useLayoutEffect)(()=>{let j={};return S.current=j,k.current==="pending"&&B("unknown"),()=>{S.current=null}},[n,r,a,c,o]);let O=b!==null,H=(b!==null?Kg(b,e):null)??h,$=O||y==="pending"||y==="unknown"||y==="sent",q=o&&!$&&!(y==="drafted"||y==="blocked")&&i4(e,H,O);function he(j,P){if(l!==null&&p!==null){if(N.current.record!==null||!l.edit(p))return;f({...H,[j]:P});return}N.current.record!==null||k.current==="pending"||k.current==="unknown"||k.current==="sent"||(k.current!==null&&B(null),f({...H,[j]:P}))}async function xe(){let j=S.current;if(!q||N.current.record!==null)return;let P=null;if(l!==null&&p!==null){if(P=l.begin(p),P===null)return}else{if(j===null||k.current==="pending"||k.current==="sent"||k.current==="unknown"||k.current==="drafted"||k.current==="blocked")return;B("pending")}let pn=s4(H),hn="unknown";try{let Or=await t(l4(e,pn.values));typeof Or=="string"&&Object.prototype.hasOwnProperty.call(jr,Or)&&(hn=Or)}catch{}if(l!==null&&p!==null&&P!==null){l.finish(p,P,hn,pn,s!==null&&e.path.length>0?Or=>{s.edit(e.path,Or)}:void 0);return}if(S.current===j){if(N.current.record!==null){B("sent");return}(hn==="sent"||hn==="drafted"&&i===!0&&l===null)&&N.current.setRecord(pn),B(hn)}}return(0,ne.jsxs)("form",{className:O?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":$,onSubmit:j=>{j.preventDefault(),xe()},onKeyDown:j=>{let P=j.target;j.defaultPrevented||j.key!=="Enter"||j.nativeEvent.isComposing||j.keyCode===229||j.altKey||j.ctrlKey||j.metaKey||j.shiftKey||!(P instanceof HTMLInputElement)||P.type!=="text"||P.form!==j.currentTarget||(j.preventDefault(),j.repeat||xe())},children:[e.title&&(0,ne.jsx)("div",{className:"hb-card-title",children:(0,ne.jsx)(F,{text:e.title})}),(0,ne.jsx)("fieldset",{disabled:$,children:e.fields.map((j,P)=>(0,ne.jsxs)("div",{children:[Vg(e.fields,P)&&(0,ne.jsx)("div",{className:"hb-form-group",children:(0,ne.jsx)(F,{text:j.group})}),(0,ne.jsx)(Uz,{field:j,value:H[j.id],onChange:pn=>he(j.id,pn)})]},j.id))}),(0,ne.jsxs)("div",{className:"hb-form-foot",children:[!o&&!O&&(0,ne.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),O&&(0,ne.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!O&&y!==null&&y!=="sent"&&(0,ne.jsx)("span",{className:"hb-form-note",role:"status",children:y==="pending"?"Sending\u2026":jr[y]}),(0,ne.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!q,onClick:j=>{j.preventDefault(),xe()},children:e.submit})]})]})}function Uz({field:e,value:t,onChange:n}){if(e.kind==="slider"){let r=typeof t=="number"?t:e.value;return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsxs)("span",{className:"hb-calc-head",children:[(0,ne.jsx)("span",{className:"hb-calc-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsx)("span",{className:"hb-calc-value",children:Gr(r,e.unit)})]}),(0,ne.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:r,onChange:a=>n(Number(a.target.value))}),e.ends&&(0,ne.jsxs)("span",{className:"hb-form-ends",children:[(0,ne.jsx)("span",{children:e.ends[0]}),(0,ne.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let a={className:"hb-input",value:typeof t=="string"?t:"",maxLength:Xu,placeholder:e.placeholder};return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),e.multiline?(0,ne.jsx)("textarea",{...a,rows:3,onChange:o=>n(o.target.value)}):(0,ne.jsx)("input",{type:"text",...a,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let r=e.options.find(a=>a.value===t);return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsxs)("select",{className:"hb-input",value:r?r.value:"",onChange:a=>n(a.target.value),children:[!r&&(0,ne.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(a=>(0,ne.jsx)("option",{value:a.value,children:a.label},a.value))]}),r?.note&&(0,ne.jsx)("span",{className:"hb-form-note",children:r.note})]})}return(0,ne.jsx)(Iz,{field:e,value:t,onChange:n})}function Iz({field:e,value:t,onChange:n}){let r=e.kind==="radio",a=r?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(r)return n(i.value);let l=a.includes(i.value)?a.filter(s=>s!==i.value):[...a,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,ne.jsxs)("div",{className:"hb-form-field",role:r?"radiogroup":"group","aria-label":e.label,children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(F,{text:e.label})}),(0,ne.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=a.includes(i.value);return(0,ne.jsxs)("button",{type:"button",role:r?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,ne.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Fp=w(I(),1);function p4(e){let t=1/0,n=-1/0;for(let r of e)for(let a of r)a!==null&&(t=Math.min(t,a),n=Math.max(n,a));return t===1/0?{low:0,high:0}:{low:t,high:n}}function h4(e,t,n){if(e===null)return"var(--hb-well)";let r,a;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));r=e<0?"--hb-warn":"--hb-good",a=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;r="--hb-accent",a=i===0?1:(e-t.low)/i}let o=Math.round(10+60*a);return`color-mix(in srgb, var(${r}) ${o}%, transparent)`}function Kp(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var Er=w(T(),1),jz=6;function f4({title:e,rows:t,cols:n,values:r,unit:a,scale:o}){let[i,l]=(0,Fp.useState)(null),s=p4(r),u=n.length<=jz;return(0,Er.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,Er.jsx)("div",{className:"hb-card-title",children:e}),(0,Er.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,Er.jsx)("span",{}),n.map((c,p)=>(0,Er.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:c},p)),t.map((c,p)=>(0,Er.jsxs)(Fp.Fragment,{children:[(0,Er.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:c}),n.map((d,h)=>{let f=r[p][h];return(0,Er.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:h4(f,s,o)},onClick:()=>l({row:p,col:h}),"aria-label":`${c}, ${d}: ${f===null?"no data":Kp(f,a)}`,children:u&&f!==null?Kp(f,a):""},h)})]},p))]}),i&&(0,Er.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,Er.jsx)("b",{children:Kp(r[i.row][i.col],a)})]})]})}var b4=12;function g4(e,t){let n=m4(e.cols),r=m4(e.rows),a=Array.isArray(e.values)?e.values:[];if(!n.length||!r.length||!a.length)return t.drop("heatmap needs rows, cols and values");let o=U(n,b4,t,"cols"),i=[],l=[];if(r.forEach((c,p)=>{let d=a[p];if(!Array.isArray(d)){t.at("values").at(p).drop(`no values for row "${c}"`);return}if(d.length<o.length){t.at("values").at(p).drop(`row "${c}" has ${d.length} values, the heatmap has ${o.length} columns`);return}i.push(c),l.push(o.map((h,f)=>L(d[f])))}),!i.length)return t.drop("heatmap has no usable row");let s=U(i,b4,t,"rows"),u=l.slice(0,s.length);return _({type:"heatmap",title:D(e.title,80),rows:s,cols:o,values:u,unit:D(e.unit,12),scale:Gz(e.scale,u)})}function m4(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let r=da(n,24);r!==void 0&&t.push(r)}return t}function Gz(e,t){return e==="sequential"||e==="diverging"?e:t.some(r=>r.some(a=>a!==null&&a<0))?"diverging":"sequential"}function x4(e,t,n,r){let a=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return a.forEach((i,l)=>{let s=we(i?.url)??we(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(_({url:s,caption:M([i.caption,i.alt,i.title],120),source:M([i.source,i.credit],60),...Xe(i,t.at("images").at(l),n,r)}))}),o.length?_({type:"images",title:D(e.title,60),images:U(o,12,t,"photos")}):t.drop("images has no https photo")}var Yz=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],qz=3,Xz=6,Vz=3;function Ku(e,t,n,r){let a=e.type,o=te([e.children,e.items,e.blocks,e.content])??[],l=n>(a==="section"||a==="columns"?0:1),s=l?n:n+1,u=[];if(o.forEach((d,h)=>{u.push(...r(d,t.at("children").at(h),s))}),!u.length)return t.drop(`${a} has no children it can draw`),[];let c=M([e.title,e.label],60);if(l)return t.drop(`${a} nested too deep; drawn in place`),a==="section"&&c?[{type:"heading",text:c},...u]:u;if(a==="section"){let d=e.collapsed===!0,h=c;return!h&&d&&(h="Details"),[_({type:"section",title:h,collapsed:d,children:u})]}if(a==="columns")return u.length===1?u:[{type:"columns",children:U(u,Vz,t,"children")}];let p=u.find(d=>Yz.includes(d.type));return a==="row"&&p?(t.drop(`a ${p.type} can't sit in a row; drawn as a stack`),u):u.length===1?u:a==="row"?(u=U(u,qz,t,"children"),[{type:"row",children:u}]):(u=U(u,Xz,t,"children"),[{type:"grid",children:u}])}var Kz=6,Fz=30,Zz=999;function Fg(e,t,n,r,a=!1){let o=te([e.tabs,e.items])??[],i=n>0||a,l=[];for(let s=0;s<o.length;s++){let u=Qz(o[s],t.at("tabs").at(s),n,r);if(u&&(l.push(u),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:U(l,Kz,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function Qz(e,t,n,r){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let a=M([e.label,e.title],Fz);if(!a)return t.drop("tab needs a label");let o=Wz(te([e.children,e.items,e.blocks,e.content])??[],t,n,r);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=Zz?{label:a,children:o,badge:i}:{label:a,children:o}}function Wz(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?a.push(...Fg(o,l,0,r,!0)):a.push(...r(o,l,n))}),a}var qi=w(I(),1);var eo=w(T(),1);function Pz(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function y4({labels:e,badges:t=[],panel:n}){let r=(0,qi.useContext)($o),a=(0,qi.useContext)(ha),[o,i]=mr({door:"identity",initial:()=>0,revive:p=>Number.isInteger(p)&&p>=0?p:null,stored:p=>p}),l=o<e.length?o:0,s=(0,qi.useRef)([]),u=(0,qi.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,eo.jsxs)("div",{className:"hb-tabs",children:[(0,eo.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:p=>{let d=Pz(l,e.length,p.key);d!==l&&(p.preventDefault(),i(d),s.current[d]?.focus())},children:e.map((p,d)=>(0,eo.jsxs)("button",{type:"button",role:"tab",id:`${u}-tab-${d}`,"aria-controls":`${u}-panel`,"aria-selected":d===l,tabIndex:d===l?0:-1,className:d===l?"hb-tab hb-tab-on":"hb-tab",ref:h=>{s.current[d]=h},onClick:()=>i(d),"aria-label":t[d]?`${p}, ${t[d]} open`:void 0,children:[(0,eo.jsx)(F,{text:p}),t[d]?(0,eo.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[d]}):null]},d))}),(0,eo.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${u}-panel`,"aria-labelledby":`${u}-tab-${l}`,children:r===null?Pa(n(l)):(0,eo.jsx)(ha.Provider,{value:`${a}/${l}`,children:Pa(n(l))})},l)]})}var Fu=w(I(),1);var v4=[1,3,8,4,6];function w4(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Zg(e.title)===null?"none":"initial"}function Zg(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function k4(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let r of t)n=(n*31+r.codePointAt(0))%1000003;return`var(--hb-chart-${v4[n%v4.length]})`}var ce=w(T(),1);function S4({title:e,ranked:t,items:n,max:r}){let a=n.some(i=>i.bar!==void 0),o=r??Math.max(0,...n.map(i=>i.bar??0));return(0,ce.jsxs)("div",{className:a?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,ce.jsx)("div",{className:"hb-list-heading",children:(0,ce.jsx)(F,{text:e})}),n.map((i,l)=>(0,ce.jsx)(Jz,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function Jz({item:e,rank:t,ceiling:n,id:r}){let{send:a}=(0,Fu.useContext)(ue),{externalResources:o,chatActions:i}=(0,Fu.useContext)(J),l=qt(),s=qe({info:e.info,title:e.infoTitle??e.title,id:r}),[u,c]=(0,Fu.useState)(!1),p=w4(e,t!==null,u||!l),d=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,h=(0,ce.jsxs)(ce.Fragment,{children:[t!==null&&(0,ce.jsx)("span",{className:"hb-list-rank",children:t}),p==="image"&&(0,ce.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),p==="icon"&&e.icon&&(0,ce.jsx)("span",{className:"hb-list-icon",children:(0,ce.jsx)(fe,{name:e.icon,size:17,stroke:2.2})}),p==="initial"&&(0,ce.jsx)("span",{className:"hb-list-initial",style:{background:k4(e.title)},"aria-hidden":"true",children:Zg(e.title)}),(0,ce.jsxs)("span",{className:"hb-list-body",children:[(0,ce.jsx)("span",{className:"hb-list-title",children:(0,ce.jsx)(F,{text:e.title})}),e.subtitle&&(0,ce.jsx)("span",{className:"hb-list-subtitle",children:(0,ce.jsx)(F,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,ce.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,ce.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,ce.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${d}%`}})}),e.value&&(0,ce.jsx)("span",{className:"hb-list-value",children:(0,ce.jsx)(F,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,ce.jsx)(e_,{})]});if(e.run||o&&e.url){let f=e.run,x=f?(0,ce.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>a(f):void 0,children:h}):(0,ce.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:h});return s.has?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:"hb-list-split",children:[x,s.mark]}),s.peek]}):(0,ce.jsxs)(ce.Fragment,{children:[x,s.peek]})}return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[h,s.mark]}),s.peek]})}function e_(){return(0,ce.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M9 6l6 6-6 6"})})}var Rr=w(I(),1);var Zp=w(I(),1);function Qp(e,t){let n=e.getContext?.("2d");if(!n)return null;let r=window.devicePixelRatio||1,a=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(a*r),e.height=Math.round(o*r),n.setTransform(r,0,0,r,0,0),{ctx:n,width:a,height:o}}function Xi(e,t){let n=e.style.color;e.style.color=`var(${t})`;let r=getComputedStyle(e).color;return e.style.color=n,r}function Wp(){let[e,t]=(0,Zp.useState)(0);return(0,Zp.useEffect)(()=>{let n=()=>t(o=>o+1),r=typeof MutationObserver>"u"?null:new MutationObserver(n);r?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let a=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return a?.addEventListener?.("change",n),()=>{r?.disconnect(),a?.removeEventListener?.("change",n)}},[]),e}var Mr={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function t_([e,t,n],r,a){let o=e*Math.cos(r)+n*Math.sin(r),i=-e*Math.sin(r)+n*Math.cos(r);return{x:o,y:t*Math.cos(a)-i*Math.sin(a),depth:t*Math.sin(a)+i*Math.cos(a)}}function N4(e,t,n,r,a,o){let i=e*Mr.thick+(e-1)*Mr.gap+Mr.open,l=Math.hypot(Mr.width,Mr.depth+Mr.pull),s=Math.min(a*.6/l,o*.9/(i*Math.cos(r)+l*Math.sin(r))),u=a*.36,c=o/2,p=([x,v,b])=>{let m=t_([x,v-i/2,b],n,r);return{x:u+m.x*s,y:c-m.y*s}},d=Mr.width/2,h=Mr.depth/2,f=0;return Array.from({length:e},(x,v)=>{let b=(t[v]??0)*Mr.pull,m=Mr.open*(t[v]??0)/2,g=f+m,y=g+Mr.thick;f=y+Mr.gap+m;let k=(E,H)=>({corners:E.map(p),strength:H}),S=[],N=Math.sin(n)>0?-d:d;Math.sin(n)!==0&&S.push(k([[N,g,b-h],[N,g,b+h],[N,y,b+h],[N,y,b-h]],.62)),S.push(k([[-d,g,b+h],[d,g,b+h],[d,y,b+h],[-d,y,b+h]],.5));let B=k([[-d,y,b-h],[d,y,b-h],[d,y,b+h],[-d,y,b+h]],.22);S.push(B);let O=B.corners.reduce((E,H)=>H.x>E.x?H:E);return{faces:S,label:{x:O.x+12,y:O.y+2}}})}function n_(e,t,n){let r=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let i=e[a],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(r=!r)}return r}function T4(e,t,n){for(let r=e.length-1;r>=0;r--)if(e[r].faces.some(a=>n_(a.corners,t,n)))return r;return null}var We=w(T(),1),A4=40,r_=28,a_=30,o_=340,i_={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},C4=e=>e*Math.PI/180;function E4({title:e,caption:t,layers:n}){let r=(0,Rr.useRef)(null),a=(0,Rr.useRef)([]),o=(0,Rr.useRef)(null),[i,l]=(0,Rr.useState)(0),[s,u]=(0,Rr.useState)(r_),c=l_(i,n.length),p=nn(r),d=Wp(),h=n[i],f=S=>l(Math.max(0,Math.min(n.length-1,S))),x=S=>u(N=>Math.max(-A4,Math.min(A4,N+S)));(0,Rr.useEffect)(()=>{let S=r.current,N=S&&Qp(S);!S||!N||(a.current=N4(n.length,c,C4(s),C4(a_),N.width,N.height),s_(N.ctx,S,N.width,N.height,a.current,n.map(B=>B.tone),n.map(B=>B.label),c))},[c,s,p,d,n]);function v(S){o.current={x:S.clientX,moved:0},S.currentTarget.setPointerCapture?.(S.pointerId)}function b(S){if(!o.current)return;let N=S.clientX-o.current.x;o.current={x:S.clientX,moved:o.current.moved+Math.abs(N)},x(N*.5)}function m(S){if(o.current&&o.current.moved<5){let N=S.currentTarget.getBoundingClientRect(),B=T4(a.current,S.clientX-N.left,S.clientY-N.top);B!==null&&f(B)}o.current=null}function g(S){let N={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>f(i+1),ArrowDown:()=>f(i-1)};N[S.key]&&(S.preventDefault(),S.stopPropagation(),N[S.key]())}function y(S){S.key!=="ArrowLeft"&&S.key!=="ArrowRight"||(S.preventDefault(),f(i+(S.key==="ArrowRight"?1:-1)))}let k=h.note?` ${h.note.replace(/\*\*/g,"")}`:"";return(0,We.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,We.jsx)("div",{className:"hb-card-title",children:e}),(0,We.jsxs)("div",{className:"hb-layers-body",children:[(0,We.jsxs)("div",{className:"hb-layers-stage",children:[(0,We.jsx)("canvas",{ref:r,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${h.label} pulled out, ${i+1} of ${n.length}.${k}`,onPointerDown:v,onPointerMove:b,onPointerUp:m,onPointerCancel:()=>{o.current=null},onKeyDown:g}),(0,We.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,We.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,We.jsxs)("div",{className:"hb-layers-side",onKeyDown:y,children:[(0,We.jsxs)("div",{className:"hb-steps-head",children:[(0,We.jsx)("div",{className:"hb-steps-title",children:h.label}),(0,We.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,We.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:h.note&&(0,We.jsx)("p",{className:"hb-steps-text",children:(0,We.jsx)(F,{text:h.note})})}),(0,We.jsx)("div",{className:"hb-steps-foot",children:(0,We.jsxs)("div",{className:"hb-steps-moves",children:[(0,We.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>f(i-1),children:"Back"}),(0,We.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>f(i+1),children:"Next"})]})}),(0,We.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((S,N)=>(0,We.jsx)("li",{children:(0,We.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":N===i,onClick:()=>f(N),children:S.label})},N))})]})]})]})}function l_(e,t){let[n,r]=(0,Rr.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),a=(0,Rr.useRef)(n);return a.current=n,(0,Rr.useEffect)(()=>{let o=Array.from({length:t},(u,c)=>c===e?1:0);if(ps()||typeof requestAnimationFrame!="function")return r(o);let i=a.current,l=performance.now(),s=requestAnimationFrame(function u(c){let p=Math.min(1,(c-l)/o_),d=p<.5?2*p*p:1-(-2*p+2)**2/2;r(o.map((h,f)=>(i[f]??0)+(h-(i[f]??0))*d)),p<1&&(s=requestAnimationFrame(u))});return()=>cancelAnimationFrame(s)},[e,t]),n}function s_(e,t,n,r,a,o,i,l){let s=Xi(t,"--hb-surface"),u=Xi(t,"--hb-ink"),c=Xi(t,"--hb-accent"),p=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,r),e.lineWidth=1,e.textBaseline="middle",a.forEach((d,h)=>{let f=(l[h]??0)>.5,x=f?c:Xi(t,i_[o[h]]);d.faces.forEach((v,b)=>{let m=b===d.faces.length-1;e.beginPath(),v.corners.forEach((g,y)=>y?e.lineTo(g.x,g.y):e.moveTo(g.x,g.y)),e.closePath(),e.shadowColor=c,e.shadowBlur=f&&m?18*(l[h]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=m&&f?.45:v.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=u,e.stroke()}),e.globalAlpha=f?1:.65,e.fillStyle=f?c:u,e.font=`${f?700:600} 12.5px ${p}`,e.fillText(i[h],d.label.x,d.label.y)}),e.globalAlpha=1}var u_=["blue","amber","green","violet","accent","grey"];function M4(e,t){let n=[];return(te([e.layers,e.levels])??[]).forEach((r,a)=>{let o=M([r?.label,r?.title,r?.name],24);if(!o)return t.at("layers").at(a).drop("layer needs a label");let i=u_.includes(r.tone)?r.tone:"blue";n.push(_({label:o,tone:i,note:M([r.note,r.text,r.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):_({type:"layers",title:D(e.title,80),caption:D(e.caption,200),layers:U(n,12,t,"layers")})}var c_=12;function R4(e,t,n,r){let a=te([e.items,e.rows]);if(!a)return t.drop("list needs items");let o=[];if(a.forEach((s,u)=>{let c=d_(s);if(!c){t.at("items").at(u).drop("row has no title");return}if(De(c.run)){t.at("items").at(u).drop(vn);return}o.push({...c,...Xe(s,t.at("items").at(u),n,r)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return _({type:"list",title:M([e.title],60),ranked:i,max:l,items:U(o,c_,t,"rows")})}function d_(e){if(typeof e=="string"){let o=M([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label],80),n=t??M([e.text],160);if(!n)return null;let r=t?e.text:void 0,a=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return _({title:n,subtitle:lt([e.subtitle,e.description,e.detail,e.note,r],160),value:p_(e,a),bar:a,icon:_o(e.icon),image:we(e.image),run:M([e.run],300),url:we(e.url)})}function p_(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let r=qa([e[n]],30);if(r!==void 0)return r}return t===void 0?void 0:qa([t],30)}var Z=w(T(),1);function h_(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let r=1;r<n.length;r++)if(e<n[r].at)return(r-1+(e-n[r-1].at)/(n[r].at-n[r-1].at))/(n.length-1);return 1}function f_(e,t,n){let r=e===null?"no data":A(e,n);if(t===null)return e===null?"no data / no data":`${r} / no data`;let a=A(t),o=A(t,n);return!n||o!==a&&o!==`${a} ${n}`?`${r} / ${o}`:`${e===null?r:A(e)} / ${a} ${n}`}function b_(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function m_(e,t,n="good",r=1/0){if(e===null)return n;let a=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!a.length)return n;let o=0,i;for(let l of a){let s=Math.min(l.at,r);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var fs=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),Vi=e=>`${Math.round(e*1e4)/100}%`;function g_(e,t){let n=[],r=0;for(let a of[...e].sort((o,i)=>o.at-i.at)){if(!a.tone)continue;let o=Math.max(r,fs(a.at,t));o>r&&n.push({from:r,to:o,tone:a.tone}),r=o}return n}function z4({title:e,value:t,goal:n,unit:r,steps:a,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:u=[]}){let c=s.length?s:[],p=c.length?[]:a,d=o==="circle"||o==="dashboard",h=d?fs(t,n):h_(t,n,p),f=b_(t,n),x=m_(t,c,l??"good",n??1/0);return(0,Z.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,Z.jsxs)("div",{className:"hb-progress-head",children:[(0,Z.jsx)("span",{className:"hb-progress-icon",children:(0,Z.jsx)(fe,{name:"trophy",size:19,stroke:2.2})}),(0,Z.jsx)("span",{className:"hb-card-title",children:e}),(0,Z.jsxs)("span",{className:"hb-progress-amount",children:[(0,Z.jsx)(fe,{name:"flame",size:15,stroke:2.2}),f_(t,n,r)]}),i&&!d&&(0,Z.jsxs)("span",{className:"hb-progress-pct",children:[f,"%"]})]}),d?(0,Z.jsx)(S_,{shape:o,share:h,percent:i?f:null,marks:c,segments:u,goal:n}):u.length?(0,Z.jsx)(v_,{segments:u,goal:n,unit:r}):p.length?(0,Z.jsx)(w_,{steps:p,value:t,share:h,unit:r}):(0,Z.jsx)(x_,{share:h,marks:c,goal:n,unit:r})]})}function x_({share:e,marks:t,goal:n,unit:r}){let a=g_(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:o,children:[a.map((l,s)=>(0,Z.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:Vi(l.from),width:Vi(l.to-l.from)}},s)),(0,Z.jsx)("span",{className:"hb-progress-fill",style:{width:Vi(e)}})]}),t.map((l,s)=>(0,Z.jsx)("span",{className:"hb-progress-mark",style:{left:Vi(fs(l.at,n))}},s)),(0,Z.jsx)(y_,{marks:t,goal:n,unit:r})]});return t.length?(0,Z.jsx)("div",{className:"hb-progress-line",children:i}):i}function y_({marks:e,goal:t,unit:n}){let r=e.filter(a=>a.label!==void 0);return r.length?(0,Z.jsx)("div",{className:"hb-progress-mark-labels",children:r.map((a,o)=>(0,Z.jsx)("span",{style:{left:Vi(Math.min(.96,Math.max(.04,fs(a.at,t))))},children:typeof a.label=="number"?A(a.label,n):a.label},o))}):null}function v_({segments:e,goal:t,unit:n}){let r=0,a=e.map((o,i)=>{let l=r;return r=Math.min(1,r+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:r-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:a.filter(o=>o.width>0).map(o=>(0,Z.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:Vi(o.left),width:Vi(o.width)}},o.key))}),a.some(o=>o.label)&&(0,Z.jsx)("div",{className:"hb-legend",children:a.filter(o=>o.label).map(o=>(0,Z.jsxs)("span",{className:"hb-legend-item",children:[(0,Z.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,Z.jsx)("span",{className:"hb-legend-value",children:A(o.value,n)})]},o.key))})]})}function w_({steps:e,value:t,share:n,unit:r}){let a=e.length,o=`${50/a}%`,i=(a-1)/a*100;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:"hb-progress-nodes",children:[(0,Z.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,Z.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let u=t!==null&&t>=l.at;return(0,Z.jsx)("span",{className:u?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/a*100}%`},children:(0,Z.jsx)(fe,{name:u?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,Z.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${a}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,Z.jsx)("span",{children:typeof l.label=="number"?A(l.label,r):l.label},s))})]})}var hs=50;function B4(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function k_(e){return 2*Math.PI*hs*(e==="dashboard"?270/360:1)}function O4(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function S_({shape:e,share:t,percent:n,marks:r,segments:a,goal:o}){let i=k_(e),l=e==="dashboard"?(0,Z.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,Z.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:hs}),s=0,u=a.map(c=>{let p=s;return s=Math.min(1,s+(o===null?0:Math.max(0,c.value/o))),{from:p,to:s,tone:c.tone??"good"}});return(0,Z.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,Z.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,u.length?u.filter(c=>c.to>c.from).map((c,p)=>(0,Z.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${c.tone}`,cx:"60",cy:"60",r:hs,transform:O4(e),strokeDasharray:`${i*(c.to-c.from)} ${i}`,strokeDashoffset:-i*c.from},p)):(0,Z.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:hs,transform:O4(e),strokeDasharray:`${i*t} ${i}`}),r.map((c,p)=>{let[d,h]=B4(fs(c.at,o),hs-9,e),[f,x]=B4(fs(c.at,o),hs+9,e);return(0,Z.jsx)("line",{className:"hb-progress-ring-mark",x1:d,y1:h,x2:f,y2:x},p)})]}),n!==null&&(0,Z.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var N_={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},T_={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function Qg(e){return typeof e=="string"?N_[e.toLowerCase()]:void 0}function A_(e){return typeof e=="string"?T_[e.toLowerCase()]:void 0}function C_(e,t){let n=D(e?.label,28)??L(e?.label),r=L(e?.at);return n==null||r===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:r}}function E_(e,t){let n=L(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let r=D(e?.label,28)??L(e?.label);return _({at:n,label:r===null?void 0:r,tone:Qg(e?.tone)})}function M_(e,t){let n=L(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):_({value:n,label:D(e?.label,28),tone:Qg(e?.tone)})}function _4(e,t){let n=D(e.title,40);if(!n)return t.drop("progress needs a title");let r=L(e.value);if(r===null&&e.value!==null)return t.drop("progress needs a numeric value");let a=L(e.goal);if(a===null&&e.goal!==null||a!==null&&a<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((p,d)=>{let h=E_(p,t.at("thresholds").at(d));h&&o.push(h)}),o.sort((p,d)=>p.at-d.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((p,d)=>{let h=C_(p,t.at("steps").at(d));h&&l.push(h)}),l.sort((p,d)=>p.at-d.at));let u=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((p,d)=>{let h=M_(p,t.at("segments").at(d));h&&u.push(h)}),_({type:"progress",title:n,value:r,goal:a,unit:D(e.unit,12),shape:A_(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:Qg(e.tone),steps:U(l,6,t,"checkpoints"),thresholds:o.length?U(o,6,t,"thresholds"):void 0,segments:u.length?U(u,5,t,"segments"):void 0})}var D4=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,R_=4,B_=8,O_=3,z_=1e3,__=60,D_=10;function L4(e,t){let n=L_(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let r=new Set([n.name]),a=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[c,p]of Object.entries(o)){let d=L(p);if(!D4.test(c)||Ho(c)||r.has(c)||d===null){t.at("values").drop(`value "${c}" left out: a new name and a number, please`);continue}r.add(c),a.push([c,d])}let i=[];(te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=Qm(c,t.at("inputs").at(p));if(d){if(r.has(d.id))return t.at("inputs").at(p).drop(`name "${d.id}" is used twice`);r.add(d.id),i.push(d)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((te([l.piles,l.series,e.piles,e.series])??[]).forEach((c,p)=>{let d=$_(c,r,t.at("view").at("piles").at(p));d&&s.push(d)}),!s.length)return t.drop("simulate has no pile it can work out");let u=L(l.per);return _({type:"simulate",title:M([e.title],80),t:n,inputs:U(i,R_,t,"inputs"),values:U(a,B_,t,"values"),view:l.kind==="chart"?"chart":"dots",per:u!==null&&u>0?u:void 0,start:D(l.start,40),piles:U(s,O_,t,"piles"),unit:D(e.unit,12),source:D(e.source,120)})}function L_(e){if(!e||typeof e!="object")return null;let t=D(e.name,24),n=L(e.to);if(!t||!D4.test(t)||Ho(t)||n===null||n<=0)return null;let r=L(e.step),a=Math.max(r!==null&&r>0?r:1,n/z_),o=L(e.speed),i=o!==null&&o>0?Math.min(__,n/o):D_;return _({name:t,to:n,step:a,unit:D(e.unit,12),seconds:i})}function $_(e,t,n){let r=M([e?.name,e?.label],40),a=M([e?.formula,e?.expr],300);if(!r||!a)return n.drop("pile needs a name and a formula");try{let o=fa(ba(a)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return _({name:r,formula:a,adds:M([e.adds],40)})}var un=w(I(),1);var Zu=w(I(),1);function Wg(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function $4(e,t){let n=[];for(let r=0;r*t<=e+1e-9;r++)n.push(Wg(r*t,t));return n}function Pp(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function H4(e,t){return t>0?e!==void 0&&t/e<=600?e:Pp(t/(e===void 0?150:600)):e??1}function U4(e,t,n,r){let o=[t,...n.slice(0,r+1)].findIndex(i=>e<i);return o<0?r+1:o}var sn=w(T(),1),H_=280,U_=14;function I4({piles:e,amounts:t,start:n,per:r,most:a,playing:o,unit:i,label:l}){let s=t.map(p=>Math.max(0,Math.round((p??0)/r))),u=Math.max(0,Math.round(n/r)),c=Math.max(1,...a.map(p=>Math.round(p/r)));return(0,sn.jsxs)(sn.Fragment,{children:[(0,sn.jsx)("div",{className:"hb-sim-piles",children:e.map((p,d)=>(0,sn.jsx)(I_,{k:d,name:p.name,amount:t[d],counts:s,startDots:u,tallest:c,playing:o,unit:i},d))}),(0,sn.jsxs)("div",{className:"hb-legend",children:[(0,sn.jsxs)("span",{className:"hb-legend-item",children:[(0,sn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(0)}}),`${l??"Start"} (a dot is ${A(r,i,{full:!0})})`]}),e.map((p,d)=>(0,sn.jsxs)("span",{className:"hb-legend-item",children:[(0,sn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(d+1)}}),p.adds??p.name]},d))]})]})}function I_({k:e,name:t,amount:n,counts:r,startDots:a,tallest:o,playing:i,unit:l}){let s=(0,Zu.useRef)(null),u=(0,Zu.useRef)([]),c=nn(s),p=Wp(),d=r[e],h=Math.max(20,Math.floor(c/U_)),f=c/h,x=Math.ceil(o/h)*f,v=n===null?"\u2013":A(n,l,{full:!0});return(0,Zu.useEffect)(()=>{let b=s.current;if(!b)return;let m=i&&!ps(),g=0,y=()=>{let k=Qp(b,x);if(!k)return;let S=performance.now(),N=[1,2,3,4].map(O=>Xi(b,`--hb-chart-${O}`));for(u.current.length=Math.min(u.current.length,d);u.current.length<d;)u.current.push(m?S:0);let B=!1;k.ctx.clearRect(0,0,k.width,k.height);for(let O=0;O<d;O++){let E=Math.min(1,(S-u.current[O])/H_);E<1&&(B=!0),k.ctx.fillStyle=N[U4(O,a,r,e)],k.ctx.beginPath(),k.ctx.arc(O%h*f+f/2,k.height-(Math.floor(O/h)*f+f/2),f*.38*E,0,Math.PI*2),k.ctx.fill()}B&&(g=requestAnimationFrame(y))};return y(),()=>cancelAnimationFrame(g)},[d,r.join(),a,c,x,p]),(0,sn.jsxs)("div",{className:"hb-sim-pile",children:[(0,sn.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,sn.jsx)("div",{className:"hb-sim-amount",children:v}),(0,sn.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${v}, ${d} dots`})]})}var G4=w(I(),1);var Cn=w(T(),1),Qu=220,to={left:52,right:12,top:10,bottom:22};function Y4({piles:e,lines:t,times:n,index:r,unit:a}){let o=(0,G4.useRef)(null),i=nn(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(m=>m??0)),u=Pp(s/4),c=Math.ceil(s/u)*u,p=Pp(l/5),d=m=>to.left+m/l*(i-to.left-to.right),h=m=>Qu-to.bottom-m/c*(Qu-to.top-to.bottom),f=Array.from({length:Math.round(c/u)+1},(m,g)=>g*u),x=Array.from({length:Math.floor(l/p+1e-9)+1},(m,g)=>g*p),v=n[r],b=e.map((m,g)=>`${m.name} ${j4(t[g][r],a)}`).join(", ");return(0,Cn.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,Cn.jsxs)("svg",{width:"100%",height:Qu,viewBox:`0 0 ${i} ${Qu}`,role:"img","aria-label":`Line chart at ${A(v)}: ${b}`,children:[f.map(m=>(0,Cn.jsxs)("g",{children:[(0,Cn.jsx)("line",{x1:to.left,x2:i-to.right,y1:h(m),y2:h(m),className:"hb-sim-grid"}),(0,Cn.jsx)("text",{x:to.left-6,y:h(m)+4,textAnchor:"end",children:A(m,a)})]},m)),x.map(m=>(0,Cn.jsx)("text",{x:d(m),y:Qu-6,textAnchor:"middle",children:A(m)},m)),e.map((m,g)=>{let y=Io(t[g].slice(0,r+1).map((S,N)=>S===null?null:[d(n[N]),h(S)])),k=t[g][r];return(0,Cn.jsxs)("g",{style:{color:oe(g+1)},children:[y.map((S,N)=>(0,Cn.jsx)("polyline",{points:S.pts.map(([B,O])=>`${B.toFixed(1)},${O.toFixed(1)}`).join(" "),className:"hb-sim-line"},N)),k!==null&&(0,Cn.jsx)("circle",{cx:d(v),cy:h(k),r:4.5,className:"hb-sim-point"})]},g)})]}),(0,Cn.jsx)("div",{className:"hb-legend",children:e.map((m,g)=>(0,Cn.jsxs)("span",{className:"hb-legend-item",children:[(0,Cn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(g+1)}}),m.name,(0,Cn.jsx)("span",{className:"hb-legend-value",children:j4(t[g][r],a)})]},g))})]})}function j4(e,t){return e==null?"\u2013":A(e,t,{full:!0})}var at=w(T(),1);function X4(e){let{title:t,t:n,inputs:r,values:a,piles:o,unit:i,source:l}=e,s=(0,un.useRef)(null),u=(0,un.useRef)(n.to),[c,p]=mr({door:"identity",initial:()=>Object.fromEntries(r.map(C=>[C.id,C.value])),revive:C=>{if(!C||typeof C!="object"||Array.isArray(C))return null;let q=new Set(r.map(xe=>xe.id)),he={};for(let[xe,j]of Object.entries(C))q.has(xe)&&typeof j=="number"&&isFinite(j)&&(he[xe]=j);return he},stored:C=>C}),d=(0,un.useMemo)(()=>new Map(Object.entries(c)),[c]),[h,f]=mr({door:"identity",field:"~view",initial:()=>e.view,revive:C=>C==="dots"||C==="chart"?C:null,stored:C=>C}),[x,v]=(0,un.useState)(n.to),[b,m]=(0,un.useState)(!1),g=(0,un.useMemo)(()=>o.map(C=>ba(C.formula)),[o]),y=(0,un.useMemo)(()=>new Map([...a,...d]),[a,d]),k=(0,un.useMemo)(()=>$4(n.to,n.step),[n]),S=(0,un.useMemo)(()=>q4(g,y,n.name,k),[g,y,n.name,k]),N=(0,un.useMemo)(()=>{let C=new Map([...a,...r.map(he=>[he.id,he.max])]),q=q4(g,C,n.name,[n.to]);return g.map((he,xe)=>Math.max(0,q[xe][0]??0,...S[xe].map(j=>j??0)))},[g,a,r,S,n]),B=H4(e.per,N.reduce((C,q)=>C+q,0)),O=Math.round(x/n.step),E=S.map(C=>C[O]??null);G_(b,()=>m(!1),u,n,v),Y_(s,b,()=>m(!1));function H(){if(b)return m(!1);u.current>=n.to&&(u.current=0,v(0)),m(!0)}function $(C){m(!1),u.current=C,v(C)}return(0,at.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,at.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,at.jsx)("div",{className:"hb-card-title",children:(0,at.jsx)(F,{text:t})}),(0,at.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,at.jsx)("button",{type:"button","aria-pressed":h==="dots",onClick:()=>f("dots"),children:"Dots"}),(0,at.jsx)("button",{type:"button","aria-pressed":h==="chart",onClick:()=>f("chart"),children:"Line chart"})]})]}),(0,at.jsxs)("div",{className:"hb-sim-controls",children:[(0,at.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:H,children:[(0,at.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,at.jsx)("path",{d:b?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),b?"Pause":"Play"]}),(0,at.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,at.jsxs)("span",{className:"hb-calc-head",children:[(0,at.jsx)("span",{className:"hb-calc-label",children:n.unit?j_(n.unit):n.name}),(0,at.jsx)("span",{className:"hb-calc-value",children:`${A(x)} of ${A(n.to)}`})]}),(0,at.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:C=>$(Number(C.target.value))})]}),r.map(C=>(0,at.jsx)(Zm,{input:C,value:d.get(C.id)??C.value,onMove:q=>p({...c,[C.id]:q})},C.id))]}),h==="dots"?(0,at.jsx)(I4,{piles:o,amounts:E,start:S[0][0]??0,per:B,most:N,playing:b,unit:i,label:e.start}):(0,at.jsx)(Y4,{piles:o,lines:S,times:k,index:O,unit:i}),l&&(0,at.jsx)(os,{text:l})]})}function j_(e){return e.charAt(0).toUpperCase()+e.slice(1)}function q4(e,t,n,r){let a=ip(_m);return e.map(o=>r.map(i=>Ei(o,new Map(t).set(n,i),a)))}function G_(e,t,n,r,a){(0,un.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(r.to,n.current+(s-o)/1e3*(r.to/r.seconds)),o=s,a(Wg(n.current,r.step)),n.current>=r.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function Y_(e,t,n){(0,un.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let r=new IntersectionObserver(([a])=>{a.isIntersecting||n()});return r.observe(e.current),()=>r.disconnect()},[t])}function V4(e,t){let n=te([e.items,e.steps])??[],r=[];return n.forEach((a,o)=>{let i=M([a?.title,a?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=L(a.tick);r.push(_({title:i,text:M([a.text,a.body,a.description],600),node:Do(a.node),image:we(a.image),holds:q_(a.holds,t.at("items").at(o).at("holds")),send:a.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),r.length?_({type:"steps",title:D(e.title,80),for:Do(e.for)??Do(e.flow),items:U(r,12,t,"steps")}):t.drop("steps has no titled step")}function q_(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[r,a]of Object.entries(e).slice(0,10)){let o=Do(r),i=o===void 0?void 0:Yg(a,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var Po=w(I(),1);var Zt=w(T(),1);function K4({title:e,for:t,items:n}){let r=qt(),[a,o]=(0,Po.useState)(0),[i,l]=(0,Po.useState)(()=>new Set),s=Qk(),u=(0,Po.useRef)(null),c=n[a],p=f=>o(Math.max(0,Math.min(n.length-1,f)));(0,Po.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:a,from:u.current}),u.current=a},[t,n,a,s]),(0,Po.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function d(f){if(f.key==="ArrowRight")p(a+1);else if(f.key==="ArrowLeft")p(a-1);else return;f.preventDefault()}let h=r&&c.image&&!i.has(a)?c.image:void 0;return(0,Zt.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:d,children:[(0,Zt.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,Zt.jsx)("div",{className:"hb-card-title",children:e}),(0,Zt.jsx)("span",{className:"hb-steps-place",children:`${a+1} of ${n.length}`})]}),(0,Zt.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,Zt.jsx)("div",{className:"hb-steps-title",children:c.title}),c.text&&(0,Zt.jsx)("p",{className:"hb-steps-text",children:(0,Zt.jsx)(F,{text:c.text})}),h&&(0,Zt.jsx)("img",{className:"hb-steps-photo",src:h,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(f=>new Set(f).add(a))},a)]}),(0,Zt.jsxs)("div",{className:"hb-steps-foot",children:[(0,Zt.jsx)("div",{className:"hb-steps-dots",children:n.map((f,x)=>(0,Zt.jsx)("button",{type:"button",className:x===a?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${f.title}`,"aria-current":x===a?"step":void 0,onClick:()=>p(x)},x))}),(0,Zt.jsxs)("div",{className:"hb-steps-moves",children:[(0,Zt.jsx)("button",{type:"button",className:"hb-pill",disabled:a===0,onClick:()=>p(a-1),children:"Back"}),(0,Zt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:a===n.length-1,onClick:()=>p(a+1),children:"Next"})]})]})]})}function F4(e,t){let n=L(e.count);if(n===null)return t.drop("streak needs a numeric count");let r=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let u=D(l?.label,4);if(!u){t.at("days").at(s).drop("day has no label");return}r.push(_({label:u,date:D(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=D(e.label,30)??"Current streak",i=D(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:U(r,7,t,"days")}}var Qt=w(T(),1);function X_(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function Z4({count:e,label:t,unit:n,days:r}){return(0,Qt.jsxs)("div",{className:"hb-card hb-streak",children:[(0,Qt.jsxs)("div",{className:"hb-streak-head",children:[(0,Qt.jsxs)("div",{children:[(0,Qt.jsx)("div",{className:"hb-streak-label",children:t}),(0,Qt.jsxs)("div",{className:"hb-streak-count",children:[Xt(e,{digits:3})," ",(0,Qt.jsx)("span",{children:X_(e,n)})]})]}),(0,Qt.jsx)("span",{className:"hb-streak-medal",children:(0,Qt.jsx)(fe,{name:"star",size:24,stroke:2.4})})]}),r.length>0&&(0,Qt.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${r.length}, minmax(0, 1fr))`},children:r.map((a,o)=>(0,Qt.jsxs)("div",{className:a.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,Qt.jsx)("span",{className:"hb-streak-day-label",children:a.label}),a.done?(0,Qt.jsx)("span",{className:"hb-streak-done",children:(0,Qt.jsx)(fe,{name:"check",size:15,stroke:2.6})}):(0,Qt.jsx)("span",{className:"hb-streak-date",children:a.date??"\xB7"}),(0,Qt.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var V_=8,Pg=120,K_=["title","label","name","caption","text"],F_=["subtitle","value","text","caption","note","description"];function Z_(e){let t=Ya(e,Pg);if(t===e)return t;let n=e.slice(0,Pg-1),r=n.search(/\s\S*$/);if(r>Pg/2)return t;let a=n.slice(0,Math.max(r,0)).replace(/[\s,;:.–—-]+$/,"");return a?`${a}\u2026`:""}function Q4(e,t,n,r){let a=te([e.items,e.tiles]);if(!a)return t.drop("tiles needs items");let o=[];return a.forEach((i,l)=>{let s=Q_(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(De(s.ask)||De(s.run)){t.at("items").at(l).drop(vn);return}o.push({...s,...Xe(i,t.at("items").at(l),n,r)})}),o.length?{type:"tiles",items:U(o,V_,t,"tiles")}:t.drop("tiles has no item with a title")}function Q_(e){if(!e||typeof e!="object")return null;let t=K_.find(a=>D(e[a])!==void 0);if(!t)return null;let n=[];for(let a of F_){let o=da(e[a],1/0);a!==t&&o!==void 0&&n.push(o)}let r=n.length&&Z_(n.join(" \xB7 "))||void 0;return _({title:D(e[t],40),subtitle:r,image:we(e.image),icon:_o(e.icon),ask:D(e.ask,300),run:D(e.run,300)})}var Wu=w(I(),1);var St=w(T(),1),W4=[1,4,8,3,6];function P4({items:e}){return(0,St.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,St.jsx)(P_,{tile:t,wash:W4[n%W4.length],id:`items.${n}`},n))})}function W_(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function P_({tile:e,wash:t,id:n}){let{send:r,fill:a}=(0,Wu.useContext)(ue),{chatActions:o}=(0,Wu.useContext)(J),i=qt(),l=qe({info:e.info,title:e.infoTitle??e.title,id:n}),[s,u]=(0,Wu.useState)(!1),c=W_(e,r,a),p=`var(--hb-chart-${t})`,d=(0,St.jsxs)(St.Fragment,{children:[i&&e.image&&!s&&(0,St.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),e.icon&&(0,St.jsx)("span",{className:"hb-tile-icon",children:(0,St.jsx)(fe,{name:e.icon,size:18,stroke:2.2})}),(0,St.jsxs)("span",{className:"hb-tile-text",children:[(0,St.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,St.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),h={background:`linear-gradient(140deg, ${p}, color-mix(in srgb, ${p} 55%, #140c24))`},f=l.has&&!c?l.open:void 0,x=c?(0,St.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?c:void 0,title:o?e.run:"No chat here.",style:h,children:d}):(0,St.jsx)("div",{className:f?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:h,onClick:f,children:d});return l.has?(0,St.jsxs)(St.Fragment,{children:[(0,St.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,St.jsx)(Nr,{peek:l.peek})]}):x}var J4=12;function eA(e,t,n,r){let a=J_(e,t);if(!a)return t.drop("timeline needs groups");let o=[];return a.forEach(({group:i,at:l})=>{let s=te([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let u=[];if(s.forEach((c,p)=>{let d=eD(c);if(!d){l.at("items").at(p).drop("stop has no title");return}u.push({...d,...Xe(c,l.at("items").at(p),n,r)})}),!u.length){l.drop("group has no stop with a title");return}o.push({label:D(i.label,50)??"",items:U(u,12,l,"stops")})}),o.length?_({type:"timeline",title:D(e.title,60),groups:U(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function J_(e,t){if(Array.isArray(e.groups))return e.groups.map((r,a)=>({group:r,at:t.at("groups").at(a)}));let n=te([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function eD(e){if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label,e.activity,e.event],80),n=D(e.time,60),r=lt([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>J4&&(t=n,n=void 0),t?_({time:n?.slice(0,J4),title:t,place:M([e.place,e.location],60),note:r,icon:_o(e.icon)}):null}var Nt=w(T(),1),Jg=e=>`${Math.round(e)}\xB0`;function tD({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,Nt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,Nt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,Nt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,Nt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,r=t.flatMap((a,o)=>o?[", ",a]:[a]);return(0,Nt.jsxs)("p",{className:"hb-brief-line",children:[r,n&&(0,Nt.jsxs)(Nt.Fragment,{children:[", and ",n]}),"."]})}function tA({greeting:e,date:t,place:n,temp:r,condition:a,high:o,low:i,sky:l,counts:s}){let u=[o!==void 0?`H ${Jg(o)}`:null,i!==void 0?`L ${Jg(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,Nt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,Nt.jsxs)("div",{className:"hb-brief-top",children:[(0,Nt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,Nt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,Nt.jsx)("h2",{children:e})]}),r!==void 0&&(0,Nt.jsxs)("div",{className:"hb-brief-wx",children:[(0,Nt.jsx)("span",{className:"hb-brief-temp",children:Jg(r)}),(0,Nt.jsx)("span",{className:"hb-brief-sky",children:[a,u].filter(Boolean).join(" \xB7 ")})]})]}),(0,Nt.jsx)(tD,{counts:s})]})}var nD=["clear","cloud","rain","snow","storm","fog","night"],ex=e=>{let t=L(e);return t!==null&&t>=0?Math.floor(t):0};function nA(e,t){let n=M([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let r=e.counts??{};return _({type:"briefing",greeting:n,date:M([e.date],40),place:M([e.place],60),temp:L(e.temp)??void 0,condition:M([e.condition],40),high:L(e.high)??void 0,low:L(e.low)??void 0,sky:nD.includes(e.sky)?e.sky:"clear",counts:{overdue:ex(r.overdue),need:ex(r.need),handled:ex(r.handled)}})}var Ki=w(I(),1);var cn=w(T(),1);function rD({idea:e,group:t}){let{fill:n}=(0,Ki.useContext)(ue),{chatActions:r}=(0,Ki.useContext)(J),a=qt(),[o,i]=(0,Ki.useState)(!1);return(0,cn.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!r,onClick:r?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[a&&!o&&(0,cn.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,cn.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,cn.jsx)("small",{children:e.note})]})]})}function aD({group:e}){let{fill:t}=(0,Ki.useContext)(ue),{chatActions:n}=(0,Ki.useContext)(J);return(0,cn.jsxs)("article",{className:"hb-prep-group",children:[(0,cn.jsxs)("div",{className:"hb-prep-head",children:[(0,cn.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,cn.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,cn.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((r,a)=>(0,cn.jsx)(rD,{idea:r,group:e.title},a))}),e.ask&&(0,cn.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function rA({groups:e}){return(0,cn.jsxs)("div",{className:"hb-prep",children:[(0,cn.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,cn.jsx)(aD,{group:t},n))]})}function aA(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((r,a)=>{let o=M([r?.title],60),i=(Array.isArray(r?.ideas)?r.ideas:[]).map(u=>{let c=M([u?.title],40),p=we(u?.photo);return!c||!p||De(c)?null:_({title:c,note:M([u?.note],80),photo:p,link:we(u?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(a).drop("a group needs a title and 2-4 ideas");return}let l=M([r?.ask?.label],40),s=M([r?.ask?.text],160);n.push(_({title:o,date:M([r?.date],30),ideas:i,ask:l&&s&&!De(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var oD=["overdue","today","soon","open"],iD=["closed","tracking","protected"],oA=(e,t,n)=>(Array.isArray(e)?e:[]).map(r=>M([r],n)).filter(r=>!!r).slice(0,t);function iA(e){if(!e||typeof e!="object")return;let t=_({from:M([e.from],120),received:M([e.received],40),about:oA(e.about,4,60),trail:oA(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function lA(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((a,o)=>{let i=M([a?.id],40),l=M([a?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=M([a?.help],120),u=we(a?.link?.url),c=M([a?.link?.label],40);n.push(_({id:i,title:l,amount:M([a?.amount],20),state:oD.includes(a?.state)?a.state:"open",stateText:M([a?.stateText],60),help:s&&!De(s)?s:void 0,link:u&&c?{label:c,url:u}:void 0,details:iA(a?.details)}))});let r=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((a,o)=>{let i=M([a?.id],40),l=M([a?.title],80);if(!i||!l||!iD.includes(a?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}r.push(_({id:i,title:l,amount:M([a?.amount],20),kind:a.kind,verb:M([a?.verb],30)??"",why:M([a?.why],120),reopen:a?.reopen===!0?!0:void 0,details:iA(a?.details)}))}),{type:"tracker",need:n,handled:r}}var Br=w(I(),1);var K=w(T(),1),sA="hermes-genui.tracker.view",tx="hermes-genui.tracker.handled";function nx(e){try{return localStorage.getItem(e)}catch{return null}}function uA(e,t){try{localStorage.setItem(e,t)}catch{}}function cA({d:e}){return e?(0,K.jsxs)("details",{className:"hb-tr-details",children:[(0,K.jsx)("summary",{children:"Details"}),(0,K.jsxs)("dl",{children:[e.from&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"From"}),(0,K.jsx)("dd",{children:e.from})]}),e.received&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"Received"}),(0,K.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"About"}),(0,K.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"So far"}),(0,K.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function lD({card:e}){let{fill:t}=(0,Br.useContext)(ue),{externalResources:n,chatActions:r}=(0,Br.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,K.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,K.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,K.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,K.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,K.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,K.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!r,onClick:r?()=>t(e.help):void 0,children:e.help})]}),(0,K.jsx)(cA,{d:e.details})]})}function sD({row:e,onReopen:t}){let{trackerManagement:n}=(0,Br.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,K.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,K.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,K.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,K.jsx)(cA,{d:e.details})]})}function dA({need:e,handled:t}){let{rest:n}=(0,Br.useContext)(ue),{trackerManagement:r}=(0,Br.useContext)(J),[a,o]=(0,Br.useState)(()=>r&&nx(sA)==="done"?"done":"need"),[i,l]=(0,Br.useState)([]),[s,u]=(0,Br.useState)(!1),c=r?t.filter(f=>!i.includes(f.id)):t;(0,Br.useEffect)(()=>{if(!r)return;let f=Number(nx(tx));uA(tx,String(t.length)),nx(tx)!==null&&Number.isFinite(f)&&t.length>f&&f>0&&u(!0)},[t.length,r]);let p=f=>{o(f),r&&uA(sA,f)},d=f=>{r&&(l(x=>[...x,f]),n?.(`/assistant/items/${f}`,{method:"POST",body:{status:"suggested"}}))},h=e.some(f=>f.state==="overdue");return(0,K.jsxs)("div",{className:"hb-tr",children:[!r&&(0,K.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,K.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="need",onClick:()=>p("need"),children:["Needs you ",(0,K.jsx)("span",{className:`hb-tr-badge${h?" hb-tr-badge-red":""}`,children:e.length})]}),(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="done",onClick:()=>p("done"),children:["Handled ",(0,K.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${r&&s?" hb-tr-pulse":""}`,children:["\u2713 ",c.length]})]})]}),(0,K.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:a==="need"?e.length?e.map(f=>(0,K.jsx)(lD,{card:f},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):c.length?c.map(f=>(0,K.jsx)(sD,{row:f,onReopen:d},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var ot=w(T(),1);function pA({title:e,groups:t}){return(0,ot.jsxs)("div",{className:"hb-card hb-timeline",children:[e&&(0,ot.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,r)=>(0,ot.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,ot.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((a,o)=>(0,ot.jsx)(uD,{stop:a,last:o===n.items.length-1,id:`groups.${r}.items.${o}`},o))]},r))]})}function uD({stop:e,last:t,id:n}){let r=qe({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),a=(0,ot.jsxs)("div",{className:r.has?"hb-stop hb-stop-open":"hb-stop",onClick:r.has?r.open:void 0,children:[(0,ot.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,ot.jsxs)("span",{className:"hb-stop-rail",children:[(0,ot.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,ot.jsx)(fe,{name:e.icon,size:12,stroke:2.4}):(0,ot.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,ot.jsx)("span",{className:"hb-stop-line"})]}),(0,ot.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,ot.jsxs)("div",{className:"hb-stop-title",children:[e.title,r.mark]}),e.place&&(0,ot.jsxs)("div",{className:"hb-stop-place",children:[(0,ot.jsx)(fe,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,ot.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,ot.jsxs)(ot.Fragment,{children:[a,r.peek]})}var Q=w(T(),1);var bs={chart:{read:_p,Component:({block:e})=>(0,Q.jsx)(ns,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:oT,Component:({block:e})=>(0,Q.jsx)(BN,{items:e.items})},source:{read:Lp,Component:({block:e})=>(0,Q.jsx)(os,{...e})},timeline:{read:eA,Component:({block:e})=>(0,Q.jsx)(pA,{...e})},images:{read:x4,Component:({block:e})=>(0,Q.jsx)(JS,{block:e})},callout:{read:ST,Component:({block:e})=>(0,Q.jsx)(vN,{...e})},calendar_add:{read:fN,Component:({block:e})=>(0,Q.jsx)(pN,{...e})},person:{read:mN,Component:({block:e})=>(0,Q.jsx)(bN,{...e})},quote:{read:yN,Component:({block:e})=>(0,Q.jsx)(xN,{...e})},calendar:{read:dN,Component:({block:e})=>(0,Q.jsx)(aN,{...e})},upnext:{read:TN,Component:({block:e})=>(0,Q.jsx)(NN,{...e})},weather:{read:CN,Component:({block:e})=>(0,Q.jsx)(AN,{...e})},widget:{read:xT,Component:({block:e})=>(0,Q.jsx)(kT,{block:e})},briefing:{read:nA,Component:({block:e})=>(0,Q.jsx)(tA,{...e})},tracker:{read:lA,Component:({block:e})=>(0,Q.jsx)(dA,{...e})},prepared:{read:aA,Component:({block:e})=>(0,Q.jsx)(rA,{...e})},table:{read:jp,Component:({block:e})=>(0,Q.jsx)(Ep,{...e})},list:{read:R4,Component:({block:e})=>(0,Q.jsx)(S4,{...e})},progress:{read:_4,Component:({block:e})=>(0,Q.jsx)(z4,{...e})},streak:{read:F4,Component:({block:e})=>(0,Q.jsx)(Z4,{...e})},heatmap:{read:g4,Component:({block:e})=>(0,Q.jsx)(f4,{...e})},flip:{read:KT,Component:({block:e})=>(0,Q.jsx)(VT,{...e})},flow:{read:PT,Component:({block:e})=>(0,Q.jsx)(WT,{...e})},steps:{read:V4,Component:({block:e})=>(0,Q.jsx)(K4,{...e})},layers:{read:M4,Component:({block:e})=>(0,Q.jsx)(E4,{...e})},heading:{read:g2,Component:({block:e})=>(0,Q.jsx)(p2,{text:e.text})},text:{read:x2,Component:({block:e})=>(0,Q.jsx)(h2,{text:e.text})},stat:{read:Dp,Component:({block:e})=>(0,Q.jsx)(as,{item:e})},divider:{read:y2,Component:()=>(0,Q.jsx)(f2,{})},badge:{read:v2,Component:({block:e})=>(0,Q.jsx)(b2,{...e})},link:{read:w2,Component:({block:e})=>(0,Q.jsx)(Kd,{...e})},image:{read:k2,Component:({block:e})=>(0,Q.jsx)(m2,{...e})},bar:{read:Zd,Component:({block:e})=>(0,Q.jsx)(Fd,{...e})},actions:{read:l2,Component:({block:e})=>(0,Q.jsx)(o2,{items:e.items})},button:{read:s2,Component:({block:e})=>(0,Q.jsx)(i2,{...e})},tiles:{read:Q4,Component:({block:e})=>(0,Q.jsx)(P4,{items:e.items})},cards:{read:BT,Component:({block:e})=>(0,Q.jsx)(CT,{...e})},tasks:{read:_T,Component:({block:e})=>(0,Q.jsx)(zT,{...e})},result:{read:$T,Component:({block:e})=>(0,Q.jsx)(LT,{...e})},suggestions:{read:UT,Component:({block:e})=>(0,Q.jsx)(HT,{...e})},checklist:{read:qT,Component:({block:e})=>(0,Q.jsx)(GT,{...e})},calculator:{read:ZS,Component:({block:e})=>(0,Q.jsx)(FS,{...e})},simulate:{read:L4,Component:({block:e})=>(0,Q.jsx)(X4,{...e})},form:{read:a4,Component:({block:e})=>(0,Q.jsx)(d4,{...e})},row:{read:Ku,Component:({block:e,draw:t})=>(0,Q.jsx)(VN,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Ku,Component:({block:e,draw:t})=>(0,Q.jsx)(ZN,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Ku,Component:({block:e,draw:t})=>(0,Q.jsx)(KN,{children:t(e.children)})},columns:{read:Ku,Component:({block:e,draw:t})=>(0,Q.jsx)(FN,{children:t(e.children)})},tabs:{read:Fg,Component:({block:e,draw:t})=>(0,Q.jsx)(y4,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var Zi=w(I(),1);var Fi=w(T(),1),cD="Pending\u2026";function hA({items:e}){let{send:t}=(0,Zi.useContext)(ue),{chatActions:n}=(0,Zi.useContext)(J),[r,a]=(0,Zi.useState)(null),o=(0,Zi.useRef)(0);return(0,Fi.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,Fi.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;a("pending");let u="unknown";try{let c=await t(i.run,{force:!0});typeof c=="string"&&Object.prototype.hasOwnProperty.call(jr,c)&&(u=c)}catch{}s===o.current&&a(u)},children:[(0,Fi.jsx)(fe,{name:"spark",size:14,stroke:2.2}),(0,Fi.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,Fi.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?r==="pending"?cD:r?jr[r]:"":""})]})}function ei(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Sa(e){return typeof e=="string"&&!!e.trim()&&e.length<=600}function Jo(e){return typeof e=="string"&&/^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(e)}function Jp(e){let t=new Set;for(let n of e){if(!ei(n)||!Jo(n.id)||t.has(n.id)||!Sa(n.label))return;t.add(n.id)}return t}function dD(e){let{nodes:t,initial:n,terminals:r,transitions:a}=e;if(!Array.isArray(t)||!t.length||!Array.isArray(a)||!a.length||t.length+a.length>37||!Array.isArray(r))return!1;let o=Jp(t);if(!o||typeof n!="string"||!o.has(n)||r.length>o.size)return!1;let i=new Set(o),l=new Set;for(let s of a){if(!Array.isArray(s)||s.length!==3||!o.has(s[0])||!o.has(s[1])||!Sa(s[2]))return!1;let u=s.join(":");if(l.has(u))return!1;l.add(u),i.delete(s[0])}return r.every(s=>i.delete(s))&&!i.size}function fA(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(e)||e.startsWith("0000"))return!1;let t=Date.parse(e);return Number.isFinite(t)&&new Date(t).toISOString()===e.slice(0,-1)+".000Z"}function pD(e){let{actors:t,events:n}=e;if(!Array.isArray(t)||t.length<2||t.length>8||!Array.isArray(n)||!n.length||t.length+n.length>37)return!1;let r=Jp(t);if(!r)return!1;let a=new Map,o=new Set,i="";for(let l of n){if(!ei(l))return!1;let{id:s,label:u,at:c,sender:p,receiver:d,type:h,ref:f}=l;if(!Jo(s)||o.has(s)||!Sa(u)||!fA(c)||c<i||!Jo(p)||!Jo(d)||!r.has(p)||!r.has(d)||p===d)return!1;if(h==="call"){if("ref"in l)return!1}else{if(h!=="response"&&h!=="retry"||!Jo(f))return!1;let x=a.get(f);if(!x||(h==="retry"?x[0]!==p||x[1]!==d:x[0]!==d||x[1]!==p))return!1}h!=="response"&&a.set(s,[p,d]),o.add(s),i=c}return!0}function hD(e){let{nodes:t,edges:n,failed:r}=e;if(!Array.isArray(t)||!Array.isArray(n)||!t.length||!n.length||t.length+n.length>37)return!1;let a=Jp(t);if(!a||r!==void 0&&(typeof r!="string"||!a.has(r)))return!1;let o=new Set;for(let i of n){if(!Array.isArray(i)||i.length!==2||!i.every(s=>a.has(s)))return!1;let l=i.join(":");if(o.has(l))return!1;o.add(l)}return!0}function rx(e){return typeof e=="string"&&/^[A-Za-z0-9][A-Za-z0-9.:-]{0,39}$/.test(e)}function fD(e){let{schedule:t,panels:n}=e;if(Object.keys(e).length!==8||!Sa(e.metric)||typeof e.comparable!="boolean"||!Array.isArray(t)||t.length<2||t.length>12||!t.every(rx)||new Set(t).size!==t.length||!Array.isArray(n)||n.length<2||n.length>12)return!1;let r=new Set;for(let a of n){if(!ei(a)||Object.keys(a).length!==3||!rx(a.service)||r.has(a.service)||!rx(a.unit)||a.unit!==n[0].unit||!Array.isArray(a.values)||a.values.length!==t.length||!a.values.every(o=>o===null||typeof o=="number"&&Math.abs(o)<=Number.MAX_SAFE_INTEGER))return!1;r.add(a.service)}return!0}function Pu(e){return typeof e=="number"&&Math.abs(e)<=Number.MAX_SAFE_INTEGER}function bD(e){let{unit:t,bounds:n,points:r}=e;if(Object.keys(e).length!==8||typeof t!="string"||!/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(t)||!Sa(n)||!Array.isArray(r)||!r.length||r.length>36)return!1;let a="";for(let o of r){if(!ei(o)||Object.keys(o).length!==4)return!1;let{at:i,value:l,lower:s,upper:u}=o;if(!fA(i)||i<=a)return!1;if(a=i,!(s===null&&u===null&&(l===null||Pu(l)))&&(!Pu(s)||!Pu(l)||!Pu(u)||s>l||l>u))return!1}return!0}function ax(e){return typeof e=="string"&&/^\d{4}-\d\d-\d\d$/.test(e)&&!e.startsWith("0000")&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e}function mD(e){let{zone:t,calendar:n,items:r}=e;if(Object.keys(e).length!==8||n!=="all-days"||typeof t!="string"||t.length>80||!/^(UTC|[A-Z][a-z]+(?:\/[A-Za-z0-9_+-]+){1,2})$/.test(t)||!Array.isArray(r)||!r.length||r.length>36)return!1;try{new Intl.DateTimeFormat("en",{timeZone:t})}catch{return!1}let a=new Set,o=[];for(let i of r){if(!ei(i)||!Jo(i.id)||a.has(i.id)||!Sa(i.label))return!1;if(a.add(i.id),"at"in i){if(Object.keys(i).length!==3||!ax(i.at))return!1;o.push(Date.parse(i.at))}else{if(Object.keys(i).length!==4||!ax(i.start)||!ax(i.end)||i.start>=i.end)return!1;o.push(Date.parse(i.start),Date.parse(i.end))}}return o.length>r.length&&Math.max(...o)-Math.min(...o)<=92*864e5}function gD(e){let{groups:t,unit:n}=e;if(Object.keys(e).length!==7||typeof n!="string"||!/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(n)||!Array.isArray(t)||!t.length||t.length>8)return!1;let r=new Set;for(let a of t){if(!ei(a)||Object.keys(a).length!==2||!Sa(a.label)||r.has(a.label)||!Array.isArray(a.values)||a.values.length>24)return!1;r.add(a.label);for(let o of a.values)if(!Pu(o))return!1}return!0}function xD(e){let{unit:t,stages:n,flows:r}=e;if(Object.keys(e).length!==8||typeof t!="string"||!/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(t)||!Array.isArray(n)||n.length<2||n.length>36||!Array.isArray(r)||!r.length||!n.every(s=>Array.isArray(s)&&s.length&&s.length<=6))return!1;let a=n.flat();if(a.length+r.length>36||!Jp(a)||a.some(s=>Object.keys(s).length!==2))return!1;let o=new Map;for(let[s,u]of n.entries())for(let c of u)o.set(c.id,s);let i=new Set,l=0;for(let s of r){if(!ei(s)||Object.keys(s).length!==3)return!1;let{source:u,target:c,value:p}=s;if(!Jo(u)||!Jo(c)||typeof p!="number"||!Number.isSafeInteger(p)||p<0||(l+=p,!Number.isSafeInteger(l)))return!1;let d=o.get(u),h=`${u}:${c}`;if(d===void 0||o.get(c)!==d+1||i.has(h))return!1;i.add(h)}return!0}function bA(e){if(!(!ei(e)||e.schema!==2||!Sa(e.caveat)||!Sa(e.source))){if(e.kind==="small_multiples"&&fD(e))return e;if(Sa(e.finding)&&(e.kind==="state"&&dD(e)||e.kind==="violin"&&gD(e)||e.kind==="sankey"&&xD(e)||e.kind==="sequence"&&pD(e)||e.kind==="gantt"&&mD(e)||e.kind==="dependency"&&hD(e)||e.kind==="uncertainty"&&bD(e)))return e}}var XK=Object.keys(bs);function eh(e){let t=e,n,r,a,o,i,l,s=new Zl;ox(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=e2(t.version),r=D(t.updated_at,40),a=yD(t.links,s.at("links")),o=xu(t.align),i=xu(t.text_align),l=vD(t.follow_ups,s.at("follow_ups"))),t=t.blocks),ox(t)&&typeof t.type=="string"&&(t=[t]);let u=[];Array.isArray(t)&&t.forEach((p,d)=>{u.push(...ix(p,s.at(d),0))});let c={blocks:u,dropped:s.dropped};if(e&&typeof e=="object"&&"pp_graph"in e&&"blocks"in e&&!("type"in e)){let p=bA(e.pp_graph);p&&!s.dropped.length&&u.length>3&&u.every(d=>d.type==="text")&&(c.graph=p)}return n!==void 0&&(c.version=n),r!==void 0&&(c.updatedAt=r),a!==void 0&&(c.links=a),o!==void 0&&(c.align=o),i!==void 0&&(c.textAlign=i),l!==void 0&&(c.followUps=l),c}function lx(e){return e.align}function sx(e){return e.text_align}function ox(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function yD(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=Jk(typeof a=="string"?a:a?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof a=="object"&&a!==null?D(a.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let r=U(n,3,t,"links");return r.length?r:void 0}function vD(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=M([a?.label,a?.text],1/0),l=M([a?.run,a?.ask,a?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(De(l)){t.at(o).drop(vn);return}n.push({label:i,run:l})});let r=U(n,4,t,"follow-ups");return r.length?r:void 0}function ix(e,t,n){if(!ox(e))return t.drop("not a block object"),[];let r=e.type;if(iN()&&ig(r,t))return[];let a=Object.hasOwn(bs,r)?bs[r]:void 0;if(!a)return t.drop(`unknown type "${r}"`),[];let o=a.read(e,t,n,ix);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&wp.has(r)?t.at("info").drop(`${r} takes no details of its own`):i.length===1&&Object.assign(i[0],Xe(e,t,n,ix));let l=xu(e.align);if(l)for(let u of i)lx(u)===void 0&&Object.assign(u,{align:l});let s=xu(e.text_align);if(s)for(let u of i)sx(u)===void 0&&Object.assign(u,{text_align:s});return i}var mt=w(I(),1);var wD=24,kD=8,th=(e,t,n)=>Math.max(t,Math.min(n,e));function mA(e,t,n,r,a=8,o=kD){let i=Math.max(t.left,r.left)+o,l=Math.max(t.top,r.top)+o,s=Math.min(t.left+t.width,r.left+r.width)-o,u=Math.min(t.top+t.height,r.top+r.height)-o,{width:c,height:p}=n,d=e.left+e.width/2,h=e.top+e.height/2,f=(m,g)=>m>=i&&g>=l&&m+c<=s&&g+p<=u,x=(m,g,y)=>f(g,y)?{side:m,left:g-t.left,top:y-t.top}:null,v=th(h-wD,l,u-p),b=th(d-c/2,i,s-c);return x("right",e.left+e.width+a,v)??x("left",e.left-a-c,v)??x("below",b,e.top+e.height+a)??x("above",b,e.top-a-p)}function gA(e){let t=e.find(Gm),n=r=>r.type==="chart"||r.type==="table"&&r!==t||(r.type==="row"||r.type==="section")&&r.children.some(n);return e.some(n)?480:340}var Qi=w(T(),1);function vA(){let e=(0,mt.useContext)(Li);(0,mt.useContext)(Jm);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Qi.jsx)(TD,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var xA=18,yA=({left:e,top:t,width:n,height:r})=>({left:e,top:t,width:n,height:r});function SD(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var ND=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function TD({open:e,onClose:t,onNoRoom:n}){let r=(0,mt.useRef)(null),a=(0,mt.useRef)(null),o=(0,mt.useId)(),[i,l]=(0,mt.useState)(null),s=(0,mt.useRef)(e.anchor);s.current=e.anchor,(0,mt.useLayoutEffect)(()=>{let d=r.current,h=d?.parentElement;if(!d||!h||!e.anchor.isConnected)return;let f=e.anchor.getBoundingClientRect(),x=h.getBoundingClientRect(),v=d.getBoundingClientRect(),b={left:0,top:0,width:window.innerWidth,height:window.innerHeight},m=mA(yA(f),yA(x),{width:v.width,height:v.height},b);if(!m){n(e.id);return}let g=m.side==="right"||m.side==="left",y=g?f.top+f.height/2-x.top-m.top:f.left+f.width/2-x.left-m.left,k={...m,notch:th(y,xA,(g?v.height:v.width)-xA)};l(S=>S&&ND(S,k)?S:k)});let[,u]=(0,mt.useReducer)(d=>d+1,0);(0,mt.useEffect)(()=>{let d=h=>{let f=r.current,x=f?.parentElement;x&&h.target instanceof Node&&x.contains(h.target)&&!f.contains(h.target)&&u()};return window.addEventListener("scroll",d,!0),window.addEventListener("resize",u),()=>{window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",u)}},[]);let c=i!==null;(0,mt.useLayoutEffect)(()=>{c&&a.current?.focus({preventScroll:!0})},[c]),(0,mt.useLayoutEffect)(()=>{let d=r.current;return()=>{let h=s.current;d?.contains(document.activeElement)&&h.isConnected&&h.focus({preventScroll:!0})}},[]),(0,mt.useEffect)(()=>{let d=Go(),h=x=>{x.key!=="Escape"||!ga(d)||(x.stopImmediatePropagation(),t())},f=x=>{if(!ga(d))return;let v=x.target;v&&(r.current?.contains(v)||s.current.contains(v))||t()};return window.addEventListener("keydown",h),document.addEventListener("pointerdown",f,!0),()=>{window.removeEventListener("keydown",h),document.removeEventListener("pointerdown",f,!0),Yo(d)}},[t]);let p={width:gA(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Qi.jsxs)("div",{ref:r,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:p,children:[(0,Qi.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Qi.jsx)(pa.Provider,{value:SD(e.id),children:(0,Qi.jsx)(yp,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:a})})]})}var Ee=w(T(),1),AD=new Set(["heading","text","stat","callout"]);function CD({block:e}){let t=bs[e.type];if(!t)return null;let{Component:n}=t,r=(0,Ee.jsx)(rh,{block:e,children:(0,Ee.jsx)(n,{block:e,draw:nh})});return ED(e)?(0,Ee.jsx)(RD,{block:e,children:r}):r}function ED(e){return!!og(e).info?.length&&!wp.has(e.type)}function MD(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function RD({block:e,children:t}){let{info:n,infoTitle:r}=og(e),{has:a,mark:o,peek:i}=qe({info:n,title:r??MD(e),id:"block"});return a?(0,Ee.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var rh=class extends Na.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,Ee.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function BD(e,t,n){let r=gm(e);if(r!==void 0)return Qd(e,r),r;if(n){let a=S2(e);return Qd(e,a),a}return Qd(e,String(t)),t}function OD({block:e,flat:t}){let n=(0,Na.useContext)(pa),r=n===null?t:`${n}/${t}`;return(0,Ee.jsx)(pa.Provider,{value:r,children:(0,Ee.jsx)(zD,{block:e})})}function nh(e){let t=new Map,n=e.some(r=>gm(r)!==void 0);return e.map((r,a)=>{let o=mm(r),i=t.get(o)??0;return t.set(o,i+1),(0,Ee.jsx)(OD,{block:r,flat:`${o}:${i}`},BD(r,a,n))})}function zD({block:e}){let{board:t,text:n}=aS(),r=lx(e)??t??"left",a=AD.has(e.type)?sx(e)??n??"left":"left",o=(0,Ee.jsx)(CD,{block:e});if(r==="left"&&a==="left")return o;let i=["hb-place"];return r!=="left"&&i.push(`hb-place-${r}`),a!=="left"&&i.push(`hb-ta-${a}`),(0,Ee.jsx)("div",{className:i.join(" "),...r!=="left"?{"data-align":r}:{},...a!=="left"?{"data-text-align":a}:{},children:o})}function wA({blocks:e,graph:t,boardAlign:n,boardTextAlign:r,live:a,boardFollowUps:o}){let i=_D(e)?[]:HD(e),l=(0,Na.useRef)(null);return(0,Na.useEffect)(()=>l.current?Kk(l.current):void 0,[]),(0,Ee.jsx)(Pl,{board:n,text:r,children:(0,Ee.jsx)(Uo.Provider,{value:nh,children:(0,Ee.jsx)(WS,{boardRef:l,children:(0,Ee.jsxs)("div",{className:"hb-blocks",ref:l,children:[(0,Ee.jsx)(Fk,{children:t?(0,Ee.jsx)(Yk,{graph:t,lines:Pa(nh(e)),children:(0,Ee.jsx)(rh,{block:{type:"graph"},children:(0,Ee.jsx)(Gk,{graph:t})})}):Pa(nh(e))}),!!o?.length&&(0,Ee.jsx)(hA,{items:o}),(i.length>0||a===!0)&&(0,Ee.jsx)(UD,{parts:i,live:a}),(0,Ee.jsx)(vA,{})]})})})})}function _D(e){return e.some(t=>t.type==="source")}var DD=8,LD=/^\d{4}-\d{2}-\d{2}$/;function $D(e){return e.replace(/\s+/g," ").trim()}function HD(e){let t=new Set,n=[],r=a=>{let o=a?$D(a):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let a of e)if(a.type==="source")if(a.items?.length)for(let o of a.items)r(o.label),r(o.accessed);else r(a.text);return n}function UD({parts:e,live:t}){let n=[],r=(a,o)=>{n.length&&n.push((0,Ee.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${a}-dot`)),n.push((0,Ee.jsx)(Na.Fragment,{children:o},a))};for(let[a,o]of e.entries()){if(a>=DD){r("more",(0,Ee.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}r(`part-${a}`,(0,Ee.jsx)("span",{className:LD.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&r("live",(0,Ee.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,Ee.jsx)("div",{className:"hb-provenance",children:n})}var ID="hb-standalone-state";function ah(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Ju(e){return ah(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function kA(e,t){try{let n=e.querySelectorAll(`[id="${ID}"]`);if(n.length!==1)return;let r=n[0];if(r.tagName!=="SCRIPT"||r.getAttribute("type")!=="application/json")return;let a=JSON.parse(r.textContent??"");if(!ah(a)||a.current!==!0||a.boardVersion!==1||!Object.hasOwn(a,"state")||!ah(a.state)||ah(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=eh(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:a.state}catch{return}}var gt=w(T(),1),jD={send:async()=>"nowhere",fill:()=>{}},GD=Object.freeze({available:!1,status:"idle"}),SA=()=>GD,NA=()=>()=>{},TA=()=>"unavailable";function CA(e){let t=Ju(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,r]=(0,dn.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&r({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,gt.jsx)(YD,{...t},n.generation)}function YD(e){let{persistence:t}=e,[n]=(0,dn.useState)(()=>({})),[r,a]=(0,dn.useState)(void 0);return(0,dn.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(a(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,gt.jsx)(AA,{...e}):r===void 0?null:(0,gt.jsx)(AA,{...e,persistence:r===null?void 0:t,snapshotRead:r?.read})}function AA({data:e,remoteImages:t,coordinator:n,persistence:r,snapshotRead:a}){let[o]=(0,dn.useState)(()=>new Map),[i]=(0,dn.useState)(()=>new Jl(()=>n?.getSnapshot().available===!0));(0,dn.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,dn.useState)(()=>new Xp);(0,dn.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,u]=(0,dn.useState)(()=>new Set),[c]=(0,dn.useState)(()=>r!==void 0&&r.getStatus()!=="unavailable"),p=(0,dn.useSyncExternalStore)(r?.subscribe??NA,r?.getStatus??TA,TA),d=r===void 0?null:{read:a??(k=>r.read(k)),edit:(k,S)=>{let N=r.edit(k,S);return u(B=>{if(B.has(k)===!N)return B;let O=new Set(B);return N?O.delete(k):O.add(k),O}),N}},h=s.size>0,f=p==="unknown"?"Save unconfirmed":p==="unavailable"?h||c?"Local only":"":p==="saving"?h?"Saving\u2026 (some changes not saved)":"Saving\u2026":p==="failed"||h?"Not saved":p==="saved"?"Saved":"",x=(0,dn.useSyncExternalStore)(n?.subscribe??NA,n?.getSnapshot??SA,SA),v=eh(e);if(v.blocks.length===0)return(0,gt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let b=x.available&&n!==void 0,m=b?{send:n.send,fill:k=>{n.fill(k)}}:jD,g=x.status,y=g==="idle"?"":g==="pending"?"Pending\u2026":jr[g];return(0,gt.jsx)(ma.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,gt.jsx)(J.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:b,completeDraftedForms:!1},children:(0,gt.jsxs)(ue.Provider,{value:m,children:[(0,gt.jsxs)("div",{className:"hb-standalone-action-status","data-status":g,children:[n&&(b||g!=="idle")&&(0,gt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[y&&`Board action: ${y}`,g==="pending"&&" Wait for this action to finish."]}),Ju(e)?(0,gt.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!b&&(0,gt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,gt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":p,children:`Board state: ${f}`}),(0,gt.jsx)(Xa.Provider,{value:d,children:(0,gt.jsx)($o.Provider,{value:o,children:(0,gt.jsx)(ha.Provider,{value:"",children:(0,gt.jsx)(Vp.Provider,{value:l,children:(0,gt.jsx)(Bi.Provider,{value:i,children:(0,gt.jsx)(wA,{blocks:v.blocks,graph:v.graph,boardAlign:v.align,boardTextAlign:v.textAlign,boardFollowUps:v.followUps})})})})})})]})})})}var EA=new TextEncoder,qD=/[\uD800-\uDFFF]/u;function MA(e){if(qD.test(e))throw new Error("Invalid Unicode string");return e}function ec(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return MA(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(ec(l.value,t,n+1))}return o}let r=Object.getPrototypeOf(e);if(r!==Object.prototype&&r!==null)throw new Error("Not a plain JSON object");let a=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");MA(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");a[o]=ec(i.value,t,n+1)}return a}finally{t.delete(e)}}function XD(e){let t=JSON.stringify(e),r=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),a=EA.encode(t).length+r,o=EA.encode(JSON.stringify({state:e})).length;return a<=20480&&o<=32768}function oh(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=ec(e);return XD(t)?t:null}catch{return null}}var ih=class{constructor(t,n){this.transport=n;this.state=oh(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:oh(this.state);return r=>{if(!(n===null||!Object.hasOwn(n,r)))return ec(n[r])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return ec(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let r=Object.assign(Object.create(null),this.state);r[t]=n;let a=oh(r);return a===null?!1:(this.state=a,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=oh(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,r){let a="unknown";try{a=await r(n)}catch{a="unknown"}this.finish(t,a)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let r=n==="saved"||n==="failed"?n:"unknown";if(r==="saved"&&this.dirty){this.dispatch();return}this.setStatus(r)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function RA(e,t){let n;try{if(t!==null&&typeof t=="object"){let r=t,a=r.saveState;if(typeof a=="function"){let o=a.bind(r);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new ih(e,n)}var VD=500,BA=256*1024,KD=3e4;function OA(e){return typeof e=="string"&&e.length<=BA&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=BA}function ux(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function FD(e){return e==="sent"||e==="blocked"?e:ux(e)}function zA(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,r=new Set;function a(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!OA(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let u=!1,c,p=h=>{u||(u=!0,clearTimeout(c),r.delete(d),s(h))},d=()=>p("unknown");r.add(d),c=setTimeout(d,KD);try{let h=l(i);if(h===null||typeof h!="object"&&typeof h!="function"||typeof h.then!="function"){p("unknown");return}Promise.resolve(h).then(f=>p(o==="send"?FD(f):ux(f)),d)}catch{d()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!OA(o))return"failed";let l=De(o),s=l||o.length>VD||i?.force!==!0&&o.length>r2,u=await a(s?"draft":"send",o);return l&&u==="drafted"?"blocked":u},async draft(o){let i=await a("draft",o);return i==="nowhere"?i:ux(i)},dispose(){if(!n){n=!0;for(let o of[...r])o();r.clear(),t=void 0}}}}function _A(e){let t=zA(e),n=new Set,r=!1,a=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let u=!r&&t.available;if(!(o.status===s&&o.available===u)){o=Object.freeze({available:u,status:s});for(let c of[...n])if(n.has(c))try{c()}catch{}}}async function l(s){if(r)return"closed";if(!t.available)return"nowhere";if(a)return"failed";if(a=!0,i("pending"),r)return a=!1,"closed";let u="unknown";try{u=await s()}catch{}return a=!1,r?"unknown":(i(u),u)}return{getSnapshot:()=>o,subscribe(s){return r?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,u){return l(()=>t.send(s,u))},fill(s){return l(()=>t.draft(s))},dispose(){r||(r=!0,t.dispose(),i(a?"unknown":o.status),n.clear())}}}function ZD(e,t){let n=e.trim().toLowerCase().split(/\s+/),r=n.includes("light"),a=n.includes("dark");return a&&!r?!0:r&&!a?!1:t}function DA(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let r=t.classList.contains("hb-standalone-page"),a=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",ZD(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",r),t.classList.toggle("dark",a)}}function LA(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let r=0,a=!1,o=()=>{if(a)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===r||(r=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{a||(a=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var $A=`/* Host declarations win over these zero-specificity defaults.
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
`;var px=w(T(),1),cx=new WeakSet;function WD(e){try{return e.defaultView?.hermes}catch{return}}function PD({doc:e,data:t,target:n,onHeight:r,coordinator:a,persistence:o,remoteImages:i}){return(0,dx.useLayoutEffect)(()=>DA(e),[e]),(0,dx.useLayoutEffect)(()=>{if(r)return LA(n,r)},[n,r]),(0,px.jsx)(CA,{data:t,remoteImages:i,coordinator:a,persistence:o})}function UA(e,t){let n=e.getElementById("hb-standalone-root");if(!n||cx.has(e))return null;let r=n.getAttribute("data-remote-images")==="1",a=e.getElementById("hb-standalone-data"),o=null;if(a?.tagName==="SCRIPT"&&a.getAttribute("type")==="application/json")try{o=JSON.parse(a.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=$A+`
`+Ck,e.head.append(f)}let i=(0,HA.createRoot)(n),l=Ju(o)?void 0:WD(e),s=_A(l),u=RA(kA(e,o),l),c=e.defaultView;cx.add(e);let p=()=>{u.dispose(),s.dispose()};c?.addEventListener("pagehide",p);let d=!1,h={render(f){i.render(f)},unmount(){if(!d){d=!0,c?.removeEventListener("pagehide",p),p();try{i.unmount()}finally{cx.delete(e)}}}};try{i.render((0,px.jsx)(PD,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:u,remoteImages:r}))}catch(f){throw h.unmount(),f}return h}UA(document);})();
