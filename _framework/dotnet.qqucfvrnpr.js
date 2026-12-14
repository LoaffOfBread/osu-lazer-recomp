//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

var e=!1;const t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11])),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),n=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),r=Symbol.for("wasm promise_control");function i(e,t){let o=null;const n=new Promise((function(n,r){o={isDone:!1,promise:null,resolve:t=>{o.isDone||(o.isDone=!0,n(t),e&&e())},reject:e=>{o.isDone||(o.isDone=!0,r(e),t&&t())}}}));o.promise=n;const i=n;return i[r]=o,{promise:i,promise_control:o}}function s(e){return e[r]}function a(e){e&&function(e){return void 0!==e[r]}(e)||Be(!1,"Promise is not controllable")}const l="__mono_message__",c=["debug","log","trace","warn","info","error"],d="MONO_WASM: ";let u,f,m,g,p,h;function w(e){g=e}function b(e){if(Pe.diagnosticTracing){const t="function"==typeof e?e():e;console.debug(d+t)}}function y(e,...t){console.info(d+e,...t)}function v(e,...t){console.info(e,...t)}function E(e,...t){console.warn(d+e,...t)}function _(e,...t){if(t&&t.length>0&&t[0]&&"object"==typeof t[0]){if(t[0].silent)return;if(t[0].toString)return void console.error(d+e,t[0].toString())}console.error(d+e,...t)}function x(e,t,o){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}t(o?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){m.error(`proxyConsole failed: ${e}`)}}}function j(e,t,o){f=t,g=e,m={...t};const n=`${o}/console`.replace("https://","wss://").replace("http://","ws://");u=new WebSocket(n),u.addEventListener("error",A),u.addEventListener("close",S),function(){for(const e of c)f[e]=x(`console.${e}`,T,!0)}()}function R(e){let t=30;const o=()=>{u?0==u.bufferedAmount||0==t?(e&&v(e),function(){for(const e of c)f[e]=x(`console.${e}`,m.log,!1)}(),u.removeEventListener("error",A),u.removeEventListener("close",S),u.close(1e3,e),u=void 0):(t--,globalThis.setTimeout(o,100)):e&&m&&m.log(e)};o()}function T(e){u&&u.readyState===WebSocket.OPEN?u.send(e):m.log(e)}function A(e){m.error(`[${g}] proxy console websocket error: ${e}`,e)}function S(e){m.debug(`[${g}] proxy console websocket closed: ${e}`,e)}function D(){Pe.preferredIcuAsset=O(Pe.config);let e="invariant"==Pe.config.globalizationMode;if(!e)if(Pe.preferredIcuAsset)Pe.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Pe.config.globalizationMode||"all"===Pe.config.globalizationMode||"sharded"===Pe.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}Pe.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Pe.preferredIcuAsset=null}const t="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",o=Pe.config.environmentVariables;if(void 0===o[t]&&e&&(o[t]="1"),void 0===o.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(o.TZ=e)}catch(e){y("failed to detect timezone, will fallback to UTC")}}function O(e){var t;if((null===(t=e.resources)||void 0===t?void 0:t.icu)&&"invariant"!=e.globalizationMode){const t=e.applicationCulture||(ke?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale),o=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(o.length>=1)return o[0].name}else t&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const t=e.split("-")[0];return"en"===t||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(t)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(t)):n="icudt.dat";if(n)for(let e=0;e<o.length;e++){const t=o[e];if(t.virtualPath===n)return t.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const C=class{constructor(e){this.url=e}toString(){return this.url}};async function k(e,t){try{const o="function"==typeof globalThis.fetch;if(Se){const n=e.startsWith("file://");if(!n&&o)return globalThis.fetch(e,t||{credentials:"same-origin"});p||(h=Ne.require("url"),p=Ne.require("fs")),n&&(e=h.fileURLToPath(e));const r=await p.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(o)return globalThis.fetch(e,t||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(t){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t},text:()=>{throw t}}}throw new Error("No fetch implementation available")}function I(e){return"string"!=typeof e&&Be(!1,"url must be a string"),!M(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}const U=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,P=/[a-zA-Z]:[\\/]/;function M(e){return Se||Ie?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||P.test(e):U.test(e)}let L,N=0;const $=[],z=[],W=new Map,F={"js-module-threads":!0,"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},B={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},q={...B,manifest:!0},H={...B,dotnetwasm:!0},J={dotnetwasm:!0,symbols:!0},Z={...B,dotnetwasm:!0,symbols:!0},Q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=Pe.preferredIcuAsset)}function K(e,t,o){null!=t||(t=[]),Be(1==t.length,`Expect to have one ${o} asset in resources`);const n=t[0];return n.behavior=o,X(n),e.push(n),n}function X(e){V[e.behavior]&&W.set(e.behavior,e)}function Y(e){Be(V[e],`Unknown single asset behavior ${e}`);const t=W.get(e);if(t&&!t.resolvedUrl)if(t.resolvedUrl=Pe.locateFile(t.name),F[t.behavior]){const e=ge(t);e?("string"!=typeof e&&Be(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),t.resolvedUrl=e):t.resolvedUrl=ce(t.resolvedUrl,t.behavior)}else if("dotnetwasm"!==t.behavior)throw new Error(`Unknown single asset behavior ${e}`);return t}function ee(e){const t=Y(e);return Be(t,`Single asset for ${e} not found`),t}let te=!1;async function oe(){if(!te){te=!0,Pe.diagnosticTracing&&b("mono_download_assets");try{const e=[],t=[],o=(e,t)=>{!Z[e.behavior]&&G(e)&&Pe.expected_instantiated_assets_count++,!H[e.behavior]&&G(e)&&(Pe.expected_downloaded_assets_count++,t.push(se(e)))};for(const t of $)o(t,e);for(const e of z)o(e,t);Pe.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...t]).then((()=>{Pe.allDownloadsFinished.promise_control.resolve()})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e})),await Pe.runtimeModuleLoaded.promise;const n=async e=>{const t=await e;if(t.buffer){if(!Z[t.behavior]){t.buffer&&"object"==typeof t.buffer||Be(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof t.resolvedUrl&&Be(!1,"resolvedUrl must be string");const e=t.resolvedUrl,o=await t.buffer,n=new Uint8Array(o);pe(t),await Ue.beforeOnRuntimeInitialized.promise,Ue.instantiate_asset(t,e,n)}}else J[t.behavior]?("symbols"===t.behavior&&(await Ue.instantiate_symbols_asset(t),pe(t)),J[t.behavior]&&++Pe.actual_downloaded_assets_count):(t.isOptional||Be(!1,"Expected asset to have the downloaded buffer"),!H[t.behavior]&&G(t)&&Pe.expected_downloaded_assets_count--,!Z[t.behavior]&&G(t)&&Pe.expected_instantiated_assets_count--)},r=[],i=[];for(const t of e)r.push(n(t));for(const e of t)i.push(n(e));Promise.all(r).then((()=>{Ce||Ue.coreAssetsInMemory.promise_control.resolve()})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e})),Promise.all(i).then((async()=>{Ce||(await Ue.coreAssetsInMemory.promise,Ue.allAssetsInMemory.promise_control.resolve())})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e}))}catch(e){throw Pe.err("Error in mono_download_assets: "+e),e}}}let ne=!1;function re(){if(ne)return;ne=!0;const e=Pe.config,t=[];if(e.assets)for(const t of e.assets)"object"!=typeof t&&Be(!1,`asset must be object, it was ${typeof t} : ${t}`),"string"!=typeof t.behavior&&Be(!1,"asset behavior must be known string"),"string"!=typeof t.name&&Be(!1,"asset name must be string"),t.resolvedUrl&&"string"!=typeof t.resolvedUrl&&Be(!1,"asset resolvedUrl could be string"),t.hash&&"string"!=typeof t.hash&&Be(!1,"asset resolvedUrl could be string"),t.pendingDownload&&"object"!=typeof t.pendingDownload&&Be(!1,"asset pendingDownload could be object"),t.isCore?$.push(t):z.push(t),X(t);else if(e.resources){const o=e.resources;o.wasmNative||Be(!1,"resources.wasmNative must be defined"),o.jsModuleNative||Be(!1,"resources.jsModuleNative must be defined"),o.jsModuleRuntime||Be(!1,"resources.jsModuleRuntime must be defined"),K(z,o.wasmNative,"dotnetwasm"),K(t,o.jsModuleNative,"js-module-native"),K(t,o.jsModuleRuntime,"js-module-runtime"),o.jsModuleDiagnostics&&K(t,o.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,t,o)=>{const n=e;n.behavior=t,o?(n.isCore=!0,$.push(n)):z.push(n)};if(o.coreAssembly)for(let e=0;e<o.coreAssembly.length;e++)n(o.coreAssembly[e],"assembly",!0);if(o.assembly)for(let e=0;e<o.assembly.length;e++)n(o.assembly[e],"assembly",!o.coreAssembly);if(0!=e.debugLevel&&Pe.isDebuggingSupported()){if(o.corePdb)for(let e=0;e<o.corePdb.length;e++)n(o.corePdb[e],"pdb",!0);if(o.pdb)for(let e=0;e<o.pdb.length;e++)n(o.pdb[e],"pdb",!o.corePdb)}if(e.loadAllSatelliteResources&&o.satelliteResources)for(const e in o.satelliteResources)for(let t=0;t<o.satelliteResources[e].length;t++){const r=o.satelliteResources[e][t];r.culture=e,n(r,"resource",!o.coreAssembly)}if(o.coreVfs)for(let e=0;e<o.coreVfs.length;e++)n(o.coreVfs[e],"vfs",!0);if(o.vfs)for(let e=0;e<o.vfs.length;e++)n(o.vfs[e],"vfs",!o.coreVfs);const r=O(e);if(r&&o.icu)for(let e=0;e<o.icu.length;e++){const t=o.icu[e];t.name===r&&n(t,"icu",!1)}if(o.wasmSymbols)for(let e=0;e<o.wasmSymbols.length;e++)n(o.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let t=0;t<e.appsettings.length;t++){const o=e.appsettings[t],n=he(o);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||z.push({name:o,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...$,...z,...t]}async function ie(e){const t=await se(e);return await t.pendingDownloadInternal.response,t.buffer}async function se(e){try{return await ae(e)}catch(t){if(!Pe.enableDownloadRetry)throw t;if(Ie||Se)throw t;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw t;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw t;if(t&&404==t.status)throw t;e.pendingDownloadInternal=void 0,await Pe.allDownloadsQueued.promise;try{return Pe.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ae(e)}catch(t){return e.pendingDownloadInternal=void 0,await new Promise((e=>globalThis.setTimeout(e,100))),Pe.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ae(e)}}}async function ae(e){for(;L;)await L.promise;try{++N,N==Pe.maxParallelDownloads&&(Pe.diagnosticTracing&&b("Throttling further parallel downloads"),L=i());const t=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const t=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>t,json:()=>JSON.parse(new TextDecoder("utf-8").decode(t)),text:()=>{throw new Error("NotImplementedException")},headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const t=e.loadRemote&&Pe.config.remoteSources?Pe.config.remoteSources:[""];let o;for(let n of t){n=n.trim(),"./"===n&&(n="");const t=le(e,n);e.name===t?Pe.diagnosticTracing&&b(`Attempting to download '${t}'`):Pe.diagnosticTracing&&b(`Attempting to download '${t}' for ${e.name}`);try{e.resolvedUrl=t;const n=fe(e);if(e.pendingDownloadInternal=n,o=await n.response,!o||!o.ok)continue;return o}catch(e){o||(o={ok:!1,url:t,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Pe.config.ignorePdbLoadErrors;if(o||Be(!1,`Response undefined ${e.name}`),!n){const t=new Error(`download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`);throw t.status=o.status,t}y(`optional download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`)}(e);return t?(J[e.behavior]||(e.buffer=await t.arrayBuffer(),++Pe.actual_downloaded_assets_count),e):e}finally{if(--N,L&&N==Pe.maxParallelDownloads-1){Pe.diagnosticTracing&&b("Resuming more parallel downloads");const e=L;L=void 0,e.promise_control.resolve()}}}function le(e,t){let o;return null==t&&Be(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?o=e.resolvedUrl:(o=""===t?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:t+e.name,o=ce(Pe.locateFile(o),e.behavior)),o&&"string"==typeof o||Be(!1,"attemptUrl need to be path or url string"),o}function ce(e,t){return Pe.modulesUniqueQuery&&q[t]&&(e+=Pe.modulesUniqueQuery),e}let de=0;const ue=new Set;function fe(e){try{e.resolvedUrl||Be(!1,"Request's resolvedUrl must be set");const t=function(e){let t=e.resolvedUrl;if(Pe.loadBootResource){const o=ge(e);if(o instanceof Promise)return o;"string"==typeof o&&(t=o)}const o={};return e.cache?o.cache=e.cache:Pe.config.disableNoCacheFetch||(o.cache="no-cache"),e.useCredentials?o.credentials="include":!Pe.config.disableIntegrityCheck&&e.hash&&(o.integrity=e.hash),Pe.fetch_like(t,o)}(e),o={name:e.name,url:e.resolvedUrl,response:t};return ue.add(e.name),o.response.then((()=>{"assembly"==e.behavior&&Pe.loadedAssemblies.push(e.name),de++,Pe.onDownloadResourceProgress&&Pe.onDownloadResourceProgress(de,ue.size)})),o}catch(t){const o={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(o)}}}const me={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs","js-module-threads":"dotnetjs"};function ge(e){var t;if(Pe.loadBootResource){const o=null!==(t=e.hash)&&void 0!==t?t:"",n=e.resolvedUrl,r=me[e.behavior];if(r){const t=Pe.loadBootResource(r,e.name,n,o,e.behavior);return"string"==typeof t?I(t):t}}}function pe(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function he(e){let t=e.lastIndexOf("/");return t>=0&&t++,e.substring(t)}async function we(e){e&&await Promise.all((null!=e?e:[]).map((e=>async function(e){try{const t=e.name;if(!e.moduleExports){const o=ce(Pe.locateFile(t),"js-module-library-initializer");Pe.diagnosticTracing&&b(`Attempting to import '${o}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */o)}Pe.libraryInitializers.push({scriptName:t,exports:e.moduleExports})}catch(t){E(`Failed to import library initializer '${e}': ${t}`)}}(e))))}async function be(e,t){if(!Pe.libraryInitializers)return;const o=[];for(let n=0;n<Pe.libraryInitializers.length;n++){const r=Pe.libraryInitializers[n];r.exports[e]&&o.push(ye(r.scriptName,e,(()=>r.exports[e](...t))))}await Promise.all(o)}async function ye(e,t,o){try{await o()}catch(o){throw E(`Failed to invoke '${t}' on library initializer '${e}': ${o}`),Xe(1,o),o}}function ve(e,t){if(e===t)return e;const o={...t};return void 0!==o.assets&&o.assets!==e.assets&&(o.assets=[...e.assets||[],...o.assets||[]]),void 0!==o.resources&&(o.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},o.resources)),void 0!==o.environmentVariables&&(o.environmentVariables={...e.environmentVariables||{},...o.environmentVariables||{}}),void 0!==o.runtimeOptions&&o.runtimeOptions!==e.runtimeOptions&&(o.runtimeOptions=[...e.runtimeOptions||[],...o.runtimeOptions||[]]),Object.assign(e,o)}function Ee(e,t){if(e===t)return e;const o={...t};return o.config&&(e.config||(e.config={}),o.config=ve(e.config,o.config)),Object.assign(e,o)}function _e(e,t){if(e===t)return e;const o={...t};return void 0!==o.coreAssembly&&(o.coreAssembly=[...e.coreAssembly||[],...o.coreAssembly||[]]),void 0!==o.assembly&&(o.assembly=[...e.assembly||[],...o.assembly||[]]),void 0!==o.lazyAssembly&&(o.lazyAssembly=[...e.lazyAssembly||[],...o.lazyAssembly||[]]),void 0!==o.corePdb&&(o.corePdb=[...e.corePdb||[],...o.corePdb||[]]),void 0!==o.pdb&&(o.pdb=[...e.pdb||[],...o.pdb||[]]),void 0!==o.jsModuleWorker&&(o.jsModuleWorker=[...e.jsModuleWorker||[],...o.jsModuleWorker||[]]),void 0!==o.jsModuleNative&&(o.jsModuleNative=[...e.jsModuleNative||[],...o.jsModuleNative||[]]),void 0!==o.jsModuleDiagnostics&&(o.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...o.jsModuleDiagnostics||[]]),void 0!==o.jsModuleRuntime&&(o.jsModuleRuntime=[...e.jsModuleRuntime||[],...o.jsModuleRuntime||[]]),void 0!==o.wasmSymbols&&(o.wasmSymbols=[...e.wasmSymbols||[],...o.wasmSymbols||[]]),void 0!==o.wasmNative&&(o.wasmNative=[...e.wasmNative||[],...o.wasmNative||[]]),void 0!==o.icu&&(o.icu=[...e.icu||[],...o.icu||[]]),void 0!==o.satelliteResources&&(o.satelliteResources=function(e,t){if(e===t)return e;for(const o in t)e[o]=[...e[o]||[],...t[o]||[]];return e}(e.satelliteResources||{},o.satelliteResources||{})),void 0!==o.modulesAfterConfigLoaded&&(o.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...o.modulesAfterConfigLoaded||[]]),void 0!==o.modulesAfterRuntimeReady&&(o.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...o.modulesAfterRuntimeReady||[]]),void 0!==o.extensions&&(o.extensions={...e.extensions||{},...o.extensions||{}}),void 0!==o.vfs&&(o.vfs=[...e.vfs||[],...o.vfs||[]]),Object.assign(e,o)}function xe(){const e=Pe.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleWorker:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Pe.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const t of e.assets){const o={};switch(t.behavior){case"assembly":o.assembly=[t];break;case"pdb":o.pdb=[t];break;case"resource":o.satelliteResources={},o.satelliteResources[t.culture]=[t];break;case"icu":o.icu=[t];break;case"symbols":o.wasmSymbols=[t];break;case"vfs":o.vfs=[t];break;case"dotnetwasm":o.wasmNative=[t];break;case"js-module-threads":o.jsModuleWorker=[t];break;case"js-module-runtime":o.jsModuleRuntime=[t];break;case"js-module-native":o.jsModuleNative=[t];break;case"js-module-diagnostics":o.jsModuleDiagnostics=[t];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${t.behavior} of asset ${t.name}`)}_e(e.resources,o)}}e.debugLevel,e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Ue.diagnosticTracing=Pe.diagnosticTracing=!!e.diagnosticTracing,Ue.waitForDebugger=e.waitForDebugger,Pe.maxParallelDownloads=e.maxParallelDownloads||Pe.maxParallelDownloads,Pe.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Pe.enableDownloadRetry}let je=!1;async function Re(e){var t;if(je)return void await Pe.afterConfigLoaded.promise;let o;try{if(e.configSrc||Pe.config&&0!==Object.keys(Pe.config).length&&(Pe.config.assets||Pe.config.resources)||(e.configSrc="dotnet.boot.js"),o=e.configSrc,je=!0,o&&(Pe.diagnosticTracing&&b("mono_wasm_load_config"),await async function(e){const t=e.configSrc,o=Pe.locateFile(t);let n=null;void 0!==Pe.loadBootResource&&(n=Pe.loadBootResource("manifest",t,o,"","manifest"));let r,i=null;if(n)if("string"==typeof n)n.includes(".json")?(i=await s(I(n)),r=await Ae(i)):r=(await import(I(n))).config;else{const e=await n;"function"==typeof e.json?(i=e,r=await Ae(i)):r=e.config}else o.includes(".json")?(i=await s(ce(o,"manifest")),r=await Ae(i)):r=(await import(ce(o,"manifest"))).config;function s(e){return Pe.fetch_like(e,{method:"GET",credentials:"include",cache:"no-cache"})}Pe.config.applicationEnvironment&&(r.applicationEnvironment=Pe.config.applicationEnvironment),ve(Pe.config,r)}(e)),xe(),await we(null===(t=Pe.config.resources)||void 0===t?void 0:t.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[Pe.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Pe.config,Le),xe()}catch(e){throw _("onConfigLoaded() failed",e),e}xe(),Pe.afterConfigLoaded.promise_control.resolve(Pe.config)}catch(t){const n=`Failed to load config file ${o} ${t} ${null==t?void 0:t.stack}`;throw Pe.config=e.config=Object.assign(Pe.config,{message:n,error:t,isError:!0}),Xe(1,new Error(n)),t}}function Te(){return!!globalThis.navigator&&(Pe.isChromium||Pe.isFirefox)}async function Ae(e){const t=Pe.config,o=await e.json();t.applicationEnvironment||o.applicationEnvironment||(o.applicationEnvironment=e.headers.get("Blazor-Environment")||e.headers.get("DotNet-Environment")||void 0),o.environmentVariables||(o.environmentVariables={});const n=e.headers.get("DOTNET-MODIFIABLE-ASSEMBLIES");n&&(o.environmentVariables.DOTNET_MODIFIABLE_ASSEMBLIES=n);const r=e.headers.get("ASPNETCORE-BROWSER-TOOLS");return r&&(o.environmentVariables.__ASPNETCORE_BROWSER_TOOLS=r),o}"function"!=typeof importScripts||globalThis.onmessage||(globalThis.dotnetSidecar=!0);const Se="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,De="function"==typeof importScripts,Oe=De&&"undefined"!=typeof dotnetSidecar,Ce=De&&!Oe,ke="object"==typeof window||De&&!Se,Ie=!ke&&!Se;let Ue={},Pe={},Me={},Le={},Ne={},$e=!1;const ze={},We={config:ze},Fe={mono:{},binding:{},internal:Ne,module:We,loaderHelpers:Pe,runtimeHelpers:Ue,diagnosticHelpers:Me,api:Le};function Be(e,t){if(e)return;const o="Assert failed: "+("function"==typeof t?t():t),n=new Error(o);_(o,n),Ue.nativeAbort(n)}function Ve(){return void 0!==Pe.exitCode}function qe(){return Ue.runtimeReady&&!Ve()}function He(){Ve()&&Be(!1,`.NET runtime already exited with ${Pe.exitCode} ${Pe.exitReason}. You can use runtime.runMain() which doesn't exit the runtime.`),Ue.runtimeReady||Be(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Je(){ke&&(globalThis.addEventListener("unhandledrejection",et),globalThis.addEventListener("error",tt))}let Ze,Qe;function Ge(e){Qe&&Qe(e),Xe(e,Pe.exitReason)}function Ke(e){Ze&&Ze(e||Pe.exitReason),Xe(1,e||Pe.exitReason)}function Xe(t,o){var n,r;const i=o&&"object"==typeof o;t=i&&"number"==typeof o.status?o.status:void 0===t?-1:t;const s=i&&"string"==typeof o.message?o.message:""+o;(o=i?o:Ue.ExitStatus?function(e,t){const o=new Ue.ExitStatus(e);return o.message=t,o.toString=()=>t,o}(t,s):new Error("Exit with code "+t+" "+s)).status=t,o.message||(o.message=s);const a=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>a})}catch(e){}const l=!!o.silent;if(o.silent=!0,Ve())Pe.diagnosticTracing&&b("mono_exit called after exit");else{try{We.onAbort==Ke&&(We.onAbort=Ze),We.onExit==Ge&&(We.onExit=Qe),ke&&(globalThis.removeEventListener("unhandledrejection",et),globalThis.removeEventListener("error",tt)),Ue.runtimeReady?(Ue.jiterpreter_dump_stats&&Ue.jiterpreter_dump_stats(!1),0===t&&(null===(n=Pe.config)||void 0===n?void 0:n.interopCleanupOnExit)&&Ue.forceDisposeProxies(!0,!0),e&&0!==t&&(null===(r=Pe.config)||void 0===r||r.dumpThreadsOnNonZeroExit)):(Pe.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){Pe.allDownloadsQueued.promise_control.reject(e),Pe.allDownloadsFinished.promise_control.reject(e),Pe.afterConfigLoaded.promise_control.reject(e),Pe.wasmCompilePromise.promise_control.reject(e),Pe.runtimeModuleLoaded.promise_control.reject(e),Ue.dotnetReady&&(Ue.dotnetReady.promise_control.reject(e),Ue.afterInstantiateWasm.promise_control.reject(e),Ue.beforePreInit.promise_control.reject(e),Ue.afterPreInit.promise_control.reject(e),Ue.afterPreRun.promise_control.reject(e),Ue.beforeOnRuntimeInitialized.promise_control.reject(e),Ue.afterOnRuntimeInitialized.promise_control.reject(e),Ue.afterPostRun.promise_control.reject(e))}(o))}catch(e){E("mono_exit A failed",e)}try{l||(function(e,t){if(0!==e&&t){const e=Ue.ExitStatus&&t instanceof Ue.ExitStatus?b:_;"string"==typeof t?e(t):(void 0===t.stack&&(t.stack=(new Error).stack+""),t.message?e(Ue.stringify_as_error_with_stack?Ue.stringify_as_error_with_stack(t.message+"\n"+t.stack):t.message+"\n"+t.stack):e(JSON.stringify(t)))}!Ce&&Pe.config&&(Pe.config.logExitCode?Pe.config.forwardConsoleLogsToWS?R("WASM EXIT "+e):v("WASM EXIT "+e):Pe.config.forwardConsoleLogsToWS&&R())}(t,o),function(e){if(ke&&!Ce&&Pe.config&&Pe.config.appendElementOnExit&&document){const t=document.createElement("label");t.id="tests_done",0!==e&&(t.style.background="red"),t.innerHTML=""+e,document.body.appendChild(t)}}(t))}catch(e){E("mono_exit B failed",e)}Pe.exitCode=t,Pe.exitReason||(Pe.exitReason=o),!Ce&&Ue.runtimeReady&&We.runtimeKeepalivePop()}if(Pe.config&&Pe.config.asyncFlushOnExit&&0===t)throw(async()=>{try{await async function(){try{const e=await import(/*! webpackIgnore: true */"process"),t=e=>new Promise(((t,o)=>{e.on("error",o),e.end("","utf8",t)})),o=t(e.stderr),n=t(e.stdout);let r;const i=new Promise((e=>{r=setTimeout((()=>e("timeout")),1e3)}));await Promise.race([Promise.all([n,o]),i]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(t,o)}})(),o;Ye(t,o)}function Ye(e,t){if(Ue.runtimeReady&&Ue.nativeExit)try{Ue.nativeExit(e)}catch(e){!Ue.ExitStatus||e instanceof Ue.ExitStatus||E("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!ke)throw Se&&Ne.process?Ne.process.exit(e):Ue.quit&&Ue.quit(e,t),t}function et(e){ot(e,e.reason,"rejection")}function tt(e){ot(e,e.error,"error")}function ot(e,t,o){e.preventDefault();try{t||(t=new Error("Unhandled "+o)),void 0===t.stack&&(t.stack=(new Error).stack),t.stack=t.stack+"",t.silent||(_("Unhandled error:",t),Xe(1,t))}catch(e){}}!function(e){if($e)throw new Error("Loader module already loaded");$e=!0,Ue=e.runtimeHelpers,Pe=e.loaderHelpers,Me=e.diagnosticHelpers,Le=e.api,Ne=e.internal,Object.assign(Le,{INTERNAL:Ne,invokeLibraryInitializers:be}),Object.assign(e.module,{config:ve(ze,{environmentVariables:{}})});const r={mono_wasm_bindings_is_ready:!1,config:e.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"8e0f8ed2312954727f8919d7d1c2f78b483b4ee7",config:e.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:i(),allDownloadsQueued:i(),allDownloadsFinished:i(),wasmCompilePromise:i(),runtimeModuleLoaded:i(),loadingWorkers:i(),is_exited:Ve,is_runtime_running:qe,assert_runtime_running:He,mono_exit:Xe,createPromiseController:i,getPromiseController:s,assertIsControllablePromise:a,mono_download_assets:oe,resolve_single_asset_path:ee,setup_proxy_console:j,set_thread_prefix:w,installUnhandledErrorHandler:Je,retrieve_asset_download:ie,invokeLibraryInitializers:be,isDebuggingSupported:Te,exceptions:t,simd:n,relaxedSimd:o};Object.assign(Ue,r),Object.assign(Pe,l)}(Fe);let nt,rt,it,st=!1,at=!1;async function lt(e){if(!at){if(at=!0,ke&&Pe.config.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&j("main",globalThis.console,globalThis.location.origin),We||Be(!1,"Null moduleConfig"),Pe.config||Be(!1,"Null moduleConfig.config"),"function"==typeof e){const t=e(Fe.api);if(t.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(We,t),Ee(We,t)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Ee(We,e)}await async function(e){if(Se){const e=await import(/*! webpackIgnore: true */"process"),t=14;if(e.versions.node.split(".")[0]<t)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${t}. See also https://aka.ms/dotnet-wasm-features`)}const t=/*! webpackIgnore: true */import.meta.url,o=t.indexOf("?");var n;if(o>0&&(Pe.modulesUniqueQuery=t.substring(o)),Pe.scriptUrl=t.replace(/\\/g,"/").replace(/[?#].*/,""),Pe.scriptDirectory=(n=Pe.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Pe.locateFile=e=>"URL"in globalThis&&globalThis.URL!==C?new URL(e,Pe.scriptDirectory).toString():M(e)?e:Pe.scriptDirectory+e,Pe.fetch_like=k,Pe.out=console.log,Pe.err=console.error,Pe.onDownloadResourceProgress=e.onDownloadResourceProgress,ke&&globalThis.navigator){const e=globalThis.navigator,t=e.userAgentData&&e.userAgentData.brands;t&&t.length>0?Pe.isChromium=t.some((e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand)):e.userAgent&&(Pe.isChromium=e.userAgent.includes("Chrome"),Pe.isFirefox=e.userAgent.includes("Firefox"))}Ne.require=Se?await import(/*! webpackIgnore: true */"module").then((e=>e.createRequire(/*! webpackIgnore: true */import.meta.url))):Promise.resolve((()=>{throw new Error("require not supported")})),void 0===globalThis.URL&&(globalThis.URL=C)}(We)}}async function ct(e){return await lt(e),Ze=We.onAbort,Qe=We.onExit,We.onAbort=Ke,We.onExit=Ge,We.ENVIRONMENT_IS_PTHREAD?async function(){(function(){const e=new MessageChannel,t=e.port1,o=e.port2;t.addEventListener("message",(e=>{var n,r;n=JSON.parse(e.data.config),r=JSON.parse(e.data.monoThreadInfo),st?Pe.diagnosticTracing&&b("mono config already received"):(ve(Pe.config,n),Ue.monoThreadInfo=r,xe(),Pe.diagnosticTracing&&b("mono config received"),st=!0,Pe.afterConfigLoaded.promise_control.resolve(Pe.config),ke&&n.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&Pe.setup_proxy_console("worker-idle",console,globalThis.location.origin)),t.close(),o.close()}),{once:!0}),t.start(),self.postMessage({[l]:{monoCmd:"preload",port:o}},[o])})(),await Pe.afterConfigLoaded.promise,function(){const e=Pe.config;e.assets||Be(!1,"config.assets must be defined");for(const t of e.assets)X(t),Q[t.behavior]&&z.push(t)}(),setTimeout((async()=>{try{await oe()}catch(e){Xe(1,e)}}),0);const e=dt(),t=await Promise.all(e);return await ut(t),We}():async function(){var e;await Re(We),re();const t=dt();(async function(){try{const e=ee("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||Be(!1,"Can't load dotnet.native.wasm");const t=await e.pendingDownloadInternal.response,o=t.headers&&t.headers.get?t.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===o)n=await WebAssembly.compileStreaming(t);else{ke&&"application/wasm"!==o&&E('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await t.arrayBuffer();Pe.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Ie?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Pe.wasmCompilePromise.promise_control.resolve(n)}catch(e){Pe.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout((async()=>{try{D(),await oe()}catch(e){Xe(1,e)}}),0);const o=await Promise.all(t);return await ut(o),await Ue.dotnetReady.promise,await we(null===(e=Pe.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Le}()}function dt(){const e=ee("js-module-runtime"),t=ee("js-module-native");if(nt&&rt)return[nt,rt,it];"object"==typeof e.moduleExports?nt=e.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),nt=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof t.moduleExports?rt=t.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),rt=import(/*! webpackIgnore: true */t.resolvedUrl));const o=Y("js-module-diagnostics");return o&&("object"==typeof o.moduleExports?it=o.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),it=import(/*! webpackIgnore: true */o.resolvedUrl))),[nt,rt,it]}async function ut(e){const{initializeExports:t,initializeReplacements:o,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Fe),t(Fe),c&&c.setRuntimeGlobals(Fe),await n(We),Pe.runtimeModuleLoaded.promise_control.resolve(),l((e=>(Object.assign(We,{ready:e.ready,__dotnet_runtime:{initializeReplacements:o,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),We))).catch((e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize. See also https://aka.ms/dotnet-wasm-features");throw e}))}const ft=new class{withModuleConfig(e){try{return Ee(We,e),this}catch(e){throw Xe(1,e),e}}withOnConfigLoaded(e){try{return Ee(We,{onConfigLoaded:e}),this}catch(e){throw Xe(1,e),e}}withConsoleForwarding(){try{return ve(ze,{forwardConsoleLogsToWS:!0}),this}catch(e){throw Xe(1,e),e}}withExitOnUnhandledError(){try{return ve(ze,{exitOnUnhandledError:!0}),Je(),this}catch(e){throw Xe(1,e),e}}withAsyncFlushOnExit(){try{return ve(ze,{asyncFlushOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withExitCodeLogging(){try{return ve(ze,{logExitCode:!0}),this}catch(e){throw Xe(1,e),e}}withElementOnExit(){try{return ve(ze,{appendElementOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withInteropCleanupOnExit(){try{return ve(ze,{interopCleanupOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withDumpThreadsOnNonZeroExit(){try{return ve(ze,{dumpThreadsOnNonZeroExit:!0}),this}catch(e){throw Xe(1,e),e}}withWaitingForDebugger(e){try{return ve(ze,{waitForDebugger:e}),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,t){try{return ve(ze,{interpreterPgo:e,interpreterPgoSaveDelay:t}),ze.runtimeOptions?ze.runtimeOptions.push("--interp-pgo-recording"):ze.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){try{return e&&"string"==typeof e||Be(!1,"must be file path or URL"),Ee(We,{configSrc:e}),this}catch(e){throw Xe(1,e),e}}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||Be(!1,"must be directory path"),ve(ze,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,t){try{const o={};return o[e]=t,ve(ze,{environmentVariables:o}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||Be(!1,"must be dictionary object"),ve(ze,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&Be(!1,"must be boolean"),ve(ze,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||Be(!1,"must be number"),ve(ze,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||Be(!1,"must be array of strings"),ve(ze,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||Be(!1,"must be array of strings"),ze.runtimeOptions?ze.runtimeOptions.push(...e):ze.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ve(ze,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ve(ze,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ve(ze,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return Pe.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lt(We),await Re(We),re(),D(),oe(),await Pe.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await ct(We),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}async run(){try{return We.config||Be(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}},mt=Xe,gt=ct;Ie||"function"==typeof globalThis.URL||Be(!1,"This browser/engine doesn't support URL API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),"function"!=typeof globalThis.BigInt64Array&&Be(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),ft.withConfig(/*json-start*/{
  "mainAssemblyName": "browser",
  "resources": {
    "hash": "sha256-50zdjZ7XavqOQayJrz5kNovO+txa/JN0ldAxyvL9Fno=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.amut56dizp.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.v2rwe8u38b.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.ilraepy8n0.wasm",
        "hash": "sha256-NpxBmDIgEbdxtG4f+ou5aCnKY6JrY1nIbchjYKfelpM=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.tjcz0u77k5.dat",
        "hash": "sha256-SZLtQnRc0JkwqHab0VUVP7T3uBPSeYzxzDnpxPpUnHk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.tptq2av103.dat",
        "hash": "sha256-8fItetYY8kQ0ww6oxwTLiT3oXlBwHKumbeP2pRF4yTc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.lfu7j35m59.dat",
        "hash": "sha256-L7sV7NEYP37/Qr2FPCePo5cJqRgTXRwGHuwF5Q+0Nfs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.nena56v7n6.wasm",
        "hash": "sha256-/0G95X0ohxxAH9KIJ926uX3M5FW6xXOOCicxVrUO884=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.a093q3die4.wasm",
        "hash": "sha256-phnxhbjxIhrwWxKpyyt4+FKMe/Yx4bsZsGjQZnOpPf8=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "virtualPath": "AutoMapper.wasm",
        "name": "AutoMapper.z27abtz0k4.wasm",
        "hash": "sha256-pQ4Xf706xSWYtP4HFejje/2xeMx82yLD1hKlKL3JR1I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Commons.Music.Midi.wasm",
        "name": "Commons.Music.Midi.g9g2oiz0og.wasm",
        "hash": "sha256-1I5vMeS63nEixRnfh7vleKcz/1WVnBgf6Z+j6Fcg0aM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "DiffPlex.wasm",
        "name": "DiffPlex.btbcsjox9q.wasm",
        "hash": "sha256-z06RR/02QyZeuPpPEN1pn2k+4aLmuN5M60z6dOtisVE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "FFmpeg.AutoGen.wasm",
        "name": "FFmpeg.AutoGen.bw2kl3d1w6.wasm",
        "hash": "sha256-q3xy9pgTvDpMOYQbRfSdSEZFeZSLU+hQqmMc3elbo6g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "HidSharpCore.wasm",
        "name": "HidSharpCore.c6a3mco1wf.wasm",
        "hash": "sha256-RJypTH4iuncUrHmVOiWTYFC9ObDqnwYwE1qSDiktMo4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "HtmlAgilityPack.wasm",
        "name": "HtmlAgilityPack.cczg3q78ya.wasm",
        "hash": "sha256-FO5MDsHruynINyf+5x736Maa/YLAqlZkFc2XK+9mk9M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Humanizer.wasm",
        "name": "Humanizer.0qqwkbsmgu.wasm",
        "hash": "sha256-SC9kPAUdjutOf3PShk7M+++nnGVpP2CMkGRJU+9gvt8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "JetBrains.Annotations.wasm",
        "name": "JetBrains.Annotations.656p8g8sex.wasm",
        "hash": "sha256-pkzdEYF/h/eJC4LTE4yIKGMvlnY04Q7EOQovKkVH4U4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Markdig.wasm",
        "name": "Markdig.bgjlxkxx1i.wasm",
        "hash": "sha256-Rckt+zHCs0ONRy2fQ05/JXYm2aUTQpL1izRewq/J6lw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "MessagePack.wasm",
        "name": "MessagePack.3qvdvzccnx.wasm",
        "hash": "sha256-24wjciIzDv8+9J1okV6vjvhxPzMC8aR7sKnH9Klycrk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "MessagePack.Annotations.wasm",
        "name": "MessagePack.Annotations.9njdwcf3nh.wasm",
        "hash": "sha256-S9uaQkxQL0yKlRh+7oGODzUy4KfCEDM19aT5WlmtuYc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.Web.wasm",
        "name": "Microsoft.AspNetCore.Components.Web.e04njhjt8p.wasm",
        "hash": "sha256-8kRcbLpQXSqQSkRUIqc3a3V0RnybOVAg2p7LucSkjGk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.WebAssembly.wasm",
        "name": "Microsoft.AspNetCore.Components.WebAssembly.dvfnobqvf6.wasm",
        "hash": "sha256-58saCwEKgY753W2/whsjMUbZ4SmTYiarXi1bNy9rXo8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.wasm",
        "name": "Microsoft.AspNetCore.Components.u5dw60kbhp.wasm",
        "hash": "sha256-otBPtDKJOyEZ6derFSwb0Gu/D/0/7vFLZt07w5cwpLI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Connections.Abstractions.wasm",
        "name": "Microsoft.AspNetCore.Connections.Abstractions.nz9efbgmf7.wasm",
        "hash": "sha256-EyWld2IfKVVzcS2IkbdVpbJsZAzStmoPRhseD34Rq+Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Http.Connections.Client.wasm",
        "name": "Microsoft.AspNetCore.Http.Connections.Client.ls19qco00h.wasm",
        "hash": "sha256-qwSiL7r3x5+YVv8fqpTFe2M55kKjVTzut92kSUaNbKM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Http.Connections.Common.wasm",
        "name": "Microsoft.AspNetCore.Http.Connections.Common.tds99dwhv0.wasm",
        "hash": "sha256-8TSrMSURftBABbhdh8HrByQgI4BJKMlGkP08yafibEk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Client.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Client.5oirpr1pzq.wasm",
        "hash": "sha256-uxPuOuV47Qr414jCv8nExKJuMBTxddLKjUc5kogH3qM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Client.Core.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Client.Core.ilu8vag79x.wasm",
        "hash": "sha256-Ggyzvwl2BPHcwQPfuCLGdMk1z6L9WJX4pnQF6nPWwj8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Common.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Common.xjbzzelf7s.wasm",
        "hash": "sha256-PTB4a6Tqn0lmUnKp221LKA2TFhHYfI3rux49NnsY0fw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Protocols.Json.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Protocols.Json.1lc9hbmw2m.wasm",
        "hash": "sha256-Czvj0kIZlaH9pCsuMro4e+FaVwRJzQrHTFQxX2eXCTs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Protocols.MessagePack.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Protocols.MessagePack.ffh5z79kcf.wasm",
        "hash": "sha256-e/YLKRF5UBt+4B9IMQX3bEC2stxhFhTk2QXwAEM0pak=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.SignalR.Protocols.NewtonsoftJson.wasm",
        "name": "Microsoft.AspNetCore.SignalR.Protocols.NewtonsoftJson.0pu7r2gwr9.wasm",
        "hash": "sha256-JNp2Iq1twvxmAQfP3s8YRNw1vaLn+0w7NYXZUXSAHMc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.i96n9mgz39.wasm",
        "hash": "sha256-dgAss6VEcLY1IRYSQaXtzSlyAaH1mzGQimCRNRpkAHM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Data.Sqlite.wasm",
        "name": "Microsoft.Data.Sqlite.ngzjeinx6g.wasm",
        "hash": "sha256-R0DrQwG1Snpvc7/r8ywr1bnxJJNMO4VhwMWWkL7tLLk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Diagnostics.NETCore.Client.wasm",
        "name": "Microsoft.Diagnostics.NETCore.Client.dnyu0b9thn.wasm",
        "hash": "sha256-Fxkj7J38PjuWO31ERL9s0Rn1uq4PL4funIbWIDWUUOU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Diagnostics.Runtime.wasm",
        "name": "Microsoft.Diagnostics.Runtime.l6akk7lw3f.wasm",
        "hash": "sha256-cy8j3+hemgr/g3dihO2xFtFZGe8zW4DTSyRW2LdE9Iw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.DotNet.HotReload.WebAssembly.Browser.wasm",
        "name": "Microsoft.DotNet.HotReload.WebAssembly.Browser.nre67d2rzv.wasm",
        "hash": "sha256-vdQvfPZOPSyxolTkiyhES8oDPQDiOXYtTWHjCOApbnI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.wslsrredsq.wasm",
        "hash": "sha256-YMQXBk4jrVc9OaTp+/KtO0wrrkF0KurH384yJ5BMY6o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Json.wasm",
        "name": "Microsoft.Extensions.Configuration.Json.dmmcgk01r0.wasm",
        "hash": "sha256-hR3hJyllFhcAJODYJ4O/15D7zPKt4rm31ndgrYDdAXM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.rgjmp347zf.wasm",
        "hash": "sha256-C7GPXPXoVldDMNqp7glnbWRY3LqQV22sIZt68+o3YTM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.wl11isv9p8.wasm",
        "hash": "sha256-nM+LZ3uJ9J/5+4csjI7TwPCXC+YmfDYmXUR8axEeNPE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.czy5cgpx88.wasm",
        "hash": "sha256-qCPXFC8YBCOtbNpbxxm4YRKDxyyxwmXpDjJstIskGMA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Features.wasm",
        "name": "Microsoft.Extensions.Features.2qvmjsryln.wasm",
        "hash": "sha256-Gl29xvYfy95Cu7lmtP4EY2a2daafoeW+SY2VVS/KGMY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.xwo7t2c5ho.wasm",
        "hash": "sha256-HwGhMkS3DwXJk8ynZS8p0UqXqPOiUl9m426Y+5wmNtY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.g1uu37kx58.wasm",
        "hash": "sha256-lNI1VXR4amRQ7S+Nkzv6Ylsp9wG1kIHetEx/AsU9WvE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.ObjectPool.wasm",
        "name": "Microsoft.Extensions.ObjectPool.gre81qa7li.wasm",
        "hash": "sha256-RFoUIuFfrbG6Q8nHyEEEt8iljEGY/MgRRGx4WmY/5CM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.tnuhckc5sk.wasm",
        "hash": "sha256-eRE96X47pwhxykLmy8+ZA9Fmo+ihV+zDpeVYskfbjvY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.5jtv79dwfq.wasm",
        "hash": "sha256-QaKM8S9ICyRl8SGt6Cc3M1DdNerAGBVUTo3pSYL5Ctk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.JSInterop.WebAssembly.wasm",
        "name": "Microsoft.JSInterop.WebAssembly.5ql0ra5mpq.wasm",
        "hash": "sha256-A1+r9KkQJ1Kkm98VWekGd8z84GzOPdY9wh/SHfyyQg4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.JSInterop.wasm",
        "name": "Microsoft.JSInterop.u98ervitlx.wasm",
        "hash": "sha256-Ylgd88/9ECQI2NVr53FiDcHyE91d2p+XlX6Edm8IPNM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.NET.StringTools.wasm",
        "name": "Microsoft.NET.StringTools.93u68c8kyf.wasm",
        "hash": "sha256-1RVVzhRL2Hx7k7A5ZItnCkz9CRPPvSmTRUPLCFSRG2o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Toolkit.HighPerformance.wasm",
        "name": "Microsoft.Toolkit.HighPerformance.hlj9rpkwiq.wasm",
        "hash": "sha256-dQoU2OrXW5wa9Ko5EWFiQD3VnOUky1SWjNItUndY8LM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.l7c9kh4jg2.wasm",
        "hash": "sha256-ER5f66l1+dAyl5nM1P6vDMeNi0a+9VYSg/MxCY8HQFY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.qpl9wyonkf.wasm",
        "hash": "sha256-0gHqzD4kj93KiTRWrXeQqwx71doz+eyiNrrOP/g1AlM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "MongoDB.Bson.wasm",
        "name": "MongoDB.Bson.by05kll9rh.wasm",
        "hash": "sha256-7dMgTLhd1QeAPUH3INn6SpMBUvhQae7HCe3hOwLaET0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Newtonsoft.Json.wasm",
        "name": "Newtonsoft.Json.jcjjiqe038.wasm",
        "hash": "sha256-s8KVuknfxWl1cuDvQM/OnpBfnpM1rxzvzq21S1cF36U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "OpenTabletDriver.Configurations.wasm",
        "name": "OpenTabletDriver.Configurations.vi9j3dd87t.wasm",
        "hash": "sha256-970VV4rJ5mMKFzZckUChAfR8w1mMx1DJx/P1M9bEOps=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "OpenTabletDriver.Native.wasm",
        "name": "OpenTabletDriver.Native.prx0f0vukw.wasm",
        "hash": "sha256-9YkjtEZaPMJhYXeRxg/oVcd9KmczCAQAM/SR1BMgpRo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "OpenTabletDriver.Plugin.wasm",
        "name": "OpenTabletDriver.Plugin.px9gvlkswj.wasm",
        "hash": "sha256-Tcn9NBQNieM+w0ptC/VXUuLKgX/dbJso9LIKv7J0sM4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "OpenTabletDriver.wasm",
        "name": "OpenTabletDriver.tt77ngt36e.wasm",
        "hash": "sha256-YWpqzI+Y1f4pjSDLe2sByH9bnnGIgDBgAL9OisZf448=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Realm.wasm",
        "name": "Realm.eyrihwitkm.wasm",
        "hash": "sha256-Bu+N5BgviL1LjteJV3cSDpMUcRvRhqR3VsS48ngz2Ko=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Remotion.Linq.wasm",
        "name": "Remotion.Linq.9n520s54kk.wasm",
        "hash": "sha256-Fclje2W79m1T1AzvtpuG2Sv2YRRTdZcxlqtUgPAFNeM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SDL2-CS.wasm",
        "name": "SDL2-CS.ot6agg504f.wasm",
        "hash": "sha256-DOFmy6D0E2dXF/WCX3aTxbi9jGHx41ms5IjvXOc1xKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SDL3-CS.wasm",
        "name": "SDL3-CS.bfwgwl2aln.wasm",
        "hash": "sha256-2cMiapdbJUHYF3L4ITpjcpD97DB8rJDYN/jZhZDLtBo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SQLitePCLRaw.batteries_v2.wasm",
        "name": "SQLitePCLRaw.batteries_v2.wxtt5vpcoz.wasm",
        "hash": "sha256-1M0mCan4rJV+gMqfJphCDvDGZnfx/rEMsRWeVhmq1Tw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SQLitePCLRaw.core.wasm",
        "name": "SQLitePCLRaw.core.l883yav5k0.wasm",
        "hash": "sha256-dUZyQk2EOCNuE5QNwaQ3Rm8rC1TwK0VZCtovxyhK3kQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SQLitePCLRaw.provider.e_sqlite3.wasm",
        "name": "SQLitePCLRaw.provider.e_sqlite3.81s5l0tnag.wasm",
        "hash": "sha256-1B3bi0A2sLHJU8DZ5TiCULvaAOEYNJCnU1TS5b5p3As=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Sentry.wasm",
        "name": "Sentry.dgtnsy101b.wasm",
        "hash": "sha256-I5dbgrr0YdPokO1RyngI+qIvZcNEn174uZLzZeixD9s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SharpCompress.wasm",
        "name": "SharpCompress.l5dp39yffe.wasm",
        "hash": "sha256-J2qUG3wnQ3ru2kskkQ4RgvBWmqRrSnRdZsqUV2nTVAo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SharpFNT.wasm",
        "name": "SharpFNT.8xv2l0wj5i.wasm",
        "hash": "sha256-HAOaVZGjeZ0Keui6a48nh2MTQ5uwgT9KmGSYGnZXNfQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SharpGen.Runtime.wasm",
        "name": "SharpGen.Runtime.1myi7cvl22.wasm",
        "hash": "sha256-Rzk3xxb6ISrJzj45fixLlPqnIsR/p2UvZU0jbbSAYe4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SharpGen.Runtime.COM.wasm",
        "name": "SharpGen.Runtime.COM.ptw6j4rc5w.wasm",
        "hash": "sha256-rR4tzowVXQZtY9Yz235xW5ahOMFDlKpIjINv8cGFCs0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SixLabors.ImageSharp.wasm",
        "name": "SixLabors.ImageSharp.7me03r9yuj.wasm",
        "hash": "sha256-AXcNu5fhJI6z6zYIQn5+S8u1M60VU1nqcCWs52dZJRI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "StbiSharp.wasm",
        "name": "StbiSharp.6pqd1i07mt.wasm",
        "hash": "sha256-arEwdLkPJCtj1vd34bIv9EzqNJdfD8pI7mZPzMAC4WQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.ntmhrsixxh.wasm",
        "hash": "sha256-NSeLPfNCahX8ey4hSFut2fYcuF098BJ1X68Qy3FigkQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.sm4ug9gyp3.wasm",
        "hash": "sha256-9MYJRwydioEkokJ2K9Amh4usRzjdvJDL9ah/mXfbccE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.nilwzk2vqx.wasm",
        "hash": "sha256-ERjN+ZdGDPLowTZnaqk7wwuBlth1RMrxgCpEHbMCwyk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.ep45wm8r10.wasm",
        "hash": "sha256-7uBTlqF1B23aCN3CMaGDcZ3WbpBj5aIcRzaq5S/xQjU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.8vueu2b3q4.wasm",
        "hash": "sha256-PNb0m63TA62zQ5MifpJGsSA2XAHHHVeIPaoZoqi9mKk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.j2v0cl0acj.wasm",
        "hash": "sha256-Sx2aVLhXT7JqS4c9BVYWJrKpZAoZEF+KPZ4yxBBALyI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.zj643m44jf.wasm",
        "hash": "sha256-0cqxnyuAI1aCYYI+VGoLp8tWRjVdz0WUl/6smM6kwGw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.dmud4smxcu.wasm",
        "hash": "sha256-RfDPMsUIdCkhBpFGXWmOL+p1Khxn6Oac6GUq9+csp5Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.6svntn5cqo.wasm",
        "hash": "sha256-pknt4DUgpSAdUG1nsClaLItm3FpQBO4zM1pJtc6ngPc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.jfz9jg71oy.wasm",
        "hash": "sha256-n/7fyWasQvhDCmXMtI364DS038CjZEzQzpwb0spqxTo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.b4yokhkr48.wasm",
        "hash": "sha256-uzq5uKfmDBZwhQnx9N+7dkxpdARD3ie0UQoD/h9aJaQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.yu1vb6emmw.wasm",
        "hash": "sha256-1sGdGNLKl0DA6wx5B2ArMUhHU/ZkQukS53bYVm8uKEQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.smv1442ygj.wasm",
        "hash": "sha256-nPWeEE7H5/HUIOIDH6jBF4JzsQnoZj7ALAlAMnyjLds=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.zr9mu2h9pm.wasm",
        "hash": "sha256-/1BHR5JOE5ETX/ybKNct767BKhhduIOqMz8LmaXQ+mU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.woakb12id5.wasm",
        "hash": "sha256-4F2NcX69QAX0isqSviLgaEIfvmvvdA9c4TszLecHWE8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.aqpgb9oac1.wasm",
        "hash": "sha256-vmpidxmQXJOErUO8SvCBJbRLyozXpDQVaBfWGNY8m5U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.t7ae5sld96.wasm",
        "hash": "sha256-OdCKP/Yowj8oS8YtXhdAK9ubTDqmwoiHniaGSY4ITkc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.rgolmd7sq6.wasm",
        "hash": "sha256-Gwl4V8Ws019jowM36wo+c6VH23fwFDM3OsiHvVOn6aM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.q1hybc1938.wasm",
        "hash": "sha256-MoorQFrge5vYfwPoQ6RZpWT1lswC5+sb2/FwMWuTM/Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.eb58jg1s6z.wasm",
        "hash": "sha256-6g/H4XrF6iROK2UfmPZnSJ/jTg7Hn4s/rBctZR/BsJA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.n1ah0208hv.wasm",
        "hash": "sha256-G5WgYnQt+X8wF1s9bgcvmUkozbO6IXfy4rFkSx33J20=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.6djcffh1mq.wasm",
        "hash": "sha256-Ckil5f7LyHcXZWK67BbrYGGRxhZHyUVtVd4/t8L5QI8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.qdwn36dq57.wasm",
        "hash": "sha256-UvHql3M6dS294F01lOQQEtbCpvIUdY3n69zd4gMA7JY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.u82bpinkrb.wasm",
        "hash": "sha256-4m7ZPnUlhoTrIIOYZTwKyeR8OlnnHaqhvTVzrGWcdKY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.r7jrhjqf5l.wasm",
        "hash": "sha256-B9enx6P+OwtQwp/6qxZ6uDloSp2VfsM1+e8VsJKEU0M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.9318sb6go6.wasm",
        "hash": "sha256-e0DpwRXrqYiiJrTVQO7S92hqXuRhxAdOEYyTzjVjFn0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.dw30adld6e.wasm",
        "hash": "sha256-vUGOvhu+aVJ5WpHtEEJ2nInGbtGtdqwSzD0GCBkodn4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.6o5yzz5hd2.wasm",
        "hash": "sha256-yq8/b0hCx7emTRhwdj7/6DCRbvVD5j3lKyrYVnuH6XI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.7jynffajfu.wasm",
        "hash": "sha256-k3kNi/sgQNZGa8o5Zn2FvA/abU92Fm3wBvnhnW2xSQU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.kaq3yxcpd0.wasm",
        "hash": "sha256-JNKQLl/Ds5jBAHs1keKeFK4ImYaFc8pc4WEDPAq3W7k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.pgnckscuad.wasm",
        "hash": "sha256-ycURj+iseqhFZG+EpmsBuHW7ooosTNde5U6oKSFtk8c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.3d6qtq03dj.wasm",
        "hash": "sha256-t0eys4eYEDsOlaf8D3jTspAQbU8tLSYLRPK8OV2QJSE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.pylt9l3dpb.wasm",
        "hash": "sha256-j155Wj2RwTfZ8/tRjlx9fIEWbyu0+RHRdTqwXX3DbDs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.0geikkz57x.wasm",
        "hash": "sha256-YBJsKXamcCHXje1FfnMXhStQzAUBodiyhERnsPIg4E8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.v1w93x3qiw.wasm",
        "hash": "sha256-g8E00mSabZx73abS2bhzbHQItUJG1EH2AyPaNs9J2YA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.97y2dtoha2.wasm",
        "hash": "sha256-pZpBcc6khIpaa9j3frEarB+M2RMOo0J1xMB+ShQdyQU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.tgym9nw8wi.wasm",
        "hash": "sha256-A0OIMdpTFvyfWt+bl2ko+x47VuMkvLgGvgHHw/izbpI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.gh03486ci2.wasm",
        "hash": "sha256-NCmdODo1vz99yZz9YGdKPg8Zvr0TiCOwNPbc3kehDS8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.z7oex6i7b7.wasm",
        "hash": "sha256-4RReea4rvnmdA1KLHmTkcZt1JwifNu2pWzJNA31qsAo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.1bwjw49tq2.wasm",
        "hash": "sha256-s1U8Z3xk2RrwfIgiA4+L68+SMxYsjDpuONPlwk3U6Zk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.cumy3a9lob.wasm",
        "hash": "sha256-3DzJLBhizPrZzrvGILM0ZQC6+Gb+w4qGJxC+IOCxY3s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.spilcfukod.wasm",
        "hash": "sha256-AKagjZJFIH+kHZsiOQQGS4xm8+3Vzt+yI/mR2mzRAH4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.7er7mm8u3o.wasm",
        "hash": "sha256-kYslwsotsXPsaCRFg65YKGd9Jg54zBTDAzxuUfF+FvM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.irmslwg65c.wasm",
        "hash": "sha256-Ppe+ASuGt5Yu+yvsXvTZ+bHbQqiU481rThUNkKxEkr4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.tojiq875tw.wasm",
        "hash": "sha256-LV5qTOB8HClHmfF0UAtLJzH0zUinypcKIqAwIH1MmBU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.246qr5f44d.wasm",
        "hash": "sha256-jj8RdATP54eSdZLM/DIW9fe1+jxy0IlzktmmUmCkHD4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.c924nxjkum.wasm",
        "hash": "sha256-cK9AjB3nzNpOGPeC+aS5jpvn3b4b9y5tedfOiABOTMs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.sqljjwre0v.wasm",
        "hash": "sha256-LGhs/EMVra/rfhOV4fYSoK1NaWZIiVrlrAVn2DA3MgE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.cwikrdv4bn.wasm",
        "hash": "sha256-VCSwVn/RXi/e6OTRsYtTHoz/0/HG0X59eXaIIGLKmFQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.Tensors.wasm",
        "name": "System.Numerics.Tensors.wir7pmofin.wasm",
        "hash": "sha256-6GfCxmRNEKz+vj/ODM1/OXq0oiQ3RXzSQOP4LSM+iuI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.jl2n0wb064.wasm",
        "hash": "sha256-55zQBryMNoFWctAkVKXfAcqjXmoV7L/NRCDuwdeOtEQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.y0d77g0cnb.wasm",
        "hash": "sha256-ThuPOpcI76DPK9rdrICu7c8fV3r1rGLE0IPoFAh5o8M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.74p5n1fs30.wasm",
        "hash": "sha256-meZ/l1ds6Dyg/vaJSrEX51ngP2WJkj8XSNK4zT+/9EI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.a1hi8vt1sk.wasm",
        "hash": "sha256-vhrDtc4St5Jx4j2P7+GtLVjtuNTkTkvf1oZcrmMIi5w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.b0jui3cdk5.wasm",
        "hash": "sha256-RQYn8YNP6GrUHb2Ap2JbzyPU6ftAIuVhB+TDxBB2Q3E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.vmpvh4zcpj.wasm",
        "hash": "sha256-eftLEDhlZeaE8m6YnHGLJxll/nVjV5eqxMoEm7bRV0Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.2d5gaes07q.wasm",
        "hash": "sha256-2n4Km+uCPNqk94wZXVe/9ZEom3R6fDDPAA9mhPflD9Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.o1rq3aaof1.wasm",
        "hash": "sha256-lAnWvKnfH1rM+64mpuLGO6iXkrAsr8uy/lBUXiDVLws=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.kd5crksp6c.wasm",
        "hash": "sha256-OHHBTAozZgF4y0vqTYoybDzYu+2qFDHoRpMvMByF9ew=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.rpv60hh2yz.wasm",
        "hash": "sha256-8aV7IRGlOlDZ/z68qg5lo5yce0A6k/Lo+yrbeVkf+KE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.c6837fys5n.wasm",
        "hash": "sha256-3JDKxc04bjjaY97S4QoGIvVifGKrsEvsreTONsdx1G8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.n4vvjn3p23.wasm",
        "hash": "sha256-V84BLVSiiio1TpZoEkTOtmD6sWk4h0A0RcglyII/5uU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.889cnc46fy.wasm",
        "hash": "sha256-SF/hvIyc3ELQP9+QtMvuE3t7FZjJGm3wuutSpGxC5eA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.hmpa19si6x.wasm",
        "hash": "sha256-OUUB8hA7FTIhhe6kTJ/slndTshi58cvtdaFX0B/BD84=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.vuz6rpoaqj.wasm",
        "hash": "sha256-B/oQBjt2bgx60q/qwJdXdzPPZ3FMPopeU2T9eS8QOsI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.mcmm2s1ait.wasm",
        "hash": "sha256-ptzwi/VzPWkeMRwqDeXAhXcRNkDo0vMxAlAXGyWtiiI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.fwi4ammt72.wasm",
        "hash": "sha256-rzq1qoAkA20orYTFpjIGII9xOpTNZhsF8UUqqe27hs4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.t753s7qxrk.wasm",
        "hash": "sha256-KTXDeNF+Q004BFaCFpyQCH46Iz91MyegsBIOB+wL6ek=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.hjcdzn77sc.wasm",
        "hash": "sha256-Q5D3ML95IaDjAsUdefVhB8Xl8+Qgnm5WHO5OYd/joHg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.p6adskiw9b.wasm",
        "hash": "sha256-0QC4oUnzg8ETLzGt9SuRsMhVFLd0YyYCasbalTqvaMU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.kg138umx47.wasm",
        "hash": "sha256-3PVvaN+kvVnfEhASpAF0joqUYxRqFK1sbK7ZrILy3kM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.qg6bgbraaq.wasm",
        "hash": "sha256-hr4Rrcq6BKWz30iqd7rzJ4iUdQYrLT4+AXQWk8GsMRU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.5gg6fffvws.wasm",
        "hash": "sha256-O6wPLvUSkaSwHKMAH2Wxxu2Z+y6U5P/XGHmKYcMCKZg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.vasru11lgz.wasm",
        "hash": "sha256-B5plQAKxi3IOQI5uPTHBrMJ4QY3MRPOIv+gLOZ668P8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.4d2mgslhpc.wasm",
        "hash": "sha256-eEW7UPOO9IMwLaaX7oX+KMGAOB6lSwnsl65Seb4mGt8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.192afc4mtp.wasm",
        "hash": "sha256-G/dBorfuPgaNMhbAIfJ4k/7MkZj+WIPX86UPd9mSYZ0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.6e3hcxzbxa.wasm",
        "hash": "sha256-bsvDhx0MHJETeMu3CTM3W2WRGUcIpBG/FNKVHsJA/ZY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.0by719cyrc.wasm",
        "hash": "sha256-bE4zcbKO4mEVAkZWZ1RMpBLMVzjM1w2TDNKHA7ytK80=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.gbztvtca6d.wasm",
        "hash": "sha256-9FSO0sg4L5zTb6k2GVUK/bZy+1Sfl+/TEy5XHWQ2p1w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.h2l3o40z5e.wasm",
        "hash": "sha256-afXjptrIqFkGzbTUb0E+aK5RWMB1ai3msuveCVdL5Jk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.kbzgvi4q30.wasm",
        "hash": "sha256-MCJo410Abjas4lpAM+MBDA42gqCKstZSb1GmwXzK0cg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.3fk0ggsg93.wasm",
        "hash": "sha256-X3cTjCU6QmMPTH5lebBTgovJgdXTlF8tfodGcoErYQE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.bnpxibsjlq.wasm",
        "hash": "sha256-6SGkKT06j1egFmFDZfPDwsnyPysRenaHGn2cIl+WB2g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.b5rwsw9bs2.wasm",
        "hash": "sha256-kUJOKhhr6AjduFaEi/2JYeIVjvSvzA5W05/ZNqCw8bs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.mp8r5zlpmo.wasm",
        "hash": "sha256-2oWuhv/Nw8RUGN10SdPF24rwAQ5lcvUaMWxDY0fHlLo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.vys6egidd1.wasm",
        "hash": "sha256-2bkA1bvyZWTnstsGDIbvMCN5CZI2u7TM2fIwYwzpMg4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.sszq0lvrdf.wasm",
        "hash": "sha256-RKRQDRLsKvudJNsJyyMdKG1+V+P028BZyZn9VME3Akg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.n1ydnsmo03.wasm",
        "hash": "sha256-m7RuEuQBBGhstkCtuYV5IlZ9A02jROGjqAWbHXp/K2M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.uu55a380h5.wasm",
        "hash": "sha256-Gp3+EI2HYqfzG9Nm5d2YG1gK0TuSWssX6qFDtsnjSfk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.7ua6j4iqgl.wasm",
        "hash": "sha256-X5+rKE2N8hIDD8fBXkeJuDRikQP56XAt8oTi3nyNu9E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.qwhq5brav6.wasm",
        "hash": "sha256-1sE7ADz5cV+6XSIwQ/igEZry1Dd5DuDZDN2COFPtK1U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.9gen98bgdk.wasm",
        "hash": "sha256-F94cLgMtgAKk6E3Ozp8zrx5RoNRQ0dawEyFcPAJt+Cw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.6wuwtpojma.wasm",
        "hash": "sha256-mhrhqbcdU5bX1y5th/2l7O/RTTxzxI2wcDTxJp2SrvY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.yf8f9vpd2i.wasm",
        "hash": "sha256-gtI4Rf77+h2JjUkW41BmDu4NeVU/GMublY++JQ5AydU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.lvyqsch0cm.wasm",
        "hash": "sha256-EY+0+goP7ph1XhenJftg5tlRinKcknyKa9bPrOBrGFo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.zkvb8xk7ov.wasm",
        "hash": "sha256-o6BpFUMFpjZKceKG8OyZukBv5ydYO46s25nlEAkZfro=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.07lm07qlf0.wasm",
        "hash": "sha256-zHC885up+ENOhsJv79FKjfc8maBYtosn/68tkT6LEMU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.wasm",
        "name": "System.bzv2fdl90t.wasm",
        "hash": "sha256-mZ7y24m4d4nPhekDCaX/s4ndZUg4tuEzoGPjRPw1Xsw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "TagLibSharp.wasm",
        "name": "TagLibSharp.n2haqcvrym.wasm",
        "hash": "sha256-7y4v+i9aJYkeMFE4PipzBICkVWNrLfzRUJafjUUCPts=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Vortice.D3DCompiler.wasm",
        "name": "Vortice.D3DCompiler.86nrrtyugx.wasm",
        "hash": "sha256-EN2LmqJdf24Vn+hcberYXS1zL89pBS+Db1B/RANQ2QI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Vortice.DXGI.wasm",
        "name": "Vortice.DXGI.dufpripwnu.wasm",
        "hash": "sha256-i9CaSgeqe8GrkZ5MpX0kbbmxD3QP7pqUd0RpEMM5Ch0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Vortice.Direct3D11.wasm",
        "name": "Vortice.Direct3D11.8c4iyeta48.wasm",
        "hash": "sha256-iG+/mNqBNPCExh3xvv/Dkwq8YQ/F5nWY/h+G6OlrznA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Vortice.DirectX.wasm",
        "name": "Vortice.DirectX.61xnad2otb.wasm",
        "hash": "sha256-+sRY/Ankkfx6nrjbvL6m9hkRxPFIFuAycPYrt03E1NY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Vortice.Mathematics.wasm",
        "name": "Vortice.Mathematics.m2dqsexwoj.wasm",
        "hash": "sha256-rmjSL8PGq98vUTXQbKDlw6Sb0fCAghmdFfTi+heCBCY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "alsa-sharp.wasm",
        "name": "alsa-sharp.k7p380uroc.wasm",
        "hash": "sha256-YEqcxIo1RsMC8jER3+PdV/ztDbz/bxI3uYaDoIhPHV0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "browser.wasm",
        "name": "browser.0d1i48ujky.wasm",
        "hash": "sha256-ZBvX5fIWvUVWrv+8KL+dqi11FbR9jT3vm95oVAf5moE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.qe6k3su66u.wasm",
        "hash": "sha256-cpCsiFmkS9o/O8k8B2krmmez7C6lISjAv2ZKECq6pus=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "nunit.framework.wasm",
        "name": "nunit.framework.bcmdvulvsm.wasm",
        "hash": "sha256-W3kdsphn4R8vpzUd/tuY7Yr9fWO6tbB3BJucTe4Yg7M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "nunit.framework.legacy.wasm",
        "name": "nunit.framework.legacy.xpbukumrvn.wasm",
        "hash": "sha256-1YIcGGk6eUtihzzGF0XUMfvNoQOznZEa0aaMogE+ue4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Framework.wasm",
        "name": "osu.Framework.dnifidbajh.wasm",
        "hash": "sha256-KeLNwLiKrU4huxArasTf1W67W7QpoWSE7X1BRngVwxA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.Resources.wasm",
        "name": "osu.Game.Resources.569uw9yksu.wasm",
        "hash": "sha256-7Y3qrM70cqhkC38Z2CbvIqFyG9swMf/+uUOPT/e3FW4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.Rulesets.Catch.wasm",
        "name": "osu.Game.Rulesets.Catch.rbv5d9kznt.wasm",
        "hash": "sha256-KeEDxuJUtvfNfbWNqy4X02jM513fYcm0SjPEuqG642w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.Rulesets.Mania.wasm",
        "name": "osu.Game.Rulesets.Mania.optv5ooy8e.wasm",
        "hash": "sha256-1NLrAlgZ+C3Ehzxo1QkPSIb8yKRMADWwoeJrhuHEkgw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.Rulesets.Osu.wasm",
        "name": "osu.Game.Rulesets.Osu.s5lvf5brtu.wasm",
        "hash": "sha256-IHD48uEaaTylyLSnUJzhkN7OpI1aSgupTnGG0erps/w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.Rulesets.Taiko.wasm",
        "name": "osu.Game.Rulesets.Taiko.kffw4res1x.wasm",
        "hash": "sha256-IMaDg/387DFSnQalyIyIRoyrVYBa5u49E1L3eY2BH1M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osu.Game.wasm",
        "name": "osu.Game.ax9krkhkoy.wasm",
        "hash": "sha256-PkoEecvybux0LyVSsRE9zqAakPke9h/GW8tTskcvFWI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "osuTK.wasm",
        "name": "osuTK.nwoqhgqw8u.wasm",
        "hash": "sha256-aW4/GpmGnOHRHW4aXOfzXAdYVoAXEZfIu9/dMmSu/JY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.ManagedBass.Fx.wasm",
        "name": "ppy.ManagedBass.Fx.29y4praew6.wasm",
        "hash": "sha256-mlRGtiAjAj71K+R1F5qho3i2H97hdwT5W7JXaGmVRuU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.ManagedBass.Mix.wasm",
        "name": "ppy.ManagedBass.Mix.pdbvx08h73.wasm",
        "hash": "sha256-ozOOLv/YkLOmhbpLVEY5B5LXoNS9VKBDBkjYspi/t1w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.ManagedBass.Wasapi.wasm",
        "name": "ppy.ManagedBass.Wasapi.eoym00g3ik.wasm",
        "hash": "sha256-DhluWuoZNboeOyslI0s9YYTqfSq+H8pz/7n+WR107P0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.ManagedBass.wasm",
        "name": "ppy.ManagedBass.i2rc5kw60o.wasm",
        "hash": "sha256-ComFp4XOhL9D0CSxFo28pDmSOTKDOViEhHkiBPATuNU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.Veldrid.wasm",
        "name": "ppy.Veldrid.68odv12zxt.wasm",
        "hash": "sha256-5r4UEbBxA6sTGQ4ThA7GjBZQYGxx+LS4mPoABL69nAM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.Veldrid.MetalBindings.wasm",
        "name": "ppy.Veldrid.MetalBindings.4wwqwjvoud.wasm",
        "hash": "sha256-BGVMbgiQauErB7ZIcCrdPYgpHeUHPO42Zm8jyTaGRaM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.Veldrid.OpenGLBindings.wasm",
        "name": "ppy.Veldrid.OpenGLBindings.v7ws4iv1w8.wasm",
        "hash": "sha256-5TEUtI6OaVPrL8CI/ZslEiv18Idu6HOogyzDVpQ28g8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "ppy.Veldrid.SPIRV.wasm",
        "name": "ppy.Veldrid.SPIRV.08sh1gycob.wasm",
        "hash": "sha256-4FXA+DnSbZfD5yIxchTt8azNXkTeBc6pENHJKm7eK7k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "vk.wasm",
        "name": "vk.8xz5uhz1ye.wasm",
        "hash": "sha256-5IgOMYf0YuWoHNkBY+meiWPrPldsIKtYqiBygbjMI5Q=",
        "cache": "force-cache"
      }
    ],
    "satelliteResources": {
      "af": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.jdn6yrzxh5.wasm",
          "hash": "sha256-19nFhBPfHHZ8q2TJTT+DOEYzEfxw+vKE3lBCYENIIqU=",
          "cache": "force-cache"
        }
      ],
      "ar": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.m2q15mljuk.wasm",
          "hash": "sha256-wnjLOLXKD0GkkaVb5r2rkOGUbzpv8rYkS8T6+KjZmuA=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.gbl4qsnmg2.wasm",
          "hash": "sha256-7H5j2tfkFaASh8slAS84c85rYU1wyzUqhXrAoBCicNs=",
          "cache": "force-cache"
        }
      ],
      "az": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.lib4nykf0w.wasm",
          "hash": "sha256-s63SdYtKHd+HfezcXE2sJfq2EQA+GtGxzip1MQhKKDg=",
          "cache": "force-cache"
        }
      ],
      "be": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.p88uhd3u8p.wasm",
          "hash": "sha256-x8XXFiVSdQCsRnhSnkRb9sVv9e7loTiOkuAF5wSOa6c=",
          "cache": "force-cache"
        }
      ],
      "bg": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.mrgi6ndaz0.wasm",
          "hash": "sha256-YvfQv6vVtEk8zaw2okfMjbKDanbEFaoG6FIB2HAad/M=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.hh8mdpq1n7.wasm",
          "hash": "sha256-ixpgvs9Sk+blMwSShnWmzIJngtWlfBqneSp0t6pHf60=",
          "cache": "force-cache"
        }
      ],
      "bn": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.2y30d6xbja.wasm",
          "hash": "sha256-+ug1yCy38UUUGqGAe8uagIJ+9bqg/kGHoSOCkJheRa8=",
          "cache": "force-cache"
        }
      ],
      "ca": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.1klb6banz5.wasm",
          "hash": "sha256-H4zjEOnmJjfmJNYJdXNf8ZU/Du6ozo2h7DEh72MgIKw=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.potxe0cqyk.wasm",
          "hash": "sha256-d92XBA/KMnuQ4xE52ou7vviF0S8jHdmD7rIxpY97Z8Q=",
          "cache": "force-cache"
        }
      ],
      "cs": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.c6tpks8an8.wasm",
          "hash": "sha256-9ONKpZP4Czl7TcykTkroNkDqe/6+E0/iBXSjw/iSAWw=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.0mda53zo86.wasm",
          "hash": "sha256-mFsT/fwh3kOaciWZacI5nUg9gkNGiDqoKm0F1SdnZkA=",
          "cache": "force-cache"
        }
      ],
      "da": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.0mc54hsf3q.wasm",
          "hash": "sha256-GLeFLupweXQVOAZR9pputiS069y84oCIYobPgdJBnUU=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.jmtjf8a2la.wasm",
          "hash": "sha256-RTQsY3QuuCKv5BlG/AADgpLfQFAzEf0k/9WYgSwdbv0=",
          "cache": "force-cache"
        }
      ],
      "de": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.604odd4mwd.wasm",
          "hash": "sha256-upStYK6VuEy3Ss1plOexw48vLkczGFgFmrLzcnQOG3U=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.zf31qw9lan.wasm",
          "hash": "sha256-UY4XDralYkXmewhSqJ8VE+II0zeV0gWy8q9GnkHVQgc=",
          "cache": "force-cache"
        }
      ],
      "el": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.ufcydoiley.wasm",
          "hash": "sha256-hp/qv7cfaGXTXgvAsFReeVkK6DmUgu5ZkC78OA1Rw1g=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.jo86f65bo8.wasm",
          "hash": "sha256-c8hkFBA4Mc5/VbV/5etB0l4uZlCfH7doYoPivjXsrDs=",
          "cache": "force-cache"
        }
      ],
      "es-419": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.enaxix3psd.wasm",
          "hash": "sha256-1mXqUdGsodf9LCrwwQYIjBaK3n54O6nBf2LhdsWoPRU=",
          "cache": "force-cache"
        }
      ],
      "es": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.k59f81z5ni.wasm",
          "hash": "sha256-GPiXTe4uBJEOBI35Q+y5+Z9rYEfkG4iM+1R7ppa4AgE=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.reprvfuovb.wasm",
          "hash": "sha256-nUv9zzXSlqqy5YM+6XbEYTmUj3t36EC7bb0rQW1EhKU=",
          "cache": "force-cache"
        }
      ],
      "fa-IR": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.z4xn0uz0hr.wasm",
          "hash": "sha256-fZDzx4SebWfrhS3QWQgP/tLocYIN4LzSA7OU4EaRRh8=",
          "cache": "force-cache"
        }
      ],
      "fa": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.5e6c4i16bo.wasm",
          "hash": "sha256-o7jxjqEef1DU+bNIGFOnLl6aSyZOCZOSGk5UvzAYoxE=",
          "cache": "force-cache"
        }
      ],
      "fi": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.mepg9tcpvo.wasm",
          "hash": "sha256-niHPMJgPwRUFS78saQe2hi9JSErgWMJuR5C0d11T9N4=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.d07h4uoaib.wasm",
          "hash": "sha256-vfm3v9VuQC9IXvpk7SQpsk4I5HhFY8VkN1AAOaPJPNk=",
          "cache": "force-cache"
        }
      ],
      "fil": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.7e19hggyb7.wasm",
          "hash": "sha256-sR//gDKaZNnQJjz6OSeWOs/RWlKxlBjo4GhLCi4ReUQ=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.vqka7mp8o3.wasm",
          "hash": "sha256-h5ZzJnOwtB9LAggER6CrZJ/WVNv+SYqcz+1hVlOLkf8=",
          "cache": "force-cache"
        }
      ],
      "fr": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.xkld73c32p.wasm",
          "hash": "sha256-gYGi3mhqtbwbW1hCOazFBj0sLKMGzSWEvSX4FJRRESI=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.driv5nrdj9.wasm",
          "hash": "sha256-uUFCGRiCYGtfL+cdfjGckmDgBU9J6AwF2CsIcNt4D2Q=",
          "cache": "force-cache"
        }
      ],
      "he": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.ifsqwknkt6.wasm",
          "hash": "sha256-ko2nMyNvibCT5o/i6nXt82GMnUpixpl6d3cvy426x9g=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.sdassh80rw.wasm",
          "hash": "sha256-kCP6XCXiA5tPyp+6XCFkIyJT35y738IFpY44c1TyGmU=",
          "cache": "force-cache"
        }
      ],
      "hr-HR": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.p7pewtst1a.wasm",
          "hash": "sha256-JSs/WxG4rUZqPGdOVmh44LxLUZ/i24ki13RGX8tLxlk=",
          "cache": "force-cache"
        }
      ],
      "hr": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.79hbyyyap5.wasm",
          "hash": "sha256-G/akfl1X/GB9Mb8i2BZnfD08kij59xQCmXLumknmByg=",
          "cache": "force-cache"
        }
      ],
      "hu": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.7xaixct9el.wasm",
          "hash": "sha256-NXfueIkeEPC7fzoRK6R6ExQRdreyKCLtXT5PsZctFPA=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.okn3lsgxjn.wasm",
          "hash": "sha256-GP/8cMJhiJ509Tw7SYoDlAyCzOZ7MbSdCdQWrIX9uwc=",
          "cache": "force-cache"
        }
      ],
      "hy": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.7a9l838cmp.wasm",
          "hash": "sha256-P5Zpggf/xI57TXFVFjkXYUob5m0CDKfR9NzdqJB+Mpc=",
          "cache": "force-cache"
        }
      ],
      "id": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.0u1xmyvx8i.wasm",
          "hash": "sha256-iFXOuoV6Gjp306xvZErmvV7Nvs7sHlibubQ5Aq25Acs=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.0mlg7fnpyt.wasm",
          "hash": "sha256-aISzTl/g+as3URJV7MWO9tIzkzzeYuXE3OARA4pDK8E=",
          "cache": "force-cache"
        }
      ],
      "is": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.qd8nyryyy8.wasm",
          "hash": "sha256-Lti9XwVicL80hDSn7vS68If3WSyDXxLpzuCGUPaTNDY=",
          "cache": "force-cache"
        }
      ],
      "it": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.ao88to7rf0.wasm",
          "hash": "sha256-6qoFkb+Lagk3dDD5fdo16j8czanZIt1xysPJNAEcy10=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.kw442mq3sr.wasm",
          "hash": "sha256-1KvKoDRd7VBz2eYKrDftD7MTVkT/sD58zwHnOn1Xmrc=",
          "cache": "force-cache"
        }
      ],
      "ja": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.ljilqzpin6.wasm",
          "hash": "sha256-ISfmPOPRgmhy5g9SqCIOb/R6jWSDRArDGOHSlekxXq8=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.ug14v28xl0.wasm",
          "hash": "sha256-bmeGWBpZc85Q4piQzZ6Z1+HDZyPaJGc8NAZU1X23IEY=",
          "cache": "force-cache"
        }
      ],
      "kk-KZ": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.i9bx2ntk54.wasm",
          "hash": "sha256-unppNUJwNs/XS5zBPK+yCRBAGXZJAuxF3c3shJxAs0k=",
          "cache": "force-cache"
        }
      ],
      "ko": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.xi8qttippi.wasm",
          "hash": "sha256-VyHdsZ/qvSbz7oPodZOqnt0AafVfKrL+ZfoJ4v7vIC4=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.cgvrbmrqo6.wasm",
          "hash": "sha256-/AqhFLBcqh5zrMTo7xk8zFwwbctaNgYDLhxc6B9Nb9o=",
          "cache": "force-cache"
        }
      ],
      "ku": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.rlhy18aq1d.wasm",
          "hash": "sha256-n25FzL3DiK9KQeh3QdxjBjVCcyy8B0w8xoPNokSK88o=",
          "cache": "force-cache"
        }
      ],
      "lb": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.l93eyypep6.wasm",
          "hash": "sha256-CUJcgzDb3vNcG8okWiiD0vMo0Jjld3Ze8HoisItQEk0=",
          "cache": "force-cache"
        }
      ],
      "lt": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.pixmtgky9p.wasm",
          "hash": "sha256-MZAAQavd7L0/NMfzo9H4KMc0Ox+98QiBUOyqm8pHTHg=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.y70fg5qe35.wasm",
          "hash": "sha256-3hKQ1/SqTa4z4tSUTw92rMzgKl/m1ewnx4SzzNOWCdA=",
          "cache": "force-cache"
        }
      ],
      "lv-LV": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.8e0o6qm42n.wasm",
          "hash": "sha256-ABpuD3n/fIylE1P6L1bZp2Q2QSKyrFWzumpCPNZxKDY=",
          "cache": "force-cache"
        }
      ],
      "lv": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.4cf66el357.wasm",
          "hash": "sha256-JGG7xk53lYochMhP9aFpzO86q3KGhRD6mPSYdO3UWpA=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.i2m0ic11pr.wasm",
          "hash": "sha256-usEPNxDzMspCrqwaGGwGCARbEJ7Atf92zF3nDGjXWzM=",
          "cache": "force-cache"
        }
      ],
      "ms-MY": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.djhh4nwhqn.wasm",
          "hash": "sha256-9wyemnhixyKCcMe4jm3cTBrvFZGmgCL0GuTH9FLpHoY=",
          "cache": "force-cache"
        }
      ],
      "ms": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.1vyxw0l4i9.wasm",
          "hash": "sha256-Q2H47JdHdAmLY7xA12/2ovKmvflDTZZS+lCQ/Lkv9GI=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.wd2re9palp.wasm",
          "hash": "sha256-1OZJrf5gxqVoFP1oprvf9Iy3L3v+7XauxUEvtNu5r+g=",
          "cache": "force-cache"
        }
      ],
      "mt": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.c3914s2kux.wasm",
          "hash": "sha256-SHguSReE76sGRlDosgWydmNxR+gcCH7/EDfHeKYuNkY=",
          "cache": "force-cache"
        }
      ],
      "nb": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.tnv7qd54or.wasm",
          "hash": "sha256-CZoSy5rQiTYKR3lnTdkEHFEwAr7eTm364PuJYrdhNUo=",
          "cache": "force-cache"
        }
      ],
      "nl": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.1m0adf1oi2.wasm",
          "hash": "sha256-ZwUdyyalTFXZDMmIfTLWzcXTREzwwnQTxfk29CSLB44=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.i60ders4k4.wasm",
          "hash": "sha256-1uPN7KLGA5j45XG0Y0UrVZLwR3ShNpUlcCzAoSoEYv0=",
          "cache": "force-cache"
        }
      ],
      "no": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.sfh6ay7lmc.wasm",
          "hash": "sha256-OKCmss6VT1XQKge9mZtiqxlhlkbiDRp/E3pZWrLqUsQ=",
          "cache": "force-cache"
        }
      ],
      "pl": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.g594rjfh9o.wasm",
          "hash": "sha256-VF7epIe87z9jPgXCoZmgqHN3CTPwptvqCC/MfbwEltM=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.xhy2ebu8f5.wasm",
          "hash": "sha256-JdVW1JycBkY2sg/lPXS2xL+DkkWoZEivUwwhL0B33WY=",
          "cache": "force-cache"
        }
      ],
      "pt-BR": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.uyfu5odncn.wasm",
          "hash": "sha256-qj5X6h5kbS+JExp6KXZcRWCoGIb8eEZP2tswYbiSL6M=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.14ey4bf628.wasm",
          "hash": "sha256-D4Qy1/J8Zzmdk2C0UqqY9GEKsI3U+DGlH40sWKMrT2k=",
          "cache": "force-cache"
        }
      ],
      "pt": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.dw4kbd51rr.wasm",
          "hash": "sha256-M9sccPq3ilfPy7yvr8pELdEYty3NaEAwRkWuiZumA9E=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.r7lddy70s9.wasm",
          "hash": "sha256-pxEqPSVpvCU/HnEpbyCZV8VaxFY2F/oujulEa7bPnNo=",
          "cache": "force-cache"
        }
      ],
      "ro": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.xa07t5n9o5.wasm",
          "hash": "sha256-SR44di54E348X+nZ3RpNNXZKfg4+OMRryZntj62GF+E=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.ok2vk94l93.wasm",
          "hash": "sha256-OAndMJGUUEfGw83PdgKccD5NDf/B5AXG94TqpObA0nM=",
          "cache": "force-cache"
        }
      ],
      "ru": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.wdj6gugi5f.wasm",
          "hash": "sha256-pG/wv+hFOk5HjdU1DpP7OwqitNnEabYpdXaeMjN/zIo=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.9rhlrx5h4w.wasm",
          "hash": "sha256-Jfzzj1sm2fIwPcp5I71cbfBIgaCM5/pKV0IwmsYes9w=",
          "cache": "force-cache"
        }
      ],
      "si-LK": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.tu3i3yv9b1.wasm",
          "hash": "sha256-Bb9FdDajDJQnrdo+vudMAAyuLHkZWykKO4ADjejwbLw=",
          "cache": "force-cache"
        }
      ],
      "sk": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.9x28gy37kc.wasm",
          "hash": "sha256-M3cRUYxxjBuoQdvAKiRy960HrHYlLTr3S4xXC+wJwpU=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.hqyjhz52ua.wasm",
          "hash": "sha256-mSPksur/W6I3D4cziVbtsgMuQKFmfw46MsYdTDgT42c=",
          "cache": "force-cache"
        }
      ],
      "sl": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.e7md3wiry0.wasm",
          "hash": "sha256-VgvTtYI1xHO03SRKw15y/KcjbfYiALd2CeJ30j5u5DE=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.on66m76ubv.wasm",
          "hash": "sha256-NJkvx4CdVS8pch20x4irMPYPS654O2Oakd+xq05Nzrw=",
          "cache": "force-cache"
        }
      ],
      "sr-Latn": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.isqpt7qr6i.wasm",
          "hash": "sha256-4myaT3WO6nE82daRVAX+/Ax6EhCKba4xfcWjTguEnCA=",
          "cache": "force-cache"
        }
      ],
      "sr": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.cjpkl1pv6g.wasm",
          "hash": "sha256-SOfLAfV7TRk9njdTUM85wg9Ea5AgfYsyXwR0P90bZH0=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.h0ogxnr0tl.wasm",
          "hash": "sha256-kQqGiEaHtqkmqLb/Xm06wTmStiaQLJLAHiymKXUaP4M=",
          "cache": "force-cache"
        }
      ],
      "sv": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.f1krlsurya.wasm",
          "hash": "sha256-M2OWg3Aqhl0f1wXwfnh6R1zTEqbWT1hjlH05VeK5puM=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.wc1yuttxcb.wasm",
          "hash": "sha256-oEIfw2hzF8er79uaZ9l7XNeG8V7trdE0smDW6RsBftc=",
          "cache": "force-cache"
        }
      ],
      "tg-TJ": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.r8l3m43579.wasm",
          "hash": "sha256-S2SgodXiSi4KO/w13uKc6gzyjaZ3hY5iIxcskZYn/Ws=",
          "cache": "force-cache"
        }
      ],
      "th": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.zvqrnu3tc9.wasm",
          "hash": "sha256-39/a7nP0xsVlxovvLN7X62PA/TkWqQPaHHBOfJL/F60=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.uu6drkyta3.wasm",
          "hash": "sha256-CnGaFuBpu5XPyQkx135OaNOeBnphpEHfjcpEUA0OK+I=",
          "cache": "force-cache"
        }
      ],
      "tr": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.5d7au0kulq.wasm",
          "hash": "sha256-yeFtvpZsNRdBbQOxTG2ka3TSBG6dMZB5fpXhGIj53CU=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.u1bedehcy9.wasm",
          "hash": "sha256-cmS9rVdZsgkDpdJn2aZDdT4IJAeO4SJK47C8lXaQYgA=",
          "cache": "force-cache"
        }
      ],
      "uk": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.tkorifj7mt.wasm",
          "hash": "sha256-02xTIJd0VS31a2sr9a8wrrop83z9NMNY/zSuGVxJx1E=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.3ppqk8j79f.wasm",
          "hash": "sha256-aVdAb4xwchbI+27M3wPFpTaHbrzora73tuYorbWZDcE=",
          "cache": "force-cache"
        }
      ],
      "uz-Cyrl-UZ": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.a4bspw263u.wasm",
          "hash": "sha256-tv+3utRUf4mDuKv8cchUzw3gNs3u31KLMDKVjsJAcAk=",
          "cache": "force-cache"
        }
      ],
      "uz-Latn-UZ": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.lij0v80ewo.wasm",
          "hash": "sha256-zYE3H5yNbsggkUemc8JhF7+T8jPCwTmJeJkq2jEskWA=",
          "cache": "force-cache"
        }
      ],
      "vi": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.6y6hi0l8mu.wasm",
          "hash": "sha256-kiBK+xb0SkCc9ZQXtFbnqPus6n7auLhxdeT51vbtu5U=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.vnd1no20me.wasm",
          "hash": "sha256-a/JJM1Vnt2lF/2IeCLkEdhEz8DpqE1dK0m8iv2xxzEg=",
          "cache": "force-cache"
        }
      ],
      "zh-CN": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.qs9uwihv5z.wasm",
          "hash": "sha256-5vp7CFKZAFSGQFNtLp5G6jW7GwJRswR66RNZgdz/E7Q=",
          "cache": "force-cache"
        }
      ],
      "zh-Hans": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.gljyib8evy.wasm",
          "hash": "sha256-TAped9//SkL37GmFTKmBUZK/hiLfeBkq0HgXFiSHTfk=",
          "cache": "force-cache"
        }
      ],
      "zh-Hant": [
        {
          "virtualPath": "Humanizer.resources.wasm",
          "name": "Humanizer.resources.99c9jzyifr.wasm",
          "hash": "sha256-s1rynTDQArjoswop0z179XN8VtZaMHYEUlGVMCBfatU=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.c6p53jc0c3.wasm",
          "hash": "sha256-tN1XJmbVt3Rm3GIlOsz8xrZNhFqLY6IQTBZpnr4vNrQ=",
          "cache": "force-cache"
        }
      ],
      "zh": [
        {
          "virtualPath": "osu.Game.Resources.resources.wasm",
          "name": "osu.Game.Resources.resources.cb9o0fg16f.wasm",
          "hash": "sha256-2N49adsiJA6r316roof5Y+5vxTHdH5fX8j3IkfIEPMM=",
          "cache": "force-cache"
        }
      ]
    },
    "libraryInitializers": [
      {
        "name": "_content/Microsoft.DotNet.HotReload.WebAssembly.Browser/Microsoft.DotNet.HotReload.WebAssembly.Browser.99zm1jdh75.lib.module.js"
      }
    ],
    "modulesAfterConfigLoaded": [
      {
        "name": "../_content/Microsoft.DotNet.HotReload.WebAssembly.Browser/Microsoft.DotNet.HotReload.WebAssembly.Browser.99zm1jdh75.lib.module.js"
      }
    ]
  },
  "debugLevel": 0,
  "linkerEnabled": true,
  "globalizationMode": "sharded",
  "extensions": {
    "blazor": {}
  },
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.AspNetCore.Components.Routing.RegexConstraintSupport": false,
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.GC.Server": true,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "Microsoft.AspNetCore.Components.Endpoints.NavigationManager.DisableThrowNavigationException": false
      }
    }
  }
}/*json-end*/);export{gt as default,ft as dotnet,mt as exit};
