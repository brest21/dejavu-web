const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./panel-BLe1bJF-.js","./version-Bx8Rr3qd.js","./version-DtDhalqg.css","./panel-l5r4NTrR.css"])))=>i.map(i=>d[i]);
import{_ as sa}from"./version-Bx8Rr3qd.js";function ee(dn){throw new Error('Could not dynamically require "'+dn+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Gn={exports:{}},da=Gn.exports,Tt;function ua(){return Tt||(Tt=1,(function(dn,U){(function(g,R){R(U)})(da,(function(g){var R=typeof document<"u"?document.currentScript:null;g.LuaReturn=void 0,(function(m){m[m.Ok=0]="Ok",m[m.Yield=1]="Yield",m[m.ErrorRun=2]="ErrorRun",m[m.ErrorSyntax=3]="ErrorSyntax",m[m.ErrorMem=4]="ErrorMem",m[m.ErrorErr=5]="ErrorErr",m[m.ErrorFile=6]="ErrorFile"})(g.LuaReturn||(g.LuaReturn={}));const H=4,N=-1,Y=1e6,D=-Y-1e3;g.LuaType=void 0,(function(m){m[m.None=-1]="None",m[m.Nil=0]="Nil",m[m.Boolean=1]="Boolean",m[m.LightUserdata=2]="LightUserdata",m[m.Number=3]="Number",m[m.String=4]="String",m[m.Table=5]="Table",m[m.Function=6]="Function",m[m.Userdata=7]="Userdata",m[m.Thread=8]="Thread"})(g.LuaType||(g.LuaType={})),g.LuaEventCodes=void 0,(function(m){m[m.Call=0]="Call",m[m.Ret=1]="Ret",m[m.Line=2]="Line",m[m.Count=3]="Count",m[m.TailCall=4]="TailCall"})(g.LuaEventCodes||(g.LuaEventCodes={})),g.LuaEventMasks=void 0,(function(m){m[m.Call=1]="Call",m[m.Ret=2]="Ret",m[m.Line=4]="Line",m[m.Count=8]="Count"})(g.LuaEventMasks||(g.LuaEventMasks={})),g.LuaLibraries=void 0,(function(m){m.Base="_G",m.Coroutine="coroutine",m.Table="table",m.IO="io",m.OS="os",m.String="string",m.UTF8="utf8",m.Math="math",m.Debug="debug",m.Package="package"})(g.LuaLibraries||(g.LuaLibraries={}));class J extends Error{}class Q{constructor(t,o){this.target=t,this.options=o}}function St(m,t){return new Q(m,t)}class Le extends Number{}class vn extends Array{}const kt=1e3;class wn{constructor(t,o,d,s){this.closed=!1,this.lua=t,this.typeExtensions=o,this.address=d,this.parent=s}newThread(){const t=this.lua.lua_newthread(this.address);if(!t)throw new Error("lua_newthread returned a null pointer");return new wn(this.lua,this.typeExtensions,t,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(t,o){const d=this.lua.module.lengthBytesUTF8(t),s=d+1,p=this.lua.module._malloc(s);try{this.lua.module.stringToUTF8(t,p,s),this.assertOk(this.lua.luaL_loadbufferx(this.address,p,d,o??p,null))}finally{this.lua.module._free(p)}}loadFile(t){this.assertOk(this.lua.luaL_loadfilex(this.address,t,null))}resume(t=0){const o=this.lua.module._malloc(H);try{return this.lua.module.setValue(o,0,"i32"),{result:this.lua.lua_resume(this.address,null,t,o),resultCount:this.lua.module.getValue(o,"i32")}}finally{this.lua.module._free(o)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(t){this.lua.lua_settop(this.address,t)}remove(t){return this.lua.lua_remove(this.address,t)}setField(t,o,d){t=this.lua.lua_absindex(this.address,t),this.pushValue(d),this.lua.lua_setfield(this.address,t,o)}async run(t=0,o){const d=this.timeout;try{o?.timeout!==void 0&&this.setTimeout(Date.now()+o.timeout);let s=this.resume(t);for(;s.result===g.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw s.resultCount>0&&this.pop(s.resultCount),new J("thread timeout exceeded");if(s.resultCount>0){const p=this.getValue(-1);this.pop(s.resultCount),p===Promise.resolve(p)?await p:await new Promise(v=>setImmediate(v))}else await new Promise(p=>setImmediate(p));s=this.resume(0)}return this.assertOk(s.result),this.getStackValues()}finally{o?.timeout!==void 0&&this.setTimeout(d)}}runSync(t=0){const o=this.getTop()-t-1;return this.assertOk(this.lua.lua_pcallk(this.address,t,N,0,0,null)),this.getStackValues(o)}pop(t=1){this.lua.lua_pop(this.address,t)}call(t,...o){const d=this.lua.lua_getglobal(this.address,t);if(d!==g.LuaType.Function)throw new Error(`A function of type '${d}' was pushed, expected is ${g.LuaType.Function}`);for(const p of o)this.pushValue(p);const s=this.getTop()-o.length-1;return this.lua.lua_callk(this.address,o.length,N,0,null),this.getStackValues(s)}getStackValues(t=0){const o=this.getTop()-t,d=new vn(o);for(let s=0;s<o;s++)d[s]=this.getValue(t+s+1);return d}stateToThread(t){var o;return t===((o=this.parent)===null||o===void 0?void 0:o.address)?this.parent:new wn(this.lua,this.typeExtensions,t,this.parent||this)}pushValue(t,o){const d=this.getValueDecorations(t),s=d.target;if(s instanceof wn){this.lua.lua_pushthread(s.address)===1||this.lua.lua_xmove(s.address,this.address,1);return}const p=this.getTop();switch(typeof s){case"undefined":this.lua.lua_pushnil(this.address);break;case"number":Number.isInteger(s)?this.lua.lua_pushinteger(this.address,BigInt(s)):this.lua.lua_pushnumber(this.address,s);break;case"string":this.lua.lua_pushstring(this.address,s);break;case"boolean":this.lua.lua_pushboolean(this.address,s?1:0);break;default:if(!this.typeExtensions.find(v=>v.extension.pushValue(this,d,o)))throw new Error(`The type '${typeof s}' is not supported by Lua`)}if(d.options.metatable&&this.setMetatable(-1,d.options.metatable),this.getTop()!==p+1)throw new Error(`pushValue expected stack size ${p+1}, got ${this.getTop()}`)}setMetatable(t,o){if(t=this.lua.lua_absindex(this.address,t),this.lua.lua_getmetatable(this.address,t)){this.pop(1);const d=this.getMetatableName(t);throw new Error(`data already has associated metatable: ${d||"unknown name"}`)}this.pushValue(o),this.lua.lua_setmetatable(this.address,t)}getMetatableName(t){const o=this.lua.luaL_getmetafield(this.address,t,"__name");if(o===g.LuaType.Nil)return;if(o!==g.LuaType.String){this.pop(1);return}const d=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),d}getValue(t,o,d){t=this.lua.lua_absindex(this.address,t);const s=o??this.lua.lua_type(this.address,t);switch(s){case g.LuaType.None:return;case g.LuaType.Nil:return null;case g.LuaType.Number:return this.lua.lua_tonumberx(this.address,t,null);case g.LuaType.String:return this.lua.lua_tolstring(this.address,t,null);case g.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,t);case g.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,t));default:{let p;(s===g.LuaType.Table||s===g.LuaType.Userdata)&&(p=this.getMetatableName(t));const v=this.typeExtensions.find(C=>C.extension.isType(this,t,s,p));return v?v.extension.getValue(this,t,d):(console.warn(`The type '${this.lua.lua_typename(this.address,s)}' returned is not supported on JS`),new Le(this.lua.lua_topointer(this.address,t)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(t){t&&t>0?(this.hookFunctionPointer||(this.hookFunctionPointer=this.lua.module.addFunction(()=>{Date.now()>t&&(this.pushValue(new J("thread timeout exceeded")),this.lua.lua_error(this.address))},"vii")),this.lua.lua_sethook(this.address,this.hookFunctionPointer,g.LuaEventMasks.Count,kt),this.timeout=t):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(t){return new Le(this.lua.lua_topointer(this.address,t))}isClosed(){var t;return!this.address||this.closed||!!(!((t=this.parent)===null||t===void 0)&&t.isClosed())}indexToString(t){const o=this.lua.luaL_tolstring(this.address,t,null);return this.pop(),o}dumpStack(t=console.log){const o=this.getTop();for(let d=1;d<=o;d++){const s=this.lua.lua_type(this.address,d),p=this.lua.lua_typename(this.address,s),v=this.getPointer(d),C=this.indexToString(d),E=this.getValue(d,s);t(d,p,v,C,E)}}assertOk(t){if(t!==g.LuaReturn.Ok&&t!==g.LuaReturn.Yield){const o=g.LuaReturn[t],d=new Error(`Lua Error(${o}/${t})`);if(this.getTop()>0)if(t===g.LuaReturn.ErrorMem)d.message=this.lua.lua_tolstring(this.address,-1,null);else{const s=this.getValue(-1);s instanceof Error&&(d.stack=s.stack),d.message=this.indexToString(-1)}if(t!==g.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);const s=this.lua.lua_tolstring(this.address,-1,null);s.trim()!=="stack traceback:"&&(d.message=`${d.message}
${s}`),this.pop(1)}catch(s){console.warn("Failed to generate stack trace",s)}throw d}}getValueDecorations(t){return t instanceof Q?t:new Q(t,{})}}class Ne extends wn{constructor(t,o){if(o){const d={memoryUsed:0},s=t.module.addFunction((v,C,E,P)=>{if(P===0)return C&&(d.memoryUsed-=E,t.module._free(C)),0;const O=C?P-E:P,F=d.memoryUsed+O;if(P>E&&d.memoryMax&&F>d.memoryMax)return 0;const G=t.module._realloc(C,P);return G&&(d.memoryUsed=F),G},"iiiii"),p=t.lua_newstate(s,null);if(!p)throw t.module.removeFunction(s),new Error("lua_newstate returned a null pointer");super(t,[],p),this.memoryStats=d,this.allocatorFunctionPointer=s}else super(t,[],t.luaL_newstate());if(this.isClosed())throw new Error("Global state could not be created (probably due to lack of memory)")}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(const t of this.typeExtensions)t.extension.close()}}registerTypeExtension(t,o){this.typeExtensions.push({extension:o,priority:t}),this.typeExtensions.sort((d,s)=>s.priority-d.priority)}loadLibrary(t){switch(t){case g.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case g.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case g.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case g.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case g.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case g.LuaLibraries.String:this.lua.luaopen_string(this.address);break;case g.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case g.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case g.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case g.LuaLibraries.Package:this.lua.luaopen_package(this.address);break}this.lua.lua_setglobal(this.address,t)}get(t){const o=this.lua.lua_getglobal(this.address,t),d=this.getValue(-1,o);return this.pop(),d}set(t,o){this.pushValue(o),this.lua.lua_setglobal(this.address,t)}getTable(t,o){const d=this.getTop(),s=this.lua.lua_getglobal(this.address,t);try{if(s!==g.LuaType.Table)throw new TypeError(`Unexpected type in ${t}. Expected ${g.LuaType[g.LuaType.Table]}. Got ${g.LuaType[s]}.`);o(d+1)}finally{this.getTop()!==d+1&&console.warn(`getTable: expected stack size ${d} got ${this.getTop()}`),this.setTop(d)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(t){this.getMemoryStatsRef().memoryMax=t}getMemoryStatsRef(){if(!this.memoryStats)throw new Error("Memory allocations is not being traced, please build engine with { traceAllocations: true }");return this.memoryStats}}class un{constructor(t,o){this.thread=t,this.name=o}isType(t,o,d,s){return d===g.LuaType.Userdata&&s===this.name}getValue(t,o,d){const s=t.lua.luaL_testudata(t.address,o,this.name);if(!s)throw new Error(`data does not have the expected metatable: ${this.name}`);const p=t.lua.module.getValue(s,"*");return t.lua.getRef(p)}pushValue(t,o,d){const{target:s}=o,p=t.lua.ref(s),v=t.lua.lua_newuserdatauv(t.address,H,0);if(t.lua.module.setValue(v,p,"*"),g.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(2),new Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),!0}}class Rt extends un{constructor(t,o){if(super(t,"js_error"),this.gcPointer=t.lua.module.addFunction(d=>{const s=t.lua.luaL_checkudata(d,1,this.name),p=t.lua.module.getValue(s,"*");return t.lua.unref(p),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){const d=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,d,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,d,"__gc"),t.pushValue((s,p)=>p==="message"?s.message:null),t.lua.lua_setfield(t.address,d,"__index"),t.pushValue(s=>s.message),t.lua.lua_setfield(t.address,d,"__tostring")}t.lua.lua_pop(t.address,1),o&&t.set("Error",{create:d=>{if(d&&typeof d!="string")throw new Error("message must be a string");return new Error(d)}})}pushValue(t,o){return o.target instanceof Error?super.pushValue(t,o):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function It(m,t){return new Rt(m,t)}class zn{constructor(t){this.count=t}}function te(m,t){return new Q(m,t)}class Ct extends un{constructor(t,o){super(t,"js_function"),this.functionRegistry=typeof FinalizationRegistry<"u"?new FinalizationRegistry(d=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,D,d)}):void 0,this.options=o,this.callbackContext=t.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(t.address,D),this.functionRegistry||console.warn("FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely."),this.gcPointer=t.lua.module.addFunction(d=>{t.lua.luaL_checkudata(d,1,this.name);const s=t.lua.luaL_checkudata(d,1,this.name),p=t.lua.module.getValue(s,"*");return t.lua.unref(p),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)&&(t.lua.lua_pushstring(t.address,"__gc"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_settable(t.address,-3),t.lua.lua_pushstring(t.address,"__metatable"),t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_settable(t.address,-3)),t.lua.lua_pop(t.address,1),this.functionWrapper=t.lua.module.addFunction(d=>{const s=t.stateToThread(d),p=t.lua.luaL_checkudata(d,t.lua.lua_upvalueindex(1),this.name),v=t.lua.module.getValue(p,"*"),{target:C,options:E}=t.lua.getRef(v),P=s.getTop(),O=[];if(E.receiveThread&&O.push(s),E.receiveArgsQuantity)O.push(P);else for(let F=1;F<=P;F++){const G=s.getValue(F);(F!==1||!E?.self||G!==E.self)&&O.push(G)}try{const F=C.apply(E?.self,O);if(F===void 0)return 0;if(F instanceof zn)return F.count;if(F instanceof vn){for(const G of F)s.pushValue(G);return F.length}else return s.pushValue(F),1}catch(F){if(F===1/0)throw F;return s.pushValue(F),s.lua.lua_error(s.address)}},"ii")}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,D,this.callbackContextIndex)}isType(t,o,d){return d===g.LuaType.Function}pushValue(t,o){if(typeof o.target!="function")return!1;const d=t.lua.ref(o),s=t.lua.lua_newuserdatauv(t.address,H,0);if(t.lua.module.setValue(s,d,"*"),g.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(1),t.lua.unref(d),new Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),t.lua.lua_pushcclosure(t.address,this.functionWrapper,1),!0}getValue(t,o){var d;t.lua.lua_pushvalue(t.address,o);const s=t.lua.luaL_ref(t.address,D),p=(...v)=>{var C;if(this.callbackContext.isClosed()){console.warn("Tried to call a function after closing lua state");return}const E=this.callbackContext.newThread();try{const P=E.lua.lua_rawgeti(E.address,D,BigInt(s));if(P!==g.LuaType.Function){const F=E.lua.luaL_getmetafield(E.address,-1,"__call");if(E.pop(),F!==g.LuaType.Function)throw new Error(`A value of type '${P}' was pushed but it is not callable`)}for(const F of v)E.pushValue(F);!((C=this.options)===null||C===void 0)&&C.functionTimeout&&E.setTimeout(Date.now()+this.options.functionTimeout);const O=E.lua.lua_pcallk(E.address,v.length,1,0,0,null);if(O===g.LuaReturn.Yield)throw new Error("cannot yield in callbacks from javascript");return E.assertOk(O),E.getTop()>0?E.getValue(-1):void 0}finally{E.close(),this.callbackContext.pop()}};return(d=this.functionRegistry)===null||d===void 0||d.register(p,s),p}}function At(m,t){return new Ct(m,t)}class xt extends un{constructor(t){if(super(t,"js_null"),this.gcPointer=t.lua.module.addFunction(o=>{const d=t.lua.luaL_checkudata(o,1,this.name),s=t.lua.module.getValue(d,"*");return t.lua.unref(s),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){const o=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,o,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,o,"__gc"),t.pushValue(()=>null),t.lua.lua_setfield(t.address,o,"__index"),t.pushValue(()=>"null"),t.lua.lua_setfield(t.address,o,"__tostring"),t.pushValue((d,s)=>d===s),t.lua.lua_setfield(t.address,o,"__eq")}t.lua.lua_pop(t.address,1),super.pushValue(t,new Q({},{})),t.lua.lua_setglobal(t.address,"null")}getValue(t,o){if(!t.lua.luaL_testudata(t.address,o,this.name))throw new Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(t,o){return o?.target!==null?!1:(t.lua.lua_getglobal(t.address,"null"),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Lt(m){return new xt(m)}class Nt extends un{constructor(t,o){if(super(t,"js_promise"),this.gcPointer=t.lua.module.addFunction(d=>{const s=t.lua.luaL_checkudata(d,1,this.name),p=t.lua.module.getValue(s,"*");return t.lua.unref(p),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){const d=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,d,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,d,"__gc");const s=p=>{if(Promise.resolve(p)!==p&&typeof p.then!="function")throw new Error("promise method called without self instance");return!0};t.pushValue({next:(p,...v)=>s(p)&&p.then(...v),catch:(p,...v)=>s(p)&&p.catch(...v),finally:(p,...v)=>s(p)&&p.finally(...v),await:te((p,v)=>{if(s(v),p.address===t.address)throw new Error("cannot await in the main thread");let C;const E=v.then(O=>{C={status:"fulfilled",value:O}}).catch(O=>{C={status:"rejected",value:O}}),P=this.thread.lua.module.addFunction(O=>{if(!C)return t.lua.lua_yieldk(p.address,0,0,P);this.thread.lua.module.removeFunction(P);const F=t.stateToThread(O);if(C.status==="rejected")return F.pushValue(C.value||new Error("promise rejected with no error")),this.thread.lua.lua_error(O);if(C.value instanceof zn)return C.value.count;if(C.value instanceof vn){for(const G of C.value)F.pushValue(G);return C.value.length}else return F.pushValue(C.value),1},"iiii");return p.pushValue(E),new zn(t.lua.lua_yieldk(p.address,1,0,P))},{receiveThread:!0})}),t.lua.lua_setfield(t.address,d,"__index"),t.pushValue((p,v)=>p===v),t.lua.lua_setfield(t.address,d,"__eq")}t.lua.lua_pop(t.address,1),o&&t.set("Promise",{create:d=>new Promise(d),all:d=>{if(!Array.isArray(d))throw new Error("argument must be an array of promises");return Promise.all(d.map(s=>Promise.resolve(s)))},resolve:d=>Promise.resolve(d)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(t,o){return Promise.resolve(o.target)!==o.target&&typeof o.target.then!="function"?!1:super.pushValue(t,o)}}function Ot(m,t){return new Nt(m,t)}function Oe(m,t){return new Q(m,t||{})}class Pt extends un{constructor(t){if(super(t,"js_proxy"),this.gcPointer=t.lua.module.addFunction(o=>{const d=t.lua.luaL_checkudata(o,1,this.name),s=t.lua.module.getValue(d,"*");return t.lua.unref(s),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){const o=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,o,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,o,"__gc"),t.pushValue((d,s)=>{switch(typeof s){case"number":s=s-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}const p=d[s];return typeof p=="function"?te(p,{self:d}):p}),t.lua.lua_setfield(t.address,o,"__index"),t.pushValue((d,s,p)=>{switch(typeof s){case"number":s=s-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}d[s]=p}),t.lua.lua_setfield(t.address,o,"__newindex"),t.pushValue(d=>{var s,p;return(p=(s=d.toString)===null||s===void 0?void 0:s.call(d))!==null&&p!==void 0?p:typeof d}),t.lua.lua_setfield(t.address,o,"__tostring"),t.pushValue(d=>d.length||0),t.lua.lua_setfield(t.address,o,"__len"),t.pushValue(d=>{const s=Object.getOwnPropertyNames(d);let p=0;return vn.of(()=>{const v=vn.of(s[p],d[s[p]]);return p++,v},d,null)}),t.lua.lua_setfield(t.address,o,"__pairs"),t.pushValue((d,s)=>d===s),t.lua.lua_setfield(t.address,o,"__eq"),t.pushValue((d,...s)=>(s[0]===d&&s.shift(),d(...s))),t.lua.lua_setfield(t.address,o,"__call")}t.lua.lua_pop(t.address,1)}isType(t,o,d,s){return d===g.LuaType.Userdata&&s===this.name}getValue(t,o){const d=t.lua.lua_touserdata(t.address,o),s=t.lua.module.getValue(d,"*");return t.lua.getRef(s)}pushValue(t,o){var d;const{target:s,options:p}=o;if(p.proxy===void 0){if(s==null||typeof s!="object"&&!(typeof s=="function"&&((d=s.prototype)===null||d===void 0?void 0:d.constructor)===s&&s.toString().startsWith("class "))||Promise.resolve(s)===s||typeof s.then=="function")return!1}else if(p.proxy===!1)return!1;return p.metatable&&!(p.metatable instanceof Q)?(o.options.metatable=Oe(p.metatable,{proxy:!1}),!1):super.pushValue(t,o)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Mt(m){return new Pt(m)}class Ft extends un{constructor(t){super(t,"js_table")}close(){}isType(t,o,d){return d===g.LuaType.Table}getValue(t,o,d){const s=d||new Map,p=t.lua.lua_topointer(t.address,o);let v=s.get(p);if(!v){const C=this.readTableKeys(t,o);v=C.length>0&&C.every((P,O)=>P===String(O+1))?[]:{},s.set(p,v),this.readTableValues(t,o,s,v)}return v}pushValue(t,{target:o},d){if(typeof o!="object"||o===null)return!1;const s=d||new Map,p=s.get(o);if(p!==void 0)return t.lua.lua_rawgeti(t.address,D,BigInt(p)),!0;try{const v=t.getTop()+1,C=(E,P)=>{t.lua.lua_createtable(t.address,E,P);const O=t.lua.luaL_ref(t.address,D);s.set(o,O),t.lua.lua_rawgeti(t.address,D,BigInt(O))};if(Array.isArray(o)){C(o.length,0);for(let E=0;E<o.length;E++)t.pushValue(E+1,s),t.pushValue(o[E],s),t.lua.lua_settable(t.address,v)}else{C(0,Object.getOwnPropertyNames(o).length);for(const E in o)t.pushValue(E,s),t.pushValue(o[E],s),t.lua.lua_settable(t.address,v)}}finally{if(d===void 0)for(const v of s.values())t.lua.luaL_unref(t.address,D,v)}return!0}readTableKeys(t,o){const d=[];for(t.lua.lua_pushnil(t.address);t.lua.lua_next(t.address,o);){const s=t.indexToString(-2);d.push(s),t.pop()}return d}readTableValues(t,o,d,s){const p=Array.isArray(s);for(t.lua.lua_pushnil(t.address);t.lua.lua_next(t.address,o);){const v=t.indexToString(-2),C=t.getValue(-1,void 0,d);p?s.push(C):s[v]=C,t.pop()}}}function Dt(m){return new Ft(m)}function jt(m){return new Q(m,{reference:!0})}class Ut extends un{constructor(t){if(super(t,"js_userdata"),this.gcPointer=t.lua.module.addFunction(o=>{const d=t.lua.luaL_checkudata(o,1,this.name),s=t.lua.module.getValue(d,"*");return t.lua.unref(s),g.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){const o=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,o,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,o,"__gc")}t.lua.lua_pop(t.address,1)}isType(t,o,d,s){return d===g.LuaType.Userdata&&s===this.name}getValue(t,o){const d=t.lua.lua_touserdata(t.address,o),s=t.lua.module.getValue(d,"*");return t.lua.getRef(s)}pushValue(t,o){return o.options.reference?super.pushValue(t,o):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Ht(m){return new Ut(m)}class Pe{constructor(t,{openStandardLibs:o=!0,injectObjects:d=!1,enableProxy:s=!0,traceAllocations:p=!1,functionTimeout:v=void 0}={}){this.cmodule=t,this.global=new Ne(this.cmodule,p),this.global.registerTypeExtension(0,Dt(this.global)),this.global.registerTypeExtension(0,At(this.global,{functionTimeout:v})),this.global.registerTypeExtension(1,Ot(this.global,d)),d&&this.global.registerTypeExtension(5,Lt(this.global)),s?this.global.registerTypeExtension(3,Mt(this.global)):this.global.registerTypeExtension(1,It(this.global,d)),this.global.registerTypeExtension(4,Ht(this.global)),o&&this.cmodule.luaL_openlibs(this.global.address)}doString(t){return this.callByteCode(o=>o.loadString(t))}doFile(t){return this.callByteCode(o=>o.loadFile(t))}doStringSync(t){return this.global.loadString(t),this.global.runSync()[0]}doFileSync(t){return this.global.loadFile(t),this.global.runSync()[0]}async callByteCode(t){const o=this.global.newThread(),d=this.global.getTop();try{t(o);const s=await o.run(0);return s.length>0?(this.cmodule.lua_xmove(o.address,this.global.address,s.length),this.global.getValue(this.global.getTop()-s.length+1)):void 0}finally{this.global.remove(d)}}}var Vt=(()=>{var m=typeof document>"u"&&typeof location>"u"?ee("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:R&&R.src||new URL("index.js",document.baseURI).href;return(async function(t={}){var o=t,d,s;o.ready=new Promise((n,e)=>{d=n,s=e}),"_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized".split(" ").forEach(n=>{Object.getOwnPropertyDescriptor(o.ready,n)||Object.defineProperty(o.ready,n,{get:()=>z("You are getting "+n+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),set:()=>z("You are setting "+n+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")})});var p=Object.assign({},o),v="./this.program",C=(n,e)=>{throw e},E=typeof window=="object",P=typeof importScripts=="function",O=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",F=!E&&!O&&!P;if(o.ENVIRONMENT)throw Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");var G="",Tn,En,Sn;if(O){if(typeof process>"u"||!process.release||process.release.name!=="node")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var Me=process.versions.node,Pn=Me.split(".").slice(0,3);if(Pn=1e4*Pn[0]+100*Pn[1]+1*Pn[2].split("-")[0],16e4>Pn)throw Error("This emscripten-generated code requires node v16.0.0 (detected v"+Me+")");const{createRequire:n}=await sa(async()=>{const{createRequire:e}=await import("./panel-BLe1bJF-.js").then(a=>a._);return{createRequire:e}},__vite__mapDeps([0,1,2,3]),import.meta.url);var kn=n(typeof document>"u"&&typeof location>"u"?ee("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:R&&R.src||new URL("index.js",document.baseURI).href),ae=kn("fs"),oe=kn("path");P?G=oe.dirname(G)+"/":G=kn("url").fileURLToPath(new URL("./",typeof document>"u"&&typeof location>"u"?ee("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:R&&R.src||new URL("index.js",document.baseURI).href)),Tn=(e,a)=>(e=Un(e)?new URL(e):oe.normalize(e),ae.readFileSync(e,a?void 0:"utf8")),Sn=e=>(e=Tn(e,!0),e.buffer||(e=new Uint8Array(e)),b(e.buffer),e),En=(e,a,r,l=!0)=>{e=Un(e)?new URL(e):oe.normalize(e),ae.readFile(e,l?void 0:"utf8",(u,h)=>{u?r(u):a(l?h.buffer:h)})},!o.thisProgram&&1<process.argv.length&&(v=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),C=(e,a)=>{throw process.exitCode=e,a},o.inspect=()=>"[Emscripten Module object]"}else if(F){if(typeof process=="object"&&typeof kn=="function"||typeof window=="object"||typeof importScripts=="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");typeof read<"u"&&(Tn=read),Sn=n=>typeof readbuffer=="function"?new Uint8Array(readbuffer(n)):(n=read(n,"binary"),b(typeof n=="object"),n),En=(n,e)=>{setTimeout(()=>e(Sn(n)))},typeof clearTimeout>"u"&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>"u"&&(globalThis.setTimeout=n=>typeof n=="function"?n():z()),typeof quit=="function"&&(C=(n,e)=>{throw setTimeout(()=>{if(!(e instanceof Ke)){let a=e;e&&typeof e=="object"&&e.stack&&(a=[e,e.stack]),W(`exiting due to exception: ${a}`)}quit(n)}),e}),typeof print<"u"&&(typeof console>"u"&&(console={}),console.log=print,console.warn=console.error=typeof printErr<"u"?printErr:print)}else if(E||P){if(P?G=self.location.href:typeof document<"u"&&document.currentScript&&(G=document.currentScript.src),m&&(G=m),G.indexOf("blob:")!==0?G=G.substr(0,G.replace(/[?#].*/,"").lastIndexOf("/")+1):G="",typeof window!="object"&&typeof importScripts!="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");Tn=n=>{var e=new XMLHttpRequest;return e.open("GET",n,!1),e.send(null),e.responseText},P&&(Sn=n=>{var e=new XMLHttpRequest;return e.open("GET",n,!1),e.responseType="arraybuffer",e.send(null),new Uint8Array(e.response)}),En=(n,e,a)=>{var r=new XMLHttpRequest;r.open("GET",n,!0),r.responseType="arraybuffer",r.onload=()=>{r.status==200||r.status==0&&r.response?e(r.response):a()},r.onerror=a,r.send(null)}}else throw Error("environment detection error");var Rn=console.log.bind(console),W=console.error.bind(console);Object.assign(o,p),p=null,S("ENVIRONMENT"),S("GL_MAX_TEXTURE_IMAGE_UNITS"),S("SDL_canPlayWithWebAudio"),S("SDL_numSimultaneouslyQueuedBuffers"),S("INITIAL_MEMORY"),S("wasmMemory"),S("arguments"),S("buffer"),S("canvas"),S("doNotCaptureKeyboard"),S("dynamicLibraries"),S("elementPointerLock"),S("extraStackTrace"),S("forcedAspectRatio"),S("instantiateWasm"),S("keyboardListeningElement"),S("freePreloadedMediaOnUse"),S("loadSplitModule"),S("logReadFiles"),S("mainScriptUrlOrBlob"),S("mem"),S("monitorRunDependencies"),S("noExitRuntime"),S("noInitialRun"),S("onAbort"),S("onCustomMessage"),S("onExit"),S("onFree"),S("onFullScreen"),S("onMalloc"),S("onRealloc"),S("onRuntimeInitialized"),S("postMainLoop"),S("postRun"),S("preInit"),S("preMainLoop"),S("preinitializedWebGLContext"),S("memoryInitializerRequest"),S("preloadPlugins"),S("print"),S("printErr"),S("quit"),S("setStatus"),S("statusMessage"),S("stderr"),S("stdin"),S("stdout"),S("thisProgram"),S("wasm"),S("wasmBinary"),S("websocket"),S("fetchSettings"),on("arguments","arguments_"),on("thisProgram","thisProgram"),on("quit","quit_"),b(typeof o.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof o.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),b(typeof o.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof o.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),b(typeof o.read>"u","Module.read option was removed (modify read_ in JS)"),b(typeof o.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),b(typeof o.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),b(typeof o.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),b(typeof o.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),on("asm","wasmExports"),on("read","read_"),on("readAsync","readAsync"),on("readBinary","readBinary"),on("setWindowTitle","setWindowTitle"),b(!F,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),on("wasmBinary","wasmBinary"),typeof WebAssembly!="object"&&z("no native wasm support detected");var Mn,Fn=!1;function b(n,e){n||z("Assertion failed"+(e?": "+e:""))}var q,Bn,In,w,V,re,Yn,ie;function Fe(){var n=Mn.buffer;o.HEAP8=q=new Int8Array(n),o.HEAP16=In=new Int16Array(n),o.HEAPU8=Bn=new Uint8Array(n),o.HEAPU16=new Uint16Array(n),o.HEAP32=w=new Int32Array(n),o.HEAPU32=V=new Uint32Array(n),o.HEAPF32=re=new Float32Array(n),o.HEAPF64=ie=new Float64Array(n),o.HEAP64=Yn=new BigInt64Array(n),o.HEAPU64=new BigUint64Array(n)}b(!o.STACK_SIZE,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),b(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support"),b(!o.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),b(!o.INITIAL_MEMORY,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");function le(){if(!Fn){var n=Ce();n==0&&(n+=4);var e=V[n>>2],a=V[n+4>>2];e==34821223&&a==2310721022||z(`Stack overflow! Stack cookie has been overwritten at ${Hn(n)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Hn(a)} ${Hn(e)}`),V[0]!=1668509029&&z("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var De=new Int16Array(1),je=new Int8Array(De.buffer);if(De[0]=25459,je[0]!==115||je[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";var se=[],de=[],Ue=[],ue=!1;b(Math.imul,"This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.fround,"This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.clz32,"This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.trunc,"This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");var Dn=0,fn=null,jn=null,Cn={};function He(n){for(var e=n;;){if(!Cn[n])return n;n=e+Math.random()}}function ce(n){Dn++,n?(b(!Cn[n]),Cn[n]=1,fn===null&&typeof setInterval<"u"&&(fn=setInterval(()=>{if(Fn)clearInterval(fn),fn=null;else{var e=!1,a;for(a in Cn)e||(e=!0,W("still waiting on run dependencies:")),W(`dependency: ${a}`);e&&W("(end of list)")}},1e4))):W("warning: run dependency added without ID")}function qn(n){Dn--,n?(b(Cn[n]),delete Cn[n]):W("warning: run dependency removed without ID"),Dn==0&&(fn!==null&&(clearInterval(fn),fn=null),jn&&(n=jn,jn=null,n()))}function z(n){throw n="Aborted("+n+")",W(n),Fn=!0,n=new WebAssembly.RuntimeError(n),s(n),n}var Ve=n=>n.startsWith("data:application/octet-stream;base64,"),Un=n=>n.startsWith("file://");function c(n){return function(){b(ue,`native function \`${n}\` called before runtime initialization`);var e=yn[n];return b(e,`exported native function \`${n}\` not found`),e.apply(null,arguments)}}var cn;if(o.locateFile){if(cn="glue.wasm",!Ve(cn)){var Ge=cn;cn=o.locateFile?o.locateFile(Ge,G):G+Ge}}else cn=new URL("glue.wasm",typeof document>"u"&&typeof location>"u"?ee("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:R&&R.src||new URL("index.js",document.baseURI).href).href;function ze(n){if(Sn)return Sn(n);throw"both async and sync fetching of the wasm failed"}function zt(n){if(E||P){if(typeof fetch=="function"&&!Un(n))return fetch(n,{credentials:"same-origin"}).then(e=>{if(!e.ok)throw"failed to load wasm binary file at '"+n+"'";return e.arrayBuffer()}).catch(()=>ze(n));if(En)return new Promise((e,a)=>{En(n,r=>e(new Uint8Array(r)),a)})}return Promise.resolve().then(()=>ze(n))}function We(n,e,a){return zt(n).then(r=>WebAssembly.instantiate(r,e)).then(r=>r).then(a,r=>{W(`failed to asynchronously prepare wasm: ${r}`),Un(cn)&&W(`warning: Loading from a file URI (${cn}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),z(r)})}function Wt(n,e){var a=cn;return typeof WebAssembly.instantiateStreaming!="function"||Ve(a)||Un(a)||O||typeof fetch!="function"?We(a,n,e):fetch(a,{credentials:"same-origin"}).then(r=>WebAssembly.instantiateStreaming(r,n).then(e,function(l){return W(`wasm streaming compile failed: ${l}`),W("falling back to ArrayBuffer instantiation"),We(a,n,e)}))}function on(n,e){Object.getOwnPropertyDescriptor(o,n)||Object.defineProperty(o,n,{configurable:!0,get(){z(`\`Module.${n}\` has been replaced by \`${e}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function S(n){Object.getOwnPropertyDescriptor(o,n)&&z(`\`Module.${n}\` was supplied but \`${n}\` not included in INCOMING_MODULE_JS_API`)}function Be(n){return n==="FS_createPath"||n==="FS_createDataFile"||n==="FS_createPreloadedFile"||n==="FS_unlink"||n==="addRunDependency"||n==="FS_createLazyFile"||n==="FS_createDevice"||n==="removeRunDependency"}function Ye(n,e){typeof globalThis<"u"&&Object.defineProperty(globalThis,n,{configurable:!0,get(){An(`\`${n}\` is not longer defined by emscripten. ${e}`)}})}Ye("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Ye("asm","Please use wasmExports instead");function qe(n){Object.getOwnPropertyDescriptor(o,n)||Object.defineProperty(o,n,{configurable:!0,get(){var e=`'${n}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;Be(n)&&(e+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),z(e)}})}function Ke(n){this.name="ExitStatus",this.message=`Program terminated with exit(${n})`,this.status=n}var Hn=n=>(b(typeof n=="number"),"0x"+(n>>>0).toString(16).padStart(8,"0")),An=n=>{fe||={},fe[n]||(fe[n]=1,O&&(n="warning: "+n),W(n))},fe,Xe=(n,e)=>{for(var a=0,r=n.length-1;0<=r;r--){var l=n[r];l==="."?n.splice(r,1):l===".."?(n.splice(r,1),a++):a&&(n.splice(r,1),a--)}if(e)for(;a;a--)n.unshift("..");return n},rn=n=>{var e=n.charAt(0)==="/",a=n.substr(-1)==="/";return(n=Xe(n.split("/").filter(r=>!!r),!e).join("/"))||e||(n="."),n&&a&&(n+="/"),(e?"/":"")+n},he=n=>{var e=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(n).slice(1);return n=e[0],e=e[1],!n&&!e?".":(e&&=e.substr(0,e.length-1),n+e)},hn=n=>{if(n==="/")return"/";n=rn(n),n=n.replace(/\/$/,"");var e=n.lastIndexOf("/");return e===-1?n:n.substr(e+1)},Bt=(n,e)=>rn(n+"/"+e),Yt=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return a=>crypto.getRandomValues(a);if(O)try{var n=kn("crypto");if(n.randomFillSync)return a=>n.randomFillSync(a);var e=n.randomBytes;return a=>(a.set(e(a.byteLength)),a)}catch{}z("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };")},Qe=n=>(Qe=Yt())(n);function pn(){for(var n="",e=!1,a=arguments.length-1;-1<=a&&!e;a--){if(e=0<=a?arguments[a]:i.cwd(),typeof e!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!e)return"";n=e+"/"+n,e=e.charAt(0)==="/"}return n=Xe(n.split("/").filter(r=>!!r),!e).join("/"),(e?"/":"")+n||"."}var $e=(n,e)=>{function a(h){for(var _=0;_<h.length&&h[_]==="";_++);for(var x=h.length-1;0<=x&&h[x]==="";x--);return _>x?[]:h.slice(_,x-_+1)}n=pn(n).substr(1),e=pn(e).substr(1),n=a(n.split("/")),e=a(e.split("/"));for(var r=Math.min(n.length,e.length),l=r,u=0;u<r;u++)if(n[u]!==e[u]){l=u;break}for(r=[],u=l;u<n.length;u++)r.push("..");return r=r.concat(e.slice(l)),r.join("/")},Ze=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,xn=(n,e)=>{for(var a=e+NaN,r=e;n[r]&&!(r>=a);)++r;if(16<r-e&&n.buffer&&Ze)return Ze.decode(n.subarray(e,r));for(a="";e<r;){var l=n[e++];if(l&128){var u=n[e++]&63;if((l&224)==192)a+=String.fromCharCode((l&31)<<6|u);else{var h=n[e++]&63;(l&240)==224?l=(l&15)<<12|u<<6|h:((l&248)!=240&&An("Invalid UTF-8 leading byte "+Hn(l)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),l=(l&7)<<18|u<<12|h<<6|n[e++]&63),65536>l?a+=String.fromCharCode(l):(l-=65536,a+=String.fromCharCode(55296|l>>10,56320|l&1023))}}else a+=String.fromCharCode(l)}return a},pe=[],Ln=n=>{for(var e=0,a=0;a<n.length;++a){var r=n.charCodeAt(a);127>=r?e++:2047>=r?e+=2:55296<=r&&57343>=r?(e+=4,++a):e+=3}return e},me=(n,e,a,r)=>{if(b(typeof n=="string",`stringToUTF8Array expects a string (got ${typeof n})`),!(0<r))return 0;var l=a;r=a+r-1;for(var u=0;u<n.length;++u){var h=n.charCodeAt(u);if(55296<=h&&57343>=h){var _=n.charCodeAt(++u);h=65536+((h&1023)<<10)|_&1023}if(127>=h){if(a>=r)break;e[a++]=h}else{if(2047>=h){if(a+1>=r)break;e[a++]=192|h>>6}else{if(65535>=h){if(a+2>=r)break;e[a++]=224|h>>12}else{if(a+3>=r)break;1114111<h&&An("Invalid Unicode code point "+Hn(h)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),e[a++]=240|h>>18,e[a++]=128|h>>12&63}e[a++]=128|h>>6&63}e[a++]=128|h&63}}return e[a]=0,a-l};function Kn(n,e){var a=Array(Ln(n)+1);return n=me(n,a,0,a.length),e&&(a.length=n),a}var ge=[];function Je(n,e){ge[n]={input:[],output:[],K:e},_e(n,qt)}var qt={open(n){var e=ge[n.node.rdev];if(!e)throw new i.g(43);n.tty=e,n.seekable=!1},close(n){n.tty.K.fsync(n.tty)},fsync(n){n.tty.K.fsync(n.tty)},read(n,e,a,r){if(!n.tty||!n.tty.K.ra)throw new i.g(60);for(var l=0,u=0;u<r;u++){try{var h=n.tty.K.ra(n.tty)}catch{throw new i.g(29)}if(h===void 0&&l===0)throw new i.g(6);if(h==null)break;l++,e[a+u]=h}return l&&(n.node.timestamp=Date.now()),l},write(n,e,a,r){if(!n.tty||!n.tty.K.ia)throw new i.g(60);try{for(var l=0;l<r;l++)n.tty.K.ia(n.tty,e[a+l])}catch{throw new i.g(29)}return r&&(n.node.timestamp=Date.now()),l}},Kt={ra(){n:{if(!pe.length){var n=null;if(O){var e=Buffer.alloc(256),a=0,r=process.stdin.fd;try{a=ae.readSync(r,e)}catch(l){if(l.toString().includes("EOF"))a=0;else throw l}0<a?n=e.slice(0,a).toString("utf-8"):n=null}else typeof window<"u"&&typeof window.prompt=="function"?(n=window.prompt("Input: "),n!==null&&(n+=`
`)):typeof readline=="function"&&(n=readline(),n!==null&&(n+=`
`));if(!n){n=null;break n}pe=Kn(n,!0)}n=pe.shift()}return n},ia(n,e){e===null||e===10?(Rn(xn(n.output,0)),n.output=[]):e!=0&&n.output.push(e)},fsync(n){n.output&&0<n.output.length&&(Rn(xn(n.output,0)),n.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},Xt={ia(n,e){e===null||e===10?(W(xn(n.output,0)),n.output=[]):e!=0&&n.output.push(e)},fsync(n){n.output&&0<n.output.length&&(W(xn(n.output,0)),n.output=[])}},nt=()=>{z("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function et(n,e){var a=n.m?n.m.length:0;a>=e||(e=Math.max(e,a*(1048576>a?2:1.125)>>>0),a!=0&&(e=Math.max(e,256)),a=n.m,n.m=new Uint8Array(e),0<n.o&&n.m.set(a.subarray(0,n.o),0))}var L={G:null,s(){return L.createNode(null,"/",16895,0)},createNode(n,e,a,r){if((a&61440)===24576||i.isFIFO(a))throw new i.g(63);return L.G||(L.G={dir:{node:{C:L.h.C,v:L.h.v,lookup:L.h.lookup,J:L.h.J,rename:L.h.rename,unlink:L.h.unlink,rmdir:L.h.rmdir,readdir:L.h.readdir,symlink:L.h.symlink},stream:{D:L.l.D}},file:{node:{C:L.h.C,v:L.h.v},stream:{D:L.l.D,read:L.l.read,write:L.l.write,T:L.l.T,S:L.l.S,V:L.l.V}},link:{node:{C:L.h.C,v:L.h.v,readlink:L.h.readlink},stream:{}},na:{node:{C:L.h.C,v:L.h.v},stream:i.Da}}),a=i.createNode(n,e,a,r),X(a.mode)?(a.h=L.G.dir.node,a.l=L.G.dir.stream,a.m={}):i.isFile(a.mode)?(a.h=L.G.file.node,a.l=L.G.file.stream,a.o=0,a.m=null):(a.mode&61440)===40960?(a.h=L.G.link.node,a.l=L.G.link.stream):(a.mode&61440)===8192&&(a.h=L.G.na.node,a.l=L.G.na.stream),a.timestamp=Date.now(),n&&(n.m[e]=a,n.timestamp=a.timestamp),a},lb(n){return n.m?n.m.subarray?n.m.subarray(0,n.o):new Uint8Array(n.m):new Uint8Array(0)},h:{C(n){var e={};return e.dev=(n.mode&61440)===8192?n.id:1,e.ino=n.id,e.mode=n.mode,e.nlink=1,e.uid=0,e.gid=0,e.rdev=n.rdev,X(n.mode)?e.size=4096:i.isFile(n.mode)?e.size=n.o:(n.mode&61440)===40960?e.size=n.link.length:e.size=0,e.atime=new Date(n.timestamp),e.mtime=new Date(n.timestamp),e.ctime=new Date(n.timestamp),e.Ba=4096,e.blocks=Math.ceil(e.size/e.Ba),e},v(n,e){if(e.mode!==void 0&&(n.mode=e.mode),e.timestamp!==void 0&&(n.timestamp=e.timestamp),e.size!==void 0&&(e=e.size,n.o!=e))if(e==0)n.m=null,n.o=0;else{var a=n.m;n.m=new Uint8Array(e),a&&n.m.set(a.subarray(0,Math.min(e,n.o))),n.o=e}},lookup(){throw i.da[44]},J(n,e,a,r){return L.createNode(n,e,a,r)},rename(n,e,a){if(X(n.mode)){try{var r=ln(e,a)}catch{}if(r)for(var l in r.m)throw new i.g(55)}delete n.parent.m[n.name],n.parent.timestamp=Date.now(),n.name=a,e.m[a]=n,e.timestamp=n.parent.timestamp,n.parent=e},unlink(n,e){delete n.m[e],n.timestamp=Date.now()},rmdir(n,e){var a=ln(n,e),r;for(r in a.m)throw new i.g(55);delete n.m[e],n.timestamp=Date.now()},readdir(n){var e=[".",".."],a;for(a in n.m)n.m.hasOwnProperty(a)&&e.push(a);return e},symlink(n,e,a){return n=L.createNode(n,e,41471,0),n.link=a,n},readlink(n){if((n.mode&61440)!==40960)throw new i.g(28);return n.link}},l:{read(n,e,a,r,l){var u=n.node.m;if(l>=n.node.o)return 0;if(n=Math.min(n.node.o-l,r),b(0<=n),8<n&&u.subarray)e.set(u.subarray(l,l+n),a);else for(r=0;r<n;r++)e[a+r]=u[l+r];return n},write(n,e,a,r,l,u){if(b(!(e instanceof ArrayBuffer)),e.buffer===q.buffer&&(u=!1),!r)return 0;if(n=n.node,n.timestamp=Date.now(),e.subarray&&(!n.m||n.m.subarray)){if(u)return b(l===0,"canOwn must imply no weird position inside the file"),n.m=e.subarray(a,a+r),n.o=r;if(n.o===0&&l===0)return n.m=e.slice(a,a+r),n.o=r;if(l+r<=n.o)return n.m.set(e.subarray(a,a+r),l),r}if(et(n,l+r),n.m.subarray&&e.subarray)n.m.set(e.subarray(a,a+r),l);else for(u=0;u<r;u++)n.m[l+u]=e[a+u];return n.o=Math.max(n.o,l+r),r},D(n,e,a){if(a===1?e+=n.position:a===2&&i.isFile(n.node.mode)&&(e+=n.node.o),0>e)throw new i.g(28);return e},T(n,e,a){et(n.node,e+a),n.node.o=Math.max(n.node.o,e+a)},S(n,e,a,r,l){if(!i.isFile(n.node.mode))throw new i.g(43);if(n=n.node.m,l&2||n.buffer!==q.buffer){if((0<a||a+e<n.length)&&(n.subarray?n=n.subarray(a,a+e):n=Array.prototype.slice.call(n,a,a+e)),a=!0,e=nt(),!e)throw new i.g(48);q.set(n,e)}else a=!1,e=n.byteOffset;return{Ra:e,Aa:a}},V(n,e,a,r){return L.l.write(n,e,0,r,a,!1),0}}},Qt=(n,e,a)=>{var r=He(`al ${n}`);En(n,l=>{b(l,`Loading data file "${n}" failed (no arrayBuffer).`),e(new Uint8Array(l)),r&&qn(r)},()=>{if(a)a();else throw`Loading data file "${n}" failed.`}),r&&ce(r)},$t=[],Zt=(n,e,a,r)=>{typeof Browser<"u"&&Browser.R();var l=!1;return $t.forEach(u=>{!l&&u.canHandle(e)&&(u.handle(n,e,a,r),l=!0)}),l},be=(n,e)=>{var a=0;return n&&(a|=365),e&&(a|=146),a},Jt={0:"Success",1:"Arg list too long",2:"Permission denied",3:"Address already in use",4:"Address not available",5:"Address family not supported by protocol family",6:"No more processes",7:"Socket already connected",8:"Bad file number",9:"Trying to read unreadable message",10:"Mount device busy",11:"Operation canceled",12:"No children",13:"Connection aborted",14:"Connection refused",15:"Connection reset by peer",16:"File locking deadlock error",17:"Destination address required",18:"Math arg out of domain of func",19:"Quota exceeded",20:"File exists",21:"Bad address",22:"File too large",23:"Host is unreachable",24:"Identifier removed",25:"Illegal byte sequence",26:"Connection already in progress",27:"Interrupted system call",28:"Invalid argument",29:"I/O error",30:"Socket is already connected",31:"Is a directory",32:"Too many symbolic links",33:"Too many open files",34:"Too many links",35:"Message too long",36:"Multihop attempted",37:"File or path name too long",38:"Network interface is not configured",39:"Connection reset by network",40:"Network is unreachable",41:"Too many open files in system",42:"No buffer space available",43:"No such device",44:"No such file or directory",45:"Exec format error",46:"No record locks available",47:"The link has been severed",48:"Not enough core",49:"No message of desired type",50:"Protocol not available",51:"No space left on device",52:"Function not implemented",53:"Socket is not connected",54:"Not a directory",55:"Directory not empty",56:"State not recoverable",57:"Socket operation on non-socket",59:"Not a typewriter",60:"No such device or address",61:"Value too large for defined data type",62:"Previous owner died",63:"Not super-user",64:"Broken pipe",65:"Protocol error",66:"Unknown protocol",67:"Protocol wrong type for socket",68:"Math result not representable",69:"Read only file system",70:"Illegal seek",71:"No such process",72:"Stale file handle",73:"Connection timed out",74:"Text file busy",75:"Cross-device link",100:"Device not a stream",101:"Bad font file fmt",102:"Invalid slot",103:"Invalid request code",104:"No anode",105:"Block device required",106:"Channel number out of range",107:"Level 3 halted",108:"Level 3 reset",109:"Link number out of range",110:"Protocol driver not attached",111:"No CSI structure available",112:"Level 2 halted",113:"Invalid exchange",114:"Invalid request descriptor",115:"Exchange full",116:"No data (for no delay io)",117:"Timer expired",118:"Out of streams resources",119:"Machine is not on the network",120:"Package not installed",121:"The object is remote",122:"Advertise error",123:"Srmount error",124:"Communication error on send",125:"Cross mount point (not really error)",126:"Given log. name not unique",127:"f.d. invalid for this operation",128:"Remote address changed",129:"Can   access a needed shared lib",130:"Accessing a corrupted shared lib",131:".lib section in a.out corrupted",132:"Attempting to link in too many libs",133:"Attempting to exec a shared library",135:"Streams pipe error",136:"Too many users",137:"Socket type not supported",138:"Not supported",139:"Protocol family not supported",140:"Can't send after socket shutdown",141:"Too many references",142:"Host is down",148:"No medium (in tape drive)",156:"Level 2 not synchronized"},tt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},na=n=>n.replace(/\b_Z[\w\d_]+/g,function(e){return An("warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling"),e===e?e:e+" ["+e+"]"});function _e(n,e){i.pa[n]={l:e}}function X(n){return(n&61440)===16384}function ln(n,e){var a;if(a=(a=gn(n,"x"))?a:n.h.lookup?0:2)throw new i.g(a,n);for(a=i.F[ye(n.id,e)];a;a=a.N){var r=a.name;if(a.parent.id===n.id&&r===e)return a}return i.lookup(n,e)}function B(n,e={}){if(n=pn(n),!n)return{path:"",node:null};if(e=Object.assign({ba:!0,ka:0},e),8<e.ka)throw new i.g(32);n=n.split("/").filter(h=>!!h);for(var a=i.root,r="/",l=0;l<n.length;l++){var u=l===n.length-1;if(u&&e.parent)break;if(a=ln(a,n[l]),r=rn(r+"/"+n[l]),a.A&&(!u||u&&e.ba)&&(a=a.A.root),!u||e.B){for(u=0;(a.mode&61440)===40960;)if(a=i.readlink(r),r=pn(he(r),a),a=B(r,{ka:e.ka+1}).node,40<u++)throw new i.g(32)}}return{path:r,node:a}}function mn(n){for(var e;;){if(i.Z(n))return n=n.s.ua,e?n[n.length-1]!=="/"?`${n}/${e}`:n+e:n;e=e?`${n.name}/${e}`:n.name,n=n.parent}}function ye(n,e){for(var a=0,r=0;r<e.length;r++)a=(a<<5)-a+e.charCodeAt(r)|0;return(n+a>>>0)%i.F.length}function at(n){var e=ye(n.parent.id,n.name);n.N=i.F[e],i.F[e]=n}function Xn(n){var e=ye(n.parent.id,n.name);if(i.F[e]===n)i.F[e]=n.N;else for(e=i.F[e];e;){if(e.N===n){e.N=n.N;break}e=e.N}}function ot(n){var e=["r","w","rw"][n&3];return n&512&&(e+="w"),e}function gn(n,e){if(i.ta)return 0;if(!e.includes("r")||n.mode&292){if(e.includes("w")&&!(n.mode&146)||e.includes("x")&&!(n.mode&73))return 2}else return 2;return 0}function ve(n,e){try{return ln(n,e),20}catch{}return gn(n,"wx")}function Qn(n,e,a){try{var r=ln(n,e)}catch(l){return l.u}if(n=gn(n,"wx"))return n;if(a){if(!X(r.mode))return 54;if(i.Z(r)||mn(r)===i.cwd())return 10}else if(X(r.mode))return 31;return 0}function ea(){for(var n=0;n<=i.xa;n++)if(!i.streams[n])return n;throw new i.g(33)}function nn(n){if(n=i.qa(n),!n)throw new i.g(8);return n}function we(n,e=-1){return i.X||(i.X=function(){this.I={}},i.X.prototype={},Object.defineProperties(i.X.prototype,{object:{get(){return this.node},set(a){this.node=a}},flags:{get(){return this.I.flags},set(a){this.I.flags=a}},position:{get(){return this.I.position},set(a){this.I.position=a}}})),n=Object.assign(new i.X,n),e==-1&&(e=ea()),n.fd=e,i.streams[e]=n}function rt(n){var e=[];for(n=[n];n.length;){var a=n.pop();e.push(a),n.push.apply(n,a.U)}return e}function $n(n,e,a){return typeof a>"u"&&(a=e,e=438),i.J(n,e|8192,a)}function it(){i.g||(i.g=function(n,e){this.name="ErrnoError",this.node=e,this.Sa=function(a){this.u=a;for(var r in tt)if(tt[r]===a){this.code=r;break}},this.Sa(n),this.message=Jt[n],this.stack&&(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),this.stack=na(this.stack))},i.g.prototype=Error(),i.g.prototype.constructor=i.g,[44].forEach(n=>{i.da[n]=new i.g(n),i.da[n].stack="<generic error, no stack>"}))}function lt(n,e){try{var a=B(n,{B:!e});n=a.path}catch{}var r={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{a=B(n,{parent:!0}),r.Oa=!0,r.Qa=a.path,r.Pa=a.node,r.name=hn(n),a=B(n,{B:!e}),r.exists=!0,r.path=a.path,r.object=a.node,r.name=a.node.name,r.Z=a.path==="/"}catch(l){r.error=l.u}return r}function ta(n,e,a,r){return n=typeof n=="string"?n:mn(n),e=rn(n+"/"+e),i.create(e,be(a,r))}function Te(n){if(!(n.La||n.Ma||n.link||n.m)){if(typeof XMLHttpRequest<"u")throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(Tn)try{n.m=Kn(Tn(n.url),!0),n.o=n.m.length}catch{throw new i.g(29)}else throw Error("Cannot load without read() or XMLHttpRequest.")}}var i={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:"/",Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(n,e,a,r){return b(typeof n=="object"),n=new i.wa(n,e,a,r),at(n),n},Z(n){return n===n.parent},isFile(n){return(n&61440)===32768},isFIFO(n){return(n&61440)===4096},isSocket(n){return(n&49152)===49152},xa:4096,qa:n=>i.streams[n],Da:{open(n){n.l=i.Ga(n.node.rdev).l,n.l.open&&n.l.open(n)},D(){throw new i.g(70)}},ha:n=>n>>8,nb:n=>n&255,M:(n,e)=>n<<8|e,Ga:n=>i.pa[n],va(n,e){function a(h){return b(0<i.W),i.W--,e(h)}function r(h){if(h){if(!r.Ea)return r.Ea=!0,a(h)}else++u>=l.length&&a(null)}typeof n=="function"&&(e=n,n=!1),i.W++,1<i.W&&W(`warning: ${i.W} FS.syncfs operations in flight at once, probably just doing extra work`);var l=rt(i.root.s),u=0;l.forEach(h=>{if(!h.type.va)return r(null);h.type.va(h,n,r)})},s(n,e,a){if(typeof n=="string")throw n;var r=a==="/",l=!a;if(r&&i.root)throw new i.g(10);if(!r&&!l){var u=B(a,{ba:!1});if(a=u.path,u=u.node,u.A)throw new i.g(10);if(!X(u.mode))throw new i.g(54)}return e={type:n,rb:e,ua:a,U:[]},n=n.s(e),n.s=e,e.root=n,r?i.root=n:u&&(u.A=e,u.s&&u.s.U.push(e)),n},xb(n){if(n=B(n,{ba:!1}),!n.node.A)throw new i.g(28);n=n.node;var e=n.A,a=rt(e);Object.keys(i.F).forEach(r=>{for(r=i.F[r];r;){var l=r.N;a.includes(r.s)&&Xn(r),r=l}}),n.A=null,e=n.s.U.indexOf(e),b(e!==-1),n.s.U.splice(e,1)},lookup(n,e){return n.h.lookup(n,e)},J(n,e,a){var r=B(n,{parent:!0}).node;if(n=hn(n),!n||n==="."||n==="..")throw new i.g(28);var l=ve(r,n);if(l)throw new i.g(l);if(!r.h.J)throw new i.g(63);return r.h.J(r,n,e,a)},create(n,e){return i.J(n,(e!==void 0?e:438)&4095|32768,0)},mkdir(n,e){return i.J(n,(e!==void 0?e:511)&1023|16384,0)},ob(n,e){n=n.split("/");for(var a="",r=0;r<n.length;++r)if(n[r]){a+="/"+n[r];try{i.mkdir(a,e)}catch(l){if(l.u!=20)throw l}}},symlink(n,e){if(!pn(n))throw new i.g(44);var a=B(e,{parent:!0}).node;if(!a)throw new i.g(44);e=hn(e);var r=ve(a,e);if(r)throw new i.g(r);if(!a.h.symlink)throw new i.g(63);return a.h.symlink(a,e,n)},rename(n,e){var a=he(n),r=he(e),l=hn(n),u=hn(e),h=B(n,{parent:!0}),_=h.node;if(h=B(e,{parent:!0}),h=h.node,!_||!h)throw new i.g(44);if(_.s!==h.s)throw new i.g(75);var x=ln(_,l);if(n=$e(n,r),n.charAt(0)!==".")throw new i.g(28);if(n=$e(e,a),n.charAt(0)!==".")throw new i.g(55);try{var y=ln(h,u)}catch{}if(x!==y){if(e=X(x.mode),l=Qn(_,l,e))throw new i.g(l);if(l=y?Qn(h,u,e):ve(h,u))throw new i.g(l);if(!_.h.rename)throw new i.g(63);if(x.A||y&&y.A)throw new i.g(10);if(h!==_&&(l=gn(_,"w")))throw new i.g(l);Xn(x);try{_.h.rename(x,h,u)}catch(A){throw A}finally{at(x)}}},rmdir(n){var e=B(n,{parent:!0}).node;n=hn(n);var a=ln(e,n),r=Qn(e,n,!0);if(r)throw new i.g(r);if(!e.h.rmdir)throw new i.g(63);if(a.A)throw new i.g(10);e.h.rmdir(e,n),Xn(a)},readdir(n){if(n=B(n,{B:!0}).node,!n.h.readdir)throw new i.g(54);return n.h.readdir(n)},unlink(n){var e=B(n,{parent:!0}).node;if(!e)throw new i.g(44);n=hn(n);var a=ln(e,n),r=Qn(e,n,!1);if(r)throw new i.g(r);if(!e.h.unlink)throw new i.g(63);if(a.A)throw new i.g(10);e.h.unlink(e,n),Xn(a)},readlink(n){if(n=B(n).node,!n)throw new i.g(44);if(!n.h.readlink)throw new i.g(28);return pn(mn(n.parent),n.h.readlink(n))},stat(n,e){if(n=B(n,{B:!e}).node,!n)throw new i.g(44);if(!n.h.C)throw new i.g(63);return n.h.C(n)},lstat(n){return i.stat(n,!0)},chmod(n,e,a){if(n=typeof n=="string"?B(n,{B:!a}).node:n,!n.h.v)throw new i.g(63);n.h.v(n,{mode:e&4095|n.mode&-4096,timestamp:Date.now()})},lchmod(n,e){i.chmod(n,e,!0)},fchmod(n,e){n=nn(n),i.chmod(n.node,e)},chown(n,e,a,r){if(n=typeof n=="string"?B(n,{B:!r}).node:n,!n.h.v)throw new i.g(63);n.h.v(n,{timestamp:Date.now()})},lchown(n,e,a){i.chown(n,e,a,!0)},fchown(n,e,a){n=nn(n),i.chown(n.node,e,a)},truncate(n,e){if(0>e)throw new i.g(28);if(n=typeof n=="string"?B(n,{B:!0}).node:n,!n.h.v)throw new i.g(63);if(X(n.mode))throw new i.g(31);if(!i.isFile(n.mode))throw new i.g(28);var a=gn(n,"w");if(a)throw new i.g(a);n.h.v(n,{size:e,timestamp:Date.now()})},kb(n,e){if(n=nn(n),(n.flags&2097155)===0)throw new i.g(28);i.truncate(n.node,e)},yb(n,e,a){n=B(n,{B:!0}).node,n.h.v(n,{timestamp:Math.max(e,a)})},open(n,e,a){if(n==="")throw new i.g(44);if(typeof e=="string"){var r={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[e];if(typeof r>"u")throw Error(`Unknown file open mode: ${e}`);e=r}if(a=e&64?(typeof a>"u"?438:a)&4095|32768:0,typeof n=="object")var l=n;else{n=rn(n);try{l=B(n,{B:!(e&131072)}).node}catch{}}if(r=!1,e&64)if(l){if(e&128)throw new i.g(20)}else l=i.J(n,a,0),r=!0;if(!l)throw new i.g(44);if((l.mode&61440)===8192&&(e&=-513),e&65536&&!X(l.mode))throw new i.g(54);if(!r&&(a=l?(l.mode&61440)===40960?32:X(l.mode)&&(ot(e)!=="r"||e&512)?31:gn(l,ot(e)):44))throw new i.g(a);return e&512&&!r&&i.truncate(l,0),e&=-131713,l=we({node:l,path:mn(l),flags:e,seekable:!0,position:0,l:l.l,Xa:[],error:!1}),l.l.open&&l.l.open(l),!o.logReadFiles||e&1||(i.ja||(i.ja={}),n in i.ja||(i.ja[n]=1)),l},close(n){if(n.fd===null)throw new i.g(8);n.ea&&(n.ea=null);try{n.l.close&&n.l.close(n)}catch(e){throw e}finally{i.streams[n.fd]=null}n.fd=null},D(n,e,a){if(n.fd===null)throw new i.g(8);if(!n.seekable||!n.l.D)throw new i.g(70);if(a!=0&&a!=1&&a!=2)throw new i.g(28);return n.position=n.l.D(n,e,a),n.Xa=[],n.position},read(n,e,a,r,l){if(b(0<=a),0>r||0>l)throw new i.g(28);if(n.fd===null)throw new i.g(8);if((n.flags&2097155)===1)throw new i.g(8);if(X(n.node.mode))throw new i.g(31);if(!n.l.read)throw new i.g(28);var u=typeof l<"u";if(!u)l=n.position;else if(!n.seekable)throw new i.g(70);return e=n.l.read(n,e,a,r,l),u||(n.position+=e),e},write(n,e,a,r,l,u){if(b(0<=a),0>r||0>l)throw new i.g(28);if(n.fd===null)throw new i.g(8);if((n.flags&2097155)===0)throw new i.g(8);if(X(n.node.mode))throw new i.g(31);if(!n.l.write)throw new i.g(28);n.seekable&&n.flags&1024&&i.D(n,0,2);var h=typeof l<"u";if(!h)l=n.position;else if(!n.seekable)throw new i.g(70);return e=n.l.write(n,e,a,r,l,u),h||(n.position+=e),e},T(n,e,a){if(n.fd===null)throw new i.g(8);if(0>e||0>=a)throw new i.g(28);if((n.flags&2097155)===0)throw new i.g(8);if(!i.isFile(n.node.mode)&&!X(n.node.mode))throw new i.g(43);if(!n.l.T)throw new i.g(138);n.l.T(n,e,a)},S(n,e,a,r,l){if((r&2)!==0&&(l&2)===0&&(n.flags&2097155)!==2)throw new i.g(2);if((n.flags&2097155)===1)throw new i.g(2);if(!n.l.S)throw new i.g(43);return n.l.S(n,e,a,r,l)},V(n,e,a,r,l){return b(0<=a),n.l.V?n.l.V(n,e,a,r,l):0},qb:()=>0,fa(n,e,a){if(!n.l.fa)throw new i.g(59);return n.l.fa(n,e,a)},readFile(n,e={}){if(e.flags=e.flags||0,e.encoding=e.encoding||"binary",e.encoding!=="utf8"&&e.encoding!=="binary")throw Error(`Invalid encoding type "${e.encoding}"`);var a,r=i.open(n,e.flags);n=i.stat(n).size;var l=new Uint8Array(n);return i.read(r,l,0,n,0),e.encoding==="utf8"?a=xn(l,0):e.encoding==="binary"&&(a=l),i.close(r),a},writeFile(n,e,a={}){if(a.flags=a.flags||577,n=i.open(n,a.flags,a.mode),typeof e=="string"){var r=new Uint8Array(Ln(e)+1);e=me(e,r,0,r.length),i.write(n,r,0,e,void 0,a.Ca)}else if(ArrayBuffer.isView(e))i.write(n,e,0,e.byteLength,void 0,a.Ca);else throw Error("Unsupported data type");i.close(n)},cwd:()=>i.oa,chdir(n){if(n=B(n,{B:!0}),n.node===null)throw new i.g(44);if(!X(n.node.mode))throw new i.g(54);var e=gn(n.node,"x");if(e)throw new i.g(e);i.oa=n.path},R(n,e,a){b(!i.R.Y,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),i.R.Y=!0,it(),o.stdin=n||o.stdin,o.stdout=e||o.stdout,o.stderr=a||o.stderr,o.stdin?i.L("/dev","stdin",o.stdin):i.symlink("/dev/tty","/dev/stdin"),o.stdout?i.L("/dev","stdout",null,o.stdout):i.symlink("/dev/tty","/dev/stdout"),o.stderr?i.L("/dev","stderr",null,o.stderr):i.symlink("/dev/tty1","/dev/stderr"),n=i.open("/dev/stdin",0),e=i.open("/dev/stdout",1),a=i.open("/dev/stderr",1),b(n.fd===0,`invalid handle for stdin (${n.fd})`),b(e.fd===1,`invalid handle for stdout (${e.fd})`),b(a.fd===2,`invalid handle for stderr (${a.fd})`)},sb(){i.R.Y=!1,gt(0);for(var n=0;n<i.streams.length;n++){var e=i.streams[n];e&&i.close(e)}},jb(n,e){return n=lt(n,e),n.exists?n.object:null},hb(n,e){for(n=typeof n=="string"?n:mn(n),e=e.split("/").reverse();e.length;){var a=e.pop();if(a){var r=rn(n+"/"+a);try{i.mkdir(r)}catch{}n=r}}return r},L(n,e,a,r){n=Bt(typeof n=="string"?n:mn(n),e),e=be(!!a,!!r),i.L.ha||(i.L.ha=64);var l=i.M(i.L.ha++,0);return _e(l,{open(u){u.seekable=!1},close(){r&&r.buffer&&r.buffer.length&&r(10)},read(u,h,_,x){for(var y=0,A=0;A<x;A++){try{var T=a()}catch{throw new i.g(29)}if(T===void 0&&y===0)throw new i.g(6);if(T==null)break;y++,h[_+A]=T}return y&&(u.node.timestamp=Date.now()),y},write(u,h,_,x){for(var y=0;y<x;y++)try{r(h[_+y])}catch{throw new i.g(29)}return x&&(u.node.timestamp=Date.now()),y}}),$n(n,e,l)},fb(n,e,a,r,l){function u(){this.ga=!1,this.I=[]}function h(T,j,f,I,k){if(T=T.node.m,k>=T.length)return 0;if(I=Math.min(T.length-k,I),b(0<=I),T.slice)for(var M=0;M<I;M++)j[f+M]=T[k+M];else for(M=0;M<I;M++)j[f+M]=T.get(k+M);return I}if(u.prototype.get=function(T){if(!(T>this.length-1||0>T)){var j=T%this.chunkSize;return this.sa(T/this.chunkSize|0)[j]}},u.prototype.Ha=function(T){this.sa=T},u.prototype.ma=function(){var T=new XMLHttpRequest;if(T.open("HEAD",a,!1),T.send(null),!(200<=T.status&&300>T.status||T.status===304))throw Error("Couldn't load "+a+". Status: "+T.status);var j=Number(T.getResponseHeader("Content-length")),f,I=(f=T.getResponseHeader("Accept-Ranges"))&&f==="bytes";T=(f=T.getResponseHeader("Content-Encoding"))&&f==="gzip";var k=1048576;I||(k=j);var M=this;M.Ha(K=>{var en=K*k,tn=(K+1)*k-1;if(tn=Math.min(tn,j-1),typeof M.I[K]>"u"){var Ae=M.I;if(en>tn)throw Error("invalid range ("+en+", "+tn+") or no bytes requested!");if(tn>j-1)throw Error("only "+j+" bytes available! programmer error!");var Z=new XMLHttpRequest;if(Z.open("GET",a,!1),j!==k&&Z.setRequestHeader("Range","bytes="+en+"-"+tn),Z.responseType="arraybuffer",Z.overrideMimeType&&Z.overrideMimeType("text/plain; charset=x-user-defined"),Z.send(null),!(200<=Z.status&&300>Z.status||Z.status===304))throw Error("Couldn't load "+a+". Status: "+Z.status);en=Z.response!==void 0?new Uint8Array(Z.response||[]):Kn(Z.responseText||"",!0),Ae[K]=en}if(typeof M.I[K]>"u")throw Error("doXHR failed!");return M.I[K]}),(T||!j)&&(k=j=1,k=j=this.sa(0).length,Rn("LazyFiles on gzip forces download of the whole file when length is accessed")),this.za=j,this.ya=k,this.ga=!0},typeof XMLHttpRequest<"u"){if(!P)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var _=new u;Object.defineProperties(_,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var x=void 0}else x=a,_=void 0;var y=ta(n,e,r,l);_?y.m=_:x&&(y.m=null,y.url=x),Object.defineProperties(y,{o:{get:function(){return this.m.length}}});var A={};return Object.keys(y.l).forEach(T=>{var j=y.l[T];A[T]=function(){return Te(y),j.apply(null,arguments)}}),A.read=(T,j,f,I,k)=>(Te(y),h(T,j,f,I,k)),A.S=(T,j,f)=>{Te(y);var I=nt();if(!I)throw new i.g(48);return h(T,q,I,j,f),{Ra:I,Aa:!0}},y.l=A,y},Ya(){z("FS.absolutePath has been removed; use PATH_FS.resolve instead")},eb(){z("FS.createFolder has been removed; use FS.mkdir instead")},gb(){z("FS.createLink has been removed; use FS.symlink instead")},mb(){z("FS.joinPath has been removed; use PATH.join instead")},pb(){z("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},vb(){z("FS.standardizePath has been removed; use PATH.normalize instead")}},an=n=>(b(typeof n=="number",`UTF8ToString expects a number (got ${typeof n})`),n?xn(Bn,n):"");function Vn(n,e){if(e.charAt(0)==="/")return e;if(n=n===-100?i.cwd():nn(n).path,e.length==0)throw new i.g(44);return rn(n+"/"+e)}var Nn=void 0;function sn(){b(Nn!=null);var n=w[+Nn>>2];return Nn+=4,n}var Zn=(n,e,a)=>(b(typeof a=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),me(n,Bn,e,a)),On=n=>n%4===0&&(n%100!==0||n%400===0),st=[0,31,60,91,121,152,182,213,244,274,305,335],dt=[0,31,59,90,120,151,181,212,243,273,304,334],Ee=n=>{var e=Ln(n)+1,a=oa(e);return a&&Zn(n,a,e),a},Jn={},ut=()=>{if(!Se){var n={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:v||"./this.program"},e;for(e in Jn)Jn[e]===void 0?delete n[e]:n[e]=Jn[e];var a=[];for(e in n)a.push(`${e}=${n[e]}`);Se=a}return Se},Se,ct=[31,29,31,30,31,30,31,31,30,31,30,31],ft=[31,28,31,30,31,30,31,31,30,31,30,31],ht=(n,e)=>{b(0<=n.length,"writeArrayToMemory array must have a length (should be an array or typed array)"),q.set(n,e)},bn=[],$,ke=n=>{var e=bn[n];return e||(n>=bn.length&&(bn.length=n+1),bn[n]=e=$.get(n)),b($.get(n)==e,"JavaScript-side Wasm function table mirror is out of date!"),e},aa=n=>{var e=o["_"+n];return b(e,"Cannot call unknown function "+n+", make sure it is exported"),e},_n,Re=[];function pt(n,e,a,r){n||=this,this.parent=n,this.s=n.s,this.A=null,this.id=i.Na++,this.name=e,this.mode=a,this.h={},this.l={},this.rdev=r}Object.defineProperties(pt.prototype,{read:{get:function(){return(this.mode&365)===365},set:function(n){n?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)===146},set:function(n){n?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return X(this.mode)}},La:{get:function(){return(this.mode&61440)===8192}}}),i.wa=pt,i.ib=(n,e,a,r,l,u,h,_,x,y)=>{function A(f){function I(k){if(y&&y(),!_){var M=n,K=e;if(M&&(M=typeof M=="string"?M:mn(M),K=e?rn(M+"/"+e):M),M=be(r,l),K=i.create(K,M),k){if(typeof k=="string"){for(var en=Array(k.length),tn=0,Ae=k.length;tn<Ae;++tn)en[tn]=k.charCodeAt(tn);k=en}i.chmod(K,M|146),en=i.open(K,577),i.write(en,k,0,k.length,0,x),i.close(en),i.chmod(K,M)}}u&&u(),qn(j)}Zt(f,T,I,()=>{h&&h(),qn(j)})||I(f)}var T=e?pn(rn(n+"/"+e)):n,j=He(`cp ${T}`);ce(j),typeof a=="string"?Qt(a,f=>A(f),h):A(a)},it(),i.F=Array(4096),i.s(L,{},"/"),i.mkdir("/tmp"),i.mkdir("/home"),i.mkdir("/home/web_user"),(function(){i.mkdir("/dev"),_e(i.M(1,3),{read:()=>0,write:(r,l,u,h)=>h}),$n("/dev/null",i.M(1,3)),Je(i.M(5,0),Kt),Je(i.M(6,0),Xt),$n("/dev/tty",i.M(5,0)),$n("/dev/tty1",i.M(6,0));var n=new Uint8Array(1024),e=0,a=()=>(e===0&&(e=Qe(n).byteLength),n[--e]);i.L("/dev","random",a),i.L("/dev","urandom",a),i.mkdir("/dev/shm"),i.mkdir("/dev/shm/tmp")})(),(function(){i.mkdir("/proc");var n=i.mkdir("/proc/self");i.mkdir("/proc/self/fd"),i.s({s(){var e=i.createNode(n,"fd",16895,73);return e.h={lookup(a,r){var l=nn(+r);return a={parent:null,s:{ua:"fake"},h:{readlink:()=>l.path}},a.parent=a}},e}},{},"/proc/self/fd")})(),i.Fa={MEMFS:L};var mt={__syscall_dup3:function(n,e,a){try{var r=nn(n);if(b(!a),r.fd===e)return-28;var l=i.qa(e);return l&&i.close(l),we(r,e).fd}catch(u){if(typeof i>"u"||u.name!=="ErrnoError")throw u;return-u.u}},__syscall_fcntl64:function(n,e,a){Nn=a;try{var r=nn(n);switch(e){case 0:var l=sn();if(0>l)return-28;for(;i.streams[l];)l++;return we(r,l).fd;case 1:case 2:return 0;case 3:return r.flags;case 4:return l=sn(),r.flags|=l,0;case 5:return l=sn(),In[l+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return w[Ie()>>2]=28,-1;default:return-28}}catch(u){if(typeof i>"u"||u.name!=="ErrnoError")throw u;return-u.u}},__syscall_ioctl:function(n,e,a){Nn=a;try{var r=nn(n);switch(e){case 21509:return r.tty?0:-59;case 21505:if(!r.tty)return-59;if(r.tty.K.Ia){n=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var l=sn();w[l>>2]=25856,w[l+4>>2]=5,w[l+8>>2]=191,w[l+12>>2]=35387;for(var u=0;32>u;u++)q[l+u+17>>0]=n[u]||0}return 0;case 21510:case 21511:case 21512:return r.tty?0:-59;case 21506:case 21507:case 21508:if(!r.tty)return-59;if(r.tty.K.Ja)for(l=sn(),n=[],u=0;32>u;u++)n.push(q[l+u+17>>0]);return 0;case 21519:return r.tty?(l=sn(),w[l>>2]=0):-59;case 21520:return r.tty?-28:-59;case 21531:return l=sn(),i.fa(r,e,l);case 21523:return r.tty?(r.tty.K.Ka&&(u=[24,80],l=sn(),In[l>>1]=u[0],In[l+2>>1]=u[1]),0):-59;case 21524:return r.tty?0:-59;case 21515:return r.tty?0:-59;default:return-28}}catch(h){if(typeof i>"u"||h.name!=="ErrnoError")throw h;return-h.u}},__syscall_openat:function(n,e,a,r){Nn=r;try{e=an(e),e=Vn(n,e);var l=r?sn():0;return i.open(e,a,l).fd}catch(u){if(typeof i>"u"||u.name!=="ErrnoError")throw u;return-u.u}},__syscall_readlinkat:function(n,e,a,r){try{if(e=an(e),e=Vn(n,e),0>=r)return-28;var l=i.readlink(e),u=Math.min(r,Ln(l)),h=q[a+u];return Zn(l,a,r+1),q[a+u]=h,u}catch(_){if(typeof i>"u"||_.name!=="ErrnoError")throw _;return-_.u}},__syscall_renameat:function(n,e,a,r){try{return e=an(e),r=an(r),e=Vn(n,e),r=Vn(a,r),i.rename(e,r),0}catch(l){if(typeof i>"u"||l.name!=="ErrnoError")throw l;return-l.u}},__syscall_rmdir:function(n){try{return n=an(n),i.rmdir(n),0}catch(e){if(typeof i>"u"||e.name!=="ErrnoError")throw e;return-e.u}},__syscall_unlinkat:function(n,e,a){try{return e=an(e),e=Vn(n,e),a===0?i.unlink(e):a===512?i.rmdir(e):z("Invalid flags passed to unlinkat"),0}catch(r){if(typeof i>"u"||r.name!=="ErrnoError")throw r;return-r.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(n,e){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),n=new Date(1e3*n),w[e>>2]=n.getUTCSeconds(),w[e+4>>2]=n.getUTCMinutes(),w[e+8>>2]=n.getUTCHours(),w[e+12>>2]=n.getUTCDate(),w[e+16>>2]=n.getUTCMonth(),w[e+20>>2]=n.getUTCFullYear()-1900,w[e+24>>2]=n.getUTCDay(),w[e+28>>2]=(n.getTime()-Date.UTC(n.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(n,e){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),n=new Date(1e3*n),w[e>>2]=n.getSeconds(),w[e+4>>2]=n.getMinutes(),w[e+8>>2]=n.getHours(),w[e+12>>2]=n.getDate(),w[e+16>>2]=n.getMonth(),w[e+20>>2]=n.getFullYear()-1900,w[e+24>>2]=n.getDay(),w[e+28>>2]=(On(n.getFullYear())?st:dt)[n.getMonth()]+n.getDate()-1|0,w[e+36>>2]=-(60*n.getTimezoneOffset());var a=new Date(n.getFullYear(),6,1).getTimezoneOffset(),r=new Date(n.getFullYear(),0,1).getTimezoneOffset();w[e+32>>2]=(a!=r&&n.getTimezoneOffset()==Math.min(r,a))|0},_mktime_js:function(n){var e=new Date(w[n+20>>2]+1900,w[n+16>>2],w[n+12>>2],w[n+8>>2],w[n+4>>2],w[n>>2],0),a=w[n+32>>2],r=e.getTimezoneOffset(),l=new Date(e.getFullYear(),6,1).getTimezoneOffset(),u=new Date(e.getFullYear(),0,1).getTimezoneOffset(),h=Math.min(u,l);return 0>a?w[n+32>>2]=+(l!=u&&h==r):0<a!=(h==r)&&(l=Math.max(u,l),e.setTime(e.getTime()+6e4*((0<a?h:l)-r))),w[n+24>>2]=e.getDay(),w[n+28>>2]=(On(e.getFullYear())?st:dt)[e.getMonth()]+e.getDate()-1|0,w[n>>2]=e.getSeconds(),w[n+4>>2]=e.getMinutes(),w[n+8>>2]=e.getHours(),w[n+12>>2]=e.getDate(),w[n+16>>2]=e.getMonth(),w[n+20>>2]=e.getYear(),n=e.getTime(),isNaN(n)?(w[Ie()>>2]=61,n=-1):n/=1e3,BigInt(n)},_tzset_js:(n,e,a)=>{function r(x){return(x=x.toTimeString().match(/\(([A-Za-z ]+)\)$/))?x[1]:"GMT"}var l=new Date().getFullYear(),u=new Date(l,0,1),h=new Date(l,6,1);l=u.getTimezoneOffset();var _=h.getTimezoneOffset();V[n>>2]=60*Math.max(l,_),w[e>>2]=+(l!=_),n=r(u),e=r(h),n=Ee(n),e=Ee(e),_<l?(V[a>>2]=n,V[a+4>>2]=e):(V[a>>2]=e,V[a+4>>2]=n)},abort:()=>{z("native code called abort()")},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:n=>{var e=Bn.length;if(n>>>=0,b(n>e),2147483648<n)return W(`Cannot enlarge memory, requested ${n} bytes, but the limit is ${2147483648} bytes!`),!1;for(var a=1;4>=a;a*=2){var r=e*(1+.2/a);r=Math.min(r,n+100663296);var l=Math;r=Math.max(n,r),l=l.min.call(l,2147483648,r+(65536-r%65536)%65536);n:{r=l;var u=Mn.buffer,h=(r-u.byteLength+65535)/65536;try{Mn.grow(h),Fe();var _=1;break n}catch(x){W(`growMemory: Attempted to grow heap from ${u.byteLength} bytes to ${r} bytes, but got error: ${x}`)}_=void 0}if(_)return!0}return W(`Failed to grow the heap from ${e} bytes to ${l} bytes, not enough memory!`),!1},environ_get:(n,e)=>{var a=0;return ut().forEach((r,l)=>{var u=e+a;for(l=V[n+4*l>>2]=u,u=0;u<r.length;++u)b(r.charCodeAt(u)===(r.charCodeAt(u)&255)),q[l++>>0]=r.charCodeAt(u);q[l>>0]=0,a+=r.length+1}),0},environ_sizes_get:(n,e)=>{var a=ut();V[n>>2]=a.length;var r=0;return a.forEach(l=>r+=l.length+1),V[e>>2]=r,0},exit:n=>{la(),Fn=!0,C(n,new Ke(n))},fd_close:function(n){try{var e=nn(n);return i.close(e),0}catch(a){if(typeof i>"u"||a.name!=="ErrnoError")throw a;return a.u}},fd_read:function(n,e,a,r){try{n:{var l=nn(n);n=e;for(var u,h=e=0;h<a;h++){var _=V[n>>2],x=V[n+4>>2];n+=8;var y=i.read(l,q,_,x,u);if(0>y){var A=-1;break n}if(e+=y,y<x)break;typeof u<"u"&&(u+=y)}A=e}return V[r>>2]=A,0}catch(T){if(typeof i>"u"||T.name!=="ErrnoError")throw T;return T.u}},fd_seek:function(n,e,a,r){e=-9007199254740992>e||9007199254740992<e?NaN:Number(e);try{if(isNaN(e))return 61;var l=nn(n);return i.D(l,e,a),Yn[r>>3]=BigInt(l.position),l.ea&&e===0&&a===0&&(l.ea=null),0}catch(u){if(typeof i>"u"||u.name!=="ErrnoError")throw u;return u.u}},fd_write:function(n,e,a,r){try{n:{var l=nn(n);n=e;for(var u,h=e=0;h<a;h++){var _=V[n>>2],x=V[n+4>>2];n+=8;var y=i.write(l,q,_,x,u);if(0>y){var A=-1;break n}e+=y,typeof u<"u"&&(u+=y)}A=e}return V[r>>2]=A,0}catch(T){if(typeof i>"u"||T.name!=="ErrnoError")throw T;return T.u}},invoke_vii:ia,strftime:(n,e,a,r)=>{function l(f,I,k){for(f=typeof f=="number"?f.toString():f||"";f.length<I;)f=k[0]+f;return f}function u(f,I){return l(f,I,"0")}function h(f,I){function k(K){return 0>K?-1:0<K?1:0}var M;return(M=k(f.getFullYear()-I.getFullYear()))===0&&(M=k(f.getMonth()-I.getMonth()))===0&&(M=k(f.getDate()-I.getDate())),M}function _(f){switch(f.getDay()){case 0:return new Date(f.getFullYear()-1,11,29);case 1:return f;case 2:return new Date(f.getFullYear(),0,3);case 3:return new Date(f.getFullYear(),0,2);case 4:return new Date(f.getFullYear(),0,1);case 5:return new Date(f.getFullYear()-1,11,31);case 6:return new Date(f.getFullYear()-1,11,30)}}function x(f){var I=f.O;for(f=new Date(new Date(f.P+1900,0,1).getTime());0<I;){var k=f.getMonth(),M=(On(f.getFullYear())?ct:ft)[k];if(I>M-f.getDate())I-=M-f.getDate()+1,f.setDate(1),11>k?f.setMonth(k+1):(f.setMonth(0),f.setFullYear(f.getFullYear()+1));else{f.setDate(f.getDate()+I);break}}return k=new Date(f.getFullYear()+1,0,4),I=_(new Date(f.getFullYear(),0,4)),k=_(k),0>=h(I,f)?0>=h(k,f)?f.getFullYear()+1:f.getFullYear():f.getFullYear()-1}var y=V[r+40>>2];r={Va:w[r>>2],Ua:w[r+4>>2],$:w[r+8>>2],la:w[r+12>>2],aa:w[r+16>>2],P:w[r+20>>2],H:w[r+24>>2],O:w[r+28>>2],wb:w[r+32>>2],Ta:w[r+36>>2],Wa:y?an(y):""},a=an(a),y={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var A in y)a=a.replace(new RegExp(A,"g"),y[A]);var T="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),j="January February March April May June July August September October November December".split(" ");y={"%a":f=>T[f.H].substring(0,3),"%A":f=>T[f.H],"%b":f=>j[f.aa].substring(0,3),"%B":f=>j[f.aa],"%C":f=>u((f.P+1900)/100|0,2),"%d":f=>u(f.la,2),"%e":f=>l(f.la,2," "),"%g":f=>x(f).toString().substring(2),"%G":f=>x(f),"%H":f=>u(f.$,2),"%I":f=>(f=f.$,f==0?f=12:12<f&&(f-=12),u(f,2)),"%j":f=>{for(var I=0,k=0;k<=f.aa-1;I+=(On(f.P+1900)?ct:ft)[k++]);return u(f.la+I,3)},"%m":f=>u(f.aa+1,2),"%M":f=>u(f.Ua,2),"%n":()=>`
`,"%p":f=>0<=f.$&&12>f.$?"AM":"PM","%S":f=>u(f.Va,2),"%t":()=>"	","%u":f=>f.H||7,"%U":f=>u(Math.floor((f.O+7-f.H)/7),2),"%V":f=>{var I=Math.floor((f.O+7-(f.H+6)%7)/7);if(2>=(f.H+371-f.O-2)%7&&I++,I)I==53&&(k=(f.H+371-f.O)%7,k==4||k==3&&On(f.P)||(I=1));else{I=52;var k=(f.H+7-f.O-1)%7;(k==4||k==5&&On(f.P%400-1))&&I++}return u(I,2)},"%w":f=>f.H,"%W":f=>u(Math.floor((f.O+7-(f.H+6)%7)/7),2),"%y":f=>(f.P+1900).toString().substring(2),"%Y":f=>f.P+1900,"%z":f=>{f=f.Ta;var I=0<=f;return f=Math.abs(f)/60,(I?"+":"-")+("0000"+(f/60*100+f%60)).slice(-4)},"%Z":f=>f.Wa,"%%":()=>"%"},a=a.replace(/%%/g,"\0\0");for(A in y)a.includes(A)&&(a=a.replace(new RegExp(A,"g"),y[A](r)));return a=a.replace(/\0\0/g,"%"),A=Kn(a,!1),A.length>e?0:(ht(A,n),A.length-1)},system:n=>{if(O){if(!n)return 1;if(n=an(n),!n.length)return 0;n=kn("child_process").ub(n,[],{tb:!0,stdio:"inherit"});var e=(a,r)=>a<<8|r;return n.status===null?e(0,(a=>{switch(a){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15}return 2})(n.signal)):n.status<<8|0}return n?(w[Ie()>>2]=52,-1):0}},yn=(function(){var n={env:mt,wasi_snapshot_preview1:mt};ce("wasm-instantiate");var e=o;return Wt(n,function(a){b(o===e,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),e=null,yn=a.instance.exports,Mn=yn.memory,b(Mn,"memory not found in wasm exports"),Fe(),$=yn.__indirect_function_table,b($,"table not found in wasm exports"),de.unshift(yn.__wasm_call_ctors),qn("wasm-instantiate")}).catch(s),{}})();o._lua_checkstack=c("lua_checkstack"),o._lua_xmove=c("lua_xmove"),o._lua_atpanic=c("lua_atpanic"),o._lua_version=c("lua_version"),o._lua_absindex=c("lua_absindex"),o._lua_gettop=c("lua_gettop"),o._lua_settop=c("lua_settop"),o._lua_closeslot=c("lua_closeslot"),o._lua_rotate=c("lua_rotate"),o._lua_copy=c("lua_copy"),o._lua_pushvalue=c("lua_pushvalue"),o._lua_type=c("lua_type"),o._lua_typename=c("lua_typename"),o._lua_iscfunction=c("lua_iscfunction"),o._lua_isinteger=c("lua_isinteger"),o._lua_isnumber=c("lua_isnumber"),o._lua_isstring=c("lua_isstring"),o._lua_isuserdata=c("lua_isuserdata"),o._lua_rawequal=c("lua_rawequal"),o._lua_arith=c("lua_arith"),o._lua_compare=c("lua_compare"),o._lua_stringtonumber=c("lua_stringtonumber"),o._lua_tonumberx=c("lua_tonumberx"),o._lua_tointegerx=c("lua_tointegerx"),o._lua_toboolean=c("lua_toboolean"),o._lua_tolstring=c("lua_tolstring"),o._lua_rawlen=c("lua_rawlen"),o._lua_tocfunction=c("lua_tocfunction"),o._lua_touserdata=c("lua_touserdata"),o._lua_tothread=c("lua_tothread"),o._lua_topointer=c("lua_topointer"),o._lua_pushnil=c("lua_pushnil"),o._lua_pushnumber=c("lua_pushnumber"),o._lua_pushinteger=c("lua_pushinteger"),o._lua_pushlstring=c("lua_pushlstring"),o._lua_pushstring=c("lua_pushstring"),o._lua_pushcclosure=c("lua_pushcclosure"),o._lua_pushboolean=c("lua_pushboolean"),o._lua_pushlightuserdata=c("lua_pushlightuserdata"),o._lua_pushthread=c("lua_pushthread"),o._lua_getglobal=c("lua_getglobal"),o._lua_gettable=c("lua_gettable"),o._lua_getfield=c("lua_getfield"),o._lua_geti=c("lua_geti"),o._lua_rawget=c("lua_rawget"),o._lua_rawgeti=c("lua_rawgeti"),o._lua_rawgetp=c("lua_rawgetp"),o._lua_createtable=c("lua_createtable"),o._lua_getmetatable=c("lua_getmetatable"),o._lua_getiuservalue=c("lua_getiuservalue"),o._lua_setglobal=c("lua_setglobal"),o._lua_settable=c("lua_settable"),o._lua_setfield=c("lua_setfield"),o._lua_seti=c("lua_seti"),o._lua_rawset=c("lua_rawset"),o._lua_rawsetp=c("lua_rawsetp"),o._lua_rawseti=c("lua_rawseti"),o._lua_setmetatable=c("lua_setmetatable"),o._lua_setiuservalue=c("lua_setiuservalue"),o._lua_callk=c("lua_callk"),o._lua_pcallk=c("lua_pcallk"),o._lua_load=c("lua_load"),o._lua_dump=c("lua_dump"),o._lua_status=c("lua_status"),o._lua_error=c("lua_error"),o._lua_next=c("lua_next"),o._lua_toclose=c("lua_toclose"),o._lua_concat=c("lua_concat"),o._lua_len=c("lua_len"),o._lua_getallocf=c("lua_getallocf"),o._lua_setallocf=c("lua_setallocf"),o._lua_setwarnf=c("lua_setwarnf"),o._lua_warning=c("lua_warning"),o._lua_newuserdatauv=c("lua_newuserdatauv"),o._lua_getupvalue=c("lua_getupvalue"),o._lua_setupvalue=c("lua_setupvalue"),o._lua_upvalueid=c("lua_upvalueid"),o._lua_upvaluejoin=c("lua_upvaluejoin"),o._luaL_traceback=c("luaL_traceback"),o._lua_getstack=c("lua_getstack"),o._lua_getinfo=c("lua_getinfo"),o._luaL_buffinit=c("luaL_buffinit"),o._luaL_addstring=c("luaL_addstring"),o._luaL_prepbuffsize=c("luaL_prepbuffsize"),o._luaL_addvalue=c("luaL_addvalue"),o._luaL_pushresult=c("luaL_pushresult"),o._luaL_argerror=c("luaL_argerror"),o._luaL_typeerror=c("luaL_typeerror"),o._luaL_getmetafield=c("luaL_getmetafield"),o._luaL_where=c("luaL_where"),o._luaL_fileresult=c("luaL_fileresult");var Ie=c("__errno_location");o._luaL_execresult=c("luaL_execresult"),o._luaL_newmetatable=c("luaL_newmetatable"),o._luaL_setmetatable=c("luaL_setmetatable"),o._luaL_testudata=c("luaL_testudata"),o._luaL_checkudata=c("luaL_checkudata"),o._luaL_optlstring=c("luaL_optlstring"),o._luaL_checklstring=c("luaL_checklstring"),o._luaL_checkstack=c("luaL_checkstack"),o._luaL_checktype=c("luaL_checktype"),o._luaL_checkany=c("luaL_checkany"),o._luaL_checknumber=c("luaL_checknumber"),o._luaL_optnumber=c("luaL_optnumber"),o._luaL_checkinteger=c("luaL_checkinteger"),o._luaL_optinteger=c("luaL_optinteger"),o._luaL_setfuncs=c("luaL_setfuncs"),o._luaL_addlstring=c("luaL_addlstring"),o._luaL_pushresultsize=c("luaL_pushresultsize"),o._luaL_buffinitsize=c("luaL_buffinitsize"),o._luaL_ref=c("luaL_ref"),o._luaL_unref=c("luaL_unref"),o._luaL_loadfilex=c("luaL_loadfilex"),o._luaL_loadbufferx=c("luaL_loadbufferx"),o._luaL_loadstring=c("luaL_loadstring"),o._luaL_callmeta=c("luaL_callmeta"),o._luaL_len=c("luaL_len"),o._luaL_tolstring=c("luaL_tolstring"),o._luaL_getsubtable=c("luaL_getsubtable"),o._luaL_requiref=c("luaL_requiref"),o._luaL_addgsub=c("luaL_addgsub"),o._luaL_gsub=c("luaL_gsub"),o._luaL_newstate=c("luaL_newstate"),o._lua_newstate=c("lua_newstate"),o._free=c("free"),o._realloc=c("realloc");var gt=o._fflush=c("fflush");o._luaL_checkversion_=c("luaL_checkversion_"),o._luaopen_base=c("luaopen_base"),o._luaopen_coroutine=c("luaopen_coroutine"),o._lua_newthread=c("lua_newthread"),o._lua_yieldk=c("lua_yieldk"),o._lua_isyieldable=c("lua_isyieldable"),o._lua_resetthread=c("lua_resetthread"),o._lua_resume=c("lua_resume"),o._luaopen_debug=c("luaopen_debug"),o._lua_gethookmask=c("lua_gethookmask"),o._lua_gethook=c("lua_gethook"),o._lua_gethookcount=c("lua_gethookcount"),o._lua_getlocal=c("lua_getlocal"),o._lua_sethook=c("lua_sethook"),o._lua_setlocal=c("lua_setlocal"),o._lua_setcstacklimit=c("lua_setcstacklimit");var oa=o._malloc=c("malloc");o._luaL_openlibs=c("luaL_openlibs"),o._luaopen_package=c("luaopen_package"),o._luaopen_table=c("luaopen_table"),o._luaopen_io=c("luaopen_io"),o._luaopen_os=c("luaopen_os"),o._luaopen_string=c("luaopen_string"),o._luaopen_math=c("luaopen_math"),o._luaopen_utf8=c("luaopen_utf8"),o._lua_close=c("lua_close");var ra=c("setThrew"),bt=()=>(bt=yn.emscripten_stack_init)(),Ce=()=>(Ce=yn.emscripten_stack_get_end)(),_t=c("stackSave"),yt=c("stackRestore"),vt=c("stackAlloc");function ia(n,e,a){var r=_t();try{ke(n)(e,a)}catch(l){if(yt(r),l!==l+0)throw l;ra(1,0)}}o.ENV=Jn,o.ccall=(n,e,a,r)=>{var l={string:y=>{var A=0;if(y!=null&&y!==0){A=Ln(y)+1;var T=vt(A);Zn(y,T,A),A=T}return A},array:y=>{var A=vt(y.length);return ht(y,A),A}};n=aa(n);var u=[],h=0;if(b(e!=="array",'Return type should not be "array".'),r)for(var _=0;_<r.length;_++){var x=l[a[_]];x?(h===0&&(h=_t()),u[_]=x(r[_])):u[_]=r[_]}return a=n.apply(null,u),a=(function(y){return h!==0&&yt(h),e==="string"?an(y):e==="boolean"?!!y:y})(a)},o.addFunction=(n,e)=>{if(b(typeof n<"u"),!_n){_n=new WeakMap;var a=$.length;if(_n)for(var r=0;r<0+a;r++){var l=ke(r);l&&_n.set(l,r)}}if(a=_n.get(n)||0)return a;if(Re.length)a=Re.pop();else{try{$.grow(1)}catch(_){throw _ instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":_}a=$.length-1}try{r=a,$.set(r,n),bn[r]=$.get(r)}catch(_){if(!(_ instanceof TypeError))throw _;if(b(typeof e<"u","Missing signature argument to addFunction: "+n),typeof WebAssembly.Function=="function"){r=WebAssembly.Function,l={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"};for(var u={parameters:[],results:e[0]=="v"?[]:[l[e[0]]]},h=1;h<e.length;++h)b(e[h]in l,"invalid signature char: "+e[h]),u.parameters.push(l[e[h]]);e=new r(u,n)}else{for(r=[1],l=e.slice(0,1),e=e.slice(1),u={i:127,p:127,j:126,f:125,d:124,e:111},r.push(96),h=e.length,b(16384>h),128>h?r.push(h):r.push(h%128|128,h>>7),h=0;h<e.length;++h)b(e[h]in u,"invalid signature char: "+e[h]),r.push(u[e[h]]);l=="v"?r.push(0):r.push(1,u[l]),e=[0,97,115,109,1,0,0,0,1],l=r.length,b(16384>l),128>l?e.push(l):e.push(l%128|128,l>>7),e.push.apply(e,r),e.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),e=new WebAssembly.Module(new Uint8Array(e)),e=new WebAssembly.Instance(e,{e:{f:n}}).exports.f}r=a,$.set(r,e),bn[r]=$.get(r)}return _n.set(n,a),a},o.removeFunction=n=>{_n.delete(ke(n)),$.set(n,null),bn[n]=$.get(n),Re.push(n)},o.setValue=function(n,e,a="i8"){switch(a.endsWith("*")&&(a="*"),a){case"i1":q[n>>0]=e;break;case"i8":q[n>>0]=e;break;case"i16":In[n>>1]=e;break;case"i32":w[n>>2]=e;break;case"i64":Yn[n>>3]=BigInt(e);break;case"float":re[n>>2]=e;break;case"double":ie[n>>3]=e;break;case"*":V[n>>2]=e;break;default:z(`invalid type for setValue: ${a}`)}},o.getValue=function(n,e="i8"){switch(e.endsWith("*")&&(e="*"),e){case"i1":return q[n>>0];case"i8":return q[n>>0];case"i16":return In[n>>1];case"i32":return w[n>>2];case"i64":return Yn[n>>3];case"float":return re[n>>2];case"double":return ie[n>>3];case"*":return V[n>>2];default:z(`invalid type for getValue: ${e}`)}},o.stringToUTF8=Zn,o.lengthBytesUTF8=Ln,o.stringToNewUTF8=Ee,o.FS=i,"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback".split(" ").forEach(function(n){typeof globalThis>"u"||Object.getOwnPropertyDescriptor(globalThis,n)||Object.defineProperty(globalThis,n,{configurable:!0,get(){var e=`\`${n}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,a=n;a.startsWith("_")||(a="$"+n),e+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${a}')`,Be(n)&&(e+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),An(e)}}),qe(n)}),"run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS".split(" ").forEach(qe);var ne;jn=function n(){ne||wt(),ne||(jn=n)};function wt(){if(!(0<Dn)){bt();var n=Ce();if(b((n&3)==0),n==0&&(n+=4),V[n>>2]=34821223,V[n+4>>2]=2310721022,V[0]=1668509029,o.preRun)for(typeof o.preRun=="function"&&(o.preRun=[o.preRun]);o.preRun.length;)n=o.preRun.shift(),se.unshift(n);for(;0<se.length;)se.shift()(o);if(!(0<Dn)){if(!ne&&(ne=!0,o.calledRun=!0,!Fn)){for(b(!ue),ue=!0,le(),o.noFSInit||i.R.Y||i.R(),i.ta=!1;0<de.length;)de.shift()(o);for(d(o),b(!o._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),le();0<Ue.length;)Ue.shift()(o)}le()}}}function la(){var n=Rn,e=W,a=!1;Rn=W=()=>{a=!0};try{gt(0),["stdout","stderr"].forEach(function(r){(r=lt("/dev/"+r))&&(r=ge[r.object.rdev])&&r.output&&r.output.length&&(a=!0)})}catch{}Rn=n,W=e,a&&An("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}return wt(),t.ready})})();class Wn{static async initialize(t,o){const d=await Vt({locateFile:(s,p)=>t||p+s,preRun:s=>{typeof o=="object"&&Object.entries(o).forEach(([p,v])=>s.ENV[p]=v)}});return new Wn(d)}constructor(t){this.referenceTracker=new WeakMap,this.referenceMap=new Map,this.availableReferences=[],this.module=t,this.luaL_checkversion_=this.cwrap("luaL_checkversion_",null,["number","number","number"]),this.luaL_getmetafield=this.cwrap("luaL_getmetafield","number",["number","number","string"]),this.luaL_callmeta=this.cwrap("luaL_callmeta","number",["number","number","string"]),this.luaL_tolstring=this.cwrap("luaL_tolstring","string",["number","number","number"]),this.luaL_argerror=this.cwrap("luaL_argerror","number",["number","number","string"]),this.luaL_typeerror=this.cwrap("luaL_typeerror","number",["number","number","string"]),this.luaL_checklstring=this.cwrap("luaL_checklstring","string",["number","number","number"]),this.luaL_optlstring=this.cwrap("luaL_optlstring","string",["number","number","string","number"]),this.luaL_checknumber=this.cwrap("luaL_checknumber","number",["number","number"]),this.luaL_optnumber=this.cwrap("luaL_optnumber","number",["number","number","number"]),this.luaL_checkinteger=this.cwrap("luaL_checkinteger","number",["number","number"]),this.luaL_optinteger=this.cwrap("luaL_optinteger","number",["number","number","number"]),this.luaL_checkstack=this.cwrap("luaL_checkstack",null,["number","number","string"]),this.luaL_checktype=this.cwrap("luaL_checktype",null,["number","number","number"]),this.luaL_checkany=this.cwrap("luaL_checkany",null,["number","number"]),this.luaL_newmetatable=this.cwrap("luaL_newmetatable","number",["number","string"]),this.luaL_setmetatable=this.cwrap("luaL_setmetatable",null,["number","string"]),this.luaL_testudata=this.cwrap("luaL_testudata","number",["number","number","string"]),this.luaL_checkudata=this.cwrap("luaL_checkudata","number",["number","number","string"]),this.luaL_where=this.cwrap("luaL_where",null,["number","number"]),this.luaL_fileresult=this.cwrap("luaL_fileresult","number",["number","number","string"]),this.luaL_execresult=this.cwrap("luaL_execresult","number",["number","number"]),this.luaL_ref=this.cwrap("luaL_ref","number",["number","number"]),this.luaL_unref=this.cwrap("luaL_unref",null,["number","number","number"]),this.luaL_loadfilex=this.cwrap("luaL_loadfilex","number",["number","string","string"]),this.luaL_loadbufferx=this.cwrap("luaL_loadbufferx","number",["number","string|number","number","string|number","string"]),this.luaL_loadstring=this.cwrap("luaL_loadstring","number",["number","string"]),this.luaL_newstate=this.cwrap("luaL_newstate","number",[]),this.luaL_len=this.cwrap("luaL_len","number",["number","number"]),this.luaL_addgsub=this.cwrap("luaL_addgsub",null,["number","string","string","string"]),this.luaL_gsub=this.cwrap("luaL_gsub","string",["number","string","string","string"]),this.luaL_setfuncs=this.cwrap("luaL_setfuncs",null,["number","number","number"]),this.luaL_getsubtable=this.cwrap("luaL_getsubtable","number",["number","number","string"]),this.luaL_traceback=this.cwrap("luaL_traceback",null,["number","number","string","number"]),this.luaL_requiref=this.cwrap("luaL_requiref",null,["number","string","number","number"]),this.luaL_buffinit=this.cwrap("luaL_buffinit",null,["number","number"]),this.luaL_prepbuffsize=this.cwrap("luaL_prepbuffsize","string",["number","number"]),this.luaL_addlstring=this.cwrap("luaL_addlstring",null,["number","string","number"]),this.luaL_addstring=this.cwrap("luaL_addstring",null,["number","string"]),this.luaL_addvalue=this.cwrap("luaL_addvalue",null,["number"]),this.luaL_pushresult=this.cwrap("luaL_pushresult",null,["number"]),this.luaL_pushresultsize=this.cwrap("luaL_pushresultsize",null,["number","number"]),this.luaL_buffinitsize=this.cwrap("luaL_buffinitsize","string",["number","number","number"]),this.lua_newstate=this.cwrap("lua_newstate","number",["number","number"]),this.lua_close=this.cwrap("lua_close",null,["number"]),this.lua_newthread=this.cwrap("lua_newthread","number",["number"]),this.lua_resetthread=this.cwrap("lua_resetthread","number",["number"]),this.lua_atpanic=this.cwrap("lua_atpanic","number",["number","number"]),this.lua_version=this.cwrap("lua_version","number",["number"]),this.lua_absindex=this.cwrap("lua_absindex","number",["number","number"]),this.lua_gettop=this.cwrap("lua_gettop","number",["number"]),this.lua_settop=this.cwrap("lua_settop",null,["number","number"]),this.lua_pushvalue=this.cwrap("lua_pushvalue",null,["number","number"]),this.lua_rotate=this.cwrap("lua_rotate",null,["number","number","number"]),this.lua_copy=this.cwrap("lua_copy",null,["number","number","number"]),this.lua_checkstack=this.cwrap("lua_checkstack","number",["number","number"]),this.lua_xmove=this.cwrap("lua_xmove",null,["number","number","number"]),this.lua_isnumber=this.cwrap("lua_isnumber","number",["number","number"]),this.lua_isstring=this.cwrap("lua_isstring","number",["number","number"]),this.lua_iscfunction=this.cwrap("lua_iscfunction","number",["number","number"]),this.lua_isinteger=this.cwrap("lua_isinteger","number",["number","number"]),this.lua_isuserdata=this.cwrap("lua_isuserdata","number",["number","number"]),this.lua_type=this.cwrap("lua_type","number",["number","number"]),this.lua_typename=this.cwrap("lua_typename","string",["number","number"]),this.lua_tonumberx=this.cwrap("lua_tonumberx","number",["number","number","number"]),this.lua_tointegerx=this.cwrap("lua_tointegerx","number",["number","number","number"]),this.lua_toboolean=this.cwrap("lua_toboolean","number",["number","number"]),this.lua_tolstring=this.cwrap("lua_tolstring","string",["number","number","number"]),this.lua_rawlen=this.cwrap("lua_rawlen","number",["number","number"]),this.lua_tocfunction=this.cwrap("lua_tocfunction","number",["number","number"]),this.lua_touserdata=this.cwrap("lua_touserdata","number",["number","number"]),this.lua_tothread=this.cwrap("lua_tothread","number",["number","number"]),this.lua_topointer=this.cwrap("lua_topointer","number",["number","number"]),this.lua_arith=this.cwrap("lua_arith",null,["number","number"]),this.lua_rawequal=this.cwrap("lua_rawequal","number",["number","number","number"]),this.lua_compare=this.cwrap("lua_compare","number",["number","number","number","number"]),this.lua_pushnil=this.cwrap("lua_pushnil",null,["number"]),this.lua_pushnumber=this.cwrap("lua_pushnumber",null,["number","number"]),this.lua_pushinteger=this.cwrap("lua_pushinteger",null,["number","number"]),this.lua_pushlstring=this.cwrap("lua_pushlstring","string",["number","string|number","number"]),this.lua_pushstring=this.cwrap("lua_pushstring","string",["number","string|number"]),this.lua_pushcclosure=this.cwrap("lua_pushcclosure",null,["number","number","number"]),this.lua_pushboolean=this.cwrap("lua_pushboolean",null,["number","number"]),this.lua_pushlightuserdata=this.cwrap("lua_pushlightuserdata",null,["number","number"]),this.lua_pushthread=this.cwrap("lua_pushthread","number",["number"]),this.lua_getglobal=this.cwrap("lua_getglobal","number",["number","string"]),this.lua_gettable=this.cwrap("lua_gettable","number",["number","number"]),this.lua_getfield=this.cwrap("lua_getfield","number",["number","number","string"]),this.lua_geti=this.cwrap("lua_geti","number",["number","number","number"]),this.lua_rawget=this.cwrap("lua_rawget","number",["number","number"]),this.lua_rawgeti=this.cwrap("lua_rawgeti","number",["number","number","number"]),this.lua_rawgetp=this.cwrap("lua_rawgetp","number",["number","number","number"]),this.lua_createtable=this.cwrap("lua_createtable",null,["number","number","number"]),this.lua_newuserdatauv=this.cwrap("lua_newuserdatauv","number",["number","number","number"]),this.lua_getmetatable=this.cwrap("lua_getmetatable","number",["number","number"]),this.lua_getiuservalue=this.cwrap("lua_getiuservalue","number",["number","number","number"]),this.lua_setglobal=this.cwrap("lua_setglobal",null,["number","string"]),this.lua_settable=this.cwrap("lua_settable",null,["number","number"]),this.lua_setfield=this.cwrap("lua_setfield",null,["number","number","string"]),this.lua_seti=this.cwrap("lua_seti",null,["number","number","number"]),this.lua_rawset=this.cwrap("lua_rawset",null,["number","number"]),this.lua_rawseti=this.cwrap("lua_rawseti",null,["number","number","number"]),this.lua_rawsetp=this.cwrap("lua_rawsetp",null,["number","number","number"]),this.lua_setmetatable=this.cwrap("lua_setmetatable","number",["number","number"]),this.lua_setiuservalue=this.cwrap("lua_setiuservalue","number",["number","number","number"]),this.lua_callk=this.cwrap("lua_callk",null,["number","number","number","number","number"]),this.lua_pcallk=this.cwrap("lua_pcallk","number",["number","number","number","number","number","number"]),this.lua_load=this.cwrap("lua_load","number",["number","number","number","string","string"]),this.lua_dump=this.cwrap("lua_dump","number",["number","number","number","number"]),this.lua_yieldk=this.cwrap("lua_yieldk","number",["number","number","number","number"]),this.lua_resume=this.cwrap("lua_resume","number",["number","number","number","number"]),this.lua_status=this.cwrap("lua_status","number",["number"]),this.lua_isyieldable=this.cwrap("lua_isyieldable","number",["number"]),this.lua_setwarnf=this.cwrap("lua_setwarnf",null,["number","number","number"]),this.lua_warning=this.cwrap("lua_warning",null,["number","string","number"]),this.lua_error=this.cwrap("lua_error","number",["number"]),this.lua_next=this.cwrap("lua_next","number",["number","number"]),this.lua_concat=this.cwrap("lua_concat",null,["number","number"]),this.lua_len=this.cwrap("lua_len",null,["number","number"]),this.lua_stringtonumber=this.cwrap("lua_stringtonumber","number",["number","string"]),this.lua_getallocf=this.cwrap("lua_getallocf","number",["number","number"]),this.lua_setallocf=this.cwrap("lua_setallocf",null,["number","number","number"]),this.lua_toclose=this.cwrap("lua_toclose",null,["number","number"]),this.lua_closeslot=this.cwrap("lua_closeslot",null,["number","number"]),this.lua_getstack=this.cwrap("lua_getstack","number",["number","number","number"]),this.lua_getinfo=this.cwrap("lua_getinfo","number",["number","string","number"]),this.lua_getlocal=this.cwrap("lua_getlocal","string",["number","number","number"]),this.lua_setlocal=this.cwrap("lua_setlocal","string",["number","number","number"]),this.lua_getupvalue=this.cwrap("lua_getupvalue","string",["number","number","number"]),this.lua_setupvalue=this.cwrap("lua_setupvalue","string",["number","number","number"]),this.lua_upvalueid=this.cwrap("lua_upvalueid","number",["number","number","number"]),this.lua_upvaluejoin=this.cwrap("lua_upvaluejoin",null,["number","number","number","number","number"]),this.lua_sethook=this.cwrap("lua_sethook",null,["number","number","number","number"]),this.lua_gethook=this.cwrap("lua_gethook","number",["number"]),this.lua_gethookmask=this.cwrap("lua_gethookmask","number",["number"]),this.lua_gethookcount=this.cwrap("lua_gethookcount","number",["number"]),this.lua_setcstacklimit=this.cwrap("lua_setcstacklimit","number",["number","number"]),this.luaopen_base=this.cwrap("luaopen_base","number",["number"]),this.luaopen_coroutine=this.cwrap("luaopen_coroutine","number",["number"]),this.luaopen_table=this.cwrap("luaopen_table","number",["number"]),this.luaopen_io=this.cwrap("luaopen_io","number",["number"]),this.luaopen_os=this.cwrap("luaopen_os","number",["number"]),this.luaopen_string=this.cwrap("luaopen_string","number",["number"]),this.luaopen_utf8=this.cwrap("luaopen_utf8","number",["number"]),this.luaopen_math=this.cwrap("luaopen_math","number",["number"]),this.luaopen_debug=this.cwrap("luaopen_debug","number",["number"]),this.luaopen_package=this.cwrap("luaopen_package","number",["number"]),this.luaL_openlibs=this.cwrap("luaL_openlibs",null,["number"])}lua_remove(t,o){this.lua_rotate(t,o,-1),this.lua_pop(t,1)}lua_pop(t,o){this.lua_settop(t,-o-1)}luaL_getmetatable(t,o){return this.lua_getfield(t,D,o)}lua_yield(t,o){return this.lua_yieldk(t,o,0,null)}lua_upvalueindex(t){return D-t}ref(t){const o=this.referenceTracker.get(t);if(o)return o.refCount++,o.index;const d=this.availableReferences.pop(),s=d===void 0?this.referenceMap.size+1:d;return this.referenceMap.set(s,t),this.referenceTracker.set(t,{refCount:1,index:s}),this.lastRefIndex=s,s}unref(t){const o=this.referenceMap.get(t);if(o===void 0)return;const d=this.referenceTracker.get(o);if(d===void 0){this.referenceTracker.delete(o),this.availableReferences.push(t);return}d.refCount--,d.refCount<=0&&(this.referenceTracker.delete(o),this.referenceMap.delete(t),this.availableReferences.push(t))}getRef(t){return this.referenceMap.get(t)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(const[t,o]of this.referenceMap.entries())console.log(t,o)}cwrap(t,o,d){return d.some(p=>p==="string|number")?(...p)=>{const v=[],C=d.map((E,P)=>{var O;if(E==="string|number"){if(typeof p[P]=="number")return"number";if(((O=p[P])===null||O===void 0?void 0:O.length)>1024){const F=this.module.stringToNewUTF8(p[P]);return p[P]=F,v.push(F),"number"}else return"string"}return E});try{return this.module.ccall(t,o,C,p)}finally{for(const E of v)this.module._free(E)}}:(...p)=>this.module.ccall(t,o,d,p)}}class Gt{constructor(t,o){var d;t===void 0&&(typeof window=="object"&&typeof window.document<"u"||typeof self=="object"&&((d=self?.constructor)===null||d===void 0?void 0:d.name)==="DedicatedWorkerGlobalScope")&&(t=""),this.luaWasmPromise=Wn.initialize(t,o)}async mountFile(t,o){this.mountFileSync(await this.getLuaModule(),t,o)}mountFileSync(t,o,d){const s=o.lastIndexOf("/"),p=o.substring(s+1),v=o.substring(0,o.length-p.length-1);if(v.length>0){const C=v.split("/").reverse();let E="";for(;C.length;){const P=C.pop();if(!P)continue;const O=`${E}/${P}`;try{t.module.FS.mkdir(O)}catch{}E=O}}t.module.FS.writeFile(o,d)}async createEngine(t={}){return new Pe(await this.getLuaModule(),t)}async getLuaModule(){return this.luaWasmPromise}}g.Decoration=Q,g.LUAI_MAXSTACK=Y,g.LUA_MULTRET=N,g.LUA_REGISTRYINDEX=D,g.LuaEngine=Pe,g.LuaFactory=Gt,g.LuaGlobal=Ne,g.LuaMultiReturn=vn,g.LuaRawResult=zn,g.LuaThread=wn,g.LuaTimeoutError=J,g.LuaTypeExtension=un,g.LuaWasm=Wn,g.PointerSize=H,g.decorate=St,g.decorateFunction=te,g.decorateProxy=Oe,g.decorateUserdata=jt}))})(Gn,Gn.exports)),Gn.exports}var ca=ua();const fa=""+new URL("glue-Dlydm7r2.wasm",import.meta.url).href,ha={base:[["site/lua/json.lua",`local M = {}
local floor, huge = math.floor, math.huge
local concat, format, byte, sub, find = table.concat, string.format, string.byte, string.sub, string.find
local mtype = math.type
local ESCAPE = {
    ['"'] = '\\\\"',
    ['\\\\'] = '\\\\\\\\',
    ['\\b'] = '\\\\b',
    ['\\f'] = '\\\\f',
    ['\\n'] = '\\\\n',
    ['\\r'] = '\\\\r',
    ['\\t'] = '\\\\t',
}
local function escape(c)
    return ESCAPE[c] or format('\\\\u%04x', byte(c))
end
local function quoted(s)
    if find(s, '[%c"\\\\]') then
        s = s:gsub('[%c"\\\\]', escape)
    end
    return '"' .. s .. '"'
end
local function listOf(t)
    local n = #t
    if n > 0 and next(t, n) == nil then
        local count = 0
        for _ in pairs(t) do
            count = count + 1
        end
        if count == n then
            return true, n
        end
    end
    local max, count, said = 0, 0, 0
    for k, v in pairs(t) do
        if k == 'n' and type(v) == 'number' then
            said = v
            max = v > max and v or max
        elseif type(k) ~= 'number' or k < 1 or floor(k) ~= k then
            return false, 0
        else
            max = k > max and k or max
            count = count + 1
        end
    end
    if max > 10 and max > said and max > count * 2 then
        return false, 0
    end
    return true, floor(max)
end
local encode
local function number(v)
    if v ~= v or v >= huge or v <= -huge then
        return 'null'
    end
    if mtype(v) == 'integer' then
        return format('%d', v)
    end
    if floor(v) == v and v > -1e15 and v < 1e15 then
        return format('%d', floor(v))
    end
    return format('%.14g', v)
end
function encode(v, out, n, depth)
    local t = type(v)
    if t == 'number' then
        out[n + 1] = number(v)
    elseif t == 'string' then
        out[n + 1] = quoted(v)
    elseif t == 'boolean' then
        out[n + 1] = v and 'true' or 'false'
    elseif v == nil then
        out[n + 1] = 'null'
    elseif t == 'table' then
        if depth > 60 then
            error('json: a table inside itself')
        end
        local list, length = listOf(v)
        n = n + 1
        if list then
            out[n] = '['
            for i = 1, length do
                n = encode(v[i], out, n, depth + 1) + 1
                out[n] = i < length and ',' or ''
            end
            out[n + 1] = ']'
        else
            out[n] = '{'
            local first = true
            for k, x in pairs(v) do
                n = n + 1
                out[n] = (first and '' or ',') .. quoted(tostring(k)) .. ':'
                first = false
                n = encode(x, out, n, depth + 1)
            end
            out[n + 1] = '}'
        end
    else
        error('json: a ' .. t .. ' has no form in JSON')
    end
    return n + 1
end
function M.encode(v)
    local out = {}
    encode(v, out, 0, 0)
    return concat(out)
end
local UNESCAPE = {
    ['"'] = '"',
    ['\\\\'] = '\\\\',
    ['/'] = '/',
    b = '\\b',
    f = '\\f',
    n = '\\n',
    r = '\\r',
    t = '\\t',
}
local decode
local function stop(s, at, what)
    error(format('json: %s at %d of %d', what, at, #s), 0)
end
local function space(s, at)
    return find(s, '[^ \\t\\r\\n]', at) or #s + 1
end
local function text(s, at)
    local out, from = nil, at + 1
    while true do
        local i = find(s, '["\\\\]', from)
        if not i then
            stop(s, at, 'a string without an end')
        end
        if byte(s, i) == 34 then
            local last = sub(s, from, i - 1)
            return out and concat(out) .. last or last, i + 1
        end
        out = out or {}
        out[#out + 1] = sub(s, from, i - 1)
        local c = sub(s, i + 1, i + 1)
        if c == 'u' then
            local code = tonumber(sub(s, i + 2, i + 5), 16) or stop(s, i, 'half a character')
            from = i + 6
            if code >= 0xd800 and code < 0xdc00 and sub(s, from, from + 1) == '\\\\u' then
                local low = tonumber(sub(s, from + 2, from + 5), 16) or 0
                code = 0x10000 + ((code - 0xd800) << 10) + (low - 0xdc00)
                from = from + 6
            end
            out[#out + 1] = utf8.char(code)
        else
            out[#out + 1] = UNESCAPE[c] or stop(s, i, 'an escape that is none')
            from = i + 2
        end
    end
end
local WORDS = {
    ['true'] = true,
    ['false'] = false,
}
function decode(s, at)
    at = space(s, at)
    local b = byte(s, at)
    if b == 123 then
        local out = {}
        at = space(s, at + 1)
        if byte(s, at) == 125 then
            return out, at + 1
        end
        while true do
            local k
            if byte(s, at) ~= 34 then
                stop(s, at, 'no name')
            end
            k, at = text(s, at)
            at = space(s, at)
            if byte(s, at) ~= 58 then
                stop(s, at, 'no colon')
            end
            out[k], at = decode(s, at + 1)
            at = space(s, at)
            local c = byte(s, at)
            if c == 125 then
                return out, at + 1
            elseif c ~= 44 then
                stop(s, at, 'no comma')
            end
            at = space(s, at + 1)
        end
    elseif b == 91 then
        local out, n = {}, 0
        at = space(s, at + 1)
        if byte(s, at) == 93 then
            return out, at + 1
        end
        while true do
            n = n + 1
            out[n], at = decode(s, at)
            at = space(s, at)
            local c = byte(s, at)
            if c == 93 then
                return out, at + 1
            elseif c ~= 44 then
                stop(s, at, 'no comma')
            end
            at = at + 1
        end
    elseif b == 34 then
        return text(s, at)
    end
    local i, j = find(s, '^%-?%d+%.?%d*[eE]?[%+%-]?%d*', at)
    if i then
        return tonumber(sub(s, i, j)) or stop(s, at, 'a number that is none'), j + 1
    end
    i, j = find(s, '^%a+', at)
    local word = i and sub(s, i, j)
    if word == 'null' then
        return nil, j + 1
    elseif word and WORDS[word] ~= nil then
        return WORDS[word], j + 1
    end
    return stop(s, at, 'nothing that can be read')
end
function M.decode(s)
    if type(s) ~= 'string' or s == '' then
        return nil
    end
    local v, at = decode(s, 1)
    if space(s, at) <= #s then
        stop(s, at, 'more than one value')
    end
    return v
end
json = M`],["site/lua/msgpack.lua",`local byte, sub, unpack = string.byte, string.sub, string.unpack
local read
local function list(s, at, n)
    local out = {}
    for i = 1, n do
        out[i], at = read(s, at)
    end
    return out, at
end
local function map(s, at, n)
    local out = {}
    for _ = 1, n do
        local k, v
        k, at = read(s, at)
        v, at = read(s, at)
        if k ~= nil then
            out[k] = v
        end
    end
    return out, at
end
local NUMBER = {
    [0xca] = '>f',
    [0xcb] = '>d',
    [0xcc] = '>I1',
    [0xcd] = '>I2',
    [0xce] = '>I4',
    [0xcf] = '>i8',
    [0xd0] = '>i1',
    [0xd1] = '>i2',
    [0xd2] = '>i4',
    [0xd3] = '>i8',
}
local STRING = {
    [0xc4] = '>s1',
    [0xc5] = '>s2',
    [0xc6] = '>s4',
    [0xd9] = '>s1',
    [0xda] = '>s2',
    [0xdb] = '>s4',
}
function read(s, at)
    local b = byte(s, at)
    if not b then
        error('an answer ends too soon', 0)
    end
    at = at + 1
    if b < 0x80 then
        return b, at
    elseif b < 0x90 then
        return map(s, at, b & 15)
    elseif b < 0xa0 then
        return list(s, at, b & 15)
    elseif b < 0xc0 then
        local to = at + (b & 31)
        return sub(s, at, to - 1), to
    elseif b >= 0xe0 then
        return b - 0x100, at
    elseif b == 0xc0 then
        return nil, at
    elseif b == 0xc2 then
        return false, at
    elseif b == 0xc3 then
        return true, at
    end
    local how = NUMBER[b] or STRING[b]
    if how then
        return unpack(how, s, at)
    end
    local n
    if b == 0xdc or b == 0xde then
        n, at = unpack('>I2', s, at)
    elseif b == 0xdd or b == 0xdf then
        n, at = unpack('>I4', s, at)
    else
        error(('byte 0x%02x is nothing an answer holds'):format(b), 0)
    end
    if b >= 0xde then
        return map(s, at, n)
    end
    return list(s, at, n)
end
function ReadPacked(s, at)
    local b = byte(s, at) or 0
    local n = b >= 0x90 and b < 0xa0 and b & 15 or b == 0xdc and unpack('>I2', s, at + 1) or 0
    local v
    v, at = read(s, at)
    return v, at, n
end`],["site/lua/host.lua",`Host = {}
PageText = ''
local unpack, pack = table.unpack, table.pack
local FRAME_MS = 16
local threads, added = {}, {}
local current = nil
local function now()
    return math.tointeger(PageNow() // 1)
end
function GetGameTimer()
    return now()
end
function GetCloudTimeAsInt()
    return os.time()
end
function GetFrameTime()
    return FRAME_MS / 1000
end
local function failed(co, err)
    PageSay('error: ' .. debug.traceback(co, tostring(err)))
end
local function resume(t)
    local was = current
    current = t
    local ok, wait = coroutine.resume(t.co)
    current = was
    if not ok then
        failed(t.co, wait)
        t.over = true
    elseif coroutine.status(t.co) == 'dead' then
        t.over = true
    else
        t.at = now() + math.max(FRAME_MS, tonumber(wait) or 0)
    end
end
function CreateThread(fn)
    local t = {
        co = coroutine.create(fn),
        at = 0,
    }
    added[#added + 1] = t
end
function SetTimeout(ms, fn)
    CreateThread(function()
        Wait(ms)
        fn()
    end)
end
function Wait(ms)
    return coroutine.yield(ms or 0)
end
function Host.Tick()
    for i = 1, #added do
        threads[#threads + 1] = added[i]
    end
    added = {}
    local at, n = now(), 0
    for i = 1, #threads do
        local t = threads[i]
        if t.at <= at then
            resume(t)
        end
        if not t.over then
            n = n + 1
            threads[n] = t
        end
    end
    for i = #threads, n + 1, -1 do
        threads[i] = nil
    end
    if #added > 0 then
        return 0
    end
    local soonest
    for i = 1, n do
        if not soonest or threads[i].at < soonest then
            soonest = threads[i].at
        end
    end
    return soonest and math.max(0, soonest - now()) or -1
end
local function go(fn, ...)
    local args = pack(...)
    local t = {
        co = coroutine.create(function()
            fn(unpack(args, 1, args.n))
        end),
    }
    resume(t)
    if not t.over then
        threads[#threads + 1] = t
    end
end
local handlers = {}
function AddEventHandler(name, fn)
    handlers[name] = handlers[name] or {}
    table.insert(handlers[name], fn)
end
function RegisterNetEvent(name, fn)
    if fn then
        AddEventHandler(name, fn)
    end
end
function TriggerEvent(name, ...)
    for _, fn in ipairs(handlers[name] or {}) do
        go(fn, ...)
    end
end
local offered, changes = {}, {}
function TriggerServerEvent(name, ...)
    if name == dejavu.NET.STREETS_REQ then
        PageStreets()
        return
    end
    local first = ...
    local function within(list)
        local ops = list[name]
        return ops == true or type(ops) == 'table' and type(first) == 'table' and ops[first.op] == true
    end
    local change = within(changes)
    if not change and not within(offered) then
        if not Host.game[name] then
            PageSay(('warning: %s %s belongs to the game'):format(name, type(first) == 'table' and first.op or ''))
        end
        return
    end
    local n = select('#', ...)
    local args, out = { ... }, {}
    for i = 1, n do
        out[i] = args[i] == nil and 'null' or json.encode(args[i])
    end
    PageRequest(name, '[' .. table.concat(out, ',') .. ']', change)
end
TriggerLatentServerEvent = TriggerServerEvent
function Host.Answers(bytes)
    local at = 1
    while at <= #bytes do
        local args, n
        args, at, n = ReadPacked(bytes, at)
        if args[1] == Host.CONFIG then
            Host.Start(args[2])
        else
            TriggerEvent(args[1], unpack(args, 2, n))
        end
    end
end
function Host.Event(name, text)
    TriggerEvent(name, text)
end
local posts = {}
function RegisterNUICallback(name, fn)
    posts[name] = fn
end
function Host.Post(id, name, text)
    local fn = posts[name]
    if not fn then
        PageReply(id, '{}')
        return
    end
    go(fn, json.decode(text) or {}, function(answer)
        PageText = json.encode(answer == nil and {} or answer)
        PageReply(id)
    end)
end
function SendNUIMessage(message)
    if message.action == 'tick' and message.mapPositions then
        message.mapPositions.self = nil
    end
    PageText = json.encode(message)
    PageMessage()
    if message.action == 'close' then
        CreateThread(function()
            Host.Open()
        end)
    end
end
function SetNuiFocus()
end
function SetNuiFocusKeepInput()
end
function GetResourceKvpString(key)
    return PageStored(key)
end
function SetResourceKvp(key, value)
    PageStore(key, tostring(value))
end
function DeleteResourceKvp(key)
    PageStore(key, nil)
end
function IsDuplicityVersion()
    return false
end
function GetCurrentResourceName()
    return 'dejavu'
end
function GetResourceState()
    return 'missing'
end
function print(...)
    local out = {}
    for i = 1, select('#', ...) do
        out[i] = tostring((select(i, ...)))
    end
    PageSay(table.concat(out, ' '))
end
local vehicles = {}
function GetDisplayNameFromVehicleModel(model)
    return vehicles[tostring(math.floor(dejavu.Util.UnsignedHash(model)))] or 'CARNOTFOUND'
end
function GetLabelText()
    return 'NULL'
end
local function origin()
    return {
        x = 0.0,
        y = 0.0,
        z = 0.0,
    }
end
GetEntityCoords = origin
GetGameplayCamCoord = origin
GetGameplayCamRot = origin
GetFinalRenderedCamCoord = origin
GetFinalRenderedCamRot = origin
function GetGameplayCamFov()
    return 50.0
end
function GetActivePlayers()
    return {}
end
local function nothing()
end
local function no()
    return false
end
local function zero()
    return 0
end
for _, name in
    ipairs({
        'AddTextComponentSubstringPlayerName',
        'BeginTextCommandDisplayText',
        'ClearDrawOrigin',
        'ClearFocus',
        'ClearPedSecondaryTask',
        'ClearPedTasksImmediately',
        'DestroyCam',
        'DisableControlAction',
        'DisablePlayerFiring',
        'DrawLine',
        'DrawRect',
        'EnableAllControlActions',
        'EndTextCommandDisplayText',
        'FreezeEntityPosition',
        'GetCurrentServerEndpoint',
        'RegisterCommand',
        'RegisterKeyMapping',
        'RemoveAnimDict',
        'RenderScriptCams',
        'RequestAnimDict',
        'RequestCollisionAtCoord',
        'ResetEntityAlpha',
        'SetCamActive',
        'SetCamCoord',
        'SetCamFov',
        'SetCamRot',
        'SetDrawOrigin',
        'SetEntityAlpha',
        'SetEntityCollision',
        'SetEntityCoordsNoOffset',
        'SetEntityInvincible',
        'SetEntityLocallyInvisible',
        'SetEntityLocallyVisible',
        'SetEntityVisible',
        'SetParkedVehicleDensityMultiplierThisFrame',
        'SetPedCanRagdoll',
        'SetPedDensityMultiplierThisFrame',
        'SetPedIntoVehicle',
        'SetPlayerControl',
        'SetRandomVehicleDensityMultiplierThisFrame',
        'SetScenarioPedDensityMultiplierThisFrame',
        'SetTextCentre',
        'SetTextColour',
        'SetTextFont',
        'SetTextOutline',
        'SetTextScale',
        'SetVehicleDensityMultiplierThisFrame',
    })
do
    _G[name] = nothing
end
for _, name in
    ipairs({
        'DoesCamExist',
        'DoesEntityExist',
        'GetEntityCollisionDisabled',
        'GetPlayerInvincible',
        'IsControlJustPressed',
        'IsDisabledControlJustPressed',
        'IsEntityPositionFrozen',
        'IsPedInAnyVehicle',
    })
do
    _G[name] = no
end
for _, name in
    ipairs({
        'CreateCam',
        'GetPedInVehicleSeat',
        'GetPlayerPed',
        'GetVehiclePedIsIn',
        'NetToVeh',
        'PlayerId',
        'PlayerPedId',
        'VehToNet',
    })
do
    _G[name] = zero
end
function GetExternalKvpString()
    return nil
end
function CanPedRagdoll()
    return true
end
function HasCollisionLoadedAroundEntity()
    return true
end
function IsEntityVisible()
    return true
end
function Host.Stand()
    local NET = dejavu.NET
    dejavu.Reporter = {
        SeatOf = nothing,
        SetIdle = nothing,
    }
    local Ghosts = {}
    for _, name in
        ipairs({
            'ClearPreview',
            'DrawOutfit',
            'DrawOverlays',
            'HideOutfit',
            'PreloadWindow',
            'RefreshLines',
            'ReleaseModels',
            'RequestModel',
            'RotateOutfit',
            'SetChannelFilter',
            'SetFacts',
            'SetFollowed',
            'SetSpeedometer',
            'SetVitals',
            'ShowOutfit',
            'ShowPreview',
            'ShowVehicle',
            'Update',
            'ZoomOutfit',
        })
    do
        Ghosts[name] = nothing
    end
    Ghosts.Count, Ghosts.SubstituteCount, Ghosts.NextPreview = zero, zero, zero
    function Ghosts.DestroyAll()
        Ghosts.ForgetSpeed()
    end
    dejavu.Ghosts = Ghosts
    dejavu.Camera = {
        Mode = nothing,
        Target = nothing,
        Reset = nothing,
        SetMode = nothing,
        SetFollowLook = nothing,
        SetLooking = nothing,
        Update = nothing,
        UsingFallback = no,
    }
    local all = true
    offered = {
        [NET.OPEN_REQUEST] = all,
        [NET.REQUEST] = all,
        [NET.DETAIL_REQ] = all,
        [NET.OCCUPANCY_REQ] = all,
        [NET.PROXIMITY_REQ] = all,
        [NET.RIDES_REQ] = all,
        [NET.PLAYERS_REQ] = all,
        [NET.PROFILE_REQ] = all,
        [NET.HISTORY_REQ] = all,
        [NET.POSITION_REQ] = all,
        [NET.LOOKS_REQ] = all,
        [NET.INCIDENTS_REQ] = all,
        [NET.SCENE_REQ] = all,
        [NET.PLATE_REQ] = all,
        [NET.AUDIT_REQ] = all,
        [NET.REPORT_AUDIT] = all,
        [NET.CALENDAR_REQ] = all,
        [NET.WATCH_LIST] = all,
        [NET.WATCH_HITS] = all,
        [NET.BOOKMARK_REQ] = { list = all },
        [NET.LOCK_REQ] = { list = all },
        [NET.FLAG_REQ] = {
            list = all,
            counts = all,
        },
        [NET.CASE_REQ] = {
            list = all,
            recent = all,
            get = all,
            leave = all,
            copied = all,
        },
        [NET.LINK_REQ] = {
            top = all,
            pair = all,
        },
        [NET.STAFF_REQ] = {
            list = all,
            find = all,
        },
        [NET.SETTINGS_REQ] = all,
        [NET.PROBLEM_REQ] = {
            sent = all,
            make = all,
            rows = all,
            find = all,
        },
        [NET.LOG_REQ] = {
            terms = all,
            people = all,
            search = all,
            totals = all,
            weapons = all,
            threads = all,
            thread = all,
            one = all,
            copied = all,
        },
        [NET.INSPECT_REQ] = { read = all },
    }
    changes = {
        [NET.BOOKMARK_REQ] = {
            create = all,
            update = all,
            delete = all,
        },
        [NET.LOCK_REQ] = {
            create = all,
            remove = all,
        },
        [NET.FLAG_REQ] = { review = all },
        [NET.CASE_REQ] = {
            create = all,
            update = all,
            close = all,
            reopen = all,
            addItem = all,
            editNote = all,
            removeItem = all,
            delete = all,
            keep = all,
        },
        [NET.STAFF_REQ] = {
            save = all,
            remove = all,
            role = all,
            roleDelete = all,
        },
        [NET.WATCH_SAVE] = all,
        [NET.WATCH_DELETE] = all,
        [NET.SETTINGS_SET] = all,
        [NET.SETTINGS_RESET] = all,
        [NET.PROBLEM_REQ] = {
            send = all,
            delete = all,
            endSupport = all,
        },
    }
    Host.offered, Host.changes = offered, changes
    Host.game = {
        [NET.SUSPEND] = all,
        [NET.ISOLATE] = all,
    }
end
Host.CONFIG = 'dejavu:webConfig'
Host.VEHICLES = 'dejavu:webVehicles'
local started = false
local mapUrl, overviewUrl
function Host.Files(map, overview)
    mapUrl, overviewUrl = map, overview
end
local function tellVersion(version)
    if type(version) == 'string' then
        SendNUIMessage({
            action = 'version',
            version = version,
            page = dejavu.VERSION,
        })
    end
end
function Host.Start(config)
    local version = config.version
    config.version = nil
    if started then
        tellVersion(version)
        return
    end
    started = true
    config.UI = config.UI or {}
    config.UI.notify, config.UI.useBuiltInUi = 'none', true
    config.UI.font = config.UI.font or {}
    config.UI.font.url = ''
    config.Map = config.Map or {}
    config.Map.imageUrl = ''
    config.Map.tiles = config.Map.tiles or {}
    config.Map.tiles.url = mapUrl
    config.Debug = { enabled = false }
    config.Channels = config.Channels or {}
    config.Storage = config.Storage or {}
    dejavu = nil
    PageFiles('shared')
    dejavu.MAP_TILES.overview.file = overviewUrl
    dejavu.Config = config
    tellVersion(version)
    Host.Stand()
    PageFiles('client')
    dejavu.Session.SetWantsDetail(dejavu.DETAIL.LIGHT)
    local clear, NET = dejavu.Session.Clear, dejavu.NET
    function dejavu.Session.Clear(...)
        PageDrop(
            json.encode({
                NET.WINDOW_META,
                NET.WINDOW_CHUNK,
                NET.DETAIL_META,
                NET.DETAIL,
                NET.DETAIL_LOOKS,
                NET.DETAIL_MODS,
                NET.OCCUPANCY_RES,
                NET.PROXIMITY_RES,
            })
        )
        return clear(...)
    end
    AddEventHandler(Host.VEHICLES, function(names)
        vehicles = type(names) == 'table' and names or {}
    end)
    PageRequest(Host.VEHICLES, '[]')
    TriggerServerEvent(dejavu.NET.OPEN_REQUEST)
end
local offset = nil
function Host.Open()
    TriggerEvent(dejavu.NET.OPEN_UI, offset)
end
AddEventHandler('dejavu:openUi', function(minutes)
    offset = minutes
end)
function Host.Again()
    if started then
        TriggerServerEvent(dejavu.NET.OPEN_REQUEST)
    end
end`]],shared:[["shared/const.lua",`dejavu = dejavu or {}
dejavu.VERSION = '0.280.0'
dejavu.SCHEMA_VERSION = 29
dejavu.STATE = {
    ON_FOOT = 0,
    DRIVER = 1,
    PASSENGER = 2,
    DEAD = 3,
}
dejavu.EVENT = {
    CONNECT = 1,
    DISCONNECT = 2,
    SPAWN = 3,
    DEATH = 4,
    VEHICLE_ENTER = 5,
    VEHICLE_EXIT = 6,
    DAMAGE = 8,
    KILL = 9,
    NOCLIP_ON = 10,
    NOCLIP_OFF = 11,
    VEHICLE_DESTROYED = 12,
}
dejavu.DROP_KIND = {
    QUIT = 'quit',
    TIMEOUT = 'timeout',
    KICK = 'kick',
    OTHER = 'other',
}
dejavu.SEAT_NONE = 99
dejavu.COORD_SCALE = 100
dejavu.COORD_MIN = -8388608
dejavu.COORD_MAX = 8388607
dejavu.HEADING_SCALE = 10
dejavu.TABLE = {
    META = 'dejavu_meta',
    IDENTITIES = 'dejavu_identities',
    SNAPSHOTS = 'dejavu_snapshots',
    STATES = 'dejavu_states',
    EVENTS = 'dejavu_events',
    AUDIT = 'dejavu_audit',
    APPEARANCE = 'dejavu_appearance',
    IDENTIFIERS = 'dejavu_identifiers',
    SETTINGS = 'dejavu_settings',
    FACTS = 'dejavu_facts',
    CHANNELS = 'dejavu_channels',
    VEHICLE_MODS = 'dejavu_vehicle_mods',
}
dejavu.IDENTIFIER_KINDS = { 'license', 'license2', 'discord', 'fivem', 'steam', 'live', 'xbl' }
dejavu.ATTITUDE_BIAS = 1800
dejavu.ATTITUDE_SHIFT = 16
dejavu.CAM_SCALE = 10
dejavu.VEL_SCALE = 10
dejavu.MAP_CALIBRATION = {
    minX = -3925.0,
    maxX = 5095.0,
    minY = -3953.0,
    maxY = 8306.0,
    invertY = true,
}
dejavu.MAP_TILES = {
    worldSize = 32768,
    tileSize = 256,
    zoomLimit = 8,
    bounds = {
        minX = -5120.0,
        maxX = 5120.0,
        minY = -5120.0,
        maxY = 9216.0,
    },
    ranges = {
        { 1, 2, 0, 2 },
        { 2, 5, 1, 5 },
        { 5, 10, 3, 10 },
        { 11, 20, 7, 20 },
        { 23, 41, 15, 41 },
        { 47, 83, 31, 83 },
        { 95, 166, 62, 167 },
    },
    overview = {
        file = 'overview.jpg',
        minX = -4096.0,
        maxX = 5120.0,
        minY = -4096.0,
        maxY = 9216.0,
    },
    attribution = 'Map imagery: gtadb.org and all contributors, CC BY 4.0',
}
dejavu.FLAG = {
    TELEPORT = 1 << 6,
    AIMING = 1,
    FIRST_PERSON = 4,
    CAM_VALID = 8,
    VELOCITY = 2,
    CROUCHING = 16,
    RAGDOLL = 32,
    CUFFED = 128,
    CAM_READ = 256,
    IN_COVER = 512,
}
dejavu.COVER_TASK = {
    cover = 287,
    entering = 300,
}
dejavu.PED_COMPONENTS = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 }
dejavu.PED_PROPS = { 0, 1, 2, 6, 7 }
dejavu.CAM_MODE = {
    FREE = 'free',
    FOLLOW = 'follow',
    FIRST = 'first',
    SHOULDER = 'shoulder',
    PATH = 'path',
}
dejavu.NET = {
    REQUEST = 'dejavu:requestWindow',
    WINDOW_META = 'dejavu:windowMeta',
    WINDOW_CHUNK = 'dejavu:windowChunk',
    WINDOW_FAIL = 'dejavu:windowFailed',
    REPORT = 'dejavu:report',
    CHATLINE = 'dejavu:chatLine',
    ACT = 'dejavu:act',
    ACT_LIST = 'dejavu:actList',
    APPEARANCE = 'dejavu:appearance',
    APPEARANCE_REQ = 'dejavu:requestAppearance',
    OPEN_UI = 'dejavu:openUi',
    OPEN_REQUEST = 'dejavu:requestUi',
    UI_STATE = 'dejavu:uiState',
    UI_COMMAND = 'dejavu:uiCommand',
    PLAYERS_REQ = 'dejavu:requestPlayers',
    PLAYERS_RES = 'dejavu:players',
    INCIDENTS_REQ = 'dejavu:requestIncidents',
    INCIDENTS_RES = 'dejavu:incidents',
    LOOKS_REQ = 'dejavu:looksReq',
    LOOKS_RES = 'dejavu:looksRes',
    PLATE_REQ = 'dejavu:requestPlate',
    PLATE_RES = 'dejavu:plate',
    AUDIT_REQ = 'dejavu:requestAudit',
    AUDIT_RES = 'dejavu:audit',
    PROFILE_REQ = 'dejavu:requestProfile',
    PROFILE_RES = 'dejavu:profile',
    HISTORY_REQ = 'dejavu:requestHistory',
    HISTORY_RES = 'dejavu:history',
    POSITION_REQ = 'dejavu:requestPosition',
    POSITION_RES = 'dejavu:position',
    VEHMODS_REQ = 'dejavu:requestVehicleMods',
    VEHMODS_RES = 'dejavu:vehicleMods',
    SCENE_REQ = 'dejavu:requestScene',
    SCENE_RES = 'dejavu:scene',
    SETTINGS_REQ = 'dejavu:requestSettings',
    SETTINGS_RES = 'dejavu:settings',
    CONFIG_SYNC = 'dejavu:configSync',
    REPLAY_REPORT = 'dejavu:replayReport',
    AIMTRACE = 'dejavu:aimTrace',
    ISOLATE = 'dejavu:isolate',
    SELFTEST = 'dejavu:selfTest',
    DETAIL_REQ = 'dejavu:detailReq',
    DETAIL = 'dejavu:detail',
    DETAIL_LOOKS = 'dejavu:detailLooks',
    DETAIL_MODS = 'dejavu:detailMods',
    OCCUPANCY_REQ = 'dejavu:occupancyReq',
    OCCUPANCY_RES = 'dejavu:occupancy',
    PROXIMITY_REQ = 'dejavu:proximityReq',
    PROXIMITY_RES = 'dejavu:proximity',
    DETAIL_META = 'dejavu:detailMeta',
    SETTINGS_SET = 'dejavu:saveSettings',
    SETTINGS_RESET = 'dejavu:resetSetting',
    KILL = 'dejavu:kill',
    SUSPEND = 'dejavu:suspendRecording',
    READY = 'dejavu:playerReady',
    NOCLIP = 'dejavu:noclipState',
    VEHICLE = 'dejavu:vehicleState',
    OUTFIT = 'dejavu:outfitWorn',
    MAP_TILE_REQ = 'dejavu:mapTileRequest',
    MAP_TILE = 'dejavu:mapTile',
    STREETS_REQ = 'dejavu:streetsRequest',
    STREETS = 'dejavu:streets',
    RIDES_REQ = 'dejavu:ridesRequest',
    RIDES = 'dejavu:rides',
}
dejavu.DETAIL = {
    LIGHT = 1,
    FULL = 2,
}
dejavu.LIGHT_STRIDE = 4
dejavu.SIM_PREFIX = 'sim:'
dejavu.SNAPSHOT_STRIDE = 17
dejavu.STATE_STRIDE = 15
dejavu.FACT_STRIDE = 13
dejavu.HOUR_MS = 3600000
dejavu.VIEWER_SETTINGS = {
    ['Playback.trail.windowSeconds'] = {
        kind = 'number',
        min = 1,
        max = 900,
        step = 1,
    },
    ['Playback.trail.showLabels'] = { kind = 'boolean' },
    ['Playback.trail.labelEvery'] = {
        kind = 'number',
        min = 1,
        max = 100,
        step = 1,
    },
    ['Playback.trail.labelRadius'] = {
        kind = 'number',
        min = 10,
        max = 400,
        step = 1,
    },
    ['Playback.trail.allPlayers'] = { kind = 'boolean' },
    ['Playback.trail.keepVehicleSeconds'] = {
        kind = 'number',
        min = -1,
        max = 3600,
        step = 1,
    },
    ['Playback.showAllOnLoad'] = { kind = 'boolean' },
    ['Playback.autoShow.proximityM'] = {
        kind = 'number',
        min = 0,
        max = 100,
        choices = { 0, 25, 50, 100 },
    },
    ['Playback.eventFilters.death'] = { kind = 'boolean' },
    ['Playback.eventFilters.kill'] = { kind = 'boolean' },
    ['Playback.eventFilters.vehicle'] = { kind = 'boolean' },
    ['Playback.eventFilters.session'] = { kind = 'boolean' },
    ['Playback.eventFilters.channel'] = { kind = 'boolean' },
    ['Playback.eventFilters.onMap'] = { kind = 'boolean' },
    ['Playback.eventFilters.deathLines'] = { kind = 'boolean' },
    ['Playback.alpha'] = {
        kind = 'number',
        min = 20,
        max = 255,
        step = 1,
    },
    ['Playback.tagRadius'] = {
        kind = 'number',
        min = 5,
        max = 300,
        step = 1,
    },
    ['Playback.suppressLiveWorld'] = { kind = 'boolean' },
    ['Playback.aimLine.enabled'] = { kind = 'boolean' },
    ['Playback.aimLine.length'] = {
        kind = 'number',
        min = 0.2,
        max = 20,
        step = 0.1,
    },
    ['Playback.aimLine.aimingLength'] = {
        kind = 'number',
        min = 0.2,
        max = 50,
        step = 0.1,
    },
    ['Debug.clientOverlay'] = { kind = 'boolean' },
}
function dejavu.IsViewerSetting(path)
    return dejavu.VIEWER_SETTINGS[path] ~= nil
end
function dejavu.CoerceViewerSetting(path, value)
    local spec = dejavu.VIEWER_SETTINGS[path]
    if not spec then
        return nil, 'not a viewer preference'
    end
    if spec.kind == 'boolean' then
        if type(value) ~= 'boolean' then
            return nil, 'expected true or false'
        end
        return value, nil
    end
    local n = type(value) == 'number' and value or nil
    if not n or n ~= n or n == math.huge or n == -math.huge then
        return nil, 'expected a number'
    end
    if spec.choices then
        for i = 1, #spec.choices do
            if spec.choices[i] == n then
                return n, nil
            end
        end
        return nil, ('expected one of %s'):format(table.concat(spec.choices, ', '))
    end
    if spec.min and n < spec.min then
        return nil, ('below the minimum of %s'):format(spec.min)
    end
    if spec.max and n > spec.max then
        return nil, ('above the maximum of %s'):format(spec.max)
    end
    if spec.step == 1 and n ~= math.floor(n) then
        return nil, 'expected a whole number'
    end
    return n, nil
end
dejavu.NET.REPORT_AUDIT = 'dejavu:reportAudit'
dejavu.NET.REPORT_ACK = 'dejavu:reportAck'
dejavu.TABLE.BOOKMARKS = 'dejavu_bookmarks'
dejavu.TABLE.LOCKS = 'dejavu_locks'
dejavu.TABLE.LOCK_MEMBERS = 'dejavu_lock_members'
dejavu.TABLE.KEPT_SNAPSHOTS = 'dejavu_kept_snapshots'
dejavu.TABLE.KEPT_STATES = 'dejavu_kept_states'
dejavu.TABLE.KEPT_EVENTS = 'dejavu_kept_events'
dejavu.TABLE.KEPT_FACTS = 'dejavu_kept_facts'
dejavu.TABLE.WATCH = 'dejavu_watch'
dejavu.TABLE.WATCH_HITS = 'dejavu_watch_hits'
dejavu.NET.BOOKMARK_REQ = 'dejavu:sharedBookmarkReq'
dejavu.NET.BOOKMARK_RES = 'dejavu:sharedBookmarkRes'
dejavu.NET.LOCK_REQ = 'dejavu:evidenceLockReq'
dejavu.NET.LOCK_RES = 'dejavu:evidenceLockRes'
dejavu.NET.CALENDAR_REQ = 'dejavu:activityCalendarReq'
dejavu.NET.CALENDAR_RES = 'dejavu:activityCalendarRes'
dejavu.NET.TL_NOTICE = 'dejavu:timelineNotice'
dejavu.NET.WATCH_LIST = 'dejavu:watchList'
dejavu.NET.WATCH_LIST_RES = 'dejavu:watchListRes'
dejavu.NET.WATCH_SAVE = 'dejavu:watchSave'
dejavu.NET.WATCH_DELETE = 'dejavu:watchDelete'
dejavu.NET.WATCH_SAVED = 'dejavu:watchSaved'
dejavu.NET.WATCH_HITS = 'dejavu:watchHits'
dejavu.NET.WATCH_HITS_RES = 'dejavu:watchHitsRes'
dejavu.NET.WATCH_ALERT = 'dejavu:watchAlert'
dejavu.TABLE.FLAGS = 'dejavu_flags'
dejavu.TABLE.CASES = 'dejavu_cases'
dejavu.TABLE.CASE_ITEMS = 'dejavu_case_items'
dejavu.TABLE.LINKS = 'dejavu_links'
dejavu.TABLE.COMMS = 'dejavu_comms'
dejavu.TABLE.COMM_PARTIES = 'dejavu_comm_parties'
dejavu.TABLE.STAFF = 'dejavu_staff'
dejavu.TABLE.ROLES = 'dejavu_roles'
dejavu.TABLE.TOTALS = 'dejavu_totals'
dejavu.TABLE.PEOPLE = 'dejavu_people'
dejavu.TABLE.CAMPATHS = 'dejavu_campaths'
dejavu.NET.FLAG_REQ = 'dejavu:flagReq'
dejavu.NET.FLAG_RES = 'dejavu:flagRes'
dejavu.NET.CASE_REQ = 'dejavu:caseReq'
dejavu.NET.CASE_RES = 'dejavu:caseRes'
dejavu.NET.LINK_REQ = 'dejavu:linkReq'
dejavu.NET.LINK_RES = 'dejavu:linkRes'
dejavu.NET.LOG_REQ = 'dejavu:logReq'
dejavu.NET.LOG_RES = 'dejavu:logRes'
dejavu.NET.STAFF_REQ = 'dejavu:staffReq'
dejavu.NET.STAFF_RES = 'dejavu:staffRes'
dejavu.NET.PROBLEM_REQ = 'dejavu:problemReq'
dejavu.NET.PROBLEM_RES = 'dejavu:problemRes'
dejavu.NET.CAMPATH_REQ = 'dejavu:camPathReq'
dejavu.NET.CAMPATH_RES = 'dejavu:camPathRes'
dejavu.NET.ACCESS = 'dejavu:access'
dejavu.NET.INSPECT_REQ = 'dejavu:inspectReq'
dejavu.NET.INSPECT_RES = 'dejavu:inspectRes'
dejavu.NET.INSPECT_MAY = 'dejavu:inspectMay'
dejavu.NET.MARK_REQ = 'dejavu:markReq'
dejavu.NET.MARK_RES = 'dejavu:markRes'
dejavu.FEATURES = {
    {
        callback = 'flags',
        action = 'flags',
        req = dejavu.NET.FLAG_REQ,
        res = dejavu.NET.FLAG_RES,
    },
    {
        callback = 'cases',
        action = 'cases',
        req = dejavu.NET.CASE_REQ,
        res = dejavu.NET.CASE_RES,
    },
    {
        callback = 'links',
        action = 'links',
        req = dejavu.NET.LINK_REQ,
        res = dejavu.NET.LINK_RES,
    },
    {
        callback = 'logs',
        action = 'logs',
        req = dejavu.NET.LOG_REQ,
        res = dejavu.NET.LOG_RES,
    },
    {
        callback = 'staff',
        action = 'staff',
        req = dejavu.NET.STAFF_REQ,
        res = dejavu.NET.STAFF_RES,
    },
    {
        callback = 'problem',
        action = 'problem',
        req = dejavu.NET.PROBLEM_REQ,
        res = dejavu.NET.PROBLEM_RES,
    },
    {
        callback = 'camPaths',
        action = 'camPaths',
        req = dejavu.NET.CAMPATH_REQ,
        res = dejavu.NET.CAMPATH_RES,
    },
    {
        callback = 'inspect',
        action = 'inspect',
        req = dejavu.NET.INSPECT_REQ,
        res = dejavu.NET.INSPECT_RES,
    },
}`],["shared/channels.lua",`dejavu.Channels = {}
local Channels = dejavu.Channels
Channels.PROVENANCE = {
    SERVER = 'server',
    CLIENT = 'client',
    RESOURCE = 'resource',
}
Channels.KIND = {
    POINT = 'point',
    HELD = 'held',
}
Channels.FIRST_DYNAMIC_ID = 100
dejavu.CHANNEL = {
    ME = 1,
}
Channels.GROUPS = {
    {
        id = 'messages',
        label = 'Messages',
    },
    {
        id = 'calls',
        label = 'Calls',
    },
    {
        id = 'money',
        label = 'Money',
    },
    {
        id = 'items',
        label = 'Items',
    },
    {
        id = 'vehicles',
        label = 'Vehicles',
    },
    {
        id = 'combat',
        label = 'Combat',
    },
    {
        id = 'crime',
        label = 'Crime',
    },
    {
        id = 'police',
        label = 'Police',
    },
    {
        id = 'medical',
        label = 'Medical',
    },
    {
        id = 'work',
        label = 'Work',
    },
    {
        id = 'places',
        label = 'Places',
    },
    {
        id = 'voice',
        label = 'Voice',
    },
    {
        id = 'character',
        label = 'Character',
    },
    {
        id = 'staff',
        label = 'Staff',
    },
}
local ORDER_FOUND, ORDER_OTHER = 1000, 2000
local ORDER_OF = { sessions = (#Channels.GROUPS + 1) * 10 }
local PREFIX = { 'qbx', 'qb', 'esx', 'ox', 'ps', 'lb', 'sd', 'xt', 'mm', 'okok', 'jg', 'cd', 'wasabi' }
local HUMANISED_MAX = 512
local humanised, humanisedN = {}, 0
local function humanise(id)
    local words = tostring(id or ''):gsub('^hooks:', ''):gsub('([%l%d])(%u)', '%1 %2'):gsub('[_%-%s]+', ' ')
    words = words:gsub('^%s+', ''):gsub('%s+$', '')
    for i = 1, #PREFIX do
        local rest = words:match('^' .. PREFIX[i] .. ' (.+)$')
        if rest then
            words = rest
            break
        end
    end
    if words == '' then
        return 'Other'
    end
    return words:sub(1, 1):upper() .. words:sub(2)
end
function Channels.Humanise(id)
    local key = id or ''
    local known = humanised[key]
    if known then
        return known
    end
    known = humanise(id)
    if humanisedN >= HUMANISED_MAX then
        humanised, humanisedN = {}, 0
    end
    humanised[key], humanisedN = known, humanisedN + 1
    return known
end
local function groupId(v)
    if type(v) ~= 'string' then
        return nil
    end
    local id = v:lower():gsub('[^a-z0-9]+', '_'):gsub('^_+', ''):gsub('_+$', ''):sub(1, 32)
    return id ~= '' and id or nil
end
local function configured(key)
    local C = dejavu.Config and dejavu.Config.Channels
    return type(C) == 'table' and type(C[key]) == 'table' and C[key] or {}
end
function Channels.GroupOf(spec)
    local id = groupId(spec.group)
    local label = id and spec.groupLabel or nil
    if not id then
        local owner = spec.owner
        if type(owner) == 'string' and owner ~= '' and owner ~= 'dejavu' then
            id, label = groupId((owner:gsub('^hooks:', ''))), Channels.Humanise(owner)
        end
    end
    id = id or 'other'
    local order = ORDER_OF[id]
    for i, g in ipairs(Channels.GROUPS) do
        if g.id == id then
            label, order = g.label, i * 10
            break
        end
    end
    for i, g in ipairs(configured('groups')) do
        if type(g) == 'table' and groupId(g.id) == id then
            label = type(g.label) == 'string' and g.label ~= '' and g.label or label
            order = tonumber(g.order) or order or (ORDER_FOUND - 500 + i)
        end
    end
    if id == 'other' then
        return id, label or 'Other', order or ORDER_OTHER
    end
    return id, label or Channels.Humanise(id), order or ORDER_FOUND
end
local GROUP_RGB = {
    messages = 0x7FD4FF,
    calls = 0x46D9D2,
    money = 0x5FD68A,
    items = 0xFFD27F,
    vehicles = 0x58B0FF,
    combat = 0xFF6B6B,
    crime = 0xFF9A3C,
    police = 0x8FA8FF,
    medical = 0xFF9ECB,
    work = 0xC9D66B,
    places = 0x4FE0B0,
    voice = 0xC79BFF,
    character = 0xFFE45C,
    staff = 0xFF7FD0,
    other = 0xC8D0DC,
}
local HUES = {
    0x6EE7D8,
    0xF2A65A,
    0xA5E65A,
    0xE58CFF,
    0xFFB3A1,
    0x9BD0FF,
    0xD9C25A,
    0x7AE08C,
    0xFF8FA3,
    0xB3A6FF,
    0x5FC9E8,
    0xE0B98A,
}
function Channels.GroupColour(id)
    id = tostring(id or 'other')
    local rgb = GROUP_RGB[id]
    if not rgb then
        local h = 0x811C9DC5
        for i = 1, #id do
            h = ((h ~ id:byte(i)) * 0x01000193) & 0xFFFFFFFF
        end
        rgb = HUES[(h % #HUES) + 1]
    end
    return (rgb >> 16) & 0xFF, (rgb >> 8) & 0xFF, rgb & 0xFF
end
Channels.MARK = ' \\194\\183 '
local MARK = Channels.MARK
Channels.PLACES = {
    {
        id = 'world',
        label = '3D view',
    },
    {
        id = 'map',
        label = 'Map',
    },
    {
        id = 'timeline',
        label = 'Timeline',
    },
    {
        id = 'list',
        label = 'Lists',
    },
}
local EVERYWHERE = 'world,map,timeline,list'
Channels.DETAILS = {
    account = { label = 'Account' },
    ammo_type = { label = 'Type of ammo in the weapon' },
    attachments = { label = 'Attachments' },
    balance = { label = 'Balance afterwards' },
    before = { label = 'What it was before' },
    bench = { label = 'Crafting bench' },
    body = { label = 'Where on the body' },
    citizen_id = { label = 'Citizen ID' },
    code = { label = 'Code name (such as WEAPON_PISTOL)' },
    condition = { label = 'Condition' },
    container = { label = 'Number of the bag or dumpster' },
    damage = { label = 'Damage' },
    description = { label = 'Description on the item' },
    distance = { label = 'Distance' },
    driver = { label = 'Driver' },
    hits = { label = 'How many hits' },
    how = { label = 'How (from cover, from a vehicle)' },
    in_name_of = { label = 'Player it was put on' },
    label = { label = 'Name given to the item' },
    number = { label = 'Phone or reference number' },
    owner = { label = 'Owner' },
    parts = { label = 'What was changed' },
    places = { label = 'Number of places' },
    plate = { label = 'Plate' },
    reason = {
        label = 'Reason the script gave',
        show = EVERYWHERE,
    },
    registered_to = { label = 'Registered owner' },
    reported_by = {
        label = 'Known only from their own game',
        show = '',
    },
    rounds = { label = 'Rounds in the weapon' },
    script = { label = 'Script that did it' },
    serial = { label = 'Serial number' },
    time = { label = 'How long it went on' },
    type = { label = 'Type of the item' },
    vehicle = { label = 'Vehicle' },
    weapon = { label = 'Weapon' },
}
function Channels.PlacesOf(v)
    if type(v) ~= 'string' or #v > 64 then
        return nil
    end
    local want, n = {}, 0
    for id in v:gmatch('[^,%s]+') do
        want[id], n = true, n + 1
    end
    local out = {}
    for _, place in ipairs(Channels.PLACES) do
        if want[place.id] then
            out[#out + 1], want[place.id] = place.id, nil
        end
    end
    if next(want) or n > #Channels.PLACES then
        return nil
    end
    return table.concat(out, ',')
end
local function among(places, place)
    return (',' .. places .. ','):find(',' .. place .. ',', 1, true) ~= nil
end
function Channels.ConnectorOf(spec)
    local owner = type(spec.owner) == 'string' and spec.owner:gsub('^hooks:', '') or nil
    return groupId(spec.connector) or groupId(owner) or 'dejavu'
end
function Channels.DefaultPlaces(spec)
    local out = {}
    local onTimeline = spec.timeline ~= false
    if spec.overhead == true or spec.overhead ~= false and onTimeline then
        out[1] = 'world'
    end
    if onTimeline then
        out[#out + 1], out[#out + 2] = 'map', 'timeline'
    end
    if spec.list ~= false then
        out[#out + 1] = 'list'
    end
    return table.concat(out, ',')
end
function Channels.LinePlaces(spec)
    return Channels.PlacesOf(configured('lines')[spec.name or '']) or Channels.DefaultPlaces(spec)
end
function Channels.DetailPlaces(spec, detail)
    local key = Channels.ConnectorOf(spec) .. ':' .. detail.id
    return Channels.PlacesOf(configured('details')[key]) or detail.show or 'list'
end
function Channels.Shown(spec, place)
    return among(Channels.LinePlaces(spec), place)
end
function Channels.Detail(id, value)
    if value == nil or value == '' then
        return ''
    end
    local words = tostring(value):gsub('%s*\\194\\183%s*', ' ')
    return ('%s%s: %s'):format(MARK, id:gsub('_', ' '), words)
end
function Channels.Append(text, words)
    local at = text:find(MARK, 1, true)
    return at and text:sub(1, at - 1) .. words .. text:sub(at) or text .. words
end
local OLD_DETAILS = {
    { 'serial', '^serial (.+)$' },
    { 'registered_to', '^registered to (.+)$' },
    { 'rounds', '^(%d+) rounds$' },
    { 'attachments', '^with (.+)$' },
    { 'condition', '^(%d+%%) left$' },
}
local function oldParts(text, known)
    local out, code = {}, nil
    if known.code then
        local said, last = text:match('^(.*%S) %[([%w_%-]+)%]$')
        text, code = said or text, last
    end
    local from = known.serial and text:find(', serial ', 1, true)
    if from then
        local rest = {}
        for piece in text:sub(from + 2):gmatch('[^,]+') do
            piece = piece:gsub('^ ', '')
            local id, value
            for _, old in ipairs(OLD_DETAILS) do
                id, value = old[1], piece:match(old[2])
                if value and known[id] then
                    break
                end
                value = nil
            end
            if value then
                out[#out + 1] = {
                    id = id,
                    value = value,
                }
            else
                rest[#rest + 1] = ', ' .. piece
            end
        end
        text = text:sub(1, from - 1) .. table.concat(rest)
    end
    if code then
        out[#out + 1] = {
            id = 'code',
            value = code,
        }
    end
    return text, out
end
function Channels.Parts(spec, text)
    text = type(text) == 'string' and text or ''
    local list = spec.details
    if not list or #list == 0 then
        return text, {}
    end
    local known = {}
    for i = 1, #list do
        known[list[i].id] = true
    end
    local at = text:find(MARK, 1, true)
    if not at then
        return oldParts(text, known)
    end
    local said, out = text:sub(1, at - 1), {}
    while at do
        local from = at + #MARK
        at = text:find(MARK, from, true)
        local piece = text:sub(from, at and at - 1 or nil)
        local word, value = piece:match('^(%l[%l%d ]*): (.+)$')
        local id = word and word:gsub(' ', '_')
        if id and known[id] then
            out[#out + 1] = {
                id = id,
                value = value,
            }
        else
            said = said .. MARK .. piece
        end
    end
    return said, out
end
function Channels.Line(spec, text, place)
    spec = spec or {}
    if place and not Channels.Shown(spec, place) then
        return nil
    end
    local said, details = Channels.Parts(spec, text)
    for _, d in ipairs(details) do
        local show = not place
        for _, declared in ipairs(not show and spec.details or {}) do
            show = show or declared.id == d.id and among(Channels.DetailPlaces(spec, declared), place)
        end
        if show then
            said = ('%s%s%s: %s'):format(said, place == 'world' and ', ' or MARK, d.id:gsub('_', ' '), d.value)
        end
    end
    return said
end
function Channels.Listed(spec, text)
    return Channels.Line(spec, text, 'list') or Channels.Line(spec, text) or ''
end
function Channels.Fit(text, maxBytes)
    while #text > maxBytes do
        local last, from = nil, 1
        repeat
            local at = text:find(MARK, from, true)
            last, from = at or last, at and at + #MARK
        until not at
        if not last then
            break
        end
        text = text:sub(1, last - 1)
    end
    return text
end
function Channels.Unlisted()
    local out = {}
    for _, spec in ipairs(Channels.All()) do
        if not Channels.Shown(spec, 'list') then
            out[#out + 1] = spec.id
        end
    end
    return out
end
local REPLAY_ONLY = {
    gesture = { 4, 6 },
}
function Channels.ReplayOnly(spec, b)
    for _, code in ipairs(spec and REPLAY_ONLY[spec.name] or {}) do
        if code == b then
            return true
        end
    end
    return false
end
function Channels.ListedOnly(named)
    local ids = {}
    for _, id in ipairs(Channels.Unlisted()) do
        if not (named and named[id]) then
            ids[#ids + 1] = id
        end
    end
    local out = #ids > 0 and (' AND \`channel\` NOT IN (%s)'):format(table.concat(ids, ',')) or ''
    for name, codes in pairs(REPLAY_ONLY) do
        local spec = Channels.ByName(name)
        if spec then
            out = out .. (' AND NOT (\`channel\` = %d AND \`b\` IN (%s))'):format(spec.id, table.concat(codes, ','))
        end
    end
    return out
end
function Channels.Connectors()
    local byConnector, out = {}, {}
    for _, spec in ipairs(Channels.All()) do
        if not spec.remembered then
            local id = Channels.ConnectorOf(spec)
            local c = byConnector[id]
            if not c then
                c = {
                    id = id,
                    label = spec.connector and spec.connector:find('[%u%s]') and spec.connector
                        or Channels.Humanise(spec.connector or spec.owner or id),
                    lines = {},
                    details = {},
                    seen = {},
                }
                byConnector[id], out[#out + 1] = c, c
            end
            c.lines[#c.lines + 1] = spec
            for _, d in ipairs(spec.details or {}) do
                if not c.seen[d.id] then
                    c.seen[d.id] = true
                    c.details[#c.details + 1] = {
                        key = id .. ':' .. d.id,
                        label = d.label,
                        show = d.show or 'list',
                    }
                end
            end
        end
    end
    for _, c in ipairs(out) do
        c.seen = nil
        table.sort(c.lines, function(a, b)
            return a.label:lower() < b.label:lower()
        end)
        table.sort(c.details, function(a, b)
            return a.label:lower() < b.label:lower()
        end)
    end
    table.sort(out, function(a, b)
        return a.label:lower() < b.label:lower()
    end)
    return out
end
local function customise(spec)
    local own = configured('custom')[spec.name]
    if type(own) == 'table' then
        if type(own.label) == 'string' and own.label ~= '' then
            spec.label = own.label:sub(1, 48)
        end
        if type(own.group) == 'string' then
            spec.group, spec.groupLabel = own.group, own.group
        end
        if groupId(own.about) then
            spec.about, spec.aboutLabel = groupId(own.about), own.about:sub(1, 32)
        end
        if type(own.timeline) == 'boolean' then
            spec.timeline = own.timeline
        end
        if type(own.overhead) == 'boolean' then
            spec.overhead = own.overhead
        end
    end
    return spec
end
local BUILT_IN = {
    [dejavu.CHANNEL.ME] = {
        id = dejavu.CHANNEL.ME,
        name = 'me',
        connector = 'Chat',
        group = 'character',
        label = '/me',
        kind = Channels.KIND.POINT,
        a = nil,
        b = nil,
        text = 'what was said, trimmed to 255 bytes on a character boundary',
        provenance = Channels.PROVENANCE.CLIENT,
        rateLimit = 30,
        timeline = true,
        overhead = true,
        overheadPrefix = '/me',
    },
}
local byId, byName = {}, {}
for id, spec in pairs(BUILT_IN) do
    customise(spec)
    byId[id] = spec
    byName[spec.name] = spec
end
function Channels.ValidName(name)
    if type(name) ~= 'string' then
        return false
    end
    if #name < 1 or #name > 48 then
        return false
    end
    return name:match('^[a-z][a-z0-9_]*$') ~= nil
end
local function cut(v, maxBytes)
    if type(v) ~= 'string' then
        return nil
    end
    if #v <= maxBytes then
        return v
    end
    local n = maxBytes
    while n > 0 do
        local b = v:byte(n + 1)
        if b < 0x80 or b >= 0xC0 then
            break
        end
        n = n - 1
    end
    return v:sub(1, n)
end
local function detailsOf(list)
    if list == nil then
        return nil
    end
    local wrong = "details are a list of words, e.g. details = { 'serial', { id = 'barrel', label = 'Barrel number' } }"
    if type(list) ~= 'table' then
        return nil, wrong
    end
    local out, seen = {}, {}
    for _, d in ipairs(list) do
        d = type(d) == 'table' and d or { id = d }
        local id = d.id
        if type(id) ~= 'string' or #id > 24 or not id:match('^[a-z][a-z0-9_]*$') then
            return nil, wrong
        end
        local ours = Channels.DETAILS[id] or {}
        if not seen[id] and #out < 24 then
            seen[id] = true
            out[#out + 1] = {
                id = id,
                label = cut(d.label, 48) or ours.label or Channels.Humanise(id),
                show = Channels.PlacesOf(d.show) or ours.show,
            }
        end
    end
    return out
end
local function movesOf(v)
    local function one(m)
        return type(m) == 'string' and m:match('^[+-]?[ab]$') ~= nil
    end
    if v == nil or one(v) then
        return v
    end
    local wrong = "moves is '-a' (paid), '+a' (received) or 'a' (signed), or those by code: { by = 'b', [1] = '-a' }"
    if type(v) ~= 'table' or v.by ~= 'a' and v.by ~= 'b' then
        return nil, wrong
    end
    local out = { by = v.by }
    for code, m in pairs(v) do
        if code ~= 'by' then
            if math.type(code) ~= 'integer' or not one(m) then
                return nil, wrong
            end
            out[code] = m
        end
    end
    return out
end
function Channels.Normalise(name, spec)
    if not Channels.ValidName(name) then
        return nil, 'a channel name is 1 to 48 characters of a-z, 0-9 and _, starting with a letter'
    end
    if spec ~= nil and type(spec) ~= 'table' then
        return nil, 'a channel spec is a table'
    end
    spec = spec or {}
    local kind = spec.kind or Channels.KIND.POINT
    if kind ~= Channels.KIND.POINT and kind ~= Channels.KIND.HELD then
        return nil, "a channel kind is 'point' or 'held'"
    end
    local rate = tonumber(spec.rateLimit) or 60
    if rate ~= rate or rate < 1 or rate > 6000 then
        return nil, 'a rate limit is 1 to 6000 facts a minute per identity'
    end
    local details, dErr = detailsOf(spec.details)
    if dErr then
        return nil, dErr
    end
    local moves, mErr = movesOf(spec.moves)
    if mErr then
        return nil, mErr
    end
    local overhead = nil
    if type(spec.overhead) == 'boolean' then
        overhead = spec.overhead
    end
    return {
            name = name,
            label = cut(spec.label, 48) or Channels.Humanise(name),
            kind = kind,
            a = cut(spec.a, 120),
            b = cut(spec.b, 120),
            text = cut(spec.text, 120),
            moves = moves,
            provenance = Channels.PROVENANCE.RESOURCE,
            rateLimit = math.floor(rate),
            timeline = spec.timeline ~= false,
            list = spec.list ~= false,
            details = details,
            connector = cut(spec.connector, 32),
            group = cut(spec.group, 32),
            groupLabel = groupId(spec.group) ~= spec.group and cut(spec.group, 32) or cut(spec.groupLabel, 32),
            about = groupId(spec.about),
            aboutLabel = groupId(spec.about) ~= spec.about and cut(spec.about, 32) or cut(spec.aboutLabel, 32),
            overhead = overhead,
            alone = spec.alone == true or nil,
            overheadPrefix = spec.overhead == true
                and type(spec.overheadPrefix) == 'string'
                and spec.overheadPrefix ~= ''
                and cut(spec.overheadPrefix, 24)
                or nil,
            owner = type(spec.owner) == 'string' and spec.owner or nil,
        },
        nil
end
function Channels.Abouts(fits)
    local out, seen = {}, {}
    for _, spec in ipairs(Channels.All()) do
        local id = spec.about
        if id and (not fits or fits(spec)) then
            if not seen[id] then
                seen[id] = { id = id }
                out[#out + 1] = seen[id]
            end
            seen[id].label = seen[id].label or spec.aboutLabel
        end
    end
    for _, kind in ipairs(out) do
        kind.label = kind.label or Channels.Humanise(kind.id)
    end
    table.sort(out, function(a, b)
        return a.label:lower() < b.label:lower()
    end)
    return out
end
function Channels.Register(id, spec)
    if type(id) ~= 'number' or id ~= math.floor(id) or id < 1 or id > 65535 then
        return false, 'a channel id is a whole number from 1 to 65535'
    end
    local existing = byId[id]
    if existing and existing.name ~= spec.name then
        return false, ('channel id %d is already %s'):format(id, existing.name)
    end
    local named = byName[spec.name]
    if named and named.id ~= id then
        return false, ('channel %s is already id %d'):format(spec.name, named.id)
    end
    if id < Channels.FIRST_DYNAMIC_ID and not BUILT_IN[id] then
        return false, ('id %d is reserved for built-in channels'):format(id)
    end
    spec.id = id
    customise(spec)
    byId[id] = spec
    byName[spec.name] = spec
    return true, nil
end
function Channels.ById(id)
    return byId[id]
end
function Channels.ByName(name)
    return byName[name]
end
function Channels.All()
    local ids = {}
    for id in pairs(byId) do
        ids[#ids + 1] = id
    end
    table.sort(ids)
    local out = {}
    for i = 1, #ids do
        out[i] = byId[ids[i]]
    end
    return out
end
function Channels.BuiltIn()
    return BUILT_IN
end
function Channels.Describe(ids)
    local out = {}
    for id in pairs(ids or {}) do
        local spec = byId[id]
        if spec then
            local group, groupLabel, groupOrder = Channels.GroupOf(spec)
            out[tostring(id)] = {
                name = spec.name,
                label = spec.label,
                group = group,
                groupLabel = groupLabel,
                groupOrder = groupOrder,
                groupColour = ('#%02x%02x%02x'):format(Channels.GroupColour(group)),
                kind = spec.kind,
                connector = Channels.ConnectorOf(spec),
                details = spec.details,
                timeline = spec.timeline ~= false,
                list = spec.list ~= false,
                overhead = spec.overhead,
                alone = spec.alone,
                overheadPrefix = spec.overhead == true and spec.overheadPrefix or nil,
            }
        end
    end
    return out
end
function Channels.ResetForTests()
    byId, byName = {}, {}
    for id, spec in pairs(BUILT_IN) do
        spec.id = id
        byId[id] = spec
        byName[spec.name] = spec
    end
end`],["shared/util.lua",`dejavu.Util = {}
local Util = dejavu.Util
function Util.NativeBool(v)
    if v == true then
        return true
    end
    if type(v) == 'number' then
        return v ~= 0
    end
    return false
end
local mfloor = math.floor
local mabsf = math.abs
local mtype = type
local HUGE = math.huge
local NHUGE = -math.huge
local ATT_BIAS = dejavu.ATTITUDE_BIAS
local ATT_SHIFT = dejavu.ATTITUDE_SHIFT
local ATT_MASK = (1 << dejavu.ATTITUDE_SHIFT) - 1
local COORD_SCALE = dejavu.COORD_SCALE
local COORD_MIN = dejavu.COORD_MIN
local COORD_MAX = dejavu.COORD_MAX
local HEADING_SCALE = dejavu.HEADING_SCALE
local baseWall = 0
local baseTimer = 0
function Util.InitClock()
    if os then
        baseWall = os.time() * 1000
    else
        baseWall = (GetCloudTimeAsInt() or 0) * 1000
    end
    baseTimer = GetGameTimer()
end
CreateThread(function()
    Util.InitClock()
    if not Util.NativeBool(IsDuplicityVersion()) then
        while baseWall == 0 do
            Wait(500)
            Util.InitClock()
        end
    end
end)
function Util.Now()
    return baseWall + (GetGameTimer() - baseTimer)
end
local nanotime = os and os.nanotime
Util.CLOCK_SOURCE = nanotime and 'os.nanotime' or 'os.clock'
local rdtsc = os and os.nanotime and os.rdtsc
local tsc = {
    at = 0,
    ms = 0.0,
    real = 0.0,
    per = 0.0,
    span = 0,
    checks = 0,
}
local TSC_CHECK_MS = 1000.0
local TSC_OFF = 0.05
local function compare(count)
    local real = nanotime() / 1e6
    local counts, passed = count - tsc.at, real - tsc.real
    local rate = counts > 0 and passed / counts or 0.0
    local ms = tsc.ms + counts * tsc.per
    if rate <= 0.0 or (tsc.checks > 3 and math.abs(rate / tsc.rate - 1.0) > TSC_OFF) then
        rdtsc = nil
        Util.CLOCK_SOURCE = 'os.nanotime'
        tsc.ahead = math.max(0.0, tsc.last - real)
        return real + tsc.ahead
    end
    tsc.checks = tsc.checks + 1
    local nextMs = math.min(TSC_CHECK_MS, passed * 8.0)
    local turn = 0.0
    if ms <= real then
        ms = real
    else
        turn = math.max(-0.02, (real - ms) / nextMs)
    end
    tsc.at, tsc.ms, tsc.real, tsc.rate = count, ms, real, rate
    tsc.per = rate * (1.0 + turn)
    tsc.span = math.floor(nextMs / rate)
    return ms
end
function Util.NextSliceWait(nextAt, now, sliceMs)
    nextAt = nextAt + sliceMs
    local waitMs = nextAt - now
    if waitMs < -sliceMs then
        nextAt = now
        waitMs = 0
    elseif waitMs < 0 then
        waitMs = 0
    end
    return waitMs, nextAt
end
function Util.Grouped(n)
    local s = ('%.0f'):format(math.abs(n)):reverse():gsub('(%d%d%d)', '%1,'):reverse():gsub('^,', '')
    return (n < 0 and '-' or '') .. s
end
function Util.Utf8Sub(s, maxBytes)
    if s == nil then
        return nil
    end
    s = tostring(s)
    if #s > maxBytes then
        local cut = maxBytes
        while cut > 0 do
            local b = s:byte(cut + 1)
            if not b or b < 0x80 or b >= 0xC0 then
                break
            end
            cut = cut - 1
        end
        s = s:sub(1, cut)
    end
    if utf8.len(s) and not s:find('\\0', 1, true) then
        return s
    end
    s = Util.Utf8Clean(s)
    return #s <= maxBytes and s or Util.Utf8Sub(s, maxBytes)
end
function Util.Utf8Clean(s)
    local out, from = {}, 1
    s = s:gsub('%z', '')
    while true do
        local whole, bad = utf8.len(s, from)
        if whole then
            out[#out + 1] = s:sub(from)
            return table.concat(out)
        end
        out[#out + 1] = s:sub(from, bad - 1)
        out[#out + 1] = '\\239\\191\\189'
        from = bad + 1
    end
end
function Util.ClockMs()
    if rdtsc then
        local count = rdtsc()
        local counts = count - tsc.at
        if counts >= 0 and counts < tsc.span then
            local ms = tsc.ms + counts * tsc.per
            tsc.last = ms
            return ms
        end
        local ms = compare(count)
        tsc.last = ms
        return ms
    end
    if nanotime then
        return nanotime() / 1e6 + (tsc.ahead or 0.0)
    end
    return os and os.clock() * 1000
end
if rdtsc then
    local real = nanotime()
    tsc.at, tsc.real, tsc.ms = rdtsc(), real / 1e6, real / 1e6
    tsc.last = tsc.ms
    repeat
    until nanotime() - real > 1000000
    tsc.span = 0
    Util.CLOCK_SOURCE = 'os.rdtsc'
    Util.ClockMs()
    if rdtsc then
        local theirs = GetGameTimer
        local between = theirs() - Util.ClockMs()
        function GetGameTimer()
            return math.floor(Util.ClockMs() + between)
        end
    end
end
function Util.PartHour(ms)
    return ms // 3600000
end
function Util.HourStart(hour)
    return hour * 3600000
end
function Util.CallExport(resource, method, ...)
    local res = exports[resource]
    return res[method](res, ...)
end
function Util.IsFinite(v)
    return type(v) == 'number' and v == v and v > -HUGE and v < HUGE
end
function Util.Whole(v)
    if type(v) ~= 'number' then
        return nil
    end
    return math.tointeger(v // 1)
end
function Util.IdOf(v)
    local n = tonumber(v)
    if not Util.IsFinite(n) or n < 1 or n > 4294967295 then
        return nil
    end
    return math.floor(n)
end
function Util.FiniteOr(v, lo, hi, default)
    local n = tonumber(v)
    if not Util.IsFinite(n) then
        return default or lo
    end
    return Util.Clamp(n, lo, hi)
end
function Util.Clamp(v, lo, hi)
    if v ~= v then
        return lo
    end
    if v < lo then
        return lo
    end
    if v > hi then
        return hi
    end
    return v
end
function Util.Picks(v, most, known)
    if v == nil or v == '' or (type(v) == 'table' and next(v) == nil) then
        return nil
    end
    local list = type(v) == 'table' and v or { v }
    local out, seen, unknown = {}, {}, list[1] == nil
    for i = 1, most do
        if list[i] == nil then
            break
        end
        local pick = known(list[i])
        if pick == nil then
            unknown = true
        elseif not seen[pick] then
            seen[pick] = true
            out[#out + 1] = pick
        end
    end
    return out, unknown
end
function Util.PlaceText(x, y, z)
    local numbers = z and ('%.1f, %.1f, %.1f'):format(x, y, z) or ('%.1f, %.1f'):format(x, y)
    local name = dejavu.Streets and dejavu.Streets.Text(x, y)
    return name and ('%s (%s)'):format(name, numbers) or numbers
end
function Util.QuantiseCoord(v)
    if mtype(v) ~= 'number' or v ~= v or v == HUGE or v == NHUGE then
        return 0
    end
    local q = v * COORD_SCALE
    if q >= 0 then
        q = mfloor(q + 0.5)
    else
        q = -mfloor(-q + 0.5)
    end
    if q < COORD_MIN then
        return COORD_MIN
    end
    if q > COORD_MAX then
        return COORD_MAX
    end
    return q
end
function Util.QuantiseHeading(h)
    if mtype(h) ~= 'number' or h ~= h or h == HUGE or h == NHUGE then
        return 0
    end
    return mfloor(h * HEADING_SCALE + 0.5) % 3600
end
function Util.UnsignedHash(hash)
    if mtype(hash) ~= 'number' or hash ~= hash or hash == HUGE or hash == NHUGE then
        return 0
    end
    local h = mfloor(hash)
    if h < 0 then
        h = h + 4294967296
    end
    if h < 0 or h > 4294967295 then
        return 0
    end
    return h
end
function Util.SignedHash(hash)
    if not hash then
        return hash
    end
    if hash > 2147483647 then
        return hash - 4294967296
    end
    return hash
end
function Util.SafeIdentifier(name)
    if type(name) ~= 'string' then
        return nil
    end
    if not name:match('^[%a_][%w_]*$') then
        return nil
    end
    return '\`' .. name .. '\`'
end
local function gcd(a, b)
    while b ~= 0 do
        a, b = b, a % b
    end
    return a
end
local strideFor = {}
local BAND_C = { 0.72, 0.52, 0.86 }
local BAND_M = { 0.26, 0.46, 0.10 }
function Util.PaletteColour(index, total)
    local n = math.max(total or 1, 1)
    local i = (index or 0) % n
    local slot = i
    if n >= 3 then
        local k = strideFor[n]
        if not k then
            k = math.max(2, mfloor(n / 1.6180339887 + 0.5))
            while k > 1 and gcd(k, n) ~= 1 do
                k = k - 1
            end
            strideFor[n] = k
        end
        slot = (i * k) % n
    end
    local hue = (slot / n) * 320.0
    local band = i % 3
    local c = BAND_C[band + 1]
    local m = BAND_M[band + 1]
    local x = c * (1 - math.abs(((hue / 60) % 2) - 1))
    local r, g, b
    if hue < 60 then
        r, g, b = c, x, 0
    elseif hue < 120 then
        r, g, b = x, c, 0
    elseif hue < 180 then
        r, g, b = 0, c, x
    elseif hue < 240 then
        r, g, b = 0, x, c
    elseif hue < 300 then
        r, g, b = x, 0, c
    else
        r, g, b = c, 0, x
    end
    return mfloor((r + m) * 255), mfloor((g + m) * 255), mfloor((b + m) * 255)
end
function Util.HslToRgb(h, sat, l)
    local c = (1 - mabsf(2 * l - 1)) * sat
    local x = c * (1 - mabsf(((h / 60) % 2) - 1))
    local m = l - c / 2
    local r, g, b = 0, 0, 0
    if h < 60 then
        r, g, b = c, x, 0
    elseif h < 120 then
        r, g, b = x, c, 0
    elseif h < 180 then
        r, g, b = 0, c, x
    elseif h < 240 then
        r, g, b = 0, x, c
    elseif h < 300 then
        r, g, b = x, 0, c
    else
        r, g, b = c, 0, x
    end
    return mfloor((r + m) * 255 + 0.5), mfloor((g + m) * 255 + 0.5), mfloor((b + m) * 255 + 0.5)
end
function Util.PaletteColourHex(index, total)
    return ('#%02x%02x%02x'):format(Util.PaletteColour(index, total))
end
function Util.PackAttitude(pitch, roll)
    local p = pitch or 0.0
    if p ~= p or p < -180.0 then
        p = -180.0
    elseif p > 180.0 then
        p = 180.0
    end
    local r = roll or 0.0
    if r ~= r or r < -180.0 then
        r = -180.0
    elseif r > 180.0 then
        r = 180.0
    end
    return (mfloor(p * 10 + 0.5) + ATT_BIAS) | ((mfloor(r * 10 + 0.5) + ATT_BIAS) << ATT_SHIFT)
end
function Util.UnpackAttitude(packed)
    if not packed or packed == 0 then
        return 0.0, 0.0
    end
    return ((packed & ATT_MASK) - ATT_BIAS) * 0.1, (((packed >> ATT_SHIFT) & ATT_MASK) - ATT_BIAS) * 0.1
end
local COND_VALID = 1 << 26
function Util.PackVehicleCondition(c)
    local engine = math.floor((math.min(math.max(tonumber(c.engine) or 1000.0, -4000.0), 1000.0) + 4000.0) / 25.0 + 0.5)
    local body = math.floor(math.min(math.max(tonumber(c.body) or 1000.0, 0.0), 1000.0) / 25.0 + 0.5)
    return (engine & 0xFF)
        | ((body & 0x3F) << 8)
        | (c.destroyed and (1 << 14) or 0)
        | (c.running and (1 << 15) or 0)
        | (c.siren and (1 << 16) or 0)
        | (((tonumber(c.lights) or 0) & 3) << 17)
        | (c.handbrake and (1 << 19) or 0)
        | (((tonumber(c.tyres) or 0) & 0x3F) << 20)
        | COND_VALID
end
function Util.UnpackVehicleCondition(packed)
    packed = math.tointeger(tonumber(packed) or 0) or 0
    if (packed & COND_VALID) == 0 then
        return nil
    end
    return {
        engine = (packed & 0xFF) * 25.0 - 4000.0,
        body = ((packed >> 8) & 0x3F) * 25.0,
        destroyed = (packed & (1 << 14)) ~= 0,
        running = (packed & (1 << 15)) ~= 0,
        siren = (packed & (1 << 16)) ~= 0,
        lights = (packed >> 17) & 3,
        handbrake = (packed & (1 << 19)) ~= 0,
        tyres = (packed >> 20) & 0x3F,
    }
end
function Util.VehicleWrecked(packed)
    packed = math.tointeger(tonumber(packed) or 0) or 0
    return (packed & COND_VALID) ~= 0 and (packed & (1 << 14)) ~= 0
end
function Util.SpeedUnit()
    local kmh = dejavu.Config and dejavu.Config.Playback and dejavu.Config.Playback.speedUnit == 'kmh'
    if kmh then
        return 'km/h', 3.6
    end
    return 'mph', 2.23694
end
function Util.HumanDuration(ms)
    if not Util.IsFinite(ms) then
        return '?'
    end
    ms = mfloor(ms)
    if ms < 1000 then
        return string.format('%dms', ms)
    elseif ms < 60000 then
        return string.format('%.1fs', ms / 1000)
    elseif ms < 3600000 then
        return string.format('%.1fm', ms / 60000)
    end
    return string.format('%.1fh', ms / 3600000)
end
local WINDOW_LISTS = {
    {
        key = 'events',
        values = 8,
        map = false,
    },
    {
        key = 'facts',
        values = 11,
        map = false,
    },
    {
        key = 'running',
        values = 11,
        map = false,
    },
    {
        key = 'identities',
        values = 6,
        map = true,
    },
}
local WINDOW_MAX_PARTS = 4096
local WINDOW_MAX_PENDING = 4
local function windowCount(list, map)
    if type(list) ~= 'table' then
        return 0
    end
    if not map then
        return #list
    end
    local n = 0
    for _ in pairs(list) do
        n = n + 1
    end
    return n
end
function Util.WindowValues(payload)
    local v = 0
    for i = 1, #WINDOW_LISTS do
        local L = WINDOW_LISTS[i]
        v = v + windowCount(payload[L.key], L.map) * L.values
    end
    return v
end
function Util.WindowSplit(payload, partValues, tag)
    partValues = math.max(1, mfloor(tonumber(partValues) or 1))
    if Util.WindowValues(payload) <= partValues then
        return nil, nil, 0
    end
    local per, parts = {}, 0
    for i = 1, #WINDOW_LISTS do
        local L = WINDOW_LISTS[i]
        local n = windowCount(payload[L.key], L.map)
        per[i] = math.max(1, mfloor(partValues / L.values))
        parts = parts + (n + per[i] - 1) // per[i]
    end
    local header = {}
    for k, v in pairs(payload) do
        header[k] = v
    end
    for i = 1, #WINDOW_LISTS do
        header[WINDOW_LISTS[i].key] = {}
    end
    header.parts = parts
    header.partsOf = tag
    local sessionId = payload.sessionId
    local li, pos, key, made = 1, 1, nil, 0
    local function nextPart()
        while li <= #WINDOW_LISTS do
            local L = WINDOW_LISTS[li]
            local src = payload[L.key]
            local out, n = {}, 0
            if type(src) == 'table' then
                if L.map then
                    local k, v = next(src, key)
                    while k ~= nil and n < per[li] do
                        out[k] = v
                        n = n + 1
                        key = k
                        if n < per[li] then
                            k, v = next(src, key)
                        end
                    end
                else
                    local last = math.min(pos + per[li] - 1, #src)
                    for j = pos, last do
                        n = n + 1
                        out[n] = src[j]
                    end
                    pos = last + 1
                end
            end
            if n > 0 then
                made = made + 1
                return {
                    sessionId = sessionId,
                    partsOf = tag,
                    part = made,
                    parts = parts,
                    [L.key] = out,
                }
            end
            li, pos, key = li + 1, 1, nil
        end
        return nil
    end
    return header, nextPart, parts
end
function Util.WindowAssembler()
    local pending, order = {}, {}
    local function forget(tag)
        pending[tag] = nil
        for i = 1, #order do
            if order[i] == tag then
                table.remove(order, i)
                break
            end
        end
    end
    local function entry(tag)
        local e = pending[tag]
        if not e then
            e = {
                got = 0,
                chunks = {},
            }
            pending[tag] = e
            order[#order + 1] = tag
            while #order > WINDOW_MAX_PENDING do
                pending[table.remove(order, 1)] = nil
            end
        end
        return e
    end
    local function count(n)
        n = tonumber(n)
        if not n or n ~= n or n < 1 or n > WINDOW_MAX_PARTS or n ~= mfloor(n) then
            return nil
        end
        return n
    end
    local function complete(tag, e)
        if not e.meta or e.got < e.parts then
            return nil
        end
        local meta = e.meta
        for i = 1, #WINDOW_LISTS do
            local L = WINDOW_LISTS[i]
            local into = type(meta[L.key]) == 'table' and meta[L.key] or {}
            meta[L.key] = into
            for p = 1, e.parts do
                local list = e.chunks[p][L.key]
                if type(list) == 'table' then
                    if L.map then
                        for k, v in pairs(list) do
                            into[k] = v
                        end
                    else
                        local n = #into
                        for j = 1, #list do
                            into[n + j] = list[j]
                        end
                    end
                end
            end
        end
        meta.parts, meta.partsOf = nil, nil
        forget(tag)
        return meta
    end
    local A = {}
    function A.Meta(meta)
        if type(meta) ~= 'table' then
            return nil
        end
        if meta.parts == nil then
            return meta
        end
        local parts, tag = count(meta.parts), meta.partsOf
        if not parts or tag == nil then
            return nil
        end
        local e = entry(tag)
        if e.parts and e.parts ~= parts then
            forget(tag)
            return nil
        end
        e.meta, e.parts = meta, parts
        return complete(tag, e)
    end
    function A.Chunk(part)
        if type(part) ~= 'table' then
            return nil
        end
        local parts, n, tag = count(part.parts), count(part.part), part.partsOf
        if not parts or not n or n > parts or tag == nil then
            return nil
        end
        local e = entry(tag)
        if e.parts and e.parts ~= parts then
            forget(tag)
            return nil
        end
        e.parts = parts
        if not e.chunks[n] then
            e.chunks[n] = part
            e.got = e.got + 1
        end
        return complete(tag, e)
    end
    function A.Pending()
        return #order
    end
    return A
end`],["shared/route.lua",`dejavu.Route = {}
local Route = dejavu.Route
Route.ROW_CHARS = 20
Route.MAX_SPAN_MS = 16777215
local OFF_COORD, OFF_VEL = 8388608, 32768
function Route.RowSql(base)
    return ("TO_BASE64(UNHEX(CONCAT(LPAD(HEX(\`ts\` - %d), 6, '0'), LPAD(HEX(\`x\` + %d), 6, '0'), LPAD(HEX(\`y\` + %d), 6, '0'), LPAD(HEX(\`flags\` & 65535), 4, '0'), LPAD(HEX(\`vx\` + %d), 4, '0'), LPAD(HEX(\`vy\` + %d), 4, '0'))))"):format(
        base,
        OFF_COORD,
        OFF_COORD,
        OFF_VEL,
        OFF_VEL
    )
end
Route.BODY_CHARS = 48
Route.STATE_CHARS = 60
local OFF_TINY = 128
local function hex(expr, digits)
    return ("LPAD(HEX(%s), %d, '0')"):format(expr, digits)
end
function Route.BodySql(base)
    local out = {
        hex(('\`ts\` - %d'):format(base), 6),
        hex(('\`x\` + %d'):format(OFF_COORD), 6),
        hex(('\`y\` + %d'):format(OFF_COORD), 6),
        hex(('\`z\` + %d'):format(OFF_COORD), 6),
        hex('\`heading\`', 4),
        hex('\`health\`', 4),
        hex('\`armour\`', 4),
        hex(('\`cam_pitch\` + %d'):format(OFF_VEL), 4),
        hex(('\`cam_yaw\` + %d'):format(OFF_VEL), 4),
        hex('\`flags\`', 4),
        hex(('\`vx\` + %d'):format(OFF_VEL), 4),
        hex(('\`vy\` + %d'):format(OFF_VEL), 4),
        hex(('\`vz\` + %d'):format(OFF_VEL), 4),
        hex('\`attitude\`', 8),
        hex(('\`steer\` + %d'):format(OFF_TINY), 2),
        "'00'",
    }
    return ('TO_BASE64(UNHEX(CONCAT(%s)))'):format(table.concat(out, ', '))
end
function Route.StateSql()
    local out = {
        hex('\`ts\`', 12),
        hex('\`state\`', 2),
        hex(('\`seat\` + %d'):format(OFF_TINY), 2),
        hex('\`weapon\`', 8),
        hex('\`veh_net\`', 8),
        hex('\`veh_model\`', 8),
        hex('\`ped_model\`', 8),
        hex('\`appearance_id\`', 8),
        hex('\`veh_colour\`', 8),
        hex('\`veh_attitude\`', 8),
        hex('\`veh_cond\`', 8),
        hex('COALESCE(\`mods_id\`, 0)', 8),
        "'00'",
    }
    return ('TO_BASE64(UNHEX(CONCAT(%s)))'):format(table.concat(out, ', '))
end
local VALUE = {}
do
    local alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
    for i = 1, #alphabet do
        VALUE[alphabet:byte(i)] = i - 1
    end
end
local byte = string.byte
local function thin(n, T, X, Y, F, eps, gapMs)
    local kept = {
        [1] = true,
        [n] = true,
    }
    local jump = dejavu.FLAG.TELEPORT
    for i = 1, n do
        if F[i] & jump ~= 0 then
            kept[i] = true
            if i > 1 then
                kept[i - 1] = true
            end
            if i < n then
                kept[i + 1] = true
            end
        end
    end
    local epsSq = eps * eps
    local from, to, top = { 1 }, { n }, 1
    while top > 0 do
        local a, b = from[top], to[top]
        top = top - 1
        local at, ax, ay = T[a], X[a], Y[a]
        local span = T[b] - at
        local dx, dy = X[b] - ax, Y[b] - ay
        local worst, where = 0.0, nil
        for i = a + 1, b - 1 do
            local u = span > 0 and (T[i] - at) / span or 0.0
            local ex, ey = X[i] - (ax + dx * u), Y[i] - (ay + dy * u)
            local d = ex * ex + ey * ey
            if d > worst then
                worst, where = d, i
            end
        end
        if where and worst > epsSq then
            kept[where] = true
            top = top + 1
            from[top], to[top] = a, where
            top = top + 1
            from[top], to[top] = where, b
        end
    end
    local last = T[1]
    for i = 2, n do
        if kept[i] then
            last = T[i]
        elseif T[i + 1] - last > gapMs then
            kept[i] = true
            last = T[i]
        end
    end
    return kept
end
local function read(s, p, words, W)
    local V = VALUE
    for i = 1, words, 4 do
        local a, b, c, d, e, f, g, h, k, l, m, n, o, q, r, t = byte(s, p, p + 15)
        W[i] = V[a] << 18 | V[b] << 12 | V[c] << 6 | V[d]
        if e then
            W[i + 1] = V[e] << 18 | V[f] << 12 | V[g] << 6 | V[h]
        end
        if k then
            W[i + 2] = V[k] << 18 | V[l] << 12 | V[m] << 6 | V[n]
        end
        if o then
            W[i + 3] = V[o] << 18 | V[q] << 12 | V[r] << 6 | V[t]
        end
        p = p + 16
    end
end
local function four(W, at)
    local w, o = at // 3 + 1, at % 3
    return (W[w] << 24 | (W[w + 1] or 0)) >> (16 - o * 8) & 0xFFFFFFFF
end
local function statesOf(text)
    local states, W = {}, {}
    for p = 1, #text, Route.STATE_CHARS do
        read(text, p, 15, W)
        states[#states + 1] = {
            ts = W[1] << 24 | W[2],
            state = W[3] >> 16,
            seat = (W[3] >> 8 & 255) - OFF_TINY,
            weapon = four(W, 8),
            net = four(W, 12),
            model = four(W, 16),
            ped = four(W, 20),
            look = four(W, 24),
            colour = four(W, 28),
            attitude = four(W, 32),
            cond = four(W, 36),
            mods = four(W, 40),
        }
    end
    return states
end
local NOTHING
local function unpackBodies(sent)
    local base, s, text = math.tointeger(sent.b), sent.s, sent.st
    if not base
        or type(s) ~= 'string'
        or type(text) ~= 'string'
        or #s % Route.BODY_CHARS ~= 0
        or #text % Route.STATE_CHARS ~= 0 then
        return {}
    end
    NOTHING = NOTHING
        or {
            state = 0,
            seat = dejavu.SEAT_NONE,
            weapon = 0,
            net = 0,
            model = 0,
            ped = 0,
            look = 0,
            colour = 0,
            attitude = 0,
            cond = 0,
            mods = 0,
        }
    local coord, vel = dejavu.COORD_SCALE, dejavu.VEL_SCALE
    local turn, cam, seen = dejavu.HEADING_SCALE, dejavu.CAM_SCALE, dejavu.FLAG.CAM_VALID
    local bucket = math.tointeger(tonumber(sent.k)) or 0
    local states = statesOf(text)
    local at, st = 0, NOTHING
    local rows, W, n = {}, {}, 0
    for p = 1, #s, Route.BODY_CHARS do
        read(s, p, 12, W)
        local ts = base + W[1]
        while states[at + 1] and states[at + 1].ts <= ts do
            at = at + 1
            st = states[at]
        end
        local w5, w6, w7, w8, w9, w10, w11, w12 = W[5], W[6], W[7], W[8], W[9], W[10], W[11], W[12]
        local heading = w5 >> 8
        local health = (w5 & 255) << 8 | w6 >> 16
        local armour = w6 & 0xFFFF
        local pitch = (w7 >> 8) - OFF_VEL
        local yaw = ((w7 & 255) << 8 | w8 >> 16) - OFF_VEL
        local flags = w8 & 0xFFFF
        local vx = (w9 >> 8) - OFF_VEL
        local vy = ((w9 & 255) << 8 | w10 >> 16) - OFF_VEL
        local vz = (w10 & 0xFFFF) - OFF_VEL
        local attitude = w11 << 8 | w12 >> 16
        local steer = (w12 >> 8 & 255) - OFF_TINY
        local looking = flags & seen ~= 0
        n = n + 1
        rows[n] = {
            ts,
            (W[2] - OFF_COORD) / coord,
            (W[3] - OFF_COORD) / coord,
            (W[4] - OFF_COORD) / coord,
            heading / turn,
            st.state,
            health,
            armour,
            st.weapon,
            st.net,
            st.model,
            st.seat,
            st.ped,
            looking and pitch / cam or nil,
            looking and yaw / cam or nil,
            flags,
            st.look,
            st.colour,
            bucket,
            attitude ~= 0 and attitude or st.attitude,
            vx / vel,
            vy / vel,
            vz / vel,
            steer,
            st.cond,
            st.mods,
        }
    end
    return rows
end
function Route.Unpack(sent)
    if sent.st then
        return unpackBodies(sent)
    end
    local base, s = math.tointeger(sent.b), sent.s
    if not base or type(s) ~= 'string' or #s % Route.ROW_CHARS ~= 0 then
        return {}
    end
    local coord, vel = dejavu.COORD_SCALE, dejavu.VEL_SCALE
    local V = VALUE
    local T, X, Y, F, VX, VY = {}, {}, {}, {}, {}, {}
    local n = 0
    for p = 1, #s, Route.ROW_CHARS do
        local a, b, c, d, e, f, g, h, i, j, k, l, m, o, q, r, t, u, v, w = byte(s, p, p + 19)
        n = n + 1
        T[n] = base + (V[a] << 18 | V[b] << 12 | V[c] << 6 | V[d])
        X[n] = ((V[e] << 18 | V[f] << 12 | V[g] << 6 | V[h]) - OFF_COORD) / coord
        Y[n] = ((V[i] << 18 | V[j] << 12 | V[k] << 6 | V[l]) - OFF_COORD) / coord
        local x1 = V[m] << 18 | V[o] << 12 | V[q] << 6 | V[r]
        local x2 = V[t] << 18 | V[u] << 12 | V[v] << 6 | V[w]
        F[n] = x1 >> 8
        VX[n] = (((x1 & 255) << 8 | x2 >> 16) - OFF_VEL) / vel
        VY[n] = ((x2 & 65535) - OFF_VEL) / vel
    end
    local eps = tonumber(sent.e) or 0
    local kept = eps > 0 and n > 2 and thin(n, T, X, Y, F, eps, tonumber(sent.g) or 4000) or nil
    local rows, m = {}, 0
    for i = 1, n do
        if not kept or kept[i] then
            m = m + 1
            rows[m] = {
                T[i],
                X[i],
                Y[i],
                0.0,
                0.0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                F[i],
                0,
                0,
                0,
                0,
                VX[i],
                VY[i],
                0.0,
                0,
                0,
                0,
            }
        end
    end
    return rows
end`],["shared/debug.lua",`dejavu.Debug = {}
local Debug = dejavu.Debug
local function warn(fmt, ...)
    local logger = dejavu.Log
    if logger and logger.Warn then
        logger.Warn(fmt, ...)
        return
    end
    local ok, message = pcall(string.format, fmt, ...)
    print(('[dejavu] %s'):format(ok and message or fmt))
end
local seen = {}
local seenSize = 0
local SEEN_CAP = 512
local counts = {}
function Debug.On(area)
    local cfg = dejavu.Config and dejavu.Config.Debug
    if not cfg or not cfg.enabled then
        return false
    end
    return cfg[area] == true
end
function Debug.Log(area, fmt, ...)
    if not Debug.On(area) then return end
    local logger = dejavu.Log
    if logger and logger.Debug then
        logger.Debug('[' .. area .. '] ' .. fmt, ...)
        return
    end
    local ok, message = pcall(string.format, fmt, ...)
    print(('[dejavu] [%s] %s'):format(area, ok and message or fmt))
end
function Debug.Anomaly(key, fmt, ...)
    local kind = key:gsub(':%-?%d+$', '')
    counts[kind] = (counts[kind] or 0) + 1
    if seen[key] then
        return false
    end
    if seenSize >= SEEN_CAP then
        seen, seenSize = {}, 0
    end
    seen[key] = true
    seenSize = seenSize + 1
    local cfg = dejavu.Config and dejavu.Config.Debug
    if cfg and cfg.enabled and cfg.anomalies then
        warn('anomaly: ' .. fmt, ...)
    end
    return true
end
function Debug.Anomalies()
    return counts
end
function Debug.AnomalyCount()
    local n = 0
    for _ in pairs(counts) do
        n = n + 1
    end
    return n
end`]],client:[["client/ui.lua",`dejavu.UI = {}
local UI = dejavu.UI
local cfg = dejavu.Config.UI
local resolvedMode = nil
local function resolveMode()
    if resolvedMode then
        return resolvedMode
    end
    local mode = cfg.notify
    if mode == 'auto' then
        if GetResourceState('ox_lib') == 'started' then
            mode = 'ox_lib'
        else
            return 'chat'
        end
    end
    resolvedMode = mode
    return mode
end
function UI.Notify(message, kind)
    local mode = resolveMode()
    kind = kind or 'inform'
    if mode == 'none' then return
    elseif mode == 'ox_lib' then
        local ok = pcall(function()
            exports.ox_lib:notify({
                title = 'dejavu',
                description = message,
                type = kind == 'error' and 'error' or (kind == 'success' and 'success' or 'inform'),
                position = 'top-right',
            })
        end)
        if ok then return end
        mode = 'chat'
    end
    if mode == 'event' then
        TriggerEvent(cfg.notifyEvent, message, kind)
        return
    end
    TriggerEvent('chat:addMessage', {
        color = kind == 'error' and { 255, 107, 107 } or { 180, 180, 255 },
        multiline = true,
        args = { 'dejavu', message },
    })
end
function UI.Theme()
    return {
        theme = cfg.theme,
        font = {
            family = cfg.font.family,
            url = cfg.font.url,
            size = cfg.font.size,
        },
    }
end
function UI.UsingBuiltIn()
    return cfg.useBuiltInUi == true
end`],["client/session.lua",`dejavu.Session = {}
local Session = dejavu.Session
local FLAG_TELEPORT = (dejavu.FLAG and dejavu.FLAG.TELEPORT) or 0
local signedHash = dejavu.Util.SignedHash
local unpackAttitude = dejavu.Util.UnpackAttitude
local STATE_ON_FOOT = (dejavu.STATE and dejavu.STATE.ON_FOOT) or 0
local msqrt = math.sqrt
local mmax = math.max
local mmin = math.min
local mceil = math.ceil
local mabs = math.abs
local tmove = table.move
local HUGE = math.huge
local cfg = dejavu.Config.Playback
local R_T, R_X, R_Y, R_Z = 1, 2, 3, 4
local R_HEADING, R_STATE = 5, 6
local R_HEALTH, R_ARMOUR = 7, 8
local R_WEAPON = 9
local R_VEHNET, R_VEHMODEL, R_SEAT = 10, 11, 12
local R_PEDMODEL, R_CAMPITCH, R_CAMYAW, R_FLAGS = 13, 14, 15, 16
local R_APPEARANCE = 17
local R_VEHCOLOUR = 18
local R_BUCKET = 19
local R_ATTITUDE = 20
local R_VX, R_VY, R_VZ = 21, 22, 23
local R_STEER, R_VEHCOND = 24, 25
local R_VEHMODS = 26
local FLAG_VELOCITY = (dejavu.FLAG and dejavu.FLAG.VELOCITY) or 0
local FLAG_CAM_READ = (dejavu.FLAG and dejavu.FLAG.CAM_READ) or 0
local STILL_SQ = 0.09
local halfStepMs = ((dejavu.Config and dejavu.Config.Capture and dejavu.Config.Capture.intervalMs) or 1000) / 2
local state = {
    status = 'idle',
    sessionId = nil,
    startTs = 0,
    endTs = 0,
    centre = nil,
    radius = 0,
    identities = {},
    appearances = {},
    vehicleMods = {},
    vehicleModsRaw = {},
    tracks = {},
    events = {},
    facts = {},
    running = {},
    channels = {},
    hidden = {},
    playhead = 0,
    rate = 1.0,
    lastRate = 1.0,
    rangeFrom = nil,
    rangeTo = nil,
    loop = false,
}
local cursors = {}
local parkMemo = {}
local detailed = {}
local covered = {}
local detailRestart = {}
local coverNext = {}
local lightCovered = {}
local sampleCache = {}
local sampleToken = {}
local frameToken = 0
local brackets = {}
local presence = {}
local EVENT = dejavu.EVENT
local colours = {}
local rosterVersion = 0
function Session.RosterVersion()
    return rosterVersion
end
local function rosterChanged()
    rosterVersion = rosterVersion + 1
end
local colourOverride = {}
local resetAuto
local autoSpanChanged
local function buildPresence()
    presence = {}
    local events = state.events
    for i = 1, #events do
        local entry = events[i]
        local ts, identityId, kind = entry[1], entry[2], entry[3]
        local flag
        if kind == EVENT.DISCONNECT then
            flag = false
        elseif kind == EVENT.CONNECT or kind == EVENT.SPAWN then
            flag = true
        end
        if flag ~= nil and identityId then
            local list = presence[identityId]
            if not list then
                list = {}
                presence[identityId] = list
            end
            list[#list + 1] = {
                t = ts,
                present = flag,
            }
        end
    end
    for _, list in pairs(presence) do
        table.sort(list, function(a, b)
            return a.t < b.t
        end)
    end
end
local function isPresent(identityId, t)
    local list = presence[identityId]
    if not list then
        return true
    end
    local result = true
    for i = 1, #list do
        if list[i].t > t then
            break
        end
        result = list[i].present
    end
    return result
end
local function rebuildDerived()
    local events = state.events or {}
    state.noclip = {}
    state.kills = {}
    for i = 1, #events do
        local e = events[i]
        local ts, identityId, kind = e[1], e[2], e[3]
        if kind == EVENT.NOCLIP_ON or kind == EVENT.NOCLIP_OFF then
            local list = state.noclip[identityId]
            if not list then
                list = {}
                state.noclip[identityId] = list
            end
            list[#list + 1] = {
                ts = ts,
                on = kind == EVENT.NOCLIP_ON,
            }
        elseif kind == EVENT.KILL and type(e[7]) == 'string' then
            local victim = tonumber(e[7]:match('^(%d+)|'))
            if victim and victim > 0 then
                state.kills[#state.kills + 1] = {
                    ts = ts,
                    killer = identityId,
                    victim = victim,
                }
            end
        end
    end
    table.sort(state.kills, function(a, b)
        return a.ts < b.ts
    end)
    for _, list in pairs(state.noclip) do
        table.sort(list, function(a, b)
            return a.ts < b.ts
        end)
    end
    buildPresence()
end
function Session.BeginLoad(meta)
    state.status = 'loading'
    state.sessionId = meta.sessionId
    state.detail = meta.detail or dejavu.DETAIL.FULL
    Session.ClearDetail()
    state.startTs = meta.startTs
    state.endTs = meta.endTs
    state.centre = meta.centre
    state.radius = meta.radius
    state.identities = meta.identities or {}
    rosterChanged()
    state.insideRadius = meta.insideRadius or {}
    state.appearances = meta.appearances or {}
    state.events = meta.events or {}
    state.facts = meta.facts or {}
    state.running = meta.running or {}
    state.factsTruncated = meta.factsTruncated == true
    state.channels = meta.channels or {}
    state.truncated = meta.truncated == true
    state.eventsTruncated = meta.eventsTruncated == true
    state.eventsDropped = meta.eventsDropped or {}
    state.tracks = {}
    state.hidden = {}
    colourOverride = {}
    state.playhead = meta.startTs
    state.anchorAt = nil
    state.rate = 0.0
    state.transient = false
    state.skipping = false
    state.rangeFrom, state.rangeTo, state.loop = nil, nil, false
    cursors = {}
    parkMemo = {}
    sampleCache = {}
    brackets = {}
    sampleToken = {}
    presence = {}
    colours = {}
    state.windowSpanMs = math.max(1000, (meta.endTs or 0) - (meta.startTs or 0))
    resetAuto()
    rebuildDerived()
    Session.ResetExtend()
end
function Session.AppendChunk(sessionId, identityId, rows)
    if sessionId ~= state.sessionId then return end
    local track = state.tracks[identityId]
    if not track then
        track = {}
        state.tracks[identityId] = track
    end
    for i = 1, #rows do
        track[#track + 1] = rows[i]
    end
end
function Session.FinishLoad(sessionId)
    if sessionId ~= state.sessionId then return end
    state.status = 'ready'
    state.playhead = state.startTs
    state.rate = 1.0
    state.anchorAt = nil
    cursors = {}
    parkMemo = {}
    sampleCache = {}
    brackets = {}
    sampleToken = {}
    frameToken = frameToken + 1
    buildPresence()
    local showAll = dejavu.Config.Playback.showAllOnLoad == true
    if not showAll then
        Session.HideAll()
    end
    if showAll then
        local wanted = {}
        for identityId in pairs(state.identities) do
            wanted[#wanted + 1] = identityId
        end
        Session.RequestDetail(wanted)
    end
end
local extendState = {
    phase = 'idle',
    reason = nil,
    askedFor = nil,
    asks = 0,
}
local followId = nil
local extendAskedAt = nil
function Session.ResetExtend()
    extendState = {
        phase = 'idle',
        reason = nil,
        askedFor = nil,
        asks = 0,
    }
    extendAskedAt = nil
    state.stoppedAtEnd = nil
end
function Session.SetFollow(identityId)
    local id = tonumber(identityId)
    followId = (id and id > 0) and math.floor(id) or nil
    if extendState.phase == 'refused' then
        Session.ResetExtend()
    end
end
function Session.FollowTarget()
    local id = followId
    if not id then
        return nil
    end
    if not state.identities[id] then
        return nil
    end
    if state.hidden[id] then
        return nil
    end
    local track = state.tracks[id]
    if not track or #track == 0 then
        return nil
    end
    return id
end
local function extendSpanMs()
    local span = tonumber(state.windowSpanMs) or 0
    if span < 1000 then
        span = 1000
    end
    local cap = (tonumber(cfg.maxWindowSeconds) or 3600) * 1000
    if span > cap then
        span = cap
    end
    return span
end
local function extendLeadMs()
    local seconds = tonumber(cfg.extendLeadSeconds) or 20
    return math.max(2, seconds) * 1000
end
function Session.WantsExtend()
    if state.status ~= 'ready' then
        return false
    end
    if (state.rate or 0) <= 0 then
        return false
    end
    if not Session.FollowTarget() then
        return false
    end
    local endTs = state.endTs or 0
    local head = state.playhead or 0
    if head >= endTs then
        return true
    end
    return ((endTs - head) / state.rate) < extendLeadMs()
end
local function maybeExtend()
    if extendState.phase ~= 'idle' then return end
    if not Session.WantsExtend() then return end
    local endTs = state.endTs or 0
    local span = extendSpanMs()
    local now = (GetCloudTimeAsInt and (GetCloudTimeAsInt() * 1000)) or endTs
    if endTs >= now - 1000 then
        extendState.phase = 'refused'
        extendState.reason = 'This is the most recent history there is; '
            .. 'playback stops at the end of the loaded window'
        return
    end
    local to = endTs + span
    if to > now then
        to = now
    end
    if to - endTs < 1000 then
        extendState.phase = 'refused'
        extendState.reason = 'This is the most recent history there is; '
            .. 'playback stops at the end of the loaded window'
        return
    end
    local asked = GetGameTimer()
    if extendAskedAt and asked - extendAskedAt < 1500 then return end
    extendState.phase = 'asking'
    extendState.reason = nil
    extendState.askedFor = {
        from = endTs,
        to = to,
    }
    extendState.asks = extendState.asks + 1
    extendAskedAt = asked
    TriggerServerEvent(dejavu.NET.REQUEST, {
        sessionId = state.sessionId,
        extend = true,
        centre = state.centre,
        radius = state.radius,
        startTs = endTs,
        endTs = to,
        detail = state.detail,
    })
end
function Session.ExtendLoad(meta)
    if type(meta) ~= 'table' then
        return false
    end
    if meta.sessionId ~= state.sessionId then
        return false
    end
    if state.status ~= 'ready' then
        return false
    end
    local from, to = tonumber(meta.startTs), tonumber(meta.endTs)
    if not from or not to or to <= from then
        return false
    end
    if from ~= state.endTs then
        extendState.phase = 'refused'
        extendState.reason = 'The next span did not join the loaded one; '
            .. 'playback stops at the end of the loaded window'
        return false
    end
    if (meta.detail or state.detail) ~= state.detail then
        extendState.phase = 'refused'
        extendState.reason = 'The next span came back at a different detail; '
            .. 'playback stops at the end of the loaded window'
        return false
    end
    local newIds = nil
    for id, info in pairs(meta.identities or {}) do
        if state.identities[id] == nil then
            newIds = newIds or {}
            newIds[#newIds + 1] = tonumber(id) or id
        end
        state.identities[id] = info
    end
    for id, v in pairs(meta.insideRadius or {}) do
        if v then
            state.insideRadius[id] = v
        end
    end
    for id, look in pairs(meta.appearances or {}) do
        state.appearances[tonumber(id) or id] = look
    end
    local events = state.events
    local lastTs = (#events > 0) and events[#events][1] or -math.huge
    local disordered = false
    for i = 1, #(meta.events or {}) do
        local e = meta.events[i]
        if (e[1] or 0) < lastTs then
            disordered = true
        end
        lastTs = e[1] or lastTs
        events[#events + 1] = e
    end
    if disordered then
        table.sort(events, function(a, b)
            return (a[1] or 0) < (b[1] or 0)
        end)
    end
    local facts = state.facts
    for i = 1, #(meta.facts or {}) do
        facts[#facts + 1] = meta.facts[i]
    end
    local running, from = state.running, tonumber(meta.startTs) or 0
    for _, row in ipairs(meta.running or {}) do
        if (row[1] or 0) >= from then
            running[#running + 1] = row
        end
    end
    for key, spec in pairs(meta.channels or {}) do
        state.channels[key] = spec
    end
    if meta.factsTruncated == true then
        state.factsTruncated = true
    end
    if meta.truncated == true then
        state.truncated = true
    end
    if meta.eventsTruncated == true then
        state.eventsTruncated = true
    end
    local dropped = meta.eventsDropped
    if type(dropped) == 'table' then
        local held = state.eventsDropped
        local seen = {}
        for i = 1, #held do
            seen[held[i]] = true
        end
        for i = 1, #dropped do
            if not seen[dropped[i]] then
                seen[dropped[i]] = true
                held[#held + 1] = dropped[i]
            end
        end
    end
    rebuildDerived()
    if newIds and not (cfg.showAllOnLoad == true) then
        for i = 1, #newIds do
            state.hidden[newIds[i]] = true
        end
    end
    state.endTs = to
    if newIds then
        rosterChanged()
    end
    sampleCache = {}
    brackets = {}
    sampleToken = {}
    frameToken = frameToken + 1
    autoSpanChanged()
    extendState.phase = 'idle'
    extendState.reason = nil
    extendState.askedFor = nil
    if state.stoppedAtEnd and (state.rate or 0) == 0 and (state.playhead or 0) == from then
        state.rate = state.stoppedAtEnd
        state.anchorAt = nil
    end
    state.stoppedAtEnd = nil
    return true
end
function Session.NoteExtendRefused(reason)
    extendState.phase = 'refused'
    extendState.reason = (type(reason) == 'string' and #reason > 0) and reason
        or 'The next span could not be loaded; playback stops at the end of ' .. 'the loaded window'
    extendState.askedFor = nil
end
function Session.ExtendState()
    return extendState.phase, extendState.reason
end
function Session.ExtendAsks()
    return extendState.asks
end
local AUTO_EVAL_WALL_MS = 500
local AUTO_EVAL_HEAD_MS = 1000
local AUTO_HOLD_MS = 3000
local AUTO_MIN_SPAN_MS = 1500
local AUTO_CAP_DEFAULT = 12
local PROX_STEPS = { 0, 25, 50, 100 }
local occupancy = {
    vehicles = {},
    partial = false,
    failed = false,
}
local proximity = {
    subject = nil,
    radius = 0,
    spans = {},
    partial = false,
    failed = false,
}
local autoShown = {}
local autoHeldAt = {}
local manualHidden = {}
local manualShown = {}
local autoCapped, autoWaiting = false, 0
local lastAutoEvalAt, lastAutoEvalHead = nil, nil
local occAskKey, occProbeKey, proxAskKey = nil, nil, nil
local autoStateOut = {}
resetAuto = function()
    occupancy = {
        vehicles = {},
        partial = false,
        failed = false,
    }
    proximity = {
        subject = nil,
        radius = 0,
        spans = {},
        partial = false,
        failed = false,
    }
    autoShown = {}
    autoHeldAt = {}
    manualHidden = {}
    manualShown = {}
    autoCapped, autoWaiting = false, 0
    lastAutoEvalAt, lastAutoEvalHead = nil, nil
    occAskKey, occProbeKey, proxAskKey = nil, nil, nil
end
local function inWindow(identityId)
    return state.identities[identityId] ~= nil or state.identities[tostring(identityId)] ~= nil
end
local function shownByChoice(identityId)
    return state.hidden[identityId] ~= true and autoShown[identityId] == nil
end
local function autoApply(identityId, reason, head)
    if manualHidden[identityId] then return end
    local was = autoShown[identityId]
    autoShown[identityId] = reason
    if was == nil then
        autoHeldAt[identityId] = head
    end
    if state.hidden[identityId] ~= true and was == reason then return end
    state.hidden[identityId] = nil
    rosterChanged()
    Session.RequestDetail({ identityId })
end
local function autoRelease(identityId)
    if autoShown[identityId] == nil then return end
    autoShown[identityId] = nil
    autoHeldAt[identityId] = nil
    if manualShown[identityId] then return end
    state.hidden[identityId] = true
    rosterChanged()
end
local function proximitySubject()
    local id = followId
    if not id then
        return nil
    end
    if not inWindow(id) then
        return nil
    end
    if state.hidden[id] == true then
        return nil
    end
    return id
end
function Session.AutoRadius()
    local auto = cfg.autoShow
    local m = auto and tonumber(auto.proximityM) or 0
    if not m or m ~= m or m < 0 then
        return 0
    end
    return m
end
function Session.SetAutoRadius(metres)
    local m = tonumber(metres)
    if not m or m ~= m or m < 0 then
        m = 0
    end
    local best, bestGap = PROX_STEPS[1], math.huge
    for i = 1, #PROX_STEPS do
        local gap = mabs(PROX_STEPS[i] - m)
        if gap < bestGap then
            best, bestGap = PROX_STEPS[i], gap
        end
    end
    cfg.autoShow = cfg.autoShow or {}
    cfg.autoShow.proximityM = best
    proximity = {
        subject = nil,
        radius = 0,
        spans = {},
        partial = false,
        failed = false,
    }
    proxAskKey = nil
    return best
end
local function autoCap()
    local auto = cfg.autoShow
    local n = auto and tonumber(auto.cap) or nil
    if not n or n ~= n or n < 0 then
        n = AUTO_CAP_DEFAULT
    end
    return math.floor(n)
end
local function spanCovers(span, t)
    if type(span) ~= 'table' then
        return false
    end
    local from, to = tonumber(span.from), tonumber(span.to)
    if not from or not to then
        return false
    end
    if (to - from) < AUTO_MIN_SPAN_MS then
        return false
    end
    return t >= from and t <= to
end
local function stretchAt(stretches, t)
    if type(stretches) ~= 'table' then
        return nil
    end
    for i = 1, #stretches do
        if spanCovers(stretches[i], t) then
            return stretches[i]
        end
    end
    return nil
end
local function driverAt(seats, t)
    local bestId, bestFrom = nil, nil
    for idStr, stretches in pairs(seats) do
        local id = tonumber(idStr)
        if id and type(stretches) == 'table' then
            for i = 1, #stretches do
                local s = stretches[i]
                if spanCovers(s, t) and tonumber(s.seat) == -1 then
                    local from = tonumber(s.from)
                    if not bestId or from < bestFrom or (from == bestFrom and id < bestId) then
                        bestId, bestFrom = id, from
                    end
                end
            end
        end
    end
    return bestId
end
function Session.DriverNote(vehNet, t)
    local veh = occupancy.vehicles[tostring(vehNet)]
    if not veh or type(veh.seats) ~= 'table' then
        return nil
    end
    local driver = driverAt(veh.seats, t)
    if driver then
        if Session.HasDetail(driver) then
            return nil
        end
        return {
            kind = 'pending',
            identityId = driver,
        }
    end
    if occupancy.partial or occupancy.failed then
        return nil
    end
    return { kind = 'missing' }
end
local function proxAnswerValid()
    local radius = Session.AutoRadius()
    if radius <= 0 then
        return false
    end
    local subject = proximitySubject()
    if not subject then
        return false
    end
    return proximity.subject == subject and proximity.radius == radius
end
local function qualifying(t, out)
    for k in pairs(out) do
        out[k] = nil
    end
    for _, veh in pairs(occupancy.vehicles) do
        local seats = veh.seats
        if type(seats) == 'table' then
            local chosen = false
            for idStr, stretches in pairs(seats) do
                local id = tonumber(idStr)
                if id and stretchAt(stretches, t) and shownByChoice(id) then
                    chosen = true
                    break
                end
            end
            if chosen then
                for idStr, stretches in pairs(seats) do
                    local id = tonumber(idStr)
                    if id and inWindow(id) and stretchAt(stretches, t) and not shownByChoice(id) then
                        out[id] = 'vehicle'
                    end
                end
            end
        end
    end
    for _, veh in pairs(occupancy.vehicles) do
        local seats = veh.seats
        if type(seats) == 'table' then
            local anyShown = false
            for idStr, stretches in pairs(seats) do
                local id = tonumber(idStr)
                if id and stretchAt(stretches, t) and (state.hidden[id] ~= true or out[id]) then
                    anyShown = true
                end
            end
            local driver = anyShown and driverAt(seats, t) or nil
            if driver and inWindow(driver) and not shownByChoice(driver) then
                out[driver] = 'vehicle'
            end
        end
    end
    local subject = proximitySubject()
    if proxAnswerValid() then
        for idStr, spans in pairs(proximity.spans) do
            local id = tonumber(idStr)
            if id and id ~= subject and inWindow(id) and not shownByChoice(id) and not out[id] then
                for i = 1, #spans do
                    if spanCovers(spans[i], t) then
                        out[id] = 'nearby'
                        break
                    end
                end
            end
        end
    end
    return out
end
local qualified = {}
local admitOrder = {}
local function maybeAskAuto()
    if not state.sessionId or state.status ~= 'ready' then return end
    local startTs, endTs = state.startTs or 0, state.endTs or 0
    local probe = ('%d|%.0f|%.0f'):format(rosterVersion, startTs, endTs)
    if probe ~= occProbeKey then
        occProbeKey = probe
        local subjects, n = {}, 0
        for id in pairs(state.identities) do
            local num = tonumber(id) or id
            if type(num) == 'number' and state.hidden[num] ~= true then
                n = n + 1
                subjects[n] = num
            end
        end
        if n > 0 then
            table.sort(subjects)
            local key = ('%.0f|%.0f|%s'):format(startTs, endTs, table.concat(subjects, ','))
            if key ~= occAskKey then
                occAskKey = key
                TriggerServerEvent(dejavu.NET.OCCUPANCY_REQ, {
                    sessionId = state.sessionId,
                    startTs = startTs,
                    endTs = endTs,
                    identities = subjects,
                })
            end
        end
    end
    local radius = Session.AutoRadius()
    local subject = proximitySubject()
    if radius > 0 and subject then
        local key = ('%d|%s|%.0f|%.0f'):format(subject, radius, startTs, endTs)
        if key ~= proxAskKey then
            proxAskKey = key
            TriggerServerEvent(dejavu.NET.PROXIMITY_REQ, {
                sessionId = state.sessionId,
                subject = subject,
                radius = radius,
                startTs = startTs,
                endTs = endTs,
            })
        end
    end
end
function Session.EvaluateAutoShow(force)
    if state.status ~= 'ready' then
        return 0
    end
    local now = GetGameTimer()
    local head = state.playhead or state.startTs or 0
    if force ~= true then
        local wall = lastAutoEvalAt and (now - lastAutoEvalAt) or math.huge
        local moved = lastAutoEvalHead and mabs(head - lastAutoEvalHead) or math.huge
        if wall < AUTO_EVAL_WALL_MS and moved < AUTO_EVAL_HEAD_MS then
            return Session.AutoCount()
        end
    end
    lastAutoEvalAt, lastAutoEvalHead = now, head
    maybeAskAuto()
    qualifying(head, qualified)
    local nearbyHolds = proxAnswerValid()
    for id, reason in pairs(autoShown) do
        if qualified[id] == nil then
            local held = autoHeldAt[id]
            local mayHold = (reason ~= 'nearby') or nearbyHolds
            if mayHold and held and mabs(head - held) < AUTO_HOLD_MS then
                qualified[id] = reason
            end
        else
            autoHeldAt[id] = head
        end
    end
    local cap = autoCap()
    local n = 0
    for i = #admitOrder, 1, -1 do
        admitOrder[i] = nil
    end
    for id, reason in pairs(qualified) do
        n = n + 1
        admitOrder[n] = id
        qualified[id] = reason
    end
    table.sort(admitOrder, function(a, b)
        local ha, hb = autoShown[a] ~= nil, autoShown[b] ~= nil
        if ha ~= hb then
            return ha
        end
        local va, vb = qualified[a] == 'vehicle', qualified[b] == 'vehicle'
        if va ~= vb then
            return va
        end
        return a < b
    end)
    local admitted = 0
    for i = 1, n do
        local id = admitOrder[i]
        if admitted < cap then
            admitted = admitted + 1
            autoApply(id, qualified[id], head)
        else
            qualified[id] = nil
        end
    end
    autoCapped = n > cap
    autoWaiting = autoCapped and (n - cap) or 0
    for id in pairs(autoShown) do
        if qualified[id] == nil then
            autoRelease(id)
        end
    end
    return admitted
end
autoSpanChanged = function()
    lastAutoEvalAt, lastAutoEvalHead = nil, nil
end
function Session.AutoCount()
    local n = 0
    for _ in pairs(autoShown) do
        n = n + 1
    end
    return n
end
function Session.AutoReason(identityId)
    return autoShown[identityId]
end
function Session.AutoState()
    local out = autoStateOut
    out.radius = Session.AutoRadius()
    out.subject = proximitySubject()
    out.cap = autoCap()
    out.shown = Session.AutoCount()
    out.capped = autoCapped
    out.waiting = autoWaiting
    out.partial = (occupancy.partial == true) or (proximity.partial == true)
    out.failed = (occupancy.failed == true) or (proximity.failed == true)
    if out.failed then
        out.partial = true
    end
    return out
end
function Session.ApplyOccupancy(sessionId, payload)
    if sessionId ~= state.sessionId then return end
    if type(payload) ~= 'table' then return end
    if payload.failed == true then
        occupancy.failed = true
        occAskKey, occProbeKey = nil, nil
        return
    end
    occupancy = {
        vehicles = type(payload.vehicles) == 'table' and payload.vehicles or {},
        partial = payload.partial == true or payload.capped == true,
        failed = false,
    }
end
function Session.ApplyProximity(sessionId, payload)
    if sessionId ~= state.sessionId then return end
    if type(payload) ~= 'table' then return end
    if payload.failed == true then
        proximity.failed = true
        proxAskKey = nil
        return
    end
    local coveredTo = tonumber(payload.coveredTo)
    local endTs = tonumber(payload.endTs) or tonumber(state.endTs)
    local short = (coveredTo ~= nil) and (endTs ~= nil) and (coveredTo < endTs)
    proximity = {
        subject = tonumber(payload.subject),
        radius = tonumber(payload.radius) or 0,
        spans = type(payload.spans) == 'table' and payload.spans or {},
        partial = payload.partial == true or payload.capped == true or short,
        failed = false,
    }
end
local function maxLoadedMs()
    local ms = (tonumber(cfg.maxLoadedSeconds) or 7200) * 1000
    local floor = 2 * extendSpanMs()
    if ms < floor then
        ms = floor
    end
    return ms
end
function Session.RetireRows()
    if state.status ~= 'ready' then
        return false
    end
    local startTs, endTs = state.startTs or 0, state.endTs or 0
    local limit = maxLoadedMs()
    if endTs - startTs <= limit then
        return false
    end
    local cut = endTs - limit
    local head = state.playhead or startTs
    if cut > head then
        cut = head
    end
    cut = math.floor(cut)
    if cut <= startTs then
        return false
    end
    state.startTs = cut
    for id, track in pairs(state.tracks) do
        local first = 1
        while first <= #track and track[first][R_T] < cut do
            first = first + 1
        end
        if first > 1 then
            first = first - 1
        end
        if first > 1 then
            local out, n = {}, 0
            for i = first, #track do
                n = n + 1
                out[n] = track[i]
            end
            state.tracks[id] = out
            cursors[id] = nil
            parkMemo[id] = nil
            sampleCache[id] = nil
            brackets[id] = nil
            sampleToken[id] = nil
            local c = covered[id]
            if c and c.from < cut then
                if c.to <= cut then
                    covered[id] = nil
                    detailed[id] = nil
                else
                    c.from = cut
                end
            end
            local lc = lightCovered[id]
            if lc and lc.from < cut then
                if lc.to <= cut then
                    lightCovered[id] = nil
                else
                    lc.from = cut
                end
            end
        end
    end
    local keep = {}
    local events = state.events
    for i = 1, #events do
        local e = events[i]
        if (e[1] or 0) < cut then
            local id, kind = e[2], e[3]
            if id and (kind == EVENT.CONNECT or kind == EVENT.SPAWN or kind == EVENT.DISCONNECT) then
                keep['p' .. tostring(id)] = e
            elseif id and (kind == EVENT.NOCLIP_ON or kind == EVENT.NOCLIP_OFF) then
                keep['n' .. tostring(id)] = e
            end
        end
    end
    local kept, n = {}, 0
    for _, e in pairs(keep) do
        n = n + 1
        kept[n] = e
    end
    table.sort(kept, function(a, b)
        return (a[1] or 0) < (b[1] or 0)
    end)
    for i = 1, #events do
        local e = events[i]
        if (e[1] or 0) >= cut then
            n = n + 1
            kept[n] = e
        end
    end
    state.events = kept
    local facts, fkept, fn = state.facts, {}, 0
    for i = 1, #facts do
        if (facts[i][1] or 0) >= cut then
            fn = fn + 1
            fkept[fn] = facts[i]
        end
    end
    state.facts = fkept
    local rkept = {}
    for _, row in ipairs(state.running) do
        if (row[1] or 0) + (row[7] or 0) >= cut then
            rkept[#rkept + 1] = row
        end
    end
    state.running = rkept
    rebuildDerived()
    frameToken = frameToken + 1
    rosterChanged()
    return true
end
function Session.Clear()
    state.status = 'idle'
    state.sessionId = nil
    state.tracks = {}
    state.identities = {}
    state.events = {}
    state.facts = {}
    state.running = {}
    state.factsTruncated = false
    state.eventsTruncated = false
    state.eventsDropped = {}
    state.channels = {}
    state.hidden = {}
    state.appearances = {}
    state.vehicleMods = {}
    state.vehicleModsRaw = {}
    state.insideRadius = {}
    state.noclip = nil
    state.kills = nil
    state.truncated = false
    state.rangeFrom, state.rangeTo, state.loop = nil, nil, false
    presence = {}
    colours = {}
    cursors = {}
    parkMemo = {}
    sampleCache = {}
    brackets = {}
    sampleToken = {}
    frameToken = frameToken + 1
    followId = nil
    Session.ResetExtend()
    resetAuto()
end
local SHUTTLE_MIN, SHUTTLE_MAX = 0.1, 16.0
local SKIP_FAST_MIN, SKIP_FAST_MAX = 2.0, 16.0
local SKIP_MAX_SPANS = 4096
local SKIP_JUMP_SHOW_MS = 900
Session.SHUTTLE_MIN, Session.SHUTTLE_MAX = SHUTTLE_MIN, SHUTTLE_MAX
local skip = {
    on = false,
    jump = false,
    fast = 16.0,
    spans = {},
    forStart = nil,
    forEnd = nil,
    jumpedAt = nil,
}
local function skipLive()
    return skip.on and skip.forStart == state.startTs and skip.forEnd == state.endTs
end
local function spanIndex(t)
    local spans = skip.spans
    local lo, hi = 1, #spans
    local found = 0
    while lo <= hi do
        local mid = (lo + hi) // 2
        if spans[mid][1] <= t then
            found = mid
            lo = mid + 1
        else
            hi = mid - 1
        end
    end
    return found
end
local function inSpan(t)
    local i = spanIndex(t)
    return i > 0 and t < skip.spans[i][2], i
end
local function skipRestore(nowMs, at)
    state.skipping = false
    if (state.rate or 0) ~= 0 then
        state.rate = state.lastRate ~= 0.0 and state.lastRate or 1.0
    end
    if nowMs and at then
        state.anchorAt = nowMs
        state.anchorHead = at
    else
        state.anchorAt = nil
    end
end
local function skipAdjust(nowMs, at)
    if state.transient or not skipLive() then
        if state.skipping then
            skipRestore(nowMs, at)
        end
        return at
    end
    local spans = skip.spans
    local forward = state.rate > 0
    local base = state.lastRate ~= 0.0 and state.lastRate or 1.0
    if state.skipping then
        local head = state.playhead
        local headIn, h = inSpan(head)
        local enter = nil
        if headIn then
            enter = head
        elseif forward then
            local nxt = spans[h + 1]
            if nxt and nxt[1] <= at then
                enter = nxt[1]
            end
        elseif h > 0 and spans[h][2] - 1 >= at then
            enter = spans[h][2] - 1
        end
        if enter then
            state.skipping = false
            state.rate = base
            state.anchorAt = nowMs
            state.anchorHead = enter
            return enter
        end
    end
    local inside, i = inSpan(at)
    if inside then
        return at
    end
    if skip.jump then
        local target
        if forward then
            target = spans[i + 1] and spans[i + 1][1] or state.endTs
        else
            target = i > 0 and (spans[i][2] - 1) or state.startTs
        end
        skip.jumpedAt = nowMs
        state.skipping = false
        state.anchorAt = nowMs
        state.anchorHead = target
        cursors = {}
        return target
    end
    local fast = (forward and 1 or -1) * mmax(skip.fast, mabs(base))
    if not state.skipping or state.rate ~= fast then
        state.skipping = true
        state.rate = fast
        state.anchorAt = nowMs
        state.anchorHead = at
    end
    return at
end
function Session.SetSkip(opts)
    opts = type(opts) == 'table' and opts or {}
    if opts.on ~= true then
        skip.on = false
        skip.spans = {}
        skip.forStart, skip.forEnd = nil, nil
        if state.skipping then
            skipRestore()
        end
        return false
    end
    local fast = tonumber(opts.fast) or 16.0
    if fast ~= fast then
        fast = 16.0
    end
    skip.fast = mmin(mmax(fast, SKIP_FAST_MIN), SKIP_FAST_MAX)
    skip.jump = opts.jump == true
    skip.forStart = tonumber(opts.startTs)
    skip.forEnd = tonumber(opts.endTs)
    local list = {}
    if type(opts.spans) == 'table' then
        for k = 1, mmin(#opts.spans, SKIP_MAX_SPANS) do
            local s = opts.spans[k]
            local a = type(s) == 'table' and tonumber(s[1]) or nil
            local b = type(s) == 'table' and tonumber(s[2]) or nil
            if a and b and a == a and b == b and b > a then
                list[#list + 1] = { a, b }
            end
        end
    end
    table.sort(list, function(x, y)
        return x[1] < y[1]
    end)
    local merged = {}
    for k = 1, #list do
        local last = merged[#merged]
        if last and list[k][1] <= last[2] then
            if list[k][2] > last[2] then
                last[2] = list[k][2]
            end
        else
            merged[#merged + 1] = { list[k][1], list[k][2] }
        end
    end
    skip.spans = merged
    skip.on = true
    if state.skipping then
        skipRestore()
    end
    return true
end
function Session.Skipping()
    if state.skipping then
        return true
    end
    return skip.jumpedAt ~= nil and (GetGameTimer() - skip.jumpedAt) < SKIP_JUMP_SHOW_MS
end
function Session.BaseRate()
    return state.lastRate
end
function Session.Shuttle(rate, transient)
    local r = tonumber(rate)
    if not r or r ~= r then
        return nil
    end
    if r ~= 0 then
        local mag = mmin(mmax(mabs(r), SHUTTLE_MIN), SHUTTLE_MAX)
        r = r < 0 and -mag or mag
    end
    if transient then
        state.rate = r
        state.transient = true
        state.skipping = false
        state.anchorAt = nil
    else
        Session.SetRate(r)
    end
    return r
end
function Session.Advance(nowMs)
    if state.status ~= 'ready' or state.rate == 0.0 then
        state.anchorAt = nil
        return
    end
    if not state.anchorAt then
        state.anchorAt = nowMs
        state.anchorHead = state.playhead
        return
    end
    frameToken = frameToken + 1
    local at = state.anchorHead + ((nowMs - state.anchorAt) * state.rate)
    if skip.on or state.skipping then
        at = skipAdjust(nowMs, at)
    end
    if state.loop and state.rangeFrom and state.rangeTo then
        if at >= state.rangeTo then
            at = state.rangeFrom
        elseif at <= state.rangeFrom then
            at = state.rangeTo
        end
        if at < state.startTs then
            at = state.startTs
        end
        if at > state.endTs then
            at = state.endTs
        end
        if at ~= state.playhead + ((nowMs - state.anchorAt) * state.rate)
            or at == state.rangeFrom
            or at == state.rangeTo then
            state.anchorAt = nowMs
            state.anchorHead = at
        end
        state.playhead = at
        return
    end
    if at >= state.endTs then
        at = state.endTs
        if (state.rate or 0) > 0 then
            state.stoppedAtEnd = state.skipping and (state.lastRate ~= 0.0 and state.lastRate or 1.0) or state.rate
        end
        state.skipping = false
        state.rate = 0.0
        state.anchorAt = nil
    elseif at <= state.startTs then
        at = state.startTs
        state.skipping = false
        state.rate = 0.0
        state.anchorAt = nil
    end
    state.playhead = at
end
function Session.ReAnchor()
    state.anchorAt = nil
end
function Session.SetRange(from, to, loop)
    state.rangeFrom = from
    state.rangeTo = to
    state.loop = loop == true
    if state.loop and from and to and (state.playhead < from or state.playhead > to) then
        Session.Seek(from)
    end
end
function Session.Seek(ms)
    if state.status ~= 'ready' then return end
    if ms < state.startTs then
        ms = state.startTs
    end
    if ms > state.endTs then
        ms = state.endTs
    end
    if state.loop and state.rangeFrom and state.rangeTo then
        if ms < state.rangeFrom then
            ms = state.rangeFrom
        end
        if ms > state.rangeTo then
            ms = state.rangeTo
        end
    end
    state.playhead = ms
    state.anchorAt = nil
    frameToken = frameToken + 1
    cursors = {}
end
function Session.SeekFraction(fraction)
    Session.Seek(state.startTs + (state.endTs - state.startTs) * fraction)
end
function Session.SetRate(rate)
    if rate ~= 0.0 then
        state.lastRate = rate
    end
    state.rate = rate
    state.anchorAt = nil
    state.transient = false
    state.skipping = false
end
function Session.TogglePause()
    if state.rate == 0.0 then
        if state.lastRate < 0.0 and state.playhead <= state.startTs then
            state.lastRate = 1.0
        end
        if state.playhead >= state.endTs and state.lastRate >= 0.0 then
            state.playhead = state.startTs
            frameToken = frameToken + 1
        end
        state.rate = state.lastRate ~= 0.0 and state.lastRate or 1.0
    else
        state.rate = 0.0
    end
    state.anchorAt = nil
    state.transient = false
    state.skipping = false
end
function Session.Step(stepMs)
    state.rate = 0.0
    state.transient = false
    state.skipping = false
    Session.Seek(state.playhead + stepMs)
end
local function locate(track, identityId, t)
    local n = #track
    if n == 0 then
        return nil
    end
    if t < track[1][R_T] then
        return nil
    end
    local i = cursors[identityId]
    if i and i >= 1 and i <= n then
        if track[i][R_T] <= t then
            while i < n and track[i + 1][R_T] <= t do
                i = i + 1
                if i - (cursors[identityId] or 1) > 64 then
                    break
                end
            end
            if track[i][R_T] <= t and (i == n or track[i + 1][R_T] > t) then
                cursors[identityId] = i
                return i
            end
        end
    end
    local lo, hi, found = 1, n, nil
    while lo <= hi do
        local mid = (lo + hi) // 2
        if track[mid][R_T] <= t then
            found = mid
            lo = mid + 1
        else
            hi = mid - 1
        end
    end
    cursors[identityId] = found
    return found
end
local function lerp(a, b, f)
    return a + (b - a) * f
end
local function pchipSlope(d0, h0, d1, h1)
    if d0 * d1 <= 0.0 then
        return 0.0
    end
    local w1, w2 = 2.0 * h1 + h0, h1 + 2.0 * h0
    return (w1 + w2) / (w1 / d0 + w2 / d1)
end
local function estimated(va, vb, vp, vq, hp, h, hq)
    local d = (vb - va) / h
    return vp and pchipSlope((va - vp) / hp, hp, d, h) or d, vq and pchipSlope(d, h, (vq - vb) / hq, hq) or d
end
local function slopesAt(track, i)
    local a, b = track[i], track[i + 1]
    local h = (b[R_T] - a[R_T]) / 1000.0
    local recorded = false
    if ((a[R_FLAGS] or 0) & FLAG_VELOCITY) ~= 0
        and ((b[R_FLAGS] or 0) & FLAG_VELOCITY) ~= 0
        and a[R_VX]
        and b[R_VX] then
        recorded = true
        local az = a[R_VX] == 0 and a[R_VY] == 0
        local bz = b[R_VX] == 0 and b[R_VY] == 0
        if az and bz then
            local dx, dy = b[R_X] - a[R_X], b[R_Y] - a[R_Y]
            if dx * dx + dy * dy > STILL_SQ then
                recorded = false
            end
        end
        if recorded then
            local dx, dy, dz = b[R_X] - a[R_X], b[R_Y] - a[R_Y], b[R_Z] - a[R_Z]
            if dx * dx + dy * dy + dz * dz <= STILL_SQ then
                recorded = false
            end
        end
    end
    if recorded and a[R_VY] and b[R_VY] then
        return h, a[R_VX], b[R_VX], a[R_VY], b[R_VY], a[R_VZ] or 0.0, b[R_VZ] or 0.0
    end
    local p, q = track[i - 1], track[i + 2]
    local hp = p and (a[R_T] - p[R_T]) / 1000.0 or 0.0
    local hq = q and (q[R_T] - b[R_T]) / 1000.0 or 0.0
    if not p or hp <= 0.0 or hp * 1000.0 > cfg.absenceGapMs or ((a[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then
        p = nil
    end
    if not q or hq <= 0.0 or hq * 1000.0 > cfg.absenceGapMs or ((q[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then
        q = nil
    end
    local ax, bx = estimated(a[R_X], b[R_X], p and p[R_X], q and q[R_X], hp, h, hq)
    local ay, by = estimated(a[R_Y], b[R_Y], p and p[R_Y], q and q[R_Y], hp, h, hq)
    local az, bz = estimated(a[R_Z], b[R_Z], p and p[R_Z], q and q[R_Z], hp, h, hq)
    return h, ax, bx, ay, by, az, bz
end
local function along(a, b, f, h, ax, bx, ay, by, az, bz)
    local f2, f3 = f * f, f * f * f
    local h00, h01 = 2.0 * f3 - 3.0 * f2 + 1.0, 3.0 * f2 - 2.0 * f3
    local h10, h11 = (f3 - 2.0 * f2 + f) * h, (f3 - f2) * h
    return h00 * a[R_X] + h10 * ax + h01 * b[R_X] + h11 * bx,
        h00 * a[R_Y] + h10 * ay + h01 * b[R_Y] + h11 * by,
        h00 * a[R_Z] + h10 * az + h01 * b[R_Z] + h11 * bz
end
local function moving(a, b, f, h, ax, bx, ay, by, az, bz)
    local f2 = f * f
    local g00, g01 = (6.0 * f2 - 6.0 * f) / h, (6.0 * f - 6.0 * f2) / h
    local g10, g11 = 3.0 * f2 - 4.0 * f + 1.0, 3.0 * f2 - 2.0 * f
    return g00 * a[R_X] + g10 * ax + g01 * b[R_X] + g11 * bx,
        g00 * a[R_Y] + g10 * ay + g01 * b[R_Y] + g11 * by,
        g00 * a[R_Z] + g10 * az + g01 * b[R_Z] + g11 * bz
end
local function turnBetween(a, b)
    local d = (b - a) % 360.0
    if d > 180.0 then
        d = d - 360.0
    end
    return d
end
local HELD_VIEW_MS = 4000
local function nextLook(track, i)
    local a = track[i]
    local pitch, yaw = a[R_CAMPITCH], a[R_CAMYAW]
    if not pitch or not yaw then
        return nil
    end
    local at, j = a[R_T], i + 1
    local c = track[j]
    while c
        and c[R_CAMPITCH] == pitch
        and c[R_CAMYAW] == yaw
        and ((c[R_FLAGS] or 0) & (FLAG_CAM_READ | FLAG_TELEPORT)) == 0
        and c[R_T] - at < 2 * halfStepMs do
        j = j + 1
        c = track[j]
    end
    if not c
        or not c[R_CAMPITCH]
        or not c[R_CAMYAW]
        or (c[R_CAMPITCH] == pitch and c[R_CAMYAW] == yaw)
        or ((c[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then
        return nil
    end
    local from = c[R_T] - 2 * halfStepMs
    if ((c[R_FLAGS] or 0) & FLAG_CAM_READ) == 0 then
        while at > from and ((track[i][R_FLAGS] or 0) & FLAG_TELEPORT) == 0 do
            local before = track[i - 1]
            if not before or before[R_CAMPITCH] ~= pitch or before[R_CAMYAW] ~= yaw then
                break
            end
            i, at = i - 1, before[R_T]
        end
    end
    return c, mmax(from, at)
end
local function vehHoldRow(a, b, d)
    if (d[R_VEHNET] or 0) == 0 and (d[R_VEHMODEL] or 0) == 0 then
        return nil
    end
    if not b or b == a then
        return nil
    end
    if (a[R_VEHNET] or 0) == (b[R_VEHNET] or 0) and (a[R_VEHMODEL] or 0) == (b[R_VEHMODEL] or 0) then
        return nil
    end
    return d
end
local function rowIndexAt(track, t)
    local lo, hi, found = 1, #track, nil
    while lo <= hi do
        local mid = (lo + hi) // 2
        if track[mid][R_T] <= t then
            found = mid
            lo = mid + 1
        else
            hi = mid - 1
        end
    end
    return found
end
local function fillBracket(s, track, i)
    local a, b = track[i], track[i + 1]
    s.track, s.rows, s.i, s.a, s.b = track, #track, i, a, b
    s.from, s.to = a[R_T], b and b[R_T] or HUGE
    s.gap = cfg.absenceGapMs
    s.states = nil
    local out = s.out
    out.anchorTs = a[R_T]
    out.x, out.y, out.z = a[R_X], a[R_Y], a[R_Z]
    out.heading = a[R_HEADING]
    out.speed = 0.0
    out.vx, out.vy, out.vz = 0.0, 0.0, 0.0
    out.steer = a[R_STEER] or 0
    out.camPitch, out.camYaw = a[R_CAMPITCH], a[R_CAMYAW]
    out.vehPitch, out.vehRoll = nil, nil
    s.joined = false
    if not b then return end
    local span = b[R_T] - a[R_T]
    if span <= 0 or span > s.gap or ((b[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then return end
    s.joined = true
    s.span = span
    s.h, s.ax, s.bx, s.ay, s.by, s.az, s.bz = slopesAt(track, i)
    s.turnOver = span > HELD_VIEW_MS and 2 * halfStepMs / span or nil
    s.heading = turnBetween(a[R_HEADING], b[R_HEADING])
    s.steer = (b[R_STEER] or out.steer) - out.steer
    s.steerOver = span > 2 * halfStepMs and 2 * halfStepMs / span or nil
    s.camPitch = nil
    local look, from = nextLook(track, i)
    if look then
        s.camPitch = look[R_CAMPITCH] - a[R_CAMPITCH]
        s.camYaw = turnBetween(a[R_CAMYAW], look[R_CAMYAW])
        s.camFrom, s.camOver = from, look[R_T] - from
    end
    s.pitchA = nil
    local aa, ba = a[R_ATTITUDE] or 0, b[R_ATTITUDE] or 0
    if aa ~= 0 and ba ~= 0 then
        local ap, ar = unpackAttitude(aa)
        local bp, br = unpackAttitude(ba)
        local dr = br - ar
        if dr > 180.0 then
            dr = dr - 360.0
        elseif dr < -180.0 then
            dr = dr + 360.0
        end
        s.pitchA, s.pitch, s.rollA, s.roll = ap, bp - ap, ar, dr
    end
end
local function writeStates(out, a, b, d)
    out.pedState = d[R_STATE]
    out.weapon = d[R_WEAPON]
    out.vehNet = d[R_VEHNET]
    out.vehModel = signedHash(d[R_VEHMODEL])
    out.vehColour = d[R_VEHCOLOUR]
    out.vehAttitude = d[R_ATTITUDE]
    out.vehCond = d[R_VEHCOND] or 0
    out.vehMods = d[R_VEHMODS] or 0
    out.seat = d[R_SEAT]
    out.pedModel = signedHash(d[R_PEDMODEL])
    out.flags = d[R_FLAGS] or 0
    out.appearanceId = d[R_APPEARANCE] or 0
    out.health = d[R_HEALTH] or 0
    out.armour = d[R_ARMOUR] or 0
    local vehHold = vehHoldRow(a, b, d)
    out.vehHoldX = vehHold and vehHold[R_X]
    out.vehHoldY = vehHold and vehHold[R_Y]
    out.vehHoldZ = vehHold and vehHold[R_Z]
    out.vehHoldHeading = vehHold and vehHold[R_HEADING]
end
local function readBracket(s, t)
    local since = t - s.from
    if since > s.gap then
        return nil
    end
    local out, a, b = s.out, s.a, s.b
    if s.joined then
        local f = since / s.span
        local g = f
        local over = s.turnOver
        if over then
            g = (f - (1.0 - over)) / over
            if g < 0.0 then
                g = 0.0
            end
        end
        local camPitch = s.camPitch
        if camPitch then
            local k = (t - s.camFrom) / s.camOver
            if k < 0.0 then
                k = 0.0
            end
            out.camPitch = a[R_CAMPITCH] + camPitch * k
            out.camYaw = (a[R_CAMYAW] + s.camYaw * k) % 360.0
        end
        local pitchA = s.pitchA
        if pitchA then
            out.vehPitch = pitchA + s.pitch * f
            out.vehRoll = s.rollA + s.roll * f
        end
        out.heading = (a[R_HEADING] + s.heading * g) % 360.0
        local turned = f
        over = s.steerOver
        if over then
            turned = (f - (1.0 - over)) / over
            if turned < 0.0 then
                turned = 0.0
            end
        end
        out.steer = (a[R_STEER] or 0) + s.steer * turned
        local h, ax, bx, ay, by, az, bz = s.h, s.ax, s.bx, s.ay, s.by, s.az, s.bz
        local xa, xb, ya, yb, za, zb = a[R_X], b[R_X], a[R_Y], b[R_Y], a[R_Z], b[R_Z]
        local f2 = f * f
        local f3 = f2 * f
        local h00, h01 = 2.0 * f3 - 3.0 * f2 + 1.0, 3.0 * f2 - 2.0 * f3
        local h10, h11 = (f3 - 2.0 * f2 + f) * h, (f3 - f2) * h
        out.x = h00 * xa + h10 * ax + h01 * xb + h11 * bx
        out.y = h00 * ya + h10 * ay + h01 * yb + h11 * by
        out.z = h00 * za + h10 * az + h01 * zb + h11 * bz
        local g00, g01 = (6.0 * f2 - 6.0 * f) / h, (6.0 * f - 6.0 * f2) / h
        local g10, g11 = 3.0 * f2 - 4.0 * f + 1.0, 3.0 * f2 - 2.0 * f
        local vx = g00 * xa + g10 * ax + g01 * xb + g11 * bx
        local vy = g00 * ya + g10 * ay + g01 * yb + g11 * by
        local vz = g00 * za + g10 * az + g01 * zb + g11 * bz
        out.vx, out.vy, out.vz = vx, vy, vz
        out.speed = msqrt(vx * vx + vy * vy + vz * vz)
    end
    local d = a
    if b then
        local toB = s.to - t
        if toB < since and toB <= halfStepMs then
            d = b
        end
    end
    if s.states ~= d then
        s.states = d
        writeStates(out, a, b, d)
    end
    return out
end
function Session.Sample(identityId)
    if sampleToken[identityId] == frameToken then
        return sampleCache[identityId]
    end
    sampleToken[identityId] = frameToken
    sampleCache[identityId] = nil
    local track = state.tracks[identityId]
    if not track then
        return nil
    end
    local t = state.playhead
    if presence[identityId] and not isPresent(identityId, t) then
        return nil
    end
    local s = brackets[identityId]
    if not s or s.track ~= track or t < s.from or t >= s.to or s.rows ~= #track or s.gap ~= cfg.absenceGapMs then
        local i = locate(track, identityId, t)
        if not i then
            return nil
        end
        if not s then
            s = {
                out = { identityId = identityId },
            }
            brackets[identityId] = s
        end
        fillBracket(s, track, i)
    end
    local out = readBracket(s, t)
    sampleCache[identityId] = out
    return out
end
local atScratch = {
    out = {},
}
function Session.SampleAt(identityId, t)
    local track = state.tracks[identityId]
    if not track then
        return nil
    end
    if not isPresent(identityId, t) then
        return nil
    end
    local found = rowIndexAt(track, t)
    if not found then
        return nil
    end
    fillBracket(atScratch, track, found)
    local out = atScratch.out
    out.identityId = identityId
    out.t = t
    return readBracket(atScratch, t)
end
local SPEED_WEIGHTS = { 1.0, 2.0, 3.0, 2.0, 1.0 }
function Session.SpeedAround(identityId, t, halfMs)
    local track = state.tracks[identityId]
    if not track or #track == 0 then
        return nil
    end
    halfMs = halfMs or 750
    local gap = cfg.absenceGapMs
    local i = rowIndexAt(track, t - halfMs) or 0
    local row, nextRow = track[i], track[i + 1]
    local slopesOf, h, ax, bx, ay, by, az, bz = nil, nil, nil, nil, nil, nil, nil, nil
    local sum, weight = 0.0, 0.0
    for k = 1, 5 do
        local at = t + (k - 3) * halfMs * 0.5
        while nextRow and nextRow[R_T] <= at do
            i = i + 1
            row, nextRow = nextRow, track[i + 1]
        end
        if row then
            local w = SPEED_WEIGHTS[k]
            weight = weight + w
            local span = nextRow and nextRow[R_T] - row[R_T] or 0
            if span > 0 and span <= gap and ((nextRow[R_FLAGS] or 0) & FLAG_TELEPORT) == 0 then
                if slopesOf ~= i then
                    slopesOf = i
                    h, ax, bx, ay, by, az, bz = slopesAt(track, i)
                end
                local vx, vy, vz = moving(row, nextRow, (at - row[R_T]) / span, h, ax, bx, ay, by, az, bz)
                sum = sum + msqrt(vx * vx + vy * vy + vz * vz) * w
            end
        end
    end
    if weight == 0.0 then
        return nil
    end
    return sum / weight
end
local function inVehicleRow(r)
    return (r[R_VEHNET] or 0) ~= 0 or (r[R_VEHMODEL] or 0) ~= 0
end
function Session.ParkedVehicle(identityId, t, keepMs)
    if not keepMs or keepMs == 0 then
        return nil
    end
    local track = state.tracks[identityId]
    if not track then
        return nil
    end
    local n = #track
    if n == 0 or t < track[1][R_T] then
        return nil
    end
    local m = parkMemo[identityId]
    local i = m and m.track == track and m.i
    if not i or t < track[i][R_T] or (track[i + 1] and t >= track[i + 1][R_T]) then
        i = rowIndexAt(track, t)
        if not i then
            return nil
        end
    end
    local a, b = track[i], track[i + 1]
    local d = a
    if b and (b[R_T] - t) < (t - a[R_T]) and (b[R_T] - t) <= halfStepMs then
        d = b
    end
    if inVehicleRow(d) then
        return nil
    end
    if not m then
        m = {
            out = {},
        }
        parkMemo[identityId] = m
    end
    local j
    if m.track == track and m.keep == keepMs and m.i and m.i <= i then
        j = m.j
        for k = m.i + 1, i do
            if inVehicleRow(track[k]) then
                j = k
            end
        end
    else
        local oldest = t - keepMs
        for k = i, 1, -1 do
            local r = track[k]
            if inVehicleRow(r) then
                j = k
                break
            end
            if keepMs > 0 and r[R_T] < oldest then
                break
            end
        end
    end
    m.track, m.keep, m.i, m.j = track, keepMs, i, j
    if not j then
        return nil
    end
    local exit = track[j + 1]
    if not exit then
        return nil
    end
    if keepMs > 0 and t - exit[R_T] > keepMs then
        return nil
    end
    local r = track[j]
    local o = m.out
    o.identityId = identityId
    o.seat = dejavu.SEAT_NONE
    o.vehNet = r[R_VEHNET] or 0
    o.vehModel = signedHash(r[R_VEHMODEL])
    o.vehColour = r[R_VEHCOLOUR]
    o.vehAttitude = r[R_ATTITUDE] or 0
    o.vehCond = r[R_VEHCOND] or 0
    o.vehMods = r[R_VEHMODS] or 0
    o.x, o.y, o.z = r[R_X], r[R_Y], r[R_Z]
    o.heading = r[R_HEADING]
    o.rowTs = r[R_T]
    o.exitTs = exit[R_T]
    return o
end
function Session.SetColour(identityId, index, total)
    if colourOverride[identityId] then return end
    local had = colours[identityId]
    if had and had.index == index and had.total == total then return end
    local r, g, b = dejavu.Util.PaletteColour(index, total)
    colours[identityId] = {
        r = r,
        g = g,
        b = b,
        index = index,
        total = total,
    }
end
function Session.SetColourRgb(identityId, r, g, b)
    rosterChanged()
    local entry = colours[identityId]
    colourOverride[identityId] = true
    colours[identityId] = {
        r = r,
        g = g,
        b = b,
        index = entry and entry.index,
        total = entry and entry.total,
    }
end
function Session.Colour(identityId)
    local entry = colours[identityId]
    if not entry then
        return 127, 212, 255
    end
    return entry.r, entry.g, entry.b
end
function Session.AddAppearances(sessionId, looks)
    if sessionId ~= state.sessionId then return end
    if type(looks) ~= 'table' then return end
    for id, look in pairs(looks) do
        state.appearances[tonumber(id) or id] = look
    end
end
function Session.AddVehicleMods(sessionId, mods)
    if sessionId ~= state.sessionId then return end
    if type(mods) ~= 'table' then return end
    for id, blob in pairs(mods) do
        local key = tonumber(id)
        if key and key > 0 and type(blob) == 'string' then
            state.vehicleModsRaw[key] = blob
            state.vehicleMods[key] = nil
        end
    end
end
function Session.VehicleMods(id)
    id = tonumber(id)
    if not id or id <= 0 then
        return nil
    end
    local known = state.vehicleMods[id]
    if known ~= nil then
        return known or nil
    end
    local raw = state.vehicleModsRaw[id]
    if type(raw) ~= 'string' then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= 'table' then
        state.vehicleMods[id] = false
        return nil
    end
    state.vehicleMods[id] = decoded
    return decoded
end
function Session.ResolveIdentity(text)
    if not text or text == '' then
        return nil
    end
    local asNumber = tonumber(text)
    if asNumber and state.identities[asNumber] then
        return asNumber
    end
    local wanted = tostring(text):upper()
    for id, info in pairs(state.identities) do
        if info.stateId and tostring(info.stateId):upper() == wanted then
            return id
        end
    end
    return nil
end
function Session.Proximity(aId, bId)
    local a, b = state.tracks[aId], state.tracks[bId]
    if not a or not b or #a == 0 or #b == 0 then
        return nil
    end
    local closest, closestTs = math.huge, nil
    local furthest, total, n = 0.0, 0.0, 0
    local together = 0
    local TOGETHER = 25.0
    local cursor = 1
    for i = 1, #a do
        local ra = a[i]
        local ts = ra[R_T]
        while cursor < #b and b[cursor + 1][R_T] <= ts do
            cursor = cursor + 1
        end
        local rb = b[cursor]
        if rb and math.abs(rb[R_T] - ts) <= 2000 then
            local dx = ra[R_X] - rb[R_X]
            local dy = ra[R_Y] - rb[R_Y]
            local dz = ra[R_Z] - rb[R_Z]
            local d = math.sqrt(dx * dx + dy * dy + dz * dz)
            n = n + 1
            total = total + d
            if d < closest then
                closest, closestTs = d, ts
            end
            if d > furthest then
                furthest = d
            end
            if d <= TOGETHER then
                together = together + 1
            end
        end
    end
    if n == 0 then
        return nil
    end
    return {
        closest = closest,
        closestTs = closestTs,
        furthest = furthest,
        average = total / n,
        samples = n,
        together = together,
    }
end
function Session.Appearance(appearanceId)
    if not appearanceId or appearanceId == 0 then
        return nil
    end
    return state.appearances[appearanceId]
end
function Session.NearestLook(identityId, pedModel)
    local track = state.tracks[identityId]
    if not track or #track == 0 then
        return nil
    end
    local n = #track
    local i = locate(track, identityId, state.playhead) or 1
    local function at(k)
        local row = track[k]
        local look = row and state.appearances[row[R_APPEARANCE] or 0]
        if not look then
            return nil
        end
        if pedModel and pedModel ~= 0 and look.model and signedHash(tonumber(look.model)) ~= pedModel then
            return nil
        end
        return look
    end
    for d = 0, n do
        local look = at(i + d) or at(i - d)
        if look then
            return look
        end
        if i + d > n and i - d < 1 then
            break
        end
    end
    return nil
end
function Session.WasTruncated()
    return state.truncated == true
end
local pathTimes, pathRows = {}, {}
local pointT, pointRow = {}, {}
local pointX, pointY, pointZ = {}, {}, {}
local routeMemo = setmetatable({}, { __mode = 'k' })
local function routeOf(track)
    local m = routeMemo[track]
    if not m then
        m = {
            breaks = {},
            count = 0,
            from = 0,
            to = -1,
            keep = {},
            head = 1,
            tail = 0,
            reach = 0,
            bendTo = {},
            bends = {},
        }
        routeMemo[track] = m
    end
    return m
end
local function findBreaks(track, m, from, to)
    local maxTravelSpeed = cfg.maxTravelSpeedM or HUGE
    local stepSeconds = ((dejavu.Config.Capture and dejavu.Config.Capture.intervalMs) or 1000) / 1000.0
    local unobservedAfter = stepSeconds * (cfg.unobservedAfterSteps or 5)
    local absenceGapMs = cfg.absenceGapMs or HUGE
    if m.speed ~= maxTravelSpeed
        or m.after ~= unobservedAfter
        or m.gap ~= absenceGapMs
        or from < m.from
        or from > m.to + 1 then
        m.speed, m.after, m.gap = maxTravelSpeed, unobservedAfter, absenceGapMs
        m.count, m.from, m.to = 0, from, from - 1
    end
    local breaks, count = m.breaks, m.count
    for k = m.to + 1, to do
        local r, q = track[k], track[k - 1]
        local flagged = ((r[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0
        if not flagged and q then
            local dx, dy, dz = r[R_X] - q[R_X], r[R_Y] - q[R_Y], r[R_Z] - q[R_Z]
            local gapMs = r[R_T] - q[R_T]
            local reach = maxTravelSpeed * mmin(mmax(gapMs / 1000.0, stepSeconds), unobservedAfter)
            flagged = (dx * dx + dy * dy + dz * dz) > reach * reach or gapMs > absenceGapMs
        end
        if flagged then
            count = count + 1
            breaks[count] = k
        end
    end
    m.count = count
    if to > m.to then
        m.to = to
    end
end
local function nextKept(track, last, from, lastRow)
    local lr = track[last]
    local ox, oy = lr[R_X], lr[R_Y]
    local r = track[from + 1]
    for k = from + 1, lastRow - 1 do
        local nx = track[k + 1]
        local ex, ey = nx[R_X] - ox, nx[R_Y] - oy
        local px, py = r[R_X] - ox, r[R_Y] - oy
        local len = msqrt(ex * ex + ey * ey)
        local dev
        if len > 1e-6 then
            dev = mabs(px * ey - py * ex) / len
        else
            dev = msqrt(px * px + py * py)
        end
        if dev > 0.5 or ((r[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 or ((nx[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then
            return k
        end
        r = nx
    end
    return nil
end
local thinFront = {}
local function thin(track, m, firstRow, lastRow)
    local keep, tail = m.keep, m.tail
    while tail >= m.head and keep[tail] >= lastRow do
        tail = tail - 1
    end
    local reach = mmin(m.reach, lastRow - 1)
    local old = firstRow <= reach and m.head or tail + 1
    local front, nf = thinFront, 0
    local last = firstRow
    while last do
        nf = nf + 1
        front[nf] = last
        while old <= tail and keep[old] < last do
            old = old + 1
        end
        if old <= tail and keep[old] == last then
            break
        end
        last = nextKept(track, last, last, lastRow)
    end
    local head = 1
    if last then
        head = old - nf + 1
        if head < 1 then
            tmove(keep, old, tail, nf)
            tail = tail + nf - old
            head = 1
        end
    else
        tail = nf
    end
    for j = 1, nf do
        keep[head + j - 1] = front[j]
    end
    local k = last and reach < lastRow - 1 and nextKept(track, keep[tail], reach, lastRow)
    while k do
        tail = tail + 1
        keep[tail] = k
        k = nextKept(track, k, k, lastRow)
    end
    m.head, m.tail, m.reach = head, tail, lastRow - 1
    keep[tail + 1] = lastRow
    return tail - head + 2
end
local placed = {}
local function placeAt(track, i, t)
    local a, b = track[i], track[i + 1]
    local since = t - a[R_T]
    local gap = cfg.absenceGapMs
    if since > gap then
        return nil
    end
    local span = b and b[R_T] - a[R_T] or 0
    if since == 0 or span <= 0 or span > gap or ((b[R_FLAGS] or 0) & FLAG_TELEPORT) ~= 0 then
        return a[R_X], a[R_Y], a[R_Z]
    end
    local p = placed
    if p.track ~= track or p.i ~= i then
        p.track, p.i = track, i
        p.h, p.ax, p.bx, p.ay, p.by, p.az, p.bz = slopesAt(track, i)
    end
    return along(a, b, since / span, p.h, p.ax, p.bx, p.ay, p.by, p.az, p.bz)
end
local function rowBetween(track, lo, hi, t)
    while lo < hi do
        local mid = (lo + hi + 1) // 2
        if track[mid][R_T] <= t then
            lo = mid
        else
            hi = mid - 1
        end
    end
    return lo
end
local function bendBetween(track, t0, r0, ax, ay, t1, r1, bx, by)
    local tm = (t0 + t1) / 2
    local mx, my = placeAt(track, rowBetween(track, r0, r1, tm), tm)
    if not mx then
        return nil
    end
    local dx, dy = mx - (ax + bx) / 2, my - (ay + by) / 2
    local dev = msqrt(dx * dx + dy * dy)
    if dev <= 0.05 then
        return nil
    end
    if mabs(mx - ax) < 1e-6 and mabs(my - ay) < 1e-6 and (mabs(bx - ax) > 1e-6 or mabs(by - ay) > 1e-6) then
        return nil
    end
    local parts = mceil(msqrt(dev / 0.05))
    if parts > 8 then
        parts = 8
    end
    local out, n = {}, 0
    for j = 1, parts - 1 do
        local t = t0 + (t1 - t0) * j / parts
        local r = rowBetween(track, r0, r1, t)
        local x, y, z = placeAt(track, r, t)
        if x then
            out[n + 1], out[n + 2], out[n + 3], out[n + 4], out[n + 5] = t, r, x, y, z
            n = n + 5
        end
    end
    out.added = parts - 1
    return out
end
function Session.PathPoints(identityId, fromTs, toTs, maxPoints, into)
    local points = into or {}
    local previous = #points
    local span = toTs - fromTs
    if span <= 0 or maxPoints < 2 then
        for i = previous, 1, -1 do
            points[i] = nil
        end
        return points
    end
    local track = state.tracks[identityId]
    local rowsN = track and #track or 0
    if rowsN == 0 then
        for i = previous, 1, -1 do
            points[i] = nil
        end
        return points
    end
    local fetched = detailed[identityId]
    local stateKnown
    if fetched == nil then
        stateKnown = Session.Detail() == dejavu.DETAIL.FULL
    else
        stateKnown = fetched == true
    end
    local lo, hi = 1, rowsN
    while lo < hi do
        local mid = (lo + hi) // 2
        if track[mid][R_T] < fromTs then
            lo = mid + 1
        else
            hi = mid
        end
    end
    local firstRow = lo
    local lastRow = firstRow - 1
    if track[firstRow][R_T] <= toTs then
        lastRow = rowBetween(track, firstRow, rowsN, toTs)
    end
    local count = lastRow - firstRow + 1
    local room = mmax(maxPoints - 2, 1)
    local memo = routeOf(track)
    local keep, skip, nk = nil, 0, count
    if count > room then
        nk = thin(track, memo, firstRow, lastRow)
        keep, skip = memo.keep, memo.head - 1
    end
    local stride = (nk > room) and mceil(nk / room) or 1
    local times, rowOf = pathTimes, pathRows
    local nt = 0
    if count == 0 or track[firstRow][R_T] > fromTs then
        nt = 1
        times[1], rowOf[1] = fromTs, firstRow - 1
    end
    for j = 1, nk, stride do
        local r = keep and keep[skip + j] or firstRow + j - 1
        nt = nt + 1
        times[nt], rowOf[nt] = track[r][R_T], r
    end
    if nk > 0 and (nk - 1) % stride ~= 0 then
        nt = nt + 1
        times[nt], rowOf[nt] = track[lastRow][R_T], lastRow
    end
    if count == 0 or track[lastRow][R_T] < toTs then
        nt = nt + 1
        times[nt], rowOf[nt] = toTs, lastRow
    end
    local pt, pr, px, py, pz = pointT, pointRow, pointX, pointY, pointZ
    local bendTo, bends = memo.bendTo, memo.bends
    local connected = presence[identityId] ~= nil
    placed.track = nil
    local np, extra = 0, 0
    local t0, r0, ax, ay, az = nil, nil, nil, nil, nil
    for k = 1, nt do
        local t1, r1 = times[k], rowOf[k]
        local bx, by, bz = nil, nil, nil
        if r1 > 0 then
            while r1 < rowsN and track[r1 + 1][R_T] <= t1 do
                r1 = r1 + 1
            end
            if not connected or isPresent(identityId, t1) then
                bx, by, bz = placeAt(track, r1, t1)
            end
        end
        if ax and bx and extra < maxPoints and (not connected or isPresent(identityId, (t0 + t1) / 2)) then
            local bend
            if r1 < rowsN and t0 == track[r0][R_T] and t1 == track[r1][R_T] then
                if bendTo[r0] ~= r1 then
                    bendTo[r0] = r1
                    bends[r0] = bendBetween(track, t0, r0, ax, ay, t1, r1, bx, by) or false
                end
                bend = bends[r0]
            else
                bend = bendBetween(track, t0, r0, ax, ay, t1, r1, bx, by)
            end
            if bend then
                for j = 1, #bend, 5 do
                    if not connected or isPresent(identityId, bend[j]) then
                        np = np + 1
                        pt[np], pr[np] = bend[j], bend[j + 1]
                        px[np], py[np], pz[np] = bend[j + 2], bend[j + 3], bend[j + 4]
                    end
                end
                extra = extra + bend.added
            end
        end
        if bx then
            np = np + 1
            pt[np], pr[np], px[np], py[np], pz[np] = t1, r1, bx, by, bz
        end
        t0, r0, ax, ay, az = t1, r1, bx, by, bz
    end
    local scan = firstRow
    if scan > 1 and track[scan][R_T] > fromTs then
        scan = scan - 1
    else
        scan = rowBetween(track, scan, rowsN, fromTs)
    end
    local breaks, nextBreak, breaksN = memo.breaks, 1, 0
    if np > 0 then
        findBreaks(track, memo, scan, pr[np])
        breaksN = memo.count
        while nextBreak <= breaksN and breaks[nextBreak] < scan do
            nextBreak = nextBreak + 1
        end
    end
    local footSpeed = cfg.onFootTeleportMps or HUGE
    local footDist = cfg.onFootTeleportM or HUGE
    local footDistSq = footDist * footDist
    local prevX, prevY, prevT, prevFoot = nil, nil, nil, nil
    for n = 1, np do
        local t, i, x, y = pt[n], pr[n], px[n], py[n]
        local brk = nil
        while nextBreak <= breaksN and breaks[nextBreak] <= i do
            brk = true
            nextBreak = nextBreak + 1
        end
        local d, b = track[i], track[i + 1]
        if b then
            local toB = b[R_T] - t
            if toB < t - d[R_T] and toB <= halfStepMs then
                d = b
            end
        end
        local onFoot = d[R_STATE] == STATE_ON_FOOT or nil
        if not brk and onFoot and prevFoot and stateKnown then
            local dx, dy = x - prevX, y - prevY
            local distSq = dx * dx + dy * dy
            local reach = footSpeed * mmax((t - prevT) / 1000.0, 0.001)
            if distSq > footDistSq and distSq > reach * reach then
                brk = true
            end
        end
        prevX, prevY, prevT, prevFoot = x, y, t, onFoot
        local point = points[n]
        if point then
            point.x, point.y, point.z = x, y, pz[n]
            point.t = t
            point.onFoot = onFoot
            point.brk = brk
        else
            points[n] = {
                x = x,
                y = y,
                z = pz[n],
                t = t,
                onFoot = onFoot,
                brk = brk,
            }
        end
    end
    for i = previous, np + 1, -1 do
        points[i] = nil
    end
    return points
end
function Session.Status()
    return state.status
end
function Session.IsReady()
    return state.status == 'ready'
end
function Session.SessionId()
    return state.sessionId
end
function Session.Playhead()
    return state.playhead
end
function Session.Rate()
    return state.rate
end
function Session.StartTs()
    return state.startTs
end
function Session.EndTs()
    return state.endTs
end
function Session.Events()
    return state.events
end
function Session.Facts()
    return state.facts
end
function Session.Running()
    return state.running
end
function Session.FactsTruncated()
    return state.factsTruncated == true
end
function Session.EventsTruncated()
    return state.eventsTruncated == true
end
function Session.EventsDropped()
    return state.eventsDropped or {}
end
function Session.ChannelMap()
    return state.channels or {}
end
function Session.Tracks()
    return state.tracks
end
function Session.Identities()
    return state.identities
end
function Session.IsNoclipping(identityId, t)
    local list = state.noclip and state.noclip[identityId]
    if not list then
        return false
    end
    local active = false
    for i = 1, #list do
        if list[i].ts > t then
            break
        end
        active = list[i].on
    end
    return active
end
function Session.KillsUpAt(t, holdMs, out)
    for i = #out, 1, -1 do
        out[i] = nil
    end
    local list = state.kills
    if not list then
        return out
    end
    local from = t - holdMs
    local lo, hi = 1, #list + 1
    while lo < hi do
        local mid = (lo + hi) // 2
        if list[mid].ts < from then
            lo = mid + 1
        else
            hi = mid
        end
    end
    for i = lo, #list do
        local k = list[i]
        if k.ts > t then
            break
        end
        out[#out + 1] = k
    end
    return out
end
function Session.IdentityInfo(identityId)
    return state.identities[identityId]
end
function Session.WasInsideRadius(identityId)
    return state.insideRadius[tostring(identityId)] == true
end
function Session.Centre()
    return state.centre
end
function Session.Radius()
    return state.radius or 0
end
function Session.IsHidden(identityId)
    return state.hidden[identityId] == true
end
function Session.SetHidden(identityId, hidden)
    manualHidden[identityId] = hidden and true or nil
    manualShown[identityId] = (not hidden) and true or nil
    autoShown[identityId] = nil
    autoHeldAt[identityId] = nil
    state.hidden[identityId] = hidden or nil
    rosterChanged()
    if not hidden then
        Session.RequestDetail({ identityId })
    end
end
function Session.ShowAll()
    state.hidden = {}
    autoShown = {}
    autoHeldAt = {}
    manualHidden = {}
    for identityId in pairs(state.identities) do
        manualShown[tonumber(identityId) or identityId] = true
    end
    rosterChanged()
    local wanted, n = {}, 0
    for identityId in pairs(state.identities) do
        n = n + 1
        wanted[n] = identityId
    end
    if n > 0 then
        Session.RequestDetail(wanted)
    end
end
function Session.HideAll()
    for identityId in pairs(state.identities) do
        state.hidden[identityId] = true
    end
    autoShown = {}
    autoHeldAt = {}
    manualShown = {}
    rosterChanged()
end
function Session.Progress()
    local span = state.endTs - state.startTs
    if span <= 0 then
        return 0
    end
    return (state.playhead - state.startTs) / span
end
local function addModels(track, peds, vehicles)
    local ped, vehicle = nil, nil
    for i = 1, #track do
        local row = track[i]
        if row[R_PEDMODEL] ~= ped then
            ped = row[R_PEDMODEL]
            local model = signedHash(ped)
            if model and model ~= 0 then
                peds[model] = true
            end
        end
        if row[R_VEHMODEL] ~= vehicle then
            vehicle = row[R_VEHMODEL]
            local model = signedHash(vehicle)
            if model and model ~= 0 then
                vehicles[model] = true
            end
        end
    end
end
function Session.ModelsOf(identityId)
    local peds, vehicles = {}, {}
    addModels(state.tracks[identityId] or {}, peds, vehicles)
    return peds, vehicles
end
function Session.DistinctModels()
    local peds, vehicles = {}, {}
    for _, track in pairs(state.tracks) do
        addModels(track, peds, vehicles)
    end
    return peds, vehicles
end
function Session.Detail()
    return state.detail or dejavu.DETAIL.FULL
end
function Session.HasDetail(identityId)
    if detailed[identityId] ~= true then
        return false
    end
    local c = covered[identityId]
    if not c then
        return true
    end
    local head = state.playhead or state.startTs or 0
    return head >= c.from and head <= c.to
end
local wantsDetail = dejavu.DETAIL.FULL
function Session.SetWantsDetail(detail)
    wantsDetail = detail == dejavu.DETAIL.LIGHT and dejavu.DETAIL.LIGHT or dejavu.DETAIL.FULL
end
function Session.WantsDetail()
    return wantsDetail
end
local detailPending = {}
local detailWanted = {}
local BAND_BACK_MS = 30000
local function bandMs()
    local seconds = tonumber(dejavu.Config.Playback.detailBandSeconds) or 300
    return math.max(15, seconds) * 1000
end
local function nextSpan(identityId, head)
    local startTs, endTs = state.startTs, state.endTs
    if not startTs or not endTs then
        return nil
    end
    if wantsDetail == dejavu.DETAIL.LIGHT then
        local lc = lightCovered[identityId]
        if not lc then
            return startTs, endTs
        end
        if lc.to < endTs then
            return lc.to, endTs
        end
        if lc.from > startTs then
            return startTs, lc.from
        end
        return nil
    end
    local band = bandMs()
    local c = detailed[identityId] and covered[identityId] or nil
    if not c or head < c.from or head > c.to then
        local from = math.max(startTs, head - BAND_BACK_MS)
        local to = math.min(endTs, head + band)
        if to <= from then
            return nil
        end
        return from, to
    end
    if c.to < endTs then
        return c.to, math.min(endTs, c.to + band)
    end
    if c.from > startTs then
        return math.max(startTs, c.from - band), c.from
    end
    return nil
end
local DETAIL_BATCH = 8
local lastDetailAsk = 0
local detailSpan = {}
function Session.RequestDetail(ids)
    local fresh, n = nil, 0
    for i = 1, #ids do
        local id = ids[i]
        if not detailPending[id] then
            n = n + 1
            fresh = fresh or {}
            fresh[n] = id
        end
    end
    if not fresh then return end
    for i = 1, n do
        detailWanted[fresh[i]] = true
    end
    local now = GetGameTimer()
    if now - lastDetailAsk < 250 then return end
    Session.FlushDetailRequests()
end
function Session.FlushDetailRequests()
    if not state.sessionId then return end
    maybeExtend()
    Session.EvaluateAutoShow()
    local now = GetGameTimer()
    if now - lastDetailAsk < 250 then return end
    local head = state.playhead or state.startTs or 0
    local fresh, n = nil, 0
    local spanFrom, spanTo = nil, nil
    for id in pairs(detailWanted) do
        if n >= DETAIL_BATCH then
            break
        end
        if not state.identities[id] then
            detailWanted[id] = nil
        else
            local from, to = nextSpan(id, head)
            if not from then
                detailWanted[id] = nil
            elseif spanFrom == nil then
                spanFrom, spanTo = from, to
                n = n + 1
                fresh = fresh or {}
                fresh[n] = id
            elseif from == spanFrom and to == spanTo then
                n = n + 1
                fresh[n] = id
            end
        end
    end
    if not fresh then return end
    lastDetailAsk = now
    local askedFor = Session.WantsDetail()
    for i = 1, n do
        detailPending[fresh[i]] = askedFor
        detailWanted[fresh[i]] = nil
        detailSpan[fresh[i]] = {
            from = spanFrom,
            to = spanTo,
        }
    end
    TriggerServerEvent(dejavu.NET.DETAIL_REQ, {
        sessionId = state.sessionId,
        identities = fresh,
        startTs = spanFrom,
        endTs = spanTo,
        detail = askedFor,
    })
end
function Session.ApplyDetail(sessionId, identityId, rows)
    if sessionId ~= state.sessionId then return end
    if type(rows) == 'table' and rows.s then
        rows = dejavu.Route.Unpack(rows)
    end
    if type(rows) ~= 'table' or #rows == 0 then return end
    local askedFor = detailPending[identityId]
    if askedFor == nil then
        askedFor = wantsDetail
    end
    local existing = state.tracks[identityId]
    local restart = detailRestart[identityId]
    detailRestart[identityId] = nil
    local answered = coverNext[identityId]
    coverNext[identityId] = nil
    local lightReach = nil
    if askedFor ~= dejavu.DETAIL.FULL and answered then
        lightReach = {
            from = answered.from,
            to = answered.to,
        }
    end
    local lightExtends = askedFor == dejavu.DETAIL.LIGHT
        and not detailed[identityId]
        and lightCovered[identityId] ~= nil
        and existing
        and #existing > 0
    local merged = false
    if lightExtends
        or (askedFor == dejavu.DETAIL.FULL and not restart and detailed[identityId] and existing and #existing > 0) then
        merged = true
        local out, i, j, n = {}, 1, 1, 0
        local na, nb = #existing, #rows
        local shifted = false
        while i <= na or j <= nb do
            local ta = i <= na and existing[i][R_T] or nil
            local tb = j <= nb and rows[j][R_T] or nil
            if tb == nil or (ta ~= nil and ta < tb) then
                n = n + 1
                out[n] = existing[i]
                i = i + 1
            elseif ta == nil or tb < ta then
                shifted = shifted or ta ~= nil
                n = n + 1
                out[n] = rows[j]
                j = j + 1
            else
                n = n + 1
                out[n] = rows[j]
                i = i + 1
                j = j + 1
            end
        end
        state.tracks[identityId] = out
        if not shifted then
            routeMemo[out] = routeMemo[existing]
        end
    else
        state.tracks[identityId] = rows
        covered[identityId] = nil
    end
    sampleToken[identityId] = nil
    sampleCache[identityId] = nil
    brackets[identityId] = nil
    cursors[identityId] = nil
    parkMemo[identityId] = nil
    detailed[identityId] = askedFor == dejavu.DETAIL.FULL
    detailPending[identityId] = nil
    local asked = detailSpan[identityId]
    detailSpan[identityId] = nil
    if askedFor ~= dejavu.DETAIL.FULL then
        local reach = lightReach or asked
        covered[identityId] = nil
        if reach and reach.to and reach.from then
            local lc = lightCovered[identityId]
            local wasFrom, wasTo = lc and lc.from, lc and lc.to
            if not lc or reach.from > lc.to or reach.to < lc.from then
                lightCovered[identityId] = {
                    from = reach.from,
                    to = reach.to,
                }
            else
                if reach.to > lc.to then
                    lc.to = reach.to
                end
                if reach.from < lc.from then
                    lc.from = reach.from
                end
            end
            local lcNow = lightCovered[identityId]
            local grew = wasTo == nil or lcNow.to > wasTo or lcNow.from < wasFrom
            local whole = lcNow.from <= (state.startTs or 0) and lcNow.to >= (state.endTs or 0)
            if grew and not whole then
                detailWanted[identityId] = true
            end
        end
    elseif merged then
        local c = covered[identityId]
        local reach = answered or (not c and asked) or nil
        if reach then
            if not c or reach.from > c.to or reach.to < c.from then
                covered[identityId] = {
                    from = reach.from,
                    to = reach.to,
                }
            else
                if reach.to > c.to then
                    c.to = reach.to
                end
                if reach.from < c.from then
                    c.from = reach.from
                end
            end
        end
    else
        local reach = answered or asked
        if reach then
            covered[identityId] = {
                from = reach.from,
                to = reach.to,
            }
        end
    end
    if askedFor == dejavu.DETAIL.FULL then
        lightCovered[identityId] = nil
    end
end
function Session.ApplyDetailMeta(sessionId, reply)
    if sessionId ~= state.sessionId then return end
    if type(reply) ~= 'table' then return end
    local ids = reply.identities
    if type(ids) == 'table' and (reply.deferred == true or reply.failed == true) then
        for i = 1, #ids do
            local id = tonumber(ids[i])
            if id then
                detailPending[id] = nil
                detailWanted[id] = true
            end
        end
        lastDetailAsk = GetGameTimer()
        return
    end
    local spans = reply.covered
    if type(spans) ~= 'table' then return end
    for key, span in pairs(spans) do
        local id = tonumber(key)
        if id and type(span) == 'table' then
            local from, to = tonumber(span.from), tonumber(span.to)
            if from and to and to > from then
                coverNext[id] = {
                    from = from,
                    to = to,
                }
                local c = covered[id]
                if c and (from > c.to or to < c.from) then
                    detailRestart[id] = true
                end
            end
        end
    end
    state.detailReduced = reply.reduced == true or nil
end
function Session.WholeWindowHeld(identityId)
    if not detailed[identityId] then
        return false
    end
    local c = covered[identityId]
    if not c then
        return true
    end
    return c.from <= (state.startTs or 0) and c.to >= (state.endTs or 0)
end
function Session.CoveredSpan(identityId)
    return covered[identityId]
end
function Session.WantsMoreDetail(identityId)
    if not detailed[identityId] then
        return false
    end
    local c = covered[identityId]
    if not c then
        return false
    end
    if c.to >= (state.endTs or 0) then
        return false
    end
    local head = state.playhead or state.startTs or 0
    return (c.to - head) < (bandMs() / 4)
end
function Session.DetailReduced()
    return state.detailReduced == true
end
function Session.ClearDetail()
    state.vehicleMods = {}
    state.vehicleModsRaw = {}
    detailed = {}
    detailPending = {}
    detailWanted = {}
    covered = {}
    lightCovered = {}
    detailRestart = {}
    coverNext = {}
    detailSpan = {}
    state.detailReduced = nil
    lastDetailAsk = 0
end`],["client/ghosts.lua (the speed)",`local Session, Ghosts = dejavu.Session, dejavu.Ghosts
local mabs, mfloor = math.abs, math.floor
local pacing = { still = false }
local SPEED_TAU = 0.2
local SPEED_SEEK_MS = 1500
local SPEED_HALF_MS = 500
local SPEED_HYSTERESIS = 0.6
local mexp = math.exp
local speedState = {}
local function tagSpeed(identityId, playhead, fallback, factor)
    local ghost = speedState[identityId]
    if not ghost then
        ghost = {}
        speedState[identityId] = ghost
    end
    local frameAt = GetGameTimer()
    local dt = (frameAt - (ghost.frameAt or frameAt)) / 1000.0
    if dt < 0.0 then
        dt = 0.0
    end
    ghost.frameAt = frameAt
    local around = Session.SpeedAround(identityId, playhead, SPEED_HALF_MS)
    local target = around and around * factor or fallback
    local was = ghost.tagSpeed
    if not was or pacing.still or mabs(playhead - (ghost.tagSpeedAt or playhead)) > SPEED_SEEK_MS then
        was = target
        ghost.tagShown = nil
        ghost.tagSlope = 0.0
    else
        dt = dt or 0.0
        local k = 1.0 - mexp(-dt / SPEED_TAU)
        local slope = ghost.tagSlope or 0.0
        if dt > 0.0 then
            slope = slope + ((target - (ghost.tagTarget or target)) / dt - slope) * k
        end
        ghost.tagSlope = slope
        was = was + slope * dt + (target - was) * k
    end
    ghost.tagSpeed = was
    ghost.tagTarget = target
    ghost.tagSpeedAt = playhead
    local shown = ghost.tagShown
    if not shown or mabs(was - shown) >= SPEED_HYSTERESIS then
        shown = mfloor(was + 0.5)
        if shown < 0 then
            shown = 0
        end
        ghost.tagShown = shown
    end
    return shown
end
function Ghosts.SmoothedSpeed(identityId, playhead, fallbackMps, factor)
    return tagSpeed(identityId, playhead, fallbackMps * factor, factor)
end
function Ghosts.ForgetSpeed(identityId)
    if identityId then
        speedState[identityId] = nil
    else
        speedState = {}
    end
end`],["client/trail.lua",`dejavu.Trail = {}
local Trail = dejavu.Trail
local Session = dejavu.Session
local mfloor = math.floor
local mceil = math.ceil
local mmax = math.max
local mmin = math.min
local msqrt = math.sqrt
local cfg = dejavu.Config.Playback.trail
local targetId = nil
local offsetMs = 0
local function windowLengthMs()
    return mmax(mmin(cfg.windowSeconds, cfg.maxWindowSeconds), 1) * 1000
end
local routes = {}
local spare = {}
local stale = {}
local staleNext, staleLast = 1, 0
local round = 0
local shownIds = {}
local builtKey = nil
local builtTrack = {}
local builtLen = {}
local builtCount = 0
local function tracksChanged()
    local count = 0
    for identityId, track in pairs(Session.Tracks()) do
        if not Session.IsHidden(identityId) then
            count = count + 1
            if builtTrack[identityId] ~= track or builtLen[identityId] ~= #track then
                return true
            end
        end
    end
    return count ~= builtCount
end
local function noteTracks()
    for identityId in pairs(builtTrack) do
        builtTrack[identityId] = nil
        builtLen[identityId] = nil
    end
    builtCount = 0
    for identityId, track in pairs(Session.Tracks()) do
        if not Session.IsHidden(identityId) then
            builtTrack[identityId] = track
            builtLen[identityId] = #track
            builtCount = builtCount + 1
        end
    end
end
local REBUILD_MS = 250
local lastBuild = 0
local share = 1
local lastFrame = 0
local nearestDist = {}
local function nearestShown(n, budget)
    local cam = GetFinalRenderedCamCoord()
    local dist = nearestDist
    local found = 0
    for i = 1, n do
        local identityId = shownIds[i]
        local s = cam and Session.Sample(identityId)
        if s and s.x then
            local dx, dy = s.x - cam.x, s.y - cam.y
            local d = dx * dx + dy * dy
            if found < budget or d < dist[found] then
                if found < budget then
                    found = found + 1
                end
                local at = found
                while at > 1 and dist[at - 1] > d do
                    dist[at], shownIds[at] = dist[at - 1], shownIds[at - 1]
                    at = at - 1
                end
                dist[at], shownIds[at] = d, identityId
            end
        end
    end
    return found
end
local MAX_PATH_POINTS = 180
local BUILDS_A_FRAME = 8
local function clearRoutes()
    if next(routes) ~= nil or spare[1] then
        routes, spare = {}, {}
    end
    staleNext, staleLast = 1, 0
    builtKey = nil
end
local function longerSinceBuilt(a, b)
    if a == targetId or b == targetId then
        return a == targetId and b ~= targetId
    end
    local ra, rb = routes[a], routes[b]
    local ta, tb = ra and ra.builtAt or 0, rb and rb.builtAt or 0
    if ta ~= tb then
        return ta < tb
    end
    return a < b
end
local function trailWindow()
    local endTs = Session.Playhead() + offsetMs
    local startTs = endTs - windowLengthMs()
    if startTs < Session.StartTs() then
        startTs = Session.StartTs()
    end
    if endTs > Session.EndTs() then
        endTs = Session.EndTs()
    end
    if endTs <= startTs then
        return nil
    end
    return startTs, endTs
end
local LINE_TOLERANCE = 0.01
local STRETCH_METRES = 30.0
local STRETCH_LINES = 8
local corners, begins = {}, {}
local function findCorners(points)
    local n = 0
    local from, waiting = nil, nil
    local ux, uy, far = 0.0, 0.0, 0.0
    local lo, hi, zlo, zhi = 0.0, 0.0, 0.0, 0.0
    for i = 1, #points do
        local p = points[i]
        if not from or p.brk then
            if waiting then
                n = n + 1
                corners[n], begins[n] = waiting, false
                waiting = nil
            end
            n = n + 1
            corners[n], begins[n] = p, true
            from = p
        else
            if waiting then
                local dx, dy = p.x - from.x, p.y - from.y
                local along = dx * ux + dy * uy
                local across, up = (dy * ux - dx * uy) / along, (p.z - from.z) / along
                if along > far and across >= lo and across <= hi and up >= zlo and up <= zhi then
                    local w = LINE_TOLERANCE / along
                    if across - w > lo then
                        lo = across - w
                    end
                    if across + w < hi then
                        hi = across + w
                    end
                    if up - w > zlo then
                        zlo = up - w
                    end
                    if up + w < zhi then
                        zhi = up + w
                    end
                    far, waiting = along, p
                else
                    n = n + 1
                    corners[n], begins[n] = waiting, false
                    from, waiting = waiting, nil
                end
            end
            if not waiting then
                local dx, dy, dz = p.x - from.x, p.y - from.y, p.z - from.z
                local len = msqrt(dx * dx + dy * dy)
                if len > LINE_TOLERANCE then
                    ux, uy, far, waiting = dx / len, dy / len, len, p
                    local w, up = LINE_TOLERANCE / len, dz / len
                    lo, hi, zlo, zhi = -w, w, up - w, up + w
                elseif dz > LINE_TOLERANCE or dz < -LINE_TOLERANCE then
                    n = n + 1
                    corners[n], begins[n] = p, false
                    from = p
                end
            end
        end
    end
    if waiting then
        n = n + 1
        corners[n], begins[n] = waiting, false
    end
    return n
end
local function buildLine(route)
    local lift = cfg.lineHeight
    local x, y, z = route.x, route.y, route.z
    local stretches = 0
    local first = 1
    local x0, y0, z0, x1, y1, z1 = 0, 0, 0, 0, 0, 0
    local n = findCorners(route.points)
    for i = 1, n do
        local p = corners[i]
        local px, py, pz = p.x, p.y, p.z + lift
        x[i], y[i], z[i] = px, py, pz
        if begins[i] then
            first = i
            x0, y0, z0, x1, y1, z1 = px, py, pz, px, py, pz
        else
            if px < x0 then
                x0 = px
            elseif px > x1 then
                x1 = px
            end
            if py < y0 then
                y0 = py
            elseif py > y1 then
                y1 = py
            end
            if pz < z0 then
                z0 = pz
            elseif pz > z1 then
                z1 = pz
            end
            if i == n
                or begins[i + 1]
                or i - first >= STRETCH_LINES
                or x1 - x0 > STRETCH_METRES
                or y1 - y0 > STRETCH_METRES then
                stretches = stretches + 1
                local ex, ey, ez = x1 - x0, y1 - y0, z1 - z0
                route.first[stretches], route.last[stretches] = first, i
                route.cx[stretches] = (x0 + x1) / 2
                route.cy[stretches] = (y0 + y1) / 2
                route.cz[stretches] = (z0 + z1) / 2
                route.cr[stretches] = msqrt(ex * ex + ey * ey + ez * ez) / 2
                first = i
                x0, y0, z0, x1, y1, z1 = px, py, pz, px, py, pz
            end
        end
        corners[i] = nil
    end
    route.lift, route.stretches = lift, stretches
end
local function buildRoute(identityId, startTs, endTs, now)
    local route = routes[identityId]
    if not route then
        route = table.remove(spare)
            or {
                points = {},
                x = {},
                y = {},
                z = {},
                first = {},
                last = {},
                cx = {},
                cy = {},
                cz = {},
                cr = {},
                stretches = 0,
                labels = {},
                labelled = 0,
            }
        routes[identityId] = route
    end
    route.points = Session.PathPoints(identityId, startTs, endTs, MAX_PATH_POINTS, route.points)
    buildLine(route)
    route.builtAt, route.round = now, round
    route.placedAt = nil
end
local function rebuild()
    if not Session.IsReady() then
        clearRoutes()
        return
    end
    local startTs, endTs = trailWindow()
    if not startTs then
        clearRoutes()
        return
    end
    local key = ('%d:%d:%d'):format(targetId or 0, mfloor(startTs / 250), mfloor(endTs / 250))
    if key == builtKey and not tracksChanged() then return end
    builtKey = key
    noteTracks()
    local budget = cfg.allPlayers and (cfg.maxRoutes or 24) or 0
    local n = 0
    for identityId in pairs(Session.Tracks()) do
        if identityId ~= targetId and not Session.IsHidden(identityId) then
            n = n + 1
            shownIds[n] = identityId
        end
    end
    for i = #shownIds, n + 1, -1 do
        shownIds[i] = nil
    end
    if n > budget then
        n = budget > 0 and nearestShown(n, budget) or 0
    end
    round = round + 1
    if targetId then
        n = n + 1
        shownIds[n] = targetId
    end
    for i = 1, n do
        local identityId = shownIds[i]
        stale[i] = identityId
        if routes[identityId] then
            routes[identityId].round = round
        end
    end
    for i = #stale, n + 1, -1 do
        stale[i] = nil
    end
    table.sort(stale, longerSinceBuilt)
    staleNext, staleLast = 1, n
    for identityId, route in pairs(routes) do
        if route.round ~= round then
            routes[identityId] = nil
            spare[#spare + 1] = route
        end
    end
end
local function buildStale(now, sinceLast)
    if staleNext > staleLast or not Session.IsReady() then return end
    local startTs, endTs = trailWindow()
    if not startTs then return end
    share = mmax(share, mceil((staleLast - staleNext + 1) * mmin(sinceLast / REBUILD_MS, 1.0)))
    local built = 0
    while staleNext <= staleLast do
        local identityId = stale[staleNext]
        if built >= BUILDS_A_FRAME or (built >= share and routes[identityId]) then return end
        buildRoute(identityId, startTs, endTs, now)
        built = built + 1
        staleNext = staleNext + 1
    end
    share = 1
end
function Trail.SetTarget(identityId)
    targetId = identityId
    builtKey = nil
    lastBuild = 0
end
function Trail.IsActive()
    return targetId ~= nil or cfg.allPlayers
end
function Trail.Target()
    return targetId
end
function Trail.SetWindow(seconds)
    cfg.windowSeconds = mmax(mmin(seconds, cfg.maxWindowSeconds), 1)
    builtKey = nil
    lastBuild = 0
end
function Trail.SetLabelSpacing(metres)
    if metres <= 0 then
        cfg.showLabels = false
    else
        cfg.showLabels = true
        cfg.labelEvery = mmax(metres, 1.0)
    end
end
function Trail.SetAllPlayers(enabled)
    cfg.allPlayers = enabled
    builtKey = nil
    lastBuild = 0
end
function Trail.Shift(deltaSeconds)
    offsetMs = offsetMs + deltaSeconds * 1000
    builtKey = nil
    lastBuild = 0
end
function Trail.ResetOffset()
    offsetMs = 0
    builtKey = nil
    lastBuild = 0
end
local stateScratch = {}
function Trail.State()
    stateScratch.active = Trail.IsActive()
    stateScratch.target = targetId
    stateScratch.windowSeconds = windowLengthMs() / 1000
    stateScratch.offsetSeconds = offsetMs / 1000
    stateScratch.allPlayers = cfg.allPlayers == true
    local route = routes[targetId]
    stateScratch.points = route and #route.points or 0
    return stateScratch
end
local function drawLabel(text, x, y, z, r, g, b)
    local font = dejavu.Config.UI.font
    SetDrawOrigin(x, y, z, 0)
    SetTextFont(font.gameFont)
    SetTextScale(0.30, 0.30)
    SetTextColour(r, g, b, 215)
    SetTextCentre(true)
    SetTextOutline()
    BeginTextCommandDisplayText('STRING')
    AddTextComponentSubstringPlayerName(text)
    EndTextCommandDisplayText(0.0, 0.0)
    ClearDrawOrigin()
end
local function labelText(identityId, info)
    if not info then
        return 'identity ' .. identityId
    end
    if info.name and info.stateId then
        return ('%s [%s]'):format(info.name, info.stateId)
    end
    return info.name or ('#' .. tostring(info.stateId or identityId))
end
local labelCache, labelName, labelState = {}, {}, {}
local function labelFor(identityId)
    local info = Session.IdentityInfo(identityId)
    local name = info and info.name or false
    local stateId = info and info.stateId or false
    local text = labelCache[identityId]
    if text and labelName[identityId] == name and labelState[identityId] == stateId then
        return text
    end
    text = labelText(identityId, info)
    labelCache[identityId], labelName[identityId], labelState[identityId] = text, name, stateId
    return text
end
local camX, camY, camZ = 0.0, 0.0, 0.0
local fx, fy, fz = 0.0, 1.0, 0.0
local coneCos, coneSin = nil, nil
local PLACE_MS = 100
local function placeLabels(route, identityId, now)
    route.placedAt = now
    route.placedX, route.placedY, route.placedZ = camX, camY, camZ
    route.every, route.within = cfg.labelEvery, cfg.labelRadius
    local radiusSq = cfg.labelRadius * cfg.labelRadius
    local cell = mmax(cfg.labelEvery, 1.0)
    local invCell = 1.0 / cell
    local best, bestDistSq, currentBucket = nil, radiusSq, nil
    local here = Session.Sample(identityId)
    local hx, hy = here and here.x, here and here.y
    local clearSq = cell * cell
    local points, labels = route.points, route.labels
    local n = 0
    for i = 2, #points do
        local c = points[i]
        local x, y = c.x, c.y
        local bucket = mfloor(x * invCell) * 100000 + mfloor(y * invCell)
        if bucket ~= currentBucket then
            if best then
                n = n + 1
                labels[n] = best
            end
            best, bestDistSq = nil, radiusSq
            currentBucket = bucket
        end
        local ex, ey, ez = x - camX, y - camY, c.z - camZ
        local distSq = ex * ex + ey * ey + ez * ez
        if distSq < bestDistSq or (not best and distSq == bestDistSq) then
            local dx, dy = hx and x - hx, hx and y - hy
            if not hx or dx * dx + dy * dy >= clearSq then
                best, bestDistSq = c, distSq
            end
        end
    end
    if best then
        n = n + 1
        labels[n] = best
    end
    route.labelled = n
end
local function inView(x, y, z, radius)
    local dx, dy, dz = x - camX, y - camY, z - camZ
    local ahead = dx * fx + dy * fy + dz * fz
    if ahead < -radius then
        return false
    end
    if not coneCos then
        return true
    end
    local aside = msqrt(mmax(dx * dx + dy * dy + dz * dz - ahead * ahead, 0.0))
    return aside * coneCos - ahead * coneSin <= radius
end
local function drawPath(identityId, route, bright, now)
    if #route.points < 2 then return end
    if route.lift ~= cfg.lineHeight then
        buildLine(route)
    end
    local r, g, b = Session.Colour(identityId)
    local alpha = bright and 220 or 130
    local x, y, z = route.x, route.y, route.z
    local cx, cy, cz, cr = route.cx, route.cy, route.cz, route.cr
    local eyeX, eyeY, eyeZ = camX, camY, camZ
    local toX, toY, toZ, cos, sin = fx, fy, fz, coneCos, coneSin
    for k = 1, route.stretches do
        local dx, dy, dz, radius = cx[k] - eyeX, cy[k] - eyeY, cz[k] - eyeZ, cr[k]
        local ahead = dx * toX + dy * toY + dz * toZ
        if ahead >= -radius
            and not (cos and (dx * dx + dy * dy + dz * dz - ahead * ahead) ^ 0.5 * cos - ahead * sin > radius) then
            local first = route.first[k]
            local ax, ay, az = x[first], y[first], z[first]
            for i = first + 1, route.last[k] do
                local bx, by, bz = x[i], y[i], z[i]
                DrawLine(ax, ay, az, bx, by, bz, r, g, b, alpha)
                ax, ay, az = bx, by, bz
            end
        end
    end
    if not cfg.showLabels then return end
    local at = route.placedAt
    if not at or route.every ~= cfg.labelEvery or route.within ~= cfg.labelRadius then
        placeLabels(route, identityId, now)
    elseif now - at >= PLACE_MS then
        local dx, dy, dz = camX - route.placedX, camY - route.placedY, camZ - route.placedZ
        if dx * dx + dy * dy + dz * dz > 1.0 then
            placeLabels(route, identityId, now)
        end
    end
    local labels = route.labels
    local label = labelFor(identityId)
    for i = 1, route.labelled do
        local p = labels[i]
        if inView(p.x, p.y, p.z + 1.0, 1.0) then
            drawLabel(label, p.x, p.y, p.z + 1.0, r, g, b)
        end
    end
end
local killScratch = {}
local dlCfg = dejavu.Config.Playback.deathLines
function Trail.SetDeathLines(on)
    dlCfg.enabled = on == true
end
function Trail.DeathLinesOn()
    return dlCfg.enabled == true
end
local function drawDeathLines()
    local playhead = Session.Playhead()
    local hold = (dlCfg.seconds or 5.0) * 1000
    local kills = Session.KillsUpAt(playhead, hold, killScratch)
    if #kills == 0 then return end
    local c = dlCfg.colour or {}
    local r, g, b = c.r or 235, c.g or 90, c.b or 90
    local lift = dlCfg.lift or 1.0
    for i = 1, #kills do
        local k = kills[i]
        local a = Session.SampleAt(k.killer, k.ts)
        local ax, ay, az
        if a then
            ax, ay, az = a.x, a.y, a.z
        end
        local v = Session.SampleAt(k.victim, k.ts)
        if ax and v then
            local age = playhead - k.ts
            local alpha = mfloor(220 * (1.0 - (age / hold)))
            if alpha > 12 then
                DrawLine(ax, ay, az + lift, v.x, v.y, v.z + lift, r, g, b, alpha)
            end
        end
    end
end
local routesOn = true
function Trail.SetRoutes(on)
    routesOn = on == true
end
function Trail.Update()
    if dlCfg.enabled then
        drawDeathLines()
    end
    if not routesOn or not Trail.IsActive() then return end
    local now = GetGameTimer()
    if now - lastBuild >= REBUILD_MS then
        lastBuild = now
        rebuild()
    end
    buildStale(now, now - lastFrame)
    lastFrame = now
    local cam = GetFinalRenderedCamCoord()
    camX, camY, camZ = cam.x, cam.y, cam.z
    local rot = GetFinalRenderedCamRot(2)
    local pitch, yaw = math.rad(rot.x), math.rad(rot.z)
    local cosPitch = math.cos(pitch)
    fx, fy, fz = -math.sin(yaw) * cosPitch, math.cos(yaw) * cosPitch, math.sin(pitch)
    if dejavu.Ghosts then
        coneCos, coneSin = dejavu.Ghosts.ViewCone()
    end
    if cfg.allPlayers then
        local drawn = 0
        local budget = cfg.maxRoutes or 24
        for identityId, route in pairs(routes) do
            if identityId ~= targetId then
                if drawn >= budget then
                    break
                end
                drawPath(identityId, route, false, now)
                drawn = drawn + 1
            end
        end
    end
    local route = routes[targetId]
    if route then
        drawPath(targetId, route, true, now)
    end
end
function Trail.Clear()
    clearRoutes()
    targetId = nil
    offsetMs = 0
    lastBuild = 0
    lastFrame = 0
    for id in pairs(labelCache) do
        labelCache[id], labelName[id], labelState[id] = nil, nil, nil
    end
end`],["client/maptiles.lua",`dejavu.MapTilesClient = {}
local MapTilesClient = dejavu.MapTilesClient
local NET = dejavu.NET
local TILES = dejavu.MAP_TILES
local RESOURCE = GetCurrentResourceName()
local info = nil
function MapTilesClient.SetInfo(tiles)
    info = type(tiles) == 'table' and type(tiles.token) == 'string' and tiles or nil
end
local function endpoint()
    local ok, value = pcall(GetCurrentServerEndpoint)
    if not ok or type(value) ~= 'string' then
        return nil
    end
    if not value:match('^[%w%.%-%[%]:]+$') then
        return nil
    end
    return value
end
function MapTilesClient.Sources(cfg, got, address)
    local out = {}
    if type(cfg.url) == 'string' and cfg.url ~= '' then
        out[#out + 1] = {
            kind = 'http',
            template = cfg.url,
        }
    end
    if got and type(got.token) == 'string' then
        local path = '/tiles/{z}/{x}/{y}.jpg?t=' .. got.token
        if type(got.httpsBase) == 'string' and got.httpsBase:match('^https://') then
            out[#out + 1] = {
                kind = 'http',
                template = got.httpsBase .. path,
            }
        end
        if address then
            out[#out + 1] = {
                kind = 'http',
                template = ('http://%s/%s%s'):format(address, RESOURCE, path),
            }
        end
        out[#out + 1] = { kind = 'net' }
    end
    return out
end
function MapTilesClient.Payload()
    local cfg = dejavu.Config.Map.tiles
    if type(cfg) ~= 'table' or cfg.enabled == false then
        return nil
    end
    local o = TILES.overview
    return {
        enabled = true,
        minZoom = cfg.minZoom,
        maxZoom = cfg.maxZoom,
        ranges = TILES.ranges,
        perSecond = cfg.perSecond,
        sources = MapTilesClient.Sources(cfg, info, endpoint()),
        bounds = TILES.bounds,
        worldSize = TILES.worldSize,
        tileSize = TILES.tileSize,
        overview = {
            url = o.file,
            world = {
                minX = o.minX,
                maxX = o.maxX,
                minY = o.minY,
                maxY = o.maxY,
            },
        },
        attribution = TILES.attribution,
    }
end
local ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
local CHAR, PAIR = {}, nil
local function makeTables()
    for i = 0, 63 do
        CHAR[i] = ALPHABET:sub(i + 1, i + 1)
    end
    PAIR = {}
    for i = 0, 4095 do
        PAIR[i] = CHAR[i >> 6] .. CHAR[i & 63]
    end
end
local EIGHT = '>I3I3I3I3I3I3I3I3'
local BYTES_PER_SLICE = 24 * 512
function MapTilesClient.Base64(s, yield)
    if not PAIR then
        makeTables()
    end
    local out = {}
    local k = 0
    local n = #s
    local pair, unpack, byte = PAIR, string.unpack, string.byte
    local whole = n - n % 24
    for from = 1, whole, BYTES_PER_SLICE do
        if yield and from > 1 then
            yield()
        end
        for j = from, math.min(whole, from + BYTES_PER_SLICE - 1), 24 do
            local a, b, c, d, e, f, g, h = unpack(EIGHT, s, j)
            k = k + 1
            out[k] = pair[a >> 12]
                .. pair[a & 4095]
                    .. pair[b >> 12]
                        .. pair[b & 4095]
                            .. pair[c >> 12]
                                .. pair[c & 4095]
                                    .. pair[d >> 12]
                                        .. pair[d & 4095]
                                            .. pair[e >> 12]
                                                .. pair[e & 4095]
                                                    .. pair[f >> 12]
                                                        .. pair[f & 4095]
                                                            .. pair[g >> 12]
                                                                .. pair[g & 4095] .. pair[h >> 12] .. pair[h & 4095]
        end
    end
    local full = n - n % 3
    for j = whole + 1, full, 3 do
        local a, b, c = byte(s, j, j + 2)
        local v = (a << 16) | (b << 8) | c
        k = k + 1
        out[k] = pair[v >> 12] .. pair[v & 4095]
    end
    local rest = n - full
    if rest == 1 then
        local v = byte(s, n) << 16
        k = k + 1
        out[k] = pair[v >> 12] .. '=='
    elseif rest == 2 then
        local a, b = byte(s, n - 1, n)
        local v = (a << 16) | (b << 8)
        k = k + 1
        out[k] = pair[v >> 12] .. CHAR[(v >> 6) & 63] .. '='
    end
    return table.concat(out)
end
local pending = {}
local pendingCount = 0
local nextId = 0
local TIMEOUT_MS = 15000
local queue = {}
local encoding = false
local function settle(id, result)
    local entry = pending[id]
    if not entry then return end
    pending[id] = nil
    pendingCount = pendingCount - 1
    entry.cb(result)
end
local function encoder()
    encoding = true
    CreateThread(function()
        while #queue > 0 do
            local job = table.remove(queue, 1)
            if pending[job.id] then
                local data = MapTilesClient.Base64(job.body, function()
                    Wait(0)
                end)
                settle(job.id, {
                    ok = true,
                    data = data,
                })
                if #queue > 0 then
                    Wait(0)
                end
            end
        end
        encoding = false
    end)
end
local sweeping = false
local function sweep()
    if sweeping then return end
    sweeping = true
    CreateThread(function()
        while pendingCount > 0 do
            Wait(1000)
            local now = GetGameTimer()
            for id, entry in pairs(pending) do
                if now - entry.at > TIMEOUT_MS then
                    settle(id, { ok = false })
                end
            end
        end
        sweeping = false
    end)
end
RegisterNUICallback('mapTile', function(data, cb)
    local z = type(data) == 'table' and math.tointeger(tonumber(data.z)) or nil
    local x = type(data) == 'table' and math.tointeger(tonumber(data.x)) or nil
    local y = type(data) == 'table' and math.tointeger(tonumber(data.y)) or nil
    if not (z and x and y) or not info then
        cb({ ok = false })
        return
    end
    nextId = nextId + 1
    pending[nextId] = {
        cb = cb,
        at = GetGameTimer(),
    }
    pendingCount = pendingCount + 1
    TriggerServerEvent(NET.MAP_TILE_REQ, nextId, z, x, y)
    sweep()
end)
local streets
local streetsWanted = {}
local streetsAt = -math.huge
local STREETS_MS = 15000
RegisterNUICallback('streets', function(_, cb)
    if streets then
        cb({ data = streets })
        return
    end
    streetsWanted[#streetsWanted + 1] = cb
    if GetGameTimer() - streetsAt < STREETS_MS then return end
    streetsAt = GetGameTimer()
    TriggerServerEvent(NET.STREETS_REQ)
    CreateThread(function()
        Wait(STREETS_MS)
        local waiting = streetsWanted
        streetsWanted = {}
        for i = 1, #waiting do
            waiting[i]({})
        end
    end)
end)
RegisterNetEvent(NET.STREETS, function(data)
    if type(data) ~= 'string' or data == '' then return end
    streets = data
    local waiting = streetsWanted
    streetsWanted = {}
    for i = 1, #waiting do
        waiting[i]({ data = data })
    end
end)
RegisterNetEvent(NET.MAP_TILE, function(id, body)
    if not pending[id] then return end
    if type(body) ~= 'string' or body == '' then
        settle(id, { ok = false })
        return
    end
    queue[#queue + 1] = {
        id = id,
        body = body,
    }
    if not encoding then
        encoder()
    end
end)`],["client/rides.lua",`local NET = dejavu.NET
local TIMEOUT_MS = 15000
local waiting, seq = {}, 0
local function settle(id, answer)
    local cb = waiting[id]
    waiting[id] = nil
    if cb then
        cb(answer)
    end
end
RegisterNUICallback('rides', function(data, cb)
    if type(data) ~= 'table' then
        cb({})
        return
    end
    seq = seq + 1
    local mine = seq
    waiting[mine] = cb
    TriggerServerEvent(NET.RIDES_REQ, mine, data.id, data.startTs, data.endTs)
    CreateThread(function()
        Wait(TIMEOUT_MS)
        settle(mine, {})
    end)
end)
RegisterNetEvent(NET.RIDES, function(id, answer)
    if type(answer) ~= 'table' or type(answer.rides) ~= 'table' then
        settle(id, {})
        return
    end
    answer.names = {}
    for _, r in ipairs(answer.rides) do
        local key = tostring(r[4])
        answer.names[key] = answer.names[key] or dejavu.VehicleName(dejavu.Util.SignedHash(r[4]))
    end
    settle(id, answer)
end)`],["client/main.lua",`local pendingCamera = nil
local Session = dejavu.Session
local Ghosts = dejavu.Ghosts
local Camera = dejavu.Camera
local Trail = dejavu.Trail
local UI = dejavu.UI
local Util = dejavu.Util
local NET = dejavu.NET
local nb = Util.NativeBool
local cfg = dejavu.Config.Playback
local function mapPathBudget(startTs, endTs)
    local seconds = (endTs - startTs) / 1000
    local ceiling = math.max(cfg.maxWindowSeconds or 3600, 400)
    if seconds < 400 then
        return 400
    end
    if seconds > ceiling then
        return math.floor(ceiling)
    end
    return math.floor(seconds)
end
local uiOpen = false
local playbackActive = false
local typingInUi = false
local panelOverlay = false
local bodyHeld = false
local REWIND_TEXT_SCALE = 0.28
local renderMode = 'none'
local pushUi
local Ix3D = {}
local setCursor, cursorVisible, toggleCursor, closeUi, stopPlayback
local startInputLockout, startReplayLoops, armPendingCamera, forgetPanelSends
local isolateSent = nil
local function sendIsolate(on)
    if isolateSent == on then return end
    isolateSent = on
    TriggerServerEvent(NET.ISOLATE, on)
end
local restoreSuppressedPeds
local cursorShown = true
local suspendAnchor = nil
local suspendVehicle, suspendSeat = nil, nil
local function seatOf(veh, ped)
    return dejavu.Reporter.SeatOf(veh, ped)
end
local function takeAnchor(me)
    suspendAnchor = GetEntityCoords(me)
    local veh = GetVehiclePedIsIn(me, false)
    suspendVehicle = (veh ~= 0) and VehToNet(veh) or nil
    suspendSeat = (veh ~= 0) and seatOf(veh, me) or nil
end
local frozenOnEntry = false
local collisionOffOnEntry = false
local hiddenOnEntry = false
local ragdollOnEntry = true
local invincibleOnEntry = false
local drivenOnEntry = false
local entryCaptured = false
local bodyCapture = nil
local function captureEntry(me)
    if entryCaptured then return end
    entryCaptured = true
    local rawFrozen = IsEntityPositionFrozen(me)
    local rawCollision = GetEntityCollisionDisabled(me)
    local rawVisible = IsEntityVisible(me)
    frozenOnEntry = nb(rawFrozen)
    collisionOffOnEntry = nb(rawCollision)
    hiddenOnEntry = not nb(rawVisible)
    ragdollOnEntry = nb(CanPedRagdoll(me))
    invincibleOnEntry = nb(GetPlayerInvincible(PlayerId()))
    drivenOnEntry = frozenOnEntry or collisionOffOnEntry or hiddenOnEntry
    bodyCapture = {
        at = GetGameTimer(),
        rawFrozen = rawFrozen,
        rawCollision = rawCollision,
        rawVisible = rawVisible,
        frozen = frozenOnEntry,
        collisionOff = collisionOffOnEntry,
        hidden = hiddenOnEntry,
        driven = drivenOnEntry,
        ragdoll = ragdollOnEntry,
        invincible = invincibleOnEntry,
    }
end
local function waitForGround(me, x, y, z)
    RequestCollisionAtCoord(x, y, z)
    FreezeEntityPosition(me, true)
    local deadline = GetGameTimer() + 5000
    while not nb(HasCollisionLoadedAroundEntity(me)) and GetGameTimer() < deadline do
        RequestCollisionAtCoord(x, y, z)
        Wait(0)
    end
end
local handBack = nil
local stopping = false
local returnBody
local function restoreBody(me, after)
    if not entryCaptured then
        bodyHeld = false
        if after then
            after()
        end
        return
    end
    if handBack then
        if after then
            handBack[#handBack + 1] = after
        end
        if stopping then
            local queued = handBack
            handBack = nil
            returnBody(me)
            for i = 1, #queued do
                queued[i]()
            end
        end
        return
    end
    if drivenOnEntry then
        entryCaptured = false
        bodyHeld = false
        if after then
            after()
        end
        return
    end
    local seated = false
    if suspendVehicle then
        local veh = NetToVeh(suspendVehicle)
        if veh and veh ~= 0 and nb(DoesEntityExist(veh)) then
            local seat = suspendSeat
            if seat and GetPedInVehicleSeat(veh, seat) == me then
                seated = true
            elseif seat then
                local occupant = GetPedInVehicleSeat(veh, seat)
                if not occupant or occupant == 0 then
                    SetPedIntoVehicle(me, veh, seat)
                    seated = true
                end
            end
            if not seated and GetVehiclePedIsIn(me, false) == veh then
                seated = true
            end
        end
    end
    local anchor = suspendAnchor
    if not seated and anchor then
        local at = GetEntityCoords(me)
        local dx = at.x - anchor.x
        local dy = at.y - anchor.y
        local dz = at.z - anchor.z
        if (dx * dx + dy * dy + dz * dz) > 4.0 then
            SetEntityCoordsNoOffset(me, anchor.x, anchor.y, anchor.z, false, false, false)
            if not stopping then
                local job = {}
                if after then
                    job[1] = after
                end
                handBack = job
                CreateThread(function()
                    waitForGround(me, anchor.x, anchor.y, anchor.z)
                    if handBack ~= job then return end
                    handBack = nil
                    returnBody(me)
                    for i = 1, #job do
                        job[i]()
                    end
                end)
                return
            end
            RequestCollisionAtCoord(anchor.x, anchor.y, anchor.z)
        end
    end
    returnBody(me)
    if after then
        after()
    end
end
returnBody = function(me)
    ResetEntityAlpha(me)
    if not collisionOffOnEntry then
        SetEntityCollision(me, true, true)
    end
    if not frozenOnEntry then
        FreezeEntityPosition(me, false)
    end
    if not hiddenOnEntry then
        SetEntityVisible(me, true, false)
    end
    if not nb(IsPedInAnyVehicle(me, false)) then
        ClearPedTasksImmediately(me)
    end
    ClearPedSecondaryTask(me)
    SetPlayerControl(PlayerId(), true, 0)
    SetPedCanRagdoll(me, ragdollOnEntry)
    SetEntityInvincible(me, invincibleOnEntry)
    entryCaptured = false
    bodyHeld = false
    EnableAllControlActions(0)
end
local function applySpectator()
    local me = PlayerPedId()
    captureEntry(me)
    if drivenOnEntry then return end
    bodyHeld = true
    SetEntityVisible(me, false, false)
    SetEntityInvincible(me, true)
    SetEntityCollision(me, false, false)
    FreezeEntityPosition(me, true)
    SetEntityAlpha(me, 0, false)
end
function dejavu.IsSpectating()
    return bodyHeld
end
local function setRenderMode(mode)
    Session.SetWantsDetail(mode == 'world' and dejavu.DETAIL.FULL or dejavu.DETAIL.LIGHT)
    renderMode = mode or 'none'
    if renderMode == 'world' then
        applySpectator()
    end
    if uiOpen then
        setCursor(true)
    end
    if renderMode ~= 'world' then
        dejavu.Camera.Reset()
        dejavu.Ghosts.DestroyAll()
        ClearFocus()
        restoreBody(PlayerPedId())
    end
end
local statusMessage = nil
local statusUntil = 0
local COMBAT_CONTROLS = { 24, 25, 47, 58, 68, 69, 70, 91, 92, 106, 114, 121, 140, 141, 142, 143, 257, 263, 264, 331 }
local MENU_CONTROLS = {
    14,
    15,
    16,
    17,
    27,
    37,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    172,
    173,
    174,
    175,
    199,
    200,
}
local CHAT_CONTROLS = { 245, 246 }
local MOVEMENT_CONTROLS = { 21, 22, 23, 30, 31, 32, 33, 34, 35, 36, 44, 71, 72, 75, 76 }
setCursor = function(shown)
    cursorShown = shown
    if not uiOpen then return end
    SetNuiFocus(shown, shown)
    SetNuiFocusKeepInput(shown and renderMode == 'world' and not typingInUi)
    dejavu.Camera.SetLooking(not shown)
    local pushOk, pushErr = pcall(pushUi, {
        action = 'cursor',
        shown = shown,
    })
    if not pushOk then
        print(('[dejavu] could not tell the panel about the cursor: %s'):format(tostring(pushErr)))
    end
end
toggleCursor = function()
    setCursor(not cursorShown)
end
cursorVisible = function()
    return cursorShown
end
pushUi = function(payload)
    if not UI.UsingBuiltIn() then
        TriggerEvent(NET.UI_STATE, payload.action, payload)
        return
    end
    SendNUIMessage(payload)
end
local function notify(message, seconds)
    statusMessage = message
    statusUntil = GetGameTimer() + ((seconds or 5) * 1000)
    UI.Notify(message, seconds and seconds > 6 and 'error' or 'inform')
    pushUi({
        action = 'status',
        message = message,
    })
end
local holdCam = nil
local function releaseHoldCam()
    if not holdCam then return end
    if nb(DoesCamExist(holdCam)) then
        SetCamActive(holdCam, false)
        DestroyCam(holdCam, false)
    end
    holdCam = nil
    RenderScriptCams(false, false, 0, true, true)
end
local lockoutRunning = false
local function lockoutFrame()
    for i = 1, #COMBAT_CONTROLS do
        DisableControlAction(0, COMBAT_CONTROLS[i], true)
    end
    for i = 1, #MENU_CONTROLS do
        DisableControlAction(0, MENU_CONTROLS[i], true)
    end
    local lockMovement = renderMode ~= 'world' or cursorVisible()
    if lockMovement then
        for i = 1, #MOVEMENT_CONTROLS do
            DisableControlAction(0, MOVEMENT_CONTROLS[i], true)
        end
        DisablePlayerFiring(PlayerId(), true)
    end
    if cursorVisible() then
        for i = 1, #CHAT_CONTROLS do
            DisableControlAction(0, CHAT_CONTROLS[i], true)
        end
        DisableControlAction(0, 1, true)
        DisableControlAction(0, 2, true)
        DisableControlAction(0, 220, true)
        DisableControlAction(0, 221, true)
        DisableControlAction(0, 106, true)
        if renderMode == 'world' and holdCam then
            releaseHoldCam()
        end
        if uiOpen and renderMode ~= 'world' and not holdCam then
            local pos = GetGameplayCamCoord()
            local rot = GetGameplayCamRot(2)
            holdCam = CreateCam('DEFAULT_SCRIPTED_CAMERA', true)
            SetCamCoord(holdCam, pos.x, pos.y, pos.z)
            SetCamRot(holdCam, rot.x, rot.y, rot.z, 2)
            SetCamFov(holdCam, GetGameplayCamFov())
            SetCamActive(holdCam, true)
            RenderScriptCams(true, false, 0, true, true)
        end
    elseif holdCam then
        releaseHoldCam()
    end
    if renderMode == 'world' then
        if nb(IsControlJustPressed(0, 322)) or nb(IsDisabledControlJustPressed(0, 322)) then
            if not cursorVisible() then
                setCursor(true)
            end
        end
    end
end
local function runInputLockout()
    while uiOpen do
        Wait(0)
        lockoutFrame()
    end
    lockoutRunning = false
end
startInputLockout = function()
    if lockoutRunning then return end
    lockoutRunning = true
    CreateThread(runInputLockout)
end
local function applyConfigPath(path, value)
    local parts = {}
    for part in tostring(path):gmatch('[^.]+') do
        parts[#parts + 1] = part
    end
    if #parts < 2 then
        return false
    end
    local node = dejavu.Config
    for i = 1, #parts - 1 do
        node = type(node) == 'table' and node[parts[i]] or nil
        if not node then
            return false
        end
    end
    local leaf = parts[#parts]
    if #parts == 3 and parts[1] == 'Channels' and (parts[2] == 'lines' or parts[2] == 'details') then
        node[leaf] = dejavu.Channels.PlacesOf(value)
        return true
    end
    if type(node) ~= 'table' or node[leaf] == nil or type(node[leaf]) == 'table' then
        return false
    end
    node[leaf] = value
    return true
end
do
    local LEGACY = 'deja_vu'
    if GetExternalKvpString and GetResourceKvpString('dejavu:migrated') == nil then
        for _, key in ipairs({ 'prefs', 'layout', 'lastWindow' }) do
            if GetResourceKvpString('dejavu:' .. key) == nil then
                local ok, old = pcall(GetExternalKvpString, LEGACY, LEGACY .. ':' .. key)
                if ok and type(old) == 'string' and old ~= '' then
                    SetResourceKvp('dejavu:' .. key, old)
                end
            end
        end
        SetResourceKvp('dejavu:migrated', '1')
    end
end
local function savedPrefs()
    local raw = GetResourceKvpString('dejavu:prefs')
    if not raw or raw == '' then
        return {}
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= 'table' then
        DeleteResourceKvp('dejavu:prefs')
        return {}
    end
    return decoded
end
local function storePrefs(prefs)
    if next(prefs) == nil then
        DeleteResourceKvp('dejavu:prefs')
        return
    end
    local ok, encoded = pcall(json.encode, prefs)
    if ok and encoded then
        SetResourceKvp('dejavu:prefs', encoded)
    end
end
local viewerDefaults = {}
local function readConfigPath(path)
    local node = dejavu.Config
    for part in tostring(path):gmatch('[^.]+') do
        if type(node) ~= 'table' then
            return nil
        end
        node = node[part]
    end
    return node
end
local function captureViewerDefaults()
    for path in pairs(dejavu.VIEWER_SETTINGS) do
        local v = readConfigPath(path)
        if v ~= nil and type(v) ~= 'table' then
            viewerDefaults[path] = v
        end
    end
end
local function applyPrefs()
    local prefs, dropped = savedPrefs(), false
    for path, value in pairs(prefs) do
        local v = dejavu.CoerceViewerSetting(path, value)
        if v == nil then
            prefs[path] = nil
            dropped = true
        else
            applyConfigPath(path, v)
        end
    end
    if dropped then
        storePrefs(prefs)
    end
end
local function setPref(path, value)
    local v, err = dejavu.CoerceViewerSetting(path, value)
    if v == nil then
        return false, err
    end
    local prefs = savedPrefs()
    if prefs[path] ~= v then
        prefs[path] = v
        storePrefs(prefs)
    end
    return applyConfigPath(path, v), nil
end
local PREF_SETTERS = {
    ['Playback.trail.windowSeconds'] = function(v)
        Trail.SetWindow(v)
    end,
    ['Playback.trail.allPlayers'] = function(v)
        Trail.SetAllPlayers(v)
    end,
    ['Playback.autoShow.proximityM'] = function(v)
        Session.SetAutoRadius(v)
    end,
}
local function applyPref(path, value)
    local v, err = dejavu.CoerceViewerSetting(path, value)
    if v == nil then
        return false, err
    end
    local setter = PREF_SETTERS[path]
    if setter then
        setter(v)
        v = readConfigPath(path)
    end
    return setPref(path, v)
end
local function clearPref(path)
    if not dejavu.IsViewerSetting(path) then
        return false
    end
    local prefs = savedPrefs()
    if prefs[path] ~= nil then
        prefs[path] = nil
        storePrefs(prefs)
    end
    local default = viewerDefaults[path]
    if default == nil then
        return false
    end
    local setter = PREF_SETTERS[path]
    if setter then
        setter(default)
    else
        applyConfigPath(path, default)
    end
    return true
end
local function savedLayout()
    local raw = GetResourceKvpString('dejavu:layout')
    if not raw or raw == '' then
        return {}
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= 'table' then
        DeleteResourceKvp('dejavu:layout')
        return {}
    end
    return decoded
end
local function savedWindow()
    local raw = GetResourceKvpString('dejavu:lastWindow')
    if not raw or raw == '' then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= 'table' then
        DeleteResourceKvp('dejavu:lastWindow')
        return nil
    end
    return decoded
end
local recordCalibrationPoint, clearCalibrationPoints
local lastRequest = nil
local pendingOpen = nil
local asks = {
    made = 0,
    done = 0,
}
local function nextAsk(kind)
    asks[kind] = (asks[kind] or 0) + 1
    return asks[kind]
end
local function overtaken(kind, answer)
    return answer.ask ~= nil and answer.ask ~= asks[kind]
end
local liveWorldHidden = true
local serverUtcOffsetMin = nil
local DEFAULT_RATES = { -4, -2, 0.5, 1, 2, 4, 8 }
local MAX_RATES = 16
local function playbackRates()
    local out, seen = {}, {}
    if type(cfg.rates) == 'table' then
        for _, v in ipairs(cfg.rates) do
            local r = tonumber(v)
            if r and r == r and r ~= 0 and r > -math.huge and r < math.huge and not seen[r] then
                seen[r] = true
                out[#out + 1] = r
            end
        end
    end
    table.sort(out)
    while #out > MAX_RATES do
        table.remove(out)
    end
    if #out == 0 then
        for i = 1, #DEFAULT_RATES do
            out[i] = DEFAULT_RATES[i]
        end
    end
    return out
end
local function offeredRate(rate)
    local rates = playbackRates()
    for i = 1, #rates do
        if rates[i] == rate then
            return true
        end
    end
    return false
end
local function uiConfigPayload()
    local style = UI.Theme()
    local last = savedWindow() or {}
    return {
        rates = playbackRates(),
        defaultRadius = tonumber(last.radius) or cfg.defaultRadius,
        maxRadius = cfg.maxRadius,
        defaultWindowSeconds = tonumber(last.windowSeconds) or cfg.defaultWindowSeconds,
        maxWindowSeconds = cfg.maxWindowSeconds,
        eventFilters = {
            death = cfg.eventFilters.death,
            kill = cfg.eventFilters.kill,
            vehicle = cfg.eventFilters.vehicle,
            session = cfg.eventFilters.session,
            channel = cfg.eventFilters.channel,
            onMap = cfg.eventFilters.onMap,
            deathLines = cfg.eventFilters.deathLines,
        },
        trail = {
            windowSeconds = cfg.trail.windowSeconds,
            maxWindowSeconds = cfg.trail.maxWindowSeconds,
            labelEvery = cfg.trail.labelEvery,
            showLabels = cfg.trail.showLabels,
            allPlayers = cfg.trail.allPlayers,
            keepVehicleSeconds = cfg.trail.keepVehicleSeconds,
        },
        map = {
            enabled = dejavu.Config.Map.enabled,
            imageUrl = dejavu.Config.Map.imageUrl,
            world = dejavu.Config.Map.world,
            invertY = dejavu.Config.Map.invertY,
            pathWidth = dejavu.Config.Map.pathWidth,
            fit = dejavu.Config.Map.fit,
            defaultZoom = dejavu.Config.Map.defaultZoom,
            tiles = dejavu.MapTilesClient.Payload(),
        },
        theme = style.theme,
        font = style.font,
        layout = savedLayout(),
        serverUtcOffsetMin = serverUtcOffsetMin,
        lines = next(dejavu.Config.Channels.lines or {}) and dejavu.Config.Channels.lines or nil,
        details = next(dejavu.Config.Channels.details or {}) and dejavu.Config.Channels.details or nil,
        retentionHours = dejavu.Config.Storage.retentionHours,
    }
end
local function openUi()
    if uiOpen then return end
    uiOpen = true
    panelOverlay = false
    if playbackActive then
        takeAnchor(PlayerPedId())
    end
    startInputLockout()
    if playbackActive then
        startReplayLoops()
    end
    forgetPanelSends()
    if not UI.UsingBuiltIn() then
        TriggerEvent(NET.UI_STATE, 'open', uiConfigPayload())
        return
    end
    SetNuiFocus(true, true)
    SetNuiFocusKeepInput(false)
    cursorShown = true
    SendNUIMessage({
        action = 'open',
        config = uiConfigPayload(),
    })
end
closeUi = function()
    releaseHoldCam()
    Ghosts.HideOutfit()
    Camera.Reset()
    RenderScriptCams(false, false, 0, true, true)
    ClearFocus()
    Ghosts.ClearPreview()
    pendingCamera = nil
    if not uiOpen then return end
    uiOpen = false
    typingInUi = false
    sendIsolate(false)
    restoreSuppressedPeds()
    if renderMode == 'world' then
        Ghosts.DestroyAll()
    end
    cursorShown = true
    renderMode = 'none'
    panelOverlay = false
    dejavu.Camera.SetLooking(false)
    restoreBody(PlayerPedId())
    if not UI.UsingBuiltIn() then
        TriggerEvent(NET.UI_STATE, 'close')
        return
    end
    SetNuiFocus(false, false)
    SetNuiFocusKeepInput(false)
    SendNUIMessage({ action = 'close' })
end
local lastPositionsAt = nil
local lastPositionsRoster = nil
local speedUnit, speedFactor = dejavu.Util.SpeedUnit()
local mapDots = {}
local function toCentimetre(v)
    return math.floor(v * 100.0 + 0.5) / 100.0
end
local function mapPayload()
    if not dejavu.Config.Map.enabled or not Session.IsReady() then
        return nil
    end
    local at = Session.Playhead()
    local roster = Session.RosterVersion()
    if at == lastPositionsAt and roster == lastPositionsRoster then
        return nil
    end
    lastPositionsAt, lastPositionsRoster = at, roster
    local positions, n = mapDots, 0
    for identityId in pairs(Session.Tracks()) do
        if not Session.IsHidden(identityId) then
            local sample = Session.Sample(identityId)
            if sample then
                n = n + 1
                local dot = positions[n]
                if not dot then
                    dot = {}
                    positions[n] = dot
                end
                dot.id = identityId
                dot.x, dot.y = toCentimetre(sample.x), toCentimetre(sample.y)
                dot.noclip = Session.IsNoclipping(identityId, at) or nil
                dot.spd = (((sample.vehModel or 0) ~= 0 or (sample.vehNet or 0) ~= 0)
                    and dejavu.Ghosts.SmoothedSpeed(identityId, at, sample.speed or 0, speedFactor))
                    or nil
            end
        end
    end
    for i = #positions, n + 1, -1 do
        positions[i] = nil
    end
    local me = GetEntityCoords(PlayerPedId())
    return {
        positions = positions,
        self = {
            x = me.x,
            y = me.y,
        },
        unit = speedUnit,
    }
end
local function playerListPayload()
    local list = {}
    for identityId in pairs(Session.Identities()) do
        local info = Session.IdentityInfo(identityId) or {}
        list[#list + 1] = {
            id = identityId,
            name = info.name or ('identity ' .. identityId),
            stateId = info.stateId,
            hidden = Session.IsHidden(identityId),
            inside = Session.WasInsideRadius(identityId),
            auto = Session.AutoReason(identityId),
        }
    end
    table.sort(list, function(a, b)
        return (a.name or '') < (b.name or '')
    end)
    local shownCount = 0
    for i = 1, #list do
        if not list[i].hidden then
            shownCount = shownCount + 1
        end
    end
    local slot = 0
    for i = 1, #list do
        if list[i].hidden then
            list[i].colour = Util.PaletteColourHex(i - 1, math.max(#list, 1))
        else
            Session.SetColour(list[i].id, slot, math.max(shownCount, 1))
            slot = slot + 1
        end
        if not list[i].hidden then
            local r, g, b = Session.Colour(list[i].id)
            list[i].colour = ('#%02x%02x%02x'):format(r, g, b)
        end
    end
    return list
end
local mapPoints = {}
local function pathForUi(identityId)
    local startTs, endTs = Session.StartTs(), Session.EndTs()
    local points = Session.PathPoints(identityId, startTs, endTs, mapPathBudget(startTs, endTs), mapPoints)
    if #points <= 1 then
        return nil
    end
    local flat = {}
    for i = 1, #points do
        local p = points[i]
        flat[i] = { toCentimetre(p.x), toCentimetre(p.y), p.brk and 1 or 0, math.floor(p.t + 0.5) }
    end
    return flat
end
local function sendPathToUi(identityId)
    local flat = pathForUi(identityId)
    if not flat then
        flat = {}
    end
    pushUi({
        action = 'path',
        identityId = identityId,
        points = flat,
    })
end
local lastRosterVersion = -1
local function rosterIfChanged()
    local version = Session.RosterVersion()
    if version == lastRosterVersion then
        return nil
    end
    lastRosterVersion = version
    return playerListPayload()
end
local autoStateIfChanged
do
    local last = {}
    autoStateIfChanged = function()
        local auto = Session.AutoState()
        if auto.radius == last.radius
            and auto.subject == last.subject
            and auto.cap == last.cap
            and auto.shown == last.shown
            and auto.capped == last.capped
            and auto.waiting == last.waiting
            and auto.partial == last.partial
            and auto.failed == last.failed then
            return nil
        end
        last.radius, last.subject = auto.radius, auto.subject
        last.cap, last.shown = auto.cap, auto.shown
        last.capped, last.waiting = auto.capped, auto.waiting
        last.partial, last.failed = auto.partial, auto.failed
        return auto
    end
end
local function vehicleNameOf(hash)
    if not hash or hash == 0 then
        return nil
    end
    local label = GetDisplayNameFromVehicleModel(hash)
    if not label or label == '' or label == 'CARNOTFOUND' then
        return nil
    end
    local text = GetLabelText(label)
    return (text and text ~= 'NULL') and text or label
end
dejavu.VehicleName = vehicleNameOf
local function vehicleNamesFor(events)
    local out = {}
    for i = 1, #(events or {}) do
        local e = events[i]
        local kind = e and e[3]
        if kind == dejavu.EVENT.VEHICLE_ENTER
            or kind == dejavu.EVENT.VEHICLE_EXIT
            or kind == dejavu.EVENT.VEHICLE_DESTROYED then
            local hash = tonumber(tostring(e[7] or ''):match('^(%d+)|'))
            if hash and not out[tostring(hash)] then
                local named = vehicleNameOf(Util.SignedHash(hash))
                if named then
                    out[tostring(hash)] = named
                end
            end
        end
    end
    return out
end
local extendSent = {
    valid = false,
    phase = nil,
    reason = nil,
}
local function pushExtendState()
    local phase, reason = Session.ExtendState()
    if extendSent.valid and extendSent.phase == phase and extendSent.reason == reason then return end
    extendSent.valid, extendSent.phase, extendSent.reason = true, phase, reason
    pushUi({
        action = 'extend',
        phase = phase,
        reason = reason,
    })
end
local reducedSent = nil
local tickSent = { valid = false }
forgetPanelSends = function()
    extendSent.valid = false
    reducedSent = nil
    tickSent.valid = false
    lastPositionsAt = nil
end
local function pushDetailReduced(reduced)
    if reducedSent == reduced then return end
    reducedSent = reduced
    pushUi({
        action = 'detailReduced',
        reduced = reduced,
    })
end
local function sendTickIfChanged()
    local trail = Trail.State()
    local mapPositions = mapPayload()
    local players = rosterIfChanged()
    local autoShow = autoStateIfChanged()
    local playhead, progress, rate = Session.Playhead(), Session.Progress(), Session.Rate()
    local skipping, baseRate = Session.Skipping(), Session.BaseRate()
    local ghosts, substitutes = Ghosts.Count(), Ghosts.SubstituteCount()
    local cameraMode = Camera.Mode() or 'anchored'
    local cameraTarget = Camera.Target()
    local headingFallback = Camera.UsingFallback()
    local t = tickSent
    if t.valid
        and (rate or 0) == 0
        and not mapPositions
        and not players
        and not autoShow
        and t.playhead == playhead
        and t.progress == progress
        and t.rate == rate
        and t.skipping == skipping
        and t.baseRate == baseRate
        and t.ghosts == ghosts
        and t.substitutes == substitutes
        and t.cameraMode == cameraMode
        and t.cameraTarget == cameraTarget
        and t.headingFallback == headingFallback
        and t.trailActive == trail.active
        and t.trailTarget == trail.target
        and t.trailWindow == trail.windowSeconds
        and t.trailOffset == trail.offsetSeconds
        and t.trailAll == trail.allPlayers
        and t.trailPoints == trail.points then return end
    t.valid = true
    t.playhead, t.progress, t.rate = playhead, progress, rate
    t.skipping, t.baseRate = skipping, baseRate
    t.ghosts, t.substitutes = ghosts, substitutes
    t.cameraMode, t.cameraTarget, t.headingFallback = cameraMode, cameraTarget, headingFallback
    t.trailActive, t.trailTarget = trail.active, trail.target
    t.trailWindow, t.trailOffset = trail.windowSeconds, trail.offsetSeconds
    t.trailAll, t.trailPoints = trail.allPlayers, trail.points
    pushUi({
        action = 'tick',
        playhead = playhead,
        progress = progress,
        rate = rate,
        skipping = skipping,
        baseRate = baseRate,
        ghosts = ghosts,
        substitutes = substitutes,
        cameraMode = cameraMode,
        cameraTarget = cameraTarget,
        headingFallback = headingFallback,
        trail = trail,
        mapPositions = mapPositions,
        players = players,
        autoShow = autoShow,
    })
end
local growing = {
    ids = nil,
    points = 2000,
}
local function sendRoutesToUi(ids)
    local running = growing.ids ~= nil
    growing.ids, growing.next, growing.session = ids, 1, Session.SessionId()
    if running then return end
    CreateThread(function()
        while true do
            Wait(0)
            local list = growing.ids
            if not Session.IsReady() or Session.SessionId() ~= growing.session then
                break
            end
            local paths, n = {}, 0
            while list[growing.next] and n < growing.points do
                local id = list[growing.next]
                local flat = pathForUi(tonumber(id)) or {}
                paths[id] = flat
                n = n + #flat
                growing.next = growing.next + 1
            end
            local last = list[growing.next] == nil
            pushUi({
                action = 'paths',
                paths = paths,
                last = last,
            })
            if last then
                break
            end
        end
        growing.ids = nil
    end)
end
local function sendWindowToUi(isExtend)
    forgetPanelSends()
    local paths, routes = {}, nil
    local startTs, endTs = Session.StartTs(), Session.EndTs()
    if isExtend == true and UI.UsingBuiltIn() then
        paths, routes = nil, {}
        for identityId in pairs(Session.Tracks()) do
            routes[#routes + 1] = tostring(identityId)
        end
    else
        for identityId in pairs(Session.Tracks()) do
            local flat = pathForUi(identityId)
            if flat then
                paths[tostring(identityId)] = flat
            end
        end
    end
    pushUi({
        action = isExtend == true and 'windowExtended' or 'window',
        startTs = startTs,
        endTs = endTs,
        events = Session.Events(),
        vehicleNames = vehicleNamesFor(Session.Events()),
        facts = Session.Facts(),
        factsTruncated = Session.FactsTruncated(),
        eventsTruncated = Session.EventsTruncated(),
        eventsDropped = Session.EventsDropped(),
        channels = Session.ChannelMap(),
        players = playerListPayload(),
        paths = paths,
        routes = routes,
        centre = Session.Centre(),
        radius = Session.Radius(),
        truncated = Session.WasTruncated(),
    })
    if routes then
        sendRoutesToUi(routes)
    end
end
local function drawScreenText(text, x, y, scale, centred)
    local font = dejavu.Config.UI.font
    SetTextFont(font.gameFont)
    SetTextScale(scale, scale)
    SetTextColour(210, 225, 255, 210)
    SetTextCentre(centred == true)
    SetTextOutline()
    BeginTextCommandDisplayText('STRING')
    AddTextComponentSubstringPlayerName(text)
    EndTextCommandDisplayText(x, y)
end
local suppressedPeds = {}
restoreSuppressedPeds = function()
    for i = 1, #suppressedPeds do
        local ped = suppressedPeds[i]
        if ped and nb(DoesEntityExist(ped)) then
            SetEntityLocallyVisible(ped)
        end
        suppressedPeds[i] = nil
    end
end
local lastPlayerScan = 0
local PLAYER_SCAN_MS = 250
local function refreshSuppressionList()
    local me = PlayerPedId()
    local n = 0
    for _, playerId in ipairs(GetActivePlayers()) do
        local ped = GetPlayerPed(playerId)
        if ped ~= me and nb(DoesEntityExist(ped)) then
            n = n + 1
            suppressedPeds[n] = ped
        end
    end
    for i = n + 1, #suppressedPeds do
        suppressedPeds[i] = nil
    end
end
local renderRunning, uiTickRunning = false, false
local raised = {}
local function guarded(fn)
    local ok, err = pcall(fn)
    if ok then return end
    err = tostring(err)
    if not raised[err] then
        raised[err] = true
        print(('[dejavu] part of the replay raised an error and was left out: %s'):format(err))
    end
end
local function renderFrame()
    local now = GetGameTimer()
    Session.Advance(now)
    if renderMode == 'world' then
        guarded(Ghosts.Update)
        guarded(Trail.Update)
        if Ix3D.Draw then
            guarded(Ix3D.Draw)
        end
        guarded(Camera.Update)
        guarded(Ghosts.DrawOverlays)
    end
    guarded(Ghosts.DrawOutfit)
    if renderMode == 'world' and cfg.suppressLiveWorld and liveWorldHidden then
        SetPedDensityMultiplierThisFrame(0.0)
        SetVehicleDensityMultiplierThisFrame(0.0)
        SetRandomVehicleDensityMultiplierThisFrame(0.0)
        SetParkedVehicleDensityMultiplierThisFrame(0.0)
        SetScenarioPedDensityMultiplierThisFrame(0.0, 0.0)
        local now = GetGameTimer()
        if now - lastPlayerScan >= PLAYER_SCAN_MS then
            lastPlayerScan = now
            refreshSuppressionList()
        end
        for i = 1, #suppressedPeds do
            SetEntityLocallyInvisible(suppressedPeds[i])
        end
    end
    if suspendAnchor and renderMode ~= 'world' and uiOpen then
        local me = PlayerPedId()
        captureEntry(me)
        if not drivenOnEntry and not nb(GetEntityCollisionDisabled(me)) and not nb(IsEntityPositionFrozen(me)) then
            if not nb(IsPedInAnyVehicle(me, false)) then
                SetEntityCoordsNoOffset(me, suspendAnchor.x, suspendAnchor.y, suspendAnchor.z, false, false, false)
            end
            FreezeEntityPosition(me, true)
        end
    end
    if renderMode == 'world' then
        applySpectator()
    end
    if uiOpen and renderMode ~= 'world' and not suspendAnchor then
        FreezeEntityPosition(PlayerPedId(), false)
    end
    if renderMode == 'world' then
        local bandH = 0.024
        local textH = REWIND_TEXT_SCALE * 0.0485
        local inset = (bandH - textH) / 2
        DrawRect(0.5, bandH / 2, 1.0, bandH, 90, 110, 190, 170)
        DrawRect(0.5, 1.0 - bandH / 2, 1.0, bandH, 90, 110, 190, 170)
        for band = 0, 1 do
            local y = (band == 0) and inset or (1.0 - bandH + inset)
            SetTextFont(4)
            SetTextScale(REWIND_TEXT_SCALE, REWIND_TEXT_SCALE)
            SetTextColour(235, 242, 255, 220)
            SetTextCentre(true)
            BeginTextCommandDisplayText('STRING')
            AddTextComponentSubstringPlayerName('dejavu replay')
            EndTextCommandDisplayText(0.5, y)
        end
    end
    if statusMessage and GetGameTimer() < statusUntil then
        drawScreenText(statusMessage, 0.5, 0.04, 0.4, true)
    end
end
local function runRenderLoop()
    while playbackActive and uiOpen do
        Wait(0)
        guarded(renderFrame)
    end
    renderRunning = false
end
local function retireRows()
    if Session.RetireRows() and uiOpen then
        sendWindowToUi(true)
    end
end
local function runUiLoop()
    local nextAt = GetGameTimer() + 100
    while playbackActive and uiOpen do
        local sleep = nextAt - GetGameTimer()
        Wait(sleep > 0 and sleep or 0)
        nextAt = nextAt + 100
        if GetGameTimer() - nextAt > 500 then
            nextAt = GetGameTimer() + 100
        end
        guarded(Session.FlushDetailRequests)
        guarded(pushExtendState)
        guarded(retireRows)
        if uiOpen then
            guarded(sendTickIfChanged)
        end
    end
    uiTickRunning = false
end
startReplayLoops = function()
    if not renderRunning then
        renderRunning = true
        CreateThread(runRenderLoop)
    end
    if not uiTickRunning then
        uiTickRunning = true
        CreateThread(runUiLoop)
    end
end
local function startPlayback()
    if playbackActive then return end
    playbackActive = true
    dejavu.Reporter.SetIdle(true)
    TriggerServerEvent(NET.SUSPEND, true)
    liveWorldHidden = true
    local me = PlayerPedId()
    takeAnchor(me)
    RequestAnimDict(cfg.anims.dict)
    if cfg.anims.deadDict and cfg.anims.deadDict ~= '' then
        RequestAnimDict(cfg.anims.deadDict)
    end
    startReplayLoops()
end
stopPlayback = function()
    playbackActive = false
    releaseHoldCam()
    Ghosts.HideOutfit()
    RenderScriptCams(false, false, 0, true, true)
    renderMode = 'none'
    Camera.Reset()
    Trail.Clear()
    Ghosts.DestroyAll()
    Ghosts.ReleaseModels()
    Session.Clear()
    Ghosts.SetFacts(nil, nil)
    restoreSuppressedPeds()
    if cfg.anims.dict and cfg.anims.dict ~= '' then
        RemoveAnimDict(cfg.anims.dict)
    end
    if cfg.anims.deadDict and cfg.anims.deadDict ~= '' then
        RemoveAnimDict(cfg.anims.deadDict)
    end
    local me = PlayerPedId()
    ClearFocus()
    sendIsolate(false)
    restoreBody(me, function()
        dejavu.Reporter.SetIdle(false)
        TriggerServerEvent(NET.SUSPEND, false)
    end)
    suspendAnchor, suspendVehicle, suspendSeat = nil, nil, nil
end
RegisterNetEvent(NET.OPEN_UI, function(offsetMin, tiles)
    if type(offsetMin) == 'number' then
        serverUtcOffsetMin = offsetMin
    end
    dejavu.MapTilesClient.SetInfo(tiles)
    openUi()
end)
local finishWindow
local windowParts = dejavu.Util.WindowAssembler()
local function applyWindowMeta(meta)
    if meta and meta.extend == true then
        if Session.ExtendLoad(meta) then
            Ghosts.SetFacts(Session.Facts(), Session.ChannelMap())
            sendWindowToUi(true)
            pushExtendState()
        else
            pushExtendState()
        end
        return
    end
    if meta.ask then
        if meta.ask <= asks.done then return end
        asks.done = meta.ask
    end
    Camera.Reset()
    Trail.Clear()
    Ghosts.DestroyAll()
    Session.BeginLoad(meta)
    Ghosts.SetFacts(Session.Facts(), Session.ChannelMap())
    pushUi({ action = 'loading' })
    finishWindow(meta.sessionId, meta.caveat, meta.ask)
end
RegisterNetEvent(NET.WINDOW_META, function(meta)
    local whole = windowParts.Meta(meta)
    if whole then
        applyWindowMeta(whole)
    end
end)
RegisterNetEvent(NET.WINDOW_CHUNK, function(part)
    local whole = windowParts.Chunk(part)
    if whole then
        applyWindowMeta(whole)
    end
end)
local function searchMeta(meta)
    meta = type(meta) == 'table' and meta or {}
    return meta.truncated == true, tonumber(meta.limit), tonumber(meta.page) or 1, meta
end
RegisterNetEvent(NET.INCIDENTS_RES, function(list, meta)
    if type(meta) == 'table' and overtaken(NET.INCIDENTS_REQ, meta) then return end
    local truncated, limit, page, about = searchMeta(meta)
    pushUi({
        action = 'incidents',
        items = list,
        truncated = truncated,
        limit = limit,
        page = page,
        startTs = tonumber(about.startTs),
        endTs = tonumber(about.endTs),
        who = about.who,
    })
end)
RegisterNetEvent(NET.PLATE_RES, function(wanted, list, meta)
    if type(meta) == 'table' and overtaken(NET.PLATE_REQ, meta) then return end
    local truncated, limit, page, about = searchMeta(meta)
    pushUi({
        action = 'plateResults',
        wanted = wanted,
        items = list,
        truncated = truncated,
        limit = limit,
        page = page,
        untilTs = tonumber(about.untilTs),
        failed = about.failed == true,
    })
end)
RegisterNetEvent(NET.AUDIT_RES, function(list, meta)
    meta = type(meta) == 'table' and meta or {}
    pushUi({
        action = 'auditLog',
        items = list,
        kinds = meta.kinds,
        seq = meta.seq,
    })
end)
RegisterNetEvent(NET.DETAIL_MODS, function(sessionId, mods)
    Session.AddVehicleMods(sessionId, mods)
end)
RegisterNetEvent(NET.DETAIL_LOOKS, function(sessionId, looks)
    Session.AddAppearances(sessionId, looks)
end)
local reducedFor = {}
local reducedSession = nil
RegisterNetEvent(NET.DETAIL_META, function(sessionId, meta)
    Session.ApplyDetailMeta(sessionId, meta)
    if sessionId == Session.SessionId() and type(meta) == 'table' and type(meta.covered) == 'table' then
        if reducedSession ~= sessionId then
            for id in pairs(reducedFor) do
                reducedFor[id] = nil
            end
            reducedSession = sessionId
        end
        local reduced = meta.reduced == true
        for key in pairs(meta.covered) do
            local id = tonumber(key)
            if id then
                reducedFor[id] = reduced or nil
            end
        end
        pushDetailReduced(next(reducedFor) ~= nil)
    end
end)
RegisterNetEvent(NET.OCCUPANCY_RES, function(sessionId, payload)
    Session.ApplyOccupancy(sessionId, payload)
end)
RegisterNetEvent(NET.PROXIMITY_RES, function(sessionId, payload)
    Session.ApplyProximity(sessionId, payload)
end)
RegisterNetEvent(NET.DETAIL, function(sessionId, identityId, rows)
    local id = tonumber(identityId)
    Session.ApplyDetail(sessionId, id, rows)
    if id and sessionId == Session.SessionId() then
        local peds, vehs = Session.ModelsOf(id)
        for m in pairs(peds) do
            Ghosts.RequestModel(m)
        end
        for m in pairs(vehs) do
            Ghosts.RequestModel(m)
        end
    end
    if id and sessionId == Session.SessionId() then
        sendPathToUi(id)
        lastPositionsAt = nil
    end
end)
finishWindow = function(sessionId, caveat, ask)
    if sessionId ~= Session.SessionId() then return end
    CreateThread(function()
        pushUi({ action = 'preloading' })
        Ghosts.PreloadWindow(function(done, total)
            pushUi({
                action = 'preloadProgress',
                done = done,
                total = total,
            })
        end)
        if sessionId ~= Session.SessionId() then return end
        Session.FinishLoad(sessionId)
        local open = nil
        if pendingOpen and pendingOpen.ask == ask then
            open, pendingOpen = pendingOpen, nil
        end
        if open and open.atTs then
            Session.Seek(open.atTs)
            Session.SetRate(0.0)
        end
        sendWindowToUi()
        startPlayback()
        if open and open.focus then
            local ids = Session.Identities() or {}
            if ids[open.focus] or ids[tostring(open.focus)] then
                pushUi({
                    action = 'focus',
                    id = open.focus,
                })
            end
        end
        local total, shown = 0, 0
        for identityId in pairs(Session.Identities()) do
            total = total + 1
            if not Session.IsHidden(identityId) then
                shown = shown + 1
            end
        end
        if shown == 0 and total > 0 then
            notify(('Replay loaded: %d players, routes hidden. Show one from the list.'):format(total), 5)
        else
            notify(('Replay loaded: %d players, %d drawn'):format(total, shown), 4)
        end
        if caveat then
            pushUi({
                action = 'error',
                message = caveat,
            })
            notify(caveat, 8)
        end
    end)
end
RegisterNetEvent(NET.PLAYERS_RES, function(payload)
    if overtaken(NET.PLAYERS_REQ, payload) then return end
    pushUi({
        action = 'players',
        players = payload.players,
        total = payload.total,
        characters = payload.characters,
        online = payload.online,
        page = payload.page,
        pageSize = payload.pageSize,
        since = payload.since,
        none = payload.none,
        unrecorded = payload.unrecorded,
        everybody = payload.everybody,
        unread = payload.unread,
        sort = payload.sort,
        filter = payload.filter,
        retentionHours = payload.retentionHours,
        search = payload.search,
    })
end)
RegisterNetEvent(NET.LOOKS_RES, function(looks, at)
    pushUi({
        action = 'looks',
        looks = looks,
        at = at,
    })
end)
local previewMods = {
    token = 0,
    blob = nil,
    answered = false,
}
local PREVIEW_MODS_WAIT_MS = 2500
RegisterNetEvent(NET.VEHMODS_RES, function(payload)
    if type(payload) ~= 'table' then return end
    if tonumber(payload.token) ~= previewMods.token then return end
    previewMods.blob = type(payload.mods) == 'string' and payload.mods or nil
    previewMods.answered = true
end)
local function awaitPreviewMods(id, ts)
    previewMods.token = previewMods.token + 1
    previewMods.blob = nil
    previewMods.answered = false
    local token = previewMods.token
    TriggerServerEvent(NET.VEHMODS_REQ, {
        id = id,
        ts = ts,
        token = token,
    })
    local deadline = GetGameTimer() + PREVIEW_MODS_WAIT_MS
    while not previewMods.answered do
        if previewMods.token ~= token then
            return nil
        end
        if GetGameTimer() > deadline then
            return nil
        end
        Wait(0)
    end
    local raw = previewMods.blob
    if type(raw) ~= 'string' then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    return (ok and type(decoded) == 'table') and decoded or nil
end
local function nameVehicles(events)
    for i = 1, #(events or {}) do
        local e = events[i]
        if e.channel then
            goto continue
        end
        if e.detail then
            local hash = tonumber(tostring(e.detail):match('^(%d+)|'))
            e.vehicleName = vehicleNameOf(hash) or e.vehicleName
        end
        ::continue::
    end
end
RegisterNetEvent(NET.PROFILE_RES, function(profile)
    if profile and overtaken(NET.PROFILE_REQ, profile) then return end
    nameVehicles(profile and profile.history and profile.history.rows)
    pushUi({
        action = 'profile',
        profile = profile,
    })
end)
RegisterNetEvent(NET.HISTORY_RES, function(page)
    if type(page) ~= 'table' or overtaken(NET.HISTORY_REQ, page) then return end
    nameVehicles(page.rows)
    pushUi({
        action = 'history',
        history = page,
    })
end)
RegisterNetEvent(NET.POSITION_RES, function(result)
    if type(result) ~= 'table' then return end
    result.vehicleName = vehicleNameOf(tonumber(result.vehModel))
    pushUi({
        action = 'positionAt',
        result = result,
    })
end)
RegisterNetEvent(NET.SCENE_RES, function(report)
    if type(report) ~= 'table' or overtaken(NET.SCENE_REQ, report) then return end
    nameVehicles(report.events)
    pushUi({
        action = 'scene',
        report = report,
    })
end)
RegisterNetEvent(NET.CONFIG_SYNC, function(changes)
    if type(changes) ~= 'table' then return end
    local lines = false
    for path, value in pairs(changes) do
        lines = lines or type(path) == 'string' and path:find('^Channels%.%l+%.') ~= nil
        if dejavu.IsViewerSetting(path) then
            if dejavu.CoerceViewerSetting(path, value) ~= nil then
                viewerDefaults[path] = value
                applyConfigPath(path, value)
            end
        else
            applyConfigPath(path, value)
        end
    end
    applyPrefs()
    if lines then
        Ghosts.RefreshLines()
    end
    if uiOpen then
        pushUi({
            action = 'config',
            config = uiConfigPayload(),
        })
    end
end)
RegisterNetEvent(NET.SETTINGS_RES, function(settings)
    if type(settings) == 'table' and type(settings.editable) == 'table' then
        local prefs = savedPrefs()
        for i = 1, #settings.editable do
            local item = settings.editable[i]
            if type(item) == 'table' and dejavu.IsViewerSetting(item.path) then
                local mine = readConfigPath(item.path)
                item.default = item.value
                if mine ~= nil then
                    item.value = mine
                end
                item.mine = prefs[item.path] ~= nil
            end
        end
    end
    pushUi({
        action = 'settings',
        settings = settings,
    })
    local style = UI.Theme()
    pushUi({
        action = 'theme',
        theme = style.theme,
        font = style.font,
    })
end)
RegisterNetEvent(NET.WINDOW_FAIL, function(message, wasExtend)
    if wasExtend == true then
        Session.NoteExtendRefused(message)
        pushExtendState()
        return
    end
    pushUi({
        action = 'error',
        message = message,
    })
    notify(message, 8)
end)
local function handleCommand(name, data)
    data = data or {}
    if name == 'request' then
        local ped = PlayerPedId()
        local coords = GetEntityCoords(ped)
        local centre = {
            x = coords.x + 0.0,
            y = coords.y + 0.0,
            z = coords.z + 0.0,
        }
        local wx, wy = tonumber(data.x), tonumber(data.y)
        if wx and wy then
            centre = {
                x = wx,
                y = wy,
                z = tonumber(data.z) or 0.0,
            }
        elseif data.useCoords then
            print('[dejavu] window request asked for a named place and gave none, ' .. 'using the viewer position')
        end
        local windowSeconds = tonumber(data.windowSeconds) or cfg.defaultWindowSeconds
        local endTs = tonumber(data.endTs)
        if not endTs or endTs <= 0 then
            endTs = GetCloudTimeAsInt() * 1000
        end
        lastRequest = {
            centre = centre,
            radius = tonumber(data.radius) or cfg.defaultRadius,
            endTs = endTs,
            startTs = endTs - windowSeconds * 1000,
            windowSeconds = windowSeconds,
        }
        lastRequest.detail = (data.mode == 'world') and dejavu.DETAIL.FULL or dejavu.DETAIL.LIGHT
        asks.made = asks.made + 1
        lastRequest.ask = asks.made
        TriggerServerEvent(NET.REQUEST, lastRequest)
        local atTs, focus = tonumber(data.atTs), tonumber(data.focus)
        pendingOpen = nil
        if (atTs and atTs == atTs) or (focus and focus > 0) then
            pendingOpen = {
                ask = asks.made,
                atTs = (atTs and atTs == atTs) and atTs or nil,
                focus = (focus and focus > 0) and math.floor(focus) or nil,
            }
        end
        local savedOk, saveErr = pcall(function()
            SetResourceKvp(
                'dejavu:lastWindow',
                json.encode({
                    radius = lastRequest.radius,
                    windowSeconds = lastRequest.windowSeconds,
                })
            )
        end)
        if not savedOk then
            print(('[dejavu] could not remember the window shape: %s'):format(tostring(saveErr)))
        end
    elseif name == 'transport' then
        local action = data.action
        if action == 'playPause' then
            Session.TogglePause()
        elseif action == 'rate' then
            local rate = tonumber(data.value)
            if rate and offeredRate(rate) then
                Session.SetRate(rate)
            end
        elseif action == 'seekFraction' then
            Session.SeekFraction(tonumber(data.value) or 0.0)
        elseif action == 'seekAbsolute' then
            Session.Seek(tonumber(data.value) or Session.StartTs())
        elseif action == 'step' then
            Session.Step(tonumber(data.value) or 1000)
        elseif action == 'range' then
            Session.SetRange(tonumber(data.from), tonumber(data.to), data.loop == true)
        elseif action == 'shuttle' then
            Session.Shuttle(data.value, data.transient == true)
        elseif action == 'skip' then
            Session.SetSkip(data)
        end
    elseif name == 'camera' then
        if data.followLook ~= nil then
            Camera.SetFollowLook(data.followLook == true)
            return
        end
        if not uiOpen then return end
        if data.mode == 'anchored' or data.mode == nil then
            Camera.SetMode(nil, nil)
            Ghosts.SetFollowed(nil)
        else
            Ghosts.SetFollowed(tonumber(data.target))
            if Camera.SetMode(data.mode, tonumber(data.target)) == false then
                armPendingCamera({
                    mode = data.mode,
                    target = tonumber(data.target),
                    until_ = GetGameTimer() + 4000,
                })
                return
            end
            pendingCamera = nil
            if data.mode == 'free' then
                setCursor(false)
            end
        end
    elseif name == 'filter' then
        if data.showAll then
            Session.ShowAll()
        elseif data.hideAll then
            Session.HideAll()
        elseif type(data.show) == 'table' then
            for i = 1, #data.show do
                local id = tonumber(data.show[i])
                if id then
                    Session.SetHidden(id, false)
                end
            end
        elseif data.autoRadius ~= nil then
            Session.SetAutoRadius(tonumber(data.autoRadius))
            setPref('Playback.autoShow.proximityM', dejavu.Config.Playback.autoShow.proximityM)
        elseif data.id then
            Session.SetHidden(tonumber(data.id), data.hidden == true)
        end
    elseif name == 'channelFilter' then
        Ghosts.SetChannelFilter(data.on == true, data.hidden, data.only)
    elseif name == 'trail' then
        local action = data.action
        if action == 'target' then
            Trail.SetTarget(tonumber(data.target))
            Session.SetFollow(tonumber(data.target))
            pushExtendState()
        elseif action == 'window' then
            Trail.SetWindow(tonumber(data.value) or cfg.trail.windowSeconds)
            setPref('Playback.trail.windowSeconds', cfg.trail.windowSeconds)
        elseif action == 'labels' then
            Trail.SetLabelSpacing(tonumber(data.value) or cfg.trail.labelEvery)
            setPref('Playback.trail.showLabels', cfg.trail.showLabels)
            setPref('Playback.trail.labelEvery', cfg.trail.labelEvery)
        elseif action == 'allPlayers' then
            Trail.SetAllPlayers(data.value == true)
            setPref('Playback.trail.allPlayers', cfg.trail.allPlayers)
        elseif action == 'shift' then
            Trail.Shift(tonumber(data.value) or 0)
        elseif action == 'reset' then
            Trail.ResetOffset()
        elseif action == 'deathLines' then
            Trail.SetDeathLines(data.value == true)
        elseif action == 'interactions' then
            if Ix3D.Set then
                Ix3D.Set(data)
            end
            Trail.SetDeathLines(data.on ~= false and data.pvp == true)
        elseif action == 'routes' then
            Trail.SetRoutes(data.value == true)
        elseif action == 'speedometer' then
            Ghosts.SetSpeedometer(data.value == true)
        elseif action == 'vitals' then
            Ghosts.SetVitals(data.value == true)
        elseif action == 'keepVehicle' then
            local v = tonumber(data.value)
            if v and v == v then
                v = v < 0 and -1 or math.min(math.floor(v), 3600)
                setPref('Playback.trail.keepVehicleSeconds', v)
            end
        end
    elseif name == 'overlay' then
        panelOverlay = uiOpen and data.open == true
    elseif name == 'typing' then
        typingInUi = data.value == true
        if uiOpen then
            SetNuiFocusKeepInput(cursorShown and renderMode == 'world' and not typingInUi)
        end
    elseif name == 'colour' then
        local hex = tostring(data.colour or ''):match('^#(%x%x%x%x%x%x)$')
        local id = tonumber(data.id)
        if id and hex then
            Session.SetColourRgb(
                id,
                tonumber(hex:sub(1, 2), 16),
                tonumber(hex:sub(3, 4), 16),
                tonumber(hex:sub(5, 6), 16)
            )
        end
    elseif name == 'close' then
        closeUi()
    elseif name == 'exit' then
        asks.done = asks.made
        closeUi()
        stopPlayback()
    elseif name == 'open' then
        openUi()
    elseif name == 'releaseFocus' then
        SetNuiFocus(false, false)
        SetNuiFocusKeepInput(false)
    elseif name == 'mode' then
        if not uiOpen then return end
        if data.mode ~= 'world' then
            pendingCamera = nil
        end
        if data.mode == 'world' then
            local focused = Trail.Target()
            if focused and Camera.Mode() ~= 'free' then
                Ghosts.SetFollowed(focused)
                armPendingCamera({
                    mode = 'follow',
                    target = focused,
                    until_ = GetGameTimer() + 6000,
                })
            end
        end
        if cfg.isolateBucket then
            local wantIsolated = (data.mode == 'world') and liveWorldHidden
            sendIsolate(wantIsolated)
            if not wantIsolated then
                restoreSuppressedPeds()
            end
        end
        setRenderMode(data.mode)
    elseif name == 'players' then
        TriggerServerEvent(NET.PLAYERS_REQ, {
            search = data.search,
            page = tonumber(data.page),
            pageSize = tonumber(data.pageSize),
            fromTs = tonumber(data.fromTs),
            toTs = tonumber(data.toTs),
            sort = data.sort,
            filter = data.filter,
            ask = nextAsk(NET.PLAYERS_REQ),
        })
    elseif name == 'profile' then
        nextAsk(NET.HISTORY_REQ)
        TriggerServerEvent(NET.PROFILE_REQ, tonumber(data.id) or 0, {
            who = data.who,
            filter = data.filter,
            search = data.search,
            cursor = data.cursor,
            page = tonumber(data.page),
            ask = nextAsk(NET.PROFILE_REQ),
        })
    elseif name == 'history' then
        TriggerServerEvent(NET.HISTORY_REQ, {
            id = tonumber(data.id),
            filter = data.filter,
            group = data.group,
            channel = data.channel,
            search = data.search,
            cursor = data.cursor,
            page = tonumber(data.page),
            size = tonumber(data.size),
            offset = tonumber(data.offset),
            ask = nextAsk(NET.HISTORY_REQ),
        })
    elseif name == 'position' then
        TriggerServerEvent(NET.POSITION_REQ, {
            id = tonumber(data.id),
            ts = tonumber(data.ts),
        })
    elseif name == 'scene' then
        TriggerServerEvent(NET.SCENE_REQ, {
            atX = tonumber(data.atX),
            atY = tonumber(data.atY),
            atRadius = tonumber(data.atRadius),
            startTs = tonumber(data.startTs),
            endTs = tonumber(data.endTs),
            ask = nextAsk(NET.SCENE_REQ),
        })
    elseif name == 'calibrate' then
        if data.clear then
            clearCalibrationPoints()
        elseif data.point then
            recordCalibrationPoint(tonumber(data.point))
        elseif data.start then
            UI.Notify(
                'Run /dejavu_mapcal where you are standing, at three or four '
                    .. 'spots spread widely apart, then click those same spots on the map '
                        .. 'in the same order. Two work; more let the fit report how far each ' .. 'one missed.'
            )
        end
    elseif name == 'log' then
        print(('[dejavu] %s'):format(tostring(data.message)))
    elseif name == 'pref' then
        if type(data.path) == 'string' then
            local ok, err
            if data.reset == true then
                ok = clearPref(data.path)
                err = not ok and 'it has no default to go back to' or nil
            else
                ok, err = applyPref(data.path, data.value)
            end
            if not ok and err then
                pushUi({
                    action = 'prefError',
                    message = ('%s was not saved: %s'):format(data.path, err),
                })
            end
            if uiOpen then
                pushUi({
                    action = 'config',
                    config = uiConfigPayload(),
                })
                local style = UI.Theme()
                pushUi({
                    action = 'theme',
                    theme = style.theme,
                    font = style.font,
                })
            end
        end
    elseif name == 'preview' then
        if data.look then
            local look = {
                model = tonumber(data.look.model),
                components = tostring(data.look.components or ''),
                props = tostring(data.look.props or ''),
                weapon = tonumber(data.look.weapon),
            }
            local turn = Ghosts.NextPreview()
            CreateThread(function()
                local ok, built = pcall(Ghosts.ShowPreview, look, turn)
                if not ok then
                    print(('[dejavu] preview build threw: %s'):format(tostring(built)))
                    pushUi({
                        action = 'previewState',
                        ok = false,
                    })
                    return
                end
                if built == nil then return end
                if not built then
                    pushUi({
                        action = 'previewState',
                        ok = false,
                    })
                    return
                end
                if Ghosts.ShowOutfit() then
                    pushUi({
                        action = 'previewState',
                        ok = true,
                    })
                else
                    Ghosts.ClearPreview()
                    pushUi({
                        action = 'previewState',
                        ok = false,
                    })
                end
            end)
        else
            Ghosts.ClearPreview()
            pushUi({
                action = 'previewState',
                ok = false,
            })
        end
    elseif name == 'outfitTurn' then
        Ghosts.RotateOutfit(tonumber(data.delta) or 0.0)
    elseif name == 'outfitZoom' then
        Ghosts.ZoomOutfit(tonumber(data.delta) or 0.0)
    elseif name == 'isolate' then
        local on = data.on == true
        sendIsolate(on)
        liveWorldHidden = on
        if not on then
            restoreSuppressedPeds()
        end
    elseif name == 'vehiclePreview' then
        local modsId, modsTs = tonumber(data.id), tonumber(data.ts)
        local turn = Ghosts.NextPreview()
        CreateThread(function()
            local mods
            if modsId and modsId > 0 and modsTs and modsTs > 0 then
                mods = awaitPreviewMods(math.floor(modsId), math.floor(modsTs))
            end
            local ok, built = pcall(Ghosts.ShowVehicle, tonumber(data.model), tonumber(data.colour) or 0, mods, turn)
            if ok and built == nil then return end
            if not ok then
                print(('[dejavu] vehicle preview threw: %s'):format(tostring(built)))
            end
            pushUi({
                action = 'previewState',
                ok = ok and built or false,
            })
        end)
    elseif name == 'compare' then
        local a, b = tonumber(data.a), tonumber(data.b)
        local p = (a and b and a ~= b) and Session.Proximity(a, b) or nil
        if not p then
            pushUi({
                action = 'compareResult',
                ok = false,
                message = 'No moment in this window has both of them recorded ' .. 'within two seconds of each other.',
            })
        else
            local ia = Session.IdentityInfo(a)
            local ib = Session.IdentityInfo(b)
            pushUi({
                action = 'compareResult',
                ok = true,
                aName = ia and ia.name or tostring(a),
                bName = ib and ib.name or tostring(b),
                closest = p.closest,
                furthest = p.furthest,
                average = p.average,
                togetherPct = p.together / p.samples * 100,
                samples = p.samples,
            })
            if p.closestTs then
                Session.Seek(p.closestTs)
            end
        end
    elseif name == 'looks' then
        TriggerServerEvent(NET.LOOKS_REQ, {
            identities = data.identities,
            at = data.at,
        })
    elseif name == 'incidents' then
        TriggerServerEvent(NET.INCIDENTS_REQ, {
            startTs = tonumber(data.startTs),
            endTs = tonumber(data.endTs),
            least = tonumber(data.least),
            radius = tonumber(data.radius),
            windowSeconds = tonumber(data.windowSeconds),
            atX = tonumber(data.atX),
            atY = tonumber(data.atY),
            atRadius = tonumber(data.atRadius),
            page = tonumber(data.page),
            who = type(data.who) == 'string' and data.who or nil,
            ask = nextAsk(NET.INCIDENTS_REQ),
        })
    elseif name == 'plate' then
        TriggerServerEvent(NET.PLATE_REQ, {
            wanted = tostring(data.wanted or ''),
            page = tonumber(data.page),
            untilTs = tonumber(data.untilTs),
            ask = nextAsk(NET.PLATE_REQ),
        })
    elseif name == 'audit' then
        TriggerServerEvent(NET.AUDIT_REQ, {
            limit = tonumber(data.limit),
            kinds = data.kinds,
            seq = tonumber(data.seq),
        })
    elseif name == 'lastWindow' then
        local encodeOk, encoded = pcall(json.encode, {
            radius = tonumber(data.radius),
            windowSeconds = tonumber(data.windowSeconds),
        })
        if encodeOk then
            SetResourceKvp('dejavu:lastWindow', encoded)
        end
    elseif name == 'layout' then
        local encodeOk, encoded = pcall(json.encode, data.layout or {})
        if encodeOk then
            SetResourceKvp('dejavu:layout', encoded)
        end
    elseif name == 'settings' then
        if data.action == 'save' then
            TriggerServerEvent(NET.SETTINGS_SET, data.changes or {})
        elseif data.action == 'reset' and type(data.path) == 'string' then
            TriggerServerEvent(NET.SETTINGS_RESET, data.path)
        else
            TriggerServerEvent(NET.SETTINGS_REQ)
        end
    end
end
RegisterNetEvent(NET.UI_COMMAND)
AddEventHandler(NET.UI_COMMAND, function(name, data)
    handleCommand(name, data)
end)
RegisterNUICallback('request', function(data, cb)
    handleCommand('request', data)
    cb({ ok = true })
end)
RegisterNUICallback('transport', function(data, cb)
    handleCommand('transport', data)
    cb({ ok = true })
end)
RegisterNUICallback('camera', function(data, cb)
    handleCommand('camera', data)
    cb({ ok = true })
end)
RegisterNUICallback('filter', function(data, cb)
    handleCommand('filter', data)
    cb({ ok = true })
end)
RegisterNUICallback('channelFilter', function(data, cb)
    handleCommand('channelFilter', data)
    cb({ ok = true })
end)
RegisterNUICallback('typing', function(data, cb)
    handleCommand('typing', data)
    cb({})
end)
RegisterNUICallback('overlay', function(data, cb)
    handleCommand('overlay', data)
    cb({})
end)
RegisterNUICallback('colour', function(data, cb)
    handleCommand('colour', data)
    cb({})
end)
RegisterNUICallback('trail', function(data, cb)
    handleCommand('trail', data)
    cb({ ok = true })
end)
RegisterNUICallback('calibrate', function(data, cb)
    handleCommand('calibrate', data)
    cb({ ok = true })
end)
RegisterNUICallback('outfitTurn', function(data, cb)
    handleCommand('outfitTurn', data)
    cb({ ok = true })
end)
RegisterNUICallback('outfitZoom', function(data, cb)
    handleCommand('outfitZoom', data)
    cb({ ok = true })
end)
RegisterNUICallback('vehiclePreview', function(data, cb)
    handleCommand('vehiclePreview', data)
    cb({ ok = true })
end)
RegisterNUICallback('compare', function(data, cb)
    handleCommand('compare', data)
    cb({ ok = true })
end)
RegisterNUICallback('looks', function(data, cb)
    handleCommand('looks', data)
    cb({})
end)
RegisterNUICallback('incidents', function(data, cb)
    handleCommand('incidents', data)
    cb({ ok = true })
end)
RegisterNUICallback('plate', function(data, cb)
    handleCommand('plate', data)
    cb({ ok = true })
end)
RegisterNUICallback('audit', function(data, cb)
    handleCommand('audit', data)
    cb({ ok = true })
end)
RegisterNUICallback('preview', function(data, cb)
    handleCommand('preview', data)
    cb({ ok = true })
end)
RegisterNUICallback('isolate', function(data, cb)
    handleCommand('isolate', data)
    cb({ ok = true })
end)
RegisterNUICallback('pref', function(data, cb)
    handleCommand('pref', data)
    cb({ ok = true })
end)
RegisterNUICallback('layout', function(data, cb)
    handleCommand('layout', data)
    cb({ ok = true })
end)
RegisterNUICallback('log', function(data, cb)
    handleCommand('log', data)
    cb({ ok = true })
end)
RegisterNUICallback('mode', function(data, cb)
    handleCommand('mode', data)
    cb({ ok = true })
end)
RegisterNUICallback('players', function(data, cb)
    handleCommand('players', data)
    cb({ ok = true })
end)
RegisterNUICallback('position', function(data, cb)
    handleCommand('position', data)
    cb({ ok = true })
end)
RegisterNUICallback('scene', function(data, cb)
    handleCommand('scene', data)
    cb({ ok = true })
end)
RegisterNUICallback('profile', function(data, cb)
    handleCommand('profile', data)
    cb({ ok = true })
end)
RegisterNUICallback('history', function(data, cb)
    handleCommand('history', data)
    cb({ ok = true })
end)
RegisterNUICallback('settings', function(data, cb)
    handleCommand('settings', data)
    cb({ ok = true })
end)
RegisterNUICallback('close', function(_, cb)
    handleCommand('close')
    cb({ ok = true })
end)
RegisterNUICallback('exit', function(_, cb)
    handleCommand('exit')
    cb({ ok = true })
end)
local DEEP_LINK_MAX = 120
local function deepLinkShape(text)
    if type(text) ~= 'string' or #text > DEEP_LINK_MAX then
        return nil
    end
    local link = text:match('^%s*(.-)%s*$')
    local lower = link:lower()
    local body = lower:sub(1, 7) == 'dejavu:' and link:sub(8) or lower:sub(1, 4) == 'dv1:' and link:sub(5) or nil
    if not body or not body:match('^[%d%.,%-]+$') then
        return nil
    end
    return link
end
local pendingOpen = nil
function dejavu.OpenPanelWith(message)
    if uiOpen then
        pushUi(message)
        return
    end
    pendingOpen = message
    TriggerServerEvent(NET.OPEN_REQUEST)
    CreateThread(function()
        local deadline = GetGameTimer() + 5000
        while not uiOpen and GetGameTimer() < deadline do
            Wait(100)
        end
        if uiOpen and pendingOpen == message then
            pushUi(message)
        end
        if pendingOpen == message then
            pendingOpen = nil
        end
    end)
end
function dejavu.PanelUp()
    return uiOpen, playbackActive
end
local function deepLinkCommand(args)
    if type(args) ~= 'table' or args[1] ~= 'open' then
        return false
    end
    local link = deepLinkShape(table.concat(args, '', 2))
    if not link then
        print('[dejavu] usage: /dejavu open dejavu:<x>,<y>,<radius>,<startTs>,<endTs>[,<playheadTs>]')
        return true
    end
    dejavu.OpenPanelWith({
        action = 'deepLink',
        link = link,
    })
    return true
end
RegisterNUICallback('reportAudit', function(data, cb)
    data = type(data) == 'table' and data or {}
    local ids, weapons = {}, {}
    for i = 1, math.min(type(data.ids) == 'table' and #data.ids or 0, 64) do
        ids[#ids + 1] = tonumber(data.ids[i])
    end
    for i = 1, math.min(type(data.weapons) == 'table' and #data.weapons or 0, 32) do
        weapons[#weapons + 1] = tonumber(data.weapons[i])
    end
    TriggerServerEvent(NET.REPORT_AUDIT, {
        nonce = tonumber(data.nonce),
        x = tonumber(data.x),
        y = tonumber(data.y),
        radius = tonumber(data.radius),
        startTs = tonumber(data.startTs),
        endTs = tonumber(data.endTs),
        events = tonumber(data.events),
        ids = ids,
        weapons = weapons,
    })
    cb({ ok = true })
end)
RegisterNetEvent(NET.REPORT_ACK, function(ack)
    if type(ack) ~= 'table' then return end
    pushUi({
        action = 'reportAck',
        ack = ack,
    })
end)
RegisterCommand(
    'dejavu',
    function(_, args)
        if deepLinkCommand(args) then return end
        if uiOpen and renderMode == 'world' and playbackActive then
            if UI.UsingBuiltIn() then
                pushUi({ action = 'endReplay' })
            else
                handleCommand('exit')
            end
            return
        end
        if uiOpen then
            closeUi()
            return
        end
        TriggerServerEvent(NET.OPEN_REQUEST)
    end,
    false
)
RegisterKeyMapping('dejavu', 'dejavu: open replay controls', 'keyboard', 'PAGEDOWN')
RegisterCommand(
    'dejavu_playpause',
    function()
        if playbackActive then
            Session.TogglePause()
        end
    end,
    false
)
RegisterKeyMapping('dejavu_playpause', 'dejavu: play/pause', 'keyboard', '')
RegisterCommand(
    'dejavu_cursor',
    function()
        if uiOpen and renderMode == 'world' then
            toggleCursor()
        end
    end,
    false
)
RegisterKeyMapping('dejavu_cursor', 'dejavu: cursor or camera', 'keyboard', 'J')
local calPoints = {}
recordCalibrationPoint = function(slot)
    local coords = GetEntityCoords(PlayerPedId())
    local point = {
        x = coords.x + 0.0,
        y = coords.y + 0.0,
    }
    if slot and calPoints[slot] then
        calPoints[slot] = point
    else
        calPoints[#calPoints + 1] = point
    end
    if #calPoints > 6 then
        table.remove(calPoints, 1)
    end
    pushUi({
        action = 'calibrationPoints',
        points = calPoints,
    })
    if #calPoints < 2 then
        UI.Notify(
            ('Point 1 recorded at %.0f, %.0f. Take at least one more, further away. '
                .. 'Three or four spread widely give a better fit than two, and the result '
                    .. 'reports how far each one missed.'):format(point.x, point.y)
        )
        return
    end
    local minX, maxX, minY, maxY = math.huge, -math.huge, math.huge, -math.huge
    for i = 1, #calPoints do
        local q = calPoints[i]
        minX = math.min(minX, q.x)
        maxX = math.max(maxX, q.x)
        minY = math.min(minY, q.y)
        maxY = math.max(maxY, q.y)
    end
    if (maxX - minX) < 500 or (maxY - minY) < 500 then
        UI.Notify(
            ('%d points recorded, but they span only %.0f by %.0f meters. '
                .. 'Take one much further away before calibrating.'):format(#calPoints, maxX - minX, maxY - minY),
            'error'
        )
        return
    end
    UI.Notify(
        ('%d points recorded, spanning %.0f by %.0f meters. Take more if you like, '
            .. 'up to six. When ready, open the map, press Calibrate, and click each one in '
                .. 'the order you took them.'):format(#calPoints, maxX - minX, maxY - minY)
    )
    print('[dejavu] map calibration points:')
    for i = 1, #calPoints do
        print(('[dejavu]   %d: %.1f, %.1f'):format(i, calPoints[i].x, calPoints[i].y))
    end
end
clearCalibrationPoints = function()
    calPoints = {}
    pushUi({
        action = 'calibrationPoints',
        points = {},
    })
    UI.Notify('Calibration points cleared.')
end
local retryRunning = false
local function runCameraRetry()
    while pendingCamera do
        Wait(500)
        local p = pendingCamera
        if p and (not uiOpen or renderMode ~= 'world') then
            pendingCamera = nil
            p = nil
        end
        if p then
            if GetGameTimer() > p.until_ then
                pendingCamera = nil
                pushUi({
                    action = 'cameraMode',
                    mode = 'anchored',
                })
                UI.Notify(
                    'That player has no recording at this moment, so there is nothing '
                        .. 'to follow. Move the playhead to a time they were present.'
                )
            elseif Trail.Target() ~= p.target then
                pendingCamera = nil
            elseif Session.Sample(p.target) then
                pendingCamera = nil
                Ghosts.SetFollowed(p.target)
                if Camera.SetMode(p.mode, p.target) ~= false then
                    pushUi({
                        action = 'cameraMode',
                        mode = p.mode,
                    })
                end
            end
        end
    end
    retryRunning = false
end
armPendingCamera = function(p)
    pendingCamera = p
    if retryRunning then return end
    retryRunning = true
    CreateThread(runCameraRetry)
end
RegisterCommand(
    'dejavu_mapcal',
    function()
        recordCalibrationPoint(nil)
    end,
    false
)
captureViewerDefaults()
applyPrefs()
AddEventHandler('onResourceStop', function(resourceName)
    if resourceName ~= GetCurrentResourceName() then return end
    stopping = true
    releaseHoldCam()
    if uiOpen or playbackActive or Camera.Mode() ~= nil then
        closeUi()
        stopPlayback()
    end
    restoreBody(PlayerPedId())
    SetNuiFocus(false, false)
    SetNuiFocusKeepInput(false)
end)
RegisterCommand(
    'dejavu_compare',
    function(_, rawArgs)
        if not Session.IsReady() then
            UI.Notify('Load a replay window first.')
            return
        end
        local a = Session.ResolveIdentity(rawArgs[1])
        local b = Session.ResolveIdentity(rawArgs[2])
        if not a or not b then
            print('[dejavu] usage: /dejavu_compare <id or character id> <id or character id>')
            return
        end
        if a == b then
            print('[dejavu] those are the same player')
            return
        end
        local p = Session.Proximity(a, b)
        if not p then
            print('[dejavu] no moment in this window has both of them recorded ' .. 'within two seconds of each other')
            return
        end
        local nameA = Session.IdentityInfo(a)
        local nameB = Session.IdentityInfo(b)
        print(
            ('[dejavu] %s and %s, across %d compared sample(s)'):format(
                nameA and nameA.name or a,
                nameB and nameB.name or b,
                p.samples
            )
        )
        print(('[dejavu]   closest  %.1f m'):format(p.closest))
        print(('[dejavu]   furthest %.1f m'):format(p.furthest))
        print(('[dejavu]   average  %.1f m'):format(p.average))
        print(
            ('[dejavu]   within 25 m for %d of %d samples (%.0f%%)'):format(
                p.together,
                p.samples,
                p.together / p.samples * 100
            )
        )
        if p.closestTs then
            UI.Notify(('Closest %.0f m. Seeking there.'):format(p.closest))
            Session.Seek(p.closestTs)
        end
    end,
    false
)
do
    local function forward(event)
        return function(data, cb)
            if type(data) == 'table' then
                TriggerServerEvent(event, data)
            end
            cb({ ok = true })
        end
    end
    RegisterNUICallback('sharedBookmark', forward(NET.BOOKMARK_REQ))
    RegisterNUICallback('evidenceLock', forward(NET.LOCK_REQ))
    RegisterNUICallback('activityCalendar', forward(NET.CALENDAR_REQ))
    local PASSED = {
        sharedBookmarks = true,
        sharedBookmark = true,
        evidenceLocks = true,
        evidenceLock = true,
        activityCalendar = true,
    }
    local function pass(payload)
        if type(payload) == 'table' and PASSED[payload.action] then
            pushUi(payload)
        end
    end
    RegisterNetEvent(NET.BOOKMARK_RES, pass)
    RegisterNetEvent(NET.LOCK_RES, pass)
    RegisterNetEvent(NET.CALENDAR_RES, pass)
    RegisterNetEvent(NET.TL_NOTICE, function(text)
        if type(text) == 'string' and text ~= '' then
            pushUi({
                action = 'serverNotice',
                text = text,
            })
        end
    end)
end
do
    local F_TS, F_ID, F_CH, F_OTHER = 1, 2, 3, 10
    local IX_RGB = {
        { 157, 140, 255 },
        { 255, 165, 58 },
        { 88, 176, 255 },
        { 79, 224, 176 },
        { 61, 190, 122 },
        { 255, 210, 127 },
        { 127, 212, 255 },
        { 154, 124, 240 },
        { 255, 154, 60 },
        { 233, 162, 59 },
    }
    local ix = {
        on = true,
        hide = {},
        facts = nil,
        n = -1,
        list = {},
    }
    local mfloor = math.floor
    function Ix3D.Set(data)
        ix.on = data.on ~= false
        ix.hide = {}
        if type(data.hide) == 'table' then
            for i = 1, math.min(#data.hide, 256) do
                local id = tonumber(data.hide[i])
                if id then
                    ix.hide[id] = true
                end
            end
        end
    end
    local function index()
        local facts = Session.Facts() or {}
        if facts == ix.facts and #facts == ix.n then
            return ix.list
        end
        local list = {}
        for i = 1, #facts do
            local r = facts[i]
            local other = tonumber(r[F_OTHER])
            local subject = tonumber(r[F_ID])
            if other and other > 0 and subject and subject ~= other then
                list[#list + 1] = r
            end
        end
        table.sort(list, function(a, b)
            return (a[F_TS] or 0) < (b[F_TS] or 0)
        end)
        ix.facts, ix.n, ix.list = facts, #facts, list
        return list
    end
    function Ix3D.Draw()
        if not ix.on then return end
        local list = index()
        local n = #list
        if n == 0 then return end
        local playhead = Session.Playhead()
        local dl = cfg.deathLines or {}
        local hold = (dl.seconds or 5.0) * 1000
        local lift = dl.lift or 1.0
        local from = playhead - hold
        local lo, hi = 1, n + 1
        while lo < hi do
            local mid = (lo + hi) // 2
            if (list[mid][F_TS] or 0) < from then
                lo = mid + 1
            else
                hi = mid
            end
        end
        for i = lo, n do
            local r = list[i]
            local ts = r[F_TS] or 0
            if ts > playhead then
                break
            end
            local ch = tonumber(r[F_CH]) or 0
            local a, b = tonumber(r[F_ID]), tonumber(r[F_OTHER])
            if not ix.hide[ch] and not Session.IsHidden(a) and not Session.IsHidden(b) then
                local pa = Session.SampleAt(a, ts)
                if pa then
                    local ax, ay, az = pa.x, pa.y, pa.z
                    local pb = Session.SampleAt(b, ts)
                    if pb then
                        local alpha = mfloor(230 * (1.0 - ((playhead - ts) / hold)))
                        if alpha > 12 then
                            local c = IX_RGB[(ch % #IX_RGB) + 1]
                            DrawLine(ax, ay, az + lift, pb.x, pb.y, pb.z + lift, c[1], c[2], c[3], alpha)
                        end
                    end
                end
            end
        end
    end
end
do
    local function send(event, ...)
        TriggerServerEvent(NET[event], ...)
    end
    RegisterNUICallback('watchList', function(_, cb)
        send('WATCH_LIST')
        cb({ ok = true })
    end)
    RegisterNUICallback('watchSave', function(data, cb)
        if type(data) == 'table' then
            local rules = {}
            if type(data.rules) == 'table' then
                for i = 1, math.min(#data.rules, 50) do
                    if type(data.rules[i]) == 'table' then
                        rules[#rules + 1] = data.rules[i]
                    end
                end
            end
            send('WATCH_SAVE', {
                id = tonumber(data.id),
                identityId = tonumber(data.identityId),
                reason = type(data.reason) == 'string' and data.reason:sub(1, 255) or '',
                rules = rules,
                notifyDiscord = data.notifyDiscord == true,
                notifyPanel = data.notifyPanel == true,
                expiresHours = tonumber(data.expiresHours),
            })
        end
        cb({ ok = true })
    end)
    RegisterNUICallback('watchDelete', function(data, cb)
        local id = type(data) == 'table' and tonumber(data.id) or nil
        if id then
            send('WATCH_DELETE', id)
        end
        cb({ ok = true })
    end)
    RegisterNUICallback('watchHits', function(data, cb)
        data = type(data) == 'table' and data or {}
        send('WATCH_HITS', {
            watchId = type(data.watchId) == 'table' and data.watchId or tonumber(data.watchId),
            limit = tonumber(data.limit),
            before = type(data.before) == 'table' and data.before or nil,
            seq = tonumber(data.seq),
        })
        cb({ ok = true })
    end)
    RegisterNUICallback('watchHere', function(_, cb)
        local c = GetEntityCoords(PlayerPedId())
        cb({
            x = c.x,
            y = c.y,
            z = c.z,
        })
    end)
    local function listOf(payload, key)
        if type(payload) ~= 'table' then
            return {}
        end
        if type(payload[key]) == 'table' then
            return payload[key]
        end
        if type(payload.list) == 'table' then
            return payload.list
        end
        return payload[1] ~= nil and payload or {}
    end
    RegisterNetEvent(NET.WATCH_LIST_RES, function(payload)
        pushUi({
            action = 'watchList',
            list = listOf(payload, 'watches'),
            enabled = not (type(payload) == 'table' and payload.enabled == false),
            maxRules = type(payload) == 'table' and tonumber(payload.maxRules) or nil,
        })
    end)
    RegisterNetEvent(NET.WATCH_SAVED, function(result)
        result = type(result) == 'table' and result or {}
        pushUi({
            action = 'watchSaved',
            ok = result.ok == true,
            id = tonumber(result.id),
            err = type(result.err) == 'string' and result.err or nil,
            deleted = result.deleted == true or result.op == 'delete',
        })
    end)
    RegisterNetEvent(NET.WATCH_HITS_RES, function(payload, watchId)
        pushUi({
            action = 'watchHits',
            list = listOf(payload, 'hits'),
            watchId = type(payload) == 'table' and tonumber(payload.watchId) or tonumber(watchId),
            err = type(payload) == 'table' and type(payload.err) == 'string' and payload.err or nil,
            after = type(payload) == 'table' and type(payload.after) == 'table' and payload.after or nil,
            older = type(payload) == 'table' and payload.older == true,
            seq = type(payload) == 'table' and tonumber(payload.seq) or nil,
        })
    end)
    RegisterNetEvent(NET.WATCH_ALERT, function(hit)
        if type(hit) ~= 'table' then return end
        local name = type(hit.name) == 'string' and hit.name ~= '' and hit.name
            or ('identity %s'):format(tostring(hit.identityId))
        local summary = type(hit.summary) == 'string' and hit.summary or tostring(hit.kind or 'hit')
        UI.Notify(('Watch: %s — %s'):format(name, summary), 'inform')
        if uiOpen then
            pushUi({
                action = 'watchAlert',
                hit = hit,
            })
        end
    end)
end
for _, f in ipairs(dejavu.FEATURES) do
    RegisterNUICallback(f.callback, function(data, cb)
        if type(data) == 'table' and type(data.op) == 'string' then
            TriggerServerEvent(f.req, data)
        end
        cb({ ok = true })
    end)
    RegisterNetEvent(f.res, function(payload)
        if type(payload) ~= 'table' then return end
        payload.action = f.action
        pushUi(payload)
    end)
end
RegisterNetEvent(NET.ACCESS, function(payload)
    if type(payload) ~= 'table' then return end
    local can = type(payload.can) == 'table' and payload.can or {}
    pushUi({
        action = 'access',
        owner = payload.owner == true,
        role = payload.role,
        can = can,
        off = payload.off,
        kinds = payload.kinds,
    })
    if next(can) == nil then
        handleCommand('exit')
        notify('You no longer have permission to use dejavu.', 8)
    end
end)`]]},Et="https://dejavu/",xe="dejavu:kept:",pa=new TextDecoder,ma={map:"tiles/{z}/{x}/{y}.jpg",overview:"overview.jpg",streets:"./streets.txt"},ga={get:dn=>{try{return localStorage.getItem(xe+dn)??void 0}catch{return}},set:(dn,U)=>{try{U===null?localStorage.removeItem(xe+dn):localStorage.setItem(xe+dn,U)}catch{}}};class _a{constructor({request:U,drop:g,message:R,say:H,files:N,store:Y=ga}){this.request=U,this.drop=g,this.message=R,this.say=H,this.store=Y,this.files={...ma,...N},this.replies=new Map,this.posts=0,this.timer=null,this.inside=0}async load(){const g=await new ca.LuaFactory(fa).createEngine({openStandardLibs:!0,injectObjects:!1,enableProxy:!1});this.lua=g;const R=(N,Y)=>g.global.set(N,Y),H=N=>{for(const[Y,D]of ha[N])this.chunk(Y,D)};R("PageMessage",()=>this.message(JSON.parse(this.text()))),R("PageReply",N=>{const Y=this.text(),D=this.replies.get(N);this.replies.delete(N),D&&D(Y)}),R("PageRequest",(N,Y,D)=>this.request(N,JSON.parse(Y),D===!0)),R("PageDrop",N=>this.drop(JSON.parse(N))),R("PageStreets",()=>this.streets()),R("PageStore",(N,Y)=>this.store.set(N,typeof Y=="string"?Y:null)),R("PageStored",N=>this.store.get(N)),R("PageNow",()=>performance.now()),R("PageSay",N=>this.say(N)),R("PageFiles",H),H("base"),this.call("Files",this.files.map,this.files.overview),this.patchFetch()}text(){const{lua:U}=this.lua.global,g=this.lua.global.address,R=U.module;this.length=this.length||R._malloc(4),U.lua_getglobal(g,"PageText");const H=R._lua_tolstring(g,-1,this.length),N=pa.decode(R.HEAPU8.subarray(H,H+new DataView(R.HEAPU8.buffer).getUint32(this.length,!0)));return U.lua_settop(g,-2),N}chunk(U,g){const{global:R}=this.lua;R.loadString(g,`@${U}`);const H=R.lua.lua_pcallk(R.address,0,0,0,0,null);R.assertOk(H)}call(U,...g){const{global:R}=this.lua,H=R.lua,N=R.address,Y=R.getTop();this.inside+=1;try{H.lua_getglobal(N,"Host"),H.lua_getfield(N,-1,U);for(const D of g)if(typeof D=="number")H.lua_pushinteger(N,BigInt(D));else{const J=typeof D=="string"?new TextEncoder().encode(D):D,Q=H.module._malloc(J.length||1);H.module.HEAPU8.set(J,Q),H.module._lua_pushlstring(N,Q,J.length),H.module._free(Q)}return R.assertOk(H.lua_pcallk(N,g.length,1,0,0,null)),H.lua_tonumberx(N,-1,null)}finally{R.setTop(Y),this.inside-=1,!this.inside&&U!=="Tick"&&this.due(0)}}due(U){clearTimeout(this.timer),this.timer=setTimeout(()=>{let g=100;try{g=this.call("Tick")}catch(R){this.say(`error: ${R.message}`)}g>=0&&this.due(g)},U)}answers(U){this.call("Answers",U)}again(){this.call("Again")}patchFetch(){const U=window.fetch.bind(window);window.fetch=(g,R)=>typeof g!="string"||!g.startsWith(Et)?U(g,R):new Promise(H=>{this.posts+=1;const N=this.posts;this.replies.set(N,J=>H(new Response(J,{status:200,headers:{"Content-Type":"application/json"}})));const Y=g.slice(Et.length);let D=R&&R.body||"{}";if(Y==="request"&&this.named){const J=this.named(JSON.parse(D));if(!J){this.replies.get(N)("{}"),this.replies.delete(N);return}D=JSON.stringify(J)}this.call("Post",N,Y,D)})}async streets(){const U=await fetch(this.files.streets).catch(()=>null);U&&U.ok&&this.call("Event","dejavu:streets",await U.text())}}export{_a as Host};
