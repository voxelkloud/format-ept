// An EPT `laszip` node, decoded off the main thread.
//
// Each node is a whole `.laz` file, so there is nothing to set up beyond the
// codec itself. The pool that feeds this is in `@voxelkloud/format-las`.

/// <reference lib="webworker" />

import { serveLasDecode } from "@voxelkloud/format-las";
import { initLazCodec } from "@voxelkloud/wasm-codecs";
import { lazNodeRecords } from "./laz-node.js";

serveLasDecode<undefined, string>(async () => {
  await initLazCodec();
  return (file, _node, url, plan) => ({
    records: lazNodeRecords(file, plan.stride, url),
  });
});
