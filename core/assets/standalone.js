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
"use strict";(()=>{var J4=Object.create;var Xg=Object.defineProperty;var eA=Object.getOwnPropertyDescriptor;var tA=Object.getOwnPropertyNames;var nA=Object.getPrototypeOf,aA=Object.prototype.hasOwnProperty;var Ia=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var rA=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of tA(t))!aA.call(e,r)&&r!==n&&Xg(e,r,{get:()=>t[r],enumerable:!(a=eA(t,r))||a.enumerable});return e};var S=(e,t,n)=>(n=e!=null?J4(nA(e)):{},rA(t||!e||!e.__esModule?Xg(n,"default",{value:e,enumerable:!0}):n,e));var ax=Ia(ee=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp=Symbol.for("react.transitional.element"),oA=Symbol.for("react.portal"),iA=Symbol.for("react.fragment"),lA=Symbol.for("react.strict_mode"),sA=Symbol.for("react.profiler"),uA=Symbol.for("react.consumer"),cA=Symbol.for("react.context"),dA=Symbol.for("react.forward_ref"),pA=Symbol.for("react.suspense"),hA=Symbol.for("react.memo"),Zg=Symbol.for("react.lazy"),fA=Symbol.for("react.activity"),bA=Symbol.for("react.view_transition"),qg=Symbol.iterator;function mA(e){return e===null||typeof e!="object"?null:(e=qg&&e[qg]||e["@@iterator"],typeof e=="function"?e:null)}var Qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wg=Object.assign,Pg={};function Hi(e,t,n){this.props=e,this.context=t,this.refs=Pg,this.updater=n||Qg}Hi.prototype.isReactComponent={};Hi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Hi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Jg(){}Jg.prototype=Hi.prototype;function Gp(e,t,n){this.props=e,this.context=t,this.refs=Pg,this.updater=n||Qg}var Xp=Gp.prototype=new Jg;Xp.constructor=Gp;Wg(Xp,Hi.prototype);Xp.isPureReactComponent=!0;var Vg=Array.isArray;function Ip(){}var _e={H:null,A:null,T:null,S:null},ex=Object.prototype.hasOwnProperty;function qp(e,t,n){var a=n.ref;return{$$typeof:Yp,type:e,key:t,ref:a!==void 0?a:null,props:n}}function gA(e,t){return qp(e.type,t,e.props)}function Vp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Yp}function xA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Kg=/\/+/g;function jp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xA(""+e.key):t.toString(36)}function yA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ip,Ip):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Li(e,t,n,a,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Yp:case oA:i=!0;break;case Zg:return i=e._init,Li(i(e._payload),t,n,a,r)}}if(i)return r=r(e),i=a===""?"."+jp(e,0):a,Vg(r)?(n="",i!=null&&(n=i.replace(Kg,"$&/")+"/"),Li(r,t,n,"",function(u){return u})):r!=null&&(Vp(r)&&(r=gA(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Kg,"$&/")+"/")+i)),t.push(r)),1;i=0;var l=a===""?".":a+":";if(Vg(e))for(var s=0;s<e.length;s++)a=e[s],o=l+jp(a,s),i+=Li(a,t,n,o,r);else if(s=mA(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=l+jp(a,s++),i+=Li(a,t,n,o,r);else if(o==="object"){if(typeof e.then=="function")return Li(yA(e),t,n,a,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Hu(e,t,n){if(e==null)return e;var a=[],r=0;return Li(e,a,"","",function(o){return t.call(n,o,r++)}),a}function vA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Fg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function tx(e){var t=_e.T,n={};n.types=t!==null?t.types:null,_e.T=n;try{var a=e(),r=_e.S;r!==null&&r(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ip,Fg)}catch(o){Fg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),_e.T=t}}function nx(e){var t=_e.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else tx(nx.bind(null,e))}var wA={map:Hu,forEach:function(e,t,n){Hu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Hu(e,function(){t++}),t},toArray:function(e){return Hu(e,function(t){return t})||[]},only:function(e){if(!Vp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ee.Activity=fA;ee.Children=wA;ee.Component=Hi;ee.Fragment=iA;ee.Profiler=sA;ee.PureComponent=Gp;ee.StrictMode=lA;ee.Suspense=pA;ee.ViewTransition=bA;ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_e;ee.__COMPILER_RUNTIME={__proto__:null,c:function(e){return _e.H.useMemoCache(e)}};ee.addTransitionType=nx;ee.cache=function(e){return function(){return e.apply(null,arguments)}};ee.cacheSignal=function(){return null};ee.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Wg({},e.props),r=e.key;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)!ex.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];a.children=i}return qp(e.type,r,a)};ee.createContext=function(e){return e={$$typeof:cA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:uA,_context:e},e};ee.createElement=function(e,t,n){var a,r={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)ex.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=t[a]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)r[a]===void 0&&(r[a]=i[a]);return qp(e,o,r)};ee.createRef=function(){return{current:null}};ee.forwardRef=function(e){return{$$typeof:dA,render:e}};ee.isValidElement=Vp;ee.lazy=function(e){return{$$typeof:Zg,_payload:{_status:-1,_result:e},_init:vA}};ee.memo=function(e,t){return{$$typeof:hA,type:e,compare:t===void 0?null:t}};ee.startTransition=tx;ee.unstable_useCacheRefresh=function(){return _e.H.useCacheRefresh()};ee.use=function(e){return _e.H.use(e)};ee.useActionState=function(e,t,n){return _e.H.useActionState(e,t,n)};ee.useCallback=function(e,t){return _e.H.useCallback(e,t)};ee.useContext=function(e){return _e.H.useContext(e)};ee.useDebugValue=function(){};ee.useDeferredValue=function(e,t){return _e.H.useDeferredValue(e,t)};ee.useEffect=function(e,t){return _e.H.useEffect(e,t)};ee.useEffectEvent=function(e){return _e.H.useEffectEvent(e)};ee.useId=function(){return _e.H.useId()};ee.useImperativeHandle=function(e,t,n){return _e.H.useImperativeHandle(e,t,n)};ee.useInsertionEffect=function(e,t){return _e.H.useInsertionEffect(e,t)};ee.useLayoutEffect=function(e,t){return _e.H.useLayoutEffect(e,t)};ee.useMemo=function(e,t){return _e.H.useMemo(e,t)};ee.useOptimistic=function(e,t){return _e.H.useOptimistic(e,t)};ee.useReducer=function(e,t,n){return _e.H.useReducer(e,t,n)};ee.useRef=function(e){return _e.H.useRef(e)};ee.useState=function(e){return _e.H.useState(e)};ee.useSyncExternalStore=function(e,t,n){return _e.H.useSyncExternalStore(e,t,n)};ee.useTransition=function(){return _e.H.useTransition()};ee.version="19.3.1"});var j=Ia((nD,rx)=>{"use strict";rx.exports=ax()});var fx=Ia(Ie=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Qp(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,r=e[a];if(0<$u(r,t))e[a]=t,e[n]=r,n=a;else break e}}function Ya(e){return e.length===0?null:e[0]}function ju(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,r=e.length,o=r>>>1;a<o;){var i=2*(a+1)-1,l=e[i],s=i+1,u=e[s];if(0>$u(l,n))s<r&&0>$u(u,l)?(e[a]=u,e[s]=n,a=s):(e[a]=l,e[i]=n,a=i);else if(s<r&&0>$u(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function $u(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ox=performance,Ie.unstable_now=function(){return ox.now()}):(Kp=Date,ix=Kp.now(),Ie.unstable_now=function(){return Kp.now()-ix});var ox,Kp,ix,mr=[],Yr=[],kA=1,Wn=null,Zt=3,Wp=!1,es=!1,ts=!1,Pp=!1,ux=typeof setTimeout=="function"?setTimeout:null,cx=typeof clearTimeout=="function"?clearTimeout:null,lx=typeof setImmediate<"u"?setImmediate:null;function Uu(e){for(var t=Ya(Yr);t!==null;){if(t.callback===null)ju(Yr);else if(t.startTime<=e)ju(Yr),t.sortIndex=t.expirationTime,Qp(mr,t);else break;t=Ya(Yr)}}function Jp(e){if(ts=!1,Uu(e),!es)if(Ya(mr)!==null)es=!0,Ui||(Ui=!0,$i());else{var t=Ya(Yr);t!==null&&eh(Jp,t.startTime-e)}}var Ui=!1,ns=-1,dx=5,px=-1;function hx(){return Pp?!0:!(Ie.unstable_now()-px<dx)}function Fp(){if(Pp=!1,Ui){var e=Ie.unstable_now();px=e;var t=!0;try{e:{es=!1,ts&&(ts=!1,cx(ns),ns=-1),Wp=!0;var n=Zt;try{t:{for(Uu(e),Wn=Ya(mr);Wn!==null&&!(Wn.expirationTime>e&&hx());){var a=Wn.callback;if(typeof a=="function"){Wn.callback=null,Zt=Wn.priorityLevel;var r=a(Wn.expirationTime<=e);if(e=Ie.unstable_now(),typeof r=="function"){Wn.callback=r,Uu(e),t=!0;break t}Wn===Ya(mr)&&ju(mr),Uu(e)}else ju(mr);Wn=Ya(mr)}if(Wn!==null)t=!0;else{var o=Ya(Yr);o!==null&&eh(Jp,o.startTime-e),t=!1}}break e}finally{Wn=null,Zt=n,Wp=!1}t=void 0}}finally{t?$i():Ui=!1}}}var $i;typeof lx=="function"?$i=function(){lx(Fp)}:typeof MessageChannel<"u"?(Zp=new MessageChannel,sx=Zp.port2,Zp.port1.onmessage=Fp,$i=function(){sx.postMessage(null)}):$i=function(){ux(Fp,0)};var Zp,sx;function eh(e,t){ns=ux(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):dx=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return Zt};Ie.unstable_next=function(e){switch(Zt){case 1:case 2:case 3:var t=3;break;default:t=Zt}var n=Zt;Zt=t;try{return e()}finally{Zt=n}};Ie.unstable_requestPaint=function(){Pp=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Zt;Zt=e;try{return t()}finally{Zt=n}};Ie.unstable_scheduleCallback=function(e,t,n){var a=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:kA++,callback:t,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>a?(e.sortIndex=n,Qp(Yr,e),Ya(mr)===null&&e===Ya(Yr)&&(ts?(cx(ns),ns=-1):ts=!0,eh(Jp,n-a))):(e.sortIndex=r,Qp(mr,e),es||Wp||(es=!0,Ui||(Ui=!0,$i()))),e};Ie.unstable_shouldYield=hx;Ie.unstable_wrapCallback=function(e){var t=Zt;return function(){var n=Zt;Zt=t;try{return e.apply(this,arguments)}finally{Zt=n}}}});var mx=Ia((rD,bx)=>{"use strict";bx.exports=fx()});var yx=Ia(Qt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var SA=j();function xx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Gr(){}var cn={d:{f:Gr,r:function(){throw Error(xx(522))},D:Gr,C:Gr,L:Gr,m:Gr,X:Gr,S:Gr,M:Gr},p:0,findDOMNode:null},TA=Symbol.for("react.portal"),NA=Symbol.for("react.recoverable"),gx=Symbol.for("react.optimistic_key");function AA(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:TA,key:a==null?null:a===gx?gx:""+a,children:e,containerInfo:t,implementation:n}}var as=SA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Iu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=cn;Qt.browser=function(e){return{$$typeof:NA,_reason:e}};Qt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(xx(299));return AA(e,t,null,n)};Qt.flushSync=function(e){var t=as.T,n=cn.p;try{if(as.T=null,cn.p=2,e)return e()}finally{as.T=t,cn.p=n,cn.d.f()}};Qt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,cn.d.C(e,t))};Qt.prefetchDNS=function(e){typeof e=="string"&&cn.d.D(e)};Qt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Iu(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?cn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:o}):n==="script"&&cn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Qt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Iu(t.as,t.crossOrigin);cn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&cn.d.M(e)};Qt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Iu(n,t.crossOrigin);cn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Qt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Iu(t.as,t.crossOrigin);cn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else cn.d.m(e)};Qt.requestFormReset=function(e){cn.d.r(e)};Qt.unstable_batchedUpdates=function(e,t){return e(t)};Qt.useFormState=function(e,t,n){return as.H.useFormState(e,t,n)};Qt.useFormStatus=function(){return as.H.useHostTransitionStatus()};Qt.version="19.3.1"});var kx=Ia((iD,wx)=>{"use strict";function vx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vx)}catch(e){console.error(e)}}vx(),wx.exports=yx()});var sw=Ia(kd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gt=mx(),l0=j(),CA=kx();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xs(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Sx(e){if(Xs(e)!==e)throw Error(z(188))}function EA(e){var t=e.alternate;if(!t){if(t=Xs(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(a=r.return,a!==null){n=a;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Sx(r),e;if(o===a)return Sx(r),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=r,a=o;else{for(var i=!1,l=r.child;l;){if(l===n){i=!0,n=r,a=o;break}if(l===a){i=!0,a=r,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,a=r;break}if(l===a){i=!0,a=o,n=r;break}l=l.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function d0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=d0(e),t!==null)return t;e=e.sibling}return null}function En(e,t,n,a,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,r,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&En(e.child,t,n,a,r,o))return!0;e=e.sibling}return!1}function li(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Tx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function p0(e){var t=[null,null],n=li(e);return n===null||h0(t,e,n.child,{foundSelf:!1}),t}function h0(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&h0(e,t,n.child,a))return!0;n=n.sibling}return!1}function mt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Vi=null,Oh=null;function MA(e,t,n){return e===n?!0:e===t?(Vi=e,!0):!1}function RA(e,t,n){return e===n?(Oh=e,!1):e===t?(Oh!==null&&(Vi=e),!0):!1}function Nx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function zh(e,t,n){for(var a=0,r=e;r;r=n(r))a++;r=0;for(var o=t;o;o=n(o))r++;for(;0<a-r;)e=n(e),a--;for(;0<r-a;)t=n(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Oe=Object.assign,BA=Symbol.for("react.element"),Yu=Symbol.for("react.transitional.element"),cs=Symbol.for("react.portal"),Ki=Symbol.for("react.fragment"),f0=Symbol.for("react.strict_mode"),_h=Symbol.for("react.profiler"),b0=Symbol.for("react.consumer"),Fa=Symbol.for("react.context"),Xf=Symbol.for("react.forward_ref"),Dh=Symbol.for("react.suspense"),Lh=Symbol.for("react.suspense_list"),qf=Symbol.for("react.memo"),Kr=Symbol.for("react.lazy"),Hh=Symbol.for("react.activity"),OA=Symbol.for("react.legacy_hidden"),zA=Symbol.for("react.memo_cache_sentinel"),$h=Symbol.for("react.view_transition"),_A=Symbol.for("react.recoverable"),Ax=Symbol.iterator;function rs(e){return e===null||typeof e!="object"?null:(e=Ax&&e[Ax]||e["@@iterator"],typeof e=="function"?e:null)}var DA=Symbol.for("react.client.reference");function Uh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===DA?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ki:return"Fragment";case _h:return"Profiler";case f0:return"StrictMode";case Dh:return"Suspense";case Lh:return"SuspenseList";case Hh:return"Activity";case $h:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case cs:return"Portal";case Fa:return e.displayName||"Context";case b0:return(e._context.displayName||"Context")+".Consumer";case Xf:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case qf:return t=e.displayName||null,t!==null?t:Uh(e.type)||"Memo";case Kr:t=e._payload,e=e._init;try{return Uh(e(t))}catch{}}return null}var ds=Array.isArray,P=l0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=CA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Fo={pending:!1,data:null,method:null,action:null},jh=[],Fi=-1;function tr(e){return{current:e}}function Ht(e){0>Fi||(e.current=jh[Fi],jh[Fi]=null,Fi--)}function He(e,t){Fi++,jh[Fi]=e.current,e.current=t}var Pa=tr(null),Es=tr(null),no=tr(null),Ec=tr(null);function Mc(e,t){switch(He(no,t),He(Es,e),He(Pa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?jy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=jy(t),e=H1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ht(Pa),He(Pa,e)}function fl(){Ht(Pa),Ht(Es),Ht(no)}function Ih(e){var t=e.memoizedState;t!==null&&(Tl._currentValue=t.memoizedState,He(Ec,e)),t=Pa.current;var n=H1(t,e.type);t!==n&&(He(Es,e),He(Pa,n))}function Rc(e){Es.current===e&&(Ht(Pa),Ht(Es)),Ec.current===e&&(Ht(Ec),Tl._currentValue=Fo)}var th,Cx;function qr(e){if(th===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);th=t&&t[1]||"",Cx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+th+e+Cx}var nh=!1;function ah(e,t){if(!e||nh)return"";nh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(f){var d=f}Reflect.construct(e,[],p)}else{try{p.call()}catch(f){d=f}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(f){d=f}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(f){if(f&&d&&typeof f.stack=="string")return[f.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),u=l.split(`
`);for(r=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(a===s.length||r===u.length)for(a=s.length-1,r=u.length-1;1<=a&&0<=r&&s[a]!==u[r];)r--;for(;1<=a&&0<=r;a--,r--)if(s[a]!==u[r]){if(a!==1||r!==1)do if(a--,r--,0>r||s[a]!==u[r]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=r);break}}}finally{nh=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?qr(n):""}function LA(e,t){switch(e.tag){case 26:case 27:case 5:return qr(e.type);case 16:return qr("Lazy");case 13:return e.child!==t&&t!==null?qr("Suspense Fallback"):qr("Suspense");case 19:return qr("SuspenseList");case 0:case 15:return ah(e.type,!1);case 11:return ah(e.type.render,!1);case 1:return ah(e.type,!0);case 31:return qr("Activity");case 30:return qr("ViewTransition");default:return""}}function Ex(e){try{var t="",n=null;do t+=LA(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Yh=Object.prototype.hasOwnProperty,Vf=gt.unstable_scheduleCallback,rh=gt.unstable_cancelCallback,HA=gt.unstable_shouldYield,$A=gt.unstable_requestPaint,In=gt.unstable_now,UA=gt.unstable_getCurrentPriorityLevel,m0=gt.unstable_ImmediatePriority,g0=gt.unstable_UserBlockingPriority,Bc=gt.unstable_NormalPriority,jA=gt.unstable_LowPriority,x0=gt.unstable_IdlePriority,IA=gt.log,YA=gt.unstable_setDisableYieldValue,qs=null,Yn=null;function Qr(e){if(typeof IA=="function"&&YA(e),Yn&&typeof Yn.setStrictMode=="function")try{Yn.setStrictMode(qs,e)}catch{}}var Gn=Math.clz32?Math.clz32:qA,GA=Math.log,XA=Math.LN2;function qA(e){return e>>>=0,e===0?32:31-(GA(e)/XA|0)|0}var Gu=256,Xu=262144,qu=4194304;function Go(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ad(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~o,a!==0?r=Go(a):(i&=l,i!==0?r=Go(i):n||(n=l&~e,n!==0&&(r=Go(n))))):(l=a&~o,l!==0?r=Go(l):i!==0?r=Go(i):n||(n=a&~e,n!==0&&(r=Go(n)))),r===0?0:t!==0&&t!==r&&(t&o)===0&&(o=r&-r,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:r}function Vs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function y0(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Gn(n),r=1<<a;t|=e[a],n&=~r}return t}function VA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v0(){var e=qu;return qu<<=1,(qu&62914560)===0&&(qu=4194304),e}function oh(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ks(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function KA(e,t,n,a,r,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Gn(n),p=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var h=d[c];h!==null&&(h.lane&=-536870913)}n&=~p}a!==0&&w0(e,a,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function w0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Gn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function k0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Gn(n),r=1<<a;r&t|e[a]&t&&(e[a]|=t),n&=~r}}function S0(e,t){var n=t&-t;return n=(n&42)!==0?1:Kf(n),(n&(e.suspendedLanes|t))!==0?0:n}function Kf(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ff(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function T0(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:ow(e.type))}function Mx(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Mr=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Mr,Mn="__reactProps$"+Mr,Cl="__reactContainer$"+Mr,Rx="__reactEvents$"+Mr,FA="__reactListeners$"+Mr,ZA="__reactHandles$"+Mr,Bx="__reactResources$"+Mr,Fs="__reactMarker$"+Mr,Oc="__reactLoad$"+Mr;function rd(e){delete e[Dt],delete e[Mn],delete e[FA],delete e[ZA]}function Vo(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[Cl]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Fy(e);e!==null;){if(n=e[Dt])return n;e=Fy(e)}return t}e=n,n=e.parentNode}return null}function El(e){if(e=e[Dt]||e[Cl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ps(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function rl(e){var t=e[Bx];return t||(t=e[Bx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Tt(e){e[Fs]=!0}function N0(e){e[Oc]=void 0}var A0=new Set,C0={};function si(e,t){bl(e,t),bl(e+"Capture",t)}function bl(e,t){for(C0[e]=t,e=0;e<t.length;e++)A0.add(t[e])}var QA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ox={},zx={};function WA(e){return Yh.call(zx,e)?!0:Yh.call(Ox,e)?!1:QA.test(e)?zx[e]=!0:(Ox[e]=!0,!1)}var be=!1;function _x(){var e=be;return be=!1,e}function uc(e,t,n){if(WA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Vu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function gr(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Hn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function E0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function PA(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gh(e){if(!e._valueTracker){var t=E0(e)?"checked":"value";e._valueTracker=PA(e,t,""+e[t])}}function M0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=E0(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var JA=/[\n"\\]/g;function na(e){return e.replace(JA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Xh(e,t,n,a,r,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Hn(t)):e.value!==""+Hn(t)&&(e.value=""+Hn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?ih(e,Hn(e.value)):ih(e,Hn(t)):n!=null?ih(e,Hn(n)):a!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Hn(l):e.removeAttribute("name")}function R0(e,t,n,a,r,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Gh(e);return}n=n!=null?""+Hn(n):"",t=t!=null?""+Hn(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Gh(e)}function ih(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ol(e,t,n,a){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Hn(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function B0(e,t,n){if(t!=null&&(t=""+Hn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Hn(n):""}function O0(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(ds(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Hn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Gh(e)}function ml(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var eC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dx(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||eC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function z0(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",be=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&n[r]!==a&&(Dx(e,r,a),be=!0)}else for(var o in t)t.hasOwnProperty(o)&&Dx(e,o,t[o])}function Zf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),nC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cc(e){return nC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Za(){}var qh=null;function Qf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zi=null,il=null;function Lx(e){var t=El(e);if(t&&(e=t.stateNode)){var n=e[Mn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Xh(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+na(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var r=a[Mn]||null;if(!r)throw Error(z(90));Xh(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&M0(a)}break e;case"textarea":B0(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ol(e,!!n.multiple,t,!1)}}}var lh=!1;function _0(e,t,n){if(lh)return e(t,n);lh=!0;try{var a=e(t);return a}finally{if(lh=!1,(Zi!==null||il!==null)&&(xd(),Zi&&(t=Zi,e=il,il=Zi=null,Lx(t),e)))for(t=0;t<e.length;t++)Lx(e[t])}}function Ms(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Mn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vh=!1;if(Sr)try{ji={},Object.defineProperty(ji,"passive",{get:function(){Vh=!0}}),window.addEventListener("test",ji,ji),window.removeEventListener("test",ji,ji)}catch{Vh=!1}var ji,Wr=null,Wf=null,dc=null;function D0(){if(dc)return dc;var e,t=Wf,n=t.length,a,r="value"in Wr?Wr.value:Wr.textContent,o=r.length;for(e=0;e<n&&t[e]===r[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===r[o-a];a++);return dc=r.slice(e,1<a?1-a:void 0)}function pc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ku(){return!0}function Hx(){return!1}function fn(e){function t(n,a,r,o,i){this._reactName=n,this._targetInst=r,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ku:Hx,this.isPropagationStopped=Hx,this}return Oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ku)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ku)},persist:function(){},isPersistent:Ku}),t}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},od=fn(xo),Zs=Oe({},xo,{view:0,detail:0}),aC=fn(Zs),sh,uh,os,id=Oe({},Zs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==os&&(os&&e.type==="mousemove"?(sh=e.screenX-os.screenX,uh=e.screenY-os.screenY):uh=sh=0,os=e),sh)},movementY:function(e){return"movementY"in e?e.movementY:uh}}),$x=fn(id),rC=Oe({},id,{dataTransfer:0}),oC=fn(rC),iC=Oe({},Zs,{relatedTarget:0}),ch=fn(iC),lC=Oe({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),sC=fn(lC),uC=Oe({},xo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cC=fn(uC),dC=Oe({},xo,{data:0}),Ux=fn(dC),pC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fC[e])?!!t[e]:!1}function Pf(){return bC}var mC=Oe({},Zs,{key:function(e){if(e.key){var t=pC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=pc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pf,charCode:function(e){return e.type==="keypress"?pc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?pc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gC=fn(mC),xC=Oe({},id,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jx=fn(xC),yC=Oe({},xo,{submitter:0}),vC=fn(yC),wC=Oe({},Zs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pf}),kC=fn(wC),SC=Oe({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),TC=fn(SC),NC=Oe({},id,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),AC=fn(NC),CC=Oe({},xo,{newState:0,oldState:0,source:0}),EC=fn(CC),MC=[9,13,27,32],Jf=Sr&&"CompositionEvent"in window,bs=null;Sr&&"documentMode"in document&&(bs=document.documentMode);var RC=Sr&&"TextEvent"in window&&!bs,L0=Sr&&(!Jf||bs&&8<bs&&11>=bs),Ix=" ",Yx=!1;function H0(e,t){switch(e){case"keyup":return MC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Qi=!1;function BC(e,t){switch(e){case"compositionend":return $0(t);case"keypress":return t.which!==32?null:(Yx=!0,Ix);case"textInput":return e=t.data,e===Ix&&Yx?null:e;default:return null}}function OC(e,t){if(Qi)return e==="compositionend"||!Jf&&H0(e,t)?(e=D0(),dc=Wf=Wr=null,Qi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return L0&&t.locale!=="ko"?null:t.data;default:return null}}var zC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zC[e.type]:t==="textarea"}function U0(e,t,n,a){Zi?il?il.push(a):il=[a]:Zi=a,t=ed(t,"onChange"),0<t.length&&(n=new od("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var ms=null,Rs=null;function _C(e){_1(e,0)}function ld(e){var t=ps(e);if(M0(t))return e}function Xx(e,t){if(e==="change")return t}var j0=!1;Sr&&(Sr?(Zu="oninput"in document,Zu||(dh=document.createElement("div"),dh.setAttribute("oninput","return;"),Zu=typeof dh.oninput=="function"),Fu=Zu):Fu=!1,j0=Fu&&(!document.documentMode||9<document.documentMode));var Fu,Zu,dh;function qx(){ms&&(ms.detachEvent("onpropertychange",I0),Rs=ms=null)}function I0(e){if(e.propertyName==="value"&&ld(Rs)){var t=[];U0(t,Rs,e,Qf(e)),_0(_C,t)}}function DC(e,t,n){e==="focusin"?(qx(),ms=t,Rs=n,ms.attachEvent("onpropertychange",I0)):e==="focusout"&&qx()}function LC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ld(Rs)}function HC(e,t){if(e==="click")return ld(t)}function $C(e,t){if(e==="input"||e==="change")return ld(t)}function UC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var qn=typeof Object.is=="function"?Object.is:UC;function Bs(e,t){if(qn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var r=n[a];if(!Yh.call(t,r)||!qn(e[r],t[r]))return!1}return!0}function Kh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Vx(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kx(e,t){var n=Vx(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Vx(n)}}function Y0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Y0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function G0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kh(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kh(e.document)}return t}function eb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var jC=Sr&&"documentMode"in document&&11>=document.documentMode,Wi=null,Fh=null,gs=null,Zh=!1;function Fx(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zh||Wi==null||Wi!==Kh(a)||(a=Wi,"selectionStart"in a&&eb(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),gs&&Bs(gs,a)||(gs=a,a=ed(Fh,"onSelect"),0<a.length&&(t=new od("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Wi)))}function Io(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Pi={animationend:Io("Animation","AnimationEnd"),animationiteration:Io("Animation","AnimationIteration"),animationstart:Io("Animation","AnimationStart"),transitionrun:Io("Transition","TransitionRun"),transitionstart:Io("Transition","TransitionStart"),transitioncancel:Io("Transition","TransitionCancel"),transitionend:Io("Transition","TransitionEnd")},ph={},X0={};Sr&&(X0=document.createElement("div").style,"AnimationEvent"in window||(delete Pi.animationend.animation,delete Pi.animationiteration.animation,delete Pi.animationstart.animation),"TransitionEvent"in window||delete Pi.transitionend.transition);function ui(e){if(ph[e])return ph[e];if(!Pi[e])return e;var t=Pi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in X0)return ph[e]=t[n];return e}var q0=ui("animationend"),V0=ui("animationiteration"),K0=ui("animationstart"),IC=ui("transitionrun"),YC=ui("transitionstart"),GC=ui("transitioncancel"),F0=ui("transitionend"),Z0=new Map,Qh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qh.push("scrollEnd");function Ra(e,t){Z0.set(e,t),si(t,[e])}var XC=0;function Tr(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ma.identifierPrefix;var n=XC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Zx(e){if(e==null||typeof e=="string")return e;var t=null,n=hl;if(n!==null)for(var a=0;a<n.length;a++){var r=e[n[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Rr(e,t){return e=Zx(e),t=Zx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var zc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Jn=[],Ji=0,tb=0;function sd(){for(var e=Ji,t=tb=Ji=0;t<e;){var n=Jn[t];Jn[t++]=null;var a=Jn[t];Jn[t++]=null;var r=Jn[t];Jn[t++]=null;var o=Jn[t];if(Jn[t++]=null,a!==null&&r!==null){var i=a.pending;i===null?r.next=r:(r.next=i.next,i.next=r),a.pending=r}o!==0&&Q0(n,r,o)}}function ud(e,t,n,a){Jn[Ji++]=e,Jn[Ji++]=t,Jn[Ji++]=n,Jn[Ji++]=a,tb|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function nb(e,t,n,a){return ud(e,t,n,a),_c(e)}function ci(e,t){return ud(e,null,null,t),_c(e)}function Q0(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var r=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&t!==null&&(r=31-Gn(n),e=o.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=n|536870912),o):null}function _c(e){if(50<Cs)throw Cs=0,kc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var el={};function qC(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,n,a){return new qC(e,t,n,a)}function ab(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wr(e,t){var n=e.alternate;return n===null?(n=An(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function W0(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function hc(e,t,n,a,r,o){var i=0;if(a=e,typeof a=="function")ab(a)&&(i=1);else if(typeof a=="string")i=g3(e,n,Pa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Hh:return e=An(31,n,t,r),e.elementType=Hh,e.lanes=o,e;case Ki:return Zo(n.children,r,o,t);case f0:i=8,r|=24;break;case _h:return e=An(12,n,t,r|2),e.elementType=_h,e.lanes=o,e;case Dh:return e=An(13,n,t,r),e.elementType=Dh,e.lanes=o,e;case Lh:return e=An(19,n,t,r),e.elementType=Lh,e.lanes=o,e;case OA:case $h:return e=r|32,e=An(30,n,t,e),e.elementType=$h,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Fa:i=10;break e;case b0:i=9;break e;case Xf:i=11;break e;case qf:i=14;break e;case Kr:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=An(i,n,t,r),t.elementType=e,t.type=a,t.lanes=o,t}function Zo(e,t,n,a){return e=An(7,e,a,t),e.lanes=n,e}function hh(e,t,n){return e=An(6,e,null,t),e.lanes=n,e}function P0(e){var t=An(18,null,null,0);return t.stateNode=e,t}function fh(e,t,n){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qx=new WeakMap;function aa(e,t){if(typeof e=="object"&&e!==null){var n=Qx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ex(t)},Qx.set(e,t),t)}return{value:e,source:t,stack:Ex(t)}}var tl=[],nl=0,Dc=null,Os=0,ea=[],ta=0,ho=null,Qa=1,Wa="";function yr(e,t){tl[nl++]=Os,tl[nl++]=Dc,Dc=e,Os=t}function J0(e,t,n){ea[ta++]=Qa,ea[ta++]=Wa,ea[ta++]=ho,ho=e;var a=Qa;e=Wa;var r=32-Gn(a)-1;a&=~(1<<r),n+=1;var o=32-Gn(t)+r;if(30<o){var i=r-r%5;o=(a&(1<<i)-1).toString(32),a>>=i,r-=i,Qa=1<<32-Gn(t)+r|n<<r|a,Wa=o+e}else Qa=1<<o|n<<r|a,Wa=e}function cd(e){e.return!==null&&(yr(e,1),J0(e,1,0))}function rb(e){for(;e===Dc;)Dc=tl[--nl],tl[nl]=null,Os=tl[--nl],tl[nl]=null;for(;e===ho;)ho=ea[--ta],ea[ta]=null,Wa=ea[--ta],ea[ta]=null,Qa=ea[--ta],ea[ta]=null}function ev(e,t){ea[ta++]=Qa,ea[ta++]=Wa,ea[ta++]=ho,Qa=t.id,Wa=t.overflow,ho=e}var Nt=null,Le=null,re=!1,ao=null,ra=!1,Wh=Error(z(519));function fo(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zs(aa(t,e)),Wh}function Wx(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Dt]=e,t[Mn]=a,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Hs.length;n++)le(Hs[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),R0(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),O0(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||L1(t.textContent,n)?(a.popover!=null&&(le("beforetoggle",t),le("toggle",t)),a.onScroll!=null&&le("scroll",t),a.onScrollEnd!=null&&le("scrollend",t),a.onClick!=null&&(t.onclick=Za),t=!0):t=!1,t||fo(e,!0)}function Lc(e){for(Nt=e.return;Nt;)switch(Nt.tag){case 5:case 31:case 13:ra=!1;return;case 27:case 3:ra=!0;return;default:Nt=Nt.return}}function Ii(e){if(e!==Nt)return!1;if(!re)return Lc(e),re=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Lf(e.type,e.memoizedProps)),n=!n),n&&Le&&fo(e),Lc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Le=Ky(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Le=Ky(e)}else t===27?(t=Le,yo(e.type)?(e=jf,jf=null,Le=e):Le=t):Le=Nt?oa(e.stateNode.nextSibling):null;return!0}function Jo(){Le=Nt=null,re=!1}function bh(){var e=ao;return e!==null&&(Tn===null?Tn=e:Tn.push.apply(Tn,e),ao=null),e}function zs(e){ao===null?ao=[e]:ao.push(e)}var Ph=tr(null),di=null,vr=null;function Pr(e,t,n){He(Ph,t._currentValue),t._currentValue=n}function kr(e){e._currentValue=Ph.current,Ht(Ph)}function fc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Jh(e,t,n,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var i=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),fc(o.return,n,e),a||(i=null);break e}o=l.next}}else if(r.tag===18){if(i=r.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),fc(i,n,e),i=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),fc(r.return,n,e),i=r.child,i=i!==null?i.sibling:null):i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function ei(e,t,n,a){e=null;for(var r=t,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var i=r.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var l=r.type;qn(r.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(r===Ec.current){if(i=r.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Tl):e=[Tl])}r=r.return}return e!==null&&Jh(t,e,n,a),t.flags|=262144,e!==null}function Hc(e){for(e=e.firstContext;e!==null;){if(!qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ti(e){di=e,vr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Lt(e){return tv(di,e)}function Qu(e,t){return di===null&&ti(e),tv(e,t)}function tv(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},vr===null){if(e===null)throw Error(z(308));vr=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else vr=vr.next=t;return n}var VC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},KC=gt.unstable_scheduleCallback,FC=gt.unstable_NormalPriority,ut={$$typeof:Fa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ob(){return{controller:new VC,data:new Map,refCount:0}}function Qs(e){e.refCount--,e.refCount===0&&KC(FC,function(){e.controller.abort()})}function Px(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var hs=null;function ZC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var xs=null,ef=0,ni=0,ll=null;function QC(e,t){if(xs===null){var n=xs=[];ef=0,ni=zb(),ll={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ef++,t.then(Jx,Jx),t}function Jx(){if(--ef===0&&(hs=null,xs!==null)){ll!==null&&(ll.status="fulfilled");var e=xs;xs=null,ni=0,ll=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function WC(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),a}var ey=P.S;P.S=function(e,t){if(y1=In(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&QC(e,t),hs!==null)for(var n=wl;n!==null;)Px(n,hs),n=n.next;if(n=e.types,n!==null){for(var a=wl;a!==null;)Px(a,n),a=a.next;if(ni!==0){a=hs,a===null&&(a=hs=[]);for(var r=0;r<n.length;r++){var o=n[r];a.indexOf(o)===-1&&a.push(o)}}}ey!==null&&ey(e,t)};var Qo=tr(null);function ib(){var e=Qo.current;return e!==null?e:Be.pooledCache}function bc(e,t){t===null?He(Qo,Qo.current):He(Qo,t.pool)}function nv(){var e=ib();return e===null?null:{parent:ut._currentValue,pool:e}}var Ml=Error(z(460)),lb=Error(z(474)),dd=Error(z(542)),$c={then:function(){}};function ty(e){return e=e.status,e==="fulfilled"||e==="rejected"}function av(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Za,Za),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ay(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Za,Za);else{if(e=Be,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ay(e),e}throw Wo=t,Ml}}function Xo(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Wo=n,Ml):n}}var Wo=null;function ny(){if(Wo===null)throw Error(z(459));var e=Wo;return Wo=null,e}function ay(e){if(e===Ml||e===dd)throw Error(z(483))}var sl=null,_s=0;function Wu(e){var t=_s;return _s+=1,sl===null&&(sl=[]),av(sl,e,t)}function Xr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Pu(e,t){throw t.$$typeof===BA?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rv(e){function t(m,g){if(e){var b=m.deletions;b===null?(m.deletions=[g],m.flags|=16):b.push(g)}}function n(m,g){if(!e)return null;for(;g!==null;)t(m,g),g=g.sibling;return null}function a(m){for(var g=new Map;m!==null;)m.key===null?g.set(m.index,m):g.set(m.key,m),m=m.sibling;return g}function r(m,g){return m=wr(m,g),m.index=0,m.sibling=null,m}function o(m,g,b){return m.index=b,e?(b=m.alternate,b!==null?(b=b.index,b<g?(m.flags|=2,g):b):(m.flags|=134217730,g)):(m.flags|=1048576,g)}function i(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function l(m,g,b,y){return g===null||g.tag!==6?(g=hh(b,m.mode,y),g.return=m,g):(g=r(g,b),g.return=m,g)}function s(m,g,b,y){var w=b.type;return w===Ki?(m=c(m,g,b.props.children,y,b.key),Xr(m,b),m):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Kr&&Xo(w)===g.type)?(g=r(g,b.props),Xr(g,b),g.return=m,g):(g=hc(b.type,b.key,b.props,null,m.mode,y),Xr(g,b),g.return=m,g)}function u(m,g,b,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==b.containerInfo||g.stateNode.implementation!==b.implementation?(g=fh(b,m.mode,y),g.return=m,g):(g=r(g,b.children||[]),g.return=m,g)}function c(m,g,b,y,w){return g===null||g.tag!==7?(g=Zo(b,m.mode,y,w),g.return=m,g):(g=r(g,b),g.return=m,g)}function p(m,g,b){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=hh(""+g,m.mode,b),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Yu:return b=hc(g.type,g.key,g.props,null,m.mode,b),Xr(b,g),b.return=m,b;case cs:return g=fh(g,m.mode,b),g.return=m,g;case Kr:return g=Xo(g),p(m,g,b)}if(ds(g)||rs(g))return g=Zo(g,m.mode,b,null),g.return=m,g;if(typeof g.then=="function")return p(m,Wu(g),b);if(g.$$typeof===Fa)return p(m,Qu(m,g),b);Pu(m,g)}return null}function d(m,g,b,y){var w=g!==null?g.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return w!==null?null:l(m,g,""+b,y);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Yu:return b.key===w?s(m,g,b,y):null;case cs:return b.key===w?u(m,g,b,y):null;case Kr:return b=Xo(b),d(m,g,b,y)}if(ds(b)||rs(b))return w!==null?null:c(m,g,b,y,null);if(typeof b.then=="function")return d(m,g,Wu(b),y);if(b.$$typeof===Fa)return d(m,g,Qu(m,b),y);Pu(m,b)}return null}function h(m,g,b,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(b)||null,l(g,m,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Yu:return m=m.get(y.key===null?b:y.key)||null,s(g,m,y,w);case cs:return m=m.get(y.key===null?b:y.key)||null,u(g,m,y,w);case Kr:return y=Xo(y),h(m,g,b,y,w)}if(ds(y)||rs(y))return m=m.get(b)||null,c(g,m,y,w,null);if(typeof y.then=="function")return h(m,g,b,Wu(y),w);if(y.$$typeof===Fa)return h(m,g,b,Qu(g,y),w);Pu(g,y)}return null}function f(m,g,b,y){for(var w=null,k=null,T=g,B=g=0,O=null;T!==null&&B<b.length;B++){T.index>B?(O=T,T=null):O=T.sibling;var E=d(m,T,b[B],y);if(E===null){T===null&&(T=O);break}e&&T&&E.alternate===null&&t(m,T),g=o(E,g,B),k===null?w=E:k.sibling=E,k=E,T=O}if(B===b.length)return n(m,T),re&&yr(m,B),w;if(T===null){for(;B<b.length;B++)T=p(m,b[B],y),T!==null&&(g=o(T,g,B),k===null?w=T:k.sibling=T,k=T);return re&&yr(m,B),w}for(T=a(T);B<b.length;B++)O=h(T,m,B,b[B],y),O!==null&&(e&&(E=O.alternate,E!==null&&T.delete(E.key===null?B:E.key)),g=o(O,g,B),k===null?w=O:k.sibling=O,k=O);return e&&T.forEach(function(H){return t(m,H)}),re&&yr(m,B),w}function x(m,g,b,y){if(b==null)throw Error(z(151));for(var w=null,k=null,T=g,B=g=0,O=null,E=b.next();T!==null&&!E.done;B++,E=b.next()){T.index>B?(O=T,T=null):O=T.sibling;var H=d(m,T,E.value,y);if(H===null){T===null&&(T=O);break}e&&T&&H.alternate===null&&t(m,T),g=o(H,g,B),k===null?w=H:k.sibling=H,k=H,T=O}if(E.done)return n(m,T),re&&yr(m,B),w;if(T===null){for(;!E.done;B++,E=b.next())E=p(m,E.value,y),E!==null&&(g=o(E,g,B),k===null?w=E:k.sibling=E,k=E);return re&&yr(m,B),w}for(T=a(T);!E.done;B++,E=b.next())E=h(T,m,B,E.value,y),E!==null&&(e&&(O=E.alternate,O!==null&&T.delete(O.key===null?B:O.key)),g=o(E,g,B),k===null?w=E:k.sibling=E,k=E);return e&&T.forEach(function($){return t(m,$)}),re&&yr(m,B),w}function v(m,g,b,y){if(typeof b=="object"&&b!==null&&b.type===Ki&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Yu:e:{for(var w=b.key;g!==null;){if(g.key===w){if(w=b.type,w===Ki){if(g.tag===7){n(m,g.sibling),y=r(g,b.props.children),Xr(y,b),y.return=m,m=y;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Kr&&Xo(w)===g.type){n(m,g.sibling),y=r(g,b.props),Xr(y,b),y.return=m,m=y;break e}n(m,g);break}else t(m,g);g=g.sibling}b.type===Ki?(y=Zo(b.props.children,m.mode,y,b.key),Xr(y,b),y.return=m,m=y):(y=hc(b.type,b.key,b.props,null,m.mode,y),Xr(y,b),y.return=m,m=y)}return i(m);case cs:e:{for(w=b.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===b.containerInfo&&g.stateNode.implementation===b.implementation){n(m,g.sibling),y=r(g,b.children||[]),y.return=m,m=y;break e}else{n(m,g);break}else t(m,g);g=g.sibling}y=fh(b,m.mode,y),y.return=m,m=y}return i(m);case Kr:return b=Xo(b),v(m,g,b,y)}if(ds(b))return f(m,g,b,y);if(rs(b)){if(w=rs(b),typeof w!="function")throw Error(z(150));return b=w.call(b),x(m,g,b,y)}if(typeof b.then=="function")return v(m,g,Wu(b),y);if(b.$$typeof===Fa)return v(m,g,Qu(m,b),y);Pu(m,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,g!==null&&g.tag===6?(n(m,g.sibling),y=r(g,b),y.return=m,m=y):(n(m,g),y=hh(b,m.mode,y),y.return=m,m=y),i(m)):n(m,g)}return function(m,g,b,y){try{_s=0;var w=v(m,g,b,y);return sl=null,w}catch(T){if(T===Ml||T===dd)throw T;var k=An(29,T,null,m.mode);return k.lanes=y,k.return=m,k}}}var ai=rv(!0),ov=rv(!1),Fr=!1;function sb(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ro(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function oo(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ye&2)!==0){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=_c(e),Q0(e,null,n),t}return ud(e,a,t,n),_c(e)}function ys(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,k0(e,n)}}function mh(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?r=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?r=o=t:o=o.next=t}else r=o=t;n={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var nf=!1;function vs(){if(nf){var e=ll;if(e!==null)throw e}}function ws(e,t,n,a){nf=!1;var r=e.updateQueue;Fr=!1;var o=r.firstBaseUpdate,i=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==i&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=r.baseState;i=0,c=u=s=null,l=o;do{var d=l.lane&-536870913,h=d!==l.lane;if(h?(de&d)===d:(a&d)===d){d!==0&&d===ni&&(nf=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var f=e,x=l;d=t;var v=n;switch(x.tag){case 1:if(f=x.payload,typeof f=="function"){p=f.call(v,p,d);break e}p=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=x.payload,d=typeof f=="function"?f.call(v,p,d):f,d==null)break e;p=Oe({},p,d);break e;case 2:Fr=!0}}d=l.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=r.callbacks,h===null?r.callbacks=[d]:h.push(d))}else h={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=h,s=p):c=c.next=h,i|=d;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;h=l,l=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);c===null&&(s=p),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=c,o===null&&(r.shared.lanes=0),go|=i,e.lanes=i,e.memoizedState=p}}function iv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function lv(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)iv(n[e],t)}var bo=tr(null),Uc=tr(0);function ry(e,t){e=Er,He(Uc,e),He(bo,t),Er=e|t.baseLanes}function af(){He(Uc,Er),He(bo,bo.current)}function ub(){Er=Uc.current,Ht(bo),Ht(Uc)}var jt=tr(null),Wt=null;function io(e){var t=e.alternate;He($t,$t.current&1),He(jt,e),Wt===null&&(t===null||bo.current!==null||t.memoizedState!==null)&&(Wt=e)}function rf(e){He($t,$t.current),He(jt,e),Wt===null&&(Wt=e)}function sv(e){e.tag===22?(He($t,$t.current),He(jt,e),Wt===null&&(Wt=e)):lo()}function lo(){He($t,$t.current),He(jt,jt.current)}function $n(e){Ht(jt),Wt===e&&(Wt=null),Ht($t)}var $t=tr(0);function Ds(e,t){He(jt,jt.current),He($t,t)}function cb(e){Ht($t),Ht(jt),Wt===e&&(Wt=null)}function jc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Uf(n)||Hb(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Nr=0,ae=null,Ee=null,st=null,Ic=!1,ul=!1,ri=!1,Yc=0,Ls=0,cl=null,PC=0;function Je(){throw Error(z(321))}function db(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!qn(e[n],t[n]))return!1;return!0}function pb(e,t,n,a,r,o){return Nr=o,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?Uv:jv,ri=!1,o=n(a,r),ri=!1,ul&&(o=cv(t,n,a,r)),uv(e),o}function uv(e){P.H=Gc;var t=Ee!==null&&Ee.next!==null;if(Nr=0,st=Ee=ae=null,Ic=!1,Ls=0,cl=null,t)throw Error(z(300));e===null||ct||(e=e.dependencies,e!==null&&Hc(e)&&(ct=!0))}function cv(e,t,n,a){ae=e;var r=0;do{if(ul&&(cl=null),Ls=0,ul=!1,25<=r)throw Error(z(301));if(r+=1,st=Ee=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=i6,o=t(n,a)}while(ul);return o}function JC(){var e=P.H,t=e.useState()[0];return t=typeof t.then=="function"?Ws(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(ae.flags|=1024),t}function hb(){var e=Yc!==0;return Yc=0,e}function fb(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bb(e){if(Ic){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ic=!1}Nr=0,st=Ee=ae=null,ul=!1,Ls=Yc=0,cl=null}function hn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?ae.memoizedState=st=e:st=st.next=e,st}function it(){if(Ee===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=st===null?ae.memoizedState:st.next;if(t!==null)st=t,Ee=e;else{if(e===null)throw ae.alternate===null?Error(z(467)):Error(z(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},st===null?ae.memoizedState=st=e:st=st.next=e}return st}function pd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ws(e){var t=Ls;return Ls+=1,cl===null&&(cl=[]),e=av(cl,e,t),t=ae,(st===null?t.memoizedState:st.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?Uv:jv),e}function hd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ws(e);if(e.$$typeof===_A)return;if(e.$$typeof===Fa)return Lt(e)}throw Error(z(438,String(e)))}function mb(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ae.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=pd(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=zA;return t.index++,n}function Ar(e,t){return typeof t=="function"?t(e):t}function mc(e){var t=it();return gb(t,Ee,e)}function gb(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var r=e.baseQueue,o=a.pending;if(o!==null){if(r!==null){var i=r.next;r.next=o.next,o.next=i}t.baseQueue=r=o,a.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{t=r.next;var l=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(de&p)===p:(Nr&p)===p){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ni&&(c=!0);else if((Nr&d)===d){u=u.next,d===ni&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,i=o):s=s.next=p,ae.lanes|=d,go|=d;p=u.action,ri&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,ae.lanes|=p,go|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=l,!qn(o,e.memoizedState)&&(ct=!0,c&&(n=ll,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function gh(e){var t=it(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,r=n.pending,o=t.memoizedState;if(r!==null){n.pending=null;var i=r=r.next;do o=e(o,i.action),i=i.next;while(i!==r);qn(o,t.memoizedState)||(ct=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function dv(e,t,n){var a=ae,r=it(),o=re;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!qn((Ee||r).memoizedState,n);if(i&&(r.memoizedState=n,ct=!0),r=r.queue,xb(fv.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||i||st!==null&&(st.memoizedState.tag&1)!==0,gl(e?9:8,{destroy:void 0},hv.bind(null,a,r,n,t),null),e){if(a.flags|=2048,Be===null)throw Error(z(349));o||(Nr&127)!==0||pv(a,t,n)}return n}function pv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=pd(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hv(e,t,n,a){t.value=n,t.getSnapshot=a,bv(t)&&mv(e)}function fv(e,t,n){return n(function(){bv(t)&&mv(e)})}function bv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!qn(e,n)}catch{return!0}}function mv(e){var t=ci(e,2);t!==null&&Cn(t,e,2)}function of(e){var t=hn();if(typeof e=="function"){var n=e;if(e=n(),ri){Qr(!0);try{n()}finally{Qr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:e},t}function gv(e,t,n,a){return e.baseState=n,gb(e,Ee,typeof a=="function"?a:Ar)}function e6(e,t,n,a,r){if(bd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};P.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,xv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function xv(e,t){var n=t.action,a=t.payload,r=e.state;if(t.isTransition){var o=P.T,i={};i.types=o!==null?o.types:null,P.T=i;try{var l=n(r,a),s=P.S;s!==null&&s(i,l),oy(e,t,l)}catch(u){lf(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),P.T=o}}else try{o=n(r,a),oy(e,t,o)}catch(u){lf(e,t,u)}}function oy(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){iy(e,t,a)},function(a){return lf(e,t,a)}):iy(e,t,n)}function iy(e,t,n){t.status="fulfilled",t.value=n,yv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,xv(e,n)))}function lf(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,yv(t),t=t.next;while(t!==a)}e.action=null}function yv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function vv(e,t){return t}function ly(e,t){if(re){var n=Be.formState;if(n!==null){e:{var a=ae;if(re){if(Le){t:{for(var r=Le,o=ra;r.nodeType!==8;){if(!o){r=null;break t}if(r=oa(r.nextSibling),r===null){r=null;break t}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){Le=oa(r.nextSibling),a=r.data==="F!";break e}}fo(a)}a=!1}a&&(t=n[0])}}return n=hn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vv,lastRenderedState:t},n.queue=a,n=Lv.bind(null,ae,a),a.dispatch=n,a=of(!1),o=kb.bind(null,ae,!1,a.queue),a=hn(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,n=e6.bind(null,ae,r,o,n),r.dispatch=n,a.memoizedState=e,[t,n,!1]}function sy(e){var t=it();return wv(t,Ee,e)}function wv(e,t,n){if(t=gb(e,t,vv)[0],e=mc(Ar)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ws(t)}catch(i){throw i===Ml?dd:i}else a=t;t=it();var r=t.queue,o=r.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,gl(9,{destroy:void 0},t6.bind(null,r,n),null)),[a,o,e]}function t6(e,t){e.action=t}function uy(e){var t=it(),n=Ee;if(n!==null)return wv(t,n,e);it(),t=t.memoizedState,n=it();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function gl(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ae.updateQueue,t===null&&(t=pd(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function kv(){return it().memoizedState}function gc(e,t,n,a){var r=hn();ae.flags|=e,r.memoizedState=gl(1|t,{destroy:void 0},n,a===void 0?null:a)}function fd(e,t,n,a){var r=it();a=a===void 0?null:a;var o=r.memoizedState.inst;Ee!==null&&a!==null&&db(a,Ee.memoizedState.deps)?r.memoizedState=gl(t,o,n,a):(ae.flags|=e,r.memoizedState=gl(1|t,o,n,a))}function cy(e,t){gc(8390656,8,e,t)}function xb(e,t){fd(2048,8,e,t)}function n6(e){ae.flags|=4;var t=ae.updateQueue;if(t===null)t=pd(),ae.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Sv(e){var t=it().memoizedState;return n6({ref:t,nextImpl:e}),function(){if((ye&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Tv(e,t){return fd(4,2,e,t)}function Nv(e,t){return fd(4,4,e,t)}function Av(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Cv(e,t,n){n=n!=null?n.concat([e]):null,fd(4,4,Av.bind(null,t,e),n)}function yb(){}function Ev(e,t){var n=it();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&db(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Mv(e,t){var n=it();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&db(t,a[1]))return a[0];if(a=e(),ri){Qr(!0);try{e()}finally{Qr(!1)}}return n.memoizedState=[a,t],a}function vb(e,t,n){return n===void 0||(Nr&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=w1(),ae.lanes|=e,go|=e,n)}function Rv(e,t,n,a){return qn(n,t)?n:bo.current!==null?(e=vb(e,n,a),qn(e,t)||(ct=!0),e):(Nr&106)===0||(Nr&1073741824)!==0&&(de&261930)===0?(ct=!0,e.memoizedState=n):(e=w1(),ae.lanes|=e,go|=e,t)}function Bv(e,t,n,a,r){var o=ve.p;ve.p=o!==0&&8>o?o:8;var i=P.T,l={};l.types=i!==null?i.types:null,P.T=l,kb(e,!1,t,n);try{var s=r(),u=P.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=WC(s,a);ks(e,t,c,Xn(e))}else ks(e,t,a,Xn(e))}catch(p){ks(e,t,{then:function(){},status:"rejected",reason:p},Xn())}finally{ve.p=o,i!==null&&l.types!==null&&(i.types=l.types),P.T=i}}function a6(){}function sf(e,t,n,a){if(e.tag!==5)throw Error(z(476));var r=Ov(e).queue;Bv(e,r,t,Fo,n===null?a6:function(){return zv(e),n(a)})}function Ov(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Fo,baseState:Fo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:Fo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function zv(e){var t=Ov(e);t.next===null&&(t=e.alternate.memoizedState),ks(e,t.next.queue,{},Xn())}function wb(){return Lt(Tl)}function _v(){return it().memoizedState}function Dv(){return it().memoizedState}function r6(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xn();e=ro(n);var a=oo(t,e,n);a!==null&&(Cn(a,t,n),ys(a,t,n)),t={cache:ob()},e.payload=t;return}t=t.return}}function o6(e,t,n){var a=Xn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},bd(e)?Hv(t,n):(n=nb(e,t,n,a),n!==null&&(Cn(n,e,a),$v(n,t,a)))}function Lv(e,t,n){var a=Xn();ks(e,t,n,a)}function ks(e,t,n,a){var r={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(bd(e))Hv(t,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(r.hasEagerState=!0,r.eagerState=l,qn(l,i))return ud(e,t,r,0),Be===null&&sd(),!1}catch{}if(n=nb(e,t,r,a),n!==null)return Cn(n,e,a),$v(n,t,a),!0}return!1}function kb(e,t,n,a){if(a={lane:2,revertLane:zb(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bd(e)){if(t)throw Error(z(479))}else t=nb(e,n,a,2),t!==null&&Cn(t,e,2)}function bd(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Hv(e,t){ul=Ic=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function $v(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,k0(e,n)}}var Gc={readContext:Lt,use:hd,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},Uv={readContext:Lt,use:hd,useCallback:function(e,t){return hn().memoizedState=[e,t===void 0?null:t],e},useContext:Lt,useEffect:cy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,gc(4194308,4,Av.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gc(4194308,4,e,t)},useInsertionEffect:function(e,t){gc(4,2,e,t)},useMemo:function(e,t){var n=hn();t=t===void 0?null:t;var a=e();if(ri){Qr(!0);try{e()}finally{Qr(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=hn();if(n!==void 0){var r=n(t);if(ri){Qr(!0);try{n(t)}finally{Qr(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=o6.bind(null,ae,e),[a.memoizedState,e]},useRef:function(e){var t=hn();return e={current:e},t.memoizedState=e},useState:function(e){e=of(e);var t=e.queue,n=Lv.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yb,useDeferredValue:function(e,t){var n=hn();return vb(n,e,t)},useTransition:function(){var e=of(!1);return e=Bv.bind(null,ae,e.queue,!0,!1),hn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ae,r=hn();if(re){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Be===null)throw Error(z(349));(de&127)!==0||pv(a,t,n)}r.memoizedState=n;var o={value:n,getSnapshot:t};return r.queue=o,cy(fv.bind(null,a,o,e),[e]),a.flags|=2048,gl(9,{destroy:void 0},hv.bind(null,a,o,n,t),null),n},useId:function(){var e=hn(),t=Be.identifierPrefix;if(re){var n=Wa,a=Qa;n=(a&~(1<<32-Gn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Yc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=PC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wb,useFormState:ly,useActionState:ly,useOptimistic:function(e){var t=hn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=kb.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:mb,useCacheRefresh:function(){return hn().memoizedState=r6.bind(null,ae)},useEffectEvent:function(e){var t=hn(),n={impl:e};return t.memoizedState=n,function(){if((ye&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},jv={readContext:Lt,use:hd,useCallback:Ev,useContext:Lt,useEffect:xb,useImperativeHandle:Cv,useInsertionEffect:Tv,useLayoutEffect:Nv,useMemo:Mv,useReducer:mc,useRef:kv,useState:function(){return mc(Ar)},useDebugValue:yb,useDeferredValue:function(e,t){var n=it();return Rv(n,Ee.memoizedState,e,t)},useTransition:function(){var e=mc(Ar)[0],t=it().memoizedState;return[typeof e=="boolean"?e:Ws(e),t]},useSyncExternalStore:dv,useId:_v,useHostTransitionStatus:wb,useFormState:sy,useActionState:sy,useOptimistic:function(e,t){var n=it();return gv(n,Ee,e,t)},useMemoCache:mb,useCacheRefresh:Dv,useEffectEvent:Sv},i6={readContext:Lt,use:hd,useCallback:Ev,useContext:Lt,useEffect:xb,useImperativeHandle:Cv,useInsertionEffect:Tv,useLayoutEffect:Nv,useMemo:Mv,useReducer:gh,useRef:kv,useState:function(){return gh(Ar)},useDebugValue:yb,useDeferredValue:function(e,t){var n=it();return Ee===null?vb(n,e,t):Rv(n,Ee.memoizedState,e,t)},useTransition:function(){var e=gh(Ar)[0],t=it().memoizedState;return[typeof e=="boolean"?e:Ws(e),t]},useSyncExternalStore:dv,useId:_v,useHostTransitionStatus:wb,useFormState:uy,useActionState:uy,useOptimistic:function(e,t){var n=it();return Ee!==null?gv(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:mb,useCacheRefresh:Dv,useEffectEvent:Sv};function xh(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var uf={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Xn(),r=ro(a);r.payload=t,n!=null&&(r.callback=n),t=oo(e,r,a),t!==null&&(Cn(t,e,a),ys(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Xn(),r=ro(a);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=oo(e,r,a),t!==null&&(Cn(t,e,a),ys(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xn(),a=ro(n);a.tag=2,t!=null&&(a.callback=t),t=oo(e,a,n),t!==null&&(Cn(t,e,n),ys(t,e,n))}};function dy(e,t,n,a,r,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!Bs(n,a)||!Bs(r,o):!0}function py(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&uf.enqueueReplaceState(t,t.state,null)}function oi(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Oe({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function Iv(e){zc(e)}function Yv(e){console.error(e)}function Gv(e){zc(e)}function Xc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function hy(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function cf(e,t,n){return n=ro(n),n.tag=3,n.payload={element:null},n.callback=function(){Xc(e,t)},n}function Xv(e){return e=ro(e),e.tag=3,e}function qv(e,t,n,a){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var o=a.value;e.payload=function(){return r(o)},e.callback=function(){hy(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){hy(t,n,a),typeof r!="function"&&(so===null?so=new Set([this]):so.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function l6(e,t,n,a,r){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ei(t,n,r,!0),n=jt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Wt===null?Pc():n.alternate===null&&et===0&&(et=3),n.flags&=-257,n.flags|=65536,n.lanes=r,a===$c?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Nh(e,a,r)),!1;case 22:return n.flags|=65536,a===$c?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Nh(e,a,r)),!1}throw Error(z(435,n.tag))}return Nh(e,a,r),Pc(),!1}if(re)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==Wh&&(e=Error(z(422),{cause:a}),zs(aa(e,n)))):(a!==Wh&&(t=Error(z(423),{cause:a}),zs(aa(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=aa(a,n),r=cf(e.stateNode,a,r),mh(e,r),et!==4&&(et=2)),!1;var o=Error(z(520),{cause:a});if(o=aa(o,n),As===null?As=[o]:As.push(o),et!==4&&(et=2),t===null)return!0;a=aa(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=cf(n.stateNode,a,e),mh(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(so===null||!so.has(o))))return n.flags|=65536,r&=-r,n.lanes|=r,r=Xv(r),qv(r,e,n,a),mh(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Sb=Error(z(461)),ct=!1;function bt(e,t,n,a){t.child=e===null?ov(t,null,n,a):ai(t,e.child,n,a)}function fy(e,t,n,a,r){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var l in a)l!=="ref"&&(i[l]=a[l])}else i=a;return ti(t),a=pb(e,t,n,i,o,r),l=hb(),e!==null&&!ct?(fb(e,t,r),Cr(e,t,r)):(re&&l&&cd(t),t.flags|=1,bt(e,t,a,r),t.child)}function by(e,t,n,a,r){if(e===null){var o=n.type;return typeof o=="function"&&!ab(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,Vv(e,t,o,a,r)):(e=hc(n.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Nb(e,r)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Bs,n(i,a)&&e.ref===t.ref)return Cr(e,t,r)}return t.flags|=1,e=wr(o,a),e.ref=t.ref,e.return=t,t.child=e}function Vv(e,t,n,a,r){if(e!==null){var o=e.memoizedProps;if(Bs(o,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=o,Nb(e,r))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,Cr(e,t,r)}return df(e,t,n,a,r)}function Kv(e,t,n,a){var r=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~o}else a=0,t.child=null;return my(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bc(t,o!==null?o.cachePool:null),o!==null?ry(t,o):af(),sv(t);else return a=t.lanes=536870912,my(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(bc(t,o.cachePool),ry(t,o),lo(),t.memoizedState=null):(e!==null&&bc(t,null),af(),lo());return bt(e,t,r,n),t.child}function Ss(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function my(e,t,n,a,r){var o=ib();return o=o===null?null:{parent:ut._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&bc(t,null),af(),sv(t),e!==null&&ei(e,t,a,!0),t.childLanes=r,null}function xc(e,t){return t=md({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function gy(e,t,n){return ai(t,e.child,null,n),e=xc(t,t.pendingProps),e.flags|=2,$n(t),t.memoizedState=null,e}function s6(e,t,n){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(re){if(a.mode==="hidden")return e=xc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ss(null,e);if(rf(t),(e=Le)?(e=K1(e,ra),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ho!==null?{id:Qa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},n=P0(e),n.return=t,t.child=n,Nt=t,Le=null)):e=null,e===null)throw fo(t);return t.lanes=536870912,null}return xc(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(rf(t),r)if(t.flags&256)t.flags&=-257,t=gy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ct||ei(e,t,n,!1),r=(n&e.childLanes)!==0,ct||r){if(bo.current===null){if(a=Be,a!==null&&(i=S0(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,ci(e,i),Cn(a,e,i),Sb;Pc()}t=gy(e,t,n)}else e=o.treeContext,Le=oa(i.nextSibling),Nt=t,re=!0,ao=null,ra=!1,e!==null&&ev(t,e),t=xc(t,a),t.flags|=134221824;return t}return e=wr(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Gi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function df(e,t,n,a,r){return ti(t),n=pb(e,t,n,a,void 0,r),a=hb(),e!==null&&!ct?(fb(e,t,r),Cr(e,t,r)):(re&&a&&cd(t),t.flags|=1,bt(e,t,n,r),t.child)}function xy(e,t,n,a,r,o){return ti(t),t.updateQueue=null,n=cv(t,a,n,r),uv(e),a=hb(),e!==null&&!ct?(fb(e,t,o),Cr(e,t,o)):(re&&a&&cd(t),t.flags|=1,bt(e,t,n,o),t.child)}function yy(e,t,n,a,r){if(ti(t),t.stateNode===null){var o=el,i=n.contextType;typeof i=="object"&&i!==null&&(o=Lt(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=uf,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},sb(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Lt(i):el,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(xh(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&uf.enqueueReplaceState(o,o.state,null),ws(t,a,o,r),vs(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=oi(n,l);o.props=s;var u=o.context,c=n.contextType;i=el,typeof c=="object"&&c!==null&&(i=Lt(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||u!==i)&&py(t,o,a,i),Fr=!1;var d=t.memoizedState;o.state=d,ws(t,a,o,r),vs(),u=t.memoizedState,l||d!==u||Fr?(typeof p=="function"&&(xh(t,n,p,a),u=t.memoizedState),(s=Fr||dy(t,n,s,a,d,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,tf(e,t),i=t.memoizedProps,c=oi(n,i),o.props=c,p=t.pendingProps,d=o.context,u=n.contextType,s=el,typeof u=="object"&&u!==null&&(s=Lt(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||d!==s)&&py(t,o,a,s),Fr=!1,d=t.memoizedState,o.state=d,ws(t,a,o,r),vs();var h=t.memoizedState;i!==p||d!==h||Fr||e!==null&&e.dependencies!==null&&Hc(e.dependencies)?(typeof l=="function"&&(xh(t,n,l,a),h=t.memoizedState),(c=Fr||dy(t,n,c,a,d,h,s)||e!==null&&e.dependencies!==null&&Hc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,h,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,h,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),o.props=a,o.state=h,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Gi(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=ai(t,e.child,null,r),t.child=ai(t,null,n,r)):bt(e,t,n,r),t.memoizedState=o.state,e=t.child):e=Cr(e,t,r),e}function vy(e,t,n,a){return Jo(),t.flags|=256,bt(e,t,n,a),t.child}var pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hf(e){return{baseLanes:e,cachePool:nv()}}function ff(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function Fv(e,t,n){var a=t.pendingProps,r=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:($t.current&2)!==0),i&&(r=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(re){if(r?io(t):lo(),(e=Le)?(e=K1(e,ra),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ho!==null?{id:Qa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},n=P0(e),n.return=t,t.child=n,Nt=t,Le=null)):e=null,e===null)throw fo(t);return Hb(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,r?(lo(),r=t.mode,o=md({mode:"hidden",children:o},r),a=Zo(a,r,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=hf(n),a.childLanes=ff(e,i,n),t.memoizedState=pf,Ss(null,a)):(io(t),Tb(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return u6(e,t,o,i,a,s,l,n)}return r?(lo(),r=a.fallback,o=t.mode,l=e.child,s=l.sibling,a=wr(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=wr(s,r):(r=Zo(r,o,n,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,Ss(null,a),a=t.child,r=e.child.memoizedState,r===null?r=hf(n):(o=r.cachePool,o!==null?(l=ut._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=nv(),r={baseLanes:r.baseLanes|n,cachePool:o}),a.memoizedState=r,a.childLanes=ff(e,i,n),t.memoizedState=pf,Ss(e.child,a)):(io(t),n=e.child,e=n.sibling,n=wr(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Tb(e,t){return t=md({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function md(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Ju(e,t,n){return ai(t,e.child,null,n),e=Tb(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function u6(e,t,n,a,r,o,i,l){if(n)return t.flags&256?(io(t),t.flags&=-257,Ju(e,t,l)):t.memoizedState!==null?(lo(),t.child=e.child,t.flags|=128,null):(lo(),o=r.fallback,i=t.mode,r=md({mode:"visible",children:r.children},i),o=Zo(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,ai(t,e.child,null,l),r=t.child,r.memoizedState=hf(l),r.childLanes=ff(e,a,l),t.memoizedState=pf,Ss(null,r));if(io(t),Hb(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(r=Error(z(419)),r.stack="",r.digest=a,zs({value:r,source:null,stack:null})),Ju(e,t,l)}if(ct||ei(e,t,l,!1),a=(l&e.childLanes)!==0,ct||a){if(bo.current!==null)return Ju(e,t,l);if(a=Be,a!==null&&(r=S0(a,l),r!==0&&r!==i.retryLane))throw i.retryLane=r,ci(e,r),Cn(a,e,r),Sb;return Uf(o)||Pc(),Ju(e,t,l)}return Uf(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Le=oa(o.nextSibling),Nt=t,re=!0,ao=null,ra=!1,e!==null&&ev(t,e),t=Tb(t,r.children),t.flags|=134221824,t)}function wy(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),fc(e.return,t,n)}function ky(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&jc(n)===null&&(t=e),e=e.sibling}return t}function ec(e,t,n,a,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:r,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=r,i.treeForkCount=o)}function yh(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function bf(e,t,n){var a=t.pendingProps,r=a.revealOrder,o=a.tail;a=a.children;var i=$t.current;if(t.flags&128)return Ds(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Ds(t,i),r==="backwards"&&e!==null?(yh(e),bt(e,t,a,n),yh(e)):bt(e,t,a,n),a=re?Os:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wy(e,n,t);else if(e.tag===19)wy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=ky(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,yh(t)),ec(t,!0,r,null,o,a);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&jc(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}ec(t,!0,n,null,o,a);break;case"together":ec(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=ky(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),ec(t,!1,r,n,o,a)}return t.child}function Sy(e,t,n){var a=t.pendingProps;return Pr(t,t.type,a.value),bt(e,t,a.children,n),t.child}function Cr(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),go|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ei(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=wr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nb(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Hc(e)))}function c6(e,t,n){switch(t.tag){case 3:Mc(t,t.stateNode.containerInfo),Pr(t,ut,e.memoizedState.cache),Jo();break;case 27:case 5:Ih(t);break;case 4:Mc(t,t.stateNode.containerInfo);break;case 10:Pr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,rf(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return io(t),t.flags|=128,null;a=ei(e,t,n,!1);var r=t.child.childLanes;return a||(n&r)!==0?Fv(e,t,n):(io(t),e=Cr(e,t,n),e!==null?e.sibling:null)}io(t);break;case 19:if(t.flags&128)return bf(e,t,n);if(r=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ei(e,t,n,!1),a=(n&t.childLanes)!==0),r){if(a)return bf(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ds(t,$t.current),a)break;return null;case 22:return t.lanes=0,Kv(e,t,n,t.pendingProps);case 24:Pr(t,ut,e.memoizedState.cache)}return Cr(e,t,n)}function Zv(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Nb(e,n)&&(t.flags&128)===0)return ct=!1,c6(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,re&&(t.flags&1048576)!==0&&J0(t,Os,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Xo(t.elementType),t.type=e,typeof e=="function")ab(e)?(a=oi(e,a),t.tag=1,t=yy(null,t,e,a,n)):(t.tag=0,t=df(null,t,e,a,n));else{if(e!=null){var r=e.$$typeof;if(r===Xf){t.tag=11,t=fy(null,t,e,a,n);break e}else if(r===qf){t.tag=14,t=by(null,t,e,a,n);break e}else if(r===Fa){t.tag=10,t.type=e,t=Sy(null,t,n);break e}}throw t=Uh(e)||e,Error(z(306,t,""))}}return t;case 0:return df(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,r=oi(a,t.pendingProps),yy(e,t,a,r,n);case 3:e:{if(Mc(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;r=o.element,tf(e,t),ws(t,a,null,n);var i=t.memoizedState;if(a=i.cache,Pr(t,ut,a),a!==o.cache&&Jh(t,[ut],n,!0),vs(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=vy(e,t,a,n);break e}else if(a!==r){r=aa(Error(z(424)),t),zs(r),t=vy(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Le=oa(e.firstChild),Nt=t,re=!0,ao=null,ra=!0,n=ov(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Jo(),a===r){t=Cr(e,t,n);break e}bt(e,t,a,n)}t=t.child}return t;case 26:return Gi(e,t),e===null?(n=Qy(t.type,null,t.pendingProps,null))?t.memoizedState=n:re||(t.stateNode=$1(t.type,t.pendingProps,no.current,t)):t.memoizedState=Qy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ih(t),e===null&&re&&(a=t.stateNode=F1(t.type,t.pendingProps,no.current),Nt=t,ra=!0,r=Le,yo(t.type)?(jf=r,Le=oa(a.firstChild)):Le=r),bt(e,t,t.pendingProps.children,n),Gi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&re&&((r=a=Le)&&(a=n3(a,t.type,t.pendingProps,ra),a!==null?(t.stateNode=a,Nt=t,Le=oa(a.firstChild),ra=!1,r=!0):r=!1),r||fo(t)),Ih(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,Lf(r,o)?a=null:i!==null&&Lf(r,i)&&(t.flags|=32),t.memoizedState!==null&&(r=pb(e,t,JC,null,null,n),Tl._currentValue=r),Gi(e,t),bt(e,t,a,n),t.child;case 6:return e===null&&re&&((e=n=Le)&&(n=a3(n,t.pendingProps,ra),n!==null?(t.stateNode=n,Nt=t,Le=null,e=!0):e=!1),e||fo(t)),null;case 13:return Fv(e,t,n);case 4:return Mc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ai(t,null,a,n):bt(e,t,a,n),t.child;case 11:return fy(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Gi(e,t),bt(e,t,a,n),t.child;case 8:return bt(e,t,t.pendingProps.children,n),t.child;case 12:return bt(e,t,t.pendingProps.children,n),t.child;case 10:return Sy(e,t,n);case 9:return r=t.type._context,a=t.pendingProps.children,ti(t),r=Lt(r),a=a(r),t.flags|=1,bt(e,t,a,n),t.child;case 14:return by(e,t,t.type,t.pendingProps,n);case 15:return Vv(e,t,t.type,t.pendingProps,n);case 19:return bf(e,t,n);case 31:return s6(e,t,n);case 22:return Kv(e,t,n,t.pendingProps);case 24:return ti(t),a=Lt(ut),e===null?(r=ib(),r===null&&(r=Be,o=ob(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=n),r=o),t.memoizedState={parent:a,cache:r},sb(t),Pr(t,ut,r)):((e.lanes&n)!==0&&(tf(e,t),ws(t,null,null,n),vs()),r=e.memoizedState,o=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),Pr(t,ut,a)):(a=o.cache,Pr(t,ut,a),a!==r.cache&&Jh(t,[ut],n,!0))),bt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:re&&cd(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Gi(e,t),bt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function xr(e){e.flags|=4}function vh(e,t,n,a,r){var o;if((o=(e.mode&32)!==0)&&(o=n===null?Jy(t,a):Jy(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(T1())e.flags|=8192;else throw Wo=$c,lb}else e.flags&=-16777217}function Ty(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!P1(t))if(T1())e.flags|=8192;else throw Wo=$c,lb}function tc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?v0():536870912,e.lanes|=t,xl|=t)}function is(e,t){if(!re)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function d6(e,t,n){var a=t.pendingProps;switch(rb(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return De(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),kr(ut),fl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ii(t)?xr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,bh())),De(t),null;case 26:var r=t.type,o=t.memoizedState;return e===null?(xr(t),o!==null?(De(t),Ty(t,o)):(De(t),vh(t,r,null,a,n))):o?o!==e.memoizedState?(xr(t),De(t),Ty(t,o)):(De(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&xr(t),De(t),vh(t,r,e,a,n)),null;case 27:if(Rc(t),n=no.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&xr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return De(t),t.subtreeFlags&=-33554433,null}e=Pa.current,Ii(t)?Wx(t,e):(e=F1(r,a,n),t.stateNode=e,xr(t))}return De(t),t.subtreeFlags&=-33554433,null;case 5:if(Rc(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&xr(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return De(t),t.subtreeFlags&=-33554433,null}if(o=Pa.current,Ii(t))Wx(t,o);else{var i=Us(no.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(r,{is:a.is}):i.createElement(r)}}o[Dt]=t,o[Mn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(Ut(o,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&xr(t)}}return De(t),t.subtreeFlags&=-33554433,vh(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&xr(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=no.current,Ii(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,r=Nt,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||L1(e.nodeValue,n)),e||fo(t,!0)}else e=Us(e).createTextNode(a),e[Dt]=t,t.stateNode=e}return De(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ii(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Dt]=t}else Jo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),e=!1}else n=bh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?($n(t),t):($n(t),null);if((t.flags&128)!==0)throw Error(z(558))}return De(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Ii(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(z(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(z(317));r[Dt]=t}else Jo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),r=!1}else r=bh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?($n(t),t):($n(t),null)}return $n(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==r&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),tc(t,t.updateQueue),De(t),null);case 4:return fl(),e===null&&_b(t.stateNode.containerInfo),t.flags|=67108864,De(t),null;case 10:return kr(t.type),De(t),null;case 19:if(cb(t),a=t.memoizedState,a===null)return De(t),null;if(r=(t.flags&128)!==0,o=a.rendering,o===null)if(r)is(a,!1);else{if(et!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=jc(e),o!==null){for(t.flags|=128,is(a,!1),e=o.updateQueue,t.updateQueue=e,tc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)W0(n,e),n=n.sibling;return Ds(t,$t.current&1|2),re&&yr(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&In()>Qc&&(t.flags|=128,r=!0,is(a,!1),t.lanes=4194304)}else{if(!r)if(e=jc(o),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,tc(t,e),is(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!re)return De(t),null}else 2*In()-a.renderingStartTime>Qc&&n!==536870912&&(t.flags|=128,r=!0,is(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=In(),e.sibling=null,o=$t.current,o=r?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||re?Ds(t,o):(n=o,He(jt,t),He($t,n),Wt===null&&(Wt=t)),re&&yr(t,a.treeForkCount),e}return De(t),null;case 22:case 23:return $n(t),ub(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),n=t.updateQueue,n!==null&&tc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Ht(Qo),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),kr(ut),De(t),null;case 25:return null;case 30:return t.flags|=33554432,De(t),null}throw Error(z(156,t.tag))}function p6(e,t){switch(rb(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return kr(ut),fl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Rc(t),null;case 31:if(t.memoizedState!==null){if($n(t),t.alternate===null)throw Error(z(340));Jo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if($n(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Jo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return cb(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return fl(),null;case 10:return kr(t.type),null;case 22:case 23:return $n(t),ub(),e!==null&&Ht(Qo),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return kr(ut),null;case 25:return null;default:return null}}function Qv(e,t){switch(rb(t),t.tag){case 3:kr(ut),fl();break;case 26:case 27:case 5:Rc(t);break;case 4:fl();break;case 31:t.memoizedState!==null&&$n(t);break;case 13:$n(t);break;case 19:cb(t);break;case 10:kr(t.type);break;case 22:case 23:$n(t),ub(),e!==null&&Ht(Qo);break;case 24:kr(ut)}}function Ps(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var r=a.next;n=r;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==r)}}catch(l){Ae(t,t.return,l)}}function mo(e,t,n){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var o=r.next;a=o;do{if((a.tag&e)===e){var i=a.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,r=t;var s=n,u=l;try{u()}catch(c){Ae(r,s,c)}}}a=a.next}while(a!==o)}}catch(c){Ae(t,t.return,c)}}function Wv(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{lv(t,n)}catch(a){Ae(e,e.return,a)}}}function Pv(e,t,n){n.props=oi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ae(e,t,a)}}function Va(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,o=Tr(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=Y1(o)),a=r.ref;break;case 7:if(e.stateNode===null){var i=new Vn(e);En(e.child,!1,e3,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Ae(e,t,l)}}function _t(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(r){Ae(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function qc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)V1(e.stateNode,t[n])}function Ny(e){for(var t=e.return;t!==null&&(Cb(t)&&V1(e.stateNode,t.stateNode),!Ab(t));)t=t.return}function Ts(e){for(var t=e.return;t!==null&&(Cb(t)&&t3(e.stateNode,t.stateNode),!Ab(t));)t=t.return}function Ab(e){return e.tag===5||e.tag===3||e.tag===27}function Cb(e){return e&&e.tag===7&&e.stateNode!==null}function mf(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(r){Ae(e,e.return,r)}}function wh(e,t,n){try{var a=e.stateNode;L6(a,e.type,n,t),a[Mn]=t}catch(r){Ae(e,e.return,r)}}function Jv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&yo(e.type)||e.tag===4}function kh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&yo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gf(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Za)),qc(e,a),be=!0;else if(r!==4&&(r===27&&(qc(e,a),a=null,yo(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(gf(e,t,n,a),e=e.sibling;e!==null;)gf(e,t,n,a),e=e.sibling}function Vc(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),qc(e,a),be=!0;else if(r!==4&&(r===27&&(qc(e,a),a=null,yo(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vc(e,t,n,a),e=e.sibling;e!==null;)Vc(e,t,n,a),e=e.sibling}function e1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Ut(t,a,n),t[Dt]=e,t[Mn]=n}catch(o){Ae(e,e.return,o)}}var Kc=!1,Un=null;function Ay(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Kc=!0)}var Ka=null;function Cy(){var e=Ka;return Ka=null,e}var Nn=0;function Rl(e,t,n,a,r){return Nn=0,t1(e.child,t,n,a,r)}function t1(e,t,n,a,r){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var l=Hf(i);a.push(l),l.view&&(o=!0)}else o||Hf(i).view&&(o=!0);Kc=!0,U1(i,Nn===0?t:t+"_"+Nn,n),Nn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||t1(e.child,t,n,a,r)&&(o=!0));e=e.sibling}return o}function er(e,t){for(;e!==null;)e.tag===5?j1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||er(e.child,t)),e=e.sibling}function yc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(yc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Rr(t.default,t.share),t!=="none"&&(Rl(e,n,t,null,!1)||er(e.child,!1))}e=e.sibling}}function xf(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,r=Tr(a,n),o=Rr(a.default,n.paired?a.share:a.enter);o!=="none"?Rl(e,r,o,null,!1)?(yc(e),n.paired||t||yl(e,a.onEnter)):er(e.child,!1):yc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xf(e,t),e=e.sibling;else yc(e)}function yf(e){if(Un!==null&&Un.size!==0){var t=Un;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var o=Rr(n.default,n.share);if(o!=="none"&&(Rl(e,a,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,yl(e,n.onShare)):er(e.child,!1)),t.delete(a),t.size===0)break}}}yf(e)}e=e.sibling}}}function vf(e){if(e.tag===30){var t=e.memoizedProps,n=Tr(t,e.stateNode),a=Un!==null?Un.get(n):void 0,r=Rr(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(Rl(e,n,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Un.delete(n),yl(e,t.onShare)):yl(e,t.onExit):er(e.child,!1)),Un!==null&&yf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vf(e),e=e.sibling;else Un!==null&&yf(e)}function n1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Tr(t,e.stateNode);t=Rr(t.default,t.update),e.flags&=-5,t!=="none"&&Rl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&n1(e);e=e.sibling}}function wf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,er(e.child,!1))}wf(e)}e=e.sibling}}function vc(e){if(e.tag===30)e.stateNode.paired=null,er(e.child,!1),wf(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vc(e),e=e.sibling;else wf(e)}function a1(e){for(e=e.child;e!==null;)e.tag===30?er(e.child,!1):(e.subtreeFlags&33554432)!==0&&a1(e),e=e.sibling}function Eb(e,t,n,a,r,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Nn<o.length){var u=o[Nn],c=Hf(s);(u.view||c.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var d=c.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&U1(s,Nn===0?n:n+"_"+Nn,r),l&&(e.flags&4)!==0||(Ka===null&&(Ka=[]),Ka.push(s,Nn===0?a:a+"_"+Nn,t.memoizedProps)),Nn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Eb(e,t.child,n,a,r,o,i)&&(l=!0));t=t.sibling}return l}function r1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,r=Tr(n,a),o=Rr(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(Y6)}else i=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;Nn=0,r=Eb(a,l,r,r,o,i,!1),(e.flags&4)!==0&&r&&(t||yl(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&r1(e,t);e=e.sibling}}var kt=!1,Se=!1,Ga=!1,Sh=!1,Ey=typeof WeakSet=="function"?WeakSet:Set,St=null,Xa=!1,fs=!1,Fc=!1,kf=!1;function h6(e,t,n){if(e=e.containerInfo,_f=Nl,e=G0(e),eb(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var l=0,s=-1,u=-1,c=0,p=0,d=e,h=null;t:for(;;){for(var f;d!==a||o!==0&&d.nodeType!==3||(s=l+o),d!==i||r!==0&&d.nodeType!==3||(u=l+r),d.nodeType===3&&(l+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===e)break t;if(h===a&&++c===o&&(s=l),h===i&&++p===r&&(u=l),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Df={focusedElem:e,selectionRange:a},Nl=!1,n=(n&335544064)===n,St=t,t=n?9270:1024;St!==null;){if(e=St,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&vf(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ay(e),nc(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&vf(a),nc(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Ay(e),nc(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,St=a):(n&&n1(e),nc(n))}}Un=null}function nc(e){for(;St!==null;){var t=St,n=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){n=void 0,r=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=oi(t.type,r);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){Ae(t,t.return,l)}}break;case 3:if((r&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)$f(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":$f(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Tr(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Rr(r.default,r.update),r!=="none"&&Rl(a,n,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,St=a;break}St=t.return}}function o1(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:qa(e,n),a&4&&Ps(5,n);break;case 1:if(qa(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ae(n,n.return,i)}else{var r=oi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ae(n,n.return,i)}}a&64&&Wv(n),a&512&&Va(n,n.return);break;case 3:if(qa(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{lv(e,t)}catch(i){Ae(n,n.return,i)}}break;case 27:t===null&&a&4&&e1(n);case 26:case 5:qa(e,n),t===null&&a&4&&mf(n),a&512&&Va(n,n.return);break;case 12:qa(e,n);break;case 31:qa(e,n),a&4&&u1(e,n);break;case 13:qa(e,n),a&4&&c1(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=N6.bind(null,n),r3(e,n))));break;case 22:if(a=n.memoizedState!==null||kt,!a){var o=t!==null&&t.memoizedState!==null||Se;t=kt,r=Se,kt=a,(Se=o)&&!r?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Aa(e,n,a)):qa(e,n),kt=t,Se=r}break;case 30:qa(e,n),a&512&&Va(n,n.return);break;case 7:a&512&&Va(n,n.return);default:qa(e,n)}}function Sf(e,t){for(e=e.child;e!==null;)i1(e,t),e=e.sibling}function i1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ae(e,e.return,s)}Tf(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(s){Ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Xy(l,!0):Xy(e.stateNode,!1)}catch(s){Ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Sf(e,t);break;default:Sf(e,t)}}function Tf(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:i1(n,a);break e;case 22:n.memoizedState===null&&Tf(n,a);break e;default:Tf(n,a)}}e=e.sibling}}function l1(e){var t=e.alternate;t!==null&&(e.alternate=null,l1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&rd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,Sn=!1;function Na(e,t,n){for(n=n.child;n!==null;)s1(e,t,n),n=n.sibling}function s1(e,t,n){if(Yn&&typeof Yn.onCommitFiberUnmount=="function")try{Yn.onCommitFiberUnmount(qs,n)}catch{}switch(n.tag){case 26:Se||_t(n,t),Na(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||_t(n,t),Ts(n);var a=Ye,r=Sn;yo(n.type)&&(Ye=n.stateNode,Sn=!1),Na(e,t,n),Z1(n.stateNode,n.type,n.memoizedProps),Ye=a,Sn=r;break;case 5:Se||_t(n,t),Ts(n);case 6:if(n.tag===6&&Ts(n),a=Ye,r=Sn,Ye=null,Na(e,t,n),Ye=a,Sn=r,Ye!==null)if(Sn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}else try{Ye.removeChild(n.stateNode),be=!0}catch(o){Ae(n,t,o)}break;case 18:Ye!==null&&(Sn?(e=Ye,Gy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Al(e)):Gy(Ye,n.stateNode));break;case 4:a=Ye,r=Sn,Ye=n.stateNode.containerInfo,Sn=!0,Na(e,t,n),Ye=a,Sn=r;break;case 0:case 11:case 14:case 15:mo(2,n,t),Se||mo(4,n,t),Na(e,t,n);break;case 1:Se||(_t(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Pv(n,t,a)),Na(e,t,n);break;case 21:Na(e,t,n);break;case 22:Se=(a=Se)||n.memoizedState!==null,Na(e,t,n),Se=a;break;case 30:_t(n,t),Na(e,t,n);break;case 7:Se||_t(n,t),Na(e,t,n);break;default:Na(e,t,n)}}function u1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Al(e)}catch(n){Ae(t,t.return,n)}}}function c1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Al(e)}catch(n){Ae(t,t.return,n)}}function f6(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ey),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ey),t;default:throw Error(z(435,e.tag))}}function ac(e,t){var n=f6(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var r=A6.bind(null,e,a);a.then(r,r)}})}function dn(e,t,n){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var o=a[r],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(yo(s.type)){Ye=s.stateNode,Sn=!1;break e}break;case 5:Ye=s.stateNode,Sn=!1;break e;case 3:case 4:Ye=s.stateNode.containerInfo,Sn=!0;break e}s=s.return}if(Ye===null)throw Error(z(160));s1(i,l,o),Ye=null,Sn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)d1(t,e,n),t=t.sibling}var Ca=null;function d1(e,t,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}dn(t,e,n),pn(e),r&4&&(mo(3,e,e.return),Ps(3,e),mo(5,e,e.return));break;case 1:dn(t,e,n),pn(e),r&512&&(Se||a===null||_t(a,a.return)),r&64&&kt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ca,dn(t,e,n),pn(e),r&512&&(Se||a===null||_t(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(kt)e.stateNode=$1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,r=o.ownerDocument||o;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Fs]||a[Dt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),Ut(a,t,n),a[Dt]=e,Tt(a),t=a;break e;case"link":if(o=Py("link","href",r).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=r.createElement(t),Ut(a,t,n),r.head.appendChild(a);break;case"meta":if(o=Py("meta","content",r).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=r.createElement(t),Ut(a,t,n),r.head.appendChild(a);break;default:throw Error(z(468,t))}a[Dt]=e,Tt(a),t=a}e.stateNode=t}else kt||If(o,e.type,e.stateNode);else e.stateNode=Wy(o,n,e.memoizedProps);else r!==n?(r===null?(t=a.stateNode,t===null||Se||t.parentNode.removeChild(t)):r.count--,n===null?kt||If(o,e.type,e.stateNode):Wy(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&wh(e,e.memoizedProps,a.memoizedProps);break;case 27:dn(t,e,n),pn(e),r&512&&(Se||a===null||_t(a,a.return)),a!==null&&r&4&&wh(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Ga,Ga=!1,dn(t,e,n),Ga=o,pn(e),r&512&&(Se||a===null||_t(a,a.return)),e.flags&32){t=e.stateNode;try{ml(t,""),be=!0}catch(c){Ae(e,e.return,c)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,wh(e,t,a!==null?a.memoizedProps:t)),r&1024&&(Sh=!0);break;case 6:if(dn(t,e,n),pn(e),r&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(c){Ae(e,e.return,c)}}break;case 3:if(be=!1,Tc=null,o=Ca,Ca=js(t.containerInfo),dn(t,e,n),Ca=o,pn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Al(t.containerInfo)}catch(c){Ae(e,e.return,c)}Sh&&(Sh=!1,p1(e)),be=!1;break;case 4:r=Ga,Ga=kt,a=_x(),o=Ca,Ca=js(e.stateNode.containerInfo),dn(t,e,n),pn(e),Ca=o,be&&fs&&(Fc=!0),be=a,Ga=r;break;case 12:dn(t,e,n),pn(e);break;case 31:dn(t,e,n),pn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 13:dn(t,e,n),pn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(gd=In()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var l=kt,s=Se,u=Ga;kt=l||o,Ga=u||o,Se=s||i,dn(t,e,n),Se=s,Ga=u,kt=l,pn(e),r&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||kt||Se||(t=i||Se,n=kt,a=Se,kt=o||kt,Se=t,Vr(e,2),kt=n,Se=a),!o&&Ga||Sf(e,o)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ac(e,n))));break;case 19:dn(t,e,n),pn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ac(e,t)));break;case 30:r&512&&(Se||a===null||_t(a,a.return)),r=_x(),o=fs,i=(n&335544064)===n,l=e.memoizedProps,fs=i&&Rr(l.default,l.update)!=="none",dn(t,e,n),pn(e),i&&a!==null&&be&&(e.flags|=4),fs=o,be=r;break;case 21:break;case 7:r&512&&(Se||a===null||_t(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:dn(t,e,n),pn(e)}}function pn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Jv(a)){n=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Cb(r)){var o=r.stateNode;a===null?a=[o]:a.push(o)}if(Ab(r))break;r=r.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=kh(e);Vc(e,s,l,i);break;case 5:var u=n.stateNode;n.flags&32&&(ml(u,""),n.flags&=-33);var c=kh(e);Vc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,d=kh(e);gf(e,d,p,i);break;default:throw Error(z(161))}}catch(h){Ae(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function p1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;p1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Nl=!0,t.reset(),Nl=!1),e=e.sibling}}function Yi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)h1(t,e),t=t.sibling;else r1(t,!1)}function h1(e,t){var n=e.alternate;if(n===null)xf(e,!1);else switch(e.tag){case 3:if(kf=Xa=!1,Cy(),Yi(t,e),!Xa&&!Fc){if(e=Ka,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var r=e[a+1];j1(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),kf=!0}Ka=null;break;case 5:Yi(t,e);break;case 4:a=Xa,Xa=!1,Yi(t,e),Xa&&(Fc=!0),Xa=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?xf(e,!1):Yi(t,e));break;case 30:a=Xa,r=Cy(),Xa=!1,Yi(t,e),Xa&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=Tr(o,i),i=Tr(n.memoizedProps,i);var l=Rr(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Nn=0,t=Eb(e,n,t,i,l,o,!0),Nn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(yl(e,e.memoizedProps.onUpdate),Ka=r):r!==null&&(r.push.apply(r,Ka),Ka=r),Xa=(e.flags&32)!==0?!0:a;break;default:Yi(t,e)}}function qa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)o1(e,t.alternate,t),t=t.sibling}function Vr(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:mo(4,n,n.return),Vr(n,a);break;case 1:_t(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&Pv(n,n.return,r),Vr(n,a);break;case 27:(a&2)!==0&&Z1(n.stateNode,n.type,n.memoizedProps);case 5:_t(n,n.return),n.tag!==5&&n.tag!==27||Ts(n),Vr(n,a);break;case 6:Ts(n);break;case 26:_t(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Se||r.parentNode.removeChild(r),Vr(n,a);break;case 22:n.memoizedState===null&&Vr(n,a);break;case 30:_t(n,n.return),Vr(n,a);break;case 7:_t(n,n.return);default:Vr(n,a)}e=e.sibling}}function Aa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,r=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Aa(r,o,n),Ps(4,o);break;case 1:if(Aa(r,o,n),a=o,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Ae(a,a.return,c)}if(a=o,r=a.updateQueue,r!==null){var s=a.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)iv(u[r],s)}catch(c){Ae(a,a.return,c)}}l&&i&64&&Wv(o),Va(o,o.return);break;case 27:(n&2)!==0&&e1(o);case 5:o.tag!==5&&o.tag!==27||Ny(o),Aa(r,o,n),l&&a===null&&i&4&&mf(o),Va(o,o.return);break;case 6:Ny(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||kt||If(js(s.ownerDocument),o.type,s),Aa(r,o,n),l&&a===null&&i&4&&mf(o),Va(o,o.return);break;case 12:Aa(r,o,n);break;case 31:Aa(r,o,n),l&&i&4&&u1(r,o);break;case 13:Aa(r,o,n),l&&i&4&&c1(r,o);break;case 22:o.memoizedState===null&&Aa(r,o,n),Va(o,o.return);break;case 30:Aa(r,o,n),Va(o,o.return);break;case 7:Va(o,o.return);default:Aa(r,o,n)}t=t.sibling}}function Mb(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Qs(n))}function Rb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Qs(e))}function Pn(e,t,n,a){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)f1(e,t,n,a),t=t.sibling;else r&&a1(t)}function f1(e,t,n,a){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&vc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:Pn(e,t,n,a),o&2048&&Ps(9,t);break;case 1:Pn(e,t,n,a);break;case 3:Pn(e,t,n,a),r&&kf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Qs(o)));break;case 12:if(o&2048){Pn(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Ae(t,t.return,u)}}else Pn(e,t,n,a);break;case 31:Pn(e,t,n,a);break;case 13:Pn(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&vc(l),i._visibility&2?Pn(e,t,n,a):Ns(e,t)):(r&&l!==null&&l.memoizedState!==null&&vc(t),i._visibility&2?Pn(e,t,n,a):(i._visibility|=2,Xi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Mb(l,t);break;case 24:Pn(e,t,n,a),o&2048&&Rb(t.alternate,t);break;case 30:r&&(o=t.alternate,o!==null&&(er(o.child,!0),er(t.child,!0))),Pn(e,t,n,a);break;default:Pn(e,t,n,a)}}function Xi(e,t,n,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(o,i,l,s,r),Ps(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?Xi(o,i,l,s,r):Ns(o,i):(c._visibility|=2,Xi(o,i,l,s,r)),r&&u&2048&&Mb(i.alternate,i);break;case 24:Xi(o,i,l,s,r),r&&u&2048&&Rb(i.alternate,i);break;default:Xi(o,i,l,s,r)}t=t.sibling}}function Ns(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,r=a.flags;switch(a.tag){case 22:Ns(n,a),r&2048&&Mb(a.alternate,a);break;case 24:Ns(n,a),r&2048&&Rb(a.alternate,a);break;default:Ns(n,a)}t=t.sibling}}var qo=8192;function Yo(e,t,n){if(e.subtreeFlags&qo)for(e=e.child;e!==null;)b1(e,t,n),e=e.sibling}function b1(e,t,n){switch(e.tag){case 26:Yo(e,t,n),e.flags&qo&&(e.memoizedState!==null?x3(n,Ca,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&e0(n,e)));break;case 5:Yo(e,t,n),e.flags&qo&&(e=e.stateNode,(t&335544128)===t&&e0(n,e));break;case 3:case 4:var a=Ca;Ca=js(e.stateNode.containerInfo),Yo(e,t,n),Ca=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=qo,qo=16777216,Yo(e,t,n),qo=a):Yo(e,t,n));break;case 30:if((e.flags&qo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Un===null&&(Un=new Map),Un.set(a,r)}Yo(e,t,n);break;default:Yo(e,t,n)}}function m1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ls(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];St=a,x1(a,e)}m1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)g1(e),e=e.sibling}function g1(e){switch(e.tag){case 0:case 11:case 15:ls(e),e.flags&2048&&mo(9,e,e.return);break;case 3:ls(e);break;case 12:ls(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wc(e)):ls(e);break;default:ls(e)}}function wc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];St=a,x1(a,e)}m1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:mo(8,t,t.return),wc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,wc(t));break;default:wc(t)}e=e.sibling}}function x1(e,t){for(;St!==null;){var n=St;switch(n.tag){case 0:case 11:case 15:mo(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Qs(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,St=a;else e:for(n=e;St!==null;){a=St;var r=a.sibling,o=a.return;if(l1(a),a===n){St=null;break e}if(r!==null){r.return=o,St=r;break e}St=o}}}var b6={getCacheForType:function(e){var t=Lt(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Lt(ut).controller.signal}},m6=typeof WeakMap=="function"?WeakMap:Map,ye=0,Be=null,se=null,de=0,Te=0,Ln=null,Jr=!1,Bl=!1,Bb=!1,Er=0,et=0,go=0,Po=0,Zc=0,jn=0,xl=0,As=null,Tn=null,Nf=!1,gd=0,y1=0,Qc=1/0,Wc=null,so=null,Ve=0,Ma=null,ii=null,Ja=0,Af=0,Cf=null,v1=null,dl=null,pl=null,hl=null,Cs=0,kc=null;function Xn(){return(ye&2)!==0&&de!==0?de&-de:P.T!==null?zb():T0()}function w1(){if(jn===0)if((de&536870912)===0||re){var e=Xu;Xu<<=1,(Xu&3932160)===0&&(Xu=262144),jn=e}else jn=536870912;return e=jt.current,e!==null&&(e.flags|=32),jn}function yl(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Y1(Tr(e.memoizedProps,n))),pl===null&&(pl=[]),pl.push(t.bind(null,a))}}function Cn(e,t,n){(e===Be&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(vl(e,0),eo(e,de,jn,!1)),Ks(e,n),((ye&2)===0||e!==Be)&&(e===Be&&((ye&2)===0&&(Po|=n),et===4&&eo(e,de,jn,!1)),nr(e))}function k1(e,t,n){if((ye&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Vs(e,t),r=a?y6(e,t):Th(e,t,!0),o=a;do{if(r===0){Bl&&!a&&eo(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!g6(n)){r=Th(e,t,!1),o=!1;continue}if(r===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;r=As;var s=l.current.memoizedState.isDehydrated;if(s&&(vl(l,i).flags|=256),i=Th(l,i,!1),i!==2&&i!==6){if(Bb&&!s){l.errorRecoveryDisabledLanes|=o,Po|=o,r=4;break e}o=Tn,Tn=r,o!==null&&(Tn===null?Tn=o:Tn.push.apply(Tn,o))}r=i}if(o=!1,r!==2)continue}}if(r===1){vl(e,0),eo(e,t,0,!0);break}e:{switch(a=e,o=r,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:eo(a,t,jn,!Jr);break e;case 2:Tn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(r=gd+300-In(),10<r)){if(eo(a,t,jn,!Jr),ad(a,0,!0)!==0)break e;Ja=t,a.timeoutHandle=Db(My.bind(null,a,n,Tn,Wc,Nf,t,jn,Po,xl,Jr,o,"Throttled",-0,0),r);break e}My(a,n,Tn,Wc,Nf,t,jn,Po,xl,Jr,o,null,-0,0)}}break}while(!0);nr(e)}function My(e,t,n,a,r,o,i,l,s,u,c,p,d,h){e.timeoutHandle=-1;var f=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||f&8192||(f&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Za},Un=null,b1(t,o,p),x&&(f=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(f.count++,f.waitingForViewTransition=!0,f=Is.bind(f),x.finished.then(f,f))),f=(o&62914560)===o?gd-In():(o&4194048)===o?y1-In():0,f=y3(p,f),f!==null)){Ja=o,e.cancelPendingCommit=f(By.bind(null,e,t,o,n,a,r,i,l,s,u,c,p,null,d,h)),eo(e,o,i,!u);return}By(e,t,o,n,a,r,i,l,s,u,c,p)}function g6(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var r=n[a],o=r.getSnapshot;r=r.value;try{if(!qn(o(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function eo(e,t,n,a){t=y0(e,t),t&=~Zc,t&=~Po,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var o=31-Gn(r),i=1<<o;a[o]=-1,r&=~i}n!==0&&w0(e,n,t)}function xd(){return(ye&6)===0?(Js(0,!1),!1):!0}function Ob(){if(se!==null){if(Te===0)var e=se.return;else e=se,vr=di=null,bb(e),sl=null,_s=0,e=se;for(;e!==null;)Qv(e.alternate,e),e=e.return;se=null}}function vl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,U6(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ja=0,Ob(),Be=e,se=n=wr(e.current,null),de=t,Te=0,Ln=null,Jr=!1,Bl=Vs(e,t),Bb=!1,xl=jn=Zc=Po=go=et=0,Tn=As=null,Nf=!1,Er=y0(e,t),sd(),n}function S1(e,t){ae=null,P.H=Gc,t===Ml||t===dd?(t=ny(),Te=3):t===lb?(t=ny(),Te=4):Te=t===Sb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ln=t,se===null&&(et=1,Xc(e,aa(t,e.current)))}function T1(){var e=jt.current;return e===null?!0:(de&4194048)===de?Wt===null:(de&62914560)===de||(de&536870912)!==0?e===Wt:!1}function N1(){var e=P.H;return P.H=Gc,e===null?Gc:e}function A1(){var e=P.A;return P.A=b6,e}function Pc(){et=4,Jr||(de&4194048)!==de&&jt.current!==null||(Bl=!0),(go&134217727)===0&&(Po&134217727)===0||Be===null||eo(Be,de,jn,!1)}function Th(e,t,n){var a=ye;ye|=2;var r=N1(),o=A1();(Be!==e||de!==t)&&(Wc=null,vl(e,t)),t=!1;var i=et;e:do try{if(Te!==0&&se!==null){var l=se,s=Ln;switch(Te){case 8:Ob(),i=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var u=Te;if(Te=0,Ln=null,al(e,l,s,u),n&&Bl){i=0;break e}break;default:u=Te,Te=0,Ln=null,al(e,l,s,u)}}x6(),i=et;break}catch(c){S1(e,c)}while(!0);return t&&e.shellSuspendCounter++,vr=di=null,ye=a,P.H=r,P.A=o,se===null&&(Be=null,de=0,sd()),i}function x6(){for(;se!==null;)C1(se)}function y6(e,t){var n=ye;ye|=2;var a=N1(),r=A1();Be!==e||de!==t?(Wc=null,Qc=In()+500,vl(e,t)):Bl=Vs(e,t);e:do try{if(Te!==0&&se!==null){t=se;var o=Ln;t:switch(Te){case 1:Te=0,Ln=null,al(e,t,o,1);break;case 2:case 9:if(ty(o)){Te=0,Ln=null,Ry(t);break}t=function(){Te!==2&&Te!==9||Be!==e||(Te=7),nr(e)},o.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:ty(o)?(Te=0,Ln=null,Ry(t)):(Te=0,Ln=null,al(e,t,o,7));break;case 5:var i=null;switch(se.tag){case 26:i=se.memoizedState;case 5:case 27:var l=se;if(i?P1(i):l.stateNode.complete){Te=0,Ln=null;var s=l.sibling;if(s!==null)se=s;else{var u=l.return;u!==null?(se=u,yd(u)):se=null}break t}}Te=0,Ln=null,al(e,t,o,5);break;case 6:Te=0,Ln=null,al(e,t,o,6);break;case 8:Ob(),et=6;break e;default:throw Error(z(462))}}v6();break}catch(c){S1(e,c)}while(!0);return vr=di=null,P.H=a,P.A=r,ye=n,se!==null?0:(Be=null,de=0,sd(),et)}function v6(){for(;se!==null&&!HA();)C1(se)}function C1(e){var t=Zv(e.alternate,e,Er);e.memoizedProps=e.pendingProps,t===null?yd(e):se=t}function Ry(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=xy(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=xy(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:bb(t);var a=t;a===Nt&&(re?(Lc(a),a.tag===5&&a.stateNode!=null&&(Le=a.stateNode)):(Lc(a),re=!0));default:Qv(n,t),t=se=W0(t,Er),t=Zv(n,t,Er)}e.memoizedProps=e.pendingProps,t===null?yd(e):se=t}function al(e,t,n,a){vr=di=null,bb(t),sl=null,_s=0;var r=t.return;try{if(l6(e,r,t,n,de)){et=1,Xc(e,aa(n,e.current)),se=null;return}}catch(o){if(r!==null)throw se=r,o;et=1,Xc(e,aa(n,e.current)),se=null;return}t.flags&32768?(re||a===1?e=!0:Bl||(de&536870912)!==0?e=!1:(Jr=e=!0,(a===2||a===9||a===3||a===6)&&(a=jt.current,a!==null&&a.tag===13&&(a.flags|=16384))),E1(t,e)):yd(t)}function yd(e){var t=e;do{if((t.flags&32768)!==0){E1(t,Jr);return}e=t.return;var n=d6(t.alternate,t,Er);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);et===0&&(et=5)}function E1(e,t){do{var n=p6(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);et=6,se=null}function By(e,t,n,a,r,o,i,l,s,u,c,p){e.cancelPendingCommit=null;do vd();while(Ve!==0);if((ye&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Be&&(se=Be=null,de=0),ii=t,Ma=e,Ja=n,Cf=r,v1=a,w6(e,t,n,i,l,s,p)}}function w6(e,t,n,a,r,o,i){var l=t.lanes|t.childLanes;if(Af=l,l|=tb,KA(e,n,l,a,r,o),pl=null,(n&335544064)===n?(hl=ZC(e),a=10262):(hl=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,C6(Bc,function(){return Bf(),null})):(e.callbackNode=null,e.callbackPriority=0),Kc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=P.T,P.T=null,r=ve.p,ve.p=2,o=ye,ye|=4;try{h6(e,t,n)}finally{ye=o,ve.p=r,P.T=a}}Ve=1,Kc?dl=q6(i,e.containerInfo,hl,Ef,Mf,S6,Rf,Bf,k6,null,null):(Ef(),Mf(),Rf())}function k6(e){if(Ve!==0){var t=Ma.onRecoverableError;t(e,{componentStack:null})}}function S6(){Ve===3&&(Ve=0,h1(ii,Ma),Ve=4)}function Ef(){if(Ve===1){Ve=0;var e=Ma,t=ii,n=Ja,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var r=ve.p;ve.p=2;var o=ye;ye|=4;try{fs=Fc=!1,d1(t,e,n),n=Df;var i=G0(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&Y0(l.ownerDocument.documentElement,l)){if(s!==null&&eb(l)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),f=l.textContent.length,x=Math.min(s.start,f),v=s.end===void 0?x:Math.min(s.end,f);!h.extend&&x>v&&(i=v,v=x,x=i);var m=Kx(l,x),g=Kx(l,v);if(m&&g&&(h.rangeCount!==1||h.anchorNode!==m.node||h.anchorOffset!==m.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var b=p.createRange();b.setStart(m.node,m.offset),h.removeAllRanges(),x>v?(h.addRange(b),h.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),h.addRange(b))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Nl=!!_f,Df=_f=null}finally{ye=o,ve.p=r,P.T=a}}e.current=t,Ve=2}}function Mf(){if(Ve===2){Ve=0;var e=Ma,t=ii,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=P.T,P.T=null;var a=ve.p;ve.p=2;var r=ye;ye|=4;try{o1(e,t.alternate,t)}finally{ye=r,ve.p=a,P.T=n}}Ve=3}}function Rf(){if(Ve===4||Ve===3){Ve=0;var e=dl;dl=null,$A();var t=Ma,n=ii,a=Ja,r=v1,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ve=5:(Ve=0,ii=Ma=null,M1(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(so=null),Ff(a),n=n.stateNode,Yn&&typeof Yn.onCommitFiberRoot=="function")try{Yn.onCommitFiberRoot(qs,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=P.T,o=ve.p,ve.p=2,P.T=null;try{for(var i=t.onRecoverableError,l=0;l<r.length;l++){var s=r[l];i(s.value,{componentStack:s.stack})}}finally{P.T=n,ve.p=o}}if(r=pl,i=hl,hl=null,r!==null&&(pl=null,i===null&&(i=[]),e!==null))for(s=0;s<r.length;s++)n=(0,r[s])(i),n!==void 0&&e.finished.finally(n);(Ja&3)!==0&&vd(),nr(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===kc?Cs++:(Cs=0,kc=t):(Cs=0,kc=null),Js(0,!1)}}function M1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Qs(t)))}function vd(){return dl!==null&&(dl.skipTransition(),dl=null),Ef(),Mf(),Rf(),Bf()}function Bf(){if(Ve!==5)return!1;var e=Ma,t=Af;Af=0;var n=Ff(Ja),a=P.T,r=ve.p;try{ve.p=32>n?32:n,P.T=null,n=Cf,Cf=null;var o=Ma,i=Ja;if(Ve=0,ii=Ma=null,Ja=0,(ye&6)!==0)throw Error(z(331));var l=ye;if(ye|=4,g1(o.current),f1(o,o.current,i,n),ye=l,Js(0,!1),Yn&&typeof Yn.onPostCommitFiberRoot=="function")try{Yn.onPostCommitFiberRoot(qs,o)}catch{}return!0}finally{ve.p=r,P.T=a,M1(e,t)}}function Oy(e,t,n){t=aa(n,t),t=cf(e.stateNode,t,2),e=oo(e,t,2),e!==null&&(Ks(e,2),nr(e))}function Ae(e,t,n){if(e.tag===3)Oy(e,e,n);else for(;t!==null;){if(t.tag===3){Oy(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(so===null||!so.has(a))){e=aa(n,e),n=Xv(2),a=oo(t,n,2),a!==null&&(qv(n,a,t,e),Ks(a,2),nr(a));break}}t=t.return}}function Nh(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new m6;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(n)||(Bb=!0,r.add(n),e=T6.bind(null,e,t,n),t.then(e,e))}function T6(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Be===e&&(de&n)===n&&((et===4||et===3&&(de&62914560)===de&&300>In()-gd)&&(ye&2)===0?vl(e,0):Zc|=n,xl===de&&(xl=0)),nr(e)}function R1(e,t){t===0&&(t=v0()),e=ci(e,t),e!==null&&(Ks(e,t),nr(e))}function N6(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),R1(e,n)}function A6(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),R1(e,n)}function C6(e,t){return Vf(e,t)}var wl=null,qi=null,Of=!1,Jc=!1,Ah=!1,to=0;function nr(e){e!==qi&&e.next===null&&(qi===null?wl=qi=e:qi=qi.next=e),Jc=!0,Of||(Of=!0,M6())}function Js(e,t){if(!Ah&&Jc){Ah=!0;do for(var n=!1,a=wl;a!==null;){if(!t)if(e!==0){var r=a.pendingLanes;if(r===0)var o=0;else{var i=a.suspendedLanes,l=a.pingedLanes;o=(1<<31-Gn(42|e)+1)-1,o&=r&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,zy(a,o))}else o=de,o=ad(a,a===Be?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||Vs(a,o)||(n=!0,zy(a,o));a=a.next}while(n);Ah=!1}}function E6(){B1()}function B1(){Jc=Of=!1;var e=0;to!==0&&$6()&&(e=to);for(var t=In(),n=null,a=wl;a!==null;){var r=a.next,o=O1(a,t);o===0?(a.next=null,n===null?wl=r:n.next=r,r===null&&(qi=n)):(n=a,(e!==0||(o&3)!==0)&&(Jc=!0)),a=r}Ve!==0&&Ve!==5||Js(e,!1),to!==0&&(to=0)}function O1(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Gn(o),l=1<<i,s=r[i];s===-1?((l&n)===0||(l&a)!==0)&&(r[i]=VA(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=Be,n=de,n=ad(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&rh(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Vs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&rh(a),Ff(n)){case 2:case 8:n=g0;break;case 32:n=Bc;break;case 268435456:n=x0;break;default:n=Bc}return a=z1.bind(null,e),n=Vf(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&rh(a),e.callbackPriority=2,e.callbackNode=null,2}function z1(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(vd()&&e.callbackNode!==n)return null;var a=de;return a=ad(e,e===Be?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(k1(e,a,t),O1(e,In()),e.callbackNode!=null&&e.callbackNode===n?z1.bind(null,e):null)}function zy(e,t){if(vd())return null;k1(e,t,!0)}function M6(){j6(function(){(ye&6)!==0?Vf(m0,E6):B1()})}function zb(){if(to===0){var e=ni;e===0&&(e=Gu,Gu<<=1,(Gu&261888)===0&&(Gu=256)),to=e}return to}function _y(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cc(e)}function R6(e,t,n,a,r){if(t==="submit"&&n&&n.stateNode===r){var o=_y((r[Mn]||null).action),i=a.submitter;i&&(t=(t=i[Mn]||null)?_y(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new od("action","action",null,a,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(to!==0){var s=new FormData(r,i);sf(n,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,i),sf(n,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(rc=0;rc<Qh.length;rc++)oc=Qh[rc],Dy=oc.toLowerCase(),Ly=oc[0].toUpperCase()+oc.slice(1),Ra(Dy,"on"+Ly);var oc,Dy,Ly,rc;Ra(q0,"onAnimationEnd");Ra(V0,"onAnimationIteration");Ra(K0,"onAnimationStart");Ra("dblclick","onDoubleClick");Ra("focusin","onFocus");Ra("focusout","onBlur");Ra(IC,"onTransitionRun");Ra(YC,"onTransitionStart");Ra(GC,"onTransitionCancel");Ra(F0,"onTransitionEnd");bl("onMouseEnter",["mouseout","mouseover"]);bl("onMouseLeave",["mouseout","mouseover"]);bl("onPointerEnter",["pointerout","pointerover"]);bl("onPointerLeave",["pointerout","pointerover"]);si("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));si("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));si("onBeforeInput",["compositionend","keypress","textInput","paste"]);si("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));si("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));si("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hs));function _1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],r=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var l=a[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=u;try{o(r)}catch(c){zc(c)}r.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(l=a[i],s=l.instance,u=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=u;try{o(r)}catch(c){zc(c)}r.currentTarget=null,o=s}}}}function le(e,t){var n=t[Rx];n===void 0&&(n=t[Rx]=new Set);var a=e+"__bubble";n.has(a)||(D1(t,e,2,!1),n.add(a))}function Ch(e,t,n){var a=0;t&&(a|=4),D1(n,e,a,t)}var ic="_reactListening"+Math.random().toString(36).slice(2);function _b(e){if(!e[ic]){e[ic]=!0,A0.forEach(function(n){n!=="selectionchange"&&(B6.has(n)||Ch(n,!1,e),Ch(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ic]||(t[ic]=!0,Ch("selectionchange",!1,t))}}function D1(e,t,n,a){switch(ow(t)){case 2:var r=S3;break;case 8:r=T3;break;default:r=Ib}n=r.bind(null,t,n,e),r=void 0,!Vh||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Eh(e,t,n,a,r){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var l=a.stateNode.containerInfo;if(l===r)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===r)return;i=i.return}for(;l!==null;){if(i=Vo(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}l=l.parentNode}}a=a.return}_0(function(){var u=o,c=Qf(n),p=[];e:{var d=Z0.get(e);if(d!==void 0){var h=od,f=e;switch(e){case"keypress":if(pc(n)===0)break e;case"keydown":case"keyup":h=gC;break;case"focusin":f="focus",h=ch;break;case"focusout":f="blur",h=ch;break;case"beforeblur":case"afterblur":h=ch;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=$x;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=oC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=kC;break;case q0:case V0:case K0:h=sC;break;case F0:h=TC;break;case"scroll":case"scrollend":h=aC;break;case"wheel":h=AC;break;case"copy":case"cut":case"paste":h=cC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=jx;break;case"submit":h=vC;break;case"toggle":case"beforetoggle":h=EC}var x=(t&4)!==0,v=!x&&(e==="scroll"||e==="scrollend"),m=x?d!==null?d+"Capture":null:d;x=[];for(var g=u,b;g!==null;){var y=g;if(b=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||b===null||m===null||(y=Ms(g,m),y!=null&&x.push($s(g,y,b))),v)break;g=g.return}0<x.length&&(d=new h(d,f,null,n,c),p.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==qh&&(f=n.relatedTarget||n.fromElement)&&(Vo(f)||f[Cl]))break e;(d||h)&&(f=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=u,h=h?Vo(h):null,h!==null&&(v=Xs(h),x=h.tag,h!==v||x!==5&&x!==27&&x!==6)&&(h=null)):(d=null,h=u),d!==h&&(x=$x,y="onMouseLeave",m="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(x=jx,y="onPointerLeave",m="onPointerEnter",g="pointer"),v=d==null?f:ps(d),b=h==null?f:ps(h),f=new x(y,g+"leave",d,n,c),f.target=v,f.relatedTarget=b,y=null,Vo(c)===u&&(x=new x(m,g+"enter",h,n,c),x.target=b,x.relatedTarget=v,y=x),v=y,x=d&&h?zh(d,h,O6):null,d!==null&&Hy(p,f,d,x,!1),h!==null&&v!==null&&Hy(p,v,h,x,!0)))}e:{if(d=u?ps(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var w=Xx;else if(Gx(d))if(j0)w=$C;else{w=LC;var k=DC}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Zf(u.elementType)&&(w=Xx):w=HC;if(w&&(w=w(e,u))){U0(p,w,n,c);break e}k&&k(e,d,u)}switch(k=u?ps(u):window,e){case"focusin":(Gx(k)||k.contentEditable==="true")&&(Wi=k,Fh=u,gs=null);break;case"focusout":gs=Fh=Wi=null;break;case"mousedown":Zh=!0;break;case"contextmenu":case"mouseup":case"dragend":Zh=!1,Fx(p,n,c);break;case"selectionchange":if(jC)break;case"keydown":case"keyup":Fx(p,n,c)}var T;if(Jf)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else Qi?H0(e,n)&&(B="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(B="onCompositionStart");B&&(L0&&n.locale!=="ko"&&(Qi||B!=="onCompositionStart"?B==="onCompositionEnd"&&Qi&&(T=D0()):(Wr=c,Wf="value"in Wr?Wr.value:Wr.textContent,Qi=!0)),k=ed(u,B),0<k.length&&(B=new Ux(B,e,null,n,c),p.push({event:B,listeners:k}),T?B.data=T:(T=$0(n),T!==null&&(B.data=T)))),(T=RC?BC(e,n):OC(e,n))&&(B=ed(u,"onBeforeInput"),0<B.length&&(k=new Ux("onBeforeInput","beforeinput",null,n,c),p.push({event:k,listeners:B}),k.data=T)),R6(p,e,u,n,c)}_1(p,t)})}function $s(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ed(e,t){for(var n=t+"Capture",a=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=Ms(e,n),r!=null&&a.unshift($s(e,r,o)),r=Ms(e,t),r!=null&&a.push($s(e,r,o))),e.tag===3)return a;e=e.return}return[]}function O6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Hy(e,t,n,a,r){for(var o=t._reactName,i=[];n!==null&&n!==a;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||u===null||(s=u,r?(u=Ms(n,o),u!=null&&i.unshift($s(n,u,s))):r||(u=Ms(n,o),u!=null&&i.push($s(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var z6=/\r\n?/g,_6=/\u0000|\uFFFD/g;function $y(e){return(typeof e=="string"?e:""+e).replace(z6,`
`).replace(_6,"")}function L1(e,t){return t=$y(t),$y(e)===t}function Ne(e,t,n,a,r,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||ml(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&ml(e,""+a);else return;break;case"className":Vu(e,"class",a);break;case"tabIndex":Vu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Vu(e,n,a);break;case"style":z0(e,a,o);return;case"data":if(t!=="object"){Vu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=cc(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ne(e,t,"name",r.name,r,null),Ne(e,t,"formEncType",r.formEncType,r,null),Ne(e,t,"formMethod",r.formMethod,r,null),Ne(e,t,"formTarget",r.formTarget,r,null)):(Ne(e,t,"encType",r.encType,r,null),Ne(e,t,"method",r.method,r,null),Ne(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=cc(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Za);return;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=cc(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":le("beforetoggle",e),le("toggle",e),uc(e,"popover",a);break;case"xlinkActuate":gr(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":gr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":gr(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":gr(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":gr(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":gr(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":gr(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":gr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":gr(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":uc(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=tC.get(n)||n,uc(e,n,a);else return}be=!0}function zf(e,t,n,a,r,o){switch(n){case"style":z0(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")ml(e,a);else if(typeof a=="number"||typeof a=="bigint")ml(e,""+a);else return;break;case"onScroll":a!=null&&le("scroll",e);return;case"onScrollEnd":a!=null&&le("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Za);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!C0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),o=n.slice(2,r?n.length-7:void 0),t=e[Mn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,r);break e}be=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):uc(e,n,a)}return}be=!0}function Ut(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var a=!1,r=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,o,i,n,null)}}r&&Ne(e,t,"srcSet",n.srcSet,n,null),a&&Ne(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var l=o=i=r=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":r=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Ne(e,t,a,c,n,null)}}R0(e,o,l,s,u,i,r,!1);return;case"select":le("invalid",e),a=i=o=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":a=l;default:Ne(e,t,r,l,n,null)}t=o,n=i,e.multiple=!!a,t!=null?ol(e,!!a,t,!1):n!=null&&ol(e,!!a,n,!0);return;case"textarea":le("invalid",e),o=r=a=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":a=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Ne(e,t,i,l,n,null)}O0(e,a,r,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Ne(e,t,s,a,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(a=0;a<Hs.length;a++)le(Hs[a],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ne(e,t,u,a,n,null)}return;default:if(Zf(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&zf(e,t,c,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Ne(e,t,l,a,n,null))}var D6={};function L6(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,i=null,l=null,s=null,u=null,c=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(h)||Ne(e,t,h,null,a,p)}}for(var d in a){var h=a[d];if(p=n[d],a.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(be=!0),o=h;break;case"name":h!==p&&(be=!0),r=h;break;case"checked":h!==p&&(be=!0),u=h;break;case"defaultChecked":h!==p&&(be=!0),c=h;break;case"value":h!==p&&(be=!0),i=h;break;case"defaultValue":h!==p&&(be=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(z(137,t));break;default:h!==p&&Ne(e,t,d,h,a,p)}}Xh(e,i,l,s,u,c,o,r);return;case"select":h=i=l=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(o)||Ne(e,t,o,null,a,s)}for(r in a)if(o=a[r],s=n[r],a.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(be=!0),d=o;break;case"defaultValue":o!==s&&(be=!0),l=o;break;case"multiple":o!==s&&(be=!0),i=o;default:o!==s&&Ne(e,t,r,o,a,s)}t=l,n=i,a=h,d!=null?ol(e,!!n,d,!1):!!a!=!!n&&(t!=null?ol(e,!!n,t,!0):ol(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(l in n)if(r=n[l],n.hasOwnProperty(l)&&r!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ne(e,t,l,null,a,r)}for(i in a)if(r=a[i],o=n[i],a.hasOwnProperty(i)&&(r!=null||o!=null))switch(i){case"value":r!==o&&(be=!0),d=r;break;case"defaultValue":r!==o&&(be=!0),h=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:r!==o&&Ne(e,t,i,r,a,o)}B0(e,d,h);return;case"option":for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&(f==="selected"?e.selected=!1:Ne(e,t,f,null,a,d));for(s in a)d=a[s],h=n[s],a.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null)&&(s==="selected"?(d!==h&&(be=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Ne(e,t,s,d,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x)&&Ne(e,t,x,null,a,d);for(u in a)if(d=a[u],h=n[u],a.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:Ne(e,t,u,d,a,h)}return;default:if(Zf(t)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!a.hasOwnProperty(v)&&zf(e,t,v,void 0,a,d);for(c in a)d=a[c],h=n[c],!a.hasOwnProperty(c)||d===h||d===void 0&&h===void 0||zf(e,t,c,d,a,h);return}}for(var m in n)d=n[m],n.hasOwnProperty(m)&&d!=null&&!a.hasOwnProperty(m)&&Ne(e,t,m,null,a,d);for(p in a)d=a[p],h=n[p],!a.hasOwnProperty(p)||d===h||d==null&&h==null||Ne(e,t,p,d,a,h)}function Uy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function H6(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var r=n[a],o=r.transferSize,i=r.initiatorType,l=r.duration;if(o&&l&&Uy(i)){for(i=0,l=r.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>l)break;var c=s.transferSize,p=s.initiatorType;c&&Uy(p)&&(s=s.responseEnd,i+=c*(s<l?1:(l-u)/(s-u)))}if(--a,t+=8*(o+i)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _f=null,Df=null;function Us(e){return e.nodeType===9?e:e.ownerDocument}function jy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function H1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function $1(e,t,n,a){return n=Us(n).createElement(e),n[Dt]=a,n[Mn]=t,Ut(n,e,t),Tt(n),n}function Lf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Mh=null;function $6(){var e=window.event;return e&&e.type==="popstate"?e===Mh?!1:(Mh=e,!0):(Mh=null,!1)}var Db=typeof setTimeout=="function"?setTimeout:void 0,U6=typeof clearTimeout=="function"?clearTimeout:void 0,Iy=typeof Promise=="function"?Promise:void 0,Yy=typeof requestAnimationFrame=="function"?requestAnimationFrame:Db,j6=typeof queueMicrotask=="function"?queueMicrotask:typeof Iy<"u"?function(e){return Iy.resolve(null).then(e).catch(I6)}:Db;function I6(e){setTimeout(function(){throw e})}function yo(e){return e==="head"}function Gy(e,t){var n=t,a=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(r),Al(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Bh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Bh(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[Fs]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Bh(e.ownerDocument.body);n=r}while(n);Al(t)}function Xy(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function U1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var o=t[r];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function j1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function I1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Hf(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return I1(t,n,e)}function Y6(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return I1(t,n,e)}function G6(e){return e.documentElement.clientHeight}function X6(e){this.addEventListener("load",e),this.addEventListener("error",e)}function q6(e,t,n,a,r,o,i,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,h=d.navigation&&d.navigation.transition,f=u.fonts.status;a();var x=[];if(f==="loaded"&&(G6(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),f=x.length,e!==null)for(var v=e.suspenseyImages,m=0,g=0;g<v.length;g++){var b=v[g];if(!b.complete){var y=b.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(m+=J1(b),m>Nc){x.length=f;break}b=new Promise(X6.bind(b)),x.push(b)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(r,r),(h?Promise.allSettled([h.finished,d]):d).then(o,o);if(r(),h)return h.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var f=d[h],x=f.effect,v=x.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(f),f=x.getKeyframes();for(var m=v=void 0,g=!0,b=0;b<f.length;b++){var y=f[b],w=y.width;if(v===void 0)v=w;else if(v!==w){g=!1;break}if(w=y.height,m===void 0)m=w;else if(m!==w){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&v!==void 0&&m!==void 0&&(x.setKeyframes(f),g=getComputedStyle(x.target,x.pseudoElement),g.width!==v||g.height!==m)&&(g=f[0],g.width=v,g.height=m,g=f[f.length-1],g.width=v,g.height=m,x.setKeyframes(f))}}i()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&s(d)}finally{a(),r(),i()}}),c.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch{return a(),r(),i(),null}}function Ko(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ko.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Oe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ko.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],r=0;r<n.length;r++){var o=n[r].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[r])}return a};Ko.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Y1(e){return{name:e,group:new Ko("group",e),imagePair:new Ko("image-pair",e),old:new Ko("old",e),new:new Ko("new",e)}}function Vn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Vn.prototype.addEventListener=function(e,t,n){var a=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(G1(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(r=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=kl(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:r}),En(this._fragmentFiber.child,!1,V6,e,l,a)}this._eventListeners=o}};function V6(e,t,n,a){return mt(e).addEventListener(t,n,a),!1}Vn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=G1(a,e,t,n),t!==-1)){var r=a[t];n=r.attachedListener;var o=r.cleanup;r=kl(r.optionsOrUseCapture),En(this._fragmentFiber.child,!1,K6,e,n,r),a.splice(t,1),o!==null&&o()}};function K6(e,t,n,a){return mt(e).removeEventListener(t,n,a),!1}function kl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function qy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function G1(e,t,n,a){if(e.length===0)return-1;a=qy(a);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===t&&o.listener===n&&qy(o.optionsOrUseCapture)===a)return r}return-1}Vn.prototype.dispatchEvent=function(e){var t=li(this._fragmentFiber);if(t===null)return!0;t=mt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var o=n[r];a.addEventListener(o.type,o.attachedListener,kl(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(r=0;r<n.length;r++)o=n[r],a.removeEventListener(o.type,o.attachedListener,kl(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Vn.prototype.focus=function(e){En(this._fragmentFiber.child,!0,X1,e,void 0,void 0)};function X1(e,t){return e.tag===6?!1:(e=mt(e),o3(e,t))}Vn.prototype.focusLast=function(e){var t=[];En(this._fragmentFiber.child,!0,Lb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!X1(t[n],e);n--);};function Lb(e,t){return t.push(e),!1}Vn.prototype.blur=function(){var e=li(this._fragmentFiber);e!==null&&(e=mt(e),e=Us(e).activeElement,e!==null&&En(this._fragmentFiber.child,!1,F6,e,void 0,void 0))};function F6(e,t){return e.tag===6?!1:(e=mt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Vn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),En(this._fragmentFiber.child,!1,Z6,e,void 0,void 0)};function Z6(e,t){return e.tag===6||(e=mt(e),t.observe(e)),!1}Vn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),En(this._fragmentFiber.child,!1,Q6,e,void 0,void 0);for(var n=t=0;n<Ea.length;n++){var a=Ea[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ea[t++]=a}Ea.length=t}};function Q6(e,t){return e.tag===6||(e=mt(e),t.unobserve(e)),!1}var Ea=[],Rh=!1;function W6(e,t,n){Ea.push({fragmentInstance:e,observer:t,instance:n}),Rh||(Rh=!0,i3(function(){Rh=!1;var a=Ea;Ea=[];for(var r=0;r<a.length;r++){var o=a[r];o.observer.unobserve(o.instance)}}))}Vn.prototype.getClientRects=function(){var e=[];return En(this._fragmentFiber.child,!1,P6,e,void 0,void 0),e};function P6(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=mt(e),t.push.apply(t,e.getClientRects());return!1}Vn.prototype.getRootNode=function(e){var t=li(this._fragmentFiber);return t===null?this:mt(t).getRootNode(e)};Vn.prototype.compareDocumentPosition=function(e){var t=li(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];En(this._fragmentFiber.child,!1,Lb,n,void 0,void 0);var a=mt(t);if(n.length===0){if(n=a,Tx(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=a=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=p0(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=mt(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=mt(n[0]),r=mt(n[n.length-1]);var o=Tx(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||J6(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function J6(e,t,n,a,r){var o=Vo(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=t,t=li(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=zh(n,o,Nx),t===null?t=!1:(En(t,!0,MA,o,n),o=Vi,Vi=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=zh(a,o,Nx),t===null?t=!1:(En(t,!0,RA,o,a),o=Vi,Oh=Vi=null,t=o!==null)),t):!1}function Vy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Vn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];En(this._fragmentFiber.child,!1,Lb,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=p0(this._fragmentFiber);if(a=n?a[1]||a[0]||li(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=mt(a),Vy(e,n);return}if(a=mt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var r=t[a];r.tag===6?(r=mt(r),Vy(r,n)):mt(r).scrollIntoView(e),a+=n?-1:1}};function e3(e,t){return e=mt(e),q1(e,t),!1}function q1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function V1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.addEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<Ea.length;l++){var s=Ea[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(Ea[i++]=s)}Ea.length=i,o.observe(e)}),q1(e,t))}function t3(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.removeEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?W6(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function $f(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":$f(n),rd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function n3(e,t,n,a){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Fs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=oa(e.nextSibling),e===null)break}return null}function a3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=oa(e.nextSibling),e===null))return null;return e}function K1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=oa(e.nextSibling),e===null))return null;return e}function Uf(e){return e.data==="$?"||e.data==="$~"}function Hb(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function r3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var jf=null;function Ky(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return oa(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Fy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function o3(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function i3(e){Yy(function(){Yy(function(t){return e(t)})})}function F1(e,t,n){switch(t=Us(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function Z1(e,t,n){for(var a in n){var r=n[a];n.hasOwnProperty(a)&&r!=null&&Ne(e,t,a,null,D6,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Za&&(e.onclick=null),rd(e)}function Bh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);rd(e)}var ia=new Map,Zy=new Set;function js(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Br=ve.d;ve.d={f:l3,r:s3,D:u3,C:c3,L:d3,m:p3,X:f3,S:h3,M:b3};function l3(){var e=Br.f(),t=xd();return e||t}function s3(e){var t=El(e);t!==null&&t.tag===5&&t.type==="form"?zv(t):Br.r(e)}var Ol=typeof document>"u"?null:document;function Q1(e,t,n){var a=Ol;if(a&&typeof t=="string"&&t){var r=na(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),Zy.has(r)||(Zy.add(r),e={rel:e,crossOrigin:n,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),Ut(t,"link",e),Tt(t),a.head.appendChild(t)))}}function u3(e){Br.D(e),Q1("dns-prefetch",e,null)}function c3(e,t){Br.C(e,t),Q1("preconnect",e,t)}function d3(e,t,n){Br.L(e,t,n);var a=Ol;if(a&&e&&t){var r='link[rel="preload"][as="'+na(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+na(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+na(n.imageSizes)+'"]')):r+='[href="'+na(e)+'"]';var o=r;switch(t){case"style":o=Sl(e);break;case"script":o=zl(e)}if(!(ia.has(o)||(e=Oe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ia.set(o,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(eu(o))||t==="script"&&a.querySelector(tu(o))))){var i=a.createElement("link");Ut(i,"link",e),t==="style"&&(i[Oc]=!0,i.onload=i.onerror=function(){N0(i)}),Tt(i),a.head.appendChild(i)}}}function p3(e,t){Br.m(e,t);var n=Ol;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+na(a)+'"][href="'+na(e)+'"]',o=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=zl(e)}if(!ia.has(o)&&(e=Oe({rel:"modulepreload",href:e},t),ia.set(o,e),n.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(tu(o)))return}a=n.createElement("link"),Ut(a,"link",e),Tt(a),n.head.appendChild(a)}}}function h3(e,t,n){Br.S(e,t,n);var a=Ol;if(a&&e){var r=rl(a).hoistableStyles,o=Sl(e);t=t||"default";var i=r.get(o);if(!i){var l={loading:0,preload:null};if(i=a.querySelector(eu(o)))l.loading=5;else{e=Oe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ia.get(o))&&$b(e,n);var s=i=a.createElement("link");Tt(s),Ut(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Sc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:l},r.set(o,i)}}}function f3(e,t){Br.X(e,t);var n=Ol;if(n&&e){var a=rl(n).hoistableScripts,r=zl(e),o=a.get(r);o||(o=n.querySelector(tu(r)),o||(e=Oe({src:e,async:!0},t),(t=ia.get(r))&&Ub(e,t),o=n.createElement("script"),Tt(o),Ut(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function b3(e,t){Br.M(e,t);var n=Ol;if(n&&e){var a=rl(n).hoistableScripts,r=zl(e),o=a.get(r);o||(o=n.querySelector(tu(r)),o||(e=Oe({src:e,async:!0,type:"module"},t),(t=ia.get(r))&&Ub(e,t),o=n.createElement("script"),Tt(o),Ut(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(r,o))}}function Qy(e,t,n,a){var r=(r=no.current)?js(r):null;if(!r)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Sl(n.href),t=rl(r).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Sl(n.href);var o=rl(r).hoistableStyles,i=o.get(e);if(i||(r=r.ownerDocument||r,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=r.querySelector(eu(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ia.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ia.set(e,o)),m3(r,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=zl(n),t=rl(r).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Sl(e){return'href="'+na(e)+'"'}function eu(e){return'link[rel="stylesheet"]['+e+"]"}function W1(e){return Oe({},e,{"data-precedence":e.precedence,precedence:null})}function m3(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Oc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Oc]=!0,t.onload=t.onerror=N0.bind(null,t),Ut(t,"link",n),Tt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function zl(e){return'[src="'+na(e)+'"]'}function tu(e){return"script[async]"+e}function Wy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+na(n.href)+'"]');if(a)return t.instance=a,Tt(a),a;var r=Oe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Tt(a),Ut(a,"style",r),Sc(a,n.precedence,e),t.instance=a;case"stylesheet":r=Sl(n.href);var o=e.querySelector(eu(r));if(o)return t.state.loading|=4,t.instance=o,Tt(o),o;a=W1(n),(r=ia.get(r))&&$b(a,r),o=(e.ownerDocument||e).createElement("link"),Tt(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Ut(o,"link",a),t.state.loading|=4,Sc(o,n.precedence,e),t.instance=o;case"script":return o=zl(n.src),(r=e.querySelector(tu(o)))?(t.instance=r,Tt(r),r):(a=n,(r=ia.get(o))&&(a=Oe({},n),Ub(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Tt(r),Ut(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Sc(a,n.precedence,e));return t.instance}function Sc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,o=r,i=0;i<a.length;i++){var l=a[i];if(l.dataset.precedence===t)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function $b(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ub(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Tc=null;function Py(e,t,n){if(Tc===null){var a=new Map,r=Tc=new Map;r.set(n,a)}else r=Tc,a=r.get(n),a||(a=new Map,r.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var o=n[r];if(!(o[Fs]||o[Dt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=a.get(i);l?l.push(o):a.set(i,[o])}}return a}function If(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function g3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Jy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function P1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function J1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function e0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=J1(t),e.suspenseyImages.push(t)),e=v3.bind(e),t.decode().then(e,e))}function x3(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=Sl(a.href),o=t.querySelector(eu(r));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Is.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Tt(o);return}o=t.ownerDocument||t,a=W1(a),(r=ia.get(r))&&$b(a,r),o=o.createElement("link"),Tt(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Ut(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Is.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Nc=0;function y3(e,t){return e.stylesheets&&e.count===0&&Ac(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Ac(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Nc===0&&(Nc=62500*H6());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ac(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Nc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function ew(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ac(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Is(){this.count--,ew(this)}function v3(){this.imgCount--,ew(this)}var td=null;function Ac(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,td=new Map,t.forEach(w3,e),td=null,Is.call(e))}function w3(e,t){if(!(t.state.loading&4)){var n=td.get(e);if(n)var a=n.get(null);else{n=new Map,td.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var i=r[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}r=t.instance,i=r.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,r),n.set(i,r),this.count++,a=Is.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Tl={$$typeof:Fa,Provider:null,Consumer:null,_currentValue:Fo,_currentValue2:Fo,_threadCount:0};function k3(e,t,n,a,r,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=oh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oh(0),this.hiddenUpdates=oh(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function tw(e,t,n,a,r,o,i,l,s,u,c,p){return e=new k3(e,t,n,i,s,u,c,p,l),t=1,o===!0&&(t|=24),o=An(3,null,null,t),e.current=o,o.stateNode=e,t=ob(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},sb(o),e}function nw(e){return e?(e=el,e):el}function aw(e,t,n,a,r,o){r=nw(r),a.context===null?a.context=r:a.pendingContext=r,a=ro(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=oo(e,a,t),n!==null&&(Cn(n,e,t),ys(n,e,t))}function t0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function jb(e,t){t0(e,t),(e=e.alternate)&&t0(e,t)}function rw(e){if(e.tag===13||e.tag===31){var t=ci(e,67108864);t!==null&&Cn(t,e,67108864),jb(e,67108864)}}function n0(e){if(e.tag===13||e.tag===31){var t=Xn();t=Kf(t);var n=ci(e,t);n!==null&&Cn(n,e,t),jb(e,t)}}var Nl=!0;function S3(e,t,n,a){var r=P.T;P.T=null;var o=ve.p;try{ve.p=2,Ib(e,t,n,a)}finally{ve.p=o,P.T=r}}function T3(e,t,n,a){var r=P.T;P.T=null;var o=ve.p;try{ve.p=8,Ib(e,t,n,a)}finally{ve.p=o,P.T=r}}function Ib(e,t,n,a){if(Nl){var r=Yf(a);if(r===null)Eh(e,t,a,nd,n),a0(e,a);else if(A3(r,e,t,n,a))a.stopPropagation();else if(a0(e,a),t&4&&-1<N3.indexOf(e)){for(;r!==null;){var o=El(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Go(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Gn(i);l.entanglements[1]|=s,i&=~s}nr(o),(ye&6)===0&&(Qc=In()+500,Js(0,!1))}}break;case 31:case 13:l=ci(o,2),l!==null&&Cn(l,o,2),xd(),jb(o,2)}if(o=Yf(a),o===null&&Eh(e,t,a,nd,n),o===r)break;r=o}r!==null&&a.stopPropagation()}else Eh(e,t,a,null,n)}}function Yf(e){return e=Qf(e),Yb(e)}var nd=null;function Yb(e){if(nd=null,e=Vo(e),e!==null){var t=Xs(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u0(t),e!==null)return e;e=null}else if(n===31){if(e=c0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return nd=e,null}function ow(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(UA()){case m0:return 2;case g0:return 8;case Bc:case jA:return 32;case x0:return 268435456;default:return 32}default:return 32}}var Gf=!1,uo=null,co=null,po=null,Ys=new Map,Gs=new Map,Zr=[],N3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function a0(e,t){switch(e){case"focusin":case"focusout":uo=null;break;case"dragenter":case"dragleave":co=null;break;case"mouseover":case"mouseout":po=null;break;case"pointerover":case"pointerout":Ys.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gs.delete(t.pointerId)}}function ss(e,t,n,a,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[r]},t!==null&&(t=El(t),t!==null&&rw(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function A3(e,t,n,a,r){switch(t){case"focusin":return uo=ss(uo,e,t,n,a,r),!0;case"dragenter":return co=ss(co,e,t,n,a,r),!0;case"mouseover":return po=ss(po,e,t,n,a,r),!0;case"pointerover":var o=r.pointerId;return Ys.set(o,ss(Ys.get(o)||null,e,t,n,a,r)),!0;case"gotpointercapture":return o=r.pointerId,Gs.set(o,ss(Gs.get(o)||null,e,t,n,a,r)),!0}return!1}function iw(e){var t=Vo(e.target);if(t!==null){var n=Xs(t);if(n!==null){if(t=n.tag,t===13){if(t=u0(n),t!==null){e.blockedOn=t,Mx(e.priority,function(){n0(n)});return}}else if(t===31){if(t=c0(n),t!==null){e.blockedOn=t,Mx(e.priority,function(){n0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Yf(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);qh=a,n.target.dispatchEvent(a),qh=null}else return t=El(n),t!==null&&rw(t),e.blockedOn=n,!1;t.shift()}return!0}function r0(e,t,n){Cc(e)&&n.delete(t)}function C3(){Gf=!1,uo!==null&&Cc(uo)&&(uo=null),co!==null&&Cc(co)&&(co=null),po!==null&&Cc(po)&&(po=null),Ys.forEach(r0),Gs.forEach(r0)}function lc(e,t){e.blockedOn===t&&(e.blockedOn=null,Gf||(Gf=!0,gt.unstable_scheduleCallback(gt.unstable_NormalPriority,C3)))}var sc=null;function o0(e){sc!==e&&(sc=e,gt.unstable_scheduleCallback(gt.unstable_NormalPriority,function(){sc===e&&(sc=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(Yb(a||n)===null)continue;break}var o=El(n);o!==null&&(e.splice(t,3),t-=3,sf(o,{pending:!0,data:r,method:n.method,action:a},a,r))}}))}function Al(e){function t(s){return lc(s,e)}uo!==null&&lc(uo,e),co!==null&&lc(co,e),po!==null&&lc(po,e),Ys.forEach(t),Gs.forEach(t);for(var n=0;n<Zr.length;n++){var a=Zr[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Zr.length&&(n=Zr[0],n.blockedOn===null);)iw(n),n.blockedOn===null&&Zr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var r=n[a],o=n[a+1],i=r[Mn]||null;if(typeof o=="function")i||o0(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,i=o[Mn]||null)l=i.formAction;else if(Yb(r)!==null)continue}else l=i.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),o0(n)}}}function lw(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return r=i})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Gb(e){this._internalRoot=e}wd.prototype.render=Gb.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Xn();aw(n,a,e,t,null,null)};wd.prototype.unmount=Gb.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;aw(e.current,2,null,e,null,null),xd(),t[Cl]=null}};function wd(e){this._internalRoot=e}wd.prototype.unstable_scheduleHydration=function(e){if(e){var t=T0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Zr.length&&t!==0&&t<Zr[n].priority;n++);Zr.splice(n,0,e),n===0&&iw(e)}};var i0=l0.version;if(i0!=="19.3.1")throw Error(z(527,i0,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=EA(t),e=e!==null?d0(e):null,e=e===null?null:e.stateNode,e};var E3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(us=__REACT_DEVTOOLS_GLOBAL_HOOK__,!us.isDisabled&&us.supportsFiber))try{qs=us.inject(E3),Yn=us}catch{}var us;kd.createRoot=function(e,t){if(!s0(e))throw Error(z(299));var n=!1,a="",r=Iv,o=Yv,i=Gv;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=tw(e,1,!1,null,null,n,a,null,r,o,i,lw),e[Cl]=t.current,_b(e),new Gb(t)};kd.hydrateRoot=function(e,t,n){if(!s0(e))throw Error(z(299));var a=!1,r="",o=Iv,i=Yv,l=Gv,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=tw(e,1,!0,t,n??null,a,r,s,o,i,l,lw),t.context=nw(null),n=t.current,a=Xn(),a=Kf(a),r=ro(a),r.callback=null,oo(n,r,a),n=a,t.current.lanes=n,Ks(t,n),nr(t),e[Cl]=t.current,_b(e),new wd(t)};kd.version="19.3.1"});var dw=Ia((sD,cw)=>{"use strict";function uw(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uw)}catch(e){console.error(e)}}uw(),cw.exports=sw()});var lk=Ia(Sd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w5=Symbol.for("react.transitional.element"),k5=Symbol.for("react.fragment");function ik(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var r in t)r!=="key"&&(n[r]=t[r])}else n=t;return t=n.ref,{$$typeof:w5,type:e,key:a,ref:t!==void 0?t:null,props:n}}Sd.Fragment=k5;Sd.jsx=ik;Sd.jsxs=ik});var N=Ia((XL,sk)=>{"use strict";sk.exports=lk()});var Yg=S(j(),1),W4=S(dw(),1);var pw=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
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
`;var hw=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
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
`;var fw=`/* The block tag's own states */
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
`;var bw=`/* Small pieces: heading, text, divider, badge, link, image, bar */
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
`;var mw=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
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
`;var gw=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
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
`;var xw=`/* Headline numbers */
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
`;var yw=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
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
`;var vw=`/* Tasks: work-order / action-item cards. */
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
`;var ww=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var kw=`/* Suggestions: proposed changes to accept or skip. */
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
`;var Sw=`/* Timeline */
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
`;var Tw=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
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
`;var Nw=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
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
`;var Aw=`/* Photos */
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
`;var Cw=`/* Tables */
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
`;var Ew=`/* List */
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
`;var Mw=`/* Heatmap */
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
`;var Rw=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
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
`;var Bw=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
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
`;var Ow=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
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
`;var zw=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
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
`;var _w=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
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
`;var Dw=`/* Streak */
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
`;var Lw=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var Hw=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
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
`;var $w=`/* Checklist */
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
`;var Uw=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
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
`;var jw=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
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
`;var Iw=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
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
`;var Yw=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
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
`;var Gw=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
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
`;var Xw=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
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
`;var qw=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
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
`;var Vw=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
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
`;var Kw=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var Fw=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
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
`;var Zw=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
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
`;var Qw=`/* person: a round photo or initials, then the name and the role. */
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
`;var Ww=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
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
`;var Pw=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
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
`;var Jw=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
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
`;var ek=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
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
`;var x5=[pw,hw,fw,bw,mw,gw,xw,yw,vw,ww,kw,Sw,Tw,Nw,Aw,Cw,Ew,Mw,Rw,Bw,Ow,zw,_w,Dw,Lw,Hw,$w,Uw,jw,Iw,Yw,Gw,Xw,qw,Vw,Kw,Fw,Zw,Qw,Ww,Pw,Jw,ek],tk=x5.join(`
`);var un=S(j(),1);var br=S(j(),1);var nk=new WeakSet;function rk(e){return e==="auto"||e==="scroll"||e==="overlay"}function ak(e,t){return!rk(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function y5(e){return rk(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function v5(e,t){if(e.defaultPrevented||e.ctrlKey||nk.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,a=e.deltaY*n;if(!a||Math.abs(a)<=Math.abs(e.deltaX*n))return;let r=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(ak(o,a))return;!r&&y5(o)&&(r=o)}if(r){for(let o=r.parentElement;o;o=o.parentElement)if(ak(o,a)){nk.add(e),e.preventDefault(),o.scrollTop+=a;return}}}function ok(e){let t=n=>v5(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var Ba=S(j(),1),pk=S(N(),1),Xb=(0,Ba.createContext)({walks:new Map,setWalk:()=>{}});function uk({children:e}){let[t,n]=(0,Ba.useState)(()=>new Map),a=(0,Ba.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let u=new Map(l);return i===void 0?u.delete(o):u.set(o,i),u})},[]),r=(0,Ba.useMemo)(()=>({walks:t,setWalk:a}),[t,a]);return(0,pk.jsx)(Xb.Provider,{value:r,children:e})}function ck(e){let{walks:t}=(0,Ba.useContext)(Xb);return e===void 0?void 0:t.get(e)}function dk(){return(0,Ba.useContext)(Xb).setWalk}var ru=S(j(),1);var gk=S(j(),1);var hk=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function L(e){return typeof e=="number"&&isFinite(e)?e:null}function qb(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function D(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return qb(n,t)}var S5=/^[\s\u001c-\u001f\u0085]*$/;function Td(e){return[...e.filter(t=>typeof t=="string"&&!S5.test(t)),...e]}function M(e,t=120){for(let n of e){let a=D(n,t);if(a!==void 0)return a}}function vo(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let a=n.search(/\s\S*$/);return`${(a>t/2?n.slice(0,a):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function Ke(e,t=120){let n=M(e,1/0);return n===void 0?void 0:vo(n,t)}function te(e){return e.find(t=>Array.isArray(t))}function wo(e){if(hk.includes(e))return e}function fk(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function bk(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function nu(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function ko(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function we(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function au(e,t,n){if(e==null)return;let a=we(e);return a||t.at(n).drop(`${n} must be an https link; left out`),a}var T5=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function mk(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||T5.test(t))return t}function _(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var _l=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function U(e,t,n,a){return e.length>t&&n.drop(`kept the first ${t} ${a} of ${e.length}`),e.slice(0,t)}function ar(e,t=120){return L(e)!==null?String(e):D(e,t)}function Or(e,t=120){for(let n of e){let a=ar(n,t);if(a!==void 0)return a}}var N5=/@\w[\w-]*:|@(?:diff|staged)\b/,bn="a button's message can't start with / @ or ! or carry @-references";function ze(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||N5.test(t)}var Vb=()=>{},ue=(0,gk.createContext)({send:async()=>"nowhere",fill:Vb}),xk=120,Oa={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Nd=S(j(),1),J=(0,Nd.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function It(){let{remoteImages:e,externalResources:t}=(0,Nd.useContext)(J);return e??t}var yk=S(N(),1),A5={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function he({name:e,size:t=16,stroke:n=2}){return(0,yk.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:A5[e]}})}var la=S(N(),1);function vk({items:e}){let{send:t}=(0,ru.useContext)(ue),{chatActions:n}=(0,ru.useContext)(J);return(0,la.jsx)("div",{className:"hb-actions",children:e.map((a,r)=>(0,la.jsxs)("button",{type:"button",className:"hb-pill",title:n?a.run:"No chat here.",disabled:!n,onClick:n?()=>t(a.run):void 0,children:[(0,la.jsx)(he,{name:"spark",size:14,stroke:2.2}),a.label]},r))})}function wk({label:e,run:t,url:n}){let{send:a}=(0,ru.useContext)(ue),{externalResources:r,chatActions:o}=(0,ru.useContext)(J);return t?(0,la.jsx)("div",{className:"hb-actions",children:(0,la.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>a(t):void 0,children:[(0,la.jsx)(he,{name:"spark",size:14,stroke:2.2}),e]})}):(0,la.jsx)("div",{className:"hb-actions",children:r?(0,la.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,la.jsx)(he,{name:"globe",size:14,stroke:2.2}),e]}):(0,la.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var C5=3;function kk(e,t){let n=te([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let a=[];return n.forEach((r,o)=>{let i=M([r?.label,r?.text],40),l=M([r?.run,r?.ask,r?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at("items").at(o).drop(bn);return}a.push({label:i,run:l})}),a.length?{type:"actions",items:U(a,C5,t,"buttons")}:t.drop("actions has no usable button")}function Sk(e,t){let n=M([e.label,e.text],40);if(!n)return t.drop("button needs a label");let a=M([e.run,e.ask,e.message],300),r=we(e.url);return!a&&!r?t.drop("button needs run or an https url"):ze(a)?t.drop(bn):_({type:"button",label:n,run:a,url:r})}var Ed=S(j(),1);function Ad(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function Tk(){return/-IN$/.test(Ad())}function ou(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Cd(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),a=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${a}`:e<0?`\u25BC ${n}${a}`:`${n}${a}`}var E5=/^([$₹€£¥])(Cr|K|M|B)?$/,M5=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function So(e,t){let n=E5.exec(t??""),a=n??M5.exec(t??"");if(!a)return null;let[,r,o=""]=a,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=r==="\u20B9"?ou(i,l):Yt(i,{digits:l});return`${e<0?"-":""}${r}${s}${o==="Cr"?" Cr":o}`}function Yt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString(Ad(),{maximumFractionDigits:t})}function Nk(e,t=Ad()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Ak(e,t=1){return`${Yt(e,{digits:t})}%`}function za(e,t){let n=So(e,t);if(n!==null)return n;let a=Yt(e);if(t==="%")return`${a}%`;if(!t)return a;let r=/^[a-z]{3,}s$/i.test(t);return e===1&&r?`${a} ${t.slice(0,-1)}`:`${a} ${t}`}var iu=S(N(),1);function Z({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,a=0;for(let r of e.matchAll(n))r.index>a&&t.push(e.slice(a,r.index)),t.push((0,iu.jsx)("strong",{children:r[1]},r.index)),a=r.index+r[0].length;return a<e.length&&t.push(e.slice(a)),(0,iu.jsx)(iu.Fragment,{children:t})}var Ge=S(N(),1);function Ck({text:e}){return(0,Ge.jsx)("div",{className:"hb-heading",children:(0,Ge.jsx)(Z,{text:e})})}function Ek({text:e}){return(0,Ge.jsx)("div",{className:"hb-text",children:(0,Ge.jsx)(Z,{text:e})})}function Mk(){return(0,Ge.jsx)("div",{className:"hb-divider",role:"separator"})}function Rk({text:e,tone:t}){return(0,Ge.jsx)("div",{className:"hb-badge",children:(0,Ge.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function Md({text:e,url:t}){let{externalResources:n}=(0,Ed.useContext)(J);return n?(0,Ge.jsx)("div",{className:"hb-link",children:(0,Ge.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,Ge.jsx)(he,{name:"globe",size:14,stroke:2.2}),e]})}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function Bk({url:e,caption:t}){let n=It(),[a,r]=(0,Ed.useState)(!1);return n?a?null:(0,Ge.jsxs)("figure",{className:"hb-image",children:[(0,Ge.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>r(!0)}),t&&(0,Ge.jsx)("figcaption",{children:t})]}):(0,Ge.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,Ge.jsx)("div",{children:t}),"Image unavailable in this view."]})}function R5(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let a=So(e,n);if(a!==null)return`${a} / ${So(t,n)}`;let r=`${Yt(e,{digits:3})} / ${Yt(t,{digits:3})}`;return n?`${r} ${n}`:r}function Rd({label:e,value:t,max:n,unit:a}){let r=t===null?0:Math.max(0,Math.min(1,t/n));return(0,Ge.jsxs)("div",{className:"hb-card hb-bar",children:[(0,Ge.jsxs)("div",{className:"hb-bar-head",children:[(0,Ge.jsx)("span",{className:"hb-bar-label",children:e}),(0,Ge.jsx)("span",{className:"hb-bar-amount",children:R5(t,n,a)})]}),(0,Ge.jsx)("div",{className:"hb-bar-track",children:(0,Ge.jsx)("span",{className:"hb-bar-fill",style:{width:`${r*100}%`}})})]})}function Ok(e,t){let n=M([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function zk(e,t){let n=Ke([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function _k(){return{type:"divider"}}function B5(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function Dk(e,t){let n=Ke([e.text,e.label],40);return n?_({type:"badge",text:n,tone:B5(e.tone)}):t.drop("badge needs text")}function Lk(e,t){let n=we(e.url)??we(e.href);return n?{type:"link",text:M([e.text,e.label,e.title],80)??O5(n),url:n}:t.drop("link needs an https url")}function O5(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function Hk(e,t){let n=we(e.url)??we(e.src)??we(e.image);return n?_({type:"image",url:n,caption:M([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Bd(e,t){let n=M([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let a=L(e.value);if(a===null&&e.value!==null)return t.drop("bar needs a numeric value");let r=L(e.max)??L(e.goal)??L(e.total)??100;return r<=0&&(r=100),_({type:"bar",label:n,value:a,max:r,unit:D(e.unit,12)})}var Cm=S(j(),1);var Gt=S(j(),1);var z5=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function Kb(e){return Array.isArray(e)?e.some(Kb):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(Kb)}function Fb(e,t){if(!t&&Kb(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>Fb(o,!1)).join(",")}]`;let n=e,a=typeof n.type=="string"&&typeof n.path=="string"&&z5.test(n.path);return`{${Object.keys(n).filter(o=>!(a&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${Fb(n[o],!1)}`).join(",")}}`}function Zb(e){let t=Fb(e,!0),n=2166136261;for(let a=0;a<t.length;a++)n^=t.charCodeAt(a),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var _5=0,D5=e=>`${Zb(e)}:~${_5+=1}`,L5=new WeakMap,H5=new WeakMap;function Od(e,t){L5.set(e,t)}function Qb(e){return H5.get(e)}function $k(e){return D5(e)}function Wb(e){return`k:${e}`}var pi=new Map,$5=new Set;var em=new Map,Pb=new Map,Jb=new Map,U5=150;function j5(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function tm(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,a=t,r=Object.keys(n);return r.length===Object.keys(a).length&&r.every(o=>Object.prototype.hasOwnProperty.call(a,o)&&tm(n[o],a[o]))}async function I5(e,t,n,a){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:a}}),n.confirmed={...a};for(let r of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(a,r)&&n.failedEdits.delete(r)}function nm(e,t){let n=pi.get(t);if(n&&!n.released)return n.loaded;let a={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},r=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(r):r();return a.loaded=o.then(i=>{let l=j5(i);a.confirmed=l,Object.assign(a.state,l);for(let[s,u]of a.failedEdits){let c=l[s];tm(c,u.value)||!tm(c,u.previous)?pi.get(t)===a&&!a.released&&a.failedEdits.delete(s):a.state[s]=u.value}return a.ready=!0,a.state},()=>(pi.get(t)===a&&(a.failedEdits.size>0?a.released=!0:pi.delete(t)),{})),pi.set(t,a),a.loaded}function Y5(e){let t=pi.get(e);return t!==void 0&&t.ready?t.state:null}async function Uk(e,t,n,a){let r=nm(e,t),o=pi.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=a,{...o.state}},l=o.ready?Promise.resolve(i()):r.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await I5(e,t,o,s)}catch{o.failedEdits.set(n,{value:a,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function jk(e){return $5.has(e)}function Ik(e,t){return e[t]}function Yk(e,t){let n=`${e}\0${t}`;return em.has(n)?{value:em.get(n)}:void 0}function am(e,t,n,a,r,o){n!==null&&em.set(`${t}\0${n}`,r);let i=Y5(t);if(i!==null&&o!=="never"&&(i[a]=r),!e||o==="never")return;if(o==="now"){Uk(e,t,a,r);return}let l=`${t}\0${a}`;Pb.set(l,{rest:e,value:r}),Jb.has(l)||Jb.set(l,setTimeout(()=>{Jb.delete(l);let s=Pb.get(l);if(s!==void 0){Pb.delete(l);let u=l.indexOf("\0");Uk(s.rest,l.slice(0,u),l.slice(u+1),s.value)}},U5))}function Gk(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,a)=>n-a)}function Xk(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let a of e)Number.isInteger(a)&&a>=0&&a<t&&n.add(a);return[...n].sort((a,r)=>a-r)}var rr=(0,Gt.createContext)(null),To=(0,Gt.createContext)(null),or=(0,Gt.createContext)(""),zr=(0,Gt.createContext)(null);function sa(e){let{rest:t,blockId:n}=(0,Gt.useContext)(ue),a=(0,Gt.useContext)(rr),r=(0,Gt.useContext)(To),o=(0,Gt.useContext)(zr),i=(0,Gt.useContext)(or),l=a===null?null:JSON.stringify([i,a,e.field??""]),s=n!==void 0&&a!==null&&jk(n),u=a===null?null:`${a}${e.field??""}`,c=`${e.path??""}${e.field??""}`,p=e.door==="identity",d=e.standaloneDurable===!0&&!p&&e.path!==void 0&&e.path.length>0?c:null,h=(p||s)&&u!==null,f=h&&u!==null?Wb(u):c,x=(0,Gt.useRef)(!1),[v,m]=(0,Gt.useState)(()=>{if(r!==null)return l===null?e.initial():r.has(l)?e.revive(r.get(l))??e.initial():d!==null&&o!==null?e.revive(o.read(d))??e.initial():e.initial();if(n===void 0||u===null||!h)return e.initial();let b=Yk(n,u);return b===void 0?e.initial():e.revive(b.value)??e.initial()});return(0,Gt.useEffect)(()=>{if(r!==null||!t||n===void 0||p&&u===null)return;let b=!0;return nm(t,n).then(y=>{if(!b||x.current||(e.skip?.()??!1))return;let w=Ik(y,f);if(w===void 0)return;let k=e.revive(w);k!==null&&(m(k),u!==null&&am(void 0,n,u,f,e.stored(k),"never"))}),()=>{b=!1}},[t,n,f,s,r]),[v,(b,y=!0)=>{if(y&&(x.current=!0),m(b),r!==null){if(y&&l!==null){let k=e.stored(b);r.set(l,k),d!==null&&o!==null&&o.edit(d,k)}return}if(n===void 0||!y||p&&u===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";am(t,n,u,f,e.stored(b),w)}]}var G5=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],X5={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function lu(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=G5.find(a=>a===t);return n||(X5[t]??"line")}function Ld(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function Fk(e,t,n,a,r){return e!=="combo"||t===0?!1:a==="right"?!0:n!==void 0&&n!==r}var rm="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",_d="('?\\d{2}|\\d{4})",qk=`(fy\\s*)?${_d}([-/]\\d{2,4})?`,q5=["-?\\d+(\\.\\d+)?",`${rm}(\\s*[-'\u2019/]?\\s*${_d})?`,`\\d{1,2}\\s+${rm}(,?\\s+${_d})?`,`${rm}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${qk})?`,`${qk}\\s*-?\\s*q[1-4]`,`fy\\s*${_d}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function V5(e){let t=String(e).trim();return q5.some(n=>n.test(t))}function hi(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(V5)?"bar":t.some(a=>String(a).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Ll(e){let t=hi(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],a=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(a||t==="hbar")&&n.push(`${e.xLabel}${a?" along the bottom":" along the bars"}`),e.yLabel&&a&&n.push(`${e.yLabel} up the side`);let r=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=om(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${C(o[0],r)} to ${C(o[o.length-1],r)}${s}`)}let i=F5(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function om(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var Vk=8;function Zk(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=Vk)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let a=[...n].sort((l,s)=>s.value-l.value),r=new Set(a.slice(0,Vk-1)),o=n.filter(l=>r.has(l)),i=0;for(let l of n)r.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function Qk(e,t){let n=new Array(t).fill(0),a=new Array(t).fill(0);return e.map(r=>{let o=[];for(let i=0;i<t;i++){let l=r.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:a[i],to:a[i]+l}),a[i]+=l)}return o})}function Wk(e,t){let n=null;for(let a of e){let r=a.data[t]??null;r!==null&&(n=(n??0)+r)}return n}function su(e){let t=[];return e.forEach((n,a)=>{for(let r of n.points??[])Dd(r.x)===null||Dd(r.y)===null||t.push({series:a,point:r,x:r.x,y:r.y})}),t.sort((n,a)=>n.x-a.x||n.y-a.y||n.series-a.series)}var Dd=e=>typeof e=="number"&&isFinite(e)?e:null,im=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function lm(e){let t=e.x.length>0&&e.x.every(im);return e.x.map((n,a)=>e.labels?.[a]||(t?void 0:String(n))||void 0)}function Hd(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?lm(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function $d(e){let t=0,n=!1,a=!1;return e.map(r=>{if(n)return null;if(r.total===!0){let l=Dd(r.value);return!a&&l!==null&&(t=l),{label:r.label,from:0,to:t,total:!0}}let o=Dd(r.value);if(o===null)return n=!0,null;let i={label:r.label,from:t,to:t+o,total:!1};return t+=o,a=!0,i})}var K5=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function uu(e){let t=typeof e=="string"?K5.exec(e.trim()):null;if(!t)return{};let n=Kk(t[1]),a=Kk(t[2]);return a&&n?{x:a,y:n}:{}}function Kk(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function Dl(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),a=Math.max(...e);t&&(n=Math.min(0,n));let r=(a-n||Math.abs(a)||1)*.08;return{min:t&&n>=0?0:n-r,max:a+r}}function oe(e){return`var(--hb-chart-${e%8+1})`}function Ud(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function sm(e,t){let n=e.filter(r=>r!==null),a=n.reduce((r,o)=>r+o,0);if(!(n.some(r=>r<0)||a<=0))return`${Ud(t/a)} of total`}function At(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function F5(e){return e.x.filter((t,n)=>e.series.every(a=>a.data[n]===null||a.data[n]===void 0)).map(String)}function jd(e,t){if(e.type==="scatter"){let i=su(e.series);return{left:Dl(i.map(l=>l.y),!1),right:null,x:Dl(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:Dl(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?zd([s.low,s.high,s.now]):[]));return{left:Dl(i.length?i:zd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>zd(i.data)),a=e.series.filter(i=>i.right).flatMap(i=>zd(i.data)),r=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=a.length?Dl(a,!1):null;return{left:Dl(n,r),right:o}}function um(e){let t=0,n=-1,a=-1;return e.forEach((r,o)=>{r!==null&&(t+=r,r>a&&(a=r,n=o))}),{total:t,tallest:n}}function zd(e){return e.filter(t=>t!==null)}var cu=1e5,Z5=12;function C(e,t,{full:n=!1}={}){let a=(t?.length??0)>1?So(e,t):null;if(a!==null)return a;if(t==="%")return Ak(e);let r=Math.abs(e),o=t==="\u20B9"||t==="INR",i=o?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",l=!n&&r>=cu,s=r>=1e3?0:2,u=l?Nk(r,o||Tk()?"en-IN":void 0):o?ou(r,s):Yt(r,{digits:s}),c=`${e<0?"-":""}${i}${u}`;return i||!t||t==="pts"||t.length>Z5?c:`${c} ${t}`}function du(e,t,n,{full:a=!1}={}){if(e===null||t===null){let r=e??t;return r===null?"\u2013":C(r,n,{full:a})}return`${C(e,n,{full:a})}\u2013${C(t,n,{full:a})}`}var t2={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function No(e){return Object.hasOwn(t2,e)}var Id=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function Q5(e){if(e.length>300)throw new Error("formula too long");let t=[];for(Id.lastIndex=0;Id.lastIndex<e.length;){let n=Id.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let a=Id.exec(e);if(!a)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(a[1]??a[2]??a[3])}return t}function lr(e){let t=Q5(e),n=0,a=0,r=()=>t[n],o=f=>{let x=t[n];if(f!==void 0&&x!==f)throw new Error(`expected ${f}`);return n+=1,x},i=()=>{if(a+=1,a>30)throw new Error("formula nests too deep")};function l(){let f=s();return["<","<=",">",">=","==","!="].includes(r())?{kind:"binary",op:o(),left:f,right:s()}:f}function s(){let f=u();for(;r()==="+"||r()==="-";)f={kind:"binary",op:o(),left:f,right:u()};return f}function u(){let f=c();for(;r()==="*"||r()==="/";)f={kind:"binary",op:o(),left:f,right:c()};return f}function c(){i();let f;return r()==="-"?(o(),f={kind:"negate",arg:c()}):r()==="+"?(o(),f=c()):f=p(),a-=1,f}function p(){let f=d();return r()==="^"?(o(),{kind:"binary",op:"^",left:f,right:c()}):f}function d(){let f=o();if(f===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(f))return{kind:"number",value:Number(f)};if(f==="("){let g=l();return o(")"),g}if(!/^[A-Za-z_]/.test(f))throw new Error(`unexpected "${f}"`);if(r()!=="(")return{kind:"name",name:f};if(!No(f))throw new Error(`unknown helper ${f}()`);o("(");let x=[l()];for(;r()===",";)o(),x.push(l());o(")");let[v,m]=t2[f];if(x.length<v||x.length>m)throw new Error(`${f}() takes ${v===m?v:`${v}-${m}`} values`);return{kind:"call",fn:f,args:x}}let h=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return h}function ir(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&ir(e.arg,t),e.kind==="binary"&&(ir(e.left,t),ir(e.right,t)),e.kind==="call"&&e.args.forEach(n=>ir(n,t)),[...t]}function Yd(e){return{left:e}}function n2(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function fi(e,t,n){try{let a=typeof e=="string"?lr(e):e,r=a2(a,t,n);return Number.isFinite(r)?r:null}catch{return null}}function a2(e,t,n){n2(n);let a=r=>a2(r,t,n);switch(e.kind){case"number":return e.value;case"name":{let r=t.get(e.name);if(r===void 0)throw new Error(`unknown name ${e.name}`);return r}case"negate":return-a(e.arg);case"binary":return W5(e.op,a(e.left),a(e.right));case"call":return e.fn==="if"?a(e.args[0])!==0?a(e.args[1]):a(e.args[2]):P5(e.fn,e.args.map(a),n)}}function W5(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?r2(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function r2(e,t){if(t===0)throw new Error("division by zero");return e/t}function P5(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return J5(t[0],t[1]??0);case"pct":return r2(t[0],t[1])*100;case"emi":return Gd(t[0],t[1],t[2]);case"sip":return Jk(t[0],t[1],t[2]);case"prepay_years":return e2(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return e2(t[0],t[1],t[2],t[3],n).interest;case"balance":return o2(t[0],t[1],t[2],t[3]);case"principal_paid":return i2(t[0],t[1],t[2],t[3]);case"interest_paid":return eE(t[0],t[1],t[2],t[3]);case"sip_value":return Jk(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function J5(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var Pk=100;function cm(e){if(!(e<=Pk))throw new Error(`a loan term is at most ${Pk} years`);return e*12}function Gd(e,t,n){let a=cm(n);if(a<=0)throw new Error("emi needs a term");let r=t/12/100;if(r===0)return e/a;let o=(1+r)**a;return e*r*o/(o-1)}function Jk(e,t,n){let a=n*12,r=t/12/100;return r===0?e*a:e*((1+r)**a-1)/r*(1+r)}function o2(e,t,n,a){let r=cm(n);if(r<=0)throw new Error("balance needs a term");let o=a*12;if(o<=0)return e;if(o>=r)return 0;let i=t/12/100;if(i===0)return e*(1-o/r);let l=(1+i)**o;return Math.max(0,e*l-Gd(e,t,n)*(l-1)/i)}function i2(e,t,n,a){return e-o2(e,t,n,a)}function eE(e,t,n,a){let r=Math.min(Math.max(a*12,0),n*12);return Gd(e,t,n)*r-i2(e,t,n,a)}function e2(e,t,n,a,r){if(a<0)throw new Error("the yearly extra can't be negative");let o=Gd(e,t,n),i=t/12/100,l=Math.ceil(cm(n)),s=e,u=0,c=0;for(;s>.005&&c<l;){n2(r),c+=1;let p=s*i;u+=p,s=Math.max(0,s+p-o),c%12===0&&(s=Math.max(0,s-a))}return{months:c,interest:u}}var dm=200,tE=3,hm=1e6,nE=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function l2(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let a=e.x&&typeof e.x=="object"?e.x:{},r=D(a.name,24),o=!r||!nE.test(r)?'x needs a name like "y"':t.includes(r)?`x name "${r}" is an input's id`:No(r)?`x name "${r}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=pm(a.from)??0,l=pm(a.to),s=pm(a.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let u=[];if((te([e.series])??[]).forEach((p,d)=>{let h=n.at("series").at(d),f=M([p?.name,p?.label],40),x=M([p?.formula,p?.expr],300);if(!f||!x)return h.drop("series needs a name and a formula");rE(x,[...t,r],h),u.push({name:f,formula:x})}),!u.length)return n.drop("chart has no usable series")??void 0;let c=lu(e.kind);return _({kind:c==="area"||c==="bar"?c:"line",title:M([e.title],80),unit:M([e.unit],12),x:_({name:r,from:i,to:l,step:s,label:aE(M([a.label],40),r)}),series:U(u,tE,n,"series")})}function aE(e,t){if(!e)return;let n=`{${t}}`,a=e.match(/\{[^{}]*\}/g)??[];return(a.length===1?e.replace(a[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function pm(e){return L(e)??D(e,300)??null}function rE(e,t,n){try{let a=ir(lr(e)).filter(r=>!t.includes(r));a.length&&n.drop(`formula uses ${a.join(", ")}, which no input has; leaves gaps`)}catch(a){n.drop(`formula can't be read (${a.message}); leaves gaps`)}}function s2(e,t){let n=Yd(hm),a=d=>typeof d=="number"?d:fi(d,t,n),r=a(e.x.from),o=a(e.x.to),i=a(e.x.step);if(r===null||o===null||i===null)return null;let l=oE(r,o,i);if(!l.length)return null;let s=e.series.map(d=>iE(d.formula)),u=e.series.map((d,h)=>{let f=l.map(x=>{let v=s[h];return v?fi(v,new Map(t).set(e.x.name,x),n):null});return{name:d.name,data:f,right:!1}});if(u.every(d=>d.data.every(h=>h===null)))return null;let c=d=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(d)):String(d),p=e.kind==="area"&&u.length>1?"line":e.kind;return _({type:p,title:e.title,x:l.map(c),series:u,unit:e.unit,figure:!1})}function oE(e,t,n){if(!(n>0)||t<e)return[];let a=i=>Math.floor((t-e)/i+1e-9)+1,r=n;if(a(r)>dm&&(r=n*Math.ceil(a(r)/dm)),!Number.isFinite(a(r)))return[];let o=Math.min(a(r),dm);return Array.from({length:o},(i,l)=>Math.round((e+l*r)*1e9)/1e9)}function iE(e){try{return lr(e)}catch{return null}}var tn=S(j(),1);var Xd=S(j(),1),Ct=(0,Xd.createContext)(!1),Ao=(0,Xd.createContext)(null),sr=(0,Xd.createContext)({remoteImages:!0,openOutside:!0});function Pt(e,t=11){return e.length*t*.6}function qd(e,t,n){if(e<=1||t<=0)return[0];let a=Math.max(1,Math.ceil(n/t)),r=[];for(let o=0;o<e;o+=a)r.push(o);return r}var lE=96,sE=14,uE=56;function fm(e,t,n){let a=Math.min(e/Math.max(t,1),lE),r=Math.min(Math.max(a*.6/n,sE),uE),o=Math.min(r,a*.9/n);return{slot:a,bar:o,start:(e-a*t)/2}}function pu(e,t,n,a,r=4){let o=u=>+u.toFixed(1),i=Math.min(r,t/2,Math.abs(n-a)),l=a<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(a+l*i)}Q${o(e)},${o(a)} ${o(e+i)},${o(a)}H${o(s-i)}Q${o(s)},${o(a)} ${o(s)},${o(a+l*i)}V${o(n)}Z`}var cE=12;function Co(e){let t=[],n=null;return e.forEach((a,r)=>{if(a===null){n=null;return}n||(n={from:r,pts:[]},t.push(n)),n.pts.push(a)}),t}function bi(e,t=!1){if(t)return dE(e);if(e.length>cE)return pE(e);let n=a=>+a.toFixed(1);return e.map(([a,r],o)=>`${o?"L":"M"}${n(a)},${n(r)}`).join("")}function dE(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=1;a<e.length;a++)n+=`L${t(e[a][0])},${t(e[a-1][1])}L${t(e[a][0])},${t(e[a][1])}`;return n}function pE(e){if(!e.length)return"";let t=a=>+a.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let a=0;a<e.length-1;a++){let r=e[a-1]??e[a],o=e[a],i=e[a+1],l=e[a+2]??i;n+=` C${t(o[0]+(i[0]-r[0])/6)},${t(o[1]+(i[1]-r[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function Vd(e,t=14,n=1/0){let a=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),r=a.map(i=>e[i]);for(let i=1;i<r.length;i++)r[i]=Math.max(r[i],r[i-1]+t);if(r.length&&r[r.length-1]>n){r[r.length-1]=n;for(let i=r.length-2;i>=0;i--)r[i]=Math.min(r[i],r[i+1]-t)}let o=new Array(e.length);return a.forEach((i,l)=>o[i]=r[l]),o}function Kn(e,t,n=3){t-e<=1e-12*Math.max(Math.abs(e),Math.abs(t))&&([e,t]=[e-1,t+1]);let a=(t-e)/n,r=10**Math.floor(Math.log10(a)),o=r*([1,2,2.5,5].find(l=>a/r<=l)??10),i=[];for(let l=Math.floor(e/o);l<=Math.ceil(t/o);l++)i.push(+(l*o).toFixed(10));return i}var d2=210,hE=220,bm=10,p2=26,h2=16,Kd=8,fE=16,bE=14,mE=12,gE=80,u2=16,Fe=8;function mm(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function mi(e){let t=e.find(a=>a!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function Fd(e,t,n){if(!mm(e))return oe(t);let a=mi(e.series[0].data).first??n;return n>=a?"var(--hb-good)":"var(--hb-warn)"}var hu=(e,t)=>t.unit??e.unit;function f2(e,t,n){let a=e.x.length,r=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=hi(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?fE:0,s=i&&e.yLabel?bE:0,u=(e.height??(r?d2:hE))+l+s,c=u-p2-l,p=e.type==="line"?TE(e):[],d=xE(e),h=d.length?Fe+Math.max(...d.map(F=>Pt(C(F,e.unit)))):0,f=(r?4:Kd)+h,x=p.length?Math.min(110,14+Math.max(...p.map(F=>Pt(F.text,11.5)))):0,v=t-(x||(r?4:Kd)),m=v-f,g=e.type==="bar"?e.series.length:1,b=fm(m,a,g),y=F=>r?f+b.start+b.slot*(F+.5):f+(a===1?m/2:m*F/(a-1)),w=r?b.slot:a>1?m/(a-1):0,k=(e.type==="bar"||e.type==="histogram")&&a*g<=mE&&e.series.every(F=>F.data.every(Ft=>Ft===null||Pt(C(Ft,hu(e,F)),11.5)<=b.slot/g)),T=bm+(k?h2:0)+s,B=({min:F,max:Ft})=>Ua=>T+(c-T)*(1-(Ua-F)/(Ft-F||1)),O=B(d.length?{min:d[0],max:d[d.length-1]}:n.left),E=n.right?B(n.right):O,H=F=>F.right?E:O,$=Math.max(...e.x.map(F=>Pt(String(F)))),A=r?$+8:Math.max(gE,$+12),Y=qd(a,w,A),xe=p.map(F=>O(F.value)),je=Vd(xe,14,c),I=p.map((F,Ft)=>({series:F.series,at:F.at,text:F.text,dotY:xe[Ft],y:je[Ft],dot:Fd(e,F.series,F.value),ink:e.series.length===1?"var(--hb-ink)":oe(F.series)}));return{W:t,H:u,left:f,right:v,top:T,base:c,slotted:r,slot:b.slot,bar:b.bar,xAt:y,yAt:O,yOf:H,xLabels:Y,valueLabels:k,ends:I,ticks:d}}function xE(e){if(e.type==="line"&&e.series.length<2)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(a=>a?[a.low,a.high,a.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(a=>a!==null));return t.length?Kn(Math.min(...t),Math.max(...t)):[]}var yE=6,vE=14,wE=9,kE=6;function b2(e,t,n,a,r){let o=SE(e,t,n),i=a-Math.min(a,...o),l=Math.max(a,...o)-a,s=a-yE,u=a+vE;return i>l?u<=r+kE?u:s:s-wE>=0?s:u}function SE(e,t,n){let a=[];return e.forEach(([r,o],i)=>{r>=t&&r<=n&&a.push(o);let l=e[i+1];if(l)for(let s of[t,n])r<s&&l[0]>s&&a.push(o+(l[1]-o)*(s-r)/(l[0]-r))}),a}function TE(e){let t=e.series.length===1;return e.series.flatMap((n,a)=>{let r=mi(n.data).last;if(r<0)return[];let o=n.data[r],i=At(e.series,a),l=t?C(o,hu(e,n)):i.length>u2?`${i.slice(0,u2-1)}\u2026`:i;return[{series:a,at:r,value:o,text:l}]})}function gm(e,t,n){if(e.type==="histogram")return ME(e,t,n);if(e.type==="range")return RE(e,t,n);let a=[],r=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(a.push({colour:Fd(e,l,s),name:At(e.series,l),value:C(s,hu(e,i),{full:!0})}),o+=Math.max(s,0),r=Math.min(r,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:r,title:String(e.x[t]),rows:a,note:a.length?NE(e,t):"no data"}}function NE(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,a=n[t]??null,r=n.findIndex(i=>i!==null),o=n[r];if(!(a===null||t<=r||o===0))return`${Cd((a-o)/Math.abs(o)*100)} since start`}var AE=230,CE=30;function c2(e){return Kn(e.min,e.max)}function m2(e,t,n){let a=c2(n.x??{min:0,max:1}),r=c2(n.left),o=AE,i=o-CE,l=bm+6,s=r.length?Fe+Math.max(...r.map(g=>Pt(C(g,e.unit)))):0,u=Kd+s,c=t-Kd,p=a[0]??0,d=a[a.length-1]??1,h=r[0]??0,f=r[r.length-1]??1,x=g=>u+(c-u)*(g-p)/(d-p||1),v=g=>i-(i-l)*(g-h)/(f-h||1),m=su(e.series).map(g=>({...g,cx:x(g.x),cy:v(g.y)}));return{W:t,H:o,left:u,right:c,top:l,base:i,xAt:x,yAt:v,xTicks:a,yTicks:r,dots:m}}function xm(e,t,n){let a=n.dots[t],r=uu(e.title),o=e.series[a.series].unit??e.unit;return{x:a.cx,y:a.cy,title:a.point.label??At(e.series,a.series),rows:[{colour:oe(a.series),name:`${r.x??"x"} ${C(a.x)}`,value:`${r.y??"y"} ${C(a.y,o,{full:!0})}`}]}}var EE=8;function g2(e,t){let n=$d(e.series[0]?.points??[]),a=n.length,r=n.flatMap(b=>b===null?[]:[b.from,b.to]),o=r.length?Kn(Math.min(0,...r),Math.max(0,...r)):[0],i=d2,l=i-p2,u=4+(Fe+Math.max(...o.map(b=>Pt(C(b,e.unit))))),c=t-4,p=fm(c-u,a,1),d=b=>u+p.start+p.slot*(b+.5),h=n.filter(b=>b!==null),f=h.map(b=>Zd(b,e.unit)),x=h.length<=EE&&f.every(b=>Pt(b,11.5)<=p.slot-4),v=bm+(x?h2:0),m=b=>l-(l-v)*(b-o[0])/(o[o.length-1]-o[0]||1),g=e.x.map(b=>vo(String(b),Math.max(6,Math.floor((p.slot-6)/(11*.6)))));return{W:t,H:i,left:u,right:c,top:v,base:l,slot:p.slot,bar:p.bar,xAt:d,yAt:m,ticks:o,valueLabels:x,labels:g,bars:n}}function Zd(e,t){if(e.total)return C(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${C(n,t)}`}function ym(e,t,n){let a=n.bars[t],r=e.series[0]?.unit??e.unit,i=a.to-a.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(a.from,a.to)),title:String(e.x[t]),rows:[{colour:a.total?oe(0):i?"var(--hb-good)":"var(--hb-warn)",name:a.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:Zd(a,r)}],note:`balance ${C(a.to,r,{full:!0})}`}}function ME(e,t,n){let a=e.series[0],r=a.data[t]??null,o=r===null?[]:[{colour:oe(0),name:a.name??"Count",value:C(r,hu(e,a),{full:!0})}];return{x:n.xAt(t),y:r===null?n.base:n.yAt(r),title:String(e.x[t]),rows:o,note:r===null?"not counted":void 0}}function RE(e,t,n){let a=e.series[0],r=a.span?.[t]??{low:null,high:null,now:null},o=hu(e,a),l=r.low!==null&&r.high!==null?[{colour:oe(0),name:a.name??"Range",value:du(r.low,r.high,o,{full:!0})}]:[],s=[r.high,r.now].flatMap(u=>u===null?[]:[n.yAt(u)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:BE(r,o)}}function BE(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${C(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var Qd=S(j(),1),OE=560;function Jt(e){let[t,n]=(0,Qd.useState)(0);return(0,Qd.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t||OE}function zE(e,t,n,a=!1){let r=t==="ArrowRight"||a&&t==="ArrowDown",o=t==="ArrowLeft"||a&&t==="ArrowUp";if(t==="Escape")return null;if(r)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function ua(e,t,n,a=!1,r){return{tabIndex:0,onKeyDown:o=>{if(r&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),r();return}let i=zE(t,o.key,e,a);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var _r=S(j(),1);var jl=S(j(),1);var Rn=S(j(),1);var Wd=S(j(),1),v2=S(N(),1),x2=(0,Wd.createContext)({board:void 0,text:void 0});function Hl({board:e,text:t,children:n}){return(0,v2.jsx)(x2.Provider,{value:{board:e,text:t},children:n})}function y2(){return(0,Wd.useContext)(x2)}var _E=new Set(["link","button","calendar_add"]),DE=new Set(["link","calendar_add"]);function w2(e,t){let n=[],a=vm(e,t,n),r,o=a[0];t.remoteImages&&o?.type==="images"&&(r=o.images,a.shift());let i=a.length;for(;i>0&&_E.has(a[i-1].type);)i-=1;let l=a.slice(0,i),s=a.slice(i),u,c=l.findIndex(wm);if(c>=0){let[p]=l.splice(c,1);u=p.rows.map(([d,h])=>[d??"",h??""])}return{...r&&{collage:r},...n.length&&{captions:n},...u&&{facts:u,factsAt:c},body:l,actions:s}}function k2(e,t){let n=[];return{blocks:vm(e,t,n),captions:n}}function vm(e,t,n){let a=[],r=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&DE.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;a.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;a.push(s);continue}if(i.type==="list"&&i.items.some(l=>r&&l.image||o&&l.url)){a.push({...i,items:i.items.map(({image:l,url:s,...u})=>({...u,...l&&!r?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=vm(i.children,t,n);if(!l.length)continue;a.push(l.length===i.children.length&&l.every((s,u)=>s===i.children[u])?i:{...i,children:l});continue}a.push(i)}return a}function wm(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var Eo=S(j(),1);var S2=S(j(),1),$l=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let a={},r={...n,rows:[...n.rows]};return this.pending.set(a,{path:t,record:r}),a}finish(t,n,a){let r=this.pending.get(t);if(this.pending.delete(t),!r||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=r;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&a?.(o,i)}},gi=(0,S2.createContext)(null),T2=()=>()=>{};var xi=S(N(),1);function Pd({children:e}){let t=(0,Eo.useContext)(To)!==null;return(0,xi.jsx)(Ct.Provider,{value:!0,children:t?(0,xi.jsx)(LE,{children:e}):e})}function LE({children:e}){let t=(0,Eo.useContext)(gi),[n]=(0,Eo.useState)(()=>new Map),[a]=(0,Eo.useState)(()=>new $l(()=>t?.available()??!1));return(0,Eo.useLayoutEffect)(()=>(a.activate(),()=>{a.dispose(),n.clear()}),[a,n]),(0,xi.jsx)(zr.Provider,{value:null,children:(0,xi.jsx)(To.Provider,{value:n,children:(0,xi.jsx)(or.Provider,{value:"",children:(0,xi.jsx)(gi.Provider,{value:a,children:e})})})})}var N2=0,Ul=[];function Mo(){return Ul.push(++N2),N2}function Ro(e){let t=Ul.indexOf(e);t>=0&&Ul.splice(t,1)}function ur(e){return Ul.length>0&&Ul[Ul.length-1]===e}var dt=S(N(),1),ca={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},HE='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function A2({detail:e,onClose:t,info:n,ask:a}){let r=(0,Rn.useRef)(null),o=(0,Rn.useRef)(null),i=(0,Rn.useContext)(Ao),l=(0,Rn.useContext)(sr),s=(0,Rn.useMemo)(()=>n?k2(n,l):void 0,[n,l]),{fill:u,canFill:c}=(0,Rn.useContext)(ue),{chatActions:p}=(0,Rn.useContext)(J),d=(0,Rn.useRef)(0);return(0,Rn.useEffect)(()=>{let h=Mo();return d.current=h,()=>Ro(h)},[]),(0,Rn.useEffect)(()=>{r.current?.focus();let h=f=>{if(f.key==="Escape"){if(!ur(d.current))return;f.stopImmediatePropagation(),t()}else if(f.key==="Tab"){if(!ur(d.current))return;f.preventDefault(),f.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(HE)??[]],v=x.indexOf(document.activeElement),m=v<0?0:(v+(f.shiftKey?-1:1)+x.length)%x.length;x[m]?.focus()}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[t]),(0,dt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:h=>h.target===h.currentTarget&&t(),children:[(0,dt.jsx)("button",{ref:r,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,dt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,dt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,dt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,dt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((h,f)=>(0,dt.jsxs)("div",{className:"hb-detail-row",children:[(0,dt.jsx)("i",{style:{background:h.colour}}),(0,dt.jsx)("span",{className:"hb-detail-name",children:h.name}),(0,dt.jsx)("b",{className:"hb-detail-value",children:h.value})]},f)),e.note&&(0,dt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,dt.jsx)("div",{className:"hb-chart-detail-info",children:(0,dt.jsx)(Hl,{children:(0,dt.jsxs)(Pd,{children:[s.captions.length>0&&(0,dt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),a&&(!p||u!==Vb&&c!==!1)&&(0,dt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!p,title:p?void 0:"No chat here.",onClick:p?()=>{u(a),t()}:void 0,children:"Ask about this point"}),e.source&&(0,dt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var C2=S(N(),1),fu=(0,jl.createContext)(void 0),$E=(e,t,n=[],a=n.length)=>{let r=n.slice(0,10),o=Math.max(0,a-r.length),i=r.length?`${r.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${a?` (${a}): ${i}`:""}`};function UE(e){let t=n=>{for(let a of n){if(a.type==="table"){let r=a,o=r.rows??[],i=r.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(a.type==="list"){let o=(a.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(a.type)){let r=t(a.children??[]);if(r)return r}}};return t(e)??{names:[],total:0}}function da({detail:e,onClose:t}){let n=(0,jl.useContext)(fu),[a]=(0,jl.useState)(n),r=e.x,o=a&&r!==void 0&&Object.hasOwn(a,r)?a[r]:void 0,i=o?UE(o):{names:[],total:0},{names:l,total:s}=i,u=r!==void 0?$E(e.datum,e.chartTitle,l,s):void 0;return(0,C2.jsx)(A2,{detail:e,onClose:t,info:o,ask:u})}var mn=S(N(),1),km=12;function jE(e,t,n,a,r){let o=e+km;o+n>r-2&&(o=Math.max(2,e-km-n));let i=t-a-km;return i<-8&&(i=t+14),{left:o,top:i}}function pa({tip:e}){let t=(0,_r.useRef)(null),[n,a]=(0,_r.useState)(e);e&&e!==n&&a(e);let r=e??n,o=(0,_r.useContext)(fu),l=!(0,_r.useContext)(Ct)&&!!o&&r?.key!==void 0&&Object.hasOwn(o,r.key);return(0,_r.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let u=s.offsetParent,{left:c,top:p}=jE(e.x,e.y,s.offsetWidth,s.offsetHeight,u?.clientWidth??0);s.style.left=`${c}px`,s.style.top=`${p}px`},[e]),(0,mn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:r&&(0,mn.jsxs)(mn.Fragment,{children:[(0,mn.jsx)("div",{className:"hb-tip-title",children:r.title}),r.rows.map((s,u)=>(0,mn.jsxs)("div",{className:"hb-tip-row",children:[(0,mn.jsx)("i",{style:{background:s.colour}}),(0,mn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,mn.jsx)("b",{className:"hb-tip-value",children:s.value})]},u)),r.note&&(0,mn.jsx)("div",{className:"hb-tip-note",children:r.note}),l&&(0,mn.jsxs)("div",{className:"hb-tip-more",children:[(0,mn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,mn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var yi=S(N(),1);function vi({series:e,at:t,unit:n}){return(0,yi.jsx)("div",{className:"hb-legend",children:e.map((a,r)=>{let o=t===void 0?null:a.data[t]??null;return(0,yi.jsxs)("span",{className:"hb-legend-item",children:[(0,yi.jsx)("i",{className:"hb-legend-dot",style:{background:oe(r)}}),At(e,r),o!==null&&(0,yi.jsx)("span",{className:"hb-legend-value",children:C(o,a.unit??n)}),a.right&&(0,yi.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},r)})})}var Me=S(N(),1);function E2({spec:e,layout:t,gid:n,hover:a}){let{xAt:r,yAt:o,left:i,right:l,top:s,base:u}=t,c=e.series.length===1,p=mm(e)?mi(e.series[0].data).first:null,d=o(0),h=!c&&d>s&&d<u;return(0,Me.jsxs)("g",{children:[t.ticks.length?(0,Me.jsx)(Sm,{spec:e,layout:t}):(0,Me.jsx)("line",{x1:i,x2:l,y1:u,y2:u,className:"hb-chart-rule"}),h&&(0,Me.jsx)("line",{x1:i,x2:l,y1:d,y2:d,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),p!==null&&(0,Me.jsx)(GE,{spec:e,layout:t,gid:n,start:p}),e.series.map((f,x)=>{let v=Co(YE(f.data,t));if(!v.length)return null;let m=p!==null?`url(#change-${n})`:oe(x),g=mi(f.data).last;return(0,Me.jsxs)("g",{children:[v.filter(b=>b.pts.length>1).map((b,y)=>(0,Me.jsx)("path",{d:bi(b.pts,e.stepped),fill:"none",stroke:m,strokeWidth:c?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},y)),v.filter(b=>b.pts.length===1&&b.from!==g).map((b,y)=>(0,Me.jsx)("circle",{cx:b.pts[0][0],cy:b.pts[0][1],r:"2.5",fill:m,className:"hb-chart-dot"},y))]},x)}),t.ends.map(f=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("circle",{cx:r(f.at),cy:f.dotY,r:"3.5",fill:f.dot,className:"hb-chart-dot"}),(0,Me.jsx)("text",{x:r(f.at)+8,y:f.y+4,className:"hb-chart-end",style:{fill:f.ink},children:f.text})]},f.series)),a!==null&&(0,Me.jsxs)("g",{children:[(0,Me.jsx)(Tm,{layout:t,at:a}),e.series.map((f,x)=>{let v=f.data[a]??null;return v===null?null:(0,Me.jsx)("circle",{cx:r(a),cy:o(v),r:"4",fill:Fd(e,x,v),className:"hb-chart-dot"},x)})]})]})}function Sm({spec:e,layout:t}){let{left:n,right:a,yAt:r}=t;return(0,Me.jsx)("g",{children:t.ticks.map(o=>(0,Me.jsxs)("g",{children:[(0,Me.jsx)("line",{x1:n,x2:a,y1:r(o),y2:r(o),className:"hb-chart-rule"}),(0,Me.jsx)("text",{x:n-Fe,y:r(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o))})}function IE(e,{xAt:t,yAt:n}){return e.flatMap((a,r)=>a===null?[]:[[t(r),n(a)]])}function YE(e,{xAt:t,yAt:n}){return e.map((a,r)=>a===null?null:[t(r),n(a)])}function GE({spec:e,layout:t,gid:n,start:a}){let{left:r,right:o,top:i,base:l,yAt:s}=t,u=s(a),c=Math.min(1,Math.max(0,(u-i)/(l-i||1))),p=`Start ${C(a,e.series[0].unit??e.unit)}`,d=b2(IE(e.series[0].data,t),r,r+2+Pt(p),u,l);return(0,Me.jsxs)("g",{children:[(0,Me.jsx)("defs",{children:(0,Me.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-good)"}}),(0,Me.jsx)("stop",{offset:c,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Me.jsx)("line",{x1:r,x2:o,y1:u,y2:u,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Me.jsx)("text",{x:r+2,y:d,className:"hb-chart-axis hb-chart-halo",children:p})]})}function Tm({layout:e,at:t}){let n=e.xAt(t);return(0,Me.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var me=S(N(),1),XE=2,wi=(e,t)=>e===null||e===t?1:.55;function M2({x:e,width:t,zero:n}){let a=Math.min(4,t);return(0,me.jsx)("rect",{x:e+(t-a)/2,y:n-4,width:a,height:8,rx:"1",className:"hb-chart-gap"})}function Jd({layout:e}){let t=e.yAt(0);return(0,me.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function R2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=e.series.length,l=r(0);return(0,me.jsxs)("g",{children:[e.series.map((s,u)=>s.data.map((c,p)=>{let d=a(p)-o*i/2+u*o,h=i>1?o-XE:o;if(c===null)return(0,me.jsx)("g",{opacity:wi(n,p),children:(0,me.jsx)(M2,{x:d,width:h,zero:l})},`${u}-${p}`);let f=r(c);return(0,me.jsxs)("g",{opacity:wi(n,p),children:[(0,me.jsx)("path",{d:pu(d,h,l,f),fill:oe(u),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:d+h/2,y:c<0?f+14:f-6,textAnchor:"middle",className:"hb-chart-value",children:C(c,s.unit??e.unit)})]},`${u}-${p}`)})),(0,me.jsx)(Jd,{layout:t})]})}function B2({bands:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t;return(0,me.jsxs)("g",{children:[e.map((i,l)=>i.map((s,u)=>s===null||s.from===s.to?null:(0,me.jsx)("rect",{x:a(u)-o/2,y:Math.min(r(s.from),r(s.to)),width:o,height:Math.max(Math.abs(r(s.from)-r(s.to))-2,1),rx:"3",fill:oe(l),opacity:wi(n,u)},`${l}-${u}`))),(0,me.jsx)(Jd,{layout:t})]})}function O2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o}=t,i=r(0);return(0,me.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,me.jsx)("g",{opacity:wi(n,s),children:(0,me.jsx)(M2,{x:a(s)-o/2,width:o,zero:i})},s):(0,me.jsx)("path",{d:pu(a(s)-o/2,o,i,r(l)),fill:oe(0),opacity:wi(n,s),className:"hb-chart-bar"},s)),(0,me.jsx)(Jd,{layout:t}),e.series.slice(1).map((l,s)=>{let u=t.yOf(l),c=l.data.map((h,f)=>h===null?null:[a(f),u(h)]),p=Co(c);if(!p.length)return null;let d=oe(s+1);return(0,me.jsxs)("g",{children:[p.filter(h=>h.pts.length>1).map((h,f)=>(0,me.jsx)("path",{d:bi(h.pts,e.stepped),fill:"none",stroke:d,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},f)),p.flatMap(h=>h.pts).map(([h,f],x)=>(0,me.jsx)("circle",{cx:h,cy:f,r:"3.5",fill:d,className:"hb-chart-dot"},x))]},s)})]})}function z2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,slot:o}=t,i=r(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,me.jsxs)("g",{children:[e.series[0].data.map((u,c)=>u===null?null:(0,me.jsxs)("g",{opacity:wi(n,c),children:[u!==0&&(0,me.jsx)("rect",{x:a(c)-l/2,y:Math.min(r(u),i),width:l,height:Math.max(Math.abs(i-r(u)),1),rx:"2",fill:oe(0),className:"hb-chart-bar"}),t.valueLabels&&(0,me.jsx)("text",{x:a(c),y:r(u)-6,textAnchor:"middle",className:"hb-chart-value",children:C(u,s)})]},c)),(0,me.jsx)(Jd,{layout:t})]})}function _2({spec:e,layout:t,hover:n}){let{xAt:a,yAt:r,bar:o,left:i,right:l,base:s}=t;return(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((u,c)=>{if(!u||u.low===null&&u.high===null&&u.now===null)return null;let p=a(c),d=u.low,h=u.high;return(0,me.jsxs)("g",{opacity:wi(n,c),children:[d!==null&&h!==null&&(0,me.jsx)("rect",{x:p-o/2,y:r(h),width:o,height:Math.max(r(d)-r(h),1),rx:"3",fill:oe(0),className:"hb-chart-band"}),u.now!==null&&(0,me.jsx)("circle",{cx:p,cy:r(u.now),r:"4",fill:oe(0),className:"hb-chart-dot"})]},c)})]})}var Dr=S(N(),1);function D2({bands:e,layout:t}){return(0,Dr.jsxs)("g",{children:[(0,Dr.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,a)=>(0,Dr.jsx)(qE,{bands:n,layout:t,colour:oe(a)},a))]})}function qE({bands:e,layout:t,colour:n}){let a=e.map((r,o)=>r===null?null:[t.xAt(o),t.yAt(r.to)]);return(0,Dr.jsx)("g",{children:Co(a).filter(r=>r.pts.length>1).map((r,o)=>{let i=r.pts.map((u,c)=>t.yAt(e[r.from+c].from)),l=bi(r.pts.map(([u],c)=>[u,i[c]]).reverse()).replace(/^M/,"L"),s=bi(r.pts);return(0,Dr.jsxs)("g",{children:[(0,Dr.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,Dr.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var ha=S(j(),1);function L2(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),a=Math.max(0,...t),r=a-n||1;return{lo:n,hi:a,span:r,zeroAt:-n/r*100}}function H2(e,t,n){let a=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-a:n,width:a}}var Ze=S(N(),1);function $2({spec:e}){let[t,n]=(0,ha.useState)(null),[a,r]=(0,ha.useState)(null),[o,i]=(0,ha.useState)(null),l=(0,ha.useContext)(Ct),s=(0,ha.useRef)(null),u=(0,ha.useRef)(null),c=(0,ha.useRef)([]),{lo:p,span:d,zeroAt:h}=L2(e),f=e.series.length===1,x=p<0,v=(E,H)=>!f||!x?oe(E):H>=0?"var(--hb-good)":"var(--hb-warn)",m=E=>e.series[E].unit??e.unit,g=E=>H2(E,d,h);function b(E){let H=[];return e.series.forEach(($,A)=>{let Y=$.data[E]??null;Y!==null&&H.push({colour:v(A,Y),name:At(e.series,A),value:C(Y,m(A),{full:!0})})}),H}function y(E){r(E);let H=E===null?null:c.current[E];if(E===null||!H||!s.current)return n(null);let $=h;e.series.forEach(xe=>{let je=xe.data[E]??null;if(je===null)return;let{left:I,width:F}=g(je);$=Math.max($,I+F)});let A=H.getBoundingClientRect(),Y=s.current.getBoundingClientRect();n({x:A.left-Y.left+A.width*$/100,y:A.top-Y.top,title:String(e.x[E]),rows:b(E),key:String(e.x[E])})}function w(E){y(E),!l&&i({at:E,detail:{datum:String(e.x[E]),x:String(e.x[E]),chartTitle:e.title,kind:ca.hbar,rows:b(E),source:e.source}})}let k=()=>{i(null),u.current?.focus()},T=E=>{(E!==null||!o)&&y(E)},B=E=>a===null||a===E?1:.55,O=E=>({onPointerEnter:()=>T(E),onPointerDown:()=>T(E),onClick:()=>w(E)});return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ze.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Ze.jsx)(vi,{series:e.series}),(0,Ze.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,Ze.jsx)("div",{ref:u,className:`hb-hbar-grid${f?"":" hb-hbar-many"}`,role:"img","aria-label":Ll(e),style:e.height?{minHeight:e.height}:void 0,...ua(e.x.length,a,T,!0,()=>a!==null&&w(a)),onPointerLeave:()=>T(null),children:e.x.map((E,H)=>(0,Ze.jsxs)(ha.Fragment,{children:[(0,Ze.jsx)("div",{className:"hb-hbar-label",...O(H),children:E}),(0,Ze.jsx)("div",{className:"hb-hbar-tracks",ref:$=>{c.current[H]=$},...O(H),children:e.series.map(($,A)=>{let Y=$.data[H]??null,xe=Y===null?null:g(Y);return(0,Ze.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,Ze.jsx)("div",{className:"hb-hbar-zero",style:{left:`${h}%`}}),Y!==null&&xe&&(0,Ze.jsx)("div",{className:"hb-hbar-bar",style:{left:`${xe.left}%`,width:`${xe.width}%`,background:v(A,Y),opacity:B(H)}})]},A)})}),(0,Ze.jsx)("div",{className:"hb-hbar-values",...O(H),children:e.series.map(($,A)=>{let Y=$.data[H]??null,xe=f&&x&&Y!==null?Y>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,Ze.jsx)("span",{className:`hb-hbar-value${xe}`,children:Y===null?"\u2013":C(Y,m(A))},A)})})]},H))}),(0,Ze.jsx)(pa,{tip:t})]}),e.xLabel&&(0,Ze.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,Ze.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Ze.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Ze.jsx)(da,{detail:o.detail,onClose:k})]})}var en=(e,t,n)=>Math.min(n,Math.max(t,e)),mu=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),Bo=e=>e.series[0]?.unit??e.unit;function gu(e,t,n=11){if(Pt(e,n)<=t)return e;let a=Math.max(1,Math.floor(t/(n*.6))-1);return a>=e.length?e:`${e.slice(0,a).trimEnd()}\u2026`}function VE(e,t){let n=C(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var cr=(e,t=11)=>e.reduce((n,a)=>Math.max(n,Pt(a,t)),0);function KE(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function U2(e,t){let n=e.series[0]?.data[0]??null,a=typeof n=="number"&&isFinite(n)?n:null,r=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>r?e.max:Math.max(r+1,a??0,o??0),l=m=>en((m-r)/(i-r||1),0,1),s=en(Math.round(Math.min(t/2,150)*.2),12,26),u=Math.max(40,Math.min(t/2-s/2-4,150)),c=t/2,p=Math.round(u+s/2+6),d=(m,g=u)=>{let b=Math.PI*(1-m);return[c+g*Math.cos(b),p-g*Math.sin(b)]},h=(m,g)=>{let[b,y]=d(m),[w,k]=d(g);return`M ${b.toFixed(2)} ${y.toFixed(2)} A ${u} ${u} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},f=(e.bands??[]).map(l),x=f.map((m,g)=>({from:g===0?0:f[g-1],to:m,tone:KE(g,f.length)})).filter(m=>m.to>m.from),v=p+s/2+16;return{W:t,H:v+6,cx:c,cy:p,R:u,sw:s,min:r,max:i,value:a,target:o,t:l,pt:d,arc:h,bands:x,bigSize:Math.round(en(u*.34,20,36)),minLabel:{x:d(0)[0]-s/2,y:v,text:C(r,e.unit),anchor:"start"},maxLabel:{x:d(1)[0]+s/2,y:v,text:C(i,e.unit),anchor:"end"}}}function j2(e,t){let n=e.x.map(String),a=Math.max(n.length,1),r=e.series.slice(0,3),o=en(Math.round(e.height??t*.72),280,440),i=Math.min(120,cr(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,u=o/2,c=(x,v)=>{let m=Math.PI*2*x/a-Math.PI/2;return[s+Math.cos(m)*v,u+Math.sin(m)*v]},p=Math.max(1,...r.flatMap(x=>mu(x.data))),d=Kn(0,p,4).at(-1),h=n.map((x,v)=>{let[m,g]=c(v,l),b=Math.PI*2*v/a-Math.PI/2,y=Math.cos(b),w=Math.sin(b),k=Math.abs(y)<.25?"middle":y>0?"start":"end",[T,B]=c(v,l+10);return{i:v,label:x,x:m,y:g,lx:T,ly:w<-.5?B-4:w>.5?B+12:B+4,anchor:k}}),f=r.map(x=>({points:n.map((v,m)=>{let g=x.data[m];return c(m,l*en(typeof g=="number"?g/d:0,0,1))})}));return{W:t,H:o,cx:s,cy:u,R:l,n:a,top:u-l,niceMax:d,axes:h,polys:f,at:c,rings:[.25,.5,.75,1].map(x=>({f:x,label:C(d*x,Bo(e))}))}}function I2(e,t){let n=e.series[0]?.data??[],a=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),r=a.reduce((w,k)=>w+k.v,0),o=Kn(0,a[0]?.v??1,4),i=o[o.length-1],l=Bo(e),s=Math.round(cr(o.map(w=>C(w,l))))+Fe+6,u=t-44,c=22,p=en(Math.round(e.height??280),200,480),d=p-36,h=Math.max(a.length,1),f=(u-s)/h,x=w=>d-w/i*(d-c),v=w=>d-w*(d-c),m=cr(a.map(w=>w.label)),g=f>=Math.min(m,96)?1:Math.ceil(56/f),b=0,y=a.map((w,k)=>{b+=w.v;let T=r>0?b/r:0;return{src:w.src,label:w.label,text:gu(w.label,Math.max(f-2,36)),shown:k%g===0,v:w.v,cum:T,share:r>0?w.v/r:0,x:s+f*(k+.5),w:en(f*.62,8,64),barTop:x(w.v),cumY:v(T),valueLabel:C(w.v,l)}});return{W:t,H:p,left:s,right:u,top:c,base:d,slot:f,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:v,items:y}}function Y2(e,t){let n=e.series[0]?.data??[],a=mu(n),r=a.length?a.reduce((E,H)=>E+H,0)/a.length:0,o=a.slice(1).map((E,H)=>Math.abs(E-a[H])),i=o.length?2.66*o.reduce((E,H)=>E+H,0)/o.length:0,l=r+i,s=r-i,u=Bo(e),c=Kn(Math.min(s,...a),Math.max(l,...a),4),p=c[0],d=c[c.length-1],h=[`UCL ${C(l,u)}`,`mean ${C(r,u)}`,`LCL ${C(s,u)}`],f=Math.round(cr(c.map(E=>C(E,u))))+Fe+6,x=t-Math.round(cr(h))-14,v=14,m=en(Math.round(e.height??260),180,480),g=m-32,b=e.x.length,y=E=>g-(E-p)/(d-p||1)*(g-v),w=E=>b<=1?(f+x)/2:f+E/(b-1)*(x-f),k=n.flatMap((E,H)=>typeof E=="number"&&isFinite(E)?[{i:H,v:E,x:w(H),y:y(E),out:i>0&&E>l?"above":i>0&&E<s?"below":null}]:[]),[T,B,O]=Vd([y(l),y(r),y(s)],13);return{W:t,H:m,left:f,right:x,top:v,base:g,mean:r,ucl:l,lcl:s,meanY:y(r),uclY:y(l),lclY:y(s),limitLabels:[{text:h[0],y:T},{text:h[1],y:B},{text:h[2],y:O}],ticks:c,yAt:y,xAt:w,points:k,outside:k.filter(E=>E.out).length,xLabels:qd(b,b>1?(x-f)/(b-1):0,56)}}function G2(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.x.length>0&&e.x.every(im),o=e.x.map((A,Y)=>({i:Y,x:r?Number(A):Y,y:n[Y],s:a[Y]})).filter(A=>typeof A.y=="number"&&isFinite(A.y)),i=Bo(e),l=Kn(Math.min(...o.map(A=>A.y),0),Math.max(...o.map(A=>A.y),1),4),s=Math.round(cr(l.map(A=>C(A,i))))+Fe+8,u=t-10,c=20,p=en(Math.round(e.height??t*.55),260,440),d=p-34,h=en(t*.05,14,28),f=5,x=Math.max(1,...o.map(A=>typeof A.s=="number"?A.s:0)),v=Math.min(...o.map(A=>A.x)),m=Math.max(...o.map(A=>A.x)),g=Math.min(...o.map(A=>A.y)),b=Math.max(...o.map(A=>A.y)),y=A=>m===v?(s+u)/2:s+h+(A-v)/(m-v)*(u-s-2*h),w=A=>b===g?(c+d)/2:d-h-(A-g)/(b-g)*(d-c-2*h),k=A=>typeof A=="number"&&A>0?f+Math.sqrt(A/x)*(h-f):6,T=new Set(o.slice().sort((A,Y)=>(Y.s??0)-(A.s??0)).slice(0,8).map(A=>A.i)),B=lm(e),O=o.map(A=>{let Y=B[A.i];return{i:A.i,x:A.x,y:A.y,size:typeof A.s=="number"?A.s:null,cx:y(A.x),cy:w(A.y),r:k(A.s??null),name:Y,showName:!!Y&&(o.length<=12||T.has(A.i))}}),E=(A,Y,xe)=>{let je=A.filter(I=>I>=Y&&I<=xe);return je.length>=2?je:[Y,xe]},H=r?E(Kn(v,m,4),v,m).map(A=>({text:C(A),x:y(A)})):O.filter((A,Y,xe)=>Y%Math.max(1,Math.ceil(64/((u-s)/Math.max(xe.length,1))))===0).map(A=>({text:gu(String(e.x[A.i]),72),x:A.cx})),$=E(Kn(g,b,4),g,b).map(A=>({v:A,y:w(A),text:C(A,i)}));return{W:t,H:p,left:s,right:u,top:c,base:d,rMax:h,numericX:r,dots:O,xTicks:H,yTicks:$}}function Nm(e,t){if(!e.length)return 0;let n=(e.length-1)*t,a=Math.floor(n),r=e[Math.min(a+1,e.length-1)];return e[a]+(r-e[a])*(n-a)}function X2(e,t){let n=e.series.map((v,m)=>({label:String(e.x[m]??v.name??`Group ${m+1}`),v:mu(v.data).sort((g,b)=>g-b)})).filter(v=>v.v.length),a=n.flatMap(v=>v.v),r=Bo(e),o=Kn(Math.min(...a),Math.max(...a),4),i=o[0],l=o[o.length-1],s=Math.round(cr(o.map(v=>C(v,r))))+Fe+6,u=t-10,c=14,p=en(Math.round(e.height??280),200,480),d=p-32,h=(u-s)/Math.max(n.length,1),f=v=>d-(v-i)/(l-i||1)*(d-c),x=n.map((v,m)=>({label:v.label,n:v.v.length,min:v.v[0],q1:Nm(v.v,.25),med:Nm(v.v,.5),q3:Nm(v.v,.75),max:v.v[v.v.length-1],x:s+h*(m+.5),w:en(h*.5,14,72)}));return{W:t,H:p,left:s,right:u,top:c,base:d,ticks:o,yAt:f,groups:x}}function q2(e,t){let n=e.series[0]?.data??[],a=e.x.map((h,f)=>({src:f,label:String(h),v:n[f]})).filter(h=>typeof h.v=="number"&&h.v>=0),r=Math.max(1,...a.map(h=>h.v)),o=Math.round(en(cr(a.map(h=>h.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),u=i+s/2,c=38,p=26,d=Bo(e);return{W:t,H:a.length*c+8,labelW:o,convX:t-4,rowH:c,barH:p,rows:a.map((h,f)=>{let x=f>0?a[f-1].v:h.v,v=Math.max(4,h.v/r*s),m=C(h.v,d);return{src:h.src,label:h.label,text:gu(h.label,o),v:h.v,conv:f>0&&x>0?Math.round(h.v/x*100):null,ofFirst:a[0].v>0?h.v/a[0].v:null,y:4+f*c,x:u-v/2,w:v,valueText:m,inside:v>=Pt(m,12)+14}})}}function V2(e,t){let n=e.series[0]?.data??[],a=e.series[1]?.data??[],r=e.bands??[],o=Math.max(1,...mu([...n,...a]),...r),i=Kn(0,o,4),l=i[i.length-1],s=Bo(e),u=e.x.map((b,y)=>{let w=n[y],k=a[y];return`${typeof w=="number"?C(w,s):"\u2013"}${typeof k=="number"?` / ${C(k,s)}`:""}`}),c=Math.round(en(cr(e.x.map(String))+4,56,t*.3)),p=Math.round(cr(u,12))+8,d=c+12,h=Math.max(t-p-12,d+40),f=b=>d+en(b,0,l)/l*(h-d),x=36,v=e.x.map((b,y)=>{let w=typeof n[y]=="number"&&isFinite(n[y])?n[y]:null,k=typeof a[y]=="number"&&isFinite(a[y])?a[y]:null;return{i:y,label:String(b),text:gu(String(b),c),y:4+y*x,x:d,barW:w===null?0:f(w)-d,value:w,target:k,targetX:k===null?null:f(k),valueText:u[y],hit:w!==null&&k!==null&&w>=k}}),m=r.map((b,y)=>({from:y===0?0:r[y-1],to:b})).filter(b=>b.to>b.from),g=4+v.length*x+10;return{W:t,H:g+10,x0:d,x1:h,labelW:c,valueW:p,rowH:x,rows:v,bands:m.map(b=>({from:f(b.from),to:f(b.to)})),ticks:i.map(b=>({text:C(b,s),x:f(b)})),axisY:g}}function bu(e,t,n){if(e.length===1){n.push(t);return}let a=e.reduce((u,c)=>u+c,0)||1,r=0,o=1;for(let u=0;u<e.length-1;u++)if(r+=e[u],r>=a/2){o=u+1;break}let i=e.slice(0,o).reduce((u,c)=>u+c,0)/a,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(bu(l,{...t,w:t.w*i},n),bu(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(bu(l,{...t,h:t.h*i},n),bu(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function K2(e,t){let n=e.series[0]?.data??[],a=e.change??null,r=a!==null,o=e.x.map((f,x)=>({i:x,label:String(f),w:n[x]??null})).filter(f=>typeof f.w=="number"&&f.w>0).sort((f,x)=>x.w-f.w),i=en(Math.round(e.height??t*.56),240,420),l=[];o.length&&bu(o.map(f=>f.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((f,x)=>f+x.w,0)||1,u=o[0]?.w??1,c=Math.max(0,...mu(a??[]).map(Math.abs)),p=e.changeUnit??"%",d=Bo(e),h=o.map((f,x)=>{let v=a?a[f.i]??null:null,m=l[x],g=m.x+1,b=m.y+1,y=Math.max(m.w-2,1),w=Math.max(m.h-2,1),k=r?v===null||c===0?0:Math.min(1,Math.abs(v)/c):f.w/u,T=(xe,je)=>`color-mix(in srgb, var(${xe}) ${Math.round(je)}%, var(--hb-surface))`,B=r?v===null||v===0?"var(--hb-well)":T(v>0?"--hb-good":"--hb-bad",16+54*k):T("--hb-accent",14+34*k),O=v===null?"":VE(v,p),E=e.sizeBy==="move"?"":C(f.w,d),H=r?O:E,$=f.w/s,A=y>=46&&w>=24,Y=[f.label,O,E?`size ${E}`:"",`${Math.round($*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:f.i,label:f.label,x:g,y:b,w:y,h:w,weight:f.w,change:v,changeText:O,weightText:E,share:$,fill:B,depth:k,showLabel:A,showSecond:A&&!!H&&w>=42&&y>=54,text:gu(f.label,y-14,12),second:H,tip:Y}});return{W:t,H:i,heat:r,tiles:h,maxAbs:c}}var fa=S(j(),1);var Bn=S(N(),1);function Et(e,t){let n=(0,fa.useRef)(null),a=(0,fa.useRef)(null),r=Jt(n),[o,i]=(0,fa.useState)(null),[l,s]=(0,fa.useState)(null),u=(0,fa.useContext)(Ct),c=(0,fa.useRef)(null),p=(0,fa.useMemo)(()=>t(r),[e,r]),d=w=>{let k=a.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:p.locate((w.clientX-k.left)/k.width*r,(w.clientY-k.top)/k.height*p.H)},h=(0,fa.useMemo)(()=>new Set(Hd(e)),[e]),f=w=>{let k=p.tip(w);return k&&{...k,key:h.has(k.title)?k.title:void 0}},x=o===null?null:f(o),v=w=>{let k=f(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:ca[e.type],rows:k.rows,note:p.note?.(w)??k.note,source:e.source}},m=w=>{let k=w===null?null:v(w);k&&!u&&s(k)},g=()=>{s(null),a.current?.focus()},b=w=>{(w!==null||!l)&&i(w)},y={ref:a,...ua(p.n,o,b,p.vertical??!1,()=>m(o)),onPointerDown:w=>{c.current={x:w.clientX,y:w.clientY},i(d(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(d(w))},onPointerLeave:()=>b(null),onClick:w=>{let k=c.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&m(d(w))}};return{plot:n,width:r,hover:o,tip:x,drill:l,close:g,svgProps:y,m:p}}function Mt({spec:e,fallback:t,frame:n,height:a,label:r,children:o,legend:i,note:l}){return(0,Bn.jsxs)(Bn.Fragment,{children:[(0,Bn.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,Bn.jsx)("figcaption",{className:"hb-chart-head",children:(0,Bn.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,Bn.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,Bn.jsx)("svg",{...n.svgProps,width:"100%",height:a,viewBox:`0 0 ${n.width} ${a}`,className:"hb-chart-svg",role:"img","aria-label":r,children:o}),(0,Bn.jsx)(pa,{tip:n.tip})]}),i,l,e.caveat&&(0,Bn.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Bn.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,Bn.jsx)(da,{detail:n.drill,onClose:n.close})]})}var On=(e,t)=>e===null||e===t?1:.55;var ba=S(N(),1);function F2({spec:e}){let t=Et(e,o=>{let i=U2(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",u=f=>i.pt(i.t(f)),c=`${C(i.min,e.unit)} to ${C(i.max,e.unit)}`,p=i.value!==null&&i.target!==void 0?l?`${C(i.value-i.target,e.unit)} past the target`:`${C(i.target-i.value,e.unit)} short of the target`:void 0,d=[];if(i.value!==null){let[f,x]=u(i.value);d.push({x:f,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:C(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:c}],note:p})}if(i.target!==void 0){let[f,x]=u(i.target);d.push({x:f,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:C(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:C(i.value,e.unit)}]:[]],note:p})}let h=(f,x)=>{if(i.target!==void 0){let[v,m]=u(i.target);if(Math.hypot(v-f,m-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(f-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:d.length,locate:h,tip:f=>d[f]??null,tone:s}}),n=t.m,[a,r]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,ba.jsx)(Mt,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:FE(e,n.value,n.min,n.max,n.target),children:(0,ba.jsxs)("g",{"aria-hidden":"true",children:[(0,ba.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,ba.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,ba.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),a&&r&&(0,ba.jsx)("line",{className:"hb-gauge-target",x1:a[0],y1:a[1],x2:r[0],y2:r[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,ba.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":C(n.value,e.unit)}),n.target!==void 0&&(0,ba.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",C(n.target,e.unit)]}),(0,ba.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,ba.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function FE(e,t,n,a,r){let o=t===null?"no value":C(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${C(n,e.unit)} to ${C(a,e.unit)}${r!==void 0?`, target ${C(r,e.unit)}`:""}`}var zn=S(N(),1);function Z2({spec:e}){let t=Et(e,a=>{let r=V2(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${C(l.value-l.target,o)} past the target`:`${C(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":C(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:C(l.target,o)}]:[]]}}}}),n=t.m;return(0,zn.jsx)(Mt,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,zn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((a,r)=>(0,zn.jsxs)("g",{children:[(0,zn.jsx)("line",{x1:a.x,x2:a.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,zn.jsx)("text",{x:a.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:a.text})]},r)),n.rows.map((a,r)=>(0,zn.jsxs)("g",{opacity:On(t.hover,r),children:[(0,zn.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:a.y+18,children:a.text}),(0,zn.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:a.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,zn.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:a.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),a.value!==null&&(0,zn.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:a.y+11,width:Math.max(a.barW,0),height:8,rx:2,fill:a.hit?"var(--hb-good)":"var(--hb-accent)"}),a.targetX!==null&&(0,zn.jsx)("line",{className:"hb-bullet-target",x1:a.targetX,x2:a.targetX,y1:a.y+3,y2:a.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,zn.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:a.y+19,textAnchor:"end",children:a.valueText})]},r))]})})}var dr=S(N(),1);function Q2({spec:e}){let t=Et(e,a=>{let r=q2(e,a),o=e.series[0]?.unit??e.unit;return{...r,n:r.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/r.rowH);return s>=0&&s<r.rows.length?s:null},tip:i=>{let l=r.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,dr.jsx)(Mt,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(a=>`${a.label} ${a.valueText}`).join(", ")}`,children:(0,dr.jsx)("g",{"aria-hidden":"true",children:n.rows.map((a,r)=>(0,dr.jsxs)("g",{opacity:On(t.hover,r),children:[(0,dr.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:a.y+n.barH/2+4,children:a.text}),(0,dr.jsx)("rect",{className:"hb-funnel-bar",x:a.x,y:a.y,width:a.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,dr.jsxs)("title",{children:[a.label,": ",a.valueText]})}),(0,dr.jsx)("text",{className:a.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:a.y+n.barH/2+4.5,x:a.inside?a.x+a.w/2:a.x+a.w+6,textAnchor:a.inside?"middle":"start",fill:a.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:a.valueText}),(0,dr.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:a.y+n.barH/2+4,textAnchor:"end",children:a.conv===null?"":`${a.conv}%`})]},r))})})}var gn=S(N(),1);function W2({spec:e}){let t=Et(e,r=>{let o=I2(e,r),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:C(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,a=n.items.map(r=>`${r.x},${r.cumY}`).join(" ");return(0,gn.jsx)(Mt,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(r=>`${r.label} ${r.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(r=>r.cum>=.8)+1:0} make 80%`,children:(0,gn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,gn.jsxs)("g",{children:[(0,gn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,gn.jsx)("text",{x:n.left-Fe,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:C(r,e.unit)})]},r)),n.cumTicks.map(r=>(0,gn.jsx)("text",{x:n.right+Fe,y:n.cumAt(r)+4,className:"hb-chart-tick",children:`${Math.round(r*100)}%`},r)),n.items.map((r,o)=>(0,gn.jsxs)("g",{opacity:On(t.hover,o),children:[(0,gn.jsx)("rect",{className:"hb-pareto-bar",x:r.x-r.w/2,y:r.barTop,width:r.w,height:Math.max(n.base-r.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,gn.jsx)("title",{children:`${r.label}: ${r.valueLabel} \xB7 ${Math.round(r.cum*100)}% cumulative`})}),(0,gn.jsx)("text",{className:"hb-chart-value",x:r.x,y:r.barTop-5,textAnchor:"middle",children:r.valueLabel}),r.shown&&(0,gn.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+17,textAnchor:"middle",children:r.text})]},o)),(0,gn.jsx)("polyline",{className:"hb-pareto-cum",points:a,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((r,o)=>(0,gn.jsx)("circle",{className:"hb-pareto-dot",cx:r.x,cy:r.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var _n=S(N(),1),xu=e=>e===0?"var(--hb-accent)":oe(e);function P2({spec:e}){let t=e.series.slice(0,3),n=Et(e,r=>{let o=j2(e,r);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,u=1/0;return o.axes.forEach((c,p)=>{let d=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(c.y-o.cy,c.x-o.cx));d>Math.PI&&(d=2*Math.PI-d),d<u&&([s,u]=[p,d])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(p=>typeof p.data[i]=="number"?p.data[i]:0),0),[u,c]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:u,y:c,title:l.label,rows:t.map((p,d)=>({colour:xu(d),name:At(t,d),value:typeof p.data[i]=="number"?C(p.data[i],p.unit??e.unit):"\u2013"}))}}}}),a=n.m;return(0,_n.jsx)(Mt,{spec:e,fallback:"Radar",frame:n,height:a.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,_n.jsx)("div",{className:"hb-legend",children:t.map((r,o)=>(0,_n.jsxs)("span",{className:"hb-legend-item",children:[(0,_n.jsx)("i",{className:"hb-legend-dot",style:{background:xu(o)}}),At(t,o)]},o))}):void 0,children:(0,_n.jsxs)("g",{"aria-hidden":"true",children:[a.rings.map(r=>(0,_n.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:a.axes.map((o,i)=>a.at(i,a.R*r.f).join(",")).join(" ")},r.f)),a.axes.map(r=>(0,_n.jsx)("line",{x1:a.cx,y1:a.cy,x2:r.x,y2:r.y,className:"hb-chart-rule",strokeWidth:1},r.i)),a.rings.map(r=>(0,_n.jsx)("text",{x:a.cx+4,y:a.cy-a.R*r.f-3,className:"hb-chart-tick hb-chart-halo",children:r.label},r.f)),a.polys.map((r,o)=>(0,_n.jsxs)("g",{children:[(0,_n.jsx)("polygon",{className:"hb-radar-area",points:r.points.map(i=>i.join(",")).join(" "),fill:xu(o),fillOpacity:.18,stroke:xu(o),strokeWidth:2,strokeLinejoin:"round"}),r.points.map((i,l)=>(0,_n.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:xu(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),a.axes.map(r=>(0,_n.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:r.lx,y:r.ly,textAnchor:r.anchor,style:n.hover===r.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:r.label},r.i))]})})}var Rt=S(N(),1);function J2({spec:e}){let t=Et(e,o=>{let i=Y2(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,u)=>{if(u<i.top-10||u>i.H)return null;let c=-1,p=1/0;return i.points.forEach((d,h)=>{let f=Math.abs(d.x-s);f<p&&([c,p]=[h,f])}),c<0?null:c},tip:s=>{let u=i.points[s];return u?{x:u.x,y:u.y,title:String(e.x[u.i]),rows:[{colour:u.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:C(u.v,l)}],note:u.out?`${u.out==="above"?"above the upper":"below the lower"} limit (${C(u.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${C(i.mean,l)})`}:null}}}),n=t.m,a=e.x.length-1,r=o=>o===0&&a>0?"start":o===a&&a>0?"end":"middle";return(0,Rt.jsx)(Mt,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${C(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,Rt.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",C(n.mean,e.unit)," \xB7 UCL ",C(n.ucl,e.unit)," \xB7 LCL ",C(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,Rt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,Rt.jsxs)("g",{children:[(0,Rt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,Rt.jsx)("text",{x:n.left-Fe,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:C(o,e.unit)})]},o)),(0,Rt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Rt.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,Rt.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,Rt.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,Rt.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,Rt.jsxs)("g",{opacity:On(t.hover,i),children:[(0,Rt.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,Rt.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,Rt.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,Rt.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:r(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var xn=S(N(),1);function eS({spec:e}){let t=Et(e,i=>{let l=G2(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(u,c)=>{let p=-1,d=1/0,h=1/0;return l.dots.forEach((f,x)=>{let v=Math.hypot(f.cx-u,f.cy-c)-f.r;v<=0?f.r<=d&&([p,d,h]=[x,f.r,-1/0]):v<=10&&h!==-1/0&&v<h&&([p,h]=[x,v])}),p<0?null:p},tip:u=>{let c=l.dots[u];return c?{x:c.cx,y:c.cy-c.r,title:c.name??`Point ${c.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:C(c.x)}]:[],{colour:"var(--hb-accent)",name:At(e.series,0),value:C(c.y,s)},...c.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?At(e.series,1):"Size",value:C(c.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,a=e.series[0]?.unit??e.unit,r=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,xn.jsx)(Mt,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${At(e.series,1)}`:""}`,note:e.series[1]?(0,xn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",At(e.series,1)]}):void 0,children:(0,xn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,xn.jsxs)("g",{children:[(0,xn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,xn.jsx)("text",{x:n.left-Fe,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,xn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,xn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,xn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,xn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),r.map(i=>{let l=n.dots[i];return(0,xn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:On(t.hover,i),children:(0,xn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${C(l.y,a)}${l.size!==null?` \xB7 size ${C(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+Pt(i.name)<=n.W;return(0,xn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var Xt=S(N(),1);function tS({spec:e}){let t=Et(e,r=>{let o=X2(e,r),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,u)=>u<o.top-8||u>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let u=o.groups[s];return u?{x:u.x,y:o.yAt(u.max),title:u.label,note:`${u.n} value${u.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:C(u.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:C(u.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:C(u.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:C(u.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:C(u.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let a=n.groups.map(r=>r.med).sort((r,o)=>r-o);return(0,Xt.jsx)(Mt,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(r=>`${r.label} median ${C(r.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,Xt.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",C((a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2,e.unit),")"]}):(0,Xt.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,Xt.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(r=>(0,Xt.jsxs)("g",{children:[(0,Xt.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(r),y2:n.yAt(r),className:"hb-chart-rule"}),(0,Xt.jsx)("text",{x:n.left-Fe,y:n.yAt(r)+4,textAnchor:"end",className:"hb-chart-tick",children:C(r,e.unit)})]},r)),n.groups.map((r,o)=>(0,Xt.jsxs)("g",{opacity:On(t.hover,o),children:[(0,Xt.jsx)("line",{className:"hb-box-whisker",x1:r.x,x2:r.x,y1:n.yAt(r.min),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.max),y2:n.yAt(r.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("line",{x1:r.x-r.w*.25,x2:r.x+r.w*.25,y1:n.yAt(r.min),y2:n.yAt(r.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,Xt.jsx)("rect",{className:"hb-box-box",x:r.x-r.w/2,y:n.yAt(r.q3),width:r.w,height:Math.max(2,n.yAt(r.q1)-n.yAt(r.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,Xt.jsx)("line",{className:"hb-box-median",x1:r.x-r.w/2,x2:r.x+r.w/2,y1:n.yAt(r.med),y2:n.yAt(r.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,Xt.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:r.x+r.w/2+5,y:n.yAt(r.med)+4,children:C(r.med,e.unit)}),(0,Xt.jsx)("text",{className:"hb-chart-axis",x:r.x,y:n.base+19,textAnchor:"middle",children:r.label})]},o))]})})}var yn=S(N(),1);function nS({spec:e}){let t=Et(e,a=>{let r=K2(e,a);return{...r,n:r.tiles.length,locate:(o,i)=>{let l=r.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=r.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...r.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,yn.jsx)(Mt,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,yn.jsxs)("div",{className:"hb-legend",children:[(0,yn.jsxs)("span",{className:"hb-legend-item",children:[(0,yn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,yn.jsxs)("span",{className:"hb-legend-item",children:[(0,yn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,yn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,yn.jsx)("g",{children:n.tiles.map((a,r)=>(0,yn.jsxs)("g",{opacity:On(t.hover,r),children:[(0,yn.jsx)("rect",{className:"hb-treemap-tile",x:a.x,y:a.y,width:a.w,height:a.h,rx:3,fill:a.fill,stroke:t.hover===r?"var(--hb-ink)":"none",strokeWidth:2,children:(0,yn.jsx)("title",{children:a.tip})}),a.showLabel&&(0,yn.jsx)("text",{className:"hb-treemap-label",x:a.x+7,y:a.y+17,children:a.text}),a.showSecond&&(0,yn.jsx)("text",{className:"hb-treemap-value",x:a.x+7,y:a.y+33,children:a.second})]},a.i))})}):null}var _o=S(j(),1);var Re=S(N(),1),yu=168,zo=yu/2,Oo=80,aS=52;function vu(e,t){let n=e*2*Math.PI;return[+(zo+t*Math.sin(n)).toFixed(2),+(zo-t*Math.cos(n)).toFixed(2)]}function ZE(e,t,n){let a=Math.min(t,e+.9999),r=a-e>.5?1:0,[o,i]=vu(e,Oo),[l,s]=vu(a,Oo);if(n===0)return`M${zo},${zo} L${o},${i} A${Oo},${Oo} 0 ${r} 1 ${l},${s} Z`;let[u,c]=vu(a,n),[p,d]=vu(e,n);return`M${o},${i} A${Oo},${Oo} 0 ${r} 1 ${l},${s} L${u},${c} A${n},${n} 0 ${r} 0 ${p},${d} Z`}function QE(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function Am(e,t){return e==="Other"?"var(--hb-muted)":oe(t)}function rS({spec:e}){let[t,n]=(0,_o.useState)(null),[a,r]=(0,_o.useState)(null),[o,i]=(0,_o.useState)(null),l=(0,_o.useContext)(Ct),s=(0,_o.useRef)(null),u=e.height??yu,c=u/yu,p=e.series[0].data,d=p.reduce(($,A)=>$+A,0),h=e.series[0].unit??e.unit,f=e.type==="donut",x=f?aS:0,v=[],m=0;for(let $ of p)v.push({start:m,end:m+$/d}),m+=$/d;let g=h==="%",b=p.indexOf(Math.max(...p)),y=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:g?{value:Ud(p[b]/d),label:String(e.x[b])}:{value:C(d,h),label:"Total"};function w($){let A=String(e.x[$]);return[{colour:Am(A,$),name:At(e.series,0),value:C(p[$],h,{full:!0})}]}function k($){n($);let A=s.current,Y=A?.parentElement;if($===null||!A||!Y)return r(null);let[xe,je]=vu((v[$].start+v[$].end)/2,f?(Oo+aS)/2:Oo*.6),I=A.getBoundingClientRect(),F=Y.getBoundingClientRect();r({x:I.left-F.left+xe*c,y:I.top-F.top+je*c,title:String(e.x[$]),rows:w($),note:g?void 0:sm(p,p[$]),key:String(e.x[$])})}function T($){k($),!l&&i({at:$,detail:{datum:String(e.x[$]),x:String(e.x[$]),chartTitle:e.title,kind:ca[e.type],rows:w($),note:g?void 0:sm(p,p[$]),source:e.source}})}let B=()=>{i(null),s.current?.focus()},O=$=>{($!==null||!o)&&k($)},E=$=>t!==null?t===$?1:.5:e.highlight!==void 0?e.highlight===$?1:.55:1,H=$=>A=>A.pointerType==="mouse"&&O($);return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,Re.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!f&&(0,Re.jsxs)("div",{className:"hb-chart-figure",children:[(0,Re.jsx)("span",{className:"hb-chart-big",children:y.value}),(0,Re.jsx)("span",{className:"hb-chart-at",children:y.label})]}),(0,Re.jsxs)("div",{className:"hb-pie-body",children:[(0,Re.jsxs)("svg",{ref:s,width:u,height:u,viewBox:`0 0 ${yu} ${yu}`,className:"hb-pie-svg",role:"img","aria-label":Ll(e),...ua(p.length,t,O,!1,()=>t!==null&&T(t)),children:[v.map(($,A)=>(0,Re.jsx)("path",{d:ZE($.start,$.end,x),fill:Am(String(e.x[A]),A),opacity:E(A),className:"hb-slice",onClick:()=>T(A),onPointerEnter:H(A),onPointerLeave:H(null)},A)),f&&(0,Re.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,Re.jsx)("text",{x:zo,y:zo-2,className:"hb-pie-total",children:y.value}),(0,Re.jsx)("text",{x:zo,y:zo+15,className:"hb-chart-axis",children:QE(y.label)})]})]}),(0,Re.jsx)("table",{className:"hb-pie-legend",children:(0,Re.jsx)("tbody",{children:p.map(($,A)=>(0,Re.jsxs)("tr",{onClick:()=>T(A),onPointerEnter:H(A),onPointerLeave:H(null),style:{opacity:E(A)},children:[(0,Re.jsx)("td",{className:"hb-pie-swatch",children:(0,Re.jsx)("i",{style:{background:Am(String(e.x[A]),A)}})}),(0,Re.jsx)("td",{className:"hb-pie-name",children:e.x[A]}),!g&&(0,Re.jsx)("td",{className:"hb-pie-value",children:C($,h)}),(0,Re.jsx)("td",{className:"hb-pie-share",children:Ud($/d)})]},A))})}),(0,Re.jsx)(pa,{tip:a})]}),e.caveat&&(0,Re.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,Re.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,Re.jsx)(da,{detail:o.detail,onClose:B})]})}var Fn=S(j(),1);var Qe=S(N(),1),WE=28;function iS({spec:e}){let t=(0,Fn.useRef)(null),n=(0,Fn.useRef)(null),a=Jt(t),[r,o]=(0,Fn.useState)(null),[i,l]=(0,Fn.useState)(null),s=(0,Fn.useContext)(Ct),u=(0,Fn.useRef)(null),c=(0,Fn.useMemo)(()=>jd(e,null),[e]),p=(0,Fn.useMemo)(()=>m2(e,a,c),[e,a,c]),d=(0,Fn.useMemo)(()=>r===null||!p.dots[r]?null:{...xm(e,r,p),key:oS(p.dots[r])},[e,r,p]);function h(b){let y=f(b);y!==void 0&&o(y)}function f(b){let y=n.current?.getBoundingClientRect();if(!y||!y.width)return;let w=(b.clientX-y.left)/y.width*p.W,k=(b.clientY-y.top)/y.height*p.H,T=-1,B=WE;return p.dots.forEach((O,E)=>{let H=Math.hypot(O.cx-w,O.cy-k);H<=B&&([T,B]=[E,H])}),T<0?null:T}function x(b){let y=xm(e,b,p);return{datum:y.title,x:oS(p.dots[b]),chartTitle:e.title,kind:ca.scatter,rows:y.rows,note:`Point ${b+1} of ${p.dots.length}`,source:e.source}}let v=b=>b!==null&&!s&&l({at:b,detail:x(b)}),m=()=>{l(null),n.current?.focus()},g=b=>{(b!==null||!i)&&o(b)};return(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Qe.jsx)("figcaption",{className:"hb-chart-head",children:(0,Qe.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,Qe.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Qe.jsxs)("svg",{ref:n,width:"100%",height:p.H,viewBox:`0 0 ${p.W} ${p.H}`,className:"hb-chart-svg",role:"img","aria-label":eM(e,p),...ua(p.dots.length,r,g,!1,()=>v(r)),onPointerDown:b=>{u.current={x:b.clientX,y:b.clientY},h(b)},onPointerMove:b=>(b.buttons||b.pointerType==="mouse")&&h(b),onPointerLeave:()=>g(null),onClick:b=>{let y=u.current;if(y&&Math.abs(b.clientX-y.x)+Math.abs(b.clientY-y.y)<8){let w=f(b)??null;w!==null&&(o(w),v(w))}},children:[(0,Qe.jsx)(PE,{spec:e,layout:p}),p.dots.map((b,y)=>(0,Qe.jsx)("circle",{cx:b.cx,cy:b.cy,r:"4",fill:oe(b.series),opacity:r===null||r===y?1:.55,className:"hb-chart-dot",children:(0,Qe.jsx)("title",{children:JE(e,b)})},`${b.series}-${y}`))]}),(0,Qe.jsx)(pa,{tip:d})]}),e.series.length>1&&(0,Qe.jsx)(vi,{series:e.series}),e.source&&(0,Qe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Qe.jsx)(da,{detail:i.detail,onClose:m})]})}function PE({spec:e,layout:t}){return(0,Qe.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,Qe.jsxs)("g",{children:[(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Qe.jsx)("text",{x:t.left-Fe,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,Qe.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:C(n)},n))]})}function oS(e){return e.series===0?e.point.label:void 0}function JE(e,t){let n=uu(e.title),a=`${n.x??"x"} ${C(t.x)}, ${n.y??"y"} ${C(t.y)}`;return t.point.label?`${a}, ${t.point.label}`:a}function eM(e,t){let n=e.title??"Scatter",a=t.dots;if(!a.length)return`${n}: no points with two numbers`;let r=uu(e.title),o=l=>{let s=Math.min(...l),u=Math.max(...l);return s===u?C(s):`${C(s)} to ${C(u)}`},i=`${a.length} point${a.length===1?"":"s"}`;return`${n}: ${r.x??"x"} ${o(a.map(l=>l.x))}, ${r.y??"y"} ${o(a.map(l=>l.y))}, ${i}`}var _a=S(j(),1);var Ce=S(N(),1);function lS({spec:e}){let t=(0,_a.useRef)(null),n=(0,_a.useRef)(null),a=Jt(t),[r,o]=(0,_a.useState)(null),[i,l]=(0,_a.useState)(null),s=(0,_a.useContext)(Ct),u=(0,_a.useRef)(null),c=(0,_a.useMemo)(()=>g2(e,a),[e,a]),p=r===null||!c.bars[r]?null:{...ym(e,r,c),key:String(e.x[r])},d=e.series[0]?.unit??e.unit,h=c.bars.length-1,f=r??(c.bars[h]?h:null),x=f===null?null:c.bars[f];function v(k){let T=m(k);T!==void 0&&o(T)}function m(k){let T=n.current?.getBoundingClientRect();if(!T||!T.width)return;let B=(k.clientX-T.left)/T.width*c.W,O=-1,E=c.slot/2;return c.bars.forEach((H,$)=>{if(H===null)return;let A=Math.abs(c.xAt($)-B);A<=E&&([O,E]=[$,A])}),O<0?null:O}function g(k){let T=ym(e,k,c),B=c.bars[k]?.total?"Total":ca.waterfall;return{datum:T.title,x:String(e.x[k]),chartTitle:e.title,kind:B,rows:T.rows,note:T.note,source:e.source}}let b=k=>{k===null||s||!c.bars[k]||l({at:k,detail:g(k)})},y=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,Ce.jsxs)(Ce.Fragment,{children:[(0,Ce.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Ce.jsx)("figcaption",{className:"hb-chart-head",children:(0,Ce.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Ce.jsxs)("div",{className:"hb-chart-figure",children:[(0,Ce.jsx)("span",{className:"hb-chart-big",children:C(x.to,d)}),(0,Ce.jsx)("span",{className:"hb-chart-at",children:e.x[f]})]}),(0,Ce.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Ce.jsxs)("svg",{ref:n,width:"100%",height:c.H,viewBox:`0 0 ${c.W} ${c.H}`,className:"hb-chart-svg",role:"img","aria-label":rM(e,c),...ua(c.bars.length,r,w,!1,()=>b(r)),onPointerDown:k=>{u.current={x:k.clientX,y:k.clientY},v(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&v(k),onPointerLeave:()=>w(null),onClick:k=>{let T=u.current;if(T&&Math.abs(k.clientX-T.x)+Math.abs(k.clientY-T.y)<8){let B=m(k)??null;B!==null&&(o(B),b(B))}},children:[(0,Ce.jsx)(nM,{spec:e,layout:c}),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.bars.map((k,T)=>{let B=T?c.bars[T-1]:null;if(!k||!B)return null;let O=c.yAt(B.to);return(0,Ce.jsx)("line",{x1:c.xAt(T-1)+c.bar/2,x2:c.xAt(T)-c.bar/2,y1:O,y2:O,className:"hb-waterfall-link"},T)})}),c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("path",{d:pu(c.xAt(T)-c.bar/2,c.bar,c.yAt(k.from),c.yAt(k.to)),fill:tM(k),opacity:r===null||r===T?1:.55,className:"hb-chart-bar",children:(0,Ce.jsx)("title",{children:aM(k,String(e.x[T]),d)})},T)),c.valueLabels&&c.bars.map((k,T)=>k===null?null:(0,Ce.jsx)("text",{x:c.xAt(T),y:k.to>=k.from?c.yAt(k.to)-6:c.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:Zd(k,d)},T)),(0,Ce.jsx)("g",{"aria-hidden":"true",children:c.labels.map((k,T)=>(0,Ce.jsx)("text",{x:c.xAt(T),y:c.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},T))})]}),(0,Ce.jsx)(pa,{tip:p})]}),e.source&&(0,Ce.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Ce.jsx)(da,{detail:i.detail,onClose:y})]})}function tM(e){return e.total?oe(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function nM({spec:e,layout:t}){return(0,Ce.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Ce.jsxs)("g",{children:[(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Ce.jsx)("text",{x:t.left-Fe,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:C(n,e.unit)})]},n)),(0,Ce.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function aM(e,t,n){if(e.total)return`${t}, total ${C(e.to,n)}`;let a=e.to-e.from;return`${t}, ${a<0?"minus":"plus"} ${C(Math.abs(a),n)}, balance ${C(e.to,n)}`}function rM(e,t){let n=t.bars.filter(o=>o!==null),a=e.title??"Waterfall";if(!n.length)return`${a}: no point with a value`;let r=e.series[0]?.unit??e.unit;return`${a}: ${n.length} of ${e.x.length} bars, balance ${C(n[n.length-1].to,r)}`}var X=S(N(),1),oM=60;function Il({spec:e,pointInfo:t}){return(0,X.jsx)(fu.Provider,{value:t,children:(0,X.jsx)(iM,{spec:e})})}function iM({spec:e}){return e.type==="gauge"?(0,X.jsx)(F2,{spec:e}):e.type==="bullet"?(0,X.jsx)(Z2,{spec:e}):e.type==="funnel"?(0,X.jsx)(Q2,{spec:e}):e.type==="pareto"?(0,X.jsx)(W2,{spec:e}):e.type==="radar"?(0,X.jsx)(P2,{spec:e}):e.type==="control"?(0,X.jsx)(J2,{spec:e}):e.type==="bubble"?(0,X.jsx)(eS,{spec:e}):e.type==="box"?(0,X.jsx)(tS,{spec:e}):e.type==="treemap"?(0,X.jsx)(nS,{spec:e}):e.type==="pie"||e.type==="donut"?(0,X.jsx)(rS,{spec:e}):e.type==="scatter"?(0,X.jsx)(iS,{spec:e}):e.type==="waterfall"?(0,X.jsx)(lS,{spec:e}):hi(e)==="hbar"?(0,X.jsx)($2,{spec:e}):(0,X.jsx)(lM,{spec:e})}function lM({spec:e}){let t=(0,tn.useRef)(null),n=(0,tn.useRef)(null),a=Jt(t),[r,o]=(0,tn.useState)(null),[i,l]=(0,tn.useState)(null),s=(0,tn.useRef)(null),u=(0,tn.useContext)(Ct),c=(0,tn.useId)().replace(/[^a-zA-Z0-9]/g,""),p=e.x.length,d=e.type==="stacked"||e.type==="area",h=(0,tn.useMemo)(()=>d?Qk(e.series,p):null,[e,p,d]),f=(0,tn.useMemo)(()=>jd(e,h),[e,h]),x=(0,tn.useMemo)(()=>f2(e,a,f),[e,a,f]),v=(0,tn.useMemo)(()=>r===null?null:{...gm(e,r,x),key:String(e.x[r])},[e,r,x]);function m(O){let E=g(O);E!==null&&o(E)}function g(O){let E=n.current?.getBoundingClientRect();if(!E||!E.width)return null;let H=(O.clientX-E.left)/E.width*x.W,$=0;for(let A=1;A<p;A++)Math.abs(x.xAt(A)-H)<Math.abs(x.xAt($)-H)&&($=A);return $}function b(O){let E=gm(e,O,x);return{datum:E.title,x:String(e.x[O]),chartTitle:e.title,kind:ca[e.type],rows:E.rows,note:E.note,source:e.source}}let y=O=>O!==null&&!u&&l({at:O,detail:b(O)}),w=()=>{l(null),n.current?.focus()},k=O=>{(O!==null||!i)&&o(O)},T=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,B=e.type==="line"&&p>=oM;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figure",{className:`hb-card hb-chart${B?" hb-chart-wide":""}`,children:[(0,X.jsx)(uM,{spec:e,hover:r}),(0,X.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,X.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":Ll(e),...ua(p,r,k,!1,()=>y(r)),onPointerDown:O=>{s.current={x:O.clientX,y:O.clientY},m(O)},onPointerMove:O=>(O.buttons||O.pointerType==="mouse")&&m(O),onPointerLeave:()=>k(null),onClick:O=>{let E=s.current;if(E&&Math.abs(O.clientX-E.x)+Math.abs(O.clientY-E.y)<8){let H=g(O);H!==null&&(o(H),y(H))}},children:[(0,X.jsx)(cM,{spec:e,layout:x}),(0,X.jsx)(dM,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,X.jsx)(Sm,{spec:e,layout:x}),e.type==="line"&&(0,X.jsx)(E2,{spec:e,layout:x,gid:c,hover:r}),e.type==="bar"&&(0,X.jsx)(R2,{spec:e,layout:x,hover:r}),e.type==="stacked"&&h&&(0,X.jsx)(B2,{bands:h,layout:x,hover:r}),e.type==="area"&&h&&(0,X.jsx)(D2,{bands:h,layout:x}),e.type==="combo"&&(0,X.jsx)(O2,{spec:e,layout:x,hover:r}),e.type==="histogram"&&(0,X.jsx)(z2,{spec:e,layout:x,hover:r}),e.type==="range"&&(0,X.jsx)(_2,{spec:e,layout:x,hover:r}),(e.type==="area"||e.type==="combo")&&r!==null&&(0,X.jsx)(Tm,{layout:x,at:r})]}),(0,X.jsx)(pa,{tip:v})]}),T&&(0,X.jsx)(vi,{series:e.series}),d&&e.series.length>1&&(0,X.jsx)(vi,{series:e.series,at:r??sS(e),unit:e.unit}),e.caveat&&(0,X.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,X.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,X.jsx)(da,{detail:i.detail,onClose:w})]})}function sS(e){let{last:t}=mi(e.series[0].data);return t<0?e.x.length-1:t}function sM(e){return e.type!=="histogram"?sS(e):Math.max(um(e.series[0].data).tallest,0)}function uM({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",a=e.type==="line"?om(e.series[0].data):null,r=t??sM(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[r]??null:null,u=l?um(o.data):null,c=l?o.data[r]??null:s?s.now??du(s.low,s.high,i):n?Wk(e.series,r):o.data[r]??null,p=n?[]:e.series.slice(1),d=e.figure!==!1,h=[t!==null||l||s?String(e.x[r]):"",u?`${u.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?du(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,X.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),a!==null&&d&&(0,X.jsxs)("span",{className:`hb-chip ${a>=0?"hb-chip-good":"hb-chip-warn"}`,children:[a>=0?"\u25B2":"\u25BC"," ",Math.abs(a).toFixed(1),"%"]})]}),d&&(0,X.jsxs)("div",{className:"hb-chart-figure",children:[(0,X.jsx)("span",{className:"hb-chart-big",children:c===null?"\u2013":typeof c=="string"?c:C(c,i)}),(0,X.jsxs)("span",{className:"hb-chart-at",children:[h,p.map((f,x)=>{let v=f.data[r]??null;return v===null?null:(0,X.jsxs)("span",{className:"hb-chart-other",children:[f.name?`${f.name} `:"",C(v,f.unit??e.unit)]},x)})]})]})]})}function cM({spec:e,layout:t}){let n=e.x.length-1,a=r=>t.slotted?"middle":r===0&&n>0?"start":r===n&&n>0?"end":"middle";return(0,X.jsx)("g",{children:t.xLabels.map(r=>(0,X.jsx)("text",{x:t.xAt(r),y:t.base+19,textAnchor:a(r),className:"hb-chart-axis",children:String(e.x[r])},r))})}function dM({spec:e,layout:t}){return(0,X.jsxs)("g",{children:[e.yLabel&&(0,X.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,X.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var tt=S(N(),1);function uS({title:e,inputs:t,outputs:n,chart:a}){let[r,o]=sa({door:"identity",initial:()=>Object.fromEntries(t.map(u=>[u.id,u.value])),revive:u=>{if(!u||typeof u!="object"||Array.isArray(u))return null;let c=new Set(t.map(d=>d.id)),p={};for(let[d,h]of Object.entries(u))c.has(d)&&typeof h=="number"&&isFinite(h)&&(p[d]=h);return p},stored:u=>u}),i=(0,Cm.useMemo)(()=>new Map(t.map(u=>[u.id,r[u.id]??u.value])),[t,r]),l=(u,c)=>o({...r,[u]:c}),s=(0,Cm.useMemo)(()=>a?s2(a,i):null,[a,i]);return(0,tt.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,tt.jsx)("div",{className:"hb-card-title",children:(0,tt.jsx)(Z,{text:e})}),t.map(u=>(0,tt.jsx)(Em,{input:u,value:i.get(u.id)??u.value,onMove:c=>l(u.id,c)},u.id)),n.length>0&&(0,tt.jsx)("div",{className:"hb-calc-results",children:n.map((u,c)=>(0,tt.jsx)(pM,{output:u,values:i},c))}),s&&(0,tt.jsx)(Il,{spec:s})]})}function Em({input:e,value:t,onMove:n}){return(0,tt.jsxs)("label",{className:"hb-calc-slider",children:[(0,tt.jsxs)("span",{className:"hb-calc-head",children:[(0,tt.jsx)("span",{className:"hb-calc-label",children:(0,tt.jsx)(Z,{text:e.label})}),(0,tt.jsx)("span",{className:"hb-calc-value",children:za(t,e.unit)})]}),(0,tt.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:a=>n(Number(a.target.value))}),(0,tt.jsxs)("span",{className:"hb-calc-ends",children:[(0,tt.jsx)("span",{children:za(e.min,e.unit)}),(0,tt.jsx)("span",{children:za(e.max,e.unit)})]})]})}function pM({output:e,values:t}){let n=fi(e.formula,t);return(0,tt.jsxs)("div",{className:"hb-calc-result",children:[(0,tt.jsx)("div",{className:"hb-calc-result-label",children:(0,tt.jsx)(Z,{text:e.label})}),(0,tt.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":za(n,e.unit)})]})}var hM=6,fM=6,bM=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function cS(e,t){let n=[];if((te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=t.at("inputs").at(p),h=Mm(c,d);if(h){if(n.some(f=>f.id===h.id)){d.drop(`input id "${h.id}" is used twice`);return}n.push(h)}}),!n.length)return t.drop("calculator has no usable input");let r=U(n,hM,t,"inputs"),o=r.map(c=>c.id),i=[];(te([e.outputs,e.results])??[]).forEach((c,p)=>{let d=mM(c,o,t.at("outputs").at(p));d&&i.push(d)});let s=M([e.title],80),u=e.chart===void 0?void 0:l2(e.chart,o,t.at("chart"));return _({type:"calculator",title:s,inputs:r,outputs:U(i,fM,t,"outputs"),chart:u})}function Mm(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=M([e.id,e.name,e.key],24);if(!n||!bM.test(n)||No(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let a=M([e.label,e.title],40)??n,r=L(e.value)??L(e.default),o=L(e.min)??0,i=L(e.max)??gM(r);if(i<=o)return t.drop("input's max must be above its min");let l=xM(L(e.step))??Rm((i-o)/100),s=Math.min(i,Math.max(o,r??o));return _({id:n,label:a,min:o,max:i,step:l,value:s,unit:M([e.unit],12)})}function mM(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let a=M([e.label,e.title,e.name],40),r=M([e.formula,e.expr,e.value],300);if(!a||!r)return n.drop("output needs a label and a formula");try{let o=ir(lr(r)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return _({label:a,formula:r,unit:M([e.unit],12)})}function gM(e){return e!==null&&e>0?e*2:100}function xM(e){return e!==null&&e>0?e:null}function Rm(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var Lm=S(j(),1);var Zn=S(j(),1),Yl=S(N(),1),dS=(0,Zn.createContext)(null);function Do({has:e,inline:t=!1,children:n}){let[a,r]=(0,Zn.useState)(null),o=(0,Zn.useCallback)((i,l)=>{r(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,Yl.jsxs)(dS.Provider,{value:t?null:o,children:[n,e&&!t&&(0,Yl.jsx)("div",{className:"hb-info-peeks",children:a&&(0,Yl.jsx)("div",{className:"hb-info-peek-at",children:a.peek},a.owner)})]})}function ma({peek:e}){let t=(0,Zn.useContext)(dS),n=(0,Zn.useId)();return(0,Zn.useLayoutEffect)(()=>{t?.(n,e)}),(0,Zn.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,Yl.jsx)("div",{className:"hb-info-peek-at",children:e})}var xa=S(j(),1);var nt=S(j(),1),Bm=S(N(),1),yM=560,ki=(0,nt.createContext)(null),Om=(0,nt.createContext)(0);function pS({boardRef:e,children:t}){let n=wM(e),a=n>=yM,[r,o]=(0,nt.useState)(null),i=(0,nt.useRef)(0),l=(0,nt.useCallback)(h=>{let f=++i.current;o(x=>x?.id===h.id?null:{...h,mode:a?"panel":"peek",opening:f})},[a]),s=(0,nt.useCallback)(()=>o(null),[]),u=(0,nt.useCallback)((h,f)=>{o(x=>x&&ep(x,h.id,h.anchor,f)&&!vM(x,h)?{...h,mode:x.mode,opening:x.opening}:x)},[]),c=(0,nt.useCallback)(h=>{o(f=>f&&f.id===h&&f.mode!=="peek"?{...f,mode:"peek"}:f)},[]);(0,nt.useLayoutEffect)(()=>{let h=a?"panel":"peek";o(f=>f&&f.mode!==h?{...f,mode:h}:f)},[a]);let[,p]=(0,nt.useReducer)(h=>h+1,0);(0,nt.useLayoutEffect)(()=>{o(h=>h&&!h.anchor.isConnected?null:h)});let d=(0,nt.useMemo)(()=>({wide:a,open:r,toggle:l,close:s,update:u,showPeek:c,recheck:p}),[a,r,l,s,u,c]);return(0,Bm.jsx)(ki.Provider,{value:d,children:(0,Bm.jsx)(Om.Provider,{value:n,children:t})})}function ep(e,t,n,a){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(a===void 0||a===e.anchor)}function vM(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function wM(e){let[t,n]=(0,nt.useState)(0);return(0,nt.useLayoutEffect)(()=>{let a=e.current;if(!a)return;let r=()=>n(Math.round(a.getBoundingClientRect().width));if(r(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(r);return o.observe(a),()=>o.disconnect()},[e]),t}var Si=S(N(),1);function zm(e){return e==="Details"?e:`Details: ${e}`}function hS({title:e,expanded:t,onToggle:n,ref:a}){let r=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,Si.jsx)("button",{ref:a,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":zm(e),onClick:r,onKeyDown:o,children:(0,Si.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Si.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Si.jsx)("path",{d:"M12 11v5.5"}),(0,Si.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var ga=S(j(),1);var wu=S(j(),1);var La=S(j(),1);var Ti=S(j(),1);var ke=S(N(),1),kM=4;function fS({block:e}){let t=It(),[n,a]=(0,Ti.useState)(new Set),[r,o]=(0,Ti.useState)(null);if(!t)return(0,ke.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((u,c)=>({photo:u,i:c})).filter(({photo:u})=>!n.has(u.url));if(!i.length)return null;let l=u=>a(c=>new Set(c).add(u)),s=i.length>=kM;return(0,ke.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,ke.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,ke.jsx)(Do,{has:i.some(({photo:u})=>u.info?.length),inline:s,children:(0,ke.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:u,i:c})=>(0,ke.jsx)(SM,{photo:u,grid:s,id:`images.${c}`,onOpen:()=>o(u),onFail:()=>l(u.url)},u.url))})}),r&&(0,ke.jsx)(_m,{photo:r,onClose:()=>o(null)})]})}function SM({photo:e,grid:t,id:n,onOpen:a,onFail:r}){let o=Xe({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,Ti.useContext)(J),l=i?(0,ke.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:p=>p.stopPropagation(),children:(0,ke.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:r}),u=(0,ke.jsxs)(ke.Fragment,{children:[e.caption&&(0,ke.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,ke.jsx)("span",{className:"hb-photo-source",children:e.source})]}),c=t?(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:s}),(0,ke.jsxs)("div",{className:"hb-photo-text",children:[(0,ke.jsx)("button",{type:"button",className:"hb-photo-label",onClick:a,children:u}),l]}),o.mark]}):(0,ke.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,ke.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:a,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,ke.jsx)("span",{className:"hb-photo-text",children:u})]}),l,o.mark]});return o.has?(0,ke.jsxs)(ke.Fragment,{children:[c,(0,ke.jsx)(ma,{peek:o.peek})]}):c}function _m({photo:e,onClose:t}){return(0,Ti.useEffect)(()=>{let n=Mo(),a=r=>{r.key!=="Escape"||!ur(n)||(r.stopImmediatePropagation(),t())};return window.addEventListener("keydown",a),()=>{window.removeEventListener("keydown",a),Ro(n)}},[t]),(0,ke.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,ke.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,ke.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,ke.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var Da=S(N(),1);function bS({photos:e,compact:t}){let[n,a]=(0,La.useState)(new Set),[r,o]=(0,La.useState)(null),[i,l]=(0,La.useState)(!1),s=(0,La.useRef)(null),u=(0,La.useRef)(null),c=(0,La.useCallback)(()=>o(null),[]);(0,La.useLayoutEffect)(()=>{let y=u.current;u.current=null,y!==null&&s.current?.querySelectorAll(".hb-collage-tile")[y]?.focus()},[i]);let p=e.filter(y=>!n.has(y.url));if(!p.length)return null;let d=t?2:3,h=p.slice(0,d),f=p.length-h.length,x=y=>a(w=>new Set(w).add(y)),v=()=>{u.current=d-1,l(!0)},m=(y,w=0)=>(0,Da.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:v,"aria-label":`Show all ${p.length} photos`,"aria-expanded":!1}:{onClick:()=>o(y),"aria-label":y.caption??"Open photo"},children:[(0,Da.jsx)("img",{src:y.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(y.url)}),w>0?(0,Da.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(y.caption||y.source)&&(0,Da.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[y.caption&&(0,Da.jsx)("span",{className:"hb-collage-caption",children:y.caption}),y.source&&(0,Da.jsx)("span",{className:"hb-collage-source",children:y.source})]})]},y.url),g=i&&f>0,b=g?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${h.length}`];return t&&b.push("hb-collage-compact"),(0,Da.jsxs)("div",{ref:s,className:b.join(" "),children:[g?p.map(y=>m(y)):h.map((y,w)=>m(y,w===h.length-1?f:0)),g&&(0,Da.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{u.current=d-1,l(!1)},children:"Fewer photos"}),r&&(0,Da.jsx)(_m,{photo:r,onClose:c})]})}var Lr=S(N(),1);function mS({title:e,meta:t,onClose:n,titleId:a,titleRef:r}){return(0,Lr.jsxs)("div",{className:"hb-info-head",children:[(0,Lr.jsxs)("div",{className:"hb-info-heading",children:[(0,Lr.jsx)("div",{className:"hb-info-title",id:a,ref:r,...r?{tabIndex:-1}:{},children:e}),t&&(0,Lr.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,Lr.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,Lr.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Lr.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var xt=S(N(),1);function tp({title:e,meta:t,info:n,compact:a,onClose:r,titleId:o,titleRef:i}){let l=(0,wu.useContext)(Ao),s=(0,wu.useContext)(sr),{collage:u,captions:c,facts:p,factsAt:d,body:h,actions:f}=(0,wu.useMemo)(()=>w2(n,s),[n,s]),x=l?l([...h,...f]):[],v=d??h.length;return(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)(mS,{title:e,meta:t,onClose:r,titleId:o,titleRef:i}),(0,xt.jsx)("div",{className:a?"hb-info-body hb-info-compact":"hb-info-body",children:(0,xt.jsx)(Hl,{children:(0,xt.jsxs)(Pd,{children:[u&&(0,xt.jsx)(bS,{photos:u,compact:a}),c&&(0,xt.jsx)("p",{className:"hb-info-captions",children:c.join(" \xB7 ")}),x.slice(0,v),p&&(0,xt.jsx)(TM,{facts:p}),x.slice(v,h.length),f.length>0&&(0,xt.jsx)("div",{className:"hb-info-actions",children:x.slice(h.length)})]})})})]})}function TM({facts:e}){return(0,xt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],a)=>(0,xt.jsxs)("div",{className:"hb-info-fact",children:[(0,xt.jsx)("dt",{children:(0,xt.jsx)(Z,{text:t})}),(0,xt.jsx)("dd",{children:(0,xt.jsx)(Z,{text:n})})]},a))})}var ku=S(N(),1),gS=14;function xS({title:e,meta:t,info:n,onClose:a}){let r=(0,ga.useRef)(null),o=(0,ga.useContext)(ki)?.open?.anchor,i=(0,ga.useRef)(o);i.current=o;let l=()=>{let u=r.current,c=i.current;if(!u||!c?.isConnected)return;let p=c.getBoundingClientRect(),d=u.getBoundingClientRect(),h=p.left+p.width/2-(d.left+u.clientLeft),f=gS,x=Math.max(d.width-gS,f);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(h,f),x))}px`)};(0,ga.useLayoutEffect)(l),(0,ga.useEffect)(()=>{window.addEventListener("scroll",l,!0),window.addEventListener("resize",l);let u=typeof ResizeObserver>"u"||!r.current?null:new ResizeObserver(l);return u?.observe(r.current),()=>{window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l),u?.disconnect()}},[]);let s=(0,ga.useRef)(a);return s.current=a,(0,ga.useEffect)(()=>{let u=Mo(),c=p=>{if(p.key!=="Escape"||!ur(u))return;let d=document.activeElement;d&&d!==document.body&&!d.closest(".hb-blocks")||(p.stopImmediatePropagation(),s.current())};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c),Ro(u)}},[]),(0,ga.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,ku.jsxs)("section",{ref:r,className:"hb-info-peek",role:"region","aria-label":zm(e),children:[(0,ku.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,ku.jsx)(tp,{title:e,meta:t,info:n,compact:!0,onClose:a})]})}var Dm=S(N(),1),NM={has:!1,mark:null,peek:null,open:()=>{}};function Xe({info:e,title:t,meta:n,id:a}){let r=(0,xa.useContext)(Ct),o=(0,xa.useContext)(Ao),i=(0,xa.useContext)(rr),l=(0,xa.useContext)(ki),s=(0,xa.useRef)(null),u=`${i??""}#${a}`,c=(0,xa.useRef)(void 0);(0,xa.useLayoutEffect)(()=>{let x=s.current,v=c.current;c.current=x,!(r||!l||!o||!l.open||!ep(l.open,u,x,v))&&(!e?.length||!x?l.close():l.update({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x},v))});let p=(0,xa.useRef)(l?.recheck);if(p.current=l?.recheck,(0,xa.useLayoutEffect)(()=>()=>p.current?.(),[]),!e?.length||r||!l||!o)return NM;let d=!!l.open&&ep(l.open,u,s.current,c.current),h=()=>{let x=s.current;x&&l.toggle({id:u,info:e,title:t,...n?{meta:n}:{},anchor:x})},f=()=>{l.close(),s.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,Dm.jsx)(hS,{ref:s,title:t,expanded:d,onToggle:h}),peek:d&&l.open?.mode==="peek"?(0,Dm.jsx)(xS,{title:t,meta:n,info:e,onClose:f}):null,open:h}}var pe=S(N(),1),np=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)},Hm=(e,t)=>e.toDateString()===t.toDateString();function AM(e,t){let n=np(e);if(Hm(n,t))return"Today";let a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(Hm(n,a))return"Tomorrow";let r=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return r>0&&r<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function CM(e,t,n){if(!Hm(np(t),n))return e[0];let a=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(r=>(r.end??r.start)>a)??e.at(-1)}function EM({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,a=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return a.has?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:a.open,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title}),a.mark]}),(0,pe.jsx)(ma,{peek:a.peek})]}):(0,pe.jsxs)("li",{title:e.place,children:[(0,pe.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,pe.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function yS({date:e,title:t,events:n,week:a,ask:r}){let{fill:o}=(0,Lm.useContext)(ue),{chatActions:i}=(0,Lm.useContext)(J),l=new Date,s=np(e),u=CM(n,e,l);return(0,pe.jsx)("div",{className:"hb-card hb-cal",children:(0,pe.jsxs)(Do,{has:n.some(c=>c.info?.length),children:[(0,pe.jsxs)("div",{className:"hb-cal-date",children:[(0,pe.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,pe.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,pe.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,pe.jsxs)("div",{className:"hb-cal-mid",children:[(0,pe.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,pe.jsx)("span",{className:"hb-cal-title",children:t}),u&&(0,pe.jsxs)("span",{className:"hb-cal-next",children:[(0,pe.jsx)("span",{className:"hb-cal-next-when",children:AM(e,l)}),(0,pe.jsx)("span",{className:"hb-cal-next-time",children:u.end?`${u.start}\u2013${u.end}`:u.start}),(0,pe.jsx)("span",{className:"hb-cal-next-title",children:u.title})]}),r&&(0,pe.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(r):void 0,children:[(0,pe.jsx)(he,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,pe.jsx)("ul",{className:"hb-cal-events",children:n.map((c,p)=>(0,pe.jsx)(EM,{event:c,id:`events.${p}`},p))}):(0,pe.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),a.length>0&&(0,pe.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:a.map(c=>{let p=np(c.date),d=[c.date===e?"is-selected":"",c.count>0?"has-events":""].filter(Boolean).join(" ");return(0,pe.jsxs)("li",{className:d,"aria-label":`${p.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${c.count} events`,children:[(0,pe.jsx)("span",{children:p.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,pe.jsx)("b",{children:p.getDate()}),(0,pe.jsx)("i",{"aria-hidden":"true"})]},c.date)})})]})})}var vS=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),ap=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function $m(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var MM=6,RM=12,BM=60,Su=0;function wS(){return Su>0}function Um(e,t){return typeof e=="string"&&vS.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function kS(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let a=[];Su++;try{e.forEach((r,o)=>{let i=t.at(o);r&&typeof r=="object"&&Um(r.type,i)||a.push(...n(r,i,0))})}finally{Su--}for(let r of a)r.type==="section"&&(r.collapsed=!1);if(!a.length){t.drop("details have no block it can draw");return}return U(a,MM,t,"blocks")}function OM(e,t,n,a){if(e!=null){if(Su>0){t.drop("details inside details are left out");return}return kS(e,t,a)}}function qe(e,t,n,a){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let r=OM(e.info,t.at("info"),n,a);if(!r)return{};let o=D(e.info_title,BM);return o?{info:r,infoTitle:o}:{info:r}}function SS(e,t,n,a,r){if(e==null)return;if(Su>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,u]of Object.entries(e)){let c=n.at(s);if(!o.has(s)){c.drop(`no such x label: ${s}`);continue}let p=kS(u,c,r);p&&i.push([s,p])}let l=U(i,RM,n,"labels");return l.length?Object.fromEntries(l):void 0}var zM=/^\d{4}-\d{2}-\d{2}$/;function TS(e){let t=M([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var NS=e=>{let t=M([e],40)?.slice(0,10);return t&&zM.test(t)?t:void 0};function AS(e,t,n,a){let r=NS(e.date??e.day);if(!r)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(te([e.events,e.items])??[]).forEach((l,s)=>{let u=M([l?.title,l?.name],80),c=TS(l?.start??l?.time);if(!u||!c){t.at("events").at(s).drop("event needs a title and a start");return}o.push(_({title:u,start:c,end:TS(l?.end),place:M([l?.place,l?.location],60),...qe(l,t.at("events").at(s),n,a)}))});let i=[];return(te([e.week])??[]).forEach(l=>{let s=NS(l?.date);s&&i.push({date:s,count:Math.max(0,L(l?.count)??0)})}),_({type:"calendar",date:r,title:M([e.title],60),events:U(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:U(i,7,t,"week"),ask:M([e.ask],120)})}function CS(e){return null}var _M=/^(\d{4})-(\d{2})-(\d{2})$/,DM=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,LM=160,HM=160,$M=600;function ES(e){if(typeof e!="string")return!1;let t=_M.exec(e)??DM.exec(e);if(!t)return!1;let[n,a,r,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,a-1,r,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===a-1&&l.getUTCDate()===r&&o<24&&i<60}function MS(e,t){let n=Ke([e.title,e.name,e.summary],LM);if(!n)return t.drop("calendar_add needs a title");let a=M([e.start,e.starts,e.date],40);if(!ES(a))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let r=M([e.end,e.ends],40);return r!==void 0&&!ES(r)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),r=void 0):r!==void 0&&UM(a,r)&&(t.at("end").drop("end is before start; left out"),r=void 0),_({type:"calendar_add",title:n,start:a,end:r,place:Ke([e.place,e.location],HM),note:Ke([e.note,e.description],$M)})}function UM(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var rp=S(j(),1);var Hr=S(N(),1);function jM(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",a=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+a).toLocaleUpperCase()}function RS({name:e,role:t,image:n,url:a}){let{remoteImages:r,openOutside:o}=(0,rp.useContext)(sr),[i,l]=(0,rp.useState)(!1);return(0,Hr.jsxs)("div",{className:"hb-person",children:[(0,Hr.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&r&&!i?(0,Hr.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):jM(e)}),(0,Hr.jsxs)("div",{className:"hb-person-words",children:[(0,Hr.jsx)("div",{className:"hb-person-name",children:a&&o?(0,Hr.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,Hr.jsx)("div",{className:"hb-person-role",children:t})]})]})}var IM=120,YM=160;function BS(e,t){let n=Ke([e.name],IM);return n?_({type:"person",name:n,role:M(Td([e.role,e.subtitle]),YM),image:au(e.image??e.photo,t,"image"),url:au(e.url,t,"url")}):t.drop("person needs a name")}var OS=S(j(),1);var vn=S(N(),1),op=5;function GM(e){return`Rated ${Math.round(e*10)/10} of ${op}`}function zS({text:e,source:t,author:n,rating:a,url:r}){let{openOutside:o}=(0,OS.useContext)(sr),i=r&&o?(0,vn.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:t}):t;return(0,vn.jsxs)("figure",{className:"hb-quote",children:[(0,vn.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,vn.jsxs)("figcaption",{className:"hb-quote-by",children:[a!==void 0&&(0,vn.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":GM(a),children:[(0,vn.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${a/op*100}%`},"aria-hidden":"true",children:"\u2605".repeat(op)}),(0,vn.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(op)})]}),(0,vn.jsx)("span",{children:n?(0,vn.jsxs)(vn.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,vn.jsxs)(vn.Fragment,{children:["\u2014 ",i]})})]})]})}var XM=600,qM=120,VM=120;function _S(e,t){let n=Ke(Td([e.text,e.quote]),XM);if(!n)return t.drop("quote needs text");let a=Ke([e.source],qM);if(!a)return t.drop("quote needs a source: the site or person it came from");let r=L(e.rating)??void 0;return e.rating!=null&&(r===void 0||r<0||r>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),r=void 0),_({type:"quote",text:n,source:a,author:M([e.author],VM),rating:r,url:au(e.url,t,"url")})}var pr=S(N(),1),KM={info:"info",tip:"spark",warn:"alert"};function DS({tone:e,title:t,text:n}){return(0,pr.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,pr.jsx)("span",{className:"hb-callout-icon",children:(0,pr.jsx)(he,{name:KM[e],size:17,stroke:2.2})}),(0,pr.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,pr.jsx)("div",{className:"hb-callout-title",children:(0,pr.jsx)(Z,{text:t})}),(0,pr.jsx)("div",{children:(0,pr.jsx)(Z,{text:n})})]})]})}var jm=S(j(),1);var LS=S(j(),1),R=S(N(),1),ip={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function HS(e){let t=ip[e]??ip.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function $S({kind:e,size:t=120}){let n=(0,LS.useId)().replace(/[^a-zA-Z0-9]/g,""),a=r=>`url(#${n}${r})`;return(0,R.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,R.jsxs)("defs",{children:[(0,R.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,R.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,R.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,R.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,R.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,R.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,R.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,R.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,R.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,R.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,R.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,R.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,R.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,R.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,R.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),FM(e,a)]})}function FM(e,t){switch(e){case"medical":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,R.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,R.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,R.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,R.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,R.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,R.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,R.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,R.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,R.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,R.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,R.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,R.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,R.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,R.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,R.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,R.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,R.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,R.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,R.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,R.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,R.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,R.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,R.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,R.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,R.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,R.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,R.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,R.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,R.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,R.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,R.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,R.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,R.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,R.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,R.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,R.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,R.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,R.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,a)=>(0,R.jsx)("path",{d:`M40 ${n} h${a===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,R.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,R.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,R.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,R.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,R.jsxs)("g",{children:[(0,R.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,R.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,R.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,R.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,R.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,R.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,R.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,R.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,R.jsxs)("g",{children:[(0,R.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,R.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,R.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,R.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(a=>(0,R.jsx)("rect",{x:34+a*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&a===2?"#f0636b":"#d8dceb"},`${n}${a}`)))]})}}var We=S(N(),1),ZM=e=>{let[t,n,a]=e.split("-").map(Number);return new Date(t,n-1,a)};function QM({item:e,compact:t,id:n}){let{fill:a}=(0,jm.useContext)(ue),{chatActions:r}=(0,jm.useContext)(J),o=Xe({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=ZM(e.date),l=(0,We.jsxs)("button",{type:"button",className:"hb-up-card",style:HS(e.kind),disabled:!r,onClick:r?()=>a(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,We.jsxs)("span",{className:"hb-up-top",children:[(0,We.jsxs)("span",{children:[(0,We.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,We.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,We.jsx)(he,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,We.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,We.jsx)($S,{kind:e.kind,size:t?36:56})]}),(0,We.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,We.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,We.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,We.jsxs)(We.Fragment,{children:[(0,We.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,We.jsx)(ma,{peek:o.peek})]}):l}function US({title:e,items:t,compact:n}){return(0,We.jsxs)("div",{className:"hb-up",children:[e&&(0,We.jsx)("div",{className:"hb-up-heading",children:e}),(0,We.jsx)(Do,{has:t.some(a=>a.info?.length),inline:n,children:(0,We.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((a,r)=>(0,We.jsx)(QM,{item:a,compact:n,id:`items.${r}`},r))})})]})}var WM=["overdue","today","soon"],PM={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function JM(e){let t=M([e],30)?.toLowerCase()??"";return t in ip?t:PM[t]??"general"}function jS(e,t,n,a){let r=[];return(te([e.items,e.events])??[]).forEach((o,i)=>{let l=M([o?.date],40)?.slice(0,10),s=M([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let u=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,c=WM.includes(o?.state)?o.state:void 0;r.push(_({date:l,title:s,kind:JM(o?.kind),time:M([o?.time],20),amount:Or([o?.amount],20),source:u,ask:M([o?.ask],160),state:c,stateText:c?M([o?.stateText],40):void 0,...qe(o,t.at("items").at(i),n,a)}))}),r.length?_({type:"upnext",title:M([e.title],60),items:U(r,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var Ni=S(N(),1),Im=e=>`${Math.round(e)}\xB0`;function IS({temp:e,place:t,condition:n,high:a,low:r}){let o=[a!==void 0?`High ${Im(a)}`:null,r!==void 0?`${Im(r)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,Ni.jsxs)("div",{className:"hb-card hb-weather",children:[(0,Ni.jsx)("span",{className:"hb-weather-temp",children:Im(e)}),(0,Ni.jsxs)("span",{className:"hb-weather-text",children:[(0,Ni.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,Ni.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function YS(e,t){let n=L(e.temp),a=M([e.place,e.city],80);return n===null||!a?(t.drop("weather needs a temp and a place"),null):_({type:"weather",temp:n,place:a,condition:M([e.condition,e.sky],40),high:L(e.high)??void 0,low:L(e.low)??void 0})}var ya=S(j(),1);var Bt=S(N(),1);function e8(e){return typeof e.value=="number"&&!e.unit&&Number.isInteger(e.value)&&e.value>=1800&&e.value<=2100}var t8=/^[$₹€£¥]$/;function GS(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(e8(e))return String(e.value);let n=!t&&Math.abs(e.value)>=cu;if(n&&e.unit&&t8.test(e.unit))return C(e.value,e.unit);let a=So(e.value,e.unit);if(a!==null)return a;let r=n?C(e.value):Yt(e.value,{digits:Math.abs(e.value)>=1e3?0:1});return e.unit==="%"||e.unit?.startsWith("/")?`${r}${e.unit}`:e.unit?`${r} ${e.unit}`:r}function Gl({item:e,trendColour:t,mark:n,onTap:a}){let r=GS(e),o=GS(e,{full:!0}),i=Cd(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,u=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":""].filter(Boolean).join(" ");return(0,Bt.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:a,children:[(0,Bt.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Bt.jsx)("div",{className:u,title:o!==r?o:void 0,children:r}),i&&(0,Bt.jsx)("div",{className:a8(e),children:i}),e.trend&&(0,Bt.jsx)(r8,{values:e.trend,colour:t}),n]})}function n8({item:e,trendColour:t,id:n}){let a=Xe({info:e.info,title:e.infoTitle??e.label,id:n});return a.has?(0,Bt.jsxs)(Bt.Fragment,{children:[(0,Bt.jsx)(Gl,{item:e,trendColour:t,mark:a.mark,onTap:a.open}),(0,Bt.jsx)(ma,{peek:a.peek})]}):(0,Bt.jsx)(Gl,{item:e,trendColour:t})}function VS({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Bt.jsx)(Do,{has:e.some(n=>n.info?.length),children:(0,Bt.jsx)("div",{className:"hb-kpis",children:e.map((n,a)=>(0,Bt.jsx)(n8,{item:n,trendColour:t?oe(a):void 0,id:`items.${a}`},a))})})}function a8(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var KS=120,Ym=28,XS=2;function r8({values:e,colour:t}){return(0,Bt.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${KS} ${Ym}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Bt.jsx)("path",{d:o8(e),style:t?{stroke:t}:void 0})})}function o8(e){let t=e.filter(u=>u!==null);if(!t.length)return"";let n=Math.min(...t),a=Math.max(...t),r=Ym-2*XS,o=u=>a===n?Ym/2:XS+(1-(u-n)/(a-n))*r,i=u=>u/(e.length-1)*KS,l="",s=!1;return e.forEach((u,c)=>{if(u===null){s=!1;return}l+=`${s?"L":"M"}${qS(i(c))} ${qS(o(u))}`,s=!0}),l}function qS(e){return Math.round(e*10)/10}var Gm=S(j(),1);var qt=S(N(),1);function i8({item:e,index:t}){let{externalResources:n}=(0,Gm.useContext)(J),a=e.url&&n?(0,qt.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,qt.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,qt.jsxs)("li",{className:"hb-source-row",children:[(0,qt.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),a,e.kind&&(0,qt.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,qt.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,qt.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Xl({text:e,url:t,title:n,items:a}){let{externalResources:r}=(0,Gm.useContext)(J);return a?.length?(0,qt.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,qt.jsx)("div",{className:"hb-source-head",children:n}),(0,qt.jsx)("ol",{className:"hb-source-rows",children:a.map((o,i)=>(0,qt.jsx)(i8,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?r?(0,qt.jsx)("div",{className:"hb-source",children:(0,qt.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,qt.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,qt.jsx)("div",{className:"hb-source",children:e}):null}var sT=S(j(),1);var Ot=S(j(),1);function Ai(e){return!e||e==="\u2013"}function $r(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let a=Number(n[2]);return n[1]==="-"?-a:a}function FS(e,t){let n=e.map((r,o)=>o);if(!t)return n;let a=t.direction==="up"?1:-1;return n.sort((r,o)=>{let i=e[r][t.column]??"",l=e[o][t.column]??"";return Ai(i)||Ai(l)?l8(i,l):a*s8(i,l)})}function l8(e,t){let n=Ai(e),a=Ai(t);return n&&a?0:n?1:-1}function s8(e,t){let n=$r(e),a=$r(t);return n!==null&&a!==null?n-a:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function ZS(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function lp(e,t){let n=e.map(a=>a[t]??"").filter(a=>!Ai(a));return n.length>0&&n.every(a=>$r(a)!==null)}function sp(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function Ha(e,t){return e?e.value===void 0?e.text:["number","currency","percent","bar"].includes(t.kind)?Xm(e.value,t):e.text:"\u2013"}function Xm(e,t){let n=t.unit??(t.kind==="percent"?"%":""),a=Math.abs(e),r=a&&a<1e-12?String(a):n.startsWith("\u20B9")?ou(a,12):Yt(a,{digits:12}),o=e<0?"-":"";return/^[$₹€£¥]/.test(n)?o+n[0]+r+(n.slice(1)==="Cr"?" Cr":n.slice(1)):o+r+(n&&n!=="%"?` ${n}`:n)}function QS(e,t){if(!lp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!Ai(o)),a=n.every(o=>o.endsWith("%")),r=n.every(o=>/^[-+−]/.test(o)||$r(o)===0);return a||r}function WS(e){let t=$r(e);return t===null||t===0?null:t>0?"up":"down"}function PS(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var u8=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function JS(e){let t=u8.exec(e.trim());if(!t)return null;let[,n,a,r,o=""]=t;if(!a&&!r.includes(","))return null;let i=Number(r.replace(/,/g,"")+o);if(i<cu)return null;let l=n==="-"||n==="\u2212"?-i:i,s=a||void 0,u=n==="+"?"+":"";return{short:u+C(l,s),full:u+C(l,s,{full:!0})}}function c8(e,t){let n=[];for(let a of t){let r=e.cells[a.id];r&&(n.push(r.text,Ha(r,a)),r.value!==void 0&&n.push(String(r.value)))}for(let a of e.sources)n.push(a.label);return n.filter(Boolean).join(" ")}function eT(e,t,n){let a=n.trim().toLowerCase();return a?c8(e,t).toLowerCase().includes(a):!0}function hr(e,t){return JSON.stringify([t.map(n=>{let a=e.cells[n.id];return a?[n.id,a.text,a.value??null,a.url??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function tT(e,t,n){if(!n.length)return n;let a=new Set(e.map(r=>hr(r,t)));return n.filter(r=>a.has(r))}function qm(e,t,n){let a=new Set(n);return e.filter(r=>a.has(hr(r,t)))}function d8(e,t){let n=e.sources.map(o=>o.label).join(", "),a=t.some(o=>o.kind==="sources"),r=t.map(o=>o.kind==="sources"?n||Ha(void 0,o):Ha(e.cells[o.id],o));return!a&&n&&r.push(`[${n}]`),r.join(" | ")}function nT(e,t,n,a){let r=qm(n,t,a);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...r.map(o=>d8(o,t))].join(`
`)}var p8=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function fr(e,t){return e>>>t|e<<32-t}function h8(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let a=new DataView(n.buffer),r=t.length*8;a.setUint32(n.length-8,Math.floor(r/4294967296)),a.setUint32(n.length-4,r>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let v=0;v<16;v++)i[v]=a.getUint32(l+v*4);for(let v=16;v<64;v++){let m=i[v-15],g=i[v-2],b=fr(m,7)^fr(m,18)^m>>>3,y=fr(g,17)^fr(g,19)^g>>>10;i[v]=i[v-16]+b+i[v-7]+y>>>0}let s=o[0],u=o[1],c=o[2],p=o[3],d=o[4],h=o[5],f=o[6],x=o[7];for(let v=0;v<64;v++){let m=fr(d,6)^fr(d,11)^fr(d,25),g=d&h^~d&f,b=x+m+g+p8[v]+i[v]>>>0,y=fr(s,2)^fr(s,13)^fr(s,22),w=s&u^s&c^u&c,k=y+w>>>0;x=f,f=h,h=d,d=p+b>>>0,p=c,c=u,u=s,s=b+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+u>>>0,o[2]=o[2]+c>>>0,o[3]=o[3]+p>>>0,o[4]=o[4]+d>>>0,o[5]=o[5]+h>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function aT(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(a=>{let r=n.cells[a.id];return r?[r.text,r.value??null,r.url??null,r.tone??null]:null}),n.sources.map(a=>[a.label,a.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${h8(JSON.stringify(t))}`}function rT(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),a=[];return e.rows.forEach((r,o)=>{n.has(hr(r,e.columns))&&a.push(o)}),a.length===0?null:{kind:"sentRows",version:1,table:aT(e),rows:a}}function oT(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==aT(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let a=[],r=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=r)return null;a.push(l),r=l}let o=new Set(a.map(l=>hr(t.rows[l],t.columns))),i=new Set(a);for(let l=0;l<t.rows.length;l++)if(o.has(hr(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:a}}var V=S(N(),1),up=10;function f8(e){let t=e.map(r=>{let[o,i]=String(r).split("e"),l=(o.split(".")[1]?.length??0)-Number(i??0);return{units:BigInt(o.replace(".","")),scale:l}}),n=Math.max(...t.map(r=>r.scale));return+`${t.reduce((r,o)=>r+o.units*10n**BigInt(n-o.scale),0n)}e${-n}`}function b8(e,t,n,a){let r=[],o=new Map;for(let p of e){let d=p.cells[t.id];if(d?.value!==void 0)r.push(d.value);else{let h=d?.gap??"missing";o.set(h,(o.get(h)??0)+1)}}let i=r.length,l=!i||o.has("conflict"),s={sum:"Total",avg:"Average",min:"Minimum",max:"Maximum",count:"Count"}[n.op],u=a?`Filter \u201C${a}\u201D`:"All rows";if(l||o.size){let p=[...o].map(([h,f])=>`${f} ${h}`).join(", ")||"no matches";u+=`; ${i} of ${e.length}, ${e.length-i} omitted (${p})`;let d=l?"Withheld":"Subtotal";s=n.op==="sum"?l?"Withheld \xB7 Sum":d:`${d} \xB7 ${s}`}else n.label!==t.label&&n.label!==s&&(s=`${n.label} \xB7 ${s}`);let c="";if(n.op==="count")c=`: ${i}`;else if(!l){let p=f8(r),d={sum:p,avg:p/i,min:Math.min(...r),max:Math.max(...r)}[n.op];c=`: ${Xm(d,t)}`}return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("span",{className:"hb-table-aggregate-label",children:s}),c," (",u,")"]})}function m8(e){return e?"Send":"Select"}function iT(e){let{caption:t,columns:n,rows:a,filterable:r,page:o,aggregates:i,interactive:l,path:s}=e,u=(0,Ot.useContext)(gi),c=(0,Ot.useContext)(zr),p=u!==null&&l&&typeof s=="string"&&s.length>0?s:null,d=(0,Ot.useSyncExternalStore)(u?.subscribe??T2,()=>p!==null&&u!==null?u.getRecord(p):null,()=>null),h=p!==null?oT(d??c?.read(p),e):null,f=new Set(h?.rows??[]),[x,v]=(0,Ot.useState)(""),[m,g]=(0,Ot.useState)(o),[b,y]=(0,Ot.useState)([]),[w,k]=(0,Ot.useState)(null),T=(0,Ot.useRef)(0),{send:B}=(0,Ot.useContext)(ue),{chatActions:O}=(0,Ot.useContext)(J),E=tT(a,n,b);E.length!==b.length&&y(E);let H=r||l,$=(0,Ot.useMemo)(()=>H?a.filter(fe=>eT(fe,n,x)):a,[a,n,x,H]),A=Math.max(1,Math.ceil($.length/up)),Y=Math.min(m,A),xe=$.slice((Y-1)*up,Y*up),je=(0,Ot.useMemo)(()=>{let fe=new Map,Dn=new Map;for(let Ta of a){let ja=hr(Ta,n),Qn=fe.get(ja)??0;fe.set(ja,Qn+1),Dn.set(Ta,`${ja}#${Qn}`)}return Dn},[a,n]),I=qm(a,n,b),F=nT(t,n,a,b),Ft=n.length+(l?1:0),Ua=a.some(fe=>fe.info?.length);return(0,V.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[(0,V.jsx)("div",{className:"hb-table-x",children:(0,V.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,V.jsx)("caption",{className:"hb-table-caption",children:t}),(0,V.jsx)("thead",{children:(0,V.jsxs)("tr",{children:[l&&(0,V.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((fe,Dn)=>(0,V.jsx)("th",{scope:"col",className:lT(fe.align,Ua&&Dn===0),children:fe.label},fe.id))]})}),(0,V.jsxs)("tbody",{children:[xe.map((fe,Dn)=>{let Ta=hr(fe,n),ja=n[0]?Ha(fe.cells[n[0].id],n[0]):"";return(0,V.jsx)(g8,{row:fe,rows:a,columns:n,id:`rows.${a.indexOf(fe)}`,first:ja,span:Ft,sticky:Ua,previouslySent:f.has(a.indexOf(fe)),pick:l?{checked:b.includes(Ta),onChange:()=>y(Qn=>Qn.includes(Ta)?Qn.filter(Up=>Up!==Ta):[...Qn,Ta]),label:`Select row ${ja||`#${(Y-1)*up+Dn+1}`}`}:null},je.get(fe)??hr(fe,n))}),!xe.length&&(0,V.jsx)("tr",{children:(0,V.jsx)("td",{colSpan:Ft,className:"hb-table-empty-cell",children:H&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,V.jsx)("tfoot",{children:(0,V.jsxs)("tr",{children:[l&&(0,V.jsx)("td",{className:"hb-pick"}),n.map(fe=>(0,V.jsx)("td",{children:i.filter(Dn=>Dn.column===fe.id).map((Dn,Ta)=>(0,V.jsx)("div",{children:b8($,fe,Dn,H?x.trim():"")},Ta))},fe.id))]})})]})}),(H||A>1||l)&&(0,V.jsxs)("div",{className:"hb-table-tools",children:[H&&(0,V.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:fe=>{v(fe.target.value),g(1)}}),l&&(0,V.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:O?I.length?F:"Tick a row, then send it":"No chat here.","aria-label":I.length?`Send ${I.length} selected ${I.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!O||!I.length,onClick:async()=>{if(!O||!I.length)return;let fe=p!==null?rT(e,b):null,Dn=u!==null&&p!==null&&fe!==null?u.begin(p,fe):null,Ta=++T.current;k({text:F,where:"pending"});let ja="unknown";try{let Qn=await B(F,{force:!0});typeof Qn=="string"&&Object.prototype.hasOwnProperty.call(Oa,Qn)&&(ja=Qn)}catch{}u!==null&&Dn!==null&&u.finish(Dn,ja,c!==null?(Qn,Up)=>{c.edit(Qn,Up)}:void 0),Ta===T.current&&k({text:F,where:ja})},children:[(0,V.jsx)(he,{name:"spark",size:14,stroke:2.2}),(0,V.jsx)("span",{className:"hb-pill-label",children:m8(I.length)})]}),A>1&&(0,V.jsxs)("div",{className:"hb-table-pages",children:[(0,V.jsx)("button",{type:"button",disabled:Y===1,onClick:()=>g(Math.max(1,Y-1)),"aria-label":"Previous page",children:"\u2039"}),(0,V.jsxs)("span",{children:["Page ",Y," of ",A]}),(0,V.jsx)("button",{type:"button",disabled:Y===A,onClick:()=>g(Math.min(A,Y+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,V.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:O?w&&w.text===F?w.where==="pending"?"Pending\u2026":Oa[w.where]:"":"Sending unavailable in this view."})]})}function lT(e,t,n=!1){let a=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return a.length?a.join(" "):void 0}function g8({row:e,rows:t,columns:n,id:a,first:r,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:u}=(0,Ot.useContext)(J),c=Xe({info:e.info,title:e.infoTitle??r,id:a}),p=d=>{d.target.closest("a, button, input, .hb-pick")||c.open()};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("tr",{className:c.has?"hb-table-row-open":void 0,onClick:c.has?p:void 0,children:[l&&(0,V.jsx)("td",{className:"hb-pick",children:(0,V.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((d,h)=>(0,V.jsxs)("td",{className:lT(d.align,i&&h===0,sp(e.cells[d.id]?.text??"",d.kind)),children:[d.kind==="sources"?(0,V.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((f,x)=>u&&f.url?(0,V.jsx)("a",{href:f.url,target:"_blank",rel:"noreferrer",children:f.label},x):(0,V.jsx)("span",{children:f.label},x)):(0,V.jsx)("span",{className:"hb-table-empty",children:Ha(void 0,d)})}):d.kind==="bar"?(0,V.jsxs)("span",{className:"hb-table-bar",children:[(0,V.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(e.cells[d.id]?.value??0)/(d.max??Math.max(1,...t.map(f=>f.cells[d.id]?.value??0)))*100))}%`}}),(0,V.jsx)("span",{className:"hb-table-bar-value",children:Ha(e.cells[d.id],d)})]}):d.kind==="badge"?(0,V.jsx)("span",{className:`hb-chip hb-chip-${e.cells[d.id]?.tone??d.tone??"plain"}`,children:Ha(e.cells[d.id],d)}):d.kind==="link"&&u&&e.cells[d.id]?.url?(0,V.jsx)("a",{href:e.cells[d.id].url,target:"_blank",rel:"noreferrer",children:Ha(e.cells[d.id],d)}):(0,V.jsx)("span",{children:Ha(e.cells[d.id],d)}),h===0&&s&&(0,V.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${r||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),h===0&&e.sources.length>0&&d.kind!=="sources"&&(0,V.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(f=>f.label).join(", ")}`,children:"\u2022"}),h===0&&c.mark]},d.id))]}),c.peek&&(0,V.jsx)("tr",{className:"hb-info-peek-row",children:(0,V.jsx)("td",{colSpan:o,children:c.peek})})]})}var $e=S(N(),1),x8=3;function cp(e){if("structured"in e&&e.structured)return(0,$e.jsx)(iT,{...e});let{columns:t,rows:n,highlight:a,caption:r}=e,[o,i]=(0,sT.useState)(null),l=FS(n,o),s=a&&"row"in a?a.row:-1,u=a&&"column"in a?a.column:-1,c=t.map((v,m)=>lp(n,m)),p=t.map((v,m)=>QS(n,m)),d=t.map((v,m)=>p[m]?v8(n,m):0),h=n.length>=x8,f=t.every(v=>!v.trim()),x=(v,m,g="")=>[c[v]?"hb-num":"",v===0?"hb-first":"",v===u?"hb-best-col":"",sp(m)?"hb-wrap":"",g].filter(Boolean).join(" ");return(0,$e.jsxs)("div",{className:"hb-card hb-table-card",children:[r&&(0,$e.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,$e.jsx)(Z,{text:r})}),(0,$e.jsx)("div",{className:"hb-table-scroll",children:(0,$e.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!f&&(0,$e.jsx)("thead",{children:(0,$e.jsx)("tr",{children:t.map((v,m)=>(0,$e.jsx)("th",{"aria-sort":k8(o,m),className:x(m,v,o?.column===m?"hb-sorted":""),children:(0,$e.jsxs)("button",{type:"button",onClick:()=>i(ZS(o,m)),children:[(0,$e.jsx)("span",{children:v}),(0,$e.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:w8(o,m)}),m===u&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},m))})}),(0,$e.jsxs)("tbody",{children:[!n.length&&(0,$e.jsx)("tr",{children:(0,$e.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(v=>(0,$e.jsx)("tr",{className:v===s?"hb-best":void 0,children:n[v].map((m,g)=>{let b=JS(m),y=p[g]?WS(m):null,w=p[g]&&h?$r(m):null;return(0,$e.jsxs)("td",{className:x(g,m,y?`hb-${y}`:""),title:b?.full,children:[w!==null&&(0,$e.jsx)(y8,{value:w,largest:d[g]}),b?b.short:(0,$e.jsx)(Z,{text:m}),g===0&&v===s&&(0,$e.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},g)})},v))]})]})})]})}function y8({value:e,largest:t}){let{left:n,width:a}=PS(e,t);return(0,$e.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,$e.jsx)("span",{className:"hb-mini-zero"}),(0,$e.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${a}%`}})]})}function v8(e,t){return Math.max(0,...e.map(n=>Math.abs($r(n[t])??0)))}function w8(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function k8(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var S8="divided by zero",dT="non-finite result",dp="unknown reference",T8="unknown operator",Lo="wrong operand type",Tu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},Dj=Object.keys(Tu),N8=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,uT=new Set(["__proto__","prototype","constructor"]),A8=200,C8=6,at=e=>({value:e,error:null}),nn=e=>({value:null,error:e});function pp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ql(e){return typeof e=="number"&&isFinite(e)}function hp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,a]=t;return uT.has(n)||uT.has(a)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&N8.test(a)}function Vm(e,t=[]){if(!pp(e))return t;if(typeof e.get=="string"){let a=e.get;return a.startsWith("computed.")&&t.push(a.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let a of n)Vm(a,t);return t}function fp(e,t=0){if(t>C8)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=A8?null:"string too long";if(!pp(e))return"not an expression";if("get"in e)return hp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(Tu,n))return"unknown operator";let a=e.args;if(!Array.isArray(a)||a.length!==Tu[n])return"wrong arity";for(let r of a){let o=fp(r,t+1);if(o)return o}return null}function Ci(e,t,n){if(e===null)return at(null);if(typeof e=="boolean"||typeof e=="string")return at(e);if(typeof e=="number")return isFinite(e)?at(e):nn(dT);if(!pp(e))return nn(Lo);if("get"in e)return E8(e.get,t,n);let a=e.op;if(typeof a!="string"||!Object.hasOwn(Tu,a))return nn(T8);let r=e.args,o=Tu[a];if(!Array.isArray(r)||r.length!==o)return nn(Lo);let i=l=>Ci(r[l],t,n);switch(a){case"add":case"sub":case"mul":case"div":return M8(a,i(0),i(1));case"eq":return R8(i(0),i(1));case"lt":case"lte":return B8(a,i(0),i(1));case"and":case"or":return O8(a,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?at(null):typeof l.value!="boolean"?nn(Lo):at(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?at(null):typeof l.value!="boolean"?nn(Lo):i(l.value?1:2)}}}function E8(e,t,n){if(!hp(e))return nn(dp);let[a,r]=e.split(".");if(a==="computed"&&n){let l=n(r);if(l)return l}let o=a==="data"?t.data:a==="state"?t.state:a==="computed"?t.computed:t.item;if(!pp(o)||!Object.hasOwn(o,r))return nn(dp);let i=o[r];return i===void 0?nn(dp):at(i)}function M8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return at(null);if(!ql(t.value)||!ql(n.value))return nn(Lo);if(e==="div"&&n.value===0)return nn(S8);let a=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(a)?at(a):nn(dT)}function R8(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?at(null):ql(e.value)&&ql(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?at(e.value===t.value):cT(e.value)&&cT(t.value)?at(!1):at(null)}function B8(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return at(null);let a=ql(t.value)&&ql(n.value),r=typeof t.value=="string"&&typeof n.value=="string";if(!a&&!r)return nn(Lo);let o=t.value,i=n.value;return at(e==="lt"?o<i:o<=i)}function O8(e,t,n){return t.error?t:t.value===null?at(null):typeof t.value!="boolean"?nn(Lo):e==="and"&&!t.value?at(!1):e==="or"&&t.value?at(!0):n.error?n:n.value===null?at(null):typeof n.value!="boolean"?nn(Lo):at(e==="and"?t.value&&n.value:t.value||n.value)}function cT(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function pT(e,t){let n={},a={},r=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:a[i]};if(r.has(i))return nn(dp);r.add(i);let l=Ci(e[i],{...t,computed:n},o);return r.delete(i),n[i]=l.value,a[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:a}}var z8=200;function mp(e,t,n=0,a){let r=lu(e?.kind),o;if(r==="gauge")o=L8(e,t);else if(r==="box")o=H8(e,t);else if(r==="treemap")o=$8(e,t);else{let l=r==="scatter"||r==="waterfall";if(o=l?D8(e,r,t):_8(e),!o)return l?null:t.drop("chart needs x labels and at least one series");r==="bubble"&&U8(e,o),r==="bullet"&&hT(e,o)}if(!o)return null;let i=a?SS(e?.point_info,Hd(o),t.at("point_info"),n,a):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function bp(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${qb(n,t-1).trimEnd()}\u2026`:n}function _8(e){let t=Array.isArray(e.series)?e.series:[],n=lu(e.kind),a=typeof e.unit=="string"?e.unit:void 0,r=n==="range",o=t;if(r&&Array.isArray(e.points)){let u=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(u.points)&&!Array.isArray(u.low)&&!Array.isArray(u.high)&&(o=[{...u,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(u=>u&&(Array.isArray(u.data)||r&&(Array.isArray(u.low)||Array.isArray(u.high)||Array.isArray(u.points)))).slice(0,Ld(n)).map((u,c)=>r?K8(u,i):Y8(u,c,n,a));if(r&&!i.length&&l[0]?.span?.length){let u=o[0]?.points;i=l[0].span.map((c,p)=>{let d=Array.isArray(u)?u[p]:void 0,h=d&&typeof d=="object"?d.label??d.x:void 0;return h==null?`Point ${p+1}`:String(h)})}if(!i.length||!l.length||l.every(u=>u.data.every(c=>c===null)))return null;if(n==="pie"||n==="donut"){let u=Zk(i,l[0].data);if(!u.x.length)return null;i=u.x,l=[{...l[0],data:u.data}]}let s=Vl(e,n,i,l,a);return(n==="pie"||n==="donut")&&I8(s,e,i),s}function D8(e,t,n){let a=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=a[0]&&typeof a[0]=="object"?a[0]:{};Array.isArray(l.points)||(a=[{...l,points:e.points},...a.slice(1)])}if(!a.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let r=U(a,Ld(t),n,`${t} series`).map((l,s)=>t==="scatter"?G8(l,s,n):q8(l,n));if(t==="scatter")return su(r).length?Vl(e,t,[],r,e.unit):n.drop("scatter needs a point with a number on both scales");let o=r[0].points??[];if($d(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return Vl(e,t,i,r,e.unit)}function L8(e,t){let n=Array.isArray(e.series)?e.series:[],a=n[0]&&typeof n[0]=="object"?n[0]:null,r=a&&Array.isArray(a.data)?a.data:null,o=r?r.map(l=>L(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=Vl(e,"gauge",[],[{data:[o]}],e.unit);return hT(e,i),i}function H8(e,t){let n=Array.isArray(e.series)?e.series:[],a=Array.isArray(e.x)?e.x.map(String):[],r=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>L(l)).filter(l=>l!==null),label:a[i]})).filter(o=>o.data.length).slice(0,Ld("box"));return r.length?Vl(e,"box",r.map((o,i)=>o.label??o.name??`Group ${i+1}`),r.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function $8(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let r=(Array.isArray(e.series)?e.series:[]).find(c=>c&&Array.isArray(c.data)),o=n.map((c,p)=>L(r?.data?.[p])),i=Array.isArray(e.change)?n.map((c,p)=>L(e.change[p])):null;i&&!i.some(c=>c!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(c=>c!==null&&c<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(c=>c!==null&&c>0))&&(o=i.map(c=>c===null?null:Math.abs(c)),s="move"),!o||!o.some(c=>c!==null&&c>0))return t.drop("a treemap needs a positive size or a change");let u=Vl(e,"treemap",n,[{name:typeof r?.name=="string"?r.name:void 0,data:o}],e.unit);return i&&(u.change=i,u.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(u.sizeBy=s)),u}function U8(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((a,r)=>bp(e.labels[r],40)??"");n.some(Boolean)&&(t.labels=n)}function hT(e,t){for(let n of["min","max","target"]){let a=L(e[n]);a!==null&&(t[n]=a)}if(Array.isArray(e.bands)){let n=e.bands.map(a=>L(a)).filter(a=>a!==null);n.length&&(t.bands=n)}}function Vl(e,t,n,a,r){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:a,unit:typeof r=="string"?r:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=bp(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=bp(e.xLabel,40),s=bp(e.yLabel,40),u=hi(o);if(l&&u!=="hbar"&&(o.xLabel=l),s&&u!=="hbar"&&(o.yLabel=s),u==="hbar"){let c=l??s;c&&(o.xLabel=c)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&j8(o),o}function j8(e){let t=e.series[0]?.data??[],n=e.x.map((a,r)=>r).sort((a,r)=>{let o=t[a]??null,i=t[r]??null;return o===null&&i===null?a-r:o===null?1:i===null?-1:i-o||a-r});e.x=n.map(a=>e.x[a]),e.series=e.series.map(a=>({...a,data:n.map(r=>a.data[r]??null)}))}function I8(e,t,n){let a=t.center;if(a&&typeof a=="object"){let i=typeof a.label=="string"?a.label.trim().slice(0,24):"",l=typeof a.value=="string"?a.value.trim().slice(0,12):typeof a.value=="number"&&isFinite(a.value)?String(a.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let r=t.x[t.highlight];if(typeof r>"u")return;let o=n.indexOf(String(r));o<0||(e.highlight=o)}function Y8(e,t,n,a){let r=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let u=L(s);return u!==null&&n==="histogram"&&u<0?null:u}),i=typeof e.unit=="string"?e.unit:void 0,l=Fk(n,t,i,e.axis,a);return{name:r,data:o,unit:i,right:l}}function G8(e,t,n){let a=Array.isArray(e?.points)?e.points:[],r=U(a,z8,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=X8(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function X8(e,t){let n=L(e?.x);return n===null?t.drop("a point needs a number on both scales"):_({x:n,y:L(e?.y),label:D(e?.label,40)})}function q8(e,t){let a=(Array.isArray(e?.points)?e.points:[]).flatMap((r,o)=>{let i=V8(r,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function V8(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):_({label:D(e.label,40),value:L(e.value),total:e.total===!0?!0:void 0})}function K8(e,t){let n=Array.isArray(e.points)?e.points:null,a=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),r=a?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:r},(d,h)=>{let f=a&&n[h]&&typeof n[h]=="object"?n[h]:null,x=L(a?f?.low:o[h]),v=L(a?f?.high:i[h]),m=L(a?f?.now:l[h]);return x===null||v===null?{low:null,high:null,now:m}:x<=v?{low:x,high:v,now:m}:{low:v,high:x,now:m}}),u=s.map(d=>d.low!==null&&d.high!==null?(d.low+d.high)/2:d.now),c=typeof e.name=="string"?e.name:void 0,p=typeof e.unit=="string"?e.unit:void 0;return{name:c,data:u,unit:p,right:!1,span:s}}var F8=2,Z8=60,Q8=1e15;function fT(e){let t=L(e.value);t===null&&(t=D(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,a="previous"in e,r=W8(e.change_unit,n,a),o=a?P8(e.previous,t,r):L(e.change);o!==null&&Math.abs(o)>=Q8&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:r};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=J8(e.trend);return l&&(i.trend=l),i}function W8(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function P8(e,t,n){let a=L(e);if(a===null||typeof t!="number")return null;let r=t-a;return n==="pt"?r:a===0?null:r/Math.abs(a)*100}function J8(e){if(!Array.isArray(e))return;let t=e.slice(-Z8).map(a=>L(a));return t.filter(a=>a!==null).length>=F8?t:void 0}function bT(e,t,n,a){if(!Array.isArray(e.items))return t.drop("kpis needs items");let r=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}r.push({...fT(o),...qe(o,t.at("items").at(i),n,a)})}),r.length?{type:"kpis",items:U(r,4,t,"items")}:t.drop("kpis has no item with a label")}function gp(e,t){let n=M([e.label,e.title],40);return n?{type:"stat",...fT({...e,label:n})}:t.drop("stat needs a label")}var eR=["web","file","tool","derived"],mT=32,tR=/^(\d{4}-\d{2}-\d{2})/;function Ho(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function nR(e){let t=Ho(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function aR(e,t){let n=Ho(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let a=eR.find(s=>s===e?.kind),r=tR.exec(Ho(e?.accessed,32)??"")?.[1],o={label:n},i=nR(e?.url),l=Ho(e?.note,160);return i&&(o.url=i),a&&(o.kind=a),r&&(o.accessed=r),l&&(o.note=l),o}function xp(e,t){let n=Ho(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((u,c)=>aR(u,t.at("items").at(c))).filter(u=>u!==null).slice(0,mT);if(e.items.length>mT&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let a=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Ho(l.name??l.title??l.label,80)&&a.push(l);let r=Ho(e.text,500)??"";if(r||(r=a.map(l=>Ho(l.name??l.title??l.label,80)).join(" \xB7 ")),!r)return t.drop("source needs text");let i=[e.url,...a.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:r,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var Fm=8,Zm=30,Qm=500,rR=["text","number","currency","percent","date","badge","link","bar","sources"],oR=["sum","avg","min","max","count"],yT=["accent","good","warn","neutral"];function an(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Nu(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function vT(e){let t=Nu(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function gT(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let a=an(n)?M([n.label,n.name,n.title],40):Nu(n,40);if(!a)continue;let r={label:a},o=vT(an(n)?n.url:void 0);o&&(r.url=o),t.push(r)}return t}function iR(e,t){let n=Array.isArray(e)?e.slice(0,Fm):[],a=new Set,r=n.map((o,i)=>{if(!an(o))return{id:`c${i}`,label:Nu(o,40)??`Column ${i+1}`,kind:"text"};let l=M([o.label,o.title,o.name,o.id],1/0)??`Column ${i+1}`,s=vp(o.id??o.key)||`c${i}`;a.has(s)&&(s=`${s}-${i}`),a.add(s);let u={id:s,label:l,kind:rR.find(f=>f===o.kind)??"text"},c=["left","right","center"].find(f=>f===o.align),p=yT.find(f=>f===o.tone),d=L(o.max),h=Nu(o.unit,1/0);return c&&(u.align=c),p&&(u.tone=p),d!==null&&d>0&&(u.max=d),h&&(u.unit=h),u});return Array.isArray(e)&&e.length>Fm&&t.drop("table keeps 8 columns"),r}function Wm(e,t){if(an(e)){let r=L(e.value??e.number),i={text:Ke([e.text,e.label,e.value],Qm)??""};r!==null&&(i.value=r);let l=vT(e.url??e.href);l&&(i.url=l);let s=yT.find(u=>u===e.tone);return s&&(i.tone=s),i.text||i.value!==void 0?i:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=Nu(e,1/0),a=n&&vo(n,Qm);return a?{text:a}:null}function vp(e){return typeof e=="string"?e.trim().replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase():""}function lR(e){if(typeof e=="string"){let t=/^[ \t\r\n]*([+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]+)?)[ \t\r\n]*$/.exec(e);if(!t)return"unreadable";let n=t[1].replaceAll(",",""),[a,r]=n.split(".");if(Math.abs(Number(a))===Number.MAX_SAFE_INTEGER&&/[1-9]/.test(r??""))return"unreadable";e=Number(n)}return typeof e=="number"&&Math.abs(e)<=Number.MAX_SAFE_INTEGER?e:"unreadable"}function yp(e){return{text:e,gap:e}}function sR(e,t){let n=new Set,a;for(let i of e){let l=an(i)?["value","number"].filter(s=>Object.hasOwn(i,s)).map(s=>i[s]):[];for(let s of l.length?l:[i])s!==null&&(n.add(lR(s)),a??=i)}if(n.size>1)return yp("conflict");let[r]=n;if(r===void 0)return yp(e.length?"null":"missing");if(r==="unreadable")return yp(r);let o=Wm(a,t);return{...o,text:o?.text||String(r),value:r}}function uR(e,t,n,a){let r=Object.create(null),o=an(e)?e.sources??e.sourceIds:void 0,i=gT(o),l=an(e)&&Object.hasOwn(e,"cells")?e.cells:{},s=[...Object.entries(an(l)?l:{}),...Object.entries(an(e)?e:{}).filter(([u])=>u!=="cells")].map(([u,c])=>({value:c,owners:t.filter((p,d)=>vp(u)===p.id||u===n[d])}));return t.forEach((u,c)=>{let p=s.filter(x=>x.owners.includes(u)),d=p.map(x=>x.value);if(Array.isArray(e)&&c<e.length&&d.push(e[c]),u.kind==="sources"){for(let x of d)Array.isArray(x)&&x===o||i.push(...gT(Array.isArray(x)?x:[x]));return}let h=d.find(x=>x!=null),f=["number","currency","percent","bar"].includes(u.kind);if(f||a.some(x=>x.column===u.id)){an(l)||d.push({});let x=p.some(m=>m.owners.length>1)?yp("conflict"):sR(d,u),v=!f&&x.gap?Wm(h,u):null;r[u.id]=v?{...v,value:void 0,gap:x.gap}:x}else{let x=Wm(h,u);x&&(r[u.id]=x)}}),{cells:r,sources:i}}function cR(e,t,n){if(!Array.isArray(e))return[];let a=[];return e.slice(0,4).forEach(r=>{let o=vp(an(r)?r.column:void 0),i=t.find(u=>u.id===o);if(!i){n.drop("aggregate points to an unknown column");return}let l=oR.find(u=>u===(an(r)?r.op:void 0));if(!l)return n.drop("unknown aggregate operation");let s=M([an(r)?r.label:void 0,i.label],40)??l;a.push({column:i.id,op:l,label:s})}),a}function dR(e,t,n,a,r){let o=Array.isArray(e.columns)&&e.columns.some(h=>an(h)&&["number","currency","percent","bar"].some(f=>h.kind===f));if(e.interactive===!0||o||e.aggregates?.length){let h=e.interactive===!0?"interactive":"numeric table",f=Array.isArray(e.columns)?e.columns.map(x=>an(x)&&vp(x.id)):[];if(!f.every(Boolean))return t.drop(`${h} needs a column object with an id for every column`);if(new Set(f).size!==f.length)return t.drop(`${h} needs a different id for every column`)}let i=iR(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=i.map((h,f)=>e.columns[f]?.label),s=Array.isArray(e.rows)?e.rows:[],u=i.some(h=>h.id==="info"),c=cR(e.aggregates,i,t.at("aggregates")),p=[];if(s.slice(0,Zm).forEach((h,f)=>{let{cells:x,sources:v}=uR(h,i,l,c);if(Object.keys(x).length||v.length){let m=r&&!u&&qe(h,t.at("rows").at(f),a,r);p.push({cells:x,sources:v,...m})}}),s.length>Zm&&t.drop("table keeps 30 rows"),!p.length)return t.drop("table needs at least one row");let d=L(e.page);return _({type:"table",caption:n,structured:!0,columns:i,rows:p,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:d!==null&&d>=1&&d<=10?Math.floor(d):1,aggregates:c})}function wp(e,t,n=0,a){let r=M([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(an)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return dR(e,t,r,n,a);let i=te([e.rows,e.data])??[],l=Km(te([e.columns,e.headers,e.header])),s=i;if(!l.length){let d=i[0];Array.isArray(d)?(l=Km(d),s=i.slice(1)):d&&typeof d=="object"&&(l=Km(Object.keys(d)))}if(!l.length)return t.drop("table needs columns");l=U(l,Fm,t.at("columns"),"columns");let u=[];s.forEach((d,h)=>{let f=pR(d,l,t.at("rows").at(h));f&&u.push(f)}),u.length||t.drop("table has no rows");let c=U(u,Zm,t.at("rows"),"rows"),p=fR(e.highlight,l,c,t.at("highlight"));return _({type:"table",columns:l,rows:c,highlight:p,caption:r})}function Km(e){return e?e.map(t=>t&&typeof t=="object"?M([t.label,t.name,t.title],40)??"":ar(t,40)??""):[]}function pR(e,t,n){let a;if(Array.isArray(e))a=e;else if(e&&typeof e=="object")a=hR(e,t);else return n.drop("row is not a list of cells");if(a.length>t.length)return n.drop(`row has ${a.length} cells, table has ${t.length} columns`);let r=a.map(wT);for(;r.length<t.length;)r.push("");return r}function hR(e,t){let n=new Map(Object.entries(e).map(([a,r])=>[a.toLowerCase(),r]));return t.map(a=>n.get(a.toLowerCase()))}function wT(e){if(e===null)return"\u2013";if(e===!0)return"Yes";if(e===!1)return"No";let t=ar(e,1/0);return t===void 0?"":vo(t,Qm)}function fR(e,t,n,a){if(e==null)return;let r;if(L(e)!==null)r={row:e};else if(typeof e=="string")r=bR(e,t,n);else if(typeof e=="object"){L(e.row)!==null&&(r={row:e.row});let i=L(e.column)??L(e.col);!r&&i!==null&&(r={column:i})}if(!r){a.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in r?xT(r.row,n.length):xT(r.column,t.length))){a.drop("highlight is outside the table");return}return r}function bR(e,t,n){let a=wT(e).toLowerCase(),r=a?n.findIndex(l=>l[0].toLowerCase()===a):-1;if(r>=0)return{row:r};let o=D(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function xT(e,t){return Number.isInteger(e)&&e>=0&&e<t}var kT=1,ST=16,TT=32,NT=200,AT=8,kp=100,CT=8,Sp=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,eg=new Set(["__proto__","prototype","constructor"]),mR=new Set(["fetch","tool","tools","include"]),$o=Symbol("invalid expression"),gR=["xs","sm","md","lg"],xR=["muted","good","warn","bad","info"],yR=["number","slider","select","checkbox","text"],vR=["stat","bar","chart","table","source"];function rn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function tg(e){return typeof e=="string"&&Sp.test(e)?e:void 0}function wR(e){return gR.includes(e)?e:void 0}function ng(e){return xR.includes(e)?e:void 0}function ET(e,t){if(!rn(e))return t.drop("widget must be an object");if(e.version!==kT)return t.drop("widget version must be 1");let n=tg(e.id);if(!n)return t.drop("widget needs an id");let a=M([e.title],120);if(!a)return t.drop("widget needs a title");let r=kR(e.data,t.at("data"));if(!r)return null;let o=SR(e.state,t.at("state"));if(!o)return null;let i=AR(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:r,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=Kl(e.view,t.at("view"),l);return{type:"widget",version:kT,id:n,title:a,data:r,state:o,computed:i,view:s}}function kR(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget data must be an object");let n=Pm(e,0);return n?t.drop(n):e}function Pm(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let a=Pm(n,t+1);if(a)return a}return null}if(!rn(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,a]of Object.entries(e)){if(mR.has(n))return`widget data can't carry "${n}"`;let r=Pm(a,t+1);if(r)return r}return null}function SR(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>ST)return t.drop(`widget state keeps ${ST} entries`);let a={};for(let r of n){if(!Sp.test(r)||eg.has(r))return t.at(r).drop("state name must be a letter, then letters, digits, _ or -");let o=TR(e[r],t.at(r));if(!o)return null;a[r]=o}return a}function TR(e,t){if(!rn(e))return t.drop("a state entry must be an object");let n=M([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let a=L(e.initial),r=L(e.min),o=L(e.max),i=L(e.step);return a===null||r===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):r>o?t.drop("a number's min is above its max"):a<r||a>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:a,min:r,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let a=L(e.maxLength);if(a===null||a<1||!Number.isInteger(a))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>a)return t.drop("a string's initial is longer than maxLength");let r={type:"string",label:n,initial:e.initial,maxLength:a},o=NR(e.options,a,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");r.options=o}return r}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function NR(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let a=[];for(let r of e){let o=D(r,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}a.includes(o)||a.push(o)}return a.length>24&&n.drop("options keeps 24 entries"),a.slice(0,24)}function AR(e,t){if(e==null)return{};if(!rn(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>TT)return t.drop(`widget computed keeps ${TT} entries`);let a={};for(let o of n){if(!Sp.test(o)||eg.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=fp(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);a[o]=e[o]}let r=CR(a);return r?t.drop(`computed has a cycle through "${r}"`):a}function CR(e){let t=new Map,n=a=>{if(t.get(a)==="done")return null;if(t.get(a)==="open")return a;t.set(a,"open");for(let r of Vm(e[a])){if(!Object.hasOwn(e,r))continue;let o=n(r);if(o)return o}return t.set(a,"done"),null};for(let a of Object.keys(e)){let r=n(a);if(r)return r}return null}function Kl(e,t,n){let a=[];return e.forEach((r,o)=>{let i=ER(r,t.at(o),n);i&&a.push(i)}),a}function ER(e,t,n){if(!rn(e))return t.drop("an element must be an object");if(n.depth>AT)return t.drop(`widget elements nest ${AT} deep`);if(n.budget.used>=NT)return t.drop(`widget keeps ${NT} elements`);let a=tg(e.id);if(!a)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(a))return t.drop(`element id "${a}" is used twice`);switch(n.seen.add(a),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return MR(e,t,n,a);case"text":return RR(e,t,a);case"number":return BR(e,t,a);case"badge":return OR(e,t,a);case"divider":return{kind:"divider",id:a};case"image":return zR(e,t,a);case"link":return _R(e,t,a);case"input":return DR(e,t,n,a);case"button":return LR(e,t,n,a);case"when":return UR(e,t,n,a);case"repeat":return jR(e,t,n,a);case"block":return IR(e,t,a);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function MR(e,t,n,a){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let r=Kl(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:a,gap:wR(e.gap),children:r};if(e.kind==="grid"){let i=L(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function RR(e,t,n){let a=D(e.text,600),r=Ei(e.expr);return r===$o?t.drop("text expression is malformed"):a===void 0&&r===void 0?t.drop("text needs text or an expression"):rg({kind:"text",id:n,text:a,expr:r,tone:ng(e.tone)})}function BR(e,t,n){let a=Ei(e.expr);return a===$o?t.drop("number expression is malformed"):a===void 0?t.drop("number needs an expression"):rg({kind:"number",id:n,expr:a,label:D(e.label,40),unit:D(e.unit,12),tone:ng(e.tone)})}function OR(e,t,n){let a=D(e.text,40),r=Ei(e.expr);return r===$o?t.drop("badge expression is malformed"):a===void 0&&r===void 0?t.drop("badge needs text or an expression"):rg({kind:"badge",id:n,text:a,expr:r,tone:ng(e.tone)})}function zR(e,t,n){let a=we(e.url);if(!a)return t.drop("image needs a literal https url");let r=D(e.alt,200);return r?{kind:"image",id:n,url:a,alt:r}:t.drop("image needs alt text")}function _R(e,t,n){let a=we(e.url);if(!a)return t.drop("link needs a literal https url");let r=D(e.text,80);return r?{kind:"link",id:n,text:r,url:a}:t.drop("link needs text")}function DR(e,t,n,a){let r=yR.includes(e.control)?e.control:null;if(!r)return t.drop("input control must be number, slider, select, checkbox or text");let o=ag(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=r==="number"||r==="slider"?"number":r==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${r} input needs a ${l} state entry`);if(r==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(r==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=D(e.label,40);return s?{kind:"input",id:a,control:r,state:o,label:s}:t.drop("input needs a visible label")}function LR(e,t,n,a){let r=D(e.label,60);if(!r)return t.drop("button needs a label");let o=HR(e.action,t.at("action"),n);return o?{kind:"button",id:a,label:r,action:o}:null}function HR(e,t,n){if(!rn(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let a=ag(e.state);if(!a||!Object.hasOwn(n.state,a))return t.drop("set needs a declared state name");let r=Ei(e.value);return r===$o?t.drop("set value expression is malformed"):r===void 0?t.drop("set needs a value expression"):{op:"set",state:a,value:r}}if(e.op==="fill"){let a=D(e.message,300);if(!a)return t.drop("fill needs a message");if(ze(a))return t.drop("a fill message can't start with / @ or ! or carry @-references");let r=$R(e.fields,n,t);return r?{op:"fill",message:a,fields:r}:null}return t.drop("a button action must be set, reset or fill")}function $R(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let a=[];for(let r of e){let o=ag(r);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");a.includes(o)||a.push(o)}return a.length>CT?n.drop(`fill keeps ${CT} fields`):a}function UR(e,t,n,a){let r=Ei(e.test);if(r===$o)return t.drop("when test expression is malformed");if(r===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:a,test:r,then:Kl(e.then,t.at("then"),o),else:Array.isArray(e.else)?Kl(e.else,t.at("else"),o):[]}}function jR(e,t,n,a){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let r=Ei(e.items);if(r===$o)return t.drop("repeat items expression is malformed");let o=r===void 0?"":r.get;if(!hp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=tg(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>kp&&t.drop(`repeat keeps the first ${kp} items`);let s=i.slice(0,kp);if(s.length&&!qR({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let u={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:a,items:r,key:l,template:Kl(e.template,t.at("template"),u),empty:Array.isArray(e.empty)?Kl(e.empty,t.at("empty"),u):[]}}function MT(e,t){let n=t.items.get,a=e.data[n.slice(5)];return Array.isArray(a)?a.slice(0,kp):[]}function IR(e,t,n){if(!rn(e.spec))return t.drop("block needs a spec object");let a=e.spec.type;if(a==="include"||a==="widget")return t.drop(`widget can't embed ${a}`);if(!vR.includes(a))return t.drop("widget can embed stat, bar, chart, table or source");let r=a,o=YR(e.bindings,r,e.spec,t.at("bindings"));if(o===null)return null;let i=BT(e.spec);for(let l of Object.keys(o))Jm(i,l.split("/").slice(1),GR(r));return og(r,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${r} doesn't read`)}function YR(e,t,n,a){if(e===void 0)return{};if(!rn(e))return a.drop("bindings must be an object of pointer \u2192 expression");let r={};for(let[o,i]of Object.entries(e)){let l=XR(o,t);if(!l){a.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Ei(i);if(s===$o){a.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){a.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){a.drop(`binding "${o}" points outside the ${t}`);continue}r[o]=s}return r}function GR(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function XR(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!rn(i[a]))return!1;let l=i[a].data;return Array.isArray(l)&&r<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let a=Number(n[1]),r=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[a];return Array.isArray(l)?Number(r)<l.length:rn(l)}}}return null}function Ei(e){if(e!==void 0)return fp(e)===null?e:$o}function ag(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return Sp.test(n)&&!eg.has(n)?n:void 0}function rg(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function RT(e,t,n,a){let r=BT(e),o=[];for(let[i,l]of Object.entries(t)){let s=Ci(l,n,a),u=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),u[0]!=="max"&&Jm(r,u,null);continue}let c=Jm(r,u,s.value);c&&o.push(`${i}: ${c}`)}return{spec:r,errors:o}}function Jm(e,t,n){let a=t[0];if(a==="value"||a==="max")return n===null?a!=="value"?"max needs a number":(e[a]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":a==="max"&&n<=0?"max must be above zero":(e[a]=n,null);if(a==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let r=e.series;if(!Array.isArray(r))return"the chart has no series";let o=r[Number(t[1])];return!rn(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(a==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(rn(i)){let l=rn(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function BT(e){return JSON.parse(JSON.stringify(e))}function og(e,t){let n=new _l;switch(e){case"stat":return gp(t,n);case"bar":return Bd(t,n);case"chart":return mp(t,n);case"table":return wp(t,n);case"source":return xp(t,n)}}function ig(e,t){if(!rn(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function qR(e,t){let n=new Set;for(let a of t){let r=ig(e,a);if(r===null||n.has(r))return!1;n.add(r)}return!0}function Au(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function lg(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Au(n,n.initial):n.initial]))}var q=S(N(),1);function OT({block:e}){return(0,q.jsx)(VR,{block:e},e.id)}function VR({block:e}){let{fill:t}=(0,ya.useContext)(ue),{chatActions:n}=(0,ya.useContext)(J),a=It(),r=`hb-widget-${(0,ya.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,ya.useState)(()=>lg(e.state)),l=(0,ya.useMemo)(()=>pT(e.computed,{data:e.data,state:o}),[e,o]),s=c=>Object.hasOwn(e.computed,c)?{value:l.values[c],error:l.errors[c]??null}:void 0,u={block:e,remoteImages:a,chatActions:n,values:o,computed:l.values,uid:r,resolve:s,set:(c,p)=>i(d=>({...d,[c]:p})),reset:()=>i(lg(e.state)),fill:t};return(0,q.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:Fl(e.view,u,null,[])})}function Fl(e,t,n,a){return e.map(r=>(0,q.jsx)(ya.Fragment,{children:KR(r,t,n,a)},`${a.join("/")}/${r.id}`))}function KR(e,t,n,a){let r={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>Ci(l??null,r,t.resolve),i=[...a,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,q.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:Fl(e.children,t,n,i)});case"grid":return(0,q.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:Fl(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,q.jsx)(Z,{text:Tp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,q.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,q.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,q.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?za(l.value,e.unit):Tp(l.value)}),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,q.jsxs)("div",{className:"hb-widget-badge",children:[(0,q.jsx)("span",{className:`hb-chip ${PR(e.tone)}`,children:Tp(l.value)}),l.error&&(0,q.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,q.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,q.jsx)("figure",{className:"hb-image",children:(0,q.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,q.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,q.jsx)(Md,{type:"link",text:e.text,url:e.url});case"input":return FR(e.state,e.control,e.label,t,i);case"button":return(0,q.jsx)("div",{className:"hb-widget-button",children:(0,q.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>QR(e.action,t,n,r),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,q.jsxs)(q.Fragment,{children:[Fl(s,t,n,i),l.error&&(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=MT(t.block,e);return l.length?(0,q.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,u)=>{let c=ig(e,s)??String(u),p=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,q.jsx)(ya.Fragment,{children:Fl(e.template,t,p,[...i,c])},c)})}):(0,q.jsx)(q.Fragment,{children:Fl(e.empty,t,n,i)})}case"block":return(0,q.jsx)(JR,{spec:e.spec,bindings:e.bindings,scope:r,resolve:t.resolve})}}function FR(e,t,n,a,r){let o=a.block.state[e],i=`${a.uid}-${r.join("-")}`,l=a.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,q.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,q.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>a.set(e,s.target.checked)}),(0,q.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Au(o,typeof l=="number"?l:o.initial);return(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsxs)("span",{className:"hb-widget-field-head",children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("span",{className:"hb-widget-value",children:Yt(s)})]}),(0,q.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:u=>{let c=Number(u.target.value);u.target.value!==""&&isFinite(c)&&a.set(e,Au(o,c))}})]})}return o.type==="string"&&t==="select"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value),children:(o.options??[]).map(s=>(0,q.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,q.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,q.jsx)("span",{className:"hb-widget-label",children:n}),(0,q.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>a.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function ZR(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Au(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function QR(e,t,n,a){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(WR(e,t));return}let r=t.block.state[e.state];if(!r)return;let o=Ci(e.value,{...a,item:n},t.resolve);if(o.error||o.value===null)return;let i=ZR(r,o.value);i!==null&&t.set(e.state,i)}function WR(e,t){let n=e.fields.map(a=>`${t.block.state[a]?.label??a}: ${Tp(t.values[a])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function Tp(e){return typeof e=="number"?Yt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function PR(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function JR({spec:e,bindings:t,scope:n,resolve:a}){let{spec:r,errors:o}=RT(e,t,n,a),i=og(e.type,r);return(0,q.jsxs)(q.Fragment,{children:[i&&eB(i),o.map(l=>(0,q.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function eB(e){switch(e.type){case"stat":return(0,q.jsx)(Gl,{item:e});case"bar":return(0,q.jsx)(Rd,{...e});case"chart":return(0,q.jsx)(Il,{spec:e.spec});case"table":return(0,q.jsx)(cp,{...e});case"source":return(0,q.jsx)(Xl,{...e})}}var tB={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function zT(e,t){let n=M([e.tone,e.variant],20)?.toLowerCase()??"info",a=tB[n]??"info",r=M([e.title],80),o=Ke([e.text,e.body,e.message,e.content],400);return!o&&r&&(o=r,r=void 0),o?_({type:"callout",tone:a,title:r,text:o}):t.drop("callout needs text")}var sg=S(j(),1);var G=S(N(),1),nB={active:"good",done:"good",parked:"warn",archived:"neutral"},aB={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function LT(e){return e===2||e==="auto"}function HT({items:e,columns:t,shelves:n}){let a=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,G.jsx)("div",{className:"hb-cards-shelves",children:n.map((r,o)=>(0,G.jsx)(rB,{shelf:r,layout:a,path:`shelves.${o}.items`},o))}):(0,G.jsx)($T,{cards:e??[],layout:a,path:"items"})}function $T({cards:e,layout:t,path:n}){let a=LT(t)&&e.some(o=>o.span===2),r=(0,G.jsx)("div",{className:a?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,G.jsx)(oB,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||a?(0,G.jsx)("div",{className:"hb-cards-frame",children:r}):r}function rB({shelf:e,layout:t,path:n}){return(0,G.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,G.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,G.jsx)($T,{cards:e.items,layout:t,path:n})]})}function oB({card:e,layout:t,id:n}){let{send:a}=(0,sg.useContext)(ue),{chatActions:r,externalResources:o}=(0,sg.useContext)(J),i=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?f=>{f.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,u=e.action,c=e.secondary,d=["hb-card",e.span===2&&LT(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),h=(0,G.jsxs)("article",{className:d,"aria-label":fB(e),onClick:l,children:[(0,G.jsxs)("header",{className:"hb-card-head",children:[(0,G.jsx)("div",{className:"hb-card-titles",children:(0,G.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,G.jsx)("span",{className:`hb-card-chip hb-tone-${nB[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,G.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((f,x)=>(0,G.jsx)("li",{className:"hb-card-tag",children:f},x))}),i.mark]}),s&&(0,G.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,G.jsx)(cB,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,G.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((f,x)=>(0,G.jsxs)("div",{className:"hb-card-metric",children:[(0,G.jsx)("dt",{children:f.label}),(0,G.jsxs)("dd",{className:cg(f.value)?"hb-tone-neutral":`hb-tone-${f.tone??"neutral"}`,children:[(0,G.jsx)("span",{className:"hb-card-value",children:f.value}),f.trend&&f.trend.length>1&&(0,G.jsx)(pB,{values:f.trend})]})]},x))})]}),(0,G.jsx)(iB,{card:e}),(0,G.jsx)(sB,{card:e}),(e.freshness||e.stale||u||c)&&(0,G.jsxs)("footer",{className:"hb-card-foot",children:[(0,G.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,G.jsx)("span",{className:"hb-card-stale",children:"stale"}),(u||c)&&(0,G.jsxs)("span",{className:"hb-card-acts",children:[u&&(u.run?(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(u.run):void 0,children:u.label}):u.url?o?(0,G.jsx)("a",{className:"hb-card-action",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:u.label}):null),c&&(c.run?(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>a(c.run):void 0,children:c.label}):c.url?o?(0,G.jsx)("a",{className:"hb-card-secondary",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,G.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:c.label}):null)]})]})]});return i.has?(0,G.jsxs)(G.Fragment,{children:[h,(0,G.jsx)(ma,{peek:i.peek})]}):h}function iB({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,a])=>a);return n.length?(0,G.jsx)("dl",{className:"hb-card-facts",children:n.map(([a,r])=>(0,G.jsxs)("div",{children:[(0,G.jsx)("dt",{children:a}),(0,G.jsx)("dd",{className:a==="trend"?lB(r):void 0,children:r})]},a))}):null}function lB(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),a=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":a?"good":"neutral"}`}function sB({card:e}){return e.needs?.text?(0,G.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,G.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):hB(e)?(0,G.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,G.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var uB={sm:52,md:64};function cB({ring:e}){let n=2*Math.PI*16,a=n/4*.9,r=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=aB[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=uB[i?"sm":"md"];return(0,G.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,G.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":DT(e),children:[(0,G.jsx)("title",{children:DT(e)}),e.stages.map((s,u)=>{let c=e.at===u;return(0,G.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:c?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:c?1:.55,strokeWidth:c?4.6:3,strokeLinecap:"round",strokeDasharray:`${a} ${n-a}`,transform:`rotate(${u*90-90} 20 20)`},u)})]}),(0,G.jsx)("span",{className:"hb-card-ring-caption",title:r,children:r})]})}var UT=64,ug=20;function dB(e){let t=Math.min(...e),n=Math.max(...e),a=1.5,r=ug-2*a,o=l=>n===t?ug/2:a+(1-(l-t)/(n-t))*r,i=l=>l/(e.length-1)*UT;return e.map((l,s)=>`${s?"L":"M"}${_T(i(s))} ${_T(o(l))}`).join("")}function _T(e){return Math.round(e*10)/10}function pB({values:e}){return(0,G.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${UT} ${ug}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,G.jsx)("path",{d:dB(e)})})}function cg(e){return e.trim().toLowerCase()==="unknown"}function hB(e){let t=(e.metrics??[]).some(a=>cg(a.value)),n=e.ring?.label?cg(e.ring.label):!1;return t||n}function DT(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",a=e.label?`, health ${e.label}`:"";return`${t}${n}${a}`}function fB(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",a=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",r=e.stale?", stale":"";return`${e.title}${t}${n}${a}${r}`}var bB=14,mB=3,gB=3,xB=24,yB=["active","parked","done","archived"],vB=["good","warn","bad","neutral"],wB=2,kB=60;function dg(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return vB.includes(t)?t:void 0}function SB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return yB.includes(t)?t:void 0}function TB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function IT(e,t,n,a){let r=te([e.items,e.cards]),o=r?YT(r,t.at("items"),n,a):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?NB(e.shelves,t.at("shelves"),n,a):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return _({type:"cards",columns:s,items:i,shelves:l})}function YT(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=AB(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(u=>u?.run&&ze(u.run))){t.at(i).drop(bn);return}r.push({...l,...qe(o,t.at(i),n,a)})}),r.length?U(r,bB,t,"cards"):[]}function NB(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?D(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?YT(o.items,t.at(i).at("items"),n,a):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}r.push({label:l,items:s})}),r.length?r:void 0}function AB(e){if(!e||typeof e!="object")return null;let t=D(e.title,80);return t?_({title:t,id:D(e.id,40),status:SB(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:EB(e.ring),metrics:MB(e.metrics),needs:OB(e.needs),freshness:D(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:BB(e.tags),action:jT(e.action),secondary:jT(e.secondary),owner:D(e.owner,40),milestone:D(e.milestone,60),trend:D(e.trend,20),budget:D(e.budget,40),arr:D(e.arr,40)}):null}function CB(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function EB(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(r=>typeof r=="string"&&r.trim()!=="").map(r=>r.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,a=TB(e.size);return _({stages:t,at:n,label:CB(e.label),tone:dg(e.tone),size:a})}function MB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let a=D(n.label,60),r=D(n.value,60)??(L(n.value)!==null?String(n.value):void 0);if(!(!a||r===void 0)&&(t.push(_({label:a,value:r,tone:dg(n.tone),trend:RB(n.trend)})),t.length>=mB))break}return t.length?t:void 0}function RB(e){if(!Array.isArray(e))return;let t=e.map(L).filter(n=>n!==null);return t.length>=wB?t.slice(-kB):void 0}function BB(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let a=D(n,xB);if(a&&t.push(a),t.length>=gB)break}return t.length?t:void 0}function OB(e){if(!e||typeof e!="object")return;let t=D(e.text,160);return t?_({text:t,tone:dg(e.tone)}):void 0}function jT(e){if(!e||typeof e!="object")return;let t=D(e.label,60);if(t)return _({label:t,run:D(e.run,300),url:mk(e.url)})}var pg=S(j(),1);var lt=S(N(),1),zB={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},_B={todo:"neutral",doing:"good",blocked:"bad",done:"good"},DB={low:"neutral",med:"warn",high:"bad"};function GT({items:e,title:t}){let{send:n}=(0,pg.useContext)(ue),{chatActions:a}=(0,pg.useContext)(J);return(0,lt.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,lt.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,lt.jsx)("ul",{className:"hb-task-list",children:e.map((r,o)=>(0,lt.jsx)(LB,{task:r,id:`items.${o}`,onRun:a&&r.run?()=>n(r.run):void 0},o))})]})}function LB({task:e,id:t,onRun:n}){let a=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),r=e.status??"todo",o=(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("span",{className:`hb-task-box hb-tone-${_B[r]}`,"aria-hidden":"true",children:zB[r]}),(0,lt.jsxs)("span",{className:"hb-task-text",children:[(0,lt.jsx)("span",{className:`hb-task-title${r==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,lt.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,lt.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,lt.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,lt.jsx)("span",{className:`hb-task-prio hb-tone-${DB[e.priority]}`,children:e.priority})]}),e.note&&(0,lt.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${r}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,lt.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):a.has?(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:a.open,children:o}):(0,lt.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,lt.jsxs)("li",{className:a.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,a.mark,a.peek]})}var HB=40,$B=["todo","doing","blocked","done"],UB=["low","med","high"];function jB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return $B.includes(t)?t:void 0}function IB(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return UB.includes(t)?t:void 0}function XT(e,t,n,a){let r=Array.isArray(e.items)?e.items:void 0;if(!r)return t.drop("tasks needs items");let o=[];return r.forEach((i,l)=>{let s=i&&typeof i=="object"?D(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(ze(i.run)){t.at("items").at(l).drop(bn);return}o.push(_({title:s,owner:D(i.owner,40),due:D(i.due,40),status:jB(i.status),priority:IB(i.priority),note:D(i.note,200),run:D(i.run,300),...qe(i,t.at("items").at(l),n,a)}))}),o.length?_({type:"tasks",title:D(e.title,80),items:U(o,HB,t,"tasks")}):t.drop("tasks has no titled task")}var qT=S(j(),1);var Ur=S(N(),1);function VT({title:e,body:t,sources:n,model:a}){let{externalResources:r}=(0,qT.useContext)(J);return(0,Ur.jsxs)("figure",{className:"hb-result",children:[e&&(0,Ur.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Ur.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Ur.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Ur.jsx)("li",{children:r&&o.url?(0,Ur.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),a&&(0,Ur.jsxs)("div",{className:"hb-result-model",children:["by ",a]})]})}var YB=6;function KT(e,t){let n=D(e.body,2e3);if(!n)return t.drop("result needs body text");let a=Array.isArray(e.sources)?e.sources.map(r=>{let o=r&&typeof r=="object"?D(r.label,80):void 0;return o?_({label:o,url:we(r.url)}):null}).filter(Boolean).slice(0,YB):[];return _({type:"result",title:D(e.title,80),body:n,sources:a.length?a:void 0,model:D(e.model,60)})}var hg=S(j(),1);var $a=S(N(),1);function FT({items:e,title:t}){let{send:n}=(0,hg.useContext)(ue),{chatActions:a}=(0,hg.useContext)(J);return(0,$a.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,$a.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,$a.jsx)("ul",{className:"hb-sug-list",children:e.map((r,o)=>(0,$a.jsxs)("li",{className:"hb-sug",children:[(0,$a.jsx)("span",{className:"hb-sug-text",children:r.text}),r.reason&&(0,$a.jsx)("span",{className:"hb-sug-reason",children:r.reason}),(r.accept||r.skip)&&(0,$a.jsxs)("span",{className:"hb-sug-actions",children:[r.accept&&(0,$a.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.accept):void 0,children:"Accept"}),r.skip&&(0,$a.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>n(r.skip):void 0,children:"Skip"})]})]},o))})]})}var GB=20;function ZT(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let a=[];return n.forEach((r,o)=>{if(!r||typeof r!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=D(r.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(ze(r.accept)||ze(r.skip)){t.at("items").at(o).drop(bn);return}a.push(_({text:i,reason:D(r.reason,200),accept:D(r.accept,300),skip:D(r.skip,300)}))}),a.length?_({type:"suggestions",title:D(e.title,80),items:U(a,GB,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var QT=S(j(),1);var ge=S(N(),1),WT={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function fg(e,t){let n=t?"done":e.state?WT[e.state]?.toLowerCase()??e.state:"not started",a=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${a}`}function PT({title:e,numbered:t,items:n,ticked:a,path:r,density:o}){let[i,l]=FB(r,a,n.length),s=(0,QT.useId)(),u=i.length,c=u===n.length,p=n.filter((m,g)=>!i.includes(g)),d=p.filter(m=>m.state==="blocked").length,h=p.filter(m=>m.state==="skipped").length,f=n.some(m=>m.state)?VB(n,i):-1,x=o==="compact"&&!n.some(m=>m.info?.length);function v(m,g){let b=i.includes(g),y=b?void 0:m.state,w=y?WT[y]:void 0,k=`${s}-label-${g}`,T=w?`${s}-state-${g}`:void 0,B=m.owner?`${s}-owner-${g}`:void 0,O=m.note?`${s}-note-${g}`:void 0,E=m.sourceIds?.length?`${s}-source-${g}`:void 0,H=[T,B,O,E].filter(Boolean).join(" ")||void 0,$=["hb-check",b?"hb-check-on":y?`hb-check-${y}`:"",f===g?"hb-check-pointer":""];return(0,ge.jsx)(XB,{item:m,id:`items.${g}`,children:(0,ge.jsxs)("button",{type:"button",role:"checkbox","aria-checked":b,"aria-current":f===g?"step":void 0,"aria-labelledby":k,"aria-describedby":H,onClick:()=>l(g),className:$.join(" ").trim(),children:[(0,ge.jsx)("span",{className:"hb-check-mark",children:b?(0,ge.jsx)(he,{name:"check",size:13,stroke:3}):t?g+1:null}),(0,ge.jsxs)("span",{className:"hb-check-text",children:[(0,ge.jsxs)("span",{className:"hb-check-line",children:[(0,ge.jsx)("span",{className:"hb-check-label",id:k,children:(0,ge.jsx)(Z,{text:m.text})}),w&&(0,ge.jsx)("span",{className:"hb-check-state",id:T,children:w}),m.owner&&(0,ge.jsx)("span",{className:"hb-check-owner",id:B,children:m.owner})]}),m.note&&(0,ge.jsx)("span",{className:"hb-check-note",id:O,children:m.note}),m.sourceIds?.length&&(0,ge.jsxs)("span",{className:"hb-check-source",id:E,children:["sources ",m.sourceIds.join(", ")]})]})]})},g)}return(0,ge.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,ge.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,ge.jsx)("span",{className:"hb-card-title",children:(0,ge.jsx)(Z,{text:e})}),(0,ge.jsx)("span",{className:c?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:qB(u,n.length,d,h)})]}),(0,ge.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,ge.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${u/(n.length||1)})`}})}),x&&(0,ge.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((m,g)=>{let b=i.includes(g),y=b?void 0:m.state,w=["hb-check-seg",b?"hb-check-on":y?`hb-check-${y}`:"",f===g?"hb-check-pointer":""];return(0,ge.jsx)("button",{type:"button",role:"checkbox","aria-checked":b,"aria-current":f===g?"step":void 0,"aria-label":fg(m,b),title:fg(m,b),onClick:()=>l(g),className:w.join(" ").trim(),children:(0,ge.jsx)("span",{className:"hb-sr",children:fg(m,b)})},g)})}),!x&&KB(n).map((m,g)=>m.label?(0,ge.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${g}`,children:[(0,ge.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${g}`,children:(0,ge.jsx)(Z,{text:m.label})}),m.rows.map(({item:b,index:y})=>v(b,y))]},g):(0,ge.jsx)("div",{className:"hb-checklist-plain",children:m.rows.map(({item:b,index:y})=>v(b,y))},g))]})}function XB({item:e,id:t,children:n}){let a=Xe({info:e.info,title:e.infoTitle??e.text,id:t});return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:a.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,a.mark]}),a.peek]})}function qB(e,t,n,a){let r=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",a?`${a} skipped`:""].filter(Boolean);return o.length?`${r}, ${o.join(", ")}`:r}function VB(e,t){let n=r=>!t.includes(r),a=e.findIndex((r,o)=>r.state==="active"&&n(o));return a>=0?a:e.findIndex((r,o)=>r.state==="pending"&&n(o))}function KB(e){let t=[];return e.forEach((n,a)=>{let r=t[t.length-1],o={item:n,index:a};n.group?r?.label===n.group?r.rows.push(o):t.push({label:n.group,rows:[o]}):r&&!r.label?r.rows.push(o):t.push({rows:[o]})}),t}function FB(e,t,n){let[a,r]=sa({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>Xk(o,n),stored:o=>o});return[a,o=>r(Gk(a,o))]}var ZB="item state is pending, active, done, blocked or skipped",QB={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},WB=40;function eN(e,t,n,a){let r=PB(e,t,n,a);if(!r.length)return t.drop("checklist has no item with text");let o=U(r,WB,t,"items"),i=[],l=[];o.forEach((p,d)=>{i.push(_({text:p.text,group:p.group,id:p.id,state:p.state,owner:p.owner,note:p.note,sourceIds:p.sourceIds,info:p.info,infoTitle:p.infoTitle})),p.done&&l.push(d)});let s=e.numbered===!0||e.ordered===!0,u=M([e.title,e.label],80),c=eO(e.density);return _({type:"checklist",title:u,numbered:s,items:i,ticked:l,path:t.path,density:c})}function PB(e,t,n,a){let r=[];return te([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let u=JT(l,void 0,t.at("items").at(s),n,a);u?r.push(u):t.at("items").at(s).drop("item has no text")}),(te([e.groups,e.sections])??[]).forEach((l,s)=>{let u=M([l?.label,l?.title,l?.name],60);(te([l?.items,l?.tasks])??[]).forEach((p,d)=>{let h=JT(p,u,t.at("groups").at(s).at("items").at(d),n,a);h?r.push(h):t.at("groups").at(s).at("items").at(d).drop("item has no text")})}),r}function JT(e,t,n,a,r){if(typeof e=="string"){let u=M([e],160);return u?{text:u,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=M([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=M([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=tO(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:M([e.owner],40),note:M([e.note],120),sourceIds:JB(e.sourceIds??e.sources,n),...qe(e,n,a,r)}}function JB(e,t){if(!Array.isArray(e))return;let n=e.map(a=>typeof a=="string"&&a.trim()?a.trim().slice(0,40):void 0).filter(a=>a!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function eO(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function tO(e,t){if(e!=null){if(typeof e=="string"){let n=QB[e.trim().toLowerCase()];if(n)return n}t.drop(ZB)}}var bg=S(j(),1);function tN(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var pt=S(N(),1);function nN({title:e,cards:t}){let n=It(),[a,r]=(0,bg.useState)(()=>t.map(()=>!1)),o=l=>r(s=>s.map((u,c)=>c===l?!u:u)),i=n&&t.some(l=>l.image);return(0,pt.jsxs)("div",{className:"hb-flip",children:[e&&(0,pt.jsx)("div",{className:"hb-card-title",children:e}),(0,pt.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":tN(t.length)},children:t.map((l,s)=>(0,pt.jsx)(nO,{card:l,place:`${s+1} of ${t.length}`,turned:a[s]===!0,onTurn:()=>o(s)},s))})]})}function nO({card:e,place:t,turned:n,onTurn:a}){let r=It(),[o,i]=(0,bg.useState)(!1),l=r&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,pt.jsx)("button",{type:"button",className:"hb-flip-card",onClick:a,"aria-pressed":n,"aria-label":s,children:(0,pt.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,pt.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,pt.jsx)("span",{className:"hb-flip-label",children:t}),(0,pt.jsx)("span",{className:"hb-flip-question",children:(0,pt.jsx)(Z,{text:e.front})}),(0,pt.jsxs)("span",{className:"hb-flip-foot",children:[(0,pt.jsx)("span",{children:"Tap to turn"}),(0,pt.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,pt.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,pt.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,pt.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,pt.jsx)("span",{className:"hb-flip-answer",children:(0,pt.jsx)(Z,{text:e.back})})]})]})})}var aO=140,rO=260;function aN(e,t){let n=Array.isArray(e.cards)?e.cards:[],a=[];return n.forEach((r,o)=>{let i=Ke([r?.front,r?.question],aO),l=Ke([r?.back,r?.answer],rO);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}a.push(_({front:i,back:l,image:we(r.image)}))}),a.length?_({type:"flip",title:D(e.title,60),cards:U(a,12,t,"cards")}):t.drop("flip has no cards")}var wn=S(j(),1);function Zl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function oN(e,t,n){let a=t.left>=e.right-1||e.left>=t.right-1,r=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return a?[{x:e.right,y:r(e).y},{x:t.left,y:r(e).y}]:[{x:r(e).x,y:e.bottom},{x:r(t).x,y:t.top}];if(a){let l={x:r(e).x,y:e.top},s={x:r(t).x,y:t.top};return rN(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:r(e).y},i={x:t.right,y:r(t).y};return rN(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function rN(e,t,n,a=16){return Array.from({length:a+1},(r,o)=>{let i=o/a,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function mg(e,t,n,a){let r=e.map(c=>c.holds??[]),o=c=>c===void 0?-1:e.findIndex(p=>p.id===c),i=gg(e,n),l=new Set,s=t.map(()=>0),u;for(let c of n.slice(0,a+1)){let p=o(c.node);p===0&&l.size&&(l=new Set,s=t.map(()=>0)),p>=0&&l.add(p);for(let[h,f]of Object.entries(c.holds??{})){let x=o(h);x>=0&&(r[x]=f)}let d=t.findIndex(h=>p>=h.from&&p<=h.to);if(d>=0){let h=t[d].count??1/0;s[d]=Math.min(h,Math.max(1,s[d])+(c.tick??0))}u=p>=0?p:void 0}return{holds:r,seen:i&&n.length?l:null,lit:u,layers:s}}function gg(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var ie=S(N(),1),oO=88,iO=24,lO=16,sO=104,uO=420,cO=260,dO=3e3,pO=[];function hO(e,t,n,a=!1){return e*(a?sO:oO)+(e-1)*iO+t*lO<=n}function fO(e,t){let n=[];for(let a=0;a<e;a++){let r=t.find(o=>o.from===a);r?(n.push({start:a,end:r.to,group:r}),a=r.to):n.push({start:a,end:a})}return n}function lN({id:e,title:t,direction:n,nodes:a,groups:r=[]}){let o=(0,wn.useRef)(null),i=(0,wn.useRef)(null),l=(0,wn.useRef)([]),s=Jt(o),[u,c]=(0,wn.useState)(null),p=ck(e),d=p?.steps??pO,h=(0,wn.useMemo)(()=>mg(a,r,d,p?.at??0),[a,r,d,p?.at]),x=mO(p,a,r,h,i,l,o)??h,v=gg(a,d),m=x.holds.some(T=>T.length>0),g=(0,wn.useId)(),b=n==="down"||!hO(a.length,r.length,s,m),y=u===null?void 0:a[u],w=(T,B,O)=>(0,ie.jsxs)("li",{className:"hb-flow-step",children:[O&&(0,ie.jsx)(iN,{}),(0,ie.jsx)(gO,{node:T,chips:x.holds[B],lit:x.lit===B,idle:x.seen!==null&&!x.seen.has(B),open:u===B,panelId:g,boxRef:E=>{l.current[B]=E},onTap:()=>c(E=>E===B?null:B)})]},B);function k(T){T.key==="Escape"&&u!==null&&c(null)}return(0,ie.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,ie.jsx)("div",{className:"hb-card-title",children:t}),(0,ie.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,ie.jsx)("ol",{className:`hb-flow-chain ${b?"hb-flow-down":"hb-flow-right"}`,children:fO(a.length,r).map(({start:T,end:B,group:O})=>O?(0,ie.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:B-T+1},children:[T>0&&(0,ie.jsx)(iN,{}),(0,ie.jsxs)("div",{className:"hb-flow-group",children:[(0,ie.jsxs)("div",{className:"hb-flow-group-head",children:[(0,ie.jsx)("span",{className:"hb-flow-group-label",children:O.label}),O.count!==void 0&&(0,ie.jsx)(bO,{layer:x.layers[r.indexOf(O)],count:O.count})]}),(0,ie.jsx)("ol",{className:"hb-flow-chain",children:a.slice(T,B+1).map((E,H)=>w(E,T+H,H>0))})]})]},T):(0,ie.jsx)(wn.Fragment,{children:w(a[T],T,T>0)},T))}),v&&p&&(0,ie.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),y?.note&&(0,ie.jsxs)("div",{id:g,className:"hb-flow-panel",role:"region","aria-label":y.label,children:[(0,ie.jsx)("div",{className:"hb-flow-panel-title",children:y.label}),(0,ie.jsx)("p",{className:"hb-flow-note",children:(0,ie.jsx)(Z,{text:y.note})})]})]})}function bO({layer:e,count:t}){return(0,ie.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function mO(e,t,n,a,r,o,i){let[l,s]=(0,wn.useState)(null);return(0,wn.useLayoutEffect)(()=>{let u=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,c=r.current;if(!e||!u||!(u.send||u.tick)||!c||typeof c.animate!="function"||Zl()){s(null);return}let p=mg(t,n,e.steps,e.from),d=!0,h=null,f=v=>{let m=o.current[v],g=i.current?.getBoundingClientRect();if(!m||!g)return null;let b=m.getBoundingClientRect();return{left:b.left-g.left,top:b.top-g.top,right:b.right-g.left,bottom:b.bottom-g.top}},x=async(v,m,g)=>{let b=f(v),y=f(m);if(!b||!y)return d;let w=oN(b,y,m<=v);c.style.opacity="1",h=c.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:g,easing:"ease-in-out",fill:"forwards"});try{return await h.finished,d}catch{return!1}finally{c.style.opacity="0"}};return s(p),(async()=>{let v=u.tick?n.findIndex(m=>a.lit!==void 0&&a.lit>=m.from&&a.lit<=m.to):-1;if(v>=0){let{from:m,to:g}=n[v],b=Math.min(cO,dO/(2*u.tick));for(let y=1;y<=u.tick;y++){let w=p.layers.map((k,T)=>T===v?Math.min(n[v].count??1/0,Math.max(1,k)+y):k);if(!await x(g,m,b)||(s({...p,lit:m,layers:w}),!await x(m,g,b)))return;s({...p,lit:g,layers:w})}}u.send&&p.lit!==void 0&&a.lit!==void 0&&!await x(p.lit,a.lit,uO)||d&&s(null)})(),()=>{d=!1,h?.cancel()}},[e]),l}function gO({node:e,chips:t,lit:n,idle:a,open:r,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${r?" hb-flow-open":""}${a?" hb-flow-idle":""}`,u=t.length>0&&(0,ie.jsx)(xO,{chips:t},JSON.stringify(t)),c=(0,ie.jsxs)(ie.Fragment,{children:[e.icon&&(0,ie.jsx)("span",{className:"hb-flow-icon",children:(0,ie.jsx)(he,{name:e.icon,size:14})}),(0,ie.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,ie.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":r,"aria-controls":r?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[c,(0,ie.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:r?"\u2212":"+"}),u]}):(0,ie.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[c,u]})}function xO({chips:e}){return(0,ie.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,ie.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function iN(){return(0,ie.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ie.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var yO=10,vO=3,wO=10,kO=16,SO="group needs a label and a run of node ids next to each other";function sN(e,t){let n=te([e.nodes,e.stages])??[],a=[],r=new Set;if(n.forEach((l,s)=>{let u=M([l?.label,l?.title,l?.name],40);if(!u){t.at("nodes").at(s).drop("node needs a label");return}let c=ko(l.id);c!==void 0&&r.has(c)&&(c=void 0),c!==void 0&&r.add(c);let p=xg(l.holds,t.at("nodes").at(s).at("holds"));a.push(_({id:c,label:u,icon:wo(l.icon),note:M([l.note,l.text,l.description],280),holds:p}))}),a.length<2)return t.drop("flow needs at least 2 nodes");let o=U(a,yO,t,"nodes"),i=TO(e.groups,o,t);return _({type:"flow",id:ko(e.id),title:D(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function TO(e,t,n){if(!Array.isArray(e))return[];let a=[],r=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=D(o?.label,40),c=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(v=>v.id!==void 0&&v.id===x)),p=c[0],d=c.length>0&&c.every((x,v)=>x>=0&&x===p+v);if(!s||!d){l.drop(SO);return}if(c.some(x=>r.has(x))){l.drop("groups can't share nodes");return}c.forEach(x=>r.add(x));let h=L(o.count),f=h!==null&&Number.isInteger(h)&&h>=2&&h<=100?h:void 0;o.count!==void 0&&f===void 0&&l.drop("count is a whole number from 2 to 100; left out"),a.push(_({label:s,from:p,to:c[c.length-1],count:f}))}),U(a,vO,n,"groups")}function xg(e,t){if(!Array.isArray(e))return;let n=[];for(let a of e){let r=ar(a&&typeof a=="object"?a.text:a,kO);r!==void 0&&n.push(_({text:r,accent:a?.tone==="accent"?!0:void 0}))}return U(n,wO,t,"chips")}var zt=S(j(),1);var cN=S(j(),1),Cu=Object.freeze({status:null,record:null}),dN=()=>()=>{};function uN(e){return e==="pending"||e==="sent"||e==="unknown"}var Np=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Cu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let a of[...this.listeners])if(this.listeners.has(a))try{a()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||uN(n.status)||n.status==="drafted"||n.status==="blocked")return null;let a={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:a}),a}finish(t,n,a,r,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:a,record:a==="sent"?r:null}),token:null};this.publish(t,i),a==="sent"&&this.active&&this.entries.get(t)===i&&o?.(r)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||uN(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Cu,token:null}),!0)}},Ap=(0,cN.createContext)(null);var NO=12,AO=60,CO=100,yg=80,EO=80,MO=40,pN=20,RO=60,Eu=500,BO=["select","radio","checkbox","text","slider"],OO=/^[A-Za-z_][\w-]{0,39}$/,zO=["__proto__","constructor","prototype"],_O={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function fN(e,t){let n=te([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let a=[];if(n.forEach((l,s)=>{let u=t.at("fields").at(s),c=HO(l,u);if(c){if(a.some(p=>p.id===c.id)){u.drop(`field id "${c.id}" is used twice`);return}a.push(c)}}),!a.length)return t.drop("form has no usable field");let r=M([e.title,e.label],80),o=DO(M([e.id,e.name],60),r),i=M([e.submit,e.button],24)??"Send";return _({type:"form",id:o,title:r,submit:i,fields:U(a,NO,t,"fields"),path:t.path})}function DO(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function LO(e,t=CO){if(e.length<=t)return e;let n=e.slice(0,t-1),a=n.lastIndexOf(" ");return`${(a>t/2?n.slice(0,a):n).trimEnd()}\u2026`}function HO(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),a=_O[n];if(!a)return t.drop(`field kind "${n}" isn't one of ${BO.join(", ")}`);let r=M([e.id,e.name,e.key],200);if(!r)return t.drop("field needs an id");if(!OO.test(r))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(zO.includes(r))return t.drop(`field id "${r}" is reserved`);let o=M([e.label,e.title],400),i=M([e.group,e.section],MO),l=_({id:r,label:o?LO(o):r,group:i,required:e.required===!0});if(a==="text")return jO(e,n,l);if(a==="slider")return IO(e,l,t);let s=UO(te([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${a} needs options`);let u=s.map(d=>d.value);if(a==="checkbox"){let d=$O(e.value).map(h=>String(h)).filter(h=>u.includes(h));return{...l,kind:a,options:s,value:[...new Set(d)]}}let c=Or([e.value,e.default]),p=c!==void 0&&u.includes(c)?c:void 0;return _({...l,kind:a,options:s,value:p})}function $O(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function UO(e,t){let n=[];for(let a of e){let r=!!a&&typeof a=="object",o=r?Or([a.value,a.id,a.label],yg):Or([a],yg);if(o===void 0||n.some(s=>s.value===o))continue;let i=(r?M([a.label,a.name],yg):void 0)??o,l=r?M([a.note,a.description],EO):void 0;n.push(_({value:o,label:i,note:l}))}return U(n,AO,t,"options")}function jO(e,t,n){let a=M([e.placeholder,e.hint],RO),r=e.multiline===!0||t==="textarea",o=M([e.value,e.default],Eu);return _({...n,kind:"text",placeholder:a,multiline:r,value:o})}function IO(e,t,n){let a=L(e.min)??0,r=L(e.max)??100;if(a>=r)return n.drop("slider needs min below max");let o=L(e.step),i=o!==null&&o>0?o:Rm((r-a)/100),l=vg(L(e.value)??L(e.default)??a,a,r,i);return _({...t,kind:"slider",min:a,max:r,step:i,value:l,unit:M([e.unit],12),ends:YO(e.ends)})}function YO(e){if(!Array.isArray(e)||e.length!==2)return;let t=M([e[0]],pN),n=M([e[1]],pN);return t&&n?[t,n]:void 0}function vg(e,t,n,a){let r=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((r-t)/a)*a);return Number(o.toFixed(Math.max(hN(a),hN(t))))}function hN(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Mu(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function bN(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function mN(e,t,n){return n?!1:e.fields.every(a=>!a.required||bN(t[a.id]))}function GO(e,t){if(!bN(t??null))return"";if(e.kind==="slider")return za(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=a=>e.options.find(r=>r.value===a)?.label??a;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function wg(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function gN(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((a,r)=>{wg(e.fields,r)&&n.push(`\u2014 ${a.group} \u2014`),n.push(`${a.label}: ${GO(a,t[a.id])||"(none)"}`)}),n.join(`
`)}function xN(e){return{sent:!0,values:{...e}}}function kg(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,a=Mu(t);if(!n||typeof n!="object"||Array.isArray(n))return a;for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=vN(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function yN(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=Mu(t);for(let r of t.fields){if(!Object.prototype.hasOwnProperty.call(n,r.id))continue;let o=vN(r,n[r.id]);o!==void 0&&(a[r.id]=o)}return a}function vN(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?vg(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=Eu?t:void 0;let n=e.options.map(a=>a.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(a=>t.includes(a)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var ne=S(N(),1);function wN(e){let{send:t,blockId:n,sessionScope:a}=(0,zt.useContext)(ue),r=(0,zt.useContext)(rr),{chatActions:o,completeDraftedForms:i}=(0,zt.useContext)(J),l=(0,zt.useContext)(Ap),s=(0,zt.useContext)(zr),u=(0,zt.useContext)(or),c=JSON.stringify(e),p=l!==null&&r!==null?JSON.stringify([u,r,c]):null,d=(0,zt.useSyncExternalStore)(l?.subscribe??dN,()=>l!==null&&p!==null?l.getSnapshot(p):Cu,()=>Cu),[h,f]=sa({door:"identity",field:"~v",initial:()=>Mu(e),revive:I=>yN(I,e),stored:I=>I}),[x,v]=sa({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:I=>kg(I,e)!==null?I:null,stored:I=>I}),m=x??d.record,[g,b]=(0,zt.useState)(null),y=p===null?g:d.status,w=(0,zt.useRef)(null),k=(0,zt.useRef)(null),T=(0,zt.useRef)({record:m,setRecord:v});(0,zt.useLayoutEffect)(()=>{T.current={record:m,setRecord:v}});function B(I){w.current=I,b(I)}(0,zt.useLayoutEffect)(()=>{let I={};return k.current=I,w.current==="pending"&&B("unknown"),()=>{k.current=null}},[n,a,r,c,o]);let O=m!==null,H=(m!==null?kg(m,e):null)??h,$=O||y==="pending"||y==="unknown"||y==="sent",Y=o&&!$&&!(y==="drafted"||y==="blocked")&&mN(e,H,O);function xe(I,F){if(l!==null&&p!==null){if(T.current.record!==null||!l.edit(p))return;f({...H,[I]:F});return}T.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&B(null),f({...H,[I]:F}))}async function je(){let I=k.current;if(!Y||T.current.record!==null)return;let F=null;if(l!==null&&p!==null){if(F=l.begin(p),F===null)return}else{if(I===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;B("pending")}let Ft=xN(H),Ua="unknown";try{let fe=await t(gN(e,Ft.values));typeof fe=="string"&&Object.prototype.hasOwnProperty.call(Oa,fe)&&(Ua=fe)}catch{}if(l!==null&&p!==null&&F!==null){l.finish(p,F,Ua,Ft,s!==null&&e.path.length>0?fe=>{s.edit(e.path,fe)}:void 0);return}if(k.current===I){if(T.current.record!==null){B("sent");return}(Ua==="sent"||Ua==="drafted"&&i===!0&&l===null)&&T.current.setRecord(Ft),B(Ua)}}return(0,ne.jsxs)("form",{className:O?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":$,onSubmit:I=>{I.preventDefault(),je()},onKeyDown:I=>{let F=I.target;I.defaultPrevented||I.key!=="Enter"||I.nativeEvent.isComposing||I.keyCode===229||I.altKey||I.ctrlKey||I.metaKey||I.shiftKey||!(F instanceof HTMLInputElement)||F.type!=="text"||F.form!==I.currentTarget||(I.preventDefault(),I.repeat||je())},children:[e.title&&(0,ne.jsx)("div",{className:"hb-card-title",children:(0,ne.jsx)(Z,{text:e.title})}),(0,ne.jsx)("fieldset",{disabled:$,children:e.fields.map((I,F)=>(0,ne.jsxs)("div",{children:[wg(e.fields,F)&&(0,ne.jsx)("div",{className:"hb-form-group",children:(0,ne.jsx)(Z,{text:I.group})}),(0,ne.jsx)(XO,{field:I,value:H[I.id],onChange:Ft=>xe(I.id,Ft)})]},I.id))}),(0,ne.jsxs)("div",{className:"hb-form-foot",children:[!o&&!O&&(0,ne.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),O&&(0,ne.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!O&&y!==null&&y!=="sent"&&(0,ne.jsx)("span",{className:"hb-form-note",role:"status",children:y==="pending"?"Sending\u2026":Oa[y]}),(0,ne.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!Y,onClick:I=>{I.preventDefault(),je()},children:e.submit})]})]})}function XO({field:e,value:t,onChange:n}){if(e.kind==="slider"){let a=typeof t=="number"?t:e.value;return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsxs)("span",{className:"hb-calc-head",children:[(0,ne.jsx)("span",{className:"hb-calc-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsx)("span",{className:"hb-calc-value",children:za(a,e.unit)})]}),(0,ne.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:a,onChange:r=>n(Number(r.target.value))}),e.ends&&(0,ne.jsxs)("span",{className:"hb-form-ends",children:[(0,ne.jsx)("span",{children:e.ends[0]}),(0,ne.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let r={className:"hb-input",value:typeof t=="string"?t:"",maxLength:Eu,placeholder:e.placeholder};return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),e.multiline?(0,ne.jsx)("textarea",{...r,rows:3,onChange:o=>n(o.target.value)}):(0,ne.jsx)("input",{type:"text",...r,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let a=e.options.find(r=>r.value===t);return(0,ne.jsxs)("label",{className:"hb-form-field",children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsxs)("select",{className:"hb-input",value:a?a.value:"",onChange:r=>n(r.target.value),children:[!a&&(0,ne.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(r=>(0,ne.jsx)("option",{value:r.value,children:r.label},r.value))]}),a?.note&&(0,ne.jsx)("span",{className:"hb-form-note",children:a.note})]})}return(0,ne.jsx)(qO,{field:e,value:t,onChange:n})}function qO({field:e,value:t,onChange:n}){let a=e.kind==="radio",r=a?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(a)return n(i.value);let l=r.includes(i.value)?r.filter(s=>s!==i.value):[...r,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,ne.jsxs)("div",{className:"hb-form-field",role:a?"radiogroup":"group","aria-label":e.label,children:[(0,ne.jsx)("span",{className:"hb-form-label",children:(0,ne.jsx)(Z,{text:e.label})}),(0,ne.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=r.includes(i.value);return(0,ne.jsxs)("button",{type:"button",role:a?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,ne.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var Ep=S(j(),1);function kN(e){let t=1/0,n=-1/0;for(let a of e)for(let r of a)r!==null&&(t=Math.min(t,r),n=Math.max(n,r));return t===1/0?{low:0,high:0}:{low:t,high:n}}function SN(e,t,n){if(e===null)return"var(--hb-well)";let a,r;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));a=e<0?"--hb-warn":"--hb-good",r=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;a="--hb-accent",r=i===0?1:(e-t.low)/i}let o=Math.round(10+60*r);return`color-mix(in srgb, var(${a}) ${o}%, transparent)`}function Cp(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var va=S(N(),1),VO=6;function TN({title:e,rows:t,cols:n,values:a,unit:r,scale:o}){let[i,l]=(0,Ep.useState)(null),s=kN(a),u=n.length<=VO;return(0,va.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,va.jsx)("div",{className:"hb-card-title",children:e}),(0,va.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,va.jsx)("span",{}),n.map((c,p)=>(0,va.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:c},p)),t.map((c,p)=>(0,va.jsxs)(Ep.Fragment,{children:[(0,va.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:c}),n.map((d,h)=>{let f=a[p][h];return(0,va.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:SN(f,s,o)},onClick:()=>l({row:p,col:h}),"aria-label":`${c}, ${d}: ${f===null?"no data":Cp(f,r)}`,children:u&&f!==null?Cp(f,r):""},h)})]},p))]}),i&&(0,va.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,va.jsx)("b",{children:Cp(a[i.row][i.col],r)})]})]})}var NN=12;function CN(e,t){let n=AN(e.cols),a=AN(e.rows),r=Array.isArray(e.values)?e.values:[];if(!n.length||!a.length||!r.length)return t.drop("heatmap needs rows, cols and values");let o=U(n,NN,t,"cols"),i=[],l=[];if(a.forEach((c,p)=>{let d=r[p];if(!Array.isArray(d)){t.at("values").at(p).drop(`no values for row "${c}"`);return}if(d.length<o.length){t.at("values").at(p).drop(`row "${c}" has ${d.length} values, the heatmap has ${o.length} columns`);return}i.push(c),l.push(o.map((h,f)=>L(d[f])))}),!i.length)return t.drop("heatmap has no usable row");let s=U(i,NN,t,"rows"),u=l.slice(0,s.length);return _({type:"heatmap",title:D(e.title,80),rows:s,cols:o,values:u,unit:D(e.unit,12),scale:KO(e.scale,u)})}function AN(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let a=ar(n,24);a!==void 0&&t.push(a)}return t}function KO(e,t){return e==="sequential"||e==="diverging"?e:t.some(a=>a.some(r=>r!==null&&r<0))?"diverging":"sequential"}function EN(e,t,n,a){let r=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return r.forEach((i,l)=>{let s=we(i?.url)??we(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(_({url:s,caption:M([i.caption,i.alt,i.title],120),source:M([i.source,i.credit],60),...qe(i,t.at("images").at(l),n,a)}))}),o.length?_({type:"images",title:D(e.title,60),images:U(o,12,t,"photos")}):t.drop("images has no https photo")}var Mp=S(j(),1);var Ql=S(j(),1);var FO=new WeakMap;function MN(e,t,n="test"){FO.set(e,{state:t,origin:n})}var Sg=S(N(),1);function ZO(e,t){return`s:${((0,Ql.isValidElement)(e)?e.key:null)??t}`}function QO({child:e}){let t=(0,Ql.useRef)(null);return(0,Ql.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let a=()=>MN(n,n.firstElementChild?"ready":"skipped","renderer");a();let r=new MutationObserver(a);return r.observe(n,{childList:!0}),()=>r.disconnect()},[]),(0,Sg.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Uo(e){return(Array.isArray(e)?e:[e]).map((n,a)=>(0,Sg.jsx)(QO,{child:n},ZO(n,a)))}var yt=S(N(),1);function Tg(e,t){return`c:${((0,Mp.isValidElement)(e)?e.key:null)??t}`}var WO=["badge","button","link"];function RN({kinds:e,children:t}){return(0,yt.jsx)("div",{className:"hb-row",children:t.map((n,a)=>(0,yt.jsx)("div",{className:WO.includes(e[a])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},Tg(n,a)))})}function BN({children:e}){return(0,yt.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,yt.jsx)("div",{className:"hb-grid-cell",children:t},Tg(t,n)))})}function ON({children:e}){return(0,yt.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,yt.jsx)("div",{className:"hb-column",children:t},Tg(t,n)))})}function zN({title:e,collapsed:t,children:n}){let[a,r]=(0,Mp.useState)(!t);return t?(0,yt.jsxs)("div",{className:"hb-card hb-section",children:[(0,yt.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>r(!a),"aria-expanded":a,children:[(0,yt.jsx)("span",{className:"hb-card-title",children:(0,yt.jsx)(Z,{text:e??""})}),(0,yt.jsx)("svg",{className:a?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,yt.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),a&&(0,yt.jsx)("div",{className:"hb-section-body hb-appear",children:Uo(n)})]}):(0,yt.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,yt.jsx)("div",{className:"hb-card-title",children:(0,yt.jsx)(Z,{text:e})}),(0,yt.jsx)("div",{className:"hb-section-body",children:Uo(n)})]})}var PO=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],JO=3,ez=6,tz=3;function Ru(e,t,n,a){let r=e.type,o=te([e.children,e.items,e.blocks,e.content])??[],l=n>(r==="section"||r==="columns"?0:1),s=l?n:n+1,u=[];if(o.forEach((d,h)=>{u.push(...a(d,t.at("children").at(h),s))}),!u.length)return t.drop(`${r} has no children it can draw`),[];let c=M([e.title,e.label],60);if(l)return t.drop(`${r} nested too deep; drawn in place`),r==="section"&&c?[{type:"heading",text:c},...u]:u;if(r==="section"){let d=e.collapsed===!0,h=c;return!h&&d&&(h="Details"),[_({type:"section",title:h,collapsed:d,children:u})]}if(r==="columns")return u.length===1?u:[{type:"columns",children:U(u,tz,t,"children")}];let p=u.find(d=>PO.includes(d.type));return r==="row"&&p?(t.drop(`a ${p.type} can't sit in a row; drawn as a stack`),u):u.length===1?u:r==="row"?(u=U(u,JO,t,"children"),[{type:"row",children:u}]):(u=U(u,ez,t,"children"),[{type:"grid",children:u}])}var nz=6,az=30,rz=999;function Ng(e,t,n,a,r=!1){let o=te([e.tabs,e.items])??[],i=n>0||r,l=[];for(let s=0;s<o.length;s++){let u=oz(o[s],t.at("tabs").at(s),n,a);if(u&&(l.push(u),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:U(l,nz,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function oz(e,t,n,a){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let r=M([e.label,e.title],az);if(!r)return t.drop("tab needs a label");let o=iz(te([e.children,e.items,e.blocks,e.content])??[],t,n,a);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=rz?{label:r,children:o,badge:i}:{label:r,children:o}}function iz(e,t,n,a){let r=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?r.push(...Ng(o,l,0,a,!0)):r.push(...a(o,l,n))}),r}var Mi=S(j(),1);var jr=S(N(),1);function lz(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function _N({labels:e,badges:t=[],panel:n}){let a=(0,Mi.useContext)(To),r=(0,Mi.useContext)(or),[o,i]=sa({door:"identity",initial:()=>0,revive:p=>Number.isInteger(p)&&p>=0?p:null,stored:p=>p}),l=o<e.length?o:0,s=(0,Mi.useRef)([]),u=(0,Mi.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,jr.jsxs)("div",{className:"hb-tabs",children:[(0,jr.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:p=>{let d=lz(l,e.length,p.key);d!==l&&(p.preventDefault(),i(d),s.current[d]?.focus())},children:e.map((p,d)=>(0,jr.jsxs)("button",{type:"button",role:"tab",id:`${u}-tab-${d}`,"aria-controls":`${u}-panel`,"aria-selected":d===l,tabIndex:d===l?0:-1,className:d===l?"hb-tab hb-tab-on":"hb-tab",ref:h=>{s.current[d]=h},onClick:()=>i(d),"aria-label":t[d]?`${p}, ${t[d]} open`:void 0,children:[(0,jr.jsx)(Z,{text:p}),t[d]?(0,jr.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[d]}):null]},d))}),(0,jr.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${u}-panel`,"aria-labelledby":`${u}-tab-${l}`,children:a===null?Uo(n(l)):(0,jr.jsx)(or.Provider,{value:`${r}/${l}`,children:Uo(n(l))})},l)]})}var Bu=S(j(),1);var DN=[1,3,8,4,6];function LN(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Ag(e.title)===null?"none":"initial"}function Ag(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function HN(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let a of t)n=(n*31+a.codePointAt(0))%1000003;return`var(--hb-chart-${DN[n%DN.length]})`}var ce=S(N(),1);function $N({title:e,ranked:t,items:n,max:a}){let r=n.some(i=>i.bar!==void 0),o=a??Math.max(0,...n.map(i=>i.bar??0));return(0,ce.jsxs)("div",{className:r?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,ce.jsx)("div",{className:"hb-list-heading",children:(0,ce.jsx)(Z,{text:e})}),n.map((i,l)=>(0,ce.jsx)(sz,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function sz({item:e,rank:t,ceiling:n,id:a}){let{send:r}=(0,Bu.useContext)(ue),{externalResources:o,chatActions:i}=(0,Bu.useContext)(J),l=It(),s=Xe({info:e.info,title:e.infoTitle??e.title,id:a}),[u,c]=(0,Bu.useState)(!1),p=LN(e,t!==null,u||!l),d=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,h=(0,ce.jsxs)(ce.Fragment,{children:[t!==null&&(0,ce.jsx)("span",{className:"hb-list-rank",children:t}),p==="image"&&(0,ce.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),p==="icon"&&e.icon&&(0,ce.jsx)("span",{className:"hb-list-icon",children:(0,ce.jsx)(he,{name:e.icon,size:17,stroke:2.2})}),p==="initial"&&(0,ce.jsx)("span",{className:"hb-list-initial",style:{background:HN(e.title)},"aria-hidden":"true",children:Ag(e.title)}),(0,ce.jsxs)("span",{className:"hb-list-body",children:[(0,ce.jsx)("span",{className:"hb-list-title",children:(0,ce.jsx)(Z,{text:e.title})}),e.subtitle&&(0,ce.jsx)("span",{className:"hb-list-subtitle",children:(0,ce.jsx)(Z,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,ce.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,ce.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,ce.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${d}%`}})}),e.value&&(0,ce.jsx)("span",{className:"hb-list-value",children:(0,ce.jsx)(Z,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,ce.jsx)(uz,{})]});if(e.run||o&&e.url){let f=e.run,x=f?(0,ce.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?f:"No chat here.",disabled:!i,onClick:i?()=>r(f):void 0,children:h}):(0,ce.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:h});return s.has?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:"hb-list-split",children:[x,s.mark]}),s.peek]}):(0,ce.jsxs)(ce.Fragment,{children:[x,s.peek]})}return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[h,s.mark]}),s.peek]})}function uz(){return(0,ce.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M9 6l6 6-6 6"})})}var ka=S(j(),1);var Rp=S(j(),1);function Bp(e,t){let n=e.getContext?.("2d");if(!n)return null;let a=window.devicePixelRatio||1,r=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(r*a),e.height=Math.round(o*a),n.setTransform(a,0,0,a,0,0),{ctx:n,width:r,height:o}}function Ri(e,t){let n=e.style.color;e.style.color=`var(${t})`;let a=getComputedStyle(e).color;return e.style.color=n,a}function Op(){let[e,t]=(0,Rp.useState)(0);return(0,Rp.useEffect)(()=>{let n=()=>t(o=>o+1),a=typeof MutationObserver>"u"?null:new MutationObserver(n);a?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let r=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return r?.addEventListener?.("change",n),()=>{a?.disconnect(),r?.removeEventListener?.("change",n)}},[]),e}var wa={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function cz([e,t,n],a,r){let o=e*Math.cos(a)+n*Math.sin(a),i=-e*Math.sin(a)+n*Math.cos(a);return{x:o,y:t*Math.cos(r)-i*Math.sin(r),depth:t*Math.sin(r)+i*Math.cos(r)}}function UN(e,t,n,a,r,o){let i=e*wa.thick+(e-1)*wa.gap+wa.open,l=Math.hypot(wa.width,wa.depth+wa.pull),s=Math.min(r*.6/l,o*.9/(i*Math.cos(a)+l*Math.sin(a))),u=r*.36,c=o/2,p=([x,v,m])=>{let g=cz([x,v-i/2,m],n,a);return{x:u+g.x*s,y:c-g.y*s}},d=wa.width/2,h=wa.depth/2,f=0;return Array.from({length:e},(x,v)=>{let m=(t[v]??0)*wa.pull,g=wa.open*(t[v]??0)/2,b=f+g,y=b+wa.thick;f=y+wa.gap+g;let w=(E,H)=>({corners:E.map(p),strength:H}),k=[],T=Math.sin(n)>0?-d:d;Math.sin(n)!==0&&k.push(w([[T,b,m-h],[T,b,m+h],[T,y,m+h],[T,y,m-h]],.62)),k.push(w([[-d,b,m+h],[d,b,m+h],[d,y,m+h],[-d,y,m+h]],.5));let B=w([[-d,y,m-h],[d,y,m-h],[d,y,m+h],[-d,y,m+h]],.22);k.push(B);let O=B.corners.reduce((E,H)=>H.x>E.x?H:E);return{faces:k,label:{x:O.x+12,y:O.y+2}}})}function dz(e,t,n){let a=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let i=e[r],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(a=!a)}return a}function jN(e,t,n){for(let a=e.length-1;a>=0;a--)if(e[a].faces.some(r=>dz(r.corners,t,n)))return a;return null}var Pe=S(N(),1),IN=40,pz=28,hz=30,fz=340,bz={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},YN=e=>e*Math.PI/180;function GN({title:e,caption:t,layers:n}){let a=(0,ka.useRef)(null),r=(0,ka.useRef)([]),o=(0,ka.useRef)(null),[i,l]=(0,ka.useState)(0),[s,u]=(0,ka.useState)(pz),c=mz(i,n.length),p=Jt(a),d=Op(),h=n[i],f=k=>l(Math.max(0,Math.min(n.length-1,k))),x=k=>u(T=>Math.max(-IN,Math.min(IN,T+k)));(0,ka.useEffect)(()=>{let k=a.current,T=k&&Bp(k);!k||!T||(r.current=UN(n.length,c,YN(s),YN(hz),T.width,T.height),gz(T.ctx,k,T.width,T.height,r.current,n.map(B=>B.tone),n.map(B=>B.label),c))},[c,s,p,d,n]);function v(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function m(k){if(!o.current)return;let T=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(T)},x(T*.5)}function g(k){if(o.current&&o.current.moved<5){let T=k.currentTarget.getBoundingClientRect(),B=jN(r.current,k.clientX-T.left,k.clientY-T.top);B!==null&&f(B)}o.current=null}function b(k){let T={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>f(i+1),ArrowDown:()=>f(i-1)};T[k.key]&&(k.preventDefault(),k.stopPropagation(),T[k.key]())}function y(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),f(i+(k.key==="ArrowRight"?1:-1)))}let w=h.note?` ${h.note.replace(/\*\*/g,"")}`:"";return(0,Pe.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,Pe.jsx)("div",{className:"hb-card-title",children:e}),(0,Pe.jsxs)("div",{className:"hb-layers-body",children:[(0,Pe.jsxs)("div",{className:"hb-layers-stage",children:[(0,Pe.jsx)("canvas",{ref:a,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${h.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:v,onPointerMove:m,onPointerUp:g,onPointerCancel:()=>{o.current=null},onKeyDown:b}),(0,Pe.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,Pe.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,Pe.jsxs)("div",{className:"hb-layers-side",onKeyDown:y,children:[(0,Pe.jsxs)("div",{className:"hb-steps-head",children:[(0,Pe.jsx)("div",{className:"hb-steps-title",children:h.label}),(0,Pe.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,Pe.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:h.note&&(0,Pe.jsx)("p",{className:"hb-steps-text",children:(0,Pe.jsx)(Z,{text:h.note})})}),(0,Pe.jsx)("div",{className:"hb-steps-foot",children:(0,Pe.jsxs)("div",{className:"hb-steps-moves",children:[(0,Pe.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>f(i-1),children:"Back"}),(0,Pe.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>f(i+1),children:"Next"})]})}),(0,Pe.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,T)=>(0,Pe.jsx)("li",{children:(0,Pe.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":T===i,onClick:()=>f(T),children:k.label})},T))})]})]})]})}function mz(e,t){let[n,a]=(0,ka.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),r=(0,ka.useRef)(n);return r.current=n,(0,ka.useEffect)(()=>{let o=Array.from({length:t},(u,c)=>c===e?1:0);if(Zl()||typeof requestAnimationFrame!="function")return a(o);let i=r.current,l=performance.now(),s=requestAnimationFrame(function u(c){let p=Math.min(1,(c-l)/fz),d=p<.5?2*p*p:1-(-2*p+2)**2/2;a(o.map((h,f)=>(i[f]??0)+(h-(i[f]??0))*d)),p<1&&(s=requestAnimationFrame(u))});return()=>cancelAnimationFrame(s)},[e,t]),n}function gz(e,t,n,a,r,o,i,l){let s=Ri(t,"--hb-surface"),u=Ri(t,"--hb-ink"),c=Ri(t,"--hb-accent"),p=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,a),e.lineWidth=1,e.textBaseline="middle",r.forEach((d,h)=>{let f=(l[h]??0)>.5,x=f?c:Ri(t,bz[o[h]]);d.faces.forEach((v,m)=>{let g=m===d.faces.length-1;e.beginPath(),v.corners.forEach((b,y)=>y?e.lineTo(b.x,b.y):e.moveTo(b.x,b.y)),e.closePath(),e.shadowColor=c,e.shadowBlur=f&&g?18*(l[h]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=g&&f?.45:v.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=u,e.stroke()}),e.globalAlpha=f?1:.65,e.fillStyle=f?c:u,e.font=`${f?700:600} 12.5px ${p}`,e.fillText(i[h],d.label.x,d.label.y)}),e.globalAlpha=1}var xz=["blue","amber","green","violet","accent","grey"];function XN(e,t){let n=[];return(te([e.layers,e.levels])??[]).forEach((a,r)=>{let o=M([a?.label,a?.title,a?.name],24);if(!o)return t.at("layers").at(r).drop("layer needs a label");let i=xz.includes(a.tone)?a.tone:"blue";n.push(_({label:o,tone:i,note:M([a.note,a.text,a.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):_({type:"layers",title:D(e.title,80),caption:D(e.caption,200),layers:U(n,12,t,"layers")})}var yz=12;function qN(e,t,n,a){let r=te([e.items,e.rows]);if(!r)return t.drop("list needs items");let o=[];if(r.forEach((s,u)=>{let c=vz(s);if(!c){t.at("items").at(u).drop("row has no title");return}if(ze(c.run)){t.at("items").at(u).drop(bn);return}o.push({...c,...qe(s,t.at("items").at(u),n,a)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return _({type:"list",title:M([e.title],60),ranked:i,max:l,items:U(o,yz,t,"rows")})}function vz(e){if(typeof e=="string"){let o=M([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label],80),n=t??M([e.text],160);if(!n)return null;let a=t?e.text:void 0,r=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return _({title:n,subtitle:Ke([e.subtitle,e.description,e.detail,e.note,a],160),value:wz(e,r),bar:r,icon:wo(e.icon),image:we(e.image),run:M([e.run],300),url:we(e.url)})}function wz(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let a=Or([e[n]],30);if(a!==void 0)return a}return t===void 0?void 0:Or([t],30)}var Q=S(N(),1);function kz(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let a=1;a<n.length;a++)if(e<n[a].at)return(a-1+(e-n[a-1].at)/(n[a].at-n[a-1].at))/(n.length-1);return 1}function Sz(e,t,n){let a=e===null?"no data":C(e,n);if(t===null)return e===null?"no data / no data":`${a} / no data`;let r=C(t),o=C(t,n);return!n||o!==r&&o!==`${r} ${n}`?`${a} / ${o}`:`${e===null?a:C(e)} / ${r} ${n}`}function Tz(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function Nz(e,t,n="good",a=1/0){if(e===null)return n;let r=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!r.length)return n;let o=0,i;for(let l of r){let s=Math.min(l.at,a);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var Pl=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),Bi=e=>`${Math.round(e*1e4)/100}%`;function Az(e,t){let n=[],a=0;for(let r of[...e].sort((o,i)=>o.at-i.at)){if(!r.tone)continue;let o=Math.max(a,Pl(r.at,t));o>a&&n.push({from:a,to:o,tone:r.tone}),a=o}return n}function FN({title:e,value:t,goal:n,unit:a,steps:r,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:u=[]}){let c=s.length?s:[],p=c.length?[]:r,d=o==="circle"||o==="dashboard",h=d?Pl(t,n):kz(t,n,p),f=Tz(t,n),x=Nz(t,c,l??"good",n??1/0);return(0,Q.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,Q.jsxs)("div",{className:"hb-progress-head",children:[(0,Q.jsx)("span",{className:"hb-progress-icon",children:(0,Q.jsx)(he,{name:"trophy",size:19,stroke:2.2})}),(0,Q.jsx)("span",{className:"hb-card-title",children:e}),(0,Q.jsxs)("span",{className:"hb-progress-amount",children:[(0,Q.jsx)(he,{name:"flame",size:15,stroke:2.2}),Sz(t,n,a)]}),i&&!d&&(0,Q.jsxs)("span",{className:"hb-progress-pct",children:[f,"%"]})]}),d?(0,Q.jsx)(Oz,{shape:o,share:h,percent:i?f:null,marks:c,segments:u,goal:n}):u.length?(0,Q.jsx)(Mz,{segments:u,goal:n,unit:a}):p.length?(0,Q.jsx)(Rz,{steps:p,value:t,share:h,unit:a}):(0,Q.jsx)(Cz,{share:h,marks:c,goal:n,unit:a})]})}function Cz({share:e,marks:t,goal:n,unit:a}){let r=Az(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:o,children:[r.map((l,s)=>(0,Q.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:Bi(l.from),width:Bi(l.to-l.from)}},s)),(0,Q.jsx)("span",{className:"hb-progress-fill",style:{width:Bi(e)}})]}),t.map((l,s)=>(0,Q.jsx)("span",{className:"hb-progress-mark",style:{left:Bi(Pl(l.at,n))}},s)),(0,Q.jsx)(Ez,{marks:t,goal:n,unit:a})]});return t.length?(0,Q.jsx)("div",{className:"hb-progress-line",children:i}):i}function Ez({marks:e,goal:t,unit:n}){let a=e.filter(r=>r.label!==void 0);return a.length?(0,Q.jsx)("div",{className:"hb-progress-mark-labels",children:a.map((r,o)=>(0,Q.jsx)("span",{style:{left:Bi(Math.min(.96,Math.max(.04,Pl(r.at,t))))},children:typeof r.label=="number"?C(r.label,n):r.label},o))}):null}function Mz({segments:e,goal:t,unit:n}){let a=0,r=e.map((o,i)=>{let l=a;return a=Math.min(1,a+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:a-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:r.filter(o=>o.width>0).map(o=>(0,Q.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:Bi(o.left),width:Bi(o.width)}},o.key))}),r.some(o=>o.label)&&(0,Q.jsx)("div",{className:"hb-legend",children:r.filter(o=>o.label).map(o=>(0,Q.jsxs)("span",{className:"hb-legend-item",children:[(0,Q.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,Q.jsx)("span",{className:"hb-legend-value",children:C(o.value,n)})]},o.key))})]})}function Rz({steps:e,value:t,share:n,unit:a}){let r=e.length,o=`${50/r}%`,i=(r-1)/r*100;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:"hb-progress-nodes",children:[(0,Q.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,Q.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let u=t!==null&&t>=l.at;return(0,Q.jsx)("span",{className:u?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/r*100}%`},children:(0,Q.jsx)(he,{name:u?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,Q.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${r}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,Q.jsx)("span",{children:typeof l.label=="number"?C(l.label,a):l.label},s))})]})}var Wl=50;function VN(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function Bz(e){return 2*Math.PI*Wl*(e==="dashboard"?270/360:1)}function KN(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function Oz({shape:e,share:t,percent:n,marks:a,segments:r,goal:o}){let i=Bz(e),l=e==="dashboard"?(0,Q.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,Q.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:Wl}),s=0,u=r.map(c=>{let p=s;return s=Math.min(1,s+(o===null?0:Math.max(0,c.value/o))),{from:p,to:s,tone:c.tone??"good"}});return(0,Q.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,Q.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,u.length?u.filter(c=>c.to>c.from).map((c,p)=>(0,Q.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${c.tone}`,cx:"60",cy:"60",r:Wl,transform:KN(e),strokeDasharray:`${i*(c.to-c.from)} ${i}`,strokeDashoffset:-i*c.from},p)):(0,Q.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:Wl,transform:KN(e),strokeDasharray:`${i*t} ${i}`}),a.map((c,p)=>{let[d,h]=VN(Pl(c.at,o),Wl-9,e),[f,x]=VN(Pl(c.at,o),Wl+9,e);return(0,Q.jsx)("line",{className:"hb-progress-ring-mark",x1:d,y1:h,x2:f,y2:x},p)})]}),n!==null&&(0,Q.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var zz={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},_z={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function Cg(e){return typeof e=="string"?zz[e.toLowerCase()]:void 0}function Dz(e){return typeof e=="string"?_z[e.toLowerCase()]:void 0}function Lz(e,t){let n=D(e?.label,28)??L(e?.label),a=L(e?.at);return n==null||a===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:a}}function Hz(e,t){let n=L(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let a=D(e?.label,28)??L(e?.label);return _({at:n,label:a===null?void 0:a,tone:Cg(e?.tone)})}function $z(e,t){let n=L(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):_({value:n,label:D(e?.label,28),tone:Cg(e?.tone)})}function ZN(e,t){let n=D(e.title,40);if(!n)return t.drop("progress needs a title");let a=L(e.value);if(a===null&&e.value!==null)return t.drop("progress needs a numeric value");let r=L(e.goal);if(r===null&&e.goal!==null||r!==null&&r<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((p,d)=>{let h=Hz(p,t.at("thresholds").at(d));h&&o.push(h)}),o.sort((p,d)=>p.at-d.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((p,d)=>{let h=Lz(p,t.at("steps").at(d));h&&l.push(h)}),l.sort((p,d)=>p.at-d.at));let u=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((p,d)=>{let h=$z(p,t.at("segments").at(d));h&&u.push(h)}),_({type:"progress",title:n,value:a,goal:r,unit:D(e.unit,12),shape:Dz(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:Cg(e.tone),steps:U(l,6,t,"checkpoints"),thresholds:o.length?U(o,6,t,"thresholds"):void 0,segments:u.length?U(u,5,t,"segments"):void 0})}var QN=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,Uz=4,jz=8,Iz=3,Yz=1e3,Gz=60,Xz=10;function WN(e,t){let n=qz(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let a=new Set([n.name]),r=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[c,p]of Object.entries(o)){let d=L(p);if(!QN.test(c)||No(c)||a.has(c)||d===null){t.at("values").drop(`value "${c}" left out: a new name and a number, please`);continue}a.add(c),r.push([c,d])}let i=[];(te([e.inputs,e.sliders])??[]).forEach((c,p)=>{let d=Mm(c,t.at("inputs").at(p));if(d){if(a.has(d.id))return t.at("inputs").at(p).drop(`name "${d.id}" is used twice`);a.add(d.id),i.push(d)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((te([l.piles,l.series,e.piles,e.series])??[]).forEach((c,p)=>{let d=Vz(c,a,t.at("view").at("piles").at(p));d&&s.push(d)}),!s.length)return t.drop("simulate has no pile it can work out");let u=L(l.per);return _({type:"simulate",title:M([e.title],80),t:n,inputs:U(i,Uz,t,"inputs"),values:U(r,jz,t,"values"),view:l.kind==="chart"?"chart":"dots",per:u!==null&&u>0?u:void 0,start:D(l.start,40),piles:U(s,Iz,t,"piles"),unit:D(e.unit,12),source:D(e.source,120)})}function qz(e){if(!e||typeof e!="object")return null;let t=D(e.name,24),n=L(e.to);if(!t||!QN.test(t)||No(t)||n===null||n<=0)return null;let a=L(e.step),r=Math.max(a!==null&&a>0?a:1,n/Yz),o=L(e.speed),i=o!==null&&o>0?Math.min(Gz,n/o):Xz;return _({name:t,to:n,step:r,unit:D(e.unit,12),seconds:i})}function Vz(e,t,n){let a=M([e?.name,e?.label],40),r=M([e?.formula,e?.expr],300);if(!a||!r)return n.drop("pile needs a name and a formula");try{let o=ir(lr(r)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return _({name:a,formula:r,adds:M([e.adds],40)})}var ln=S(j(),1);var Ou=S(j(),1);function Eg(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function PN(e,t){let n=[];for(let a=0;a*t<=e+1e-9;a++)n.push(Eg(a*t,t));return n}function zp(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function JN(e,t){return t>0?e!==void 0&&t/e<=600?e:zp(t/(e===void 0?150:600)):e??1}function e4(e,t,n,a){let o=[t,...n.slice(0,a+1)].findIndex(i=>e<i);return o<0?a+1:o}var on=S(N(),1),Kz=280,Fz=14;function t4({piles:e,amounts:t,start:n,per:a,most:r,playing:o,unit:i,label:l}){let s=t.map(p=>Math.max(0,Math.round((p??0)/a))),u=Math.max(0,Math.round(n/a)),c=Math.max(1,...r.map(p=>Math.round(p/a)));return(0,on.jsxs)(on.Fragment,{children:[(0,on.jsx)("div",{className:"hb-sim-piles",children:e.map((p,d)=>(0,on.jsx)(Zz,{k:d,name:p.name,amount:t[d],counts:s,startDots:u,tallest:c,playing:o,unit:i},d))}),(0,on.jsxs)("div",{className:"hb-legend",children:[(0,on.jsxs)("span",{className:"hb-legend-item",children:[(0,on.jsx)("i",{className:"hb-legend-dot",style:{background:oe(0)}}),`${l??"Start"} (a dot is ${C(a,i,{full:!0})})`]}),e.map((p,d)=>(0,on.jsxs)("span",{className:"hb-legend-item",children:[(0,on.jsx)("i",{className:"hb-legend-dot",style:{background:oe(d+1)}}),p.adds??p.name]},d))]})]})}function Zz({k:e,name:t,amount:n,counts:a,startDots:r,tallest:o,playing:i,unit:l}){let s=(0,Ou.useRef)(null),u=(0,Ou.useRef)([]),c=Jt(s),p=Op(),d=a[e],h=Math.max(20,Math.floor(c/Fz)),f=c/h,x=Math.ceil(o/h)*f,v=n===null?"\u2013":C(n,l,{full:!0});return(0,Ou.useEffect)(()=>{let m=s.current;if(!m)return;let g=i&&!Zl(),b=0,y=()=>{let w=Bp(m,x);if(!w)return;let k=performance.now(),T=[1,2,3,4].map(O=>Ri(m,`--hb-chart-${O}`));for(u.current.length=Math.min(u.current.length,d);u.current.length<d;)u.current.push(g?k:0);let B=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let O=0;O<d;O++){let E=Math.min(1,(k-u.current[O])/Kz);E<1&&(B=!0),w.ctx.fillStyle=T[e4(O,r,a,e)],w.ctx.beginPath(),w.ctx.arc(O%h*f+f/2,w.height-(Math.floor(O/h)*f+f/2),f*.38*E,0,Math.PI*2),w.ctx.fill()}B&&(b=requestAnimationFrame(y))};return y(),()=>cancelAnimationFrame(b)},[d,a.join(),r,c,x,p]),(0,on.jsxs)("div",{className:"hb-sim-pile",children:[(0,on.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,on.jsx)("div",{className:"hb-sim-amount",children:v}),(0,on.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${v}, ${d} dots`})]})}var a4=S(j(),1);var kn=S(N(),1),zu=220,Ir={left:52,right:12,top:10,bottom:22};function r4({piles:e,lines:t,times:n,index:a,unit:r}){let o=(0,a4.useRef)(null),i=Jt(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(g=>g??0)),u=zp(s/4),c=Math.ceil(s/u)*u,p=zp(l/5),d=g=>Ir.left+g/l*(i-Ir.left-Ir.right),h=g=>zu-Ir.bottom-g/c*(zu-Ir.top-Ir.bottom),f=Array.from({length:Math.round(c/u)+1},(g,b)=>b*u),x=Array.from({length:Math.floor(l/p+1e-9)+1},(g,b)=>b*p),v=n[a],m=e.map((g,b)=>`${g.name} ${n4(t[b][a],r)}`).join(", ");return(0,kn.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,kn.jsxs)("svg",{width:"100%",height:zu,viewBox:`0 0 ${i} ${zu}`,role:"img","aria-label":`Line chart at ${C(v)}: ${m}`,children:[f.map(g=>(0,kn.jsxs)("g",{children:[(0,kn.jsx)("line",{x1:Ir.left,x2:i-Ir.right,y1:h(g),y2:h(g),className:"hb-sim-grid"}),(0,kn.jsx)("text",{x:Ir.left-6,y:h(g)+4,textAnchor:"end",children:C(g,r)})]},g)),x.map(g=>(0,kn.jsx)("text",{x:d(g),y:zu-6,textAnchor:"middle",children:C(g)},g)),e.map((g,b)=>{let y=Co(t[b].slice(0,a+1).map((k,T)=>k===null?null:[d(n[T]),h(k)])),w=t[b][a];return(0,kn.jsxs)("g",{style:{color:oe(b+1)},children:[y.map((k,T)=>(0,kn.jsx)("polyline",{points:k.pts.map(([B,O])=>`${B.toFixed(1)},${O.toFixed(1)}`).join(" "),className:"hb-sim-line"},T)),w!==null&&(0,kn.jsx)("circle",{cx:d(v),cy:h(w),r:4.5,className:"hb-sim-point"})]},b)})]}),(0,kn.jsx)("div",{className:"hb-legend",children:e.map((g,b)=>(0,kn.jsxs)("span",{className:"hb-legend-item",children:[(0,kn.jsx)("i",{className:"hb-legend-dot",style:{background:oe(b+1)}}),g.name,(0,kn.jsx)("span",{className:"hb-legend-value",children:n4(t[b][a],r)})]},b))})]})}function n4(e,t){return e==null?"\u2013":C(e,t,{full:!0})}var rt=S(N(),1);function i4(e){let{title:t,t:n,inputs:a,values:r,piles:o,unit:i,source:l}=e,s=(0,ln.useRef)(null),u=(0,ln.useRef)(n.to),[c,p]=sa({door:"identity",initial:()=>Object.fromEntries(a.map(A=>[A.id,A.value])),revive:A=>{if(!A||typeof A!="object"||Array.isArray(A))return null;let Y=new Set(a.map(je=>je.id)),xe={};for(let[je,I]of Object.entries(A))Y.has(je)&&typeof I=="number"&&isFinite(I)&&(xe[je]=I);return xe},stored:A=>A}),d=(0,ln.useMemo)(()=>new Map(Object.entries(c)),[c]),[h,f]=sa({door:"identity",field:"~view",initial:()=>e.view,revive:A=>A==="dots"||A==="chart"?A:null,stored:A=>A}),[x,v]=(0,ln.useState)(n.to),[m,g]=(0,ln.useState)(!1),b=(0,ln.useMemo)(()=>o.map(A=>lr(A.formula)),[o]),y=(0,ln.useMemo)(()=>new Map([...r,...d]),[r,d]),w=(0,ln.useMemo)(()=>PN(n.to,n.step),[n]),k=(0,ln.useMemo)(()=>o4(b,y,n.name,w),[b,y,n.name,w]),T=(0,ln.useMemo)(()=>{let A=new Map([...r,...a.map(xe=>[xe.id,xe.max])]),Y=o4(b,A,n.name,[n.to]);return b.map((xe,je)=>Math.max(0,Y[je][0]??0,...k[je].map(I=>I??0)))},[b,r,a,k,n]),B=JN(e.per,T.reduce((A,Y)=>A+Y,0)),O=Math.round(x/n.step),E=k.map(A=>A[O]??null);Wz(m,()=>g(!1),u,n,v),Pz(s,m,()=>g(!1));function H(){if(m)return g(!1);u.current>=n.to&&(u.current=0,v(0)),g(!0)}function $(A){g(!1),u.current=A,v(A)}return(0,rt.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,rt.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,rt.jsx)("div",{className:"hb-card-title",children:(0,rt.jsx)(Z,{text:t})}),(0,rt.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,rt.jsx)("button",{type:"button","aria-pressed":h==="dots",onClick:()=>f("dots"),children:"Dots"}),(0,rt.jsx)("button",{type:"button","aria-pressed":h==="chart",onClick:()=>f("chart"),children:"Line chart"})]})]}),(0,rt.jsxs)("div",{className:"hb-sim-controls",children:[(0,rt.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:H,children:[(0,rt.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,rt.jsx)("path",{d:m?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),m?"Pause":"Play"]}),(0,rt.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,rt.jsxs)("span",{className:"hb-calc-head",children:[(0,rt.jsx)("span",{className:"hb-calc-label",children:n.unit?Qz(n.unit):n.name}),(0,rt.jsx)("span",{className:"hb-calc-value",children:`${C(x)} of ${C(n.to)}`})]}),(0,rt.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:A=>$(Number(A.target.value))})]}),a.map(A=>(0,rt.jsx)(Em,{input:A,value:d.get(A.id)??A.value,onMove:Y=>p({...c,[A.id]:Y})},A.id))]}),h==="dots"?(0,rt.jsx)(t4,{piles:o,amounts:E,start:k[0][0]??0,per:B,most:T,playing:m,unit:i,label:e.start}):(0,rt.jsx)(r4,{piles:o,lines:k,times:w,index:O,unit:i}),l&&(0,rt.jsx)(Xl,{text:l})]})}function Qz(e){return e.charAt(0).toUpperCase()+e.slice(1)}function o4(e,t,n,a){let r=Yd(hm);return e.map(o=>a.map(i=>fi(o,new Map(t).set(n,i),r)))}function Wz(e,t,n,a,r){(0,ln.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(a.to,n.current+(s-o)/1e3*(a.to/a.seconds)),o=s,r(Eg(n.current,a.step)),n.current>=a.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function Pz(e,t,n){(0,ln.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let a=new IntersectionObserver(([r])=>{r.isIntersecting||n()});return a.observe(e.current),()=>a.disconnect()},[t])}function l4(e,t){let n=te([e.items,e.steps])??[],a=[];return n.forEach((r,o)=>{let i=M([r?.title,r?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=L(r.tick);a.push(_({title:i,text:M([r.text,r.body,r.description],600),node:ko(r.node),image:we(r.image),holds:Jz(r.holds,t.at("items").at(o).at("holds")),send:r.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),a.length?_({type:"steps",title:D(e.title,80),for:ko(e.for)??ko(e.flow),items:U(a,12,t,"steps")}):t.drop("steps has no titled step")}function Jz(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[a,r]of Object.entries(e).slice(0,10)){let o=ko(a),i=o===void 0?void 0:xg(r,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var jo=S(j(),1);var Vt=S(N(),1);function s4({title:e,for:t,items:n}){let a=It(),[r,o]=(0,jo.useState)(0),[i,l]=(0,jo.useState)(()=>new Set),s=dk(),u=(0,jo.useRef)(null),c=n[r],p=f=>o(Math.max(0,Math.min(n.length-1,f)));(0,jo.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:r,from:u.current}),u.current=r},[t,n,r,s]),(0,jo.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function d(f){if(f.key==="ArrowRight")p(r+1);else if(f.key==="ArrowLeft")p(r-1);else return;f.preventDefault()}let h=a&&c.image&&!i.has(r)?c.image:void 0;return(0,Vt.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:d,children:[(0,Vt.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,Vt.jsx)("div",{className:"hb-card-title",children:e}),(0,Vt.jsx)("span",{className:"hb-steps-place",children:`${r+1} of ${n.length}`})]}),(0,Vt.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,Vt.jsx)("div",{className:"hb-steps-title",children:c.title}),c.text&&(0,Vt.jsx)("p",{className:"hb-steps-text",children:(0,Vt.jsx)(Z,{text:c.text})}),h&&(0,Vt.jsx)("img",{className:"hb-steps-photo",src:h,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(f=>new Set(f).add(r))},r)]}),(0,Vt.jsxs)("div",{className:"hb-steps-foot",children:[(0,Vt.jsx)("div",{className:"hb-steps-dots",children:n.map((f,x)=>(0,Vt.jsx)("button",{type:"button",className:x===r?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${f.title}`,"aria-current":x===r?"step":void 0,onClick:()=>p(x)},x))}),(0,Vt.jsxs)("div",{className:"hb-steps-moves",children:[(0,Vt.jsx)("button",{type:"button",className:"hb-pill",disabled:r===0,onClick:()=>p(r-1),children:"Back"}),(0,Vt.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:r===n.length-1,onClick:()=>p(r+1),children:"Next"})]})]})]})}function u4(e,t){let n=L(e.count);if(n===null)return t.drop("streak needs a numeric count");let a=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let u=D(l?.label,4);if(!u){t.at("days").at(s).drop("day has no label");return}a.push(_({label:u,date:D(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=D(e.label,30)??"Current streak",i=D(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:U(a,7,t,"days")}}var Kt=S(N(),1);function e_(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function c4({count:e,label:t,unit:n,days:a}){return(0,Kt.jsxs)("div",{className:"hb-card hb-streak",children:[(0,Kt.jsxs)("div",{className:"hb-streak-head",children:[(0,Kt.jsxs)("div",{children:[(0,Kt.jsx)("div",{className:"hb-streak-label",children:t}),(0,Kt.jsxs)("div",{className:"hb-streak-count",children:[Yt(e,{digits:3})," ",(0,Kt.jsx)("span",{children:e_(e,n)})]})]}),(0,Kt.jsx)("span",{className:"hb-streak-medal",children:(0,Kt.jsx)(he,{name:"star",size:24,stroke:2.4})})]}),a.length>0&&(0,Kt.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${a.length}, minmax(0, 1fr))`},children:a.map((r,o)=>(0,Kt.jsxs)("div",{className:r.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,Kt.jsx)("span",{className:"hb-streak-day-label",children:r.label}),r.done?(0,Kt.jsx)("span",{className:"hb-streak-done",children:(0,Kt.jsx)(he,{name:"check",size:15,stroke:2.6})}):(0,Kt.jsx)("span",{className:"hb-streak-date",children:r.date??"\xB7"}),(0,Kt.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var t_=8,Mg=120,n_=["title","label","name","caption","text"],a_=["subtitle","value","text","caption","note","description"];function r_(e){let t=vo(e,Mg);if(t===e)return t;let n=e.slice(0,Mg-1),a=n.search(/\s\S*$/);if(a>Mg/2)return t;let r=n.slice(0,Math.max(a,0)).replace(/[\s,;:.–—-]+$/,"");return r?`${r}\u2026`:""}function d4(e,t,n,a){let r=te([e.items,e.tiles]);if(!r)return t.drop("tiles needs items");let o=[];return r.forEach((i,l)=>{let s=o_(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(ze(s.ask)||ze(s.run)){t.at("items").at(l).drop(bn);return}o.push({...s,...qe(i,t.at("items").at(l),n,a)})}),o.length?{type:"tiles",items:U(o,t_,t,"tiles")}:t.drop("tiles has no item with a title")}function o_(e){if(!e||typeof e!="object")return null;let t=n_.find(r=>D(e[r])!==void 0);if(!t)return null;let n=[];for(let r of a_){let o=ar(e[r],1/0);r!==t&&o!==void 0&&n.push(o)}let a=n.length&&r_(n.join(" \xB7 "))||void 0;return _({title:D(e[t],40),subtitle:a,image:we(e.image),icon:wo(e.icon),ask:D(e.ask,300),run:D(e.run,300)})}var _u=S(j(),1);var vt=S(N(),1),p4=[1,4,8,3,6];function h4({items:e}){return(0,vt.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,vt.jsx)(l_,{tile:t,wash:p4[n%p4.length],id:`items.${n}`},n))})}function i_(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function l_({tile:e,wash:t,id:n}){let{send:a,fill:r}=(0,_u.useContext)(ue),{chatActions:o}=(0,_u.useContext)(J),i=It(),l=Xe({info:e.info,title:e.infoTitle??e.title,id:n}),[s,u]=(0,_u.useState)(!1),c=i_(e,a,r),p=`var(--hb-chart-${t})`,d=(0,vt.jsxs)(vt.Fragment,{children:[i&&e.image&&!s&&(0,vt.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),e.icon&&(0,vt.jsx)("span",{className:"hb-tile-icon",children:(0,vt.jsx)(he,{name:e.icon,size:18,stroke:2.2})}),(0,vt.jsxs)("span",{className:"hb-tile-text",children:[(0,vt.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,vt.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),h={background:`linear-gradient(140deg, ${p}, color-mix(in srgb, ${p} 55%, #140c24))`},f=l.has&&!c?l.open:void 0,x=c?(0,vt.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?c:void 0,title:o?e.run:"No chat here.",style:h,children:d}):(0,vt.jsx)("div",{className:f?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:h,onClick:f,children:d});return l.has?(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,vt.jsx)(ma,{peek:l.peek})]}):x}var f4=12;function b4(e,t,n,a){let r=s_(e,t);if(!r)return t.drop("timeline needs groups");let o=[];return r.forEach(({group:i,at:l})=>{let s=te([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let u=[];if(s.forEach((c,p)=>{let d=u_(c);if(!d){l.at("items").at(p).drop("stop has no title");return}u.push({...d,...qe(c,l.at("items").at(p),n,a)})}),!u.length){l.drop("group has no stop with a title");return}o.push({label:D(i.label,50)??"",items:U(u,12,l,"stops")})}),o.length?_({type:"timeline",title:D(e.title,60),groups:U(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function s_(e,t){if(Array.isArray(e.groups))return e.groups.map((a,r)=>({group:a,at:t.at("groups").at(r)}));let n=te([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function u_(e){if(!e||typeof e!="object")return null;let t=M([e.title,e.name,e.label,e.activity,e.event],80),n=D(e.time,60),a=Ke([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>f4&&(t=n,n=void 0),t?_({time:n?.slice(0,f4),title:t,place:M([e.place,e.location],60),note:a,icon:wo(e.icon)}):null}var wt=S(N(),1),Rg=e=>`${Math.round(e)}\xB0`;function c_({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,wt.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,wt.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,wt.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,wt.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,a=t.flatMap((r,o)=>o?[", ",r]:[r]);return(0,wt.jsxs)("p",{className:"hb-brief-line",children:[a,n&&(0,wt.jsxs)(wt.Fragment,{children:[", and ",n]}),"."]})}function m4({greeting:e,date:t,place:n,temp:a,condition:r,high:o,low:i,sky:l,counts:s}){let u=[o!==void 0?`H ${Rg(o)}`:null,i!==void 0?`L ${Rg(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,wt.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,wt.jsxs)("div",{className:"hb-brief-top",children:[(0,wt.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,wt.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,wt.jsx)("h2",{children:e})]}),a!==void 0&&(0,wt.jsxs)("div",{className:"hb-brief-wx",children:[(0,wt.jsx)("span",{className:"hb-brief-temp",children:Rg(a)}),(0,wt.jsx)("span",{className:"hb-brief-sky",children:[r,u].filter(Boolean).join(" \xB7 ")})]})]}),(0,wt.jsx)(c_,{counts:s})]})}var d_=["clear","cloud","rain","snow","storm","fog","night"],Bg=e=>{let t=L(e);return t!==null&&t>=0?Math.floor(t):0};function g4(e,t){let n=M([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let a=e.counts??{};return _({type:"briefing",greeting:n,date:M([e.date],40),place:M([e.place],60),temp:L(e.temp)??void 0,condition:M([e.condition],40),high:L(e.high)??void 0,low:L(e.low)??void 0,sky:d_.includes(e.sky)?e.sky:"clear",counts:{overdue:Bg(a.overdue),need:Bg(a.need),handled:Bg(a.handled)}})}var Oi=S(j(),1);var sn=S(N(),1);function p_({idea:e,group:t}){let{fill:n}=(0,Oi.useContext)(ue),{chatActions:a}=(0,Oi.useContext)(J),r=It(),[o,i]=(0,Oi.useState)(!1);return(0,sn.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!a,onClick:a?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[r&&!o&&(0,sn.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,sn.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,sn.jsx)("small",{children:e.note})]})]})}function h_({group:e}){let{fill:t}=(0,Oi.useContext)(ue),{chatActions:n}=(0,Oi.useContext)(J);return(0,sn.jsxs)("article",{className:"hb-prep-group",children:[(0,sn.jsxs)("div",{className:"hb-prep-head",children:[(0,sn.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,sn.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,sn.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((a,r)=>(0,sn.jsx)(p_,{idea:a,group:e.title},r))}),e.ask&&(0,sn.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function x4({groups:e}){return(0,sn.jsxs)("div",{className:"hb-prep",children:[(0,sn.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,sn.jsx)(h_,{group:t},n))]})}function y4(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((a,r)=>{let o=M([a?.title],60),i=(Array.isArray(a?.ideas)?a.ideas:[]).map(u=>{let c=M([u?.title],40),p=we(u?.photo);return!c||!p||ze(c)?null:_({title:c,note:M([u?.note],80),photo:p,link:we(u?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(r).drop("a group needs a title and 2-4 ideas");return}let l=M([a?.ask?.label],40),s=M([a?.ask?.text],160);n.push(_({title:o,date:M([a?.date],30),ideas:i,ask:l&&s&&!ze(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var f_=["overdue","today","soon","open"],b_=["closed","tracking","protected"],v4=(e,t,n)=>(Array.isArray(e)?e:[]).map(a=>M([a],n)).filter(a=>!!a).slice(0,t);function w4(e){if(!e||typeof e!="object")return;let t=_({from:M([e.from],120),received:M([e.received],40),about:v4(e.about,4,60),trail:v4(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function k4(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((r,o)=>{let i=M([r?.id],40),l=M([r?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=M([r?.help],120),u=we(r?.link?.url),c=M([r?.link?.label],40);n.push(_({id:i,title:l,amount:M([r?.amount],20),state:f_.includes(r?.state)?r.state:"open",stateText:M([r?.stateText],60),help:s&&!ze(s)?s:void 0,link:u&&c?{label:c,url:u}:void 0,details:w4(r?.details)}))});let a=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((r,o)=>{let i=M([r?.id],40),l=M([r?.title],80);if(!i||!l||!b_.includes(r?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}a.push(_({id:i,title:l,amount:M([r?.amount],20),kind:r.kind,verb:M([r?.verb],30)??"",why:M([r?.why],120),reopen:r?.reopen===!0?!0:void 0,details:w4(r?.details)}))}),{type:"tracker",need:n,handled:a}}var Sa=S(j(),1);var K=S(N(),1),S4="hermes-genui.tracker.view",Og="hermes-genui.tracker.handled";function zg(e){try{return localStorage.getItem(e)}catch{return null}}function T4(e,t){try{localStorage.setItem(e,t)}catch{}}function N4({d:e}){return e?(0,K.jsxs)("details",{className:"hb-tr-details",children:[(0,K.jsx)("summary",{children:"Details"}),(0,K.jsxs)("dl",{children:[e.from&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"From"}),(0,K.jsx)("dd",{children:e.from})]}),e.received&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"Received"}),(0,K.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"About"}),(0,K.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("dt",{children:"So far"}),(0,K.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function m_({card:e}){let{fill:t}=(0,Sa.useContext)(ue),{externalResources:n,chatActions:a}=(0,Sa.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,K.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,K.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,K.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,K.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,K.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,K.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!a,onClick:a?()=>t(e.help):void 0,children:e.help})]}),(0,K.jsx)(N4,{d:e.details})]})}function g_({row:e,onReopen:t}){let{trackerManagement:n}=(0,Sa.useContext)(J);return(0,K.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,K.jsxs)("div",{className:"hb-tr-top",children:[(0,K.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,K.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,K.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,K.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,K.jsx)(N4,{d:e.details})]})}function A4({need:e,handled:t}){let{rest:n}=(0,Sa.useContext)(ue),{trackerManagement:a}=(0,Sa.useContext)(J),[r,o]=(0,Sa.useState)(()=>a&&zg(S4)==="done"?"done":"need"),[i,l]=(0,Sa.useState)([]),[s,u]=(0,Sa.useState)(!1),c=a?t.filter(f=>!i.includes(f.id)):t;(0,Sa.useEffect)(()=>{if(!a)return;let f=Number(zg(Og));T4(Og,String(t.length)),zg(Og)!==null&&Number.isFinite(f)&&t.length>f&&f>0&&u(!0)},[t.length,a]);let p=f=>{o(f),a&&T4(S4,f)},d=f=>{a&&(l(x=>[...x,f]),n?.(`/assistant/items/${f}`,{method:"POST",body:{status:"suggested"}}))},h=e.some(f=>f.state==="overdue");return(0,K.jsxs)("div",{className:"hb-tr",children:[!a&&(0,K.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,K.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="need",onClick:()=>p("need"),children:["Needs you ",(0,K.jsx)("span",{className:`hb-tr-badge${h?" hb-tr-badge-red":""}`,children:e.length})]}),(0,K.jsxs)("button",{type:"button",role:"tab","aria-selected":r==="done",onClick:()=>p("done"),children:["Handled ",(0,K.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${a&&s?" hb-tr-pulse":""}`,children:["\u2713 ",c.length]})]})]}),(0,K.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:r==="need"?e.length?e.map(f=>(0,K.jsx)(m_,{card:f},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):c.length?c.map(f=>(0,K.jsx)(g_,{row:f,onReopen:d},f.id)):(0,K.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var ot=S(N(),1);function C4({title:e,groups:t}){return(0,ot.jsxs)("div",{className:"hb-card hb-timeline",children:[e&&(0,ot.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,a)=>(0,ot.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,ot.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((r,o)=>(0,ot.jsx)(x_,{stop:r,last:o===n.items.length-1,id:`groups.${a}.items.${o}`},o))]},a))]})}function x_({stop:e,last:t,id:n}){let a=Xe({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),r=(0,ot.jsxs)("div",{className:a.has?"hb-stop hb-stop-open":"hb-stop",onClick:a.has?a.open:void 0,children:[(0,ot.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,ot.jsxs)("span",{className:"hb-stop-rail",children:[(0,ot.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,ot.jsx)(he,{name:e.icon,size:12,stroke:2.4}):(0,ot.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,ot.jsx)("span",{className:"hb-stop-line"})]}),(0,ot.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,ot.jsxs)("div",{className:"hb-stop-title",children:[e.title,a.mark]}),e.place&&(0,ot.jsxs)("div",{className:"hb-stop-place",children:[(0,ot.jsx)(he,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,ot.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,ot.jsxs)(ot.Fragment,{children:[r,a.peek]})}var W=S(N(),1);var Jl={chart:{read:mp,Component:({block:e})=>(0,W.jsx)(Il,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:bT,Component:({block:e})=>(0,W.jsx)(VS,{items:e.items})},source:{read:xp,Component:({block:e})=>(0,W.jsx)(Xl,{...e})},timeline:{read:b4,Component:({block:e})=>(0,W.jsx)(C4,{...e})},images:{read:EN,Component:({block:e})=>(0,W.jsx)(fS,{block:e})},callout:{read:zT,Component:({block:e})=>(0,W.jsx)(DS,{...e})},calendar_add:{read:MS,Component:({block:e})=>(0,W.jsx)(CS,{...e})},person:{read:BS,Component:({block:e})=>(0,W.jsx)(RS,{...e})},quote:{read:_S,Component:({block:e})=>(0,W.jsx)(zS,{...e})},calendar:{read:AS,Component:({block:e})=>(0,W.jsx)(yS,{...e})},upnext:{read:jS,Component:({block:e})=>(0,W.jsx)(US,{...e})},weather:{read:YS,Component:({block:e})=>(0,W.jsx)(IS,{...e})},widget:{read:ET,Component:({block:e})=>(0,W.jsx)(OT,{block:e})},briefing:{read:g4,Component:({block:e})=>(0,W.jsx)(m4,{...e})},tracker:{read:k4,Component:({block:e})=>(0,W.jsx)(A4,{...e})},prepared:{read:y4,Component:({block:e})=>(0,W.jsx)(x4,{...e})},table:{read:wp,Component:({block:e})=>(0,W.jsx)(cp,{...e})},list:{read:qN,Component:({block:e})=>(0,W.jsx)($N,{...e})},progress:{read:ZN,Component:({block:e})=>(0,W.jsx)(FN,{...e})},streak:{read:u4,Component:({block:e})=>(0,W.jsx)(c4,{...e})},heatmap:{read:CN,Component:({block:e})=>(0,W.jsx)(TN,{...e})},flip:{read:aN,Component:({block:e})=>(0,W.jsx)(nN,{...e})},flow:{read:sN,Component:({block:e})=>(0,W.jsx)(lN,{...e})},steps:{read:l4,Component:({block:e})=>(0,W.jsx)(s4,{...e})},layers:{read:XN,Component:({block:e})=>(0,W.jsx)(GN,{...e})},heading:{read:Ok,Component:({block:e})=>(0,W.jsx)(Ck,{text:e.text})},text:{read:zk,Component:({block:e})=>(0,W.jsx)(Ek,{text:e.text})},stat:{read:gp,Component:({block:e})=>(0,W.jsx)(Gl,{item:e})},divider:{read:_k,Component:()=>(0,W.jsx)(Mk,{})},badge:{read:Dk,Component:({block:e})=>(0,W.jsx)(Rk,{...e})},link:{read:Lk,Component:({block:e})=>(0,W.jsx)(Md,{...e})},image:{read:Hk,Component:({block:e})=>(0,W.jsx)(Bk,{...e})},bar:{read:Bd,Component:({block:e})=>(0,W.jsx)(Rd,{...e})},actions:{read:kk,Component:({block:e})=>(0,W.jsx)(vk,{items:e.items})},button:{read:Sk,Component:({block:e})=>(0,W.jsx)(wk,{...e})},tiles:{read:d4,Component:({block:e})=>(0,W.jsx)(h4,{items:e.items})},cards:{read:IT,Component:({block:e})=>(0,W.jsx)(HT,{...e})},tasks:{read:XT,Component:({block:e})=>(0,W.jsx)(GT,{...e})},result:{read:KT,Component:({block:e})=>(0,W.jsx)(VT,{...e})},suggestions:{read:ZT,Component:({block:e})=>(0,W.jsx)(FT,{...e})},checklist:{read:eN,Component:({block:e})=>(0,W.jsx)(PT,{...e})},calculator:{read:cS,Component:({block:e})=>(0,W.jsx)(uS,{...e})},simulate:{read:WN,Component:({block:e})=>(0,W.jsx)(i4,{...e})},form:{read:fN,Component:({block:e})=>(0,W.jsx)(wN,{...e})},row:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(RN,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(zN,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(BN,{children:t(e.children)})},columns:{read:Ru,Component:({block:e,draw:t})=>(0,W.jsx)(ON,{children:t(e.children)})},tabs:{read:Ng,Component:({block:e,draw:t})=>(0,W.jsx)(_N,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var _i=S(j(),1);var zi=S(N(),1),y_="Pending\u2026";function E4({items:e}){let{send:t}=(0,_i.useContext)(ue),{chatActions:n}=(0,_i.useContext)(J),[a,r]=(0,_i.useState)(null),o=(0,_i.useRef)(0);return(0,zi.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,zi.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;r("pending");let u="unknown";try{let c=await t(i.run,{force:!0});typeof c=="string"&&Object.prototype.hasOwnProperty.call(Oa,c)&&(u=c)}catch{}s===o.current&&r(u)},children:[(0,zi.jsx)(he,{name:"spark",size:14,stroke:2.2}),(0,zi.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,zi.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?a==="pending"?y_:a?Oa[a]:"":""})]})}var yV=Object.keys(Jl);function _p(e){let t=e,n,a,r,o,i,l,s=new _l;_g(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=bk(t.version),a=D(t.updated_at,40),r=v_(t.links,s.at("links")),o=nu(t.align),i=nu(t.text_align),l=w_(t.follow_ups,s.at("follow_ups"))),t=t.blocks),_g(t)&&typeof t.type=="string"&&(t=[t]);let u=[];Array.isArray(t)&&t.forEach((p,d)=>{u.push(...Dg(p,s.at(d),0))});let c={blocks:u,dropped:s.dropped};return n!==void 0&&(c.version=n),a!==void 0&&(c.updatedAt=a),r!==void 0&&(c.links=r),o!==void 0&&(c.align=o),i!==void 0&&(c.textAlign=i),l!==void 0&&(c.followUps=l),c}function Lg(e){return e.align}function Hg(e){return e.text_align}function _g(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function v_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=fk(typeof r=="string"?r:r?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof r=="object"&&r!==null?D(r.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let a=U(n,3,t,"links");return a.length?a:void 0}function w_(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((r,o)=>{let i=M([r?.label,r?.text],1/0),l=M([r?.run,r?.ask,r?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(ze(l)){t.at(o).drop(bn);return}n.push({label:i,run:l})});let a=U(n,4,t,"follow-ups");return a.length?a:void 0}function Dg(e,t,n){if(!_g(e))return t.drop("not a block object"),[];let a=e.type;if(wS()&&Um(a,t))return[];let r=Object.hasOwn(Jl,a)?Jl[a]:void 0;if(!r)return t.drop(`unknown type "${a}"`),[];let o=r.read(e,t,n,Dg);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&ap.has(a)?t.at("info").drop(`${a} takes no details of its own`):i.length===1&&Object.assign(i[0],qe(e,t,n,Dg));let l=nu(e.align);if(l)for(let u of i)Lg(u)===void 0&&Object.assign(u,{align:l});let s=nu(e.text_align);if(s)for(let u of i)Hg(u)===void 0&&Object.assign(u,{text_align:s});return i}var ht=S(j(),1);var k_=24,S_=8,Dp=(e,t,n)=>Math.max(t,Math.min(n,e));function M4(e,t,n,a,r=8,o=S_){let i=Math.max(t.left,a.left)+o,l=Math.max(t.top,a.top)+o,s=Math.min(t.left+t.width,a.left+a.width)-o,u=Math.min(t.top+t.height,a.top+a.height)-o,{width:c,height:p}=n,d=e.left+e.width/2,h=e.top+e.height/2,f=(g,b)=>g>=i&&b>=l&&g+c<=s&&b+p<=u,x=(g,b,y)=>f(b,y)?{side:g,left:b-t.left,top:y-t.top}:null,v=Dp(h-k_,l,u-p),m=Dp(d-c/2,i,s-c);return x("right",e.left+e.width+r,v)??x("left",e.left-r-c,v)??x("below",m,e.top+e.height+r)??x("above",m,e.top-r-p)}function R4(e){let t=e.find(wm),n=a=>a.type==="chart"||a.type==="table"&&a!==t||(a.type==="row"||a.type==="section")&&a.children.some(n);return e.some(n)?480:340}var Di=S(N(),1);function z4(){let e=(0,ht.useContext)(ki);(0,ht.useContext)(Om);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Di.jsx)(A_,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var B4=18,O4=({left:e,top:t,width:n,height:a})=>({left:e,top:t,width:n,height:a});function T_(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var N_=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function A_({open:e,onClose:t,onNoRoom:n}){let a=(0,ht.useRef)(null),r=(0,ht.useRef)(null),o=(0,ht.useId)(),[i,l]=(0,ht.useState)(null),s=(0,ht.useRef)(e.anchor);s.current=e.anchor,(0,ht.useLayoutEffect)(()=>{let d=a.current,h=d?.parentElement;if(!d||!h||!e.anchor.isConnected)return;let f=e.anchor.getBoundingClientRect(),x=h.getBoundingClientRect(),v=d.getBoundingClientRect(),m={left:0,top:0,width:window.innerWidth,height:window.innerHeight},g=M4(O4(f),O4(x),{width:v.width,height:v.height},m);if(!g){n(e.id);return}let b=g.side==="right"||g.side==="left",y=b?f.top+f.height/2-x.top-g.top:f.left+f.width/2-x.left-g.left,w={...g,notch:Dp(y,B4,(b?v.height:v.width)-B4)};l(k=>k&&N_(k,w)?k:w)});let[,u]=(0,ht.useReducer)(d=>d+1,0);(0,ht.useEffect)(()=>{let d=h=>{let f=a.current,x=f?.parentElement;x&&h.target instanceof Node&&x.contains(h.target)&&!f.contains(h.target)&&u()};return window.addEventListener("scroll",d,!0),window.addEventListener("resize",u),()=>{window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",u)}},[]);let c=i!==null;(0,ht.useLayoutEffect)(()=>{c&&r.current?.focus({preventScroll:!0})},[c]),(0,ht.useLayoutEffect)(()=>{let d=a.current;return()=>{let h=s.current;d?.contains(document.activeElement)&&h.isConnected&&h.focus({preventScroll:!0})}},[]),(0,ht.useEffect)(()=>{let d=Mo(),h=x=>{x.key!=="Escape"||!ur(d)||(x.stopImmediatePropagation(),t())},f=x=>{if(!ur(d))return;let v=x.target;v&&(a.current?.contains(v)||s.current.contains(v))||t()};return window.addEventListener("keydown",h),document.addEventListener("pointerdown",f,!0),()=>{window.removeEventListener("keydown",h),document.removeEventListener("pointerdown",f,!0),Ro(d)}},[t]);let p={width:R4(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Di.jsxs)("div",{ref:a,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:p,children:[(0,Di.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Di.jsx)(rr.Provider,{value:T_(e.id),children:(0,Di.jsx)(tp,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:r})})]})}var Ue=S(N(),1),C_=new Set(["heading","text","stat","callout"]);function E_({block:e}){let t=Jl[e.type];if(!t)return null;let{Component:n}=t,a=(0,Ue.jsx)($g,{block:e,children:(0,Ue.jsx)(n,{block:e,draw:Ug})});return M_(e)?(0,Ue.jsx)(B_,{block:e,children:a}):a}function M_(e){return!!$m(e).info?.length&&!ap.has(e.type)}function R_(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function B_({block:e,children:t}){let{info:n,infoTitle:a}=$m(e),{has:r,mark:o,peek:i}=Xe({info:n,title:a??R_(e),id:"block"});return r?(0,Ue.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var $g=class extends br.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,Ue.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function O_(e,t,n){let a=Qb(e);if(a!==void 0)return Od(e,a),a;if(n){let r=$k(e);return Od(e,r),r}return Od(e,String(t)),t}function z_({block:e,flat:t}){let n=(0,br.useContext)(rr),a=n===null?t:`${n}/${t}`;return(0,Ue.jsx)(rr.Provider,{value:a,children:(0,Ue.jsx)(__,{block:e})})}function Ug(e){let t=new Map,n=e.some(a=>Qb(a)!==void 0);return e.map((a,r)=>{let o=Zb(a),i=t.get(o)??0;return t.set(o,i+1),(0,Ue.jsx)(z_,{block:a,flat:`${o}:${i}`},O_(a,r,n))})}function __({block:e}){let{board:t,text:n}=y2(),a=Lg(e)??t??"left",r=C_.has(e.type)?Hg(e)??n??"left":"left",o=(0,Ue.jsx)(E_,{block:e});if(a==="left"&&r==="left")return o;let i=["hb-place"];return a!=="left"&&i.push(`hb-place-${a}`),r!=="left"&&i.push(`hb-ta-${r}`),(0,Ue.jsx)("div",{className:i.join(" "),...a!=="left"?{"data-align":a}:{},...r!=="left"?{"data-text-align":r}:{},children:o})}function _4({blocks:e,boardAlign:t,boardTextAlign:n,live:a,boardFollowUps:r}){let o=D_(e)?[]:U_(e),i=(0,br.useRef)(null);return(0,br.useEffect)(()=>i.current?ok(i.current):void 0,[]),(0,Ue.jsx)(Hl,{board:t,text:n,children:(0,Ue.jsx)(Ao.Provider,{value:Ug,children:(0,Ue.jsx)(pS,{boardRef:i,children:(0,Ue.jsxs)("div",{className:"hb-blocks",ref:i,children:[(0,Ue.jsx)(uk,{children:Uo(Ug(e))}),!!r?.length&&(0,Ue.jsx)(E4,{items:r}),(o.length>0||a===!0)&&(0,Ue.jsx)(j_,{parts:o,live:a}),(0,Ue.jsx)(z4,{})]})})})})}function D_(e){return e.some(t=>t.type==="source")}var L_=8,H_=/^\d{4}-\d{2}-\d{2}$/;function $_(e){return e.replace(/\s+/g," ").trim()}function U_(e){let t=new Set,n=[],a=r=>{let o=r?$_(r):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let r of e)if(r.type==="source")if(r.items?.length)for(let o of r.items)a(o.label),a(o.accessed);else a(r.text);return n}function j_({parts:e,live:t}){let n=[],a=(r,o)=>{n.length&&n.push((0,Ue.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${r}-dot`)),n.push((0,Ue.jsx)(br.Fragment,{children:o},r))};for(let[r,o]of e.entries()){if(r>=L_){a("more",(0,Ue.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}a(`part-${r}`,(0,Ue.jsx)("span",{className:H_.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&a("live",(0,Ue.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,Ue.jsx)("div",{className:"hb-provenance",children:n})}var I_="hb-standalone-state";function Lp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Du(e){return Lp(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function D4(e,t){try{let n=e.querySelectorAll(`[id="${I_}"]`);if(n.length!==1)return;let a=n[0];if(a.tagName!=="SCRIPT"||a.getAttribute("type")!=="application/json")return;let r=JSON.parse(a.textContent??"");if(!Lp(r)||r.current!==!0||r.boardVersion!==1||!Object.hasOwn(r,"state")||!Lp(r.state)||Lp(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=_p(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:r.state}catch{return}}var ft=S(N(),1),Y_={send:async()=>"nowhere",fill:()=>{}},G_=Object.freeze({available:!1,status:"idle"}),L4=()=>G_,H4=()=>()=>{},$4=()=>"unavailable";function j4(e){let t=Du(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,a]=(0,un.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&a({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,ft.jsx)(X_,{...t},n.generation)}function X_(e){let{persistence:t}=e,[n]=(0,un.useState)(()=>({})),[a,r]=(0,un.useState)(void 0);return(0,un.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(r(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,ft.jsx)(U4,{...e}):a===void 0?null:(0,ft.jsx)(U4,{...e,persistence:a===null?void 0:t,snapshotRead:a?.read})}function U4({data:e,remoteImages:t,coordinator:n,persistence:a,snapshotRead:r}){let[o]=(0,un.useState)(()=>new Map),[i]=(0,un.useState)(()=>new $l(()=>n?.getSnapshot().available===!0));(0,un.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,un.useState)(()=>new Np);(0,un.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,u]=(0,un.useState)(()=>new Set),[c]=(0,un.useState)(()=>a!==void 0&&a.getStatus()!=="unavailable"),p=(0,un.useSyncExternalStore)(a?.subscribe??H4,a?.getStatus??$4,$4),d=a===void 0?null:{read:r??(w=>a.read(w)),edit:(w,k)=>{let T=a.edit(w,k);return u(B=>{if(B.has(w)===!T)return B;let O=new Set(B);return T?O.delete(w):O.add(w),O}),T}},h=s.size>0,f=p==="unknown"?"Save unconfirmed":p==="unavailable"?h||c?"Local only":"":p==="saving"?h?"Saving\u2026 (some changes not saved)":"Saving\u2026":p==="failed"||h?"Not saved":p==="saved"?"Saved":"",x=(0,un.useSyncExternalStore)(n?.subscribe??H4,n?.getSnapshot??L4,L4),v=_p(e);if(v.blocks.length===0)return(0,ft.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let m=x.available&&n!==void 0,g=m?{send:n.send,fill:w=>{n.fill(w)}}:Y_,b=x.status,y=b==="idle"?"":b==="pending"?"Pending\u2026":Oa[b];return(0,ft.jsx)(sr.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,ft.jsx)(J.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:m,completeDraftedForms:!1},children:(0,ft.jsxs)(ue.Provider,{value:g,children:[(0,ft.jsxs)("div",{className:"hb-standalone-action-status","data-status":b,children:[n&&(m||b!=="idle")&&(0,ft.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[y&&`Board action: ${y}`,b==="pending"&&" Wait for this action to finish."]}),Du(e)?(0,ft.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!m&&(0,ft.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),f&&(0,ft.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":p,children:`Board state: ${f}`}),(0,ft.jsx)(zr.Provider,{value:d,children:(0,ft.jsx)(To.Provider,{value:o,children:(0,ft.jsx)(or.Provider,{value:"",children:(0,ft.jsx)(Ap.Provider,{value:l,children:(0,ft.jsx)(gi.Provider,{value:i,children:(0,ft.jsx)(_4,{blocks:v.blocks,boardAlign:v.align,boardTextAlign:v.textAlign,boardFollowUps:v.followUps})})})})})})]})})})}var I4=new TextEncoder,q_=/[\uD800-\uDFFF]/u;function Y4(e){if(q_.test(e))throw new Error("Invalid Unicode string");return e}function Lu(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return Y4(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Lu(l.value,t,n+1))}return o}let a=Object.getPrototypeOf(e);if(a!==Object.prototype&&a!==null)throw new Error("Not a plain JSON object");let r=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");Y4(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");r[o]=Lu(i.value,t,n+1)}return r}finally{t.delete(e)}}function V_(e){let t=JSON.stringify(e),a=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),r=I4.encode(t).length+a,o=I4.encode(JSON.stringify({state:e})).length;return r<=20480&&o<=32768}function Hp(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Lu(e);return V_(t)?t:null}catch{return null}}var $p=class{constructor(t,n){this.transport=n;this.state=Hp(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:Hp(this.state);return a=>{if(!(n===null||!Object.hasOwn(n,a)))return Lu(n[a])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Lu(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let a=Object.assign(Object.create(null),this.state);a[t]=n;let r=Hp(a);return r===null?!1:(this.state=r,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=Hp(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,a){let r="unknown";try{r=await a(n)}catch{r="unknown"}this.finish(t,r)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let a=n==="saved"||n==="failed"?n:"unknown";if(a==="saved"&&this.dirty){this.dispatch();return}this.setStatus(a)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function G4(e,t){let n;try{if(t!==null&&typeof t=="object"){let a=t,r=a.saveState;if(typeof r=="function"){let o=r.bind(a);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new $p(e,n)}var K_=500,X4=256*1024,F_=3e4;function q4(e){return typeof e=="string"&&e.length<=X4&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=X4}function jg(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function Z_(e){return e==="sent"||e==="blocked"?e:jg(e)}function V4(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,a=new Set;function r(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!q4(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let u=!1,c,p=h=>{u||(u=!0,clearTimeout(c),a.delete(d),s(h))},d=()=>p("unknown");a.add(d),c=setTimeout(d,F_);try{let h=l(i);if(h===null||typeof h!="object"&&typeof h!="function"||typeof h.then!="function"){p("unknown");return}Promise.resolve(h).then(f=>p(o==="send"?Z_(f):jg(f)),d)}catch{d()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!q4(o))return"failed";let l=ze(o),s=l||o.length>K_||i?.force!==!0&&o.length>xk,u=await r(s?"draft":"send",o);return l&&u==="drafted"?"blocked":u},async draft(o){let i=await r("draft",o);return i==="nowhere"?i:jg(i)},dispose(){if(!n){n=!0;for(let o of[...a])o();a.clear(),t=void 0}}}}function K4(e){let t=V4(e),n=new Set,a=!1,r=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let u=!a&&t.available;if(!(o.status===s&&o.available===u)){o=Object.freeze({available:u,status:s});for(let c of[...n])if(n.has(c))try{c()}catch{}}}async function l(s){if(a)return"closed";if(!t.available)return"nowhere";if(r)return"failed";if(r=!0,i("pending"),a)return r=!1,"closed";let u="unknown";try{u=await s()}catch{}return r=!1,a?"unknown":(i(u),u)}return{getSnapshot:()=>o,subscribe(s){return a?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,u){return l(()=>t.send(s,u))},fill(s){return l(()=>t.draft(s))},dispose(){a||(a=!0,t.dispose(),i(r?"unknown":o.status),n.clear())}}}function Q_(e,t){let n=e.trim().toLowerCase().split(/\s+/),a=n.includes("light"),r=n.includes("dark");return r&&!a?!0:a&&!r?!1:t}function F4(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let a=t.classList.contains("hb-standalone-page"),r=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",Q_(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",a),t.classList.toggle("dark",r)}}function Z4(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let a=0,r=!1,o=()=>{if(r)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===a||(a=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{r||(r=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var Q4=`/* Host declarations win over these zero-specificity defaults.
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
`;var Gg=S(N(),1),Ig=new WeakSet;function P_(e){try{return e.defaultView?.hermes}catch{return}}function J_({doc:e,data:t,target:n,onHeight:a,coordinator:r,persistence:o,remoteImages:i}){return(0,Yg.useLayoutEffect)(()=>F4(e),[e]),(0,Yg.useLayoutEffect)(()=>{if(a)return Z4(n,a)},[n,a]),(0,Gg.jsx)(j4,{data:t,remoteImages:i,coordinator:r,persistence:o})}function P4(e,t){let n=e.getElementById("hb-standalone-root");if(!n||Ig.has(e))return null;let a=n.getAttribute("data-remote-images")==="1",r=e.getElementById("hb-standalone-data"),o=null;if(r?.tagName==="SCRIPT"&&r.getAttribute("type")==="application/json")try{o=JSON.parse(r.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let f=e.createElement("style");f.id="hb-standalone-styles",f.textContent=Q4+`
`+tk,e.head.append(f)}let i=(0,W4.createRoot)(n),l=Du(o)?void 0:P_(e),s=K4(l),u=G4(D4(e,o),l),c=e.defaultView;Ig.add(e);let p=()=>{u.dispose(),s.dispose()};c?.addEventListener("pagehide",p);let d=!1,h={render(f){i.render(f)},unmount(){if(!d){d=!0,c?.removeEventListener("pagehide",p),p();try{i.unmount()}finally{Ig.delete(e)}}}};try{i.render((0,Gg.jsx)(J_,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:u,remoteImages:a}))}catch(f){throw h.unmount(),f}return h}P4(document);})();
