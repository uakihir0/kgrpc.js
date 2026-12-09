import {
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  isNaNymqb93xtq8w8 as isNaN_0,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toString1pkumu07cwy4m as toString,
} from './kotlin-kotlin-stdlib.mjs';
import { atomic$ref$130aurmcwdfdf1 as atomic$ref$1 } from './kotlinx-atomicfu.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class Js {
  toString() {
    return 'Js';
  }
}
class engines$Node {
  constructor(entry, next) {
    this.s_1 = entry;
    this.t_1 = next;
  }
}
class engines {
  constructor() {
    engines$instance = this;
    this.q_1 = atomic$ref$1(null);
  }
  r(item) {
    this.u(item, 1.0);
  }
  u(item, priority) {
    $l$loop: while (true) {
      var current = this.q_1.kotlinx$atomicfu$value;
      var new_0 = new engines$Node(new EngineEntry(item, priority), current);
      if (this.q_1.atomicfu$compareAndSet(current, new_0))
        break $l$loop;
    }
  }
}
class EngineEntry {
  constructor(factory, priority) {
    priority = priority === VOID ? 1.0 : priority;
    this.v_1 = factory;
    this.w_1 = priority;
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(this.w_1)) {
      var message = 'Priority cannot be NaN';
      throw IllegalArgumentException.h(toString(message));
    }
  }
}
//endregion
var DelegatedCall$static_init_state;
var HttpClientCall$static_init_state;
var SavedHttpCall$static_init_state;
var properties_initialized_HttpClientEngine_kt_5uiebb;
var properties_initialized_HttpClientEngineCapability_kt_qarzcf;
var KtorCallContextElement$static_init_state;
var properties_initialized_Utils_kt_xvi83j;
var properties_initialized_BodyProgress_kt_pmfrhr;
var properties_initialized_DefaultRequest_kt_au5efk;
var properties_initialized_DefaultResponseValidation_kt_akvzqt;
var properties_initialized_DefaultTransform_kt_ossax9;
var properties_initialized_HttpCallValidator_kt_xrx49w;
var properties_initialized_HttpClientPlugin_kt_p98320;
var properties_initialized_HttpPlainText_kt_2nx4ox;
var properties_initialized_HttpRedirect_kt_klj746;
var properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
var properties_initialized_HttpRequestRetry_kt_jcpv6l;
var HttpSend$static_init_state;
var HttpTimeoutConfig$static_init_state;
var properties_initialized_HttpTimeout_kt_9oyjbd;
var properties_initialized_SaveBody_kt_hzvee7;
var properties_initialized_UserAgent_kt_pu3g16;
var properties_initialized_HttpCache_kt_wph2h6;
var properties_initialized_HttpCacheStorage_kt_bvj7s3;
var properties_initialized_HttpCookies_kt_8twc09;
var properties_initialized_ResponseObserver_kt_f8skbd;
var properties_initialized_SSE_kt_scp42z;
var properties_initialized_SSEBufferPolicy_kt_up6r5l;
var properties_initialized_builders_kt_nukecm;
var WebSockets$static_init_state;
var properties_initialized_WebSockets_kt_2t2hw2;
var properties_initialized_HttpRequest_kt_zh09pz;
var HttpRequestPipeline$static_init_state;
var HttpSendPipeline$static_init_state;
var properties_initialized_RequestBody_kt_agyv1b;
var properties_initialized_FormDataContent_kt_w3e0rf;
var HttpReceivePipeline$static_init_state;
var HttpResponsePipeline$static_init_state;
var properties_initialized_ClientEvents_kt_rdee4m;
var properties_initialized_HeadersUtils_kt_8c3zal;
var FetchOptions$static_init_state;
function get_initHook() {
  return initHook;
}
var initHook;
var Js$instance;
function initHook$init$() {
  engines$getInstance().r(Js$instance);
  return Unit$instance;
}
var engines$instance;
function engines$getInstance() {
  if (engines$instance === VOID)
    new engines();
  return engines$instance;
}
var useEngineDispatcher;
var properties_initialized_HttpClient_web_kt_zbb0cl;
//region block: post-declaration
initMetadataForObject(Js, 'Js');
initMetadataForClass(engines$Node, 'Node');
initMetadataForObject(engines, 'engines');
initMetadataForClass(EngineEntry, 'EngineEntry');
//endregion
//region block: init
DelegatedCall$static_init_state = 1;
HttpClientCall$static_init_state = 1;
SavedHttpCall$static_init_state = 1;
properties_initialized_HttpClientEngine_kt_5uiebb = 1;
properties_initialized_HttpClientEngineCapability_kt_qarzcf = 1;
KtorCallContextElement$static_init_state = 1;
properties_initialized_Utils_kt_xvi83j = 1;
properties_initialized_BodyProgress_kt_pmfrhr = 1;
properties_initialized_DefaultRequest_kt_au5efk = 1;
properties_initialized_DefaultResponseValidation_kt_akvzqt = 1;
properties_initialized_DefaultTransform_kt_ossax9 = 1;
properties_initialized_HttpCallValidator_kt_xrx49w = 1;
properties_initialized_HttpClientPlugin_kt_p98320 = 1;
properties_initialized_HttpPlainText_kt_2nx4ox = 1;
properties_initialized_HttpRedirect_kt_klj746 = 1;
properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 1;
properties_initialized_HttpRequestRetry_kt_jcpv6l = 1;
HttpSend$static_init_state = 1;
HttpTimeoutConfig$static_init_state = 1;
properties_initialized_HttpTimeout_kt_9oyjbd = 1;
properties_initialized_SaveBody_kt_hzvee7 = 1;
properties_initialized_UserAgent_kt_pu3g16 = 1;
properties_initialized_HttpCache_kt_wph2h6 = 1;
properties_initialized_HttpCacheStorage_kt_bvj7s3 = 1;
properties_initialized_HttpCookies_kt_8twc09 = 1;
properties_initialized_ResponseObserver_kt_f8skbd = 1;
properties_initialized_SSE_kt_scp42z = 1;
properties_initialized_SSEBufferPolicy_kt_up6r5l = 1;
properties_initialized_builders_kt_nukecm = 1;
WebSockets$static_init_state = 1;
properties_initialized_WebSockets_kt_2t2hw2 = 1;
properties_initialized_HttpRequest_kt_zh09pz = 1;
HttpRequestPipeline$static_init_state = 1;
HttpSendPipeline$static_init_state = 1;
properties_initialized_RequestBody_kt_agyv1b = 1;
properties_initialized_FormDataContent_kt_w3e0rf = 1;
HttpReceivePipeline$static_init_state = 1;
HttpResponsePipeline$static_init_state = 1;
properties_initialized_ClientEvents_kt_rdee4m = 1;
properties_initialized_HeadersUtils_kt_8c3zal = 1;
FetchOptions$static_init_state = 1;
Js$instance = new Js();
useEngineDispatcher = true;
properties_initialized_HttpClient_web_kt_zbb0cl = 1;
//endregion
//region block: eager init
initHook = initHook$init$();
//endregion
//region block: exports
var initHook_0 = {get: get_initHook};
export {
  initHook_0 as initHook,
};
//endregion

//# sourceMappingURL=ktor-ktor-client-core.mjs.map
