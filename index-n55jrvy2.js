var vb=Object.create;var{getPrototypeOf:gb,defineProperty:wv,getOwnPropertyNames:Sb}=Object;var bb=Object.prototype.hasOwnProperty;var Ge=(G,ke,oe)=>{oe=G!=null?vb(gb(G)):{};let te=ke||!G||!G.__esModule?wv(oe,"default",{value:G,enumerable:!0}):oe;for(let ve of Sb(G))if(!bb.call(te,ve))wv(te,ve,{get:()=>G[ve],enumerable:!0});return te};var Ds=(G,ke)=>()=>(ke||G((ke={exports:{}}).exports,ke),ke.exports);var Ns=Ds((Pb,Ci)=>{(function(){function G(k,q){Object.defineProperty(te.prototype,k,{get:function(){console.warn("%s(...) is deprecated in plain JavaScript React classes. %s",q[0],q[1])}})}function ke(k){if(k===null||typeof k!=="object")return null;return k=h0&&k[h0]||k["@@iterator"],typeof k==="function"?k:null}function oe(k,q){k=(k=k.constructor)&&(k.displayName||k.name)||"ReactClass";var h=k+"."+q;D[h]||(console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",q,k),D[h]=!0)}function te(k,q,h){this.props=k,this.context=q,this.refs=Vo,this.updater=h||Us}function ve(){}function Be(k,q,h){this.props=k,this.context=q,this.refs=Vo,this.updater=h||Us}function _a(){}function z(k){return""+k}function ta(k){try{z(k);var q=!1}catch(N){q=!0}if(q){q=console;var h=q.error,j=typeof Symbol==="function"&&Symbol.toStringTag&&k[Symbol.toStringTag]||k.constructor.name||"Object";return h.call(q,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",j),z(k)}}function Sa(k){if(k==null)return null;if(typeof k==="function")return k.$$typeof===Jy?null:k.displayName||k.name||null;if(typeof k==="string")return k;switch(k){case Pe:return"Fragment";case W:return"Profiler";case P:return"StrictMode";case Lr:return"Suspense";case We:return"SuspenseList";case ho:return"Activity"}if(typeof k==="object")switch(typeof k.tag==="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),k.$$typeof){case be:return"Portal";case he:return k.displayName||"Context";case fe:return(k._context.displayName||"Context")+".Consumer";case Ae:var q=k.render;return k=k.displayName,k||(k=q.displayName||q.name||"",k=k!==""?"ForwardRef("+k+")":"ForwardRef"),k;case Ia:return q=k.displayName||null,q!==null?q:Sa(k.type)||"Memo";case pr:q=k._payload,k=k._init;try{return Sa(k(q))}catch(h){}}return null}function R(k){if(k===Pe)return"<>";if(typeof k==="object"&&k!==null&&k.$$typeof===pr)return"<...>";try{var q=Sa(k);return q?"<"+q+">":"<...>"}catch(h){return"<...>"}}function g(){var k=V.A;return k===null?null:k.getOwner()}function M(){return Error("react-stack-top-frame")}function xe(k){if(Zs.call(k,"key")){var q=Object.getOwnPropertyDescriptor(k,"key").get;if(q&&q.isReactWarning)return!1}return k.key!==void 0}function Ka(k,q){function h(){z0||(z0=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",q))}h.isReactWarning=!0,Object.defineProperty(k,"key",{get:h,configurable:!0})}function $e(){var k=Sa(this.type);return $n[k]||($n[k]=!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")),k=this.props.ref,k!==void 0?k:null}function He(k,q,h,j,N,F){var K=h.ref;return k={$$typeof:C,type:k,key:q,props:h,_owner:j},(K!==void 0?K:null)!==null?Object.defineProperty(k,"ref",{enumerable:!1,get:$e}):Object.defineProperty(k,"ref",{enumerable:!1,value:null}),k._store={},Object.defineProperty(k._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(k,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(k,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:N}),Object.defineProperty(k,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:F}),Object.freeze&&(Object.freeze(k.props),Object.freeze(k)),k}function Ta(k,q){return q=He(k.type,q,k.props,k._owner,k._debugStack,k._debugTask),k._store&&(q._store.validated=k._store.validated),q}function Va(k){ba(k)?k._store&&(k._store.validated=1):typeof k==="object"&&k!==null&&k.$$typeof===pr&&(k._payload.status==="fulfilled"?ba(k._payload.value)&&k._payload.value._store&&(k._payload.value._store.validated=1):k._store&&(k._store.validated=1))}function ba(k){return typeof k==="object"&&k!==null&&k.$$typeof===C}function $r(k){var q={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(h){return q[h]})}function Jr(k,q){return typeof k==="object"&&k!==null&&k.key!=null?(ta(k.key),$r(""+k.key)):q.toString(36)}function fo(k){switch(k.status){case"fulfilled":return k.value;case"rejected":throw k.reason;default:switch(typeof k.status==="string"?k.then(_a,_a):(k.status="pending",k.then(function(q){k.status==="pending"&&(k.status="fulfilled",k.value=q)},function(q){k.status==="pending"&&(k.status="rejected",k.reason=q)})),k.status){case"fulfilled":return k.value;case"rejected":throw k.reason}}throw k}function ia(k,q,h,j,N){var F=typeof k;if(F==="undefined"||F==="boolean")k=null;var K=!1;if(k===null)K=!0;else switch(F){case"bigint":case"string":case"number":K=!0;break;case"object":switch(k.$$typeof){case C:case be:K=!0;break;case pr:return K=k._init,ia(K(k._payload),q,h,j,N)}}if(K){K=k,N=N(K);var we=j===""?"."+Jr(K,0):j;return je(N)?(h="",we!=null&&(h=we.replace(Ys,"$&/")+"/"),ia(N,q,h,"",function(xa){return xa})):N!=null&&(ba(N)&&(N.key!=null&&(K&&K.key===N.key||ta(N.key)),h=Ta(N,h+(N.key==null||K&&K.key===N.key?"":(""+N.key).replace(Ys,"$&/")+"/")+we),j!==""&&K!=null&&ba(K)&&K.key==null&&K._store&&!K._store.validated&&(h._store.validated=2),N=h),q.push(N)),1}if(K=0,we=j===""?".":j+":",je(k))for(var U=0;U<k.length;U++)j=k[U],F=we+Jr(j,U),K+=ia(j,q,h,F,N);else if(U=ke(k),typeof U==="function")for(U===k.entries&&(Cs||console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."),Cs=!0),k=U.call(k),U=0;!(j=k.next()).done;)j=j.value,F=we+Jr(j,U++),K+=ia(j,q,h,F,N);else if(F==="object"){if(typeof k.then==="function")return ia(fo(k),q,h,j,N);throw q=String(k),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return K}function le(k,q,h){if(k==null)return k;var j=[],N=0;return ia(k,j,"","",function(F){return q.call(h,F,N++)}),j}function qr(k){if(k._status===-1){var q=k._ioInfo;q!=null&&(q.start=q.end=performance.now()),q=k._result;var h=q();if(h.then(function(N){if(k._status===0||k._status===-1){k._status=1,k._result=N;var F=k._ioInfo;F!=null&&(F.end=performance.now()),h.status===void 0&&(h.status="fulfilled",h.value=N)}},function(N){if(k._status===0||k._status===-1){k._status=2,k._result=N;var F=k._ioInfo;F!=null&&(F.end=performance.now()),h.status===void 0&&(h.status="rejected",h.reason=N)}}),q=k._ioInfo,q!=null){q.value=h;var j=h.displayName;typeof j==="string"&&(q.name=j)}k._status===-1&&(k._status=0,k._result=h)}if(k._status===1)return q=k._result,q===void 0&&console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,q),"default"in q||console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,q),q.default;throw k._result}function Q(){var k=V.H;return k===null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),k}function aa(){V.asyncTransitions--}function pe(k){if(Ln===null)try{var q=("require"+Math.random()).slice(0,7);Ln=(Ci&&Ci[q]).call(Ci,"timers").setImmediate}catch(h){Ln=function(j){R0===!1&&(R0=!0,typeof MessageChannel>"u"&&console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));var N=new MessageChannel;N.port1.onmessage=j,N.port2.postMessage(void 0)}}return Ln(k)}function me(k){return 1<k.length&&typeof AggregateError==="function"?AggregateError(k):k[0]}function Pa(k,q){q!==Wn-1&&console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "),Wn=q}function E(k,q,h){var j=V.actQueue;if(j!==null)if(j.length!==0)try{X(j),pe(function(){return E(k,q,h)});return}catch(N){V.thrownErrors.push(N)}else V.actQueue=null;0<V.thrownErrors.length?(j=me(V.thrownErrors),V.thrownErrors.length=0,h(j)):q(k)}function X(k){if(!Kn){Kn=!0;var q=0;try{for(;q<k.length;q++){var h=k[q];do{V.didUsePromise=!1;var j=h(!1);if(j!==null){if(V.didUsePromise){k[q]=h,k.splice(0,q);return}h=j}else break}while(1)}k.length=0}catch(N){k.splice(0,q+1),V.thrownErrors.push(N)}finally{Kn=!1}}}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var C=Symbol.for("react.transitional.element"),be=Symbol.for("react.portal"),Pe=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),fe=Symbol.for("react.consumer"),he=Symbol.for("react.context"),Ae=Symbol.for("react.forward_ref"),Lr=Symbol.for("react.suspense"),We=Symbol.for("react.suspense_list"),Ia=Symbol.for("react.memo"),pr=Symbol.for("react.lazy"),ho=Symbol.for("react.activity"),h0=Symbol.iterator,D={},Us={isMounted:function(){return!1},enqueueForceUpdate:function(k){oe(k,"forceUpdate")},enqueueReplaceState:function(k){oe(k,"replaceState")},enqueueSetState:function(k){oe(k,"setState")}},Xn=Object.assign,Vo={};Object.freeze(Vo),te.prototype.isReactComponent={},te.prototype.setState=function(k,q){if(typeof k!=="object"&&typeof k!=="function"&&k!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,q,"setState")},te.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};var ca={isMounted:["isMounted","Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],replaceState:["replaceState","Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]};for(en in ca)ca.hasOwnProperty(en)&&G(en,ca[en]);ve.prototype=te.prototype,ca=Be.prototype=new ve,ca.constructor=Be,Xn(ca,te.prototype),ca.isPureReactComponent=!0;var je=Array.isArray,Jy=Symbol.for("react.client.reference"),V={H:null,A:null,T:null,S:null,actQueue:null,asyncTransitions:0,isBatchingLegacy:!1,didScheduleLegacyUpdate:!1,didUsePromise:!1,thrownErrors:[],getCurrentStack:null,recentlyCreatedOwnerStacks:0},Zs=Object.prototype.hasOwnProperty,Me=console.createTask?console.createTask:function(){return null};ca={react_stack_bottom_frame:function(k){return k()}};var z0,Wr,$n={},Jn=ca.react_stack_bottom_frame.bind(ca,M)(),$i=Me(R(M)),Cs=!1,Ys=/\/+/g,Io=typeof reportError==="function"?reportError:function(k){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof k==="object"&&k!==null&&typeof k.message==="string"?String(k.message):String(k),error:k});if(!window.dispatchEvent(q))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",k);return}console.error(k)},R0=!1,Ln=null,Wn=0,Fn=!1,Kn=!1,Ly=typeof queueMicrotask==="function"?function(k){queueMicrotask(function(){return queueMicrotask(k)})}:pe;ca=Object.freeze({__proto__:null,c:function(k){return Q().useMemoCache(k)}});var en={map:le,forEach:function(k,q,h){le(k,function(){q.apply(this,arguments)},h)},count:function(k){var q=0;return le(k,function(){q++}),q},toArray:function(k){return le(k,function(q){return q})||[]},only:function(k){if(!ba(k))throw Error("React.Children.only expected to receive a single React element child.");return k}};Pb.Activity=ho,Pb.Children=en,Pb.Component=te,Pb.Fragment=Pe,Pb.Profiler=W,Pb.PureComponent=Be,Pb.StrictMode=P,Pb.Suspense=Lr,Pb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,Pb.__COMPILER_RUNTIME=ca,Pb.act=function(k){var q=V.actQueue,h=Wn;Wn++;var j=V.actQueue=q!==null?q:[],N=!1;try{var F=k()}catch(U){V.thrownErrors.push(U)}if(0<V.thrownErrors.length)throw Pa(q,h),k=me(V.thrownErrors),V.thrownErrors.length=0,k;if(F!==null&&typeof F==="object"&&typeof F.then==="function"){var K=F;return Ly(function(){N||Fn||(Fn=!0,console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"))}),{then:function(U,xa){N=!0,K.then(function(er){if(Pa(q,h),h===0){try{X(j),pe(function(){return E(er,U,xa)})}catch(Wy){V.thrownErrors.push(Wy)}if(0<V.thrownErrors.length){var an=me(V.thrownErrors);V.thrownErrors.length=0,xa(an)}}else U(er)},function(er){Pa(q,h),0<V.thrownErrors.length?(er=me(V.thrownErrors),V.thrownErrors.length=0,xa(er)):xa(er)})}}}var we=F;if(Pa(q,h),h===0&&(X(j),j.length!==0&&Ly(function(){N||Fn||(Fn=!0,console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"))}),V.actQueue=null),0<V.thrownErrors.length)throw k=me(V.thrownErrors),V.thrownErrors.length=0,k;return{then:function(U,xa){N=!0,h===0?(V.actQueue=j,pe(function(){return E(we,U,xa)})):U(we)}}},Pb.cache=function(k){return function(){return k.apply(null,arguments)}},Pb.cacheSignal=function(){return null},Pb.captureOwnerStack=function(){var k=V.getCurrentStack;return k===null?null:k()},Pb.cloneElement=function(k,q,h){if(k===null||k===void 0)throw Error("The argument must be a React element, but you passed "+k+".");var j=Xn({},k.props),N=k.key,F=k._owner;if(q!=null){var K;e:{if(Zs.call(q,"ref")&&(K=Object.getOwnPropertyDescriptor(q,"ref").get)&&K.isReactWarning){K=!1;break e}K=q.ref!==void 0}K&&(F=g()),xe(q)&&(ta(q.key),N=""+q.key);for(we in q)!Zs.call(q,we)||we==="key"||we==="__self"||we==="__source"||we==="ref"&&q.ref===void 0||(j[we]=q[we])}var we=arguments.length-2;if(we===1)j.children=h;else if(1<we){K=Array(we);for(var U=0;U<we;U++)K[U]=arguments[U+2];j.children=K}j=He(k.type,N,j,F,k._debugStack,k._debugTask);for(N=2;N<arguments.length;N++)Va(arguments[N]);return j},Pb.createContext=function(k){return k={$$typeof:he,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null},k.Provider=k,k.Consumer={$$typeof:fe,_context:k},k._currentRenderer=null,k._currentRenderer2=null,k},Pb.createElement=function(k,q,h){for(var j=2;j<arguments.length;j++)Va(arguments[j]);j={};var N=null;if(q!=null)for(U in Wr||!("__self"in q)||"key"in q||(Wr=!0,console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")),xe(q)&&(ta(q.key),N=""+q.key),q)Zs.call(q,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(j[U]=q[U]);var F=arguments.length-2;if(F===1)j.children=h;else if(1<F){for(var K=Array(F),we=0;we<F;we++)K[we]=arguments[we+2];Object.freeze&&Object.freeze(K),j.children=K}if(k&&k.defaultProps)for(U in F=k.defaultProps,F)j[U]===void 0&&(j[U]=F[U]);N&&Ka(j,typeof k==="function"?k.displayName||k.name||"Unknown":k);var U=1e4>V.recentlyCreatedOwnerStacks++;return He(k,N,j,g(),U?Error("react-stack-top-frame"):Jn,U?Me(R(k)):$i)},Pb.createRef=function(){var k={current:null};return Object.seal(k),k},Pb.forwardRef=function(k){k!=null&&k.$$typeof===Ia?console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."):typeof k!=="function"?console.error("forwardRef requires a render function but was given %s.",k===null?"null":typeof k):k.length!==0&&k.length!==2&&console.error("forwardRef render functions accept exactly two parameters: props and ref. %s",k.length===1?"Did you forget to use the ref parameter?":"Any additional parameter will be undefined."),k!=null&&k.defaultProps!=null&&console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");var q={$$typeof:Ae,render:k},h;return Object.defineProperty(q,"displayName",{enumerable:!1,configurable:!0,get:function(){return h},set:function(j){h=j,k.name||k.displayName||(Object.defineProperty(k,"name",{value:j}),k.displayName=j)}}),q},Pb.isValidElement=ba,Pb.lazy=function(k){k={_status:-1,_result:k};var q={$$typeof:pr,_payload:k,_init:qr},h={name:"lazy",start:-1,end:-1,value:null,owner:null,debugStack:Error("react-stack-top-frame"),debugTask:console.createTask?console.createTask("lazy()"):null};return k._ioInfo=h,q._debugInfo=[{awaited:h}],q},Pb.memo=function(k,q){k==null&&console.error("memo: The first argument must be a component. Instead received: %s",k===null?"null":typeof k),q={$$typeof:Ia,type:k,compare:q===void 0?null:q};var h;return Object.defineProperty(q,"displayName",{enumerable:!1,configurable:!0,get:function(){return h},set:function(j){h=j,k.name||k.displayName||(Object.defineProperty(k,"name",{value:j}),k.displayName=j)}}),q},Pb.startTransition=function(k){var q=V.T,h={};h._updatedFibers=new Set,V.T=h;try{var j=k(),N=V.S;N!==null&&N(h,j),typeof j==="object"&&j!==null&&typeof j.then==="function"&&(V.asyncTransitions++,j.then(aa,aa),j.then(_a,Io))}catch(F){Io(F)}finally{q===null&&h._updatedFibers&&(k=h._updatedFibers.size,h._updatedFibers.clear(),10<k&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")),q!==null&&h.types!==null&&(q.types!==null&&q.types!==h.types&&console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."),q.types=h.types),V.T=q}},Pb.unstable_useCacheRefresh=function(){return Q().useCacheRefresh()},Pb.use=function(k){return Q().use(k)},Pb.useActionState=function(k,q,h){return Q().useActionState(k,q,h)},Pb.useCallback=function(k,q){return Q().useCallback(k,q)},Pb.useContext=function(k){var q=Q();return k.$$typeof===fe&&console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"),q.useContext(k)},Pb.useDebugValue=function(k,q){return Q().useDebugValue(k,q)},Pb.useDeferredValue=function(k,q){return Q().useDeferredValue(k,q)},Pb.useEffect=function(k,q){return k==null&&console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"),Q().useEffect(k,q)},Pb.useEffectEvent=function(k){return Q().useEffectEvent(k)},Pb.useId=function(){return Q().useId()},Pb.useImperativeHandle=function(k,q,h){return Q().useImperativeHandle(k,q,h)},Pb.useInsertionEffect=function(k,q){return k==null&&console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"),Q().useInsertionEffect(k,q)},Pb.useLayoutEffect=function(k,q){return k==null&&console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"),Q().useLayoutEffect(k,q)},Pb.useMemo=function(k,q){return Q().useMemo(k,q)},Pb.useOptimistic=function(k,q){return Q().useOptimistic(k,q)},Pb.useReducer=function(k,q,h){return Q().useReducer(k,q,h)},Pb.useRef=function(k){return Q().useRef(k)},Pb.useState=function(k){return Q().useState(k)},Pb.useSyncExternalStore=function(k,q,h){return Q().useSyncExternalStore(k,q,h)},Pb.useTransition=function(){return Q().useTransition()},Pb.version="19.2.3",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()});var qv=Ds((fb)=>{(function(){function G(){if($r=!1,le){var E=fb.unstable_now();aa=E;var X=!0;try{e:{Va=!1,ba&&(ba=!1,fo(qr),qr=-1),Ta=!0;var C=He;try{a:{Be(E);for($e=oe(M);$e!==null&&!($e.expirationTime>E&&z());){var be=$e.callback;if(typeof be==="function"){$e.callback=null,He=$e.priorityLevel;var Pe=be($e.expirationTime<=E);if(E=fb.unstable_now(),typeof Pe==="function"){$e.callback=Pe,Be(E),X=!0;break a}$e===oe(M)&&te(M),Be(E)}else te(M);$e=oe(M)}if($e!==null)X=!0;else{var P=oe(xe);P!==null&&ta(_a,P.startTime-E),X=!1}}break e}finally{$e=null,He=C,Ta=!1}X=void 0}}finally{X?pe():le=!1}}}function ke(E,X){var C=E.length;E.push(X);e:for(;0<C;){var be=C-1>>>1,Pe=E[be];if(0<ve(Pe,X))E[be]=X,E[C]=Pe,C=be;else break e}}function oe(E){return E.length===0?null:E[0]}function te(E){if(E.length===0)return null;var X=E[0],C=E.pop();if(C!==X){E[0]=C;e:for(var be=0,Pe=E.length,P=Pe>>>1;be<P;){var W=2*(be+1)-1,fe=E[W],he=W+1,Ae=E[he];if(0>ve(fe,C))he<Pe&&0>ve(Ae,fe)?(E[be]=Ae,E[he]=C,be=he):(E[be]=fe,E[W]=C,be=W);else if(he<Pe&&0>ve(Ae,C))E[be]=Ae,E[he]=C,be=he;else break e}}return X}function ve(E,X){var C=E.sortIndex-X.sortIndex;return C!==0?C:E.id-X.id}function Be(E){for(var X=oe(xe);X!==null;){if(X.callback===null)te(xe);else if(X.startTime<=E)te(xe),X.sortIndex=X.expirationTime,ke(M,X);else break;X=oe(xe)}}function _a(E){if(ba=!1,Be(E),!Va)if(oe(M)!==null)Va=!0,le||(le=!0,pe());else{var X=oe(xe);X!==null&&ta(_a,X.startTime-E)}}function z(){return $r?!0:fb.unstable_now()-aa<Q?!1:!0}function ta(E,X){qr=Jr(function(){E(fb.unstable_now())},X)}if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()),fb.unstable_now=void 0,typeof performance==="object"&&typeof performance.now==="function"){var Sa=performance;fb.unstable_now=function(){return Sa.now()}}else{var R=Date,g=R.now();fb.unstable_now=function(){return R.now()-g}}var M=[],xe=[],Ka=1,$e=null,He=3,Ta=!1,Va=!1,ba=!1,$r=!1,Jr=typeof setTimeout==="function"?setTimeout:null,fo=typeof clearTimeout==="function"?clearTimeout:null,ia=typeof setImmediate<"u"?setImmediate:null,le=!1,qr=-1,Q=5,aa=-1;if(typeof ia==="function")var pe=function(){ia(G)};else if(typeof MessageChannel<"u"){var me=new MessageChannel,Pa=me.port2;me.port1.onmessage=G,pe=function(){Pa.postMessage(null)}}else pe=function(){Jr(G,0)};fb.unstable_IdlePriority=5,fb.unstable_ImmediatePriority=1,fb.unstable_LowPriority=4,fb.unstable_NormalPriority=3,fb.unstable_Profiling=null,fb.unstable_UserBlockingPriority=2,fb.unstable_cancelCallback=function(E){E.callback=null},fb.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<E?Math.floor(1000/E):5},fb.unstable_getCurrentPriorityLevel=function(){return He},fb.unstable_next=function(E){switch(He){case 1:case 2:case 3:var X=3;break;default:X=He}var C=He;He=X;try{return E()}finally{He=C}},fb.unstable_requestPaint=function(){$r=!0},fb.unstable_runWithPriority=function(E,X){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var C=He;He=E;try{return X()}finally{He=C}},fb.unstable_scheduleCallback=function(E,X,C){var be=fb.unstable_now();switch(typeof C==="object"&&C!==null?(C=C.delay,C=typeof C==="number"&&0<C?be+C:be):C=be,E){case 1:var Pe=-1;break;case 2:Pe=250;break;case 5:Pe=1073741823;break;case 4:Pe=1e4;break;default:Pe=5000}return Pe=C+Pe,E={id:Ka++,callback:X,priorityLevel:E,startTime:C,expirationTime:Pe,sortIndex:-1},C>be?(E.sortIndex=C,ke(xe,E),oe(M)===null&&E===oe(xe)&&(ba?(fo(qr),qr=-1):ba=!0,ta(_a,C-be))):(E.sortIndex=Pe,ke(M,E),Va||Ta||(Va=!0,le||(le=!0,pe()))),E},fb.unstable_shouldYield=z,fb.unstable_wrapCallback=function(E){var X=He;return function(){var C=He;He=X;try{return E.apply(this,arguments)}finally{He=C}}},typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()});var pv=Ds((hb)=>{var h_=Ge(Ns());(function(){function G(){}function ke(R){return""+R}function oe(R,g,M){var xe=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;try{ke(xe);var Ka=!1}catch($e){Ka=!0}return Ka&&(console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",typeof Symbol==="function"&&Symbol.toStringTag&&xe[Symbol.toStringTag]||xe.constructor.name||"Object"),ke(xe)),{$$typeof:ta,key:xe==null?null:""+xe,children:R,containerInfo:g,implementation:M}}function te(R,g){if(R==="font")return"";if(typeof g==="string")return g==="use-credentials"?g:""}function ve(R){return R===null?"`null`":R===void 0?"`undefined`":R===""?"an empty string":'something with type "'+typeof R+'"'}function Be(R){return R===null?"`null`":R===void 0?"`undefined`":R===""?"an empty string":typeof R==="string"?JSON.stringify(R):typeof R==="number"?"`"+R+"`":'something with type "'+typeof R+'"'}function _a(){var R=Sa.H;return R===null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),R}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var z={d:{f:G,r:function(){throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.")},D:G,C:G,L:G,m:G,X:G,S:G,M:G},p:0,findDOMNode:null},ta=Symbol.for("react.portal"),Sa=h_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;typeof Map==="function"&&Map.prototype!=null&&typeof Map.prototype.forEach==="function"&&typeof Set==="function"&&Set.prototype!=null&&typeof Set.prototype.clear==="function"&&typeof Set.prototype.forEach==="function"||console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"),hb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,hb.createPortal=function(R,g){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error("Target container is not a DOM element.");return oe(R,g,null,M)},hb.flushSync=function(R){var g=Sa.T,M=z.p;try{if(Sa.T=null,z.p=2,R)return R()}finally{Sa.T=g,z.p=M,z.d.f()&&console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.")}},hb.preconnect=function(R,g){typeof R==="string"&&R?g!=null&&typeof g!=="object"?console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.",Be(g)):g!=null&&typeof g.crossOrigin!=="string"&&console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.",ve(g.crossOrigin)):console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",ve(R)),typeof R==="string"&&(g?(g=g.crossOrigin,g=typeof g==="string"?g==="use-credentials"?g:"":void 0):g=null,z.d.C(R,g))},hb.prefetchDNS=function(R){if(typeof R!=="string"||!R)console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",ve(R));else if(1<arguments.length){var g=arguments[1];typeof g==="object"&&g.hasOwnProperty("crossOrigin")?console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",Be(g)):console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",Be(g))}typeof R==="string"&&z.d.D(R)},hb.preinit=function(R,g){if(typeof R==="string"&&R?g==null||typeof g!=="object"?console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.",Be(g)):g.as!=="style"&&g.as!=="script"&&console.error('ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".',Be(g.as)):console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",ve(R)),typeof R==="string"&&g&&typeof g.as==="string"){var M=g.as,xe=te(M,g.crossOrigin),Ka=typeof g.integrity==="string"?g.integrity:void 0,$e=typeof g.fetchPriority==="string"?g.fetchPriority:void 0;M==="style"?z.d.S(R,typeof g.precedence==="string"?g.precedence:void 0,{crossOrigin:xe,integrity:Ka,fetchPriority:$e}):M==="script"&&z.d.X(R,{crossOrigin:xe,integrity:Ka,fetchPriority:$e,nonce:typeof g.nonce==="string"?g.nonce:void 0})}},hb.preinitModule=function(R,g){var M="";if(typeof R==="string"&&R||(M+=" The `href` argument encountered was "+ve(R)+"."),g!==void 0&&typeof g!=="object"?M+=" The `options` argument encountered was "+ve(g)+".":g&&("as"in g)&&g.as!=="script"&&(M+=" The `as` option encountered was "+Be(g.as)+"."),M)console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s",M);else switch(M=g&&typeof g.as==="string"?g.as:"script",M){case"script":break;default:M=Be(M),console.error('ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)',M,R)}if(typeof R==="string")if(typeof g==="object"&&g!==null){if(g.as==null||g.as==="script")M=te(g.as,g.crossOrigin),z.d.M(R,{crossOrigin:M,integrity:typeof g.integrity==="string"?g.integrity:void 0,nonce:typeof g.nonce==="string"?g.nonce:void 0})}else g==null&&z.d.M(R)},hb.preload=function(R,g){var M="";if(typeof R==="string"&&R||(M+=" The `href` argument encountered was "+ve(R)+"."),g==null||typeof g!=="object"?M+=" The `options` argument encountered was "+ve(g)+".":typeof g.as==="string"&&g.as||(M+=" The `as` option encountered was "+ve(g.as)+"."),M&&console.error('ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s',M),typeof R==="string"&&typeof g==="object"&&g!==null&&typeof g.as==="string"){M=g.as;var xe=te(M,g.crossOrigin);z.d.L(R,M,{crossOrigin:xe,integrity:typeof g.integrity==="string"?g.integrity:void 0,nonce:typeof g.nonce==="string"?g.nonce:void 0,type:typeof g.type==="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority==="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy==="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet==="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes==="string"?g.imageSizes:void 0,media:typeof g.media==="string"?g.media:void 0})}},hb.preloadModule=function(R,g){var M="";typeof R==="string"&&R||(M+=" The `href` argument encountered was "+ve(R)+"."),g!==void 0&&typeof g!=="object"?M+=" The `options` argument encountered was "+ve(g)+".":g&&("as"in g)&&typeof g.as!=="string"&&(M+=" The `as` option encountered was "+ve(g.as)+"."),M&&console.error('ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s',M),typeof R==="string"&&(g?(M=te(g.as,g.crossOrigin),z.d.m(R,{as:typeof g.as==="string"&&g.as!=="script"?g.as:void 0,crossOrigin:M,integrity:typeof g.integrity==="string"?g.integrity:void 0})):z.d.m(R))},hb.requestFormReset=function(R){z.d.r(R)},hb.unstable_batchedUpdates=function(R,g){return R(g)},hb.useFormState=function(R,g,M){return _a().useFormState(R,g,M)},hb.useFormStatus=function(){return _a().useHostTransitionStatus()},hb.version="19.2.3",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()});var gv=Ds((y3,vv)=>{var zb=Ge(pv());vv.exports=zb});var Sv=Ds((Rb)=>{var qe=Ge(qv()),$y=Ge(Ns()),z_=Ge(gv());(function(){function G(e,a){for(e=e.memoizedState;e!==null&&0<a;)e=e.next,a--;return e}function ke(e,a,r,o){if(r>=a.length)return o;var n=a[r],s=ka(e)?e.slice():se({},e);return s[n]=ke(e[n],a,r+1,o),s}function oe(e,a,r){if(a.length!==r.length)console.warn("copyWithRename() expects paths of the same length");else{for(var o=0;o<r.length-1;o++)if(a[o]!==r[o]){console.warn("copyWithRename() expects paths to be the same except for the deepest key");return}return te(e,a,r,0)}}function te(e,a,r,o){var n=a[o],s=ka(e)?e.slice():se({},e);return o+1===a.length?(s[r[o]]=s[n],ka(s)?s.splice(n,1):delete s[n]):s[n]=te(e[n],a,r,o+1),s}function ve(e,a,r){var o=a[r],n=ka(e)?e.slice():se({},e);if(r+1===a.length)return ka(n)?n.splice(o,1):delete n[o],n;return n[o]=ve(e[o],a,r+1),n}function Be(){return!1}function _a(){return null}function z(){console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks")}function ta(){console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().")}function Sa(){}function R(){}function g(e){var a=[];return e.forEach(function(r){a.push(r)}),a.sort().join(", ")}function M(e,a,r,o){return new m6(e,a,r,o)}function xe(e,a){e.context===bn&&($l(e.current,2,a,e,null,null),ry())}function Ka(e,a){if(fr!==null){var r=a.staleFamilies;a=a.updatedFamilies,gu(),bt(e.current,a,r),ry()}}function $e(e){fr=e}function He(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ta(e){var a=e,r=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(r=a.return),e=a.return;while(e)}return a.tag===3?r:null}function Va(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function ba(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function $r(e){if(Ta(e)!==e)throw Error("Unable to find node on an unmounted component.")}function Jr(e){var a=e.alternate;if(!a){if(a=Ta(e),a===null)throw Error("Unable to find node on an unmounted component.");return a!==e?null:e}for(var r=e,o=a;;){var n=r.return;if(n===null)break;var s=n.alternate;if(s===null){if(o=n.return,o!==null){r=o;continue}break}if(n.child===s.child){for(s=n.child;s;){if(s===r)return $r(n),e;if(s===o)return $r(n),a;s=s.sibling}throw Error("Unable to find node on an unmounted component.")}if(r.return!==o.return)r=n,o=s;else{for(var y=!1,u=n.child;u;){if(u===r){y=!0,r=n,o=s;break}if(u===o){y=!0,o=n,r=s;break}u=u.sibling}if(!y){for(u=s.child;u;){if(u===r){y=!0,r=s,o=n;break}if(u===o){y=!0,o=s,r=n;break}u=u.sibling}if(!y)throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.")}}if(r.alternate!==o)throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.")}if(r.tag!==3)throw Error("Unable to find node on an unmounted component.");return r.stateNode.current===r?e:a}function fo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=fo(e),a!==null)return a;e=e.sibling}return null}function ia(e){if(e===null||typeof e!=="object")return null;return e=j1&&e[j1]||e["@@iterator"],typeof e==="function"?e:null}function le(e){if(e==null)return null;if(typeof e==="function")return e.$$typeof===jg?null:e.displayName||e.name||null;if(typeof e==="string")return e;switch(e){case iy:return"Fragment";case Tl:return"Profiler";case Nm:return"StrictMode";case Il:return"Suspense";case ed:return"SuspenseList";case ad:return"Activity"}if(typeof e==="object")switch(typeof e.tag==="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),e.$$typeof){case my:return"Portal";case _o:return e.displayName||"Context";case Vl:return(e._context.displayName||"Context")+".Consumer";case xu:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gm:return a=e.displayName||null,a!==null?a:le(e.type)||"Memo";case ir:a=e._payload,e=e._init;try{return le(e(a))}catch(r){}}return null}function qr(e){return typeof e.tag==="number"?Q(e):typeof e.name==="string"?e.name:null}function Q(e){var a=e.type;switch(e.tag){case 31:return"Activity";case 24:return"Cache";case 9:return(a._context.displayName||"Context")+".Consumer";case 10:return a.displayName||"Context";case 18:return"DehydratedFragment";case 11:return e=a.render,e=e.displayName||e.name||"",a.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 26:case 27:case 5:return a;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return le(a);case 8:return a===Nm?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 14:case 15:if(typeof a==="function")return a.displayName||a.name||null;if(typeof a==="string")return a;break;case 29:if(a=e._debugInfo,a!=null){for(var r=a.length-1;0<=r;r--)if(typeof a[r].name==="string")return a[r].name}if(e.return!==null)return Q(e.return)}return null}function aa(e){return{current:e}}function pe(e,a){0>Do?console.error("Unexpected pop."):(a!==od[Do]&&console.error("Unexpected Fiber popped."),e.current=rd[Do],rd[Do]=null,od[Do]=null,Do--)}function me(e,a,r){Do++,rd[Do]=e.current,od[Do]=r,e.current=a}function Pa(e){return e===null&&console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."),e}function E(e,a){me(wn,a,e),me(Eu,e,e),me(cn,null,e);var r=a.nodeType;switch(r){case 9:case 11:r=r===9?"#document":"#fragment",a=(a=a.documentElement)?(a=a.namespaceURI)?Iw(a):Fo:Fo;break;default:if(r=a.tagName,a=a.namespaceURI)a=Iw(a),a=e1(a,r);else switch(r){case"svg":a=Yy;break;case"math":a=Di;break;default:a=Fo}}r=r.toLowerCase(),r=L_(null,r),r={context:a,ancestorInfo:r},pe(cn,e),me(cn,r,e)}function X(e){pe(cn,e),pe(Eu,e),pe(wn,e)}function C(){return Pa(cn.current)}function be(e){e.memoizedState!==null&&me(Bm,e,e);var a=Pa(cn.current),r=e.type,o=e1(a.context,r);r=L_(a.ancestorInfo,r),o={context:o,ancestorInfo:r},a!==o&&(me(Eu,e,e),me(cn,o,e))}function Pe(e){Eu.current===e&&(pe(cn,e),pe(Eu,e)),Bm.current===e&&(pe(Bm,e),b0._currentValue=Ms)}function P(){}function W(){if(Qu===0){x1=console.log,E1=console.info,Q1=console.warn,O1=console.error,M1=console.group,D1=console.groupCollapsed,N1=console.groupEnd;var e={configurable:!0,enumerable:!0,value:P,writable:!0};Object.defineProperties(console,{info:e,log:e,warn:e,error:e,group:e,groupCollapsed:e,groupEnd:e})}Qu++}function fe(){if(Qu--,Qu===0){var e={configurable:!0,enumerable:!0,writable:!0};Object.defineProperties(console,{log:se({},e,{value:x1}),info:se({},e,{value:E1}),warn:se({},e,{value:Q1}),error:se({},e,{value:O1}),group:se({},e,{value:M1}),groupCollapsed:se({},e,{value:D1}),groupEnd:se({},e,{value:N1})})}0>Qu&&console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.")}function he(e){var a=Error.prepareStackTrace;if(Error.prepareStackTrace=void 0,e=e.stack,Error.prepareStackTrace=a,e.startsWith(`Error: react-stack-top-frame
`)&&(e=e.slice(29)),a=e.indexOf(`
`),a!==-1&&(e=e.slice(a+1)),a=e.indexOf("react_stack_bottom_frame"),a!==-1&&(a=e.lastIndexOf(`
`,a)),a!==-1)e=e.slice(0,a);else return"";return e}function Ae(e){if(nd===void 0)try{throw Error()}catch(r){var a=r.stack.trim().match(/\n( *(at )?)/);nd=a&&a[1]||"",G1=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+nd+e+G1}function Lr(e,a){if(!e||sd)return"";var r=yd.get(e);if(r!==void 0)return r;sd=!0,r=Error.prepareStackTrace,Error.prepareStackTrace=void 0;var o=null;o=S.H,S.H=null,W();try{var n={DetermineComponentFrameRoot:function(){try{if(a){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(A){var p=A}Reflect.construct(e,[],d)}else{try{d.call()}catch(A){p=A}e.call(d.prototype)}}else{try{throw Error()}catch(A){p=A}(d=e())&&typeof d.catch==="function"&&d.catch(function(){})}}catch(A){if(A&&p&&typeof A.stack==="string")return[A.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var y=n.DetermineComponentFrameRoot(),u=y[0],m=y[1];if(u&&m){var i=u.split(`
`),c=m.split(`
`);for(y=s=0;s<i.length&&!i[s].includes("DetermineComponentFrameRoot");)s++;for(;y<c.length&&!c[y].includes("DetermineComponentFrameRoot");)y++;if(s===i.length||y===c.length)for(s=i.length-1,y=c.length-1;1<=s&&0<=y&&i[s]!==c[y];)y--;for(;1<=s&&0<=y;s--,y--)if(i[s]!==c[y]){if(s!==1||y!==1)do if(s--,y--,0>y||i[s]!==c[y]){var w=`
`+i[s].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),typeof e==="function"&&yd.set(e,w),w}while(1<=s&&0<=y);break}}}finally{sd=!1,S.H=o,fe(),Error.prepareStackTrace=r}return i=(i=e?e.displayName||e.name:"")?Ae(i):"",typeof e==="function"&&yd.set(e,i),i}function We(e,a){switch(e.tag){case 26:case 27:case 5:return Ae(e.type);case 16:return Ae("Lazy");case 13:return e.child!==a&&a!==null?Ae("Suspense Fallback"):Ae("Suspense");case 19:return Ae("SuspenseList");case 0:case 15:return Lr(e.type,!1);case 11:return Lr(e.type.render,!1);case 1:return Lr(e.type,!0);case 31:return Ae("Activity");default:return""}}function Ia(e){try{var a="",r=null;do{a+=We(e,r);var o=e._debugInfo;if(o)for(var n=o.length-1;0<=n;n--){var s=o[n];if(typeof s.name==="string"){var y=a;e:{var{name:u,env:m,debugLocation:i}=s;if(i!=null){var c=he(i),w=c.lastIndexOf(`
`),d=w===-1?c:c.slice(w+1);if(d.indexOf(u)!==-1){var p=`
`+d;break e}}p=Ae(u+(m?" ["+m+"]":""))}a=y+p}}r=e,e=e.return}while(e);return a}catch(A){return`
Error generating stack: `+A.message+`
`+A.stack}}function pr(e){return(e=e?e.displayName||e.name:"")?Ae(e):""}function ho(){if(kr===null)return null;var e=kr._debugOwner;return e!=null?qr(e):null}function h0(){if(kr===null)return"";var e=kr;try{var a="";switch(e.tag===6&&(e=e.return),e.tag){case 26:case 27:case 5:a+=Ae(e.type);break;case 13:a+=Ae("Suspense");break;case 19:a+=Ae("SuspenseList");break;case 31:a+=Ae("Activity");break;case 30:case 0:case 15:case 1:e._debugOwner||a!==""||(a+=pr(e.type));break;case 11:e._debugOwner||a!==""||(a+=pr(e.type.render))}for(;e;)if(typeof e.tag==="number"){var r=e;e=r._debugOwner;var o=r._debugStack;if(e&&o){var n=he(o);n!==""&&(a+=`
`+n)}}else if(e.debugStack!=null){var s=e.debugStack;(e=e.owner)&&s&&(a+=`
`+he(s))}else break;var y=a}catch(u){y=`
Error generating stack: `+u.message+`
`+u.stack}return y}function D(e,a,r,o,n,s,y){var u=kr;Us(e);try{return e!==null&&e._debugTask?e._debugTask.run(a.bind(null,r,o,n,s,y)):a(r,o,n,s,y)}finally{Us(u)}throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.")}function Us(e){S.getCurrentStack=e===null?null:h0,to=!1,kr=e}function Xn(e){return typeof Symbol==="function"&&Symbol.toStringTag&&e[Symbol.toStringTag]||e.constructor.name||"Object"}function Vo(e){try{return ca(e),!1}catch(a){return!0}}function ca(e){return""+e}function je(e,a){if(Vo(e))return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.",a,Xn(e)),ca(e)}function Jy(e,a){if(Vo(e))return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.",a,Xn(e)),ca(e)}function V(e){if(Vo(e))return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.",Xn(e)),ca(e)}function Zs(e){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")return!1;var a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(a.isDisabled)return!0;if(!a.supportsFiber)return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"),!0;try{ly=a.inject(e),Qa=a}catch(r){console.error("React instrumentation encountered an error: %o.",r)}return a.checkDCE?!0:!1}function Me(e){if(typeof Ng==="function"&&Gg(e),Qa&&typeof Qa.setStrictMode==="function")try{Qa.setStrictMode(ly,e)}catch(a){co||(co=!0,console.error("React instrumentation encountered an error: %o",a))}}function z0(e){return e>>>=0,e===0?32:31-(Bg(e)/Hg|0)|0}function Wr(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return console.error("Should have found matching lanes. This is a bug in React."),e}}function $n(e,a,r){var o=e.pendingLanes;if(o===0)return 0;var n=0,s=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var u=o&134217727;return u!==0?(o=u&~s,o!==0?n=Wr(o):(y&=u,y!==0?n=Wr(y):r||(r=u&~e,r!==0&&(n=Wr(r))))):(u=o&~s,u!==0?n=Wr(u):y!==0?n=Wr(y):r||(r=o&~e,r!==0&&(n=Wr(r)))),n===0?0:a!==0&&a!==n&&(a&s)===0&&(s=n&-n,r=a&-a,s>=r||s===32&&(r&4194048)!==0)?a:n}function Jn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function $i(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return console.error("Should have found matching lanes. This is a bug in React."),-1}}function Cs(){var e=Zm;return Zm<<=1,(Zm&62914560)===0&&(Zm=4194304),e}function Ys(e){for(var a=[],r=0;31>r;r++)a.push(e);return a}function Io(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function R0(e,a,r,o,n,s){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var{entanglements:u,expirationTimes:m,hiddenUpdates:i}=e;for(r=y&~r;0<r;){var c=31-Da(r),w=1<<c;u[c]=0,m[c]=-1;var d=i[c];if(d!==null)for(i[c]=null,c=0;c<d.length;c++){var p=d[c];p!==null&&(p.lane&=-536870913)}r&=~w}o!==0&&Ln(e,o,0),s!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=s&~(y&~a))}function Ln(e,a,r){e.pendingLanes|=a,e.suspendedLanes&=~a;var o=31-Da(a);e.entangledLanes|=a,e.entanglements[o]=e.entanglements[o]|1073741824|r&261930}function Wn(e,a){var r=e.entangledLanes|=a;for(e=e.entanglements;r;){var o=31-Da(r),n=1<<o;n&a|e[o]&a&&(e[o]|=a),r&=~n}}function Fn(e,a){var r=a&-a;return r=(r&42)!==0?1:Kn(r),(r&(e.suspendedLanes|a))!==0?0:r}function Kn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ly(e,a,r){if(wo)for(e=e.pendingUpdatersLaneMap;0<r;){var o=31-Da(r),n=1<<o;e[o].add(a),r&=~n}}function en(e,a){if(wo)for(var{pendingUpdatersLaneMap:r,memoizedUpdaters:o}=e;0<a;){var n=31-Da(a);e=1<<n,n=r[n],0<n.size&&(n.forEach(function(s){var y=s.alternate;y!==null&&o.has(y)||o.add(s)}),n.clear()),a&=~e}}function k(e){return e&=-e,lr!==0&&lr<e?Br!==0&&Br<e?(e&134217727)!==0?qo:Cm:Br:lr}function q(){var e=Se.p;if(e!==0)return e;return e=window.event,e===void 0?qo:b1(e.type)}function h(e,a){var r=Se.p;try{return Se.p=e,a()}finally{Se.p=r}}function j(e){delete e[Ra],delete e[Na],delete e[ld],delete e[Ug],delete e[Zg]}function N(e){var a=e[Ra];if(a)return a;for(var r=e.parentNode;r;){if(a=r[pn]||r[Ra]){if(r=a.alternate,a.child!==null||r!==null&&r.child!==null)for(e=m1(e);e!==null;){if(r=e[Ra])return r;e=m1(e)}return a}e=r,r=e.parentNode}return null}function F(e){if(e=e[Ra]||e[pn]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function K(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error("getNodeFromInstance: Invalid argument.")}function we(e){var a=e[B1];return a||(a=e[B1]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function U(e){e[Ou]=!0}function xa(e,a){er(e,a),er(e+"Capture",a)}function er(e,a){ds[e]&&console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.",e),ds[e]=a;var r=e.toLowerCase();dd[r]=e,e==="onDoubleClick"&&(dd.ondblclick=e);for(e=0;e<a.length;e++)H1.add(a[e])}function an(e,a){Cg[a.type]||a.onChange||a.onInput||a.readOnly||a.disabled||a.value==null||(e==="select"?console.error("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`."):console.error("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.")),a.onChange||a.readOnly||a.disabled||a.checked==null||console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.")}function Wy(e){if(Gr.call(Z1,e))return!0;if(Gr.call(U1,e))return!1;if(Yg.test(e))return Z1[e]=!0;return U1[e]=!0,console.error("Invalid attribute name: `%s`",e),!1}function Q_(e,a,r){if(Wy(a)){if(!e.hasAttribute(a)){switch(typeof r){case"symbol":case"object":return r;case"function":return r;case"boolean":if(r===!1)return r}return r===void 0?void 0:null}if(e=e.getAttribute(a),e===""&&r===!0)return!0;return je(r,a),e===""+r?r:e}}function A0(e,a,r){if(Wy(a))if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var o=a.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(a);return}}je(r,a),e.setAttribute(a,""+r)}}function j0(e,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}je(r,a),e.setAttribute(a,""+r)}}function zo(e,a,r,o){if(o===null)e.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}je(o,r),e.setAttributeNS(a,r,""+o)}}function vr(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return V(e),e;default:return""}}function O_(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Hv(e,a,r){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof o<"u"&&typeof o.get==="function"&&typeof o.set==="function"){var{get:n,set:s}=o;return Object.defineProperty(e,a,{configurable:!0,get:function(){return n.call(this)},set:function(y){V(y),r=""+y,s.call(this,y)}}),Object.defineProperty(e,a,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(y){V(y),r=""+y},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ji(e){if(!e._valueTracker){var a=O_(e)?"checked":"value";e._valueTracker=Hv(e,a,""+e[a])}}function M_(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var r=a.getValue(),o="";return e&&(o=O_(e)?e.checked?"true":"false":e.value),e=o,e!==r?(a.setValue(e),!0):!1}function x0(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch(a){return e.body}}function gr(e){return e.replace(Xg,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function D_(e,a){a.checked===void 0||a.defaultChecked===void 0||Y1||(console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",ho()||"A component",a.type),Y1=!0),a.value===void 0||a.defaultValue===void 0||C1||(console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",ho()||"A component",a.type),C1=!0)}function Li(e,a,r,o,n,s,y,u){if(e.name="",y!=null&&typeof y!=="function"&&typeof y!=="symbol"&&typeof y!=="boolean"?(je(y,"type"),e.type=y):e.removeAttribute("type"),a!=null)if(y==="number"){if(a===0&&e.value===""||e.value!=a)e.value=""+vr(a)}else e.value!==""+vr(a)&&(e.value=""+vr(a));else y!=="submit"&&y!=="reset"||e.removeAttribute("value");a!=null?Wi(e,y,vr(a)):r!=null?Wi(e,y,vr(r)):o!=null&&e.removeAttribute("value"),n==null&&s!=null&&(e.defaultChecked=!!s),n!=null&&(e.checked=n&&typeof n!=="function"&&typeof n!=="symbol"),u!=null&&typeof u!=="function"&&typeof u!=="symbol"&&typeof u!=="boolean"?(je(u,"name"),e.name=""+vr(u)):e.removeAttribute("name")}function N_(e,a,r,o,n,s,y,u){if(s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"&&(je(s,"type"),e.type=s),a!=null||r!=null){if(!(s!=="submit"&&s!=="reset"||a!==void 0&&a!==null)){Ji(e);return}r=r!=null?""+vr(r):"",a=a!=null?""+vr(a):r,u||a===e.value||(e.value=a),e.defaultValue=a}o=o!=null?o:n,o=typeof o!=="function"&&typeof o!=="symbol"&&!!o,e.checked=u?e.checked:!!o,e.defaultChecked=!!o,y!=null&&typeof y!=="function"&&typeof y!=="symbol"&&typeof y!=="boolean"&&(je(y,"name"),e.name=y),Ji(e)}function Wi(e,a,r){a==="number"&&x0(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function G_(e,a){a.value==null&&(typeof a.children==="object"&&a.children!==null?$y.Children.forEach(a.children,function(r){r==null||typeof r==="string"||typeof r==="number"||typeof r==="bigint"||$1||($1=!0,console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."))}):a.dangerouslySetInnerHTML==null||J1||(J1=!0,console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))),a.selected==null||X1||(console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."),X1=!0)}function B_(){var e=ho();return e?`

Check the render method of \``+e+"`.":""}function Xs(e,a,r,o){if(e=e.options,a){a={};for(var n=0;n<r.length;n++)a["$"+r[n]]=!0;for(r=0;r<e.length;r++)n=a.hasOwnProperty("$"+e[r].value),e[r].selected!==n&&(e[r].selected=n),n&&o&&(e[r].defaultSelected=!0)}else{r=""+vr(r),a=null;for(n=0;n<e.length;n++){if(e[n].value===r){e[n].selected=!0,o&&(e[n].defaultSelected=!0);return}a!==null||e[n].disabled||(a=e[n])}a!==null&&(a.selected=!0)}}function H_(e,a){for(e=0;e<W1.length;e++){var r=W1[e];if(a[r]!=null){var o=ka(a[r]);a.multiple&&!o?console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s",r,B_()):!a.multiple&&o&&console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s",r,B_())}}a.value===void 0||a.defaultValue===void 0||L1||(console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"),L1=!0)}function U_(e,a){a.value===void 0||a.defaultValue===void 0||F1||(console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components",ho()||"A component"),F1=!0),a.children!=null&&a.value==null&&console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.")}function Z_(e,a,r){if(a!=null&&(a=""+vr(a),a!==e.value&&(e.value=a),r==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=r!=null?""+vr(r):""}function C_(e,a,r,o){if(a==null){if(o!=null){if(r!=null)throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");if(ka(o)){if(1<o.length)throw Error("<textarea> can only have at most one child.");o=o[0]}r=o}r==null&&(r=""),a=r}r=vr(a),e.defaultValue=r,o=e.textContent,o===r&&o!==""&&o!==null&&(e.value=o),Ji(e)}function Y_(e,a){return e.serverProps===void 0&&e.serverTail.length===0&&e.children.length===1&&3<e.distanceFromLeaf&&e.distanceFromLeaf>15-a?Y_(e.children[0],a):e}function ar(e){return"  "+"  ".repeat(e)}function $s(e){return"+ "+"  ".repeat(e)}function Tn(e){return"- "+"  ".repeat(e)}function X_(e){switch(e.tag){case 26:case 27:case 5:return e.type;case 16:return"Lazy";case 31:return"Activity";case 13:return"Suspense";case 19:return"SuspenseList";case 0:case 15:return e=e.type,e.displayName||e.name||null;case 11:return e=e.type.render,e.displayName||e.name||null;case 1:return e=e.type,e.displayName||e.name||null;default:return null}}function Fy(e,a){return K1.test(e)?(e=JSON.stringify(e),e.length>a-2?8>a?'{"..."}':"{"+e.slice(0,a-7)+'..."}':"{"+e+"}"):e.length>a?5>a?'{"..."}':e.slice(0,a-3)+"...":e}function E0(e,a,r){var o=120-2*r;if(a===null)return $s(r)+Fy(e,o)+`
`;if(typeof a==="string"){for(var n=0;n<a.length&&n<e.length&&a.charCodeAt(n)===e.charCodeAt(n);n++);return n>o-8&&10<n&&(e="..."+e.slice(n-8),a="..."+a.slice(n-8)),$s(r)+Fy(e,o)+`
`+Tn(r)+Fy(a,o)+`
`}return ar(r)+Fy(e,o)+`
`}function Fi(e){return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/,function(a,r){return r})}function Ky(e,a){switch(typeof e){case"string":return e=JSON.stringify(e),e.length>a?5>a?'"..."':e.slice(0,a-4)+'..."':e;case"object":if(e===null)return"null";if(ka(e))return"[...]";if(e.$$typeof===lo)return(a=le(e.type))?"<"+a+">":"<...>";var r=Fi(e);if(r==="Object"){r="",a-=2;for(var o in e)if(e.hasOwnProperty(o)){var n=JSON.stringify(o);if(n!=='"'+o+'"'&&(o=n),a-=o.length-2,n=Ky(e[o],15>a?a:15),a-=n.length,0>a){r+=r===""?"...":", ...";break}r+=(r===""?"":",")+o+":"+n}return"{"+r+"}"}return r;case"function":return(a=e.displayName||e.name)?"function "+a:"function";default:return String(e)}}function Js(e,a){return typeof e!=="string"||K1.test(e)?"{"+Ky(e,a-2)+"}":e.length>a-2?5>a?'"..."':'"'+e.slice(0,a-5)+'..."':'"'+e+'"'}function Ki(e,a,r){var o=120-r.length-e.length,n=[],s;for(s in a)if(a.hasOwnProperty(s)&&s!=="children"){var y=Js(a[s],120-r.length-s.length-1);o-=s.length+y.length+2,n.push(s+"="+y)}return n.length===0?r+"<"+e+`>
`:0<o?r+"<"+e+" "+n.join(" ")+`>
`:r+"<"+e+`
`+r+"  "+n.join(`
`+r+"  ")+`
`+r+`>
`}function Uv(e,a,r){var o="",n=se({},a),s;for(s in e)if(e.hasOwnProperty(s)){delete n[s];var y=120-2*r-s.length-2,u=Ky(e[s],y);a.hasOwnProperty(s)?(y=Ky(a[s],y),o+=$s(r)+s+": "+u+`
`,o+=Tn(r)+s+": "+y+`
`):o+=$s(r)+s+": "+u+`
`}for(var m in n)n.hasOwnProperty(m)&&(e=Ky(n[m],120-2*r-m.length-2),o+=Tn(r)+m+": "+e+`
`);return o}function Zv(e,a,r,o){var n="",s=new Map;for(i in r)r.hasOwnProperty(i)&&s.set(i.toLowerCase(),i);if(s.size===1&&s.has("children"))n+=Ki(e,a,ar(o));else{for(var y in a)if(a.hasOwnProperty(y)&&y!=="children"){var u=120-2*(o+1)-y.length-1,m=s.get(y.toLowerCase());if(m!==void 0){s.delete(y.toLowerCase());var i=a[y];m=r[m];var c=Js(i,u);u=Js(m,u),typeof i==="object"&&i!==null&&typeof m==="object"&&m!==null&&Fi(i)==="Object"&&Fi(m)==="Object"&&(2<Object.keys(i).length||2<Object.keys(m).length||-1<c.indexOf("...")||-1<u.indexOf("..."))?n+=ar(o+1)+y+`={{
`+Uv(i,m,o+2)+ar(o+1)+`}}
`:(n+=$s(o+1)+y+"="+c+`
`,n+=Tn(o+1)+y+"="+u+`
`)}else n+=ar(o+1)+y+"="+Js(a[y],u)+`
`}s.forEach(function(w){if(w!=="children"){var d=120-2*(o+1)-w.length-1;n+=Tn(o+1)+w+"="+Js(r[w],d)+`
`}}),n=n===""?ar(o)+"<"+e+`>
`:ar(o)+"<"+e+`
`+n+ar(o)+`>
`}if(e=r.children,a=a.children,typeof e==="string"||typeof e==="number"||typeof e==="bigint"){if(s="",typeof a==="string"||typeof a==="number"||typeof a==="bigint")s=""+a;n+=E0(s,""+e,o+1)}else if(typeof a==="string"||typeof a==="number"||typeof a==="bigint")n=e==null?n+E0(""+a,null,o+1):n+E0(""+a,void 0,o+1);return n}function $_(e,a){var r=X_(e);if(r===null){r="";for(e=e.child;e;)r+=$_(e,a),e=e.sibling;return r}return ar(a)+"<"+r+`>
`}function Ti(e,a){var r=Y_(e,a);if(r!==e&&(e.children.length!==1||e.children[0]!==r))return ar(a)+`...
`+Ti(r,a+1);r="";var o=e.fiber._debugInfo;if(o)for(var n=0;n<o.length;n++){var s=o[n].name;typeof s==="string"&&(r+=ar(a)+"<"+s+`>
`,a++)}if(o="",n=e.fiber.pendingProps,e.fiber.tag===6)o=E0(n,e.serverProps,a),a++;else if(s=X_(e.fiber),s!==null)if(e.serverProps===void 0){o=a;var y=120-2*o-s.length-2,u="";for(i in n)if(n.hasOwnProperty(i)&&i!=="children"){var m=Js(n[i],15);if(y-=i.length+m.length+2,0>y){u+=" ...";break}u+=" "+i+"="+m}o=ar(o)+"<"+s+u+`>
`,a++}else e.serverProps===null?(o=Ki(s,n,$s(a)),a++):typeof e.serverProps==="string"?console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React."):(o=Zv(s,n,e.serverProps,a),a++);var i="";n=e.fiber.child;for(s=0;n&&s<e.children.length;)y=e.children[s],y.fiber===n?(i+=Ti(y,a),s++):i+=$_(n,a),n=n.sibling;n&&0<e.children.length&&(i+=ar(a)+`...
`),n=e.serverTail,e.serverProps===null&&a--;for(e=0;e<n.length;e++)s=n[e],i=typeof s==="string"?i+(Tn(a)+Fy(s,120-2*a)+`
`):i+Ki(s.type,s.props,Tn(a));return r+o+i}function Vi(e){try{return`

`+Ti(e,0)}catch(a){return""}}function J_(e,a,r){for(var o=a,n=null,s=0;o;)o===e&&(s=0),n={fiber:o,children:n!==null?[n]:[],serverProps:o===a?r:o===e?null:void 0,serverTail:[],distanceFromLeaf:s},s++,o=o.return;return n!==null?Vi(n).replaceAll(/^[+-]/gm,">"):""}function L_(e,a){var r=se({},e||V1),o={tag:a};if(T1.indexOf(a)!==-1&&(r.aTagInScope=null,r.buttonTagInScope=null,r.nobrTagInScope=null),Jg.indexOf(a)!==-1&&(r.pTagInButtonScope=null),$g.indexOf(a)!==-1&&a!=="address"&&a!=="div"&&a!=="p"&&(r.listItemTagAutoclosing=null,r.dlItemTagAutoclosing=null),r.current=o,a==="form"&&(r.formTag=o),a==="a"&&(r.aTagInScope=o),a==="button"&&(r.buttonTagInScope=o),a==="nobr"&&(r.nobrTagInScope=o),a==="p"&&(r.pTagInButtonScope=o),a==="li"&&(r.listItemTagAutoclosing=o),a==="dd"||a==="dt")r.dlItemTagAutoclosing=o;return a==="#document"||a==="html"?r.containerTagInScope=null:r.containerTagInScope||(r.containerTagInScope=o),e!==null||a!=="#document"&&a!=="html"&&a!=="body"?r.implicitRootScope===!0&&(r.implicitRootScope=!1):r.implicitRootScope=!0,r}function W_(e,a,r){switch(a){case"select":return e==="hr"||e==="option"||e==="optgroup"||e==="script"||e==="template"||e==="#text";case"optgroup":return e==="option"||e==="#text";case"option":return e==="#text";case"tr":return e==="th"||e==="td"||e==="style"||e==="script"||e==="template";case"tbody":case"thead":case"tfoot":return e==="tr"||e==="style"||e==="script"||e==="template";case"colgroup":return e==="col"||e==="template";case"table":return e==="caption"||e==="colgroup"||e==="tbody"||e==="tfoot"||e==="thead"||e==="style"||e==="script"||e==="template";case"head":return e==="base"||e==="basefont"||e==="bgsound"||e==="link"||e==="meta"||e==="title"||e==="noscript"||e==="noframes"||e==="style"||e==="script"||e==="template";case"html":if(r)break;return e==="head"||e==="body"||e==="frameset";case"frameset":return e==="frame";case"#document":if(!r)return e==="html"}switch(e){case"h1":case"h2":case"h3":case"h4":case"h5":case"h6":return a!=="h1"&&a!=="h2"&&a!=="h3"&&a!=="h4"&&a!=="h5"&&a!=="h6";case"rp":case"rt":return Lg.indexOf(a)===-1;case"caption":case"col":case"colgroup":case"frameset":case"frame":case"tbody":case"td":case"tfoot":case"th":case"thead":case"tr":return a==null;case"head":return r||a===null;case"html":return r&&a==="#document"||a===null;case"body":return r&&(a==="#document"||a==="html")||a===null}return!0}function Cv(e,a){switch(e){case"address":case"article":case"aside":case"blockquote":case"center":case"details":case"dialog":case"dir":case"div":case"dl":case"fieldset":case"figcaption":case"figure":case"footer":case"header":case"hgroup":case"main":case"menu":case"nav":case"ol":case"p":case"section":case"summary":case"ul":case"pre":case"listing":case"table":case"hr":case"xmp":case"h1":case"h2":case"h3":case"h4":case"h5":case"h6":return a.pTagInButtonScope;case"form":return a.formTag||a.pTagInButtonScope;case"li":return a.listItemTagAutoclosing;case"dd":case"dt":return a.dlItemTagAutoclosing;case"button":return a.buttonTagInScope;case"a":return a.aTagInScope;case"nobr":return a.nobrTagInScope}return null}function F_(e,a){for(;e;){switch(e.tag){case 5:case 26:case 27:if(e.type===a)return e}e=e.return}return null}function Ii(e,a){a=a||V1;var r=a.current;if(a=(r=W_(e,r&&r.tag,a.implicitRootScope)?null:r)?null:Cv(e,a),a=r||a,!a)return!0;var o=a.tag;if(a=String(!!r)+"|"+e+"|"+o,Ym[a])return!1;Ym[a]=!0;var n=(a=kr)?F_(a.return,o):null,s=a!==null&&n!==null?J_(n,a,null):"",y="<"+e+">";return r?(r="",o==="table"&&e==="tr"&&(r+=" Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."),console.error(`In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`,y,o,r,s)):console.error(`In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`,y,o,s),a&&(e=a.return,n===null||e===null||n===e&&e._debugOwner===a._debugOwner||D(n,function(){console.error(`<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`,o,y)})),!1}function Q0(e,a,r){if(r||W_("#text",a,!1))return!0;if(r="#text|"+a,Ym[r])return!1;Ym[r]=!0;var o=(r=kr)?F_(r,a):null;return r=r!==null&&o!==null?J_(o,r,r.tag!==6?{children:null}:null):"",/\S/.test(e)?console.error(`In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`,a,r):console.error(`In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`,a,r),!1}function Ty(e,a){if(a){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=a;return}}e.textContent=a}function Yv(e){return e.replace(Kg,function(a,r){return r.toUpperCase()})}function K_(e,a,r){var o=a.indexOf("--")===0;o||(-1<a.indexOf("-")?dy.hasOwnProperty(a)&&dy[a]||(dy[a]=!0,console.error("Unsupported style property %s. Did you mean %s?",a,Yv(a.replace(Fg,"ms-")))):Wg.test(a)?dy.hasOwnProperty(a)&&dy[a]||(dy[a]=!0,console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?",a,a.charAt(0).toUpperCase()+a.slice(1))):!aq.test(r)||td.hasOwnProperty(r)&&td[r]||(td[r]=!0,console.error(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`,a,r.replace(aq,""))),typeof r==="number"&&(isNaN(r)?rq||(rq=!0,console.error("`NaN` is an invalid value for the `%s` css style property.",a)):isFinite(r)||oq||(oq=!0,console.error("`Infinity` is an invalid value for the `%s` css style property.",a)))),r==null||typeof r==="boolean"||r===""?o?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":o?e.setProperty(a,r):typeof r!=="number"||r===0||nq.has(a)?a==="float"?e.cssFloat=r:(Jy(r,a),e[a]=(""+r).trim()):e[a]=r+"px"}function T_(e,a,r){if(a!=null&&typeof a!=="object")throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");if(a&&Object.freeze(a),e=e.style,r!=null){if(a){var o={};if(r){for(var n in r)if(r.hasOwnProperty(n)&&!a.hasOwnProperty(n))for(var s=_d[n]||[n],y=0;y<s.length;y++)o[s[y]]=n}for(var u in a)if(a.hasOwnProperty(u)&&(!r||r[u]!==a[u]))for(n=_d[u]||[u],s=0;s<n.length;s++)o[n[s]]=u;u={};for(var m in a)for(n=_d[m]||[m],s=0;s<n.length;s++)u[n[s]]=m;m={};for(var i in o)if(n=o[i],(s=u[i])&&n!==s&&(y=n+","+s,!m[y])){m[y]=!0,y=console;var c=a[n];y.error.call(y,"%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.",c==null||typeof c==="boolean"||c===""?"Removing":"Updating",n,s)}}for(var w in r)!r.hasOwnProperty(w)||a!=null&&a.hasOwnProperty(w)||(w.indexOf("--")===0?e.setProperty(w,""):w==="float"?e.cssFloat="":e[w]="");for(var d in a)i=a[d],a.hasOwnProperty(d)&&r[d]!==i&&K_(e,d,i)}else for(o in a)a.hasOwnProperty(o)&&K_(e,o,a[o])}function Vy(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}function V_(e){return Tg.get(e)||e}function Xv(e,a){if(Gr.call(ty,a)&&ty[a])return!0;if(Ig.test(a)){if(e="aria-"+a.slice(4).toLowerCase(),e=sq.hasOwnProperty(e)?e:null,e==null)return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.",a),ty[a]=!0;if(a!==e)return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?",a,e),ty[a]=!0}if(Vg.test(a)){if(e=a.toLowerCase(),e=sq.hasOwnProperty(e)?e:null,e==null)return ty[a]=!0,!1;a!==e&&(console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?",a,e),ty[a]=!0)}return!0}function $v(e,a){var r=[],o;for(o in a)Xv(e,o)||r.push(o);a=r.map(function(n){return"`"+n+"`"}).join(", "),r.length===1?console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",a,e):1<r.length&&console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",a,e)}function Jv(e,a,r,o){if(Gr.call(Ga,a)&&Ga[a])return!0;var n=a.toLowerCase();if(n==="onfocusin"||n==="onfocusout")return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."),Ga[a]=!0;if(typeof r==="function"&&(e==="form"&&a==="action"||e==="input"&&a==="formAction"||e==="button"&&a==="formAction"))return!0;if(o!=null){if(e=o.possibleRegistrationNames,o.registrationNameDependencies.hasOwnProperty(a))return!0;if(o=e.hasOwnProperty(n)?e[n]:null,o!=null)return console.error("Invalid event handler property `%s`. Did you mean `%s`?",a,o),Ga[a]=!0;if(uq.test(a))return console.error("Unknown event handler property `%s`. It will be ignored.",a),Ga[a]=!0}else if(uq.test(a))return eS.test(a)&&console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.",a),Ga[a]=!0;if(aS.test(a)||rS.test(a))return!0;if(n==="innerhtml")return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."),Ga[a]=!0;if(n==="aria")return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."),Ga[a]=!0;if(n==="is"&&r!==null&&r!==void 0&&typeof r!=="string")return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.",typeof r),Ga[a]=!0;if(typeof r==="number"&&isNaN(r))return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.",a),Ga[a]=!0;if($m.hasOwnProperty(n)){if(n=$m[n],n!==a)return console.error("Invalid DOM property `%s`. Did you mean `%s`?",a,n),Ga[a]=!0}else if(a!==n)return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.",a,n),Ga[a]=!0;switch(a){case"dangerouslySetInnerHTML":case"children":case"style":case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":return!0;case"innerText":case"textContent":return!0}switch(typeof r){case"boolean":switch(a){case"autoFocus":case"checked":case"multiple":case"muted":case"selected":case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":case"capture":case"download":case"inert":return!0;default:if(n=a.toLowerCase().slice(0,5),n==="data-"||n==="aria-")return!0;return r?console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.',r,a,a,r,a):console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.',r,a,a,r,a,a,a),Ga[a]=!0}case"function":case"symbol":return Ga[a]=!0,!1;case"string":if(r==="false"||r==="true"){switch(a){case"checked":case"selected":case"multiple":case"muted":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":case"inert":break;default:return!0}console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?",r,a,r==="false"?"The browser will interpret it as a truthy value.":'Although this works, it will not work as expected if you pass the string "false".',a,r),Ga[a]=!0}}return!0}function Lv(e,a,r){var o=[],n;for(n in a)Jv(e,n,a[n],r)||o.push(n);a=o.map(function(s){return"`"+s+"`"}).join(", "),o.length===1?console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ",a,e):1<o.length&&console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ",a,e)}function Iy(e){return oS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ro(){}function ek(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}function I_(e){var a=F(e);if(a&&(e=a.stateNode)){var r=e[Na]||null;e:switch(e=a.stateNode,a.type){case"input":if(Li(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),a=r.name,r.type==="radio"&&a!=null){for(r=e;r.parentNode;)r=r.parentNode;je(a,"name"),r=r.querySelectorAll('input[name="'+gr(""+a)+'"][type="radio"]');for(a=0;a<r.length;a++){var o=r[a];if(o!==e&&o.form===e.form){var n=o[Na]||null;if(!n)throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");Li(o,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(a=0;a<r.length;a++)o=r[a],o.form===e.form&&M_(o)}break e;case"textarea":Z_(e,r.value,r.defaultValue);break e;case"select":a=r.value,a!=null&&Xs(e,!!r.multiple,a,!1)}}}function et(e,a,r){if(cd)return e(a,r);cd=!0;try{var o=e(a);return o}finally{if(cd=!1,cy!==null||wy!==null){if(ry(),cy&&(a=cy,e=wy,wy=cy=null,I_(a),e))for(a=0;a<e.length;a++)I_(e[a])}}}function eu(e,a){var r=e.stateNode;if(r===null)return null;var o=r[Na]||null;if(o===null)return null;r=o[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(r&&typeof r!=="function")throw Error("Expected `"+a+"` listener to be a function, instead got a value of `"+typeof r+"` type.");return r}function at(){if(Jm)return Jm;var e,a=qd,r=a.length,o,n="value"in vn?vn.value:vn.textContent,s=n.length;for(e=0;e<r&&a[e]===n[e];e++);var y=r-e;for(o=1;o<=y&&a[r-o]===n[s-o];o++);return Jm=n.slice(e,1<o?1-o:void 0)}function O0(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function M0(){return!0}function rt(){return!1}function Ya(e){function a(r,o,n,s,y){this._reactName=r,this._targetInst=n,this.type=o,this.nativeEvent=s,this.target=y,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(r=e[u],this[u]=r?r(s):s[u]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?M0:rt,this.isPropagationStopped=rt,this}return se(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!=="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=M0)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!=="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=M0)},persist:function(){},isPersistent:M0}),a}function Wv(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=wS[e])?!!a[e]:!1}function ak(){return Wv}function ot(e,a){switch(e){case"keyup":return AS.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==lq;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nt(e){return e=e.detail,typeof e==="object"&&"data"in e?e.data:null}function Fv(e,a){switch(e){case"compositionend":return nt(a);case"keypress":if(a.which!==_q)return null;return cq=!0,tq;case"textInput":return e=a.data,e===tq&&cq?null:e;default:return null}}function Kv(e,a){if(qy)return e==="compositionend"||!Sd&&ot(e,a)?(e=at(),Jm=qd=vn=null,qy=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return dq&&a.locale!=="ko"?null:a.data;default:return null}}function st(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!xS[e.type]:a==="textarea"?!0:!1}function Tv(e){if(!po)return!1;e="on"+e;var a=e in document;return a||(a=document.createElement("div"),a.setAttribute(e,"return;"),a=typeof a[e]==="function"),a}function yt(e,a,r,o){cy?wy?wy.push(o):wy=[o]:cy=o,a=zm(a,"onChange"),0<a.length&&(r=new Lm("onChange","change",null,r,o),e.push({event:r,listeners:a}))}function Vv(e){Cw(e,0)}function D0(e){var a=K(e);if(M_(a))return e}function ut(e,a){if(e==="change")return a}function mt(){Hu&&(Hu.detachEvent("onpropertychange",it),Uu=Hu=null)}function it(e){if(e.propertyName==="value"&&D0(Uu)){var a=[];yt(a,Uu,e,ek(e)),et(Vv,a)}}function Iv(e,a,r){e==="focusin"?(mt(),Hu=a,Uu=r,Hu.attachEvent("onpropertychange",it)):e==="focusout"&&mt()}function e6(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return D0(Uu)}function a6(e,a){if(e==="click")return D0(a)}function r6(e,a){if(e==="input"||e==="change")return D0(a)}function o6(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}function au(e,a){if(Ba(e,a))return!0;if(typeof e!=="object"||e===null||typeof a!=="object"||a===null)return!1;var r=Object.keys(e),o=Object.keys(a);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var n=r[o];if(!Gr.call(a,n)||!Ba(e[n],a[n]))return!1}return!0}function kt(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lt(e,a){var r=kt(e);e=0;for(var o;r;){if(r.nodeType===3){if(o=e+r.textContent.length,e<=a&&o>=a)return{node:r,offset:a-e};e=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=kt(r)}}function dt(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?dt(e,a.parentNode):("contains"in e)?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function _t(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=x0(e.document);a instanceof e.HTMLIFrameElement;){try{var r=typeof a.contentWindow.location.href==="string"}catch(o){r=!1}if(r)e=a.contentWindow;else break;a=x0(e.document)}return a}function rk(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}function tt(e,a,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Pd||py==null||py!==x0(o)||(o=py,("selectionStart"in o)&&rk(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Zu&&au(Zu,o)||(Zu=o,o=zm(bd,"onSelect"),0<o.length&&(a=new Lm("onSelect","select",null,a,r),e.push({event:a,listeners:o}),a.target=py)))}function Vn(e,a){var r={};return r[e.toLowerCase()]=a.toLowerCase(),r["Webkit"+e]="webkit"+a,r["Moz"+e]="moz"+a,r}function In(e){if(fd[e])return fd[e];if(!vy[e])return e;var a=vy[e],r;for(r in a)if(a.hasOwnProperty(r)&&r in qq)return fd[e]=a[r];return e}function Mr(e,a){bq.set(e,a),xa(a,[e])}function n6(e){for(var a=Fm,r=0;r<e.length;r++){var o=e[r];if(typeof o==="object"&&o!==null)if(ka(o)&&o.length===2&&typeof o[0]==="string"){if(a!==Fm&&a!==jd)return Rd;a=jd}else return Rd;else{if(typeof o==="function"||typeof o==="string"&&50<o.length||a!==Fm&&a!==Ad)return Rd;a=Ad}}return a}function ok(e,a,r,o){for(var n in e)Gr.call(e,n)&&n[0]!=="_"&&Fr(n,e[n],a,r,o)}function Fr(e,a,r,o,n){switch(typeof a){case"object":if(a===null){a="null";break}else{if(a.$$typeof===lo){var s=le(a.type)||"…",y=a.key;a=a.props;var u=Object.keys(a),m=u.length;if(y==null&&m===0){a="<"+s+" />";break}if(3>o||m===1&&u[0]==="children"&&y==null){a="<"+s+" … />";break}r.push([n+"  ".repeat(o)+e,"<"+s]),y!==null&&Fr("key",y,r,o+1,n),e=!1;for(var i in a)i==="children"?a.children!=null&&(!ka(a.children)||0<a.children.length)&&(e=!0):Gr.call(a,i)&&i[0]!=="_"&&Fr(i,a[i],r,o+1,n);r.push(["",e?">…</"+s+">":"/>"]);return}if(s=Object.prototype.toString.call(a),s=s.slice(8,s.length-1),s==="Array"){if(i=n6(a),i===Ad||i===Fm){a=JSON.stringify(a);break}else if(i===jd){r.push([n+"  ".repeat(o)+e,""]);for(e=0;e<a.length;e++)s=a[e],Fr(s[0],s[1],r,o+1,n);return}}if(s==="Promise"){if(a.status==="fulfilled"){if(s=r.length,Fr(e,a.value,r,o,n),r.length>s){r=r[s],r[1]="Promise<"+(r[1]||"Object")+">";return}}else if(a.status==="rejected"&&(s=r.length,Fr(e,a.reason,r,o,n),r.length>s)){r=r[s],r[1]="Rejected Promise<"+r[1]+">";return}r.push(["  ".repeat(o)+e,"Promise"]);return}s==="Object"&&(i=Object.getPrototypeOf(a))&&typeof i.constructor==="function"&&(s=i.constructor.name),r.push([n+"  ".repeat(o)+e,s==="Object"?3>o?"":"…":s]),3>o&&ok(a,r,o+1,n);return}case"function":a=a.name===""?"() => {}":a.name+"() {}";break;case"string":a=a===GS?"…":JSON.stringify(a);break;case"undefined":a="undefined";break;case"boolean":a=a?"true":"false";break;default:a=String(a)}r.push([n+"  ".repeat(o)+e,a])}function ct(e,a,r,o){var n=!0;for(y in e)y in a||(r.push([Km+"  ".repeat(o)+y,"…"]),n=!1);for(var s in a)if(s in e){var y=e[s],u=a[s];if(y!==u){if(o===0&&s==="children")n="  ".repeat(o)+s,r.push([Km+n,"…"],[Tm+n,"…"]);else{if(!(3<=o)){if(typeof y==="object"&&typeof u==="object"&&y!==null&&u!==null&&y.$$typeof===u.$$typeof)if(u.$$typeof===lo){if(y.type===u.type&&y.key===u.key){y=le(u.type)||"…",n="  ".repeat(o)+s,y="<"+y+" … />",r.push([Km+n,y],[Tm+n,y]),n=!1;continue}}else{var m=Object.prototype.toString.call(y),i=Object.prototype.toString.call(u);if(m===i&&(i==="[object Object]"||i==="[object Array]")){m=[hq+"  ".repeat(o)+s,i==="[object Array]"?"Array":""],r.push(m),i=r.length,ct(y,u,r,o+1)?i===r.length&&(m[1]="Referentially unequal but deeply equal objects. Consider memoization."):n=!1;continue}}else if(typeof y==="function"&&typeof u==="function"&&y.name===u.name&&y.length===u.length&&(m=Function.prototype.toString.call(y),i=Function.prototype.toString.call(u),m===i)){y=u.name===""?"() => {}":u.name+"() {}",r.push([hq+"  ".repeat(o)+s,y+" Referentially unequal function closure. Consider memoization."]);continue}}Fr(s,y,r,o,Km),Fr(s,u,r,o,Tm)}n=!1}}else r.push([Tm+"  ".repeat(o)+s,"…"]),n=!1;return n}function rr(e){ue=e&63?"Blocking":e&64?"Gesture":e&4194176?"Transition":e&62914560?"Suspense":e&2080374784?"Idle":"Other"}function Kr(e,a,r,o){Ue&&(Sn.start=a,Sn.end=r,No.color="warning",No.tooltipText=o,No.properties=null,(e=e._debugTask)?e.run(performance.measure.bind(performance,o,Sn)):performance.measure(o,Sn))}function N0(e,a,r){Kr(e,a,r,"Reconnect")}function G0(e,a,r,o,n){var s=Q(e);if(s!==null&&Ue){var{alternate:y,actualDuration:u}=e;if(y===null||y.child!==e.child)for(var m=e.child;m!==null;m=m.sibling)u-=m.actualDuration;o=0.5>u?o?"tertiary-light":"primary-light":10>u?o?"tertiary":"primary":100>u?o?"tertiary-dark":"primary-dark":"error";var i=e.memoizedProps;u=e._debugTask,i!==null&&y!==null&&y.memoizedProps!==i?(m=[BS],i=ct(y.memoizedProps,i,m,0),1<m.length&&(i&&!gn&&(y.lanes&n)===0&&100<e.actualDuration?(gn=!0,m[0]=HS,No.color="warning",No.tooltipText=zq):(No.color=o,No.tooltipText=s),No.properties=m,Sn.start=a,Sn.end=r,u!=null?u.run(performance.measure.bind(performance,"​"+s,Sn)):performance.measure("​"+s,Sn))):u!=null?u.run(console.timeStamp.bind(console,s,a,r,br,void 0,o)):console.timeStamp(s,a,r,br,void 0,o)}}function nk(e,a,r,o){if(Ue){var n=Q(e);if(n!==null){for(var s=null,y=[],u=0;u<o.length;u++){var m=o[u];s==null&&m.source!==null&&(s=m.source._debugTask),m=m.value,y.push(["Error",typeof m==="object"&&m!==null&&typeof m.message==="string"?String(m.message):String(m)])}e.key!==null&&Fr("key",e.key,y,0,""),e.memoizedProps!==null&&ok(e.memoizedProps,y,0,""),s==null&&(s=e._debugTask),e={start:a,end:r,detail:{devtools:{color:"error",track:br,tooltipText:e.tag===13?"Hydration failed":"Error boundary caught an error",properties:y}}},s?s.run(performance.measure.bind(performance,"​"+n,e)):performance.measure("​"+n,e)}}}function Tr(e,a,r,o,n){if(n!==null){if(Ue){var s=Q(e);if(s!==null){o=[];for(var y=0;y<n.length;y++){var u=n[y].value;o.push(["Error",typeof u==="object"&&u!==null&&typeof u.message==="string"?String(u.message):String(u)])}e.key!==null&&Fr("key",e.key,o,0,""),e.memoizedProps!==null&&ok(e.memoizedProps,o,0,""),a={start:a,end:r,detail:{devtools:{color:"error",track:br,tooltipText:"A lifecycle or effect errored",properties:o}}},(e=e._debugTask)?e.run(performance.measure.bind(performance,"​"+s,a)):performance.measure("​"+s,a)}}}else s=Q(e),s!==null&&Ue&&(n=1>o?"secondary-light":100>o?"secondary":500>o?"secondary-dark":"error",(e=e._debugTask)?e.run(console.timeStamp.bind(console,s,a,r,br,void 0,n)):console.timeStamp(s,a,r,br,void 0,n))}function s6(e,a,r,o){if(Ue&&!(a<=e)){var n=(r&738197653)===r?"tertiary-dark":"primary-dark";r=(r&536870912)===r?"Prepared":(r&201326741)===r?"Hydrated":"Render",o?o.run(console.timeStamp.bind(console,r,e,a,ue,ye,n)):console.timeStamp(r,e,a,ue,ye,n)}}function wt(e,a,r,o){!Ue||a<=e||(r=(r&738197653)===r?"tertiary-dark":"primary-dark",o?o.run(console.timeStamp.bind(console,"Prewarm",e,a,ue,ye,r)):console.timeStamp("Prewarm",e,a,ue,ye,r))}function qt(e,a,r,o){!Ue||a<=e||(r=(r&738197653)===r?"tertiary-dark":"primary-dark",o?o.run(console.timeStamp.bind(console,"Suspended",e,a,ue,ye,r)):console.timeStamp("Suspended",e,a,ue,ye,r))}function y6(e,a,r,o,n,s){if(Ue&&!(a<=e)){r=[];for(var y=0;y<o.length;y++){var u=o[y].value;r.push(["Recoverable Error",typeof u==="object"&&u!==null&&typeof u.message==="string"?String(u.message):String(u)])}e={start:e,end:a,detail:{devtools:{color:"primary-dark",track:ue,trackGroup:ye,tooltipText:n?"Hydration Failed":"Recovered after Error",properties:r}}},s?s.run(performance.measure.bind(performance,"Recovered",e)):performance.measure("Recovered",e)}}function sk(e,a,r,o){!Ue||a<=e||(o?o.run(console.timeStamp.bind(console,"Errored",e,a,ue,ye,"error")):console.timeStamp("Errored",e,a,ue,ye,"error"))}function u6(e,a,r,o){!Ue||a<=e||(o?o.run(console.timeStamp.bind(console,r,e,a,ue,ye,"secondary-light")):console.timeStamp(r,e,a,ue,ye,"secondary-light"))}function pt(e,a,r,o,n){if(Ue&&!(a<=e)){for(var s=[],y=0;y<r.length;y++){var u=r[y].value;s.push(["Error",typeof u==="object"&&u!==null&&typeof u.message==="string"?String(u.message):String(u)])}e={start:e,end:a,detail:{devtools:{color:"error",track:ue,trackGroup:ye,tooltipText:o?"Remaining Effects Errored":"Commit Errored",properties:s}}},n?n.run(performance.measure.bind(performance,"Errored",e)):performance.measure("Errored",e)}}function ru(e,a,r){!Ue||a<=e||(r?r.run(console.timeStamp.bind(console,"Animating",e,a,ue,ye,"secondary-dark")):console.timeStamp("Animating",e,a,ue,ye,"secondary-dark"))}function B0(){for(var e=gy,a=xd=gy=0;a<e;){var r=Pr[a];Pr[a++]=null;var o=Pr[a];Pr[a++]=null;var n=Pr[a];Pr[a++]=null;var s=Pr[a];if(Pr[a++]=null,o!==null&&n!==null){var y=o.pending;y===null?n.next=n:(n.next=y.next,y.next=n),o.pending=n}s!==0&&vt(r,n,s)}}function H0(e,a,r,o){Pr[gy++]=e,Pr[gy++]=a,Pr[gy++]=r,Pr[gy++]=o,xd|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function yk(e,a,r,o){return H0(e,a,r,o),U0(e)}function Ea(e,a){return H0(e,null,null,a),U0(e)}function vt(e,a,r){e.lanes|=r;var o=e.alternate;o!==null&&(o.lanes|=r);for(var n=!1,s=e.return;s!==null;)s.childLanes|=r,o=s.alternate,o!==null&&(o.childLanes|=r),s.tag===22&&(e=s.stateNode,e===null||e._visibility&Cu||(n=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,n&&a!==null&&(n=31-Da(r),e=s.hiddenUpdates,o=e[n],o===null?e[n]=[a]:o.push(a),a.lane=r|536870912),s):null}function U0(e){if(c0>eb)throw As=c0=0,w0=i_=null,Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");As>ab&&(As=0,w0=null,console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")),e.alternate===null&&(e.flags&4098)!==0&&Dw(e);for(var a=e,r=a.return;r!==null;)a.alternate===null&&(a.flags&4098)!==0&&Dw(e),a=r,r=a.return;return a.tag===3?a.stateNode:null}function es(e){if(fr===null)return e;var a=fr(e);return a===void 0?e:a.current}function uk(e){if(fr===null)return e;var a=fr(e);return a===void 0?e!==null&&e!==void 0&&typeof e.render==="function"&&(a=es(e.render),e.render!==a)?(a={$$typeof:xu,render:a},e.displayName!==void 0&&(a.displayName=e.displayName),a):e:a.current}function gt(e,a){if(fr===null)return!1;var r=e.elementType;a=a.type;var o=!1,n=typeof a==="object"&&a!==null?a.$$typeof:null;switch(e.tag){case 1:typeof a==="function"&&(o=!0);break;case 0:typeof a==="function"?o=!0:n===ir&&(o=!0);break;case 11:n===xu?o=!0:n===ir&&(o=!0);break;case 14:case 15:n===Gm?o=!0:n===ir&&(o=!0);break;default:return!1}return o&&(e=fr(r),e!==void 0&&e===fr(a))?!0:!1}function St(e){fr!==null&&typeof WeakSet==="function"&&(Sy===null&&(Sy=new WeakSet),Sy.add(e))}function bt(e,a,r){do{var o=e,n=o.alternate,s=o.child,y=o.sibling,u=o.tag;o=o.type;var m=null;switch(u){case 0:case 15:case 1:m=o;break;case 11:m=o.render}if(fr===null)throw Error("Expected resolveFamily to be set during hot reload.");var i=!1;if(o=!1,m!==null&&(m=fr(m),m!==void 0&&(r.has(m)?o=!0:a.has(m)&&(u===1?o=!0:i=!0))),Sy!==null&&(Sy.has(e)||n!==null&&Sy.has(n))&&(o=!0),o&&(e._debugNeedsRemount=!0),o||i)n=Ea(e,2),n!==null&&Fe(n,e,2);if(s===null||o||bt(s,a,r),y===null)break;e=y}while(1)}function m6(e,a,r,o){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null,this.actualDuration=-0,this.actualStartTime=-1.1,this.treeBaseDuration=this.selfBaseDuration=-0,this._debugTask=this._debugStack=this._debugOwner=this._debugInfo=null,this._debugNeedsRemount=!1,this._debugHookTypes=null,Rq||typeof Object.preventExtensions!=="function"||Object.preventExtensions(this)}function mk(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ao(e,a){var r=e.alternate;switch(r===null?(r=M(e.tag,a,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r._debugOwner=e._debugOwner,r._debugStack=e._debugStack,r._debugTask=e._debugTask,r._debugHookTypes=e._debugHookTypes,r.alternate=e,e.alternate=r):(r.pendingProps=a,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null,r.actualDuration=-0,r.actualStartTime=-1.1),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,a=e.dependencies,r.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext,_debugThenableState:a._debugThenableState},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r.selfBaseDuration=e.selfBaseDuration,r.treeBaseDuration=e.treeBaseDuration,r._debugInfo=e._debugInfo,r._debugNeedsRemount=e._debugNeedsRemount,r.tag){case 0:case 15:r.type=es(e.type);break;case 1:r.type=es(e.type);break;case 11:r.type=uk(e.type)}return r}function Pt(e,a){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null,e.selfBaseDuration=0,e.treeBaseDuration=0):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,a=r.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext,_debugThenableState:a._debugThenableState},e.selfBaseDuration=r.selfBaseDuration,e.treeBaseDuration=r.treeBaseDuration),e}function ik(e,a,r,o,n,s){var y=0,u=e;if(typeof e==="function")mk(e)&&(y=1),u=es(u);else if(typeof e==="string")y=C(),y=qg(e,r,y)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ad:return a=M(31,r,a,n),a.elementType=ad,a.lanes=s,a;case iy:return as(r.children,n,s,a);case Nm:y=8,n|=Oa,n|=Hr;break;case Tl:return e=r,o=n,typeof e.id!=="string"&&console.error('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.',typeof e.id),a=M(12,e,a,o|I),a.elementType=Tl,a.lanes=s,a.stateNode={effectDuration:0,passiveEffectDuration:0},a;case Il:return a=M(13,r,a,n),a.elementType=Il,a.lanes=s,a;case ed:return a=M(19,r,a,n),a.elementType=ed,a.lanes=s,a;default:if(typeof e==="object"&&e!==null)switch(e.$$typeof){case _o:y=10;break e;case Vl:y=9;break e;case xu:y=11,u=uk(u);break e;case Gm:y=14;break e;case ir:y=16,u=null;break e}if(u="",e===void 0||typeof e==="object"&&e!==null&&Object.keys(e).length===0)u+=" You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";e===null?r="null":ka(e)?r="array":e!==void 0&&e.$$typeof===lo?(r="<"+(le(e.type)||"Unknown")+" />",u=" Did you accidentally export a JSX literal instead of a component?"):r=typeof e,(y=o?qr(o):null)&&(u+=`

Check the render method of \``+y+"`."),y=29,r=Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: "+(r+"."+u)),u=null}return a=M(y,r,a,n),a.elementType=e,a.type=u,a.lanes=s,a._debugOwner=o,a}function Z0(e,a,r){return a=ik(e.type,e.key,e.props,e._owner,a,r),a._debugOwner=e._owner,a._debugStack=e._debugStack,a._debugTask=e._debugTask,a}function as(e,a,r,o){return e=M(7,e,o,a),e.lanes=r,e}function kk(e,a,r){return e=M(6,e,null,a),e.lanes=r,e}function ft(e){var a=M(18,null,null,$);return a.stateNode=e,a}function lk(e,a,r){return a=M(4,e.children!==null?e.children:[],e.key,a),a.lanes=r,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}function or(e,a){if(typeof e==="object"&&e!==null){var r=Ed.get(e);if(r!==void 0)return r;return a={value:e,source:a,stack:Ia(a)},Ed.set(e,a),a}return{value:e,source:a,stack:Ia(a)}}function jo(e,a){rn(),by[Py++]=Yu,by[Py++]=Vm,Vm=e,Yu=a}function ht(e,a,r){rn(),hr[zr++]=Bo,hr[zr++]=Ho,hr[zr++]=ts,ts=e;var o=Bo;e=Ho;var n=32-Da(o)-1;o&=~(1<<n),r+=1;var s=32-Da(a)+n;if(30<s){var y=n-n%5;s=(o&(1<<y)-1).toString(32),o>>=y,n-=y,Bo=1<<32-Da(a)+n|r<<n|o,Ho=s+e}else Bo=1<<s|r<<n|o,Ho=e}function dk(e){rn(),e.return!==null&&(jo(e,1),ht(e,1,0))}function _k(e){for(;e===Vm;)Vm=by[--Py],by[Py]=null,Yu=by[--Py],by[Py]=null;for(;e===ts;)ts=hr[--zr],hr[zr]=null,Ho=hr[--zr],hr[zr]=null,Bo=hr[--zr],hr[zr]=null}function zt(){return rn(),ts!==null?{id:Bo,overflow:Ho}:null}function Rt(e,a){rn(),hr[zr++]=Bo,hr[zr++]=Ho,hr[zr++]=ts,Bo=a.id,Ho=a.overflow,ts=e}function rn(){ie||console.error("Expected to be hydrating. This is a bug in React. Please file an issue.")}function rs(e,a){if(e.return===null){if(dr===null)dr={fiber:e,children:[],serverProps:void 0,serverTail:[],distanceFromLeaf:a};else{if(dr.fiber!==e)throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");dr.distanceFromLeaf>a&&(dr.distanceFromLeaf=a)}return dr}var r=rs(e.return,a+1).children;if(0<r.length&&r[r.length-1].fiber===e)return r=r[r.length-1],r.distanceFromLeaf>a&&(r.distanceFromLeaf=a),r;return a={fiber:e,children:[],serverProps:void 0,serverTail:[],distanceFromLeaf:a},r.push(a),a}function At(){ie&&console.error("We should not be hydrating here. This is a bug in React. Please file a bug.")}function C0(e,a){vo||(e=rs(e,0),e.serverProps=null,a!==null&&(a=y1(a),e.serverTail.push(a)))}function on(e){var a=1<arguments.length&&arguments[1]!==void 0?arguments[1]:!1,r="",o=dr;throw o!==null&&(dr=null,r=Vi(o)),ou(or(Error("Hydration failed because the server rendered "+(a?"text":"HTML")+` didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch`+r),e)),Qd}function jt(e){var{stateNode:a,type:r,memoizedProps:o}=e;switch(a[Ra]=e,a[Na]=o,Ol(r,o),r){case"dialog":de("cancel",a),de("close",a);break;case"iframe":case"object":case"embed":de("load",a);break;case"video":case"audio":for(r=0;r<q0.length;r++)de(q0[r],a);break;case"source":de("error",a);break;case"img":case"image":case"link":de("error",a),de("load",a);break;case"details":de("toggle",a);break;case"input":an("input",o),de("invalid",a),D_(a,o),N_(a,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"option":G_(a,o);break;case"select":an("select",o),de("invalid",a),H_(a,o);break;case"textarea":an("textarea",o),de("invalid",a),U_(a,o),C_(a,o.value,o.defaultValue,o.children)}r=o.children,typeof r!=="string"&&typeof r!=="number"&&typeof r!=="bigint"||a.textContent===""+r||o.suppressHydrationWarning===!0||Jw(a.textContent,r)?(o.popover!=null&&(de("beforetoggle",a),de("toggle",a)),o.onScroll!=null&&de("scroll",a),o.onScrollEnd!=null&&de("scrollend",a),o.onClick!=null&&(a.onclick=Ro),a=!0):a=!1,a||on(e,!0)}function xt(e){for(Aa=e.return;Aa;)switch(Aa.tag){case 5:case 31:case 13:Rr=!1;return;case 27:case 3:Rr=!0;return;default:Aa=Aa.return}}function Ls(e){if(e!==Aa)return!1;if(!ie)return xt(e),ie=!0,!1;var a=e.tag,r;if(r=a!==3&&a!==27){if(r=a===5)r=e.type,r=!(r!=="form"&&r!=="button")||Bl(e.type,e.memoizedProps);r=!r}if(r&&Ze){for(r=Ze;r;){var o=rs(e,0),n=y1(r);o.serverTail.push(n),r=n.type==="Suspense"?Cl(r):mr(r.nextSibling)}on(e)}if(xt(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");Ze=Cl(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");Ze=Cl(e)}else a===27?(a=Ze,tn(e.type)?(e=S_,S_=null,Ze=e):Ze=a):Ze=Aa?mr(e.stateNode.nextSibling):null;return!0}function os(){Ze=Aa=null,vo=ie=!1}function tk(){var e=Pn;return e!==null&&(Ca===null?Ca=e:Ca.push.apply(Ca,e),Pn=null),e}function ou(e){Pn===null?Pn=[e]:Pn.push(e)}function ck(){var e=dr;if(e!==null){dr=null;for(var a=Vi(e);0<e.children.length;)e=e.children[0];D(e.fiber,function(){console.error(`A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`,"https://react.dev/link/hydration-mismatch",a)})}}function Y0(){fy=Im=null,hy=!1}function nn(e,a,r){me(Od,a._currentValue,e),a._currentValue=r,me(Md,a._currentRenderer,e),a._currentRenderer!==void 0&&a._currentRenderer!==null&&a._currentRenderer!==jq&&console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."),a._currentRenderer=jq}function xo(e,a){e._currentValue=Od.current;var r=Md.current;pe(Md,a),e._currentRenderer=r,pe(Od,a)}function wk(e,a,r){for(;e!==null;){var o=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,o!==null&&(o.childLanes|=a)):o!==null&&(o.childLanes&a)!==a&&(o.childLanes|=a),e===r)break;e=e.return}e!==r&&console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.")}function qk(e,a,r,o){var n=e.child;n!==null&&(n.return=e);for(;n!==null;){var s=n.dependencies;if(s!==null){var y=n.child;s=s.firstContext;e:for(;s!==null;){var u=s;s=n;for(var m=0;m<a.length;m++)if(u.context===a[m]){s.lanes|=r,u=s.alternate,u!==null&&(u.lanes|=r),wk(s.return,r,e),o||(y=null);break e}s=u.next}}else if(n.tag===18){if(y=n.return,y===null)throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");y.lanes|=r,s=y.alternate,s!==null&&(s.lanes|=r),wk(y,r,e),y=null}else y=n.child;if(y!==null)y.return=n;else for(y=n;y!==null;){if(y===e){y=null;break}if(n=y.sibling,n!==null){n.return=y.return,y=n;break}y=y.return}n=y}}function Ws(e,a,r,o){e=null;for(var n=a,s=!1;n!==null;){if(!s){if((n.flags&524288)!==0)s=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var y=n.alternate;if(y===null)throw Error("Should have a current fiber. This is a bug in React.");if(y=y.memoizedProps,y!==null){var u=n.type;Ba(n.pendingProps.value,y.value)||(e!==null?e.push(u):e=[u])}}else if(n===Bm.current){if(y=n.alternate,y===null)throw Error("Should have a current fiber. This is a bug in React.");y.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(b0):e=[b0])}n=n.return}e!==null&&qk(a,e,r,o),a.flags|=262144}function X0(e){for(e=e.firstContext;e!==null;){if(!Ba(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ns(e){Im=e,fy=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ye(e){return hy&&console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."),Et(Im,e)}function $0(e,a){return Im===null&&ns(e),Et(e,a)}function Et(e,a){var r=a._currentValue;if(a={context:a,memoizedValue:r,next:null},fy===null){if(e===null)throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");fy=a,e.dependencies={lanes:0,firstContext:a,_debugThenableState:null},e.flags|=524288}else fy=fy.next=a;return r}function pk(){return{controller:new CS,data:new Map,refCount:0}}function ss(e){e.controller.signal.aborted&&console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."),e.refCount++}function nu(e){e.refCount--,0>e.refCount&&console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."),e.refCount===0&&YS(XS,function(){e.controller.abort()})}function Vr(e,a,r){if((e&127)!==0)0>go&&(go=oa(),$u=ei(a),Dd=a,r!=null&&(Nd=Q(r)),(ce&(da|cr))!==ga&&(Ke=!0,zn=Xu),e=hu(),a=fu(),e!==zy||a!==Ju?zy=-1.1:a!==null&&(zn=Xu),ws=e,Ju=a);else if((e&4194048)!==0&&0>Ar&&(Ar=oa(),Lu=ei(a),xq=a,r!=null&&(Eq=Q(r)),0>Co)){if(e=hu(),a=fu(),e!==An||a!==qs)An=-1.1;Rn=e,qs=a}}function i6(e){if(0>go){go=oa(),$u=e._debugTask!=null?e._debugTask:null,(ce&(da|cr))!==ga&&(zn=Xu);var a=hu(),r=fu();a!==zy||r!==Ju?zy=-1.1:r!==null&&(zn=Xu),ws=a,Ju=r}if(0>Ar&&(Ar=oa(),Lu=e._debugTask!=null?e._debugTask:null,0>Co)){if(e=hu(),a=fu(),e!==An||a!==qs)An=-1.1;Rn=e,qs=a}}function Eo(){var e=cs;return cs=0,e}function J0(e){var a=cs;return cs=e,a}function su(e){var a=cs;return cs+=e,a}function L0(){Y=Z=-1.1}function nr(){var e=Z;return Z=-1.1,e}function sr(e){0<=e&&(Z=e)}function Ir(){var e=Je;return Je=-0,e}function eo(e){0<=e&&(Je=e)}function ao(){var e=Xe;return Xe=null,e}function ro(){var e=Ke;return Ke=!1,e}function vk(e){Ha=oa(),0>e.actualStartTime&&(e.actualStartTime=Ha)}function gk(e){if(0<=Ha){var a=oa()-Ha;e.actualDuration+=a,e.selfBaseDuration=a,Ha=-1}}function Qt(e){if(0<=Ha){var a=oa()-Ha;e.actualDuration+=a,Ha=-1}}function oo(){if(0<=Ha){var e=oa(),a=e-Ha;Ha=-1,cs+=a,Je+=a,Y=e}}function Ot(e){Xe===null&&(Xe=[]),Xe.push(e),Zo===null&&(Zo=[]),Zo.push(e)}function no(){Ha=oa(),0>Z&&(Z=Ha)}function yu(e){for(var a=e.child;a;)e.actualDuration+=a.actualDuration,a=a.sibling}function k6(e,a){if(Fu===null){var r=Fu=[];Bd=0,ps=jl(),Ry={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Bd++,a.then(Mt,Mt),a}function Mt(){if(--Bd===0&&(-1<Ar||(Co=-1.1),Fu!==null)){Ry!==null&&(Ry.status="fulfilled");var e=Fu;Fu=null,ps=0,Ry=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function l6(e,a){var r=[],o={status:"pending",value:null,reason:null,then:function(n){r.push(n)}};return e.then(function(){o.status="fulfilled",o.value=a;for(var n=0;n<r.length;n++)(0,r[n])(a)},function(n){o.status="rejected",o.reason=n;for(n=0;n<r.length;n++)(0,r[n])(void 0)}),o}function Sk(){var e=vs.current;return e!==null?e:Oe.pooledCache}function W0(e,a){a===null?me(vs,vs.current,e):me(vs,a.pool,e)}function Dt(){var e=Sk();return e===null?null:{parent:ra._currentValue,pool:e}}function Nt(){return{didWarnAboutUncachedPromise:!1,thenables:[]}}function Gt(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Bt(e,a,r){S.actQueue!==null&&(S.didUsePromise=!0);var o=e.thenables;if(r=o[r],r===void 0?o.push(a):r!==a&&(e.didWarnAboutUncachedPromise||(e.didWarnAboutUncachedPromise=!0,console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")),a.then(Ro,Ro),a=r),a._debugInfo===void 0){e=performance.now(),o=a.displayName;var n={name:typeof o==="string"?o:"Promise",start:e,end:e,value:a};a._debugInfo=[{awaited:n}],a.status!=="fulfilled"&&a.status!=="rejected"&&(e=function(){n.end=performance.now()},a.then(e,e))}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Ut(e),e;default:if(typeof a.status==="string")a.then(Ro,Ro);else{if(e=Oe,e!==null&&100<e.shellSuspendCounter)throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");e=a,e.status="pending",e.then(function(s){if(a.status==="pending"){var y=a;y.status="fulfilled",y.value=s}},function(s){if(a.status==="pending"){var y=a;y.status="rejected",y.reason=s}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Ut(e),e}throw Ss=a,r0=!0,Ay}}function sn(e){try{return WS(e)}catch(a){if(a!==null&&typeof a==="object"&&typeof a.then==="function")throw Ss=a,r0=!0,Ay;throw a}}function Ht(){if(Ss===null)throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");var e=Ss;return Ss=null,r0=!1,e}function Ut(e){if(e===Ay||e===mi)throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.")}function fa(e){var a=ee;return e!=null&&(ee=a===null?e:a.concat(e)),a}function bk(){var e=ee;if(e!=null){for(var a=e.length-1;0<=a;a--)if(e[a].name!=null){var r=e[a].debugTask;if(r!=null)return r}}return null}function F0(e,a,r){for(var o=Object.keys(e.props),n=0;n<o.length;n++){var s=o[n];if(s!=="children"&&s!=="key"){a===null&&(a=Z0(e,r.mode,0),a._debugInfo=ee,a.return=r),D(a,function(y){console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",y)},s);break}}}function K0(e){var a=o0;return o0+=1,jy===null&&(jy=Nt()),Bt(jy,e,a)}function uu(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Zt(e,a){if(a.$$typeof===Rg)throw Error(`A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`);throw e=Object.prototype.toString.call(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}function T0(e,a){var r=bk();r!==null?r.run(Zt.bind(null,e,a)):Zt(e,a)}function Ct(e,a){var r=Q(e)||"Component";Tq[r]||(Tq[r]=!0,a=a.displayName||a.name||"Component",e.tag===3?console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`,a,a,a):console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`,a,a,r,a,r))}function V0(e,a){var r=bk();r!==null?r.run(Ct.bind(null,e,a)):Ct(e,a)}function Yt(e,a){var r=Q(e)||"Component";Vq[r]||(Vq[r]=!0,a=String(a),e.tag===3?console.error(`Symbols are not valid as a React child.
  root.render(%s)`,a):console.error(`Symbols are not valid as a React child.
  <%s>%s</%s>`,r,a,r))}function I0(e,a){var r=bk();r!==null?r.run(Yt.bind(null,e,a)):Yt(e,a)}function Xt(e){function a(l,_){if(e){var t=l.deletions;t===null?(l.deletions=[_],l.flags|=16):t.push(_)}}function r(l,_){if(!e)return null;for(;_!==null;)a(l,_),_=_.sibling;return null}function o(l){for(var _=new Map;l!==null;)l.key!==null?_.set(l.key,l):_.set(l.index,l),l=l.sibling;return _}function n(l,_){return l=Ao(l,_),l.index=0,l.sibling=null,l}function s(l,_,t){if(l.index=t,!e)return l.flags|=1048576,_;if(t=l.alternate,t!==null)return t=t.index,t<_?(l.flags|=67108866,_):t;return l.flags|=67108866,_}function y(l){return e&&l.alternate===null&&(l.flags|=67108866),l}function u(l,_,t,b){if(_===null||_.tag!==6)return _=kk(t,l.mode,b),_.return=l,_._debugOwner=l,_._debugTask=l._debugTask,_._debugInfo=ee,_;return _=n(_,t),_.return=l,_._debugInfo=ee,_}function m(l,_,t,b){var x=t.type;if(x===iy)return _=c(l,_,t.props.children,b,t.key),F0(t,_,l),_;if(_!==null&&(_.elementType===x||gt(_,t)||typeof x==="object"&&x!==null&&x.$$typeof===ir&&sn(x)===_.type))return _=n(_,t.props),uu(_,t),_.return=l,_._debugOwner=t._owner,_._debugInfo=ee,_;return _=Z0(t,l.mode,b),uu(_,t),_.return=l,_._debugInfo=ee,_}function i(l,_,t,b){if(_===null||_.tag!==4||_.stateNode.containerInfo!==t.containerInfo||_.stateNode.implementation!==t.implementation)return _=lk(t,l.mode,b),_.return=l,_._debugInfo=ee,_;return _=n(_,t.children||[]),_.return=l,_._debugInfo=ee,_}function c(l,_,t,b,x){if(_===null||_.tag!==7)return _=as(t,l.mode,b,x),_.return=l,_._debugOwner=l,_._debugTask=l._debugTask,_._debugInfo=ee,_;return _=n(_,t),_.return=l,_._debugInfo=ee,_}function w(l,_,t){if(typeof _==="string"&&_!==""||typeof _==="number"||typeof _==="bigint")return _=kk(""+_,l.mode,t),_.return=l,_._debugOwner=l,_._debugTask=l._debugTask,_._debugInfo=ee,_;if(typeof _==="object"&&_!==null){switch(_.$$typeof){case lo:return t=Z0(_,l.mode,t),uu(t,_),t.return=l,l=fa(_._debugInfo),t._debugInfo=ee,ee=l,t;case my:return _=lk(_,l.mode,t),_.return=l,_._debugInfo=ee,_;case ir:var b=fa(_._debugInfo);return _=sn(_),l=w(l,_,t),ee=b,l}if(ka(_)||ia(_))return t=as(_,l.mode,t,null),t.return=l,t._debugOwner=l,t._debugTask=l._debugTask,l=fa(_._debugInfo),t._debugInfo=ee,ee=l,t;if(typeof _.then==="function")return b=fa(_._debugInfo),l=w(l,K0(_),t),ee=b,l;if(_.$$typeof===_o)return w(l,$0(l,_),t);T0(l,_)}return typeof _==="function"&&V0(l,_),typeof _==="symbol"&&I0(l,_),null}function d(l,_,t,b){var x=_!==null?_.key:null;if(typeof t==="string"&&t!==""||typeof t==="number"||typeof t==="bigint")return x!==null?null:u(l,_,""+t,b);if(typeof t==="object"&&t!==null){switch(t.$$typeof){case lo:return t.key===x?(x=fa(t._debugInfo),l=m(l,_,t,b),ee=x,l):null;case my:return t.key===x?i(l,_,t,b):null;case ir:return x=fa(t._debugInfo),t=sn(t),l=d(l,_,t,b),ee=x,l}if(ka(t)||ia(t)){if(x!==null)return null;return x=fa(t._debugInfo),l=c(l,_,t,b,null),ee=x,l}if(typeof t.then==="function")return x=fa(t._debugInfo),l=d(l,_,K0(t),b),ee=x,l;if(t.$$typeof===_o)return d(l,_,$0(l,t),b);T0(l,t)}return typeof t==="function"&&V0(l,t),typeof t==="symbol"&&I0(l,t),null}function p(l,_,t,b,x){if(typeof b==="string"&&b!==""||typeof b==="number"||typeof b==="bigint")return l=l.get(t)||null,u(_,l,""+b,x);if(typeof b==="object"&&b!==null){switch(b.$$typeof){case lo:return t=l.get(b.key===null?t:b.key)||null,l=fa(b._debugInfo),_=m(_,t,b,x),ee=l,_;case my:return l=l.get(b.key===null?t:b.key)||null,i(_,l,b,x);case ir:var L=fa(b._debugInfo);return b=sn(b),_=p(l,_,t,b,x),ee=L,_}if(ka(b)||ia(b))return t=l.get(t)||null,l=fa(b._debugInfo),_=c(_,t,b,x,null),ee=l,_;if(typeof b.then==="function")return L=fa(b._debugInfo),_=p(l,_,t,K0(b),x),ee=L,_;if(b.$$typeof===_o)return p(l,_,t,$0(_,b),x);T0(_,b)}return typeof b==="function"&&V0(_,b),typeof b==="symbol"&&I0(_,b),null}function A(l,_,t,b){if(typeof t!=="object"||t===null)return b;switch(t.$$typeof){case lo:case my:R(l,_,t);var x=t.key;if(typeof x!=="string")break;if(b===null){b=new Set,b.add(x);break}if(!b.has(x)){b.add(x);break}D(_,function(){console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.",x)});break;case ir:t=sn(t),A(l,_,t,b)}return b}function O(l,_,t,b){for(var x=null,L=null,H=null,B=_,T=_=0,Ce=null;B!==null&&T<t.length;T++){B.index>T?(Ce=B,B=null):Ce=B.sibling;var ea=d(l,B,t[T],b);if(ea===null){B===null&&(B=Ce);break}x=A(l,ea,t[T],x),e&&B&&ea.alternate===null&&a(l,B),_=s(ea,_,T),H===null?L=ea:H.sibling=ea,H=ea,B=Ce}if(T===t.length)return r(l,B),ie&&jo(l,T),L;if(B===null){for(;T<t.length;T++)B=w(l,t[T],b),B!==null&&(x=A(l,B,t[T],x),_=s(B,_,T),H===null?L=B:H.sibling=B,H=B);return ie&&jo(l,T),L}for(B=o(B);T<t.length;T++)Ce=p(B,l,T,t[T],b),Ce!==null&&(x=A(l,Ce,t[T],x),e&&Ce.alternate!==null&&B.delete(Ce.key===null?T:Ce.key),_=s(Ce,_,T),H===null?L=Ce:H.sibling=Ce,H=Ce);return e&&B.forEach(function(To){return a(l,To)}),ie&&jo(l,T),L}function Ne(l,_,t,b){if(t==null)throw Error("An iterable object provided no iterator.");for(var x=null,L=null,H=_,B=_=0,T=null,Ce=null,ea=t.next();H!==null&&!ea.done;B++,ea=t.next()){H.index>B?(T=H,H=null):T=H.sibling;var To=d(l,H,ea.value,b);if(To===null){H===null&&(H=T);break}Ce=A(l,To,ea.value,Ce),e&&H&&To.alternate===null&&a(l,H),_=s(To,_,B),L===null?x=To:L.sibling=To,L=To,H=T}if(ea.done)return r(l,H),ie&&jo(l,B),x;if(H===null){for(;!ea.done;B++,ea=t.next())H=w(l,ea.value,b),H!==null&&(Ce=A(l,H,ea.value,Ce),_=s(H,_,B),L===null?x=H:L.sibling=H,L=H);return ie&&jo(l,B),x}for(H=o(H);!ea.done;B++,ea=t.next())T=p(H,l,B,ea.value,b),T!==null&&(Ce=A(l,T,ea.value,Ce),e&&T.alternate!==null&&H.delete(T.key===null?B:T.key),_=s(T,_,B),L===null?x=T:L.sibling=T,L=T);return e&&H.forEach(function(pb){return a(l,pb)}),ie&&jo(l,B),x}function _e(l,_,t,b){if(typeof t==="object"&&t!==null&&t.type===iy&&t.key===null&&(F0(t,null,l),t=t.props.children),typeof t==="object"&&t!==null){switch(t.$$typeof){case lo:var x=fa(t._debugInfo);e:{for(var L=t.key;_!==null;){if(_.key===L){if(L=t.type,L===iy){if(_.tag===7){r(l,_.sibling),b=n(_,t.props.children),b.return=l,b._debugOwner=t._owner,b._debugInfo=ee,F0(t,b,l),l=b;break e}}else if(_.elementType===L||gt(_,t)||typeof L==="object"&&L!==null&&L.$$typeof===ir&&sn(L)===_.type){r(l,_.sibling),b=n(_,t.props),uu(b,t),b.return=l,b._debugOwner=t._owner,b._debugInfo=ee,l=b;break e}r(l,_);break}else a(l,_);_=_.sibling}t.type===iy?(b=as(t.props.children,l.mode,b,t.key),b.return=l,b._debugOwner=l,b._debugTask=l._debugTask,b._debugInfo=ee,F0(t,b,l),l=b):(b=Z0(t,l.mode,b),uu(b,t),b.return=l,b._debugInfo=ee,l=b)}return l=y(l),ee=x,l;case my:e:{x=t;for(t=x.key;_!==null;){if(_.key===t)if(_.tag===4&&_.stateNode.containerInfo===x.containerInfo&&_.stateNode.implementation===x.implementation){r(l,_.sibling),b=n(_,x.children||[]),b.return=l,l=b;break e}else{r(l,_);break}else a(l,_);_=_.sibling}b=lk(x,l.mode,b),b.return=l,l=b}return y(l);case ir:return x=fa(t._debugInfo),t=sn(t),l=_e(l,_,t,b),ee=x,l}if(ka(t))return x=fa(t._debugInfo),l=O(l,_,t,b),ee=x,l;if(ia(t)){if(x=fa(t._debugInfo),L=ia(t),typeof L!=="function")throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");var H=L.call(t);if(H===t){if(l.tag!==0||Object.prototype.toString.call(l.type)!=="[object GeneratorFunction]"||Object.prototype.toString.call(H)!=="[object Generator]")Fq||console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."),Fq=!0}else t.entries!==L||Cd||(console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."),Cd=!0);return l=Ne(l,_,H,b),ee=x,l}if(typeof t.then==="function")return x=fa(t._debugInfo),l=_e(l,_,K0(t),b),ee=x,l;if(t.$$typeof===_o)return _e(l,_,$0(l,t),b);T0(l,t)}if(typeof t==="string"&&t!==""||typeof t==="number"||typeof t==="bigint")return x=""+t,_!==null&&_.tag===6?(r(l,_.sibling),b=n(_,x),b.return=l,l=b):(r(l,_),b=kk(x,l.mode,b),b.return=l,b._debugOwner=l,b._debugTask=l._debugTask,b._debugInfo=ee,l=b),y(l);return typeof t==="function"&&V0(l,t),typeof t==="symbol"&&I0(l,t),r(l,_)}return function(l,_,t,b){var x=ee;ee=null;try{o0=0;var L=_e(l,_,t,b);return jy=null,L}catch(Ce){if(Ce===Ay||Ce===mi)throw Ce;var H=M(29,Ce,null,l.mode);H.lanes=b,H.return=l;var B=H._debugInfo=ee;if(H._debugOwner=l._debugOwner,H._debugTask=l._debugTask,B!=null){for(var T=B.length-1;0<=T;T--)if(typeof B[T].stack==="string"){H._debugOwner=B[T],H._debugTask=B[T].debugTask;break}}return H}finally{ee=x}}}function $t(e,a){var r=ka(e);return e=!r&&typeof ia(e)==="function",r||e?(r=r?"array":"iterable",console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>",r,a,r),!1):!0}function Pk(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fk(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yn(e){return{lane:e,tag:ep,payload:null,callback:null,next:null}}function un(e,a,r){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,Xd===o&&!op){var n=Q(e);console.error(`An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`,n),op=!0}if((ce&da)!==ga)return n=o.pending,n===null?a.next=a:(a.next=n.next,n.next=a),o.pending=a,a=U0(e),vt(e,null,r),a;return H0(e,o,a,r),U0(e)}function mu(e,a,r){if(a=a.updateQueue,a!==null&&(a=a.shared,(r&4194048)!==0)){var o=a.lanes;o&=e.pendingLanes,r|=o,a.lanes=r,Wn(e,r)}}function em(e,a){var{updateQueue:r,alternate:o}=e;if(o!==null&&(o=o.updateQueue,r===o)){var n=null,s=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};s===null?n=s=y:s=s.next=y,r=r.next}while(r!==null);s===null?n=s=a:s=s.next=a}else n=s=a;r={baseState:o.baseState,firstBaseUpdate:n,lastBaseUpdate:s,shared:o.shared,callbacks:o.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=a:e.next=a,r.lastBaseUpdate=a}function iu(){if($d){var e=Ry;if(e!==null)throw e}}function ku(e,a,r,o){$d=!1;var n=e.updateQueue;jn=!1,Xd=n.shared;var{firstBaseUpdate:s,lastBaseUpdate:y}=n,u=n.shared.pending;if(u!==null){n.shared.pending=null;var m=u,i=m.next;m.next=null,y===null?s=i:y.next=i,y=m;var c=e.alternate;c!==null&&(c=c.updateQueue,u=c.lastBaseUpdate,u!==y&&(u===null?c.firstBaseUpdate=i:u.next=i,c.lastBaseUpdate=m))}if(s!==null){var w=n.baseState;y=0,c=i=m=null,u=s;do{var d=u.lane&-536870913,p=d!==u.lane;if(p?(ae&d)===d:(o&d)===d){d!==0&&d===ps&&($d=!0),c!==null&&(c=c.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{d=e;var A=u,O=a,Ne=r;switch(A.tag){case ap:if(A=A.payload,typeof A==="function"){hy=!0;var _e=A.call(Ne,w,O);if(d.mode&Oa){Me(!0);try{A.call(Ne,w,O)}finally{Me(!1)}}hy=!1,w=_e;break e}w=A;break e;case Yd:d.flags=d.flags&-65537|128;case ep:if(_e=A.payload,typeof _e==="function"){if(hy=!0,A=_e.call(Ne,w,O),d.mode&Oa){Me(!0);try{_e.call(Ne,w,O)}finally{Me(!1)}}hy=!1}else A=_e;if(A===null||A===void 0)break e;w=se({},w,A);break e;case rp:jn=!0}}d=u.callback,d!==null&&(e.flags|=64,p&&(e.flags|=8192),p=n.callbacks,p===null?n.callbacks=[d]:p.push(d))}else p={lane:d,tag:u.tag,payload:u.payload,callback:u.callback,next:null},c===null?(i=c=p,m=w):c=c.next=p,y|=d;if(u=u.next,u===null)if(u=n.shared.pending,u===null)break;else p=u,u=p.next,p.next=null,n.lastBaseUpdate=p,n.shared.pending=null}while(1);c===null&&(m=w),n.baseState=m,n.firstBaseUpdate=i,n.lastBaseUpdate=c,s===null&&(n.shared.lanes=0),Qn|=y,e.lanes=y,e.memoizedState=w}Xd=null}function Jt(e,a){if(typeof e!=="function")throw Error("Invalid argument passed as callback. Expected a function. Instead received: "+e);e.call(a)}function d6(e,a){var r=e.shared.hiddenCallbacks;if(r!==null)for(e.shared.hiddenCallbacks=null,e=0;e<r.length;e++)Jt(r[e],a)}function Lt(e,a){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)Jt(r[e],a)}function Wt(e,a){var r=Po;me(ki,r,e),me(xy,a,e),Po=r|a.baseLanes}function hk(e){me(ki,Po,e),me(xy,xy.current,e)}function zk(e){Po=ki.current,pe(xy,e),pe(ki,e)}function mn(e){var a=e.alternate;me(Ie,Ie.current&Ey,e),me(_r,e,e),jr===null&&(a===null||xy.current!==null?jr=e:a.memoizedState!==null&&(jr=e))}function Rk(e){me(Ie,Ie.current,e),me(_r,e,e),jr===null&&(jr=e)}function Ft(e){e.tag===22?(me(Ie,Ie.current,e),me(_r,e,e),jr===null&&(jr=e)):kn(e)}function kn(e){me(Ie,Ie.current,e),me(_r,_r.current,e)}function yr(e){pe(_r,e),jr===e&&(jr=null),pe(Ie,e)}function am(e){for(var a=e;a!==null;){if(a.tag===13){var r=a.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Ul(r)||Zl(r)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder==="forwards"||a.memoizedProps.revealOrder==="backwards"||a.memoizedProps.revealOrder==="unstable_legacy-backwards"||a.memoizedProps.revealOrder==="together")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function ne(){var e=v;Er===null?Er=[e]:Er.push(e)}function f(){var e=v;if(Er!==null&&(Jo++,Er[Jo]!==e)){var a=Q(J);if(!np.has(a)&&(np.add(a),Er!==null)){for(var r="",o=0;o<=Jo;o++){var n=Er[o],s=o===Jo?e:n;for(n=o+1+". "+n;30>n.length;)n+=" ";n+=s+`
`,r+=n}console.error(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`,a,r)}}}function Fs(e){e===void 0||e===null||ka(e)||console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.",v,typeof e)}function rm(){var e=Q(J);yp.has(e)||(yp.add(e),console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.",e))}function Te(){throw Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`)}function Ak(e,a){if(y0)return!1;if(a===null)return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.",v),!1;e.length!==a.length&&console.error(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`,v,"["+a.join(", ")+"]","["+e.join(", ")+"]");for(var r=0;r<a.length&&r<e.length;r++)if(!Ba(e[r],a[r]))return!1;return!0}function jk(e,a,r,o,n,s){if(Xo=s,J=a,Er=e!==null?e._debugHookTypes:null,Jo=-1,y0=e!==null&&e.type!==a.type,Object.prototype.toString.call(r)==="[object AsyncFunction]"||Object.prototype.toString.call(r)==="[object AsyncGeneratorFunction]")s=Q(J),Jd.has(s)||(Jd.add(s),console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.",s===null?"An unknown Component":"<"+s+">"));a.memoizedState=null,a.updateQueue=null,a.lanes=0,S.H=e!==null&&e.memoizedState!==null?Wd:Er!==null?up:Ld,Ps=s=(a.mode&Oa)!==$;var y=Hd(r,o,n);if(Ps=!1,Oy&&(y=xk(a,r,o,n)),s){Me(!0);try{y=xk(a,r,o,n)}finally{Me(!1)}}return Kt(e,a),y}function Kt(e,a){a._debugHookTypes=Er,a.dependencies===null?$o!==null&&(a.dependencies={lanes:0,firstContext:null,_debugThenableState:$o}):a.dependencies._debugThenableState=$o,S.H=u0;var r=Qe!==null&&Qe.next!==null;if(Xo=0,Er=v=na=Qe=J=null,Jo=-1,e!==null&&(e.flags&65011712)!==(a.flags&65011712)&&console.error("Internal React error: Expected static flag was missing. Please notify the React team."),di=!1,s0=0,$o=null,r)throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");e===null||sa||(e=e.dependencies,e!==null&&X0(e)&&(sa=!0)),r0?(r0=!1,e=!0):e=!1,e&&(a=Q(a)||"Unknown",sp.has(a)||Jd.has(a)||(sp.add(a),console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")))}function xk(e,a,r,o){J=e;var n=0;do{if(Oy&&($o=null),s0=0,Oy=!1,n>=KS)throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");if(n+=1,y0=!1,na=Qe=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Jo=-1,S.H=mp,s=Hd(a,r,o)}while(Oy);return s}function _6(){var e=S.H,a=e.useState()[0];return a=typeof a.then==="function"?lu(a):a,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(J.flags|=1024),a}function Ek(){var e=_i!==0;return _i=0,e}function Qk(e,a,r){a.updateQueue=e.updateQueue,a.flags=(a.mode&Hr)!==$?a.flags&-402655237:a.flags&-2053,e.lanes&=~r}function Ok(e){if(di){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}di=!1}Xo=0,Er=na=Qe=J=null,Jo=-1,v=null,Oy=!1,s0=_i=0,$o=null}function Ma(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return na===null?J.memoizedState=na=e:na=na.next=e,na}function ze(){if(Qe===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var a=na===null?J.memoizedState:na.next;if(a!==null)na=a,Qe=e;else{if(e===null){if(J.alternate===null)throw Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.");throw Error("Rendered more hooks than during the previous render.")}Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},na===null?J.memoizedState=na=e:na=na.next=e}return na}function om(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lu(e){var a=s0;return s0+=1,$o===null&&($o=Nt()),e=Bt($o,e,a),a=J,(na===null?a.memoizedState:na.next)===null&&(a=a.alternate,S.H=a!==null&&a.memoizedState!==null?Wd:Ld),e}function ln(e){if(e!==null&&typeof e==="object"){if(typeof e.then==="function")return lu(e);if(e.$$typeof===_o)return Ye(e)}throw Error("An unsupported type was passed to use(): "+String(e))}function ys(e){var a=null,r=J.updateQueue;if(r!==null&&(a=r.memoCache),a==null){var o=J.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(a={data:o.data.map(function(n){return n.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),r===null&&(r=om(),J.updateQueue=r),r.memoCache=a,r=a.data[a.index],r===void 0||y0)for(r=a.data[a.index]=Array(e),o=0;o<e;o++)r[o]=Ag;else r.length!==e&&console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.",r.length,e);return a.index++,r}function Dr(e,a){return typeof a==="function"?a(e):a}function Mk(e,a,r){var o=Ma();if(r!==void 0){var n=r(a);if(Ps){Me(!0);try{r(a)}finally{Me(!1)}}}else n=a;return o.memoizedState=o.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},o.queue=e,e=e.dispatch=p6.bind(null,J,e),[o.memoizedState,e]}function Ks(e){var a=ze();return Dk(a,Qe,e)}function Dk(e,a,r){var o=e.queue;if(o===null)throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");o.lastRenderedReducer=r;var n=e.baseQueue,s=o.pending;if(s!==null){if(n!==null){var y=n.next;n.next=s.next,s.next=y}a.baseQueue!==n&&console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."),a.baseQueue=n=s,o.pending=null}if(s=e.baseState,n===null)e.memoizedState=s;else{a=n.next;var u=y=null,m=null,i=a,c=!1;do{var w=i.lane&-536870913;if(w!==i.lane?(ae&w)===w:(Xo&w)===w){var d=i.revertLane;if(d===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null}),w===ps&&(c=!0);else if((Xo&d)===d){i=i.next,d===ps&&(c=!0);continue}else w={lane:0,revertLane:i.revertLane,gesture:null,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null},m===null?(u=m=w,y=s):m=m.next=w,J.lanes|=d,Qn|=d;w=i.action,Ps&&r(s,w),s=i.hasEagerState?i.eagerState:r(s,w)}else d={lane:w,revertLane:i.revertLane,gesture:i.gesture,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null},m===null?(u=m=d,y=s):m=m.next=d,J.lanes|=w,Qn|=w;i=i.next}while(i!==null&&i!==a);if(m===null?y=s:m.next=u,!Ba(s,e.memoizedState)&&(sa=!0,c&&(r=Ry,r!==null)))throw r;e.memoizedState=s,e.baseState=y,e.baseQueue=m,o.lastRenderedState=s}return n===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function du(e){var a=ze(),r=a.queue;if(r===null)throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");r.lastRenderedReducer=e;var{dispatch:o,pending:n}=r,s=a.memoizedState;if(n!==null){r.pending=null;var y=n=n.next;do s=e(s,y.action),y=y.next;while(y!==n);Ba(s,a.memoizedState)||(sa=!0),a.memoizedState=s,a.baseQueue===null&&(a.baseState=s),r.lastRenderedState=s}return[s,o]}function Nk(e,a,r){var o=J,n=Ma();if(ie){if(r===void 0)throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");var s=r();Qy||s===r()||(console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"),Qy=!0)}else{if(s=a(),Qy||(r=a(),Ba(s,r)||(console.error("The result of getSnapshot should be cached to avoid an infinite loop"),Qy=!0)),Oe===null)throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");(ae&127)!==0||Tt(o,a,s)}return n.memoizedState=s,r={value:s,getSnapshot:a},n.queue=r,um(It.bind(null,o,r,e),[e]),o.flags|=2048,Vs(xr|Za,{destroy:void 0},Vt.bind(null,o,r,s,a),null),s}function nm(e,a,r){var o=J,n=ze(),s=ie;if(s){if(r===void 0)throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");r=r()}else if(r=a(),!Qy){var y=a();Ba(r,y)||(console.error("The result of getSnapshot should be cached to avoid an infinite loop"),Qy=!0)}if(y=!Ba((Qe||n).memoizedState,r))n.memoizedState=r,sa=!0;n=n.queue;var u=It.bind(null,o,n,e);if(Xa(2048,Za,u,[e]),n.getSnapshot!==a||y||na!==null&&na.memoizedState.tag&xr){if(o.flags|=2048,Vs(xr|Za,{destroy:void 0},Vt.bind(null,o,n,r,a),null),Oe===null)throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");s||(Xo&127)!==0||Tt(o,a,r)}return r}function Tt(e,a,r){e.flags|=16384,e={getSnapshot:a,value:r},a=J.updateQueue,a===null?(a=om(),J.updateQueue=a,a.stores=[e]):(r=a.stores,r===null?a.stores=[e]:r.push(e))}function Vt(e,a,r,o){a.value=r,a.getSnapshot=o,ec(a)&&ac(e)}function It(e,a,r){return r(function(){ec(a)&&(Vr(2,"updateSyncExternalStore()",e),ac(e))})}function ec(e){var a=e.getSnapshot;e=e.value;try{var r=a();return!Ba(e,r)}catch(o){return!0}}function ac(e){var a=Ea(e,2);a!==null&&Fe(a,e,2)}function Gk(e){var a=Ma();if(typeof e==="function"){var r=e;if(e=r(),Ps){Me(!0);try{r()}finally{Me(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dr,lastRenderedState:e},a}function Bk(e){e=Gk(e);var a=e.queue,r=gc.bind(null,J,a);return a.dispatch=r,[e.memoizedState,r]}function Hk(e){var a=Ma();a.memoizedState=a.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=r,a=Ik.bind(null,J,!0,r),r.dispatch=a,[e,a]}function rc(e,a){var r=ze();return oc(r,Qe,e,a)}function oc(e,a,r,o){return e.baseState=r,Dk(e,Qe,typeof o==="function"?o:Dr)}function nc(e,a){var r=ze();if(Qe!==null)return oc(r,Qe,e,a);return r.baseState=e,[e,r.queue.dispatch]}function t6(e,a,r,o,n){if(_m(e))throw Error("Cannot update form state while rendering.");if(e=a.action,e!==null){var s={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){s.listeners.push(y)}};S.T!==null?r(!0):s.isTransition=!1,o(s),r=a.pending,r===null?(s.next=a.pending=s,sc(a,s)):(s.next=r.next,a.pending=r.next=s)}}function sc(e,a){var{action:r,payload:o}=a,n=e.state;if(a.isTransition){var s=S.T,y={};y._updatedFibers=new Set,S.T=y;try{var u=r(n,o),m=S.S;m!==null&&m(y,u),yc(e,a,u)}catch(i){Uk(e,a,i)}finally{s!==null&&y.types!==null&&(s.types!==null&&s.types!==y.types&&console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."),s.types=y.types),S.T=s,s===null&&y._updatedFibers&&(e=y._updatedFibers.size,y._updatedFibers.clear(),10<e&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."))}}else try{y=r(n,o),yc(e,a,y)}catch(i){Uk(e,a,i)}}function yc(e,a,r){r!==null&&typeof r==="object"&&typeof r.then==="function"?(S.asyncTransitions++,r.then(dm,dm),r.then(function(o){uc(e,a,o)},function(o){return Uk(e,a,o)}),a.isTransition||console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")):uc(e,a,r)}function uc(e,a,r){a.status="fulfilled",a.value=r,mc(a),e.state=r,a=e.pending,a!==null&&(r=a.next,r===a?e.pending=null:(r=r.next,a.next=r,sc(e,r)))}function Uk(e,a,r){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do a.status="rejected",a.reason=r,mc(a),a=a.next;while(a!==o)}e.action=null}function mc(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ic(e,a){return a}function Ts(e,a){if(ie){var r=Oe.formState;if(r!==null){e:{var o=J;if(ie){if(Ze){a:{var n=Ze;for(var s=Rr;n.nodeType!==8;){if(!s){n=null;break a}if(n=mr(n.nextSibling),n===null){n=null;break a}}s=n.data,n=s===q_||s===Lp?n:null}if(n){Ze=mr(n.nextSibling),o=n.data===q_;break e}}on(o)}o=!1}o&&(a=r[0])}}return r=Ma(),r.memoizedState=r.baseState=a,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ic,lastRenderedState:a},r.queue=o,r=gc.bind(null,J,o),o.dispatch=r,o=Gk(!1),s=Ik.bind(null,J,!1,o.queue),o=Ma(),n={state:a,dispatch:null,action:e,pending:null},o.queue=n,r=t6.bind(null,J,n,s,r),n.dispatch=r,o.memoizedState=e,[a,r,!1]}function sm(e){var a=ze();return kc(a,Qe,e)}function kc(e,a,r){if(a=Dk(e,a,ic)[0],e=Ks(Dr)[0],typeof a==="object"&&a!==null&&typeof a.then==="function")try{var o=lu(a)}catch(y){if(y===Ay)throw mi;throw y}else o=a;a=ze();var n=a.queue,s=n.dispatch;return r!==a.memoizedState&&(J.flags|=2048,Vs(xr|Za,{destroy:void 0},c6.bind(null,n,r),null)),[o,s,e]}function c6(e,a){e.action=a}function ym(e){var a=ze(),r=Qe;if(r!==null)return kc(a,r,e);ze(),a=a.memoizedState,r=ze();var o=r.queue.dispatch;return r.memoizedState=e,[a,o,!1]}function Vs(e,a,r,o){return e={tag:e,create:r,deps:o,inst:a,next:null},a=J.updateQueue,a===null&&(a=om(),J.updateQueue=a),r=a.lastEffect,r===null?a.lastEffect=e.next=e:(o=r.next,r.next=e,e.next=o,a.lastEffect=e),e}function Zk(e){var a=Ma();return e={current:e},a.memoizedState=e}function us(e,a,r,o){var n=Ma();J.flags|=e,n.memoizedState=Vs(xr|a,{destroy:void 0},r,o===void 0?null:o)}function Xa(e,a,r,o){var n=ze();o=o===void 0?null:o;var s=n.memoizedState.inst;Qe!==null&&o!==null&&Ak(o,Qe.memoizedState.deps)?n.memoizedState=Vs(a,s,r,o):(J.flags|=e,n.memoizedState=Vs(xr|a,s,r,o))}function um(e,a){(J.mode&Hr)!==$?us(276826112,Za,e,a):us(8390656,Za,e,a)}function w6(e){J.flags|=4;var a=J.updateQueue;if(a===null)a=om(),J.updateQueue=a,a.events=[e];else{var r=a.events;r===null?a.events=[e]:r.push(e)}}function Ck(e){var a=Ma(),r={impl:e};return a.memoizedState=r,function(){if((ce&da)!==ga)throw Error("A function wrapped in useEffectEvent can't be called during rendering.");return r.impl.apply(void 0,arguments)}}function mm(e){var a=ze().memoizedState;return w6({ref:a,nextImpl:e}),function(){if((ce&da)!==ga)throw Error("A function wrapped in useEffectEvent can't be called during rendering.");return a.impl.apply(void 0,arguments)}}function Yk(e,a){var r=4194308;return(J.mode&Hr)!==$&&(r|=134217728),us(r,tr,e,a)}function lc(e,a){if(typeof a==="function"){e=e();var r=a(e);return function(){typeof r==="function"?r():a(null)}}if(a!==null&&a!==void 0)return a.hasOwnProperty("current")||console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.","an object with keys {"+Object.keys(a).join(", ")+"}"),e=e(),a.current=e,function(){a.current=null}}function Xk(e,a,r){typeof a!=="function"&&console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",a!==null?typeof a:"null"),r=r!==null&&r!==void 0?r.concat([e]):null;var o=4194308;(J.mode&Hr)!==$&&(o|=134217728),us(o,tr,lc.bind(null,a,e),r)}function im(e,a,r){typeof a!=="function"&&console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",a!==null?typeof a:"null"),r=r!==null&&r!==void 0?r.concat([e]):null,Xa(4,tr,lc.bind(null,a,e),r)}function $k(e,a){return Ma().memoizedState=[e,a===void 0?null:a],e}function km(e,a){var r=ze();a=a===void 0?null:a;var o=r.memoizedState;if(a!==null&&Ak(a,o[1]))return o[0];return r.memoizedState=[e,a],e}function Jk(e,a){var r=Ma();a=a===void 0?null:a;var o=e();if(Ps){Me(!0);try{e()}finally{Me(!1)}}return r.memoizedState=[o,a],o}function lm(e,a){var r=ze();a=a===void 0?null:a;var o=r.memoizedState;if(a!==null&&Ak(a,o[1]))return o[0];if(o=e(),Ps){Me(!0);try{e()}finally{Me(!1)}}return r.memoizedState=[o,a],o}function Lk(e,a){var r=Ma();return Wk(r,e,a)}function dc(e,a){var r=ze();return tc(r,Qe.memoizedState,e,a)}function _c(e,a){var r=ze();return Qe===null?Wk(r,e,a):tc(r,Qe.memoizedState,e,a)}function Wk(e,a,r){if(r===void 0||(Xo&1073741824)!==0&&(ae&261930)===0)return e.memoizedState=a;return e.memoizedState=r,e=cw(),J.lanes|=e,Qn|=e,r}function tc(e,a,r,o){if(Ba(r,a))return r;if(xy.current!==null)return e=Wk(e,r,o),Ba(e,a)||(sa=!0),e;if((Xo&42)===0||(Xo&1073741824)!==0&&(ae&261930)===0)return sa=!0,e.memoizedState=r;return e=cw(),J.lanes|=e,Qn|=e,a}function dm(){S.asyncTransitions--}function cc(e,a,r,o,n){var s=Se.p;Se.p=s!==0&&s<Br?s:Br;var y=S.T,u={};u._updatedFibers=new Set,S.T=u,Ik(e,!1,a,r);try{var m=n(),i=S.S;if(i!==null&&i(u,m),m!==null&&typeof m==="object"&&typeof m.then==="function"){S.asyncTransitions++,m.then(dm,dm);var c=l6(m,o);_u(e,a,c,ur(e))}else _u(e,a,o,ur(e))}catch(w){_u(e,a,{then:function(){},status:"rejected",reason:w},ur(e))}finally{Se.p=s,y!==null&&u.types!==null&&(y.types!==null&&y.types!==u.types&&console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."),y.types=u.types),S.T=y,y===null&&u._updatedFibers&&(e=u._updatedFibers.size,u._updatedFibers.clear(),10<e&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."))}}function Fk(e,a,r,o){if(e.tag!==5)throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");var n=wc(e).queue;i6(e),cc(e,n,a,Ms,r===null?Sa:function(){return qc(e),r(o)})}function wc(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Ms,baseState:Ms,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dr,lastRenderedState:Ms},next:null};var r={};return a.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dr,lastRenderedState:r},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function qc(e){S.T===null&&console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");var a=wc(e);a.next===null&&(a=e.alternate.memoizedState),_u(e,a.next.queue,{},ur(e))}function Kk(){var e=Gk(!1);return e=cc.bind(null,J,e.queue,!0,!1),Ma().memoizedState=e,[!1,e]}function pc(){var e=Ks(Dr)[0],a=ze().memoizedState;return[typeof e==="boolean"?e:lu(e),a]}function vc(){var e=du(Dr)[0],a=ze().memoizedState;return[typeof e==="boolean"?e:lu(e),a]}function ms(){return Ye(b0)}function Tk(){var e=Ma(),a=Oe.identifierPrefix;if(ie){var r=Ho,o=Bo;r=(o&~(1<<32-Da(o)-1)).toString(32)+r,a="_"+a+"R_"+r,r=_i++,0<r&&(a+="H"+r.toString(32)),a+="_"}else r=FS++,a="_"+a+"r_"+r.toString(32)+"_";return e.memoizedState=a}function Vk(){return Ma().memoizedState=q6.bind(null,J)}function q6(e,a){for(var r=e.return;r!==null;){switch(r.tag){case 24:case 3:var o=ur(r),n=yn(o),s=un(r,n,o);s!==null&&(Vr(o,"refresh()",e),Fe(s,r,o),mu(s,r,o)),e=pk(),a!==null&&a!==void 0&&s!==null&&console.error("The seed argument is not enabled outside experimental channels."),n.payload={cache:e};return}r=r.return}}function p6(e,a,r){var o=arguments;typeof o[3]==="function"&&console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."),o=ur(e);var n={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};_m(e)?Sc(a,n):(n=yk(e,a,n,o),n!==null&&(Vr(o,"dispatch()",e),Fe(n,e,o),bc(n,a,o)))}function gc(e,a,r){var o=arguments;typeof o[3]==="function"&&console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."),o=ur(e),_u(e,a,r,o)&&Vr(o,"setState()",e)}function _u(e,a,r,o){var n={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(_m(e))Sc(a,n);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=a.lastRenderedReducer,s!==null)){var y=S.H;S.H=Zr;try{var u=a.lastRenderedState,m=s(u,r);if(n.hasEagerState=!0,n.eagerState=m,Ba(m,u))return H0(e,a,n,0),Oe===null&&B0(),!1}catch(i){}finally{S.H=y}}if(r=yk(e,a,n,o),r!==null)return Fe(r,e,o),bc(r,a,o),!0}return!1}function Ik(e,a,r,o){if(S.T===null&&ps===0&&console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."),o={lane:2,revertLane:jl(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},_m(e)){if(a)throw Error("Cannot update optimistic state while rendering.");console.error("Cannot call startTransition while rendering.")}else a=yk(e,r,o,2),a!==null&&(Vr(2,"setOptimistic()",e),Fe(a,e,2))}function _m(e){var a=e.alternate;return e===J||a!==null&&a===J}function Sc(e,a){Oy=di=!0;var r=e.pending;r===null?a.next=a:(a.next=r.next,r.next=a),e.pending=a}function bc(e,a,r){if((r&4194048)!==0){var o=a.lanes;o&=e.pendingLanes,r|=o,a.lanes=r,Wn(e,r)}}function el(e){if(e!==null&&typeof e!=="function"){var a=String(e);vp.has(a)||(vp.add(a),console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.",e))}}function al(e,a,r,o){var n=e.memoizedState,s=r(o,n);if(e.mode&Oa){Me(!0);try{s=r(o,n)}finally{Me(!1)}}s===void 0&&(a=le(a)||"Component",cp.has(a)||(cp.add(a),console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.",a))),n=s===null||s===void 0?n:se({},n,s),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}function Pc(e,a,r,o,n,s,y){var u=e.stateNode;if(typeof u.shouldComponentUpdate==="function"){if(r=u.shouldComponentUpdate(o,s,y),e.mode&Oa){Me(!0);try{r=u.shouldComponentUpdate(o,s,y)}finally{Me(!1)}}return r===void 0&&console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.",le(a)||"Component"),r}return a.prototype&&a.prototype.isPureReactComponent?!au(r,o)||!au(n,s):!0}function fc(e,a,r,o){var n=a.state;typeof a.componentWillReceiveProps==="function"&&a.componentWillReceiveProps(r,o),typeof a.UNSAFE_componentWillReceiveProps==="function"&&a.UNSAFE_componentWillReceiveProps(r,o),a.state!==n&&(e=Q(e)||"Component",kp.has(e)||(kp.add(e),console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",e)),Fd.enqueueReplaceState(a,a.state,null))}function is(e,a){var r=a;if("ref"in a){r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}if(e=e.defaultProps){r===a&&(r=se({},r));for(var n in e)r[n]===void 0&&(r[n]=e[n])}return r}function hc(e){zd(e),console.warn(`%s

%s
`,My?"An error occurred in the <"+My+"> component.":"An error occurred in one of your React components.",`Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`)}function zc(e){var a=My?"The above error occurred in the <"+My+"> component.":"The above error occurred in one of your React components.",r="React will try to recreate this component tree from scratch using the error boundary you provided, "+((Kd||"Anonymous")+".");if(typeof e==="object"&&e!==null&&typeof e.environmentName==="string"){var o=e.environmentName;e=[`%o

%s

%s
`,e,a,r].slice(0),typeof e[0]==="string"?e.splice(0,1,av+" "+e[0],rv,Bi+o+Bi,ov):e.splice(0,0,av,rv,Bi+o+Bi,ov),e.unshift(console),o=wb.apply(console.error,e),o()}else console.error(`%o

%s

%s
`,e,a,r)}function Rc(e){zd(e)}function tm(e,a){try{My=a.source?Q(a.source):null,Kd=null;var r=a.value;if(S.actQueue!==null)S.thrownErrors.push(r);else{var o=e.onUncaughtError;o(r,{componentStack:a.stack})}}catch(n){setTimeout(function(){throw n})}}function Ac(e,a,r){try{My=r.source?Q(r.source):null,Kd=Q(a);var o=e.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function rl(e,a,r){return r=yn(r),r.tag=Yd,r.payload={element:null},r.callback=function(){D(a.source,tm,e,a)},r}function ol(e){return e=yn(e),e.tag=Yd,e}function nl(e,a,r,o){var n=r.type.getDerivedStateFromError;if(typeof n==="function"){var s=o.value;e.payload=function(){return n(s)},e.callback=function(){St(r),D(o.source,Ac,a,r,o)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch==="function"&&(e.callback=function(){St(r),D(o.source,Ac,a,r,o),typeof n!=="function"&&(Mn===null?Mn=new Set([this]):Mn.add(this)),$S(this,o),typeof n==="function"||(r.lanes&2)===0&&console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.",Q(r)||"Unknown")})}function v6(e,a,r,o,n){if(r.flags|=32768,wo&&Su(e,n),o!==null&&typeof o==="object"&&typeof o.then==="function"){if(a=r.alternate,a!==null&&Ws(a,r,n,!0),ie&&(vo=!0),r=_r.current,r!==null){switch(r.tag){case 31:case 13:return jr===null?Pm():r.alternate===null&&Le===Wo&&(Le=wi),r.flags&=-257,r.flags|=65536,r.lanes=n,o===ii?r.flags|=16384:(a=r.updateQueue,a===null?r.updateQueue=new Set([o]):a.add(o),hl(e,o,n)),!1;case 22:return r.flags|=65536,o===ii?r.flags|=16384:(a=r.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=a):(r=a.retryQueue,r===null?a.retryQueue=new Set([o]):r.add(o)),hl(e,o,n)),!1}throw Error("Unexpected Suspense handler tag ("+r.tag+"). This is a bug in React.")}return hl(e,o,n),Pm(),!1}if(ie)return vo=!0,a=_r.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=n,o!==Qd&&ou(or(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.",{cause:o}),r))):(o!==Qd&&ou(or(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.",{cause:o}),r)),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,o=or(o,r),n=rl(e.stateNode,o,n),em(e,n),Le!==xn&&(Le=fs)),!1;var s=or(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.",{cause:o}),r);if(_0===null?_0=[s]:_0.push(s),Le!==xn&&(Le=fs),a===null)return!0;o=or(o,r),r=a;do{switch(r.tag){case 3:return r.flags|=65536,e=n&-n,r.lanes|=e,e=rl(r.stateNode,o,e),em(r,e),!1;case 1:if(a=r.type,s=r.stateNode,(r.flags&128)===0&&(typeof a.getDerivedStateFromError==="function"||s!==null&&typeof s.componentDidCatch==="function"&&(Mn===null||!Mn.has(s))))return r.flags|=65536,n&=-n,r.lanes|=n,n=ol(n),nl(n,e,r,o),em(r,n),!1}r=r.return}while(r!==null);return!1}function ha(e,a,r,o){a.child=e===null?Iq(a,null,r,o):bs(a,e.child,r,o)}function jc(e,a,r,o,n){r=r.render;var s=a.ref;if("ref"in o){var y={};for(var u in o)u!=="ref"&&(y[u]=o[u])}else y=o;if(ns(a),o=jk(e,a,r,y,s,n),u=Ek(),e!==null&&!sa)return Qk(e,a,n),Qo(e,a,n);return ie&&u&&dk(a),a.flags|=1,ha(e,a,o,n),a.child}function xc(e,a,r,o,n){if(e===null){var s=r.type;if(typeof s==="function"&&!mk(s)&&s.defaultProps===void 0&&r.compare===null)return r=es(s),a.tag=15,a.type=r,yl(a,s),Ec(e,a,r,o,n);return e=ik(r.type,null,o,a,a.mode,n),e.ref=a.ref,e.return=a,a.child=e}if(s=e.child,!dl(e,n)){var y=s.memoizedProps;if(r=r.compare,r=r!==null?r:au,r(y,o)&&e.ref===a.ref)return Qo(e,a,n)}return a.flags|=1,e=Ao(s,o),e.ref=a.ref,e.return=a,a.child=e}function Ec(e,a,r,o,n){if(e!==null){var s=e.memoizedProps;if(au(s,o)&&e.ref===a.ref&&a.type===e.type)if(sa=!1,a.pendingProps=o=s,dl(e,n))(e.flags&131072)!==0&&(sa=!0);else return a.lanes=e.lanes,Qo(e,a,n)}return sl(e,a,r,o,n)}function Qc(e,a,r,o){var n=o.children,s=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:Cu,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((a.flags&128)!==0){if(s=s!==null?s.baseLanes|r:r,e!==null){o=a.child=e.child;for(n=0;o!==null;)n=n|o.lanes|o.childLanes,o=o.sibling;o=n&~s}else o=0,a.child=null;return Oc(e,a,s,r,o)}if((r&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&W0(a,s!==null?s.cachePool:null),s!==null?Wt(a,s):hk(a),Ft(a);else return o=a.lanes=536870912,Oc(e,a,s!==null?s.baseLanes|r:r,r,o)}else s!==null?(W0(a,s.cachePool),Wt(a,s),kn(a),a.memoizedState=null):(e!==null&&W0(a,null),hk(a),kn(a));return ha(e,a,n,r),a.child}function tu(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:Cu,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Oc(e,a,r,o,n){var s=Sk();return s=s===null?null:{parent:ra._currentValue,pool:s},a.memoizedState={baseLanes:r,cachePool:s},e!==null&&W0(a,null),hk(a),Ft(a),e!==null&&Ws(e,a,o,!0),a.childLanes=n,null}function cm(e,a){var r=a.hidden;return r!==void 0&&console.error(`<Activity> doesn't accept a hidden prop. Use mode="hidden" instead.
- <Activity %s>
+ <Activity %s>`,r===!0?"hidden":r===!1?"hidden={false}":"hidden={...}",r?'mode="hidden"':'mode="visible"'),a=qm({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Mc(e,a,r){return bs(a,e.child,null,r),e=cm(a,a.pendingProps),e.flags|=2,yr(a),a.memoizedState=null,e}function g6(e,a,r){var o=a.pendingProps,n=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ie){if(o.mode==="hidden")return e=cm(a,o),a.lanes=536870912,tu(null,e);if(Rk(a),(e=Ze)?(r=s1(e,Rr),r=r!==null&&r.data===xs?r:null,r!==null&&(o={dehydrated:r,treeContext:zt(),retryLane:536870912,hydrationErrors:null},a.memoizedState=o,o=ft(r),o.return=a,a.child=o,Aa=a,Ze=null)):r=null,r===null)throw C0(a,e),on(a);return a.lanes=536870912,null}return cm(a,o)}var s=e.memoizedState;if(s!==null){var y=s.dehydrated;if(Rk(a),n)if(a.flags&256)a.flags&=-257,a=Mc(e,a,r);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");else if(At(),(r&536870912)!==0&&bm(a),sa||Ws(e,a,r,!1),n=(r&e.childLanes)!==0,sa||n){if(o=Oe,o!==null&&(y=Fn(o,r),y!==0&&y!==s.retryLane))throw s.retryLane=y,Ea(e,y),Fe(o,e,y),Td;Pm(),a=Mc(e,a,r)}else e=s.treeContext,Ze=mr(y.nextSibling),Aa=a,ie=!0,Pn=null,vo=!1,dr=null,Rr=!1,e!==null&&Rt(a,e),a=cm(a,o),a.flags|=4096;return a}return s=e.child,o={mode:o.mode,children:o.children},(r&536870912)!==0&&(r&e.lanes)!==0&&bm(a),e=Ao(s,o),e.ref=a.ref,a.child=e,e.return=a,e}function wm(e,a){var r=a.ref;if(r===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof r!=="function"&&typeof r!=="object")throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");if(e===null||e.ref!==r)a.flags|=4194816}}function sl(e,a,r,o,n){if(r.prototype&&typeof r.prototype.render==="function"){var s=le(r)||"Unknown";gp[s]||(console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.",s,s),gp[s]=!0)}if(a.mode&Oa&&Ur.recordLegacyContextWarning(a,null),e===null&&(yl(a,a.type),r.contextTypes&&(s=le(r)||"Unknown",bp[s]||(bp[s]=!0,console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)",s)))),ns(a),r=jk(e,a,r,o,void 0,n),o=Ek(),e!==null&&!sa)return Qk(e,a,n),Qo(e,a,n);return ie&&o&&dk(a),a.flags|=1,ha(e,a,r,n),a.child}function Dc(e,a,r,o,n,s){if(ns(a),Jo=-1,y0=e!==null&&e.type!==a.type,a.updateQueue=null,r=xk(a,o,r,n),Kt(e,a),o=Ek(),e!==null&&!sa)return Qk(e,a,s),Qo(e,a,s);return ie&&o&&dk(a),a.flags|=1,ha(e,a,r,s),a.child}function Nc(e,a,r,o,n){switch(_a(a)){case!1:var s=a.stateNode,y=new a.type(a.memoizedProps,s.context).state;s.updater.enqueueSetState(s,y,null);break;case!0:a.flags|=128,a.flags|=65536,s=Error("Simulated error coming from DevTools");var u=n&-n;if(a.lanes|=u,y=Oe,y===null)throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");u=ol(u),nl(u,y,a,or(s,a)),em(a,u)}if(ns(a),a.stateNode===null){if(y=bn,s=r.contextType,"contextType"in r&&s!==null&&(s===void 0||s.$$typeof!==_o)&&!pp.has(r)&&(pp.add(r),u=s===void 0?" However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file.":typeof s!=="object"?" However, it is set to a "+typeof s+".":s.$$typeof===Vl?" Did you accidentally pass the Context.Consumer instead?":" However, it is set to an object with keys {"+Object.keys(s).join(", ")+"}.",console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s",le(r)||"Component",u)),typeof s==="object"&&s!==null&&(y=Ye(s)),s=new r(o,y),a.mode&Oa){Me(!0);try{s=new r(o,y)}finally{Me(!1)}}if(y=a.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Fd,a.stateNode=s,s._reactInternals=a,s._reactInternalInstance=ip,typeof r.getDerivedStateFromProps==="function"&&y===null&&(y=le(r)||"Component",lp.has(y)||(lp.add(y),console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.",y,s.state===null?"null":"undefined",y))),typeof r.getDerivedStateFromProps==="function"||typeof s.getSnapshotBeforeUpdate==="function"){var m=u=y=null;if(typeof s.componentWillMount==="function"&&s.componentWillMount.__suppressDeprecationWarning!==!0?y="componentWillMount":typeof s.UNSAFE_componentWillMount==="function"&&(y="UNSAFE_componentWillMount"),typeof s.componentWillReceiveProps==="function"&&s.componentWillReceiveProps.__suppressDeprecationWarning!==!0?u="componentWillReceiveProps":typeof s.UNSAFE_componentWillReceiveProps==="function"&&(u="UNSAFE_componentWillReceiveProps"),typeof s.componentWillUpdate==="function"&&s.componentWillUpdate.__suppressDeprecationWarning!==!0?m="componentWillUpdate":typeof s.UNSAFE_componentWillUpdate==="function"&&(m="UNSAFE_componentWillUpdate"),y!==null||u!==null||m!==null){s=le(r)||"Component";var i=typeof r.getDerivedStateFromProps==="function"?"getDerivedStateFromProps()":"getSnapshotBeforeUpdate()";_p.has(s)||(_p.add(s),console.error(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`,s,i,y!==null?`
  `+y:"",u!==null?`
  `+u:"",m!==null?`
  `+m:""))}}s=a.stateNode,y=le(r)||"Component",s.render||(r.prototype&&typeof r.prototype.render==="function"?console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?",y):console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.",y)),!s.getInitialState||s.getInitialState.isReactClassApproved||s.state||console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?",y),s.getDefaultProps&&!s.getDefaultProps.isReactClassApproved&&console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.",y),s.contextType&&console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.",y),r.childContextTypes&&!qp.has(r)&&(qp.add(r),console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)",y)),r.contextTypes&&!wp.has(r)&&(wp.add(r),console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)",y)),typeof s.componentShouldUpdate==="function"&&console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.",y),r.prototype&&r.prototype.isPureReactComponent&&typeof s.shouldComponentUpdate<"u"&&console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.",le(r)||"A pure component"),typeof s.componentDidUnmount==="function"&&console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?",y),typeof s.componentDidReceiveProps==="function"&&console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().",y),typeof s.componentWillRecieveProps==="function"&&console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?",y),typeof s.UNSAFE_componentWillRecieveProps==="function"&&console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?",y),u=s.props!==o,s.props!==void 0&&u&&console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.",y),s.defaultProps&&console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.",y,y),typeof s.getSnapshotBeforeUpdate!=="function"||typeof s.componentDidUpdate==="function"||dp.has(r)||(dp.add(r),console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.",le(r))),typeof s.getDerivedStateFromProps==="function"&&console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.",y),typeof s.getDerivedStateFromError==="function"&&console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.",y),typeof r.getSnapshotBeforeUpdate==="function"&&console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.",y),(u=s.state)&&(typeof u!=="object"||ka(u))&&console.error("%s.state: must be set to an object or null",y),typeof s.getChildContext==="function"&&typeof r.childContextTypes!=="object"&&console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().",y),s=a.stateNode,s.props=o,s.state=a.memoizedState,s.refs={},Pk(a),y=r.contextType,s.context=typeof y==="object"&&y!==null?Ye(y):bn,s.state===o&&(y=le(r)||"Component",tp.has(y)||(tp.add(y),console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.",y))),a.mode&Oa&&Ur.recordLegacyContextWarning(a,s),Ur.recordUnsafeLifecycleWarnings(a,s),s.state=a.memoizedState,y=r.getDerivedStateFromProps,typeof y==="function"&&(al(a,r,y,o),s.state=a.memoizedState),typeof r.getDerivedStateFromProps==="function"||typeof s.getSnapshotBeforeUpdate==="function"||typeof s.UNSAFE_componentWillMount!=="function"&&typeof s.componentWillMount!=="function"||(y=s.state,typeof s.componentWillMount==="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount==="function"&&s.UNSAFE_componentWillMount(),y!==s.state&&(console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",Q(a)||"Component"),Fd.enqueueReplaceState(s,s.state,null)),ku(a,o,s,n),iu(),s.state=a.memoizedState),typeof s.componentDidMount==="function"&&(a.flags|=4194308),(a.mode&Hr)!==$&&(a.flags|=134217728),s=!0}else if(e===null){s=a.stateNode;var c=a.memoizedProps;u=is(r,c),s.props=u;var w=s.context;m=r.contextType,y=bn,typeof m==="object"&&m!==null&&(y=Ye(m)),i=r.getDerivedStateFromProps,m=typeof i==="function"||typeof s.getSnapshotBeforeUpdate==="function",c=a.pendingProps!==c,m||typeof s.UNSAFE_componentWillReceiveProps!=="function"&&typeof s.componentWillReceiveProps!=="function"||(c||w!==y)&&fc(a,s,o,y),jn=!1;var d=a.memoizedState;s.state=d,ku(a,o,s,n),iu(),w=a.memoizedState,c||d!==w||jn?(typeof i==="function"&&(al(a,r,i,o),w=a.memoizedState),(u=jn||Pc(a,r,u,o,d,w,y))?(m||typeof s.UNSAFE_componentWillMount!=="function"&&typeof s.componentWillMount!=="function"||(typeof s.componentWillMount==="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount==="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount==="function"&&(a.flags|=4194308),(a.mode&Hr)!==$&&(a.flags|=134217728)):(typeof s.componentDidMount==="function"&&(a.flags|=4194308),(a.mode&Hr)!==$&&(a.flags|=134217728),a.memoizedProps=o,a.memoizedState=w),s.props=o,s.state=w,s.context=y,s=u):(typeof s.componentDidMount==="function"&&(a.flags|=4194308),(a.mode&Hr)!==$&&(a.flags|=134217728),s=!1)}else{s=a.stateNode,fk(e,a),y=a.memoizedProps,m=is(r,y),s.props=m,i=a.pendingProps,d=s.context,w=r.contextType,u=bn,typeof w==="object"&&w!==null&&(u=Ye(w)),c=r.getDerivedStateFromProps,(w=typeof c==="function"||typeof s.getSnapshotBeforeUpdate==="function")||typeof s.UNSAFE_componentWillReceiveProps!=="function"&&typeof s.componentWillReceiveProps!=="function"||(y!==i||d!==u)&&fc(a,s,o,u),jn=!1,d=a.memoizedState,s.state=d,ku(a,o,s,n),iu();var p=a.memoizedState;y!==i||d!==p||jn||e!==null&&e.dependencies!==null&&X0(e.dependencies)?(typeof c==="function"&&(al(a,r,c,o),p=a.memoizedState),(m=jn||Pc(a,r,m,o,d,p,u)||e!==null&&e.dependencies!==null&&X0(e.dependencies))?(w||typeof s.UNSAFE_componentWillUpdate!=="function"&&typeof s.componentWillUpdate!=="function"||(typeof s.componentWillUpdate==="function"&&s.componentWillUpdate(o,p,u),typeof s.UNSAFE_componentWillUpdate==="function"&&s.UNSAFE_componentWillUpdate(o,p,u)),typeof s.componentDidUpdate==="function"&&(a.flags|=4),typeof s.getSnapshotBeforeUpdate==="function"&&(a.flags|=1024)):(typeof s.componentDidUpdate!=="function"||y===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!=="function"||y===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),a.memoizedProps=o,a.memoizedState=p),s.props=o,s.state=p,s.context=u,s=m):(typeof s.componentDidUpdate!=="function"||y===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!=="function"||y===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),s=!1)}if(u=s,wm(e,a),y=(a.flags&128)!==0,u||y){if(u=a.stateNode,Us(a),y&&typeof r.getDerivedStateFromError!=="function")r=null,Ha=-1;else if(r=Hq(u),a.mode&Oa){Me(!0);try{Hq(u)}finally{Me(!1)}}a.flags|=1,e!==null&&y?(a.child=bs(a,e.child,null,n),a.child=bs(a,null,r,n)):ha(e,a,r,n),a.memoizedState=u.state,e=a.child}else e=Qo(e,a,n);return n=a.stateNode,s&&n.props!==o&&(Dy||console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.",Q(a)||"a component"),Dy=!0),e}function Gc(e,a,r,o){return os(),a.flags|=256,ha(e,a,r,o),a.child}function yl(e,a){a&&a.childContextTypes&&console.error(`childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`,a.displayName||a.name||"Component"),typeof a.getDerivedStateFromProps==="function"&&(e=le(a)||"Unknown",Pp[e]||(console.error("%s: Function components do not support getDerivedStateFromProps.",e),Pp[e]=!0)),typeof a.contextType==="object"&&a.contextType!==null&&(a=le(a)||"Unknown",Sp[a]||(console.error("%s: Function components do not support contextType.",a),Sp[a]=!0))}function ul(e){return{baseLanes:e,cachePool:Dt()}}function ml(e,a,r){return e=e!==null?e.childLanes&~r:0,a&&(e|=Fa),e}function Bc(e,a,r){var o,n=a.pendingProps;Be(a)&&(a.flags|=128);var s=!1,y=(a.flags&128)!==0;if((o=y)||(o=e!==null&&e.memoizedState===null?!1:(Ie.current&n0)!==0),o&&(s=!0,a.flags&=-129),o=(a.flags&32)!==0,a.flags&=-33,e===null){if(ie){if(s?mn(a):kn(a),(e=Ze)?(r=s1(e,Rr),r=r!==null&&r.data!==xs?r:null,r!==null&&(o={dehydrated:r,treeContext:zt(),retryLane:536870912,hydrationErrors:null},a.memoizedState=o,o=ft(r),o.return=a,a.child=o,Aa=a,Ze=null)):r=null,r===null)throw C0(a,e),on(a);return Zl(r)?a.lanes=32:a.lanes=536870912,null}var u=n.children;if(n=n.fallback,s){kn(a);var m=a.mode;return u=qm({mode:"hidden",children:u},m),n=as(n,m,r,null),u.return=a,n.return=a,u.sibling=n,a.child=u,n=a.child,n.memoizedState=ul(r),n.childLanes=ml(e,o,r),a.memoizedState=Vd,tu(null,n)}return mn(a),il(a,u)}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(c!==null){if(y)a.flags&256?(mn(a),a.flags&=-257,a=kl(e,a,r)):a.memoizedState!==null?(kn(a),a.child=e.child,a.flags|=128,a=null):(kn(a),u=n.fallback,m=a.mode,n=qm({mode:"visible",children:n.children},m),u=as(u,m,r,null),u.flags|=2,n.return=a,u.return=a,n.sibling=u,a.child=n,bs(a,e.child,null,r),n=a.child,n.memoizedState=ul(r),n.childLanes=ml(e,o,r),a.memoizedState=Vd,a=tu(null,n));else if(mn(a),At(),(r&536870912)!==0&&bm(a),Zl(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o){u=o.dgst;var w=o.msg;m=o.stck;var d=o.cstck}s=w,o=u,n=m,c=d,u=s,m=c,u=u?Error(u):Error("The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."),u.stack=n||"",u.digest=o,o=m===void 0?null:m,n={value:u,source:null,stack:o},typeof o==="string"&&Ed.set(u,n),ou(n),a=kl(e,a,r)}else if(sa||Ws(e,a,r,!1),o=(r&e.childLanes)!==0,sa||o){if(o=Oe,o!==null&&(n=Fn(o,r),n!==0&&n!==i.retryLane))throw i.retryLane=n,Ea(e,n),Fe(o,e,n),Td;Ul(c)||Pm(),a=kl(e,a,r)}else Ul(c)?(a.flags|=192,a.child=e.child,a=null):(e=i.treeContext,Ze=mr(c.nextSibling),Aa=a,ie=!0,Pn=null,vo=!1,dr=null,Rr=!1,e!==null&&Rt(a,e),a=il(a,n.children),a.flags|=4096);return a}}if(s)return kn(a),u=n.fallback,m=a.mode,d=e.child,c=d.sibling,n=Ao(d,{mode:"hidden",children:n.children}),n.subtreeFlags=d.subtreeFlags&65011712,c!==null?u=Ao(c,u):(u=as(u,m,r,null),u.flags|=2),u.return=a,n.return=a,n.sibling=u,a.child=n,tu(null,n),n=a.child,u=e.child.memoizedState,u===null?u=ul(r):(m=u.cachePool,m!==null?(d=ra._currentValue,m=m.parent!==d?{parent:d,pool:d}:m):m=Dt(),u={baseLanes:u.baseLanes|r,cachePool:m}),n.memoizedState=u,n.childLanes=ml(e,o,r),a.memoizedState=Vd,tu(e.child,n);return i!==null&&(r&62914560)===r&&(r&e.lanes)!==0&&bm(a),mn(a),r=e.child,e=r.sibling,r=Ao(r,{mode:"visible",children:n.children}),r.return=a,r.sibling=null,e!==null&&(o=a.deletions,o===null?(a.deletions=[e],a.flags|=16):o.push(e)),a.child=r,a.memoizedState=null,r}function il(e,a){return a=qm({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function qm(e,a){return e=M(22,e,null,a),e.lanes=0,e}function kl(e,a,r){return bs(a,e.child,null,r),e=il(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Hc(e,a,r){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a),wk(e.return,a,r)}function ll(e,a,r,o,n,s){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:n,treeForkCount:s}:(y.isBackwards=a,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=r,y.tailMode=n,y.treeForkCount=s)}function Uc(e,a,r){var o=a.pendingProps,n=o.revealOrder,s=o.tail,y=o.children,u=Ie.current;if((o=(u&n0)!==0)?(u=u&Ey|n0,a.flags|=128):u&=Ey,me(Ie,u,a),u=n==null?"null":n,n!=="forwards"&&n!=="unstable_legacy-backwards"&&n!=="together"&&n!=="independent"&&!fp[u])if(fp[u]=!0,n==null)console.error('The default for the <SuspenseList revealOrder="..."> prop is changing. To be future compatible you must explictly specify either "independent" (the current default), "together", "forwards" or "legacy_unstable-backwards".');else if(n==="backwards")console.error('The rendering order of <SuspenseList revealOrder="backwards"> is changing. To be future compatible you must specify revealOrder="legacy_unstable-backwards" instead.');else if(typeof n==="string")switch(n.toLowerCase()){case"together":case"forwards":case"backwards":case"independent":console.error('"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.',n,n.toLowerCase());break;case"forward":case"backward":console.error('"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.',n,n.toLowerCase());break;default:console.error('"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?',n)}else console.error('%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?',n);if(u=s==null?"null":s,!ci[u])if(s==null){if(n==="forwards"||n==="backwards"||n==="unstable_legacy-backwards")ci[u]=!0,console.error('The default for the <SuspenseList tail="..."> prop is changing. To be future compatible you must explictly specify either "visible" (the current default), "collapsed" or "hidden".')}else s!=="visible"&&s!=="collapsed"&&s!=="hidden"?(ci[u]=!0,console.error('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "visible", "collapsed" or "hidden"?',s)):n!=="forwards"&&n!=="backwards"&&n!=="unstable_legacy-backwards"&&(ci[u]=!0,console.error('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?',s));e:if((n==="forwards"||n==="backwards"||n==="unstable_legacy-backwards")&&y!==void 0&&y!==null&&y!==!1)if(ka(y)){for(u=0;u<y.length;u++)if(!$t(y[u],u))break e}else if(u=ia(y),typeof u==="function"){if(u=u.call(y))for(var m=u.next(),i=0;!m.done;m=u.next()){if(!$t(m.value,i))break e;i++}}else console.error('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?',n);if(ha(e,a,y,r),ie?(rn(),y=Yu):y=0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hc(e,r,a);else if(e.tag===19)Hc(e,r,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":r=a.child;for(n=null;r!==null;)e=r.alternate,e!==null&&am(e)===null&&(n=r),r=r.sibling;r=n,r===null?(n=a.child,a.child=null):(n=r.sibling,r.sibling=null),ll(a,!1,n,r,s,y);break;case"backwards":case"unstable_legacy-backwards":r=null,n=a.child;for(a.child=null;n!==null;){if(e=n.alternate,e!==null&&am(e)===null){a.child=n;break}e=n.sibling,n.sibling=r,r=n,n=e}ll(a,!0,r,null,s,y);break;case"together":ll(a,!1,null,null,void 0,y);break;default:a.memoizedState=null}return a.child}function Qo(e,a,r){if(e!==null&&(a.dependencies=e.dependencies),Ha=-1,Qn|=a.lanes,(r&a.childLanes)===0)if(e!==null){if(Ws(e,a,r,!1),(r&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error("Resuming work not yet implemented.");if(a.child!==null){e=a.child,r=Ao(e,e.pendingProps),a.child=r;for(r.return=a;e.sibling!==null;)e=e.sibling,r=r.sibling=Ao(e,e.pendingProps),r.return=a;r.sibling=null}return a.child}function dl(e,a){if((e.lanes&a)!==0)return!0;return e=e.dependencies,e!==null&&X0(e)?!0:!1}function S6(e,a,r){switch(a.tag){case 3:E(a,a.stateNode.containerInfo),nn(a,ra,e.memoizedState.cache),os();break;case 27:case 5:be(a);break;case 4:E(a,a.stateNode.containerInfo);break;case 10:nn(a,a.type,a.memoizedProps.value);break;case 12:(r&a.childLanes)!==0&&(a.flags|=4),a.flags|=2048;var o=a.stateNode;o.effectDuration=-0,o.passiveEffectDuration=-0;break;case 31:if(a.memoizedState!==null)return a.flags|=128,Rk(a),null;break;case 13:if(o=a.memoizedState,o!==null){if(o.dehydrated!==null)return mn(a),a.flags|=128,null;if((r&a.child.childLanes)!==0)return Bc(e,a,r);return mn(a),e=Qo(e,a,r),e!==null?e.sibling:null}mn(a);break;case 19:var n=(e.flags&128)!==0;if(o=(r&a.childLanes)!==0,o||(Ws(e,a,r,!1),o=(r&a.childLanes)!==0),n){if(o)return Uc(e,a,r);a.flags|=128}if(n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),me(Ie,Ie.current,a),o)break;else return null;case 22:return a.lanes=0,Qc(e,a,r,a.pendingProps);case 24:nn(a,ra,e.memoizedState.cache)}return Qo(e,a,r)}function _l(e,a,r){if(a._debugNeedsRemount&&e!==null){r=ik(a.type,a.key,a.pendingProps,a._debugOwner||null,a.mode,a.lanes),r._debugStack=a._debugStack,r._debugTask=a._debugTask;var o=a.return;if(o===null)throw Error("Cannot swap the root fiber.");if(e.alternate=null,a.alternate=null,r.index=a.index,r.sibling=a.sibling,r.return=a.return,r.ref=a.ref,r._debugInfo=a._debugInfo,a===o.child)o.child=r;else{var n=o.child;if(n===null)throw Error("Expected parent to have a child.");for(;n.sibling!==a;)if(n=n.sibling,n===null)throw Error("Expected to find the previous sibling.");n.sibling=r}return a=o.deletions,a===null?(o.deletions=[e],o.flags|=16):a.push(e),r.flags|=2,r}if(e!==null)if(e.memoizedProps!==a.pendingProps||a.type!==e.type)sa=!0;else{if(!dl(e,r)&&(a.flags&128)===0)return sa=!1,S6(e,a,r);sa=(e.flags&131072)!==0?!0:!1}else{if(sa=!1,o=ie)rn(),o=(a.flags&1048576)!==0;o&&(o=a.index,rn(),ht(a,Yu,o))}switch(a.lanes=0,a.tag){case 16:e:if(o=a.pendingProps,e=sn(a.elementType),a.type=e,typeof e==="function")mk(e)?(o=is(e,o),a.tag=1,a.type=e=es(e),a=Nc(null,a,e,o,r)):(a.tag=0,yl(a,e),a.type=e=es(e),a=sl(null,a,e,o,r));else{if(e!==void 0&&e!==null){if(n=e.$$typeof,n===xu){a.tag=11,a.type=e=uk(e),a=jc(null,a,e,o,r);break e}else if(n===Gm){a.tag=14,a=xc(null,a,e,o,r);break e}}throw a="",e!==null&&typeof e==="object"&&e.$$typeof===ir&&(a=" Did you wrap a component in React.lazy() more than once?"),r=le(e)||e,Error("Element type is invalid. Received a promise that resolves to: "+r+". Lazy element type must resolve to a class or function."+a)}return a;case 0:return sl(e,a,a.type,a.pendingProps,r);case 1:return o=a.type,n=is(o,a.pendingProps),Nc(e,a,o,n,r);case 3:e:{if(E(a,a.stateNode.containerInfo),e===null)throw Error("Should have a current fiber. This is a bug in React.");o=a.pendingProps;var s=a.memoizedState;n=s.element,fk(e,a),ku(a,o,null,r);var y=a.memoizedState;if(o=y.cache,nn(a,ra,o),o!==s.cache&&qk(a,[ra],r,!0),iu(),o=y.element,s.isDehydrated)if(s={element:o,isDehydrated:!1,cache:y.cache},a.updateQueue.baseState=s,a.memoizedState=s,a.flags&256){a=Gc(e,a,o,r);break e}else if(o!==n){n=or(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."),a),ou(n),a=Gc(e,a,o,r);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}Ze=mr(e.firstChild),Aa=a,ie=!0,Pn=null,vo=!1,dr=null,Rr=!0,r=Iq(a,null,o,r);for(a.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling}else{if(os(),o===n){a=Qo(e,a,r);break e}ha(e,a,o,r)}a=a.child}return a;case 26:return wm(e,a),e===null?(r=l1(a.type,null,a.pendingProps,null))?a.memoizedState=r:ie||(r=a.type,e=a.pendingProps,o=Pa(wn.current),o=Rm(o).createElement(r),o[Ra]=a,o[Na]=e,za(o,r,e),U(o),a.stateNode=o):a.memoizedState=l1(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return be(a),e===null&&ie&&(o=Pa(wn.current),n=C(),o=a.stateNode=i1(a.type,a.pendingProps,o,n,!1),vo||(n=Tw(o,a.type,a.pendingProps,n),n!==null&&(rs(a,0).serverProps=n)),Aa=a,Rr=!0,n=Ze,tn(a.type)?(S_=n,Ze=mr(o.firstChild)):Ze=n),ha(e,a,a.pendingProps.children,r),wm(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ie&&(s=C(),o=Ii(a.type,s.ancestorInfo),n=Ze,(y=!n)||(y=ig(n,a.type,a.pendingProps,Rr),y!==null?(a.stateNode=y,vo||(s=Tw(y,a.type,a.pendingProps,s),s!==null&&(rs(a,0).serverProps=s)),Aa=a,Ze=mr(y.firstChild),Rr=!1,s=!0):s=!1,y=!s),y&&(o&&C0(a,n),on(a))),be(a),n=a.type,s=a.pendingProps,y=e!==null?e.memoizedProps:null,o=s.children,Bl(n,s)?o=null:y!==null&&Bl(n,y)&&(a.flags|=32),a.memoizedState!==null&&(n=jk(e,a,_6,null,null,r),b0._currentValue=n),wm(e,a),ha(e,a,o,r),a.child;case 6:return e===null&&ie&&(r=a.pendingProps,e=C(),o=e.ancestorInfo.current,r=o!=null?Q0(r,o.tag,e.ancestorInfo.implicitRootScope):!0,e=Ze,(o=!e)||(o=kg(e,a.pendingProps,Rr),o!==null?(a.stateNode=o,Aa=a,Ze=null,o=!0):o=!1,o=!o),o&&(r&&C0(a,e),on(a))),null;case 13:return Bc(e,a,r);case 4:return E(a,a.stateNode.containerInfo),o=a.pendingProps,e===null?a.child=bs(a,null,o,r):ha(e,a,o,r),a.child;case 11:return jc(e,a,a.type,a.pendingProps,r);case 7:return ha(e,a,a.pendingProps,r),a.child;case 8:return ha(e,a,a.pendingProps.children,r),a.child;case 12:return a.flags|=4,a.flags|=2048,o=a.stateNode,o.effectDuration=-0,o.passiveEffectDuration=-0,ha(e,a,a.pendingProps.children,r),a.child;case 10:return o=a.type,n=a.pendingProps,s=n.value,"value"in n||hp||(hp=!0,console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")),nn(a,o,s),ha(e,a,n.children,r),a.child;case 9:return n=a.type._context,o=a.pendingProps.children,typeof o!=="function"&&console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."),ns(a),n=Ye(n),o=Hd(o,n,void 0),a.flags|=1,ha(e,a,o,r),a.child;case 14:return xc(e,a,a.type,a.pendingProps,r);case 15:return Ec(e,a,a.type,a.pendingProps,r);case 19:return Uc(e,a,r);case 31:return g6(e,a,r);case 22:return Qc(e,a,r,a.pendingProps);case 24:return ns(a),o=Ye(ra),e===null?(n=Sk(),n===null&&(n=Oe,s=pk(),n.pooledCache=s,ss(s),s!==null&&(n.pooledCacheLanes|=r),n=s),a.memoizedState={parent:o,cache:n},Pk(a),nn(a,ra,n)):((e.lanes&r)!==0&&(fk(e,a),ku(a,null,null,r),iu()),n=e.memoizedState,s=a.memoizedState,n.parent!==o?(n={parent:o,cache:o},a.memoizedState=n,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=n),nn(a,ra,o)):(o=s.cache,nn(a,ra,o),o!==n.cache&&qk(a,[ra],r,!0))),ha(e,a,a.pendingProps.children,r),a.child;case 29:throw a.pendingProps}throw Error("Unknown unit of work tag ("+a.tag+"). This error is likely caused by a bug in React. Please file an issue.")}function Oo(e){e.flags|=4}function tl(e,a,r,o,n){if(a=(e.mode&ZS)!==$)a=!1;if(a){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(vw())e.flags|=8192;else throw Ss=ii,Zd}else e.flags&=-16777217}function Zc(e,a){if(a.type!=="stylesheet"||(a.state.loading&Qr)!==Os)e.flags&=-16777217;else if(e.flags|=16777216,!w1(a))if(vw())e.flags|=8192;else throw Ss=ii,Zd}function pm(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Cs():536870912,e.lanes|=a,Rs|=a)}function cu(e,a){if(!ie)switch(e.tailMode){case"hidden":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function De(e){var a=e.alternate!==null&&e.alternate.child===e.child,r=0,o=0;if(a)if((e.mode&I)!==$){for(var{selfBaseDuration:n,child:s}=e;s!==null;)r|=s.lanes|s.childLanes,o|=s.subtreeFlags&65011712,o|=s.flags&65011712,n+=s.treeBaseDuration,s=s.sibling;e.treeBaseDuration=n}else for(n=e.child;n!==null;)r|=n.lanes|n.childLanes,o|=n.subtreeFlags&65011712,o|=n.flags&65011712,n.return=e,n=n.sibling;else if((e.mode&I)!==$){n=e.actualDuration,s=e.selfBaseDuration;for(var y=e.child;y!==null;)r|=y.lanes|y.childLanes,o|=y.subtreeFlags,o|=y.flags,n+=y.actualDuration,s+=y.treeBaseDuration,y=y.sibling;e.actualDuration=n,e.treeBaseDuration=s}else for(n=e.child;n!==null;)r|=n.lanes|n.childLanes,o|=n.subtreeFlags,o|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=o,e.childLanes=r,a}function b6(e,a,r){var o=a.pendingProps;switch(_k(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(a),null;case 1:return De(a),null;case 3:if(r=a.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),a.memoizedState.cache!==o&&(a.flags|=2048),xo(ra,a),X(a),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),e===null||e.child===null)Ls(a)?(ck(),Oo(a)):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,tk());return De(a),null;case 26:var{type:n,memoizedState:s}=a;return e===null?(Oo(a),s!==null?(De(a),Zc(a,s)):(De(a),tl(a,n,null,o,r))):s?s!==e.memoizedState?(Oo(a),De(a),Zc(a,s)):(De(a),a.flags&=-16777217):(e=e.memoizedProps,e!==o&&Oo(a),De(a),tl(a,n,e,o,r)),null;case 27:if(Pe(a),r=Pa(wn.current),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==o&&Oo(a);else{if(!o){if(a.stateNode===null)throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");return De(a),null}e=C(),Ls(a)?jt(a,e):(e=i1(n,o,r,e,!0),a.stateNode=e,Oo(a))}return De(a),null;case 5:if(Pe(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==o&&Oo(a);else{if(!o){if(a.stateNode===null)throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");return De(a),null}var y=C();if(Ls(a))jt(a,y);else{switch(s=Pa(wn.current),Ii(n,y.ancestorInfo),y=y.context,s=Rm(s),y){case Yy:s=s.createElementNS(_y,n);break;case Di:s=s.createElementNS(Xm,n);break;default:switch(n){case"svg":s=s.createElementNS(_y,n);break;case"math":s=s.createElementNS(Xm,n);break;case"script":s=s.createElement("div"),s.innerHTML="<script></script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof o.is==="string"?s.createElement("select",{is:o.is}):s.createElement("select"),o.multiple?s.multiple=!0:o.size&&(s.size=o.size);break;default:s=typeof o.is==="string"?s.createElement(n,{is:o.is}):s.createElement(n),n.indexOf("-")===-1&&(n!==n.toLowerCase()&&console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.",n),Object.prototype.toString.call(s)!=="[object HTMLUnknownElement]"||Gr.call(Fp,n)||(Fp[n]=!0,console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.",n)))}}s[Ra]=a,s[Na]=o;e:for(y=a.child;y!==null;){if(y.tag===5||y.tag===6)s.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===a)break e;for(;y.sibling===null;){if(y.return===null||y.return===a)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}a.stateNode=s;e:switch(za(s,n,o),n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Oo(a)}}return De(a),tl(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,r),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==o&&Oo(a);else{if(typeof o!=="string"&&a.stateNode===null)throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");if(e=Pa(wn.current),r=C(),Ls(a)){if(e=a.stateNode,r=a.memoizedProps,n=!vo,o=null,s=Aa,s!==null)switch(s.tag){case 3:n&&(n=u1(e,r,o),n!==null&&(rs(a,0).serverProps=n));break;case 27:case 5:o=s.memoizedProps,n&&(n=u1(e,r,o),n!==null&&(rs(a,0).serverProps=n))}e[Ra]=a,e=e.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||Jw(e.nodeValue,r)?!0:!1,e||on(a,!0)}else n=r.ancestorInfo.current,n!=null&&Q0(o,n.tag,r.ancestorInfo.implicitRootScope),e=Rm(e).createTextNode(o),e[Ra]=a,a.stateNode=e}return De(a),null;case 31:if(r=a.memoizedState,e===null||e.memoizedState!==null){if(o=Ls(a),r!==null){if(e===null){if(!o)throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");e[Ra]=a,De(a),(a.mode&I)!==$&&r!==null&&(e=a.child,e!==null&&(a.treeBaseDuration-=e.treeBaseDuration))}else ck(),os(),(a.flags&128)===0&&(r=a.memoizedState=null),a.flags|=4,De(a),(a.mode&I)!==$&&r!==null&&(e=a.child,e!==null&&(a.treeBaseDuration-=e.treeBaseDuration));e=!1}else r=tk(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e){if(a.flags&256)return yr(a),a;return yr(a),null}if((a.flags&128)!==0)throw Error("Client rendering an Activity suspended it again. This is a bug in React.")}return De(a),null;case 13:if(o=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=o,s=Ls(a),n!==null&&n.dehydrated!==null){if(e===null){if(!s)throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");if(s=a.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");s[Ra]=a,De(a),(a.mode&I)!==$&&n!==null&&(n=a.child,n!==null&&(a.treeBaseDuration-=n.treeBaseDuration))}else ck(),os(),(a.flags&128)===0&&(n=a.memoizedState=null),a.flags|=4,De(a),(a.mode&I)!==$&&n!==null&&(n=a.child,n!==null&&(a.treeBaseDuration-=n.treeBaseDuration));n=!1}else n=tk(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n){if(a.flags&256)return yr(a),a;return yr(a),null}}if(yr(a),(a.flags&128)!==0)return a.lanes=r,(a.mode&I)!==$&&yu(a),a;return r=o!==null,e=e!==null&&e.memoizedState!==null,r&&(o=a.child,n=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(n=o.alternate.memoizedState.cachePool.pool),s=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(s=o.memoizedState.cachePool.pool),s!==n&&(o.flags|=2048)),r!==e&&r&&(a.child.flags|=8192),pm(a,a.updateQueue),De(a),(a.mode&I)!==$&&r&&(e=a.child,e!==null&&(a.treeBaseDuration-=e.treeBaseDuration)),null;case 4:return X(a),e===null&&El(a.stateNode.containerInfo),De(a),null;case 10:return xo(a.type,a),De(a),null;case 19:if(pe(Ie,a),o=a.memoizedState,o===null)return De(a),null;if(n=(a.flags&128)!==0,s=o.rendering,s===null)if(n)cu(o,!1);else{if(Le!==Wo||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(s=am(e),s!==null){a.flags|=128,cu(o,!1),e=s.updateQueue,a.updateQueue=e,pm(a,e),a.subtreeFlags=0,e=r;for(r=a.child;r!==null;)Pt(r,e),r=r.sibling;return me(Ie,Ie.current&Ey|n0,a),ie&&jo(a,o.treeForkCount),a.child}e=e.sibling}o.tail!==null&&qa()>bi&&(a.flags|=128,n=!0,cu(o,!1),a.lanes=4194304)}else{if(!n)if(e=am(s),e!==null){if(a.flags|=128,n=!0,e=e.updateQueue,a.updateQueue=e,pm(a,e),cu(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!ie)return De(a),null}else 2*qa()-o.renderingStartTime>bi&&r!==536870912&&(a.flags|=128,n=!0,cu(o,!1),a.lanes=4194304);o.isBackwards?(s.sibling=a.child,a.child=s):(e=o.last,e!==null?e.sibling=s:a.child=s,o.last=s)}if(o.tail!==null)return e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=qa(),e.sibling=null,r=Ie.current,r=n?r&Ey|n0:r&Ey,me(Ie,r,a),ie&&jo(a,o.treeForkCount),e;return De(a),null;case 22:case 23:return yr(a),zk(a),o=a.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(a.flags|=8192):o&&(a.flags|=8192),o?(r&536870912)!==0&&(a.flags&128)===0&&(De(a),a.subtreeFlags&6&&(a.flags|=8192)):De(a),r=a.updateQueue,r!==null&&pm(a,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==r&&(a.flags|=2048),e!==null&&pe(vs,a),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),a.memoizedState.cache!==r&&(a.flags|=2048),xo(ra,a),De(a),null;case 25:return null;case 30:return null}throw Error("Unknown unit of work tag ("+a.tag+"). This error is likely caused by a bug in React. Please file an issue.")}function P6(e,a){switch(_k(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,(a.mode&I)!==$&&yu(a),a):null;case 3:return xo(ra,a),X(a),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Pe(a),null;case 31:if(a.memoizedState!==null){if(yr(a),a.alternate===null)throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");os()}return e=a.flags,e&65536?(a.flags=e&-65537|128,(a.mode&I)!==$&&yu(a),a):null;case 13:if(yr(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");os()}return e=a.flags,e&65536?(a.flags=e&-65537|128,(a.mode&I)!==$&&yu(a),a):null;case 19:return pe(Ie,a),null;case 4:return X(a),null;case 10:return xo(a.type,a),null;case 22:case 23:return yr(a),zk(a),e!==null&&pe(vs,a),e=a.flags,e&65536?(a.flags=e&-65537|128,(a.mode&I)!==$&&yu(a),a):null;case 24:return xo(ra,a),null;case 25:return null;default:return null}}function Cc(e,a){switch(_k(a),a.tag){case 3:xo(ra,a),X(a);break;case 26:case 27:case 5:Pe(a);break;case 4:X(a);break;case 31:a.memoizedState!==null&&yr(a);break;case 13:yr(a);break;case 19:pe(Ie,a);break;case 10:xo(a.type,a);break;case 22:case 23:yr(a),zk(a),e!==null&&pe(vs,a);break;case 24:xo(ra,a)}}function so(e){return(e.mode&I)!==$}function Yc(e,a){so(e)?(no(),wu(a,e),oo()):wu(a,e)}function cl(e,a,r){so(e)?(no(),Is(r,e,a),oo()):Is(r,e,a)}function wu(e,a){try{var r=a.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var n=o.next;r=n;do{if((r.tag&e)===e&&(o=void 0,(e&Ua)!==li&&(Uy=!0),o=D(a,JS,r),(e&Ua)!==li&&(Uy=!1),o!==void 0&&typeof o!=="function")){var s=void 0;s=(r.tag&tr)!==0?"useLayoutEffect":(r.tag&Ua)!==0?"useInsertionEffect":"useEffect";var y=void 0;y=o===null?" You returned null. If your effect does not require clean up, return undefined (or nothing).":typeof o.then==="function"?`

It looks like you wrote `+s+`(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

`+s+`(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching`:" You returned: "+o,D(a,function(u,m){console.error("%s must not return anything besides a function, which is used for clean-up.%s",u,m)},s,y)}r=r.next}while(r!==n)}}catch(u){ge(a,a.return,u)}}function Is(e,a,r){try{var o=a.updateQueue,n=o!==null?o.lastEffect:null;if(n!==null){var s=n.next;o=s;do{if((o.tag&e)===e){var y=o.inst,u=y.destroy;u!==void 0&&(y.destroy=void 0,(e&Ua)!==li&&(Uy=!0),n=a,D(n,LS,n,r,u),(e&Ua)!==li&&(Uy=!1))}o=o.next}while(o!==s)}}catch(m){ge(a,a.return,m)}}function Xc(e,a){so(e)?(no(),wu(a,e),oo()):wu(a,e)}function wl(e,a,r){so(e)?(no(),Is(r,e,a),oo()):Is(r,e,a)}function $c(e){var a=e.updateQueue;if(a!==null){var r=e.stateNode;e.type.defaultProps||"ref"in e.memoizedProps||Dy||(r.props!==e.memoizedProps&&console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",Q(e)||"instance"),r.state!==e.memoizedState&&console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",Q(e)||"instance"));try{D(e,Lt,a,r)}catch(o){ge(e,e.return,o)}}}function f6(e,a,r){return e.getSnapshotBeforeUpdate(a,r)}function h6(e,a){var{memoizedProps:r,memoizedState:o}=a;a=e.stateNode,e.type.defaultProps||"ref"in e.memoizedProps||Dy||(a.props!==e.memoizedProps&&console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",Q(e)||"instance"),a.state!==e.memoizedState&&console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",Q(e)||"instance"));try{var n=is(e.type,r),s=D(e,f6,a,n,o);r=zp,s!==void 0||r.has(e.type)||(r.add(e.type),D(e,function(){console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.",Q(e))})),a.__reactInternalSnapshotBeforeUpdate=s}catch(y){ge(e,e.return,y)}}function Jc(e,a,r){r.props=is(e.type,e.memoizedProps),r.state=e.memoizedState,so(e)?(no(),D(e,$q,e,a,r),oo()):D(e,$q,e,a,r)}function z6(e){var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}if(typeof a==="function")if(so(e))try{no(),e.refCleanup=a(r)}finally{oo()}else e.refCleanup=a(r);else typeof a==="string"?console.error("String refs are no longer supported."):a.hasOwnProperty("current")||console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().",Q(e)),a.current=r}}function qu(e,a){try{D(e,z6,e)}catch(r){ge(e,a,r)}}function yo(e,a){var{ref:r,refCleanup:o}=e;if(r!==null)if(typeof o==="function")try{if(so(e))try{no(),D(e,o)}finally{oo(e)}else D(e,o)}catch(n){ge(e,a,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r==="function")try{if(so(e))try{no(),D(e,r,null)}finally{oo(e)}else D(e,r,null)}catch(n){ge(e,a,n)}else r.current=null}function Lc(e,a,r,o){var n=e.memoizedProps,s=n.id,y=n.onCommit;n=n.onRender,a=a===null?"mount":"update",si&&(a="nested-update"),typeof n==="function"&&n(s,a,e.actualDuration,e.treeBaseDuration,e.actualStartTime,r),typeof y==="function"&&y(s,a,o,r)}function R6(e,a,r,o){var n=e.memoizedProps;e=n.id,n=n.onPostCommit,a=a===null?"mount":"update",si&&(a="nested-update"),typeof n==="function"&&n(e,a,o,r)}function Wc(e){var{type:a,memoizedProps:r,stateNode:o}=e;try{D(e,T6,o,a,r,e)}catch(n){ge(e,e.return,n)}}function ql(e,a,r){try{D(e,I6,e.stateNode,e.type,r,a,e)}catch(o){ge(e,e.return,o)}}function Fc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&tn(e.type)||e.tag===4}function pl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fc(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&tn(e.type))continue e;if(e.flags&2)continue e;if(e.child===null||e.tag===4)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vl(e,a,r){var o=e.tag;if(o===5||o===6)e=e.stateNode,a?(r1(r),(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,a)):(r1(r),a=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,a.appendChild(e),r=r._reactRootContainer,r!==null&&r!==void 0||a.onclick!==null||(a.onclick=Ro));else if(o!==4&&(o===27&&tn(e.type)&&(r=e.stateNode,a=null),e=e.child,e!==null))for(vl(e,a,r),e=e.sibling;e!==null;)vl(e,a,r),e=e.sibling}function vm(e,a,r){var o=e.tag;if(o===5||o===6)e=e.stateNode,a?r.insertBefore(e,a):r.appendChild(e);else if(o!==4&&(o===27&&tn(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(vm(e,a,r),e=e.sibling;e!==null;)vm(e,a,r),e=e.sibling}function A6(e){for(var a,r=e.return;r!==null;){if(Fc(r)){a=r;break}r=r.return}if(a==null)throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");switch(a.tag){case 27:a=a.stateNode,r=pl(e),vm(e,r,a);break;case 5:r=a.stateNode,a.flags&32&&(a1(r),a.flags&=-33),a=pl(e),vm(e,a,r);break;case 3:case 4:a=a.stateNode.containerInfo,r=pl(e),vl(e,r,a);break;default:throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.")}}function Kc(e){var{stateNode:a,memoizedProps:r}=e;try{D(e,cg,e.type,r,a,e)}catch(o){ge(e,e.return,o)}}function Tc(e,a){return a.tag===31?(a=a.memoizedState,e.memoizedState!==null&&a===null):a.tag===13?(e=e.memoizedState,a=a.memoizedState,e!==null&&e.dehydrated!==null&&(a===null||a.dehydrated===null)):a.tag===3?e.memoizedState.isDehydrated&&(a.flags&256)===0:!1}function j6(e,a){if(e=e.containerInfo,p_=Hi,e=_t(e),rk(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var o=r.getSelection&&r.getSelection();if(o&&o.rangeCount!==0){r=o.anchorNode;var{anchorOffset:n,focusNode:s}=o;o=o.focusOffset;try{r.nodeType,s.nodeType}catch(A){r=null;break e}var y=0,u=-1,m=-1,i=0,c=0,w=e,d=null;a:for(;;){for(var p;;){if(w!==r||n!==0&&w.nodeType!==3||(u=y+n),w!==s||o!==0&&w.nodeType!==3||(m=y+o),w.nodeType===3&&(y+=w.nodeValue.length),(p=w.firstChild)===null)break;d=w,w=p}for(;;){if(w===e)break a;if(d===r&&++i===n&&(u=y),d===s&&++c===o&&(m=y),(p=w.nextSibling)!==null)break;w=d,d=w.parentNode}w=p}r=u===-1||m===-1?null:{start:u,end:m}}else r=null}r=r||{start:0,end:0}}else r=null;v_={focusedElem:e,selectionRange:r},Hi=!1;for(va=a;va!==null;)if(a=va,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,va=e;else for(;va!==null;){switch(e=a=va,r=e.alternate,n=e.flags,e.tag){case 0:if((n&4)!==0&&(e=e.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)n=e[r],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:(n&1024)!==0&&r!==null&&h6(e,r);break;case 3:if((n&1024)!==0){if(e=e.stateNode.containerInfo,r=e.nodeType,r===9)Hl(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Hl(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.")}if(e=a.sibling,e!==null){e.return=a.return,va=e;break}va=a.return}}function Vc(e,a,r){var o=nr(),n=Ir(),s=ao(),y=ro(),u=r.flags;switch(r.tag){case 0:case 11:case 15:uo(e,r),u&4&&Yc(r,tr|xr);break;case 1:if(uo(e,r),u&4)if(e=r.stateNode,a===null)r.type.defaultProps||"ref"in r.memoizedProps||Dy||(e.props!==r.memoizedProps&&console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",Q(r)||"instance"),e.state!==r.memoizedState&&console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",Q(r)||"instance")),so(r)?(no(),D(r,Ud,r,e),oo()):D(r,Ud,r,e);else{var m=is(r.type,a.memoizedProps);a=a.memoizedState,r.type.defaultProps||"ref"in r.memoizedProps||Dy||(e.props!==r.memoizedProps&&console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",Q(r)||"instance"),e.state!==r.memoizedState&&console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",Q(r)||"instance")),so(r)?(no(),D(r,Cq,r,e,m,a,e.__reactInternalSnapshotBeforeUpdate),oo()):D(r,Cq,r,e,m,a,e.__reactInternalSnapshotBeforeUpdate)}u&64&&$c(r),u&512&&qu(r,r.return);break;case 3:if(a=Eo(),uo(e,r),u&64&&(u=r.updateQueue,u!==null)){if(m=null,r.child!==null)switch(r.child.tag){case 27:case 5:m=r.child.stateNode;break;case 1:m=r.child.stateNode}try{D(r,Lt,u,m)}catch(c){ge(r,r.return,c)}}e.effectDuration+=J0(a);break;case 27:a===null&&u&4&&Kc(r);case 26:case 5:if(uo(e,r),a===null){if(u&4)Wc(r);else if(u&64){e=r.type,a=r.memoizedProps,m=r.stateNode;try{D(r,V6,m,e,a,r)}catch(c){ge(r,r.return,c)}}}u&512&&qu(r,r.return);break;case 12:if(u&4){u=Eo(),uo(e,r),e=r.stateNode,e.effectDuration+=su(u);try{D(r,Lc,r,a,fn,e.effectDuration)}catch(c){ge(r,r.return,c)}}else uo(e,r);break;case 31:uo(e,r),u&4&&aw(e,r);break;case 13:uo(e,r),u&4&&rw(e,r),u&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(u=B6.bind(null,r),lg(e,u))));break;case 22:if(u=r.memoizedState!==null||Lo,!u){a=a!==null&&a.memoizedState!==null||ya,m=Lo;var i=ya;Lo=u,(ya=a)&&!i?(mo(e,r,(r.subtreeFlags&8772)!==0),(r.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&N0(r,Z,Y)):uo(e,r),Lo=m,ya=i}break;case 30:break;default:uo(e,r)}(r.mode&I)!==$&&0<=Z&&0<=Y&&((Ke||0.05<Je)&&Tr(r,Z,Y,Je,Xe),r.alternate===null&&r.return!==null&&r.return.alternate!==null&&0.05<Y-Z&&(Tc(r.return.alternate,r.return)||Kr(r,Z,Y,"Mount"))),sr(o),eo(n),Xe=s,Ke=y}function Ic(e){var a=e.alternate;a!==null&&(e.alternate=null,Ic(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&j(a)),e.stateNode=null,e._debugOwner=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Mo(e,a,r){for(r=r.child;r!==null;)ew(e,a,r),r=r.sibling}function ew(e,a,r){if(Qa&&typeof Qa.onCommitFiberUnmount==="function")try{Qa.onCommitFiberUnmount(ly,r)}catch(i){co||(co=!0,console.error("React instrumentation encountered an error: %o",i))}var o=nr(),n=Ir(),s=ao(),y=ro();switch(r.tag){case 26:ya||yo(r,a),Mo(e,a,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(e=r.stateNode,e.parentNode.removeChild(e));break;case 27:ya||yo(r,a);var u=ua,m=La;tn(r.type)&&(ua=r.stateNode,La=!1),Mo(e,a,r),D(r,zu,r.stateNode),ua=u,La=m;break;case 5:ya||yo(r,a);case 6:if(u=ua,m=La,ua=null,Mo(e,a,r),ua=u,La=m,ua!==null)if(La)try{D(r,rg,ua,r.stateNode)}catch(i){ge(r,a,i)}else try{D(r,ag,ua,r.stateNode)}catch(i){ge(r,a,i)}break;case 18:ua!==null&&(La?(e=ua,o1(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),uy(e)):o1(ua,r.stateNode));break;case 4:u=ua,m=La,ua=r.stateNode.containerInfo,La=!0,Mo(e,a,r),ua=u,La=m;break;case 0:case 11:case 14:case 15:Is(Ua,r,a),ya||cl(r,a,tr),Mo(e,a,r);break;case 1:ya||(yo(r,a),u=r.stateNode,typeof u.componentWillUnmount==="function"&&Jc(r,a,u)),Mo(e,a,r);break;case 21:Mo(e,a,r);break;case 22:ya=(u=ya)||r.memoizedState!==null,Mo(e,a,r),ya=u;break;default:Mo(e,a,r)}(r.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(r,Z,Y,Je,Xe),sr(o),eo(n),Xe=s,Ke=y}function aw(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{D(a,_g,e)}catch(r){ge(a,a.return,r)}}}function rw(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{D(a,tg,e)}catch(r){ge(a,a.return,r)}}function x6(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Rp),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Rp),a;default:throw Error("Unexpected Suspense handler tag ("+e.tag+"). This is a bug in React.")}}function gm(e,a){var r=x6(e);a.forEach(function(o){if(!r.has(o)){if(r.add(o),wo)if(Ny!==null&&Gy!==null)Su(Gy,Ny);else throw Error("Expected finished root and lanes to be set. This is a bug in React.");var n=H6.bind(null,e,o);o.then(n,n)}})}function $a(e,a){var r=a.deletions;if(r!==null)for(var o=0;o<r.length;o++){var n=e,s=a,y=r[o],u=nr(),m=s;e:for(;m!==null;){switch(m.tag){case 27:if(tn(m.type)){ua=m.stateNode,La=!1;break e}break;case 5:ua=m.stateNode,La=!1;break e;case 3:case 4:ua=m.stateNode.containerInfo,La=!0;break e}m=m.return}if(ua===null)throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");ew(n,s,y),ua=null,La=!1,(y.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&Kr(y,Z,Y,"Unmount"),sr(u),n=y,s=n.alternate,s!==null&&(s.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)ow(a,e),a=a.sibling}function ow(e,a){var r=nr(),o=Ir(),n=ao(),s=ro(),y=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:$a(a,e),Ja(e),u&4&&(Is(Ua|xr,e,e.return),wu(Ua|xr,e),cl(e,e.return,tr|xr));break;case 1:if($a(a,e),Ja(e),u&512&&(ya||y===null||yo(y,y.return)),u&64&&Lo&&(u=e.updateQueue,u!==null&&(y=u.callbacks,y!==null))){var m=u.shared.hiddenCallbacks;u.shared.hiddenCallbacks=m===null?y:m.concat(y)}break;case 26:if(m=Cr,$a(a,e),Ja(e),u&512&&(ya||y===null||yo(y,y.return)),u&4){var i=y!==null?y.memoizedState:null;if(u=e.memoizedState,y===null)if(u===null)if(e.stateNode===null){e:{u=e.type,y=e.memoizedProps,m=m.ownerDocument||m;a:switch(u){case"title":if(i=m.getElementsByTagName("title")[0],!i||i[Ou]||i[Ra]||i.namespaceURI===_y||i.hasAttribute("itemprop"))i=m.createElement(u),m.head.insertBefore(i,m.querySelector("head > title"));za(i,u,y),i[Ra]=e,U(i),u=i;break e;case"link":var c=t1("link","href",m).get(u+(y.href||""));if(c){for(var w=0;w<c.length;w++)if(i=c[w],i.getAttribute("href")===(y.href==null||y.href===""?null:y.href)&&i.getAttribute("rel")===(y.rel==null?null:y.rel)&&i.getAttribute("title")===(y.title==null?null:y.title)&&i.getAttribute("crossorigin")===(y.crossOrigin==null?null:y.crossOrigin)){c.splice(w,1);break a}}i=m.createElement(u),za(i,u,y),m.head.appendChild(i);break;case"meta":if(c=t1("meta","content",m).get(u+(y.content||""))){for(w=0;w<c.length;w++)if(i=c[w],je(y.content,"content"),i.getAttribute("content")===(y.content==null?null:""+y.content)&&i.getAttribute("name")===(y.name==null?null:y.name)&&i.getAttribute("property")===(y.property==null?null:y.property)&&i.getAttribute("http-equiv")===(y.httpEquiv==null?null:y.httpEquiv)&&i.getAttribute("charset")===(y.charSet==null?null:y.charSet)){c.splice(w,1);break a}}i=m.createElement(u),za(i,u,y),m.head.appendChild(i);break;default:throw Error('getNodesForType encountered a type it did not expect: "'+u+'". This is a bug in React.')}i[Ra]=e,U(i),u=i}e.stateNode=u}else c1(m,e.type,e.stateNode);else e.stateNode=_1(m,u,e.memoizedProps);else i!==u?(i===null?y.stateNode!==null&&(y=y.stateNode,y.parentNode.removeChild(y)):i.count--,u===null?c1(m,e.type,e.stateNode):_1(m,u,e.memoizedProps)):u===null&&e.stateNode!==null&&ql(e,e.memoizedProps,y.memoizedProps)}break;case 27:$a(a,e),Ja(e),u&512&&(ya||y===null||yo(y,y.return)),y!==null&&u&4&&ql(e,e.memoizedProps,y.memoizedProps);break;case 5:if($a(a,e),Ja(e),u&512&&(ya||y===null||yo(y,y.return)),e.flags&32){m=e.stateNode;try{D(e,a1,m)}catch(O){ge(e,e.return,O)}}u&4&&e.stateNode!=null&&(m=e.memoizedProps,ql(e,m,y!==null?y.memoizedProps:m)),u&1024&&(Id=!0,e.type!=="form"&&console.error("Unexpected host component type. Expected a form. This is a bug in React."));break;case 6:if($a(a,e),Ja(e),u&4){if(e.stateNode===null)throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");u=e.memoizedProps,y=y!==null?y.memoizedProps:u,m=e.stateNode;try{D(e,eg,m,y,u)}catch(O){ge(e,e.return,O)}}break;case 3:if(m=Eo(),Ni=null,i=Cr,Cr=Am(a.containerInfo),$a(a,e),Cr=i,Ja(e),u&4&&y!==null&&y.memoizedState.isDehydrated)try{D(e,dg,a.containerInfo)}catch(O){ge(e,e.return,O)}Id&&(Id=!1,nw(e)),a.effectDuration+=J0(m);break;case 4:u=Cr,Cr=Am(e.stateNode.containerInfo),$a(a,e),Ja(e),Cr=u;break;case 12:u=Eo(),$a(a,e),Ja(e),e.stateNode.effectDuration+=su(u);break;case 31:$a(a,e),Ja(e),u&4&&(u=e.updateQueue,u!==null&&(e.updateQueue=null,gm(e,u)));break;case 13:$a(a,e),Ja(e),e.child.flags&8192&&e.memoizedState!==null!==(y!==null&&y.memoizedState!==null)&&(Si=qa()),u&4&&(u=e.updateQueue,u!==null&&(e.updateQueue=null,gm(e,u)));break;case 22:m=e.memoizedState!==null;var d=y!==null&&y.memoizedState!==null,p=Lo,A=ya;if(Lo=p||m,ya=A||d,$a(a,e),ya=A,Lo=p,d&&!m&&!p&&!A&&(e.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&N0(e,Z,Y),Ja(e),u&8192)e:for(a=e.stateNode,a._visibility=m?a._visibility&~Cu:a._visibility|Cu,!m||y===null||d||Lo||ya||(ks(e),(e.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&Kr(e,Z,Y,"Disconnect")),y=null,a=e;;){if(a.tag===5||a.tag===26){if(y===null){d=y=a;try{i=d.stateNode,m?D(d,ng,i):D(d,ug,d.stateNode,d.memoizedProps)}catch(O){ge(d,d.return,O)}}}else if(a.tag===6){if(y===null){d=a;try{c=d.stateNode,m?D(d,sg,c):D(d,mg,c,d.memoizedProps)}catch(O){ge(d,d.return,O)}}}else if(a.tag===18){if(y===null){d=a;try{w=d.stateNode,m?D(d,og,w):D(d,yg,d.stateNode)}catch(O){ge(d,d.return,O)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;y===a&&(y=null),a=a.return}y===a&&(y=null),a.sibling.return=a.return,a=a.sibling}u&4&&(u=e.updateQueue,u!==null&&(y=u.retryQueue,y!==null&&(u.retryQueue=null,gm(e,y))));break;case 19:$a(a,e),Ja(e),u&4&&(u=e.updateQueue,u!==null&&(e.updateQueue=null,gm(e,u)));break;case 30:break;case 21:break;default:$a(a,e),Ja(e)}(e.mode&I)!==$&&0<=Z&&0<=Y&&((Ke||0.05<Je)&&Tr(e,Z,Y,Je,Xe),e.alternate===null&&e.return!==null&&e.return.alternate!==null&&0.05<Y-Z&&(Tc(e.return.alternate,e.return)||Kr(e,Z,Y,"Mount"))),sr(r),eo(o),Xe=n,Ke=s}function Ja(e){var a=e.flags;if(a&2){try{D(e,A6,e)}catch(r){ge(e,e.return,r)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function nw(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;nw(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function uo(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Vc(e,a.alternate,a),a=a.sibling}function sw(e){var a=nr(),r=Ir(),o=ao(),n=ro();switch(e.tag){case 0:case 11:case 14:case 15:cl(e,e.return,tr),ks(e);break;case 1:yo(e,e.return);var s=e.stateNode;typeof s.componentWillUnmount==="function"&&Jc(e,e.return,s),ks(e);break;case 27:D(e,zu,e.stateNode);case 26:case 5:yo(e,e.return),ks(e);break;case 22:e.memoizedState===null&&ks(e);break;case 30:ks(e);break;default:ks(e)}(e.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(e,Z,Y,Je,Xe),sr(a),eo(r),Xe=o,Ke=n}function ks(e){for(e=e.child;e!==null;)sw(e),e=e.sibling}function yw(e,a,r,o){var n=nr(),s=Ir(),y=ao(),u=ro(),m=r.flags;switch(r.tag){case 0:case 11:case 15:mo(e,r,o),Yc(r,tr);break;case 1:if(mo(e,r,o),a=r.stateNode,typeof a.componentDidMount==="function"&&D(r,Ud,r,a),a=r.updateQueue,a!==null){e=r.stateNode;try{D(r,d6,a,e)}catch(i){ge(r,r.return,i)}}o&&m&64&&$c(r),qu(r,r.return);break;case 27:Kc(r);case 26:case 5:mo(e,r,o),o&&a===null&&m&4&&Wc(r),qu(r,r.return);break;case 12:if(o&&m&4){m=Eo(),mo(e,r,o),o=r.stateNode,o.effectDuration+=su(m);try{D(r,Lc,r,a,fn,o.effectDuration)}catch(i){ge(r,r.return,i)}}else mo(e,r,o);break;case 31:mo(e,r,o),o&&m&4&&aw(e,r);break;case 13:mo(e,r,o),o&&m&4&&rw(e,r);break;case 22:r.memoizedState===null&&mo(e,r,o),qu(r,r.return);break;case 30:break;default:mo(e,r,o)}(r.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(r,Z,Y,Je,Xe),sr(n),eo(s),Xe=y,Ke=u}function mo(e,a,r){r=r&&(a.subtreeFlags&8772)!==0;for(a=a.child;a!==null;)yw(e,a.alternate,a,r),a=a.sibling}function gl(e,a){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==r&&(e!=null&&ss(e),r!=null&&nu(r))}function Sl(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(ss(a),e!=null&&nu(e))}function Nr(e,a,r,o,n){if(a.subtreeFlags&10256||a.actualDuration!==0&&(a.alternate===null||a.alternate.child!==a.child))for(a=a.child;a!==null;){var s=a.sibling;uw(e,a,r,o,s!==null?s.actualStartTime:n),a=s}}function uw(e,a,r,o,n){var s=nr(),y=Ir(),u=ao(),m=ro(),i=gn,c=a.flags;switch(a.tag){case 0:case 11:case 15:(a.mode&I)!==$&&0<a.actualStartTime&&(a.flags&1)!==0&&G0(a,a.actualStartTime,n,la,r),Nr(e,a,r,o,n),c&2048&&Xc(a,Za|xr);break;case 1:(a.mode&I)!==$&&0<a.actualStartTime&&((a.flags&128)!==0?nk(a,a.actualStartTime,n,[]):(a.flags&1)!==0&&G0(a,a.actualStartTime,n,la,r)),Nr(e,a,r,o,n);break;case 3:var w=Eo(),d=la;la=a.alternate!==null&&a.alternate.memoizedState.isDehydrated&&(a.flags&256)===0,Nr(e,a,r,o,n),la=d,c&2048&&(r=null,a.alternate!==null&&(r=a.alternate.memoizedState.cache),o=a.memoizedState.cache,o!==r&&(ss(o),r!=null&&nu(r))),e.passiveEffectDuration+=J0(w);break;case 12:if(c&2048){c=Eo(),Nr(e,a,r,o,n),e=a.stateNode,e.passiveEffectDuration+=su(c);try{D(a,R6,a,a.alternate,fn,e.passiveEffectDuration)}catch(p){ge(a,a.return,p)}}else Nr(e,a,r,o,n);break;case 31:c=la,w=a.alternate!==null?a.alternate.memoizedState:null,d=a.memoizedState,w!==null&&d===null?(d=a.deletions,d!==null&&0<d.length&&d[0].tag===18?(la=!1,w=w.hydrationErrors,w!==null&&nk(a,a.actualStartTime,n,w)):la=!0):la=!1,Nr(e,a,r,o,n),la=c;break;case 13:c=la,w=a.alternate!==null?a.alternate.memoizedState:null,d=a.memoizedState,w===null||w.dehydrated===null||d!==null&&d.dehydrated!==null?la=!1:(d=a.deletions,d!==null&&0<d.length&&d[0].tag===18?(la=!1,w=w.hydrationErrors,w!==null&&nk(a,a.actualStartTime,n,w)):la=!0),Nr(e,a,r,o,n),la=c;break;case 23:break;case 22:d=a.stateNode,w=a.alternate,a.memoizedState!==null?d._visibility&Go?Nr(e,a,r,o,n):pu(e,a,r,o,n):d._visibility&Go?Nr(e,a,r,o,n):(d._visibility|=Go,ey(e,a,r,o,(a.subtreeFlags&10256)!==0||a.actualDuration!==0&&(a.alternate===null||a.alternate.child!==a.child),n),(a.mode&I)===$||la||(e=a.actualStartTime,0<=e&&0.05<n-e&&N0(a,e,n),0<=Z&&0<=Y&&0.05<Y-Z&&N0(a,Z,Y))),c&2048&&gl(w,a);break;case 24:Nr(e,a,r,o,n),c&2048&&Sl(a.alternate,a);break;default:Nr(e,a,r,o,n)}if((a.mode&I)!==$){if(e=!la&&a.alternate===null&&a.return!==null&&a.return.alternate!==null)r=a.actualStartTime,0<=r&&0.05<n-r&&Kr(a,r,n,"Mount");0<=Z&&0<=Y&&((Ke||0.05<Je)&&Tr(a,Z,Y,Je,Xe),e&&0.05<Y-Z&&Kr(a,Z,Y,"Mount"))}sr(s),eo(y),Xe=u,Ke=m,gn=i}function ey(e,a,r,o,n,s){n=n&&((a.subtreeFlags&10256)!==0||a.actualDuration!==0&&(a.alternate===null||a.alternate.child!==a.child));for(a=a.child;a!==null;){var y=a.sibling;mw(e,a,r,o,n,y!==null?y.actualStartTime:s),a=y}}function mw(e,a,r,o,n,s){var y=nr(),u=Ir(),m=ao(),i=ro(),c=gn;n&&(a.mode&I)!==$&&0<a.actualStartTime&&(a.flags&1)!==0&&G0(a,a.actualStartTime,s,la,r);var w=a.flags;switch(a.tag){case 0:case 11:case 15:ey(e,a,r,o,n,s),Xc(a,Za);break;case 23:break;case 22:var d=a.stateNode;a.memoizedState!==null?d._visibility&Go?ey(e,a,r,o,n,s):pu(e,a,r,o,s):(d._visibility|=Go,ey(e,a,r,o,n,s)),n&&w&2048&&gl(a.alternate,a);break;case 24:ey(e,a,r,o,n,s),n&&w&2048&&Sl(a.alternate,a);break;default:ey(e,a,r,o,n,s)}(a.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(a,Z,Y,Je,Xe),sr(y),eo(u),Xe=m,Ke=i,gn=c}function pu(e,a,r,o,n){if(a.subtreeFlags&10256||a.actualDuration!==0&&(a.alternate===null||a.alternate.child!==a.child))for(var s=a.child;s!==null;){a=s.sibling;var y=e,u=r,m=o,i=a!==null?a.actualStartTime:n,c=gn;(s.mode&I)!==$&&0<s.actualStartTime&&(s.flags&1)!==0&&G0(s,s.actualStartTime,i,la,u);var w=s.flags;switch(s.tag){case 22:pu(y,s,u,m,i),w&2048&&gl(s.alternate,s);break;case 24:pu(y,s,u,m,i),w&2048&&Sl(s.alternate,s);break;default:pu(y,s,u,m,i)}gn=c,s=a}}function ay(e,a,r){if(e.subtreeFlags&m0)for(e=e.child;e!==null;)iw(e,a,r),e=e.sibling}function iw(e,a,r){switch(e.tag){case 26:ay(e,a,r),e.flags&m0&&e.memoizedState!==null&&pg(r,Cr,e.memoizedState,e.memoizedProps);break;case 5:ay(e,a,r);break;case 3:case 4:var o=Cr;Cr=Am(e.stateNode.containerInfo),ay(e,a,r),Cr=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=m0,m0=16777216,ay(e,a,r),m0=o):ay(e,a,r));break;default:ay(e,a,r)}}function kw(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function vu(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var r=0;r<a.length;r++){var o=a[r],n=nr();va=o,_w(o,e),(o.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&Kr(o,Z,Y,"Unmount"),sr(n)}kw(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lw(e),e=e.sibling}function lw(e){var a=nr(),r=Ir(),o=ao(),n=ro();switch(e.tag){case 0:case 11:case 15:vu(e),e.flags&2048&&wl(e,e.return,Za|xr);break;case 3:var s=Eo();vu(e),e.stateNode.passiveEffectDuration+=J0(s);break;case 12:s=Eo(),vu(e),e.stateNode.passiveEffectDuration+=su(s);break;case 22:s=e.stateNode,e.memoizedState!==null&&s._visibility&Go&&(e.return===null||e.return.tag!==13)?(s._visibility&=~Go,Sm(e),(e.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&Kr(e,Z,Y,"Disconnect")):vu(e);break;default:vu(e)}(e.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(e,Z,Y,Je,Xe),sr(a),eo(r),Ke=n,Xe=o}function Sm(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var r=0;r<a.length;r++){var o=a[r],n=nr();va=o,_w(o,e),(o.mode&I)!==$&&0<=Z&&0<=Y&&0.05<Y-Z&&Kr(o,Z,Y,"Unmount"),sr(n)}kw(e)}for(e=e.child;e!==null;)dw(e),e=e.sibling}function dw(e){var a=nr(),r=Ir(),o=ao(),n=ro();switch(e.tag){case 0:case 11:case 15:wl(e,e.return,Za),Sm(e);break;case 22:var s=e.stateNode;s._visibility&Go&&(s._visibility&=~Go,Sm(e));break;default:Sm(e)}(e.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(e,Z,Y,Je,Xe),sr(a),eo(r),Ke=n,Xe=o}function _w(e,a){for(;va!==null;){var r=va,o=r,n=a,s=nr(),y=Ir(),u=ao(),m=ro();switch(o.tag){case 0:case 11:case 15:wl(o,n,Za);break;case 23:case 22:o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(n=o.memoizedState.cachePool.pool,n!=null&&ss(n));break;case 24:nu(o.memoizedState.cache)}if((o.mode&I)!==$&&0<=Z&&0<=Y&&(Ke||0.05<Je)&&Tr(o,Z,Y,Je,Xe),sr(s),eo(y),Ke=m,Xe=u,o=r.child,o!==null)o.return=r,va=o;else e:for(r=e;va!==null;){if(o=va,s=o.sibling,y=o.return,Ic(o),o===r){va=null;break e}if(s!==null){s.return=y,va=s;break e}va=y}}}function E6(){VS.forEach(function(e){return e()})}function tw(){var e=typeof IS_REACT_ACT_ENVIRONMENT<"u"?IS_REACT_ACT_ENVIRONMENT:void 0;return e||S.actQueue===null||console.error("The current testing environment is not configured to support act(...)"),e}function ur(e){if((ce&da)!==ga&&ae!==0)return ae&-ae;var a=S.T;return a!==null?(a._updatedFibers||(a._updatedFibers=new Set),a._updatedFibers.add(e),jl()):q()}function cw(){if(Fa===0)if((ae&536870912)===0||ie){var e=Um;Um<<=1,(Um&3932160)===0&&(Um=262144),Fa=e}else Fa=536870912;return e=_r.current,e!==null&&(e.flags|=32),Fa}function Fe(e,a,r){if(Uy&&console.error("useInsertionEffect must not schedule updates."),k_&&(hi=!0),e===Oe&&(Re===hs||Re===zs)||e.cancelPendingCommit!==null)oy(e,0),dn(e,ae,Fa,!1);if(Io(e,r),(ce&da)!==ga&&e===Oe){if(to)switch(a.tag){case 0:case 11:case 15:e=re&&Q(re)||"Unknown",Cp.has(e)||(Cp.add(e),a=Q(a)||"Unknown",console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render",a,e,e));break;case 1:Zp||(console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."),Zp=!0)}}else wo&&Ly(e,a,r),Z6(a),e===Oe&&((ce&da)===ga&&(On|=r),Le===xn&&dn(e,ae,Fa,!1)),io(e)}function ww(e,a,r){if((ce&(da|cr))!==ga)throw Error("Should not already be working.");if(ae!==0&&re!==null){var o=re,n=qa();switch(Mq){case l0:case hs:var s=Wu;Ue&&((o=o._debugTask)?o.run(console.timeStamp.bind(console,"Suspended",s,n,br,void 0,"primary-light")):console.timeStamp("Suspended",s,n,br,void 0,"primary-light"));break;case zs:s=Wu,Ue&&((o=o._debugTask)?o.run(console.timeStamp.bind(console,"Action",s,n,br,void 0,"primary-light")):console.timeStamp("Action",s,n,br,void 0,"primary-light"));break;default:Ue&&(o=n-Wu,3>o||console.timeStamp("Blocked",Wu,n,br,void 0,5>o?"primary-light":10>o?"primary":100>o?"primary-dark":"error"))}}s=(r=!r&&(a&127)===0&&(a&e.expiredLanes)===0||Jn(e,a))?O6(e,a):Pl(e,a,!0);var y=r;do{if(s===Wo){By&&!r&&dn(e,a,0,!1),a=Re,Wu=oa(),Mq=a;break}else{if(o=qa(),n=e.current.alternate,y&&!Q6(n)){rr(a),n=pa,s=o,!Ue||s<=n||(Ve?Ve.run(console.timeStamp.bind(console,"Teared Render",n,s,ue,ye,"error")):console.timeStamp("Teared Render",n,s,ue,ye,"error")),ls(a,o),s=Pl(e,a,!1),y=!1;continue}if(s===fs){if(y=a,e.errorRecoveryDisabledLanes&y)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){rr(a),sk(pa,o,a,Ve),ls(a,o),a=u;e:{o=e,s=y,y=_0;var m=o.current.memoizedState.isDehydrated;if(m&&(oy(o,u).flags|=256),u=Pl(o,u,!1),u!==fs){if(r_&&!m){o.errorRecoveryDisabledLanes|=s,On|=s,s=xn;break e}o=Ca,Ca=y,o!==null&&(Ca===null?Ca=o:Ca.push.apply(Ca,o))}s=u}if(y=!1,s!==fs)continue;else o=qa()}}if(s===k0){rr(a),sk(pa,o,a,Ve),ls(a,o),oy(e,0),dn(e,a,0,!0);break}e:{switch(r=e,s){case Wo:case k0:throw Error("Root did not complete. This is a bug in React.");case xn:if((a&4194048)!==a)break;case qi:rr(a),wt(pa,o,a,Ve),ls(a,o),n=a,(n&127)!==0?ri=o:(n&4194048)!==0&&(oi=o),dn(r,a,Fa,!En);break e;case fs:Ca=null;break;case wi:case Ap:break;default:throw Error("Unknown root exit status.")}if(S.actQueue!==null)fl(r,n,a,Ca,t0,gi,Fa,On,Rs,s,null,null,pa,o);else{if((a&62914560)===a&&(y=Si+Ep-qa(),10<y)){if(dn(r,a,Fa,!En),$n(r,0,!0)!==0)break e;Yr=a,r.timeoutHandle=Kp(qw.bind(null,r,n,Ca,t0,gi,a,Fa,On,Rs,En,s,"Throttled",pa,o),y);break e}qw(r,n,Ca,t0,gi,a,Fa,On,Rs,En,s,null,pa,o)}}}break}while(1);io(e)}function qw(e,a,r,o,n,s,y,u,m,i,c,w,d,p){e.timeoutHandle=Qs;var A=a.subtreeFlags,O=null;if(A&8192||(A&16785408)===16785408){if(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ro},iw(a,s,O),A=(s&62914560)===s?Si-qa():(s&4194048)===s?xp-qa():0,A=vg(O,A),A!==null){Yr=s,e.cancelPendingCommit=A(fl.bind(null,e,a,s,r,o,n,y,u,m,c,O,O.waitingForViewTransition?"Waiting for the previous Animation":0<O.count?0<O.imgCount?"Suspended on CSS and Images":"Suspended on CSS":O.imgCount===1?"Suspended on an Image":0<O.imgCount?"Suspended on Images":null,d,p)),dn(e,s,y,!i);return}}fl(e,a,s,r,o,n,y,u,m,c,O,w,d,p)}function Q6(e){for(var a=e;;){var r=a.tag;if((r===0||r===11||r===15)&&a.flags&16384&&(r=a.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var n=r[o],s=n.getSnapshot;n=n.value;try{if(!Ba(s(),n))return!1}catch(y){return!1}}if(r=a.child,a.subtreeFlags&16384&&r!==null)r.return=a,a=r;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function dn(e,a,r,o){a&=~o_,a&=~On,e.suspendedLanes|=a,e.pingedLanes&=~a,o&&(e.warmLanes|=a),o=e.expirationTimes;for(var n=a;0<n;){var s=31-Da(n),y=1<<s;o[s]=-1,n&=~y}r!==0&&Ln(e,r,a)}function ry(){return(ce&(da|cr))===ga?(bu(0,!1),!1):!0}function bl(){if(re!==null){if(Re===Wa)var e=re.return;else e=re,Y0(),Ok(e),jy=null,o0=0,e=re;for(;e!==null;)Cc(e.alternate,e),e=e.return;re=null}}function ls(e,a){(e&127)!==0&&(hn=a),(e&4194048)!==0&&(So=a),(e&62914560)!==0&&(Qq=a),(e&2080374784)!==0&&(Oq=a)}function oy(e,a){Ue&&(console.timeStamp("Blocking Track",0.003,0.003,"Blocking",ye,"primary-light"),console.timeStamp("Transition Track",0.003,0.003,"Transition",ye,"primary-light"),console.timeStamp("Suspense Track",0.003,0.003,"Suspense",ye,"primary-light"),console.timeStamp("Idle Track",0.003,0.003,"Idle",ye,"primary-light"));var r=pa;if(pa=oa(),ae!==0&&0<r){if(rr(ae),Le===wi||Le===xn)wt(r,pa,a,Ve);else{var o=pa,n=Ve;if(Ue&&!(o<=r)){var s=(a&738197653)===a?"tertiary-dark":"primary-dark",y=(a&536870912)===a?"Prewarm":(a&201326741)===a?"Interrupted Hydration":"Interrupted Render";n?n.run(console.timeStamp.bind(console,y,r,o,ue,ye,s)):console.timeStamp(y,r,o,ue,ye,s)}}ls(ae,pa)}if(r=Ve,Ve=null,(a&127)!==0){Ve=$u,n=0<=go&&go<hn?hn:go,o=0<=ws&&ws<hn?hn:ws,s=0<=o?o:0<=n?n:pa,0<=ri?(rr(2),qt(ri,s,a,r)):(ni&127)!==0&&(rr(2),ru(hn,s,Yo)),r=n;var u=o,m=Ju,i=0<zy,c=zn===Xu,w=zn===ai;if(n=pa,o=$u,s=Dd,y=Nd,Ue){if(ue="Blocking",0<r?r>n&&(r=n):r=n,0<u?u>r&&(u=r):u=r,m!==null&&r>u){var d=i?"secondary-light":"warning";o?o.run(console.timeStamp.bind(console,i?"Consecutive":"Event: "+m,u,r,ue,ye,d)):console.timeStamp(i?"Consecutive":"Event: "+m,u,r,ue,ye,d)}n>r&&(u=c?"error":(a&738197653)===a?"tertiary-light":"primary-light",c=w?"Promise Resolved":c?"Cascading Update":5<n-r?"Update Blocked":"Update",w=[],y!=null&&w.push(["Component name",y]),s!=null&&w.push(["Method name",s]),r={start:r,end:n,detail:{devtools:{properties:w,track:ue,trackGroup:ye,color:u}}},o?o.run(performance.measure.bind(performance,c,r)):performance.measure(c,r))}go=-1.1,zn=0,Nd=Dd=null,ri=-1.1,zy=ws,ws=-1.1,hn=oa()}if((a&4194048)!==0&&(Ve=Lu,n=0<=Co&&Co<So?So:Co,r=0<=Ar&&Ar<So?So:Ar,o=0<=Rn&&Rn<So?So:Rn,s=0<=o?o:0<=r?r:pa,0<=oi?(rr(256),qt(oi,s,a,Ve)):(ni&4194048)!==0&&(rr(256),ru(So,s,Yo)),w=o,u=qs,m=0<An,i=Gd===ai,s=pa,o=Lu,y=xq,c=Eq,Ue&&(ue="Transition",0<r?r>s&&(r=s):r=s,0<n?n>r&&(n=r):n=r,0<w?w>n&&(w=n):w=n,n>w&&u!==null&&(d=m?"secondary-light":"warning",o?o.run(console.timeStamp.bind(console,m?"Consecutive":"Event: "+u,w,n,ue,ye,d)):console.timeStamp(m?"Consecutive":"Event: "+u,w,n,ue,ye,d)),r>n&&(o?o.run(console.timeStamp.bind(console,"Action",n,r,ue,ye,"primary-dark")):console.timeStamp("Action",n,r,ue,ye,"primary-dark")),s>r&&(n=i?"Promise Resolved":5<s-r?"Update Blocked":"Update",w=[],c!=null&&w.push(["Component name",c]),y!=null&&w.push(["Method name",y]),r={start:r,end:s,detail:{devtools:{properties:w,track:ue,trackGroup:ye,color:"primary-light"}}},o?o.run(performance.measure.bind(performance,n,r)):performance.measure(n,r))),Ar=Co=-1.1,Gd=0,oi=-1.1,An=Rn,Rn=-1.1,So=oa()),(a&62914560)!==0&&(ni&62914560)!==0&&(rr(4194304),ru(Qq,pa,Yo)),(a&2080374784)!==0&&(ni&2080374784)!==0&&(rr(268435456),ru(Oq,pa,Yo)),r=e.timeoutHandle,r!==Qs&&(e.timeoutHandle=Qs,lb(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Yr=0,bl(),Oe=e,re=r=Ao(e.current,null),ae=a,Re=Wa,wr=null,En=!1,By=Jn(e,a),r_=!1,Le=Wo,Rs=Fa=o_=On=Qn=0,Ca=_0=null,gi=!1,(a&8)!==0&&(a|=a&32),o=e.entangledLanes,o!==0)for(e=e.entanglements,o&=a;0<o;)n=31-Da(o),s=1<<n,a|=e[n],o&=~s;return Po=a,B0(),e=fq(),1000<e-Pq&&(S.recentlyCreatedOwnerStacks=0,Pq=e),Ur.discardPendingWarnings(),r}function pw(e,a){J=null,S.H=u0,S.getCurrentStack=null,to=!1,kr=null,a===Ay||a===mi?(a=Ht(),Re=l0):a===Zd?(a=Ht(),Re=jp):Re=a===Td?a_:a!==null&&typeof a==="object"&&typeof a.then==="function"?d0:pi,wr=a;var r=re;r===null?(Le=k0,tm(e,or(a,e.current))):r.mode&I&&gk(r)}function vw(){var e=_r.current;return e===null?!0:(ae&4194048)===ae?jr===null?!0:!1:(ae&62914560)===ae||(ae&536870912)!==0?e===jr:!1}function gw(){var e=S.H;return S.H=u0,e===null?u0:e}function Sw(){var e=S.A;return S.A=TS,e}function bm(e){Ve===null&&(Ve=e._debugTask==null?null:e._debugTask)}function Pm(){Le=xn,En||(ae&4194048)!==ae&&_r.current!==null||(By=!0),(Qn&134217727)===0&&(On&134217727)===0||Oe===null||dn(Oe,ae,Fa,!1)}function Pl(e,a,r){var o=ce;ce|=da;var n=gw(),s=Sw();if(Oe!==e||ae!==a){if(wo){var y=e.memoizedUpdaters;0<y.size&&(Su(e,ae),y.clear()),en(e,a)}t0=null,oy(e,a)}a=!1,y=Le;e:do try{if(Re!==Wa&&re!==null){var u=re,m=wr;switch(Re){case a_:bl(),y=qi;break e;case l0:case hs:case zs:case d0:_r.current===null&&(a=!0);var i=Re;if(Re=Wa,wr=null,ny(e,u,m,i),r&&By){y=Wo;break e}break;default:i=Re,Re=Wa,wr=null,ny(e,u,m,i)}}bw(),y=Le;break}catch(c){pw(e,c)}while(1);return a&&e.shellSuspendCounter++,Y0(),ce=o,S.H=n,S.A=s,re===null&&(Oe=null,ae=0,B0()),y}function bw(){for(;re!==null;)Pw(re)}function O6(e,a){var r=ce;ce|=da;var o=gw(),n=Sw();if(Oe!==e||ae!==a){if(wo){var s=e.memoizedUpdaters;0<s.size&&(Su(e,ae),s.clear()),en(e,a)}t0=null,bi=qa()+Qp,oy(e,a)}else By=Jn(e,a);e:do try{if(Re!==Wa&&re!==null)a:switch(a=re,s=wr,Re){case pi:Re=Wa,wr=null,ny(e,a,s,pi);break;case hs:case zs:if(Gt(s)){Re=Wa,wr=null,fw(a);break}a=function(){Re!==hs&&Re!==zs||Oe!==e||(Re=vi),io(e)},s.then(a,a);break e;case l0:Re=vi;break e;case jp:Re=e_;break e;case vi:Gt(s)?(Re=Wa,wr=null,fw(a)):(Re=Wa,wr=null,ny(e,a,s,vi));break;case e_:var y=null;switch(re.tag){case 26:y=re.memoizedState;case 5:case 27:var u=re;if(y?w1(y):u.stateNode.complete){Re=Wa,wr=null;var m=u.sibling;if(m!==null)re=m;else{var i=u.return;i!==null?(re=i,fm(i)):re=null}break a}break;default:console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.")}Re=Wa,wr=null,ny(e,a,s,e_);break;case d0:Re=Wa,wr=null,ny(e,a,s,d0);break;case a_:bl(),Le=qi;break e;default:throw Error("Unexpected SuspendedReason. This is a bug in React.")}S.actQueue!==null?bw():M6();break}catch(c){pw(e,c)}while(1);if(Y0(),S.H=o,S.A=n,ce=r,re!==null)return Wo;return Oe=null,ae=0,B0(),Le}function M6(){for(;re!==null&&!Qg();)Pw(re)}function Pw(e){var a=e.alternate;(e.mode&I)!==$?(vk(e),a=D(e,_l,a,e,Po),gk(e)):a=D(e,_l,a,e,Po),e.memoizedProps=e.pendingProps,a===null?fm(e):re=a}function fw(e){var a=D(e,D6,e);e.memoizedProps=e.pendingProps,a===null?fm(e):re=a}function D6(e){var a=e.alternate,r=(e.mode&I)!==$;switch(r&&vk(e),e.tag){case 15:case 0:a=Dc(a,e,e.pendingProps,e.type,void 0,ae);break;case 11:a=Dc(a,e,e.pendingProps,e.type.render,e.ref,ae);break;case 5:Ok(e);default:Cc(a,e),e=re=Pt(e,Po),a=_l(a,e,Po)}return r&&gk(e),a}function ny(e,a,r,o){Y0(),Ok(a),jy=null,o0=0;var n=a.return;try{if(v6(e,n,a,r,ae)){Le=k0,tm(e,or(r,e.current)),re=null;return}}catch(s){if(n!==null)throw re=n,s;Le=k0,tm(e,or(r,e.current)),re=null;return}if(a.flags&32768){if(ie||o===pi)e=!0;else if(By||(ae&536870912)!==0)e=!1;else if(En=e=!0,o===hs||o===zs||o===l0||o===d0)o=_r.current,o!==null&&o.tag===13&&(o.flags|=16384);hw(a,e)}else fm(a)}function fm(e){var a=e;do{if((a.flags&32768)!==0){hw(a,En);return}var r=a.alternate;if(e=a.return,vk(a),r=D(a,b6,r,a,Po),(a.mode&I)!==$&&Qt(a),r!==null){re=r;return}if(a=a.sibling,a!==null){re=a;return}re=a=e}while(a!==null);Le===Wo&&(Le=Ap)}function hw(e,a){do{var r=P6(e.alternate,e);if(r!==null){r.flags&=32767,re=r;return}if((e.mode&I)!==$){Qt(e),r=e.actualDuration;for(var o=e.child;o!==null;)r+=o.actualDuration,o=o.sibling;e.actualDuration=r}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!a&&(e=e.sibling,e!==null)){re=e;return}re=e=r}while(e!==null);Le=qi,re=null}function fl(e,a,r,o,n,s,y,u,m,i,c,w,d,p){e.cancelPendingCommit=null;do gu();while(ma!==Dn);if(Ur.flushLegacyContextWarning(),Ur.flushPendingUnsafeLifecycleWarnings(),(ce&(da|cr))!==ga)throw Error("Should not already be working.");if(rr(r),i===fs?sk(d,p,r,Ve):o!==null?y6(d,p,r,o,a!==null&&a.alternate!==null&&a.alternate.memoizedState.isDehydrated&&(a.flags&256)!==0,Ve):s6(d,p,r,Ve),a!==null){if(r===0&&console.error("finishedLanes should not be empty during a commit. This is a bug in React."),a===e.current)throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");if(s=a.lanes|a.childLanes,s|=xd,R0(e,r,s,y,u,m),e===Oe&&(re=Oe=null,ae=0),Hy=a,Nn=e,Yr=r,y_=s,m_=n,Bp=o,u_=p,Hp=w,Xr=Pi,Up=null,a.actualDuration!==0||(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,U6(ky,function(){return g0=window.event,Xr===Pi&&(Xr=s_),xw(),null})):(e.callbackNode=null,e.callbackPriority=0),Zo=null,fn=oa(),w!==null&&u6(p,fn,w,Ve),o=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||o){o=S.T,S.T=null,n=Se.p,Se.p=lr,y=ce,ce|=cr;try{j6(e,a,r)}finally{ce=y,Se.p=n,S.T=o}}ma=Mp,zw(),Rw(),Aw()}}function zw(){if(ma===Mp){ma=Dn;var e=Nn,a=Hy,r=Yr,o=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||o){o=S.T,S.T=null;var n=Se.p;Se.p=lr;var s=ce;ce|=cr;try{Ny=r,Gy=e,L0(),ow(a,e),Gy=Ny=null,r=v_;var y=_t(e.containerInfo),u=r.focusedElem,m=r.selectionRange;if(y!==u&&u&&u.ownerDocument&&dt(u.ownerDocument.documentElement,u)){if(m!==null&&rk(u)){var{start:i,end:c}=m;if(c===void 0&&(c=i),"selectionStart"in u)u.selectionStart=i,u.selectionEnd=Math.min(c,u.value.length);else{var w=u.ownerDocument||document,d=w&&w.defaultView||window;if(d.getSelection){var p=d.getSelection(),A=u.textContent.length,O=Math.min(m.start,A),Ne=m.end===void 0?O:Math.min(m.end,A);!p.extend&&O>Ne&&(y=Ne,Ne=O,O=y);var _e=lt(u,O),l=lt(u,Ne);if(_e&&l&&(p.rangeCount!==1||p.anchorNode!==_e.node||p.anchorOffset!==_e.offset||p.focusNode!==l.node||p.focusOffset!==l.offset)){var _=w.createRange();_.setStart(_e.node,_e.offset),p.removeAllRanges(),O>Ne?(p.addRange(_),p.extend(l.node,l.offset)):(_.setEnd(l.node,l.offset),p.addRange(_))}}}}w=[];for(p=u;p=p.parentNode;)p.nodeType===1&&w.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof u.focus==="function"&&u.focus();for(u=0;u<w.length;u++){var t=w[u];t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}Hi=!!p_,v_=p_=null}finally{ce=s,Se.p=n,S.T=o}}e.current=a,ma=Dp}}function Rw(){if(ma===Dp){ma=Dn;var e=Up;if(e!==null){fn=oa();var a=Uo,r=fn;!Ue||r<=a||(Yo?Yo.run(console.timeStamp.bind(console,e,a,r,ue,ye,"secondary-light")):console.timeStamp(e,a,r,ue,ye,"secondary-light"))}e=Nn,a=Hy,r=Yr;var o=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||o){o=S.T,S.T=null;var n=Se.p;Se.p=lr;var s=ce;ce|=cr;try{Ny=r,Gy=e,L0(),Vc(e,a.alternate,a),Gy=Ny=null}finally{ce=s,Se.p=n,S.T=o}}e=u_,a=Hp,Uo=oa(),e=a===null?e:fn,a=Uo,r=Xr===n_,o=Ve,Zo!==null?pt(e,a,Zo,!1,o):!Ue||a<=e||(o?o.run(console.timeStamp.bind(console,r?"Commit Interrupted View Transition":"Commit",e,a,ue,ye,r?"error":"secondary-dark")):console.timeStamp(r?"Commit Interrupted View Transition":"Commit",e,a,ue,ye,r?"error":"secondary-dark")),ma=Np}}function Aw(){if(ma===Gp||ma===Np){if(ma===Gp){var e=Uo;Uo=oa();var a=Uo,r=Xr===n_;!Ue||a<=e||(Yo?Yo.run(console.timeStamp.bind(console,r?"Interrupted View Transition":"Starting Animation",e,a,ue,ye,r?"error":"secondary-light")):console.timeStamp(r?"Interrupted View Transition":"Starting Animation",e,a,ue,ye,r?" error":"secondary-light")),Xr!==n_&&(Xr=Op)}ma=Dn,Og(),e=Nn;var o=Hy;a=Yr,r=Bp;var n=o.actualDuration!==0||(o.subtreeFlags&10256)!==0||(o.flags&10256)!==0;n?ma=fi:(ma=Dn,Hy=Nn=null,jw(e,e.pendingLanes),As=0,w0=null);var s=e.pendingLanes;if(s===0&&(Mn=null),n||Mw(e),s=k(a),o=o.stateNode,Qa&&typeof Qa.onCommitFiberRoot==="function")try{var y=(o.current.flags&128)===128;switch(s){case lr:var u=md;break;case Br:u=id;break;case qo:u=ky;break;case Cm:u=kd;break;default:u=ky}Qa.onCommitFiberRoot(ly,o,u,y)}catch(w){co||(co=!0,console.error("React instrumentation encountered an error: %o",w))}if(wo&&e.memoizedUpdaters.clear(),E6(),r!==null){y=S.T,u=Se.p,Se.p=lr,S.T=null;try{var m=e.onRecoverableError;for(o=0;o<r.length;o++){var i=r[o],c=N6(i.stack);D(i.source,m,i.value,c)}}finally{S.T=y,Se.p=u}}(Yr&3)!==0&&gu(),io(e),s=e.pendingLanes,(a&261930)!==0&&(s&42)!==0?(yi=!0,e===i_?c0++:(c0=0,i_=e)):c0=0,n||ls(a,Uo),bu(0,!1)}}function N6(e){return e={componentStack:e},Object.defineProperty(e,"digest",{get:function(){console.error('You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.')}}),e}function jw(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,nu(a)))}function gu(){return zw(),Rw(),Aw(),xw()}function xw(){if(ma!==fi)return!1;var e=Nn,a=y_;y_=0;var r=k(Yr),o=qo===0||qo>r?qo:r;r=S.T;var n=Se.p;try{Se.p=o,S.T=null;var s=m_;m_=null,o=Nn;var y=Yr;if(ma=Dn,Hy=Nn=null,Yr=0,(ce&(da|cr))!==ga)throw Error("Cannot flush passive effects while already rendering.");rr(y),k_=!0,hi=!1;var u=0;if(Zo=null,u=qa(),Xr===Op)ru(Uo,u,Yo);else{var m=Uo,i=u,c=Xr===s_;!Ue||i<=m||(Ve?Ve.run(console.timeStamp.bind(console,c?"Waiting for Paint":"Waiting",m,i,ue,ye,"secondary-light")):console.timeStamp(c?"Waiting for Paint":"Waiting",m,i,ue,ye,"secondary-light"))}m=ce,ce|=cr;var w=o.current;L0(),lw(w);var d=o.current;w=u_,L0(),uw(o,d,y,s,w),Mw(o),ce=m;var p=qa();if(d=u,w=Ve,Zo!==null?pt(d,p,Zo,!0,w):!Ue||p<=d||(w?w.run(console.timeStamp.bind(console,"Remaining Effects",d,p,ue,ye,"secondary-dark")):console.timeStamp("Remaining Effects",d,p,ue,ye,"secondary-dark")),ls(y,p),bu(0,!1),hi?o===w0?As++:(As=0,w0=o):As=0,hi=k_=!1,Qa&&typeof Qa.onPostCommitFiberRoot==="function")try{Qa.onPostCommitFiberRoot(ly,o)}catch(O){co||(co=!0,console.error("React instrumentation encountered an error: %o",O))}var A=o.current.stateNode;return A.effectDuration=0,A.passiveEffectDuration=0,!0}finally{Se.p=n,S.T=r,jw(e,a)}}function Ew(e,a,r){a=or(r,a),Ot(a),a=rl(e.stateNode,a,2),e=un(e,a,2),e!==null&&(Io(e,2),io(e))}function ge(e,a,r){if(Uy=!1,e.tag===3)Ew(e,e,r);else{for(;a!==null;){if(a.tag===3){Ew(a,e,r);return}if(a.tag===1){var o=a.stateNode;if(typeof a.type.getDerivedStateFromError==="function"||typeof o.componentDidCatch==="function"&&(Mn===null||!Mn.has(o))){e=or(r,e),Ot(e),r=ol(2),o=un(a,r,2),o!==null&&(nl(r,o,a,e),Io(o,2),io(o));return}}a=a.return}console.error(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`,r)}}function hl(e,a,r){var o=e.pingCache;if(o===null){o=e.pingCache=new IS;var n=new Set;o.set(a,n)}else n=o.get(a),n===void 0&&(n=new Set,o.set(a,n));n.has(r)||(r_=!0,n.add(r),o=G6.bind(null,e,a,r),wo&&Su(e,r),a.then(o,o))}function G6(e,a,r){var o=e.pingCache;o!==null&&o.delete(a),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,(r&127)!==0?0>go&&(hn=go=oa(),$u=ei("Promise Resolved"),zn=ai):(r&4194048)!==0&&0>Ar&&(So=Ar=oa(),Lu=ei("Promise Resolved"),Gd=ai),tw()&&S.actQueue===null&&console.error(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`),Oe===e&&(ae&r)===r&&(Le===xn||Le===wi&&(ae&62914560)===ae&&qa()-Si<Ep?(ce&da)===ga&&oy(e,0):o_|=r,Rs===ae&&(Rs=0)),io(e)}function Qw(e,a){a===0&&(a=Cs()),e=Ea(e,a),e!==null&&(Io(e,a),io(e))}function B6(e){var a=e.memoizedState,r=0;a!==null&&(r=a.retryLane),Qw(e,r)}function H6(e,a){var r=0;switch(e.tag){case 31:case 13:var{stateNode:o,memoizedState:n}=e;n!==null&&(r=n.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.")}o!==null&&o.delete(a),Qw(e,r)}function zl(e,a,r){if((a.subtreeFlags&67117056)!==0)for(a=a.child;a!==null;){var o=e,n=a,s=n.type===Nm;s=r||s,n.tag!==22?n.flags&67108864?s&&D(n,Ow,o,n):zl(o,n,s):n.memoizedState===null&&(s&&n.flags&8192?D(n,Ow,o,n):n.subtreeFlags&67108864&&D(n,zl,o,n,s)),a=a.sibling}}function Ow(e,a){Me(!0);try{sw(a),dw(a),yw(e,a.alternate,a,!1),mw(e,a,0,null,!1,0)}finally{Me(!1)}}function Mw(e){var a=!0;e.current.mode&(Oa|Hr)||(a=!1),zl(e,e.current,a)}function Dw(e){if((ce&da)===ga){var a=e.tag;if(a===3||a===1||a===0||a===11||a===14||a===15){if(a=Q(e)||"ReactComponent",zi!==null){if(zi.has(a))return;zi.add(a)}else zi=new Set([a]);D(e,function(){console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.")})}}}function Su(e,a){wo&&e.memoizedUpdaters.forEach(function(r){Ly(e,r,a)})}function U6(e,a){var r=S.actQueue;return r!==null?(r.push(a),rb):ud(e,a)}function Z6(e){tw()&&S.actQueue===null&&D(e,function(){console.error(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`,Q(e))})}function io(e){e!==Zy&&e.next===null&&(Zy===null?Ri=Zy=e:Zy=Zy.next=e),Ai=!0,S.actQueue!==null?d_||(d_=!0,Hw()):l_||(l_=!0,Hw())}function bu(e,a){if(!__&&Ai){__=!0;do{var r=!1;for(var o=Ri;o!==null;){if(!a)if(e!==0){var n=o.pendingLanes;if(n===0)var s=0;else{var{suspendedLanes:y,pingedLanes:u}=o;s=(1<<31-Da(42|e)+1)-1,s&=n&~(y&~u),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(r=!0,Bw(o,s))}else s=ae,s=$n(o,o===Oe?s:0,o.cancelPendingCommit!==null||o.timeoutHandle!==Qs),(s&3)===0||Jn(o,s)||(r=!0,Bw(o,s));o=o.next}}while(r);__=!1}}function C6(){g0=window.event,Rl()}function Rl(){Ai=d_=l_=!1;var e=0;Gn!==0&&F6()&&(e=Gn);for(var a=qa(),r=null,o=Ri;o!==null;){var n=o.next,s=Nw(o,a);if(s===0)o.next=null,r===null?Ri=n:r.next=n,n===null&&(Zy=r);else if(r=o,e!==0||(s&3)!==0)Ai=!0;o=n}ma!==Dn&&ma!==fi||bu(e,!1),Gn!==0&&(Gn=0)}function Nw(e,a){for(var{suspendedLanes:r,pingedLanes:o,expirationTimes:n}=e,s=e.pendingLanes&-62914561;0<s;){var y=31-Da(s),u=1<<y,m=n[y];if(m===-1){if((u&r)===0||(u&o)!==0)n[y]=$i(u,a)}else m<=a&&(e.expiredLanes|=u);s&=~u}if(a=Oe,r=ae,r=$n(e,e===a?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==Qs),o=e.callbackNode,r===0||e===a&&(Re===hs||Re===zs)||e.cancelPendingCommit!==null)return o!==null&&Al(o),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Jn(e,r)){if(a=r&-r,a!==e.callbackPriority||S.actQueue!==null&&o!==t_)Al(o);else return a;switch(k(r)){case lr:case Br:r=id;break;case qo:r=ky;break;case Cm:r=kd;break;default:r=ky}return o=Gw.bind(null,e),S.actQueue!==null?(S.actQueue.push(o),r=t_):r=ud(r,o),e.callbackPriority=a,e.callbackNode=r,a}return o!==null&&Al(o),e.callbackPriority=2,e.callbackNode=null,2}function Gw(e,a){if(yi=si=!1,g0=window.event,ma!==Dn&&ma!==fi)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Xr===Pi&&(Xr=s_),gu()&&e.callbackNode!==r)return null;var o=ae;if(o=$n(e,e===Oe?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==Qs),o===0)return null;return ww(e,o,a),Nw(e,qa()),e.callbackNode!=null&&e.callbackNode===r?Gw.bind(null,e):null}function Bw(e,a){if(gu())return null;si=yi,yi=!1,ww(e,a,!0)}function Al(e){e!==t_&&e!==null&&Eg(e)}function Hw(){S.actQueue!==null&&S.actQueue.push(function(){return Rl(),null}),db(function(){(ce&(da|cr))!==ga?ud(md,C6):Rl()})}function jl(){if(Gn===0){var e=ps;e===0&&(e=Hm,Hm<<=1,(Hm&261888)===0&&(Hm=256)),Gn=e}return Gn}function Uw(e){if(e==null||typeof e==="symbol"||typeof e==="boolean")return null;if(typeof e==="function")return e;return je(e,"action"),Iy(""+e)}function Zw(e,a){var r=a.ownerDocument.createElement("input");return r.name=a.name,r.value=a.value,e.id&&r.setAttribute("form",e.id),a.parentNode.insertBefore(r,a),e=new FormData(e),r.parentNode.removeChild(r),e}function Y6(e,a,r,o,n){if(a==="submit"&&r&&r.stateNode===n){var s=Uw((n[Na]||null).action),y=o.submitter;y&&(a=(a=y[Na]||null)?Uw(a.formAction):y.getAttribute("formAction"),a!==null&&(s=a,y=null));var u=new Lm("action","action",null,o,n);e.push({event:u,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Gn!==0){var m=y?Zw(n,y):new FormData(n),i={pending:!0,data:m,method:n.method,action:s};Object.freeze(i),Fk(r,i,null,m)}}else typeof s==="function"&&(u.preventDefault(),m=y?Zw(n,y):new FormData(n),i={pending:!0,data:m,method:n.method,action:s},Object.freeze(i),Fk(r,i,s,m))},currentTarget:n}]})}}function hm(e,a,r){e.currentTarget=r;try{a(e)}catch(o){zd(o)}e.currentTarget=null}function Cw(e,a){a=(a&4)!==0;for(var r=0;r<e.length;r++){var o=e[r];e:{var n=void 0,s=o.event;if(o=o.listeners,a)for(var y=o.length-1;0<=y;y--){var u=o[y],m=u.instance,i=u.currentTarget;if(u=u.listener,m!==n&&s.isPropagationStopped())break e;m!==null?D(m,hm,s,u,i):hm(s,u,i),n=m}else for(y=0;y<o.length;y++){if(u=o[y],m=u.instance,i=u.currentTarget,u=u.listener,m!==n&&s.isPropagationStopped())break e;m!==null?D(m,hm,s,u,i):hm(s,u,i),n=m}}}}function de(e,a){c_.has(e)||console.error('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.',e);var r=a[ld];r===void 0&&(r=a[ld]=new Set);var o=e+"__bubble";r.has(o)||(Yw(a,e,2,!1),r.add(o))}function xl(e,a,r){c_.has(e)&&!a&&console.error('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.',e);var o=0;a&&(o|=4),Yw(r,e,o,a)}function El(e){if(!e[ji]){e[ji]=!0,H1.forEach(function(r){r!=="selectionchange"&&(c_.has(r)||xl(r,!1,e),xl(r,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[ji]||(a[ji]=!0,xl("selectionchange",!1,a))}}function Yw(e,a,r,o){switch(b1(a)){case lr:var n=Pg;break;case Br:n=fg;break;default:n=Ll}r=n.bind(null,a,r,e),n=void 0,!wd||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(n=!0),o?n!==void 0?e.addEventListener(a,r,{capture:!0,passive:n}):e.addEventListener(a,r,!0):n!==void 0?e.addEventListener(a,r,{passive:n}):e.addEventListener(a,r,!1)}function Ql(e,a,r,o,n){var s=o;if((a&1)===0&&(a&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var u=o.stateNode.containerInfo;if(u===n)break;if(y===4)for(y=o.return;y!==null;){var m=y.tag;if((m===3||m===4)&&y.stateNode.containerInfo===n)return;y=y.return}for(;u!==null;){if(y=N(u),y===null)return;if(m=y.tag,m===5||m===6||m===26||m===27){o=s=y;continue e}u=u.parentNode}}o=o.return}et(function(){var i=s,c=ek(r),w=[];e:{var d=bq.get(e);if(d!==void 0){var p=Lm,A=e;switch(e){case"keypress":if(O0(r)===0)break e;case"keydown":case"keyup":p=pS;break;case"focusin":A="focus",p=gd;break;case"focusout":A="blur",p=gd;break;case"beforeblur":case"afterblur":p=gd;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=mq;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=yS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=SS;break;case pq:case vq:case gq:p=iS;break;case Sq:p=PS;break;case"scroll":case"scrollend":p=nS;break;case"wheel":p=hS;break;case"copy":case"cut":case"paste":p=lS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=kq;break;case"toggle":case"beforetoggle":p=RS}var O=(a&4)!==0,Ne=!O&&(e==="scroll"||e==="scrollend"),_e=O?d!==null?d+"Capture":null:d;O=[];for(var l=i,_;l!==null;){var t=l;if(_=t.stateNode,t=t.tag,t!==5&&t!==26&&t!==27||_===null||_e===null||(t=eu(l,_e),t!=null&&O.push(Pu(l,t,_))),Ne)break;l=l.return}0<O.length&&(d=new p(d,A,null,r,c),w.push({event:d,listeners:O}))}}if((a&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",d&&r!==Mu&&(A=r.relatedTarget||r.fromElement)&&(N(A)||A[pn]))break e;if(p||d){if(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p){if(A=r.relatedTarget||r.toElement,p=i,A=A?N(A):null,A!==null&&(Ne=Ta(A),O=A.tag,A!==Ne||O!==5&&O!==27&&O!==6))A=null}else p=null,A=i;if(p!==A){if(O=mq,t="onMouseLeave",_e="onMouseEnter",l="mouse",e==="pointerout"||e==="pointerover")O=kq,t="onPointerLeave",_e="onPointerEnter",l="pointer";if(Ne=p==null?d:K(p),_=A==null?d:K(A),d=new O(t,l+"leave",p,r,c),d.target=Ne,d.relatedTarget=_,t=null,N(c)===i&&(O=new O(_e,l+"enter",A,r,c),O.target=_,O.relatedTarget=Ne,t=O),Ne=t,p&&A)a:{O=X6,_e=p,l=A,_=0;for(t=_e;t;t=O(t))_++;t=0;for(var b=l;b;b=O(b))t++;for(;0<_-t;)_e=O(_e),_--;for(;0<t-_;)l=O(l),t--;for(;_--;){if(_e===l||l!==null&&_e===l.alternate){O=_e;break a}_e=O(_e),l=O(l)}O=null}else O=null;p!==null&&Xw(w,d,p,O,!1),A!==null&&Ne!==null&&Xw(w,Ne,A,O,!0)}}}e:{if(d=i?K(i):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var x=ut;else if(st(d))if(wq)x=r6;else{x=e6;var L=Iv}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?i&&Vy(i.elementType)&&(x=ut):x=a6;if(x&&(x=x(e,i))){yt(w,x,r,c);break e}L&&L(e,d,i),e==="focusout"&&i&&d.type==="number"&&i.memoizedProps.value!=null&&Wi(d,"number",d.value)}switch(L=i?K(i):window,e){case"focusin":if(st(L)||L.contentEditable==="true")py=L,bd=i,Zu=null;break;case"focusout":Zu=bd=py=null;break;case"mousedown":Pd=!0;break;case"contextmenu":case"mouseup":case"dragend":Pd=!1,tt(w,r,c);break;case"selectionchange":if(ES)break;case"keydown":case"keyup":tt(w,r,c)}var H;if(Sd)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else qy?ot(e,r)&&(B="onCompositionEnd"):e==="keydown"&&r.keyCode===lq&&(B="onCompositionStart");if(B&&(dq&&r.locale!=="ko"&&(qy||B!=="onCompositionStart"?B==="onCompositionEnd"&&qy&&(H=at()):(vn=c,qd=("value"in vn)?vn.value:vn.textContent,qy=!0)),L=zm(i,B),0<L.length&&(B=new iq(B,e,null,r,c),w.push({event:B,listeners:L}),H?B.data=H:(H=nt(r),H!==null&&(B.data=H)))),H=jS?Fv(e,r):Kv(e,r))B=zm(i,"onBeforeInput"),0<B.length&&(L=new _S("onBeforeInput","beforeinput",null,r,c),w.push({event:L,listeners:B}),L.data=H);Y6(w,e,i,r,c)}Cw(w,a)})}function Pu(e,a,r){return{instance:e,listener:a,currentTarget:r}}function zm(e,a){for(var r=a+"Capture",o=[];e!==null;){var n=e,s=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||s===null||(n=eu(e,r),n!=null&&o.unshift(Pu(e,n,s)),n=eu(e,a),n!=null&&o.push(Pu(e,n,s))),e.tag===3)return o;e=e.return}return[]}function X6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e?e:null}function Xw(e,a,r,o,n){for(var s=a._reactName,y=[];r!==null&&r!==o;){var u=r,m=u.alternate,i=u.stateNode;if(u=u.tag,m!==null&&m===o)break;u!==5&&u!==26&&u!==27||i===null||(m=i,n?(i=eu(r,s),i!=null&&y.unshift(Pu(r,i,m))):n||(i=eu(r,s),i!=null&&y.push(Pu(r,i,m)))),r=r.return}y.length!==0&&e.push({event:a,listeners:y})}function Ol(e,a){$v(e,a),e!=="input"&&e!=="textarea"&&e!=="select"||a==null||a.value!==null||yq||(yq=!0,e==="select"&&a.multiple?console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.",e):console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.",e));var r={registrationNameDependencies:ds,possibleRegistrationNames:dd};Vy(e)||typeof a.is==="string"||Lv(e,a,r),a.contentEditable&&!a.suppressContentEditableWarning&&a.children!=null&&console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.")}function wa(e,a,r,o){a!==r&&(r=_n(r),_n(a)!==r&&(o[e]=a))}function $6(e,a,r){a.forEach(function(o){r[Lw(o)]=o==="style"?Dl(e):e.getAttribute(o)})}function ko(e,a){a===!1?console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.",e,e,e):console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.",e,typeof a)}function $w(e,a){return e=e.namespaceURI===Xm||e.namespaceURI===_y?e.ownerDocument.createElementNS(e.namespaceURI,e.tagName):e.ownerDocument.createElement(e.tagName),e.innerHTML=a,e.innerHTML}function _n(e){return Vo(e)&&(console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.",Xn(e)),ca(e)),(typeof e==="string"?e:""+e).replace(ob,`
`).replace(nb,"")}function Jw(e,a){return a=_n(a),_n(e)===a?!0:!1}function Ee(e,a,r,o,n,s){switch(r){case"children":if(typeof o==="string")Q0(o,a,!1),a==="body"||a==="textarea"&&o===""||Ty(e,o);else if(typeof o==="number"||typeof o==="bigint")Q0(""+o,a,!1),a!=="body"&&Ty(e,""+o);break;case"className":j0(e,"class",o);break;case"tabIndex":j0(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":j0(e,r,o);break;case"style":T_(e,o,s);break;case"data":if(a!=="object"){j0(e,"data",o);break}case"src":case"href":if(o===""&&(a!=="a"||r!=="href")){r==="src"?console.error('An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',r,r):console.error('An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',r,r),e.removeAttribute(r);break}if(o==null||typeof o==="function"||typeof o==="symbol"||typeof o==="boolean"){e.removeAttribute(r);break}je(o,r),o=Iy(""+o),e.setAttribute(r,o);break;case"action":case"formAction":if(o!=null&&(a==="form"?r==="formAction"?console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>."):typeof o==="function"&&(n.encType==null&&n.method==null||Qi||(Qi=!0,console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")),n.target==null||Ei||(Ei=!0,console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))):a==="input"||a==="button"?r==="action"?console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>."):a!=="input"||n.type==="submit"||n.type==="image"||xi?a!=="button"||n.type==null||n.type==="submit"||xi?typeof o==="function"&&(n.name==null||$p||($p=!0,console.error('Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.')),n.formEncType==null&&n.formMethod==null||Qi||(Qi=!0,console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")),n.formTarget==null||Ei||(Ei=!0,console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))):(xi=!0,console.error('A button can only specify a formAction along with type="submit" or no type.')):(xi=!0,console.error('An input can only specify a formAction along with type="submit" or type="image".')):r==="action"?console.error("You can only pass the action prop to <form>."):console.error("You can only pass the formAction prop to <input> or <button>.")),typeof o==="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s==="function"&&(r==="formAction"?(a!=="input"&&Ee(e,a,"name",n.name,n,null),Ee(e,a,"formEncType",n.formEncType,n,null),Ee(e,a,"formMethod",n.formMethod,n,null),Ee(e,a,"formTarget",n.formTarget,n,null)):(Ee(e,a,"encType",n.encType,n,null),Ee(e,a,"method",n.method,n,null),Ee(e,a,"target",n.target,n,null)));if(o==null||typeof o==="symbol"||typeof o==="boolean"){e.removeAttribute(r);break}je(o,r),o=Iy(""+o),e.setAttribute(r,o);break;case"onClick":o!=null&&(typeof o!=="function"&&ko(r,o),e.onclick=Ro);break;case"onScroll":o!=null&&(typeof o!=="function"&&ko(r,o),de("scroll",e));break;case"onScrollEnd":o!=null&&(typeof o!=="function"&&ko(r,o),de("scrollend",e));break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!=="object"||!("__html"in o))throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");if(r=o.__html,r!=null){if(n.children!=null)throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");e.innerHTML=r}}break;case"multiple":e.multiple=o&&typeof o!=="function"&&typeof o!=="symbol";break;case"muted":e.muted=o&&typeof o!=="function"&&typeof o!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o==="function"||typeof o==="boolean"||typeof o==="symbol"){e.removeAttribute("xlink:href");break}je(o,r),r=Iy(""+o),e.setAttributeNS(js,"xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!=="function"&&typeof o!=="symbol"?(je(o,r),e.setAttribute(r,""+o)):e.removeAttribute(r);break;case"inert":o!==""||Oi[r]||(Oi[r]=!0,console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",r));case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!=="function"&&typeof o!=="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":o===!0?e.setAttribute(r,""):o!==!1&&o!=null&&typeof o!=="function"&&typeof o!=="symbol"?(je(o,r),e.setAttribute(r,o)):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&!isNaN(o)&&1<=o?(je(o,r),e.setAttribute(r,o)):e.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o==="function"||typeof o==="symbol"||isNaN(o)?e.removeAttribute(r):(je(o,r),e.setAttribute(r,o));break;case"popover":de("beforetoggle",e),de("toggle",e),A0(e,"popover",o);break;case"xlinkActuate":zo(e,js,"xlink:actuate",o);break;case"xlinkArcrole":zo(e,js,"xlink:arcrole",o);break;case"xlinkRole":zo(e,js,"xlink:role",o);break;case"xlinkShow":zo(e,js,"xlink:show",o);break;case"xlinkTitle":zo(e,js,"xlink:title",o);break;case"xlinkType":zo(e,js,"xlink:type",o);break;case"xmlBase":zo(e,w_,"xml:base",o);break;case"xmlLang":zo(e,w_,"xml:lang",o);break;case"xmlSpace":zo(e,w_,"xml:space",o);break;case"is":s!=null&&console.error('Cannot update the "is" prop after it has been initialized.'),A0(e,"is",o);break;case"innerText":case"textContent":break;case"popoverTarget":Jp||o==null||typeof o!=="object"||(Jp=!0,console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.",o));default:!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N"?(r=V_(r),A0(e,r,o)):ds.hasOwnProperty(r)&&o!=null&&typeof o!=="function"&&ko(r,o)}}function Ml(e,a,r,o,n,s){switch(r){case"style":T_(e,o,s);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!=="object"||!("__html"in o))throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");if(r=o.__html,r!=null){if(n.children!=null)throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");e.innerHTML=r}}break;case"children":typeof o==="string"?Ty(e,o):(typeof o==="number"||typeof o==="bigint")&&Ty(e,""+o);break;case"onScroll":o!=null&&(typeof o!=="function"&&ko(r,o),de("scroll",e));break;case"onScrollEnd":o!=null&&(typeof o!=="function"&&ko(r,o),de("scrollend",e));break;case"onClick":o!=null&&(typeof o!=="function"&&ko(r,o),e.onclick=Ro);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(ds.hasOwnProperty(r))o!=null&&typeof o!=="function"&&ko(r,o);else e:{if(r[0]==="o"&&r[1]==="n"&&(n=r.endsWith("Capture"),a=r.slice(2,n?r.length-7:void 0),s=e[Na]||null,s=s!=null?s[r]:null,typeof s==="function"&&e.removeEventListener(a,s,n),typeof o==="function")){typeof s!=="function"&&s!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(a,o,n);break e}r in e?e[r]=o:o===!0?e.setAttribute(r,""):A0(e,r,o)}}}function za(e,a,r){switch(Ol(a,r),a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var o=!1,n=!1,s;for(s in r)if(r.hasOwnProperty(s)){var y=r[s];if(y!=null)switch(s){case"src":o=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");default:Ee(e,a,s,y,r,null)}}n&&Ee(e,a,"srcSet",r.srcSet,r,null),o&&Ee(e,a,"src",r.src,r,null);return;case"input":an("input",r),de("invalid",e);var u=s=y=n=null,m=null,i=null;for(o in r)if(r.hasOwnProperty(o)){var c=r[o];if(c!=null)switch(o){case"name":n=c;break;case"type":y=c;break;case"checked":m=c;break;case"defaultChecked":i=c;break;case"value":s=c;break;case"defaultValue":u=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(a+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:Ee(e,a,o,c,r,null)}}D_(e,r),N_(e,s,u,m,i,y,n,!1);return;case"select":an("select",r),de("invalid",e),o=y=s=null;for(n in r)if(r.hasOwnProperty(n)&&(u=r[n],u!=null))switch(n){case"value":s=u;break;case"defaultValue":y=u;break;case"multiple":o=u;default:Ee(e,a,n,u,r,null)}H_(e,r),a=s,r=y,e.multiple=!!o,a!=null?Xs(e,!!o,a,!1):r!=null&&Xs(e,!!o,r,!0);return;case"textarea":an("textarea",r),de("invalid",e),s=n=o=null;for(y in r)if(r.hasOwnProperty(y)&&(u=r[y],u!=null))switch(y){case"value":o=u;break;case"defaultValue":n=u;break;case"children":s=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");break;default:Ee(e,a,y,u,r,null)}U_(e,r),C_(e,o,n,s);return;case"option":G_(e,r);for(m in r)if(r.hasOwnProperty(m)&&(o=r[m],o!=null))switch(m){case"selected":e.selected=o&&typeof o!=="function"&&typeof o!=="symbol";break;default:Ee(e,a,m,o,r,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(o=0;o<q0.length;o++)de(q0[o],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(i in r)if(r.hasOwnProperty(i)&&(o=r[i],o!=null))switch(i){case"children":case"dangerouslySetInnerHTML":throw Error(a+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");default:Ee(e,a,i,o,r,null)}return;default:if(Vy(a)){for(c in r)r.hasOwnProperty(c)&&(o=r[c],o!==void 0&&Ml(e,a,c,o,r,void 0));return}}for(u in r)r.hasOwnProperty(u)&&(o=r[u],o!=null&&Ee(e,a,u,o,r,null))}function J6(e,a,r,o){switch(Ol(a,o),a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,s=null,y=null,u=null,m=null,i=null,c=null;for(p in r){var w=r[p];if(r.hasOwnProperty(p)&&w!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":m=w;default:o.hasOwnProperty(p)||Ee(e,a,p,null,o,w)}}for(var d in o){var p=o[d];if(w=r[d],o.hasOwnProperty(d)&&(p!=null||w!=null))switch(d){case"type":s=p;break;case"name":n=p;break;case"checked":i=p;break;case"defaultChecked":c=p;break;case"value":y=p;break;case"defaultValue":u=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(a+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:p!==w&&Ee(e,a,d,p,o,w)}}a=r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null,o=o.type==="checkbox"||o.type==="radio"?o.checked!=null:o.value!=null,a||!o||Xp||(console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"),Xp=!0),!a||o||Yp||(console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"),Yp=!0),Li(e,y,u,m,i,c,s,n);return;case"select":p=y=u=d=null;for(s in r)if(m=r[s],r.hasOwnProperty(s)&&m!=null)switch(s){case"value":break;case"multiple":p=m;default:o.hasOwnProperty(s)||Ee(e,a,s,null,o,m)}for(n in o)if(s=o[n],m=r[n],o.hasOwnProperty(n)&&(s!=null||m!=null))switch(n){case"value":d=s;break;case"defaultValue":u=s;break;case"multiple":y=s;default:s!==m&&Ee(e,a,n,s,o,m)}o=u,a=y,r=p,d!=null?Xs(e,!!a,d,!1):!!r!==!!a&&(o!=null?Xs(e,!!a,o,!0):Xs(e,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(u in r)if(n=r[u],r.hasOwnProperty(u)&&n!=null&&!o.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Ee(e,a,u,null,o,n)}for(y in o)if(n=o[y],s=r[y],o.hasOwnProperty(y)&&(n!=null||s!=null))switch(y){case"value":d=n;break;case"defaultValue":p=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");break;default:n!==s&&Ee(e,a,y,n,o,s)}Z_(e,d,p);return;case"option":for(var A in r)if(d=r[A],r.hasOwnProperty(A)&&d!=null&&!o.hasOwnProperty(A))switch(A){case"selected":e.selected=!1;break;default:Ee(e,a,A,null,o,d)}for(m in o)if(d=o[m],p=r[m],o.hasOwnProperty(m)&&d!==p&&(d!=null||p!=null))switch(m){case"selected":e.selected=d&&typeof d!=="function"&&typeof d!=="symbol";break;default:Ee(e,a,m,d,o,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var O in r)d=r[O],r.hasOwnProperty(O)&&d!=null&&!o.hasOwnProperty(O)&&Ee(e,a,O,null,o,d);for(i in o)if(d=o[i],p=r[i],o.hasOwnProperty(i)&&d!==p&&(d!=null||p!=null))switch(i){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(a+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:Ee(e,a,i,d,o,p)}return;default:if(Vy(a)){for(var Ne in r)d=r[Ne],r.hasOwnProperty(Ne)&&d!==void 0&&!o.hasOwnProperty(Ne)&&Ml(e,a,Ne,void 0,o,d);for(c in o)d=o[c],p=r[c],!o.hasOwnProperty(c)||d===p||d===void 0&&p===void 0||Ml(e,a,c,d,o,p);return}}for(var _e in r)d=r[_e],r.hasOwnProperty(_e)&&d!=null&&!o.hasOwnProperty(_e)&&Ee(e,a,_e,null,o,d);for(w in o)d=o[w],p=r[w],!o.hasOwnProperty(w)||d===p||d==null&&p==null||Ee(e,a,w,d,o,p)}function Lw(e){switch(e){case"class":return"className";case"for":return"htmlFor";default:return e}}function Dl(e){var a={};e=e.style;for(var r=0;r<e.length;r++){var o=e[r];a[o]=e.getPropertyValue(o)}return a}function Ww(e,a,r){if(a!=null&&typeof a!=="object")console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");else{var o,n=o="",s;for(s in a)if(a.hasOwnProperty(s)){var y=a[s];y!=null&&typeof y!=="boolean"&&y!==""&&(s.indexOf("--")===0?(Jy(y,s),o+=n+s+":"+(""+y).trim()):typeof y!=="number"||y===0||nq.has(s)?(Jy(y,s),o+=n+s.replace(I1,"-$1").toLowerCase().replace(eq,"-ms-")+":"+(""+y).trim()):o+=n+s.replace(I1,"-$1").toLowerCase().replace(eq,"-ms-")+":"+y+"px",n=";")}o=o||null,a=e.getAttribute("style"),a!==o&&(o=_n(o),_n(a)!==o&&(r.style=Dl(e)))}}function Sr(e,a,r,o,n,s){if(n.delete(r),e=e.getAttribute(r),e===null)switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":return}else if(o!=null)switch(typeof o){case"function":case"symbol":case"boolean":break;default:if(je(o,a),e===""+o)return}wa(a,e,o,s)}function Fw(e,a,r,o,n,s){if(n.delete(r),e=e.getAttribute(r),e===null){switch(typeof o){case"function":case"symbol":return}if(!o)return}else switch(typeof o){case"function":case"symbol":break;default:if(o)return}wa(a,e,o,s)}function Nl(e,a,r,o,n,s){if(n.delete(r),e=e.getAttribute(r),e===null)switch(typeof o){case"undefined":case"function":case"symbol":return}else if(o!=null)switch(typeof o){case"function":case"symbol":break;default:if(je(o,r),e===""+o)return}wa(a,e,o,s)}function Kw(e,a,r,o,n,s){if(n.delete(r),e=e.getAttribute(r),e===null)switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":return;default:if(isNaN(o))return}else if(o!=null)switch(typeof o){case"function":case"symbol":case"boolean":break;default:if(!isNaN(o)&&(je(o,a),e===""+o))return}wa(a,e,o,s)}function Gl(e,a,r,o,n,s){if(n.delete(r),e=e.getAttribute(r),e===null)switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":return}else if(o!=null)switch(typeof o){case"function":case"symbol":case"boolean":break;default:if(je(o,a),r=Iy(""+o),e===r)return}wa(a,e,o,s)}function Tw(e,a,r,o){for(var n={},s=new Set,y=e.attributes,u=0;u<y.length;u++)switch(y[u].name.toLowerCase()){case"value":break;case"checked":break;case"selected":break;default:s.add(y[u].name)}if(Vy(a)){for(var m in r)if(r.hasOwnProperty(m)){var i=r[m];if(i!=null){if(ds.hasOwnProperty(m))typeof i!=="function"&&ko(m,i);else if(r.suppressHydrationWarning!==!0)switch(m){case"children":typeof i!=="string"&&typeof i!=="number"||wa("children",e.textContent,i,n);continue;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":continue;case"dangerouslySetInnerHTML":y=e.innerHTML,i=i?i.__html:void 0,i!=null&&(i=$w(e,i),wa(m,y,i,n));continue;case"style":s.delete(m),Ww(e,i,n);continue;case"offsetParent":case"offsetTop":case"offsetLeft":case"offsetWidth":case"offsetHeight":case"isContentEditable":case"outerText":case"outerHTML":s.delete(m.toLowerCase()),console.error("Assignment to read-only property will result in a no-op: `%s`",m);continue;case"className":s.delete("class"),y=Q_(e,"class",i),wa("className",y,i,n);continue;default:o.context===Fo&&a!=="svg"&&a!=="math"?s.delete(m.toLowerCase()):s.delete(m),y=Q_(e,m,i),wa(m,y,i,n)}}}}else for(i in r)if(r.hasOwnProperty(i)&&(m=r[i],m!=null)){if(ds.hasOwnProperty(i))typeof m!=="function"&&ko(i,m);else if(r.suppressHydrationWarning!==!0)switch(i){case"children":typeof m!=="string"&&typeof m!=="number"||wa("children",e.textContent,m,n);continue;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"value":case"checked":case"selected":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":continue;case"dangerouslySetInnerHTML":y=e.innerHTML,m=m?m.__html:void 0,m!=null&&(m=$w(e,m),y!==m&&(n[i]={__html:y}));continue;case"className":Sr(e,i,"class",m,s,n);continue;case"tabIndex":Sr(e,i,"tabindex",m,s,n);continue;case"style":s.delete(i),Ww(e,m,n);continue;case"multiple":s.delete(i),wa(i,e.multiple,m,n);continue;case"muted":s.delete(i),wa(i,e.muted,m,n);continue;case"autoFocus":s.delete("autofocus"),wa(i,e.autofocus,m,n);continue;case"data":if(a!=="object"){s.delete(i),y=e.getAttribute("data"),wa(i,y,m,n);continue}case"src":case"href":if(!(m!==""||a==="a"&&i==="href"||a==="object"&&i==="data")){i==="src"?console.error('An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',i,i):console.error('An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',i,i);continue}Gl(e,i,i,m,s,n);continue;case"action":case"formAction":if(y=e.getAttribute(i),typeof m==="function"){s.delete(i.toLowerCase()),i==="formAction"?(s.delete("name"),s.delete("formenctype"),s.delete("formmethod"),s.delete("formtarget")):(s.delete("enctype"),s.delete("method"),s.delete("target"));continue}else if(y===sb){s.delete(i.toLowerCase()),wa(i,"function",m,n);continue}Gl(e,i,i.toLowerCase(),m,s,n);continue;case"xlinkHref":Gl(e,i,"xlink:href",m,s,n);continue;case"contentEditable":Nl(e,i,"contenteditable",m,s,n);continue;case"spellCheck":Nl(e,i,"spellcheck",m,s,n);continue;case"draggable":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":Nl(e,i,i,m,s,n);continue;case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":Fw(e,i,i.toLowerCase(),m,s,n);continue;case"capture":case"download":e:{u=e;var c=y=i,w=n;if(s.delete(c),u=u.getAttribute(c),u===null)switch(typeof m){case"undefined":case"function":case"symbol":break e;default:if(m===!1)break e}else if(m!=null)switch(typeof m){case"function":case"symbol":break;case"boolean":if(m===!0&&u==="")break e;break;default:if(je(m,y),u===""+m)break e}wa(y,u,m,w)}continue;case"cols":case"rows":case"size":case"span":e:{if(u=e,c=y=i,w=n,s.delete(c),u=u.getAttribute(c),u===null)switch(typeof m){case"undefined":case"function":case"symbol":case"boolean":break e;default:if(isNaN(m)||1>m)break e}else if(m!=null)switch(typeof m){case"function":case"symbol":case"boolean":break;default:if(!(isNaN(m)||1>m)&&(je(m,y),u===""+m))break e}wa(y,u,m,w)}continue;case"rowSpan":Kw(e,i,"rowspan",m,s,n);continue;case"start":Kw(e,i,i,m,s,n);continue;case"xHeight":Sr(e,i,"x-height",m,s,n);continue;case"xlinkActuate":Sr(e,i,"xlink:actuate",m,s,n);continue;case"xlinkArcrole":Sr(e,i,"xlink:arcrole",m,s,n);continue;case"xlinkRole":Sr(e,i,"xlink:role",m,s,n);continue;case"xlinkShow":Sr(e,i,"xlink:show",m,s,n);continue;case"xlinkTitle":Sr(e,i,"xlink:title",m,s,n);continue;case"xlinkType":Sr(e,i,"xlink:type",m,s,n);continue;case"xmlBase":Sr(e,i,"xml:base",m,s,n);continue;case"xmlLang":Sr(e,i,"xml:lang",m,s,n);continue;case"xmlSpace":Sr(e,i,"xml:space",m,s,n);continue;case"inert":m!==""||Oi[i]||(Oi[i]=!0,console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",i)),Fw(e,i,i,m,s,n);continue;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N"){u=V_(i),y=!1,o.context===Fo&&a!=="svg"&&a!=="math"?s.delete(u.toLowerCase()):(c=i.toLowerCase(),c=$m.hasOwnProperty(c)?$m[c]||null:null,c!==null&&c!==i&&(y=!0,s.delete(c)),s.delete(u));e:if(c=e,w=u,u=m,Wy(w))if(c.hasAttribute(w))c=c.getAttribute(w),je(u,w),u=c===""+u?u:c;else{switch(typeof u){case"function":case"symbol":break e;case"boolean":if(c=w.toLowerCase().slice(0,5),c!=="data-"&&c!=="aria-")break e}u=u===void 0?void 0:null}else u=void 0;y||wa(i,u,m,n)}}}return 0<s.size&&r.suppressHydrationWarning!==!0&&$6(e,s,n),Object.keys(n).length===0?null:n}function L6(e,a){switch(e.length){case 0:return"";case 1:return e[0];case 2:return e[0]+" "+a+" "+e[1];default:return e.slice(0,-1).join(", ")+", "+a+" "+e[e.length-1]}}function Vw(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function W6(){if(typeof performance.getEntriesByType==="function"){for(var e=0,a=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var n=r[o],s=n.transferSize,y=n.initiatorType,u=n.duration;if(s&&u&&Vw(y)){y=0,u=n.responseEnd;for(o+=1;o<r.length;o++){var m=r[o],i=m.startTime;if(i>u)break;var{transferSize:c,initiatorType:w}=m;c&&Vw(w)&&(m=m.responseEnd,y+=c*(m<u?1:(u-i)/(m-i)))}if(--o,a+=8*(s+y)/(n.duration/1000),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==="number")?e:5}function Rm(e){return e.nodeType===9?e:e.ownerDocument}function Iw(e){switch(e){case _y:return Yy;case Xm:return Di;default:return Fo}}function e1(e,a){if(e===Fo)switch(a){case"svg":return Yy;case"math":return Di;default:return Fo}return e===Yy&&a==="foreignObject"?Fo:e}function Bl(e,a){return e==="textarea"||e==="noscript"||typeof a.children==="string"||typeof a.children==="number"||typeof a.children==="bigint"||typeof a.dangerouslySetInnerHTML==="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}function F6(){var e=window.event;if(e&&e.type==="popstate"){if(e===g_)return!1;return g_=e,!0}return g_=null,!1}function fu(){var e=window.event;return e&&e!==g0?e.type:null}function hu(){var e=window.event;return e&&e!==g0?e.timeStamp:-1.1}function K6(e){setTimeout(function(){throw e})}function T6(e,a,r){switch(a){case"button":case"input":case"select":case"textarea":r.autoFocus&&e.focus();break;case"img":r.src?e.src=r.src:r.srcSet&&(e.srcset=r.srcSet)}}function V6(){}function I6(e,a,r,o){J6(e,a,r,o),e[Na]=o}function a1(e){Ty(e,"")}function eg(e,a,r){e.nodeValue=r}function r1(e){if(!e.__reactWarnedAboutChildrenConflict){var a=e[Na]||null;if(a!==null){var r=F(e);r!==null&&(typeof a.children==="string"||typeof a.children==="number"?(e.__reactWarnedAboutChildrenConflict=!0,D(r,function(){console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "children" text content using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.')})):a.dangerouslySetInnerHTML!=null&&(e.__reactWarnedAboutChildrenConflict=!0,D(r,function(){console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "dangerouslySetInnerHTML" using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.')})))}}}function tn(e){return e==="head"}function ag(e,a){e.removeChild(a)}function rg(e,a){(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).removeChild(a)}function o1(e,a){var r=a,o=0;do{var n=r.nextSibling;if(e.removeChild(r),n&&n.nodeType===8)if(r=n.data,r===v0||r===Mi){if(o===0){e.removeChild(n),uy(a);return}o--}else if(r===p0||r===Bn||r===Es||r===Cy||r===xs)o++;else if(r===ub)zu(e.ownerDocument.documentElement);else if(r===ib){r=e.ownerDocument.head,zu(r);for(var s=r.firstChild;s;){var{nextSibling:y,nodeName:u}=s;s[Ou]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&s.rel.toLowerCase()==="stylesheet"||r.removeChild(s),s=y}}else r===mb&&zu(e.ownerDocument.body);r=n}while(r);uy(a)}function n1(e,a){var r=e;e=0;do{var o=r.nextSibling;if(r.nodeType===1?a?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(a?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r===v0)if(e===0)break;else e--;else r!==p0&&r!==Bn&&r!==Es&&r!==Cy||e++;r=o}while(r)}function og(e){n1(e,!0)}function ng(e){e=e.style,typeof e.setProperty==="function"?e.setProperty("display","none","important"):e.display="none"}function sg(e){e.nodeValue=""}function yg(e){n1(e,!1)}function ug(e,a){a=a[kb],a=a!==void 0&&a!==null&&a.hasOwnProperty("display")?a.display:null,e.style.display=a==null||typeof a==="boolean"?"":(""+a).trim()}function mg(e,a){e.nodeValue=a}function Hl(e){var a=e.firstChild;a&&a.nodeType===10&&(a=a.nextSibling);for(;a;){var r=a;switch(a=a.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Hl(r),j(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function ig(e,a,r,o){for(;e.nodeType===1;){var n=r;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(!o)if(a==="input"&&e.type==="hidden"){je(n.name,"name");var s=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;else if(!e[Ou])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;else if(s!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}if(e=mr(e.nextSibling),e===null)break}return null}function kg(e,a,r){if(a==="")return null;for(;e.nodeType!==3;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r)return null;if(e=mr(e.nextSibling),e===null)return null}return e}function s1(e,a){for(;e.nodeType!==8;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a)return null;if(e=mr(e.nextSibling),e===null)return null}return e}function Ul(e){return e.data===Bn||e.data===Es}function Zl(e){return e.data===Cy||e.data===Bn&&e.ownerDocument.readyState!==Wp}function lg(e,a){var r=e.ownerDocument;if(e.data===Es)e._reactRetry=a;else if(e.data!==Bn||r.readyState!==Wp)a();else{var o=function(){a(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function mr(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a===p0||a===Cy||a===Bn||a===Es||a===xs||a===q_||a===Lp)break;if(a===v0||a===Mi)return null}}return e}function y1(e){if(e.nodeType===1){for(var a=e.nodeName.toLowerCase(),r={},o=e.attributes,n=0;n<o.length;n++){var s=o[n];r[Lw(s.name)]=s.name.toLowerCase()==="style"?Dl(e):s.value}return{type:a,props:r}}return e.nodeType===8?e.data===xs?{type:"Activity",props:{}}:{type:"Suspense",props:{}}:e.nodeValue}function u1(e,a,r){return r===null||r[yb]!==!0?(e.nodeValue===a?e=null:(a=_n(a),e=_n(e.nodeValue)===a?null:e.nodeValue),e):null}function Cl(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var r=e.data;if(r===v0||r===Mi){if(a===0)return mr(e.nextSibling);a--}else r!==p0&&r!==Cy&&r!==Bn&&r!==Es&&r!==xs||a++}e=e.nextSibling}return null}function m1(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var r=e.data;if(r===p0||r===Cy||r===Bn||r===Es||r===xs){if(a===0)return e;a--}else r!==v0&&r!==Mi||a++}e=e.previousSibling}return null}function dg(e){uy(e)}function _g(e){uy(e)}function tg(e){uy(e)}function i1(e,a,r,o,n){switch(n&&Ii(e,o.ancestorInfo),a=Rm(r),e){case"html":if(e=a.documentElement,!e)throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");return e;case"head":if(e=a.head,!e)throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");return e;case"body":if(e=a.body,!e)throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");return e;default:throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.")}}function cg(e,a,r,o){if(!r[pn]&&F(r)){var n=r.tagName.toLowerCase();console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.",n,n,n)}switch(e){case"html":case"head":case"body":break;default:console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.")}for(n=r.attributes;n.length;)r.removeAttributeNode(n[0]);za(r,e,a),r[Ra]=o,r[Na]=a}function zu(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);j(e)}function Am(e){return typeof e.getRootNode==="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}function k1(e,a,r){var o=Xy;if(o&&typeof a==="string"&&a){var n=gr(a);n='link[rel="'+e+'"][href="'+n+'"]',typeof r==="string"&&(n+='[crossorigin="'+r+'"]'),ev.has(n)||(ev.add(n),e={rel:e,crossOrigin:r,href:a},o.querySelector(n)===null&&(a=o.createElement("link"),za(a,"link",e),U(a),o.head.appendChild(a)))}}function l1(e,a,r,o){var n=(n=wn.current)?Am(n):null;if(!n)throw Error('"resourceRoot" was expected to exist. This is a bug in React.');switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence==="string"&&typeof r.href==="string"?(r=sy(r.href),a=we(n).hoistableStyles,o=a.get(r),o||(o={type:"style",instance:null,count:0,state:null},a.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href==="string"&&typeof r.precedence==="string"){e=sy(r.href);var s=we(n).hoistableStyles,y=s.get(e);if(!y&&(n=n.ownerDocument||n,y={type:"stylesheet",instance:null,count:0,state:{loading:Os,preload:null}},s.set(e,y),(s=n.querySelector(Ru(e)))&&!s._p&&(y.instance=s,y.state.loading=S0|Qr),!Or.has(e))){var u={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy};Or.set(e,u),s||wg(n,e,u,y.state)}if(a&&o===null)throw r=`

  - `+jm(a)+`
  + `+jm(r),Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key."+r);return y}if(a&&o!==null)throw r=`

  - `+jm(a)+`
  + `+jm(r),Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key."+r);return null;case"script":return a=r.async,r=r.src,typeof r==="string"&&a&&typeof a!=="function"&&typeof a!=="symbol"?(r=yy(r),a=we(n).hoistableScripts,o=a.get(r),o||(o={type:"script",instance:null,count:0,state:null},a.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error('getResource encountered a type it did not expect: "'+e+'". this is a bug in React.')}}function jm(e){var a=0,r="<link";return typeof e.rel==="string"?(a++,r+=' rel="'+e.rel+'"'):Gr.call(e,"rel")&&(a++,r+=' rel="'+(e.rel===null?"null":"invalid type "+typeof e.rel)+'"'),typeof e.href==="string"?(a++,r+=' href="'+e.href+'"'):Gr.call(e,"href")&&(a++,r+=' href="'+(e.href===null?"null":"invalid type "+typeof e.href)+'"'),typeof e.precedence==="string"?(a++,r+=' precedence="'+e.precedence+'"'):Gr.call(e,"precedence")&&(a++,r+=" precedence={"+(e.precedence===null?"null":"invalid type "+typeof e.precedence)+"}"),Object.getOwnPropertyNames(e).length>a&&(r+=" ..."),r+" />"}function sy(e){return'href="'+gr(e)+'"'}function Ru(e){return'link[rel="stylesheet"]['+e+"]"}function d1(e){return se({},e,{"data-precedence":e.precedence,precedence:null})}function wg(e,a,r,o){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?o.loading=S0:(a=e.createElement("link"),o.preload=a,a.addEventListener("load",function(){return o.loading|=S0}),a.addEventListener("error",function(){return o.loading|=Vp}),za(a,"link",r),U(a),e.head.appendChild(a))}function yy(e){return'[src="'+gr(e)+'"]'}function Au(e){return"script[async]"+e}function _1(e,a,r){if(a.count++,a.instance===null)switch(a.type){case"style":var o=e.querySelector('style[data-href~="'+gr(r.href)+'"]');if(o)return a.instance=o,U(o),o;var n=se({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),U(o),za(o,"style",n),xm(o,r.precedence,e),a.instance=o;case"stylesheet":n=sy(r.href);var s=e.querySelector(Ru(n));if(s)return a.state.loading|=Qr,a.instance=s,U(s),s;o=d1(r),(n=Or.get(n))&&Yl(o,n),s=(e.ownerDocument||e).createElement("link"),U(s);var y=s;return y._p=new Promise(function(u,m){y.onload=u,y.onerror=m}),za(s,"link",o),a.state.loading|=Qr,xm(s,r.precedence,e),a.instance=s;case"script":if(s=yy(r.src),n=e.querySelector(Au(s)))return a.instance=n,U(n),n;if(o=r,n=Or.get(s))o=se({},r),Xl(o,n);return e=e.ownerDocument||e,n=e.createElement("script"),U(n),za(n,"link",o),e.head.appendChild(n),a.instance=n;case"void":return null;default:throw Error('acquireResource encountered a resource type it did not expect: "'+a.type+'". this is a bug in React.')}else a.type==="stylesheet"&&(a.state.loading&Qr)===Os&&(o=a.instance,a.state.loading|=Qr,xm(o,r.precedence,e));return a.instance}function xm(e,a,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=o.length?o[o.length-1]:null,s=n,y=0;y<o.length;y++){var u=o[y];if(u.dataset.precedence===a)s=u;else if(s!==n)break}s?s.parentNode.insertBefore(e,s.nextSibling):(a=r.nodeType===9?r.head:r,a.insertBefore(e,a.firstChild))}function Yl(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Xl(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}function t1(e,a,r){if(Ni===null){var o=new Map,n=Ni=new Map;n.set(r,o)}else n=Ni,o=n.get(r),o||(o=new Map,n.set(r,o));if(o.has(e))return o;o.set(e,null),r=r.getElementsByTagName(e);for(n=0;n<r.length;n++){var s=r[n];if(!(s[Ou]||s[Ra]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!==_y){var y=s.getAttribute(a)||"";y=e+y;var u=o.get(y);u?u.push(s):o.set(y,[s])}}return o}function c1(e,a,r){e=e.ownerDocument||e,e.head.insertBefore(r,a==="title"?e.querySelector("head > title"):null)}function qg(e,a,r){var o=!r.ancestorInfo.containerTagInScope;if(r.context===Yy||a.itemProp!=null)return!o||a.itemProp==null||e!=="meta"&&e!=="title"&&e!=="style"&&e!=="link"&&e!=="script"||console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.",e,e),!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!=="string"||typeof a.href!=="string"||a.href===""){o&&console.error('Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.');break}return!0;case"link":if(typeof a.rel!=="string"||typeof a.href!=="string"||a.href===""||a.onLoad||a.onError){if(a.rel==="stylesheet"&&typeof a.precedence==="string"){e=a.href;var{onError:n,disabled:s}=a;r=[],a.onLoad&&r.push("`onLoad`"),n&&r.push("`onError`"),s!=null&&r.push("`disabled`"),n=L6(r,"and"),n+=r.length===1?" prop":" props",s=r.length===1?"an "+n:"the "+n,r.length&&console.error('React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.',e,s,n)}o&&(typeof a.rel!=="string"||typeof a.href!=="string"||a.href===""?console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag"):(a.onError||a.onLoad)&&console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));break}switch(a.rel){case"stylesheet":return e=a.precedence,a=a.disabled,typeof e!=="string"&&o&&console.error('Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.'),typeof e==="string"&&a==null;default:return!0}case"script":if(e=a.async&&typeof a.async!=="function"&&typeof a.async!=="symbol",!e||a.onLoad||a.onError||!a.src||typeof a.src!=="string"){o&&(e?a.onLoad||a.onError?console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."):console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>."):console.error('Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.'));break}return!0;case"noscript":case"template":o&&console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.",e)}return!1}function w1(e){return e.type==="stylesheet"&&(e.state.loading&Ip)===Os?!1:!0}function pg(e,a,r,o){if(r.type==="stylesheet"&&(typeof o.media!=="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&Qr)===Os){if(r.instance===null){var n=sy(o.href),s=a.querySelector(Ru(n));if(s){a=s._p,a!==null&&typeof a==="object"&&typeof a.then==="function"&&(e.count++,e=Em.bind(e),a.then(e,e)),r.state.loading|=Qr,r.instance=s,U(s);return}s=a.ownerDocument||a,o=d1(o),(n=Or.get(n))&&Yl(o,n),s=s.createElement("link"),U(s);var y=s;y._p=new Promise(function(u,m){y.onload=u,y.onerror=m}),za(s,"link",o),r.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,a),(a=r.state.preload)&&(r.state.loading&Ip)===Os&&(e.count++,r=Em.bind(e),a.addEventListener("load",r),a.addEventListener("error",r))}}function vg(e,a){return e.stylesheets&&e.count===0&&Qm(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var o=setTimeout(function(){if(e.stylesheets&&Qm(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},_b+a);0<e.imgBytes&&b_===0&&(b_=125*W6()*cb);var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Qm(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>b_?50:tb)+a);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(n)}}:null}function Em(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Qm(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}function Qm(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gi=new Map,a.forEach(gg,e),Gi=null,Em.call(e))}function gg(e,a){if(!(a.state.loading&Qr)){var r=Gi.get(e);if(r)var o=r.get(P_);else{r=new Map,Gi.set(e,r);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<n.length;s++){var y=n[s];if(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")r.set(y.dataset.precedence,y),o=y}o&&r.set(P_,o)}n=a.instance,y=n.getAttribute("data-precedence"),s=r.get(y)||o,s===o&&r.set(P_,n),r.set(y,n),this.count++,o=Em.bind(this),n.addEventListener("load",o),n.addEventListener("error",o),s?s.parentNode.insertBefore(n,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),a.state.loading|=Qr}}function Sg(e,a,r,o,n,s,y,u,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=Qs,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ys(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ys(0),this.hiddenUpdates=Ys(null),this.identifierPrefix=o,this.onUncaughtError=n,this.onCaughtError=s,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.incompleteTransitions=new Map,this.passiveEffectDuration=this.effectDuration=-0,this.memoizedUpdaters=new Set,e=this.pendingUpdatersLaneMap=[];for(a=0;31>a;a++)e.push(new Set);this._debugRootType=r?"hydrateRoot()":"createRoot()"}function q1(e,a,r,o,n,s,y,u,m,i,c,w){return e=new Sg(e,a,r,y,m,i,c,w,u),a=US,s===!0&&(a|=Oa|Hr),a|=I,s=M(3,null,null,a),e.current=s,s.stateNode=e,a=pk(),ss(a),e.pooledCache=a,ss(a),s.memoizedState={element:o,isDehydrated:r,cache:a},Pk(s),e}function p1(e){if(!e)return bn;return e=bn,e}function $l(e,a,r,o,n,s){if(Qa&&typeof Qa.onScheduleFiberRoot==="function")try{Qa.onScheduleFiberRoot(ly,o,r)}catch(y){co||(co=!0,console.error("React instrumentation encountered an error: %o",y))}n=p1(n),o.context===null?o.context=n:o.pendingContext=n,to&&kr!==null&&!nv&&(nv=!0,console.error(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`,Q(kr)||"Unknown")),o=yn(a),o.payload={element:r},s=s===void 0?null:s,s!==null&&(typeof s!=="function"&&console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.",s),o.callback=s),r=un(e,o,a),r!==null&&(Vr(a,"root.render()",null),Fe(r,e,a),mu(r,e,a))}function v1(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<a?r:a}}function Jl(e,a){v1(e,a),(e=e.alternate)&&v1(e,a)}function g1(e){if(e.tag===13||e.tag===31){var a=Ea(e,67108864);a!==null&&Fe(a,e,67108864),Jl(e,67108864)}}function S1(e){if(e.tag===13||e.tag===31){var a=ur(e);a=Kn(a);var r=Ea(e,a);r!==null&&Fe(r,e,a),Jl(e,a)}}function bg(){return kr}function Pg(e,a,r,o){var n=S.T;S.T=null;var s=Se.p;try{Se.p=lr,Ll(e,a,r,o)}finally{Se.p=s,S.T=n}}function fg(e,a,r,o){var n=S.T;S.T=null;var s=Se.p;try{Se.p=Br,Ll(e,a,r,o)}finally{Se.p=s,S.T=n}}function Ll(e,a,r,o){if(Hi){var n=Wl(o);if(n===null)Ql(e,a,o,Ui,r),P1(e,o);else if(hg(n,e,a,r,o))o.stopPropagation();else if(P1(e,o),a&4&&-1<qb.indexOf(e)){for(;n!==null;){var s=F(n);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var y=Wr(s.pendingLanes);if(y!==0){var u=s;u.pendingLanes|=2;for(u.entangledLanes|=2;y;){var m=1<<31-Da(y);u.entanglements[1]|=m,y&=~m}io(s),(ce&(da|cr))===ga&&(bi=qa()+Qp,bu(0,!1))}}break;case 31:case 13:u=Ea(s,2),u!==null&&Fe(u,s,2),ry(),Jl(s,2)}if(s=Wl(o),s===null&&Ql(e,a,o,Ui,r),s===n)break;n=s}n!==null&&o.stopPropagation()}else Ql(e,a,o,null,r)}}function Wl(e){return e=ek(e),Fl(e)}function Fl(e){if(Ui=null,e=N(e),e!==null){var a=Ta(e);if(a===null)e=null;else{var r=a.tag;if(r===13){if(e=Va(a),e!==null)return e;e=null}else if(r===31){if(e=ba(a),e!==null)return e;e=null}else if(r===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Ui=e,null}function b1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return lr;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return Br;case"message":switch(Mg()){case md:return lr;case id:return Br;case ky:case Dg:return qo;case kd:return Cm;default:return qo}default:return qo}}function P1(e,a){switch(e){case"focusin":case"focusout":Hn=null;break;case"dragenter":case"dragleave":Un=null;break;case"mouseover":case"mouseout":Zn=null;break;case"pointerover":case"pointerout":P0.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":f0.delete(a.pointerId)}}function ju(e,a,r,o,n,s){if(e===null||e.nativeEvent!==s)return e={blockedOn:a,domEventName:r,eventSystemFlags:o,nativeEvent:s,targetContainers:[n]},a!==null&&(a=F(a),a!==null&&g1(a)),e;return e.eventSystemFlags|=o,a=e.targetContainers,n!==null&&a.indexOf(n)===-1&&a.push(n),e}function hg(e,a,r,o,n){switch(a){case"focusin":return Hn=ju(Hn,e,a,r,o,n),!0;case"dragenter":return Un=ju(Un,e,a,r,o,n),!0;case"mouseover":return Zn=ju(Zn,e,a,r,o,n),!0;case"pointerover":var s=n.pointerId;return P0.set(s,ju(P0.get(s)||null,e,a,r,o,n)),!0;case"gotpointercapture":return s=n.pointerId,f0.set(s,ju(f0.get(s)||null,e,a,r,o,n)),!0}return!1}function f1(e){var a=N(e.target);if(a!==null){var r=Ta(a);if(r!==null){if(a=r.tag,a===13){if(a=Va(r),a!==null){e.blockedOn=a,h(e.priority,function(){S1(r)});return}}else if(a===31){if(a=ba(r),a!==null){e.blockedOn=a,h(e.priority,function(){S1(r)});return}}else if(a===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Om(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var r=Wl(e.nativeEvent);if(r===null){r=e.nativeEvent;var o=new r.constructor(r.type,r),n=o;Mu!==null&&console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."),Mu=n,r.target.dispatchEvent(o),Mu===null&&console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."),Mu=null}else return a=F(r),a!==null&&g1(a),e.blockedOn=r,!1;a.shift()}return!0}function h1(e,a,r){Om(e)&&r.delete(a)}function zg(){f_=!1,Hn!==null&&Om(Hn)&&(Hn=null),Un!==null&&Om(Un)&&(Un=null),Zn!==null&&Om(Zn)&&(Zn=null),P0.forEach(h1),f0.forEach(h1)}function Mm(e,a){e.blockedOn===a&&(e.blockedOn=null,f_||(f_=!0,qe.unstable_scheduleCallback(qe.unstable_NormalPriority,zg)))}function z1(e){Zi!==e&&(Zi=e,qe.unstable_scheduleCallback(qe.unstable_NormalPriority,function(){Zi===e&&(Zi=null);for(var a=0;a<e.length;a+=3){var r=e[a],o=e[a+1],n=e[a+2];if(typeof o!=="function")if(Fl(o||r)===null)continue;else break;var s=F(r);s!==null&&(e.splice(a,3),a-=3,r={pending:!0,data:n,method:r.method,action:o},Object.freeze(r),Fk(s,r,o,n))}}))}function uy(e){function a(m){return Mm(m,e)}Hn!==null&&Mm(Hn,e),Un!==null&&Mm(Un,e),Zn!==null&&Mm(Zn,e),P0.forEach(a),f0.forEach(a);for(var r=0;r<Cn.length;r++){var o=Cn[r];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Cn.length&&(r=Cn[0],r.blockedOn===null);)f1(r),r.blockedOn===null&&Cn.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var n=r[o],s=r[o+1],y=n[Na]||null;if(typeof s==="function")y||z1(r);else if(y){var u=null;if(s&&s.hasAttribute("formAction")){if(n=s,y=s[Na]||null)u=y.formAction;else if(Fl(n)!==null)continue}else u=y.action;typeof u==="function"?r[o+1]=u:(r.splice(o,3),o-=3),z1(r)}}}function R1(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(y){return n=y})},focusReset:"manual",scroll:"manual"})}function a(){n!==null&&(n(),n=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var o=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),n!==null&&(n(),n=null)}}}function Kl(e){this._internalRoot=e}function Dm(e){this._internalRoot=e}function A1(e){e[pn]&&(e._reactRootContainer?console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported."):console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."))}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var se=Object.assign,Rg=Symbol.for("react.element"),lo=Symbol.for("react.transitional.element"),my=Symbol.for("react.portal"),iy=Symbol.for("react.fragment"),Nm=Symbol.for("react.strict_mode"),Tl=Symbol.for("react.profiler"),Vl=Symbol.for("react.consumer"),_o=Symbol.for("react.context"),xu=Symbol.for("react.forward_ref"),Il=Symbol.for("react.suspense"),ed=Symbol.for("react.suspense_list"),Gm=Symbol.for("react.memo"),ir=Symbol.for("react.lazy"),ad=Symbol.for("react.activity"),Ag=Symbol.for("react.memo_cache_sentinel"),j1=Symbol.iterator,jg=Symbol.for("react.client.reference"),ka=Array.isArray,S=$y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Se=z_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xg=Object.freeze({pending:!1,data:null,method:null,action:null}),rd=[],od=[],Do=-1,cn=aa(null),Eu=aa(null),wn=aa(null),Bm=aa(null),Qu=0,x1,E1,Q1,O1,M1,D1,N1;P.__reactDisabledLog=!0;var nd,G1,sd=!1,yd=new(typeof WeakMap==="function"?WeakMap:Map),kr=null,to=!1,Gr=Object.prototype.hasOwnProperty,ud=qe.unstable_scheduleCallback,Eg=qe.unstable_cancelCallback,Qg=qe.unstable_shouldYield,Og=qe.unstable_requestPaint,qa=qe.unstable_now,Mg=qe.unstable_getCurrentPriorityLevel,md=qe.unstable_ImmediatePriority,id=qe.unstable_UserBlockingPriority,ky=qe.unstable_NormalPriority,Dg=qe.unstable_LowPriority,kd=qe.unstable_IdlePriority,Ng=qe.log,Gg=qe.unstable_setDisableYieldValue,ly=null,Qa=null,co=!1,wo=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u",Da=Math.clz32?Math.clz32:z0,Bg=Math.log,Hg=Math.LN2,Hm=256,Um=262144,Zm=4194304,lr=2,Br=8,qo=32,Cm=268435456,qn=Math.random().toString(36).slice(2),Ra="__reactFiber$"+qn,Na="__reactProps$"+qn,pn="__reactContainer$"+qn,ld="__reactEvents$"+qn,Ug="__reactListeners$"+qn,Zg="__reactHandles$"+qn,B1="__reactResources$"+qn,Ou="__reactMarker$"+qn,H1=new Set,ds={},dd={},Cg={button:!0,checkbox:!0,image:!0,hidden:!0,radio:!0,reset:!0,submit:!0},Yg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),U1={},Z1={},Xg=/[\n"\\]/g,C1=!1,Y1=!1,X1=!1,$1=!1,J1=!1,L1=!1,W1=["value","defaultValue"],F1=!1,K1=/["'&<>\n\t]|^\s|\s$/,$g="address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "),T1="applet caption html table td th marquee object template foreignObject desc title".split(" "),Jg=T1.concat(["button"]),Lg="dd dt li option optgroup p rp rt".split(" "),V1={current:null,formTag:null,aTagInScope:null,buttonTagInScope:null,nobrTagInScope:null,pTagInButtonScope:null,listItemTagAutoclosing:null,dlItemTagAutoclosing:null,containerTagInScope:null,implicitRootScope:!1},Ym={},_d={animation:"animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),background:"backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),backgroundPosition:["backgroundPositionX","backgroundPositionY"],border:"borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),borderBlockEnd:["borderBlockEndColor","borderBlockEndStyle","borderBlockEndWidth"],borderBlockStart:["borderBlockStartColor","borderBlockStartStyle","borderBlockStartWidth"],borderBottom:["borderBottomColor","borderBottomStyle","borderBottomWidth"],borderColor:["borderBottomColor","borderLeftColor","borderRightColor","borderTopColor"],borderImage:["borderImageOutset","borderImageRepeat","borderImageSlice","borderImageSource","borderImageWidth"],borderInlineEnd:["borderInlineEndColor","borderInlineEndStyle","borderInlineEndWidth"],borderInlineStart:["borderInlineStartColor","borderInlineStartStyle","borderInlineStartWidth"],borderLeft:["borderLeftColor","borderLeftStyle","borderLeftWidth"],borderRadius:["borderBottomLeftRadius","borderBottomRightRadius","borderTopLeftRadius","borderTopRightRadius"],borderRight:["borderRightColor","borderRightStyle","borderRightWidth"],borderStyle:["borderBottomStyle","borderLeftStyle","borderRightStyle","borderTopStyle"],borderTop:["borderTopColor","borderTopStyle","borderTopWidth"],borderWidth:["borderBottomWidth","borderLeftWidth","borderRightWidth","borderTopWidth"],columnRule:["columnRuleColor","columnRuleStyle","columnRuleWidth"],columns:["columnCount","columnWidth"],flex:["flexBasis","flexGrow","flexShrink"],flexFlow:["flexDirection","flexWrap"],font:"fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),fontVariant:"fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),gap:["columnGap","rowGap"],grid:"gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),gridArea:["gridColumnEnd","gridColumnStart","gridRowEnd","gridRowStart"],gridColumn:["gridColumnEnd","gridColumnStart"],gridColumnGap:["columnGap"],gridGap:["columnGap","rowGap"],gridRow:["gridRowEnd","gridRowStart"],gridRowGap:["rowGap"],gridTemplate:["gridTemplateAreas","gridTemplateColumns","gridTemplateRows"],listStyle:["listStyleImage","listStylePosition","listStyleType"],margin:["marginBottom","marginLeft","marginRight","marginTop"],marker:["markerEnd","markerMid","markerStart"],mask:"maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),maskPosition:["maskPositionX","maskPositionY"],outline:["outlineColor","outlineStyle","outlineWidth"],overflow:["overflowX","overflowY"],padding:["paddingBottom","paddingLeft","paddingRight","paddingTop"],placeContent:["alignContent","justifyContent"],placeItems:["alignItems","justifyItems"],placeSelf:["alignSelf","justifySelf"],textDecoration:["textDecorationColor","textDecorationLine","textDecorationStyle"],textEmphasis:["textEmphasisColor","textEmphasisStyle"],transition:["transitionDelay","transitionDuration","transitionProperty","transitionTimingFunction"],wordWrap:["overflowWrap"]},I1=/([A-Z])/g,eq=/^ms-/,Wg=/^(?:webkit|moz|o)[A-Z]/,Fg=/^-ms-/,Kg=/-(.)/g,aq=/;\s*$/,dy={},td={},rq=!1,oq=!1,nq=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")),Xm="http://www.w3.org/1998/Math/MathML",_y="http://www.w3.org/2000/svg",Tg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$m={accept:"accept",acceptcharset:"acceptCharset","accept-charset":"acceptCharset",accesskey:"accessKey",action:"action",allowfullscreen:"allowFullScreen",alt:"alt",as:"as",async:"async",autocapitalize:"autoCapitalize",autocomplete:"autoComplete",autocorrect:"autoCorrect",autofocus:"autoFocus",autoplay:"autoPlay",autosave:"autoSave",capture:"capture",cellpadding:"cellPadding",cellspacing:"cellSpacing",challenge:"challenge",charset:"charSet",checked:"checked",children:"children",cite:"cite",class:"className",classid:"classID",classname:"className",cols:"cols",colspan:"colSpan",content:"content",contenteditable:"contentEditable",contextmenu:"contextMenu",controls:"controls",controlslist:"controlsList",coords:"coords",crossorigin:"crossOrigin",dangerouslysetinnerhtml:"dangerouslySetInnerHTML",data:"data",datetime:"dateTime",default:"default",defaultchecked:"defaultChecked",defaultvalue:"defaultValue",defer:"defer",dir:"dir",disabled:"disabled",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback",download:"download",draggable:"draggable",enctype:"encType",enterkeyhint:"enterKeyHint",fetchpriority:"fetchPriority",for:"htmlFor",form:"form",formmethod:"formMethod",formaction:"formAction",formenctype:"formEncType",formnovalidate:"formNoValidate",formtarget:"formTarget",frameborder:"frameBorder",headers:"headers",height:"height",hidden:"hidden",high:"high",href:"href",hreflang:"hrefLang",htmlfor:"htmlFor",httpequiv:"httpEquiv","http-equiv":"httpEquiv",icon:"icon",id:"id",imagesizes:"imageSizes",imagesrcset:"imageSrcSet",inert:"inert",innerhtml:"innerHTML",inputmode:"inputMode",integrity:"integrity",is:"is",itemid:"itemID",itemprop:"itemProp",itemref:"itemRef",itemscope:"itemScope",itemtype:"itemType",keyparams:"keyParams",keytype:"keyType",kind:"kind",label:"label",lang:"lang",list:"list",loop:"loop",low:"low",manifest:"manifest",marginwidth:"marginWidth",marginheight:"marginHeight",max:"max",maxlength:"maxLength",media:"media",mediagroup:"mediaGroup",method:"method",min:"min",minlength:"minLength",multiple:"multiple",muted:"muted",name:"name",nomodule:"noModule",nonce:"nonce",novalidate:"noValidate",open:"open",optimum:"optimum",pattern:"pattern",placeholder:"placeholder",playsinline:"playsInline",poster:"poster",preload:"preload",profile:"profile",radiogroup:"radioGroup",readonly:"readOnly",referrerpolicy:"referrerPolicy",rel:"rel",required:"required",reversed:"reversed",role:"role",rows:"rows",rowspan:"rowSpan",sandbox:"sandbox",scope:"scope",scoped:"scoped",scrolling:"scrolling",seamless:"seamless",selected:"selected",shape:"shape",size:"size",sizes:"sizes",span:"span",spellcheck:"spellCheck",src:"src",srcdoc:"srcDoc",srclang:"srcLang",srcset:"srcSet",start:"start",step:"step",style:"style",summary:"summary",tabindex:"tabIndex",target:"target",title:"title",type:"type",usemap:"useMap",value:"value",width:"width",wmode:"wmode",wrap:"wrap",about:"about",accentheight:"accentHeight","accent-height":"accentHeight",accumulate:"accumulate",additive:"additive",alignmentbaseline:"alignmentBaseline","alignment-baseline":"alignmentBaseline",allowreorder:"allowReorder",alphabetic:"alphabetic",amplitude:"amplitude",arabicform:"arabicForm","arabic-form":"arabicForm",ascent:"ascent",attributename:"attributeName",attributetype:"attributeType",autoreverse:"autoReverse",azimuth:"azimuth",basefrequency:"baseFrequency",baselineshift:"baselineShift","baseline-shift":"baselineShift",baseprofile:"baseProfile",bbox:"bbox",begin:"begin",bias:"bias",by:"by",calcmode:"calcMode",capheight:"capHeight","cap-height":"capHeight",clip:"clip",clippath:"clipPath","clip-path":"clipPath",clippathunits:"clipPathUnits",cliprule:"clipRule","clip-rule":"clipRule",color:"color",colorinterpolation:"colorInterpolation","color-interpolation":"colorInterpolation",colorinterpolationfilters:"colorInterpolationFilters","color-interpolation-filters":"colorInterpolationFilters",colorprofile:"colorProfile","color-profile":"colorProfile",colorrendering:"colorRendering","color-rendering":"colorRendering",contentscripttype:"contentScriptType",contentstyletype:"contentStyleType",cursor:"cursor",cx:"cx",cy:"cy",d:"d",datatype:"datatype",decelerate:"decelerate",descent:"descent",diffuseconstant:"diffuseConstant",direction:"direction",display:"display",divisor:"divisor",dominantbaseline:"dominantBaseline","dominant-baseline":"dominantBaseline",dur:"dur",dx:"dx",dy:"dy",edgemode:"edgeMode",elevation:"elevation",enablebackground:"enableBackground","enable-background":"enableBackground",end:"end",exponent:"exponent",externalresourcesrequired:"externalResourcesRequired",fill:"fill",fillopacity:"fillOpacity","fill-opacity":"fillOpacity",fillrule:"fillRule","fill-rule":"fillRule",filter:"filter",filterres:"filterRes",filterunits:"filterUnits",floodopacity:"floodOpacity","flood-opacity":"floodOpacity",floodcolor:"floodColor","flood-color":"floodColor",focusable:"focusable",fontfamily:"fontFamily","font-family":"fontFamily",fontsize:"fontSize","font-size":"fontSize",fontsizeadjust:"fontSizeAdjust","font-size-adjust":"fontSizeAdjust",fontstretch:"fontStretch","font-stretch":"fontStretch",fontstyle:"fontStyle","font-style":"fontStyle",fontvariant:"fontVariant","font-variant":"fontVariant",fontweight:"fontWeight","font-weight":"fontWeight",format:"format",from:"from",fx:"fx",fy:"fy",g1:"g1",g2:"g2",glyphname:"glyphName","glyph-name":"glyphName",glyphorientationhorizontal:"glyphOrientationHorizontal","glyph-orientation-horizontal":"glyphOrientationHorizontal",glyphorientationvertical:"glyphOrientationVertical","glyph-orientation-vertical":"glyphOrientationVertical",glyphref:"glyphRef",gradienttransform:"gradientTransform",gradientunits:"gradientUnits",hanging:"hanging",horizadvx:"horizAdvX","horiz-adv-x":"horizAdvX",horizoriginx:"horizOriginX","horiz-origin-x":"horizOriginX",ideographic:"ideographic",imagerendering:"imageRendering","image-rendering":"imageRendering",in2:"in2",in:"in",inlist:"inlist",intercept:"intercept",k1:"k1",k2:"k2",k3:"k3",k4:"k4",k:"k",kernelmatrix:"kernelMatrix",kernelunitlength:"kernelUnitLength",kerning:"kerning",keypoints:"keyPoints",keysplines:"keySplines",keytimes:"keyTimes",lengthadjust:"lengthAdjust",letterspacing:"letterSpacing","letter-spacing":"letterSpacing",lightingcolor:"lightingColor","lighting-color":"lightingColor",limitingconeangle:"limitingConeAngle",local:"local",markerend:"markerEnd","marker-end":"markerEnd",markerheight:"markerHeight",markermid:"markerMid","marker-mid":"markerMid",markerstart:"markerStart","marker-start":"markerStart",markerunits:"markerUnits",markerwidth:"markerWidth",mask:"mask",maskcontentunits:"maskContentUnits",maskunits:"maskUnits",mathematical:"mathematical",mode:"mode",numoctaves:"numOctaves",offset:"offset",opacity:"opacity",operator:"operator",order:"order",orient:"orient",orientation:"orientation",origin:"origin",overflow:"overflow",overlineposition:"overlinePosition","overline-position":"overlinePosition",overlinethickness:"overlineThickness","overline-thickness":"overlineThickness",paintorder:"paintOrder","paint-order":"paintOrder",panose1:"panose1","panose-1":"panose1",pathlength:"pathLength",patterncontentunits:"patternContentUnits",patterntransform:"patternTransform",patternunits:"patternUnits",pointerevents:"pointerEvents","pointer-events":"pointerEvents",points:"points",pointsatx:"pointsAtX",pointsaty:"pointsAtY",pointsatz:"pointsAtZ",popover:"popover",popovertarget:"popoverTarget",popovertargetaction:"popoverTargetAction",prefix:"prefix",preservealpha:"preserveAlpha",preserveaspectratio:"preserveAspectRatio",primitiveunits:"primitiveUnits",property:"property",r:"r",radius:"radius",refx:"refX",refy:"refY",renderingintent:"renderingIntent","rendering-intent":"renderingIntent",repeatcount:"repeatCount",repeatdur:"repeatDur",requiredextensions:"requiredExtensions",requiredfeatures:"requiredFeatures",resource:"resource",restart:"restart",result:"result",results:"results",rotate:"rotate",rx:"rx",ry:"ry",scale:"scale",security:"security",seed:"seed",shaperendering:"shapeRendering","shape-rendering":"shapeRendering",slope:"slope",spacing:"spacing",specularconstant:"specularConstant",specularexponent:"specularExponent",speed:"speed",spreadmethod:"spreadMethod",startoffset:"startOffset",stddeviation:"stdDeviation",stemh:"stemh",stemv:"stemv",stitchtiles:"stitchTiles",stopcolor:"stopColor","stop-color":"stopColor",stopopacity:"stopOpacity","stop-opacity":"stopOpacity",strikethroughposition:"strikethroughPosition","strikethrough-position":"strikethroughPosition",strikethroughthickness:"strikethroughThickness","strikethrough-thickness":"strikethroughThickness",string:"string",stroke:"stroke",strokedasharray:"strokeDasharray","stroke-dasharray":"strokeDasharray",strokedashoffset:"strokeDashoffset","stroke-dashoffset":"strokeDashoffset",strokelinecap:"strokeLinecap","stroke-linecap":"strokeLinecap",strokelinejoin:"strokeLinejoin","stroke-linejoin":"strokeLinejoin",strokemiterlimit:"strokeMiterlimit","stroke-miterlimit":"strokeMiterlimit",strokewidth:"strokeWidth","stroke-width":"strokeWidth",strokeopacity:"strokeOpacity","stroke-opacity":"strokeOpacity",suppresscontenteditablewarning:"suppressContentEditableWarning",suppresshydrationwarning:"suppressHydrationWarning",surfacescale:"surfaceScale",systemlanguage:"systemLanguage",tablevalues:"tableValues",targetx:"targetX",targety:"targetY",textanchor:"textAnchor","text-anchor":"textAnchor",textdecoration:"textDecoration","text-decoration":"textDecoration",textlength:"textLength",textrendering:"textRendering","text-rendering":"textRendering",to:"to",transform:"transform",transformorigin:"transformOrigin","transform-origin":"transformOrigin",typeof:"typeof",u1:"u1",u2:"u2",underlineposition:"underlinePosition","underline-position":"underlinePosition",underlinethickness:"underlineThickness","underline-thickness":"underlineThickness",unicode:"unicode",unicodebidi:"unicodeBidi","unicode-bidi":"unicodeBidi",unicoderange:"unicodeRange","unicode-range":"unicodeRange",unitsperem:"unitsPerEm","units-per-em":"unitsPerEm",unselectable:"unselectable",valphabetic:"vAlphabetic","v-alphabetic":"vAlphabetic",values:"values",vectoreffect:"vectorEffect","vector-effect":"vectorEffect",version:"version",vertadvy:"vertAdvY","vert-adv-y":"vertAdvY",vertoriginx:"vertOriginX","vert-origin-x":"vertOriginX",vertoriginy:"vertOriginY","vert-origin-y":"vertOriginY",vhanging:"vHanging","v-hanging":"vHanging",videographic:"vIdeographic","v-ideographic":"vIdeographic",viewbox:"viewBox",viewtarget:"viewTarget",visibility:"visibility",vmathematical:"vMathematical","v-mathematical":"vMathematical",vocab:"vocab",widths:"widths",wordspacing:"wordSpacing","word-spacing":"wordSpacing",writingmode:"writingMode","writing-mode":"writingMode",x1:"x1",x2:"x2",x:"x",xchannelselector:"xChannelSelector",xheight:"xHeight","x-height":"xHeight",xlinkactuate:"xlinkActuate","xlink:actuate":"xlinkActuate",xlinkarcrole:"xlinkArcrole","xlink:arcrole":"xlinkArcrole",xlinkhref:"xlinkHref","xlink:href":"xlinkHref",xlinkrole:"xlinkRole","xlink:role":"xlinkRole",xlinkshow:"xlinkShow","xlink:show":"xlinkShow",xlinktitle:"xlinkTitle","xlink:title":"xlinkTitle",xlinktype:"xlinkType","xlink:type":"xlinkType",xmlbase:"xmlBase","xml:base":"xmlBase",xmllang:"xmlLang","xml:lang":"xmlLang",xmlns:"xmlns","xml:space":"xmlSpace",xmlnsxlink:"xmlnsXlink","xmlns:xlink":"xmlnsXlink",xmlspace:"xmlSpace",y1:"y1",y2:"y2",y:"y",ychannelselector:"yChannelSelector",z:"z",zoomandpan:"zoomAndPan"},sq={"aria-current":0,"aria-description":0,"aria-details":0,"aria-disabled":0,"aria-hidden":0,"aria-invalid":0,"aria-keyshortcuts":0,"aria-label":0,"aria-roledescription":0,"aria-autocomplete":0,"aria-checked":0,"aria-expanded":0,"aria-haspopup":0,"aria-level":0,"aria-modal":0,"aria-multiline":0,"aria-multiselectable":0,"aria-orientation":0,"aria-placeholder":0,"aria-pressed":0,"aria-readonly":0,"aria-required":0,"aria-selected":0,"aria-sort":0,"aria-valuemax":0,"aria-valuemin":0,"aria-valuenow":0,"aria-valuetext":0,"aria-atomic":0,"aria-busy":0,"aria-live":0,"aria-relevant":0,"aria-dropeffect":0,"aria-grabbed":0,"aria-activedescendant":0,"aria-colcount":0,"aria-colindex":0,"aria-colspan":0,"aria-controls":0,"aria-describedby":0,"aria-errormessage":0,"aria-flowto":0,"aria-labelledby":0,"aria-owns":0,"aria-posinset":0,"aria-rowcount":0,"aria-rowindex":0,"aria-rowspan":0,"aria-setsize":0,"aria-braillelabel":0,"aria-brailleroledescription":0,"aria-colindextext":0,"aria-rowindextext":0},ty={},Vg=RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ig=RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yq=!1,Ga={},uq=/^on./,eS=/^on[^A-Z]/,aS=RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rS=RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),oS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i,Mu=null,cy=null,wy=null,cd=!1,po=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wd=!1;if(po)try{var Du={};Object.defineProperty(Du,"passive",{get:function(){wd=!0}}),window.addEventListener("test",Du,Du),window.removeEventListener("test",Du,Du)}catch(e){wd=!1}var vn=null,qd=null,Jm=null,_s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lm=Ya(_s),Nu=se({},_s,{view:0,detail:0}),nS=Ya(Nu),pd,vd,Gu,Wm=se({},Nu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ak,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;return e!==Gu&&(Gu&&e.type==="mousemove"?(pd=e.screenX-Gu.screenX,vd=e.screenY-Gu.screenY):vd=pd=0,Gu=e),pd},movementY:function(e){return"movementY"in e?e.movementY:vd}}),mq=Ya(Wm),sS=se({},Wm,{dataTransfer:0}),yS=Ya(sS),uS=se({},Nu,{relatedTarget:0}),gd=Ya(uS),mS=se({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),iS=Ya(mS),kS=se({},_s,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),lS=Ya(kS),dS=se({},_s,{data:0}),iq=Ya(dS),_S=iq,tS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"},qS=se({},Nu,{key:function(e){if(e.key){var a=tS[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=O0(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ak,charCode:function(e){return e.type==="keypress"?O0(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?O0(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pS=Ya(qS),vS=se({},Wm,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kq=Ya(vS),gS=se({},Nu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ak}),SS=Ya(gS),bS=se({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),PS=Ya(bS),fS=se({},Wm,{deltaX:function(e){return"deltaX"in e?e.deltaX:("wheelDeltaX"in e)?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:("wheelDeltaY"in e)?-e.wheelDeltaY:("wheelDelta"in e)?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hS=Ya(fS),zS=se({},_s,{newState:0,oldState:0}),RS=Ya(zS),AS=[9,13,27,32],lq=229,Sd=po&&"CompositionEvent"in window,Bu=null;po&&"documentMode"in document&&(Bu=document.documentMode);var jS=po&&"TextEvent"in window&&!Bu,dq=po&&(!Sd||Bu&&8<Bu&&11>=Bu),_q=32,tq=String.fromCharCode(_q),cq=!1,qy=!1,xS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0},Hu=null,Uu=null,wq=!1;po&&(wq=Tv("input")&&(!document.documentMode||9<document.documentMode));var Ba=typeof Object.is==="function"?Object.is:o6,ES=po&&"documentMode"in document&&11>=document.documentMode,py=null,bd=null,Zu=null,Pd=!1,vy={animationend:Vn("Animation","AnimationEnd"),animationiteration:Vn("Animation","AnimationIteration"),animationstart:Vn("Animation","AnimationStart"),transitionrun:Vn("Transition","TransitionRun"),transitionstart:Vn("Transition","TransitionStart"),transitioncancel:Vn("Transition","TransitionCancel"),transitionend:Vn("Transition","TransitionEnd")},fd={},qq={};po&&(qq=document.createElement("div").style,("AnimationEvent"in window)||(delete vy.animationend.animation,delete vy.animationiteration.animation,delete vy.animationstart.animation),("TransitionEvent"in window)||delete vy.transitionend.transition);var pq=In("animationend"),vq=In("animationiteration"),gq=In("animationstart"),QS=In("transitionrun"),OS=In("transitionstart"),MS=In("transitioncancel"),Sq=In("transitionend"),bq=new Map,hd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hd.push("scrollEnd");var Pq=0;if(typeof performance==="object"&&typeof performance.now==="function")var DS=performance,fq=function(){return DS.now()};else{var NS=Date;fq=function(){return NS.now()}}var zd=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},GS="This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.",Fm=0,Rd=1,Ad=2,jd=3,Km="– ",Tm="+ ",hq="  ",Ue=typeof console<"u"&&typeof console.timeStamp==="function"&&typeof performance<"u"&&typeof performance.measure==="function",br="Components ⚛",ye="Scheduler ⚛",ue="Blocking",gn=!1,No={color:"primary",properties:null,tooltipText:"",track:br},Sn={start:-0,end:-0,detail:{devtools:No}},BS=["Changed Props",""],zq="This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.",HS=["Changed Props",zq],Cu=1,Go=2,Pr=[],gy=0,xd=0,bn={};Object.freeze(bn);var fr=null,Sy=null,$=0,US=1,I=2,Oa=8,Hr=16,ZS=32,Rq=!1;try{var Aq=Object.preventExtensions({})}catch(e){Rq=!0}var Ed=new WeakMap,by=[],Py=0,Vm=null,Yu=0,hr=[],zr=0,ts=null,Bo=1,Ho="",Aa=null,Ze=null,ie=!1,vo=!1,dr=null,Pn=null,Rr=!1,Qd=Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."),Od=aa(null),Md=aa(null),jq={},Im=null,fy=null,hy=!1,CS=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(r,o){e.push(o)}};this.abort=function(){a.aborted=!0,e.forEach(function(r){return r()})}},YS=qe.unstable_scheduleCallback,XS=qe.unstable_NormalPriority,ra={$$typeof:_o,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0,_currentRenderer:null,_currentRenderer2:null},oa=qe.unstable_now,ei=console.createTask?console.createTask:function(){return null},Xu=1,ai=2,pa=-0,fn=-0,Uo=-0,Zo=null,Ha=-1.1,cs=-0,Je=-0,Z=-1.1,Y=-1.1,Xe=null,Ke=!1,hn=-0,go=-1.1,$u=null,zn=0,Dd=null,Nd=null,ws=-1.1,Ju=null,zy=-1.1,ri=-1.1,So=-0,Co=-1.1,Ar=-1.1,Gd=0,Lu=null,xq=null,Eq=null,Rn=-1.1,qs=null,An=-1.1,oi=-1.1,Qq=-0,Oq=-0,ni=0,Yo=null,Mq=0,Wu=-1.1,si=!1,yi=!1,Fu=null,Bd=0,ps=0,Ry=null,Dq=S.S;S.S=function(e,a){if(xp=qa(),typeof a==="object"&&a!==null&&typeof a.then==="function"){if(0>Co&&0>Ar){Co=oa();var r=hu(),o=fu();if(r!==An||o!==qs)An=-1.1;Rn=r,qs=o}k6(e,a)}Dq!==null&&Dq(e,a)};var vs=aa(null),Ur={recordUnsafeLifecycleWarnings:function(){},flushPendingUnsafeLifecycleWarnings:function(){},recordLegacyContextWarning:function(){},flushLegacyContextWarning:function(){},discardPendingWarnings:function(){}},Ku=[],Tu=[],Vu=[],Iu=[],e0=[],a0=[],gs=new Set;Ur.recordUnsafeLifecycleWarnings=function(e,a){gs.has(e.type)||(typeof a.componentWillMount==="function"&&a.componentWillMount.__suppressDeprecationWarning!==!0&&Ku.push(e),e.mode&Oa&&typeof a.UNSAFE_componentWillMount==="function"&&Tu.push(e),typeof a.componentWillReceiveProps==="function"&&a.componentWillReceiveProps.__suppressDeprecationWarning!==!0&&Vu.push(e),e.mode&Oa&&typeof a.UNSAFE_componentWillReceiveProps==="function"&&Iu.push(e),typeof a.componentWillUpdate==="function"&&a.componentWillUpdate.__suppressDeprecationWarning!==!0&&e0.push(e),e.mode&Oa&&typeof a.UNSAFE_componentWillUpdate==="function"&&a0.push(e))},Ur.flushPendingUnsafeLifecycleWarnings=function(){var e=new Set;0<Ku.length&&(Ku.forEach(function(u){e.add(Q(u)||"Component"),gs.add(u.type)}),Ku=[]);var a=new Set;0<Tu.length&&(Tu.forEach(function(u){a.add(Q(u)||"Component"),gs.add(u.type)}),Tu=[]);var r=new Set;0<Vu.length&&(Vu.forEach(function(u){r.add(Q(u)||"Component"),gs.add(u.type)}),Vu=[]);var o=new Set;0<Iu.length&&(Iu.forEach(function(u){o.add(Q(u)||"Component"),gs.add(u.type)}),Iu=[]);var n=new Set;0<e0.length&&(e0.forEach(function(u){n.add(Q(u)||"Component"),gs.add(u.type)}),e0=[]);var s=new Set;if(0<a0.length&&(a0.forEach(function(u){s.add(Q(u)||"Component"),gs.add(u.type)}),a0=[]),0<a.size){var y=g(a);console.error(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`,y)}0<o.size&&(y=g(o),console.error(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`,y)),0<s.size&&(y=g(s),console.error(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`,y)),0<e.size&&(y=g(e),console.warn(`componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,y)),0<r.size&&(y=g(r),console.warn(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,y)),0<n.size&&(y=g(n),console.warn(`componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,y))};var ui=new Map,Nq=new Set;Ur.recordLegacyContextWarning=function(e,a){var r=null;for(var o=e;o!==null;)o.mode&Oa&&(r=o),o=o.return;r===null?console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue."):!Nq.has(e.type)&&(o=ui.get(r),e.type.contextTypes!=null||e.type.childContextTypes!=null||a!==null&&typeof a.getChildContext==="function")&&(o===void 0&&(o=[],ui.set(r,o)),o.push(e))},Ur.flushLegacyContextWarning=function(){ui.forEach(function(e){if(e.length!==0){var a=e[0],r=new Set;e.forEach(function(n){r.add(Q(n)||"Component"),Nq.add(n.type)});var o=g(r);D(a,function(){console.error(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`,o)})}})},Ur.discardPendingWarnings=function(){Ku=[],Tu=[],Vu=[],Iu=[],e0=[],a0=[],ui=new Map};var Gq={react_stack_bottom_frame:function(e,a,r){var o=to;to=!0;try{return e(a,r)}finally{to=o}}},Hd=Gq.react_stack_bottom_frame.bind(Gq),Bq={react_stack_bottom_frame:function(e){var a=to;to=!0;try{return e.render()}finally{to=a}}},Hq=Bq.react_stack_bottom_frame.bind(Bq),Uq={react_stack_bottom_frame:function(e,a){try{a.componentDidMount()}catch(r){ge(e,e.return,r)}}},Ud=Uq.react_stack_bottom_frame.bind(Uq),Zq={react_stack_bottom_frame:function(e,a,r,o,n){try{a.componentDidUpdate(r,o,n)}catch(s){ge(e,e.return,s)}}},Cq=Zq.react_stack_bottom_frame.bind(Zq),Yq={react_stack_bottom_frame:function(e,a){var r=a.stack;e.componentDidCatch(a.value,{componentStack:r!==null?r:""})}},$S=Yq.react_stack_bottom_frame.bind(Yq),Xq={react_stack_bottom_frame:function(e,a,r){try{r.componentWillUnmount()}catch(o){ge(e,a,o)}}},$q=Xq.react_stack_bottom_frame.bind(Xq),Jq={react_stack_bottom_frame:function(e){var a=e.create;return e=e.inst,a=a(),e.destroy=a}},JS=Jq.react_stack_bottom_frame.bind(Jq),Lq={react_stack_bottom_frame:function(e,a,r){try{r()}catch(o){ge(e,a,o)}}},LS=Lq.react_stack_bottom_frame.bind(Lq),Wq={react_stack_bottom_frame:function(e){var a=e._init;return a(e._payload)}},WS=Wq.react_stack_bottom_frame.bind(Wq),Ay=Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."),Zd=Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."),mi=Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."),ii={then:function(){console.error('Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.')}},Ss=null,r0=!1,jy=null,o0=0,ee=null,Cd,Fq=Cd=!1,Kq={},Tq={},Vq={};R=function(e,a,r){if(r!==null&&typeof r==="object"&&r._store&&(!r._store.validated&&r.key==null||r._store.validated===2)){if(typeof r._store!=="object")throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");r._store.validated=1;var o=Q(e),n=o||"null";if(!Kq[n]){Kq[n]=!0,r=r._owner,e=e._debugOwner;var s="";e&&typeof e.tag==="number"&&(n=Q(e))&&(s=`

Check the render method of \``+n+"`."),s||o&&(s=`

Check the top-level render call using <`+o+">.");var y="";r!=null&&e!==r&&(o=null,typeof r.tag==="number"?o=Q(r):typeof r.name==="string"&&(o=r.name),o&&(y=" It was passed a child from "+o+".")),D(a,function(){console.error('Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.',s,y)})}}};var bs=Xt(!0),Iq=Xt(!1),ep=0,ap=1,rp=2,Yd=3,jn=!1,op=!1,Xd=null,$d=!1,xy=aa(null),ki=aa(0),_r=aa(null),jr=null,Ey=1,n0=2,Ie=aa(0),li=0,xr=1,Ua=2,tr=4,Za=8,Qy,np=new Set,sp=new Set,Jd=new Set,yp=new Set,Xo=0,J=null,Qe=null,na=null,di=!1,Oy=!1,Ps=!1,_i=0,s0=0,$o=null,FS=0,KS=25,v=null,Er=null,Jo=-1,y0=!1,u0={readContext:Ye,use:ln,useCallback:Te,useContext:Te,useEffect:Te,useImperativeHandle:Te,useLayoutEffect:Te,useInsertionEffect:Te,useMemo:Te,useReducer:Te,useRef:Te,useState:Te,useDebugValue:Te,useDeferredValue:Te,useTransition:Te,useSyncExternalStore:Te,useId:Te,useHostTransitionStatus:Te,useFormState:Te,useActionState:Te,useOptimistic:Te,useMemoCache:Te,useCacheRefresh:Te};u0.useEffectEvent=Te;var Ld=null,up=null,Wd=null,mp=null,bo=null,Zr=null,ti=null;Ld={readContext:function(e){return Ye(e)},use:ln,useCallback:function(e,a){return v="useCallback",ne(),Fs(a),$k(e,a)},useContext:function(e){return v="useContext",ne(),Ye(e)},useEffect:function(e,a){return v="useEffect",ne(),Fs(a),um(e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",ne(),Fs(r),Xk(e,a,r)},useInsertionEffect:function(e,a){v="useInsertionEffect",ne(),Fs(a),us(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",ne(),Fs(a),Yk(e,a)},useMemo:function(e,a){v="useMemo",ne(),Fs(a);var r=S.H;S.H=bo;try{return Jk(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",ne();var o=S.H;S.H=bo;try{return Mk(e,a,r)}finally{S.H=o}},useRef:function(e){return v="useRef",ne(),Zk(e)},useState:function(e){v="useState",ne();var a=S.H;S.H=bo;try{return Bk(e)}finally{S.H=a}},useDebugValue:function(){v="useDebugValue",ne()},useDeferredValue:function(e,a){return v="useDeferredValue",ne(),Lk(e,a)},useTransition:function(){return v="useTransition",ne(),Kk()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",ne(),Nk(e,a,r)},useId:function(){return v="useId",ne(),Tk()},useFormState:function(e,a){return v="useFormState",ne(),rm(),Ts(e,a)},useActionState:function(e,a){return v="useActionState",ne(),Ts(e,a)},useOptimistic:function(e){return v="useOptimistic",ne(),Hk(e)},useHostTransitionStatus:ms,useMemoCache:ys,useCacheRefresh:function(){return v="useCacheRefresh",ne(),Vk()},useEffectEvent:function(e){return v="useEffectEvent",ne(),Ck(e)}},up={readContext:function(e){return Ye(e)},use:ln,useCallback:function(e,a){return v="useCallback",f(),$k(e,a)},useContext:function(e){return v="useContext",f(),Ye(e)},useEffect:function(e,a){return v="useEffect",f(),um(e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",f(),Xk(e,a,r)},useInsertionEffect:function(e,a){v="useInsertionEffect",f(),us(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",f(),Yk(e,a)},useMemo:function(e,a){v="useMemo",f();var r=S.H;S.H=bo;try{return Jk(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",f();var o=S.H;S.H=bo;try{return Mk(e,a,r)}finally{S.H=o}},useRef:function(e){return v="useRef",f(),Zk(e)},useState:function(e){v="useState",f();var a=S.H;S.H=bo;try{return Bk(e)}finally{S.H=a}},useDebugValue:function(){v="useDebugValue",f()},useDeferredValue:function(e,a){return v="useDeferredValue",f(),Lk(e,a)},useTransition:function(){return v="useTransition",f(),Kk()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",f(),Nk(e,a,r)},useId:function(){return v="useId",f(),Tk()},useActionState:function(e,a){return v="useActionState",f(),Ts(e,a)},useFormState:function(e,a){return v="useFormState",f(),rm(),Ts(e,a)},useOptimistic:function(e){return v="useOptimistic",f(),Hk(e)},useHostTransitionStatus:ms,useMemoCache:ys,useCacheRefresh:function(){return v="useCacheRefresh",f(),Vk()},useEffectEvent:function(e){return v="useEffectEvent",f(),Ck(e)}},Wd={readContext:function(e){return Ye(e)},use:ln,useCallback:function(e,a){return v="useCallback",f(),km(e,a)},useContext:function(e){return v="useContext",f(),Ye(e)},useEffect:function(e,a){v="useEffect",f(),Xa(2048,Za,e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",f(),im(e,a,r)},useInsertionEffect:function(e,a){return v="useInsertionEffect",f(),Xa(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",f(),Xa(4,tr,e,a)},useMemo:function(e,a){v="useMemo",f();var r=S.H;S.H=Zr;try{return lm(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",f();var o=S.H;S.H=Zr;try{return Ks(e,a,r)}finally{S.H=o}},useRef:function(){return v="useRef",f(),ze().memoizedState},useState:function(){v="useState",f();var e=S.H;S.H=Zr;try{return Ks(Dr)}finally{S.H=e}},useDebugValue:function(){v="useDebugValue",f()},useDeferredValue:function(e,a){return v="useDeferredValue",f(),dc(e,a)},useTransition:function(){return v="useTransition",f(),pc()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",f(),nm(e,a,r)},useId:function(){return v="useId",f(),ze().memoizedState},useFormState:function(e){return v="useFormState",f(),rm(),sm(e)},useActionState:function(e){return v="useActionState",f(),sm(e)},useOptimistic:function(e,a){return v="useOptimistic",f(),rc(e,a)},useHostTransitionStatus:ms,useMemoCache:ys,useCacheRefresh:function(){return v="useCacheRefresh",f(),ze().memoizedState},useEffectEvent:function(e){return v="useEffectEvent",f(),mm(e)}},mp={readContext:function(e){return Ye(e)},use:ln,useCallback:function(e,a){return v="useCallback",f(),km(e,a)},useContext:function(e){return v="useContext",f(),Ye(e)},useEffect:function(e,a){v="useEffect",f(),Xa(2048,Za,e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",f(),im(e,a,r)},useInsertionEffect:function(e,a){return v="useInsertionEffect",f(),Xa(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",f(),Xa(4,tr,e,a)},useMemo:function(e,a){v="useMemo",f();var r=S.H;S.H=ti;try{return lm(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",f();var o=S.H;S.H=ti;try{return du(e,a,r)}finally{S.H=o}},useRef:function(){return v="useRef",f(),ze().memoizedState},useState:function(){v="useState",f();var e=S.H;S.H=ti;try{return du(Dr)}finally{S.H=e}},useDebugValue:function(){v="useDebugValue",f()},useDeferredValue:function(e,a){return v="useDeferredValue",f(),_c(e,a)},useTransition:function(){return v="useTransition",f(),vc()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",f(),nm(e,a,r)},useId:function(){return v="useId",f(),ze().memoizedState},useFormState:function(e){return v="useFormState",f(),rm(),ym(e)},useActionState:function(e){return v="useActionState",f(),ym(e)},useOptimistic:function(e,a){return v="useOptimistic",f(),nc(e,a)},useHostTransitionStatus:ms,useMemoCache:ys,useCacheRefresh:function(){return v="useCacheRefresh",f(),ze().memoizedState},useEffectEvent:function(e){return v="useEffectEvent",f(),mm(e)}},bo={readContext:function(e){return ta(),Ye(e)},use:function(e){return z(),ln(e)},useCallback:function(e,a){return v="useCallback",z(),ne(),$k(e,a)},useContext:function(e){return v="useContext",z(),ne(),Ye(e)},useEffect:function(e,a){return v="useEffect",z(),ne(),um(e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",z(),ne(),Xk(e,a,r)},useInsertionEffect:function(e,a){v="useInsertionEffect",z(),ne(),us(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",z(),ne(),Yk(e,a)},useMemo:function(e,a){v="useMemo",z(),ne();var r=S.H;S.H=bo;try{return Jk(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",z(),ne();var o=S.H;S.H=bo;try{return Mk(e,a,r)}finally{S.H=o}},useRef:function(e){return v="useRef",z(),ne(),Zk(e)},useState:function(e){v="useState",z(),ne();var a=S.H;S.H=bo;try{return Bk(e)}finally{S.H=a}},useDebugValue:function(){v="useDebugValue",z(),ne()},useDeferredValue:function(e,a){return v="useDeferredValue",z(),ne(),Lk(e,a)},useTransition:function(){return v="useTransition",z(),ne(),Kk()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",z(),ne(),Nk(e,a,r)},useId:function(){return v="useId",z(),ne(),Tk()},useFormState:function(e,a){return v="useFormState",z(),ne(),Ts(e,a)},useActionState:function(e,a){return v="useActionState",z(),ne(),Ts(e,a)},useOptimistic:function(e){return v="useOptimistic",z(),ne(),Hk(e)},useMemoCache:function(e){return z(),ys(e)},useHostTransitionStatus:ms,useCacheRefresh:function(){return v="useCacheRefresh",ne(),Vk()},useEffectEvent:function(e){return v="useEffectEvent",z(),ne(),Ck(e)}},Zr={readContext:function(e){return ta(),Ye(e)},use:function(e){return z(),ln(e)},useCallback:function(e,a){return v="useCallback",z(),f(),km(e,a)},useContext:function(e){return v="useContext",z(),f(),Ye(e)},useEffect:function(e,a){v="useEffect",z(),f(),Xa(2048,Za,e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",z(),f(),im(e,a,r)},useInsertionEffect:function(e,a){return v="useInsertionEffect",z(),f(),Xa(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",z(),f(),Xa(4,tr,e,a)},useMemo:function(e,a){v="useMemo",z(),f();var r=S.H;S.H=Zr;try{return lm(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",z(),f();var o=S.H;S.H=Zr;try{return Ks(e,a,r)}finally{S.H=o}},useRef:function(){return v="useRef",z(),f(),ze().memoizedState},useState:function(){v="useState",z(),f();var e=S.H;S.H=Zr;try{return Ks(Dr)}finally{S.H=e}},useDebugValue:function(){v="useDebugValue",z(),f()},useDeferredValue:function(e,a){return v="useDeferredValue",z(),f(),dc(e,a)},useTransition:function(){return v="useTransition",z(),f(),pc()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",z(),f(),nm(e,a,r)},useId:function(){return v="useId",z(),f(),ze().memoizedState},useFormState:function(e){return v="useFormState",z(),f(),sm(e)},useActionState:function(e){return v="useActionState",z(),f(),sm(e)},useOptimistic:function(e,a){return v="useOptimistic",z(),f(),rc(e,a)},useMemoCache:function(e){return z(),ys(e)},useHostTransitionStatus:ms,useCacheRefresh:function(){return v="useCacheRefresh",f(),ze().memoizedState},useEffectEvent:function(e){return v="useEffectEvent",z(),f(),mm(e)}},ti={readContext:function(e){return ta(),Ye(e)},use:function(e){return z(),ln(e)},useCallback:function(e,a){return v="useCallback",z(),f(),km(e,a)},useContext:function(e){return v="useContext",z(),f(),Ye(e)},useEffect:function(e,a){v="useEffect",z(),f(),Xa(2048,Za,e,a)},useImperativeHandle:function(e,a,r){return v="useImperativeHandle",z(),f(),im(e,a,r)},useInsertionEffect:function(e,a){return v="useInsertionEffect",z(),f(),Xa(4,Ua,e,a)},useLayoutEffect:function(e,a){return v="useLayoutEffect",z(),f(),Xa(4,tr,e,a)},useMemo:function(e,a){v="useMemo",z(),f();var r=S.H;S.H=Zr;try{return lm(e,a)}finally{S.H=r}},useReducer:function(e,a,r){v="useReducer",z(),f();var o=S.H;S.H=Zr;try{return du(e,a,r)}finally{S.H=o}},useRef:function(){return v="useRef",z(),f(),ze().memoizedState},useState:function(){v="useState",z(),f();var e=S.H;S.H=Zr;try{return du(Dr)}finally{S.H=e}},useDebugValue:function(){v="useDebugValue",z(),f()},useDeferredValue:function(e,a){return v="useDeferredValue",z(),f(),_c(e,a)},useTransition:function(){return v="useTransition",z(),f(),vc()},useSyncExternalStore:function(e,a,r){return v="useSyncExternalStore",z(),f(),nm(e,a,r)},useId:function(){return v="useId",z(),f(),ze().memoizedState},useFormState:function(e){return v="useFormState",z(),f(),ym(e)},useActionState:function(e){return v="useActionState",z(),f(),ym(e)},useOptimistic:function(e,a){return v="useOptimistic",z(),f(),nc(e,a)},useMemoCache:function(e){return z(),ys(e)},useHostTransitionStatus:ms,useCacheRefresh:function(){return v="useCacheRefresh",f(),ze().memoizedState},useEffectEvent:function(e){return v="useEffectEvent",z(),f(),mm(e)}};var ip={},kp=new Set,lp=new Set,dp=new Set,_p=new Set,tp=new Set,cp=new Set,wp=new Set,qp=new Set,pp=new Set,vp=new Set;Object.freeze(ip);var Fd={enqueueSetState:function(e,a,r){e=e._reactInternals;var o=ur(e),n=yn(o);n.payload=a,r!==void 0&&r!==null&&(el(r),n.callback=r),a=un(e,n,o),a!==null&&(Vr(o,"this.setState()",e),Fe(a,e,o),mu(a,e,o))},enqueueReplaceState:function(e,a,r){e=e._reactInternals;var o=ur(e),n=yn(o);n.tag=ap,n.payload=a,r!==void 0&&r!==null&&(el(r),n.callback=r),a=un(e,n,o),a!==null&&(Vr(o,"this.replaceState()",e),Fe(a,e,o),mu(a,e,o))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var r=ur(e),o=yn(r);o.tag=rp,a!==void 0&&a!==null&&(el(a),o.callback=a),a=un(e,o,r),a!==null&&(Vr(r,"this.forceUpdate()",e),Fe(a,e,r),mu(a,e,r))}},My=null,Kd=null,Td=Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."),sa=!1,gp={},Sp={},bp={},Pp={},Dy=!1,fp={},ci={},Vd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},hp=!1,zp=null;zp=new Set;var Lo=!1,ya=!1,Id=!1,Rp=typeof WeakSet==="function"?WeakSet:Set,va=null,Ny=null,Gy=null,ua=null,La=!1,Cr=null,la=!1,m0=8192,TS={getCacheForType:function(e){var a=Ye(ra),r=a.data.get(e);return r===void 0&&(r=e(),a.data.set(e,r)),r},cacheSignal:function(){return Ye(ra).controller.signal},getOwner:function(){return kr}};if(typeof Symbol==="function"&&Symbol.for){var i0=Symbol.for;i0("selector.component"),i0("selector.has_pseudo_class"),i0("selector.role"),i0("selector.test_id"),i0("selector.text")}var VS=[],IS=typeof WeakMap==="function"?WeakMap:Map,ga=0,da=2,cr=4,Wo=0,k0=1,fs=2,wi=3,xn=4,qi=6,Ap=5,ce=ga,Oe=null,re=null,ae=0,Wa=0,pi=1,hs=2,l0=3,jp=4,e_=5,d0=6,vi=7,a_=8,zs=9,Re=Wa,wr=null,En=!1,By=!1,r_=!1,Po=0,Le=Wo,Qn=0,On=0,o_=0,Fa=0,Rs=0,_0=null,Ca=null,gi=!1,Si=0,xp=0,Ep=300,bi=1/0,Qp=500,t0=null,Ve=null,Mn=null,Pi=0,n_=1,s_=2,Op=3,Dn=0,Mp=1,Dp=2,Np=3,Gp=4,fi=5,ma=0,Nn=null,Hy=null,Yr=0,y_=0,u_=-0,m_=null,Bp=null,Hp=null,Xr=Pi,Up=null,eb=50,c0=0,i_=null,k_=!1,hi=!1,ab=50,As=0,w0=null,Uy=!1,zi=null,Zp=!1,Cp=new Set,rb={},Ri=null,Zy=null,l_=!1,d_=!1,Ai=!1,__=!1,Gn=0,t_={};(function(){for(var e=0;e<hd.length;e++){var a=hd[e],r=a.toLowerCase();a=a[0].toUpperCase()+a.slice(1),Mr(r,"on"+a)}Mr(pq,"onAnimationEnd"),Mr(vq,"onAnimationIteration"),Mr(gq,"onAnimationStart"),Mr("dblclick","onDoubleClick"),Mr("focusin","onFocus"),Mr("focusout","onBlur"),Mr(QS,"onTransitionRun"),Mr(OS,"onTransitionStart"),Mr(MS,"onTransitionCancel"),Mr(Sq,"onTransitionEnd")})(),er("onMouseEnter",["mouseout","mouseover"]),er("onMouseLeave",["mouseout","mouseover"]),er("onPointerEnter",["pointerout","pointerover"]),er("onPointerLeave",["pointerout","pointerover"]),xa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xa("onBeforeInput",["compositionend","keypress","textInput","paste"]),xa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var q0="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c_=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(q0)),ji="_reactListening"+Math.random().toString(36).slice(2),Yp=!1,Xp=!1,xi=!1,$p=!1,Ei=!1,Qi=!1,Jp=!1,Oi={},ob=/\r\n?/g,nb=/\u0000|\uFFFD/g,js="http://www.w3.org/1999/xlink",w_="http://www.w3.org/XML/1998/namespace",sb="javascript:throw new Error('React form unexpectedly submitted.')",yb="suppressHydrationWarning",xs="&",Mi="/&",p0="$",v0="/$",Bn="$?",Es="$~",Cy="$!",ub="html",mb="body",ib="head",q_="F!",Lp="F",Wp="loading",kb="style",Fo=0,Yy=1,Di=2,p_=null,v_=null,Fp={dialog:!0,webview:!0},g_=null,g0=void 0,Kp=typeof setTimeout==="function"?setTimeout:void 0,lb=typeof clearTimeout==="function"?clearTimeout:void 0,Qs=-1,Tp=typeof Promise==="function"?Promise:void 0,db=typeof queueMicrotask==="function"?queueMicrotask:typeof Tp<"u"?function(e){return Tp.resolve(null).then(e).catch(K6)}:Kp,S_=null,Os=0,S0=1,Vp=2,Ip=3,Qr=4,Or=new Map,ev=new Set,Ko=Se.d;Se.d={f:function(){var e=Ko.f(),a=ry();return e||a},r:function(e){var a=F(e);a!==null&&a.tag===5&&a.type==="form"?qc(a):Ko.r(e)},D:function(e){Ko.D(e),k1("dns-prefetch",e,null)},C:function(e,a){Ko.C(e,a),k1("preconnect",e,a)},L:function(e,a,r){Ko.L(e,a,r);var o=Xy;if(o&&e&&a){var n='link[rel="preload"][as="'+gr(a)+'"]';a==="image"?r&&r.imageSrcSet?(n+='[imagesrcset="'+gr(r.imageSrcSet)+'"]',typeof r.imageSizes==="string"&&(n+='[imagesizes="'+gr(r.imageSizes)+'"]')):n+='[href="'+gr(e)+'"]':n+='[href="'+gr(e)+'"]';var s=n;switch(a){case"style":s=sy(e);break;case"script":s=yy(e)}Or.has(s)||(e=se({rel:"preload",href:a==="image"&&r&&r.imageSrcSet?void 0:e,as:a},r),Or.set(s,e),o.querySelector(n)!==null||a==="style"&&o.querySelector(Ru(s))||a==="script"&&o.querySelector(Au(s))||(a=o.createElement("link"),za(a,"link",e),U(a),o.head.appendChild(a)))}},m:function(e,a){Ko.m(e,a);var r=Xy;if(r&&e){var o=a&&typeof a.as==="string"?a.as:"script",n='link[rel="modulepreload"][as="'+gr(o)+'"][href="'+gr(e)+'"]',s=n;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=yy(e)}if(!Or.has(s)&&(e=se({rel:"modulepreload",href:e},a),Or.set(s,e),r.querySelector(n)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Au(s)))return}o=r.createElement("link"),za(o,"link",e),U(o),r.head.appendChild(o)}}},X:function(e,a){Ko.X(e,a);var r=Xy;if(r&&e){var o=we(r).hoistableScripts,n=yy(e),s=o.get(n);s||(s=r.querySelector(Au(n)),s||(e=se({src:e,async:!0},a),(a=Or.get(n))&&Xl(e,a),s=r.createElement("script"),U(s),za(s,"link",e),r.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},o.set(n,s))}},S:function(e,a,r){Ko.S(e,a,r);var o=Xy;if(o&&e){var n=we(o).hoistableStyles,s=sy(e);a=a||"default";var y=n.get(s);if(!y){var u={loading:Os,preload:null};if(y=o.querySelector(Ru(s)))u.loading=S0|Qr;else{e=se({rel:"stylesheet",href:e,"data-precedence":a},r),(r=Or.get(s))&&Yl(e,r);var m=y=o.createElement("link");U(m),za(m,"link",e),m._p=new Promise(function(i,c){m.onload=i,m.onerror=c}),m.addEventListener("load",function(){u.loading|=S0}),m.addEventListener("error",function(){u.loading|=Vp}),u.loading|=Qr,xm(y,a,o)}y={type:"stylesheet",instance:y,count:1,state:u},n.set(s,y)}}},M:function(e,a){Ko.M(e,a);var r=Xy;if(r&&e){var o=we(r).hoistableScripts,n=yy(e),s=o.get(n);s||(s=r.querySelector(Au(n)),s||(e=se({src:e,async:!0,type:"module"},a),(a=Or.get(n))&&Xl(e,a),s=r.createElement("script"),U(s),za(s,"link",e),r.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},o.set(n,s))}}};var Xy=typeof document>"u"?null:document,Ni=null,_b=60000,tb=800,cb=500,b_=0,P_=null,Gi=null,Ms=xg,b0={$$typeof:_o,Provider:null,Consumer:null,_currentValue:Ms,_currentValue2:Ms,_threadCount:0},av="%c%s%c",rv="background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px",ov="",Bi=" ",wb=Function.prototype.bind,nv=!1,sv=null,yv=null,uv=null,mv=null,iv=null,kv=null,lv=null,dv=null,_v=null,tv=null;sv=function(e,a,r,o){a=G(e,a),a!==null&&(r=ke(a.memoizedState,r,0,o),a.memoizedState=r,a.baseState=r,e.memoizedProps=se({},e.memoizedProps),r=Ea(e,2),r!==null&&Fe(r,e,2))},yv=function(e,a,r){a=G(e,a),a!==null&&(r=ve(a.memoizedState,r,0),a.memoizedState=r,a.baseState=r,e.memoizedProps=se({},e.memoizedProps),r=Ea(e,2),r!==null&&Fe(r,e,2))},uv=function(e,a,r,o){a=G(e,a),a!==null&&(r=oe(a.memoizedState,r,o),a.memoizedState=r,a.baseState=r,e.memoizedProps=se({},e.memoizedProps),r=Ea(e,2),r!==null&&Fe(r,e,2))},mv=function(e,a,r){e.pendingProps=ke(e.memoizedProps,a,0,r),e.alternate&&(e.alternate.pendingProps=e.pendingProps),a=Ea(e,2),a!==null&&Fe(a,e,2)},iv=function(e,a){e.pendingProps=ve(e.memoizedProps,a,0),e.alternate&&(e.alternate.pendingProps=e.pendingProps),a=Ea(e,2),a!==null&&Fe(a,e,2)},kv=function(e,a,r){e.pendingProps=oe(e.memoizedProps,a,r),e.alternate&&(e.alternate.pendingProps=e.pendingProps),a=Ea(e,2),a!==null&&Fe(a,e,2)},lv=function(e){var a=Ea(e,2);a!==null&&Fe(a,e,2)},dv=function(e){var a=Cs(),r=Ea(e,a);r!==null&&Fe(r,e,a)},_v=function(e){_a=e},tv=function(e){Be=e};var Hi=!0,Ui=null,f_=!1,Hn=null,Un=null,Zn=null,P0=new Map,f0=new Map,Cn=[],qb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "),Zi=null;if(Dm.prototype.render=Kl.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error("Cannot update an unmounted root.");var r=arguments;typeof r[1]==="function"?console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."):He(r[1])?console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root."):typeof r[1]<"u"&&console.error("You passed a second argument to root.render(...) but it only accepts one argument."),r=e;var o=a.current,n=ur(o);$l(o,n,r,a,null,null)},Dm.prototype.unmount=Kl.prototype.unmount=function(){var e=arguments;if(typeof e[0]==="function"&&console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."),e=this._internalRoot,e!==null){this._internalRoot=null;var a=e.containerInfo;(ce&(da|cr))!==ga&&console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."),$l(e.current,2,null,e,null,null),ry(),a[pn]=null}},Dm.prototype.unstable_scheduleHydration=function(e){if(e){var a=q();e={blockedOn:null,target:e,priority:a};for(var r=0;r<Cn.length&&a!==0&&a<Cn[r].priority;r++);Cn.splice(r,0,e),r===0&&f1(e)}},function(){var e=$y.version;if(e!=="19.2.3")throw Error(`Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      `+(e+`
  - react-dom:  19.2.3
Learn more: https://react.dev/warnings/version-mismatch`))}(),typeof Map==="function"&&Map.prototype!=null&&typeof Map.prototype.forEach==="function"&&typeof Set==="function"&&Set.prototype!=null&&typeof Set.prototype.clear==="function"&&typeof Set.prototype.forEach==="function"||console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"),Se.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0){if(typeof e.render==="function")throw Error("Unable to find node on an unmounted component.");throw e=Object.keys(e).join(","),Error("Argument appears to not be a ReactComponent. Keys: "+e)}return e=Jr(a),e=e!==null?fo(e):null,e=e===null?null:e.stateNode,e},!function(){var e={bundleType:1,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:S,reconcilerVersion:"19.2.3"};return e.overrideHookState=sv,e.overrideHookStateDeletePath=yv,e.overrideHookStateRenamePath=uv,e.overrideProps=mv,e.overridePropsDeletePath=iv,e.overridePropsRenamePath=kv,e.scheduleUpdate=lv,e.scheduleRetry=dv,e.setErrorHandler=_v,e.setSuspenseHandler=tv,e.scheduleRefresh=Ka,e.scheduleRoot=xe,e.setRefreshHandler=$e,e.getCurrentFiber=bg,Zs(e)}()&&po&&window.top===window.self&&(-1<navigator.userAgent.indexOf("Chrome")&&navigator.userAgent.indexOf("Edge")===-1||-1<navigator.userAgent.indexOf("Firefox"))){var cv=window.location.protocol;/^(https?|file):$/.test(cv)&&console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools"+(cv==="file:"?`
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq`:""),"font-weight:bold")}Rb.createRoot=function(e,a){if(!He(e))throw Error("Target container is not a DOM element.");A1(e);var r=!1,o="",n=hc,s=zc,y=Rc;return a!==null&&a!==void 0&&(a.hydrate?console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead."):typeof a==="object"&&a!==null&&a.$$typeof===lo&&console.error(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`),a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(y=a.onRecoverableError)),a=q1(e,1,!1,null,null,r,o,null,n,s,y,R1),e[pn]=a.current,El(e),new Kl(a)},Rb.hydrateRoot=function(e,a,r){if(!He(e))throw Error("Target container is not a DOM element.");A1(e),a===void 0&&console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");var o=!1,n="",s=hc,y=zc,u=Rc,m=null;return r!==null&&r!==void 0&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(n=r.identifierPrefix),r.onUncaughtError!==void 0&&(s=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(u=r.onRecoverableError),r.formState!==void 0&&(m=r.formState)),a=q1(e,1,!0,a,r!=null?r:null,o,n,m,s,y,u,R1),a.context=p1(null),r=a.current,o=ur(r),o=Kn(o),n=yn(o),n.callback=null,un(r,n,o),Vr(o,"hydrateRoot()",null),r=o,a.current.lanes=r,Io(a,r),io(a),e[pn]=a.current,El(e),new Dm(a)},Rb.version="19.2.3",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()});var Pv=Ds((t3,bv)=>{var Ab=Ge(Sv());bv.exports=Ab});var ja=Ds((Eb)=>{var Bs=Ge(Ns());(function(){function G(P){if(P==null)return null;if(typeof P==="function")return P.$$typeof===Q?null:P.displayName||P.name||null;if(typeof P==="string")return P;switch(P){case $e:return"Fragment";case Ta:return"Profiler";case He:return"StrictMode";case Jr:return"Suspense";case fo:return"SuspenseList";case qr:return"Activity"}if(typeof P==="object")switch(typeof P.tag==="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),P.$$typeof){case Ka:return"Portal";case ba:return P.displayName||"Context";case Va:return(P._context.displayName||"Context")+".Consumer";case $r:var W=P.render;return P=P.displayName,P||(P=W.displayName||W.name||"",P=P!==""?"ForwardRef("+P+")":"ForwardRef"),P;case ia:return W=P.displayName||null,W!==null?W:G(P.type)||"Memo";case le:W=P._payload,P=P._init;try{return G(P(W))}catch(fe){}}return null}function ke(P){return""+P}function oe(P){try{ke(P);var W=!1}catch(Ae){W=!0}if(W){W=console;var fe=W.error,he=typeof Symbol==="function"&&Symbol.toStringTag&&P[Symbol.toStringTag]||P.constructor.name||"Object";return fe.call(W,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",he),ke(P)}}function te(P){if(P===$e)return"<>";if(typeof P==="object"&&P!==null&&P.$$typeof===le)return"<...>";try{var W=G(P);return W?"<"+W+">":"<...>"}catch(fe){return"<...>"}}function ve(){var P=aa.A;return P===null?null:P.getOwner()}function Be(){return Error("react-stack-top-frame")}function _a(P){if(pe.call(P,"key")){var W=Object.getOwnPropertyDescriptor(P,"key").get;if(W&&W.isReactWarning)return!1}return P.key!==void 0}function z(P,W){function fe(){E||(E=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",W))}fe.isReactWarning=!0,Object.defineProperty(P,"key",{get:fe,configurable:!0})}function ta(){var P=G(this.type);return X[P]||(X[P]=!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")),P=this.props.ref,P!==void 0?P:null}function Sa(P,W,fe,he,Ae,Lr){var We=fe.ref;return P={$$typeof:xe,type:P,key:W,props:fe,_owner:he},(We!==void 0?We:null)!==null?Object.defineProperty(P,"ref",{enumerable:!1,get:ta}):Object.defineProperty(P,"ref",{enumerable:!1,value:null}),P._store={},Object.defineProperty(P._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(P,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(P,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:Ae}),Object.defineProperty(P,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:Lr}),Object.freeze&&(Object.freeze(P.props),Object.freeze(P)),P}function R(P,W,fe,he,Ae,Lr){var We=W.children;if(We!==void 0)if(he)if(me(We)){for(he=0;he<We.length;he++)g(We[he]);Object.freeze&&Object.freeze(We)}else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");else g(We);if(pe.call(W,"key")){We=G(P);var Ia=Object.keys(W).filter(function(ho){return ho!=="key"});he=0<Ia.length?"{key: someKey, "+Ia.join(": ..., ")+": ...}":"{key: someKey}",Pe[We+he]||(Ia=0<Ia.length?"{"+Ia.join(": ..., ")+": ...}":"{}",console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,he,We,Ia,We),Pe[We+he]=!0)}if(We=null,fe!==void 0&&(oe(fe),We=""+fe),_a(W)&&(oe(W.key),We=""+W.key),"key"in W){fe={};for(var pr in W)pr!=="key"&&(fe[pr]=W[pr])}else fe=W;return We&&z(fe,typeof P==="function"?P.displayName||P.name||"Unknown":P),Sa(P,We,fe,ve(),Ae,Lr)}function g(P){M(P)?P._store&&(P._store.validated=1):typeof P==="object"&&P!==null&&P.$$typeof===le&&(P._payload.status==="fulfilled"?M(P._payload.value)&&P._payload.value._store&&(P._payload.value._store.validated=1):P._store&&(P._store.validated=1))}function M(P){return typeof P==="object"&&P!==null&&P.$$typeof===xe}var xe=Symbol.for("react.transitional.element"),Ka=Symbol.for("react.portal"),$e=Symbol.for("react.fragment"),He=Symbol.for("react.strict_mode"),Ta=Symbol.for("react.profiler"),Va=Symbol.for("react.consumer"),ba=Symbol.for("react.context"),$r=Symbol.for("react.forward_ref"),Jr=Symbol.for("react.suspense"),fo=Symbol.for("react.suspense_list"),ia=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),qr=Symbol.for("react.activity"),Q=Symbol.for("react.client.reference"),aa=Bs.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe=Object.prototype.hasOwnProperty,me=Array.isArray,Pa=console.createTask?console.createTask:function(){return null};Bs={react_stack_bottom_frame:function(P){return P()}};var E,X={},C=Bs.react_stack_bottom_frame.bind(Bs,Be)(),be=Pa(te(Be)),Pe={};Eb.Fragment=$e,Eb.jsxDEV=function(P,W,fe,he){var Ae=1e4>aa.recentlyCreatedOwnerStacks++;return R(P,W,fe,he,Ae?Error("react-stack-top-frame"):C,Ae?Pa(te(P)):be)}})()});var Gv=Ge(Ns(),1),Bv=Ge(Pv(),1);var Hs=Ge(Ns(),1);var fv={data:{layer_0:[{q:"Enquanto viajava, percorrendo os espaços escuros e sombrios de minha mente, imaginava-me em pleno espaço sideral, onde eu transformava luzes oculares em cometas imensuráveis. E mesmo nas profundezas de meu ego, atravessava constelações sem realizar-me. Onde mora esse Deus? Como seria sua morada? Como achar no infinito, o que é onipresente? Mergulhei em um vôo profundo, nesse microcosmo, na esperança de achar o Criador do macrocosmo. Então explodi em luz e descobri que tudo o que a humanidade procura, nunca achará, a não ser no dia que aceitar-se Divina.",opt:[{answer:"Aceitar",key:1,layer_key:0}]},{q:`Um mundo melhor só pode ser construído quando sua mão, ao empunhar uma espada, não decepe cabeças. não proteja os amigos. nem mate o inimigo. 
 
 Um mundo melhor só pode ser construído quando sua mão, aniquilar os fracos, destruir a mentira e abrir caminho para a verdade.`,opt:[{answer:"Aceitar",key:0,layer_key:1},{answer:"Para mim",key:0,layer_key:2},{answer:"Procuro",key:0,layer_key:3},{answer:"Sinuoso",key:0,layer_key:4},{answer:"Segredo",key:0,layer_key:5},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:7}]}],layer_1:[{q:"Porque o ser necessita ouvir para tentar crer ou necessita sofrer para se iludir, se desculpar de sua própria ignorância. Quando o seu mundo terreno terá habitantes que pelo sentir, planejarão a eternidade?",opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]}],layer_2:[{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]}],layer_3:[{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]}],layer_4:[{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]}],layer_5:[{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]}],layer_6:[{q:`Meu barco estava em alto mar, 

 não se avistava terras em nenhum lugar. 

 A noite estrelada era uma alegria ao olhar 

 e nossos corações saudosos estavam a pulsar. 

 No primeiro clarão do amanhecer, 

 longínquo, havia um país a aparecer. 

 As dúvidas eram infinitas: 

 Deveríamos nessas terras descer? 

 O que iríamos encontrar, a vida ou a morte? 

 A sorte ou o puro esquecer? 

 E enquanto toda população questionava o saber, 

 o barco deslizou pelas águas e soçobrou ao fundo 

 levando quase todos a perecer. 

 Alguns a nado à praia conseguiram chegar, 

 a maioria nem viu o naufragar. 

 Maldita dúvida, cruel insegurança, dor indefinida, 

 que vaga na mente dos ansiosos missionários 

 lhes tirando a preciosa vida. 

 Tempos virão em que meu barco 

 novamente estará em alto mar 

 sobre a bandeira de um reino, 

 sabendo com certeza onde ancorar.`,opt:[{answer:"Aceitar",key:0,layer_key:61},{answer:"Para mim",key:0,layer_key:62},{answer:"Procuro",key:0,layer_key:63},{answer:"Sinuoso",key:0,layer_key:64},{answer:"Segredo",key:0,layer_key:65},{answer:"Sublime",key:0,layer_key:66},{answer:"Recusar",key:0,layer_key:67}]}],layer_7:[{q:"A filosofia oriental se baseia na qualidade de uso da força e não na quantidade. Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção, de defesa do corpo, o expulsa sozinho?",opt:[{answer:"Aceitar",key:0,layer_key:71},{answer:"Para mim",key:0,layer_key:72},{answer:"Procuro",key:0,layer_key:73},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:75},{answer:"Sublime",key:0,layer_key:76},{answer:"Recusar",key:0,layer_key:666}]}],layer_1_1:[{q:`Do alto da montanha a cidade e os seres são tão diferentes e a vida nem parece existir. 
 As nuvens como gomos de algodão se juntam ao infinito e escondem a multidão. 
 Quantos sonhos de minha vida não tornaram minha vida um sonho? Quantas vezes em vida tentei viver outra vida? 
 E não me lembrei que a vida a ser vivida deveria ser um sonho a ser conquistado.`,opt:[{answer:"Aceitar",key:0,layer_key:111},{answer:"Para mim",key:0,layer_key:112},{answer:"Procuro",key:0,layer_key:113},{answer:"Sinuoso",key:0,layer_key:114},{answer:"Segredo",key:0,layer_key:115},{answer:"Sublime",key:0,layer_key:116},{answer:"Recusar",key:0,layer_key:7}]}],layer_1_2:[{q:"Tanto para lá quanto para cá, a verdade é que eu sou o referencial para existir uma direção; se não seria ali ou lá com outro referencial. Se eu sou o referencial, para lá ou para cá, eu sou o início e consequentemente, o meio e o fim, portanto eu sou tudo. E se isso sou, porque me questionar de onde ir se já estou.",opt:[{answer:"Aceitar",key:0,layer_key:121},{answer:"Para mim",key:0,layer_key:122},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:0,layer_key:124},{answer:"Segredo",key:0,layer_key:125},{answer:"Sublime",key:0,layer_key:126},{answer:"Recusar",key:0,layer_key:127}]}],layer_1_3:[{q:"Se não existisse um Olimpo, onde moram os Deuses, para que os mortais pudessem se deleitar em vãos delírios de prazer, que seria da vida sem o sonho de conseguir. Aqui só se vence!",opt:[{answer:"Aceitar",key:0,layer_key:131},{answer:"Para mim",key:0,layer_key:132},{answer:"Procuro",key:0,layer_key:133},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:136},{answer:"Recusar",key:0,layer_key:137}]}],layer_1_4:[{q:"Certa vez o palhaço não se apresentou para o espetáculo e as crianças apedrejaram o circo. Uma das crianças resolveu entrar no camarim, encontrou o palhaço sem máscara, chorando ao lado de um corpo sem vida. Deveria o palhaço não se preocupar com as crianças que caem do telhado e morrem? Diz o ditado que o espetáculo deve continuar, e eu pergunto: Até quando?",opt:[{answer:"Aceitar",key:0,layer_key:141},{answer:"Para mim",key:0,layer_key:142},{answer:"Procuro",key:0,layer_key:143},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:145},{answer:"Sublime",key:0,layer_key:146},{answer:"Recusar",key:0,layer_key:666}]}],layer_1_6:[{q:"Tantas palavras transformadas em sons, tantos pensamentos transformados em dons, tanta ironia na encarnação do dia, tanta fonte na encarnação da noite. De 12 espadas reunidas nascerá um rei sem feridas e só na simplicidade da ação, haverá um coro sem som. E no pensamento dos propensos unidos haverá de fato a união de vencidos; porque entre os que rodeiam os líderes buscando compreensão, neles os líderes só encontrarão sofridão, mas se os líderes do seu cerco só usar, com certeza a luta irão ganhar. Mortes existirão daqueles que vêm e vão no ciclo natural da reencarnação. Ser líder é mais que ação, ser líder é mais que sabedoria em verbo ou doação, ser líder ainda é transpor a emoção.",opt:[{answer:"Aceitar",key:0,layer_key:161},{answer:"Para mim",key:0,layer_key:163},{answer:"Procuro",key:0,layer_key:163},{answer:"Sinuoso",key:0,layer_key:164},{answer:"Segredo",key:0,layer_key:165},{answer:"Sublime",key:0,layer_key:166},{answer:"Recusar",key:0,layer_key:167}]}],layer_1_7:[{q:"Do nascer onde a experiência do tentar, desafia o conseguir, concluo que o tempo, independente do desenvolvimento biológico da espécie, é um treinamento psíquico que leva o ser a vitória de poder expressar o sentir do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:171},{answer:"Para mim",key:0,layer_key:172},{answer:"Procuro",key:0,layer_key:173},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:175},{answer:"Sublime",key:0,layer_key:176},{answer:"Recusar",key:0,layer_key:177}]}],layer_2_1:[{q:"Cuide ó alma, para que seu espírito quando alojado, tenha muita calma, para enfrentar o grande demônio que disputando a cadeira do senhor um dia ousou querer fazer a máquina do corpo sentir.",opt:[{answer:"Aceitar",key:0,layer_key:211},{answer:"Para mim",key:0,layer_key:212},{answer:"Procuro",key:0,layer_key:213},{answer:"Sinuoso",key:0,layer_key:214},{answer:"Segredo",key:0,layer_key:215},{answer:"Sublime",key:0,layer_key:216},{answer:"Recusar",key:0,layer_key:217}]}],layer_2_2:[{q:"Depois de vencido o cansaço físico e ter controlado a mente para suportar um martírio, o ser desabrocha energeticamente e está pronto para tentar entender a submissão da existência.",opt:[{answer:"Aceitar",key:0,layer_key:221},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:0,layer_key:223},{answer:"Sinuoso",key:0,layer_key:224},{answer:"Segredo",key:0,layer_key:225},{answer:"Sublime",key:0,layer_key:226},{answer:"Recusar",key:0,layer_key:227}]}],layer_2_3:[{q:`Eu estava impressionado com tanta luxúria e temia pela responsabilidade prestes a assumir. O senhor dos mundos estendeu as escrituras para que minha mão direita repousasse sobre elas e disse: 
 'Você jura acreditar eternamente na essência divina do ser humano?' 
 - Juro! 'Você jura lutar pela recuperação dos seres humanos que deixaram o egoísmo invadir a alma?' 
 - Juro! 'Você jura que usará sua espada sempre em prol dos seres humanos que acreditam nos seres humanos?' 
 - Juro! 'Você jura defender com a própria vida a inocência da alma diante das tentações da carne?' - Juro! 'Você jura tentar eternamente ensinar os seres humanos que o ouro é símbolo do suor do trabalho?' 
 - Juro! 'Você jura que por mais neblina a lhe embaçar a visão manterá o barco rumo aos dons do coração?' 
 - Juro! 'Você jura defender a voz que vem do alto das montanhas como símbolo da voz que parte do seu interior formando a voz da união pra todo sempre?' 
 -Juro! O céu nesse instante entrou em trovoadas e acordei assustado. Sonho estranho para se ter aqui no alto dessa montanha.`,opt:[{answer:"Aceitar",key:0,layer_key:231},{answer:"Para mim",key:0,layer_key:232},{answer:"Procuro",key:0,layer_key:233},{answer:"Sinuoso",key:0,layer_key:234},{answer:"Segredo",key:0,layer_key:235},{answer:"Sublime",key:0,layer_key:236},{answer:"Recusar",key:0,layer_key:237}]}],layer_2_5:[{q:"O bandido mata a alma e a carne anda solta, a carne presa foi subornada pela alma que deveria estar presa. Se o meu destino é trazer a manjedoura da justiça em terras onde o sangue derramado é santo, como implantar a felicidade sem ter um Cristo crucificado?",opt:[{answer:"Aceitar",key:0,layer_key:251},{answer:"Para mim",key:0,layer_key:252},{answer:"Procuro",key:0,layer_key:253},{answer:"Sinuoso",key:0,layer_key:254},{answer:"Segredo",key:0,layer_key:255},{answer:"Sublime",key:0,layer_key:256},{answer:"Recusar",key:0,layer_key:257}]}],layer_2_6:[{q:"Mesmo nas noites mais escuras, encobertas pelas nuvens, ver o raio cruzar os céus é lembrar a existência de um criador. Na certeza de que a tempestade traz a chuva que rega meu alimento, eu tenho também a certeza que minha próxima ceia será preparada com os frutos da minha colheita durante o luar em uma noite de céu estrelado.",opt:[{answer:"Aceitar",key:0,layer_key:261},{answer:"Para mim",key:0,layer_key:262},{answer:"Procuro",key:0,layer_key:263},{answer:"Sinuoso",key:0,layer_key:264},{answer:"Segredo",key:0,layer_key:265},{answer:"Sublime",key:0,layer_key:266},{answer:"Recusar",key:0,layer_key:267}]}],layer_3_1:[{q:"Certo dia a rainha quando questionada sobre que cor deveria pintar seus aposentos, disse: - Branco é bonito, dá amplitude e simboliza paz, mas suja tão fácil! - O amarelo lembra o ouro, a riqueza e a glória, deixaria meu ambiente glorificado, mas todo doente é amarelo. Será que isso não atrairia doenças ao meu sono ? - O azul lembra o céu, o mar, os cristais, é doce como a água, me faria navegar em sonhos de romances, mas é tão enjoativo, cansa os olhos, escurece o ambiente e acredito ser a cor que mais mancha! - Talvez o verde que lembra as matas, que lembra a sabedoria da cura, mas minha cama é marrom e verde com marrom não combinam bem. As plantas acabariam não se destacando. Verde com verde não faz bem. - Que faço eu? - O vermelho é uma cor forte e vitoriosa. Daria verdadeira glória a meu cômodo. Seria impressionante e digno dos mais reais. Mas ele me lembra sangue, sangue lembra morte, que devo eu responder? Que cor coloco em meus aposentos ? E a sábia Deusa então consultada responde a rainha: - Porque você não vai morar no quarto do rei ?",opt:[{answer:"Aceitar",key:0,layer_key:311},{answer:"Para mim",key:0,layer_key:312},{answer:"Procuro",key:0,layer_key:313},{answer:"Sinuoso",key:0,layer_key:314},{answer:"Segredo",key:0,layer_key:315},{answer:"Sublime",key:0,layer_key:316},{answer:"Recusar",key:0,layer_key:317}]}],layer_3_2:[{q:"Muitos me perguntam onde encontrar o prazer de viver. Na verdade, por falta de resposta, só consigo sentir que prazer é te ter. Muitos me perguntam se no paraíso a vida é realmente perene. Me questiono sem conhecer o lugar, mas sempre sinto vontade de te olhar e esse é meu lugar. Se no morar, no olhar ou no Ter, eu retrato felicidade de viver, paraíso com certeza ao seu lado é um bem querer.",opt:[{answer:"Aceitar",key:0,layer_key:321},{answer:"Para mim",key:0,layer_key:322},{answer:"Procuro",key:0,layer_key:323},{answer:"Sinuoso",key:0,layer_key:324},{answer:"Segredo",key:0,layer_key:325},{answer:"Sublime",key:0,layer_key:326},{answer:"Recusar",key:0,layer_key:327}]}],layer_3_3:[{q:"Nas asas do vento que te leva tão longe é que eu sinto a força que é necessária para quem quer encontrar-te no horizonte. Neste céu que vocês irão singrar, escreverei com as estrelas que fiel sou e sempre serei enquanto a espada estiver em prol de te velar.",opt:[{answer:"Aceitar",key:0,layer_key:331},{answer:"Para mim",key:0,layer_key:332},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:0,layer_key:334},{answer:"Segredo",key:0,layer_key:335},{answer:"Sublime",key:0,layer_key:336},{answer:"Recusar",key:0,layer_key:337}]}],layer_3_4:[{q:"Verme é quando alguém, identifica seus propósitos e altera seus desejos pelo simples fato de tê-lo descoberto. Cobra é quem exerce seus mais puros desejos sem ser descoberto ou intimidado se o for.",opt:[{answer:"Aceitar",key:0,layer_key:341},{answer:"Para mim",key:0,layer_key:342},{answer:"Procuro",key:0,layer_key:343},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:345},{answer:"Sublime",key:0,layer_key:346},{answer:"Recusar",key:0,layer_key:666}]}],layer_3_5:[{q:"Nesses pequenos intervalos onde os olhos nos separam, me sinto só vendado com seu lenço perfumado e atado em laços coloridos ao seu puro e digno coração.",opt:[{answer:"Aceitar",key:0,layer_key:351},{answer:"Para mim",key:0,layer_key:352},{answer:"Procuro",key:0,layer_key:353},{answer:"Sinuoso",key:0,layer_key:354},{answer:"Segredo",key:0,layer_key:355},{answer:"Sublime",key:0,layer_key:356},{answer:"Recusar",key:0,layer_key:357}]}],layer_3_6:[{q:"É muito bom quando meus exércitos retornam das campanhas pelo mundo onde empunhavam nossa bandeira. Não é tão bom quando não consigo dar a eles quando chegam, a mesma fé em meu reino, como os milagres que eles lá pregavam. É gratificante o desafio que tenho pela frente. Sou o extremo do orgulho, da nobreza, da honra e o máximo de insimplicidade para afirmar que vencerei.",opt:[{answer:"Aceitar",key:0,layer_key:361},{answer:"Para mim",key:0,layer_key:362},{answer:"Procuro",key:0,layer_key:363},{answer:"Sinuoso",key:0,layer_key:364},{answer:"Segredo",key:0,layer_key:365},{answer:"Sublime",key:0,layer_key:366},{answer:"Recusar",key:0,layer_key:367}]}],layer_3_7:[{q:"É muito bom quando meus exércitos retornam das campanhas pelo mundo onde empunhavam nossa bandeira. Não é tão bom quando não consigo dar a eles quando chegam, a mesma fé em meu reino, como os milagres que eles lá pregavam. É gratificante o desafio que tenho pela frente. Sou o extremo do orgulho, da nobreza, da honra e o máximo de insimplicidade para afirmar que vencerei.",opt:[{answer:"Aceitar",key:0,layer_key:361},{answer:"Para mim",key:0,layer_key:362},{answer:"Procuro",key:0,layer_key:363},{answer:"Sinuoso",key:0,layer_key:364},{answer:"Segredo",key:0,layer_key:365},{answer:"Sublime",key:0,layer_key:366},{answer:"Recusar",key:0,layer_key:367}]}],layer_4_1:[{q:"Existe areia do mar, existe areia do rio. Ah, terra lavada! Que do roxo, vermelho ou preta, te chamam de areia branca, sem saber, que pisam nela colorida; e reclamam quando atolados, mas não deixam de se banhar a beira das águas, enaltecendo o brilho que tu reluz.",opt:[{answer:"Aceitar",key:0,layer_key:411},{answer:"Para mim",key:0,layer_key:412},{answer:"Procuro",key:0,layer_key:413},{answer:"Sinuoso",key:0,layer_key:414},{answer:"Segredo",key:0,layer_key:415},{answer:"Sublime",key:0,layer_key:416},{answer:"Recusar",key:0,layer_key:417}]}],layer_4_2:[{q:"Quem afirmará que o sol tem mais valor que a lua e a lua mais que o sol? Quem poderá provar qual dos dois é mais belo? O ser não pode ficar sem dormir, por isso tem que se abdicar um pouco da lua e um pouco do sol.",opt:[{answer:"Aceitar",key:0,layer_key:421},{answer:"Para mim",key:0,layer_key:422},{answer:"Procuro",key:0,layer_key:423},{answer:"Sinuoso",key:0,layer_key:424},{answer:"Segredo",key:0,layer_key:425},{answer:"Sublime",key:0,layer_key:426},{answer:"Recusar",key:0,layer_key:427}]}],layer_4_3:[{q:"A água quando jorra na fonte é pura, e só se torna turva quando alguém a mistura na terra. Espere um pouco e a terra desce e a água continua pura, eternamente.",opt:[{answer:"Aceitar",key:0,layer_key:431},{answer:"Para mim",key:0,layer_key:432},{answer:"Procuro",key:0,layer_key:433},{answer:"Sinuoso",key:0,layer_key:434},{answer:"Segredo",key:0,layer_key:435},{answer:"Sublime",key:0,layer_key:436},{answer:"Recusar",key:0,layer_key:437}]}],layer_4_5:[{q:"Quantos aros são necessários no tronco de uma árvore para que o ser encarnado compreenda que mesmo que a árvore centenária tenha 10 aros a finalidade não foi determinar o tempo de existência mas sim simbolizar a marca da dor que leva a transpor um novo século ou um novo mundo.",opt:[{answer:"Aceitar",key:0,layer_key:451},{answer:"Para mim",key:0,layer_key:452},{answer:"Procuro",key:0,layer_key:453},{answer:"Sinuoso",key:0,layer_key:454},{answer:"Segredo",key:0,layer_key:455},{answer:"Sublime",key:0,layer_key:456},{answer:"Recusar",key:0,layer_key:457}]}],layer_4_6:[{q:"Na emenda eu tento esconder meu ponto fraco. Na emenda eu aproveito o velho, vendendo-o como novo. Na emenda eu analiso meu passado. Na emenda eu corrijo meu presente.",opt:[{answer:"Aceitar",key:0,layer_key:461},{answer:"Para mim",key:0,layer_key:462},{answer:"Procuro",key:0,layer_key:463},{answer:"Sinuoso",key:0,layer_key:464},{answer:"Segredo",key:0,layer_key:465},{answer:"Sublime",key:0,layer_key:466},{answer:"Recusar",key:0,layer_key:467}]}],layer_5_1:[{q:"Certa vez o lenhador teve um sonho onde as árvores falavam e ele se viu réu de um grande júri dos vegetais, sendo acusado de assassino; então o Juiz lhe perguntou: - Que defesa tem você para assassinar tantas vidas sem objetivo ? O lenhador respondeu: - Mas eu tenho um objetivo, eu comercializo madeira e sobrevivo disso, que seria do homem sem a lenha para queimar, era necessário que alguém fosse lenhador ! E o Juiz respondeu: - Alimentação básica do ser humano são os frutos que nós damos, então seu objetivo deveria ser nos preservar porque assim você e toda a sua raça garantiriam a sobrevivência. Por isso, eu o declaro culpado e o condeno a pena máxima de ser na próxima encarnação, um arbusto no meio dos homens.",opt:[{answer:"Aceitar",key:0,layer_key:511},{answer:"Para mim",key:0,layer_key:512},{answer:"Procuro",key:0,layer_key:513},{answer:"Sinuoso",key:0,layer_key:514},{answer:"Segredo",key:0,layer_key:515},{answer:"Sublime",key:0,layer_key:516},{answer:"Recusar",key:0,layer_key:517}]}],layer_5_2:[{q:"Estamos vivendo para aprender com o erro e não para conviver com ele.",opt:[{answer:"Aceitar",key:0,layer_key:521},{answer:"Para mim",key:0,layer_key:522},{answer:"Procuro",key:0,layer_key:523},{answer:"Sinuoso",key:0,layer_key:524},{answer:"Segredo",key:0,layer_key:525},{answer:"Sublime",key:0,layer_key:526},{answer:"Recusar",key:0,layer_key:527}]}],layer_5_3:[{q:"A ciência divina ao construir a máquina humana, criou um laboratório permanente de combate às exteriorizações não convenientes, mas a central racional não percebeu que aprender a nadar na água não era viver submerso.",opt:[{answer:"Aceitar",key:0,layer_key:531},{answer:"Para mim",key:0,layer_key:532},{answer:"Procuro",key:0,layer_key:533},{answer:"Sinuoso",key:0,layer_key:534},{answer:"Segredo",key:0,layer_key:535},{answer:"Sublime",key:0,layer_key:536},{answer:"Recusar",key:0,layer_key:537}]}],layer_5_4:[{q:"Se na unha não há um casco, no homem não há uma tartaruga. Na conclusão dedutiva existe lógica? Se a tartaruga enterra seus ovos na areia para terem vida, porque será que o homem sonha com eternidade quando enterra seus bens queridos após a morte?",opt:[{answer:"Aceitar",key:0,layer_key:541},{answer:"Para mim",key:0,layer_key:542},{answer:"Procuro",key:0,layer_key:543},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:545},{answer:"Sublime",key:0,layer_key:546},{answer:"Recusar",key:0,layer_key:666}]}],layer_5_5:[{q:"Esse planeta sempre foi, é, e será, o Jardim do Éden. Só precisamos matar 'Caim'.",opt:[{answer:"Aceitar",key:0,layer_key:551},{answer:"Para mim",key:0,layer_key:552},{answer:"Procuro",key:0,layer_key:553},{answer:"Sinuoso",key:0,layer_key:554},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:556},{answer:"Recusar",key:0,layer_key:557}]}],layer_5_6:[{q:"Me contaram que um passarinho muito belo carregava uma gargantilha brilhante ao pescoço e que se sentia por isso, melhor que os outros, até se proibindo de cantar por achar sua voz sagrada. Certo pesquisador, seguindo o passarinho ao ninho descobriu que ele era escravo de seres estranhos e que o colar era a marca da servidão. Quão estranho são os seres que apresentam sua vergonha de existência com histórias gloriosas sem coerência.",opt:[{answer:"Aceitar",key:0,layer_key:561},{answer:"Para mim",key:0,layer_key:562},{answer:"Procuro",key:0,layer_key:563},{answer:"Sinuoso",key:0,layer_key:564},{answer:"Segredo",key:0,layer_key:565},{answer:"Sublime",key:0,layer_key:566},{answer:"Recusar",key:0,layer_key:567}]}],layer_5_7:[{q:"A coroa de louros entregue ao vencedor era símbolo do próprio Nero antes de ser o crucificador.",opt:[{answer:"Aceitar",key:0,layer_key:571},{answer:"Para mim",key:0,layer_key:572},{answer:"Procuro",key:0,layer_key:573},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:575},{answer:"Sublime",key:0,layer_key:576},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_1:[{q:`Tudo é um alerta, 

 um despertar, 

 um sinal tentando nos avisar 

 que é hora de mudar, 

 porque enquanto pulsar 

 um respiro significando vida, 

 existe a esperança 

 de um mundo melhor. 

 Seja, acredite, 

 lute não desista, 

 até o dia que você 

 represente de verdade 

 um 'Sinal de vida'.`,opt:[{answer:"Aceitar",key:0,layer_key:611},{answer:"Para mim",key:0,layer_key:612},{answer:"Procuro",key:0,layer_key:613},{answer:"Sinuoso",key:0,layer_key:614},{answer:"Segredo",key:0,layer_key:615},{answer:"Sublime",key:0,layer_key:616},{answer:"Recusar",key:0,layer_key:617}]}],layer_6_2:[{q:`Quando vi meu exército todo destruído, 

 fiquei saudoso de minha pátria tão distante. 

 Lembrei-me de meus entes queridos, velhos amigos, 

 do cheiro de minha terra e pensei em chorar na solidão. 

 Nesta hora, uma luz desceu dos céus a me iluminar 

 e uma voz me perguntou: 

 - Não estais vivo? 

 Não viestes tão distante destruir o mal? 

 Valei-te da morte de teus companheiros 

 e ergue a tua espada, 

 pois enquanto existir um braço capaz de erguer a lâmina, 

 existe a esperança de vitória.`,opt:[{answer:"Aceitar",key:0,layer_key:621},{answer:"Para mim",key:0,layer_key:622},{answer:"Procuro",key:0,layer_key:623},{answer:"Sinuoso",key:0,layer_key:624},{answer:"Segredo",key:0,layer_key:625},{answer:"Sublime",key:0,layer_key:626},{answer:"Recusar",key:0,layer_key:627}]}],layer_6_3:[{q:`Certo dia me perdi na floresta 

 e a fome me devorava 

 a ponto de desejar a morte. 

 Tanto verde e eu não sabia o que comer, 

 o que seria salutar ou venenoso. 

 Três dias depois em pleno desespero, 

 descobri que, se eu tinha 

 coragem mental de querer morrer, 

 porque me preocupar com o que comer? 

 Abandonando o raciocínio, 

 passei a sentir a natureza 

 e saciei meu estômago sem me envenenar 

 e achei na intuição o caminho para retornar. 

 Já não estava perdida 

 em nenhuma parte do mundo. 

 Eu me encontrei.`,opt:[{answer:"Aceitar",key:0,layer_key:631},{answer:"Para mim",key:0,layer_key:632},{answer:"Procuro",key:0,layer_key:633},{answer:"Sinuoso",key:0,layer_key:634},{answer:"Segredo",key:0,layer_key:635},{answer:"Sublime",key:0,layer_key:636},{answer:"Recusar",key:0,layer_key:637}]}],layer_6_4:[{q:"Como pode as asas determinar o vôo se eu temo o vento.",opt:[{answer:"Aceitar",key:0,layer_key:641},{answer:"Para mim",key:0,layer_key:642},{answer:"Procuro",key:0,layer_key:643},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:645},{answer:"Sublime",key:0,layer_key:646},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_5:[{q:`A terra foi arada e as sementes plantadas. 

 Ali o agricultor depositou seus últimos recursos, 

 seu suor, sua fé 

 e não havia chuva já há algum tempo, 

 levando todo um planeta 

 a desesperança de uma falência de alma. 

 Como em uma circunstância igual, 

 pregar que a energia da esperança seria a salvação? 

 Estava escrito que a plantação havia de dar frutos. 

 E foi no dia em que o agricultor desesperançado, 

 à beira do suicídio, se embebedou, 

 é que eu pude lhe contar 

 que as sementes em baixo da terra estavam germinando 

 porque mesmo sem chuvas no céu, 

 existem infinitos rios sob seus pés.`,opt:[{answer:"Aceitar",key:0,layer_key:651},{answer:"Para mim",key:0,layer_key:652},{answer:"Procuro",key:0,layer_key:653},{answer:"Sinuoso",key:0,layer_key:654},{answer:"Segredo",key:0,layer_key:655},{answer:"Sublime",key:0,layer_key:656},{answer:"Recusar",key:0,layer_key:657}]}],layer_6_6:[{q:`Nem sempre o amanhecer 

 vem com o cheiro de flores colorindo as vistas. 

 Nem sempre o amanhecer 

 desponta dourado. 

 Nem sempre o amanhecer 

 nos inspira ao romantismo platônico da alma. 

 Nem sempre o amanhecer 

 nos trás a vontade de não sair do aconchego de outro corpo. 

 Devido a essa intemperança do amanhecer, 

 nascem as estações que quebram a monotonia dos corações. 

 Uma Deusa, vive em um dia, cinco estações, 

 porque ela acorda florida, 

 brilha como o sol, 

 inspira romantismo 

 e não me deixa pensar em outra coisa 

 a não ser ao lado dela estar. 

 E na quinta estação 

 ela me projeta ao céu, 

 me permitindo evolução.`,opt:[{answer:"Aceitar",key:0,layer_key:661},{answer:"Para mim",key:0,layer_key:662},{answer:"Procuro",key:0,layer_key:663},{answer:"Sinuoso",key:0,layer_key:664},{answer:"Segredo",key:0,layer_key:665},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:0,layer_key:667}]}],layer_6_7:[{q:`A fumaça ilude os olhos, 

 o cheiro forte dilata as narinas, 

 as lágrimas são forçosas 

 e o pulmão não resiste. 

 Pobre ser carnal 

 que necessita da chama das desgraças 

 e da consumação 

 para descobrir que acima da fumaça, 

 acima das nuvens, 

 acima do mundo carnal, 

 ele sempre foi imortal.`,opt:[{answer:"Aceitar",key:0,layer_key:671},{answer:"Para mim",key:0,layer_key:672},{answer:"Procuro",key:0,layer_key:673},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:675},{answer:"Sublime",key:0,layer_key:676},{answer:"Recusar",key:0,layer_key:666}]}],layer_7_1:[{q:"Porque a chuva é pura? Porque o rio é impuro? Porque o mar é salgado? Até quando o destino do ser vai continuar alterando o natural que nunca foi destino?",opt:[{answer:"Aceitar",key:0,layer_key:711},{answer:"Para mim",key:0,layer_key:712},{answer:"Procuro",key:0,layer_key:713},{answer:"Sinuoso",key:0,layer_key:714},{answer:"Segredo",key:0,layer_key:715},{answer:"Sublime",key:0,layer_key:716},{answer:"Recusar",key:0,layer_key:717}]}],layer_7_2:[{q:"Um filete de água, no alto de um morro, com a luz do sol, brilha como um diamante, com a luz da lua, brilha igual a um espelho. Mas a água pura do filete nasceu com o objetivo de matar a sede.",opt:[{answer:"Aceitar",key:0,layer_key:721},{answer:"Para mim",key:0,layer_key:722},{answer:"Procuro",key:0,layer_key:723},{answer:"Sinuoso",key:0,layer_key:724},{answer:"Segredo",key:0,layer_key:725},{answer:"Sublime",key:0,layer_key:726},{answer:"Recusar",key:0,layer_key:727}]}],layer_7_3:[{q:"Um caixão tem 4 ou 6 alças. E quem inventou o caixão? O inventar significa, com que objetivo alguém fez uma caixa de madeira algum dia.",opt:[{answer:"Aceitar",key:0,layer_key:731},{answer:"Para mim",key:0,layer_key:732},{answer:"Procuro",key:0,layer_key:733},{answer:"Sinuoso",key:0,layer_key:734},{answer:"Segredo",key:0,layer_key:735},{answer:"Sublime",key:0,layer_key:736},{answer:"Recusar",key:0,layer_key:737}]}],layer_7_5:[{q:"Porque a pedra da cachoeira é redonda e a pedra do mar nunca é redonda ?",opt:[{answer:"Aceitar",key:0,layer_key:751},{answer:"Para mim",key:0,layer_key:752},{answer:"Procuro",key:0,layer_key:753},{answer:"Sinuoso",key:0,layer_key:754},{answer:"Segredo",key:0,layer_key:755},{answer:"Sublime",key:0,layer_key:756},{answer:"Recusar",key:0,layer_key:757}]}],layer_7_6:[{q:"Uma adaga com pequeno suco na sua lâmina passa a se chamar arma branca porque provoca hemorragia fatal. Pobre do nome branco que um dia tentou simbolizar paz.",opt:[{answer:"Aceitar",key:0,layer_key:761},{answer:"Para mim",key:0,layer_key:762},{answer:"Procuro",key:0,layer_key:763},{answer:"Sinuoso",key:0,layer_key:764},{answer:"Segredo",key:0,layer_key:765},{answer:"Sublime",key:0,layer_key:766},{answer:"Recusar",key:1,layer_key:76}]},{q:"Qualquer seqüência nas páginas em branco, com certeza são os delírios dos sonhos que eu proporciono, àqueles que querem fazer do mundo um oásis individual e não um sistema comunitário da verdade.",opt:[{answer:"Aceitar",key:0,layer_key:761},{answer:"Para mim",key:0,layer_key:762},{answer:"Procuro",key:0,layer_key:763},{answer:"Sinuoso",key:0,layer_key:764},{answer:"Segredo",key:0,layer_key:765},{answer:"Sublime",key:0,layer_key:766},{answer:"Recusar",key:1,layer_key:76}]}],layer_1_1_1:[{q:"Como pode o tempo apagar as marcas da felicidade? Como pode o tempo destruir a imagem da prosperidade? Como pode o ser humano com o álibi do tempo, esquecer que uma alegria sempre foi eterna?",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:11,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:13,layer_key:1000},{answer:"Segredo",key:49,layer_key:1000},{answer:"Sublime",key:4,layer_key:1000},{answer:"Recusar",key:6,layer_key:1000}]}],layer_1_1_2:[{q:"Todo nome tem uma origem, toda origem provém de um significado, todo significado de uma observação. Quem conseguiu observar a natureza, deduziu as leis de sobrevivência. Quem conseguiu observar a vida dos seres vivos, entendeu a necessidade de um aprendizado preciso. Mas quem é que conseguiu observar o sentimento? Quem é que pode dizer algo dedutível sobre o sentir? Qual é o seu nome? O que significa? De onde você vem? Para onde você vai? Ligações tão etéreas que nos levam a divagar. Cíntia, talvez fosse... o passado de sentir... o futuro... quem sabe?",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:1,layer_key:1000},{answer:"Recusar",key:5,layer_key:1000}]}],layer_1_1_3:[{q:"Um dia um historiador resolveu retratar um episódio histórico, em grande filme sensacionalista e construiu como cenário uma réplica perfeita de um mundo de outrora. Ninguém assistiu o filme porque os atores escolhidos eram da época de hoje e nunca conseguiram representar o que a história escreveu e eles não viveram.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_1_1_4:[{q:"Deveria a terra se sentir indignada por não conseguir que a semente aflore ou deveria a semente reconhecer que não nasceu para germinar?",opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:11,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:19,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_1_1_5:[{q:"O sol e a lua a muito se namoram e as lendas dizem que um feitiço os mantêm tão distantes ao ponto de quando um sai o outro chega e somente nas raras eclipses podem saborear a união. Mas a lua é um satélite da terra, a terra um astro do sol e o sol, parte do universo onde o dia em que de fato alguém se encontrou só foi na destruição.",opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:19,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_1_1_6:[{q:"Porque o lírio sendo flor requer tanta ambientação e zelo. Porque a rosa sendo flor resiste ao tempo e ao dezelo. Porque o jardineiro cuida dos frágeis e os valoriza, quando os mais fortes deveriam ser louvados.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:29,layer_key:1000},{answer:"Recusar",key:1,layer_key:1000}]}],layer_1_1_7:[{q:"Esperar que a porta se abra por uma Deusa é viver a eternidade sonhando com o paraíso.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:1,layer_key:1000},{answer:"Procuro",key:11,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:29,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_1_2_1:[{q:"Certo dia o espelho, foi questionado pelo sol que lhe disse: - Eu sou mais poderoso que você, apesar de você parecer tanto comigo; seus raios são das mesmas cores, você também é redondo, só brilha de dia, mas eu sou mais poderoso de você ! E o espelho respondeu: - Meu amigo, Eu acredito que as pessoas que disputam o poder com sua própria imagem é porque temem as suas próprias imperfeições e tentam na guerra esconder a insegurança. Não sei se você é mais forte do que sua imagem, porque eu como espelho, lanço seus próprios raios contra você e um grande herói pode morrer pela sua própria espada.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:7,layer_key:1000},{answer:"Recusar",key:47,layer_key:1000}]}],layer_1_2_2:[{q:"Na estrada haviam muitas pedras e meus pés incandesciam em fogo, perfurados a cada passo. Era difícil transitar na névoa e era um prazer sonhar com um novo cargo a ser exercido na cidade próxima. Aleijado em meu destino, compreendi que a satisfação de um ideal é maior que a podridão do perecível.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:29,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:5,layer_key:1000},{answer:"Recusar",key:7,layer_key:1000}]}],layer_1_2_4:[{q:"Não chore, não grite, não lamente, essas armas são as bandeiras dos dissolventes. Grite, reclame e se inflame, porque são as armas dos sobreviventes. Mas se além você quiser ir e ter a oportunidade de ver o porvir, seja candidata ao terceiro milênio, usando as armas do sentir.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:29,layer_key:1000},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:5,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_1_2_5:[{q:"Na intenção dizem que mora a ação, mas se provém do coração com intensidade da emoção, como pode o corpo ter reação? Na intenção vaga meu pensamento, no meu corpo vive o tormento e no conflito do esquecimento fico duvidoso no sentimento. Deixo a vida passar com intenção de querer voar. Mas na carne fico retido porque no mundo fiz detido.",opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:19,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:5,layer_key:1000},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:47,layer_key:1000}]}],layer_1_2_6:[{q:"Na grande ceia eu parti o pão e nele simbolizei meu corpo; Dividi o vinho caracterizando meu sangue; Da simbologia de comermos juntos criaram a hóstia da fome ilusória; Do significado do trabalho onde meu sangue jorra, se embebedaram com meu vinho. Um dia uma pequena comunidade resgatará a plantação e não teremos nenhum verme na parreira. Nesse dia a fome da carne não existirá e a fome do espírito será tida como bênção do ser de poder evoluir.",opt:[{answer:"Aceitar",key:29,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:5,layer_key:1000},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_1_2_7:[{q:"Na criação do universo, segundo escritos antigos, o Criador privilegiou o planeta terra como o centro da Criação, e só criou as estrelas no universo para iluminar a noite do planeta em questão. Nesses escritos não se fala em outras vidas, em outras galáxias; nesses escritos somente aqui ele criou o céu e o infinito, o dia e a noite, enfeitou o chão com verde e desenhou animais para alegrar a vista. Esses escritos dizem ainda que foi aqui que ele criou o primeiro ser a sua imagem e dele a sua outra metade. Entro em delírio e pergunto: - Que Criador é esse que criou tanta beleza e deixa que os escritos afirmem que ele não mora aqui? Será que onde ele mora ele criou com maior perfeição? Como não tenho respostas, retorno aos escritos e num lampejo de luz vejo escrito: 'E Deus criou o céu e a terra.' E assim eu entendo que existe o infinito que os separa.",opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:29,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:7,layer_key:1000},{answer:"Segredo",key:27,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:47,layer_key:1000}]}],layer_1_3_1:[{q:"Como é interessante minha nave transpondo o universo. Me sinto mergulhar no consciente do ser e nele as névoas são muito espessas, pegajosas, quase que intransponíveis. Em cada cardeal que olho no meio dessa massa cerebral, vejo diferentes caminhos de uma verdade. Ao norte o poder do espírito, ao sul o poder dos músculos, ao leste sinto emanações oriundas de um poder intra-consciente, talvez mântricas, ao oeste vejo a ciência explodir em sabedoria, ao mesmo tempo, em que se afoga na incompatibilidade de associações. Como que por milagre, transponho essa massa cinzenta e me encontro em um mundo arcoirizado. O azul metálico é tão radiante que não consigo distinguir as fibras amarelas e vermelhas que rasgam seu velcro. Esferas energizadas transcorrem em harmonia e quando penso que se chocam, descubro que se uniram. Ignorância do consciente do ser, ao chamar-te de outro lado desconhecido, ignorância é o dissaber, que esses poderes tão almejados, vivem tão distante da pobreza cinzenta que nem percebem sua existência.",opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:29,layer_key:1000},{answer:"Sinuoso",key:7,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:7,layer_key:1000},{answer:"Recusar",key:47,layer_key:1000}]}],layer_1_3_2:[{q:"Se para pintar um quadro, o artista não contasse com uma inspiração divina que já mora desde o princípio da criação em seu espírito, o que seria da arte da criação?",opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:7,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:47,layer_key:1000},{answer:"Sublime",key:29,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_1_3_3:[{q:"O rio corre em sentido pro mais baixo até chegar ao mar. O desbravador até racha o crânio para ultrapassar uma barreira, para correr ao mar, mesmo que não consiga. A rainha vai tentando para mostrar aos outros que ela pode. A Deusa sabe que a água retida vai enchendo, até acumular volume suficiente para a barreira derrubar. A força da água pode até causar um desastre, mas é a lei.",opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:7,layer_key:1000},{answer:"Segredo",key:47,layer_key:1000},{answer:"Sublime",key:29,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_1_3_6:[{q:"Certo dia em uma festa junina, me desafiaram por ser pequenina e ousaram dizer que eu não conseguiria ao topo do pau de sebo glorificar-me. Todos estavam desesperados, tentando incansavelmente o insucesso e eu pequenina clamei aos deuses, invoquei os raios que abriram a terra sucumbindo o pau de sebo até o ponto dele servir-me como banco.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:29,layer_key:1000},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_1_3_7:[{q:"Estava lendo uma fábula em que a bela princesa presa na torre, era guardada por um grande dragão, para que o mundo não conhecesse sua beleza interna e a maldade reinasse; até o dia em que um cavalheiro perdido, em seu alazão branco, ostentoso e poderoso, resolveu libertá-la, e eles viveram felizes para sempre, num reino onde todos tinham direitos iguais. E me perguntaram então quando narrava a história: - Que armas usou esse guerreiro ? Eu respondi que nada mais que a loucura de seguir a imaginação do sentir, transformando o dragão em brinquedo e a prisão em moradia. E eles ainda insistiram e perguntaram: - Mas porquê ela ? E antes que eu respondesse, um raio cruzou o céu e uma voz respondeu: - Estava escrito.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:7,layer_key:1000},{answer:"Sinuoso",key:47,layer_key:1000},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:27,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_1_4_1:[{q:"Na reviravolta que dei no ar durante minha cambalhota, era interessante brincar com o ar, ficar de ponta cabeça, observar o susto dos adultos e ver por baixo da saia das fêmeas; mais interessante ainda era descobrir que meu corpo ao cair sozinho, se ajeitava ao chão de modo a não me machucar. Como é bom poder saltar no ar sem me preocupar onde parar. Como é ruim ter que aprender a ter medo, receio e educação social com o álibi de que isso é bom para mim. Gostaria de poder nascer até o dia de falar através de um corpo, só para dizer: '- Se queres me ajudar a preservar a minha vida na carne, ensina-me a sempre tentar!'",opt:[{answer:"Aceitar",key:7,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:47,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:27,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_1_4_2:[{q:"Entrei na mata e abri uma trilha, dissipando toda relva por onde passava. Depois de muito andar, percebi que o tempo havia se esvaído e que pouco me restava de vida em carne para chegar a algum lugar. Fechei os olhos e sonhei com a cidade construída e não quis despertar. Por causa desse sonho, perdi o resto que ainda tinha e maculei a verdade de meu espírito. Tive que acordar e nesse instante acordada, tenho vergonha de chorar.",opt:[{answer:"Aceitar",key:47,layer_key:1000},{answer:"Para mim",key:51,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:27,layer_key:1000},{answer:"Segredo",key:15,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:33,layer_key:1000}]}],layer_1_4_3:[{q:"Na mata não existe segredos a serem descobertos, na mata só existe um arsenal de armas para tempos de guerra. No mar não existe segredos ocultos, só existe a força que eu preciso para carregar minha espada. No ar nada tenho a temer, pois nele só existe, a escola que me ensina a não ter medo de voar.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:47,layer_key:1000},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:51,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:15,layer_key:1000},{answer:"Recusar",key:33,layer_key:1000}]}],layer_1_4_5:[{q:"Quando partimos em 16, havia o equilíbrio dentro de probabilidades de conhecimentos que necessitaríamos no planeta terra. Devido às perdas, a tentativa de acumular funções se tornou um labirinto do desvio e nas confusões das dores, até o verdadeiro se perdeu. Continuo tentando olhar as estrelas, sentado no fundo do mar. Sei que é quase impossível e que posso me afogar, mas é preferível morrer na carne tentando atingir o que me propus, do que ser nobre na vaidade e não me sentir bem na armadura de sangue.",opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:27,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:15,layer_key:1000},{answer:"Sublime",key:32,layer_key:1000},{answer:"Recusar",key:33,layer_key:1000}]}],layer_1_4_6:[{q:"Tão longe, sua vida pulsa, entre a busca da estabilidade e a vivência da felicidade. Tão longe, sua alma sente, a amargor da saudade e eu me preocupo com sua sanidade. Tão perto, eu lhe procuro, no espírito verdadeiro de luta e você me nega pelo senso de conduta. Tão perto, você, mal ouve a minha mensagem. Tão longe, te espero, ansioso do regresso dessa viagem. Volte sim, com a espada na mão e eu te entregarei as mãos cheias de devoção.",opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:27,layer_key:1000},{answer:"Procuro",key:15,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_1_6_1:[{q:"Nas emanações da água que nasce e percorre o interior da terra se tem a sensação de veias levando o sangue que sustenta o corpo. Na areia e na pedra se fazem os sulcos e o alicerce, como a carne que molda a forma. E nos cristais se encontra todo o pensar, a essência viva que faz a terra ou o corpo funcionar. Mas o Deus da terra ou do homem ainda mora na fé daqueles que ousam acreditar na nova raça.",opt:[{answer:"Aceitar",key:32,layer_key:1000},{answer:"Para mim",key:51,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:36,layer_key:1000},{answer:"Segredo",key:15,layer_key:1000},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_1_6_2:[{q:"No meu caminho muitas pedras esfolavam minha carne no andar, não dando tempo aos meus pés de calejar. No meu caminho o sol desabotoava minha pele não dando tempo da restituição que a água pede. No meu caminho o cansaço destruía meu estímulo não dando tempo do repouso em meu destino. Ajoelhei-me e orei. A terra virou areia, o sol se pôs e eu adormeci. Acordei num lindo luar em campo sem estrada com uma pá na mão e uma voz me disse: - Eis o teu caminho chegando ao fim. Te dou os Serafins para ajudá-lo nesta implantação, mas se não cavares a terra com afinco, sobrepujando seu cansaço; se não andares até sangrar teus pés espalhando as sementes e se dormires por descuido um só segundo, o sol nascerá e suas sementes não germinarão. Mas se fores fiel ao teu sentir, serás fiel ao teu destino e honrarás o teu trabalho lavrando a terra sem descanso e te asseguro que comerás o fruto do porvir.",opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:15,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:36,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_1_6_3:[{q:"Ser jardineiro é perfumar teu caminho quando passeias pelo campo. Ser pedreiro é proteger-te da chuva para que repouses à voz de um canto. Ser ferreiro é te produzir os mais belos símbolos imaginando o toque de tuas mãos. Ser o Criador é lamentar o dia que a dividi com o mundo.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:36,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:15,layer_key:5},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_1_6_4:[{q:"Me embebedo em seu cheiro, me delicio em seu suor e entre as duas fragrâncias, não sei o que é melhor. Se essência produzida se espalha pelo vento, seu cheiro em corpo ardendo me leva a sonhar melhor. E ainda se criança fosse, em seu colo me perfumaria, mas jamais deixaria que outro ser tão perto chegasse do meu querer. E ainda querendo cantar-te, num verso elogiar-te, lhe afirmo sem temor que em teu cheiro vivo um amor.",opt:[{answer:"Aceitar",key:15,layer_key:1000},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:44,layer_key:1000}]}],layer_1_6_5:[{q:"Que mal há em desejar-te Que crime cometo ao olhar-te Onde existe um anseio tão forte, com certeza não existe a morte. E se meu pulsar vibra mais que meu olhar, me dê a mão, vamos caminhar e bem longe em segredo poderei contar que só vivo por te amar.",opt:[{answer:"Aceitar",key:15,layer_key:1000},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:44,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:46,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:32,layer_key:1000}]}],layer_1_6_6:[{q:"Como pode o pássaro mãe que na mitologia se originou sozinho para ser o procriador de uma nova raça da liberdade, viver e perpetuar sem se relacionar intimamente com a coragem da razão simplificada em ação.",opt:[{answer:"Aceitar",key:15,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:33,layer_key:1000},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:36,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_1_6_7:[{q:"Se na essência de um perfume exalado o vento é o responsável em transportar essa essência através do mundo, que culpa tem a flor que naturalmente pela criação de Deus tem um cheiro agradável e vive ao vento.",opt:[{answer:"Aceitar",key:15,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:33,layer_key:1000},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:32,layer_key:1000},{answer:"Recusar",key:46,layer_key:1000}]}],layer_1_7_1:[{q:"Quando o universo desaguou no marasmo da solidão, o grande Criador resolveu então criar mensageiros que aliviassem o amargor do coração e nesses seres inigualáveis, mensageiros intocáveis, se deu o dom de iluminar a escuridão para que os seres jamais sentissem a sofridão. Mas como regra principal, foi lhe dada a incumbência do equilíbrio, onde só poderiam fazer par, suprindo as carências afetivas do caminho e aliviando a dor, se com esses seres se abstivessem de um sentimento chamado amor. A solidão seria sua companhia e muito longe estaria seu complemento angelical. Só significa sozinha, mas não no caminho. Anjo significa sublime e angelical, puro, acima do real. E seu nome Solange, me inspira o anjo solitário que acompanhou fielmente cada ser na escuridão.",opt:[{answer:"Aceitar",key:44,layer_key:1000},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:46,layer_key:1000},{answer:"Sublime",key:11,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_1_7_2:[{q:"Quando o ser perdido em uma trilha encontra uma bifurcação, questiona sua falta de sorte por não saber qual dos caminhos seguir. E ali ele passa horas pensativo e finaliza tomando um rumo pelo impulso. Interessante questionar: Como pode reclamar sobre o caminho quem perdido está? Interessante questionar: Porque o ser nesta hora não usa o raciocínio para analisar, pela análise da terra pisada, qual o caminho mais usado ou principalmente, porque não fecha os olhos e simplesmente segue o sentir? Uma teoria diz que ao perder-se, siga para o norte, mas isso está solidificado em uma bússola que sente a imantação lá existente. Quando perdido, eu lhe aconselho amigo querido, só caminhe de dia, em sol claro, de olhos fechados, ao sabor do vento.",opt:[{answer:"Aceitar",key:44,layer_key:1000},{answer:"Para mim",key:36,layer_key:1000},{answer:"Procuro",key:46,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:38,layer_key:1000}]}],layer_1_7_3:[{q:"Ao olhar o fogo e sentir seu fascínio, me confundo entre a beleza da claridade e a perfeição química da natureza. E ao tentar ser dono de tanta fascinação, queimo a mão na perfeição da defesa, de preservação, que um criador instaurou.",opt:[{answer:"Aceitar",key:44,layer_key:1000},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:36,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:38,layer_key:1000}]}],layer_1_7_5:[{q:"Quando descobri que a luz projetada ao infinito se curvava em círculo e retornava à origem, questionei-me se o infinito era redondo ou a luz tinha um direcionador.",opt:[{answer:"Aceitar",key:36,layer_key:1000},{answer:"Para mim",key:44,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:46,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_1_7_6:[{q:"Certo dia em Avalon, me neguei como sacerdotisa e duvidei que poderia atingir meu mundo mágico. A barca não chegou. Avalon nem em sonho e no reino dos sacerdotes nem sino havia. Fui projetada a um terceiro vale onde o tempo não existia; lá perdi minha honra e abandonei por esquecimento de dignidade meus objetivos do sentir. Depois de séculos acordei como musa aberrante da pré-história e descobri que pela minha vontade o tempo não existe e que aqui, a minha vontade vigora. Aqui construirei o castelo de Avalon e o Templo jamais visto aos olhos de um mortal. Meu nome foi escrito na história, consagrado no Egito e será louvado agora.",opt:[{answer:"Aceitar",key:44,layer_key:1000},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:36,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:38,layer_key:1000}]}],layer_2_1_1:[{q:"Me perdi na floresta quando ao cair da noite o medo me assolou a alma e resolvi sem opção, procurar como meu guardião o rei da selva. Se eu estivesse compactuado com o mais forte, quem poderia estar contra mim? E ao me aproximar do reino do grande líder, parte de meu braço foi devorado pelos seus filhotes; ainda em fuga, desesperada e sangrando muito, acober-tei-me em uma toca de lobos e lá o sangue de minha ferida foi lambido com saliva cicatrizante. Alimentei-me do leite da loba e conheci todas as trilhas da selva. Aprendi sem dúvida que nem sempre o rei é aquele que reina, na maioria das vezes é aquele que impinge a força. Aprendi também a não ter medo de lobos. Só não contei que eu tinha que uivar a lua todas as noites.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:44,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:46,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_2_1_2:[{q:"Questionei a lágrima, se ela brotava de uma dor ou se era colírio a embaçar os meus olhos pelo amor. A lágrima envolveu meus olhos e quase gotejou e antes que escorresse, refletiu a luz e me contou: - Nada mais sou do que você hoje e amanhã. É raro durante a evolução de um ser vivente colocar o sentir em ação para todo o sempre.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:13,layer_key:1000},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:6,layer_key:1000},{answer:"Sublime",key:38,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_1_3:[{q:"O céu se fechava em negro e o teto estava tão próximo que a impressão dos finais dos tempos era latente em meu coração. Sentíamos o cheiro do dilúvio e os raios rasgando o negro atemorizavam até a morte. Não havia abrigo, não havia socorro, não havia um amigo, nem um pastor para a extrema-unção. De medo e temendo meu próprio pavor, ergui os olhos e orei para que a tempestade não fosse tão impiedosa quanto se demonstrava ser. E depois de horas de pranto e de terror puro de alma, as primeiras gotas de chuva molharam meus lábios e lavaram meus olhos. Percebi na pureza da água que descia dos céus, o bálsamo reconfortante ao meu espírito e pedi perdão ao criador, por, impregnação mental, ter ousado temer as manifestações de suas bênçãos.",opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:10,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:38,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_1_4:[{q:"Como me perdi durante a tempestade era possível deduzir; mas como cheguei ao extremo do mundo, entre as geleiras, eu não podia nem sequer imaginar. Entre a beleza das montanhas brancas cobertas pelo céu azulado eu tremia de frio e de medo de não achar o meu caminho. Foi quando observei um animal cinza e preto que eu jamais vira aplaudindo a minha chegada. Percebi que se ali existia uma criação de Deus, que era capaz de se sentir feliz com minha presença, era possível que eu não estivesse perdida e sim me encontrando.",opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:38,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:6,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000}]}],layer_2_1_5:[{q:"Para tecer minha rede, transei muitos fios e percorri muitas matas, desgastei meus dedos e em sangue fiz cada nó. No orgulho da primeira pescaria, usando a rede do meu sentir, senti amor, respeito e principalmente, uma conotação de semelhança com os peixes, e destruí a rede da vida que embrulhava meu cérebro.",opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:6,layer_key:1000},{answer:"Sinuoso",key:38,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:17,layer_key:1000}]}],layer_2_1_6:[{q:"O dia que o ser enxergar pelo sentir, não haverá solidão, porque literalmente ele descobrirá que nunca foi um e que nunca esteve só.",opt:[{answer:"Aceitar",key:49,layer_key:1000},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:10,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:38,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_1_7:[{q:"Quando o inverno começou a se aproximar, os pássaros começaram sua imigração para o sul e eu pergunto: - Eles têm bússola ou erraram o caminho?",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:38,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:22,layer_key:1000}]}],layer_2_2_1:[{q:"Realizar é uma obra conjunta aonde, onde chegar é de todos e o individual é uma grande solidão, que no percurso, se divide com poucos solidários de alma.",opt:[{answer:"Aceitar",key:38,layer_key:1000},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:10,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:22,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_2_2_3:[{q:"Juntei areia e construí um pequeno castelo, As ondas vieram e desmancharam meu prazer, mas descobri que meu maior prazer, era recomeçar a reconstruir.",opt:[{answer:"Aceitar",key:6,layer_key:1000},{answer:"Para mim",key:9,layer_key:1000},{answer:"Procuro",key:10,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:22,layer_key:1000}]}],layer_2_2_4:[{q:"O rouxinol liberava seu peito emitindo o mais belo som que meus ouvidos podiam conceber e jamais em todas as armadilhas e arapucas construídas consegui tê-lo para mim. Certo dia não mais ouvi o rouxinol cantar e ao abrir a janela, percebi que as árvores que me rodeavam haviam sido derrubadas. Entendi então que o que é divino, é providencial. É correlato à natureza e não ao progresso.",opt:[{answer:"Aceitar",key:6,layer_key:1000},{answer:"Para mim",key:10,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:9,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:35,layer_key:1000}]}],layer_2_2_5:[{q:"A sedução ultrapassa a emoção. Tinge um limiar da razão e se torna a própria perdição no segundo seguinte da ação. No ser que não tem devoção é necessário além do coração, a benção da Criação.",opt:[{answer:"Aceitar",key:9,layer_key:1000},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:10,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:22,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_2_6:[{q:"Na viagem pelo universo, na busca de simbolizar a expressão mais pura da divindade, retornei desgastado e desiludido por não ter encontrado. E ao passar os portões de meu reino, debrucei-me no colo de minha Deusa e lastimei a existência. Neste instante, o Guardião, sabendo do relato, insultou-se e quase me pôs de lado pela covardia e desistência que estavam me acobertando. E quando a Deusa nos interrompeu num longo abraço a três, uma aura de luz sobre nós incorreu, majestosa, divina.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:10,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:17,layer_key:1000},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:9,layer_key:1000},{answer:"Recusar",key:48,layer_key:1000}]}],layer_2_2_7:[{q:"Se o mundo fosse meu, só existiria uma cor para que não houvesse o dissabor de diferenciar a beleza do preto ou do branco.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:10,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:17,layer_key:1000},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:48,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000}]}],layer_2_3_1:[{q:"Saudosa tribo, saudosa morada; ar livre, alimento puro, pesca ignorada. Do pajé as doenças incuráveis onde a morte era o encontro de uma nova vida de glórias. Que bom era não saber que a causa poderia ter cura. Do cacique o respeito da coragem e a liberdade de desafiar-lhe o cargo se mais forte eu fosse. Dos meus enfeites, prendas simbólicas de minhas vitórias, que transformavam a cada combate o meu nome. Saudosa tribo, onde vivíamos como família. De fato desta longínqua lembrança, quase tenho a certeza, que só éramos felizes em alma porque os fracos morriam cedo.",opt:[{answer:"Aceitar",key:9,layer_key:1000},{answer:"Para mim",key:17,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:48,layer_key:1000}]}],layer_2_3_2:[{q:"No rastro de suas marcas, flutuo em seu perfume. Se existe a trilha aberta hoje, tenho medo das emboscadas que possam existir planejadas por quem foi na frente. Que tiranos habitam esse mundo que temem aqueles que tentam seguí-los? Que líderes são esses que temem perder o lugar aos que vêm? Da minha terra saudosa, lembranças me dizem que o verdadeiro líder é aquele que prepara o porvir ao escolhido que sempre será melhor que ele mesmo. Em meu lago, o líder era o tempo, que determinava a inconstância da terra e era justo a ponto de, como tempo, nunca ter tempo de aparecer como líder e como líder sempre tinha tempo para administrar o tempo que ia aparecer. Do tridente tive medo, do seu dono lembranças das simbologias mitológicas, do meu passado nuvens brancas, do meu presente tempestades, do meu futuro esperança. Este talvez seja o resumo de minha alma ansiosa que continua sobrepujando este corpo mal cheiroso querendo vingar a profecia que dizia: - Dias virão em que os homens na terra, da terra nada terão, mas que do corpo adubo farão, na esperança do nascer de um novo coração, plantado na alma de uma deusa, pulsado por um mago, reinado por um guardião. E então o céu de azul tornar-se-á amarelo e toda carne podre derreterá no nascer da nova raça.",opt:[{answer:"Aceitar",key:14,layer_key:1000},{answer:"Para mim",key:9,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_3_3:[{q:"Em cada trança do bordado encontro harmonia dos dedos com a agulha que seguem mecanicamente os nós, enquanto a mente viaja em outros cantos. A mão borda, tricota ou costura, a mente interna cantarola uma música sob as imagens de uma história de felicidade, ao mesmo tempo, em que se assiste as imagens da novela, se ouve a conversa do vizinho, se lembra das varizes precoces e se suspira pelo amor não realizado. Quantas mentes habitam neste instante o mesmo corpo? Serão divisões ou serão comunhões? Seria loucura falar consigo mesmo ou existe alguém a lhe falar? Entre as dúvidas, continuo tricotando, sonhando com um plebiscito.",opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:9,layer_key:1000}]}],layer_2_3_4:[{q:"O céu estava nublado e a garoa fina umedecia minha face, rubra pela dor do vento frio. Fixava o céu em busca de uma estrela viril que ousasse desafiar o nublar e então só para mim brilhar. Já desiludido, voltei ao meu ninho com o olhar triste e perdido de não ter visto nem estrela, nem luar. E no aconchego do meu lar, ainda a lastimar, vejo incandescer ao meu lado, uma luz sem tamanho, para não mais esquecer, que enquanto buscava no frio insólito a ilusão, dentro de casa pulsava meu coração.",opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:9,layer_key:1000},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_2_3_5:[{q:"Fui morar no mato e tive medo dos bichos. Fui para a cidade e tive medo dos bichos. Tentei subir a montanha e tive medo dos bichos. Resolvi no mar estar e tive medo dos bichos. Conclui que em qualquer lugar os bichos reinam, ameaçando aquele a quem temem. Resolvi ser uma cidadã do mundo, escondendo minhas intenções e todos os bichos passaram a me temer.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:48,layer_key:1000},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:20,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:9,layer_key:1000}]}],layer_2_3_6:[{q:"Estudei rituais, buscando a harmonia, e meu espírito ansiava livrar-se da agonia. Busquei seitas e conceitos na noite e no dia e jamais imaginei o terror que teria. Vendi meu corpo, me tornei comum, voltas eu dei, sem ir a lugar nenhum. Prendi o espírito, chorei, Porque? nem eu sei! Desiludida ao mundo me entreguei, reinante e praticante do ceticismo que me tornei, e nas andanças, da imagem conceitos criei, abandonando o mágico, em material me tornei. Estátua bem moldada, inigualável e bela, tão destacável quanto fria eu estátua era; mas a vida me impunha e nas pujanças eu ia, cortejada em desfiles, louvada como eu queria. Na catedral maior, a multidão se reuniu, em aplausos eu passava, ao altar o povo me conduziu, era um dia diferente, especial diria eu, pois a estátua que me tornara, soltava lágrimas de Deus.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:48,layer_key:1000},{answer:"Sinuoso",key:9,layer_key:1000},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_2_3_7:[{q:"A distância enaltece o prazer da saudade e esses dois até se tornam uma eternidade. Por mais perto que o espírito possa estar, senti-la na aproximação me traz um bem estar. Outros tempos diria que tudo isso é amor, hoje tenho certeza, que você presente é um doce sabor.",opt:[{answer:"Aceitar",key:48,layer_key:1000},{answer:"Para mim",key:9,layer_key:1000},{answer:"Procuro",key:50,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_2_5_1:[{q:"Quando me contaram que o fênix poderia renascer das cinzas, porque na queima de seu corpo geraria o calor para chocar seu filhote, eu me resignei na alma e entendi o quanto criar é necessário abdicar de si mesmo. Quisera ser o Fênix da vida e vivenciar o nascimento na terra de um fruto tão belo, de um fruto tão sublime. Quisera vivenciar o nascimento da Criação.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:35,layer_key:1000},{answer:"Procuro",key:48,layer_key:1000},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:20,layer_key:1000},{answer:"Sublime",key:24,layer_key:1000},{answer:"Recusar",key:21,layer_key:1000}]}],layer_2_5_2:[{q:"Observando a abelha como curioso, me imaginei fabricando o mel e carregando ferrões. Descobri que nunca poderia morar numa colmeia enquanto não tivesse dentro de mim o equilíbrio necessário para produzir a cera para todos e ferroar morrendo para salvar minha rainha.",opt:[{answer:"Aceitar",key:48,layer_key:1000},{answer:"Para mim",key:35,layer_key:1000},{answer:"Procuro",key:50,layer_key:1000},{answer:"Sinuoso",key:20,layer_key:1000},{answer:"Segredo",key:24,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:2,layer_key:1000}]}],layer_2_5_3:[{q:"Certa vez tive a curiosidade de cavar um buraco tão profundo para desvendar os mistérios da terra. Descobri água pura e saudável e saciei minha sede, descobri gases que me dificultavam a respiração mas que o mundo comercializou em grande combustão; encontrei minérios desconhecidos, cavernas tenebrosas, um líquido preto e podre com cheiro forte que me causava náuseas; me enriqueci na comercialização desse ouro preto e me desgracei na morte por ter colaborado na destruição que esse ouro podre causou na cobiça mental do ser encarnado.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:35,layer_key:1000},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:24,layer_key:1000},{answer:"Recusar",key:21,layer_key:1000}]}],layer_2_5_4:[{q:"Certo dia fui na fazenda vizinha, na esperança de comprar por um bom preço alguns caquis que ali apodreciam devido a quantidade que nascera. Qual não foi minha surpresa ao ser recebido de uma forma inóspita e ter que voltar para casa sem nenhum produto, porque o caqui mais podre que ele tinha, custava mais caro que minha alma.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:50,layer_key:1000},{answer:"Sinuoso",key:35,layer_key:1000},{answer:"Segredo",key:20,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:21,layer_key:1000}]}],layer_2_5_5:[{q:"Havia uma virtude naquele povo que jamais seria destruída, durante a eternidade. Era a virtude de ser, parte integrante da natureza e nunca reinante.",opt:[{answer:"Aceitar",key:50,layer_key:1000},{answer:"Para mim",key:20,layer_key:1000},{answer:"Procuro",key:24,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:21,layer_key:1000},{answer:"Sublime",key:35,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_5_6:[{q:"Que seria do canto sem o sopro, que seria do uivo sem uma corda vibrante, que seria do vento sem as folhas, que seria do canto sem o vento. Onde está o peso da importância senão na associação onde quem dá recebeu e quem recebeu sempre deu, principalmente satisfação e prazer em simplesmente ser útil.",opt:[{answer:"Aceitar",key:35,layer_key:1000},{answer:"Para mim",key:50,layer_key:1000},{answer:"Procuro",key:41,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_2_5_7:[{q:"Éramos em tantas irmãs a pastorear a terra tão árida e seca, que a aparição de um macho em nossa aldeia foi um vislumbre ao meu pai. Oferecer Sara em casamento em troca de trabalho masculino era contrariar as leis, de que Raquel por prioridade seria de direito. E quando dentro dessa mascanha infernal, substitui minha irmã ao altar por ordem de meu senhor, indignei minha alma e prometi, que por mais que a terra fosse árida e água não houvesse para as ovelhas, serviria ao meu esposo como escrava, mas que nunca, por toda a eternidade, nenhum senhor teria meu coração.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:50,layer_key:1000},{answer:"Procuro",key:20,layer_key:1000},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:24,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:0,layer_key:35}]}],layer_2_6_1:[{q:"Todo dia ao amanhecer, caminhava até o topo da montanha para ver o sol nascer. Era um espetáculo inigualável e novo a cada instante. Quando repousava ficava ansioso pelo novo despertar. Certo manhã acreditei, nada mais ter de novo para olhar e a montanha deixei de visitar. Minha vida ficou triste e solitária sem que eu soubesse porque. Certo dia, já em desespero, subi a montanha ao entardecer e lá estava o sol preparando-se para deitar no horizonte. Chorei, pois se eu não tivesse conotação de horário não distinguiria a aurora do entardecer. Minha felicidade era de alma pelo fato de poder admirar livremente aquilo que livremente se põe para ser admirado.",opt:[{answer:"Aceitar",key:20,layer_key:1000},{answer:"Para mim",key:41,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000},{answer:"Sinuoso",key:24,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:21,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_6_2:[{q:"O condor ao rasgar os céus em sua natureza intuitiva, tem plena consciência do tempo e da hora vespertina. No singrar hilariante através do brincar com o vento, elabora vôos intrigantes, iludindo até o pensamento. Como criança geniosa vivendo aventuras, vive zoando no ar em peripécias e travessuras. No infinito hilariante, sente a dor em seu ego perdido, e mergulha no horizonte à procura de seu sonho querido.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:24,layer_key:1000},{answer:"Procuro",key:21,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:30,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000}]}],layer_2_6_3:[{q:"O vento varria a terra como nunca fora visto em nenhuma época. A poeira se misturava ao ar e tingia as nuvens. As árvores envergavam, os animais se escondiam, tamanha foi a ventania em todo o planeta que durante semanas nas ruas ninguém ousou sair. Uma grande tempestade e finalmente a bonança, céu azul, sol firme, tranquilidade no ar. Abri a porta, caminhei até o jardim, respirei profundamente o ar puro e admirei a paz existente. Olhei a terra e ali havia um jardim, que só nasce no oriente, bem a meus pés. Chorei como criança e entendi que muitas vezes o criador para expandir a existência e ter certeza da sobrevivência de uma espécie não poupa recursos.",opt:[{answer:"Aceitar",key:21,layer_key:1000},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:30,layer_key:1000},{answer:"Recusar",key:8,layer_key:1000}]}],layer_2_6_4:[{q:"Lá no céu tem uma estrela que toda noite eu me inspiro, sonho e suspiro. Entro para dormir e não percebo que estou cego devido à luz da estrela que habita em meu próprio lar.",opt:[{answer:"Aceitar",key:21,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:18,layer_key:1000}]}],layer_2_6_5:[{q:"O segredo da divindade é expressar quando necessário pelo som uma mensagem. Uma mensagem é transmitida na essência sem enfeites. Quem muito fala pouco faz. Quem muito expressa pouco sente. Quem muito fala muito pensa.",opt:[{answer:"Aceitar",key:41,layer_key:1000},{answer:"Para mim",key:21,layer_key:1000},{answer:"Procuro",key:2,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:8,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_2_6_6:[{q:"Não havia onde me abrigar, nem teto, nem casa, nem lar, nem o vento perdoava o meu lamentar e não havia árvore a me consolar. Derretia no sol escaldante como se eu fosse um nada delirante. Fingia, mentia e enganava essa plebe que me cortejava, mas lá dentro tinha consciência que o dia chegará para minha penitência e se meu cantil não estiver preparado morrerei com honra e calado, mas como nasci para a terra arar, tenho certeza que esse castigo vou suplantar.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:8,layer_key:1000},{answer:"Recusar",key:28,layer_key:1000}]}],layer_2_6_7:[{q:"Feliz do cacto que nasce no deserto porque reina ao armazenar água onde ninguém a tem. Feliz da rosa que nasce num jardim tropical porque floresce entre paixões normais. Infeliz o cacto à beira do rio que já apodrece no pisar de quem desembarca. Infeliz a rosa no vaso ou no caixão que pela beleza, morre sem sedução. Quisera eu te mostrar, na popa da flor... uma rosa, em sua raiz... a fortidão de um cacto. Porque mesmo o pólen, que é levado pelo vento germina no ar.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:8,layer_key:1000},{answer:"Recusar",key:18,layer_key:1000}]}],layer_3_1_1:[{q:"Roda redemoinho e me leve ao caminho. Gire cata-vento anunciando meu evento. Glose saudosa terra que meu caminho é que impera. Imprime folha santa a voz que não canta. Sou suor em dó numa nota que canta só. Sou tenor por devoção do sentimento à emoção. Ao Mago tiro a prosa. Do guardião a espada e a grosa. Mas da Deusa em harmonia canta o universo uma melodia que faz a noite virar dia porque a Deusa é a própria sinfonia.",opt:[{answer:"Aceitar",key:16,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:2,layer_key:1000},{answer:"Sinuoso",key:30,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:18,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_3_1_2:[{q:"Meu abraço, meu olhar e meu pulsar transmitem mais que os ensaios do meu falar. A pulsação de minha intenção irrefreável ao te olhar é pura literatura que palavras conjugadas jamais irão expressar. Pobres mortais que se encantam na candura do verbo enquanto os imortais se expressam em cantos de expressão simples objetivados no prazer de dar instantaneamente à Deusa aquilo que em gerações vem recebendo. Palavras nada expressam além da imagem da ignorância. Voar em temas canônicos é deixar de pousar em sua bondade sexual.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:30,layer_key:1000},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:28,layer_key:1000}]}],layer_3_1_3:[{q:"Tantos homens mascateavam por aqueles caminhos, que eu não conseguia entender de fato o que buscavam em destino. E as poucas fêmeas que por lá passavam, estavam acorrentadas aos fechos da submissão. Ironia acreditar que aquela estrada era a única a salvar. Ironia sim, maior, a quem possui um facão e pode novas trilhas abrir. Quem é de fato o salvador? O caminho? Quem o abre o caminho? Ou quem conta a fantasia que em algum lugar o caminho, a salvação o leva? Quem é o responsável pela mentira de que caminhar implica em algum lugar chegar? Porque em verdade vos digo, que o caminho da salvação sempre será o apelo de seu coração. Negá-lo é frustrar-se, seguí-lo é morrer. A solução está em sentir, planejar e ser, não fora, mas o que se sente. A Deusa sente em pulsar uma batida constante, como fogo a queimar e a cada estalo da madeira significa que mais perto esta de conquistar.",opt:[{answer:"Aceitar",key:34,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:16,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:18,layer_key:1000},{answer:"Recusar",key:30,layer_key:1000}]}],layer_3_1_4:[{q:"No ovo de pedra tem a gema. Na gema tem o néctar que nem o diamante se iguala. Oh, pedra milenar, que os humanos nunca viram, que a sua vinda aos olhos seja a maior doença aos olhos dos infiéis e que seu preço na carne seja motivo de destruição carnal colaborando ao dia fatal do nascer do novo mundo. Na gema de um ovo de pedra existe a força que não é bruta, existe o poder além do sublime, existe a devoção de que à Deusa todos se inclinem.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:40,layer_key:1000},{answer:"Sinuoso",key:28,layer_key:1000},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:2,layer_key:1000},{answer:"Recusar",key:18,layer_key:1000}]}],layer_3_1_5:[{q:"A Deusa sem dúvida é uma sedução, doce aroma da emoção que ainda mora em meu coração e a Ela dedico minha oração.",opt:[{answer:"Aceitar",key:18,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:30,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_3_1_6:[{q:"Eu vou mas permaneço. Permanecendo sempre estou, portanto nunca vou. Só estamos eqüidistantes na dimensão dos olhos da carne que pensam não me ver enquanto que eu os vigio. E quando vocês pensam me sentir é que eu os guio.",opt:[{answer:"Aceitar",key:8,layer_key:1000},{answer:"Para mim",key:28,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:18,layer_key:1000},{answer:"Sublime",key:40,layer_key:1000},{answer:"Recusar",key:34,layer_key:1000}]}],layer_3_1_7:[{q:"Que Deusa negaria reinar no planeta da destruição onde o diploma final seria planejar a reconstrução?",opt:[{answer:"Aceitar",key:8,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:28,layer_key:1000},{answer:"Segredo",key:18,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:40,layer_key:1000}]}],layer_3_2_1:[{q:"Amanhecer ao lado da Deusa é querer nunca ter dormido, é querer sempre ter existido, é querer somente para Ela viver.",opt:[{answer:"Aceitar",key:18,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:40,layer_key:1000}]}],layer_3_2_2:[{q:"Como a pétala ao florir, se desarranja no abrir com intuito de expor-se ao seu sorrir, quero sempre para ti poder vir e somente a sua alma poder sentir.",opt:[{answer:"Aceitar",key:8,layer_key:1000},{answer:"Para mim",key:18,layer_key:1000},{answer:"Procuro",key:28,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:40,layer_key:1000},{answer:"Recusar",key:43,layer_key:1000}]}],layer_3_2_3:[{q:"Nesse bailar em que a ginga nos permite um vai e vem insinuante é o álibi perfeito para que minha carne manifeste na alma o prazer mais excitante. E se permitido for respirar em seu dorso durante o enlaço do bailado, lhe trarei sensações que neste mundo, ainda imaturo se chama pecado.",opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:40,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:25,layer_key:1000}]}],layer_3_2_4:[{q:"O meu prazer sempre esteve no seu prazer porque eu só gozo quando você simula o êxtase e entra em delírios gozais. O meu prazer só é prazer porque uso o seu prazer para me preencher. O meu prazer é vida porque eu sinto a vida no seu prazer.",opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:25,layer_key:1000}]}],layer_3_2_5:[{q:"Ser o criador é lamentar o dia que a dividi com o mundo.",opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:40,layer_key:1000},{answer:"Sinuoso",key:43,layer_key:1000},{answer:"Segredo",key:25,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:34,layer_key:1000}]}],layer_3_2_6:[{q:"Se o que o corpo expele, dizem ser resíduos não prestáveis, quero morrer embebido em seu suor.",opt:[{answer:"Aceitar",key:40,layer_key:1000},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:25,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:16,layer_key:1000}]}],layer_3_2_7:[{q:"Pescador, pescador, Onde andavas com tanta dor. Bêbado estou em teu louvor, pelos peixes que me trás com tanto amor. Pescador, iluminador, Luz das candeias do mar, que sem luz das estrelas, com a dor, vasculha as ondas a me procurar. Pescador, insolente como a flor que desabrocha na minha janela querendo roubar o meu amor mas não trás o peixe pra minha panela. Pescador, paquerador, Casemos então no turbilhão das ondas e teremos muitos filhos que contarão as histórias mentirosas que você conta. Te amo pescador, No cheiro, no suor e no sabor, e levarei para a eternidade, o desejo de navegar contigo na felicidade.",opt:[{answer:"Aceitar",key:40,layer_key:1000},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:25,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:37,layer_key:1000}]}],layer_3_3_1:[{q:"Dentro de cada pedra encontro fragmentos de uma formação que ultrapassa a criação. Dentro de cada planta encontro redomas que simbolizam o futuro de uma geração. Dentro de cada animal, pulsa vida explodindo na evolução infernal. Dentro de cada mulher encontro o balbuciar de um homem a fraquejar. Dentro de uma Deusa. não consigo olhar. Então mais do que nunca me disponho a Lhe amar.",opt:[{answer:"Aceitar",key:43,layer_key:1000},{answer:"Para mim",key:16,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:25,layer_key:1000},{answer:"Sublime",key:4,layer_key:1000},{answer:"Recusar",key:37,layer_key:1000}]}],layer_3_3_2:[{q:"Mesmo ruim, para não perder o hábito, deixo uma frase a uma deusa de fato; que no mundo onde reina a matéria, uma Deusa sofre na miséria, mas no plano em que se desdenha a impregnação essa mesma Deusa com certeza regerá toda nação.",opt:[{answer:"Aceitar",key:43,layer_key:1000},{answer:"Para mim",key:25,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:4,layer_key:1000},{answer:"Segredo",key:16,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:37,layer_key:1000}]}],layer_3_3_4:[{q:"Enquanto muitos pensam na ilusão, que eu desabrocho a flor ao tempo e se deliciam nas neuroses mentais imaginando prazer, a Verdade, Oh, Deusa da Criação, é que calejo com espinhos a mão do futuro Mago para Lhe colher num futuro as melhores fragrâncias que reinarão com Teu cheiro.",opt:[{answer:"Aceitar",key:43,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:43,layer_key:1000},{answer:"Segredo",key:16,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_3_3_5:[{q:"Se nesse mar temo nadar, ao seu lado temo ficar. Se no barco posso navegar, ao mesmo tempo sonho te namorar. O medo que sinto é como o luar que com a brisa fria deixa as nuvens a chorar. Mas um ato de coragem tudo pode mudar se a Deusa um desejo simplesmente não olhar.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:25,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:37,layer_key:1000},{answer:"Recusar",key:16,layer_key:1000}]}],layer_3_3_6:[{q:"Na guarda a proteção. No conselho a devoção. Nos perigos uma emoção. Mas acima de tudo a sua benção.",opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:16,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_3_3_7:[{q:"Como pode o redemoinho virar em círculos, dar cambalhota e sugar tudo o que encontra no caminho? Como pode o vento norte carregar as nuvens ao sul, voltar pelo mesmo caminho iludindo os estudiosos e provocando catástrofes inesperadas? Como pode o vento entrar nos veios dos rios subterrâneos extintos e provocar grandes terremotos? Como pode uma Deusa ser filha dos ventos e ao invés de redear o destino, deixar que o destino à carregue ao vento.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:4,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000},{answer:"Sinuoso",key:37,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:39,layer_key:1000},{answer:"Recusar",key:42,layer_key:1000}]}],layer_3_4_1:[{q:"Um tumulto mental que o maremoto anunciado previamente provocou, gerou-se tanto pânico que a população, à cidade abandonou. O maremoto era intriga da oposição e a população tão espiritualizada acreditou na ilusão.",opt:[{answer:"Aceitar",key:4,layer_key:1000},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:16,layer_key:1000},{answer:"Segredo",key:39,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:42,layer_key:1000}]}],layer_3_4_2:[{q:"Uma rendeira trançava seus fios, dia após dia, cozendo um ideal. Em cada trama ela rezava ao seu Deus, reforçando o acontecer de seus desejos. Uma linda renda foi posta sobre a mesa em grande banquete, mas infelizmente ao ar livre. A rendeira se esqueceu que Deuses e Santos não são confiáveis enquanto não personificarem a alma de quem reza.",opt:[{answer:"Aceitar",key:37,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:39,layer_key:1000},{answer:"Sinuoso",key:16,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:42,layer_key:1000},{answer:"Recusar",key:12,layer_key:1000}]}],layer_3_4_3:[{q:"Uma andorinha para aprender a voar, é lançada pela mãe do alto do galho. Um susto, desespero, presença da morte durante a queda e finalmente o lançar das asas ao vento no primeiro vôo de alívio do desconhecido.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:39,layer_key:1000},{answer:"Sinuoso",key:42,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:16,layer_key:1000},{answer:"Recusar",key:12,layer_key:1000}]}],layer_3_4_5:[{q:"Minha verdadeira felicidade de alma é poder admirar livremente o que livremente se põe para ser admirado.",opt:[{answer:"Aceitar",key:16,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:37,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:39,layer_key:1000},{answer:"Sublime",key:42,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_3_4_6:[{q:"Entrar no rol dos invejáveis é passar sem deixar rastro, é ir sem ninguém ver você voltar, é estar sem que ninguém saiba de onde você veio e para onde você vai.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:45,layer_key:1000},{answer:"Sublime",key:39,layer_key:1000},{answer:"Recusar",key:42,layer_key:1000}]}],layer_3_5_1:[{q:"Ao invadir seu jardim, impressionado ficou meu coração, que entre tantas belezas existentes, somente a ti despejou minha devoção.",opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:42,layer_key:1000},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_3_5_2:[{q:"No ardido de sua boca, gostaria de ter sido a língua apaziguadora que suavizasse seu fogo. No calor do seu corpo, queria ser a coberta refrescante que envolvesse toda sua vibração. Na determinação de achar prazer nesse arder, sou seu escravo sem doer e serei sempre um servo que, por devoção, honra as deusas, como uma nação.",opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:42,layer_key:1000},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:31,layer_key:1000}]}],layer_3_5_3:[{q:"No meu universo, quando viajo na escuridão, mesmo passando por pequenos sóis de algumas constelações não me sinto iluminado porque ainda na sequência tenho escuridão novamente. No meu universo eu sempre ando buscando com rumo incerto a iluminação plena. Haverá o dia em que essa busca incessante terá um fim. É o dia em que tu abrires as portas do teu universo permitindo que lá eu more, porque nele, até o negro ilumina.",opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:42,layer_key:1000},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:31,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_3_5_4:[{q:"No filete de luz, transformado em energia, que me permite contigo me comunicar, trazendo poucas palavras mesmo durante o dia, ainda é mais forte a emoção de contigo estar.",opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:42,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_3_5_5:[{q:"Dia sagrado é tão somente o momento que recebi seu agrado.",opt:[{answer:"Aceitar",key:42,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:12,layer_key:1000},{answer:"Sublime",key:31,layer_key:1000},{answer:"Recusar",key:3,layer_key:1000}]}],layer_3_5_6:[{q:"Nesse frio imenso que perturba minha carne sinto calafrios de um imenso calor ao retornar à vê-la e entre a dúvida do gélido e do fervor ainda se sobressai que meu objetivo é doar-te meu amor. E seja em devoção ou em servidão, tanto faz, se ao seu lado eu estiver, porque o seu desejo um dia declarou que minha alma por ordem sua não tinha um querer que você não desejasse.",opt:[{answer:"Aceitar",key:42,layer_key:1000},{answer:"Para mim",key:14,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:3,layer_key:1000}]}],layer_3_5_7:[{q:"Durante toda essa enfermidade de sua ausência, meus delírios, só me levaram, a amá-la sem consequências.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:23,layer_key:1000}]}],layer_3_6_1:[{q:"Em meu compêndio, a história decorria e no término de tanto estudo eu nada sabia, angustiado em minha própria ignorância, procurei um colo que tudo sabia.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:12,layer_key:1000},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:19,layer_key:1000}]}],layer_3_6_2:[{q:"Num mundo distante não existe dia e noite separando, a verdade, da ignorância, porque uma Deusa que lá mora é a própria luz permanente iluminando as almas daqueles que se encontraram. Retrato longínquo, saudade distante, amor saudoso; mas se de lá viestes, tenha certeza que caminhaste até aqui no raio de tua própria luz.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:12,layer_key:1000},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:3,layer_key:1000},{answer:"Sublime",key:23,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_3_6_3:[{q:"Será possível encontrar dois brilhos iguais, se na lei, a unidade é a fonte da criação? Como misturar em uma única obra duas artes? Nem os maiores pintores retratariam tanta beleza, ao mesmo tempo que não responderiam nenhuma das perguntas com presteza. Mas quem um dia viu a estrela da guia, jurou ter visto a Virgem Maria e eu afirmo que eles viram hasteadas as mãos de duas Deusas entrelaçadas.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:31,layer_key:1000},{answer:"Sinuoso",key:3,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:23,layer_key:1000},{answer:"Recusar",key:23,layer_key:1000}]}],layer_3_6_4:[{q:"Todo relacionamento se destrói quando as pessoas começam a se conhecer.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:31,layer_key:2},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:3,layer_key:1000},{answer:"Segredo",key:23,layer_key:1000},{answer:"Sublime",key:1,layer_key:1000},{answer:"Recusar",key:45,layer_key:1000}]}],layer_3_6_5:[{q:"No despertar de um novo dia, sempre existirá no ar o seu respirar. No raiar carente, no poente, sempre um marco de que amanhã você irá voltar. No despertar das estrelas noturnas que no céu vivem a iluminar, terei a inspiração de seu brilho para lembrar. E nesse raiar sempre de uma luz só posso dizer que é você que me conduz",opt:[{answer:"Aceitar",key:3,layer_key:1000},{answer:"Para mim",key:23,layer_key:1000},{answer:"Procuro",key:1,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_3_6_6:[{q:"A sabedoria de uma fêmea foi construída por um grande arquiteto, baseado na projeção triangular onde sensualidade, sensibilidade e iniciativa formavam a pirâmide divina. Esse grande arquiteto ao querer assinar a obra, se envergonhou de seu próprio nome diante da descoberta e escreveu em sangue: de Dom para Bela.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:23,layer_key:1000},{answer:"Segredo",key:1,layer_key:1000},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:5,layer_key:1000}]}],layer_3_6_7:[{q:"Toda vez que o pássaro canta, o ser humana se encanta. Ele só não sabe que o pássaro clama pela mãe que não se declama.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:45,layer_key:1000},{answer:"Segredo",key:23,layer_key:1000},{answer:"Sublime",key:1,layer_key:1000},{answer:"Recusar",key:5,layer_key:1000}]}],layer_4_1_1:[{q:"Dia da pintura intuitiva.",opt:[{answer:"Aceitar",key:23,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:19,layer_key:1000},{answer:"Segredo",key:1,layer_key:1000},{answer:"Sublime",key:5,layer_key:1000},{answer:"Recusar",key:7,layer_key:1000}]}],layer_4_1_2:[{q:"Uma estrela existe porque em sua explosão de nascimento, cria planetas que lhe ajudam no seu sistema de equilíbrio a ousar ter vida.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:23,layer_key:1000},{answer:"Sinuoso",key:19,layer_key:1000},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:7,layer_key:1000},{answer:"Recusar",key:47,layer_key:1000}]}],layer_4_1_3:[{q:"Sonhar não é desejar só a realização do sonho.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:47,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:19,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_4_1_4:[{q:"Se naquela nave eu tenho a esperança de fuga, será que não é porque aqui eu perdi.",opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:47,layer_key:1000},{answer:"Sublime",key:51,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_4_1_5:[{q:"Se não podemos comer um fruto, podemos semeá-lo para que num futuro próximo todos possam comê-lo.",opt:[{answer:"Aceitar",key:29,layer_key:1000},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:47,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:27,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_4_1_6:[{q:"Quem não tem capacidade nunca errou.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:47,layer_key:1000},{answer:"Procuro",key:51,layer_key:1000},{answer:"Sinuoso",key:15,layer_key:1000},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:29,layer_key:1000}]}],layer_4_1_7:[{q:"Puxa, puxa, puxa. Força! mais força! força! Estica! estica! estica! Falta pouco Vamos lá Mais um pouco Puxa, puxa, puxa. Estamos quase conseguindo O João escorregou Puxa, não deu.",opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:33,layer_key:1000},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:29,layer_key:1000}]}],layer_4_2_1:[{q:"Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção de defesa do corpo o expulsa sozinho?",opt:[{answer:"Aceitar",key:29,layer_key:1000},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:33,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:44,layer_key:1000},{answer:"Recusar",key:27,layer_key:1000}]}],layer_4_2_2:[{q:"Por mais neblina a lhe embaçar a visão, mantenha sempre o barco rumo aos dons do coração.",opt:[{answer:"Aceitar",key:32,layer_key:1000},{answer:"Para mim",key:33,layer_key:1000},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:46,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_4_2_3:[{q:"Plante uma vida na terra, antes que a terra não tenha vida que plante.",opt:[{answer:"Aceitar",key:27,layer_key:1000},{answer:"Para mim",key:33,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:44,layer_key:1000},{answer:"Segredo",key:46,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:11,layer_key:1000}]}],layer_4_2_4:[{q:"Planta é um ser que se adota, não um ser que se cuida.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:44,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:46,layer_key:1000},{answer:"Segredo",key:32,layer_key:1000},{answer:"Sublime",key:11,layer_key:1000},{answer:"Recusar",key:13,layer_key:1000}]}],layer_4_2_5:[{q:"Pesquei dois peixes e pensei ter garantido minha refeição por dois dias; comi apetitosamente no almoço e não resisti ao jantar. Passei a madrugada tentando de novo pescar sem sucesso e amanheci o dia com fome. Cheguei a conclusão que muitas vezes planejamos o ideal nos regalando com a fartura e passamos fome pela simples falta de compostura.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:46,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_4_2_6:[{q:"O verdadeiro treinamento é o resgate, comecem resgatando a honra e a verdade entre vocês. ",opt:[{answer:"Aceitar",key:46,layer_key:1000},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:11,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:36,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:13,layer_key:1000}]}],layer_4_2_7:[{q:"O vento perguntou a mata: - porque tanta aflição, tanto gemido quando eu passo varrendo seu chão. E a mata respondeu ao vento: - deverias ter observado que sofremos as interpelações de sua fúria calados, balançamos ao seu frescor muitas vezes caímos por terra em terror. Mas todo zunido que ouves, tenha certeza, que são gritos de tua alma porque a mata é muda.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:13,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:6,layer_key:1000},{answer:"Sublime",key:10,layer_key:1000},{answer:"Recusar",key:32,layer_key:1000}]}],layer_4_3_1:[{q:"O sol é quem promove a folha A folha protege a flor e a flor agrada o mundo.",opt:[{answer:"Aceitar",key:49,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:36,layer_key:1000},{answer:"Recusar",key:17,layer_key:1000}]}],layer_4_3_2:[{q:"O ouro vem de quem busca o poder, quem tem o poder só quer ganhar.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:13,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:6,layer_key:1000},{answer:"Sublime",key:10,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_4_3_3:[{q:"O maior prazer de um ser é se sentir útil, o problema é que ele acaba sendo útil sem ter prazer.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1},{answer:"Recusar",key:36,layer_key:1000}]}],layer_4_3_4:[{q:"SONHOS... O abacateiro insatisfeito de sua morada e da vida que levava, resolveu invejar a bananeira que nascia a beira do rio e de tanto insistir, conseguiu ser removido à margem majestosa de uma água límpida e sublime. E não se passaram dias e suas raízes encharcadas, estavam podres, a ruínas de afogar-se quando a bananeira lhe disse como vizinha amigável: - Pobre de ti abacateiro que não percebeu que em sua semente dura e grossa, miolo de seu fruto, guardavas água suficiente para se auto abastecer em sua própria fecundação e invejastes a mim, por morar a beira d'água mas não percebeu que o Criador aqui me pôs porque em mim nunca existiu nenhuma seiva.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:22,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_4_3_5:[{q:"Na pedra escrevi meu nome e assim começava uma narrativa antropológica. Escrevi meu nome em sucos na terra que se tornou pedra. Talhei na pedra já existente ou pintei com sumo das frutas. Na pedra escrevi meu nome e o Criador me respondeu: '- Que pena que tu ao invés de escrever na pedra seu nome não partilhastes com a pedra sua vida!'",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:17,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:22,layer_key:1000},{answer:"Segredo",key:48,layer_key:1000},{answer:"Sublime",key:50,layer_key:1000},{answer:"Recusar",key:38,layer_key:1000}]}],layer_4_3_6:[{q:"Não se aprende perguntando, se recorda sentindo.",opt:[{answer:"Aceitar",key:17,layer_key:1000},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:38,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:48,layer_key:1000},{answer:"Recusar",key:50,layer_key:1000}]}],layer_4_3_7:[{q:"Na convivência terrestre é necessário dignidade, honra e muito senso científico para investigarmos uma doença durante sua manifestação. Como cientista, o cheiro podre durante a autópsia, me chega como suave fragrância quando combato a morte.",opt:[{answer:"Aceitar",key:38,layer_key:1000},{answer:"Para mim",key:9,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:41,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_4_5_1:[{q:"Muitas vezes preferível guerrear com o dragão temível do que ficar delirando de medo protegido na torre do meu castelo.",opt:[{answer:"Aceitar",key:38,layer_key:1000},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:48,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:20,layer_key:1000}]}],layer_4_5_2:[{q:`Mesmo no formigueiro, 
 símbolo da organização social perfeita, 
 existem diferenciações nas funções e responsabilidades 
 que em momento algum são ou podem ser questionadas.`,opt:[{answer:"Aceitar",key:9,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_4_5_3:[{q:`
Impregnação 
é quando forjamos 
dez milhões de álibis 
para se conseguir algo.`,opt:[{answer:"Aceitar",key:9,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:38,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:20,layer_key:1000}]}],layer_4_5_4:[{q:`Mesmo os mercenários, 
 cederão ao simples e natural, 
 ainda que, 
 pela economia, 
 pela praticidade, 
 ou sabedoria dos tempos.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:20,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:24,layer_key:1000},{answer:"Segredo",key:21,layer_key:1000},{answer:"Sublime",key:2,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000}]}],layer_4_5_5:[{q:`Hipoteticamente, 
 os recados na pré-história seriam escritos em pedras, 
 quando o martelo não existia 
 e eles nem sabiam o que era um código. 
 Hipoteticamente, 
 o ser da pré-história deveria ser processado por calúnia escrita. 
 Será que o advogado do passado, 
 não era a expressão do sentir? 
 E a comprovação dos fatos 
 não era a inocência da determinação?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:20,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:9,layer_key:1000},{answer:"Segredo",key:24,layer_key:1000},{answer:"Sublime",key:21,layer_key:1000},{answer:"Recusar",key:2,layer_key:1000}]}],layer_4_5_6:[{q:`Fui pescar em alto mar 
 e aprendi que eu poderia ter sido pescado.`,opt:[{answer:"Aceitar",key:24,layer_key:1000},{answer:"Para mim",key:21,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:35,layer_key:1000},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:30,layer_key:1000}]}],layer_4_5_7:[{q:`Fui morar num ninho já pronto 
 e lá depositei meus ovos. 
 Enquanto chocava meus herdeiros, 
 tinha tempo de reclamar 
 da construção que me abrigava. 
 Os ovos eclodiram 
 novas espécimes com meu sangue 
 e me preocupei então, 
 no passo seguinte, 
 de ensiná-los a voar. 
 Depois do primeiro vôo, 
 eles tomaram o seu rumo, 
 sem se lembrar que eu existi, 
 mas eu nem mais me lembrava 
 do abrigo incômodo 
 e mal construído que usei.`,opt:[{answer:"Aceitar",key:24,layer_key:1000},{answer:"Para mim",key:21,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:2,layer_key:1000},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:35,layer_key:1000}]}],layer_4_6_1:[{q:`Não existe espírito sem mente 
 e a mente não existe sem o corpo, 
 o corpo admira o espírito 
 e não gosta da mente, 
 a mente admira o espírito 
 e não gosta do corpo. 
 O espírito respeita o corpo 
 por ser sua estrutura 
 e admira mente pelo seu esforço de sustentá-la. 
 A corpo nega alimento a mente 
 porque não gosta dela, 
 a mente nega qualquer ajuda do corpo 
 porque não gosta dele 
 e quem morre é o espírito.`,opt:[{answer:"Aceitar",key:21,layer_key:1000},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:30,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:8,layer_key:1000},{answer:"Recusar",key:35,layer_key:1000}]}],layer_4_6_2:[{q:`Entre as lendas que me contam, 

 muitas vezes ouvi dizer, 

 através dos tempos que se foram, 

 que goiaba dá bicho no florescer. 

 Nos mistérios que encantam, 

 os fatos levam a crer, 

 que os seres que à deusa não louvam, 

 não são dignos de viver.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:30,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:8,layer_key:1000},{answer:"Segredo",key:28,layer_key:1000},{answer:"Sublime",key:40,layer_key:1000},{answer:"Recusar",key:35,layer_key:1000}]}],layer_4_6_3:[{q:`Entre as lendas que me contam, 

 muitas vezes ouvi dizer, 

 através dos tempos que se foram, 

 que goiaba dá bicho no florescer. 

 Nos mistérios que encantam, 

 os fatos levam a crer, 

 que os seres que à deusa não louvam, 

 não são dignos de viver.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:30,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:40,layer_key:1000}]}],layer_4_6_4:[{q:`Honra 
 
 é vivenciar o que se sente energeticamente. 
 
 Impregnado 
 
 é aquilo que eu tenho que ludibriar aos olhos dos outros. 
 
 Vivenciar na matéria é uma mentira.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:30,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:8,layer_key:1000},{answer:"Segredo",key:18,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000}]}],layer_4_6_5:[{q:`Do lápis ao giz, 

 a ponta com tinta, 

 aprecia-se a evolução da escrita 

 mas não do entendimento.`,opt:[{answer:"Aceitar",key:41,layer_key:1000},{answer:"Para mim",key:8,layer_key:1000},{answer:"Procuro",key:28,layer_key:1000},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:0,layer_key:666}]}],layer_4_6_6:[{q:`Escrever sobre a ironia do mundo: 
 
 '- contradição entre desejo e anseio.'`,opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:40,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:25,layer_key:1000}]}],layer_4_6_7:[{q:`Como pode um titã do século XII, 

 casar com a deusa do século anterior ao Cristo, 

 que era amante do atual presidente, 

 se não fosse num hospício democrático.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:40,layer_key:1000},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_5_1_1:[{q:`A flor rejeitava o beija-flor 

 se sentindo indignada 

 com o mel que o beija-flor lhe roubava. 

 A flor ainda reclamava 

 dos insetos que nela pousavam 

 roubando-lhe o pólen que ela tanto amava. 

 De tanta reclamação 

 seus pedidos viraram devoção 

 e nem o beija-flor, nem os insetos, 

 na flor não mais pousaram. 

 A flor ficou feliz 

 sem perceber que acabou a reprodução 

 fincando assim o término de sua geração. 

 A flor viveu feliz 

 e seus descendentes tiveram um fim.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:25,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:37,layer_key:1000},{answer:"Recusar",key:18,layer_key:1000}]}],layer_5_1_2:[{q:"A alma é um sorriso, deixe-a gargalhar!",opt:[{answer:"Aceitar",key:34,layer_key:1000},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:18,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_5_1_3:[{q:`Andando numa viagem de saudade, 

 vi tantas cópias do meu ser, 

 que até me pareceu ser, 

 fruto de uma árvore do meu ser. 

 Árvores podres, mal acabadas, 

 enraizadas na esperança de ser, 

 o que nunca poderiam ser: 

 A imagem de um outro ser. 

 O único nunca será igual ao outro. 

 Cegos da cobiça, 

 que não se enxergam em sua perfeição 

 e vivem buscando subir a montanha 

 que só os levará aos infernos 

 da dor de não conseguir ser.`,opt:[{answer:"Aceitar",key:25,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:18,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:37,layer_key:1000},{answer:"Recusar",key:39,layer_key:1000}]}],layer_5_1_4:[{q:`Dizem que em alto mar 

 é tão estrelado o horizonte 

 para cima ou para baixo 

 que as luzes chegam a se tocar, 

 confundindo a vista, 

 cegando os insólitos, 

 gerando descrença 

 e inspirando os maldosos. 

 Nessas horas 

 a lua se esconde, 

 as águas se acalmam, 

 a maresia cessa 

 e a calmaria precede 

 o desespero da alma 

 a caminho da estagnação.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:4,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:18,layer_key:1000},{answer:"Segredo",key:37,layer_key:1000},{answer:"Sublime",key:39,layer_key:1000},{answer:"Recusar",key:42,layer_key:1000}]}],layer_5_1_5:[{q:`Posso sentar, andar, correr, nadar 

 mas não ouso voar além dos limites 

 que a natureza me concede naturalmente. 

 Posso calar, falar, cantar, gritar, 

 mas não ouso nem pensar em mudar 

 os dons que a natureza me concebe pelo som, 

 ainda que mudo posso pegar, amar, sentir, cheirar, 

 mas adoraria poder ousar, viajar em meu espírito 

 para com Deus me aconselhar.`,opt:[{answer:"Aceitar",key:37,layer_key:1000},{answer:"Para mim",key:39,layer_key:1000},{answer:"Procuro",key:34,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:42,layer_key:1000},{answer:"Recusar",key:12,layer_key:1000}]}],layer_5_1_6:[{q:`No desabar brusco da correnteza 

 que formava a cascata de tanta beleza, 

 sentia a força de sua presença 

 ao tocar meu corpo com tanta ferocidade. 

 Inundava minha alma, 

 lavava meus ossos, 

 trazendo-me intensa felicidade. 

 Quanta ilusão ao perceber 

 que na ruptura brusca de seu caminho, 

 a água aos gritos, enquanto desaba no abismo, 

 me faz tanto carinho.`,opt:[{answer:"Aceitar",key:16,layer_key:1000},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:39,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:34,layer_key:1000},{answer:"Recusar",key:42,layer_key:1000}]}],layer_5_1_7:[{q:`A abelha tira o néctar das flores pelo instinto para sobreviver 

 e quando produz o mel pelo seu bem fazer, 

 só está expressando sua função pura de alma. 

 O homem rouba o mel, destrói a flor, mata a abelha 

 e ainda reclama que Deus não é justo.`,opt:[{answer:"Aceitar",key:34,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:39,layer_key:1000},{answer:"Segredo",key:42,layer_key:1000},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_5_2_1:[{q:`O tolo protesta. 

 O sábio contesta. 

 O idiota me empresta. 

 A fêmea me molesta. 

 A ladrão me infesta. 

 A injustiça se manifesta. 

 Na verdade, 

 a humanidade não presta.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:42,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:34,layer_key:1000}]}],layer_5_2_2:[{q:`Apesar da sensibilidade, da fragilidade 

 e da sensualidade de uma mulher, 

 nenhum homem suportaria sê-la.`,opt:[{answer:"Aceitar",key:16,layer_key:1000},{answer:"Para mim",key:12,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:23,layer_key:1000}]}],layer_5_2_3:[{q:`Num Reino de verdade, 

 os súditos pelo Rei vivem a felicidade. 

 Num Reino de mentira, 

 o Rei busca nos súditos às sobras e lhes tira. 

 Num Reino justo, 

 o Rei é a voz de Deus.`,opt:[{answer:"Aceitar",key:16,layer_key:1000},{answer:"Para mim",key:12,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:45,layer_key:1},{answer:"Recusar",key:0,layer_key:666}]}],layer_5_2_4:[{q:`Tentei esconder-me na escuridão 

 e tropecei em objetos tão desagradáveis 

 que me senti incompreendida 

 em meu próprio ego 

 e implorei claridade. 

 E quando a luz chegou 

 e me enxerguei, 

 mais enojado fiquei, 

 oscilando entre o claro e o escuro. 

 Foi quando do reino das águas 

 me ocorreu a solução, 

 de hidratar-me a tal ponto 

 que nada pegajoso 

 pudesse em meu corpo 

 manter uma perseguição.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:31,layer_key:1000},{answer:"Sinuoso",key:14,layer_key:1000},{answer:"Segredo",key:3,layer_key:1000},{answer:"Sublime",key:23,layer_key:1000},{answer:"Recusar",key:16,layer_key:1000}]}],layer_5_2_5:[{q:`O Guardião sempre será símbolo 

 da mitologia como anjo guardião. 

 Toda religião, toda filosofia se baseia 

 na tese triangular de reinado 

 onde a Deusa, o Mago e o Guardião, 

 simbolizam toda essência 

 do Poder, da Glória e da Sabedoria. 

 Pobres mortais que ao verem a pirâmide 

 procuram só desenterrar os mortos e seus tesouros 

 e nunca enxergaram que a pirâmide 

 indica o caminho do céu.`,opt:[{answer:"Aceitar",key:3,layer_key:1000},{answer:"Para mim",key:23,layer_key:1000},{answer:"Procuro",key:1,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:14,layer_key:1000},{answer:"Sublime",key:16,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_5_2_6:[{q:`Lábios para que te quero. 

 Lábios que não lhe é direito o uso. 

 Lábios que para muitos são mudos. 

 Lábios que escondem a eternidade. 

 Lábios por que te quero 

 a não ser no desejo, 

 de um dia inteiro, 

 um lábio ser.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000},{answer:"Sinuoso",key:23,layer_key:1000},{answer:"Segredo",key:1,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:45,layer_key:1000}]}],layer_5_2_7:[{q:`A pemba escreve, 

 pinta ou desenha, 

 mas nas mãos certas ela invoca, 

 determina e comanda. 

 Pobres seres que não distinguem 

 em sua vã filosofia 

 que o mal mora em quem não sabe usar.`,opt:[{answer:"Aceitar",key:14,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:23,layer_key:1000},{answer:"Segredo",key:1,layer_key:1000},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:5,layer_key:1000}]}],layer_5_3_1:[{q:`O sonho dos mortais é tão perecível 

 quanto o desejo de alcançar. 

 O mortal necessita estar galhando 

 pela impulsividade de chegar a um galho 

 e mesmo antes de conhecê-lo, 

 já desejar estar em outro. 

 O imortal nascido, 

 faz de seus sonhos destino, 

 e após cumprido, 

 vira mortal 

 para na morte poder 

 nascer e sonhar novamente.`,opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:5,layer_key:1000},{answer:"Procuro",key:45,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:47,layer_key:1000}]}],layer_5_3_2:[{q:`Saí a noite contar estrelas 

 e quase dormi no infinito dos números, 

 então resolvi escolher qual entre elas era a mais bela 

 e quase dormi na indecisão. 

 Resolvi então classificar a estrela mais brilhante 

 e assim feito, descobri, 

 que a estrela mais brilhante aos meus olhos, 

 era um planeta. 

 Desisti de avaliar pelos olhos, 

 desisti de comparar belezas, 

 desisti de ser como os outros.`,opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:5,layer_key:1000},{answer:"Procuro",key:45,layer_key:1000},{answer:"Sinuoso",key:7,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:45,layer_key:1000}]}],layer_5_3_3:[{q:`A água não para de pingar, 

 gota após gota a me perturbar. 

 A água não me deixa pensar, 

 e perturba o meu repousar. 

 A água é vida e emoção, 

 a água é o meio da evolução, 

 sem ela não existe missão, 

 mas esta errada na tubulação. 

 Procuro o resgate verdadeiro 

 e como rato vivo sorrateiro. 

 A água na nascente é o verdadeiro, 

 na prioridade, o templo vem primeiro.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:5,layer_key:1000},{answer:"Procuro",key:19,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_5_3_4:[{q:`Dizem que a magia 

 é feita através de encantamentos e feitiçarias. 

 Eu diria que o seu encanto de alma 

 é que é a verdadeira magia.`,opt:[{answer:"Aceitar",key:1,layer_key:1000},{answer:"Para mim",key:19,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:5,layer_key:1000},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:29,layer_key:1000}]}],layer_5_3_5:[{q:`Quanta hipocrisia na raça humana 

 ao definir acomodações definidas 

 como solução definitiva para os problemas 

 que ousam pensar serem 'solutivos' a sua encarnação, 

 enquanto a encarnação só tem solução 

 quando não se acomoda.`,opt:[{answer:"Aceitar",key:19,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:7,layer_key:1000},{answer:"Sinuoso",key:47,layer_key:1000},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:15,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_5_3_6:[{q:`Independente dos anseios 

 existe um querer. 

 Independente dos rodeios 

 todos buscam o poder. 

 Independente da vontade 

 permanece a majestade. 

 Independente é o ser que por querer ser, 

 independente, acaba sem direito ao poder.`,opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:15,layer_key:1000},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:44,layer_key:1000},{answer:"Recusar",key:19,layer_key:1000}]}],layer_5_3_7:[{q:`Fui no mar mergulhar e namorar, 

 vi você a se esconder, 

 fugindo do meu poder. 

 Que queres tu, homem frontal, 

 não querendo ser somente meu animal?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:19,layer_key:1000},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:15,layer_key:1000},{answer:"Recusar",key:33,layer_key:1000}]}],layer_5_4_1:[{q:`Vi um lindo ninho com raros passarinhos, 

 tão raros que no mundo seu preço era incalculável. 

 Por estar com pressa, disse a mim mesmo, 

 que amanhã voltaria a pegá-los 

 para negociá-los ao mundo e rico seria daí então 

 e jurei ao Deus todo poderoso 

 que com todo esse ouro, 

 de fato me dedicaria então, 

 aos serviços da evolução. 

 Voltei logo ao amanhecer e o ninho estava vazio.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:51,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:15,layer_key:1000},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:44,layer_key:1000},{answer:"Recusar",key:29,layer_key:1000}]}],layer_5_4_2:[{q:`O beija-flor se engana na flor de plástico 

 saboreando o doce que não é mel; 

 pobre beija-flor que se ilude pela fome 

 destruindo a sua honra perante os pássaros 

 de ao néctar ser fiel. 

 Pobre ser humano que querendo se iludir, 

 ilude sendo bárbaro, 

 se veste de palhaço da alegria 

 proporcionando aos pássaros a ironia 

 do mel com objetivo de fel.`,opt:[{answer:"Aceitar",key:27,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:29,layer_key:1000},{answer:"Segredo",key:15,layer_key:1000},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_5_4_3:[{q:`O pato nada na água 

 porque não consegue nadar na terra. 

 Se a palavra nadar for sinônimo de bracejar, 

 então eu diria, que a gesticulação dos seres encarnados 

 se assemelha a uma ave 

 que cisca no campo querendo voar, 

 nada no ar e morre no mar.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:33,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:29,layer_key:1000},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:46,layer_key:1000},{answer:"Recusar",key:11,layer_key:1000}]}],layer_5_4_5:[{q:`Eu dou, porque eu gosto de dar. 

 Eu dou o que é meu. 

 Eu dou e ninguém tem nada a ver com isso. 

 Eu dou pelo prazer de dar. 

 Eu dou, mas eu cobro ser bem comido.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:46,layer_key:2},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:29,layer_key:1000},{answer:"Segredo",key:27,layer_key:1000},{answer:"Sublime",key:11,layer_key:1000},{answer:"Recusar",key:13,layer_key:1000}]}],layer_5_4_6:[{q:`Desenhei um lindo cenário 
 
para por a voz de meu canário. 
 
Os trabalhadores voluntários não entenderam 
 
e as vozes do universo se emudeceram. 
 
`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:0,layer_key:2},{answer:"Procuro",key:0,layer_key:3},{answer:"Sinuoso",key:0,layer_key:4},{answer:"Segredo",key:0,layer_key:5},{answer:"Sublime",key:0,layer_key:1},{answer:"Recusar",key:0,layer_key:7}]}],layer_5_5_1:[{q:`Quando vou dormir, 
 
 quero ter a paz de poder viajar pelas nuvens, 
 
 conhecer outros mundos, rever amigos 
 
 me despojando temporariamente da carne. 
 
 Quando vou viajar, 
 
 além de todo esse prazer, 
 
 quero ter a certeza de voltar.`,opt:[{answer:"Aceitar",key:46,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:27,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_5_5_2:[{q:`Uma peça de ouro 

 pode comprar a minha comida. 

 Muitas peças de ouro 

 podem comprar até a alma de minha querida, 

 mas infinitas peças de ouro 

 não podem comprar a cura de minhas feridas.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:11,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:49,layer_key:1000},{answer:"Recusar",key:27,layer_key:1000}]}],layer_5_5_3:[{q:`Três conselhos: 

 
 1) Quem teme, perdeu antes de erguer a espada. 

 
 Então se deixe matar. É mais honroso. 

 
 2) Quem se contenta só se anula. 

 
 3) Quanto mais longe do progresso, mais barato e melhor a vida. 

 
 Quanto mais perto dos falsos líderes, maior é o abismo. 

 
 Entrar no rol dos invejáveis 

 
 é passar sem deixar rastro, 

 
 é ir sem ninguém ver você voltar, 

 
 é estar sem que ninguém saiba 

 
 de onde você veio e para onde você vai.`,opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:32,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:49,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:6,layer_key:1000}]}],layer_5_5_4:[{q:`Mesmo ao nascer do sol a lua permanece. 

 Só os sábios à enxergam. 

 Os tolos acreditam que clareou o dia.`,opt:[{answer:"Aceitar",key:6,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_5_5_6:[{q:`Quando deitei e dormi, pensei sonhar. 
 
 Quando acordei nada tinha a lembrar. 
 
 Todas as noites continuo insistindo 
 
 e minha mente continua mentindo... 
 
 Num grito de agonia tentando até morrer 
 
 lembrei-me do sonho onde jurei nunca te esquecer.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:32,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_5_5_7:[{q:`O mar tem um número de espécies 

 maior do que a terra 

 e só não reina sob o seco por sabedoria. 

 Séculos se passarão em que os seres do ar e da terra 

 não desvendarão os segredos dos seres da água, 

 que estão um milhão de anos à frente.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:32,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_5_6_1:[{q:`Pássaro exuberante 

 pousou no alto da montanha 

 e gargalhou em alma 

 a terra firme. 

 Pássaro exuberante 

 olhou para o céu e admirou, 

 a distância e o infinito das estrelas, 

 filosofou as mais profundas realizações da vida. 

 Pássaro exuberante, 

 olhou para baixo e percebeu a altura 

 em que estava no alto da montanha, 

 ficou com tontura, caiu e morreu.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:22,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_5_6_2:[{q:`Fui passear na intenção de me divertir 

 e lá onde todos diziam aflorar a brincadeira da alma, 

 fiquei depressivo, 

 caminhei além tentando entender, 

 foi quando caí abismo abaixo 

 e todo machucado me deparei com a natureza virgem, 

 com água limpa, flores abundantes, 

 verdes explodindo e toda espécie de animal 

 instintivamente na luta da sobrevivência. 

 Fui obrigado também a caçar para sobreviver 

 e nunca me senti tão forte, tão Deus, tão feliz. 

 Quando o resgate chegou, a tristeza era imensa 

 pois estava na dúvida se deveria abandonar este reino 

 onde a lei imperava única para todos e eu estava feliz, 

 ou voltar ao julgo meu mundo 

 onde a lei nada mais é do que uma promessa falsa.`,opt:[{answer:"Aceitar",key:36,layer_key:1000},{answer:"Para mim",key:38,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:17,layer_key:1000}]}],layer_5_6_3:[{q:`Procurei meu canário na gaiola e não encontrei. 

 Procurei meu canário no campo e me cansei. 

 Desisti de procurar meu canário e me encontrei. 

 Essa frase nos traz a tona a verdade maior, 

 que todo ser encarnado, 

 enquanto procura algo que ele pensa ter, 

 jamais terá tempo de encontrar a si 

 ou a benção do criador merecer.`,opt:[{answer:"Aceitar",key:36,layer_key:1000},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:48,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:50,layer_key:1000},{answer:"Recusar",key:20,layer_key:1000}]}],layer_5_6_4:[{q:`Mesmo o girino em lagoa desconhecida, 

 segue sua vida pelos pântanos, virando sapo ou rã. 

 Em próximo a sua morte, 

 retorna instintivamente a lagoa de origem 

 sem disso ter consciência.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:48,layer_key:1000},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000}]}],layer_5_6_5:[{q:`Um diamante ao ser lapidado 

 é sangrado em pó 

 para lhe realçarem um prisma imaginário 

 e então é chamado de brilhante. 

 Pobres seres que ainda necessitam 

 a opulência de brilhos ditos valiosos 

 para pensarem ou parecerem 

 que também tem algum valor.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:38,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:22,layer_key:1000},{answer:"Segredo",key:48,layer_key:1000},{answer:"Sublime",key:50,layer_key:1000},{answer:"Recusar",key:20,layer_key:1000}]}],layer_5_6_6:[{q:`A formiga tão pequena, 

 dia após dia, 

 retira de grão em grão, 

 parte da terra, 

 formando seu embrião; 

 E na mais profunda das covas, 

 leva e semeia alimento de uma vida nova. 

 Prepara com tamanha engenharia o seu labirinto 

 que nem as corredeiras mais volumosas 

 umedecem a rainha. 

 A formiga parece pequena 

 mas é o símbolo da comunidade perfeita.`,opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:38,layer_key:1000},{answer:"Sinuoso",key:20,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:24,layer_key:1000},{answer:"Recusar",key:21,layer_key:1000}]}],layer_5_6_7:[{q:`No céu tem estrelas, 

 no mar tem estrelas, 

 na dor tem estrelas, 

 no sonho tem estrelas. 

 Quatro pólos tão distintos 

 com estrelas tão diferentes, 

 seguem rumos tão infinitos, 

 regredindo a cultura ao cúmulo 

 de tudo tão diferente e único 

 ter o mesmo nome de estrela.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:24,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:38,layer_key:1000},{answer:"Segredo",key:21,layer_key:1000},{answer:"Sublime",key:48,layer_key:1000},{answer:"Recusar",key:50,layer_key:1000}]}],layer_5_7_1:[{q:`Sangria era um benefício 

 que aliviava o ser da doença da alma 

 em tempos remotos, dos médicos curandeiros. 

 Sangria salvava quando medicamento 

 e matava enquanto ferimento. 

 Pobre ser que um dia assumirá a consciência 

 de que doar sangue periodicamente é rejuvenescer, 

 prorrogar a existência. ser mais saudável, 

 enfim, não compadecer de si.`,opt:[{answer:"Aceitar",key:48,layer_key:1000},{answer:"Para mim",key:50,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:9,layer_key:1000},{answer:"Segredo",key:20,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:38,layer_key:1000}]}],layer_5_7_2:[{q:`Uma pedra rola montanha abaixo 

 e no trepidar da sua passagem outras a seguem 

 e uma avalanche se forma obstruindo a estrada. 

 Pobre pedra que será condenada 

 pela catástrofe provocada 

 quando a sua única intenção 

 foi lhe acenar na passagem 

 lhe desejando sorte de coração.`,opt:[{answer:"Aceitar",key:20,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:2,layer_key:1000},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:8,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000}]}],layer_5_7_3:[{q:`Observe o símbolo da flor de Liz 

  verás que com os mesmos olhos 

 ue imagino o perfume que dela exala, 

 osso também enxergar 

  cruz que um dia já simbolizou martírio. 

 bserve a flor de Liz 

  verás que o mesmo pássaro sem rosto 

 ue voa ao meu encontro 

 ambém pode ser a adaga que fere minha carne. 

 bserve a flor de Liz com o coração 

  verás que ela simboliza sua alma em regeneração. 

 nquanto que se observada com a vontade de vencer 

 erá o próprio perfume, a adaga, o martírio e o pássaro, 

 ara todos que quiserem renascer.`,opt:[{answer:"Aceitar",key:20,layer_key:1000},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:30,layer_key:1000},{answer:"Sublime",key:9,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_5_7_5:[{q:`Na pólvora, no enxofre ou no bário, 

 tudo é álibi de composição 

 que na explosão ou estancamento, 

 a filosofia dos opostos, 

 branco e preto, 

 ainda reside como marco primeiro do ser mortal. 

 Pinte a vida de arco-íris 

 e deixe que o vermelho reine em suas unhas.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:24,layer_key:1000},{answer:"Procuro",key:9,layer_key:1000},{answer:"Sinuoso",key:21,layer_key:1000},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:35,layer_key:1000}]}],layer_5_7_6:[{q:`O colibri voa, 

 canta e dança entre as árvores, 

 que até o fruto se encanta. 

 Vive com tamanha intensidade 

 que parece ser dono da eternidade. 

 Oh, colibri, 

 pássaro com um enorme coração 

 e no entanto cabe dentro de minha mão. 

 Quando vejo um colibri, 

 entendo o quanto a criação 

 é infinitamente justa e bela 

 ao dar a tão pequeno ser 

 a liberdade de expressar a vontade de viver.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:24,layer_key:1000},{answer:"Sinuoso",key:21,layer_key:1000},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:30,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000}]}],layer_6_1_1:[{q:`A gota de orvalho escorrega folha abaixo 

 num carinho interminável de paixão. 

 Soçobra indo ao chão 

 como lágrima da maldição. 

 O sereno desce nublando a noite, 

 umedecendo o chão. 

 Meu coração se alegra, 

 esperando outra lágrima do seu coração.`,opt:[{answer:"Aceitar",key:24,layer_key:1000},{answer:"Para mim",key:35,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:21,layer_key:1000},{answer:"Sublime",key:2,layer_key:1000},{answer:"Recusar",key:30,layer_key:1000}]}],layer_6_1_2:[{q:`Por dois dias eu espero uma chance de ao seu lado estar; 

 por dois dias eu caminho perdido a lhe procurar, 

 mas hoje ao poder um segundo lhe olhar, 

 perderia toda vida para um segundo ao seu lado estar.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:30,layer_key:1000},{answer:"Sinuoso",key:35,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:40,layer_key:1000}]}],layer_6_1_3:[{q:`Peguei a viola para te cantar, 

 a voz não saía da emoção de te olhar. 

 O público esperava ansioso a especular 

 enquanto eu tremia tímido descobrindo te amar. 

 No impasse criado, uma solução eu tinha que dar, 

 contei ao público o que se passava com os olhos a chorar 

 e o público aplaudindo, achando que era o espetáculo a terminar, 

 pediu bis muitas vezes enquanto eu lhe via ao longe se retirar. 

 Rodo o mundo, palcos e luzes sem descansar, 

 aplaudido eu sou, mas meu objetivo é de novo te encontrar.`,opt:[{answer:"Aceitar",key:8,layer_key:1000},{answer:"Para mim",key:35,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:28,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:40,layer_key:1000},{answer:"Recusar",key:43,layer_key:1000}]}],layer_6_1_4:[{q:`Tinha 7 bolas de gude, 

 7 figurinhas 

 e 7 estilingues. 

 Dei 7 lances 

 e matei 7 animais diferentes 

 que nenhum zoológico compraria. 

 Voltei para casa 

 só com as forquilhas. 

 Quantos anos eu tenho?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:8,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:18,layer_key:1000},{answer:"Segredo",key:28,layer_key:1000},{answer:"Sublime",key:40,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000}]}],layer_6_1_5:[{q:`Ir embora sem o calor dos teus olhos 

 é me sentir nu em pleno inverno, 

 mas ao me lembrar de seus lábios trêmulos 

 é sentir o mais intenso verão dentro do meu coração. 

 Só me apraz ir porque retornarei para vê-la 

 e só me satisfaz trabalhar em prol do seu reino 

 para perto de ti estar.`,opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:41,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:43,layer_key:1000},{answer:"Recusar",key:25,layer_key:1000}]}],layer_6_1_6:[{q:`Senti seu aroma de longe 

 e não resisti ao seu encanto. 

 Projetei-me no ar e me deixei amar.`,opt:[{answer:"Aceitar",key:28,layer_key:1000},{answer:"Para mim",key:41,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:43,layer_key:1000},{answer:"Segredo",key:25,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:4,layer_key:1000}]}],layer_6_1_7:[{q:`Quantas espécies de peixes existem 

 e quantas crianças foram necessárias para pintá-los?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:40,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:41,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_6_2_1:[{q:`Mesmo o pássaro de asas feridas, 

 caminha por ter patas com a asa caída, 

 deixando um lastro de sangue por onde passa. 

 Sua determinação incomparável 

 o faz sem dúvida continuar caminhando. 

 Pobre pássaro que com tamanho brio e determinação, 

 sem dúvida inigualável, 

 não tem humildade necessária para se deixar cuidar 

 e então com todas as suas qualidades 

 atingir seus objetivos na velocidade de um raio. 

 Pobre pássaro determinado 

 que se achando no caminho 

 se desfaz do carinho 

 que o mestre poderia lhe dar. 

 Pobre pássaro que prefere andar 

 com a asa a rastejar 

 quando simplesmente merece voar.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:41,layer_key:1000},{answer:"Procuro",key:43,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:25,layer_key:1000},{answer:"Sublime",key:4,layer_key:1000},{answer:"Recusar",key:37,layer_key:1000}]}],layer_6_2_2:[{q:`No embalo do luar, nesse longo navegar, 

 caminhamos juntos até a aurora chegar. 

 E em seu desembarcar, num tapete de dúvidas e glória, 

 haverá a certeza de dois amores em memória.`,opt:[{answer:"Aceitar",key:25,layer_key:1000},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:18,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:1,layer_key:666},{answer:"Recusar",key:39,layer_key:1000}]}],layer_6_2_3:[{q:`No seu pedido técnico, 

 vicioso ou esperançoso, 

 crio o oportunismo do álibi 

 de poder me expressar 

 somente para dizer que aqui estou, 

 sempre estive e eternamente estarei 

 enquanto você desejar 

 e quando não mais me quiseres 

 estarei num canto oculto alerta, 

 esperançoso, aguardando seu chamar.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:18,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:4,layer_key:1000},{answer:"Segredo",key:39,layer_key:1000},{answer:"Sublime",key:37,layer_key:666},{answer:"Recusar",key:42,layer_key:1000}]}],layer_6_2_4:[{q:"O chic é o brega famoso.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:39,layer_key:1000},{answer:"Segredo",key:42,layer_key:1000},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:18,layer_key:1000}]}],layer_6_2_5:[{q:`De gole em gole, 

 esvazio o copo. 

 De gole em gole, 

 nos confraternizamos. 

 De gole em gole, 

 saboreamos o mesmo prazer. 

 Em cada gole, 

 eu lhe conheço, 

 lhe sinto, lhe pertenço. 

 Mas o último gole, 

 que traz a essência 

 que o fim se aproxima, 

 eu não lhe ofereço, 

 para que este momento, 

 não tenha fim.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:39,layer_key:1000},{answer:"Sinuoso",key:18,layer_key:1000},{answer:"Segredo",key:42,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:12,layer_key:1000}]}],layer_6_2_6:[{q:`No ritmo contagiante, ao compasso de seus pés, 

 decifro o código do universo na brincadeira, 

 desfolhando o malmequer, 

 e quando acordo solene em meu recanto, 

 o universo explode em luzes de seu encanto.`,opt:[{answer:"Aceitar",key:39,layer_key:1000},{answer:"Para mim",key:42,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:34,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_6_2_7:[{q:`Sete 

 palavras 

 para 

 exprimir: 

 tente 

 outra 

 vez!`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:42,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:34,layer_key:1000}]}],layer_6_3_1:[{q:`Se na cunhagem de minha moeda 

  eu retratasse seu rosto, 

  mil vezes minha moeda, 

  teria mais valor e mais gosto.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:12,layer_key:1000},{answer:"Segredo",key:31,layer_key:1000},{answer:"Sublime",key:3,layer_key:1000},{answer:"Recusar",key:1,layer_key:1000}]}],layer_6_3_2:[{q:`Se meu corpo fosse 

 verdadeiramente conduzido pelo meu racional 

 e se este, estivesse a serviço do meu sentir espiritual, 

 eu seria na terra, a flauta mágica 

 que lhe envolveria em cânticos tão sonoros 

 que bailaríamos por toda a eternidade. 

 Sinto saudades.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:34,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:3,layer_key:1000},{answer:"Sublime",key:23,layer_key:1000},{answer:"Recusar",key:1,layer_key:1000}]}],layer_6_3_3:[{q:`No mar se esconde a imagem da lua 

 durante as noites em que o sol lhe vira as costas. 

 E ela solitária, 

 busca o amante na esperança 

 de fazê-lo sonhar e partilhar, 

 um caminho prateado para o passado, 

 onde ela em grandes luzes de seu vestido rodado, 

 baila no luar com seu companheiro apaixonado. 

 E nesse rodopiar que se expande ao céu, 

 a humanidade chora ao cair dos véus, 

 sentindo que nesse bailar interminável, 

 esta o segredo do mais puro Serafim. 

 Oh, astro que a tanto brilha, 

 Deusa de mundos já distantes, 

 ilumina a lembrança adormecida 

 De teus dons de mãe tão divina.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:31,layer_key:1000},{answer:"Procuro",key:3,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:23,layer_key:1000},{answer:"Sublime",key:34,layer_key:1000},{answer:"Recusar",key:1,layer_key:1000}]}],layer_6_3_4:[{q:`Procurei em meu dicionário terrestre 

 os radicais que me levassem a entender 

 a definição de uma provável possibilidade. 

 E da proba nada encontrei, 

 e quando procurei, nada achei. 

 Probabilidade seria negar meu raciocínio 

 e não me chamar de dedutível. 

 Como todo dicionário que eu usei é uma grande banalidade, 

 deduzi que probabilidades banais 

 seria o termo adequado, e concluí: 

 probalidade. 

 Nome de meu dicionário: 

 Dicionada, 

 herança que deixarei 

 aos intelectos cardioprimatas radiositas`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:16,layer_key:1000},{answer:"Segredo",key:23,layer_key:1000},{answer:"Sublime",key:1,layer_key:1000},{answer:"Recusar",key:5,layer_key:1000}]}],layer_6_3_5:[{q:`Num sonho estive no planeta da honra, 

 da dignidade, da sabedoria e do amor energético, 

 acordei querendo morrer só para tentar nascer outra vez, 

 mas lá, ao seu lado.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:23,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:7,layer_key:1000},{answer:"Recusar",key:16,layer_key:1000}]}],layer_6_3_6:[{q:`Partir é tão difícil quando não levo comigo a eternidade. 

 Partir é tão difícil quando deixo a minha outra metade. 

 Porque partir, se o mundo é um ponto, 

 aonde eu e você nunca nos dividimos.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:23,layer_key:1000},{answer:"Procuro",key:5,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:16,layer_key:1000}]}],layer_6_3_7:[{q:`Depois que o príncipe 

 resgata sua amada da torre, 

 ele tinha tanto a contar 

 de seu coração, 

 que quase se deixa levar 

 pela emoção da luta 

 ficando a lastimar 

 o tempo perdido. 

 E se não fosse um raio 

 e a grande tempestade 

 que os obrigou 

 a se abrigarem rapidamente 

 em uma caverna, 

 para no escuro 

 se abraçarem pelo medo 

 e descobrirem 

 o que já estava descoberto, 

 literalmente 

 não haveria um novo mundo.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:5,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:16,layer_key:1000},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_6_4_1:[{q:`Encontrá-las, 

 é achar o oásis do deserto. 

 Conhecê-las, 

 é comer o fruto da árvore do conhecimento. 

 Senti-las, 

 é flutuar nas nuvens do paraíso espiritual. 

 Seguí-las, 

 é tudo o que eu preciso.`,opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:16,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_6_4_2:[{q:`Uma bruxa não aceita o destino, 

 ela o faz, 

 com tamanha plenitude no plasmar, 

 onde a criação 

 é sua varinha mágica, 

 a dedicação 

 é a sua roupagem, 

 a devoção 

 é sua magia 

 e construir um mundo melhor 

 é seu objetivo, 

 ao lado de seres 

 da mesma cor em espírito.`,opt:[{answer:"Aceitar",key:14,layer_key:1000},{answer:"Para mim",key:7,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:47,layer_key:1000},{answer:"Segredo",key:45,layer_key:1000},{answer:"Sublime",key:19,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_4_3:[{q:`Se meu arco-íris não tivesse sete cores 

 talvez eu nunca encontraria 

 um duende e um pote de ouro.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:47,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:51,layer_key:1000},{answer:"Sublime",key:14,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_6_4_5:[{q:`Pequenos detalhes na formação espiritual, 

 se manifestam em características pouco favoráveis a uma coroação. 

 Pequenos detalhes podem alterar o rumo do universo. 

 São nos pequenos detalhes que os grandes se reconhecem. 

 `,opt:[{answer:"Aceitar",key:14,layer_key:1000},{answer:"Para mim",key:45,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:51,layer_key:1000},{answer:"Segredo",key:19,layer_key:1000},{answer:"Sublime",key:15,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_4_6:[{q:`Se um espírito em missão 

 pudesse escolher 

 o local do nascer, 

 escolheria a manjedoura 

 de um seio 

 que o recebesse 

 na mesma intensidade 

 que ele se dá, 

 principalmente numa missão 

  única e inigualável, 

 onde as fêmeas existentes 

 não são meros doces, 

 mas sim o próprio mel.`,opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:33,layer_key:1000},{answer:"Sublime",key:14,layer_key:1000},{answer:"Recusar",key:44,layer_key:666}]}],layer_6_5_1:[{q:`Dizem que o silêncio se traduz em luz 

 quando a alma expressa o caminho que conduz. 

 Das palavras não emitidas e o desejo irrefreável de cumprir, 

 entendo hoje que o seu silêncio me ordena o ato de lhe seguir.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:33,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:46,layer_key:1000},{answer:"Recusar",key:11,layer_key:1000}]}],layer_6_5_2:[{q:`Mesmo lá, naquele grande roseiral, 

 ainda guardava as lembranças da pobreza que séculos vivi. 

 Mesmo lá, entre perfumes excitantes, 

 sentia o fedor de minha carne. 

 Mesmo lá, no colorido magistral, 

 me sentia desconfortável perante minha imagem putrefal. 

 Mesmo lá, me lembrava de tua imagem 

 e tão somente isso me era a esperança 

 de passar essa nova adaptação 

 para poder ser digno de reencontrá-la.`,opt:[{answer:"Aceitar",key:15,layer_key:1000},{answer:"Para mim",key:33,layer_key:1000},{answer:"Procuro",key:44,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:0},{answer:"Segredo",key:46,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:11,layer_key:1000}]}],layer_6_5_3:[{q:`Como me adaptar a esse novo mundo era minha dúvida, 

 mas se havia vida de alguma espécie 

 eu tenho certeza que também sobreviveria. 

 Ancorei meu barco e desci com minha adaga à mão 

 na certeza de ali construir uma nova vida, um novo lar, 

 independente do desconhecido que me amedrontava. 

 O frio já não mais existia 

 e a esperança de raios que vinham do céu 

 me faziam sentir forte 

 e com certeza vencedor 

 - Eu vencerei!`,opt:[{answer:"Aceitar",key:33,layer_key:1000},{answer:"Para mim",key:44,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:46,layer_key:1000},{answer:"Sublime",key:11,layer_key:1000},{answer:"Recusar",key:13,layer_key:1000}]}],layer_6_5_4:[{q:`Se sou luz, 

 cada objeto que obstruir o meu caminho 

 será condenado a viver com sua sombra.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:10,layer_key:1000},{answer:"Sublime",key:17,layer_key:1000},{answer:"Recusar",key:22,layer_key:1000}]}],layer_6_5_5:[{q:`De que vale um pensamento emitido, 

 sem a carícia de sua aprovação 

 e sem a paz da minha realização.`,opt:[{answer:"Aceitar",key:44,layer_key:1000},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:11,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:49,layer_key:1000}]}],layer_6_5_6:[{q:`Vi uma estrela piscar calorosamente 

 e em seguida riscar os céus como estrela cadente. 

 Deslumbrado fiz um pedido 

 para que toda estrela amadrinhasse uma fêmea 

 na esperança de nunca ver uma fêmea cadente.`,opt:[{answer:"Aceitar",key:46,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:1000},{answer:"Sinuoso",key:11,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:49,layer_key:1000},{answer:"Recusar",key:6,layer_key:1000}]}],layer_6_5_7:[{q:`Se tiramos da natureza alterando o natural... 

 deveríamos ter nascido Deus e não mortal.`,opt:[{answer:"Aceitar",key:10,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:17,layer_key:1000},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:48,layer_key:1000},{answer:"Recusar",key:50,layer_key:1000}]}],layer_6_6_1:[{q:`O portão estava trancado 

 e não pude invadir o jardim para cheirá-las. 

 Fiquei na calçada palpitante, 

 deixando que o frescor do vento 

 trouxesse o aroma de suas almas ao meu coração. 

 Vou derrubar todos os muros 

 ou vou adquirir o direito de usar esse belo jardim.`,opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:6,layer_key:1000},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:17,layer_key:1000}]}],layer_6_6_2:[{q:`O respeito de execução a uma ordem, 

 provém da nobreza do respeito a si 

 e a sabedoria de reconhecer 

 em cada ser o mestre de um saber.`,opt:[{answer:"Aceitar",key:13,layer_key:1000},{answer:"Para mim",key:49,layer_key:1000},{answer:"Procuro",key:6,layer_key:1000},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:14,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_6_3:[{q:`É gratificante a qualquer forma de vida existente 

 perceber que uma outra vida pode com ele conviver. 

 Mais gratificante ainda é reconhecer 

 que é possível se auxiliar no caminho. 

 Mas o que de fato é mais que gratificante, 

 eu diria até mirabolante, é conhecer-te.`,opt:[{answer:"Aceitar",key:6,layer_key:1000},{answer:"Para mim",key:10,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:17,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:22,layer_key:1000}]}],layer_6_6_4:[{q:`Cada novo problema 

 é um novo desafio a nossa capacidade.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:17,layer_key:1000},{answer:"Procuro",key:22,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:48,layer_key:1000},{answer:"Sublime",key:50,layer_key:1000},{answer:"Recusar",key:20,layer_key:1000}]}],layer_6_6_5:[{q:`Na espada lanço sangue 

 para ser bebido naquele cálice. 

 No cálice eu ponho vinho 

 com o qual banharei minha espada. 

 Mas tanto o cálice quanto a espada se bem usados, 

 serão guardados junto a minha coroa.`,opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_6_6_7:[{q:`A alegria, a felicidade, a espontaneidade, 

 dependem de uma relação íntima 

 da sensibilidade com a coragem de ser.`,opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:50,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_6_7_1:[{q:`Cada vez que minhas pálpebras 

 fingem se cansar 

 e me embalam no sono, 

 fico na dúvida 

 se quero encontrar-te na ilusão 

 ou não ver-te nessa realidade carnal.`,opt:[{answer:"Aceitar",key:48,layer_key:1000},{answer:"Para mim",key:50,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:20,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:24,layer_key:1000},{answer:"Recusar",key:21,layer_key:1000}]}],layer_6_7_2:[{q:`Nem sempre o espetáculo 

 é conduzido rigorosamente conforme o enredo. 

 Muitas vezes o ator vivência a estória reproduzida, 

 a ponto de recordar sua própria essência do passado 

 e mesmo ao fim do espetáculo, 

 antes que as cortinas se fechem e os aplausos venham a tona, 

 ele segura as lágrimas 

 porque descobriu que em cena terminará o longo romance sem fim, 

 salvando a princesa presa na torre, 

 mas em sentimento, daria a vida sem fim 

 por um pequeno olhar daquela 

 que representou em cena a grande bruxa má, 

 mas que em vida é uma deusa a se achar.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:20,layer_key:1000},{answer:"Procuro",key:24,layer_key:1000},{answer:"Sinuoso",key:21,layer_key:1000},{answer:"Segredo",key:2,layer_key:1000},{answer:"Sublime",key:45,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_6_7_3:[{q:`Este é um monólogo 

 que deveria ser recitado no escuro, 

 numa arena de incrédulos. 

 Oh musa inspiradora! 

 Que em raios de prata rouba meu sono, 

 fluindo a poesia da alma na pena que escorre de minhas mãos. 

 Oh mensageiro de Átila! 

 Que sucumbe meu corpo em desejos de conquista. 

 Invoco a divina conciliação dos deuses 

 para que este mundo de escárnio 

 seja interpelado com o saber do Olimpo. 

 Pobres mortais que rastejam na lama da alma 

 enaltecendo o corpo enquanto comem lavagem. 

 E se Zeus estiver me ouvindo, 

 tenha piedade de minhas deusas 

 que ainda dormem na ilusão da perfeição terrestre, 

 porque se as luzes se acendessem, 

 meu monólogo não teria ouvintes.`,opt:[{answer:"Aceitar",key:24,layer_key:1000},{answer:"Para mim",key:21,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:2,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:30,layer_key:1000},{answer:"Recusar",key:8,layer_key:1000}]}],layer_6_7_5:[{q:`Tic-Tac, 

 é o badalar do meu coração, 

 é o pulsar de minha vida, 

 é a vibração que me faz vivo. 

 Tic-Tac, 

 bate sem perdão, 

 ressoando minha alma querida, 

 minha deusa perdida.`,opt:[{answer:"Aceitar",key:21,layer_key:1000},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:30,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:1,layer_key:0}]}],layer_6_7_6:[{q:`Eu não tinha nenhum lápis a mão, 

 muito menos um papel 

 para riscar o retrato da perfeição. 

 Em luz envolto, 

 perante a divindade do prazer, 

 manchei meus lábios na terra 

 e beijei a folha do saber 

 como marco de sua presença, 

 onde os dotes da sedução 

 pela primeira vez me faziam viver. 

 Gerações se passaram, 

 transformações ocorreram. 

 Séculos pesquisadores procuraram 

 e por essa folha morreram. 

 Retorno então em forma de auxiliador, 

 a este mundo de missão e de pavor 

 e encontro na carne a deusa do amor 

 que um dia em meus lábios, 

 pintei em terra o seu sabor.`,opt:[{answer:"Aceitar",key:21,layer_key:1000},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:30,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:19,layer_key:1000},{answer:"Recusar",key:8,layer_key:1000}]}],layer_7_1_1:[{q:`Gritei aos céus, 

 ninguém me ouviu. 

 Implorei nos templos 

 e expulso fui. 

 Supliquei nas portas 

 e nem água tive. 

 Esmolei nas ruas 

 e ferido fiquei. 

 Descobri então, 

 o segredo da vida, 

 neste planeta, 

 e feliz vivi, 

 subjugando o próximo.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:2,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:30,layer_key:1000},{answer:"Segredo",key:8,layer_key:1000},{answer:"Sublime",key:28,layer_key:1000},{answer:"Recusar",key:40,layer_key:1000}]}],layer_7_1_2:[{q:`Do fim ao começo, do começo ao fim. 

 O infinito é o próprio presente. 

 É estar nesse instante 

 determinando uma ação em prol do sentir.`,opt:[{answer:"Aceitar",key:30,layer_key:1000},{answer:"Para mim",key:8,layer_key:1000},{answer:"Procuro",key:28,layer_key:1000},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:43,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_7_1_3:[{q:`Gritei aos céus, 

 ninguém me ouviu. 

 Implorei nos templos 

 e expulso fui. 

 Supliquei nas portas 

 e nem água tive. 

 Esmolei nas ruas 

 e ferido fiquei. 

 Descobri então, 

 o segredo da vida, 

 neste planeta, 

 e feliz vivi, 

 subjugando o próximo.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:28,layer_key:2},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_7_1_4:[{q:`Pisei tantas vezes nas uvas da estrada, 

 vi tantas frutas ali jogadas 

 e mesmo assim reclamava de fome. 

 O vinho é uva pisada, 

 as frutas alimento sagrado, 

 mas o cego só come o que pode ver com as mãos 

 e demora séculos a aprender que mesmo cego, 

 o que se come é aquilo que não se pode apanhar; 

 só saborear.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:28,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:40,layer_key:1000},{answer:"Segredo",key:43,layer_key:1000},{answer:"Sublime",key:25,layer_key:1000},{answer:"Recusar",key:4,layer_key:1000}]}],layer_7_1_5:[{q:`Se já rastejo sem unha, 

 com sangue misturado a terra, 

 de tanto me esfolar 

 para a teus pés estar, 

 me permita então, 

 como um último desejo, 

 de um moribundo, 

 morrer te olhando nos olhos 

 e lhe pedindo clemência aos mortais, 

 que não sabem o que fazem.`,opt:[{answer:"Aceitar",key:40,layer_key:1000},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:25,layer_key:1000},{answer:"Segredo",key:4,layer_key:1000},{answer:"Sublime",key:37,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_7_1_6:[{q:`Se pintas o lábio na cor da sedução, 

 não reclames o bater do meu coração. 

 Se moldas teu corpo com pano a pele, 

 não reclame ao que o meu desejo me impele.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:43,layer_key:1000},{answer:"Procuro",key:25,layer_key:1000},{answer:"Sinuoso",key:4,layer_key:1000},{answer:"Segredo",key:37,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:39,layer_key:1000}]}],layer_7_1_7:[{q:`A cigarra, como o mundo conta em lenda, 

 
canta o verão inteiro 

 
sem armazenar alimento para o inverno. 

 
A formiga preocupada com o inverno 

 
armazena o verão inteiro 

 
e não entende a cigarra à cantar. 

 
A formiga. 

 
fiel na missão de sua manjedoura 

 
previne-se do imaginário inferno. 

 
A cigarra, 

 
morre ao atingir a  perfeição do exaltar 

 
em pleno êxtase da vida louvar.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:25,layer_key:1000},{answer:"Procuro",key:4,layer_key:1000},{answer:"Sinuoso",key:37,layer_key:1000},{answer:"Segredo",key:39,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:42,layer_key:1000}]}],layer_7_2_1:[{q:`A formiga levanta um peso 

 muitas vezes maior do que o seu corpo. 

 O elefante tem uma estrutura muscular, que suporta seu peso, 

 capaz de provocar um pequeno terremoto. 

 Será que usam o raciocínio para tamanha façanha? 

 O ser humano possui a estrutura corpórea mais perfeita do universo 

 e não existe limite para sua capacidade; 

 que pena que ele se deixa prender as limitações do raciocínio.`,opt:[{answer:"Aceitar",key:37,layer_key:1000},{answer:"Para mim",key:39,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:42,layer_key:1000},{answer:"Segredo",key:1,layer_key:0},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_7_2_2:[{q:`Conta a história que a fêmea nasceu para cochichar, 

 fato que os historiadores nunca conseguiram compreender. 

 Será que tendo tanto tempo para falarem entre si, abertamente, 

 não seria um charme futricar na frente dos machos?`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:37,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:39,layer_key:1000},{answer:"Segredo",key:42,layer_key:1000},{answer:"Sublime",key:12,layer_key:1000},{answer:"Recusar",key:31,layer_key:1000}]}],layer_7_2_3:[{q:`Oportunismo nunca foi fruto do pecado. 

 O fruto do pecado é perder a oportunidade. 

 Quanto mais o ser se questiona do certo e errado, 

 mais ele infringi em seu pecado.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:39,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:42,layer_key:1000},{answer:"Segredo",key:12,layer_key:1000},{answer:"Sublime",key:31,layer_key:1000},{answer:"Recusar",key:3,layer_key:1000}]}],layer_7_2_4:[{q:`Enamorar-me irei 

 do astro reinante. 

 Apaixonar-me irei 

 do astro mais brilhante. 

 Minha alma escravizada 

 de um sentimento de amor, 

 um dia será libertada 

 da paixão e da dor. 

 Aos raios serei fiel; 

 minha alma seu calor. 

 Tu tiras-te o meu véu; 

 namorada sou por amor.`,opt:[{answer:"Aceitar",key:42,layer_key:1000},{answer:"Para mim",key:12,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:3,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:23,layer_key:1000}]}],layer_7_2_5:[{q:`Certo dia o sol invejou a lua 

 e neste dia resolveu não nascer. 

 Não houve noite clara 

 porque a lua não tinha luz para refletir. 

 A escuridão reinou... 

 O que dizer ao sol depois? 

 Que pela falta de seu calor 

 já não mais existe vida para iluminar? 

 Que diferença faz agora dia e noite 

 se não mais existe quem possa diferenciá-lo!`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:12,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:31,layer_key:1000},{answer:"Segredo",key:3,layer_key:1000},{answer:"Sublime",key:23,layer_key:1000},{answer:"Recusar",key:1,layer_key:1000}]}],layer_7_2_6:[{q:`Pobre é tudo aquilo que não se valoriza. 

 Rico é tudo aquilo que os outros valorizam. 

 Sábio é quem percebe isso.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:23,layer_key:1000},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:7,layer_key:1000}]}],layer_7_2_7:[{q:`Bebi e me estonteei, 

 comi e me azedei, 

 gritei e rouco fiquei, 

 cego sempre fui, 

 surdo de tanto ouvir. 

 Andei para tombar, 

 me apoiei e escorreguei, 

 senti e chorei, 

 pensei e não concluí. 

 Isso é o relato 

 de uma vida encarnatória 

 que só os privilegiados 

 em poder saborear a vida 

 conseguem aprender 

 a distinguir sabores. 

 'Bom apetite'`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:3,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:23,layer_key:1000},{answer:"Segredo",key:1,layer_key:1000},{answer:"Sublime",key:5,layer_key:1000},{answer:"Recusar",key:7,layer_key:1000}]}],layer_7_3_1:[{q:`Quando quero pescar uso uma minhoca como isca; 

 quando o simples vibrar na água de fato me levaria a conquista. Quando quero caçar atraio a presa com a isca 

 e na armadilha que faço me vejo preso em minha própria cobiça. 

 Se assim sou, porque nego que os outros são? 

 Se em meu ser reconheço a degradação, 

 nos outros não deve existir nem coração.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:23,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:1,layer_key:1000},{answer:"Segredo",key:5,layer_key:1000},{answer:"Sublime",key:7,layer_key:1000},{answer:"Recusar",key:47,layer_key:1000}]}],layer_7_3_2:[{q:`Havia um reino que não tinha trincheira, 

 nem muralha, nem limites marcados. 

 Era reinado pela vontade de vencer, 

 influenciado pela tendência do querer, 

 administrado por aquele que não se enxergava. 

 Mesmo oculto, tinha passagens secretas 

 que nunca foram unidas, nem perto do mar. 

 Esse reino tinha um bandido 

 que amava uma deusa, feita camponesa. 

 Num belo dia de chuva insólita. 

 o reino afundou no mar, tornando-se uma lenda. 

 Séculos se passaram, especulações teosóficas se criaram, 

 mas na verdade, entre a vida e a morte, conceito terrestre, 

 só existe a diferença de que quem morreu, fala da vida 

 e quem esta vivo, teme a morte. 

 E se eu quisesse demônio ser, 

 diria que no continente tão questionado, à muito desaparecido, 

 a cada letra existe uma sorte 

 e sorte nada mais é que seu nome em língua que você desconhece. 

 És curioso, procure saber, 

 se demônio, anjo ou querubim eu tento ser. 

 Se não és curioso, que fazes aqui ?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:5,layer_key:1000},{answer:"Segredo",key:7,layer_key:1000},{answer:"Sublime",key:47,layer_key:1000},{answer:"Recusar",key:51,layer_key:1000}]}],layer_7_3_3:[{q:`Porque deve a luz caminhar pelo universo 
 
 curvando-se na presença do rei da escuridão? 
 
 Será que a luz só ilumina os indecisos 
 
 e se desvia do rei da escuridão porque ele o é por opção. 
 
 `,opt:[{answer:"Aceitar",key:5,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:7,layer_key:1000},{answer:"Segredo",key:47,layer_key:1000},{answer:"Sublime",key:51,layer_key:1000},{answer:"Recusar",key:15,layer_key:1000}]}],layer_7_3_4:[{q:`Se um dia uma Cíntia 
 
 me fez poetizar 
 
 e lá estou, ao lado dela, 
 
 ainda a resgatar, 
 
 seja bem vinda, 
 
 você que aqui chega 
 
 pelo simples fato 
 
 de eu não ter que te encontrar. 
 
 Muitos pregam, oram, profanam. 
 
 mas só quem do sentir nasceu e racionalizou, 
 
 pode de verdade dizer que o voar encontrou.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:47,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:51,layer_key:1000},{answer:"Segredo",key:15,layer_key:1000},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_7_3_5:[{q:`No dourado de suas vestes, 
 
 lembro-me de tempos troianos onde juntos, encarnados, 
 
 unidos nos olhamos de alma para alma 
 
 e deflagramos uma filosofia de só existir brilho em uma veste 
 
 quando esse brilho fosse a vida de um ser que não se veste. 
 
 `,opt:[{answer:"Aceitar",key:47,layer_key:1000},{answer:"Para mim",key:0,layer_key:666},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:51,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:33,layer_key:1000},{answer:"Recusar",key:44,layer_key:1000}]}],layer_7_3_6:[{q:`Minha árvore de natal 

 era cheia de luzes 

 e iluminava todo o quarteirão. 

 De tão majestosa, 

 uma multidão me invejava 

 e eu me sentia feliz. 

 Acabou a força 

 e eu não tinha vela. 

 Fiquei no escuro!`,opt:[{answer:"Aceitar",key:51,layer_key:1000},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:33,layer_key:1000},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:1,layer_key:0},{answer:"Recusar",key:46,layer_key:1000}]}],layer_7_3_7:[{q:"Na minha numeração do 0 ao 1 já existe muito a se contar.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:15,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:33,layer_key:1000},{answer:"Segredo",key:44,layer_key:1000},{answer:"Sublime",key:46,layer_key:1000},{answer:"Recusar",key:11,layer_key:1000}]}],layer_7_5_1:[{q:`Só dou a outra face, 
 
 a quem me agrediu por engano, 
 
 porque a agressão consciente, 
 
 requer do meu raciocínio 
 
 um respiro de respeito 
 
 e um revide de dignidade, 
 
 considerando que, 
 
 se eu prego o diálogo 
 
 aos meus súditos 
 
 é porque acredito no diálogo 
 
 com meus subordinados.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:33,layer_key:1000},{answer:"Procuro",key:44,layer_key:1000},{answer:"Sinuoso",key:46,layer_key:1000},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:0,layer_key:666},{answer:"Recusar",key:13,layer_key:1000}]}],layer_7_5_2:[{q:`Em meditação questionava minha vivência em meu lar, 
 
 quando comecei a flutuar 
 
 e questionar a vivência também dos meus vizinhos. 
 
 Quanto mais subia, maior ficava a responsabilidade da reflexão. 
 
 Ainda objetivado contemporizei e sorri por ter chegado.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:46,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:11,layer_key:1000},{answer:"Segredo",key:13,layer_key:1000},{answer:"Sublime",key:49,layer_key:1000},{answer:"Recusar",key:6,layer_key:1000}]}],layer_7_5_3:[{q:`Se no regresso, 

 eu lembro de tempos felizes da liberdade, 

 ingenuidade e da malícia escondida, 

 porque não regressar mais vezes?`,opt:[{answer:"Aceitar",key:46,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:19,layer_key:1000},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:11,layer_key:1000},{answer:"Sublime",key:13,layer_key:1000},{answer:"Recusar",key:49,layer_key:1000}]}],layer_7_5_4:[{q:"Paraíso é extasiar-se consigo mesmo.",opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:11,layer_key:1000},{answer:"Procuro",key:13,layer_key:1000},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:6,layer_key:1000},{answer:"Sublime",key:10,layer_key:1000},{answer:"Recusar",key:0,layer_key:666}]}],layer_7_5_5:[{q:`Se sou luz, 
 
 cada objeto que obstruir o meu caminho 
 
 será condenado a viver com sua sombra. 
 
 Se sou luz, 
 
 poderás me prender numa caixinha 
 
 até o dia que  será destruída porque é perecível 
 
 e o infinito continuará a ser meu objetivo. 
 
 Se sou luz, 
 
 eu ilumino, 
 
 problema seu se você não enxerga.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:13,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:49,layer_key:1000},{answer:"Segredo",key:6,layer_key:1000},{answer:"Sublime",key:10,layer_key:1},{answer:"Recusar",key:17,layer_key:1000}]}],layer_7_5_6:[{q:`Uma palavra 

 que não é escrita 

 numa folha em branco 

 pode ser tudo que nos foi escrito.`,opt:[{answer:"Aceitar",key:49,layer_key:1000},{answer:"Para mim",key:1,layer_key:0},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:6,layer_key:1000},{answer:"Segredo",key:19,layer_key:1000},{answer:"Sublime",key:10,layer_key:1000},{answer:"Recusar",key:17,layer_key:1000}]}],layer_7_5_7:[{q:"Porque deve a vela iluminar se o único objetivo do fogo é transformar.",opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:6,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:10,layer_key:1000},{answer:"Segredo",key:17,layer_key:1000},{answer:"Sublime",key:22,layer_key:1000},{answer:"Recusar",key:48,layer_key:1000}]}],layer_7_6_1:[{q:`Maremotos, ciclones e toda má sorte acavalam meu caminho. 
 
Devido a essas desgraças me tornei pó, sopro de vento e gota d'água. Para sobreviver até aqui fingi, menti, neguei a mim, 
 
mas vivo estou e nesse instante não mais distingo onde estou. 
 
Vivo é mais dignificante do que não ter vivido 
 
e ergo, não as mãos, porque não mais as tenho, 
 
mas sim, minha mágoa aos céus e através dela eu grito: 
 
- Senhor, criador da vida, eu te imploro, deixai-me viver!`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:10,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:17,layer_key:1000},{answer:"Segredo",key:22,layer_key:1000},{answer:"Sublime",key:48,layer_key:1000},{answer:"Recusar",key:50,layer_key:1000}]}],layer_7_6_2:[{q:`Onde a pureza reina 

 jamais existira aconchego a um macho. 

 Onde a pureza reina 

 ela constrói um ninho, 

 que um macho dorme, 

 mas não responde por ele. 

 Onde mora a pureza, 

 mora a sabedoria 

 e a sabedoria nunca negou 

 que um macho é complemento, 

 não objetivo.`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:17,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:22,layer_key:1000},{answer:"Segredo",key:48,layer_key:1000},{answer:"Sublime",key:50,layer_key:1000},{answer:"Recusar",key:20,layer_key:1000}]}],layer_7_6_3:[{q:`Se meu corpo só fosse tronco, 

 criaria o braço para lhe dar 

 e se meu corpo só tivesse braços, 

 criaria os dedos para lhe tocar. 

 Se meu corpo nada fosse, 

 seria o tudo a lhe conquistar 

 e se o vento pudesse germinar, 

 seria a poeira que em meu útero 

 lhe traria para amar.`,opt:[{answer:"Aceitar",key:22,layer_key:1000},{answer:"Para mim",key:48,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:50,layer_key:1000},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_7_6_4:[{q:`Desenhei meu canto planejando construí-lo. 

 Ensaiei a música querendo divulgá-la. 

 Soletrei os versos querendo rimá-los. 

 Ensaiei meu canto, 

 treinei minha voz 

 e decorei o texto, 

 mas a orquestra não veio.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:22,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:48,layer_key:1000},{answer:"Segredo",key:50,layer_key:1000},{answer:"Sublime",key:20,layer_key:1000},{answer:"Recusar",key:24,layer_key:1000}]}],layer_7_6_5:[{q:`De mulher para mulher: 

 O que o homem um dia saberá ou entenderá? 

 De mulher para mulher: 

 Se eu sinto porque você me nega? 

 De mulher para mulher: 

 Existe macho?`,opt:[{answer:"Aceitar",key:0,layer_key:666},{answer:"Para mim",key:50,layer_key:1000},{answer:"Procuro",key:1,layer_key:0},{answer:"Sinuoso",key:20,layer_key:1000},{answer:"Segredo",key:24,layer_key:1000},{answer:"Sublime",key:21,layer_key:1000},{answer:"Recusar",key:2,layer_key:1000}]}],layer_7_6_6:[{q:`O dia que a fêmea se conscientizar 
 
 que o macho nasceu para se usar, 
 
 ela então não mais terá dó, 
 
 mas será mãe educadora que nunca estará só.`,opt:[{answer:"Aceitar",key:1,layer_key:0},{answer:"Para mim",key:20,layer_key:1000},{answer:"Procuro",key:0,layer_key:666},{answer:"Sinuoso",key:24,layer_key:1000},{answer:"Segredo",key:21,layer_key:1000},{answer:"Sublime",key:2,layer_key:1000},{answer:"Recusar",key:30,layer_key:1000}]}],layer_s_1:[{q:`Nascer é se colocar a disposição de regras pré-existentes. 
 Viver é ousar desafiá-las.`,opt:[{answer:"Pra mim",key:57,layer_key:1000},{answer:"Recusar",key:58,layer_key:1000},{answer:"Procuro",key:29,layer_key:1000}]},{q:`Nascer é se colocar a disposição de regras pré-existentes. 
 Viver é ousar desafiá-las.`,opt:[{answer:"Pra mim",key:57,layer_key:1000},{answer:"Recusar",key:58,layer_key:1000},{answer:"Procuro",key:29,layer_key:1000}]},{q:`Não existe árvore sem raiz 

 e a raiz não existe sem a terra, 

 a terra admira a árvore 

 e não gosta da raiz, 

 a raiz admira a árvore 

 e não gosta da terra. 

 A árvore respeita a terra 

 por ser sua estrutura 

 e admira a raiz pelo seu esforço de sustentá-la. 

 A terra nega alimento a raiz 

 porque não gosta dela, 

 a raiz nega qualquer ajuda da terra 

 porque não gosta dela 

 e quem morre é a árvore.`,opt:[{answer:"Pra mim",key:55,layer_key:1000},{answer:"Recusar",key:27,layer_key:1000},{answer:"Procuro",key:56,layer_key:1000}]},{q:`Eu sou o que eu penso que você quer que eu seja, 

 enquanto que você de fato pensa que deseja no ser 

 é aquilo que eu omiti, pensando que você não desejava.`,opt:[{answer:"Pra mim",key:19,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:54,layer_key:1000}]},{q:`A máquina não tinha conserto, minto, 

 o conserto da máquina é muito complicado, 

 em outras palavras, 

 eu tenho que trocar toda a fiação dela, 

 significando assim que 

 o custo do conserto inviabiliza a obra; 

 é mais fácil comprar uma nova...e tenho dito! 

 Resposta do ouvinte: 

 - Eu lhe trouxe a máquina para consertar 

 e não lhe pedi assessoria do viável 

 que você considera difícil ou fácil 

 porque antes de você sugerir sua análise, 

 técnica e impositiva, 

 deveria ter me consultado 

 do valor que eu dou a esta que lhe trouxe.`,opt:[{answer:"Pra mim",key:18,layer_key:1000},{answer:"Recusar",key:58,layer_key:1000},{answer:"Procuro",key:52,layer_key:1000}]},{q:`No perfil estipulado 

 de uma persona imaginada socialmente equilibrada, 

 percebo anseios da conquista da glória, 

 que envaidecem, iludem e até vendem 

 os princípios anteriormente tão sabiamente definidos.`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:16,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:`A mente não foi feita para pensar, 

 ela foi feita para executar um sentir.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000}]},{q:`Há muito caminho 

 pelo caminho de muitos 

 e não encontro nenhum ser 

 que eu acredito ser. 

 Já ouvi milhões de histórias 

 que afirmam ser a salvação, 

 mas não vi a salvação dessa história 

 em nenhuma das versões.`,opt:[{answer:"Pra mim",key:9,layer_key:1000},{answer:"Recusar",key:52,layer_key:1000},{answer:"Procuro",key:53,layer_key:1000}]},{q:`Na máquina do tempo fui ao passado 

 e aprendi sobre fé e respeito aos deuses da natureza. 

 Na máquina do tempo fui ao futuro 

 e aprendi com os poucos que lá estavam 

 sobre a tristeza da sobrevivência. 

 Olhei o mundo atual e fiquei pensativo 

 em como levar a fé de ontem 

 ao povo de hoje 

 para ser a satisfação de alma do amanhã.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:16,layer_key:1000}]},{q:`Dei meu primeiro golfar de ar. 

 Estou vivo. 

 Sinto que sou composto de solidez de terra, 

 mas sou uma terra quente 

 porque habita no meu interior muito fogo. 

 Eu choro, 

 jorrando lágrimas de água na minha superfície. 

 Então eu existo. 

 Se eu existo eu sinto, 

 se eu sinto sou sentido. 

 Se existe então a relação de sentir e ser sentido, 

 lá existe alguém para se encontrar.`,opt:[{answer:"Pra mim",key:15,layer_key:2000},{answer:"Recusar",key:26,layer_key:2000},{answer:"Procuro",key:11,layer_key:2000}]},{q:`Se retrocedesse a história 

 para que o ser da atualidade 

 conhecesse de perto seus antepassados, 

 com certeza todos se envergonhariam de existir.`,opt:[{answer:"Pra mim",key:14,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:54,layer_key:1000}]},{q:`Linda roseira que se abre em flor 

 lançando os espinhos em defesa de seu perfume 

 e lhe salvando da dor. 

 Como posso vê-la balançar ao vento 

 sem pensar em tê-la 

 e temo pegá-la e ferir minhas mãos. 

 Fico então na sacada a lhe admirar 

 e quando a última pétala vai ao solo, 

 lhe rego novamente esperando na primavera 

 novas flores para admirar. 

 Como é bela a natureza que me permite tê-la, 

 admirá-la, cuidá-la sem possuí-la.`,opt:[{answer:"Pra mim",key:58,layer_key:1000},{answer:"Recusar",key:9,layer_key:1000},{answer:"Procuro",key:52,layer_key:1000}]},{q:`No vai e vem da balança, 

 o sentimento de voar invade a criança 

 que conversa com o vento prazerosamente 

 esquecendo do mundo demoradamente 

 e quanto mais embala para voar, 

 maior é o drama de quem está a olhar, 

 já imaginando a desgraça da criança que ao vento 

 entrega sua vida sem temor neste momento.`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:45,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:`A ansiedade corrompe a alma, destinando o ser, 

 a não conseguir enxergar o que tem que ver. 

 Muitas vezes necessário se faz adoecer, a carne, 

 para treinar a paciência, ou impedir o andar, 

 para resgatar do espírito o verdadeiro enxergar.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000},{answer:"Procuro",key:55,layer_key:1000}]},{q:`01) Não descobrirás o erro do próximo. 
 
 02) Eternamente corrigirás seu erro descoberto. 
 
 03) Não desejarás o que é dito ser propriedade de alguém. 
 
 04) Não deixarás que ninguém use seu nome em vão. 
 
 05) Tirarás do próximo tudo o que o próximo se deixar tirar. 
 
 06) Doará ao próximo tudo que o próximo não fizer questão de ter. 
 
 07) Testará teu sentir tantas vezes quanto forem necessárias ao aperfeiçoamento. 
 
 08) Assumirás com honra e cumprirás todas as ordens necessárias ao cumprimento de um objetivo, mesmo que de rei tenha que se fazer mensageiro. 
 
 09) Nunca darás o caminho a um cego que não quer enxergar. 
 
 10) Determinarás uma ação sempre em prol do sentir do espírito.`,opt:[{answer:"Pra mim",key:10,layer_key:2000},{answer:"Recusar",key:28,layer_key:2000},{answer:"Procuro",key:20,layer_key:2000}]},{q:`Lá nas ondas, 

 a espuma é símbolo do trabalho contínuo 

 do respirar do mar. 

 Lá no mar, 

 as ondas são como um pulsar do coração 

 alertando que existe vida. 

 Na vida, 

 o ser deveria ser uma onda 

 onde sua espuma fosse um grito de liberdade.`,opt:[{answer:"Pra mim",key:52,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:38,layer_key:1000}]},{q:`Toda noite a lua se divide, 

 estando no céu, estando no mar 

 e quem tem o privilegio de vê-las 

 ao mesmo tempo, 

 descobre que o real 

 tem tanta beleza 

 quanto a imagem refletida. 

 O real está tão distante 

 e meu corpo físico 

 me faz prisioneiro para não atingi-lo. 

 No reflexo de igual beleza, 

 eu nado nos raios, 

 bebo na lua 

 e sonho nas estrelas.`,opt:[{answer:"Pra mim",key:21,layer_key:2000},{answer:"Recusar",key:25,layer_key:2000},{answer:"Procuro",key:9,layer_key:2000}]},{q:`Lá fora clareia o dia, 

 aqui dentro se esconde a noite 

 e no raiar da lua, 

 muitos se ocultam nas sombras. 

 Lá fora clama o sol na flora, 

 aqui dentro um sol me queima e se desforra. 

 Como a mariposa, morrerei nas chamas da luz.`,opt:[{answer:"Pra mim",key:36,layer_key:1000},{answer:"Recusar",key:57,layer_key:1000},{answer:"Procuro",key:58,layer_key:1000}]},{q:`Guarde bem, 

 cuide com toda presteza, 

 zele com a própria vida, 

 porque este segredo 

 tem o poder das polaridades; 

 pode ser o seu destino de espírito 

 ou seu abismo da vida carnal. 

 Guarde bem, 

 zele sem descanso, 

 porque não é todo dia 

 que temos a honra de sermos 

 guardiões de tamanha preciosidade. 

 Guarde bem, 

 a vida não foi feita para se guardar.`,opt:[{answer:"Pra mim",key:8,layer_key:2000},{answer:"Recusar",key:24,layer_key:2000},{answer:"Procuro",key:17,layer_key:2000}]},{q:`A feliz cidade só existe 
 
 quando construída pelas suas mãos espirituais 
 
 e assentadas no coração da carne.`,opt:[{answer:"Pra mim",key:23,layer_key:2000},{answer:"Recusar",key:28,layer_key:2000},{answer:"Procuro",key:7,layer_key:2000}]},{q:`Devo me esconder 

 temendo a morte 

 ou devo viver 

 temendo a vida?`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:35,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:"A imperfeição existe na dúvida.",opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:34,layer_key:1000},{answer:"Procuro",key:55,layer_key:1000}]},{q:`Açoitado estou por mãos viris. 

 Acovardado estou por vozes febris. 

 Lacere meu corpo, derrame meu sangue 

 e ainda assim sou eterno para lhe perdoar.`,opt:[{answer:"Pra mim",key:52,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:32,layer_key:1000}]},{q:`Entre o vento e a folha existe um pacto: 

 - Se eu te carrego, 

 você não me renega. 

 E a folha diz: 

 - A quem me carrega, 

 tem por obrigação me zelar.`,opt:[{answer:"Pra mim",key:53,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000},{answer:"Procuro",key:54,layer_key:1000}]},{q:`Estou ferido... acredito. 

 Ao menos senti uma dor. 

 Não sei bem onde, mas algo doeu. 

 Tudo escuro. 

 Não sei se devo me mexer... pode ser perigoso... 

 posso morrer mais depressa. 

 O barulho era de um tiro. 

 onde será que me acertaram? 

 No cérebro? Não estaria pensando; 

 No coração? Mas estou respirando; 

 No estômago? Ele esta queimando; 

 Acho que foi lá então. Ou foi na perna? 

 Tenho medo só de pensar em olhar o buraco 

 que deve existir em meu corpo. 

 Vou pedir para alguém acender a luz. 

 Engraçado... vejo luzes lá fora, 

 Mais tiros? Fogo do céu? 

 Será bombardeio? A terceira guerra mundial? 

 Devo rezar, entregar meu corpo a Deus; 

 a morte é certeira junto com a destruição do mundo. 

 Os estrondos aumentam. 

 Abro a janela num ímpeto de coragem 

 e descubro sem dúvida nenhuma 

 que é noite de São João.`,opt:[{answer:"Pra mim",key:38,layer_key:1000},{answer:"Recusar",key:58,layer_key:1000},{answer:"Procuro",key:52,layer_key:1000}]},{q:`Estou ferido... acredito. 

 Ao menos senti uma dor. 

 Não sei bem onde, mas algo doeu. 

 Tudo escuro. 

 Não sei se devo me mexer... pode ser perigoso... 

 posso morrer mais depressa. 

 O barulho era de um tiro. 

 onde será que me acertaram? 

 No cérebro? Não estaria pensando; 

 No coração? Mas estou respirando; 

 No estômago? Ele esta queimando; 

 Acho que foi lá então. Ou foi na perna? 

 Tenho medo só de pensar em olhar o buraco 

 que deve existir em meu corpo. 

 Vou pedir para alguém acender a luz. 

 Engraçado... vejo luzes lá fora, 

 Mais tiros? Fogo do céu? 

 Será bombardeio? A terceira guerra mundial? 

 Devo rezar, entregar meu corpo a Deus; 

 a morte é certeira junto com a destruição do mundo. 

 Os estrondos aumentam. 

 Abro a janela num ímpeto de coragem 

 e descubro sem dúvida nenhuma 

 que é noite de São João.`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:36,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:`A Magia está nos corações 

 daqueles que ousam viver 

 o sonho que acreditam.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:35,layer_key:1000}]},{q:`Criação talvez fosse, tão simplesmente, 

 a manifestação expressa e palpável 

 de um sentimento.`,opt:[{answer:"Pra mim",key:22,layer_key:2000},{answer:"Recusar",key:26,layer_key:2000},{answer:"Procuro",key:6,layer_key:2000}]},{q:`O índio pescava com as mãos, 

 depois com a lança 

 e depois não pescava mais, 

 porque quando era possível pescar 

 era possível enxergar o peixe dentro d’água.`,opt:[{answer:"Pra mim",key:52,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:34,layer_key:1000}]},{q:`Eu atirava pedras ao rio 

 e disputava quantas vidas teria a pedra. 

 Cada vez que a pedra ressonava na água, 

 se contava uma vida 

 e era bom saber que eu podia vencer. 

 Quando me deram a primeira forquilha, 

 com a primeira tripa de carneiro, 

 eu lançava pedras dez vezes mais longe 

 do que quando repicava na água,. 

 Qual não foi a minha satisfação em descobrir o poder. 

 Quando descobri pela primeira vez 

 que a minha pipa voava ao vento, 

 eu me senti senhor dos ares. 

 As nuvens me obedeciam 

 e ninguém era mais sábio ou poderoso do que eu. 

 No dia em que escorregando sobre tábuas de rodas, 

 levei meu primeiro tombo 

 e o sangue jorrou de meus joelhos, 

 eu acreditei que por ali, naquele corte, 

 se esvairia a minha vida. 

 Como é bom lembrar o que eu deixei. 

 Como é bom lembrar que um dia eu vivi.`,opt:[{answer:"Pra mim",key:5,layer_key:2000},{answer:"Recusar",key:21,layer_key:2000},{answer:"Procuro",key:16,layer_key:2000}]},{q:`Conceito de felicidade: 

 Atingir o objetivo determinado. 

 Filosoficamente falando: 

 Liberdade de voar.`,opt:[{answer:"Pra mim",key:57,layer_key:1000},{answer:"Recusar",key:58,layer_key:1000},{answer:"Procuro",key:32,layer_key:1000}]},{q:`Jamais o nascido na carne 

 conhecerá a insensibilidade da dor 

 porque a cada avanço 

 existe uma dor a transpor.`,opt:[{answer:"Pra mim",key:55,layer_key:1000},{answer:"Recusar",key:56,layer_key:1000},{answer:"Procuro",key:29,layer_key:1000}]},{q:`No mar tem dois navios 

 que passam perto, 

 casco a casco em perfil. 

 Um carrega suprimentos da sobrevivência, 

 o outro, a voz lúcida da eloqüência. 

 E já em porto seguro 

 desembarca a tripulação 

 que formará o mundo fiel 

 em prol da evolução.`,opt:[{answer:"Pra mim",key:24,layer_key:2000},{answer:"Recusar",key:27,layer_key:2000},{answer:"Procuro",key:4,layer_key:2000}]},{q:`Se você for eu tenho chance de te ver. 
 
 Se você evitar a saudade, reinará. 
 
 Se você ousar, há chance de ganhar. 
 
 Se você temer, nem chance há de jogar. 
 
 Se você em mim acredita, 
 
 os números eu lhe dou, 
 
 mas se você excita, 
 
 sinto muito, acabou.`,opt:[{answer:"Pra mim",key:53,layer_key:1000},{answer:"Recusar",key:27,layer_key:1000},{answer:"Procuro",key:54,layer_key:1000}]},{q:`Nas horas que se passam em seu planeta, 

 apesar do ciclo solar, 

 existe um fator culminante a reger o tempo 

 que todos os sábios juram inexistentes. 

 Já se profetizou de Átila até Aquiles 

 e não se percebeu fator tão vulgar e simplório. 

 Já se conferenciou sobre a relatividade 

 e a projeção sistemática da luz, 

 mas não se despertou para as ondas de calor 

 que geram a claridade durante as horas que passamos juntos. 

 É uma eternidade feliz senti-la. 

 É uma tristeza de alma vermos envelhecer na carne 

 e neurolizar na essência do espírito.`,opt:[{answer:"Pra mim",key:3,layer_key:2000},{answer:"Recusar",key:23,layer_key:2000},{answer:"Procuro",key:26,layer_key:2000}]},{q:`O prazer se confunde com o limiar da dor, 
 
 principalmente quando se pensa fazer amor. 
 
 O prazer é uma incógnita de ejaculação 
 
 onde quem goza na verdade é o coração. 
 
 Na prática, a busca do elo perdido lhe diz: 
 
 Transe com alguém querido 
 
 mas só goze com seu inimigo.`,opt:[{answer:"Pra mim",key:2,layer_key:2000},{answer:"Recusar",key:22,layer_key:2000},{answer:"Procuro",key:25,layer_key:2000}]},{q:`Quando passeava com meu corpo, roçando o seu, 

 a música era o ritmo 

 que canalizava minhas energias rumo ao seu interior. 

 E por mais voltas que eu desse, 

 estava sempre no mesmo lugar, querendo te encontrar. 

 Meu corpo andava, minha mente lhe procurava. 

 Quando resolvi então, romper os limites do corpo e voar no som, 

 foi que pude te encontrar junto aos outros em plenitude. 

 Aprendi que, enquanto em um ritual 

 meus pés estiverem ligados a minha mente, 

 nunca saberei o significado de desenvolver plenamente. 

 `,opt:[{answer:"Pra mim",key:21,layer_key:2000},{answer:"Recusar",key:28,layer_key:2000},{answer:"Procuro",key:1,layer_key:2000}]},{q:`Muitos mentalmente se preocupam 

 com a sua definição sexual, 

 conflitando, o masculino com o feminino, 

 em sua própria carne. 

 Muitos é o sinônimo de espíritos 

 ainda em fase primária de evolução. 

 Os poucos restantes, 

 que já avançam com pé firme na estrada, 

 não se preocupam com definição carnal do sexo, 

 mas expressam o sexo na carne por pura definição.`,opt:[{answer:"Pra mim",key:58,layer_key:1000},{answer:"Recusar",key:52,layer_key:1000},{answer:"Procuro",key:19,layer_key:1000}]},{q:`De tantas agressões que minha boca 

 leva a seus ouvidos, 

 a cada partida a mágoa, 

 é um resíduo que trago, 

 por não ter outro método de torná-la 

 o que você sempre foi para o universo. 

 E se em cantos eu pudesse louvá-la 

 obtendo os mesmos resultados, 

 o universo seria uma grande orquestra 

 só para amá-la.`,opt:[{answer:"Pra mim",key:14,layer_key:2000},{answer:"Recusar",key:21,layer_key:2000},{answer:"Procuro",key:18,layer_key:2000}]},{q:`Um joelho já é divino, 
 
 dois é a excelência em pessoa, 
 
 tantos joelhos é um paraíso ainda não escrito 
 
 em nenhum livro sagrado. 
 
 Porque quem já vivenciou tanto prazer 
 
 escondeu só para si.`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:18,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:`Muitas vezes o ponto de vista devido altera as conclusões. 

 Uma piscina nada mais é que um recipiente imitando um lago 

 ou uma poça de qualquer tamanho. 

 De acordo com o ponto de vista 

 me apossaria da piscina de mármore inteira, 

 até me darem outra.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:41,layer_key:1000},{answer:"Procuro",key:56,layer_key:1000}]},{q:`No sabor de um gole, 

 no cálice ou na jarra, 

 saboreio com prazer 

 este gole dado com prazer 

 porque vindo de você 

 no cálice ou na jarra 

 tudo sempre será o álibi 

 de aqui estar.`,opt:[{answer:"Pra mim",key:13,layer_key:2000},{answer:"Recusar",key:24,layer_key:2000},{answer:"Procuro",key:27,layer_key:2000}]},{q:`No fundo daquele poço, 

 minha imagem reluzia ao sol, toda turva 

 e eu me realizava com as brincadeiras óticas nesse planeta. 

 No fundo do poço, 

 busquei água límpida que saciou minha sede 

 e regou a horta de onde eu me alimentava. 

 No fundo do poço, 

 foi onde por descuido encontrei o abandono da carne 

 e o encontro de uma outra vida.`,opt:[{answer:"Pra mim",key:58,layer_key:1000},{answer:"Recusar",key:35,layer_key:1000},{answer:"Procuro",key:52,layer_key:1000}]},{q:`Do dia em que nasci, 

 vislumbrei a luz do primeiro passo 

 à conquista do equilíbrio da carne; 

 do primeiro tombo, 

 à glória de suportar a dor; 

 do primeiro livro, 

 o desafio de conseguir; 

 do primeiro trabalho, 

 à honra de realizar. 

 Percorri sete mares, 

 naveguei por muitas terras, 

 vislumbrei muralhas, 

 questionei moradas, 

 vi a fome e a fartura 

 caminharem de mãos dadas, 

 e mesmo agora na minha primeira morte 

 eu questiono onde moro.`,opt:[{answer:"Pra mim",key:34,layer_key:1000},{answer:"Recusar",key:57,layer_key:1000},{answer:"Procuro",key:55,layer_key:1000}]},{q:`Literalmente, 

 antes de ser um literal pré-suposto, 

 é aquilo que a deusa planeja em sonho, 

 o mago conduz em exercício 

 e o guardião transforma em realidade.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:32,layer_key:1000}]},{q:`Recomeçar um novo mundo, uma nova era, 

 com uma natureza desconhecida aos meus olhos, 

 é como lembrar as profecias do novo mundo 

 e estar neste instante desembarcando 

 no solo fértil do terceiro milênio.`,opt:[{answer:"Pra mim",key:12,layer_key:2000},{answer:"Recusar",key:23,layer_key:2000},{answer:"Procuro",key:19,layer_key:2000}]},{q:`Certo dia o destino reuniu três grandes amados: 

 a sabedoria, a ciência e o sentimento 

 e nesses estandartes simbólicos, 

 na frente vinha escrito criação. 

 Por um desvio, 

 um descuido de minha consciência espiritual, 

 consegui enxergar os dois pólos do universo 

 e lá estavam sobre o mesmo semblante: 

 o ódio, o ciúmes e a traição. 

 No outro pólo eu encontrei 

 a dedicação, a determinação e a devoção. 

 `,opt:[{answer:"Pra mim",key:58,layer_key:1000},{answer:"Recusar",key:52,layer_key:1000},{answer:"Procuro",key:29,layer_key:1000}]},{q:`Gastar é uma palavra que sugere perder. 

 Dar é não receber, antônimo de troca. 

 Gastar deveria em essência verdadeira, 

 ser o prazer de ser usado.`,opt:[{answer:"Pra mim",key:56,layer_key:1000},{answer:"Recusar",key:27,layer_key:1000},{answer:"Procuro",key:57,layer_key:1000}]},{q:`A mensagem final assim conotada 

 é a tentativa de um recomeço 

 e ela só é final porque já existiu um dia um começo 

 que se deixou acabar 

 gerando a necessidade de começar de novo. 

 Concluo então que a mensagem final 

 nada mais é, que um novo princípio, 

 ou seja, a primeira mensagem. 

 Determinar uma ação 

 em prol do sentir do espírito, 

 ainda que o espírito, 

 não honre a essência de sua determinação carnal.`,opt:[{answer:"Pra mim",key:54,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:18,layer_key:1000}]},{q:`Os olhos iludem, os ouvidos confundem, 

 o paladar interroga, o tato questiona, 

 a palavra engana, a alma duvida. 

 Acabo de descrever o ser 

 que por não crer, merece morrer. 

 E entre a ousadia da salvação 

 nesse projeto inovador, 

 se um ser acreditar no coração 

 salvo o mundo estará 

 e fé significará poder.`,opt:[{answer:"Pra mim",key:52,layer_key:1000},{answer:"Recusar",key:53,layer_key:1000},{answer:"Procuro",key:14,layer_key:1000}]},{q:`Na flor que resulta do desabrochar da planta 

 existe a magia de que o enfeite simboliza o renascer da vida 

 e que do perfume que exala o cheiro da morte, 

 venho lhe avisar que minha sombra em breve perecerá 

 e que da semente que não vistes, 

 escondida no fruto que rejeitastes 

 é que de fato uma nova flor nascerá.`,opt:[{answer:"Pra mim",key:9,layer_key:1000},{answer:"Recusar",key:57,layer_key:1000},{answer:"Procuro",key:58,layer_key:1000}]},{q:`Como pode um espírito 

 escrever seu livro 

 no sossego de seu lago 

 com tanto lixo na água jogado. 

 Como pode o ser humano 

 querer ler o livro sossegado 

 morando num reino 

 cheio de renegados.`,opt:[{answer:"Pra mim",key:45,layer_key:1000},{answer:"Recusar",key:55,layer_key:1000},{answer:"Procuro",key:56,layer_key:1000}]},{q:`Porque o ser necessita ouvir para tentar crer 

 ou necessita sofrer para se iludir, 

 se desculpar de sua própria ignorância. 

 Quando o seu mundo terreno 

 terá habitantes que pelo sentir, 

 planejarão a eternidade?`,opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]},{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]},{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]},{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]},{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]},{q:`Meu barco estava em alto mar, 

 não se avistava terras em nenhum lugar. 

 A noite estrelada era uma alegria ao olhar 

 e nossos corações saudosos estavam a pulsar. 

 No primeiro clarão do amanhecer, 

 longínquo, havia um país a aparecer. 

 As dúvidas eram infinitas: 

 Deveríamos nessas terras descer? 

 O que iríamos encontrar, a vida ou a morte? 

 A sorte ou o puro esquecer? 

 E enquanto toda população questionava o saber, 

 o barco deslizou pelas águas e soçobrou ao fundo 

 levando quase todos a perecer. 

 Alguns a nado à praia conseguiram chegar, 

 a maioria nem viu o naufragar. 

 Maldita dúvida, cruel insegurança, dor indefinida, 

 que vaga na mente dos ansiosos missionários 

 lhes tirando a preciosa vida. 

 Tempos virão em que meu barco 

 novamente estará em alto mar 

 sobre a bandeira de um reino, 

 sabendo com certeza onde ancorar.`,opt:[{answer:"Aceitar",key:0,layer_key:61},{answer:"Para mim",key:0,layer_key:62},{answer:"Procuro",key:0,layer_key:63},{answer:"Sinuoso",key:0,layer_key:64},{answer:"Segredo",key:0,layer_key:65},{answer:"Sublime",key:0,layer_key:66},{answer:"Recusar",key:0,layer_key:67}]},{q:"A filosofia oriental se baseia na qualidade de uso da força e não na quantidade. Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção, de defesa do corpo, o expulsa sozinho?",opt:[{answer:"Aceitar",key:0,layer_key:71},{answer:"Para mim",key:0,layer_key:72},{answer:"Procuro",key:0,layer_key:73},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:75},{answer:"Sublime",key:0,layer_key:76},{answer:"Recusar",key:0,layer_key:666}]}],layer_s_2:[{q:`Cores, sabores, 

 dores, temores. 

 Tudo pode ser um prazer 

 se você de fato nada temer. 

 As cores de meus temores 

 são sabores em dores. 

 Os sabores de minhas dores 

 são temores em cores. 

 E nos sabores e temores 

 tenho dores e cores. 

 Loucura, delírio, 

 confusão verbal. 

 Em tudo isso meus ouvidos 

 não conseguem ver o mal. 

 Neste crescimento inevitável 

 De nossa loucura talvez louvável 

 Valorizo ainda as cores de minhas dores 

 Que iluminam a solução de meus temores 

 Criando na alma muitos sabores.`,opt:[{answer:"Pra mim",key:2,layer_key:3000},{answer:"Recusar",key:24,layer_key:3000},{answer:"Procuro",key:13,layer_key:3000}]},{q:`Cores, sabores, 

 dores, temores. 

 Tudo pode ser um prazer 

 se você de fato nada temer. 

 As cores de meus temores 

 são sabores em dores. 

 Os sabores de minhas dores 

 são temores em cores. 

 E nos sabores e temores 

 tenho dores e cores. 

 Loucura, delírio, 

 confusão verbal. 

 Em tudo isso meus ouvidos 

 não conseguem ver o mal. 

 Neste crescimento inevitável 

 De nossa loucura talvez louvável 

 Valorizo ainda as cores de minhas dores 

 Que iluminam a solução de meus temores 

 Criando na alma muitos sabores.`,opt:[{answer:"Pra mim",key:2,layer_key:3000},{answer:"Recusar",key:24,layer_key:3000},{answer:"Procuro",key:13,layer_key:3000}]},{q:`Descobri no mar três lindas estrelas 
 
 ao lado de um cavalo marinho de igual beleza, 
 
 quis namorá-las mas era obrigado 
 
 a subir a tona para respirar 
 
 pois meu reino não é o mar. 
 
 Pensei então em retirá-las e traze-las a terra; 
 
 adaptar um grande aquário salgado para perto estar. 
 
 Foi quando o cavalo marinho me disse, 
 
 que se roubasse para o meu mundo 
 
 tudo que achasse belo, alterando o natural, 
 
 deveria ter nascido Deus e não mortal.`,opt:[{answer:"Pra mim",key:16,layer_key:3000},{answer:"Recusar",key:2,layer_key:3000},{answer:"Procuro",key:23,layer_key:3000}]},{q:`Falso brilhante 

 é tudo aquilo que sai do raciocínio 

 em direção ao infinito, 

 ostentando o brilho 

 para chegar a lugar nenhum, 

 por não ter rumo certo. 

 Falso brilhante 

 ainda é o tolo que não se aceita, 

 o sábio que se omite, 

 o guerreiro que serve, 

 o aprendiz que comanda. 

 Em todos esses casos, 

 não estamos discutindo o brilho, 

 que sem dúvida todos tem, 

 mas chamamos de falso 

 o querer ir aonde não se pode chegar.`,opt:[{answer:"Pra mim",key:14,layer_key:3000},{answer:"Recusar",key:1,layer_key:3000},{answer:"Procuro",key:24,layer_key:3000}]},{q:`Seres perdidos na multidão 

 são comuns porque assim se consideram. 

 Quando reconhecerem humildemente, 

 a superioridade natural, 

 sairão da multidão sozinhos 

 e não terão que ser achados. 

 Sozinhos encontraram 

 aqueles que queriam achá-los.`,opt:[{answer:"Pra mim",key:23,layer_key:3000},{answer:"Recusar",key:8,layer_key:3000},{answer:"Procuro",key:13,layer_key:3000}]},{q:`Lá na serra 

 o ar rarefeito e o frio intenso, 

 naturalmente me purificam a vida 

 e me resguardam a saúde. 

 Lá na serra 

 perto das nuvens 

 eu não enxergo o céu, 

 mas vivo na neblina. 

 Lá na serra 

 eu me agasalho do frio 

 que cobre meu corpo, 

 mas não aqueço minha alma. 

Descendo a serra 

eu encontro o inferno da vida, 

mas com ele o desafio à minha mente 

e uma luz à minha missão.`,opt:[{answer:"Pra mim",key:23,layer_key:3000},{answer:"Recusar",key:8,layer_key:3000},{answer:"Procuro",key:12,layer_key:3000}]},{q:`Quando o ser inventou o idioma 

 tentando batizar o existente com um nome, 

 tentou dar a si os nomes do que era mais belo 

 e esqueceram que o objetivo de um nome 

 é retratar a sua finalidade. 

 Da luz nasce a visão 

 que gera o tentar entender o que existe. 

 Da luz nasce a segurança 

 de pisar onde se enxerga. 

 Da palavra luz, 

 deriva o nome de um grande amigo meu.`,opt:[{answer:"Pra mim",key:11,layer_key:3000},{answer:"Recusar",key:7,layer_key:3000},{answer:"Procuro",key:24,layer_key:3000}]},{q:`O sábio meche com as artes do pensamento 

 e busca sua inspiração na arte da Criação. 

  

 O técnico meche com a doutrina da formação sistemática 

 e busca sua inspiração nas asas da inovação. 

  

 O Mago é um sábio, 

 a Deusa a Criação, 

 o Guardião, a ação, 

 a fé, a inovação.`,opt:[{answer:"Pra mim",key:15,layer_key:3000},{answer:"Recusar",key:6,layer_key:3000},{answer:"Procuro",key:18,layer_key:3000}]},{q:`No alto da montanha onde todos desejam subir 

 mora a morte e o desespero. 

 No pé da montanha onde todos temem o desabar e o escapulir, 

 mora o demônio que vive ali dentro. 

 Lá longe na beira do mar repousa a tranqüilidade 

 onde o vento passa sem assobiar. 

 Lá mora a Deusa sob o sol das planícies 

 e todos pensam que lá irá se diluir. 

 Lá longe onde a metrópole se construiu 

 vive o transtorno que o guardião tem que construir 

 e na metrópole conturbada tem a seleção 

 para que o guardião aprenda a sugar. 

 Na relva correm as cobras 

 e a paz para os medrosos não chegarem.`,opt:[{answer:"Pra mim",key:24,layer_key:3000},{answer:"Recusar",key:7,layer_key:3000},{answer:"Procuro",key:10,layer_key:3000}]},{q:`A muito caminho pelo caminho de muitos 

 e não encontro nenhum ser que eu acredito ser. 

 Já ouvi milhões de histórias que afirmam ser a salvação, 

 mas não vi a salvação dessa história em nenhuma das versões. 

 O guardião me inspirou respeito, 

 mas acredito que ele deva ser refeito. 

 O mago é uma ficção, 

 que eu não consigo por na ação. 

 A Deusa sem dúvida é uma sedução, 

 doce aroma da emoção 

 que ainda mora em meu coração 

 e a ela dedico minha oração. 

 O resto é como os destroços que atravesso; 

 olho, indago e me despeço. 

 Sonhar com o líder é como lembrar o nascer de um Deus 

 e cair na blasfêmia de lhe dar o sexo masculino e feminino 

 quando tudo é uma energia que esse mundo pintal, 

 só se castrando entenderá. 

 Deus ou Deusa, que importa, 

 se a filosofia se chama Fortaleza.`,opt:[{answer:"Pra mim",key:23,layer_key:3000},{answer:"Recusar",key:8,layer_key:3000},{answer:"Procuro",key:9,layer_key:3000}]},{q:`Meu pé coça e não é bicho, 

 meu pé lateja e não é infecção. 

 Piso firme e não sinto o chão 

 e caminho numa evolução. 

 Na pedra grande emoção, 

 na areia a indecisão, 

 mas meus dedos em procissão 

 indicam o caminho na escuridão. 

 Tento cavar e não consigo estar. 

 Mesmo a procurar não é possível achar 

 porque lá no encontrar 

 não se chega com o escavar. 

 Sigo o sentir e transponho o querer, 

 imagino ser e me vejo a correr, 

 só pela deusa contarei o porvir 

 por dedicação de um sentir. 

 Na água que corre segue o destino, 

 de onde ela vem me sinto cretino. 

 Do nascer ao morrer existe o segredo 

 do santuário a construir em um porvir. 

 Da rocha cristalina, da capela inatingível, 

 a um dedo, a um passo, a deusa está,  sem ter que voar. 

 Pobres guardiões que do suor se fazem ladrões 

 esquecendo que a força lhes rouba dos corações 

 a deusa que lhe dá emoções. 

 Deixe a pedra, esconda a luz, 

 afunde a terra que te seduz, 

 solte a água contra a luz 

 e o cristal lhe conduz.`,opt:[{answer:"Pra mim",key:17,layer_key:3000},{answer:"Recusar",key:6,layer_key:3000},{answer:"Procuro",key:16,layer_key:3000}]},{q:`Sou teus véus 

 que tão perto de tuas faces 

 chegam nublando essa realidade caótica. 

 Sou teus véus 

 que em névoas glorifico o belo 

 e lhe escondo o não aconselhável. 

 Sou teus véus 

 que lhe encosta perto desejando 

 muito mais imperativamente consciente 

 de que não é o momento. 

 Sou o que você plasmar que eu seja, 

 porque na adaptação molecular, cabalística, 

 sempre serei seu desejo oculto 

 num plasmar de realização figurativo, 

 onde o tiro sempre acerte o reflexo 

 sem imaginar de onde ele vem.`,opt:[{answer:"Pra mim",key:2,layer_key:3000},{answer:"Recusar",key:6,layer_key:3000},{answer:"Procuro",key:1,layer_key:3000}]},{q:`Nos apelos mais absurdos 

 que o povo aflito clama no escuro, 

 não consigo entender 

 porque em tempos passados, 

 no meio de tanta fartura, 

 não acreditaram que um dia, 

 poderia não mais existir. 

 Agora quando penso em como ajudá-los 

 sem ferir as leis estabelecidas, 

 o conflito que vem a tona 

 não é tão somente o principal, 

 mas principalmente, conflita-se a vontade. 

 Duvidoso falar de conflito não conflitante 

 e de vontade simplesmente que soluciona 

 quando não posso escrever 

 se a vontade é deles, minha ou dos aflitos.`,opt:[{answer:"Pra mim",key:23,layer_key:3000},{answer:"Recusar",key:15,layer_key:3000},{answer:"Procuro",key:7,layer_key:3000}]},{q:`Para muitos, aquele distante castelo, 

 no alto da montanha, era tenebroso. 

 Esse castelo, inacessível por terra, 

 intransponível pelo mar, 

 era mais que uma paisagem, 

 ele era a própria imagem da sobrevivência 

 da magia do sobrenatural. 

 Suas torres frondosas erguiam-se aos céus, 

 soberanas, impiedosas. 

 Três torres reluzentes, majestosas, 

 sustentadas por sete colunas divinas. 

 Eu diria é um templo, 

 de que mundo ou época não sei, 

 mas com certeza é divino.`,opt:[{answer:"Pra mim",key:3,layer_key:3000},{answer:"Recusar",key:14,layer_key:3000},{answer:"Procuro",key:20,layer_key:3000}]},{q:`Quando a magia ultrapassa a carne, 

 transformando a encarnação na plenitude de uma deusa, 

 verdadeiramente eu sinto que todo o trabalho, 

 de bilhões de espíritos, em uma só equipe não foi em vão. 

 Parabéns aos deuses e deusas 

 que vivenciam na estratosfera carmática, 

  a vida carnal, conciliada ao dom espiritual, 

 de fazer estampar a bandeira de liberdade do sentir. 

 Quisera estar na carne, 

 mas é muito bom fora da carne 

 presenciar tão honrosa vitória !`,opt:[{answer:"Pra mim",key:4,layer_key:3000},{answer:"Recusar",key:11,layer_key:3000},{answer:"Procuro",key:5,layer_key:3000}]},{q:`Como posso dedicar algo ao verdadeiro dono ? 

 Como poderia expressar uma dedicatória 

 a alguém que só a mim se dedica? 

 Na projeção filosófica de narrar o provável futuro, 

 nada mais sou que mero cumpridor da lei. 

 Me sinto feliz em poder dizer, 

 que ao escrever, meu maior prazer 

 foi poder aconchegar-me na sua voz 

 e sentir-te na pena que escrevia. 

 O infinito gera a criação de um Deus 

 que somado a todas as personas 

 vivência um grande teatro 

 da escola da perfeição.`,opt:[{answer:"Pra mim",key:5,layer_key:3000},{answer:"Recusar",key:16,layer_key:3000},{answer:"Procuro",key:21,layer_key:3000}]},{q:`Se andorinha que pousa em meu telhado 

 não fosse inocente, 

 meu pombal não teria sobrevivido tanto tempo. 

 Que pena que a humanidade 

 pelas penas brancas, 

 lhe conserva a vida em nome da paz, 

 enquanto meu vôo de liberdade 

 jura lhe provar, 

 que vencer as trevas eu sou capaz.`,opt:[{answer:"Pra mim",key:22,layer_key:3000},{answer:"Recusar",key:8,layer_key:3000},{answer:"Procuro",key:10,layer_key:3000}]},{q:`Quando você sabe o caminho a seguir, 

 é muito bom dar as mãos para quem pisa no mesmo chão. 

 Isso é realização.`,opt:[{answer:"Pra mim",key:4,layer_key:3000},{answer:"Recusar",key:14,layer_key:3000},{answer:"Procuro",key:22,layer_key:3000}]},{q:`Ler fábulas é muito interessante 

 e desperta a alma para sonhos 

 que já nascem no ser. 

 Lembrar Golias, 

 a cigarra, 

 a gata borralheira, 

 o gato de botas, 

 branca de neve 

 e muitos outros 

 é ter a certeza de que a magia 

 está nos corações daqueles 

 que ousam viver 

 o sonho que acreditam.`,opt:[{answer:"Pra mim",key:3,layer_key:3000},{answer:"Recusar",key:15,layer_key:3000},{answer:"Procuro",key:21,layer_key:3000}]},{q:`Quando ele tentou convocar 

 obreiros para a arca levantar, 

 ouviu risos e blasfêmias, que nem ouso contar. 

 E, determinado a cumprir a profecia, 

 se dedicou aos demais animais que existiam. 

 As águas dos céus se desencadearam 

 e os risos e blasfêmias se calaram. 

 Só uma nau cintilava sobre as águas entre os raios, 

 sem rumo, sem destino; 

 com medo, mas movida pela fé. 

 Se um dia lhe contarem essa história 

 ou em algum lugar você a ler, 

 não acredite, porque já não existem mais homens na terra 

 com tamanha dedicação ao Criador, 

 conseqüentemente, fica impossível aos covardes de hoje 

 imaginar tal feito heróico.`,opt:[{answer:"Pra mim",key:20,layer_key:3000},{answer:"Recusar",key:7,layer_key:3000},{answer:"Procuro",key:13,layer_key:3000}]},{q:`A enxada que caleja minhas mãos, 

 não trabalha somente na plantação. 

 Lavro a terra, semeio a alma, 

 oro pelos tesouros e amaldiçôo as pragas. 

 A enxada que caleja minhas mãos, 

 é perante os homens 

 motivo de indignação. 

 A enxada que caleja minhas mãos, 

 perante Deus, 

 me herdam os calos da evolução.`,opt:[{answer:"Pra mim",key:19,layer_key:3000},{answer:"Recusar",key:6,layer_key:3000},{answer:"Procuro",key:9,layer_key:3000}]},{q:`Porque o ser necessita ouvir para tentar crer 

 ou necessita sofrer para se iludir, 

 se desculpar de sua própria ignorância. 

 Quando o seu mundo terreno 

 terá habitantes que pelo sentir, 

 planejarão a eternidade?`,opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]},{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]},{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]},{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]},{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]}],layer_s_3:[{q:`Quando uma bruxa quer, naturalmente ela tem. 

 Quando ela naturalmente não tem, será que ela queria?`,opt:[{answer:"Pra mim",key:2,layer_key:4000},{answer:"Recusar",key:3,layer_key:4000},{answer:"Procuro",key:5,layer_key:4000}]},{q:`Quando uma bruxa quer, naturalmente ela tem. 

 Quando ela naturalmente não tem, será que ela queria?`,opt:[{answer:"Pra mim",key:2,layer_key:4000},{answer:"Recusar",key:3,layer_key:4000},{answer:"Procuro",key:5,layer_key:4000}]},{q:`Será que ser criança 

 não é somente 

 a ousadia de viver 

 a verdade que se acredita ?`,opt:[{answer:"Pra mim",key:1,layer_key:4000},{answer:"Recusar",key:11,layer_key:4000},{answer:"Procuro",key:16,layer_key:4000}]},{q:`Certo dia eu escrevi de gole em gole, 

 e me lembro também 

 o quanto isso me fazia sentir bem. 

 E de gole em gole me aprofundei em sua carne, 

 desfraldando seu espírito 

 e descobri que lá sempre foi minha morada. 

 Simbiose é morarmos juntos no mesmo espaço e tempo, 

 mas também, dividirmos juntos as dores e as alegrias. 

 A ti caberá a responsabilidade de ser feliz, 

 a nós de incentivá-lo a sê-lo.`,opt:[{answer:"Pra mim",key:15,layer_key:4000},{answer:"Recusar",key:3,layer_key:4000},{answer:"Procuro",key:7,layer_key:4000}]},{q:`A inspiração poética 

 nasce da solidão profética 

 de um escritor 

 que retrata em verso 

 o seu amor não identificado, 

 mas querido. 

 A energia real do sentimento 

 nunca foi cantada 

 nem em verso nem em prosa, 

 porque no mundo carnal 

 faltaram lágrimas de Deusa 

 que permitissem que os poetas 

 se embebedassem na dor do prazer.`,opt:[{answer:"Pra mim",key:2,layer_key:4000},{answer:"Recusar",key:20,layer_key:4000},{answer:"Procuro",key:8,layer_key:4000}]},{q:`Mesmo estando na continuidade 

 de um trabalho de comunicação intermediária, 

 entre espírito e carne, 

 a presença da deusa faltante 

 me faz querer dividir a alma, 

 onde parte cumprisse minhas obrigações 

 e a outra parte, a maior delas, 

 estivesse ao seu lado 

 acalentando seu coração.`,opt:[{answer:"Pra mim",key:2,layer_key:4000},{answer:"Recusar",key:5,layer_key:4000},{answer:"Procuro",key:14,layer_key:4000}]},{q:"Porque o ser necessita ouvir para tentar crer ou necessita sofrer para se iludir, se desculpar de sua própria ignorância. Quando o seu mundo terreno terá habitantes que pelo sentir, planejarão a eternidade?",opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]},{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]},{q:"A filosofia oriental se baseia na qualidade de uso da força e não na quantidade. Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção, de defesa do corpo, o expulsa sozinho?",opt:[{answer:"Aceitar",key:0,layer_key:71},{answer:"Para mim",key:0,layer_key:72},{answer:"Procuro",key:0,layer_key:73},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:75},{answer:"Sublime",key:0,layer_key:76},{answer:"Recusar",key:0,layer_key:666}]},{q:`Lampiões no céu, fogueiras, tochas; 

 Quem estaria a iluminar aqueles pontos 

 que ao sumir do sol, logo apareciam a clarear? 

 Que criador do céu e do mar estaria no céu a questionar ? 

 E por mais que eu olho não entendo 

 as formações dessas luzes de ungüento 

 e minha mitologia à explicar, 

 tentam novos deuses criar. 

 Mas eu lhe chamo, Oh Criador 

 e lhe digo sem nenhum temor, 

 que por mais que as estrelas clareiem o mar, 

 eu ainda a elas irei chegar.`,opt:[{answer:"Pra mim",key:10,layer_key:4000},{answer:"Recusar",key:11,layer_key:4000},{answer:"Procuro",key:13,layer_key:4000}]},{q:`Construí minhas torres com o que de melhor havia. 

 Usei ouro, prata e bronze e tudo que existia. 

 Não houve ser existente que não trouxesse iguarias; 

 todos louvavam o reino, todos lutavam por uma filosofia; 

 no entanto, sentado em meu trono, sozinho eu perecia. 

 Foi quando descobri que o metal para mim nada valia, 

 porque vivenciar a filosofia era o que eu mais queria. 

 Derrubei minhas muralhas, anulei a profecia, 

 construí um grande lago, onde a vida perecia.`,opt:[{answer:"Pra mim",key:9,layer_key:4000},{answer:"Recusar",key:12,layer_key:4000},{answer:"Procuro",key:10,layer_key:4000}]},{q:`Quem teme, 

 perdeu antes de erguer a espada, 

 então se deixe matar, é mais honroso. 

 Quem se contenta só se anula. 

 Quanto mais longe do progresso, 

 mais barato e melhor a vida. 

 Quanto mais perto dos falsos líderes, 

 maior é o abismo. 

 Entrar no rol dos invejáveis 

 é passar sem deixar rastro, 

 é ir sem ninguém ver você voltar, 

 é estar sem que ninguém saiba 

 de onde você veio e para onde você vai.`,opt:[{answer:"Pra mim",key:8,layer_key:4000},{answer:"Recusar",key:11,layer_key:4000},{answer:"Procuro",key:9,layer_key:4000}]},{q:`Meu trono esta vazio e o povo não sabe. 

 O povo quer uma festa e a rainha não dançará. 

 Como posso solucionar o problema 

 se a alegria do povo é ver a alegria da rainha? 

 Pego o trono e faço uma procissão pelo reino 

 e quando me perguntam onde está a rainha que não se vê no trono, 

 eu respondo que estamos levando o trono até onde ela esta. 

 `,opt:[{answer:"Pra mim",key:7,layer_key:4000},{answer:"Recusar",key:12,layer_key:4000},{answer:"Procuro",key:13,layer_key:4000}]},{q:`O caçador só descobriu que tinha uma profissão 

 quando um fraco pagou pela caça.`,opt:[{answer:"Pra mim",key:11,layer_key:4000},{answer:"Recusar",key:6,layer_key:4000},{answer:"Procuro",key:13,layer_key:4000}]},{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]},{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]},{q:`Um mundo melhor só pode ser construído quando sua mão, ao empunhar uma espada, não decepe cabeças. não proteja os amigos. nem mate o inimigo. 
 
 Um mundo melhor só pode ser construído quando sua mão, aniquilar os fracos, destruir a mentira e abrir caminho para a verdade.`,opt:[{answer:"Aceitar",key:0,layer_key:1},{answer:"Para mim",key:0,layer_key:2},{answer:"Procuro",key:0,layer_key:3},{answer:"Sinuoso",key:0,layer_key:4},{answer:"Segredo",key:0,layer_key:5},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:7}]},{q:`Brincar na terra, 

 é o mesmo amontoar pedras 

 e delas fazer minha moradia. 

 Viver na terra, 

 é o mesmo que semear as plantas 

 e delas fazer meu alimento. 

 Sonhar na terra, 

 é me igualar aos seres 

 e querer reinar entre eles. 

 Vivenciar o resgate na terra 

 é usar a terra como instrumento, 

 a planta como alimento 

 e os seres como questionamento.`,opt:[{answer:"Pra mim",key:2,layer_key:4000},{answer:"Recusar",key:11,layer_key:4000},{answer:"Procuro",key:16,layer_key:4000}]},{q:`Uma vírgula muda a leitura. 

 Um ponto encerra um pensamento. 

 Mas uma interrogação sempre fará o ser avançar, 

 principalmente quando se diz: 

 'Isto é verdadeiramente o que você sente?'`,opt:[{answer:"Pra mim",key:18,layer_key:4000},{answer:"Recusar",key:12,layer_key:4000},{answer:"Procuro",key:3,layer_key:4000}]},{q:`Quando o ser decide caminhar pelo sentir, 

 os caminhos se abrem, tudo fluí, nada falta.`,opt:[{answer:"Pra mim",key:19,layer_key:4000},{answer:"Recusar",key:21,layer_key:4000},{answer:"Procuro",key:15,layer_key:4000}]},{q:`Mesmo com fome, 

 tinha medo de provar os frutos, 

 aparentemente tão saborosos desta árvore desconhecida. 

 E por mais que a sede me inflamasse a alma. 

 ao ponto de sentir o suco da fruta escorrer ao meu apalpar, 

 temia morrer envenenado. 

 Como distinguir se esse fruto poderia saciar minha sede 

 ou alimentar minha carne? 

 Como distinguir se esse fruto não me levaria ao sono eterno? 

 E no ímpeto maior onde morrer pela fome já nada mais significava, 

 resolvi correr o risco e saboreei do fruto maldito. 

 Era um néctar dos deuses escorrendo em meus lábios, 

 era o aluá jamais provado por um mortal 

 e eu desfaleci feliz.`,opt:[{answer:"Pra mim",key:18,layer_key:4000},{answer:"Recusar",key:8,layer_key:4000},{answer:"Procuro",key:4,layer_key:4000}]},{q:`Se na vida carnal de um mago 

 ele soubesse que seria cortado em tantas facetas, 

 ele imploraria a sua deusa, nascer mutilado.`,opt:[{answer:"Pra mim",key:18,layer_key:4000},{answer:"Recusar",key:20,layer_key:4000},{answer:"Procuro",key:14,layer_key:4000}]},{q:`O que inspirou esse desejo? 

 Não tenho motivo para me inspirar 

 e minha inspiração exige um motivo. 

 Se o motivo é essência da encarnação e da missão, 

 o único motivo que realmente eu preciso 

 é a ilusão da inspiração que eu possa dar aos outros.`,opt:[{answer:"Pra mim",key:17,layer_key:4000},{answer:"Recusar",key:4,layer_key:4000},{answer:"Procuro",key:11,layer_key:4000}]},{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]},{q:`Meu barco estava em alto mar, 

 não se avistava terras em nenhum lugar. 

 A noite estrelada era uma alegria ao olhar 

 e nossos corações saudosos estavam a pulsar. 

 No primeiro clarão do amanhecer, 

 longínquo, havia um país a aparecer. 

 As dúvidas eram infinitas: 

 Deveríamos nessas terras descer? 

 O que iríamos encontrar, a vida ou a morte? 

 A sorte ou o puro esquecer? 

 E enquanto toda população questionava o saber, 

 o barco deslizou pelas águas e soçobrou ao fundo 

 levando quase todos a perecer. 

 Alguns a nado à praia conseguiram chegar, 

 a maioria nem viu o naufragar. 

 Maldita dúvida, cruel insegurança, dor indefinida, 

 que vaga na mente dos ansiosos missionários 

 lhes tirando a preciosa vida. 

 Tempos virão em que meu barco 

 novamente estará em alto mar 

 sobre a bandeira de um reino, 

 sabendo com certeza onde ancorar.`,opt:[{answer:"Aceitar",key:0,layer_key:61},{answer:"Para mim",key:0,layer_key:62},{answer:"Procuro",key:0,layer_key:63},{answer:"Sinuoso",key:0,layer_key:64},{answer:"Segredo",key:0,layer_key:65},{answer:"Sublime",key:0,layer_key:66},{answer:"Recusar",key:0,layer_key:67}]}],layer_s_4:[{q:`A carne demonstra sinais do tempo. 

 As rugas simbolizam envelhecimento. 

 Há muito não nos falamos mas ainda nos sentimos. 

 Peças perdidas percorrem o mundo das dúvidas 

 sem imaginar que fazem falta real. 

 Dia virá em que todos se unirão, 

 por consciência, devoção ou ilusão. 

 Que importa de fato é o nascer de um mundo novo 

 onde o ser possa expressar a alegria de viver. 

 Nesse dia estaremos juntos com certeza, 

 aqui nessa cúpula dos deuses do universo 

 que não possuem mais a necessidade da carne para expressão 

 ou da matéria como condução. 

 Acredite senhora, Deusa da Criação 

 que sua missão é tão inigualável quanto o bater de um coração, 

 e uma missão onde reina a devoção, 

 é de fato muito difícil fazer nascer uma nova Nação.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:9,layer_key:5000},{answer:"Procuro",key:4,layer_key:5000}]},{q:`A carne demonstra sinais do tempo. 

 As rugas simbolizam envelhecimento. 

 Há muito não nos falamos mas ainda nos sentimos. 

 Peças perdidas percorrem o mundo das dúvidas 

 sem imaginar que fazem falta real. 

 Dia virá em que todos se unirão, 

 por consciência, devoção ou ilusão. 

 Que importa de fato é o nascer de um mundo novo 

 onde o ser possa expressar a alegria de viver. 

 Nesse dia estaremos juntos com certeza, 

 aqui nessa cúpula dos deuses do universo 

 que não possuem mais a necessidade da carne para expressão 

 ou da matéria como condução. 

 Acredite senhora, Deusa da Criação 

 que sua missão é tão inigualável quanto o bater de um coração, 

 e uma missão onde reina a devoção, 

 é de fato muito difícil fazer nascer uma nova Nação.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:9,layer_key:5000},{answer:"Procuro",key:4,layer_key:5000}]},{q:`No nascer do sol, 

 sinto o ranger dos meus ossos 

 se amoldando as carícias do calor que me aquece, 

 que me fulmina os olhos, que me enobrece, 

 me fazendo pequeno, diante da criação, 

 mas importante, ao ser honrado com sua presença. 

 Se a deusa é a criação, 

 morrerei na esperança de ser seu sol particular.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:7,layer_key:5000},{answer:"Procuro",key:3,layer_key:5000}]},{q:"A filosofia oriental se baseia na qualidade de uso da força e não na quantidade. Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção, de defesa do corpo, o expulsa sozinho?",opt:[{answer:"Aceitar",key:0,layer_key:71},{answer:"Para mim",key:0,layer_key:72},{answer:"Procuro",key:0,layer_key:73},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:75},{answer:"Sublime",key:0,layer_key:76},{answer:"Recusar",key:0,layer_key:666}]},{q:"Porque o ser necessita ouvir para tentar crer ou necessita sofrer para se iludir, se desculpar de sua própria ignorância. Quando o seu mundo terreno terá habitantes que pelo sentir, planejarão a eternidade?",opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]},{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]},{q:`Das páginas em branco que eu deixarei, 

 não tenho nenhum temor. 

 Os delírios, eu transformarei em sonhos do desamor, 

 mas se a providência divina deixar, 

 mexerei em toda estrutura 

 e farei da deusa meu único amor.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:2,layer_key:5000},{answer:"Procuro",key:5,layer_key:5000}]},{q:`Comecei a juntar pedras e selecioná-las 

 na esperança de solidificar as bases de minha morada. 

 Tempos ardilosos, em que trazer um quadrilátero, 

 do alto do morro, me custava o dia e muito suor. 

 No final de alguns séculos, 

 ainda contando com a ajuda de muitos colaboradores, 

 meu primeiro patamar em rocha pura e sólida estava erigido. 

 Ele valia vidas e ali se contava estórias! 

 E não foi sem tempo, que me apercebi, 

 que já estava sem tempo. 

 No meu desencarne minha construção virou meu cárcere, 

 entre matos e ervas daninhas. 

 Só tardiamente descobri 

 que o maior castelo jamais concebido, 

 estava erguido em meu coração 

 e que nas sete torres ao céu erguidas, 

 habitavam sete deusas tão esclarecidas 

 que o próprio sol se envergonhava de existir.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:8,layer_key:5000},{answer:"Procuro",key:6,layer_key:5000}]},{q:`De novo me negam cheirar as flores. 

 Oh jardim maldito que me negas 

 o deleitar de aromas tão benditos. 

 Derrubem os muros que eu quero entrar. 

 Oh donzelas, não deixem de me esperar, 

 pois frondoso como um carvalho, 

 atravessarei esses portais 

 e lhes roubarei a galope em meu cavalo.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:9,layer_key:5000},{answer:"Procuro",key:5,layer_key:5000}]},{q:`Lindas luzes a reluzir na escuridão, 

 atingem minha alma, criam fascinação. 

 Olhos de esmeralda à noite, água viva de dia, 

 um sonho, a perfeição, a metade que eu queria, 

 o arco-íris distante que pinta meu coração.`,opt:[{answer:"Pra mim",key:4,layer_key:5000},{answer:"Recusar",key:7,layer_key:5000},{answer:"Procuro",key:1,layer_key:5000}]},{q:`Jamais usaria o verbo 

 para histórias de mentira lhe contar, 

 nem tão pouco a ele apelaria 

 para as verdades tão cruéis lhe falar. 

 Somente manusearia o som 

 produzindo doces cantigas para lhe alegrar, 

 porque meu lema de vida, acima de tudo. 

 ainda é lhe louvar.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:2,layer_key:5000},{answer:"Procuro",key:3,layer_key:5000}]},{q:`Um mundo melhor só pode ser construído quando sua mão, ao empunhar uma espada, não decepe cabeças. não proteja os amigos. nem mate o inimigo. 
 
 Um mundo melhor só pode ser construído quando sua mão, aniquilar os fracos, destruir a mentira e abrir caminho para a verdade.`,opt:[{answer:"Aceitar",key:0,layer_key:1},{answer:"Para mim",key:0,layer_key:2},{answer:"Procuro",key:0,layer_key:3},{answer:"Sinuoso",key:0,layer_key:4},{answer:"Segredo",key:0,layer_key:5},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:7}]},{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]},{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]},{q:`Sonhar com o líder 

 é como lembrar o nascer de um Deus 

 e decair na blasfêmia 

 de lhe dar o sexo masculino e feminino 

 quando tudo é uma energia 

 que esse mundo pintal 

 só se castrando entenderá. 

 Deus ou Deusa, que importa, 

 se a filosofia se chama Fortaleza.`,opt:[{answer:"Pra mim",key:7,layer_key:5000},{answer:"Recusar",key:3,layer_key:5000},{answer:"Procuro",key:1,layer_key:5000}]},{q:`Mesmo na agressão que se faz necessária 

 quando um projeto tenta beneficiar a evolução de espíritos, 

 me sinto feliz por ter tido na relutância, prazer em servir. 

 `,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:2,layer_key:5000},{answer:"Procuro",key:5,layer_key:5000}]},{q:`Me aproximei e só enxergava belos joelhos. 

 A energia era tanta, 

 que não tinha mais assunto para inventar, 

 só para poder ficar. 

 Tenho que partir e não é por falta de energia. 

 É por não ter mais assunto. 

 Paro para pensar e não consigo compreender 

 como é que o ser encarnado não consegue compreender 

 que antes de pensar em vãs filosofias, 

 deveria se submeter ao prazer dessa teoria sublime, 

 inigualável do ser mulher.`,opt:[{answer:"Pra mim",key:9,layer_key:5000},{answer:"Recusar",key:4,layer_key:5000},{answer:"Procuro",key:1,layer_key:5000}]},{q:`Se sou seu Mago usando um fantoche, 

 não tema o boneco de pano tão frágil 

 porque segurando os fios estão mãos sólidas.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:2,layer_key:5000},{answer:"Procuro",key:6,layer_key:5000}]},{q:`Se me fiz fonte para saciar a sede, 

 fui vendido em frascos saciando a ganância. 

 Se me fiz lágrima para expressar o sentir, 

 fui vendido em lástima para aumentar a dor. 

 Se me fiz chuva para regular o calor, 

 me fizeram enchente causando o pavor. 

 E quando resolvi finalmente não deixar de sorrir, 

 me questionaram se eu estava a mentir.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:3,layer_key:5000},{answer:"Procuro",key:5,layer_key:5000}]},{q:`Se me fiz fonte para saciar a sede, 

 fui vendido em frascos saciando a ganância. 

 Se me fiz lágrima para expressar o sentir, 

 fui vendido em lástima para aumentar a dor. 

 Se me fiz chuva para regular o calor, 

 me fizeram enchente causando o pavor. 

 E quando resolvi finalmente não deixar de sorrir, 

 me questionaram se eu estava a mentir.`,opt:[{answer:"Pra mim",key:1,layer_key:5000},{answer:"Recusar",key:8,layer_key:5000},{answer:"Procuro",key:6,layer_key:5000}]},{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]},{q:`Meu barco estava em alto mar, 

 não se avistava terras em nenhum lugar. 

 A noite estrelada era uma alegria ao olhar 

 e nossos corações saudosos estavam a pulsar. 

 No primeiro clarão do amanhecer, 

 longínquo, havia um país a aparecer. 

 As dúvidas eram infinitas: 

 Deveríamos nessas terras descer? 

 O que iríamos encontrar, a vida ou a morte? 

 A sorte ou o puro esquecer? 

 E enquanto toda população questionava o saber, 

 o barco deslizou pelas águas e soçobrou ao fundo 

 levando quase todos a perecer. 

 Alguns a nado à praia conseguiram chegar, 

 a maioria nem viu o naufragar. 

 Maldita dúvida, cruel insegurança, dor indefinida, 

 que vaga na mente dos ansiosos missionários 

 lhes tirando a preciosa vida. 

 Tempos virão em que meu barco 

 novamente estará em alto mar 

 sobre a bandeira de um reino, 

 sabendo com certeza onde ancorar.`,opt:[{answer:"Aceitar",key:0,layer_key:61},{answer:"Para mim",key:0,layer_key:62},{answer:"Procuro",key:0,layer_key:63},{answer:"Sinuoso",key:0,layer_key:64},{answer:"Segredo",key:0,layer_key:65},{answer:"Sublime",key:0,layer_key:66},{answer:"Recusar",key:0,layer_key:67}]}],layer_s_5:[{q:`No raio que nasce, 

 vislumbro o delinear da paisagem 

 e me encanto com a criação 

 ao enxergar-me parte do quadro. 

 Há poucos instantes tudo era escuro, 

 eu não me via, nada via, 

 não me sentia e me impedia de sentir; 

 há poucos instantes eu não existia.`,opt:[{answer:"BEM VINDO À LUZ QUE FAZ NASCER !",key:0,layer_key:0}]},{q:`No raio que nasce, 

 vislumbro o delinear da paisagem 

 e me encanto com a criação 

 ao enxergar-me parte do quadro. 

 Há poucos instantes tudo era escuro, 

 eu não me via, nada via, 

 não me sentia e me impedia de sentir; 

 há poucos instantes eu não existia.`,opt:[{answer:"BEM VINDO À LUZ QUE FAZ NASCER !",key:10,layer_key:5000}]},{q:"Querer brilhar muitas vezes é o destino de um ser. Só é feio quando se quer copiar o brilho. O espelho reflete, o sol emite. Brilhe, porque o ser que se faz sol, nunca será espelho.",opt:[{answer:"Aceitar",key:0,layer_key:21},{answer:"Para mim",key:0,layer_key:22},{answer:"Procuro",key:0,layer_key:23},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:25},{answer:"Sublime",key:0,layer_key:26},{answer:"Recusar",key:0,layer_key:666}]},{q:"Só então compreendi que todo ser se locomove por um estímulo que o leve a satisfazer, total ou parcialmente, mesmo que temporariamente, seu ego de importância. Concluí que no ser macho, a presença de uma fêmea é o maior estímulo de locomoção para qualquer direção, boa ou má. Agora entendo porque o destino do mundo sempre esteve na imagem sensual da fêmea.",opt:[{answer:"Aceitar",key:0,layer_key:31},{answer:"Para mim",key:0,layer_key:32},{answer:"Procuro",key:0,layer_key:33},{answer:"Sinuoso",key:0,layer_key:34},{answer:"Segredo",key:0,layer_key:35},{answer:"Sublime",key:0,layer_key:36},{answer:"Recusar",key:0,layer_key:666}]},{q:"Hoje é o dia da trégua. Hoje é o dia do jejum. Hoje é o dia que todo ser deve dar seu alimento àquele que está morrendo de fome. Hoje é o dia de minha condenação, porque neguei de lutar pela sobrevivência e pela alimentação do espírito.",opt:[{answer:"Aceitar",key:0,layer_key:41},{answer:"Para mim",key:0,layer_key:42},{answer:"Procuro",key:0,layer_key:43},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:45},{answer:"Sublime",key:0,layer_key:46},{answer:"Recusar",key:0,layer_key:666}]},{q:"A terra foi arada e as sementes plantadas. Ali o agricultor depositou seus últimos recursos, seu suor, sua fé e não havia chuva já há algum tempo, levando todo um planeta a desesperança de uma falência de alma. Como em uma circunstância igual, pregar que a energia da esperança seria a salvação? Estava escrito que a plantação havia de dar frutos. E foi no dia em que o agricultor desesperançado, à beira do suicídio, se embebedou, é que eu pude lhe contar que as sementes em baixo da terra estavam germinando porque mesmo sem chuvas no céu, existem infinitos rios sob seus pés.",opt:[{answer:"Aceitar",key:0,layer_key:51},{answer:"Para mim",key:0,layer_key:52},{answer:"Procuro",key:0,layer_key:53},{answer:"Sinuoso",key:0,layer_key:54},{answer:"Segredo",key:0,layer_key:55},{answer:"Sublime",key:0,layer_key:56},{answer:"Recusar",key:0,layer_key:666}]},{q:`Meu barco estava em alto mar, 

 não se avistava terras em nenhum lugar. 

 A noite estrelada era uma alegria ao olhar 

 e nossos corações saudosos estavam a pulsar. 

 No primeiro clarão do amanhecer, 

 longínquo, havia um país a aparecer. 

 As dúvidas eram infinitas: 

 Deveríamos nessas terras descer? 

 O que iríamos encontrar, a vida ou a morte? 

 A sorte ou o puro esquecer? 

 E enquanto toda população questionava o saber, 

 o barco deslizou pelas águas e soçobrou ao fundo 

 levando quase todos a perecer. 

 Alguns a nado à praia conseguiram chegar, 

 a maioria nem viu o naufragar. 

 Maldita dúvida, cruel insegurança, dor indefinida, 

 que vaga na mente dos ansiosos missionários 

 lhes tirando a preciosa vida. 

 Tempos virão em que meu barco 

 novamente estará em alto mar 

 sobre a bandeira de um reino, 

 sabendo com certeza onde ancorar.`,opt:[{answer:"Aceitar",key:0,layer_key:61},{answer:"Para mim",key:0,layer_key:62},{answer:"Procuro",key:0,layer_key:63},{answer:"Sinuoso",key:0,layer_key:64},{answer:"Segredo",key:0,layer_key:65},{answer:"Sublime",key:0,layer_key:66},{answer:"Recusar",key:0,layer_key:67}]},{q:"A filosofia oriental se baseia na qualidade de uso da força e não na quantidade. Porque devo eu usar um milhão de brutalidades para retirar um espinho, quando a simples infecção, de defesa do corpo, o expulsa sozinho?",opt:[{answer:"Aceitar",key:0,layer_key:71},{answer:"Para mim",key:0,layer_key:72},{answer:"Procuro",key:0,layer_key:73},{answer:"Sinuoso",key:0,layer_key:666},{answer:"Segredo",key:0,layer_key:75},{answer:"Sublime",key:0,layer_key:76},{answer:"Recusar",key:0,layer_key:666}]},{q:`Um mundo melhor só pode ser construído quando sua mão, ao empunhar uma espada, não decepe cabeças. não proteja os amigos. nem mate o inimigo. 
 
 Um mundo melhor só pode ser construído quando sua mão, aniquilar os fracos, destruir a mentira e abrir caminho para a verdade.`,opt:[{answer:"Aceitar",key:0,layer_key:1},{answer:"Para mim",key:0,layer_key:2},{answer:"Procuro",key:0,layer_key:3},{answer:"Sinuoso",key:0,layer_key:4},{answer:"Segredo",key:0,layer_key:5},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:7}]},{q:"Porque o ser necessita ouvir para tentar crer ou necessita sofrer para se iludir, se desculpar de sua própria ignorância. Quando o seu mundo terreno terá habitantes que pelo sentir, planejarão a eternidade?",opt:[{answer:"Aceitar",key:0,layer_key:11},{answer:"Para mim",key:0,layer_key:12},{answer:"Procuro",key:0,layer_key:13},{answer:"Sinuoso",key:0,layer_key:14},{answer:"Segredo",key:0,layer_key:666},{answer:"Sublime",key:0,layer_key:16},{answer:"Recusar",key:0,layer_key:17}]},{q:`Eu me reconheço como divino e assim me aceito. 

 

 .. 

 

 . 

 

 Nossa Ordem reúne aqueles 

 

 que trazem o prazer da arte do realizar com perfeição; 

 

 aqueles que se reconhecem como Divinos. 

 

 A cordialidade, o sorriso e a temperança espiritual 

 

 são os fatores básicos de nosso convívio 

 

 e conseqüentemente de nosso relacionamento. 

 

 Nossa Ordem é administrada por uma comissão 

 

 que diariamente ultrapassa o limiar do possível 

 

 buscando novas alternativas no intercâmbio da vivência. 

 

 Essa comissão é presidida pelo Guardião 

 

 e assessorada pelo conselho formado por Sete Deusas. 

 

 Dessa comissão nascem os rumos divinos 

 

 que nos conduzem ao caminho do aperfeiçoamento. 

 

 Para que todo esse complexo possa funcionar 

 

  e para que tenhamos a certeza 

 

 de que os Divinos se sintam no Olimpo 

 

 sob a coordenação do Mago 

 

 fica a responsabilidade do aprimoramento espiritual. 

 

 A hierarquia não foi feita para se exigir respeito 

 

 mas o respeito só existe nos seres que reconhecem seus limites. 

 

 O bem estar de uma Ordem 

 

 está no equilíbrio da sua doação ao seu trabalho 

 

 e nele a sua recompensa do bem servir. 

 

 Só existe reconhecimento no esforço e só existe vitória na união. 

 

 Para trazermos a tona esse complexo bio-psico-energético, 

 

 você verá que em cada setor 

 

 Você tem um braço de extensão de auxílio 

 

 que devidamente usado com certeza lhe trará sucesso. 

 

 A escada é liberada sem trancas, 

 

 você terá que descobrir quando e quantos podem subir. 

 

 Conquistar privilégios 

 

 é provar que em você mora uma alma Divina 

 

 capaz de largar o lacre da individualidade e servir a comunidade. 

 

 Nossa bandeira é que o seu sentir seja o pólen que voa ao vento, 

 

 mas que as suas raízes sejam tão sólidas 

 

 para que no próximo outono nasça uma nova flor. 

 

 `,opt:[{answer:"EU ACEITO",key:0,layer_key:0}]}],layer_game_over:[{q:"Você não está pronto...",opt:[{answer:"Aceitar",key:0,layer_key:0}]}]}};function xb(G){let ke={};for(let oe in G)if(G[oe])ke[oe]=G[oe].map((te)=>({q:te.q,opts:te.opt}));return ke}var hv=()=>{return{data:xb(fv.data)}};function R_(G){let ke=G.toString().split("").join("_");if(G>=1000)return`layer_s_${Math.floor(G/1000)}`;else if(G===666)return"layer_game_over";return`layer_${ke}`}var Rv=Ge(ja(),1),zv=({text:G})=>{return Rv.jsxDEV("p",{className:"questionText",children:G},void 0,!1,void 0,this)};var Av=Ge(Ns(),1);var xv=Ge(ja(),1),jv=Av.forwardRef((G,ke)=>{return xv.jsxDEV("button",{ref:ke,className:"QuestionButton",...G},void 0,!1,void 0,this)});var Yn=Ge(ja(),1),Qb=({options:G,setKeyLayer:ke})=>{return Yn.jsxDEV("div",{style:{width:"100%"},children:G&&G.map((oe,te)=>Yn.jsxDEV(jv,{onClick:()=>ke(oe.key,oe.layer_key),children:oe.answer},te,!1,void 0,this))},void 0,!1,void 0,this)},Ev=({layer:G,index:ke,changeKey:oe})=>{return Yn.jsxDEV(Yn.Fragment,{children:[Yn.jsxDEV(zv,{text:G[ke]?.q??""},void 0,!1,void 0,this),Yn.jsxDEV(Qb,{options:G[ke]?.opts,setKeyLayer:oe},void 0,!1,void 0,this)]},void 0,!0,void 0,this)};var Qv="./logo3-em5qbcym.jpg";var Ov=Ge(ja(),1),A_=()=>{return Ov.jsxDEV("img",{src:Qv,className:"spin-logo",alt:"Divina Ordem Mística"},void 0,!1,void 0,this)};var Yi=Ge(ja(),1);function j_(){return Yi.jsxDEV("div",{className:"title",children:[Yi.jsxDEV("h2",{children:"DIVINA ORDEM MíSTICA"},void 0,!1,void 0,this),Yi.jsxDEV("p",{children:"A grande sabedoria é entender o planejado no etéreo"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)}var Xi=Ge(ja(),1),Mv=({children:G})=>{return Xi.jsxDEV("div",{className:"container",children:[Xi.jsxDEV(A_,{},void 0,!1,void 0,this),Xi.jsxDEV(j_,{},void 0,!1,void 0,this),G]},void 0,!0,void 0,this)};var Dv=()=>{return{storage:JSON.parse(localStorage.getItem("layer")??"0"),setStorage:(oe)=>{localStorage.setItem("layer",JSON.stringify(oe))}}};var x_=Ge(ja(),1);function Mb(){let{data:G}=hv(),{storage:ke,setStorage:oe}=Dv(),[te,ve]=Hs.useState(ke),[Be,_a]=Hs.useState(G.layer_0),[z,ta]=Hs.useState(0),Sa=(R,g)=>{ve(g),ta(R)};return Hs.useEffect(()=>{_a(G[R_(te)]),oe(te)},[te]),Hs.useEffect(()=>{if(!Be)_a(G[R_(666)])},[Be]),x_.jsxDEV(Mv,{children:x_.jsxDEV(Ev,{layer:Be??[],index:z,changeKey:Sa},void 0,!1,void 0,this)},void 0,!1,void 0,this)}var Nv=Mb;var E_=Ge(ja(),1),Db=document.getElementById("root"),Nb=E_.jsxDEV(Gv.StrictMode,{children:E_.jsxDEV(Nv,{},void 0,!1,void 0,this)},void 0,!1,void 0,this);Bv.createRoot(Db).render(Nb);

//# debugId=FD351183E32F4D6B64756E2164756E21
//# sourceMappingURL=index-n55jrvy2.js.map
