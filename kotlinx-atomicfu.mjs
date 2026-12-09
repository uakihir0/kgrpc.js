import {
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  toString30pk9tzaqopn as toString,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class atomicfu$TraceBase {
  atomicfu$Trace$append$1(event) {
  }
  atomicfu$Trace$append$2(event1, event2) {
  }
  atomicfu$Trace$append$3(event1, event2, event3) {
  }
  atomicfu$Trace$append$4(event1, event2, event3, event4) {
  }
}
class TraceBase$None extends atomicfu$TraceBase {
  constructor() {
    TraceBase$None$instance = null;
    super();
    TraceBase$None$instance = this;
  }
}
class AtomicRef {
  constructor(value) {
    this.kotlinx$atomicfu$value = value;
  }
  o(_set____db54di) {
    this.kotlinx$atomicfu$value = _set____db54di;
  }
  p() {
    return this.kotlinx$atomicfu$value;
  }
  atomicfu$compareAndSet(expect, update) {
    if (!(this.kotlinx$atomicfu$value === expect))
      return false;
    this.kotlinx$atomicfu$value = update;
    return true;
  }
  atomicfu$getAndSet(value) {
    var oldValue = this.kotlinx$atomicfu$value;
    this.kotlinx$atomicfu$value = value;
    return oldValue;
  }
  toString() {
    return toString(this.kotlinx$atomicfu$value);
  }
}
//endregion
var TraceBase$None$instance;
function TraceBase$None$getInstance() {
  if (TraceBase$None$instance === VOID)
    new TraceBase$None();
  return TraceBase$None$instance;
}
function atomic$ref$1(initial) {
  return atomic$ref$(initial, TraceBase$None$getInstance());
}
function atomic$ref$(initial, trace) {
  trace = trace === VOID ? TraceBase$None$getInstance() : trace;
  return new AtomicRef(initial);
}
//region block: post-declaration
initMetadataForClass(atomicfu$TraceBase, 'TraceBase');
initMetadataForObject(TraceBase$None, 'None');
initMetadataForClass(AtomicRef, 'AtomicRef');
//endregion
//region block: exports
export {
  atomic$ref$1 as atomic$ref$130aurmcwdfdf1,
};
//endregion

//# sourceMappingURL=kotlinx-atomicfu.mjs.map
