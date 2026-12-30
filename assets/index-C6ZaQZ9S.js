var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function ee(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function te(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function M(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,M(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ee(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),M(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ee(a,u),c+=M(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ee(a,u++),c+=M(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return M(te(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ne(e,t,n){if(e==null)return e;var r=[],i=0;return M(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function re(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ie=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ae(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,ie)}catch(e){ie(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function oe(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ae(oe.bind(null,e))}var se={map:ne,forEach:function(e,t,n){ne(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ne(e,function(){t++}),t},toArray:function(e){return ne(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=se,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=oe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:re}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ae,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.0`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),ee=Symbol.for(`react.strict_mode`),te=Symbol.for(`react.profiler`),M=Symbol.for(`react.consumer`),ne=Symbol.for(`react.context`),re=Symbol.for(`react.forward_ref`),ie=Symbol.for(`react.suspense`),ae=Symbol.for(`react.suspense_list`),oe=Symbol.for(`react.memo`),se=Symbol.for(`react.lazy`),ce=Symbol.for(`react.activity`),le=Symbol.for(`react.legacy_hidden`),ue=Symbol.for(`react.memo_cache_sentinel`),de=Symbol.for(`react.view_transition`),fe=Symbol.for(`react.recoverable`),pe=Symbol.iterator;function me(e){return typeof e!=`object`||!e?null:(e=pe&&e[pe]||e[`@@iterator`],typeof e==`function`?e:null)}var he=Symbol.for(`react.client.reference`);function ge(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===he?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case te:return`Profiler`;case ee:return`StrictMode`;case ie:return`Suspense`;case ae:return`SuspenseList`;case ce:return`Activity`;case de:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case ne:return e.displayName||`Context`;case M:return(e._context.displayName||`Context`)+`.Consumer`;case re:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case oe:return t=e.displayName||null,t===null?ge(e.type)||`Memo`:t;case se:t=e._payload,e=e._init;try{return ge(e(t))}catch{}}return null}var N=Array.isArray,P=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e={pending:!1,data:null,method:null,action:null},ve=[],ye=-1;function be(e){return{current:e}}function xe(e){0>ye||(e.current=ve[ye],ve[ye]=null,ye--)}function I(e,t){ye++,ve[ye]=e.current,e.current=t}var Se=be(null),L=be(null),Ce=be(null),we=be(null);function Te(e,t){switch(I(Ce,t),I(L,e),I(Se,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}xe(Se),I(Se,e)}function Ee(){xe(Se),xe(L),xe(Ce)}function De(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,I(we,e)),t=Se.current;var n=dp(t,e.type);t!==n&&(I(L,e),I(Se,n))}function Oe(e){L.current===e&&(xe(Se),xe(L)),we.current===e&&(xe(we),sh._currentValue=_e)}var ke,Ae;function je(e){if(ke===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ke=t&&t[1]||``,Ae=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ke+e+Ae}var Me=!1;function Ne(e,t){if(!e||Me)return``;Me=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Me=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?je(n):``}function Pe(e,t){switch(e.tag){case 26:case 27:case 5:return je(e.type);case 16:return je(`Lazy`);case 13:return e.child!==t&&t!==null?je(`Suspense Fallback`):je(`Suspense`);case 19:return je(`SuspenseList`);case 0:case 15:return Ne(e.type,!1);case 11:return Ne(e.type.render,!1);case 1:return Ne(e.type,!0);case 31:return je(`Activity`);case 30:return je(`ViewTransition`);default:return``}}function Fe(e){try{var t=``,n=null;do t+=Pe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ie=Object.prototype.hasOwnProperty,Le=t.unstable_scheduleCallback,Re=t.unstable_cancelCallback,ze=t.unstable_shouldYield,Be=t.unstable_requestPaint,Ve=t.unstable_now,He=t.unstable_getCurrentPriorityLevel,Ue=t.unstable_ImmediatePriority,We=t.unstable_UserBlockingPriority,Ge=t.unstable_NormalPriority,Ke=t.unstable_LowPriority,qe=t.unstable_IdlePriority,Je=t.log,Ye=t.unstable_setDisableYieldValue,Xe=null,Ze=null;function Qe(e){if(typeof Je==`function`&&Ye(e),Ze&&typeof Ze.setStrictMode==`function`)try{Ze.setStrictMode(Xe,e)}catch{}}var $e=Math.clz32?Math.clz32:nt,et=Math.log,tt=Math.LN2;function nt(e){return e>>>=0,e===0?32:31-(et(e)/tt|0)|0}var rt=256,it=262144,at=4194304;function ot(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function st(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ot(n))):i=ot(o):i=ot(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ot(n))):i=ot(o)):i=ot(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ct(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function lt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-$e(n),i=1<<r;t|=e[r],n&=~i}return t}function ut(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dt(){var e=at;return at<<=1,!(at&62914560)&&(at=4194304),e}function ft(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-$e(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ht(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ht(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-$e(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function gt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-$e(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function _t(e,t){var n=t&-t;return n=n&42?1:vt(n),(n&(e.suspendedLanes|t))===0?n:0}function vt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function yt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function bt(){var e=F.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function xt(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var St=Math.random().toString(36).slice(2),Ct=`__reactFiber$`+St,wt=`__reactProps$`+St,Tt=`__reactContainer$`+St,Et=`__reactEvents$`+St,Dt=`__reactListeners$`+St,Ot=`__reactHandles$`+St,kt=`__reactResources$`+St,At=`__reactMarker$`+St,jt=`__reactLoad$`+St;function Mt(e){delete e[Ct],delete e[wt],delete e[Dt],delete e[Ot]}function Nt(e){var t;if(t=e[Ct])return t;for(var n=e.parentNode;n;){if(t=n[Tt]||n[Ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Ct])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Pt(e){if(e=e[Ct]||e[Tt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ft(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function It(e){var t=e[kt];return t||=e[kt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function R(e){e[At]=!0}function Lt(e){e[jt]=void 0}var Rt=new Set,zt={};function Bt(e,t){Vt(e,t),Vt(e+`Capture`,t)}function Vt(e,t){for(zt[e]=t,e=0;e<t.length;e++)Rt.add(t[e])}var Ht=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ut={},Wt={};function Gt(e){return Ie.call(Wt,e)?!0:Ie.call(Ut,e)?!1:Ht.test(e)?Wt[e]=!0:(Ut[e]=!0,!1)}var Kt=!1;function qt(){var e=Kt;return Kt=!1,e}function Jt(e,t,n){if(Gt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Yt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Xt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function $t(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function en(e){if(!e._valueTracker){var t=Qt(e)?`checked`:`value`;e._valueTracker=$t(e,t,``+e[t])}}function tn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var nn=/[\n"\\]/g;function rn(e){return e.replace(nn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function an(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Zt(t)):e.value!==``+Zt(t)&&(e.value=``+Zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):sn(e,Zt(n)):o===`number`&&e.value==t?sn(e,Zt(e.value)):sn(e,Zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Zt(s):e.removeAttribute(`name`)}function on(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){en(e);return}n=n==null?``:``+Zt(n),t=t==null?n:``+Zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),en(e)}function sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function cn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ln(e,t,n){if(t!=null&&(t=``+Zt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Zt(n)}function un(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(N(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),en(e)}function dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var fn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function pn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||fn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function mn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Kt=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(pn(e,a,r),Kt=!0)}else for(var o in t)t.hasOwnProperty(o)&&pn(e,o,t[o])}function hn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var gn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),_n=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vn(e){return _n.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function yn(){}var bn=null;function xn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sn=null,Cn=null;function wn(e){var t=Pt(e);if(t&&(e=t.stateNode)){var n=e[wt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(an(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+rn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[wt]||null;if(!a)throw Error(i(90));an(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&tn(r)}break a;case`textarea`:ln(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&cn(e,!!n.multiple,t,!1)}}}var Tn=!1;function En(e,t,n){if(Tn)return e(t,n);Tn=!0;try{return e(t)}finally{if(Tn=!1,(Sn!==null||Cn!==null)&&(Rd(),Sn&&(t=Sn,e=Cn,Cn=Sn=null,wn(t),e)))for(t=0;t<e.length;t++)wn(e[t])}}function Dn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[wt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var On=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,kn=!1;if(On)try{var An={};Object.defineProperty(An,"passive",{get:function(){kn=!0}}),window.addEventListener(`test`,An,An),window.removeEventListener(`test`,An,An)}catch{kn=!1}var jn=null,Mn=null,Nn=null;function Pn(){if(Nn)return Nn;var e,t=Mn,n=t.length,r,i=`value`in jn?jn.value:jn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Nn=i.slice(e,1<r?1-r:void 0)}function Fn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function In(){return!0}function Ln(){return!1}function Rn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?In:Ln,this.isPropagationStopped=Ln,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=In)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=In)},persist:function(){},isPersistent:In}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bn=Rn(zn),Vn=D({},zn,{view:0,detail:0}),Hn=Rn(Vn),Un,Wn,Gn,Kn=D({},Vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Gn&&(Gn&&e.type===`mousemove`?(Un=e.screenX-Gn.screenX,Wn=e.screenY-Gn.screenY):Wn=Un=0,Gn=e),Un)},movementY:function(e){return`movementY`in e?e.movementY:Wn}}),qn=Rn(Kn),Jn=Rn(D({},Kn,{dataTransfer:0})),Yn=Rn(D({},Vn,{relatedTarget:0})),Xn=Rn(D({},zn,{animationName:0,elapsedTime:0,pseudoElement:0})),Zn=Rn(D({},zn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Qn=Rn(D({},zn,{data:0})),$n={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},er={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},tr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function nr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=tr[e])?!!t[e]:!1}function rr(){return nr}var ir=Rn(D({},Vn,{key:function(e){if(e.key){var t=$n[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Fn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?er[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rr,charCode:function(e){return e.type===`keypress`?Fn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Fn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ar=Rn(D({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),or=Rn(D({},zn,{submitter:0})),sr=Rn(D({},Vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rr})),cr=Rn(D({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0})),lr=Rn(D({},Kn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ur=Rn(D({},zn,{newState:0,oldState:0,source:0})),dr=[9,13,27,32],fr=On&&`CompositionEvent`in window,pr=null;On&&`documentMode`in document&&(pr=document.documentMode);var mr=On&&`TextEvent`in window&&!pr,hr=On&&(!fr||pr&&8<pr&&11>=pr),gr=` `,_r=!1;function vr(e,t){switch(e){case`keyup`:return dr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var br=!1;function xr(e,t){switch(e){case`compositionend`:return yr(t);case`keypress`:return t.which===32?(_r=!0,gr):null;case`textInput`:return e=t.data,e===gr&&_r?null:e;default:return null}}function Sr(e,t){if(br)return e===`compositionend`||!fr&&vr(e,t)?(e=Pn(),Nn=Mn=jn=null,br=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return hr&&t.locale!==`ko`?null:t.data;default:return null}}var Cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Cr[e.type]:t===`textarea`}function Tr(e,t,n,r){Sn?Cn?Cn.push(r):Cn=[r]:Sn=r,t=qf(t,`onChange`),0<t.length&&(n=new Bn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Er=null,Dr=null;function Or(e){Bf(e,0)}function kr(e){if(tn(Ft(e)))return e}function Ar(e,t){if(e===`change`)return t}var jr=!1;if(On){var Mr;if(On){var Nr=`oninput`in document;if(!Nr){var Pr=document.createElement(`div`);Pr.setAttribute(`oninput`,`return;`),Nr=typeof Pr.oninput==`function`}Mr=Nr}else Mr=!1;jr=Mr&&(!document.documentMode||9<document.documentMode)}function Fr(){Er&&(Er.detachEvent(`onpropertychange`,Ir),Dr=Er=null)}function Ir(e){if(e.propertyName===`value`&&kr(Dr)){var t=[];Tr(t,Dr,e,xn(e)),En(Or,t)}}function Lr(e,t,n){e===`focusin`?(Fr(),Er=t,Dr=n,Er.attachEvent(`onpropertychange`,Ir)):e===`focusout`&&Fr()}function Rr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return kr(Dr)}function zr(e,t){if(e===`click`)return kr(t)}function Br(e,t){if(e===`input`||e===`change`)return kr(t)}function Vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Hr=typeof Object.is==`function`?Object.is:Vr;function Ur(e,t){if(Hr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ie.call(t,i)||!Hr(e[i],t[i]))return!1}return!0}function Wr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Gr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kr(e,t){var n=Gr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Gr(n)}}function qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?qr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Jr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wr(e.document)}return t}function Yr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Xr=On&&`documentMode`in document&&11>=document.documentMode,Zr=null,Qr=null,$r=null,ei=!1;function ti(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ei||Zr==null||Zr!==Wr(r)||(r=Zr,`selectionStart`in r&&Yr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$r&&Ur($r,r)||($r=r,r=qf(Qr,`onSelect`),0<r.length&&(t=new Bn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Zr)))}function z(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ni={animationend:z(`Animation`,`AnimationEnd`),animationiteration:z(`Animation`,`AnimationIteration`),animationstart:z(`Animation`,`AnimationStart`),transitionrun:z(`Transition`,`TransitionRun`),transitionstart:z(`Transition`,`TransitionStart`),transitioncancel:z(`Transition`,`TransitionCancel`),transitionend:z(`Transition`,`TransitionEnd`)},ri={},ii={};On&&(ii=document.createElement(`div`).style,`AnimationEvent`in window||(delete ni.animationend.animation,delete ni.animationiteration.animation,delete ni.animationstart.animation),`TransitionEvent`in window||delete ni.transitionend.transition);function ai(e){if(ri[e])return ri[e];if(!ni[e])return e;var t=ni[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ii)return ri[e]=t[n];return e}var oi=ai(`animationend`),si=ai(`animationiteration`),ci=ai(`animationstart`),li=ai(`transitionrun`),ui=ai(`transitionstart`),di=ai(`transitioncancel`),fi=ai(`transitionend`),pi=new Map,mi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);mi.push(`scrollEnd`);function hi(e,t){pi.set(e,t),Bt(t,[e])}var gi=0;function _i(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=gi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function vi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function yi(e,t){return e=vi(e),t=vi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var bi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},xi=[],Si=0,Ci=0;function wi(){for(var e=Si,t=Ci=Si=0;t<e;){var n=xi[t];xi[t++]=null;var r=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var a=xi[t];if(xi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Oi(n,i,a)}}function Ti(e,t,n,r){xi[Si++]=e,xi[Si++]=t,xi[Si++]=n,xi[Si++]=r,Ci|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ei(e,t,n,r){return Ti(e,t,n,r),ki(e)}function Di(e,t){return Ti(e,null,null,t),ki(e)}function Oi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-$e(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ki(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ai={};function ji(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(e,t,n,r){return new ji(e,t,n,r)}function Ni(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pi(e,t){var n=e.alternate;return n===null?(n=Mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Fi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ii(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Ni(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Se.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case ce:return e=Mi(31,n,t,a),e.elementType=ce,e.lanes=o,e;case j:return Li(n.children,a,o,t);case ee:s=8,a|=24;break;case te:return e=Mi(12,n,t,a|2),e.elementType=te,e.lanes=o,e;case ie:return e=Mi(13,n,t,a),e.elementType=ie,e.lanes=o,e;case ae:return e=Mi(19,n,t,a),e.elementType=ae,e.lanes=o,e;case le:case de:return e=a|32,e=Mi(30,n,t,e),e.elementType=de,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ne:s=10;break a;case M:s=9;break a;case re:s=11;break a;case oe:s=14;break a;case se:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Mi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Li(e,t,n,r){return e=Mi(7,e,r,t),e.lanes=n,e}function Ri(e,t,n){return e=Mi(6,e,null,t),e.lanes=n,e}function zi(e){var t=Mi(18,null,null,0);return t.stateNode=e,t}function Bi(e,t,n){return t=Mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Vi=new WeakMap;function Hi(e,t){if(typeof e==`object`&&e){var n=Vi.get(e);return n===void 0?(t={value:e,source:t,stack:Fe(t)},Vi.set(e,t),t):n}return{value:e,source:t,stack:Fe(t)}}var Ui=[],Wi=0,Gi=null,Ki=0,qi=[],Ji=0,Yi=null,Xi=1,Zi=``;function Qi(e,t){Ui[Wi++]=Ki,Ui[Wi++]=Gi,Gi=e,Ki=t}function $i(e,t,n){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Yi=e;var r=Xi;e=Zi;var i=32-$e(r)-1;r&=~(1<<i),n+=1;var a=32-$e(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Xi=1<<32-$e(t)+i|n<<i|r,Zi=a+e}else Xi=1<<a|n<<i|r,Zi=e}function ea(e){e.return!==null&&(Qi(e,1),$i(e,1,0))}function ta(e){for(;e===Gi;)Gi=Ui[--Wi],Ui[Wi]=null,Ki=Ui[--Wi],Ui[Wi]=null;for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Zi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null}function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Xi=t.id,Zi=t.overflow,Yi=e}var ra=null,ia=null,B=!1,aa=null,oa=!1,sa=Error(i(519));function ca(e){throw ma(Hi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),sa}function la(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Ct]=e,t[wt]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)$(Rf[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),on(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),un(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||$f(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=yn),t=!0):t=!1,t||ca(e,!0)}function ua(e){for(ra=e.return;ra;)switch(ra.tag){case 5:case 31:case 13:oa=!1;return;case 27:case 3:oa=!0;return;default:ra=ra.return}}function da(e){if(e!==ra)return!1;if(!B)return ua(e),B=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&ia&&ca(e),ua(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ia=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ia=dm(e)}else t===27?(t=ia,Sp(e.type)?(e=um,um=null,ia=e):ia=t):ia=ra?lm(e.stateNode.nextSibling):null;return!0}function fa(){ia=ra=null,B=!1}function pa(){var e=aa;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),aa=null),e}function ma(e){aa===null?aa=[e]:aa.push(e)}var ha=be(null),ga=null,_a=null;function va(e,t,n){I(ha,t._currentValue),t._currentValue=n}function ya(e){e._currentValue=ha.current,xe(ha)}function ba(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function xa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ba(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ba(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ba(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Sa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Hr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===we.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&xa(t,e,n,r),t.flags|=262144,e!==null}function Ca(e){for(e=e.firstContext;e!==null;){if(!Hr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function wa(e){ga=e,_a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ta(e){return Da(ga,e)}function Ea(e,t){return ga===null&&wa(e),Da(e,t)}function Da(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_a===null){if(e===null)throw Error(i(308));_a=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _a=_a.next=t;return n}var Oa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ka=t.unstable_scheduleCallback,Aa=t.unstable_NormalPriority,ja={$$typeof:ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ma(){return{controller:new Oa,data:new Map,refCount:0}}function Na(e){e.refCount--,e.refCount===0&&ka(Aa,function(){e.controller.abort()})}function Pa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Fa=null;function Ia(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var La=null,Ra=0,za=0,Ba=null;function Va(e,t){if(La===null){var n=La=[];Ra=0,za=Nf(),Ba={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ra++,t.then(Ha,Ha),t}function Ha(){if(--Ra===0&&(Fa=null,La!==null)){Ba!==null&&(Ba.status=`fulfilled`);var e=La;La=null,za=0,Ba=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ua(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Wa=P.S;P.S=function(e,t){if(hd=Ve(),typeof t==`object`&&t&&typeof t.then==`function`&&Va(e,t),Fa!==null)for(var n=bf;n!==null;)Pa(n,Fa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Pa(r,n),r=r.next;if(za!==0){r=Fa,r===null&&(r=Fa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Wa!==null&&Wa(e,t)};var Ga=be(null);function Ka(){var e=Ga.current;return e===null?J.pooledCache:e}function qa(e,t){t===null?I(Ga,Ga.current):I(Ga,t.pool)}function Ja(){var e=Ka();return e===null?null:{parent:ja._currentValue,pool:e}}var Ya=Error(i(460)),Xa=Error(i(474)),Za=Error(i(542)),Qa={then:function(){}};function $a(e){return e=e.status,e===`fulfilled`||e===`rejected`}function eo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yn,yn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,io(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(yn,yn);else{if(e=J,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,io(e),e}throw no=t,Ya}}function to(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(no=e,Ya):e}}var no=null;function ro(){if(no===null)throw Error(i(459));var e=no;return no=null,e}function io(e){if(e===Ya||e===Za)throw Error(i(483))}var ao=null,oo=0;function so(e){var t=oo;return oo+=1,ao===null&&(ao=[]),eo(ao,e,t)}function co(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function lo(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function uo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Pi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ri(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===j?(e=d(e,t,n.props.children,r,n.key),co(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===se&&to(i)===t.type)?(t=a(t,n.props),co(t,n),t.return=e,t):(t=Ii(n.type,n.key,n.props,null,e.mode,r),co(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Bi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Li(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ri(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Ii(t.type,t.key,t.props,null,e.mode,n),co(n,t),n.return=e,n;case A:return t=Bi(t,e.mode,n),t.return=e,t;case se:return t=to(t),f(e,t,n)}if(N(t)||me(t))return t=Li(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,so(t),n);if(t.$$typeof===ne)return f(e,Ea(e,t),n);lo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case se:return n=to(n),p(e,t,n,r)}if(N(n)||me(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,so(n),r);if(n.$$typeof===ne)return p(e,t,Ea(e,n),r);lo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case se:return r=to(r),m(e,t,n,r,i)}if(N(r)||me(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,so(r),i);if(r.$$typeof===ne)return m(e,t,n,Ea(t,r),i);lo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),B&&Qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return B&&Qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),B&&Qi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),B&&Qi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return B&&Qi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),B&&Qi(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===j&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case k:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===j){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),co(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===se&&to(l)===r.type){n(e,r.sibling),c=a(r,o.props),co(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===j?(c=Li(o.props.children,e.mode,c,o.key),co(c,o),c.return=e,e=c):(c=Ii(o.type,o.key,o.props,null,e.mode,c),co(c,o),c.return=e,e=c)}return s(e);case A:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Bi(o,e.mode,c),c.return=e,e=c}return s(e);case se:return o=to(o),_(e,r,o,c)}if(N(o))return h(e,r,o,c);if(me(o)){if(l=me(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,so(o),c);if(o.$$typeof===ne)return _(e,r,Ea(e,o),c);lo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ri(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{oo=0;var i=_(e,t,n,r);return ao=null,i}catch(t){if(t===Ya||t===Za)throw t;var a=Mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var fo=uo(!0),po=uo(!1),mo=!1;function ho(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function go(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _o(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,q&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ki(e),Oi(e,null,n),t}return Ti(e,r,t,n),ki(e)}function yo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gt(e,n)}}function bo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xo=!1;function So(){if(xo){var e=Ba;if(e!==null)throw e}}function Co(e,t,n,r){xo=!1;var i=e.updateQueue;mo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(X&f)===f:(r&f)===f){f!==0&&f===za&&(xo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:mo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function wo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function To(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wo(n[e],t)}var Eo=be(null),Do=be(0);function Oo(e,t){e=id,I(Do,e),I(Eo,t),id=e|t.baseLanes}function ko(){I(Do,id),I(Eo,Eo.current)}function Ao(){id=Do.current,xe(Eo),xe(Do)}var jo=be(null),Mo=null;function No(e){var t=e.alternate;I(Ro,Ro.current&1),I(jo,e),Mo===null&&(t===null||Eo.current!==null||t.memoizedState!==null)&&(Mo=e)}function Po(e){I(Ro,Ro.current),I(jo,e),Mo===null&&(Mo=e)}function Fo(e){e.tag===22?(I(Ro,Ro.current),I(jo,e),Mo===null&&(Mo=e)):Io()}function Io(){I(Ro,Ro.current),I(jo,jo.current)}function Lo(e){xe(jo),Mo===e&&(Mo=null),xe(Ro)}var Ro=be(0);function zo(e,t){I(jo,jo.current),I(Ro,t)}function Bo(e){xe(Ro),xe(jo),Mo===e&&(Mo=null)}function Vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ho=0,V=null,Uo=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(i(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Hr(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Ho=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){P.H=gc;var t=Uo!==null&&Uo.next!==null;if(Ho=0,Wo=Uo=V=null,Go=!1,Yo=0,Xo=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&Ca(e)&&(Fc=!0))}function ns(e,t,n,r){V=e;var a=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=a)throw Error(i(301));if(a+=1,Wo=Uo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=yc,o=t(n,r)}while(Ko);return o}function rs(){var e=P.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(Uo===null?null:Uo.memoizedState)!==e&&(V.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Ho=0,Wo=Uo=V=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?V.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(Uo===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=Uo.next;var t=Wo===null?V.memoizedState:Wo.next;if(t!==null)Wo=t,Uo=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));Uo=e,e={memoizedState:Uo.memoizedState,baseState:Uo.baseState,baseQueue:Uo.baseQueue,queue:Uo.queue,next:null},Wo===null?V.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=eo(Xo,e,t),t=V,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===fe)return;if(e.$$typeof===ne)return Ta(e)}throw Error(i(438,String(e)))}function fs(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),V.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ue;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),Uo,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ho&f)===f:(X&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===za&&(d=!0);else if((Ho&p)===p){u=u.next,p===za&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,od|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Hr(o,e.memoizedState)&&(Fc=!0,d&&(n=Ba,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Hr(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=V,a=cs(),o=B;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Hr((Uo||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,Hs(bs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,a,n,t),null),e){if(r.flags|=2048,J===null)throw Error(i(349));o||Ho&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t=ls(),V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hr(e,n)}catch{return!0}}function Ss(e){var t=Di(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){Qe(!0);try{n()}finally{Qe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,Uo,typeof r==`function`?r:ps)}function Ts(e,t,n,r,a){if(pc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};P.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=P.T,o={};o.types=a===null?null:a.types,P.T=o;try{var s=n(i,r),c=P.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),P.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(B){var n=J.formState;if(n!==null){a:{var r=V;if(B){if(ia){b:{for(var i=ia,a=oa;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){ia=lm(i.nextSibling),r=i.data===`F!`;break a}}ca(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,V,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,V,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),Uo,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Ya?Za:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=Uo;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=V.updateQueue,t===null&&(t=ls(),V.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();V.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;Uo!==null&&r!==null&&$o(r,Uo.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(V.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=ls(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(q&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){Qe(!0);try{e()}finally{Qe(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Ho&1073741824&&!(X&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),V.lanes|=e,od|=e,n)}function $s(e,t,n,r){return Hr(n,t)?n:Eo.current===null?!(Ho&106)||Ho&1073741824&&!(X&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),V.lanes|=e,od|=e,t):(e=Qs(e,n,r),Hr(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=F.p;F.p=a!==0&&8>a?a:8;var o=P.T,s={};s.types=o===null?null:o.types,P.T=s,fc(e,!1,t,n);try{var c=i(),l=P.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Ua(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{F.p=a,o!==null&&s.types!==null&&(o.types=s.types),P.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=rc(e).queue;ec(e,a,t,_e,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_e,baseState:_e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:_e},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Ta(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=_o(n);var r=vo(t,e,n);r!==null&&(Pd(r,t,n),yo(r,t,n)),t={cache:Ma()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Ei(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Hr(s,o))return Ti(e,t,i,0),J===null&&wi(),!1}catch{}if(n=Ei(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(i(479))}else t=Ei(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===V||t!==null&&t===V}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gt(e,n)}}var gc={readContext:Ta,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Ta,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Ta,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){Qe(!0);try{e()}finally{Qe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){Qe(!0);try{n(t)}finally{Qe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,V,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=ss();if(B){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),J===null)throw Error(i(349));X&127||vs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=J.identifierPrefix;if(B){var n=Zi,r=Xi;n=(r&~(1<<32-$e(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,V)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(q&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Ta,use:ds,useCallback:Xs,useContext:Ta,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),Uo.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),Uo,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Ta,use:ds,useCallback:Xs,useContext:Ta,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return Uo===null?Qs(n,e,t):$s(n,Uo.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return Uo===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,Uo,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=_o(r);i.payload=t,n!=null&&(i.callback=n),t=vo(e,i,r),t!==null&&(Pd(t,e,r),yo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=_o(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=vo(e,i,r),t!==null&&(Pd(t,e,r),yo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=_o(n);r.tag=2,t!=null&&(r.callback=t),t=vo(e,r,n),t!==null&&(Pd(t,e,n),yo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ur(n,r)||!Ur(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){bi(e)}function Ec(e){console.error(e)}function Dc(e){bi(e)}function Oc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=_o(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=_o(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Sa(t,n,a,!0),n=jo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Mo===null?Gd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Qa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===Qa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Gd(),!1}if(B)return t=jo.current,t===null?(r!==sa&&(t=Error(i(423),{cause:r}),ma(Hi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Hi(r,n),a=Ac(e.stateNode,r,a),bo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==sa&&(e=Error(i(422),{cause:r}),ma(Hi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Hi(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Hi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),bo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),bo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?po(t,null,n,r):fo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return wa(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),ul(e,t,i)):(B&&s&&ea(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ni(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ii(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!dl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ur:n,n(o,r)&&e.ref===t.ref)return ul(e,t,i)}return t.flags|=1,e=Pi(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ur(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,dl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,ul(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&qa(t,a===null?null:a.cachePool),a===null?ko():Oo(t,a),Fo(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&qa(t,null),ko(),Io()):(qa(t,a.cachePool),Oo(t,a),Io(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Ka();return a=a===null?null:{parent:ja._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&qa(t,null),ko(),Fo(t),e!==null&&Sa(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return fo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Lo(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(B){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Po(t),(e=ia)?(e=am(e,oa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,ia=null)):e=null,e===null)throw ca(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Po(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||Sa(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Eo.current===null){if(r=J,r!==null&&(s=_t(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Di(e,s),Pd(r,e,s),Pc;Gd()}t=Wc(e,t,n)}else e=o.treeContext,ia=lm(s.nextSibling),ra=t,B=!0,aa=null,oa=!1,e!==null&&na(t,e),t=Uc(t,r),t.flags|=134221824;return t}return e=Pi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return wa(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),ul(e,t,i)):(B&&r&&ea(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return wa(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),ul(e,t,a)):(B&&r&&ea(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(wa(t),t.stateNode===null){var a=Ai,o=n.contextType;typeof o==`object`&&o&&(a=Ta(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ho(t),o=n.contextType,a.context=typeof o==`object`&&o?Ta(o):Ai,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),Co(t,r,a,i),So(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ai,typeof u==`object`&&u&&(o=Ta(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),mo=!1;var f=t.memoizedState;a.state=f,Co(t,r,a,i),So(),l=t.memoizedState,s||f!==l||mo?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=mo||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,go(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ai,typeof l==`object`&&l&&(c=Ta(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),mo=!1,f=t.memoizedState,a.state=f,Co(t,r,a,i),So();var p=t.memoizedState;o!==d||f!==p||mo||e!==null&&e.dependencies!==null&&Ca(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=mo||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ca(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=fo(t,e.child,null,i),t.child=fo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ul(e,t,i),e}function Xc(e,t,n,r){return fa(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Ja()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ro.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(B){if(i?No(t):Io(),(e=ia)?(e=am(e,oa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,ia=null)):e=null,e===null)throw ca(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Io(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Li(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(No(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Io(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Pi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Li(i,a,n,null),i.flags|=2):i=Pi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Ja():(s=ja._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(No(t),n=e.child,e=n.sibling,n=Pi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Mi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return fo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(No(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Io(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=Li(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,fo(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Io(),t.child=e.child,t.flags|=128,null);if(No(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ma({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||Sa(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Eo.current!==null)return rl(e,t,c);if(r=J,r!==null&&(a=_t(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Di(e,a),Pd(r,e,a),Pc;return om(o)||Gd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ia=lm(o.nextSibling),ra=t,B=!0,aa=null,oa=!1,e!==null&&na(t,e),t=tl(t,a.children),t.flags|=134221824,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ba(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Vo(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ro.current;if(t.flags&128)return zo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,zo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=B?Ki:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Vo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function H(e,t,n){var r=t.pendingProps;return va(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function ul(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Sa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Pi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Pi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function dl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ca(e)))}function fl(e,t,n){switch(t.tag){case 3:Te(t,t.stateNode.containerInfo),va(t,ja,e.memoizedState.cache),fa();break;case 27:case 5:De(t);break;case 4:Te(t,t.stateNode.containerInfo);break;case 10:va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Po(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return No(t),t.flags|=128,null;r=Sa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(No(t),e=ul(e,t,n),e===null?null:e.sibling)}No(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Sa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),zo(t,Ro.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:va(t,ja,e.memoizedState.cache)}return ul(e,t,n)}function pl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!dl(e,n)&&!(t.flags&128))return Fc=!1,fl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,B&&t.flags&1048576&&$i(t,Ki,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=to(t.elementType),t.type=e,typeof e==`function`)Ni(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===re){t.tag=11,t=Lc(null,t,e,r,n);break a}if(a===oe){t.tag=14,t=Rc(null,t,e,r,n);break a}if(a===ne){t.tag=10,t.type=e,t=H(null,t,n);break a}}throw t=ge(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:a:{if(Te(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,go(e,t),Co(t,r,null,n);var s=t.memoizedState;if(r=s.cache,va(t,ja,r),r!==o.cache&&xa(t,[ja],n,!0),So(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break a}if(r!==a){a=Hi(Error(i(424)),t),ma(a),t=Xc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(ia=lm(e.firstChild),ra=t,B=!0,aa=null,oa=!0,n=po(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(fa(),r===a){t=ul(e,t,n);break a}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:B||(t.stateNode=fp(t.type,t.pendingProps,Ce.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return De(t),e===null&&B&&(r=t.stateNode=hm(t.type,t.pendingProps,Ce.current),ra=t,oa=!0,a=ia,Sp(t.type)?(um=a,ia=lm(r.firstChild)):ia=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&B&&((a=r=ia)&&(r=rm(r,t.type,t.pendingProps,oa),r===null?a=!1:(t.stateNode=r,ra=t,ia=lm(r.firstChild),oa=!1,a=!0)),a||ca(t)),De(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=es(e,t,rs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&B&&((e=n=ia)&&(n=im(n,t.pendingProps,oa),n===null?e=!1:(t.stateNode=n,ra=t,ia=null,e=!0)),e||ca(t)),null;case 13:return el(e,t,n);case 4:return Te(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=fo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:return Ic(e,t,t.pendingProps.children,n),t.child;case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return H(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,wa(t),a=Ta(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return wa(t),r=Ta(ja),e===null?(a=Ka(),a===null&&(a=J,o=Ma(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ho(t),va(t,ja,a)):((e.lanes&n)!==0&&(go(e,t),Co(t,null,null,n),So()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,va(t,ja,r),r!==a.cache&&xa(t,[ja],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),va(t,ja,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:B&&ea(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ml(e){e.flags|=4}function hl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw no=Qa,Xa}}else e.flags&=-16777217}function gl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Hd())e.flags|=8192;else throw no=Qa,Xa}}function _l(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:dt(),e.lanes|=t,ud|=t)}function vl(e,t){if(!B)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function yl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yl(t),null;case 1:return yl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ya(ja),Ee(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(da(t)?ml(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,pa())),yl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ml(t),o===null?(yl(t),hl(t,a,null,r,n)):(yl(t),gl(t,o))):o?o===e.memoizedState?(yl(t),t.flags&=-16777217):(ml(t),yl(t),gl(t,o)):(e=e.memoizedProps,e!==r&&ml(t),yl(t),hl(t,a,e,r,n)),null;case 27:if(Oe(t),n=Ce.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return yl(t),t.subtreeFlags&=-33554433,null}e=Se.current,da(t)?la(t,e):(e=hm(a,r,n),t.stateNode=e,ml(t))}return yl(t),t.subtreeFlags&=-33554433,null;case 5:if(Oe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return yl(t),t.subtreeFlags&=-33554433,null}if(o=Se.current,da(t))la(t,o);else{var s=lp(Ce.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Ct]=t,o[wt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&ml(t)}}return yl(t),t.subtreeFlags&=-33554433,hl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ce.current,da(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ra,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Ct]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||$f(e.nodeValue,n)),e||ca(t,!0)}else e=lp(e).createTextNode(r),e[Ct]=t,t.stateNode=e}return yl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=da(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Ct]=t}else fa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;yl(t),e=!1}else n=pa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Lo(t),t):(Lo(t),null);if(t.flags&128)throw Error(i(558))}return yl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=da(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Ct]=t}else fa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;yl(t),a=!1}else a=pa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Lo(t),t):(Lo(t),null)}return Lo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),_l(t,t.updateQueue),yl(t),null);case 4:return Ee(),e===null&&Uf(t.stateNode.containerInfo),t.flags|=67108864,yl(t),null;case 10:return ya(t.type),yl(t),null;case 19:if(Bo(t),r=t.memoizedState,r===null)return yl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)vl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Vo(e),o!==null){for(t.flags|=128,vl(r,!1),e=o.updateQueue,t.updateQueue=e,_l(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Fi(n,e),n=n.sibling;return zo(t,Ro.current&1|2),B&&Qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ve()>gd&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Vo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,_l(t,e),vl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!B)return yl(t),null}else 2*Ve()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ve(),e.sibling=null,o=Ro.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||B?zo(t,o):(n=o,I(jo,t),I(Ro,n),Mo===null&&(Mo=t)),B&&Qi(t,r.treeForkCount),e}return yl(t),null;case 22:case 23:return Lo(t),Ao(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(yl(t),t.subtreeFlags&6&&(t.flags|=8192)):yl(t),n=t.updateQueue,n!==null&&_l(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&xe(Ga),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ya(ja),yl(t),null;case 25:return null;case 30:return t.flags|=33554432,yl(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ta(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ya(ja),Ee(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Oe(t),null;case 31:if(t.memoizedState!==null){if(Lo(t),t.alternate===null)throw Error(i(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Lo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Bo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ee(),null;case 10:return ya(t.type),null;case 22:case 23:return Lo(t),Ao(),e!==null&&xe(Ga),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ya(ja),null;case 25:return null;default:return null}}function Sl(e,t){switch(ta(t),t.tag){case 3:ya(ja),Ee();break;case 26:case 27:case 5:Oe(t);break;case 4:Ee();break;case 31:t.memoizedState!==null&&Lo(t);break;case 13:Lo(t);break;case 19:Bo(t);break;case 10:ya(t.type);break;case 22:case 23:Lo(t),Ao(),e!==null&&xe(Ga);break;case 24:ya(ja)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{To(t,n)}catch(t){pf(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=_i(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Ml(t)&&em(e.stateNode,t.stateNode),!U(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Ml(t)&&tm(e.stateNode,t.stateNode),!U(t));)t=t.return}function U(e){return e.tag===5||e.tag===3||e.tag===27}function Ml(e){return e&&e.tag===7&&e.stateNode!==null}function Nl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function Pl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[wt]=t}catch(t){pf(e,e.return,t)}}function Fl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Il(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Fl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yn)),kl(e,r),Kt=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),Kt=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Ct]=e,t[wt]=n}catch(t){pf(e,e.return,t)}}var Bl=!1,Vl=null;function Hl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Bl=!0)}var Ul=null;function Wl(){var e=Ul;return Ul=null,e}var Gl=0;function Kl(e,t,n,r,i){return Gl=0,ql(e.child,t,n,r,i)}function ql(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Bl=!0,Tp(o,Gl===0?t:t+`_`+Gl,n),Gl++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||ql(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function Jl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Jl(e.child,t)),e=e.sibling}function Yl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Yl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=yi(t.default,t.share),t!==`none`&&(Kl(e,n,t,null,!1)||Jl(e.child,!1))}e=e.sibling}}function Xl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=_i(r,n),a=yi(r.default,n.paired?r.share:r.enter);a===`none`?Yl(e):Kl(e,i,a,null,!1)?(Yl(e),n.paired||t||Nd(e,r.onEnter)):Jl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e,t),e=e.sibling;else Yl(e)}function Zl(e){if(Vl!==null&&Vl.size!==0){var t=Vl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=yi(n.default,n.share);if(a!==`none`&&(Kl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Jl(e.child,!1)),t.delete(r),t.size===0)break}}}Zl(e)}e=e.sibling}}}function Ql(e){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode),r=Vl===null?void 0:Vl.get(n),i=yi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Kl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Vl.delete(n),Nd(e,t.onShare)):Jl(e.child,!1)),Vl!==null&&Zl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e),e=e.sibling;else Vl!==null&&Zl(e)}function $l(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode);t=yi(t.default,t.update),e.flags&=-5,t!==`none`&&Kl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&$l(e);e=e.sibling}}function eu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Jl(e.child,!1))}eu(e)}e=e.sibling}}function W(e){if(e.tag===30)e.stateNode.paired=null,Jl(e.child,!1),eu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)W(e),e=e.sibling;else eu(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?Jl(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function G(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Gl<a.length){var l=a[Gl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Gl===0?n:n+`_`+Gl,i),s&&e.flags&4||(Ul===null&&(Ul=[]),Ul.push(c,Gl===0?r:r+`_`+Gl,t.memoizedProps)),Gl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:G(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function nu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=_i(n,r),a=yi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Gl=0,i=G(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&nu(e,t);e=e.sibling}}var ru=!1,K=!1,iu=!1,au=!1,ou=typeof WeakSet==`function`?WeakSet:Set,su=null,cu=!1,lu=!1,uu=!1,du=!1;function fu(e,t,n){if(e=e.containerInfo,sp=gh,e=Jr(e),Yr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,su=t,t=n?9270:1024;su!==null;){if(e=su,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Ql(r[a]);if(e.alternate===null&&e.flags&2)n&&Hl(e),pu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ql(r),pu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Hl(e),pu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,su=r):(n&&$l(e),pu(n))}}Vl=null}function pu(e){for(;su!==null;){var t=su,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=_i(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=yi(a.default,a.update),a!==`none`&&Kl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,su=r;break}su=t.return}}function mu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Pu(e,n),r&4&&Cl(5,n);break;case 1:if(Pu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Pu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{To(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&zl(n);case 26:case 5:Pu(e,n),t===null&&r&4&&Nl(n),r&512&&Dl(n,n.return);break;case 12:Pu(e,n);break;case 31:Pu(e,n),r&4&&Cu(e,n);break;case 13:Pu(e,n),r&4&&wu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ru,!r){var a=t!==null&&t.memoizedState!==null||K;t=ru,i=K,ru=r,(K=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Iu(e,n,r)):Pu(e,n),ru=t,K=i}break;case 30:Pu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Pu(e,n)}}function hu(e,t){for(e=e.child;e!==null;)gu(e,t),e=e.sibling}function gu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Kt=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&hu(e,t);break;default:hu(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:gu(n,r);break a;case 22:n.memoizedState===null&&_u(n,r);break a;default:_u(n,r)}}e=e.sibling}}function vu(e){var t=e.alternate;t!==null&&(e.alternate=null,vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yu=null,bu=!1;function xu(e,t,n){for(n=n.child;n!==null;)Su(e,t,n),n=n.sibling}function Su(e,t,n){if(Ze&&typeof Ze.onCommitFiberUnmount==`function`)try{Ze.onCommitFiberUnmount(Xe,n)}catch{}switch(n.tag){case 26:K||Ol(n,t),xu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!K&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:K||Ol(n,t),jl(n);var r=yu,i=bu;Sp(n.type)&&(yu=n.stateNode,bu=!1),xu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),yu=r,bu=i;break;case 5:K||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=yu,i=bu,yu=null,xu(e,t,n),yu=r,bu=i,yu!==null){if(bu)try{(yu.nodeType===9?yu.body:yu.nodeName===`HTML`?yu.ownerDocument.body:yu).removeChild(n.stateNode),Kt=!0}catch(e){pf(n,t,e)}else try{yu.removeChild(n.stateNode),Kt=!0}catch(e){pf(n,t,e)}}break;case 18:yu!==null&&(bu?(e=yu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(yu,n.stateNode));break;case 4:r=yu,i=bu,yu=n.stateNode.containerInfo,bu=!0,xu(e,t,n),yu=r,bu=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),K||wl(4,n,t),xu(e,t,n);break;case 1:K||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),xu(e,t,n);break;case 21:xu(e,t,n);break;case 22:K=(r=K)||n.memoizedState!==null,xu(e,t,n),K=r;break;case 30:Ol(n,t),xu(e,t,n);break;case 7:K||Ol(n,t),xu(e,t,n);break;default:xu(e,t,n)}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){pf(t,t.return,e)}}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){pf(t,t.return,e)}}function Tu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ou),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ou),t;default:throw Error(i(435,e.tag))}}function Eu(e,t){var n=Tu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Du(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){yu=l.stateNode,bu=!1;break a}break;case 5:yu=l.stateNode,bu=!1;break a;case 3:case 4:yu=l.stateNode.containerInfo,bu=!0;break a}l=l.return}if(yu===null)throw Error(i(160));Su(s,c,o),yu=null,bu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ku(t,e,n),t=t.sibling}var Ou=null;function ku(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Du(t,e,n),Au(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:Du(t,e,n),Au(e),a&512&&(K||r===null||Ol(r,r.return)),a&64&&ru&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ou,Du(t,e,n),Au(e),a&512&&(K||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ru)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[At]||r[Ct]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Ct]=e,R(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Ct]=e,R(r),t=r}e.stateNode=t}}else ru||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Pl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||K||t.parentNode.removeChild(t)):a.count--,n===null?ru||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Du(t,e,n),Au(e),a&512&&(K||r===null||Ol(r,r.return)),r!==null&&a&4&&Pl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=iu,iu=!1,Du(t,e,n),iu=o,Au(e),a&512&&(K||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{dn(t,``),Kt=!0}catch(t){pf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Pl(e,t,r===null?t:r.memoizedProps)),a&1024&&(au=!0);break;case 6:if(Du(t,e,n),Au(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Kt=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(Kt=!1,Wm=null,o=Ou,Ou=bm(t.containerInfo),Du(t,e,n),Ou=o,Au(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){pf(e,e.return,t)}au&&(au=!1,ju(e)),Kt=!1;break;case 4:a=iu,iu=ru,r=qt(),o=Ou,Ou=bm(e.stateNode.containerInfo),Du(t,e,n),Au(e),Ou=o,Kt&&lu&&(uu=!0),Kt=r,iu=a;break;case 12:Du(t,e,n),Au(e);break;case 31:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 13:Du(t,e,n),Au(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ve()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ru,l=K,u=iu;ru=c||o,iu=u||o,K=l||s,Du(t,e,n),K=l,iu=u,ru=c,Au(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ru||K||(t=s||K,n=ru,r=K,ru=o||ru,K=t,Fu(e,2),ru=n,K=r),!o&&iu||hu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Eu(e,n))));break;case 19:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 30:a&512&&(K||r===null||Ol(r,r.return)),a=qt(),o=lu,s=(n&335544064)===n,c=e.memoizedProps,lu=s&&yi(c.default,c.update)!==`none`,Du(t,e,n),Au(e),s&&r!==null&&Kt&&(e.flags|=4),lu=o,Kt=a;break;case 21:break;case 7:a&512&&(K||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Du(t,e,n),Au(e)}}function Au(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Fl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Ml(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(U(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Rl(e,Il(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(dn(l,``),n.flags&=-33),Rl(e,Il(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ll(e,Il(e),u,s);break;default:throw Error(i(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ju(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ju(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Mu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling;else nu(t,!1)}function Nu(e,t){var n=e.alternate;if(n===null)Xl(e,!1);else switch(e.tag){case 3:if(du=cu=!1,Wl(),Mu(t,e),!cu&&!uu){if(e=Ul,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),du=!0}Ul=null;break;case 5:Mu(t,e);break;case 4:r=cu,cu=!1,Mu(t,e),cu&&(uu=!0),cu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Mu(t,e):Xl(e,!1));break;case 30:r=cu,i=Wl(),cu=!1,Mu(t,e),cu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=_i(a,o),o=_i(n.memoizedProps,o);var s=yi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Gl=0,t=G(e,n,t,o,s,a,!0),Gl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Ul=i):i!==null&&(i.push.apply(i,Ul),Ul=i),cu=e.flags&32?!0:r;break;default:Mu(t,e)}}function Pu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)mu(e,t.alternate,t),t=t.sibling}function Fu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Fu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Fu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Fu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||K||i.parentNode.removeChild(i),Fu(n,r);break;case 22:n.memoizedState===null&&Fu(n,r);break;case 30:Ol(n,n.return),Fu(n,r);break;case 7:Ol(n,n.return);default:Fu(n,r)}e=e.sibling}}function Iu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Iu(i,a,n),Cl(4,a);break;case 1:if(Iu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)wo(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&zl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Iu(i,a,n),s&&r===null&&o&4&&Nl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ru||Km(bm(c.ownerDocument),a.type,c),Iu(i,a,n),s&&r===null&&o&4&&Nl(a),Dl(a,a.return);break;case 12:Iu(i,a,n);break;case 31:Iu(i,a,n),s&&o&4&&Cu(i,a);break;case 13:Iu(i,a,n),s&&o&4&&wu(i,a);break;case 22:a.memoizedState===null&&Iu(i,a,n),Dl(a,a.return);break;case 30:Iu(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Iu(i,a,n)}t=t.sibling}}function Lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Na(n))}function Ru(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Na(e))}function zu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Bu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Bu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&W(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:zu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:zu(e,t,n,r);break;case 3:zu(e,t,n,r),i&&du&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Na(a)));break;case 12:if(a&2048){zu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else zu(e,t,n,r);break;case 31:zu(e,t,n,r);break;case 13:zu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&W(t),o._visibility&2?zu(e,t,n,r):(o._visibility|=2,Vu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&W(s),o._visibility&2?zu(e,t,n,r):Hu(e,t)),a&2048&&Lu(s,t);break;case 24:zu(e,t,n,r),a&2048&&Ru(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Jl(a.child,!0),Jl(t.child,!0))),zu(e,t,n,r);break;default:zu(e,t,n,r)}}function Vu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Vu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Vu(a,o,s,c,i)):u._visibility&2?Vu(a,o,s,c,i):Hu(a,o),i&&l&2048&&Lu(o.alternate,o);break;case 24:Vu(a,o,s,c,i),i&&l&2048&&Ru(o.alternate,o);break;default:Vu(a,o,s,c,i)}t=t.sibling}}function Hu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Hu(n,r),i&2048&&Lu(r.alternate,r);break;case 24:Hu(n,r),i&2048&&Ru(r.alternate,r);break;default:Hu(n,r)}t=t.sibling}}var Uu=8192;function Wu(e,t,n){if(e.subtreeFlags&Uu)for(e=e.child;e!==null;)Gu(e,t,n),e=e.sibling}function Gu(e,t,n){switch(e.tag){case 26:Wu(e,t,n),e.flags&Uu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Ou,e.memoizedState,e.memoizedProps));break;case 5:Wu(e,t,n),e.flags&Uu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Ou;Ou=bm(e.stateNode.containerInfo),Wu(e,t,n),Ou=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Uu,Uu=16777216,Wu(e,t,n),Uu=r):Wu(e,t,n));break;case 30:if((e.flags&Uu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Vl===null&&(Vl=new Map),Vl.set(r,i)}Wu(e,t,n);break;default:Wu(e,t,n)}}function Ku(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ju(e),e=e.sibling}function Ju(e){switch(e.tag){case 0:case 11:case 15:qu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:qu(e);break;case 12:qu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Yu(e)):qu(e);break;default:qu(e)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Yu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Yu(t));break;default:Yu(t)}e=e.sibling}}function Xu(e,t){for(;su!==null;){var n=su;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Na(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,su=r;else a:for(n=e;su!==null;){r=su;var i=r.sibling,a=r.return;if(vu(r),r===n){su=null;break a}if(i!==null){i.return=a,su=i;break a}su=a}}}var Zu={getCacheForType:function(e){var t=Ta(ja),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ta(ja).controller.signal}},Qu=typeof WeakMap==`function`?WeakMap:Map,q=0,J=null,Y=null,X=0,$u=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return q&2&&X!==0?X&-X:P.T===null?bt():Nf()}function Md(){if(ld===0){if(!(X&536870912)||B){var e=it;it<<=1,!(it&3932160)&&(it=262144),ld=e}else ld=536870912}return e=jo.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(_i(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===J&&($u===2||$u===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,X,ld,!1)),pt(e,n),(!(q&2)||e!==J)&&(e===J&&(!(q&2)&&(sd|=n),ad===4&&Ld(e,X,ld,!1)),Tf(e))}function Fd(e,t,n){if(q&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ct(e,t),a=r?Jd(e,t):Kd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,o&&!Id(n)){a=Kd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Bd(e,0),Ld(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,ld,!td);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Ve(),10<a)){if(Ld(r,t,ld,!td),st(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Z.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break a}Z(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}while(1);Tf(e)}function Z(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yn},Vl=null,Gu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ve():(a&4194048)===a?hd-Ve():0,m=eh(d,m),m!==null)){Sd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l);return}tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Hr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=lt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-$e(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ht(e,n,t)}function Rd(){return q&6?!0:(Ef(0,!1),!1)}function zd(){if(Y!==null){if($u===0)var e=Y.return;else e=Y,_a=ga=null,os(e),ao=null,oo=0,e=Y;for(;e!==null;)Sl(e.alternate,e),e=e.return;Y=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,zd(),J=e,Y=n=Pi(e.current,null),X=t,$u=0,ed=null,td=!1,nd=ct(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=lt(e,t),wi(),n}function Vd(e,t){V=null,P.H=gc,t===Ya||t===Za?(t=ro(),$u=3):t===Xa?(t=ro(),$u=4):$u=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,Y===null&&(ad=1,Oc(e,Hi(t,e.current)))}function Hd(){var e=jo.current;return e===null?!0:(X&4194048)===X?Mo===null:(X&62914560)===X||X&536870912?e===Mo:!1}function Ud(){var e=P.H;return P.H=gc,e===null?gc:e}function Wd(){var e=P.A;return P.A=Zu,e}function Gd(){ad=4,td||(X&4194048)!==X&&jo.current!==null||(nd=!0),!(od&134217727)&&!(sd&134217727)||J===null||Ld(J,X,ld,!1)}function Kd(e,t,n){var r=q;q|=2;var i=Ud(),a=Wd();(J!==e||X!==t)&&(_d=null,Bd(e,t)),t=!1;var o=ad;a:do try{if($u!==0&&Y!==null){var s=Y,c=ed;switch($u){case 8:zd(),o=6;break a;case 3:case 2:case 9:case 6:jo.current===null&&(t=!0);var l=$u;if($u=0,ed=null,Qd(e,s,c,l),n&&nd){o=0;break a}break;default:l=$u,$u=0,ed=null,Qd(e,s,c,l)}}qd(),o=ad;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,_a=ga=null,q=r,P.H=i,P.A=a,Y===null&&(J=null,X=0,wi()),o}function qd(){for(;Y!==null;)Xd(Y)}function Jd(e,t){var n=q;q|=2;var r=Ud(),a=Wd();J!==e||X!==t?(_d=null,gd=Ve()+500,Bd(e,t)):nd=ct(e,t);a:do try{if($u!==0&&Y!==null){t=Y;var o=ed;b:switch($u){case 1:$u=0,ed=null,Qd(e,t,o,1);break;case 2:case 9:if($a(o)){$u=0,ed=null,Zd(t);break}t=function(){$u!==2&&$u!==9||J!==e||($u=7),Tf(e)},o.then(t,t);break a;case 3:$u=7;break a;case 4:$u=5;break a;case 7:$a(o)?($u=0,ed=null,Zd(t)):($u=0,ed=null,Qd(e,t,o,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var c=Y;if(s?Ym(s):c.stateNode.complete){$u=0,ed=null;var l=c.sibling;if(l!==null)Y=l;else{var u=c.return;u===null?Y=null:(Y=u,$d(u))}break b}}$u=0,ed=null,Qd(e,t,o,5);break;case 6:$u=0,ed=null,Qd(e,t,o,6);break;case 8:zd(),ad=6;break a;default:throw Error(i(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return _a=ga=null,P.H=r,P.A=a,q=n,Y===null?(J=null,X=0,wi(),ad):0}function Yd(){for(;Y!==null&&!ze();)Xd(Y)}function Xd(e){var t=pl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?$d(e):Y=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,X);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,X);break;case 5:os(t);var r=t;r===ra&&(B?(ua(r),r.tag===5&&r.stateNode!=null&&(ia=r.stateNode)):(ua(r),B=!0));default:Sl(n,t),t=Y=Fi(t,id),t=pl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?$d(e):Y=t}function Qd(e,t,n,r){_a=ga=null,os(t),ao=null,oo=0;var i=t.return;try{if(Nc(e,i,t,n,X)){ad=1,Oc(e,Hi(n,e.current)),Y=null;return}}catch(t){if(i!==null)throw Y=i,t;ad=1,Oc(e,Hi(n,e.current)),Y=null;return}t.flags&32768?(B||r===1?e=!0:nd||X&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=jo.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,td);return}e=t.return;var n=bl(t.alternate,t,id);if(n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);ad===0&&(ad=5)}function ef(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,Y=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Y=e;return}Y=e=n}while(e!==null);ad=6,Y=null}function tf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(yd!==0);if(q&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===J&&(Y=J=null,X=0),xd=t,bd=e,Sd=n,wd=a,Td=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ci,mt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ia(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ge,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Bl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=P.T,P.T=null,i=F.p,F.p=2,a=q,q|=4;try{fu(e,t,n)}finally{q=a,F.p=i,P.T=r}}yd=1,Bl?Ed=Mp(o,e.containerInfo,Od,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function af(){yd===3&&(yd=0,Nu(xd,bd),yd=4)}function of(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=P.T,P.T=null;var i=F.p;F.p=2;var a=q;q|=4;try{lu=uu=!1,ku(t,e,n),n=cp;var o=Jr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&qr(s.ownerDocument.documentElement,s)){if(c!==null&&Yr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Kr(s,h),v=Kr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{q=a,F.p=i,P.T=r}}e.current=t,yd=2}}function sf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=P.T,P.T=null;var r=F.p;F.p=2;var i=q;q|=4;try{mu(e,t.alternate,t)}finally{q=i,F.p=r,P.T=n}}yd=3}}function cf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Be();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),yt(r),n=n.stateNode,Ze&&typeof Ze.onCommitFiberRoot==`function`)try{Ze.onCommitFiberRoot(Xe,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=P.T,a=F.p,F.p=2,P.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{P.T=n,F.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&uf(),Tf(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Ef(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Na(t)))}function uf(){return Ed!==null&&(Ed.skipTransition(),Ed=null),of(),sf(),cf(),df()}function df(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=yt(Sd),r=P.T,a=F.p;try{F.p=32>n?32:n,P.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,q&6)throw Error(i(331));var c=q;if(q|=4,Ju(o.current),Bu(o,o.current,s,n),q=c,Ef(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot==`function`)try{Ze.onPostCommitFiberRoot(Xe,o)}catch{}return!0}finally{F.p=a,P.T=r,lf(e,t)}}function ff(e,t,n){t=Hi(n,t),t=Ac(e.stateNode,t,2),e=vo(e,t,2),e!==null&&(pt(e,2),Tf(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Hi(n,e),n=jc(2),r=vo(t,n,2),r!==null&&(Mc(n,r,t,e),pt(r,2),Tf(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,J===e&&(X&n)===n&&(ad===4||ad===3&&(X&62914560)===X&&300>Ve()-md?q&2?cd|=n:Bd(e,0):cd|=n,ud===X&&(ud=0)),Tf(e)}function gf(e,t){t===0&&(t=dt()),e=Di(e,t),e!==null&&(pt(e,t),Tf(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Le(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,Q=!1,wf=0;function Tf(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Mf())}function Ef(e,t){if(!Q&&Cf){Q=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-$e(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=X,a=st(r,r===J?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ct(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);Q=!1}}function Df(){Of()}function Of(){Cf=Sf=!1;var e=0;wf!==0&&hp()&&(e=wf);for(var t=Ve(),n=null,r=bf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Ef(e,!1),wf!==0&&(wf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-$e(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ut(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=J,n=X,n=st(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&($u===2||$u===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Re(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ct(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Re(r),yt(n)){case 2:case 8:n=We;break;case 32:n=Ge;break;case 268435456:n=qe;break;default:n=Ge}return r=Af.bind(null,e),n=Le(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Re(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=X;return r=st(e,e===J?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),kf(e,Ve()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(uf())return null;Fd(e,t,!0)}function Mf(){bp(function(){q&6?Le(Ue,Df):Of()})}function Nf(){if(wf===0){var e=za;e===0&&(e=rt,rt<<=1,!(rt&261888)&&(rt=256)),wf=e}return wf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:vn(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[wt]||null).action),o=r.submitter;o&&(t=(t=o[wt]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Bn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<mi.length;If++){var Lf=mi[If];hi(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}hi(oi,`onAnimationEnd`),hi(si,`onAnimationIteration`),hi(ci,`onAnimationStart`),hi(`dblclick`,`onDoubleClick`),hi(`focusin`,`onFocus`),hi(`focusout`,`onBlur`),hi(li,`onTransitionRun`),hi(ui,`onTransitionStart`),hi(di,`onTransitionCancel`),hi(fi,`onTransitionEnd`),Vt(`onMouseEnter`,[`mouseout`,`mouseover`]),Vt(`onMouseLeave`,[`mouseout`,`mouseover`]),Vt(`onPointerEnter`,[`pointerout`,`pointerover`]),Vt(`onPointerLeave`,[`pointerout`,`pointerover`]),Bt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Bt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Bt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Bt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Bt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Bt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[Et];n===void 0&&(n=t[Et]=new Set);var r=e+`__bubble`;n.has(r)||(Wf(t,e,2,!1),n.add(r))}function Vf(e,t,n){var r=0;t&&(r|=4),Wf(n,e,r,t)}var Hf=`_reactListening`+Math.random().toString(36).slice(2);function Uf(e){if(!e[Hf]){e[Hf]=!0,Rt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Vf(t,!1,e),Vf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hf]||(t[Hf]=!0,Vf(`selectionchange`,!1,t))}}function Wf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!kn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Gf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Nt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}En(function(){var r=a,i=xn(n),s=[];a:{var c=pi.get(e);if(c!==void 0){var l=Bn,u=e;switch(e){case`keypress`:if(Fn(n)===0)break a;case`keydown`:case`keyup`:l=ir;break;case`focusin`:u=`focus`,l=Yn;break;case`focusout`:u=`blur`,l=Yn;break;case`beforeblur`:case`afterblur`:l=Yn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Jn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=sr;break;case oi:case si:case ci:l=Xn;break;case fi:l=cr;break;case`scroll`:case`scrollend`:l=Hn;break;case`wheel`:l=lr;break;case`copy`:case`cut`:case`paste`:l=Zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ar;break;case`submit`:l=or;break;case`toggle`:case`beforetoggle`:l=ur}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Dn(m,p),g!=null&&d.push(Kf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==bn&&(u=n.relatedTarget||n.fromElement)&&(Nt(u)||u[Tt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Nt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ar,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ft(c),h=l==null?u:Ft(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Nt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Jf):null,c!==null&&Yf(s,u,c,d,!1),l!==null&&f!==null&&Yf(s,f,l,d,!0)))}a:{if(c=r?Ft(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ar;else if(wr(c)){if(jr)_=Br;else{_=Rr;var v=Lr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&hn(r.elementType)&&(_=Ar):_=zr;if(_&&=_(e,r)){Tr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Ft(r):window,e){case`focusin`:(wr(v)||v.contentEditable===`true`)&&(Zr=v,Qr=r,$r=null);break;case`focusout`:$r=Qr=Zr=null;break;case`mousedown`:ei=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ei=!1,ti(s,n,i);break;case`selectionchange`:if(Xr)break;case`keydown`:case`keyup`:ti(s,n,i)}var y;if(fr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else br?vr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(hr&&n.locale!==`ko`&&(br||b!==`onCompositionStart`?b===`onCompositionEnd`&&br&&(y=Pn()):(jn=i,Mn=`value`in jn?jn.value:jn.textContent,br=!0)),v=qf(r,b),0<v.length&&(b=new Qn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=yr(n),y!==null&&(b.data=y)))),(y=mr?xr(e,n):Sr(e,n))&&(b=qf(r,`onBeforeInput`),0<b.length&&(v=new Qn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Ff(s,e,r,n,i)}Bf(s,t)})}function Kf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Dn(e,n),i!=null&&r.unshift(Kf(e,i,a)),i=Dn(e,t),i!=null&&r.push(Kf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Jf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Dn(n,a),l!=null&&o.unshift(Kf(n,l,c))):i||(l=Dn(n,a),l!=null&&o.push(Kf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Xf=/\r\n?/g,Zf=/\u0000|\uFFFD/g;function Qf(e){return(typeof e==`string`?e:``+e).replace(Xf,`
`).replace(Zf,``)}function $f(e,t){return t=Qf(t),Qf(e)===t}function ep(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&dn(e,``+r);else return;break;case`className`:Yt(e,`class`,r);break;case`tabIndex`:Yt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Yt(e,n,r);break;case`style`:mn(e,r,o);return;case`data`:if(t!==`object`){Yt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&ep(e,t,`name`,a.name,a,null),ep(e,t,`formEncType`,a.formEncType,a,null),ep(e,t,`formMethod`,a.formMethod,a,null),ep(e,t,`formTarget`,a.formTarget,a,null)):(ep(e,t,`encType`,a.encType,a,null),ep(e,t,`method`,a.method,a,null),ep(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=yn);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=vn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),Jt(e,`popover`,r);break;case`xlinkActuate`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Jt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=gn.get(n)||n,Jt(e,n,r);else return}Kt=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:mn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)dn(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=yn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!zt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[wt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}Kt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Jt(e,n,r)}return}Kt=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,o,s,n,null)}}a&&ep(e,t,`srcSet`,n.srcSet,n,null),r&&ep(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:ep(e,t,r,d,n,null)}}on(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:ep(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&cn(e,!!r,n,!0):cn(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:ep(e,t,s,c,n,null)}un(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:ep(e,t,l,r,n,null)}return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)$(Rf[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,u,r,n,null)}return;default:if(hn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&ep(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||ep(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Kt=!0),o=m;break;case`name`:m!==f&&(Kt=!0),a=m;break;case`checked`:m!==f&&(Kt=!0),u=m;break;case`defaultChecked`:m!==f&&(Kt=!0),d=m;break;case`value`:m!==f&&(Kt=!0),s=m;break;case`defaultValue`:m!==f&&(Kt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&ep(e,t,p,m,r,f)}}an(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||ep(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(Kt=!0),p=o;break;case`defaultValue`:o!==l&&(Kt=!0),c=o;break;case`multiple`:o!==l&&(Kt=!0),s=o;default:o!==l&&ep(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?cn(e,!!n,n?[]:``,!1):cn(e,!!n,t,!0)):cn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:ep(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(Kt=!0),p=a;break;case`defaultValue`:a!==o&&(Kt=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&ep(e,t,s,a,r,o)}ln(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:ep(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(Kt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:ep(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&ep(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:ep(e,t,u,p,r,m)}return;default:if(hn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&ep(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||ep(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Ct]=r,n[wt]=t,np(n,e,t),R(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[At]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Nt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Mt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[At])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&ep(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===yn&&(e.onclick=null),Mt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=F.d;F.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Rd();return e||t}function Cm(e){var t=Pt(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=rn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),R(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+rn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+rn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+rn(n.imageSizes)+`"]`)):i+=`[href="`+rn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[jt]=!0,o.onload=o.onerror=function(){Lt(o)}),R(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+rn(r)+`"][href="`+rn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),R(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=It(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);R(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=It(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),R(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=It(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),R(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ce.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=It(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=It(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=It(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+rn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[jt]){r.loading=1;return}}else t=e.createElement(`link`),t[jt]=!0,t.onload=t.onerror=Lt.bind(null,t),np(t,`link`,n),R(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+rn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+rn(n.href)+`"]`);if(r)return t.instance=r,R(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),R(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,R(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),R(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,R(a),a):(r=n,(a=vm.get(o))&&(r=D({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),R(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[At]||a[Ct]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,R(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),R(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ne,Provider:null,Consumer:null,_currentValue:_e,_currentValue2:_e,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ft(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ft(0),this.hiddenUpdates=ft(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Mi(3,null,null,t),e.current=a,a.stateNode=e,t=Ma(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ho(a),e}function uh(e){return e?(e=Ai,e):Ai}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=_o(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=vo(e,r,t),n!==null&&(Pd(n,e,t),yo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Di(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=vt(t);var n=Di(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=2,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function vh(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=8,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Gf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Pt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ot(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-$e(o);s.entanglements[1]|=c,o&=~c}Tf(a),!(q&6)&&(gd=Ve()+500,Ef(0,!1))}}break;case 31:case 13:s=Di(a,2),s!==null&&Pd(s,a,2),Rd(),ph(a,2)}if(a=bh(r),a===null&&Gf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Gf(e,t,r,null,n)}}function bh(e){return e=xn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Nt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(He()){case Ue:return 2;case We:return 8;case Ge:case Ke:return 32;case qe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Pt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Nt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,xt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,xt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bn=r,n.target.dispatchEvent(r),bn=null}else return t=Pt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Pt(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[wt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[wt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Rd(),t[Tt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=bt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:P,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Xe=Jh.inject(qh),Ze=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Tt]=t.current,Uf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=`modulepreload`,b=function(e){return`/hynabiz/`+e},x={},S=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=b(t,n),t=s(t),t in x)return;x[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:y,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},C=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,w=/^[\\/]{2}/;function T(e,t){return t+e.replace(/\\/g,`/`)}var E=`popstate`;function D(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function O(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return te(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:M(t)}return re(t,n,null,e)}function k(e,t){if(e===!1||e==null)throw Error(t)}function A(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function j(){return Math.random().toString(36).substring(2,10)}function ee(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function te(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ne(t):t,state:n,key:t&&t.key||r||j(),mask:i}}function M({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ne(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function re(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=D(e)?e:te(h.location,e,t);n&&n(r,e),l=u()+1;let d=ee(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=D(e)?e:te(h.location,e,t);n&&n(r,e),l=u();let i=ee(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return ie(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(E,d),c=e,()=>{i.removeEventListener(E,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function ie(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),k(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:M(t);return i=i.replace(/ $/,`%20`),!n&&w.test(i)&&(i=r+i),new URL(i,r)}function ae(e,t,n=`/`){return oe(e,t,n,!1)}function oe(e,t,n,r,i){let a=I((typeof t==`string`?ne(t):t).pathname||`/`,n);if(a==null)return null;let o=i??se(e),s=null,c=xe(a);for(let e=0;s==null&&e<o.length;++e)s=_e(o[e],c,r);return s}function se(e){let t=ce(e);return ue(t),t}function ce(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;k(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Oe([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(k(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ce(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:P(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=be(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of le(e.path))a(e,t,!0,n)}),t}function le(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=le(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ue(e){e.sort((e,t)=>e.score===t.score?F(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var de=/^:[\w-]+$/,fe=3,pe=2,me=1,he=10,ge=-2,N=e=>e===`*`;function P(e,t){let n=e.split(`/`),r=n.length;return n.some(N)&&(r+=ge),t&&(r+=pe),n.filter(e=>!N(e)).reduce((e,t)=>e+(de.test(t)?fe:t===``?me:he),r)}function F(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function _e(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?ye(u,l,s.matcher,s.compiledParams):ve(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=ve({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Oe([a,d.pathname]),pathnameBase:Ae(Oe([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Oe([a,d.pathnameBase]))}return o}function ve(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=be(e.path,e.caseSensitive,e.end);return ye(e,t,n,r)}function ye(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=ke(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=ke(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function be(e,t=!1,n=!0){A(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function xe(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return A(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function I(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Se(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ne(e):e,a;return n?(n=De(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?L(n.substring(1),`/`):L(n,t)):a=t,{pathname:a,search:je(r),hash:Me(i)}}function L(e,t){let n=ke(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ce(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function we(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Te(e){let t=we(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ee(e,t,n,r=!1){let i;typeof e==`string`?i=ne(e):(i={...e},k(!i.pathname||!i.pathname.includes(`?`),Ce(`?`,`pathname`,`search`,i)),k(!i.pathname||!i.pathname.includes(`#`),Ce(`#`,`pathname`,`hash`,i)),k(!i.search||!i.search.includes(`#`),Ce(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Se(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var De=e=>e.replace(/[\\/]{2,}/g,`/`),Oe=e=>De(e.join(`/`));function ke(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Ae=e=>ke(e).replace(/^\/*/,`/`),je=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Me=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ne=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Pe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Fe(e){return Oe(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ie=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Le(e,t){let n=e;if(typeof n!=`string`||!C.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ie)try{let e=new URL(window.location.href),r=w.test(n)?new URL(T(n,e.protocol)):new URL(n),a=I(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{A(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Re=new URL(`http://localhost`);function ze(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),Re)}catch{return Re}}function Be(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function Ve(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function He(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!Be(i,n),s=!Be(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!Ve(e,i)||!Be(i,a)))throw Error(`External navigation is not allowed`)}var Ue=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Ue);var We=[`GET`,...Ue];new Set(We);var Ge=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Ke(e){try{return Ge.includes(new URL(e).protocol)}catch{return!1}}var qe=_.createContext(null);qe.displayName=`DataRouter`;var Je=_.createContext(null);Je.displayName=`DataRouterState`;var Ye=_.createContext(!1);function Xe(){return _.useContext(Ye)}var Ze=_.createContext({isTransitioning:!1});Ze.displayName=`ViewTransition`;var Qe=_.createContext(new Map);Qe.displayName=`Fetchers`;var $e=_.createContext(null);$e.displayName=`Await`;var et=_.createContext(null);et.displayName=`Navigation`;var tt=_.createContext(null);tt.displayName=`Location`;var nt=_.createContext({outlet:null,matches:[],isDataRoute:!1});nt.displayName=`Route`;var rt=_.createContext(null);rt.displayName=`RouteError`;var it=`REACT_ROUTER_ERROR`,at=`REDIRECT`,ot=`ROUTE_ERROR_RESPONSE`;function st(e){if(e.startsWith(`${it}:${at}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ct(e){if(e.startsWith(`${it}:${ot}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ne(t.status,t.statusText,t.data)}catch{}}function lt(e,{relative:t}={}){k(ut(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(et),{hash:i,pathname:a,search:o}=gt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Oe([n,a])),r.createHref({pathname:s,search:o,hash:i})}function ut(){return _.useContext(tt)!=null}function dt(){return k(ut(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(tt).location}var ft=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function pt(e){_.useContext(et).static||_.useLayoutEffect(e)}function mt(){let{isDataRoute:e}=_.useContext(nt);return e?Nt():ht()}function ht(){k(ut(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(qe),{basename:t,navigator:n}=_.useContext(et),{matches:r}=_.useContext(nt),{pathname:i}=dt(),a=JSON.stringify(Te(r)),o=_.useRef(!1);return pt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(A(o.current,ft),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ee(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Oe([t,c.pathname])),He(typeof r==`string`?r:M(r),n.createHref(c),ze(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function gt(e,{relative:t}={}){let{matches:n}=_.useContext(nt),{pathname:r}=dt(),i=JSON.stringify(Te(n));return _.useMemo(()=>Ee(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function _t(e,t){return vt(e,t)}function vt(e,t,n){k(ut(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(et),{matches:i}=_.useContext(nt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Ft(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=dt(),d;if(t){let e=typeof t==`string`?ne(t):t;k(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ae(e,{pathname:p});A(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),A(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Tt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Oe([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Oe([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(tt.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function yt(){let e=Mt(),t=Pe(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var bt=_.createElement(yt,null),xt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ct(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(nt.Provider,{value:this.props.routeContext},_.createElement(rt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(Ct,{error:e},t):t}};xt.contextType=Ye;var St=new WeakMap;function Ct({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(et);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=st(t.digest);if(e){let i=St.get(t);if(i)throw i;let a=Le(e.location,n),o=a.absoluteURL||a.to;if(He(e.location,o,ze(r),`allow-explicit`),Ke(o))throw Error(`Invalid redirect location`);if(Ie&&!St.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw St.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function wt({routeContext:e,match:t,children:n}){let r=_.useContext(qe);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(nt.Provider,{value:e},n)}function Tt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);k(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Fe(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||bt,o&&(s<0&&c===0?(Ft(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(wt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(xt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Et(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Dt(e){let t=_.useContext(qe);return k(t,Et(e)),t}function Ot(e){let t=_.useContext(Je);return k(t,Et(e)),t}function kt(e){let t=_.useContext(nt);return k(t,Et(e)),t}function At(e){let t=kt(e),n=t.matches[t.matches.length-1];return k(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function jt(){return At(`useRouteId`)}function Mt(){let e=_.useContext(rt),t=Ot(`useRouteError`),n=At(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Nt(){let{router:e}=Dt(`useNavigate`),t=At(`useNavigate`),n=_.useRef(!1);return pt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{A(n.current,ft),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Pt={};function Ft(e,t,n){!t&&!Pt[e]&&(Pt[e]=!0,A(!1,n))}_.memo(It);function It({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return vt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function R(e){k(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Lt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){k(!ut(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ne(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=I(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return A(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(et.Provider,{value:c},_.createElement(tt.Provider,{children:t,value:h}))}function Rt({children:e,location:t}){return _t(zt(e),t)}_.Component;function zt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,zt(e.props.children,i));return}k(e.type===R,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),k(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=zt(e.props.children,i)),n.push(a)}),n}var Bt=`get`,Vt=`application/x-www-form-urlencoded`;function Ht(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Ut(e){return Ht(e)&&e.tagName.toLowerCase()===`button`}function Wt(e){return Ht(e)&&e.tagName.toLowerCase()===`form`}function Gt(e){return Ht(e)&&e.tagName.toLowerCase()===`input`}function Kt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function qt(e,t){return e.button===0&&(!t||t===`_self`)&&!Kt(e)}var Jt=null;function Yt(){if(Jt===null)try{new FormData(document.createElement(`form`),0),Jt=!1}catch{Jt=!0}return Jt}var Xt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Zt(e){return e!=null&&!Xt.has(e)?(A(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Vt}"`),null):e}function Qt(e,t){let n,r,i,a,o;if(Wt(e)){let o=e.getAttribute(`action`);r=o?I(o,t):null,n=e.getAttribute(`method`)||Bt,i=Zt(e.getAttribute(`enctype`))||Vt,a=new FormData(e)}else if(Ut(e)||Gt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?I(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Bt,i=Zt(e.getAttribute(`formenctype`))||Zt(o.getAttribute(`enctype`))||Vt,a=new FormData(o,e),!Yt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Ht(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Bt,r=null,i=Vt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function $t(e,t){if(e===!1||e==null)throw Error(t)}function en(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&I(i.pathname,t)===`/`?`${ke(t)}/_root.${r}`:`${ke(i.pathname)}.${r}`,i}async function tn(e,t){if(e.id in t)return t[e.id];try{let n=await S(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function nn(e){return e!=null&&typeof e.page==`string`}function rn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function an(e,t,n){return un((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await tn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(rn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function on(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function sn(e,t,{includeHydrateFallback:n}={}){return cn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function cn(e){return[...new Set(e)]}function ln(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function un(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!nn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(ln(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function dn(){let e=_.useContext(qe);return $t(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function fn(){let e=_.useContext(Je);return $t(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var pn=_.createContext(void 0);pn.displayName=`FrameworkContext`;function mn(){let e=_.useContext(pn);return $t(e,`You must render this element inside a <HydratedRouter> element`),e}function hn(e,t){let n=_.useContext(pn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:gn(s,p),onBlur:gn(c,m),onMouseEnter:gn(l,p),onMouseLeave:gn(u,m),onTouchStart:gn(d,p)}]:[a,f,{}]:[!1,f,{}]}function gn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function _n({page:e,...t}){let n=Xe(),{nonce:r}=mn(),{router:i}=dn(),a=_.useMemo(()=>ae(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(yn,{page:e,matches:a,...t}):_.createElement(bn,{page:e,matches:a,...t})):null}function vn(e){let{manifest:t,routeModules:n}=mn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return an(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function yn({page:e,matches:t,...n}){let r=dt(),{future:i}=mn(),{basename:a}=dn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=en(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function bn({page:e,matches:t,...n}){let r=dt(),{future:i,manifest:a,routeModules:o}=mn(),{basename:s}=dn(),{loaderData:c,matches:l}=fn(),u=_.useMemo(()=>on(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>on(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=en(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>sn(d,a),[d,a]),m=vn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function xn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var Sn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Sn&&(window.__reactRouterVersion=`7.18.4`)}catch{}function Cn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=O({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Lt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var wn=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(et),y=typeof l==`string`&&C.test(l),b=Le(l,h);l=b.to;let x=lt(l,{relative:r}),S=dt(),w=null;if(o){let e=Ee(o,[],S.mask?S.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Oe([h,e.pathname])),w=g.createHref(e)}let[T,E,D]=hn(n,p),O=kn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function k(t){e&&e(t),t.defaultPrevented||O(t)}let A=!(b.isExternal||i),j=_.createElement(`a`,{...p,...D,href:(A?w:void 0)||b.absoluteURL||x,onClick:A?k:e,ref:xn(m,E),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return T&&!y?_.createElement(_.Fragment,null,j,_.createElement(_n,{page:x})):j});wn.displayName=`Link`;var Tn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=gt(a,{relative:c.relative}),d=dt(),f=_.useContext(Je),{navigator:p,basename:m}=_.useContext(et),h=f!=null&&Pn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=I(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return _.createElement(wn,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});Tn.displayName=`NavLink`;var En=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Bt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(et),g=Mn(),v=Nn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&C.test(s);return _.createElement(`form`,{ref:m,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!b&&e===`render`?`true`:void 0})});En.displayName=`Form`;function Dn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function On(e){let t=_.useContext(qe);return k(t,Dn(e)),t}function kn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=mt(),d=dt(),f=gt(e,{relative:o});return _.useCallback(p=>{if(qt(p,t)){p.preventDefault();let t=n===void 0?M(d)===M(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var An=0,jn=()=>`__${String(++An)}__`;function Mn(){let{router:e}=On(`useSubmit`),{basename:t}=_.useContext(et),n=jt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Qt(e,t);if(a.navigate===!1){let e=a.fetcherKey||jn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Nn(e,{relative:t}={}){let{basename:n}=_.useContext(et),r=_.useContext(nt);k(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...gt(e||`.`,{relative:t})},o=dt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Oe([n,a.pathname])),M(a)}function Pn(e,{relative:t}={}){let n=_.useContext(Ze);k(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=On(`useViewTransitionState`),i=gt(e,{relative:t});if(!n.isTransitioning)return!1;let a=I(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=I(n.nextLocation.pathname,r)||n.nextLocation.pathname;return ve(i.pathname,o)!=null||ve(i.pathname,a)!=null}var Fn=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase();function In(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Fn(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var Ln=e=>{let t=``,n=!1;for(let r of e){if(r===`-`||r===`_`||r<=` `){n=t.length>0;continue}t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1}return t},Rn=e=>{let t=Ln(e);return t.charAt(0).toUpperCase()+t.slice(1)},zn=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Bn={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Vn(e){return e!=null}function Hn(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??Bn.width,a=e.size??e.height??Bn.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?zn(...c):zn(`lucide`,...s,...c),u=t.absoluteStrokeWidth?Number(t.strokeWidth??Bn[`stroke-width`])*Number(e.size??e.width??Bn.width)/Number(t.size??t.width??Bn.width):t.strokeWidth??Bn[`stroke-width`];return[`svg`,{...Object.entries(Bn).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Vn(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Vn(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Vn(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Un(e,t={}){return Hn(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Wn=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},Gn=(0,_.createContext)({}),Kn=()=>(0,_.useContext)(Gn),qn=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=Kn()??{},b=!!c||Wn(d),[x,S,C=[]]=Un(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:zn(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(x,{ref:f,...S},[...C.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function Jn(e,t=[],n=[]){let r=typeof e==`string`?In(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(qn,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Rn(r.name)),i}var Yn={name:`arrow-left-right`,size:24,node:[[`path`,{d:`M8 3 4 7l4 4`,key:`9rb6wj`}],[`path`,{d:`M4 7h16`,key:`6tx8e3`}],[`path`,{d:`m16 21 4-4-4-4`,key:`siv7j2`}],[`path`,{d:`M20 17H4`,key:`h6l3hr`}]]};Yn.node;var Xn=Jn(Yn),Zn={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};Zn.node;var Qn=Jn(Zn),$n={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};$n.node;var er=Jn($n),tr={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]};tr.node;var nr=Jn(tr),rr={name:`briefcase`,size:24,node:[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]};rr.node;var ir=Jn(rr),ar={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};ar.node;var or=Jn(ar),sr={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};sr.node;var cr=Jn(sr),lr={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};lr.node;var ur=Jn(lr),dr={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};dr.node;var fr=Jn(dr),pr={name:`clipboard-list`,size:24,node:[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`M12 11h4`,key:`1jrz19`}],[`path`,{d:`M12 16h4`,key:`n85exb`}],[`path`,{d:`M8 11h.01`,key:`1dfujw`}],[`path`,{d:`M8 16h.01`,key:`18s6g9`}]]};pr.node;var mr=Jn(pr),hr={name:`compass`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]};hr.node;var gr=Jn(hr),_r={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};_r.node;var vr=Jn(_r),yr={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};yr.node;var br=Jn(yr),xr={name:`layout-dashboard`,size:24,node:[[`rect`,{width:`7`,height:`9`,x:`3`,y:`3`,rx:`1`,key:`10lvy0`}],[`rect`,{width:`7`,height:`5`,x:`14`,y:`3`,rx:`1`,key:`16une8`}],[`rect`,{width:`7`,height:`9`,x:`14`,y:`12`,rx:`1`,key:`1hutg5`}],[`rect`,{width:`7`,height:`5`,x:`3`,y:`16`,rx:`1`,key:`ldoo1y`}]]};xr.node;var Sr=Jn(xr),Cr={name:`link-2`,size:24,node:[[`path`,{d:`M9 17H7A5 5 0 0 1 7 7h2`,key:`8i5ue5`}],[`path`,{d:`M15 7h2a5 5 0 1 1 0 10h-2`,key:`1b9ql8`}],[`line`,{x1:`8`,x2:`16`,y1:`12`,y2:`12`,key:`1jonct`}]]};Cr.node;var wr=Jn(Cr),Tr={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};Tr.node;var Er=Jn(Tr),Dr={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Dr.node;var Or=Jn(Dr),kr={name:`message-square`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]};kr.node;var Ar=Jn(kr),jr={name:`package`,size:24,node:[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]};jr.node;var Mr=Jn(jr),Nr={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};Nr.node;var Pr=Jn(Nr),Fr={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};Fr.node;var Ir=Jn(Fr),Lr={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};Lr.node;var Rr=Jn(Lr),zr={name:`shopping-cart`,size:24,node:[[`path`,{d:`m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18`,key:`uebgi3`}],[`path`,{d:`M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25`,key:`1j7c9p`}],[`circle`,{cx:`18`,cy:`20`,r:`2`,key:`t9985n`}],[`circle`,{cx:`8`,cy:`20`,r:`2`,key:`ckkr5m`}]]};zr.node;var Br=Jn(zr),Vr={name:`sliders-vertical`,size:24,node:[[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M12 21v-9`,key:`17s77i`}],[`path`,{d:`M12 8V3`,key:`13r4qs`}],[`path`,{d:`M17 16h4`,key:`h1uq16`}],[`path`,{d:`M19 12V3`,key:`o1uvq1`}],[`path`,{d:`M19 21v-5`,key:`qua636`}],[`path`,{d:`M3 14h4`,key:`bcjad9`}],[`path`,{d:`M5 10V3`,key:`cb8scm`}],[`path`,{d:`M5 21v-7`,key:`1w1uti`}]],aliases:[`sliders`]};Vr.node;var Hr=Jn(Vr),Ur={name:`square-user-round`,size:24,node:[[`path`,{d:`M18 21a6 6 0 0 0-12 0`,key:`kaz2du`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]],aliases:[`user-square-2`]};Ur.node;var Wr=Jn(Ur),Gr={name:`trending-up`,size:24,node:[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]};Gr.node;var Kr=Jn(Gr),qr={name:`users`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};qr.node;var Jr=Jn(qr),Yr={name:`workflow`,size:24,node:[[`rect`,{width:`8`,height:`8`,x:`3`,y:`3`,rx:`2`,key:`by2w9f`}],[`path`,{d:`M7 11v4a2 2 0 0 0 2 2h4`,key:`xkn7yn`}],[`rect`,{width:`8`,height:`8`,x:`13`,y:`13`,rx:`2`,key:`1cgmvn`}]]};Yr.node;var Xr=Jn(Yr),Zr={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Zr.node;var Qr=Jn(Zr),$r={name:`zap`,size:24,node:[[`path`,{d:`M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,key:`1v7up4`}]]};$r.node;var ei=Jn($r),ti=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),z=o(((e,t)=>{t.exports=ti()}))(),ni=[{title:`Business Management`,icon:ir,items:[{name:`CRM`,path:`/crm`},{name:`Sales`,path:`/sales`},{name:`Quotations`,path:`/quotations`},{name:`Inventory`,path:`/inventory`},{name:`Finance`,path:`/finance`},{name:`Business Operations`,path:`/business-operations`}]},{title:`Business Network`,icon:Jr,items:[{name:`Discover Businesses`,path:`/discover-businesses`},{name:`Suppliers`,path:`/suppliers`},{name:`Manufacturers`,path:`/manufacturers`},{name:`Distributors`,path:`/distributors`},{name:`Customers`,path:`/customers`},{name:`Business Partners`,path:`/business-partners`}]},{title:`Trade & Commerce`,icon:Br,items:[{name:`Product Discovery`,path:`/product-discovery`},{name:`Trade Opportunities`,path:`/trade-opportunities`},{name:`Business Enquiries`,path:`/business-enquiries`},{name:`Orders & Deals`,path:`/orders-deals`}]},{title:`AI Intelligence & Automation`,icon:Xr,items:[{name:`HynaBiz AI`,badge:`AI`,path:`/hynabiz-ai`},{name:`Business Insights`,path:`/business-insights`},{name:`Smart Workflows`,path:`/smart-workflows`},{name:`Reports & Analytics`,path:`/reports-analytics`}]}],ri=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(!1),[s,c]=(0,_.useState)(!1),l=(0,_.useRef)(null),u=()=>{l.current&&=(clearTimeout(l.current),null),c(!0)},d=()=>{l.current&&clearTimeout(l.current),l.current=setTimeout(()=>{c(!1)},180)};return(0,_.useEffect)(()=>()=>{l.current&&clearTimeout(l.current)},[]),(0,_.useEffect)(()=>{let e=()=>{let e=window.scrollY;i(e>10)};return window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),(0,_.useEffect)(()=>{let e=e=>{n.current&&!n.current.contains(e.target)&&t.current&&!t.current.contains(e.target)&&c(!1)},r=e=>{e.key===`Escape`&&c(!1)};return s&&(document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,r)),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,r)}},[s]),(0,z.jsxs)(`nav`,{ref:e,className:`navbar ${r?`navbar-scrolled`:``}`,children:[(0,z.jsxs)(`div`,{className:`container navbar-container`,children:[(0,z.jsxs)(`div`,{className:`navbar-logo`,children:[(0,z.jsx)(`img`,{src:`/hynabiz-logo.png`,alt:`HynaBiz Logo`,className:`logo-img`}),(0,z.jsx)(`span`,{className:`logo-hyna`,children:`HYNA`}),(0,z.jsx)(`span`,{className:`logo-biz`,children:`Biz`})]}),(0,z.jsxs)(`div`,{className:`navbar-links desktop-only`,children:[(0,z.jsxs)(`div`,{ref:t,className:`nav-item ${s?`active`:``}`,onClick:()=>c(!s),onMouseEnter:u,onMouseLeave:d,role:`button`,tabIndex:0,"aria-expanded":s,children:[`Platform `,(0,z.jsx)(ur,{size:14,className:`nav-icon ${s?`rotated`:``}`})]}),(0,z.jsxs)(`div`,{className:`nav-item`,children:[`Connections `,(0,z.jsx)(ur,{size:14,className:`nav-icon`})]}),(0,z.jsx)(`div`,{className:`nav-item`,children:`Automation`}),(0,z.jsx)(`a`,{href:`#pricing`,className:`nav-item`,children:`Pricing`})]}),(0,z.jsxs)(`div`,{className:`navbar-actions desktop-only`,children:[(0,z.jsx)(`button`,{className:`btn-text`,children:`Sign in`}),(0,z.jsx)(`button`,{className:`btn btn-primary`,children:`Sign up`})]}),(0,z.jsx)(`button`,{className:`mobile-menu-btn mobile-only`,onClick:()=>o(!a),children:a?(0,z.jsx)(Qr,{size:24}):(0,z.jsx)(Or,{size:24})})]}),(0,z.jsxs)(`div`,{ref:n,className:`platform-dropdown-menu ${s?`open`:``}`,onMouseEnter:u,onMouseLeave:d,children:[(0,z.jsx)(`div`,{className:`platform-dropdown-grid`,children:ni.map((e,t)=>{let n=e.icon;return(0,z.jsxs)(`div`,{className:`platform-dropdown-col`,children:[(0,z.jsxs)(`div`,{className:`platform-col-header`,children:[(0,z.jsx)(`div`,{className:`platform-col-icon`,children:(0,z.jsx)(n,{size:15})}),(0,z.jsx)(`span`,{className:`platform-col-title`,children:e.title})]}),(0,z.jsx)(`ul`,{className:`platform-col-list`,children:e.items.map((e,t)=>(0,z.jsx)(`li`,{className:`platform-col-item`,onClick:()=>c(!1),children:(0,z.jsxs)(wn,{to:e.path,style:{textDecoration:`none`,color:`inherit`,display:`flex`,alignItems:`center`,width:`100%`,gap:`8px`},children:[(0,z.jsx)(`span`,{className:`platform-item-name`,children:e.name}),e.badge&&(0,z.jsx)(`span`,{className:`platform-item-badge`,children:e.badge})]})},t))})]},t)})}),(0,z.jsxs)(`div`,{className:`platform-dropdown-footer`,children:[(0,z.jsxs)(`div`,{className:`platform-footer-brand`,children:[(0,z.jsx)(`span`,{className:`platform-footer-dot`}),(0,z.jsx)(`span`,{children:`One platform. Every part of your business connected.`})]}),(0,z.jsxs)(`a`,{href:`#explore`,className:`platform-footer-action`,onClick:()=>c(!1),children:[`Explore Platform `,(0,z.jsx)(Qn,{size:14})]})]})]}),a&&(0,z.jsxs)(`div`,{className:`navbar-mobile-drawer`,children:[(0,z.jsxs)(`div`,{className:`mobile-nav-item`,onClick:()=>c(!s),children:[(0,z.jsx)(`span`,{children:`Platform`}),(0,z.jsx)(ur,{size:16,className:`nav-icon ${s?`rotated`:``}`})]}),s&&(0,z.jsxs)(`div`,{className:`mobile-platform-accordion`,children:[(0,z.jsx)(`div`,{className:`mobile-platform-tagline`,children:`One platform. Every part of your business connected.`}),ni.map((e,t)=>(0,z.jsxs)(`div`,{className:`mobile-sec`,children:[(0,z.jsx)(`div`,{className:`mobile-sec-title`,children:e.title}),(0,z.jsx)(`div`,{className:`mobile-sec-items`,children:e.items.map((e,t)=>(0,z.jsx)(wn,{to:e.path,className:`mobile-sec-item`,style:{textDecoration:`none`,display:`block`,color:`inherit`},onClick:()=>{c(!1),o(!1)},children:e.name},t))})]},t))]}),(0,z.jsx)(`div`,{className:`mobile-nav-item`,children:`Connections`}),(0,z.jsx)(`div`,{className:`mobile-nav-item`,children:`Automation`}),(0,z.jsx)(`a`,{href:`#pricing`,className:`mobile-nav-item`,onClick:()=>o(!1),children:`Pricing`}),(0,z.jsxs)(`div`,{className:`mobile-nav-actions`,children:[(0,z.jsx)(`button`,{className:`btn-text`,style:{width:`100%`,textAlign:`center`,padding:`10px`},children:`Sign in`}),(0,z.jsx)(`button`,{className:`btn btn-primary`,style:{width:`100%`},children:`Sign up`})]})]})]})};function ii(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ai(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var oi={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},si={duration:.5,overwrite:!1,delay:0},ci,li,ui,di=1e8,fi=1/di,pi=Math.PI*2,mi=pi/4,hi=0,gi=Math.sqrt,_i=Math.cos,vi=Math.sin,yi=function(e){return typeof e==`string`},bi=function(e){return typeof e==`function`},xi=function(e){return typeof e==`number`},Si=function(e){return e===void 0},Ci=function(e){return typeof e==`object`},wi=function(e){return e!==!1},Ti=function(){return typeof window<`u`},Ei=function(e){return bi(e)||yi(e)},Di=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Oi=Array.isArray,ki=/random\([^)]+\)/g,Ai=/,\s*/g,ji=/(?:-?\.?\d|\.)+/gi,Mi=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ni=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Pi=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Fi=/[+-]=-?[.\d]+/,Ii=/[^,'"\[\]\s]+/gi,Li=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ri,zi,Bi,Vi,Hi={},Ui={},Wi,Gi=function(e){return(Ui=Sa(e,Hi))&&Vs},Ki=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},qi=function(e,t){return!t&&console.warn(e)},Ji=function(e,t){return e&&(Hi[e]=t)&&Ui&&(Ui[e]=t)||Hi},Yi=function(){return 0},Xi={suppressEvents:!0,isStart:!0,kill:!1},Zi={suppressEvents:!0,kill:!1},Qi={suppressEvents:!0},$i={},ea=[],ta={},na,ra={},ia={},B=30,aa=[],oa=``,sa=function(e){var t=e[0],n,r;if(Ci(t)||bi(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=aa.length;r--&&!aa[r].targetTest(t););n=aa[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Zo(e[r],n)))||e.splice(r,1);return e},ca=function(e){return e._gsap||sa(ao(e))[0]._gsap},la=function(e,t,n){return(n=e[t])&&bi(n)?e[t]():Si(n)&&e.getAttribute&&e.getAttribute(t)||n},ua=function(e,t){return(e=e.split(`,`)).forEach(t)||e},da=function(e){return Math.round(e*1e5)/1e5||0},fa=function(e){return Math.round(e*1e7)/1e7||0},pa=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},ma=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},ha=function(){var e=ea.length,t=ea.slice(0),n,r;for(ta={},ea.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ga=function(e){return!!(e._initted||e._startAt||e.add)},_a=function(e,t,n,r){ea.length&&!li&&ha(),e.render(t,n,r||!!(li&&t<0&&ga(e))),ea.length&&!li&&ha()},va=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Ii).length<2?t:yi(e)?e.trim():e},ya=function(e){return e},ba=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},xa=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Sa=function(e,t){for(var n in t)e[n]=t[n];return e},Ca=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Ci(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},wa=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Ta=function(e){var t=e.parent||Ri,n=e.keyframes?xa(Oi(e.keyframes)):ba;if(wi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ea=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Da=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Oa=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},ka=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Aa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ja=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ma=function(e,t,n,r){return e._startAt&&(li?e._startAt.revert(Zi):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Na=function e(t){return!t||t._ts&&e(t.parent)},Pa=function(e){return e._repeat?Fa(e._tTime,e=e.duration()+e._rDelay)*e:0},Fa=function(e,t){var n=Math.floor(e=fa(e/t));return e&&n===e?n-1:n},Ia=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},La=function(e){return e._end=fa(e._start+(e._tDur/Math.abs(e._ts||e._rts||fi)||0))},Ra=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=fa(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),La(e),n._dirty||Aa(n,e)),e},za=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Ia(e.rawTime(),t),(!t._dur||$a(0,t.totalDuration(),n)-t._tTime>fi)&&t.render(n,!0)),Aa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-fi}},Ba=function(e,t,n,r){return t.parent&&ka(t),t._start=fa((xi(n)?n:n||e!==Ri?Xa(e,n,t):e._time)+t._delay),t._end=fa(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Da(e,t,`_first`,`_last`,e._sort?`_start`:0),Wa(t)||(e._recent=t),r||za(e,t),e._ts<0&&Ra(e,e._tTime),e},Va=function(e,t){return(Hi.ScrollTrigger||Ki(`scrollTrigger`,t))&&Hi.ScrollTrigger.create(t,e)},Ha=function(e,t,n,r,i){if(os(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!li&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&na!==Ro.frame)return ea.push(e),e._lazy=[i,r],1},Ua=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Wa=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Ga=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Ua(e)&&(e._initted||!Wa(e))||(e._ts<0||e._dp._ts<0)&&!Wa(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=$a(0,e._tDur,t),l=Fa(s,o),e._yoyo&&l&1&&(a=1-a),l!==Fa(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||li||r||e._zTime===fi||!t&&e._zTime){if(!e._initted&&Ha(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?fi:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Ma(e,t,n,!0),e._onUpdate&&!n&&Co(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Co(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&ka(e,1),!n&&!li&&(Co(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Ka=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},qa=function(e,t,n,r){var i=e._repeat,a=fa(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:fa(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Ra(e,e._tTime=e._tDur*o),e.parent&&La(e),n||Aa(e.parent,e),e},Ja=function(e){return e instanceof $o?Aa(e):qa(e,e._dur)},Ya={_start:0,endTime:Yi,totalDuration:Yi},Xa=function e(t,n,r){var i=t.labels,a=t._recent||Ya,o=t.duration()>=di?a.endTime(!1):t._dur,s,c,l;return yi(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Oi(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Za=function(e,t,n){var r=xi(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=wi(s.vars.inherit)&&s.parent;a.immediateRender=wi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new ps(t[0],a,t[i+1])},Qa=function(e,t){return e||e===0?t(e):t},$a=function(e,t,n){return n<e?e:n>t?t:n},eo=function(e,t){return!yi(e)||!(t=Li.exec(e))?``:t[1]},to=function(e,t,n){return Qa(n,function(n){return $a(e,t,n)})},no=[].slice,ro=function(e,t){return e&&Ci(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Ci(e[0]))&&!e.nodeType&&e!==zi},io=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return yi(e)&&!t||ro(e,1)?(r=n).push.apply(r,ao(e)):n.push(e)})||n},ao=function(e,t,n){return ui&&!t&&ui.selector?ui.selector(e):yi(e)&&!n&&(Bi||!zo())?no.call((t||Vi).querySelectorAll(e),0):Oi(e)?io(e,n):ro(e)?no.call(e,0):e?[e]:[]},oo=function(e){return e=ao(e)[0]||qi(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return ao(t,n.querySelectorAll?n:n===e?qi(`Invalid scope`)||Vi.createElement(`div`):e)}},so=function(e){return e.sort(function(){return .5-Math.random()})},co=function(e){if(bi(e))return e;var t=Ci(e)?e:{each:e},n=Ko(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return yi(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,di])[1],!S){for(b=-di;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===di?0:s?f*u/S-.5:r/S|0,b=0,x=di,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):gi(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&so(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=eo(t.amount||t.each)||0,n=n&&f<0?Go(n):n}return f=(p[e]-p.min)/p.max||0,fa(p.b+(n?n(f):f)*p.v)+p.u}},lo=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=fa(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(xi(n)?0:eo(n))}},uo=function(e,t){var n=Oi(e),r,i;return!n&&Ci(e)&&(r=n=e.radius||di,e.values?(e=ao(e.values),(i=!xi(e[0]))&&(r*=r)):e=lo(e.increment)),Qa(t,n?bi(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=di,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||xi(t)?s:s+eo(t)}:lo(e))},fo=function(e,t,n,r){return Qa(Oi(e)?!t:n===!0?!!(n=0):!r,function(){return Oi(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},po=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},mo=function(e,t){return function(n){return e(parseFloat(n))+(t||eo(n))}},ho=function(e,t,n){return bo(e,t,0,1,n)},go=function(e,t,n){return Qa(n,function(n){return e[~~t(n)]})},_o=function e(t,n,r){var i=n-t;return Oi(t)?go(t,e(0,t.length),n):Qa(r,function(e){return(i+(e-t)%i)%i+t})},vo=function e(t,n,r){var i=n-t,a=i*2;return Oi(t)?go(t,e(0,t.length-1),n):Qa(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},yo=function(e){return e.replace(ki,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Ai);return fo(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},bo=function(e,t,n,r,i){var a=t-e,o=r-n;return Qa(i,function(t){return n+((t-e)/a*o||0)})},xo=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=yi(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Oi(t)&&!Oi(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Sa(Oi(t)?[]:{},t));if(!u){for(c in n)ts.call(s,t,c,`get`,n[c]);a=function(e){return Ss(e,s)||(o?t.p:t)}}}return Qa(r,a)},So=function(e,t,n){var r=e.labels,i=di,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Co=function(e,t,n){var r=e.vars,i=r[t],a=ui,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&ea.length&&ha(),o&&(ui=o),l=s?i.apply(c,s):i.call(c),ui=a,l},wo=function(e){return ka(e),e.scrollTrigger&&e.scrollTrigger.kill(!!li),e.progress()<1&&Co(e,`onInterrupt`),e},To,Eo=[],Do=function(e){if(e){if(e=!e.name&&e.default||e,Ti()||e.headless){var t=e.name,n=bi(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Yi,render:Ss,add:ts,kill:ws,modifier:Cs,rawVars:0},a={targetTest:0,get:0,getSetter:vs,aliases:{},register:0};if(zo(),e!==r){if(ra[t])return;ba(r,ba(wa(e,i),a)),Sa(r.prototype,Sa(i,wa(e,a))),ra[r.prop=t]=r,e.targetTest&&(aa.push(r),$i[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Ji(t,r),e.register&&e.register(Vs,r,Ds)}else Eo.push(e)}},Oo=255,ko={aqua:[0,Oo,Oo],lime:[0,Oo,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Oo],navy:[0,0,128],white:[Oo,Oo,Oo],olive:[128,128,0],yellow:[Oo,Oo,0],orange:[Oo,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Oo,0,0],pink:[Oo,192,203],cyan:[0,Oo,Oo],transparent:[Oo,Oo,Oo,0]},Ao=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Oo+.5|0},jo=function(e,t,n){var r=e?xi(e)?[e>>16,e>>8&Oo,e&Oo]:0:ko.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),ko[e])r=ko[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Oo,r&Oo,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Oo,e&Oo]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(ji),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Ao(s+1/3,i,a),r[1]=Ao(s,i,a),r[2]=Ao(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Mi),n&&r.length<4&&(r[3]=1),r}else r=e.match(ji)||ko.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Oo,a=r[1]/Oo,o=r[2]/Oo,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Mo=function(e){var t=[],n=[],r=-1;return e.split(Po).forEach(function(e){var i=e.match(Ni)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},No=function(e,t,n){var r=``,i=(e+r).match(Po),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=jo(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Mo(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Po,`1`).split(Ni),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Po),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Po=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in ko)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Fo=/hsl[a]?\(/,Io=function(e){var t=e.join(` `),n;if(Po.lastIndex=0,Po.test(t))return n=Fo.test(t),e[1]=No(e[1],n),e[0]=No(e[0],n,Mo(e[1])),!0},Lo,Ro=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Wi&&(!Bi&&Ti()&&(zi=Bi=window,Vi=zi.document||{},Hi.gsap=Vs,(zi.gsapVersions||(zi.gsapVersions=[])).push(Vs.version),Gi(Ui||zi.GreenSockGlobals||!zi.gsap&&zi||{}),Eo.forEach(Do)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Lo=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Lo=0,l=Yi},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),zo(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),zo=function(){return!Lo&&Ro.wake()},Bo={},Vo=/^[\d.\-M][\d.\-,\s]/,Ho=/["']/g,V=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Ho,``).trim():+c,r=s.substr(o+1).trim();return t},Uo=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Wo=function(e){var t=(e+``).split(`(`),n=Bo[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[V(t[1])]:Uo(e).split(`,`).map(va)):Bo._CE&&Vo.test(e)?Bo._CE(``,e):n},Go=function(e){return function(t){return 1-e(1-t)}},Ko=function(e,t){return e&&(bi(e)?e:Bo[e]||Wo(e))||t},qo=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return ua(e,function(e){for(var t in Bo[e]=Hi[e]=i,Bo[a=e.toLowerCase()]=n,i)Bo[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Bo[e+`.`+t]=i[t]}),i},Jo=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Yo=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/pi*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*vi((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Jo(s);return a=pi/a,c.config=function(n,r){return e(t,n,r)},c},Xo=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Jo(r);return i.config=function(n){return e(t,n)},i};ua(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;qo(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Bo.Linear.easeNone=Bo.none=Bo.Linear.easeIn,qo(`Elastic`,Yo(`in`),Yo(`out`),Yo()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};qo(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),qo(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),qo(`Circ`,function(e){return-(gi(1-e*e)-1)}),qo(`Sine`,function(e){return e===1?1:-_i(e*mi)+1}),qo(`Back`,Xo(`in`),Xo(`out`),Xo()),Bo.SteppedEase=Bo.steps=Hi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-fi;return function(e){return((r*$a(0,a,e)|0)+i)*n}}},si.ease=Bo[`quad.out`],ua(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return oa+=e+`,`+e+`Params,`});var Zo=function(e,t){this.id=hi++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:la,this.set=t?t.getSetter:vs},Qo=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,qa(this,+e.duration,1,1),this.data=e.data,ui&&(this._ctx=ui,ui.data.push(this)),Lo||Ro.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,qa(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(zo(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Ra(this,e),!n._dp||n.parent||za(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Ba(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===fi||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),_a(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Pa(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Pa(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Fa(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-fi?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Ia(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-fi?0:this._rts,this.totalTime($a(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),La(this),ja(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(zo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==fi&&(this._tTime-=fi)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=fa(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Ba(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(wi(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ia(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Qi);var t=li;return li=e,ga(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),li=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Ja(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Ja(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Xa(this,e),wi(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,wi(t)),this._dur||(this._zTime=-fi),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-fi:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-fi,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-fi)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=bi(e)?e:ya,a=function(){var e=t.then;t.then=null,n&&n(),bi(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){wo(this)},e}();ba(Qo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-fi,_prom:0,_ps:!1,_rts:1});var $o=function(e){ai(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=wi(t.sortChildren),Ri&&Ba(t.parent||Ri,ii(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Va(ii(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Za(0,arguments,this),this},n.from=function(e,t,n){return Za(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Za(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Ta(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new ps(e,t,Xa(this,n),1),this},n.call=function(e,t,n){return Ba(this,ps.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new ps(e,n,Xa(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Ta(n).immediateRender=wi(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Ta(r).immediateRender=wi(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:fa(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Ri&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=fa(o%f),o===i?(d=this._repeat,c=a):(_=fa(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Fa(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:fa(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Co(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Ka(this,fa(r),fa(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Co(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-fi);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||li&&ga(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-fi:fi);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-fi)._zTime=c>=r?1:-1,this._ts))return this._start=g,La(this),this.render(e,t,n);this._onUpdate&&!t&&Co(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&ka(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(Co(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(xi(t)||(t=Xa(this,t,e)),!(e instanceof Qo)){if(Oi(e))return e.forEach(function(e){return n.add(e,t)}),this;if(yi(e))return this.addLabel(e,t);if(bi(e))e=ps.delayedCall(0,e);else return this}return this===e?this:Ba(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-di);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof ps?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return yi(e)?this.removeLabel(e):bi(e)?this.killTweensOf(e):(e.parent===this&&Oa(this,e),e===this._recent&&(this._recent=this._last),Aa(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=fa(Ro.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Xa(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=ps.delayedCall(0,t||Yi,n);return r.data=`isPause`,this._hasPause=1,Ba(this,r,Xa(this,e))},n.removePause=function(e){var t=this._first;for(e=Xa(this,e);t;)t._start===e&&t.data===`isPause`&&ka(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)is!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=ao(e),i=this._first,a=xi(t),o;i;)i instanceof ps?ma(i._targets,r)&&(a?(!is||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Xa(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=ps.to(n,ba({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||fi,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&qa(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,ba({startAt:{time:Xa(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),So(this,Xa(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),So(this,Xa(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+fi)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=fa(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Aa(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Aa(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=di,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Ba(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=fa(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;qa(n,n===Ri&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Ri._ts&&(_a(Ri,Ia(e,Ri)),na=Ro.frame),Ro.frame>=B){B+=oi.autoSleep||120;var t=Ri._first;if((!t||!t._ts)&&oi.autoSleep&&Ro._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Ro.sleep()}}},t}(Qo);ba($o.prototype,{_lock:0,_hasPause:0,_forcing:0});var es=function(e,t,n,r,i,a,o){var s=new Ds(this._pt,e,t,0,1,xs,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=yo(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Pi)||[];u=Pi.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?pa(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Pi.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Fi.test(r)||g)&&(s.e=0),this._pt=s,s},ts=function(e,t,n,r,i,a,o,s,c,l){bi(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?bi(u)?c?e[t.indexOf(`set`)||!bi(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=bi(u)?c?gs:hs:ms,p;if(yi(r)&&(~r.indexOf(`random(`)&&(r=yo(r)),r.charAt(1)===`=`&&(p=pa(d,r)+(eo(d)||0),(p||p===0)&&(r=p))),!l||d!==r||as)return!isNaN(d*r)&&r!==``?(p=new Ds(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?bs:ys,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Ki(t,r),es.call(this,e,t,d,r,f,s||oi.stringFilter,c))},ns=function(e,t,n,r,i){if(bi(e)&&(e=us(e,i,t,n,r)),!Ci(e)||e.style&&e.nodeType||Oi(e)||Di(e))return yi(e)?us(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=us(e[o],i,t,n,r);return a},rs=function(e,t,n,r,i,a){var o,s,c,l;if(ra[e]&&(o=new ra[e]).init(i,o.rawVars?t[e]:ns(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Ds(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==To))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},is,as,os=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!ci,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,ee,te,M;if(b&&(!f||!a)&&(a=`none`),t._ease=Ko(a,si.ease),t._rEase=x&&(Ko(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?ca(g[0]).harness:0,te=k&&i[k.prop],S=wa(i,$i),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Zi:Xi),h._lazy=0),o){if(ka(t._startAt=ps.set(g,ba({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&wi(c),startAt:null,delay:0,onUpdate:l&&function(){return Co(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(li||!s&&!p)&&t._startAt.revert(Zi),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=ba({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&wi(c),immediateRender:s,stagger:0,parent:_},S),te&&(w[k.prop]=te),ka(t._startAt=ps.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(li?t._startAt.revert(Zi):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,fi,fi);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&wi(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||sa(g)[C]._gsap,t._ptLookup[C]=j={},ta[O.id]&&ea.length&&ha(),ee=v===g?C:v.indexOf(E),k&&(A=new k).init(E,te||S,t,ee,v)!==!1&&(t._pt=T=new Ds(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||te)for(w in S)ra[w]&&(A=rs(w,S,t,ee,E,v))?A.priority&&(D=1):j[w]=T=ts.call(t,E,w,`get`,S[w],ee,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(is=t,Ri.killTweensOf(E,j,t.globalTime(n)),M=!t.parent,is=0),t._pt&&c&&(ta[O.id]=1)}D&&Es(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!M,f&&n<=0&&b.render(di,!0,!0)},ss=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return as=1,e.vars[t]=`+=0`,os(e,o),as=0,s?qi(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=da(n)+eo(u.e)),u.b&&(u.b=l.s+eo(u.b))},cs=function(e,t){var n=e[0]?ca(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Sa({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},ls=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Oi(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},us=function(e,t,n,r,i){return bi(e)?e.call(t,n,r,i):yi(e)&&~e.indexOf(`random(`)?yo(e):e},ds=oa+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,fs={};ua(ds+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return fs[e]=1});var ps=function(e){ai(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Ta(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Ri,g=(Oi(t)||Di(t)?xi(t[0]):`length`in n)?[t]:ao(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?sa(g):qi(`GSAP target `+t+` not found. https://gsap.com`,!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Ei(s)||Ei(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new $o({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=ii(a),_._start=0,u||Ei(s)||Ei(c)){if(b=g.length,C=u&&co(u),Ci(u))for(x in u)~ds.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=wa(n,fs),y.stagger=0,T&&(y.easeReverse=T),w&&Sa(y,w),S=g[v],y.duration=+us(s,ii(a),v,S,g),y.delay=(+us(c,ii(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=Bo.none;_.duration()?s=c=0:a.timeline=0}else if(f){Ta(ba(_.vars.defaults,{ease:`none`})),_._ease=Ko(f.ease||n.ease||`none`);var E=0,D,O,k;if(Oi(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||ls(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!ci&&(is=ii(a),Ri.killTweensOf(g),is=0),Ba(h,ii(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===fa(h._time)&&wi(l)&&Na(ii(a))&&h.data!==`nested`)&&(a._tTime=-fi,a.render(Math.max(0,-c)||0)),m&&Va(ii(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-fi&&!o?i:e<fi?0:e,c,l,u,d,f,p,m,h;if(!a)Ga(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=fa(s%d),s===i?(u=this._repeat,c=a):(f=fa(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Fa(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(fa(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Ha(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Co(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Ma(this,e,t,n),Co(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Co(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Ma(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&ka(this,1),!t&&(!o||r)&&(s||r||p)&&(Co(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Lo||Ro.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||os(this,a),o=this._ease(a/this._dur),ss(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Ra(this,0),this.parent||Da(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?wo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!li),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,is&&is.vars.overwrite!==!0)._first||wo(this),this.parent&&n!==this.timeline.totalDuration()&&qa(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?ao(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Ea(r,i))return t===`all`&&(this._pt=0),wo(this);for(s=this._op=this._op||[],t!==`all`&&(yi(t)&&(d={},ua(t,function(e){return d[e]=1}),t=d),t=cs(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Oa(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&wo(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Za(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Za(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Ri.killTweensOf(e,t,n)},t}(Qo);ba(ps.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ua(`staggerTo,staggerFrom,staggerFromTo`,function(e){ps[e]=function(){var t=new $o,n=no.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var ms=function(e,t,n){return e[t]=n},hs=function(e,t,n){return e[t](n)},gs=function(e,t,n,r){return e[t](r.fp,n)},_s=function(e,t,n){return e.setAttribute(t,n)},vs=function(e,t){return bi(e[t])?hs:Si(e[t])&&e.setAttribute?_s:ms},ys=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},bs=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},xs=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Ss=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Cs=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ws=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Oa(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Ts=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Es=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Ds=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||ys,this.d=o||this,this.set=s||ms,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Ts,this.m=e,this.mt=n,this.tween=t},e}();ua(oa+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return $i[e]=1}),Hi.TweenMax=Hi.TweenLite=ps,Hi.TimelineLite=Hi.TimelineMax=$o,Ri=new $o({sortChildren:!1,defaults:si,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),oi.stringFilter=Io;var Os=[],ks={},As=[],js=0,Ms=0,Ns=function(e){return(ks[e]||As).map(function(e){return e()})},Ps=function(){var e=Date.now(),t=[];e-js>2&&(Ns(`matchMediaInit`),Os.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=zi.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Ns(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),js=e,Ns(`matchMedia`))},Fs=function(){function e(e,t){this.selector=t&&oo(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ms++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){bi(e)&&(n=t,t=e,e=bi);var r=this,i=function(){var e=ui,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=oo(n)),ui=r,a=t.apply(r,arguments),bi(a)&&r._r.push(a),ui=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===bi?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=ui;ui=null,e(this),ui=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof ps&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof $o?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof ps)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=Os.length;r--;)Os[r].id===this.id&&Os.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),Is=function(){function e(e){this.contexts=[],this.scope=e,ui&&ui.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Ci(e)||(e={matches:e});var r=new Fs(0,n||this.scope),i=r.conditions={},a,o,s;for(o in ui&&!r.selector&&(r.selector=ui.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=zi.matchMedia(e[o]),a&&(Os.indexOf(r)<0&&Os.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Ps):a.addEventListener(`change`,Ps)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Ls={registerPlugin:function(){[...arguments].forEach(function(e){return Do(e)})},timeline:function(e){return new $o(e)},getTweensOf:function(e,t){return Ri.getTweensOf(e,t)},getProperty:function(e,t,n,r){yi(e)&&(e=ao(e)[0]);var i=ca(e||{}).get,a=n?ya:va;return n===`native`&&(n=``),e&&(t?a((ra[t]&&ra[t].get||i)(e,t,n,r)):function(t,n,r){return a((ra[t]&&ra[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=ao(e),e.length>1){var r=e.map(function(e){return Vs.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=ra[t],o=ca(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;To._pt=0,r.init(e,n?t+n:t,To,0,[e]),r.render(1,r),To._pt&&Ss(1,To)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Vs.to(e,ba((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Ri.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ko(e.ease,si.ease)),Ca(si,e||{})},config:function(e){return Ca(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!ra[e]&&!Hi[e]&&qi(t+` effect requires `+e+` plugin.`)}),ia[t]=function(e,t,r){return n(ao(e),ba(t||{},i),r)},a&&($o.prototype[t]=function(e,n,r){return this.add(ia[t](e,Ci(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Bo[e]=Ko(t)},parseEase:function(e,t){return arguments.length?Ko(e,t):Bo},getById:function(e){return Ri.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new $o(e),r,i;for(n.smoothChildTiming=wi(e.smoothChildTiming),Ri.remove(n),n._dp=0,n._time=n._tTime=Ri._time,r=Ri._first;r;)i=r._next,(t||!(!r._dur&&r instanceof ps&&r.vars.onComplete===r._targets[0]))&&Ba(n,r,r._start-r._delay),r=i;return Ba(Ri,n,0),n},context:function(e,t){return e?new Fs(e,t):ui},matchMedia:function(e){return new Is(e)},matchMediaRefresh:function(){return Os.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Ps()},addEventListener:function(e,t){var n=ks[e]||(ks[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ks[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:_o,wrapYoyo:vo,distribute:co,random:fo,snap:uo,normalize:ho,getUnit:eo,clamp:to,splitColor:jo,toArray:ao,selector:oo,mapRange:bo,pipe:po,unitize:mo,interpolate:xo,shuffle:so},install:Gi,effects:ia,ticker:Ro,updateRoot:$o.updateRoot,plugins:ra,globalTimeline:Ri,core:{PropTween:Ds,globals:Ji,Tween:ps,Timeline:$o,Animation:Qo,getCache:ca,_removeLinkedListItem:Oa,reverting:function(){return li},context:function(e){return e&&ui&&(ui.data.push(e),e._ctx=ui),ui},suppressOverwrites:function(e){return ci=e}}};ua(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Ls[e]=ps[e]}),Ro.add($o.updateRoot),To=Ls.to({},{duration:0});var Rs=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},zs=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Rs(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Bs=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(yi(n)&&(r={},ua(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}zs(e,n)}}}},Vs=Ls.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)li?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Bs(`roundProps`,lo),Bs(`modifiers`),Bs(`snap`,uo))||Ls;ps.version=$o.version=Vs.version=`3.15.0`,Wi=1,Ti()&&zo(),Bo.Power0,Bo.Power1,Bo.Power2,Bo.Power3,Bo.Power4,Bo.Linear,Bo.Quad,Bo.Cubic,Bo.Quart,Bo.Quint,Bo.Strong,Bo.Elastic,Bo.Back,Bo.SteppedEase,Bo.Bounce,Bo.Sine,Bo.Expo,Bo.Circ;var Hs,Us,Ws,Gs,Ks,qs,Js,Ys=function(){return typeof window<`u`},Xs={},Zs=180/Math.PI,Qs=Math.PI/180,$s=Math.atan2,ec=1e8,tc=/([A-Z])/g,nc=/(left|right|width|margin|padding|x)/i,rc=/[\s,\(]\S/,ic={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},ac=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},oc=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},sc=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},cc=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},lc=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},uc=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},dc=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},fc=function(e,t,n){return e.style[t]=n},pc=function(e,t,n){return e.style.setProperty(t,n)},mc=function(e,t,n){return e._gsap[t]=n},hc=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},gc=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},_c=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},vc=`transform`,yc=vc+`Origin`,bc=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Xs&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=ic[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=zc(i,e)}):this.tfm[t]=o.x?o[t]:zc(i,t),t===yc&&(this.tfm.zOrigin=o.zOrigin);else return ic.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(vc)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(yc,n,``)),t=vc}(a||n)&&this.props.push(t,n,a[t])},xc=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Sc=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(tc,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Js(),(!i||!i.isStart)&&!n[vc]&&(xc(n),r.zOrigin&&n[yc]&&(n[yc]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Cc=function(e,t){var n={target:e,props:[],revert:Sc,save:bc};return e._gsap||Vs.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},wc,Tc=function(e,t){var n=Us.createElementNS?Us.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Us.createElement(e);return n&&n.style?n:Us.createElement(e)},Ec=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(tc,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Oc(n)||n,1)||``},Dc=`O,Moz,ms,Ms,Webkit`.split(`,`),Oc=function(e,t,n){var r=(t||Ks).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Dc[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Dc[i]:``)+e},kc=function(){Ys()&&window.document&&(Hs=window,Us=Hs.document,Ws=Us.documentElement,Ks=Tc(`div`)||{style:{}},Tc(`div`),vc=Oc(vc),yc=vc+`Origin`,Ks.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,wc=!!Oc(`perspective`),Js=Vs.core.reverting,Gs=1)},Ac=function(e){var t=e.ownerSVGElement,n=Tc(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Ws.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Ws.removeChild(n),i},jc=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Mc=function(e){var t,n;try{t=e.getBBox()}catch{t=Ac(e),n=1}return t&&(t.width||t.height)||n||(t=Ac(e)),t&&!t.width&&!t.x&&!t.y?{x:+jc(e,[`x`,`cx`,`x1`])||0,y:+jc(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Nc=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Mc(e))},Pc=function(e,t){if(t){var n=e.style,r;t in Xs&&t!==yc&&(t=vc),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(tc,`-$1`).toLowerCase())):n.removeAttribute(t)}},Fc=function(e,t,n,r,i,a){var o=new Ds(e._pt,t,n,0,1,a?dc:uc);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Ic={deg:1,rad:1,turn:1},Lc={grid:1,flex:1},Rc=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Ks.style,c=nc.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Ic[i]||Ic[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Nc(t),(p||o===`%`)&&(Xs[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],da(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Us||!h.appendChild)&&(h=Us.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Ro.time&&!g.uncache)return da(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Pc(t,n)}else(p||o===`%`)&&!Lc[Ec(h,`display`)]&&(s.position=Ec(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Ks),m=Ks[u],h.removeChild(Ks),s.position=`absolute`;return c&&p&&(g=ca(h),g.time=Ro.time,g.width=h[u]),da(f?m*a/d:m&&a?d/m*a:0)},zc=function(e,t,n,r){var i;return Gs||kc(),t in ic&&t!==`transform`&&(t=ic[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Xs[t]&&t!==`transform`?(i=Zc(e,r),i=t===`transformOrigin`?i.svg?i.origin:Qc(Ec(e,yc))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Wc[t]&&Wc[t](e,t,n)||Ec(e,t)||la(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Rc(e,t,i,n)+n:i},Bc=function(e,t,n,r){if(!n||n===`none`){var i=Oc(t,e,1),a=i&&Ec(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Ec(e,`borderTopColor`))}var o=new Ds(this._pt,e.style,t,0,1,xs),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Ec(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Ec(e,t)||r,m?e.style[t]=m:Pc(e,t)),l=[n,r],Io(l),n=l[0],r=l[1],d=n.match(Ni)||[],b=r.match(Ni)||[],b.length){for(;u=Ni.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=pa(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Ni.lastIndex-v.length,v||(v=v||oi.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Rc(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?dc:uc;return Fi.test(r)&&(o.e=0),this._pt=o,o},Vc={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Hc=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Vc[n]||n,t[1]=Vc[r]||r,t.join(` `)},Uc=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Xs[o]&&(s=1,o=o===`transformOrigin`?yc:vc),Pc(n,o);s&&(Pc(n,vc),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Zc(n,1),a.uncache=1,xc(r)))}},Wc={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Ds(e._pt,t,n,0,0,Uc);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Gc=[1,0,0,1,0,0],Kc={},qc=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Jc=function(e){var t=Ec(e,vc);return qc(t)?Gc:t.substr(7).match(Mi).map(da)},Yc=function(e,t){var n=e._gsap||ca(e),r=e.style,i=Jc(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Gc:i):(i===Gc&&!e.offsetParent&&e!==Ws&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ws.appendChild(e)),i=Jc(e),s?r.display=s:Pc(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ws.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},Xc=function(e,t,n,r,i,a){var o=e._gsap,s=i||Yc(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Gc&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Mc(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[yc]=`0px 0px`,a&&(Fc(a,o,`xOrigin`,c,y),Fc(a,o,`yOrigin`,l,b),Fc(a,o,`xOffset`,u,o.xOffset),Fc(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Zc=function(e,t){var n=e._gsap||new Zo(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Ec(e,yc)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,ee,te,M,ne,re,ie,ae,oe,se;return n.svg=!!(e.getCTM&&Nc(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[vc]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[vc]===`none`?``:s[vc])),r.scale=r.rotate=r.translate=`none`),S=Yc(e,n.svg),n.svg&&(n.uncache?(te=e.getBBox(),c=n.xOrigin-te.x+`px `+(n.yOrigin-te.y)+`px`,ee=``):ee=!t&&e.getAttribute(`data-svg-origin`),Xc(e,ee||c,!!ee||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Gc&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?$s(D,E)*Zs:0,_=O||k?$s(O,k)*Zs+m:0,_&&(p*=Math.abs(Math.cos(_*Qs))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(se=S[6],ae=S[7],ne=S[8],re=S[9],ie=S[10],oe=S[11],l=S[12],u=S[13],d=S[14],C=$s(se,ie),h=C*Zs,C&&(w=Math.cos(-C),T=Math.sin(-C),ee=A*w+ne*T,te=j*w+re*T,M=se*w+ie*T,ne=A*-T+ne*w,re=j*-T+re*w,ie=se*-T+ie*w,oe=ae*-T+oe*w,A=ee,j=te,se=M),C=$s(-O,ie),g=C*Zs,C&&(w=Math.cos(-C),T=Math.sin(-C),ee=E*w-ne*T,te=D*w-re*T,M=O*w-ie*T,oe=k*T+oe*w,E=ee,D=te,O=M),C=$s(D,E),m=C*Zs,C&&(w=Math.cos(C),T=Math.sin(C),ee=E*w+D*T,te=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=ee,A=te),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=da(Math.sqrt(E*E+D*D+O*O)),p=da(Math.sqrt(j*j+se*se)),C=$s(A,j),_=Math.abs(C)>2e-4?C*Zs:0,y=oe?1/(oe<0?-oe:oe):0),n.svg&&(ee=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!qc(Ec(e,vc)),ee&&e.setAttribute(`transform`,ee))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=da(f),n.scaleY=da(p),n.rotation=da(m)+o,n.rotationX=da(h)+o,n.rotationY=da(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[yc]=Qc(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?al:wc?il:el,n.uncache=0,n},Qc=function(e){return(e=e.split(` `))[0]+` `+e[1]},$c=function(e,t,n){var r=eo(t);return da(parseFloat(t)+parseFloat(Rc(e,`x`,n+`px`,r)))+r},el=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,il(e,t)},tl=`0deg`,nl=`0px`,rl=`) `,il=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==tl||l!==tl)){var x=parseFloat(l)*Qs,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Qs,w=Math.cos(x),a=$c(_,a,S*w*-v),o=$c(_,o,-Math.sin(x)*-v),s=$c(_,s,C*w*-v+v)}h!==nl&&(y+=`perspective(`+h+rl),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==nl||o!==nl||s!==nl)&&(y+=s!==nl||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+rl),c!==tl&&(y+=`rotate(`+c+rl),l!==tl&&(y+=`rotateY(`+l+rl),u!==tl&&(y+=`rotateX(`+u+rl),(d!==tl||f!==tl)&&(y+=`skew(`+d+`, `+f+rl),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+rl),_.style[vc]=y||`translate(0, 0)`},al=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Qs,c*=Qs,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Qs,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=da(b),x=da(x),S=da(S),C=da(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Rc(f,`x`,a,`px`),y=Rc(f,`y`,o,`px`)),(p||m||h||g)&&(v=da(v+p-(p*b+m*S)+h),y=da(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=da(v+r/100*w.width),y=da(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[vc]=w)},ol=function(e,t,n,r,i){var a=360,o=yi(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Zs:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*ec)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*ec)%a-~~(s/a)*a)),e._pt=u=new Ds(e._pt,t,n,r,s,oc),u.e=c,u.u=`deg`,e._props.push(n),u},sl=function(e,t){for(var n in t)e[n]=t[n];return e},cl=function(e,t,n){var r=sl({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[vc]=t,o=Zc(n,1),Pc(n,vc),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[vc],a[vc]=t,o=Zc(n,1),a[vc]=c),Xs)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=eo(c),p=eo(l),u=f===p?parseFloat(c):Rc(n,s,c,p),d=parseFloat(l),e._pt=new Ds(e._pt,o,s,u,d-u,ac),e._pt.u=p||0,e._props.push(s));sl(o,r)};ua(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Wc[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return zc(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var ll={name:`css`,register:kc,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Gs||kc(),this.styles=this.styles||Cc(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(ra[m]&&rs(m,t,n,r,e,i)))){if(f=typeof l,p=Wc[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=yo(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Po.lastIndex=0,Po.test(c)||(h=eo(c),g=eo(l),g?h!==g&&(c=Rc(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],yi(c)&&~c.indexOf(`random(`)&&(c=yo(c)),eo(c+``)||c===`auto`||(c+=oi.units[m]||eo(zc(e,m))||``),(c+``).charAt(1)===`=`&&(c=zc(e,m))):c=zc(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in ic&&(m===`autoAlpha`&&(d===1&&zc(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Fc(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=ic[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Xs,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Ec(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Ec(e,`perspective`),T?e.style.perspective=T:Pc(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Zc(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Ds(this._pt,o,vc,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Ds(this._pt,b,`scaleY`,b.scaleY,(_?pa(b.scaleY,_+u):u)-b.scaleY||0,ac),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(yc,0,o[yc]),l=Hc(l),b.svg?Xc(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Fc(this,b,`zOrigin`,b.zOrigin,g),Fc(this,o,m,Qc(c),Qc(l)));continue}else if(m===`svgOrigin`){Xc(e,l,1,x,0,this);continue}else if(m in Kc){ol(this,b,m,d,_?pa(d,_+l):l);continue}else if(m===`smoothOrigin`){Fc(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){cl(this,l,e);continue}}else m in o||(m=Oc(m)||m);if(v||(u||u===0)&&(d||d===0)&&!rc.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=eo(l)||(m in oi.units?oi.units[m]:h),h!==g&&(d=Rc(e,m,c,g)),this._pt=new Ds(this._pt,v?b:o,m,d,(_?pa(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?lc:ac),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=cc):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=sc);else if(m in o)Bc.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Ki(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Es(this)},render:function(e,t){if(t.tween._time||!Js())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:zc,aliases:ic,getSetter:function(e,t,n){var r=ic[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Xs&&t!==yc&&(e._gsap.x||zc(e,`x`))?n&&qs===n?t===`scale`?hc:mc:(qs=n||{})&&(t===`scale`?gc:_c):e.style&&!Si(e.style[t])?fc:~t.indexOf(`-`)?pc:vs(e,t)},core:{_removeProperty:Pc,_getMatrix:Yc}};Vs.utils.checkPrefix=Oc,Vs.core.getStyleSaver=Cc,(function(e,t,n,r){var i=ua(e+`,`+t+`,`+n,function(e){Xs[e]=1});ua(t,function(e){oi.units[e]=`deg`,Kc[e]=1}),ic[i[13]]=e+`,`+t,ua(r,function(e){var t=e.split(`:`);ic[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),ua(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){oi.units[e]=`px`}),Vs.registerPlugin(ll);var H=Vs.registerPlugin(ll)||Vs;H.core.Tween;var ul=({activeItem:e})=>(0,z.jsxs)(`div`,{className:`dash-sidebar`,children:[(0,z.jsxs)(`div`,{className:`dash-brand-block`,children:[(0,z.jsxs)(`div`,{className:`dash-logo-box`,children:[(0,z.jsx)(or,{size:16}),(0,z.jsx)(`span`,{className:`dash-logo-text`,children:`Your Logo`})]}),(0,z.jsxs)(`div`,{className:`dash-company-info`,children:[(0,z.jsx)(`span`,{className:`dash-company-name`,children:`Your Company Name`}),(0,z.jsx)(`span`,{className:`dash-company-sub`,children:`Business Workspace`})]})]}),(0,z.jsxs)(`div`,{className:`dash-nav`,children:[(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`overview`?`active`:``}`,children:[(0,z.jsx)(Sr,{size:15}),` Overview`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`business`?`active`:``}`,children:[(0,z.jsx)(ir,{size:15}),` Business`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`connections`?`active`:``}`,children:[(0,z.jsx)(Jr,{size:15}),` Connections`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`crm`?`active`:``}`,children:[(0,z.jsx)(Wr,{size:15}),` CRM`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`enquiries`?`active`:``}`,children:[(0,z.jsx)(Ar,{size:15}),` Enquiries`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`quotations`?`active`:``}`,children:[(0,z.jsx)(br,{size:15}),` Quotations`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`orders`?`active`:``}`,children:[(0,z.jsx)(Br,{size:15}),` Orders`]}),(0,z.jsxs)(`div`,{className:`dash-nav-item ${e===`automation`?`active`:``}`,children:[(0,z.jsx)(Xr,{size:15}),` Automation`]})]})]}),dl=[{id:`business`,label:`Business Management`,icon:ir,component:()=>{let e=[{label:`Jan`,value:62,color:`#3F3F46`},{label:`Feb`,value:75,color:`#3F3F46`},{label:`Mar`,value:58,color:`#3F3F46`},{label:`Apr`,value:84,color:`#3F3F46`},{label:`May`,value:91,color:`#00C2FF`},{label:`Jun`,value:79,color:`#3F3F46`},{label:`Jul`,value:95,color:`#00C2FF`},{label:`Aug`,value:88,color:`#3F3F46`}],t=[{icon:Wr,label:`CRM`,color:`#00C2FF`,stat:`348 contacts`},{icon:Kr,label:`Sales`,color:`#22C55E`,stat:`$428.5k`},{icon:br,label:`Quotations`,color:`#FACC15`,stat:`14 pending`},{icon:Mr,label:`Inventory`,color:`#A78BFA`,stat:`1,240 SKUs`},{icon:vr,label:`Finance`,color:`#F97316`,stat:`$2.1M ledger`},{icon:mr,label:`Operations`,color:`#34D399`,stat:`18 active ops`}];return(0,z.jsxs)(`div`,{className:`dash-main`,children:[(0,z.jsxs)(`div`,{className:`dash-header`,children:[(0,z.jsxs)(`div`,{className:`dash-greeting`,children:[(0,z.jsx)(`h3`,{children:`Business Management`}),(0,z.jsx)(`p`,{style:{fontSize:`13px`},children:`Revenue, operations & performance at a glance.`})]}),(0,z.jsxs)(`div`,{className:`dash-header-actions`,children:[(0,z.jsxs)(`div`,{className:`dash-search`,children:[(0,z.jsx)(Pr,{size:14}),(0,z.jsx)(`span`,{children:`Search modules...`})]}),(0,z.jsx)(nr,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(Ir,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(`div`,{className:`dash-avatar`})]})]}),(0,z.jsxs)(`div`,{className:`dash-content`,children:[(0,z.jsxs)(`div`,{className:`dash-metrics`,children:[(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Monthly Revenue`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`$184.2k`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Deals Won`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`67`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Pipeline`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`$612k`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Active Customers`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`1,284`})]})]}),(0,z.jsxs)(`div`,{className:`dash-timeline`,style:{paddingBottom:`10px`},children:[(0,z.jsxs)(`div`,{className:`dash-panel-title`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,z.jsx)(`span`,{children:`Revenue Overview`}),(0,z.jsx)(`span`,{style:{fontSize:`11px`,color:`#22C55E`,fontWeight:600},children:`↑ 24.8% vs last period`})]}),(0,z.jsx)(`div`,{style:{display:`flex`,alignItems:`flex-end`,gap:`8px`,height:`80px`,padding:`0 4px 0 0`,marginTop:`10px`},children:e.map((e,t)=>(0,z.jsxs)(`div`,{style:{flex:1,display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`4px`,height:`100%`,justifyContent:`flex-end`},children:[(0,z.jsx)(`div`,{style:{width:`100%`,height:`${e.value}%`,background:e.color===`#00C2FF`?`linear-gradient(180deg, #00C2FF 0%, rgba(0,194,255,0.5) 100%)`:`rgba(63,63,70,0.8)`,borderRadius:`4px 4px 2px 2px`,transition:`height 0.4s ease`,boxShadow:e.color===`#00C2FF`?`0 0 10px rgba(0,194,255,0.4)`:`none`}}),(0,z.jsx)(`span`,{style:{fontSize:`9px`,color:`rgba(255,255,255,0.4)`,lineHeight:1},children:e.label})]},t))}),(0,z.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:`7px`,marginTop:`12px`},children:t.map((e,t)=>{let n=e.icon;return(0,z.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.03)`,border:`1px solid rgba(255,255,255,0.07)`,borderRadius:`8px`,padding:`8px 10px`,display:`flex`,alignItems:`center`,gap:`8px`,cursor:`pointer`,transition:`border-color 0.2s`},children:[(0,z.jsx)(`div`,{style:{width:`28px`,height:`28px`,borderRadius:`7px`,background:`${e.color}18`,border:`1px solid ${e.color}40`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0},children:(0,z.jsx)(n,{size:13,color:e.color})}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`div`,{style:{fontSize:`11px`,fontWeight:600,color:`#fff`,lineHeight:1.2},children:e.label}),(0,z.jsx)(`div`,{style:{fontSize:`10px`,color:`rgba(255,255,255,0.4)`,marginTop:`2px`},children:e.stat})]})]},t)})})]})]})]})},activeNav:`business`},{id:`connections`,label:`Connections & Network`,icon:Jr,component:()=>(0,z.jsxs)(`div`,{className:`dash-main`,children:[(0,z.jsxs)(`div`,{className:`dash-header`,children:[(0,z.jsxs)(`div`,{className:`dash-greeting`,children:[(0,z.jsx)(`h3`,{children:`Network & Connections`}),(0,z.jsx)(`p`,{style:{fontSize:`13px`},children:`Verified suppliers, manufacturers & buyers.`})]}),(0,z.jsxs)(`div`,{className:`dash-header-actions`,children:[(0,z.jsxs)(`div`,{className:`dash-search`,children:[(0,z.jsx)(Pr,{size:14}),(0,z.jsx)(`span`,{children:`Filter network...`})]}),(0,z.jsx)(nr,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(Ir,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(`div`,{className:`dash-avatar`})]})]}),(0,z.jsxs)(`div`,{className:`dash-content`,children:[(0,z.jsxs)(`div`,{className:`dash-metrics`,children:[(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Verified Partners`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`284`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Direct Suppliers`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`142`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Active Inquiries`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`19`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Network Reliability`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`99.4%`})]})]}),(0,z.jsxs)(`div`,{className:`dash-timeline`,children:[(0,z.jsx)(`div`,{className:`dash-panel-title`,children:`Verified Industry Partners`}),(0,z.jsxs)(`div`,{className:`connections-grid`,children:[(0,z.jsxs)(`div`,{className:`connection-card`,children:[(0,z.jsx)(`div`,{className:`conn-avatar`,style:{background:`#3b82f6`},children:`TL`}),(0,z.jsxs)(`div`,{className:`conn-info`,children:[(0,z.jsxs)(`div`,{className:`conn-name-row`,children:[(0,z.jsx)(`span`,{className:`conn-name`,children:`TechLogix Precision Mfg`}),(0,z.jsx)(`span`,{className:`conn-badge verified`,children:`Verified`})]}),(0,z.jsx)(`p`,{className:`conn-desc`,children:`CNC Milling, Tooling & Die-casting · Berlin`}),(0,z.jsxs)(`div`,{className:`conn-meta`,children:[(0,z.jsx)(`span`,{className:`conn-rating`,children:`★ 4.9`}),(0,z.jsx)(`span`,{className:`conn-status`,children:`120+ Completed Orders`})]})]}),(0,z.jsx)(`button`,{className:`conn-action-btn`,children:`Connected`})]}),(0,z.jsxs)(`div`,{className:`connection-card`,children:[(0,z.jsx)(`div`,{className:`conn-avatar`,style:{background:`#10b981`},children:`GS`}),(0,z.jsxs)(`div`,{className:`conn-info`,children:[(0,z.jsxs)(`div`,{className:`conn-name-row`,children:[(0,z.jsx)(`span`,{className:`conn-name`,children:`Global Spectra Distributing`}),(0,z.jsx)(`span`,{className:`conn-badge verified`,children:`Manufacturer`})]}),(0,z.jsx)(`p`,{className:`conn-desc`,children:`Semiconductors, Micro-sensors & PCBs · Singapore`}),(0,z.jsxs)(`div`,{className:`conn-meta`,children:[(0,z.jsx)(`span`,{className:`conn-rating`,children:`★ 4.8`}),(0,z.jsx)(`span`,{className:`conn-status`,children:`Tier 1 Direct Source`})]})]}),(0,z.jsx)(`button`,{className:`conn-action-btn`,children:`Message`})]}),(0,z.jsxs)(`div`,{className:`connection-card`,children:[(0,z.jsx)(`div`,{className:`conn-avatar`,style:{background:`#8b5cf6`},children:`BM`}),(0,z.jsxs)(`div`,{className:`conn-info`,children:[(0,z.jsxs)(`div`,{className:`conn-name-row`,children:[(0,z.jsx)(`span`,{className:`conn-name`,children:`BioMatrix Logistics Freight`}),(0,z.jsx)(`span`,{className:`conn-badge verified`,children:`Certified`})]}),(0,z.jsx)(`p`,{className:`conn-desc`,children:`Cold-chain, Air Cargo & Global Customs · Chicago`}),(0,z.jsxs)(`div`,{className:`conn-meta`,children:[(0,z.jsx)(`span`,{className:`conn-rating`,children:`★ 5.0`}),(0,z.jsx)(`span`,{className:`conn-status`,children:`310+ Deliveries`})]})]}),(0,z.jsx)(`button`,{className:`conn-action-btn`,children:`Connected`})]})]})]})]})]}),activeNav:`connections`},{id:`overview`,label:`Business Overview`,icon:Sr,component:()=>(0,z.jsxs)(`div`,{className:`dash-main`,children:[(0,z.jsxs)(`div`,{className:`dash-header`,children:[(0,z.jsxs)(`div`,{className:`dash-greeting`,children:[(0,z.jsx)(`h3`,{children:`Good morning, Alex`}),(0,z.jsx)(`p`,{style:{fontSize:`13px`},children:`Here's your business overview.`})]}),(0,z.jsxs)(`div`,{className:`dash-header-actions`,children:[(0,z.jsxs)(`div`,{className:`dash-search`,children:[(0,z.jsx)(Pr,{size:14}),(0,z.jsx)(`span`,{children:`Search businesses...`})]}),(0,z.jsx)(nr,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(Ir,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(`div`,{className:`dash-avatar`})]})]}),(0,z.jsxs)(`div`,{className:`dash-content`,children:[(0,z.jsxs)(`div`,{className:`dash-metrics`,children:[(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Open Enquiries`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`12`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Active Connections`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`348`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Pending Quotes`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`8`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Orders`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`45`})]})]}),(0,z.jsxs)(`div`,{className:`dash-timeline`,children:[(0,z.jsx)(`div`,{className:`dash-panel-title`,children:`Recent Activity`}),(0,z.jsxs)(`div`,{className:`timeline-item`,children:[(0,z.jsx)(`div`,{className:`timeline-dot bg-blue`}),(0,z.jsxs)(`div`,{className:`timeline-content`,children:[(0,z.jsxs)(`p`,{children:[(0,z.jsx)(`strong`,{children:`TechCorp Inc.`}),` accepted your quotation #Q-2041`]}),(0,z.jsx)(`span`,{className:`timeline-time`,children:`10 mins ago`})]})]}),(0,z.jsxs)(`div`,{className:`timeline-item`,children:[(0,z.jsx)(`div`,{className:`timeline-dot`,style:{backgroundColor:`#10B981`}}),(0,z.jsxs)(`div`,{className:`timeline-content`,children:[(0,z.jsxs)(`p`,{children:[`New connection request from `,(0,z.jsx)(`strong`,{children:`Global Suppliers Ltd.`})]}),(0,z.jsx)(`span`,{className:`timeline-time`,children:`1 hour ago`})]})]}),(0,z.jsxs)(`div`,{className:`timeline-item`,children:[(0,z.jsx)(`div`,{className:`timeline-dot`,style:{backgroundColor:`#F59E0B`}}),(0,z.jsxs)(`div`,{className:`timeline-content`,children:[(0,z.jsxs)(`p`,{children:[`Automated follow-up sent to `,(0,z.jsx)(`strong`,{children:`BuildRite Construction`})]}),(0,z.jsx)(`span`,{className:`timeline-time`,children:`3 hours ago`})]})]})]})]})]}),activeNav:`overview`},{id:`trade`,label:`Trade & Quotations`,icon:Br,component:()=>(0,z.jsxs)(`div`,{className:`dash-main`,children:[(0,z.jsxs)(`div`,{className:`dash-header`,children:[(0,z.jsxs)(`div`,{className:`dash-greeting`,children:[(0,z.jsx)(`h3`,{children:`Quotations & Trade Orders`}),(0,z.jsx)(`p`,{style:{fontSize:`13px`},children:`Live proposals, contracts, and order execution.`})]}),(0,z.jsxs)(`div`,{className:`dash-header-actions`,children:[(0,z.jsxs)(`div`,{className:`dash-search`,children:[(0,z.jsx)(Pr,{size:14}),(0,z.jsx)(`span`,{children:`Search orders, RFQs...`})]}),(0,z.jsx)(nr,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(Ir,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(`div`,{className:`dash-avatar`})]})]}),(0,z.jsxs)(`div`,{className:`dash-content`,children:[(0,z.jsxs)(`div`,{className:`dash-metrics`,children:[(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Pipeline Value`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`$428.5k`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Active Orders`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`32`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Pending Quotes`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`14`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Fulfillment Rate`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`98.8%`})]})]}),(0,z.jsxs)(`div`,{className:`dash-timeline`,children:[(0,z.jsx)(`div`,{className:`dash-panel-title`,children:`Active Commercial Pipeline`}),(0,z.jsxs)(`div`,{className:`trade-table`,children:[(0,z.jsxs)(`div`,{className:`trade-row`,children:[(0,z.jsxs)(`div`,{className:`trade-col-main`,children:[(0,z.jsx)(`span`,{className:`trade-id`,children:`#ORD-9821`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`strong`,{children:`Vertex Robotics Systems`}),(0,z.jsx)(`p`,{className:`trade-sub`,children:`14x Industrial Servo Motors & Drives`})]})]}),(0,z.jsx)(`div`,{className:`trade-amount`,children:`$32,400.00`}),(0,z.jsx)(`span`,{className:`trade-badge bg-green`,children:`Production`})]}),(0,z.jsxs)(`div`,{className:`trade-row`,children:[(0,z.jsxs)(`div`,{className:`trade-col-main`,children:[(0,z.jsx)(`span`,{className:`trade-id`,children:`#QUO-4412`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`strong`,{children:`Pacific Coast Hardware Supply`}),(0,z.jsx)(`p`,{className:`trade-sub`,children:`Bulk Stainless Alloy Fasteners (10k units)`})]})]}),(0,z.jsx)(`div`,{className:`trade-amount`,children:`$18,900.00`}),(0,z.jsx)(`span`,{className:`trade-badge bg-blue`,children:`Accepted`})]}),(0,z.jsxs)(`div`,{className:`trade-row`,children:[(0,z.jsxs)(`div`,{className:`trade-col-main`,children:[(0,z.jsx)(`span`,{className:`trade-id`,children:`#ORD-9818`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`strong`,{children:`Prime Logistics Global UK`}),(0,z.jsx)(`p`,{className:`trade-sub`,children:`Warehouse Telematics & Gateway Hubs`})]})]}),(0,z.jsx)(`div`,{className:`trade-amount`,children:`$44,800.00`}),(0,z.jsx)(`span`,{className:`trade-badge bg-amber`,children:`In Review`})]})]})]})]})]}),activeNav:`quotations`},{id:`automation`,label:`Automations`,icon:Xr,component:()=>(0,z.jsxs)(`div`,{className:`dash-main`,children:[(0,z.jsxs)(`div`,{className:`dash-header`,children:[(0,z.jsxs)(`div`,{className:`dash-greeting`,children:[(0,z.jsx)(`h3`,{children:`Workflows & Automations`}),(0,z.jsx)(`p`,{style:{fontSize:`13px`},children:`Smart triggers, automated pipelines & instant execution.`})]}),(0,z.jsxs)(`div`,{className:`dash-header-actions`,children:[(0,z.jsxs)(`div`,{className:`dash-search`,children:[(0,z.jsx)(Pr,{size:14}),(0,z.jsx)(`span`,{children:`Search automations...`})]}),(0,z.jsx)(nr,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(Ir,{size:18,style:{color:`rgba(255, 255, 255, 0.6)`}}),(0,z.jsx)(`div`,{className:`dash-avatar`})]})]}),(0,z.jsxs)(`div`,{className:`dash-content`,children:[(0,z.jsxs)(`div`,{className:`dash-metrics`,children:[(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Active Rules`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`18`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Automated Tasks`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`2,840`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Time Saved / Mo`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`142 hrs`})]}),(0,z.jsxs)(`div`,{className:`metric-card`,children:[(0,z.jsx)(`div`,{className:`metric-title`,children:`Execution Rate`}),(0,z.jsx)(`div`,{className:`metric-value`,children:`99.9%`})]})]}),(0,z.jsxs)(`div`,{className:`dash-timeline`,children:[(0,z.jsx)(`div`,{className:`dash-panel-title`,children:`Active Business Automations`}),(0,z.jsxs)(`div`,{className:`automation-list`,children:[(0,z.jsxs)(`div`,{className:`automation-row`,children:[(0,z.jsx)(`div`,{className:`automation-icon bg-blue-glow`,children:(0,z.jsx)(ei,{size:16})}),(0,z.jsxs)(`div`,{className:`automation-col-main`,children:[(0,z.jsxs)(`div`,{className:`automation-title-row`,children:[(0,z.jsx)(`strong`,{children:`Instant Quotation Auto-Follow-Up`}),(0,z.jsx)(`span`,{className:`automation-badge bg-green`,children:`Active`})]}),(0,z.jsx)(`p`,{className:`automation-sub`,children:`When quotation unopened > 48 hrs → Send automated WhatsApp & Email reminder`})]}),(0,z.jsxs)(`div`,{className:`automation-meta`,children:[(0,z.jsx)(`span`,{className:`automation-runs`,children:`428 runs`}),(0,z.jsx)(`div`,{className:`automation-toggle active`,children:(0,z.jsx)(`span`,{className:`toggle-thumb`})})]})]}),(0,z.jsxs)(`div`,{className:`automation-row`,children:[(0,z.jsx)(`div`,{className:`automation-icon bg-green-glow`,children:(0,z.jsx)(Xr,{size:16})}),(0,z.jsxs)(`div`,{className:`automation-col-main`,children:[(0,z.jsxs)(`div`,{className:`automation-title-row`,children:[(0,z.jsx)(`strong`,{children:`High-Value RFQ Routing & CRM Sync`}),(0,z.jsx)(`span`,{className:`automation-badge bg-green`,children:`Active`})]}),(0,z.jsx)(`p`,{className:`automation-sub`,children:`When inbound inquiry > $10k → Auto-assign senior rep, notify Slack & tag VIP`})]}),(0,z.jsxs)(`div`,{className:`automation-meta`,children:[(0,z.jsx)(`span`,{className:`automation-runs`,children:`892 runs`}),(0,z.jsx)(`div`,{className:`automation-toggle active`,children:(0,z.jsx)(`span`,{className:`toggle-thumb`})})]})]}),(0,z.jsxs)(`div`,{className:`automation-row`,children:[(0,z.jsx)(`div`,{className:`automation-icon bg-purple-glow`,children:(0,z.jsx)(br,{size:16})}),(0,z.jsxs)(`div`,{className:`automation-col-main`,children:[(0,z.jsxs)(`div`,{className:`automation-title-row`,children:[(0,z.jsx)(`strong`,{children:`Low Inventory Restock Trigger`}),(0,z.jsx)(`span`,{className:`automation-badge bg-green`,children:`Active`})]}),(0,z.jsx)(`p`,{className:`automation-sub`,children:`When stock level < 15% → Generate Purchase Order draft to Tier-1 supplier`})]}),(0,z.jsxs)(`div`,{className:`automation-meta`,children:[(0,z.jsx)(`span`,{className:`automation-runs`,children:`215 runs`}),(0,z.jsx)(`div`,{className:`automation-toggle active`,children:(0,z.jsx)(`span`,{className:`toggle-thumb`})})]})]})]})]})]})]}),activeNav:`automation`}],fl=()=>{let[e,t]=(0,_.useState)(`business`),[n,r]=(0,_.useState)(!1),i=(0,_.useRef)(null);(0,_.useEffect)(()=>{if(!n)return i.current=setInterval(()=>{t(e=>dl[(dl.findIndex(t=>t.id===e)+1)%dl.length].id)},4e3),()=>{i.current&&clearInterval(i.current)}},[n,e]);let a=t=>{if(t===e)return`device-center`;let n=dl.findIndex(t=>t.id===e),r=(dl.findIndex(e=>e.id===t)-n+dl.length)%dl.length;return r===1?`device-right`:r===dl.length-1?`device-left`:`device-hidden`};return(0,z.jsxs)(`div`,{className:`product-preview`,onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),children:[(0,z.jsx)(`div`,{className:`preview-stage`,children:dl.map(e=>{let n=e.component,r=a(e.id),i=r===`device-center`;return(0,z.jsx)(`div`,{className:`preview-device ${r}`,style:{zIndex:i?30:10},onClick:()=>{i||t(e.id)},title:i?void 0:`Switch to ${e.label}`,children:(0,z.jsx)(`div`,{className:`dashboard-wrapper`,children:(0,z.jsxs)(`div`,{className:`dash-inner-screen`,children:[(0,z.jsx)(ul,{activeItem:e.activeNav}),(0,z.jsx)(n,{})]})})},e.id)})}),(0,z.jsx)(`div`,{className:`preview-nav-pills`,children:dl.map(n=>{let r=n.icon;return(0,z.jsxs)(`button`,{className:`preview-pill-btn ${e===n.id?`active`:``}`,onClick:()=>t(n.id),children:[(0,z.jsx)(r,{size:14}),(0,z.jsx)(`span`,{children:n.label})]},n.id)})})]})},pl=()=>{let e=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let t=document.querySelector(`.navbar`);t&&H.set(t,{opacity:0,y:-20});let n=H.context(()=>{let e=H.timeline({defaults:{ease:`power3.out`}});e.fromTo(`.hero-planet`,{y:`-100vh`,x:`-50%`},{y:`0%`,x:`-50%`,duration:1.4,ease:`power2.out`}),t&&e.to(t,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(t,{clearProps:`y,transform`})}}),e.fromTo(`.hero-eyebrow`,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`+=0.05`).fromTo(`.hero-headline span`,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},`-=0.2`).fromTo(`.hero-supporting`,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(`.hero-actions`,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`).fromTo(`.hero-app-section`,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`).fromTo(`.product-preview-container`,{opacity:0,scale:.96,y:30},{opacity:1,scale:1,y:0,duration:.9,ease:`power2.out`},`-=0.2`)},e);return()=>{n.revert(),t&&H.set(t,{clearProps:`all`})}},[]),(0,z.jsxs)(`section`,{className:`hero`,ref:e,children:[(0,z.jsx)(`div`,{className:`hero-planet`}),(0,z.jsxs)(`div`,{className:`container hero-content`,children:[(0,z.jsx)(`div`,{className:`hero-eyebrow`,children:`Business Management · CRM · Connections · Trade · AI Intelligence · Automation`}),(0,z.jsx)(`h1`,{className:`hero-headline`,children:(0,z.jsx)(`span`,{children:`Where Business Connects, Operates & Grows.`})}),(0,z.jsx)(`p`,{className:`hero-supporting text-muted`,children:`HynaBiz unifies AI intelligence, operations, relationships, trade, and automation in one connected platform.`}),(0,z.jsx)(`div`,{className:`hero-actions`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})}),(0,z.jsxs)(`div`,{className:`hero-app-section`,children:[(0,z.jsx)(`span`,{className:`hero-app-label`,children:`AVAILABLE IN`}),(0,z.jsxs)(`div`,{className:`hero-app-badges`,children:[(0,z.jsx)(`a`,{href:`#download`,className:`app-badge-link`,"aria-label":`Get it on Google Play`,children:(0,z.jsx)(`img`,{src:`/google-play-badge.svg`,alt:`Get it on Google Play`,className:`app-badge-img google-play-badge`})}),(0,z.jsx)(`a`,{href:`#download`,className:`app-badge-link`,"aria-label":`Download on the App Store`,children:(0,z.jsx)(`img`,{src:`/app-store-badge.svg`,alt:`Download on the App Store`,className:`app-badge-img app-store-badge`})})]})]})]}),(0,z.jsx)(`div`,{className:`product-preview-container`,children:(0,z.jsx)(fl,{})})]})};function ml(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function hl(e,t,n){return t&&ml(e.prototype,t),n&&ml(e,n),e}var gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,Dl,Ol,kl=function(){return gl||typeof window<`u`&&(gl=window.gsap)&&gl.registerPlugin&&gl},Al=1,jl=[],U=[],Ml=[],Nl=Date.now,Pl=function(e,t){return t},Fl=function(){var e=wl.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,U),r.push.apply(r,Ml),U=n,Ml=r,Pl=function(e,n){return t[e](n)}},Il=function(e,t){return~Ml.indexOf(e)&&Ml[Ml.indexOf(e)+1][t]},Ll=function(e){return!!~Tl.indexOf(e)},Rl=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},zl=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Bl=`scrollLeft`,Vl=`scrollTop`,Hl=function(){return El&&El.isPressed||U.cache++},Ul=function(e,t){var n=function n(r){if(r||r===0){Al&&(vl.history.scrollRestoration=`manual`);var i=El&&El.isPressed;r=n.v=Math.round(r)||(El&&El.iOS?1:0),e(r),n.cacheID=U.cache,i&&Pl(`ss`,r)}else(t||U.cache!==n.cacheID||Pl(`ref`))&&(n.cacheID=U.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},Wl={s:Bl,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:Ul(function(e){return arguments.length?vl.scrollTo(e,Gl.sc()):vl.pageXOffset||yl[Bl]||bl[Bl]||xl[Bl]||0})},Gl={s:Vl,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:Wl,sc:Ul(function(e){return arguments.length?vl.scrollTo(Wl.sc(),e):vl.pageYOffset||yl[Vl]||bl[Vl]||xl[Vl]||0})},Kl=function(e,t){return(t&&t._ctx&&t._ctx.selector||gl.utils.toArray)(e)[0]||(typeof e==`string`&&gl.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},ql=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Jl=function(e,t){var n=t.s,r=t.sc;Ll(e)&&(e=yl.scrollingElement||bl);var i=U.indexOf(e),a=r===Gl.sc?1:2;!~i&&(i=U.push(e)-1),U[i+a]||Rl(e,`scroll`,Hl);var o=U[i+a],s=o||(U[i+a]=Ul(Il(e,n),!0)||(Ll(e)?r:Ul(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=gl.getProperty(e,`scrollBehavior`)===`smooth`),s},Yl=function(e,t,n){var r=e,i=e,a=Nl(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=Nl();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=Nl();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},Xl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Zl=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Ql=function(){wl=gl.core.globals().ScrollTrigger,wl&&wl.core&&Fl()},$l=function(e){return gl=e||kl(),!_l&&gl&&typeof document<`u`&&document.body&&(vl=window,yl=document,bl=yl.documentElement,xl=yl.body,Tl=[vl,yl,bl,xl],gl.utils.clamp,Ol=gl.core.context||function(){},Cl=`onpointerenter`in xl?`pointer`:`mouse`,Sl=eu.isTouch=vl.matchMedia&&vl.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in vl||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Dl=eu.eventTypes=(`ontouchstart`in bl?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in bl?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Al=0},500),_l=1),wl||Ql(),_l};Wl.op=Gl,U.cache=0;var eu=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){_l||$l(gl)||console.warn(`Please gsap.registerPlugin(Observer)`),wl||Ql();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,ee=e.onGestureStart,te=e.onGestureEnd,M=e.onWheel,ne=e.onEnable,re=e.onDisable,ie=e.onClick,ae=e.scrollSpeed,oe=e.capture,se=e.allowClicks,ce=e.lockAxis,le=e.onLockAxis;this.target=i=Kl(i)||bl,this.vars=e,u&&=gl.utils.toArray(u),t||=1e-9,n||=0,d||=1,ae||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(vl.getComputedStyle(xl).lineHeight)||22;var ue,de,fe,pe,me,he,ge,N=this,P=0,F=0,_e=e.passive||!s&&e.passive!==!1,ve=Jl(i,Wl),ye=Jl(i,Gl),be=ve(),xe=ye(),I=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&Dl[0]===`pointerdown`,Se=Ll(i),L=i.ownerDocument||yl,Ce=[0,0,0],we=[0,0,0],Te=0,Ee=function(){return Te=Nl()},De=function(e,t){return(N.event=e)&&u&&ql(e.target,u)||t&&I&&e.pointerType!==`touch`||A&&A(e,t)},Oe=function(){N._vx.reset(),N._vy.reset(),de.pause(),c&&c(N)},ke=function(){var e=N.deltaX=Zl(Ce),n=N.deltaY=Zl(we),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(N,e,n,Ce,we),r&&(v&&N.deltaX>0&&v(N),y&&N.deltaX<0&&y(N),S&&S(N),T&&N.deltaX<0!=P<0&&T(N),P=N.deltaX,Ce[0]=Ce[1]=Ce[2]=0),i&&(x&&N.deltaY>0&&x(N),b&&N.deltaY<0&&b(N),C&&C(N),E&&N.deltaY<0!=F<0&&E(N),F=N.deltaY,we[0]=we[1]=we[2]=0),(pe||fe)&&(k&&k(N),fe&&=(p&&fe===1&&p(N),h&&h(N),0),pe=!1),he&&!(he=!1)&&le&&le(N),me&&=(M(N),!1),ue=0},Ae=function(e,t,n){Ce[n]+=e,we[n]+=t,N._vx.update(e),N._vy.update(t),o?ue||=requestAnimationFrame(ke):ke()},je=function(e,t){ce&&!ge&&(N.axis=ge=Math.abs(e)>Math.abs(t)?`x`:`y`,he=!0),ge!==`y`&&(Ce[2]+=e,N._vx.update(e,!0)),ge!==`x`&&(we[2]+=t,N._vy.update(t,!0)),o?ue||=requestAnimationFrame(ke):ke()},Me=function(e){if(!De(e,1)){e=Xl(e,s);var t=e.clientX,r=e.clientY,i=t-N.x,a=r-N.y,o=N.isDragging;N.x=t,N.y=r,(o||(i||a)&&(Math.abs(N.startX-t)>=n||Math.abs(N.startY-r)>=n))&&(fe||=o?2:1,o||(N.isDragging=!0),je(i,a))}},Ne=N.onPress=function(e){De(e,1)||e&&e.button||(N.axis=ge=null,de.pause(),N.isPressed=!0,e=Xl(e),P=F=0,N.startX=N.x=e.clientX,N.startY=N.y=e.clientY,N._vx.reset(),N._vy.reset(),Rl(j?i:L,Dl[1],Me,_e,!0),N.deltaX=N.deltaY=0,g&&g(N))},Pe=N.onRelease=function(e){if(!De(e,1)){zl(j?i:L,Dl[1],Me,!0);var t=!isNaN(N.y-N.startY),n=N.isDragging,r=n&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),a=Xl(e);!r&&t&&(N._vx.reset(),N._vy.reset(),s&&se&&gl.delayedCall(.08,function(){if(Nl()-Te>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(L.createEvent){var t=L.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,vl,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,c&&n&&!j&&de.restart(!0),fe&&ke(),m&&n&&m(N),_&&_(N,r)}},Fe=function(e){return e.touches&&e.touches.length>1&&(N.isGesturing=!0)&&ee(e,N.isDragging)},Ie=function(){return(N.isGesturing=!1)||te(N)},Le=function(e){if(!De(e)){var t=ve(),n=ye();Ae((t-be)*ae,(n-xe)*ae,1),be=t,xe=n,c&&de.restart(!0)}},Re=function(e){if(!De(e)){e=Xl(e,s),M&&(me=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?vl.innerHeight:1)*d;Ae(e.deltaX*t,e.deltaY*t,0),c&&!j&&de.restart(!0)}},ze=function(e){if(!De(e)){var t=e.clientX,n=e.clientY,r=t-N.x,i=n-N.y;N.x=t,N.y=n,pe=!0,c&&de.restart(!0),(r||i)&&je(r,i)}},Be=function(e){N.event=e,D(N)},Ve=function(e){N.event=e,O(N)},He=function(e){return De(e)||Xl(e,s)&&ie(N)};de=N._dc=gl.delayedCall(l||.25,Oe).pause(),N.deltaX=N.deltaY=0,N._vx=Yl(0,50,!0),N._vy=Yl(0,50,!0),N.scrollX=ve,N.scrollY=ye,N.isDragging=N.isGesturing=N.isPressed=!1,Ol(this),N.enable=function(e){return N.isEnabled||(Rl(Se?L:i,`scroll`,Hl),r.indexOf(`scroll`)>=0&&Rl(Se?L:i,`scroll`,Le,_e,oe),r.indexOf(`wheel`)>=0&&Rl(i,`wheel`,Re,_e,oe),(r.indexOf(`touch`)>=0&&Sl||r.indexOf(`pointer`)>=0)&&(Rl(i,Dl[0],Ne,_e,oe),Rl(L,Dl[2],Pe),Rl(L,Dl[3],Pe),se&&Rl(i,`click`,Ee,!0,!0),ie&&Rl(i,`click`,He),ee&&Rl(L,`gesturestart`,Fe),te&&Rl(L,`gestureend`,Ie),D&&Rl(i,Cl+`enter`,Be),O&&Rl(i,Cl+`leave`,Ve),k&&Rl(i,Cl+`move`,ze)),N.isEnabled=!0,N.isDragging=N.isGesturing=N.isPressed=pe=fe=!1,N._vx.reset(),N._vy.reset(),be=ve(),xe=ye(),e&&e.type&&Ne(e),ne&&ne(N)),N},N.disable=function(){N.isEnabled&&(jl.filter(function(e){return e!==N&&Ll(e.target)}).length||zl(Se?L:i,`scroll`,Hl),N.isPressed&&(N._vx.reset(),N._vy.reset(),zl(j?i:L,Dl[1],Me,!0)),zl(Se?L:i,`scroll`,Le,oe),zl(i,`wheel`,Re,oe),zl(i,Dl[0],Ne,oe),zl(L,Dl[2],Pe),zl(L,Dl[3],Pe),zl(i,`click`,Ee,!0),zl(i,`click`,He),zl(L,`gesturestart`,Fe),zl(L,`gestureend`,Ie),zl(i,Cl+`enter`,Be),zl(i,Cl+`leave`,Ve),zl(i,Cl+`move`,ze),N.isEnabled=N.isPressed=N.isDragging=!1,re&&re(N))},N.kill=N.revert=function(){N.disable();var e=jl.indexOf(N);e>=0&&jl.splice(e,1),El===N&&(El=0)},jl.push(N),j&&Ll(i)&&(El=N),N.enable(f)},hl(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();eu.version=`3.15.0`,eu.create=function(e){return new eu(e)},eu.register=$l,eu.getAll=function(){return jl.slice()},eu.getById=function(e){return jl.filter(function(t){return t.vars.id===e})[0]},kl()&&gl.registerPlugin(eu);var W,tu,G,nu,ru,K,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu=1,Nu=Date.now,Pu=Nu(),Fu=0,Iu=0,Lu=function(e,t,n){var r=q(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},Ru=function(e,t){return t&&(!q(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},zu=function e(){return Iu&&requestAnimationFrame(e)},Bu=function(){return du=1},Vu=function(){return du=0},Hu=function(e){return e},Uu=function(e){return Math.round(e*1e5)/1e5||0},Wu=function(){return typeof window<`u`},Gu=function(){return W||Wu()&&(W=window.gsap)&&W.registerPlugin&&W},Ku=function(e){return!!~iu.indexOf(e)},qu=function(e){return(e===`Height`?Ou:G[`inner`+e])||ru[`client`+e]||K[`client`+e]},Ju=function(e){return Il(e,`getBoundingClientRect`)||(Ku(e)?function(){return _f.width=G.innerWidth,_f.height=Ou,_f}:function(){return bd(e)})},Yu=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=Il(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?qu(i):e[`client`+i])||0}},Xu=function(e,t){return!t||~Ml.indexOf(e)?Ju(e):function(){return _f}},Zu=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=Il(e,n))?a()-Ju(e)()[i]:Ku(e)?(ru[n]||K[n])-qu(r):e[n]-e[`offset`+r])},Qu=function(e,t){for(var n=0;n<gu.length;n+=3)(!t||~t.indexOf(gu[n+1]))&&e(gu[n],gu[n+1],gu[n+2])},q=function(e){return typeof e==`string`},J=function(e){return typeof e==`function`},Y=function(e){return typeof e==`number`},X=function(e){return typeof e==`object`},$u=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},ed=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},td=Math.abs,nd=`left`,rd=`top`,id=`right`,ad=`bottom`,od=`width`,sd=`height`,cd=`Right`,ld=`Left`,ud=`Top`,dd=`Bottom`,fd=`padding`,pd=`margin`,md=`Width`,hd=`Height`,gd=`px`,_d=function(e){return G.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},vd=function(e){var t=_d(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},yd=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},bd=function(e,t){var n=t&&_d(e)[fu]!==`matrix(1, 0, 0, 1, 0, 0)`&&W.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},xd=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Sd=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Cd=function(e){return function(t){return W.utils.snap(Sd(e),t)}},wd=function(e){var t=W.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Td=function(e){return function(t,n){return wd(Sd(e))(t,n.direction)}},Ed=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},Dd=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Od=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},kd=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Ad={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},jd={toggleActions:`play`,anticipatePin:0},Md={top:0,left:0,center:.5,bottom:1,right:1},Nd=function(e,t){if(q(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Md?Md[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Pd=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=nu.createElement(`div`),m=Ku(n)||Il(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?K:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===Gl?id:ad)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],Fd(p,0,r,_),p},Fd=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+md]=1,i[`border`+o+md]=0,i[n.p]=t+`px`,W.set(e,i)},Z=[],Id={},Ld,Rd=function(){return Nu()-Fu>34&&(Ld||=requestAnimationFrame(cf))},zd=function(){(!bu||!bu.isPressed||bu.startX>K.clientWidth)&&(U.cache++,bu?Ld||=requestAnimationFrame(cf):cf(),Fu||Gd(`scrollStart`),Fu=Nu())},Bd=function(){Cu=G.innerWidth,Su=G.innerHeight},Vd=function(e){U.cache++,(e===!0||!uu&&!yu&&!nu.fullscreenElement&&!nu.webkitFullscreenElement&&(!xu||Cu!==G.innerWidth||Math.abs(G.innerHeight-Su)>G.innerHeight*.25))&&au.restart(!0)},Hd={},Ud=[],Wd=function e(){return Od(Q,`scrollEnd`,e)||rf(!0)},Gd=function(e){return Hd[e]&&Hd[e].map(function(e){return e()})||Ud},Kd=[],qd=function(e){for(var t=0;t<Kd.length;t+=5)(!e||Kd[t+4]&&Kd[t+4].query===e)&&(Kd[t].style.cssText=Kd[t+1],Kd[t].getBBox&&Kd[t].setAttribute(`transform`,Kd[t+2]||``),Kd[t+3].uncache=1)},Jd=function(){return U.forEach(function(e){return J(e)&&++e.cacheID&&(e.rec=e())})},Yd=function(e,t){var n;for(pu=0;pu<Z.length;pu++)n=Z[pu],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));ku=!0,t&&qd(t),t||Gd(`revert`)},Xd=function(e,t){U.cache++,(t||!Zd)&&U.forEach(function(e){return J(e)&&e.cacheID++&&(e.rec=0)}),q(e)&&(G.history.scrollRestoration=Eu=e)},Zd,Qd=0,$d,ef=function(){if($d!==Qd){var e=$d=Qd;requestAnimationFrame(function(){return e===Qd&&rf(!0)})}},tf=function(){K.appendChild(Du),Ou=!bu&&Du.offsetHeight||G.innerHeight,K.removeChild(Du)},nf=function(e){return ou(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},rf=function(e,t){if(ru=nu.documentElement,K=nu.body,iu=[G,nu,ru,K],Fu&&!e&&!ku){Dd(Q,`scrollEnd`,Wd);return}tf(),Zd=Q.isRefreshing=!0,ku||Jd();var n=Gd(`refreshInit`);_u&&Q.sort(),t||Yd(),U.forEach(function(e){J(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),Z.slice(0).forEach(function(e){return e.refresh()}),ku=!1,Z.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Au=1,nf(!0),Z.forEach(function(e){var t=Zu(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),nf(!1),Au=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),U.forEach(function(e){J(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Xd(Eu,1),au.pause(),Qd++,Zd=2,cf(2),Z.forEach(function(e){return J(e.vars.onRefresh)&&e.vars.onRefresh(e)}),Zd=Q.isRefreshing=!1,Gd(`refresh`)},af=0,of=1,sf,cf=function(e){if(e===2||!Zd&&!ku){Q.isUpdating=!0,sf&&sf.update(0);var t=Z.length,n=Nu(),r=n-Pu>=50,i=t&&Z[0].scroll();if(of=af>i?-1:1,Zd||(af=i),r&&(Fu&&!du&&n-Fu>200&&(Fu=0,Gd(`scrollEnd`)),cu=Pu,Pu=n),of<0){for(pu=t;pu-->0;)Z[pu]&&Z[pu].update(0,r);of=1}else for(pu=0;pu<t;pu++)Z[pu]&&Z[pu].update(0,r);Q.isUpdating=!1}Ld=0},lf=[nd,rd,ad,id,pd+dd,pd+cd,pd+ud,pd+ld,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],uf=lf.concat([od,sd,`boxSizing`,`max`+md,`max`+hd,`position`,pd,fd,fd+ud,fd+cd,fd+dd,fd+ld]),df=function(e,t,n){mf(n);var r=e._gsap;if(r.spacerIsNative)mf(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},ff=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=lf.length,a=t.style,o=e.style,s;i--;)s=lf[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[ad]=o[id]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[od]=xd(e,Wl)+gd,a[sd]=xd(e,Gl)+gd,a[fd]=o[pd]=o[rd]=o[nd]=`0`,mf(r),o[od]=o[`max`+md]=n[od],o[sd]=o[`max`+hd]=n[sd],o[fd]=n[fd],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},pf=/([A-Z])/g,mf=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||W.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(pf,`-$1`).toLowerCase())}},hf=function(e){for(var t=uf.length,n=e.style,r=[],i=0;i<t;i++)r.push(uf[i],n[uf[i]]);return r.t=e,r},gf=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},_f={left:0,top:0},vf=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){J(e)&&(e=e(s)),q(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?Nd(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),Y(e))f&&(e=W.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&Fd(o,n,r,!0);else{J(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=Kl(t,s)||K,y=bd(_)||{},(!y||!y.left&&!y.top)&&_d(_).display===`none`&&(S=_.style.display,_.style.display=`block`,y=bd(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=Nd(v[0],y[r.d]),x=Nd(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&Fd(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,Fd(a,C,r,w&&C>20||!w&&(u?Math.max(K[h],ru[h]):a.parentNode[h])<=C+1),u&&(c=bd(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+gd))}return f&&_&&(h=bd(_),f.seek(d),g=bd(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},yf=/(webkit|moz|length|cssText|inset)/i,bf=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===K){for(a in e._stOrig=i.cssText,o=_d(e),o)!+a&&!yf.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;W.core.getCache(e).uncache=1,t.appendChild(e)}},xf=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},Sf=function(e,t,n){var r={};r[t.p]=`+=`+n,W.set(e,r)},Cf=function(e,t){var n=Jl(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=xf(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){U.cache++,t.tween&&cf()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=W.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Dd(e,`wheel`,n.wheelHandler),Q.isTouch&&Dd(e,`touchmove`,n.wheelHandler),i},Q=function(){function e(t,n){tu||e.register(W)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Tu(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Iu){this.update=this.refresh=this.kill=Hu;return}t=yd(q(t)||Y(t)||t.nodeType?{trigger:t}:t,jd);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?Wl:Gl,T=!l&&l!==0,E=Kl(t.scroller||G),D=W.core.getCache(E),O=Ku(E),k=(`pinType`in t?t.pinType:Il(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),ee=`markers`in t?t.markers:jd.markers,te=O?0:parseFloat(_d(E)[`border`+w.p2+md])||0,M=this,ne=t.onRefreshInit&&function(){return t.onRefreshInit(M)},re=Yu(E,O,w),ie=Xu(E,O),ae=0,oe=0,se=0,ce=Jl(E,w),le,ue,de,fe,pe,me,he,ge,N,P,F,_e,ve,ye,be,xe,I,Se,L,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;if(M._startClamp=M._endClamp=!1,M._dir=w,m*=45,M.scroller=E,M.scroll=x?x.time.bind(x):ce,fe=ce(),M.vars=t,n||=t.animation,`refreshPriority`in t&&(_u=1,t.refreshPriority===-9999&&(sf=M)),D.tweenScroll=D.tweenScroll||{top:Cf(E,Gl),left:Cf(E,Wl)},M.tweenTo=le=D.tweenScroll[w.p],M.scrubDuration=function(e){Ie=Y(e)&&e,Ie?Fe?Fe.duration(e):Fe=W.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Ie,paused:!0,onComplete:function(){return h&&h(M)}}):(Fe&&Fe.progress(1).kill(),Fe=0)},n&&(n.vars.lazy=!1,n._initted&&!M.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),M.animation=n.pause(),n.scrollTrigger=M,M.scrubDuration(l),Ne=0,o||=n.vars.id),v&&((!X(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in K.style&&W.set(O?[K,ru]:E,{scrollBehavior:`auto`}),U.forEach(function(e){return J(e)&&e.target===(O?nu.scrollingElement||ru:E)&&(e.smooth=!1)}),de=J(v.snapTo)?v.snapTo:v.snapTo===`labels`?Cd(n):v.snapTo===`labelsDirectional`?Td(n):v.directional===!1?W.utils.snap(v.snapTo):function(e,t){return wd(v.snapTo)(e,Nu()-oe<500?0:t.direction)},Le=v.duration||{min:.1,max:2},Le=X(Le)?su(Le.min,Le.max):su(Le,Le),Re=W.delayedCall(v.delay||Ie/2||.1,function(){var e=ce(),t=Nu()-oe<500,r=le.tween;if((t||Math.abs(M.getVelocity())<10)&&!r&&!du&&ae!==e){var i=(e-me)/ye,a=n&&!T?n.totalProgress():i,o=t?0:(a-Pe)/(Nu()-cu)*1e3||0,s=W.utils.clamp(-i,1-i,td(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=de(c,M),Y(l)||(l=c),u=Math.max(0,Math.round(me+l*ye)),e<=he&&e>=me&&u!==e){if(r&&!r._initted&&r.data<=td(u-e))return;v.inertia===!1&&(s=l-i),le(u,{duration:Le(td(Math.max(td(c-a),td(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:td(u-e),onInterrupt:function(){return Re.restart(!0)&&p&&ed(M,p)},onComplete:function(){M.update(),ae=ce(),n&&!T&&(Fe?Fe.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Ne=Pe=n&&!T?n.totalProgress():M.progress,g&&g(M),m&&ed(M,m)}},e,s*ye,u-e-s*ye),f&&ed(M,f,le.tween)}}else M.isActive&&ae!==e&&Re.restart(!0)}).pause()),o&&(Id[o]=M),u=M.trigger=Kl(u||d!==!0&&d),He=u&&u._gsap&&u._gsap.stRevert,He&&=He(M),d=d===!0?u:Kl(d),q(a)&&(a={targets:u,className:a}),d&&(f===!1||f===pd||(f=!f&&d.parentNode&&d.parentNode.style&&_d(d.parentNode).display===`flex`?!1:fd),M.pin=d,ue=W.core.getCache(d),ue.spacer?be=ue.pinState:(b&&(b=Kl(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),ue.spacerIsNative=!!b,b&&(ue.spacerState=hf(b))),ue.spacer=Se=b||nu.createElement(`div`),Se.classList.add(`pin-spacer`),o&&Se.classList.add(`pin-spacer-`+o),ue.pinState=be=hf(d)),t.force3D!==!1&&W.set(d,{force3D:!0}),M.spacer=Se=ue.spacer,Me=_d(d),De=Me[f+w.os2],Ce=W.getProperty(d),we=W.quickSetter(d,w.a,gd),ff(d,Se,Me),I=hf(d)),ee){_e=X(ee)?yd(ee,Ad):Ad,P=Pd(`scroller-start`,o,E,w,_e,0),F=Pd(`scroller-end`,o,E,w,_e,0,P),L=P[`offset`+w.op.d2];var Ue=Kl(Il(E,`content`)||E);ge=this.markerStart=Pd(`start`,o,Ue,w,_e,L,0,x),N=this.markerEnd=Pd(`end`,o,Ue,w,_e,L,0,x),x&&(Ve=W.quickSetter([ge,N],w.a,gd)),!k&&!(Ml.length&&Il(E,`fixedMarkers`)===!0)&&(vd(O?K:E),W.set([P,F],{force3D:!0}),ke=W.quickSetter(P,w.a,gd),je=W.quickSetter(F,w.a,gd))}if(x){var We=x.vars.onUpdate,Ge=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){M.update(0,0,1),We&&We.apply(x,Ge||[])})}if(M.previous=function(){return Z[Z.indexOf(M)-1]},M.next=function(){return Z[Z.indexOf(M)+1]},M.revert=function(e,t){if(!t)return M.kill(!0);var r=e!==!1||!M.enabled,i=uu;r!==M.isReverted&&(r&&(ze=Math.max(ce(),M.scroll.rec||0),se=M.progress,Be=n&&n.progress()),ge&&[ge,N,P,F].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(uu=M,M.update(r)),d&&(!y||!M.isActive)&&(r?df(d,Se,be):ff(d,Se,_d(d),Oe)),r||M.update(r),uu=i,M.isReverted=r)},M.refresh=function(r,i,a,o){if(!uu&&M.enabled||i){if(d&&r&&Fu){Dd(e,`scrollEnd`,Wd);return}!Zd&&ne&&ne(M),uu=M,le.tween&&!a&&(le.tween.kill(),le.tween=0),Fe&&Fe.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),M.isReverted||M.revert(!0,!0),M._subPinOffset=!1;var s=re(),l=ie(),m=x?x.duration():Zu(E,w),h=ye<=.01||!ye,g=0,_=o||0,v=X(a)?a.end:t.end,b=t.endTrigger||u,S=X(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=M.pinnedContainer=t.pinnedContainer&&Kl(t.pinnedContainer,M),D=u&&Math.max(0,Z.indexOf(M))||0,A=D,j,ue,de,_e,L,we,De,ke,je,Me,Ne,Pe,Ie;for(ee&&X(a)&&(Pe=W.getProperty(P,w.p),Ie=W.getProperty(F,w.p));A-->0;)we=Z[A],we.end||we.refresh(0,1)||(uu=M),De=we.pin,De&&(De===u||De===d||De===C)&&!we.isReverted&&(Me||=[],Me.unshift(we),we.revert(!0,!0)),we!==Z[A]&&(D--,A--);for(J(S)&&(S=S(M)),S=Lu(S,`start`,M),me=vf(S,u,s,w,ce(),ge,P,M,l,te,k,m,x,M._startClamp&&`_startClamp`)||(d?-.001:0),J(v)&&(v=v(M)),q(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(q(S)?S.split(` `)[0]:``)+v:(g=Nd(v.substr(2),s),v=q(S)?S:(x?W.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,me):me)+g,b=u)),v=Lu(v,`end`,M),he=Math.max(me,vf(v||(b?`100% 0`:m),b,s,w,ce()+g,N,F,M,l,te,k,m,x,M._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)we=Z[A]||{},De=we.pin,De&&we.start-we._pinPush<=me&&!x&&we.end>0&&(j=we.end-(M._startClamp?Math.max(0,we.start):we.start),(De===u&&we.start-we._pinPush<me||De===C)&&isNaN(S)&&(g+=j*(1-we.progress)),De===d&&(_+=j));if(me+=g,he+=g,M._startClamp&&(M._startClamp+=g),M._endClamp&&!Zd&&(M._endClamp=he||-.001,he=Math.min(he,Zu(E,w))),ye=he-me||(me-=.01)&&.001,h&&(se=W.utils.clamp(0,1,W.utils.normalize(me,he,ze))),M._pinPush=_,ge&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+ce()),W.set([ge,N],j)),d&&!(Au&&M.end>=Zu(E,w)))j=_d(d),_e=w===Gl,de=ce(),Te=parseFloat(Ce(w.a))+_,!m&&he>1&&(Ne=(O?nu.scrollingElement||ru:E).style,Ne={style:Ne,value:Ne[`overflow`+w.a.toUpperCase()]},O&&_d(K)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Ne.style[`overflow`+w.a.toUpperCase()]=`scroll`)),ff(d,Se,j),I=hf(d),ue=bd(d,!0),ke=k&&Jl(E,_e?Wl:Gl)(),f?(Oe=[f+w.os2,ye+_+gd],Oe.t=Se,A=f===fd?xd(d,w)+ye+_:0,A&&(Oe.push(w.d,A+gd),Se.style.flexBasis!==`auto`&&(Se.style.flexBasis=A+gd)),mf(Oe),C&&Z.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&ce(ze)):(A=xd(d,w),A&&Se.style.flexBasis!==`auto`&&(Se.style.flexBasis=A+gd)),k&&(L={top:ue.top+(_e?de-me:ke)+gd,left:ue.left+(_e?ke:de-me)+gd,boxSizing:`border-box`,position:`fixed`},L[od]=L[`max`+md]=Math.ceil(ue.width)+gd,L[sd]=L[`max`+hd]=Math.ceil(ue.height)+gd,L[pd]=L[pd+ud]=L[pd+cd]=L[pd+dd]=L[pd+ld]=`0`,L[fd]=j[fd],L[fd+ud]=j[fd+ud],L[fd+cd]=j[fd+cd],L[fd+dd]=j[fd+dd],L[fd+ld]=j[fd+ld],xe=gf(be,L,y),Zd&&ce(0)),n?(je=n._initted,vu(1),n.render(n.duration(),!0,!0),Ee=Ce(w.a)-Te+ye+_,Ae=Math.abs(ye-Ee)>1,k&&Ae&&xe.splice(xe.length-2,2),n.render(0,!0,!0),je||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),vu(0)):Ee=ye,Ne&&(Ne.value?Ne.style[`overflow`+w.a.toUpperCase()]=Ne.value:Ne.style.removeProperty(`overflow-`+w.a));else if(u&&ce()&&!x)for(ue=u.parentNode;ue&&ue!==K;)ue._pinOffset&&(me-=ue._pinOffset,he-=ue._pinOffset),ue=ue.parentNode;Me&&Me.forEach(function(e){return e.revert(!1,!0)}),M.start=me,M.end=he,fe=pe=Zd?ze:ce(),!x&&!Zd&&(fe<ze&&ce(ze),M.scroll.rec=0),M.revert(!1,!0),oe=Nu(),Re&&(ae=-1,Re.restart(!0)),uu=0,n&&T&&(n._initted||Be)&&n.progress()!==Be&&n.progress(Be||0,!0).render(n.time(),!0,!0),(h||se!==M.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||se||n.vars.immediateRender!==!1)&&n.totalProgress(x&&me<-.001&&!se?W.utils.normalize(me,he,0):se,!0),M.progress=h||(fe-me)/ye===se?0:se),d&&f&&(Se._pinOffset=Math.round(M.progress*Ee)),Fe&&Fe.invalidate(),isNaN(Pe)||(Pe-=W.getProperty(P,w.p),Ie-=W.getProperty(F,w.p),Sf(P,w,Pe),Sf(ge,w,Pe-(o||0)),Sf(F,w,Ie),Sf(N,w,Ie-(o||0))),h&&!Zd&&M.update(),c&&!Zd&&!ve&&(ve=!0,c(M),ve=!1)}},M.getVelocity=function(){return(ce()-pe)/(Nu()-cu)*1e3||0},M.endAnimation=function(){$u(M.callbackAnimation),n&&(Fe?Fe.progress(1):n.paused()?T||$u(n,M.direction<0,1):$u(n,n.reversed()))},M.labelToScroll=function(e){return n&&n.labels&&(me||M.refresh()||me)+n.labels[e]/n.duration()*ye||0},M.getTrailing=function(e){var t=Z.indexOf(M),n=M.direction>0?Z.slice(0,t).reverse():Z.slice(t+1);return(q(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return M.direction>0?e.end<=me:e.start>=he})},M.update=function(e,t,r){if(!x||r||e){var o=Zd===!0?ze:M.scroll(),c=e?0:(o-me)/ye,u=c<0?0:c>1?1:c||0,p=M.progress,h,g,b,D,O,ee,te,ne;if(t&&(pe=fe,fe=x?ce():o,v&&(Pe=Ne,Ne=n&&!T?n.totalProgress():u)),m&&d&&!uu&&!Mu&&Fu&&(!u&&me<o+(o-pe)/(Nu()-cu)*m?u=1e-4:u===1&&he>o+(o-pe)/(Nu()-cu)*m&&(u=.9999)),u!==p&&M.enabled){if(h=M.isActive=!!u&&u<1,g=!!p&&p<1,ee=h!==g,O=ee||!!u!=!!p,M.direction=u>p?1:-1,M.progress=u,O&&!uu&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!ee&&j[b+1]!==`none`&&j[b+1]||j[b],ne=n&&(D===`complete`||D===`reset`||D in n))),C&&(ee||ne)&&(ne||l||!n)&&(J(C)?C(M):M.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Fe&&!uu&&!Mu?(Fe._dp._time-Fe._start!==Fe._time&&Fe.render(Fe._dp._time-Fe._start),Fe.resetTo?Fe.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Fe.vars.totalProgress=u,Fe.invalidate().restart())):n&&n.totalProgress(u,!!(uu&&(oe||e)))),d){if(e&&f&&(Se.style[f+w.os2]=De),!k)we(Uu(Te+Ee*u));else if(O){if(te=!e&&u>p&&he+1>o&&o+1>=Zu(E,w),y){if(!e&&(h||te)){var re=bd(d,!0),ie=o-me;bf(d,K,re.top+(w===Gl?ie:0)+gd,re.left+(w===Gl?0:ie)+gd)}else bf(d,Se)}mf(h||te?xe:I),Ae&&u<1&&h||we(Te+(u===1&&!te?Ee:0))}}v&&!le.tween&&!uu&&!Mu&&Re.restart(!0),a&&(ee||_&&u&&(u<1||!ju))&&ou(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(M),O&&!uu?(T&&(ne&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(M)),(ee||!ju)&&(s&&ee&&ed(M,s),A[b]&&ed(M,A[b]),_&&(u===1?M.kill(!1,1):A[b]=0),ee||(b=u===1?1:3,A[b]&&ed(M,A[b]))),S&&!h&&Math.abs(M.getVelocity())>(Y(S)?S:2500)&&($u(M.callbackAnimation),Fe?Fe.progress(1):$u(n,D===`reverse`?1:!u,1))):T&&i&&!uu&&i(M)}if(je){var ae=x?o/x.duration()*(x._caScrollDist||0):o;ke(ae+ +!!P._isFlipped),je(ae)}Ve&&Ve(-o/x.duration()*(x._caScrollDist||0))}},M.enable=function(t,n){M.enabled||(M.enabled=!0,Dd(E,`resize`,Vd),O||Dd(E,`scroll`,zd),ne&&Dd(e,`refreshInit`,ne),t!==!1&&(M.progress=se=0,fe=pe=ae=ce()),n!==!1&&M.refresh())},M.getTween=function(e){return e&&le?le.tween:Fe},M.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}M.refresh(!1,!1,{start:Ru(e,n&&!!M._startClamp),end:Ru(t,n&&!!M._endClamp)},r),M.update()},M.adjustPinSpacing=function(e){if(Oe&&e){var t=Oe.indexOf(w.d)+1;Oe[t]=parseFloat(Oe[t])+e+gd,Oe[1]=parseFloat(Oe[1])+e+gd,mf(Oe)}},M.disable=function(t,n){if(t!==!1&&M.revert(!0,!0),M.enabled&&(M.enabled=M.isActive=!1,n||Fe&&Fe.pause(),ze=0,ue&&(ue.uncache=1),ne&&Od(e,`refreshInit`,ne),Re&&(Re.pause(),le.tween&&le.tween.kill()&&(le.tween=0)),!O)){for(var r=Z.length;r--;)if(Z[r].scroller===E&&Z[r]!==M)return;Od(E,`resize`,Vd),O||Od(E,`scroll`,zd)}},M.kill=function(e,r){M.disable(e,r),Fe&&!r&&Fe.kill(),o&&delete Id[o];var i=Z.indexOf(M);i>=0&&Z.splice(i,1),i===pu&&of>0&&pu--,i=0,Z.forEach(function(e){return e.scroller===M.scroller&&(i=1)}),i||Zd||(M.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ge&&[ge,N,P,F].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),sf===M&&(sf=0),d&&(ue&&(ue.uncache=1),i=0,Z.forEach(function(e){return e.pin===d&&i++}),i||(ue.spacer=0)),t.onKill&&t.onKill(M)},Z.push(M),M.enable(!1,!1),He&&He(M),n&&n.add&&!ye){var Ke=M.update;M.update=function(){M.update=Ke,U.cache++,me||he||M.refresh()},W.delayedCall(.01,M.update),ye=.01,me=he=0}else M.refresh();d&&ef()},e.register=function(t){return tu||=(W=t||Gu(),Wu()&&window.document&&e.enable(),Iu),tu},e.defaults=function(e){if(e)for(var t in e)jd[t]=e[t];return jd},e.disable=function(e,t){Iu=0,Z.forEach(function(n){return n[t?`kill`:`disable`](e)}),Od(G,`wheel`,zd),Od(nu,`scroll`,zd),clearInterval(lu),Od(nu,`touchcancel`,Hu),Od(K,`touchstart`,Hu),Ed(Od,nu,`pointerdown,touchstart,mousedown`,Bu),Ed(Od,nu,`pointerup,touchend,mouseup`,Vu),au.kill(),Qu(Od);for(var n=0;n<U.length;n+=3)kd(Od,U[n],U[n+1]),kd(Od,U[n],U[n+2])},e.enable=function(){if(G=window,nu=document,ru=nu.documentElement,K=nu.body,W){if(ou=W.utils.toArray,su=W.utils.clamp,Tu=W.core.context||Hu,vu=W.core.suppressOverwrites||Hu,Eu=G.history.scrollRestoration||`auto`,af=G.pageYOffset||0,W.core.globals(`ScrollTrigger`,e),K){Iu=1,Du=document.createElement(`div`),Du.style.height=`100vh`,Du.style.position=`absolute`,tf(),zu(),eu.register(W),e.isTouch=eu.isTouch,wu=eu.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),xu=eu.isTouch===1,Dd(G,`wheel`,zd),iu=[G,nu,ru,K],W.matchMedia?(e.matchMedia=function(e){var t=W.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},W.addEventListener(`matchMediaInit`,function(){Jd(),Yd()}),W.addEventListener(`matchMediaRevert`,function(){return qd()}),W.addEventListener(`matchMedia`,function(){rf(0,1),Gd(`matchMedia`)}),W.matchMedia().add(`(orientation: portrait)`,function(){return Bd(),Bd})):console.warn(`Requires GSAP 3.11.0 or later`),Bd(),Dd(nu,`scroll`,zd);var t=K.hasAttribute(`style`),n=K.style,r=n.borderTopStyle,i=W.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=bd(K),Gl.m=Math.round(a.top+Gl.sc())||0,Wl.m=Math.round(a.left+Wl.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(K.setAttribute(`style`,``),K.removeAttribute(`style`)),lu=setInterval(Rd,250),W.delayedCall(.5,function(){return Mu=0}),Dd(nu,`touchcancel`,Hu),Dd(K,`touchstart`,Hu),Ed(Dd,nu,`pointerdown,touchstart,mousedown`,Bu),Ed(Dd,nu,`pointerup,touchend,mouseup`,Vu),fu=W.utils.checkPrefix(`transform`),uf.push(fu),tu=Nu(),au=W.delayedCall(.2,rf).pause(),gu=[nu,`visibilitychange`,function(){var e=G.innerWidth,t=G.innerHeight;nu.hidden?(mu=e,hu=t):(mu!==e||hu!==t)&&Vd()},nu,`DOMContentLoaded`,rf,G,`load`,rf,G,`resize`,Vd],Qu(Dd),Z.forEach(function(e){return e.enable(0,1)}),o=0;o<U.length;o+=3)kd(Od,U[o],U[o+1]),kd(Od,U[o],U[o+2])}else nu&&nu.addEventListener(`DOMContentLoaded`,function t(){e.enable(),nu.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(ju=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(lu)||(lu=n)&&setInterval(Rd,n),`ignoreMobileResize`in t&&(xu=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(Qu(Od)||Qu(Dd,t.autoRefreshEvents||`none`),yu=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=Kl(e),r=U.indexOf(n),i=Ku(n);~r&&U.splice(r,i?6:2),t&&(i?Ml.unshift(G,t,K,t,ru,t):Ml.unshift(n,t))},e.clearMatchMedia=function(e){Z.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(q(e)?Kl(e):e).getBoundingClientRect(),i=r[n?od:sd]*t||0;return n?r.right-i>0&&r.left+i<G.innerWidth:r.bottom-i>0&&r.top+i<G.innerHeight},e.positionInViewport=function(e,t,n){q(e)&&(e=Kl(e));var r=e.getBoundingClientRect(),i=r[n?od:sd],a=t==null?i/2:t in Md?Md[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/G.innerWidth:(r.top+a)/G.innerHeight},e.killAll=function(e){if(Z.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=Hd.killAll||[];Hd={},t.forEach(function(e){return e()})}},e}();Q.version=`3.15.0`,Q.saveStyles=function(e){return e?ou(e).forEach(function(e){if(e&&e.style){var t=Kd.indexOf(e);t>=0&&Kd.splice(t,5),Kd.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),W.core.getCache(e),Tu())}}):Kd},Q.revert=function(e,t){return Yd(!e,t)},Q.create=function(e,t){return new Q(e,t)},Q.refresh=function(e){return e?Vd(!0):(tu||Q.register())&&rf(!0)},Q.update=function(e){return++U.cache&&cf(e===!0?2:0)},Q.clearScrollMemory=Xd,Q.maxScroll=function(e,t){return Zu(e,t?Wl:Gl)},Q.getScrollFunc=function(e,t){return Jl(Kl(e),t?Wl:Gl)},Q.getById=function(e){return Id[e]},Q.getAll=function(){return Z.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Q.isScrolling=function(){return!!Fu},Q.snapDirectional=wd,Q.addEventListener=function(e,t){var n=Hd[e]||(Hd[e]=[]);~n.indexOf(t)||n.push(t)},Q.removeEventListener=function(e,t){var n=Hd[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Q.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=W.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&J(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return J(a)&&(a=a(),Dd(Q,`refresh`,function(){return a=t.batchMax()})),ou(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Q.create(t))}),n};var wf=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Tf=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(eu.isTouch?` pinch-zoom`:``):`none`,t===ru&&e(K,n)},Ef={auto:1,scroll:1},Df=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||W.core.getCache(i),o=Nu(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==K&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Ef[(s=_d(i)).overflowY]||Ef[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!Ku(i)&&(Ef[(s=_d(i)).overflowY]||Ef[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},Of=function(e,t,n,r){return eu.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Df,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Dd(nu,eu.eventTypes[0],jf,!1,!0)},onDisable:function(){return Od(nu,eu.eventTypes[0],jf,!0)}})},kf=/(input|label|select|textarea)/i,Af,jf=function(e){var t=kf.test(e.target.tagName);(t||Af)&&(e._gsapAllow=!0,Af=t)},Mf=function(e){X(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=Kl(e.target)||ru,l=W.core.globals().ScrollSmoother,u=l&&l.get(),d=wu&&(e.content&&Kl(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=Jl(c,Gl),p=Jl(c,Wl),m=1,h=(eu.isTouch&&G.visualViewport?G.visualViewport.scale*G.visualViewport.width:G.outerWidth)/G.innerWidth,g=0,_=J(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=Of(c,e.type,!0,i),x=function(){return y=!1},S=Hu,C=Hu,w=function(){s=Zu(c,Gl),C=su(+!!wu,s),n&&(S=su(0,Zu(c,Wl))),v=Qd},T=function(){d._gsap.y=Uu(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=Uu(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=Uu((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=U.cache,cf()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&W.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return wu&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=Uu((G.visualViewport&&G.visualViewport.scale||1)/h),D.pause(),e!==m&&Tf(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=Qd},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{U.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=wf(p,i,o,Zu(c,Wl)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=wf(f,i,o,Zu(c,Gl)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(wu&&D.vars.scrollY>=s||i>=s-1)&&W.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),Nu()-g>1e3&&(v=0,g=Nu())},e.onChange=function(e,t,r,i,a){if(Qd!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&cf()},e.onEnable=function(){Tf(c,!n&&`x`),Q.addEventListener(`refresh`,j),Dd(G,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){Tf(c,!0),Od(G,`resize`,j),Q.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new eu(e),o.iOS=wu,wu&&!f()&&f(1),wu&&W.ticker.add(Hu),A=o._dc,D=W.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:xf(f,f(),function(){return D.pause()})},onUpdate:cf,onComplete:A.vars.onComplete}),o};Q.sort=function(e){if(J(e))return Z.sort(e);var t=G.pageYOffset||0;return Q.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+G.innerHeight}),Z.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Q.observe=function(e){return new eu(e)},Q.normalizeScroll=function(e){if(e===void 0)return bu;if(e===!0&&bu)return bu.enable();if(e===!1){bu&&bu.kill(),bu=e;return}var t=e instanceof eu?e:Mf(e);return bu&&bu.target===t.target&&bu.kill(),Ku(t.target)&&(bu=t),t},Q.core={_getVelocityProp:Yl,_inputObserver:Of,_scrollers:U,_proxies:Ml,bridge:{ss:function(){Fu||Gd(`scrollStart`),Fu=Nu()},ref:function(){return uu}}},Gu()&&W.registerPlugin(Q),H.registerPlugin(Q);var Nf=[{id:`discover`,category:`DISCOVER`,title:`Find the right opportunities`,description:`Discover businesses, products, suppliers, buyers, industries, and new markets.`,icon:gr,details:[`Businesses & Suppliers`,`Products & Services`,`Buyers & Opportunities`,`Industry Discovery`,`Global Markets`]},{id:`connect`,category:`CONNECT`,title:`Build business relationships`,description:`Connect with the right people and turn introductions into meaningful business relationships.`,icon:Jr,details:[`Business Network`,`Direct Communication`,`Partnerships`,`Business Requests`,`Relationship Management`]},{id:`engage`,category:`ENGAGE`,title:`Turn conversations into opportunities`,description:`Keep every enquiry, conversation, requirement, and follow-up connected.`,icon:Ar,details:[`Business Enquiries`,`CRM`,`Conversations`,`Follow-ups`,`Sales Pipeline`]},{id:`trade`,category:`TRADE`,title:`Move from opportunity to trade`,description:`Manage quotations, negotiations, trade opportunities, and commercial workflows in one place.`,icon:Xn,details:[`Buy Requests`,`Sell Offers`,`Quotations`,`Negotiations`,`Import & Export`,`Trade Documents`]},{id:`transact`,category:`TRANSACT`,title:`Complete the business transaction`,description:`Keep orders, payments, deliveries, and transaction information connected to the relationship.`,icon:vr,details:[`Orders`,`Payments`,`Transaction Records`,`Delivery Tracking`,`Business Documents`]},{id:`grow`,category:`GROW`,title:`Turn every transaction into growth`,description:`Use business intelligence and relationship history to identify what comes next.`,icon:Kr,details:[`Business Intelligence`,`Relationship Memory`,`Performance Insights`,`Customer Retention`,`New Opportunities`]}],Pf=()=>{let e=(0,_.useRef)(null);(0,_.useEffect)(()=>{let t=H.context(()=>{H.timeline({scrollTrigger:{trigger:`.platform-header`,start:`top 85%`,toggleActions:`play none none none`,once:!0}}).fromTo(`.platform-main-heading`,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:`power2.out`,clearProps:`all`}).fromTo(`.platform-subheading`,{opacity:0,y:20},{opacity:1,y:0,duration:.7,ease:`power2.out`,clearProps:`all`},`-=0.45`).fromTo(`.platform-marquee-wrapper`,{opacity:0,y:35},{opacity:1,y:0,duration:.8,ease:`power2.out`},`-=0.4`)},e);return()=>t.revert()},[]);let t=[...Nf,...Nf];return(0,z.jsxs)(`section`,{className:`platform-section`,id:`platform`,ref:e,children:[(0,z.jsx)(`div`,{className:`container platform-container`}),(0,z.jsx)(`div`,{className:`platform-marquee-wrapper`,children:(0,z.jsx)(`div`,{className:`platform-marquee-track`,children:t.map((e,t)=>{let n=e.icon;return(0,z.jsxs)(`div`,{className:`platform-card`,children:[(0,z.jsxs)(`div`,{className:`platform-card-top`,children:[(0,z.jsx)(`div`,{className:`platform-icon-box`,children:(0,z.jsx)(n,{size:18,strokeWidth:1.75})}),(0,z.jsx)(`span`,{className:`platform-category-label`,children:e.category})]}),(0,z.jsxs)(`div`,{className:`platform-card-body`,children:[(0,z.jsx)(`h3`,{className:`platform-card-title`,children:e.title}),(0,z.jsx)(`p`,{className:`platform-card-desc`,children:e.description}),(0,z.jsx)(`div`,{className:`platform-divider`}),(0,z.jsx)(`ul`,{className:`platform-details-list`,children:e.details.map((e,t)=>(0,z.jsxs)(`li`,{className:`platform-detail-item`,children:[(0,z.jsx)(`span`,{className:`platform-check-wrap`,children:(0,z.jsx)(cr,{size:13,strokeWidth:2.5})}),(0,z.jsx)(`span`,{className:`platform-detail-text`,children:e})]},t))})]}),(0,z.jsx)(`div`,{className:`platform-card-footer`,children:(0,z.jsxs)(`a`,{href:`#${e.id}`,className:`platform-explore-btn`,children:[(0,z.jsx)(`span`,{children:`Explore`}),(0,z.jsx)(Qn,{size:14,className:`platform-explore-arrow`})]})})]},`${e.id}-${t}`)})})})]})};H.registerPlugin(Q);var Ff=()=>{let e=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let t=H.context(()=>{H.timeline({scrollTrigger:{trigger:`.kf-header`,start:`top 85%`,toggleActions:`play none none none`,once:!0}}).fromTo(`.kf-badge`,{opacity:0,y:20},{opacity:1,y:0,duration:.6,ease:`power2.out`,clearProps:`all`}).fromTo(`.kf-headline`,{opacity:0,y:25},{opacity:1,y:0,duration:.7,ease:`power2.out`,clearProps:`all`},`-=0.4`).fromTo(`.kf-subtext`,{opacity:0,y:20},{opacity:1,y:0,duration:.7,ease:`power2.out`,clearProps:`all`},`-=0.5`),H.fromTo(`.kf-card`,{opacity:0,y:35},{opacity:1,y:0,duration:.65,stagger:.1,ease:`power2.out`,clearProps:`all`,scrollTrigger:{trigger:`.kf-grid-6`,start:`top 82%`,toggleActions:`play none none none`,once:!0}})},e);return()=>t.revert()},[]),(0,z.jsx)(`section`,{className:`kf-section`,id:`features`,ref:e,children:(0,z.jsxs)(`div`,{className:`kf-container`,children:[(0,z.jsxs)(`div`,{className:`kf-header`,children:[(0,z.jsxs)(`div`,{className:`kf-badge`,children:[(0,z.jsx)(`svg`,{className:`kf-star-icon`,width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,z.jsx)(`polygon`,{points:`12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2`})}),(0,z.jsx)(`span`,{children:`Business Relationship & Trade Network`})]}),(0,z.jsx)(`h2`,{className:`kf-headline`,children:`Built for connection, trade, and growth.`}),(0,z.jsx)(`p`,{className:`kf-subtext`,children:`HynaBiz brings businesses, relationships, opportunities, and transactions together in one connected business infrastructure.`})]}),(0,z.jsxs)(`div`,{className:`kf-grid-6`,children:[(0,z.jsxs)(`div`,{className:`kf-card`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsxs)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,z.jsx)(`defs`,{children:(0,z.jsx)(`pattern`,{id:`dotPatternMap`,x:`0`,y:`0`,width:`8`,height:`8`,patternUnits:`userSpaceOnUse`,children:(0,z.jsx)(`circle`,{cx:`2`,cy:`2`,r:`1`,fill:`#71717A`,opacity:`0.65`})})}),(0,z.jsxs)(`g`,{fill:`url(#dotPatternMap)`,children:[(0,z.jsx)(`path`,{d:`M25,22 Q45,18 70,28 Q90,42 80,70 Q70,85 55,90 Q40,85 35,65 Q25,48 25,22 Z`}),(0,z.jsx)(`path`,{d:`M40,28 Q65,20 85,35 Q95,55 85,78 Q65,90 50,84 Q30,68 40,28 Z`}),(0,z.jsx)(`path`,{d:`M75,18 Q105,14 115,32 Q105,48 90,45 Q75,38 75,18 Z`}),(0,z.jsx)(`path`,{d:`M75,95 Q100,100 105,120 Q100,150 85,165 Q75,150 70,128 Q68,110 75,95 Z`}),(0,z.jsx)(`path`,{d:`M150,22 Q180,18 185,42 Q175,60 160,60 Q145,50 150,22 Z`}),(0,z.jsx)(`path`,{d:`M145,68 Q185,65 190,95 Q185,138 165,155 Q150,132 142,100 Q140,80 145,68 Z`}),(0,z.jsx)(`path`,{d:`M190,18 Q240,14 285,28 Q305,50 295,80 Q265,90 240,75 Q215,80 200,55 Q185,38 190,18 Z`}),(0,z.jsx)(`path`,{d:`M260,118 Q295,114 300,138 Q285,155 260,150 Q250,138 260,118 Z`}),(0,z.jsx)(`circle`,{cx:`280`,cy:`95`,r:`3`,fill:`#A1A1AA`}),(0,z.jsx)(`circle`,{cx:`295`,cy:`100`,r:`2.5`,fill:`#A1A1AA`}),(0,z.jsx)(`circle`,{cx:`235`,cy:`122`,r:`2`,fill:`#A1A1AA`})]}),(0,z.jsx)(`circle`,{cx:`170`,cy:`85`,r:`45`,stroke:`#00C2FF`,strokeWidth:`1`,strokeDasharray:`3 3`,opacity:`0.35`}),(0,z.jsx)(`circle`,{cx:`170`,cy:`85`,r:`2`,fill:`#00C2FF`}),(0,z.jsx)(`circle`,{cx:`170`,cy:`85`,r:`75`,stroke:`#3F3F46`,strokeWidth:`0.8`,strokeDasharray:`4 4`,opacity:`0.4`}),(0,z.jsx)(`circle`,{cx:`85`,cy:`55`,r:`3`,fill:`#00C2FF`}),(0,z.jsx)(`circle`,{cx:`85`,cy:`55`,r:`7`,stroke:`#00C2FF`,strokeWidth:`0.8`,opacity:`0.5`}),(0,z.jsx)(`circle`,{cx:`225`,cy:`45`,r:`3`,fill:`#FACC15`}),(0,z.jsx)(`circle`,{cx:`225`,cy:`45`,r:`7`,stroke:`#FACC15`,strokeWidth:`0.8`,opacity:`0.5`})]})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#00C2FF`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,z.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,z.jsx)(`line`,{x1:`2`,y1:`12`,x2:`22`,y2:`12`}),(0,z.jsx)(`path`,{d:`M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z`})]})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Discover Businesses`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Find the right businesses, buyers, suppliers, products, and markets faster.`})]})]}),(0,z.jsxs)(`div`,{className:`kf-card`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsx)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,z.jsxs)(`g`,{transform:`translate(170, 85)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`38`,stroke:`#52525B`,strokeWidth:`1.2`,strokeDasharray:`2 3`,opacity:`0.7`}),(0,z.jsx)(`ellipse`,{cx:`0`,cy:`0`,rx:`38`,ry:`16`,stroke:`#3F3F46`,strokeWidth:`1`,opacity:`0.6`}),(0,z.jsx)(`ellipse`,{cx:`0`,cy:`0`,rx:`16`,ry:`38`,stroke:`#3F3F46`,strokeWidth:`1`,opacity:`0.6`}),(0,z.jsx)(`line`,{x1:`-28`,y1:`-26`,x2:`-62`,y2:`-45`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`28`,y1:`-26`,x2:`65`,y2:`-42`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`38`,y1:`0`,x2:`75`,y2:`8`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`26`,y1:`28`,x2:`58`,y2:`50`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`-26`,y1:`28`,x2:`-58`,y2:`50`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`-38`,y1:`0`,x2:`-72`,y2:`5`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsxs)(`g`,{transform:`translate(-68, -48)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`1`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`-2`,r:`3`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`}),(0,z.jsx)(`path`,{d:`M-4 6 C-4 2 4 2 4 6`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`})]}),(0,z.jsxs)(`g`,{transform:`translate(70, -44)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`-2`,r:`3`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`}),(0,z.jsx)(`path`,{d:`M-4 6 C-4 2 4 2 4 6`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`})]}),(0,z.jsxs)(`g`,{transform:`translate(80, 10)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`1`}),(0,z.jsx)(`rect`,{x:`-4`,y:`-4`,width:`8`,height:`8`,rx:`2`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`})]}),(0,z.jsxs)(`g`,{transform:`translate(62, 54)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`3`,fill:`#FACC15`})]}),(0,z.jsxs)(`g`,{transform:`translate(-62, 54)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`path`,{d:`M-3 0 L0 3 L4 -2`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`})]}),(0,z.jsxs)(`g`,{transform:`translate(-76, 5)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`12`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`1`}),(0,z.jsx)(`rect`,{x:`-4`,y:`-5`,width:`8`,height:`10`,rx:`1.5`,stroke:`#D4D4D8`,strokeWidth:`1`,fill:`none`})]})]})})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#00C2FF`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,z.jsx)(`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),(0,z.jsx)(`circle`,{cx:`9`,cy:`7`,r:`4`}),(0,z.jsx)(`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}),(0,z.jsx)(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Build Connections`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Turn business discovery into meaningful relationships and long-term partnerships.`})]})]}),(0,z.jsxs)(`div`,{className:`kf-card`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsx)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,z.jsxs)(`g`,{transform:`translate(170, 85)`,children:[(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`28`,fill:`#18181B`,stroke:`#EAB308`,strokeWidth:`1.2`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`48`,stroke:`#EAB308`,strokeWidth:`0.8`,strokeDasharray:`2 3`,opacity:`0.5`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`68`,stroke:`#3F3F46`,strokeWidth:`0.8`,strokeDasharray:`3 4`,opacity:`0.4`}),(0,z.jsx)(`path`,{d:`M2 -10 L-6 0 L0 0 L-2 10 L6 0 L0 0 Z`,fill:`#FACC15`}),(0,z.jsxs)(`g`,{transform:`translate(-72, -35)`,children:[(0,z.jsx)(`rect`,{x:`-14`,y:`-10`,width:`28`,height:`20`,rx:`5`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`path`,{d:`M-6 -2 H6 M-6 2 H2`,stroke:`#A1A1AA`,strokeWidth:`1.2`})]}),(0,z.jsx)(`line`,{x1:`-28`,y1:`-12`,x2:`-58`,y2:`-28`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsxs)(`g`,{transform:`translate(74, -35)`,children:[(0,z.jsx)(`rect`,{x:`-14`,y:`-10`,width:`28`,height:`20`,rx:`5`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`1`}),(0,z.jsx)(`text`,{x:`0`,y:`4`,textAnchor:`middle`,fill:`#00C2FF`,fontSize:`9`,fontWeight:`bold`,children:`RFQ`})]}),(0,z.jsx)(`line`,{x1:`28`,y1:`-12`,x2:`60`,y2:`-28`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsxs)(`g`,{transform:`translate(72, 38)`,children:[(0,z.jsx)(`rect`,{x:`-14`,y:`-10`,width:`28`,height:`20`,rx:`5`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`0`,r:`3`,fill:`#22C55E`})]}),(0,z.jsx)(`line`,{x1:`24`,y1:`18`,x2:`58`,y2:`30`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsxs)(`g`,{transform:`translate(-72, 38)`,children:[(0,z.jsx)(`rect`,{x:`-14`,y:`-10`,width:`28`,height:`20`,rx:`5`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`path`,{d:`M-4 0 L-1 3 L4 -3`,stroke:`#FACC15`,strokeWidth:`1.2`,fill:`none`})]}),(0,z.jsx)(`line`,{x1:`-24`,y1:`18`,x2:`-58`,y2:`30`,stroke:`#52525B`,strokeWidth:`1`,strokeDasharray:`2 2`})]})})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`#EAB308`,stroke:`#CA8A04`,strokeWidth:`1`,children:(0,z.jsx)(`polygon`,{points:`13 2 3 14 12 14 11 22 21 10 12 10 13 2`})})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Capture Opportunities`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Stay connected to enquiries, requests, opportunities, and important business activity.`})]})]}),(0,z.jsxs)(`div`,{className:`kf-card`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsx)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,z.jsxs)(`g`,{transform:`translate(170, 85)`,children:[(0,z.jsx)(`rect`,{x:`-120`,y:`-22`,width:`60`,height:`44`,rx:`8`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`text`,{x:`-90`,y:`-3`,textAnchor:`middle`,fill:`#A1A1AA`,fontSize:`8`,fontWeight:`600`,children:`ENQUIRY`}),(0,z.jsx)(`text`,{x:`-90`,y:`11`,textAnchor:`middle`,fill:`#00C2FF`,fontSize:`9`,fontWeight:`bold`,children:`RFQ`}),(0,z.jsx)(`path`,{d:`M-55 -8 H-15 M-20 -13 L-15 -8 L-20 -3`,stroke:`#00C2FF`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,z.jsx)(`rect`,{x:`-12`,y:`-22`,width:`60`,height:`44`,rx:`8`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`1.2`}),(0,z.jsx)(`text`,{x:`18`,y:`-3`,textAnchor:`middle`,fill:`#A1A1AA`,fontSize:`8`,fontWeight:`600`,children:`ORDER`}),(0,z.jsx)(`text`,{x:`18`,y:`11`,textAnchor:`middle`,fill:`#FACC15`,fontSize:`9`,fontWeight:`bold`,children:`TRADE`}),(0,z.jsx)(`path`,{d:`M52 -8 H90 M85 -13 L90 -8 L85 -3`,stroke:`#00C2FF`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,z.jsx)(`rect`,{x:`94`,y:`-22`,width:`60`,height:`44`,rx:`8`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1`}),(0,z.jsx)(`text`,{x:`124`,y:`-3`,textAnchor:`middle`,fill:`#A1A1AA`,fontSize:`8`,fontWeight:`600`,children:`SETTLE`}),(0,z.jsx)(`text`,{x:`124`,y:`11`,textAnchor:`middle`,fill:`#22C55E`,fontSize:`9`,fontWeight:`bold`,children:`DONE`}),(0,z.jsx)(`path`,{d:`M124 28 C124 52 -90 52 -90 28`,stroke:`#3F3F46`,strokeWidth:`1`,strokeDasharray:`3 3`,fill:`none`}),(0,z.jsx)(`circle`,{cx:`17`,cy:`46`,r:`3`,fill:`#00C2FF`})]})})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#00C2FF`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,z.jsx)(`path`,{d:`m16 3 4 4-4 4`}),(0,z.jsx)(`path`,{d:`M20 7H4`}),(0,z.jsx)(`path`,{d:`m8 21-4-4 4-4`}),(0,z.jsx)(`path`,{d:`M4 17h16`})]})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Manage Trade`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Move from enquiry to quotation, negotiation, transaction, and delivery in one workflow.`})]})]}),(0,z.jsxs)(`div`,{className:`kf-card`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsx)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,z.jsxs)(`g`,{transform:`translate(170, 85)`,children:[(0,z.jsx)(`line`,{x1:`-120`,y1:`45`,x2:`120`,y2:`45`,stroke:`#27272A`,strokeWidth:`1`}),(0,z.jsx)(`line`,{x1:`-120`,y1:`15`,x2:`120`,y2:`15`,stroke:`#27272A`,strokeWidth:`1`,strokeDasharray:`2 3`}),(0,z.jsx)(`line`,{x1:`-120`,y1:`-15`,x2:`120`,y2:`-15`,stroke:`#27272A`,strokeWidth:`1`,strokeDasharray:`2 3`}),(0,z.jsx)(`line`,{x1:`-120`,y1:`-45`,x2:`120`,y2:`-45`,stroke:`#27272A`,strokeWidth:`1`,strokeDasharray:`2 3`}),(0,z.jsx)(`defs`,{children:(0,z.jsxs)(`linearGradient`,{id:`growthGradient`,x1:`0%`,y1:`0%`,x2:`0%`,y2:`100%`,children:[(0,z.jsx)(`stop`,{offset:`0%`,stopColor:`#00C2FF`,stopOpacity:`0.25`}),(0,z.jsx)(`stop`,{offset:`100%`,stopColor:`#00C2FF`,stopOpacity:`0`})]})}),(0,z.jsx)(`path`,{d:`M-110 40 Q-70 30 -30 10 T50 -20 T115 -48 L115 45 L-110 45 Z`,fill:`url(#growthGradient)`}),(0,z.jsx)(`path`,{d:`M-110 40 Q-70 30 -30 10 T50 -20 T115 -48`,stroke:`#00C2FF`,strokeWidth:`2.5`,fill:`none`}),(0,z.jsx)(`circle`,{cx:`-30`,cy:`10`,r:`3.5`,fill:`#18181B`,stroke:`#00C2FF`,strokeWidth:`2`}),(0,z.jsx)(`circle`,{cx:`50`,cy:`-20`,r:`3.5`,fill:`#18181B`,stroke:`#FACC15`,strokeWidth:`2`}),(0,z.jsx)(`circle`,{cx:`115`,cy:`-48`,r:`4.5`,fill:`#00C2FF`,stroke:`#FFFFFF`,strokeWidth:`1.5`}),(0,z.jsxs)(`g`,{transform:`translate(65, -52)`,children:[(0,z.jsx)(`rect`,{x:`-18`,y:`-10`,width:`36`,height:`18`,rx:`4`,fill:`#00C2FF`}),(0,z.jsx)(`text`,{x:`0`,y:`3`,textAnchor:`middle`,fill:`#000000`,fontSize:`9`,fontWeight:`800`,children:`+148%`})]})]})})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#00C2FF`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,z.jsx)(`line`,{x1:`18`,y1:`20`,x2:`18`,y2:`10`}),(0,z.jsx)(`line`,{x1:`12`,y1:`20`,x2:`12`,y2:`4`}),(0,z.jsx)(`line`,{x1:`6`,y1:`20`,x2:`6`,y2:`14`})]})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Grow with Intelligence`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Use connected business data and relationship insights to discover what comes next.`})]})]}),(0,z.jsxs)(`div`,{className:`kf-card kf-card-trust-feature`,children:[(0,z.jsx)(`div`,{className:`kf-card-graphic`,children:(0,z.jsx)(`svg`,{viewBox:`0 0 340 170`,className:`kf-svg-graphic`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,z.jsxs)(`g`,{transform:`translate(170, 85)`,children:[(0,z.jsx)(`path`,{d:`M0 -55 L45 -35 V0 C45 35 0 55 0 55 C0 55 -45 35 -45 0 V-35 Z`,fill:`#18181B`,stroke:`#52525B`,strokeWidth:`1.2`}),(0,z.jsx)(`path`,{d:`M0 -45 L35 -30 V0 C35 28 0 44 0 44 C0 44 -35 28 -35 0 V-30 Z`,stroke:`#EAB308`,strokeWidth:`1`,strokeDasharray:`3 2`,opacity:`0.7`}),(0,z.jsx)(`circle`,{cx:`0`,cy:`2`,r:`18`,fill:`radial-gradient(circle, #27272A, #09090B)`,stroke:`#FACC15`,strokeWidth:`1.8`}),(0,z.jsx)(`path`,{d:`M-6 2 L-1 7 L7 -3`,stroke:`#FACC15`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`}),(0,z.jsx)(`line`,{x1:`-55`,y1:`-20`,x2:`-80`,y2:`-28`,stroke:`#3F3F46`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`55`,y1:`-20`,x2:`80`,y2:`-28`,stroke:`#3F3F46`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`-55`,y1:`15`,x2:`-75`,y2:`25`,stroke:`#3F3F46`,strokeWidth:`1`,strokeDasharray:`2 2`}),(0,z.jsx)(`line`,{x1:`55`,y1:`15`,x2:`75`,y2:`25`,stroke:`#3F3F46`,strokeWidth:`1`,strokeDasharray:`2 2`})]})})}),(0,z.jsxs)(`div`,{className:`kf-card-content`,children:[(0,z.jsxs)(`div`,{className:`kf-card-title-row`,children:[(0,z.jsx)(`span`,{className:`kf-card-icon`,children:(0,z.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#EAB308`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,z.jsx)(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),(0,z.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]})}),(0,z.jsx)(`h3`,{className:`kf-card-title`,children:`Build Trust`})]}),(0,z.jsx)(`p`,{className:`kf-card-desc`,children:`Create transparent business relationships with structured profiles and clear information.`}),(0,z.jsxs)(`div`,{className:`kf-trust-badge-pill`,children:[(0,z.jsx)(`div`,{className:`kf-badge-circle-sm`,children:(0,z.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,children:[(0,z.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`,stroke:`#EAB308`,strokeWidth:`2`}),(0,z.jsx)(`path`,{d:`M8 12.5L10.5 15L16 9.5`,stroke:`#FACC15`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),(0,z.jsx)(`span`,{className:`kf-trust-badge-label`,children:`Verified Business Network`})]})]})]})]})]})})},If=()=>(0,z.jsxs)(`main`,{children:[(0,z.jsx)(pl,{}),(0,z.jsx)(Pf,{}),(0,z.jsx)(Ff,{})]}),Lf=()=>(0,z.jsx)(`svg`,{width:`0`,height:`0`,style:{position:`absolute`,width:0,height:0},children:(0,z.jsxs)(`defs`,{children:[(0,z.jsxs)(`filter`,{id:`bump`,children:[(0,z.jsx)(`feTurbulence`,{result:`noise`,numOctaves:`3`,baseFrequency:`0.7`,type:`fractalNoise`}),(0,z.jsx)(`feSpecularLighting`,{in:`noise`,result:`specular`,lightingColor:`#fffffc`,specularExponent:`25`,specularConstant:`0.8`,surfaceScale:`0.15`,children:(0,z.jsx)(`fePointLight`,{z:`210`,y:`100`,x:`100`})}),(0,z.jsx)(`feComposite`,{result:`noise2`,operator:`in`,in:`specular`,in2:`SourceGraphic`}),(0,z.jsx)(`feBlend`,{mode:`screen`,in2:`noise2`,in:`SourceGraphic`})]}),(0,z.jsx)(`pattern`,{id:`hatchCyan`,patternUnits:`userSpaceOnUse`,width:`6`,height:`6`,patternTransform:`rotate(45)`,children:(0,z.jsx)(`line`,{x1:`0`,y1:`0`,x2:`0`,y2:`6`,stroke:`#00C2FF`,strokeWidth:`1.5`,strokeOpacity:`0.55`})})]})}),Rf=()=>{let[e,t]=(0,_.useState)(0),[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(!1),[o,s]=(0,_.useState)({faster:0,conversion:0,businesses:0,uptime:0}),c=(0,_.useRef)(null),[l,u]=(0,_.useState)(!0),d=(0,_.useRef)(null);(0,_.useEffect)(()=>{document.title=`HYNA Biz CRM`;let e=document.querySelector(`link[rel*='icon']`);e||(e=document.createElement(`link`),e.rel=`shortcut icon`,document.getElementsByTagName(`head`)[0].appendChild(e)),e.href=`/hynabiz-logo.png`},[]),(0,_.useEffect)(()=>{let e=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!i){a(!0);let e=0,t=setInterval(()=>{e++;let n=e/60;s({faster:Math.floor(n*40),conversion:parseFloat((n*2).toFixed(1)),businesses:Math.floor(n*500),uptime:parseFloat((n*99.9).toFixed(1))}),e>=60&&(clearInterval(t),s({faster:40,conversion:2,businesses:500,uptime:99.9}))},30)}},{threshold:.35});return c.current&&e.observe(c.current),()=>e.disconnect()},[i]),(0,_.useEffect)(()=>{let e=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!l){let e=setTimeout(()=>{u(!0)},2400);return()=>clearTimeout(e)}},{threshold:.3});return d.current&&e.observe(d.current),()=>e.disconnect()},[l]);let f=(e,t)=>{e.preventDefault();let n=document.getElementById(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})},p=[{name:`Kaveri Textiles`,industry:`Textiles`,color:`#F5A524`,svg:`<path d="M3 7c3-3 5 3 9 0s6 3 9 0M3 13c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0"/>`},{name:`Marina Foods`,industry:`Food & Beverage`,color:`#FF6B6B`,svg:`<path d="M7 3v8M5 3v5a2 2 0 044 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>`},{name:`Chola Logistics`,industry:`Logistics`,color:`#4DA3FF`,svg:`<path d="M5 5l7 7-7 7M13 5l7 7-7 7"/>`},{name:`Bluewave Studio`,industry:`Design`,color:`#00C2FF`,svg:`<circle cx="12" cy="12" r="9"/><path d="M6 13c2-3 4 3 6 0s4 3 6 0"/>`},{name:`Orbit Clinics`,industry:`Healthcare`,color:`#3DDC97`,svg:`<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/>`},{name:`Sundaram Interiors`,industry:`Interiors`,color:`#C79BFF`,svg:`<path d="M4 20V9l8-6 8 6v11zM10 20v-6h4v6"/>`},{name:`Greenfield Agro`,industry:`Agriculture`,color:`#7BD94C`,svg:`<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>`}],m=[{title:`Lead tracking`,tag:`Leads & Enquiries`,desc:`Capture leads from every channel and never miss a follow-up.`,image:`https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&q=80`},{title:`Deal pipeline`,tag:`Visual Pipelines`,desc:`Drag deals across stages and watch your forecast update live.`,image:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80`},{title:`Smart automation`,tag:`AI Reminders & Triggers`,desc:`Auto-assign leads, send reminders and trigger emails on autopilot.`,image:`https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80`},{title:`Reports & analytics`,tag:`Live Forecasts`,desc:`Live dashboards for revenue, conversion and team performance.`,image:`https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80`},{title:`Email & WhatsApp`,tag:`Omnichannel Inbox`,desc:`Talk to customers from one inbox with full communication history.`,image:`https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1200&q=80`},{title:`Team & permissions`,tag:`Secure Enterprise Roles`,desc:`Roles, shared notes and secure granular access for every member.`,image:`https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80`}],h=[{title:`Connect your data`,desc:`Import contacts from sheets or other CRMs in minutes.`,rot:-15},{title:`Automate your pipeline`,desc:`Set rules once and let HYNA Biz handle routing and reminders.`,rot:5},{title:`Close more deals`,desc:`Track every stage and focus on the deals that matter.`,rot:25}],g=[{name:`Free`,price:`₹0`,period:`/forever`,features:[`1 user`,`Up to 100 contacts`,`Basic lead tracking`],btnText:`Start for free`},{name:`Starter`,price:`₹999`,period:`/user/mo`,features:[`Lead tracking`,`Basic pipeline`,`Email support`],btnText:`Choose plan`},{name:`Growth`,price:`₹2,499`,period:`/user/mo`,features:[`Everything in Starter`,`Automation`,`WhatsApp & email`,`Reports`],popular:!0,btnText:`Choose plan`},{name:`Enterprise`,price:`Custom`,period:``,features:[`Unlimited users`,`Custom integrations`,`Dedicated manager`],btnText:`Contact sales`}];return(0,z.jsxs)(`div`,{className:`crm-page-wrapper`,children:[(0,z.jsx)(Lf,{}),(0,z.jsxs)(`section`,{className:`crm-intro-sec`,id:`intro`,"data-aos":`fade-up`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`span`,{className:`crm-in-kick`,children:`Meet HYNBIZ CRM`}),(0,z.jsxs)(`h2`,{className:`crm-in-h`,children:[`Your whole sales `,(0,z.jsx)(`em`,{children:`pipeline`}),`, in one connected place`]}),(0,z.jsx)(`p`,{className:`crm-in-p`,children:`HYNABIZ brings leads, deals, follow-ups and reports together, so your team always knows who to call next and what to close this week.`})]}),(0,z.jsxs)(`div`,{className:`crm-tks`,"data-aos":`zoom-in`,children:[(0,z.jsx)(`div`,{className:`crm-tkw`,style:{"--r":-9,"--y":`14px`},children:(0,z.jsxs)(`div`,{className:`crm-tk`,style:{"--i":0},children:[(0,z.jsx)(`div`,{className:`crm-tk-h`,children:`LEADS`}),(0,z.jsxs)(`div`,{className:`crm-tk-b`,children:[(0,z.jsx)(`em`,{children:`Capture`}),(0,z.jsx)(`br`,{}),`Every enquiry, one inbox`,(0,z.jsx)(`br`,{}),`Never miss a follow-up`]}),(0,z.jsxs)(`div`,{className:`crm-tk-f`,children:[(0,z.jsxs)(`div`,{className:`crm-tk-n`,children:[`Step `,(0,z.jsx)(`span`,{className:`bold`,children:`01`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bar`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bg crm-holo`})]})}),(0,z.jsx)(`div`,{className:`crm-tkw`,style:{"--r":0,"--y":`-6px`},children:(0,z.jsxs)(`div`,{className:`crm-tk`,style:{"--i":1},children:[(0,z.jsx)(`div`,{className:`crm-tk-h`,children:`DEALS`}),(0,z.jsxs)(`div`,{className:`crm-tk-b`,children:[(0,z.jsx)(`em`,{children:`Pipeline`}),(0,z.jsx)(`br`,{}),`Drag deals across stages`,(0,z.jsx)(`br`,{}),`Live revenue forecasts`]}),(0,z.jsxs)(`div`,{className:`crm-tk-f`,children:[(0,z.jsxs)(`div`,{className:`crm-tk-n`,children:[`Step `,(0,z.jsx)(`span`,{className:`bold`,children:`02`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bar`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bg crm-holo`})]})}),(0,z.jsx)(`div`,{className:`crm-tkw`,style:{"--r":9,"--y":`14px`},children:(0,z.jsxs)(`div`,{className:`crm-tk`,style:{"--i":2},children:[(0,z.jsx)(`div`,{className:`crm-tk-h`,children:`GROWTH`}),(0,z.jsxs)(`div`,{className:`crm-tk-b`,children:[(0,z.jsx)(`em`,{children:`Automate`}),(0,z.jsx)(`br`,{}),`Reminders on autopilot`,(0,z.jsx)(`br`,{}),`Reports that guide you`]}),(0,z.jsxs)(`div`,{className:`crm-tk-f`,children:[(0,z.jsxs)(`div`,{className:`crm-tk-n`,children:[`Step `,(0,z.jsx)(`span`,{className:`bold`,children:`03`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bar`})]}),(0,z.jsx)(`div`,{className:`crm-tk-bg crm-holo`})]})})]})]}),(0,z.jsxs)(`section`,{className:`crm-trust-strip`,"data-aos":`fade-up`,style:{marginTop:`50px`,paddingTop:`60px`,position:`relative`,zIndex:10},children:[(0,z.jsx)(`p`,{style:{marginBottom:`40px`},children:`Trusted by growing B2B teams across India`}),(0,z.jsx)(`div`,{className:`crm-mq`,style:{paddingTop:`100px`,paddingBottom:`30px`,marginTop:`15px`},children:(0,z.jsx)(`div`,{className:`crm-mqt`,children:[...p,...p].map((e,t)=>(0,z.jsxs)(`div`,{className:`crm-lg`,"data-tip":e.industry,style:{"--k":e.color},tabIndex:0,children:[(0,z.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`26`,height:`26`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,dangerouslySetInnerHTML:{__html:e.svg}}),(0,z.jsx)(`b`,{children:e.name})]},t))})})]}),(0,z.jsxs)(`section`,{className:`crm-sec`,id:`features`,children:[(0,z.jsxs)(`div`,{className:`crm-hd`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{children:`Platform`}),(0,z.jsx)(`h2`,{children:`Everything your sales team needs, in one place`})]}),(0,z.jsx)(`div`,{className:`crm-acc aos-animate`,style:{"--theme-c":`#00C2FF`,"--theme-c2":`#1AE5C4`,"--theme-glow":`rgba(0, 194, 255, 0.35)`},children:m.map((n,r)=>{let i=e===r;return(0,z.jsxs)(`div`,{className:`crm-ac ${i?`open`:``}`,onClick:()=>t(r),onMouseEnter:()=>t(r),tabIndex:0,role:`button`,"aria-expanded":i,children:[(0,z.jsx)(`div`,{className:`crm-ac-bg`,style:{backgroundImage:`url(${n.image})`}}),(0,z.jsx)(`div`,{className:`crm-ac-overlay`}),(0,z.jsx)(`span`,{className:`crm-vl`,children:n.title}),(0,z.jsxs)(`div`,{className:`crm-bd`,children:[(0,z.jsx)(`span`,{className:`crm-feat-tag`,children:n.tag}),(0,z.jsx)(`h3`,{children:n.title}),(0,z.jsx)(`p`,{children:n.desc})]})]},r)})})]}),(0,z.jsxs)(`section`,{className:`crm-sec`,id:`how`,children:[(0,z.jsxs)(`div`,{className:`crm-hd`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{children:`Automation`}),(0,z.jsx)(`h2`,{children:`Go live in three simple steps`})]}),(0,z.jsx)(`div`,{className:`crm-gfan`,"data-aos":`fade-up`,children:h.map((e,t)=>(0,z.jsxs)(`div`,{className:`crm-gc`,style:{"--r":e.rot},tabIndex:0,children:[(0,z.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[t===0&&(0,z.jsx)(`path`,{d:`M12 16V4M7 9l5-5 5 5M4 20h16`}),t===1&&(0,z.jsx)(`path`,{d:`M13 2L4 14h7l-1 8 9-12h-7z`}),t===2&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),(0,z.jsx)(`path`,{d:`M8 12l3 3 5-6`})]})]}),(0,z.jsx)(`p`,{children:e.desc}),(0,z.jsxs)(`div`,{className:`crm-gb`,children:[(0,z.jsx)(`i`,{children:t+1}),e.title]})]},t))})]}),(0,z.jsx)(`section`,{className:`crm-sec stats`,ref:c,children:(0,z.jsxs)(`div`,{className:`crm-sg ${i?`fly`:``}`,children:[(0,z.jsx)(`div`,{className:`crm-st`,style:{"--i":0,"--fx":`-170px`,"--fy":`50px`,"--fr":`-14deg`},children:(0,z.jsxs)(`div`,{className:`fl`,children:[(0,z.jsxs)(`b`,{children:[o.faster,`%`]}),(0,z.jsx)(`small`,{children:`Faster follow-ups`})]})}),(0,z.jsx)(`div`,{className:`crm-st`,style:{"--i":1,"--fx":`0px`,"--fy":`-130px`,"--fr":`8deg`},children:(0,z.jsxs)(`div`,{className:`fl`,children:[(0,z.jsxs)(`b`,{children:[o.conversion,`x`]}),(0,z.jsx)(`small`,{children:`Lead conversion`})]})}),(0,z.jsx)(`div`,{className:`crm-st`,style:{"--i":2,"--fx":`0px`,"--fy":`130px`,"--fr":`-8deg`},children:(0,z.jsxs)(`div`,{className:`fl`,children:[(0,z.jsxs)(`b`,{children:[o.businesses,`+`]}),(0,z.jsx)(`small`,{children:`Businesses onboarded`})]})}),(0,z.jsx)(`div`,{className:`crm-st`,style:{"--i":3,"--fx":`170px`,"--fy":`50px`,"--fr":`14deg`},children:(0,z.jsxs)(`div`,{className:`fl`,children:[(0,z.jsxs)(`b`,{children:[o.uptime,`%`]}),(0,z.jsx)(`small`,{children:`Uptime`})]})})]})}),(0,z.jsxs)(`section`,{className:`crm-sec`,id:`customers`,children:[(0,z.jsxs)(`div`,{className:`crm-hd`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{children:`Customers`}),(0,z.jsx)(`h2`,{children:`Teams love working in HYNABIZ`})]}),(0,z.jsx)(`div`,{className:`crm-cwrap done`,ref:d,children:(0,z.jsxs)(`div`,{className:`crm-cstack`,children:[(0,z.jsxs)(`div`,{className:`crm-rc`,children:[(0,z.jsx)(`p`,{children:`“Our follow-ups used to slip. Now every lead gets a reminder and nothing is missed.”`}),(0,z.jsxs)(`div`,{className:`who`,children:[(0,z.jsx)(`i`,{children:`A`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`b`,{children:`Aarav Menon`}),`Kaveri Textiles`]})]})]}),(0,z.jsxs)(`div`,{className:`crm-rc`,children:[(0,z.jsx)(`p`,{children:`“The pipeline view gives me my weekly forecast in seconds.”`}),(0,z.jsxs)(`div`,{className:`who`,children:[(0,z.jsx)(`i`,{children:`D`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`b`,{children:`Divya Rao`}),`Marina Foods`]})]})]}),(0,z.jsxs)(`div`,{className:`crm-rc`,children:[(0,z.jsx)(`p`,{children:`“Setup took one afternoon and the whole team was using it the next day.”`}),(0,z.jsxs)(`div`,{className:`who`,children:[(0,z.jsx)(`i`,{children:`K`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`b`,{children:`Karthik S`}),`Chola Logistics`]})]})]})]})})]}),(0,z.jsxs)(`section`,{className:`crm-sec`,id:`pricing`,children:[(0,z.jsx)(`style`,{children:`
          /* Accordion Cards Feature Backgrounds & Theme Customization */
          .crm-acc {
            position: relative;
            display: flex;
            gap: 12px;
            height: 380px;
          }

          .crm-ac {
            position: relative;
            flex: 1;
            min-width: 0;
            overflow: hidden;
            cursor: pointer;
            border-radius: 18px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: #0B0F17;
            transition: flex 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.4s, box-shadow 0.45s;
          }

          .crm-ac.open {
            flex: 5.5;
            border-color: var(--theme-c, #00C2FF);
            box-shadow: 0 20px 60px var(--theme-glow, rgba(0, 194, 255, 0.25));
          }

          .crm-ac-bg {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            opacity: 0.35;
            filter: saturate(1.2);
            transition: opacity 0.6s ease, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
            transform: scale(1);
          }

          .crm-ac.open .crm-ac-bg {
            opacity: 0.65;
            transform: scale(1.05);
          }

          .crm-ac-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(
              to top,
              rgba(11, 15, 23, 0.96) 0%,
              rgba(11, 15, 23, 0.82) 45%,
              rgba(11, 15, 23, 0.4) 100%
            );
            transition: background 0.5s ease;
          }

          .crm-ac.open .crm-ac-overlay {
            background: linear-gradient(
              to top,
              rgba(11, 15, 23, 0.98) 0%,
              rgba(11, 15, 23, 0.80) 50%,
              color-mix(in srgb, var(--theme-c, #00C2FF) 15%, transparent) 100%
            );
          }

          .crm-ac .crm-vl {
            position: absolute;
            left: 50%;
            top: 50%;
            white-space: nowrap;
            text-transform: uppercase;
            letter-spacing: 0.12em;
            font-size: 13px;
            font-weight: 700;
            color: #ffffff;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
            transform: translate(-50%, -50%) rotate(-90deg);
            transition: opacity 0.3s;
            z-index: 2;
          }

          .crm-ac.open .crm-vl {
            opacity: 0;
            pointer-events: none;
          }

          .crm-ac .crm-bd {
            position: absolute;
            inset: 0;
            min-width: 340px;
            padding: 34px 30px;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            opacity: 0;
            transform: translateY(14px);
            pointer-events: none;
            z-index: 3;
          }

          .crm-ac.open .crm-bd {
            opacity: 1;
            transform: none;
            pointer-events: auto;
            transition: opacity 0.5s ease 0.25s, transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) 0.25s;
          }

          .crm-bd .crm-feat-tag {
            display: inline-block;
            align-self: flex-start;
            padding: 4px 12px;
            border-radius: 99px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--theme-c, #00C2FF);
            background: color-mix(in srgb, var(--theme-c, #00C2FF) 14%, transparent);
            border: 1px solid color-mix(in srgb, var(--theme-c, #00C2FF) 30%, transparent);
            margin-bottom: 12px;
          }

          .crm-bd h3 {
            margin: 0 0 10px;
            font-size: 28px;
            font-weight: 800;
            color: #ffffff;
            letter-spacing: -0.02em;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
          }

          .crm-bd p {
            margin: 0;
            font-size: 15px;
            line-height: 1.6;
            color: #D1D5DB;
            max-width: 520px;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
          }
          /* Networks Section - Exactly fits screen height so top & bottom lines fit the screen */
          .crm-footer {
            min-height: 100vh !important;
            min-height: 100dvh !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            align-items: center !important;
            box-sizing: border-box !important;
            padding: clamp(40px, 6vh, 80px) 20px !important;
            border-top: 1px solid var(--line) !important;
            border-bottom: 1px solid var(--line) !important;
            position: relative !important;
            width: 100% !important;
          }

          /* CTA Section - Full Screen Fit */
          .crm-cta-sec {
            min-height: 100vh !important;
            min-height: 100dvh !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            align-items: center !important;
            box-sizing: border-box !important;
          }

          /* Networks Card Dimension & Spacing */
          .crm-soc {
            width: min(660px, 94vw) !important;
            height: 260px !important;
          }

          /* Proportionate Quarter-Circle Layers to guarantee zero overlap with text */
          .crm-soc .p1 { width: 48% !important; height: 58% !important; }
          .crm-soc .p2 { width: 36% !important; height: 44% !important; }
          .crm-soc .p3 { width: 24% !important; height: 30% !important; }
          .crm-soc .p4 { width: 14% !important; height: 16% !important; }

          /* Networks Box Right Content Column (Our Networks + Description) */
          .crm-soc-right-col {
            position: absolute;
            left: 50%;
            top: 58%;
            transform: translate(-50%, -50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            width: 90%;
            max-width: 440px;
            pointer-events: none;
            transition: all 0.65s cubic-bezier(0.2, 0.9, 0.2, 1);
            z-index: 6;
          }

          .crm-soc-right-col .sl {
            position: static !important;
            transform: none !important;
            background: none;
            border: 0;
            padding: 0;
            color: #ffffff;
            font: 800 24px/1.2 'Plus Jakarta Sans', sans-serif;
            letter-spacing: -0.01em;
            cursor: pointer;
            white-space: nowrap;
            pointer-events: auto;
          }

          .crm-soc-right-col .crm-soc-desc {
            margin: 10px 0 0 0;
            font-size: 13.5px;
            line-height: 1.45;
            color: #94a3b8;
            font-weight: 500;
          }

          .crm-soc.open .crm-soc-right-col {
            left: auto;
            right: 28px;
            top: 24px;
            transform: none;
            align-items: flex-end;
            text-align: right;
            width: auto;
            max-width: 260px;
          }

          .crm-soc.open .crm-soc-right-col .sl {
            font-size: 24px;
            text-align: right;
          }

          .crm-soc.open .crm-soc-right-col .crm-soc-desc {
            text-align: right;
            margin-top: 8px;
            font-size: 13.5px;
            line-height: 1.45;
            color: #94a3b8;
          }

          /* Pricing Grid Container */
          .crm-pricing-grid {
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 24px;
            max-width: 1240px;
            margin: 0 auto;
            padding: 0 20px;
            width: 100%;
          }

          @media (min-width: 640px) {
            .crm-pricing-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (min-width: 1024px) {
            .crm-pricing-grid {
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 24px;
            }
          }

          /* Animated Roaming Border Card for Pricing */
          .crm-pricing-card {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: 440px;
            background: #0B0F17;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 32px 24px;
            border-radius: 20px;
            overflow: hidden;
            z-index: 1;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            /* Static clean placement: no pop-out, no scale transform, no carousel shifts */
            transform: none !important;
            transition: none !important;
          }

          /* Continuous Roaming Gradient Outline */
          .crm-pricing-card::before {
            content: '';
            position: absolute;
            width: 200%;
            height: 200%;
            background: conic-gradient(
              from 0deg,
              transparent 0deg,
              #00C2FF 70deg,
              #1AE5C4 140deg,
              transparent 210deg,
              #00C2FF 280deg,
              #1AE5C4 330deg,
              transparent 360deg
            );
            top: -50%;
            left: -50%;
            animation: crmRoamingBorder 4s linear infinite;
            z-index: -2;
          }

          @keyframes crmRoamingBorder {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          /* Inner Dark Surface to mask the center, creating the crisp border */
          .crm-pricing-card::after {
            content: '';
            position: absolute;
            background: #0B0F17;
            inset: 2px;
            border-radius: 18px;
            z-index: -1;
          }

          .crm-pricing-card.pop::after {
            background: linear-gradient(180deg, #07262E 0%, #0B0F17 100%);
          }

          /* Elevate all inner card content above pseudo-elements */
          .crm-pricing-card > * {
            z-index: 2;
            position: relative;
          }

          .crm-pricing-card h3 {
            margin: 0 0 12px;
            font-size: 22px;
            font-weight: 700;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .crm-pricing-card .pr {
            font-size: 38px;
            font-weight: 800;
            letter-spacing: -0.03em;
            margin: 8px 0 20px;
            color: #ffffff;
            line-height: 1;
          }

          .crm-pricing-card .pr small {
            font-size: 15px;
            color: #8FA3C7;
            font-weight: 500;
            margin-left: 4px;
          }

          .crm-pricing-card ul {
            list-style: none;
            padding: 0;
            margin: 0 0 28px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex-grow: 1;
          }

          .crm-pricing-card li {
            margin: 0;
            color: #8FA3C7;
            font-size: 14px;
            line-height: 1.5;
            display: flex;
            align-items: flex-start;
            gap: 8px;
          }

          .crm-pricing-card li::before {
            content: '✓';
            color: #1AE5C4;
            font-weight: 700;
            font-size: 14px;
            line-height: 1.5;
          }

          .crm-pricing-card .pricing-btn {
            display: block;
            width: 100%;
            text-align: center;
            padding: 13px 20px;
            border-radius: 12px;
            border: 1px solid #3A3A3E;
            background: rgba(255, 255, 255, 0.04);
            font-weight: 600;
            font-size: 15px;
            color: #ffffff;
            text-decoration: none;
            transition: background 0.25s, color 0.25s, border-color 0.25s;
            margin-top: auto;
          }

          .crm-pricing-card .pricing-btn:hover {
            background: #00C2FF;
            color: #04141C;
            border-color: #00C2FF;
          }
        `}),(0,z.jsxs)(`div`,{className:`crm-hd`,"data-aos":`fade-up`,children:[(0,z.jsx)(`span`,{children:`Pricing`}),(0,z.jsx)(`h2`,{children:`Simple plans that grow with you`})]}),(0,z.jsx)(`div`,{className:`crm-pricing-grid`,"data-aos":`fade-up`,children:g.map((e,t)=>(0,z.jsxs)(`div`,{className:`crm-pricing-card ${e.popular?`pop`:``}`,"aria-label":`${e.name} plan`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`h3`,{children:[(0,z.jsx)(`span`,{children:e.name}),e.popular&&(0,z.jsx)(`span`,{className:`crm-tag2`,children:`Popular`})]}),(0,z.jsxs)(`div`,{className:`pr`,children:[e.price,(0,z.jsx)(`small`,{children:e.period})]}),(0,z.jsx)(`ul`,{children:e.features.map((e,t)=>(0,z.jsx)(`li`,{children:e},t))})]}),(0,z.jsx)(`a`,{href:`#pricing`,className:`pricing-btn`,onClick:e=>{e.stopPropagation(),f(e,`pricing`)},children:e.btnText})]},t))})]}),(0,z.jsx)(`footer`,{className:`crm-footer`,id:`networks`,children:(0,z.jsx)(`div`,{className:`crm-fg`,children:(0,z.jsxs)(`div`,{className:`crm-soc ${n?`open`:``}`,onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),onClick:()=>r(!n),children:[(0,z.jsx)(`div`,{className:`br`,children:(0,z.jsxs)(`div`,{className:`crm-nav-logo`,style:{fontSize:`24px`},children:[(0,z.jsx)(`img`,{src:`/hynabiz-logo.png`,alt:`HYNA Biz Logo`,style:{height:`30px`,width:`auto`},onError:e=>{e.currentTarget.style.display=`none`}}),`HYNA `,(0,z.jsx)(`span`,{children:`BIZ`})]})}),(0,z.jsxs)(`div`,{className:`crm-soc-right-col`,children:[(0,z.jsx)(`button`,{className:`sl`,"aria-expanded":n,children:`Our Networks`}),(0,z.jsx)(`p`,{className:`crm-soc-desc`,children:`Be part of the HynaBiz and stay inspired by our latest updates, ideas, and achievements.`})]}),(0,z.jsx)(`a`,{className:`sp p1`,href:`https://www.linkedin.com/in/hyna-studio-089b33416/`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`LinkedIn`,children:(0,z.jsxs)(`svg`,{viewBox:`0 0 34 34`,width:`34`,height:`34`,children:[(0,z.jsx)(`rect`,{width:`34`,height:`34`,rx:`6`,fill:`#0A66C2`}),(0,z.jsxs)(`g`,{fill:`#fff`,children:[(0,z.jsx)(`rect`,{x:`6.2`,y:`13.2`,width:`4.6`,height:`14.2`}),(0,z.jsx)(`circle`,{cx:`8.5`,cy:`8.6`,r:`2.7`}),(0,z.jsx)(`path`,{d:`M14 13.2h4.4v1.9c.8-1.4 2.3-2.2 4.2-2.2 4 0 5.2 2.5 5.2 6.2v8.3h-4.6v-7.3c0-1.7-.3-3.1-2.1-3.1-1.9 0-2.5 1.3-2.5 3.2v7.2H14z`})]})]})}),(0,z.jsx)(`a`,{className:`sp p2`,href:`https://instagram.com`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Instagram`,children:(0,z.jsxs)(`svg`,{viewBox:`0 0 34 34`,width:`34`,height:`34`,children:[(0,z.jsx)(`defs`,{children:(0,z.jsxs)(`radialGradient`,{id:`igg`,cx:`.3`,cy:`1.08`,r:`1.25`,children:[(0,z.jsx)(`stop`,{offset:`0`,stopColor:`#FFD561`}),(0,z.jsx)(`stop`,{offset:`.22`,stopColor:`#FF8A2B`}),(0,z.jsx)(`stop`,{offset:`.5`,stopColor:`#E4306F`}),(0,z.jsx)(`stop`,{offset:`.78`,stopColor:`#9B35C4`}),(0,z.jsx)(`stop`,{offset:`1`,stopColor:`#5B5BD6`})]})}),(0,z.jsx)(`rect`,{width:`34`,height:`34`,rx:`9`,fill:`url(#igg)`}),(0,z.jsxs)(`g`,{fill:`none`,stroke:`#fff`,strokeWidth:`2.9`,children:[(0,z.jsx)(`rect`,{x:`6.6`,y:`6.6`,width:`20.8`,height:`20.8`,rx:`6.6`}),(0,z.jsx)(`circle`,{cx:`17`,cy:`17`,r:`5.1`})]}),(0,z.jsx)(`circle`,{cx:`23.2`,cy:`10.9`,r:`1.7`,fill:`#fff`})]})}),(0,z.jsx)(`a`,{className:`sp p3`,href:`https://youtube.com`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`YouTube`,children:(0,z.jsxs)(`svg`,{viewBox:`0 0 34 34`,width:`34`,height:`34`,children:[(0,z.jsx)(`rect`,{x:`0`,y:`5`,width:`34`,height:`24`,rx:`8`,fill:`#FF0000`}),(0,z.jsx)(`path`,{d:`M13.5 11.2v11.6L23.6 17z`,fill:`#fff`})]})}),(0,z.jsx)(`a`,{className:`sp p4`,href:`https://x.com/HynaStudio`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`X (Twitter)`,children:(0,z.jsxs)(`svg`,{viewBox:`0 0 34 34`,width:`34`,height:`34`,children:[(0,z.jsx)(`rect`,{width:`34`,height:`34`,rx:`10`,fill:`#000`,stroke:`#ffffff66`,strokeWidth:`1`}),(0,z.jsx)(`g`,{transform:`translate(8.2 8.2) scale(.72)`,fill:`#fff`,children:(0,z.jsx)(`path`,{d:`M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z`})})]})})]})})}),(0,z.jsxs)(`section`,{className:`crm-cta-sec relative overflow-hidden py-20 px-6 text-center flex flex-col items-center justify-center bg-black`,style:{backgroundColor:`#000000`},"data-aos":`fade-up`,children:[(0,z.jsx)(`div`,{className:`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] lg:w-[1100px] h-[360px]`,style:{background:`radial-gradient(circle 450px at 50% 0%, rgba(0, 194, 255, 0.2), rgba(26, 229, 196, 0.06) 50%, transparent 80%)`},"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`absolute top-0 inset-x-0 h-px`,style:{background:`linear-gradient(90deg, transparent, rgba(0, 194, 255, 0.35) 50%, transparent)`},"aria-hidden":`true`}),(0,z.jsxs)(`div`,{className:`relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-6`,children:[(0,z.jsx)(`h2`,{className:`text-4xl md:text-5xl font-bold text-white mb-6`,children:`Experience how HynaBiz can set your sales team up for success today.`}),(0,z.jsx)(`p`,{className:`text-xl text-gray-300 mb-10 max-w-2xl mx-auto`,children:`Join thousands of modern B2B enterprises that are already closing deals faster and smarter.`}),(0,z.jsxs)(`button`,{type:`button`,className:`px-10 py-5 bg-white text-gray-900 hover:bg-gray-200 rounded-full font-bold text-lg transition-all shadow-xl shadow-white/10 flex items-center justify-center gap-2 mx-auto cursor-pointer group`,onClick:e=>f(e,`pricing`),"aria-label":`Start your free trial`,children:[(0,z.jsx)(`span`,{children:`Start your free trial`}),(0,z.jsx)(fr,{size:20,className:`transition-transform duration-300 group-hover:translate-x-1`})]}),(0,z.jsx)(`p`,{className:`mt-6 text-sm text-gray-500`,children:`No credit card required. 14-day free trial.`}),(0,z.jsx)(`div`,{className:`crm-copy`,style:{marginTop:`52px`,width:`100%`,borderTop:`1px solid var(--line)`,paddingTop:`20px`},children:`© 2026 HYNA Studio. All rights reserved.`})]})]})]})},zf=()=>{let e=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let t=H.context(()=>{H.fromTo(e.current,{y:`-100vh`,x:`-50%`},{y:`32vh`,x:`-50%`,duration:1.4,ease:`power2.out`})});return()=>t.revert()},[]),(0,z.jsx)(`div`,{className:`internal-page-curve-wrapper`,children:(0,z.jsx)(`div`,{className:`internal-page-curve`,ref:e})})},Bf=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional (Exact from Sales.jsx) */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Pink/Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-24 md:pb-32 px-6 overflow-hidden flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsxs)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:[`Empower Your B2B Customer Relationships `,(0,z.jsx)(`br`,{className:`hidden md:block`}),` & CRM Pipelines`]}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Centralize customer interactions, automate lead tracking, manage deals, and accelerate sales growth in one connected platform.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{id:`crm-get-started-btn`,className:`uiverse-btn`,onClick:()=>{let e=document.getElementById(`sales-pipeline-showcase`)||document.getElementById(`intro`);e&&e.scrollIntoView({behavior:`smooth`})},children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]}),(0,z.jsx)(`div`,{className:`w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent my-0`}),(0,z.jsx)(`div`,{id:`sales-pipeline-showcase`,children:(0,z.jsx)(Rf,{})})]})},$=()=>{let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(!1),[r,i]=(0,_.useState)(0),[a,o]=(0,_.useState)(0),[s,c]=(0,_.useState)(0),[l,u]=(0,_.useState)(0),d=`Smart Quote Builder turns line items, terms, and pricing into a polished quote you can send to a buyer in minutes.`.split(` `);(0,_.useEffect)(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){n(!0),i(128),o(10400),c(85),u(4);return}let t=new IntersectionObserver(([e])=>{if(e.isIntersecting){n(!0),t.disconnect();let e=performance.now(),r=t=>{let n=t-e,a=Math.min(n/1200,1),s=1-(1-a)**3;i(Math.floor(s*128)),o(Math.floor(s*10400)),a<1?requestAnimationFrame(r):(i(128),o(10400))};requestAnimationFrame(r);let a=performance.now(),s=e=>{let t=e-a,n=Math.min(t/1600,1),r=1-(1-n)**3;c(Math.floor(r*85)),n<1?requestAnimationFrame(s):c(85)};requestAnimationFrame(s);let l=setTimeout(()=>u(1),500),d=setTimeout(()=>u(2),1100),f=setTimeout(()=>u(3),1700),p=setTimeout(()=>u(4),2300);return()=>{clearTimeout(l),clearTimeout(d),clearTimeout(f),clearTimeout(p)}}},{threshold:.15});return e.current&&t.observe(e.current),()=>t.disconnect()},[]);let f=`$${a.toLocaleString(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,p=2*Math.PI*38,m=p-p*s/100;return(0,z.jsxs)(`section`,{className:`bento-section w-full py-16 px-4 md:px-8 bg-black flex justify-center items-center font-bento`,children:[(0,z.jsx)(`div`,{ref:e,className:`bento-container w-full max-w-[1280px] mx-auto`,children:(0,z.jsxs)(`div`,{className:`bento-frame`,children:[(0,z.jsxs)(`div`,{className:`bento-grid`,children:[(0,z.jsx)(`div`,{className:`bento-tile tile-a ${t?`tile-visible`:``}`,style:{"--tile-index":0},children:(0,z.jsxs)(`div`,{className:`tile-content center-content`,children:[(0,z.jsx)(`span`,{className:`tile-a-number`,children:r}),(0,z.jsx)(`span`,{className:`tile-a-caption`,children:`Partners on network`})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-b ${t?`tile-visible`:``}`,style:{"--tile-index":1},children:(0,z.jsxs)(`div`,{className:`tile-content tile-b-content`,children:[(0,z.jsxs)(`h3`,{className:`tile-b-heading`,children:[`B2B Connection`,(0,z.jsx)(`br`,{}),`Hub`]}),(0,z.jsxs)(`div`,{className:`tile-b-partners`,children:[(0,z.jsx)(`span`,{children:`Northwind Supply`}),(0,z.jsx)(`span`,{className:`partner-dot`,children:`•`}),(0,z.jsx)(`span`,{children:`Apex Logistics`}),(0,z.jsx)(`span`,{className:`partner-dot`,children:`•`}),(0,z.jsx)(`span`,{children:`Brightline Foods`})]})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-c ${t?`tile-visible`:``}`,style:{"--tile-index":2},children:(0,z.jsx)(`div`,{className:`tile-content tile-c-content`,children:(0,z.jsx)(`p`,{className:`tile-c-paragraph`,children:d.map((e,n)=>(0,z.jsxs)(`span`,{className:`c-word`,style:{animationDelay:t?`${300+n*35}ms`:`0ms`,opacity:t?void 0:0},children:[e,` `]},n))})})}),(0,z.jsx)(`div`,{className:`bento-tile tile-d ${t?`tile-visible`:``}`,style:{"--tile-index":3},children:(0,z.jsxs)(`div`,{className:`tile-content tile-d-content`,children:[(0,z.jsx)(`div`,{className:`tile-header-label`,children:`Workflow pipeline`}),(0,z.jsxs)(`div`,{className:`pipeline-steps`,children:[(0,z.jsxs)(`div`,{className:`pipeline-step`,children:[(0,z.jsxs)(`div`,{className:`step-info`,children:[(0,z.jsx)(`span`,{className:`step-title`,children:`Connected`}),(0,z.jsx)(`span`,{className:`step-sub`,children:`Northwind Supply`}),(0,z.jsx)(`span`,{className:`step-meta`,children:`Match 92% • Verified`})]}),(0,z.jsx)(`div`,{className:`step-check-circle ${l>=1?`checked`:``}`,children:(0,z.jsx)(`svg`,{className:`check-svg`,viewBox:`0 0 24 24`,"aria-label":`Connected step complete`,children:(0,z.jsx)(`polyline`,{points:`20 6 9 17 4 12`})})})]}),(0,z.jsxs)(`div`,{className:`pipeline-step`,children:[(0,z.jsxs)(`div`,{className:`step-info`,children:[(0,z.jsx)(`span`,{className:`step-title`,children:`Quoted`}),(0,z.jsx)(`span`,{className:`step-sub`,children:`Q-2041 • $10,400`}),(0,z.jsx)(`span`,{className:`step-meta`,children:`Sent to buyer`})]}),(0,z.jsx)(`div`,{className:`step-check-circle ${l>=2?`checked`:``}`,children:(0,z.jsx)(`svg`,{className:`check-svg`,viewBox:`0 0 24 24`,"aria-label":`Quoted step complete`,children:(0,z.jsx)(`polyline`,{points:`20 6 9 17 4 12`})})})]}),(0,z.jsxs)(`div`,{className:`pipeline-step`,children:[(0,z.jsxs)(`div`,{className:`step-info`,children:[(0,z.jsx)(`span`,{className:`step-title`,children:`Signed`}),(0,z.jsx)(`span`,{className:`step-sub`,children:`Deal room`}),(0,z.jsx)(`span`,{className:`step-meta`,children:`NDA and terms approved`})]}),(0,z.jsx)(`div`,{className:`step-check-circle ${l>=3?`checked`:``}`,children:(0,z.jsx)(`svg`,{className:`check-svg`,viewBox:`0 0 24 24`,"aria-label":`Signed step complete`,children:(0,z.jsx)(`polyline`,{points:`20 6 9 17 4 12`})})})]}),(0,z.jsxs)(`div`,{className:`pipeline-step`,children:[(0,z.jsxs)(`div`,{className:`step-info`,children:[(0,z.jsx)(`span`,{className:`step-title`,children:`Invoiced`}),(0,z.jsx)(`span`,{className:`step-sub`,children:`INV-2041 • Net-30`}),(0,z.jsx)(`span`,{className:`step-meta`,children:`Awaiting payment`})]}),(0,z.jsx)(`div`,{className:`step-check-circle last-step ${l>=4?`checked pulse-ring`:``}`,children:(0,z.jsx)(`svg`,{className:`check-svg`,viewBox:`0 0 24 24`,"aria-label":`Invoiced step complete`,children:(0,z.jsx)(`polyline`,{points:`20 6 9 17 4 12`})})})]})]})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-e ${t?`tile-visible`:``}`,style:{"--tile-index":4},children:(0,z.jsxs)(`div`,{className:`tile-content tile-split-content`,children:[(0,z.jsx)(`span`,{className:`tile-title-top`,children:`Payment terms`}),(0,z.jsx)(`span`,{className:`tile-center-bold`,children:`Net-30`}),(0,z.jsx)(`span`,{className:`tile-spacer`,"aria-hidden":`true`})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-f ${t?`tile-visible`:``}`,style:{"--tile-index":5},children:(0,z.jsxs)(`div`,{className:`tile-content tile-f-content`,children:[(0,z.jsx)(`span`,{className:`tile-title-top`,children:`Secure Deal Rooms`}),(0,z.jsxs)(`div`,{className:`lock-ripple-container`,children:[(0,z.jsx)(`div`,{className:`ripple-ring ring-1`,"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`ripple-ring ring-2`,"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`lock-icon-wrapper`,children:(0,z.jsx)(Er,{className:`lock-svg`,"aria-label":`Secure Deal Room Lock`})})]}),(0,z.jsxs)(`div`,{className:`pill-chips-row`,children:[(0,z.jsxs)(`div`,{className:`pill-chip ${t?`chip-visible`:``}`,style:{"--chip-delay":`300ms`},children:[(0,z.jsx)(`span`,{className:`chip-dot`}),(0,z.jsx)(`span`,{children:`NDA signed`})]}),(0,z.jsxs)(`div`,{className:`pill-chip ${t?`chip-visible`:``}`,style:{"--chip-delay":`550ms`},children:[(0,z.jsx)(`span`,{className:`chip-dot`}),(0,z.jsx)(`span`,{children:`Terms agreed`})]}),(0,z.jsxs)(`div`,{className:`pill-chip ${t?`chip-visible`:``}`,style:{"--chip-delay":`800ms`},children:[(0,z.jsx)(`span`,{className:`chip-dot`}),(0,z.jsx)(`span`,{children:`Quote approved`})]})]})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-g ${t?`tile-visible`:``}`,style:{"--tile-index":6},children:(0,z.jsxs)(`div`,{className:`tile-content tile-split-content`,children:[(0,z.jsx)(`span`,{className:`tile-title-top`,children:`Invoice score`}),(0,z.jsxs)(`div`,{className:`gauge-wrapper`,children:[(0,z.jsxs)(`svg`,{className:`gauge-svg`,viewBox:`0 0 100 100`,"aria-label":`Invoice Score 85 percent`,children:[(0,z.jsx)(`circle`,{className:`gauge-track`,cx:`50`,cy:`50`,r:38}),(0,z.jsx)(`circle`,{className:`gauge-indicator`,cx:`50`,cy:`50`,r:38,strokeDasharray:p,strokeDashoffset:m})]}),(0,z.jsxs)(`div`,{className:`gauge-text`,children:[s,`%`]})]}),(0,z.jsx)(`span`,{className:`tile-spacer`,"aria-hidden":`true`})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-h ${t?`tile-visible`:``}`,style:{"--tile-index":7},children:(0,z.jsxs)(`div`,{className:`tile-content tile-split-content`,children:[(0,z.jsx)(`span`,{className:`tile-title-top`,children:`Amount due`}),(0,z.jsx)(`span`,{className:`tile-center-bold currency-text`,children:f}),(0,z.jsx)(`span`,{className:`tile-spacer`,"aria-hidden":`true`})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-i ${t?`tile-visible`:``}`,style:{"--tile-index":8},children:(0,z.jsxs)(`div`,{className:`tile-content tile-i-content`,children:[(0,z.jsx)(`span`,{className:`tile-title-top`,children:`Zero manual data entry`}),(0,z.jsx)(`h4`,{className:`tile-i-main`,children:`Automated Invoicing`}),(0,z.jsxs)(`div`,{className:`tile-i-status`,children:[(0,z.jsx)(`span`,{className:`status-dot-pulse`,"aria-hidden":`true`}),(0,z.jsx)(`span`,{className:`status-text`,children:`Awaiting payment`})]})]})}),(0,z.jsx)(`div`,{className:`bento-tile tile-j ${t?`tile-visible`:``}`,style:{"--tile-index":9},children:(0,z.jsx)(`div`,{className:`tile-content center-content`,children:(0,z.jsx)(`button`,{type:`button`,className:`preview-workflow-btn`,"aria-label":`Preview the workflow`,children:(0,z.jsx)(er,{className:`arrow-icon`,"aria-hidden":`true`})})})})]}),(0,z.jsxs)(`footer`,{className:`bento-footer`,children:[(0,z.jsx)(`span`,{className:`footer-left`,children:`Quote to cash`}),(0,z.jsx)(`span`,{className:`footer-right`,children:`4 modules`})]})]})}),(0,z.jsx)(`style`,{dangerouslySetInnerHTML:{__html:`
        /* Theme Tokens */
        :root {
          --bento-bg: #000000;
          --bento-frame: #8c8c8c;
          --bento-tile: #1d1d1d;
          --bento-tile-hover: #262626;
          --bento-text: #ffffff;
          --bento-muted: #9a9a9a;
          --bento-hairline: #3a3a3a;
          --bento-accent-green: #34d399;
        }

        /* Light Mode Theme Variant */
        .light,
        [data-theme='light'],
        body.light {
          --bento-bg: #ffffff;
          --bento-frame: #b5b5b5;
          --bento-tile: #efefef;
          --bento-tile-hover: #e2e2e2;
          --bento-text: #111827;
          --bento-muted: #6b7280;
          --bento-hairline: #d1d5db;
          --bento-accent-green: #10b981;
        }

        .font-bento {
          font-family: "Helvetica Neue", Helvetica, Arial, system-ui, -apple-system, sans-serif;
          color: var(--bento-text);
        }

        .bento-section {
          background-color: var(--bento-bg);
          transition: background-color 0.3s ease;
        }

        /* Inline Size Container Query Root */
        .bento-container {
          container-type: inline-size;
          container-name: bento;
        }

        /* 1px Outer Frame with ~2.4% Padding */
        .bento-frame {
          border: 1px solid var(--bento-frame);
          padding: 2.4cqw;
          display: flex;
          flex-direction: column;
          gap: 1.6cqw;
          width: 100%;
          box-sizing: border-box;
          background: transparent;
        }

        /* Desktop Grid: 4 cols (1fr 2fr 2fr 1fr), 3 equal rows, ~0.8% gap, aspect ratio ~1.92:1 */
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr 2fr 2fr 1fr;
          grid-template-rows: repeat(3, 1fr);
          gap: 0.8cqw;
          aspect-ratio: 1.92 / 1;
          width: 100%;
        }

        /* Tiles: Corner radius ~1% of frame width, no borders/shadows/gradients */
        .bento-tile {
          background-color: var(--bento-tile);
          border-radius: max(6px, 1cqw);
          border: none;
          box-shadow: none;
          transition: background-color 0.25s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
          overflow: hidden;
          position: relative;
          opacity: 0;
          transform: translateY(16px);
        }

        .bento-tile:hover {
          background-color: var(--bento-tile-hover);
        }

        /* Staggered Scroll-Triggered Entrance (~80ms apart) */
        .bento-tile.tile-visible {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(var(--tile-index, 0) * 80ms);
        }

        /* Grid Area Mapping */
        .tile-a { grid-column: 1 / 2; grid-row: 1 / 2; }
        .tile-b { grid-column: 2 / 3; grid-row: 1 / 2; }
        .tile-c { grid-column: 3 / 4; grid-row: 1 / 2; }
        .tile-d { grid-column: 4 / 5; grid-row: 1 / 3; }
        .tile-e { grid-column: 1 / 2; grid-row: 2 / 3; }
        .tile-f { grid-column: 2 / 3; grid-row: 2 / 4; }
        .tile-g { grid-column: 3 / 4; grid-row: 2 / 3; }
        .tile-h { grid-column: 1 / 2; grid-row: 3 / 4; }
        .tile-i { grid-column: 3 / 4; grid-row: 3 / 4; }
        .tile-j { grid-column: 4 / 5; grid-row: 3 / 4; }

        /* Tile Internal Layout */
        .tile-content {
          width: 100%;
          height: 100%;
          padding: 1.4cqw;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .center-content {
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .tile-split-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }

        .tile-title-top {
          font-size: clamp(11px, 0.95cqw, 14px);
          font-weight: 400;
          color: var(--bento-muted);
          line-height: 1.2;
        }

        .tile-center-bold {
          font-size: clamp(20px, 2.4cqw, 34px);
          font-weight: 700;
          color: var(--bento-text);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .tile-spacer {
          height: clamp(11px, 0.95cqw, 14px);
          visibility: hidden;
        }

        /* Tile A Content */
        .tile-a-number {
          font-size: clamp(28px, 3.4cqw, 48px);
          font-weight: 700;
          color: var(--bento-text);
          line-height: 1;
          letter-spacing: -0.03em;
        }
        .tile-a-caption {
          font-size: clamp(11px, 0.95cqw, 14px);
          color: var(--bento-muted);
          margin-top: 0.6cqw;
          font-weight: 400;
          line-height: 1.2;
        }

        /* Tile B Content */
        .tile-b-content {
          justify-content: space-between;
          align-items: flex-start;
          text-align: left;
        }
        .tile-b-heading {
          font-size: clamp(20px, 2.5cqw, 36px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--bento-text);
          margin: 0;
        }
        .tile-b-partners {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.4cqw;
          font-size: clamp(11px, 0.9cqw, 13px);
          color: var(--bento-muted);
          font-weight: 400;
        }
        .partner-dot {
          color: var(--bento-hairline);
        }

        /* Tile C Content (Word-by-word fade) */
        .tile-c-content {
          justify-content: center;
          align-items: flex-start;
          text-align: left;
        }
        .tile-c-paragraph {
          font-size: clamp(13px, 1.4cqw, 20px);
          line-height: 1.45;
          font-weight: 400;
          color: var(--bento-text);
          margin: 0;
          letter-spacing: -0.01em;
        }
        .c-word {
          display: inline-block;
          opacity: 0;
          animation: wordFade 0.45s ease forwards;
        }
        @keyframes wordFade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Tile D (Tall Pipeline) */
        .tile-d-content {
          justify-content: space-between;
        }
        .tile-header-label {
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
          margin-bottom: 0.5cqw;
        }
        .pipeline-steps {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          gap: 0.8cqw;
        }
        .pipeline-step {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.6cqw;
          border-bottom: 1px solid var(--bento-hairline);
        }
        .pipeline-step:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .step-info {
          display: flex;
          flex-direction: column;
          text-align: left;
          gap: 2px;
        }
        .step-title {
          font-size: clamp(11px, 0.95cqw, 14px);
          font-weight: 600;
          color: var(--bento-text);
          line-height: 1.2;
        }
        .step-sub {
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-text);
          opacity: 0.85;
          line-height: 1.2;
        }
        .step-meta {
          font-size: clamp(11px, 0.8cqw, 12px);
          color: var(--bento-muted);
          line-height: 1.2;
        }
        .step-check-circle {
          width: clamp(20px, 1.8cqw, 28px);
          height: clamp(20px, 1.8cqw, 28px);
          border-radius: 50%;
          background: transparent;
          border: 1.5px solid var(--bento-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }
        .step-check-circle.checked {
          background-color: #ffffff;
          border-color: #ffffff;
        }
        .check-svg {
          width: 60%;
          height: 60%;
          fill: none;
          stroke: #000000;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 24;
          stroke-dashoffset: 24;
          transition: stroke-dashoffset 0.35s ease 0.1s;
        }
        .step-check-circle.checked .check-svg {
          stroke-dashoffset: 0;
        }
        .step-check-circle.last-step.pulse-ring::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid var(--bento-accent-green);
          animation: greenPulse 2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        }
        @keyframes greenPulse {
          0% { transform: scale(0.9); opacity: 0.9; }
          70% { transform: scale(1.4); opacity: 0; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        /* Tile F (Big with Lock & Ripple Rings) */
        .tile-f-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }
        .lock-ripple-container {
          position: relative;
          width: clamp(70px, 7.5cqw, 120px);
          height: clamp(70px, 7.5cqw, 120px);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: auto;
        }
        .lock-icon-wrapper {
          position: relative;
          z-index: 2;
          width: clamp(38px, 4.2cqw, 64px);
          height: clamp(38px, 4.2cqw, 64px);
          border-radius: 50%;
          background-color: var(--bento-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--bento-text);
        }
        .lock-svg {
          width: 50%;
          height: 50%;
          stroke-width: 2.2;
        }
        .ripple-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid var(--bento-accent-green);
          pointer-events: none;
          opacity: 0;
          animation: rippleExpand 3s cubic-bezier(0.1, 0.4, 0.2, 1) infinite;
        }
        .ring-2 {
          animation-delay: 1.5s;
        }
        @keyframes rippleExpand {
          0% {
            transform: scale(0.5);
            opacity: 0.8;
          }
          60% {
            opacity: 0.35;
          }
          100% {
            transform: scale(2.1);
            opacity: 0;
          }
        }
        .pill-chips-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.6cqw;
          width: 100%;
        }
        .pill-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4cqw;
          padding: 0.35cqw 0.75cqw;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 9999px;
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-text);
          font-weight: 500;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .pill-chip.chip-visible {
          opacity: 1;
          transform: translateY(0);
          transition-delay: var(--chip-delay, 0ms);
        }
        .chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--bento-accent-green);
          flex-shrink: 0;
        }

        /* Tile G (Thin Ring Gauge) */
        .gauge-wrapper {
          position: relative;
          width: clamp(70px, 7.5cqw, 110px);
          height: clamp(70px, 7.5cqw, 110px);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gauge-svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }
        .gauge-track {
          fill: none;
          stroke: var(--bento-hairline);
          stroke-width: 4;
        }
        .gauge-indicator {
          fill: none;
          stroke: var(--bento-accent-green);
          stroke-width: 4;
          stroke-linecap: round;
          transition: stroke-dashoffset 1.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gauge-text {
          position: absolute;
          font-size: clamp(18px, 2.2cqw, 30px);
          font-weight: 700;
          color: var(--bento-text);
          letter-spacing: -0.02em;
        }

        /* Tile H (Currency count-up) */
        .currency-text {
          font-variant-numeric: tabular-nums;
        }

        /* Tile I (Automated Invoicing) */
        .tile-i-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }
        .tile-i-main {
          font-size: clamp(16px, 1.85cqw, 26px);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--bento-text);
          margin: 0;
        }
        .tile-i-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5cqw;
          font-size: clamp(11px, 0.9cqw, 13px);
          color: var(--bento-muted);
        }
        .status-dot-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: var(--bento-accent-green);
          animation: dotBlink 1.8s ease-in-out infinite;
        }
        @keyframes dotBlink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        /* Tile J (Interactive Preview Button) */
        .preview-workflow-btn {
          width: clamp(48px, 4.8cqw, 72px);
          height: clamp(48px, 4.8cqw, 72px);
          border-radius: 50%;
          border: 1.5px solid var(--bento-text);
          background: transparent;
          color: var(--bento-text);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
        }
        .preview-workflow-btn:focus-visible {
          box-shadow: 0 0 0 3px var(--bento-accent-green);
        }
        .preview-workflow-btn:hover {
          background-color: #ffffff;
          border-color: #ffffff;
          color: #000000;
        }
        .preview-workflow-btn .arrow-icon {
          width: 48%;
          height: 48%;
          transition: transform 0.3s ease;
        }
        .preview-workflow-btn:hover .arrow-icon {
          transform: rotate(-45deg);
        }

        /* Bento Frame Footer */
        .bento-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: clamp(11px, 0.85cqw, 13px);
          color: var(--bento-muted);
          font-weight: 400;
          letter-spacing: 0.02em;
          padding-top: 0.4cqw;
        }

        /* RESPONSIVE SPECIFICATION: Under 760px */
        @container bento (max-width: 760px) {
          .bento-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto;
            aspect-ratio: auto;
            gap: 1.5cqw;
          }

          /* Spans: B, C, D, F, G and I span 2 columns; D and F also span 2 rows */
          .tile-a { grid-column: 1 / 2; grid-row: auto; min-height: 120px; }
          .tile-e { grid-column: 2 / 3; grid-row: auto; min-height: 120px; }
          .tile-b { grid-column: 1 / 3; grid-row: auto; min-height: 140px; }
          .tile-c { grid-column: 1 / 3; grid-row: auto; min-height: 130px; }
          .tile-d { grid-column: 1 / 3; grid-row: span 2; min-height: 280px; }
          .tile-f { grid-column: 1 / 3; grid-row: span 2; min-height: 260px; }
          .tile-g { grid-column: 1 / 3; grid-row: auto; min-height: 150px; }
          .tile-h { grid-column: 1 / 2; grid-row: auto; min-height: 120px; }
          .tile-j { grid-column: 2 / 3; grid-row: auto; min-height: 120px; }
          .tile-i { grid-column: 1 / 3; grid-row: auto; min-height: 140px; }

          .tile-content {
            padding: 4cqw;
          }
          .bento-frame {
            padding: 4cqw;
            gap: 3cqw;
          }
        }

        /* Fallback for Media Query < 760px */
        @media (max-width: 760px) {
          .bento-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto;
            aspect-ratio: auto;
            gap: 10px;
          }
          .tile-a { grid-column: 1 / 2; min-height: 120px; }
          .tile-e { grid-column: 2 / 3; min-height: 120px; }
          .tile-b { grid-column: 1 / 3; min-height: 140px; }
          .tile-c { grid-column: 1 / 3; min-height: 130px; }
          .tile-d { grid-column: 1 / 3; grid-row: span 2; min-height: 280px; }
          .tile-f { grid-column: 1 / 3; grid-row: span 2; min-height: 260px; }
          .tile-g { grid-column: 1 / 3; min-height: 150px; }
          .tile-h { grid-column: 1 / 2; min-height: 120px; }
          .tile-j { grid-column: 2 / 3; min-height: 120px; }
          .tile-i { grid-column: 1 / 3; min-height: 140px; }

          .tile-content {
            padding: 16px;
          }
          .bento-frame {
            padding: 16px;
            gap: 12px;
          }
        }

        /* Prefers-reduced-motion: Instant Final State */
        @media (prefers-reduced-motion: reduce) {
          .bento-tile {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .c-word {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
          .ripple-ring {
            animation: none !important;
            display: none !important;
          }
          .step-check-circle.last-step.pulse-ring::after {
            animation: none !important;
            display: none !important;
          }
          .status-dot-pulse {
            animation: none !important;
          }
          .pill-chip {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .gauge-indicator {
            transition: none !important;
          }
          .check-svg {
            stroke-dashoffset: 0 !important;
            transition: none !important;
          }
        }
      `}})]})},Vf=1240,Hf=444,Uf=197.5,Wf=[{id:`lead`,index:0,side:`L`,color:`#a855f7`,pathD:`M91 75 H198 V199 H320`,barX1:91,barX2:135,barY:75,pinX:335,pinY:199,title:`Lead Capture`,subtitle:`Forms, ads and inbound`,icon:`funnel`},{id:`prospect`,index:1,side:`L`,color:`#22d3ee`,pathD:`M69 165 H176 V221 H320`,barX1:69,barX2:113,barY:165,pinX:335,pinY:221,title:`Prospecting`,subtitle:`Find and enrich accounts`,icon:`magnifier`},{id:`outreach`,index:2,side:`L`,color:`#facc15`,pathD:`M46 255 H142 V243 H320`,barX1:46,barX2:90,barY:255,pinX:335,pinY:243,title:`Outreach`,subtitle:`Sequences on every channel`,icon:`plane`},{id:`meetings`,index:3,side:`L`,color:`#4ade80`,pathD:`M91 356 H198 V266 H320`,barX1:91,barX2:135,barY:356,pinX:335,pinY:266,title:`Meetings`,subtitle:`Demos booked for you`,icon:`calendar`},{id:`pipeline`,index:4,side:`R`,color:`#22d3ee`,pathD:`M525 199 H603 V64 H755`,barX1:711,barX2:755,barY:64,pinX:502,pinY:199,title:`Pipeline`,subtitle:`Stages and deal health`,icon:`bars`},{id:`proposals`,index:5,side:`R`,color:`#4ade80`,pathD:`M525 221 H626 V143 H800`,barX1:756,barX2:800,barY:143,pinX:502,pinY:221,title:`Proposals`,subtitle:`Quotes with live margin`,icon:`document`},{id:`closing`,index:6,side:`R`,color:`#fb5a3c`,pathD:`M525 244 H777`,barX1:733,barX2:777,barY:244,pinX:502,pinY:244,title:`Closing`,subtitle:`Approvals and signatures`,icon:`pen`},{id:`revenue`,index:7,side:`R`,color:`#facc15`,pathD:`M525 267 H614 V345 H732`,barX1:688,barX2:732,barY:345,pinX:502,pinY:267,title:`Revenue`,subtitle:`Invoices and forecasts`,icon:`trend`}],Gf=200,Kf=64,qf=9,Jf=12,Yf=3,Xf=3.8,Zf=.45;function Qf({type:e,color:t}){let n={stroke:t,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`};switch(e){case`funnel`:return(0,z.jsx)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:(0,z.jsx)(`path`,{d:`M3 4h14l-5.5 6.5v5l-3-1.5V10.5L3 4z`,...n,fill:t+`18`})});case`magnifier`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5`,...n,fill:t+`18`}),(0,z.jsx)(`line`,{x1:`12`,y1:`12`,x2:`17`,y2:`17`,...n})]});case`plane`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`path`,{d:`M2 10L18 4 14 10 18 16 2 10z`,...n,fill:t+`18`}),(0,z.jsx)(`line`,{x1:`14`,y1:`10`,x2:`8`,y2:`10`,...n})]});case`calendar`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`rect`,{x:`3`,y:`4`,width:`14`,height:`13`,rx:`2`,...n,fill:t+`18`}),(0,z.jsx)(`line`,{x1:`7`,y1:`2`,x2:`7`,y2:`6`,...n}),(0,z.jsx)(`line`,{x1:`13`,y1:`2`,x2:`13`,y2:`6`,...n}),(0,z.jsx)(`polyline`,{points:`6.5,11 9,13.5 14,8.5`,...n})]});case`bars`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`rect`,{x:`3`,y:`10`,width:`3`,height:`7`,rx:`1`,fill:t,opacity:`0.8`}),(0,z.jsx)(`rect`,{x:`8.5`,y:`6`,width:`3`,height:`11`,rx:`1`,fill:t,opacity:`0.8`}),(0,z.jsx)(`rect`,{x:`14`,y:`12`,width:`3`,height:`5`,rx:`1`,fill:t,opacity:`0.8`})]});case`document`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`path`,{d:`M5 3h7l3 3v11a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z`,...n,fill:t+`18`}),(0,z.jsx)(`path`,{d:`M12 3v3h3`,stroke:t,strokeWidth:`1.4`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,z.jsx)(`line`,{x1:`7`,y1:`9`,x2:`13`,y2:`9`,stroke:t,strokeWidth:`1.4`,strokeLinecap:`round`}),(0,z.jsx)(`line`,{x1:`7`,y1:`12`,x2:`13`,y2:`12`,stroke:t,strokeWidth:`1.4`,strokeLinecap:`round`}),(0,z.jsx)(`line`,{x1:`7`,y1:`15`,x2:`11`,y2:`15`,stroke:t,strokeWidth:`1.4`,strokeLinecap:`round`})]});case`pen`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`path`,{d:`M14 2l4 4-9 9H5v-4L14 2z`,...n,fill:t+`18`}),(0,z.jsx)(`line`,{x1:`3`,y1:`18`,x2:`17`,y2:`18`,...n})]});case`trend`:return(0,z.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,width:`20`,height:`20`,"aria-hidden":`true`,children:[(0,z.jsx)(`polyline`,{points:`2,15 6,10 10,12 14,6 18,3`,...n}),(0,z.jsx)(`polyline`,{points:`13.5,3 18,3 18,7.5`,...n})]});default:return null}}function $f({node:e,isHovered:t,onHover:n}){let r=e.side===`L`,i=r?e.barX1+Uf-8-Gf:e.barX2+Uf+8,a=e.barY-Kf/2,o=r?`se-slide-in-left`:`se-slide-in-right`,s=200+e.index*90;return(0,z.jsxs)(`div`,{onMouseEnter:()=>n(e.id),onMouseLeave:()=>n(null),style:{position:`absolute`,left:`${i}px`,top:`${a}px`,width:`${Gf}px`,height:`${Kf}px`,borderRadius:`16px`,background:`linear-gradient(160deg, #141414 0%, #0a0a0a 100%)`,border:`1px solid ${t?e.color+`66`:`#262626`}`,display:`flex`,alignItems:`center`,gap:`12px`,padding:`0 14px`,boxSizing:`border-box`,cursor:`default`,boxShadow:t?`0 0 0 1px ${e.color}33, 0 10px 24px -6px ${e.color}44`:`0 4px 14px rgba(0,0,0,0.4)`,transform:t?`translateY(-2px)`:`translateY(0)`,transition:`transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease`,animation:`${o} 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) ${s}ms both`,willChange:`transform, opacity`,zIndex:2,userSelect:`none`},children:[(0,z.jsx)(`div`,{style:{width:`38px`,height:`38px`,borderRadius:`11px`,flexShrink:0,background:`color-mix(in srgb, ${e.color} 12%, #0a0a0a)`,border:`1px solid color-mix(in srgb, ${e.color} 26%, transparent)`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,z.jsx)(Qf,{type:e.icon,color:e.color})}),(0,z.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,z.jsx)(`div`,{style:{fontSize:`14px`,fontWeight:600,color:`#f2f2f2`,lineHeight:1.25,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:e.title}),(0,z.jsx)(`div`,{style:{fontSize:`11px`,color:`#8a8a8a`,marginTop:`4px`,lineHeight:1.25,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:e.subtitle})]})]})}function ep(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(1),[r,i]=(0,_.useState)(null);return(0,_.useEffect)(()=>{let t=e.current;if(!t)return;let r=()=>{let e=t.clientWidth;e>0&&n(Math.min(1,e/Vf))};r();let i=new ResizeObserver(r);return i.observe(t),()=>i.disconnect()},[]),(0,z.jsxs)(`section`,{style:{background:`#000000`,padding:`80px 0`,position:`relative`,overflow:`hidden`},"aria-label":`Sales Engine diagram`,children:[(0,z.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`48px`,padding:`0 24px`},children:[(0,z.jsx)(`h2`,{style:{fontSize:`clamp(28px, 3.5vw, 42px)`,fontWeight:700,color:`#ffffff`,letterSpacing:`-0.025em`,marginBottom:`12px`,lineHeight:1.2},children:`How the Sales Engine works`}),(0,z.jsx)(`p`,{style:{fontSize:`17px`,color:`#9ca3af`,maxWidth:`520px`,margin:`0 auto`,lineHeight:1.6},children:`Every prospect, touchpoint, and deal converted automatically through one intelligent system.`})]}),(0,z.jsx)(`style`,{children:`
        /* Card entry animations */
        @keyframes se-slide-in-left {
          from { opacity: 0; transform: translateX(-18px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes se-slide-in-right {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        /* Pulse traveller: 6 to -100 dashoffset */
        @keyframes se-pulse-travel {
          from { stroke-dashoffset: 6; }
          to   { stroke-dashoffset: -100; }
        }

        /* End-bar flash: left at 0%, right at ~90% */
        @keyframes se-bar-flash-left {
          0%   { opacity: 1; stroke-width: 4.5px; }
          9%   { opacity: 0.55; stroke-width: 3px; }
          100% { opacity: 0.55; stroke-width: 3px; }
        }
        @keyframes se-bar-flash-right {
          0%   { opacity: 0.55; stroke-width: 3px; }
          86%  { opacity: 0.55; stroke-width: 3px; }
          92%  { opacity: 1; stroke-width: 4.5px; }
          100% { opacity: 0.55; stroke-width: 3px; }
        }

        /* Pin glow: left at ~90% (arrival), right at ~0% (departure) */
        @keyframes se-pin-glow-left {
          0%   { filter: drop-shadow(0 0 0 transparent); opacity: 0.7; }
          85%  { filter: drop-shadow(0 0 0 transparent); opacity: 0.7; }
          92%  { filter: drop-shadow(0 0 5px currentColor); opacity: 1; }
          100% { filter: drop-shadow(0 0 0 transparent); opacity: 0.7; }
        }
        @keyframes se-pin-glow-right {
          0%   { filter: drop-shadow(0 0 5px currentColor); opacity: 1; }
          10%  { filter: drop-shadow(0 0 0 transparent); opacity: 0.7; }
          100% { filter: drop-shadow(0 0 0 transparent); opacity: 0.7; }
        }

        /* Respect prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          .se-pulse-path { display: none !important; }
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}),(0,z.jsx)(`div`,{ref:e,style:{width:`100%`,overflow:`hidden`,display:`flex`,justifyContent:`center`},children:(0,z.jsx)(`div`,{style:{position:`relative`,width:`${Vf*t}px`,height:`${Hf*t}px`,flexShrink:0,margin:`0 auto`},children:(0,z.jsxs)(`div`,{style:{position:`absolute`,top:0,left:0,width:`${Vf}px`,height:`${Hf}px`,transform:`scale(${t})`,transformOrigin:`top left`,background:`#000000`,overflow:`hidden`},children:[(0,z.jsxs)(`svg`,{viewBox:`0 0 ${Vf} ${Hf}`,width:Vf,height:Hf,style:{position:`absolute`,top:0,left:0,width:`${Vf}px`,height:`${Hf}px`,display:`block`},"aria-hidden":`true`,children:[(0,z.jsxs)(`defs`,{children:[(0,z.jsxs)(`linearGradient`,{id:`seChipGradient`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,z.jsx)(`stop`,{offset:`0%`,stopColor:`#2e2e2e`}),(0,z.jsx)(`stop`,{offset:`100%`,stopColor:`#121212`})]}),(0,z.jsxs)(`linearGradient`,{id:`seSilverGradient`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,z.jsx)(`stop`,{offset:`0%`,stopColor:`#e8e8e8`}),(0,z.jsx)(`stop`,{offset:`100%`,stopColor:`#9a9a9a`})]})]}),(0,z.jsxs)(`g`,{transform:`translate(${Uf}, 0)`,children:[Wf.map(e=>{let t=r===e.id;return(0,z.jsx)(`path`,{d:e.pathD,fill:`none`,stroke:t?e.color:`#3a3a3a`,strokeWidth:t?2:1.5,strokeLinecap:`square`,strokeLinejoin:`miter`,style:{transition:`stroke 0.25s ease, stroke-width 0.25s ease`}},`base-line-${e.id}`)}),Wf.map(e=>{let t=`${e.index*Zf}s`;return(0,z.jsx)(`path`,{className:`se-pulse-path`,d:e.pathD,fill:`none`,stroke:e.color,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,pathLength:`100`,strokeDasharray:`6 94`,style:{animation:`se-pulse-travel ${Xf}s linear infinite`,animationDelay:t,filter:`drop-shadow(0 0 3px ${e.color})`}},`pulse-${e.id}`)}),Wf.map(e=>{let t=e.side===`L`,n=r===e.id,i=`${e.index*Zf}s`,a=t?`se-bar-flash-left`:`se-bar-flash-right`;return(0,z.jsx)(`line`,{x1:e.barX1,y1:e.barY,x2:e.barX2,y2:e.barY,stroke:e.color,strokeWidth:`3`,strokeLinecap:`round`,opacity:`0.55`,style:{animation:`${a} ${Xf}s linear infinite`,animationDelay:i,filter:n?`drop-shadow(0 0 6px ${e.color})`:`none`,transition:`filter 0.25s ease`}},`bar-${e.id}`)}),(0,z.jsx)(`rect`,{x:`320`,y:`170`,width:`205`,height:`126`,rx:`30`,ry:`30`,fill:`url(#seChipGradient)`,stroke:`#2c2c2c`,strokeWidth:`3`}),(0,z.jsx)(`rect`,{x:`322`,y:`172`,width:`201`,height:`122`,rx:`28`,ry:`28`,fill:`none`,stroke:`rgba(255, 255, 255, 0.06)`,strokeWidth:`1`}),(0,z.jsx)(`text`,{x:`422.5`,y:`239`,textAnchor:`middle`,dominantBaseline:`central`,fontFamily:`Arial, sans-serif`,fontSize:`22`,fontWeight:`bold`,fill:`url(#seSilverGradient)`,children:`Sales Engine`}),Wf.map(e=>{let t=e.side===`L`,n=r===e.id,i=`${e.index*Zf}s`,a=t?`se-pin-glow-left`:`se-pin-glow-right`,o=e.pinY-Jf/2;return(0,z.jsx)(`rect`,{x:e.pinX,y:o,width:qf,height:Jf,rx:Yf,ry:Yf,fill:e.color,color:e.color,opacity:n?1:.7,style:{animation:`${a} ${Xf}s linear infinite`,animationDelay:i,filter:n?`drop-shadow(0 0 6px ${e.color})`:void 0,transition:`opacity 0.25s ease, filter 0.25s ease`}},`pin-${e.id}`)})]})]}),Wf.map(e=>(0,z.jsx)($f,{node:e,isHovered:r===e.id,onHover:i},`card-${e.id}`))]})})}),(0,z.jsx)(`p`,{style:{textAlign:`center`,color:`#8a8a8a`,fontSize:`12px`,marginTop:`20px`,marginBottom:0,fontFamily:`inherit`,letterSpacing:`0.01em`},children:`Hover a node to follow its line into the engine`})]})}var tp=[{num:`01`,color:`#22d3ee`,tag:`SPEED`,title:`AI Match Scoring`,desc:`Instantly identify the best-fit vendors and buyers with intelligent percentage scoring.`,stat:`94%`,statLabel:`best-fit match`,Icon:ei},{num:`02`,color:`#34d399`,tag:`SCALE`,title:`Instant Quotations`,desc:`Generate professional, data-backed proposals in minutes, not hours.`,stat:`5 min`,statLabel:`to a finished proposal`,Icon:br},{num:`03`,color:`#a5b4fc`,tag:`SECURE`,title:`High Security`,desc:`Enterprise-grade encryption and secure deal rooms for peace of mind.`,stat:`256-bit`,statLabel:`encryption`,Icon:Rr},{num:`04`,color:`#c084fc`,tag:`ADAPT`,title:`Flexible Workflows`,desc:`Automate your approval pipelines and tailor routing to your team's needs.`,stat:`3x`,statLabel:`faster approvals`,Icon:Hr},{num:`05`,color:`#f472b6`,tag:`PROFIT`,title:`Real-time Margins`,desc:`Dynamic pricing models give you live margin insights before you send a quote.`,stat:`+18%`,statLabel:`margin uplift`,Icon:Kr},{num:`06`,color:`#fbbf24`,tag:`CONNECT`,title:`Seamless Integrations`,desc:`Connect effortlessly with your existing CRM, ERP, and payment systems.`,stat:`100+`,statLabel:`connected apps`,Icon:wr}];function np(){let[e,t]=(0,_.useState)(null),[n,r]=(0,_.useState)(!1),i=(0,_.useRef)(null);(0,_.useEffect)(()=>{let e=i.current;if(!e)return;let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(r(!0),t.disconnect())},{threshold:.2});return t.observe(e),()=>t.disconnect()},[]);let a=e=>{t(t=>t===e?null:e)},o=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),a(t))};return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`style`,{children:`
        :root {
          --fill: #c084fc;
        }

        /* ── GRID LAYOUT (2 straight rows of 3, max-width 980px, gap 16px) ── */
        .fcr-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
          max-width: 980px;
          margin: 0 auto;
          width: 100%;
        }

        /* Phone (max-width 760px): 1 column, same 16px gap, no offsets */
        @media (max-width: 760px) {
          .fcr-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 16px;
          }
        }

        /* ── CARD BASE (Height 270px, radius 20px) ── */
        .fcr-card {
          height: 270px;
          border-radius: 20px;
          overflow: hidden;
          background: #0b101c;
          border: 1px solid color-mix(in srgb, var(--c) 22%, #1d2640);
          cursor: pointer;
          position: relative;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.6s cubic-bezier(0.4, 0, 0.2, 1),
                      box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .fcr-card:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 3px;
        }

        /* Scroll entrance */
        .fcr-card-enter {
          opacity: 0;
          transform: translateY(24px);
        }
        .fcr-card-visible {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
                      transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        /* ── THE HOVER MECHANIC (Corner Circles - Scaled for 270px card) ── */
        /* Circle 1: rest top -125px, left -58px, 128 x 170px, 50% radius */
        .fcr-circle-1 {
          position: absolute;
          top: -125px;
          left: -58px;
          width: 128px;
          height: 170px;
          border-radius: 50%;
          background: color-mix(in srgb, var(--c) 16%, #0b101c);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
          z-index: 1;
        }

        /* Circle 2: rest bottom -108px, right -58px, 136 x 162px, 50% radius */
        .fcr-circle-2 {
          position: absolute;
          bottom: -108px;
          right: -58px;
          width: 136px;
          height: 162px;
          border-radius: 50%;
          background: color-mix(in srgb, var(--c) 11%, #0b101c);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          transition-delay: 0.05s;
          pointer-events: none;
          z-index: 1;
        }

        /* Faint dotted pattern (1px dots, 16px grid, accent at 50%) fading from top-right */
        .fcr-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, color-mix(in srgb, var(--c) 50%, transparent) 1px, transparent 1px);
          background-size: 16px 16px;
          opacity: 0.3;
          mask-image: radial-gradient(circle at top right, black 20%, transparent 75%);
          -webkit-mask-image: radial-gradient(circle at top right, black 20%, transparent 75%);
          transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
          z-index: 1;
        }

        /* Hover / Focus / Open State - ALL cards fill with var(--fill) purple */
        .fcr-card:hover,
        .fcr-card:focus-visible,
        .fcr-card.open {
          border-color: var(--fill);
          box-shadow: 0 24px 60px color-mix(in srgb, var(--fill) 28%, transparent);
        }

        .fcr-card:hover .fcr-circle-1,
        .fcr-card:focus-visible .fcr-circle-1,
        .fcr-card.open .fcr-circle-1 {
          top: -35%;
          left: -35%;
          width: 170%;
          height: 170%;
          background: color-mix(in srgb, var(--fill) 65%, #fff);
        }

        .fcr-card:hover .fcr-circle-2,
        .fcr-card:focus-visible .fcr-circle-2,
        .fcr-card.open .fcr-circle-2 {
          bottom: 0;
          right: 0;
          width: 100%;
          height: 100%;
          border-radius: 0;
          background: var(--fill);
        }

        .fcr-card:hover .fcr-dots,
        .fcr-card:focus-visible .fcr-dots,
        .fcr-card.open .fcr-dots {
          opacity: 0;
        }

        /* ── FRONT FACE (Top row sits 16px from top and 18px from sides; bottom 16px) ── */
        .fcr-front {
          position: absolute;
          inset: 0;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 2;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .fcr-card:hover .fcr-front,
        .fcr-card:focus-visible .fcr-front,
        .fcr-card.open .fcr-front {
          opacity: 0;
          transform: translateY(-12px);
          pointer-events: none;
        }

        .fcr-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .fcr-tag-pill {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: var(--c);
          background: color-mix(in srgb, var(--c) 10%, transparent);
          border: 1px solid color-mix(in srgb, var(--c) 28%, transparent);
          padding: 3px 9px;
          border-radius: 9999px;
          line-height: 1.2;
        }

        .fcr-num {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.2);
          line-height: 1;
        }

        .fcr-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          margin: auto 0;
        }

        /* Icon tile 56 x 56, radius 16px - all icons use var(--fill) */
        .fcr-icon-tile {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: color-mix(in srgb, var(--fill) 12%, #080c14);
          border: 1px solid color-mix(in srgb, var(--fill) 28%, #080c14);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .fcr-icon-ring {
          position: absolute;
          inset: -1px;
          border-radius: 16px;
          border: 1px solid var(--fill);
          animation: fcrRing 3s ease-out infinite;
          pointer-events: none;
        }

        .fcr-icon-svg {
          color: var(--fill);
          animation: fcrFloat 4s ease-in-out infinite;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @keyframes fcrFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes fcrRing {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.35); opacity: 0; }
        }

        /* Gap between tile and title 12px, title 18px bold */
        .fcr-title {
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          margin-top: 12px;
          line-height: 1.25;
        }

        /* Hover hint bottom 16px */
        .fcr-bottom-hint {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 12px;
          color: #64748b;
          font-weight: 500;
        }

        .fcr-arrow {
          display: inline-block;
          animation: fcrArrow 1.8s ease-in-out infinite;
        }

        @keyframes fcrArrow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }

        /* ── REVEALED FACE (Inner padding 18px, gap 8px) ── */
        .fcr-revealed {
          position: absolute;
          inset: 0;
          padding: 18px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          gap: 8px;
          z-index: 3;
          opacity: 0;
          transform: translateY(18px);
          pointer-events: none;
          transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .fcr-card:hover .fcr-revealed,
        .fcr-card:focus-visible .fcr-revealed,
        .fcr-card.open .fcr-revealed {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
          transition-delay: 0.22s;
        }

        .fcr-revealed-tag {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #06121b;
          background: rgba(255, 255, 255, 0.33);
          padding: 3px 9px;
          border-radius: 9999px;
          align-self: flex-start;
          line-height: 1.2;
          margin: 0;
        }

        .fcr-revealed-title {
          font-size: 19px;
          font-weight: 800;
          color: #06121b;
          line-height: 1.2;
          margin: 0;
        }

        .fcr-revealed-desc {
          font-size: 12.5px;
          font-weight: 500;
          line-height: 1.5;
          color: #06121b;
          opacity: 0.9;
          margin: 0;
        }

        /* Divider: margin-top 4px, padding-top 10px */
        .fcr-divider {
          border: none;
          border-top: 1px solid rgba(6, 18, 27, 0.2);
          margin-top: 4px;
          padding-top: 10px;
          width: 100%;
        }

        .fcr-stat-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin: 0;
        }

        .fcr-stat-val {
          font-size: 26px;
          font-weight: 800;
          color: #06121b;
          line-height: 1;
        }

        .fcr-stat-label {
          font-size: 12px;
          font-weight: 600;
          color: #06121b;
          opacity: 0.85;
          line-height: 1.2;
        }

        /* ── PREFERS REDUCED MOTION ── */
        @media (prefers-reduced-motion: reduce) {
          .fcr-circle-1,
          .fcr-circle-2,
          .fcr-front,
          .fcr-revealed,
          .fcr-card,
          .fcr-card-visible {
            transition: none !important;
            animation: none !important;
          }
          .fcr-icon-ring,
          .fcr-icon-svg,
          .fcr-arrow {
            animation: none !important;
          }
        }
      `}),(0,z.jsx)(`div`,{className:`fcr-grid`,ref:i,children:tp.map((t,r)=>{let i=e===r,s=r%3,c=Math.floor(r/3),l=s*120+c*80;return(0,z.jsxs)(`div`,{tabIndex:0,role:`button`,"aria-label":t.title,"aria-expanded":i,onClick:()=>a(r),onKeyDown:e=>o(e,r),className:`fcr-card ${i?`open`:``} ${n?`fcr-card-visible`:`fcr-card-enter`}`,style:{"--c":t.color,transitionDelay:n?`${l}ms`:`0ms`},children:[(0,z.jsx)(`div`,{className:`fcr-circle-1`,"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`fcr-circle-2`,"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`fcr-dots`,"aria-hidden":`true`}),(0,z.jsxs)(`div`,{className:`fcr-front`,children:[(0,z.jsxs)(`div`,{className:`fcr-top-row`,children:[(0,z.jsx)(`span`,{className:`fcr-tag-pill`,children:t.tag}),(0,z.jsx)(`span`,{className:`fcr-num`,children:t.num})]}),(0,z.jsxs)(`div`,{className:`fcr-center`,children:[(0,z.jsxs)(`div`,{className:`fcr-icon-tile`,children:[(0,z.jsx)(`span`,{className:`fcr-icon-ring`,"aria-hidden":`true`}),(0,z.jsx)(`div`,{className:`fcr-icon-svg`,children:(0,z.jsx)(t.Icon,{size:24,strokeWidth:1.8})})]}),(0,z.jsx)(`h3`,{className:`fcr-title`,children:t.title})]}),(0,z.jsxs)(`div`,{className:`fcr-bottom-hint`,children:[(0,z.jsx)(`span`,{children:`Hover to explore`}),(0,z.jsx)(`span`,{className:`fcr-arrow`,"aria-hidden":`true`,children:(0,z.jsx)(Qn,{size:13})})]})]}),(0,z.jsxs)(`div`,{className:`fcr-revealed`,children:[(0,z.jsx)(`span`,{className:`fcr-revealed-tag`,children:t.tag}),(0,z.jsx)(`h3`,{className:`fcr-revealed-title`,children:t.title}),(0,z.jsx)(`p`,{className:`fcr-revealed-desc`,children:t.desc}),(0,z.jsx)(`div`,{className:`fcr-divider`}),(0,z.jsxs)(`div`,{className:`fcr-stat-row`,children:[(0,z.jsx)(`span`,{className:`fcr-stat-val`,children:t.stat}),(0,z.jsx)(`span`,{className:`fcr-stat-label`,children:t.statLabel})]})]})]},t.num)})})]})}var rp=()=>{let[e,t]=(0,_.useState)(`quote`),n=(0,_.useRef)(null),r=(0,_.useRef)(null),i=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=document.querySelector(`.navbar`);e&&H.set(e,{opacity:0,y:-20});let t=H.context(()=>{let t=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});e&&t.to(e,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(e,{clearProps:`y,transform`})}}),t.fromTo(n.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},e?`+=0.05`:0).fromTo(r.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(i.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{t.revert(),e&&H.set(e,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }



        /* Right Mockup Wrapper (Spacious74 Adapted) */
        .spacious-wrapper {
          background: linear-gradient(135deg, rgba(255,255,255,0.9), #3a4b8a, rgba(255,255,255,0.4));
          padding: 1px; /* Creates the crisp metallic border */
          border-radius: 1.25rem;
          box-shadow: 0px 1.5rem 2.5rem -0.5rem rgba(0,0,0,0.8);
          width: 100%;
          height: 100%;
        }

        .spacious-card {
          background: linear-gradient(135deg, #0B0F17 0%, #1e2a5e 43%, #0B0F17 100%);
          border-radius: 1.25rem;
          padding: 1.5rem;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsxs)(`h1`,{ref:n,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:[`Empower Your B2B `,(0,z.jsx)(`br`,{className:`hidden md:block`}),` Sales & Smart Quotations`]}),(0,z.jsx)(`p`,{ref:r,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Connect seamlessly with vendors and buyers, generate accurate proposals instantly, and manage your entire B2B sales pipeline in one unified platform.`}),(0,z.jsx)(`div`,{ref:i,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]}),(0,z.jsx)($,{}),(0,z.jsx)(ep,{}),(0,z.jsx)(`section`,{className:`py-20 px-6 border-y border-gray-800/50 font-sans`,children:(0,z.jsxs)(`div`,{className:`max-w-7xl mx-auto`,children:[(0,z.jsxs)(`div`,{className:`text-center mb-16`,children:[(0,z.jsx)(`h2`,{className:`text-3xl md:text-4xl font-bold text-white mb-4`,children:`Why choose HynaBiz for your business?`}),(0,z.jsx)(`p`,{className:`text-lg text-gray-400 max-w-2xl mx-auto`,children:`Designed from the ground up for the complexities of modern B2B transactions.`})]}),(0,z.jsx)(np,{})]})}),(0,z.jsxs)(`section`,{className:`py-20 px-6 relative overflow-hidden flex flex-col items-center font-sans`,children:[(0,z.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-br from-cyan-900/40 via-black to-blue-900/20`}),(0,z.jsxs)(`div`,{className:`max-w-4xl mx-auto text-center relative z-10 pt-10`,children:[(0,z.jsx)(`h2`,{className:`text-4xl md:text-5xl font-bold text-white mb-6`,children:`Experience how HynaBiz can set your sales team up for success today.`}),(0,z.jsx)(`p`,{className:`text-xl text-gray-300 mb-10 max-w-2xl mx-auto`,children:`Join thousands of modern B2B enterprises that are already closing deals faster and smarter.`}),(0,z.jsxs)(`button`,{className:`px-10 py-5 bg-white text-gray-900 hover:bg-gray-200 rounded-xl font-bold font-sans text-lg transition-all shadow-xl shadow-white/10 flex items-center justify-center gap-2 mx-auto`,children:[`Start your free trial `,(0,z.jsx)(fr,{size:20})]}),(0,z.jsx)(`p`,{className:`mt-6 text-sm text-gray-500`,children:`No credit card required. 14-day free trial.`})]})]})]})},ip=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Quotations & Proposals`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Create, manage, and track professional quotations to win more business.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},ap=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Inventory Management`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Keep your operations smooth with real-time inventory tracking and automated alerts.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},op=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Finance & Accounting`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Streamline your financial operations with intelligent tracking and comprehensive reporting.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},sp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Business Operations`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Orchestrate every aspect of your business operations from a single connected hub.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},cp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Discover Businesses`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Explore a vast network of verified businesses and expand your ecosystem.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},lp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Suppliers`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Find reliable suppliers tailored to your specific business needs.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},up=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Manufacturers`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Connect directly with manufacturers for streamlined procurement.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},dp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Distributors`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Expand your reach by partnering with global distributors.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},fp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Customers`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Identify and engage with a global base of potential customers.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},pp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Business Partners`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Forge strategic alliances to fuel mutual growth.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},mp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Product Discovery`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Uncover innovative products and services from across the globe.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},hp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Trade Opportunities`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Seize new global and local trade possibilities easily.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},gp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Business Enquiries`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Manage and respond to inbound trade and service inquiries.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},_p=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Orders & Deals`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Track orders, finalize deals, and monitor your commerce pipeline.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},vp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`HynaBiz AI`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Empower your business with cutting-edge artificial intelligence.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},yp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Business Insights`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Unlock actionable insights to make informed, data-driven decisions.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},bp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Smart Workflows`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Automate operations and save valuable time across your organization.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})},xp=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let r=document.querySelector(`.navbar`);r&&H.set(r,{opacity:0,y:-20});let i=H.context(()=>{let i=H.timeline({delay:1.4,defaults:{ease:`power3.out`}});r&&i.to(r,{opacity:1,y:0,duration:.65,ease:`power2.out`,onComplete:()=>{H.set(r,{clearProps:`y,transform`})}}),i.fromTo(e.current,{opacity:0,y:25,filter:`blur(16px)`,color:`rgba(255,255,255,0)`,textShadow:`0 10px 20px rgba(0,0,0,0.8)`},{opacity:1,y:0,filter:`blur(0px)`,color:`#ffffff`,textShadow:`none`,duration:.9,ease:`power2.out`},r?`+=0.05`:0).fromTo(t.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.4`).fromTo(n.current,{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:`power2.out`},`-=0.3`)});return()=>{i.revert(),r&&H.set(r,{clearProps:`all`})}},[]),(0,z.jsxs)(`div`,{className:`bg-black text-gray-300 min-h-screen font-sans selection:bg-cyan-500/30`,children:[(0,z.jsx)(`style`,{children:`
        /* Uiverse.io Get Started Button by Javierrocadev - Compact & Proportional */
        .uiverse-btn {
          position: relative;
          background-color: #262626;
          height: 48px;
          width: 170px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 12px;
          padding: 0 16px;
          color: #f9fafb;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          overflow: hidden;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
        }

        .uiverse-btn-text {
          position: relative;
          z-index: 20;
          transition: color 0.4s ease;
        }

        .uiverse-btn-icon {
          position: relative;
          z-index: 20;
          transition: transform 0.4s ease, color 0.4s ease;
        }

        /* Violet Glowing Orb (Before) */
        .uiverse-btn::before {
          content: '';
          position: absolute;
          width: 28px;
          height: 28px;
          right: 2px;
          top: 2px;
          z-index: 10;
          background-color: #8b5cf6;
          border-radius: 50%;
          filter: blur(10px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Rose Glowing Orb (After) */
        .uiverse-btn::after {
          content: '';
          position: absolute;
          width: 44px;
          height: 44px;
          right: 14px;
          top: 6px;
          z-index: 10;
          background-color: #fda4af;
          border-radius: 50%;
          filter: blur(12px);
          transition: all 0.4s ease;
          pointer-events: none;
        }

        /* Hover States */
        .uiverse-btn:hover {
          border-color: #fda4af;
          color: #fda4af;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 2px;
          box-shadow: 0 8px 25px -4px rgba(162, 28, 175, 0.45);
        }

        .uiverse-btn:hover .uiverse-btn-icon {
          transform: translateX(3px);
          color: #fda4af;
        }

        .uiverse-btn:hover::before {
          right: 22px;
          top: auto;
          bottom: -16px;
          box-shadow: 12px 12px 16px 18px #a21caf;
          filter: blur(14px);
        }

        .uiverse-btn:hover::after {
          right: -16px;
        }
      `}),(0,z.jsxs)(`section`,{className:`relative pt-[calc(var(--navbar-height,80px)+40px)] pb-64 px-6 overflow-hidden min-h-screen flex flex-col justify-start items-center text-center`,children:[(0,z.jsx)(zf,{}),(0,z.jsxs)(`div`,{className:`max-w-[1100px] w-full mx-auto flex flex-col items-center relative z-10 font-sans`,children:[(0,z.jsx)(`h1`,{ref:e,className:`text-[clamp(32px,4.3vw,54px)] leading-[1.15] font-[800] tracking-[-0.025em] text-white mb-[20px] whitespace-normal lg:whitespace-nowrap`,children:`Reports & Analytics`}),(0,z.jsx)(`p`,{ref:t,className:`text-[19px] font-normal max-w-[640px] leading-[1.6] text-[#94a3b8] tracking-[-0.01em] mx-auto mt-0 mb-0`,children:`Comprehensive reporting tools to monitor performance at every level.`}),(0,z.jsx)(`div`,{ref:n,className:`flex justify-center w-full mt-[28px]`,children:(0,z.jsxs)(`button`,{className:`uiverse-btn`,children:[(0,z.jsx)(`span`,{className:`uiverse-btn-text`,children:`Get Started`}),(0,z.jsx)(Qn,{size:18,className:`uiverse-btn-icon`})]})})]})]})]})};function Sp(){return(0,z.jsx)(Cn,{basename:`/hynabiz`,children:(0,z.jsxs)(`div`,{className:`app-container`,children:[(0,z.jsx)(ri,{}),(0,z.jsxs)(Rt,{children:[(0,z.jsx)(R,{path:`/`,element:(0,z.jsx)(If,{})}),(0,z.jsx)(R,{path:`/crm`,element:(0,z.jsx)(Bf,{})}),(0,z.jsx)(R,{path:`/crm-page`,element:(0,z.jsx)(Bf,{})}),(0,z.jsx)(R,{path:`/hynabiz/crm`,element:(0,z.jsx)(Bf,{})}),(0,z.jsx)(R,{path:`/hynabiz/crm-page`,element:(0,z.jsx)(Bf,{})}),(0,z.jsx)(R,{path:`/crm-workspace`,element:(0,z.jsx)(Rf,{})}),(0,z.jsx)(R,{path:`/sales`,element:(0,z.jsx)(rp,{})}),(0,z.jsx)(R,{path:`/quotations`,element:(0,z.jsx)(ip,{})}),(0,z.jsx)(R,{path:`/inventory`,element:(0,z.jsx)(ap,{})}),(0,z.jsx)(R,{path:`/finance`,element:(0,z.jsx)(op,{})}),(0,z.jsx)(R,{path:`/business-operations`,element:(0,z.jsx)(sp,{})}),(0,z.jsx)(R,{path:`/discover-businesses`,element:(0,z.jsx)(cp,{})}),(0,z.jsx)(R,{path:`/suppliers`,element:(0,z.jsx)(lp,{})}),(0,z.jsx)(R,{path:`/manufacturers`,element:(0,z.jsx)(up,{})}),(0,z.jsx)(R,{path:`/distributors`,element:(0,z.jsx)(dp,{})}),(0,z.jsx)(R,{path:`/customers`,element:(0,z.jsx)(fp,{})}),(0,z.jsx)(R,{path:`/business-partners`,element:(0,z.jsx)(pp,{})}),(0,z.jsx)(R,{path:`/product-discovery`,element:(0,z.jsx)(mp,{})}),(0,z.jsx)(R,{path:`/trade-opportunities`,element:(0,z.jsx)(hp,{})}),(0,z.jsx)(R,{path:`/business-enquiries`,element:(0,z.jsx)(gp,{})}),(0,z.jsx)(R,{path:`/orders-deals`,element:(0,z.jsx)(_p,{})}),(0,z.jsx)(R,{path:`/hynabiz-ai`,element:(0,z.jsx)(vp,{})}),(0,z.jsx)(R,{path:`/business-insights`,element:(0,z.jsx)(yp,{})}),(0,z.jsx)(R,{path:`/smart-workflows`,element:(0,z.jsx)(bp,{})}),(0,z.jsx)(R,{path:`/reports-analytics`,element:(0,z.jsx)(xp,{})})]})]})})}(0,v.createRoot)(document.getElementById(`root`)).render((0,z.jsx)(_.StrictMode,{children:(0,z.jsx)(Sp,{})}));