// One `laszip` node file to raw records. In a module of its own because the
// decode worker runs it and should not pull the fetch code in with it.

import { VoxelkloudError } from "@voxelkloud/core";
import { decodeLazFile } from "@voxelkloud/wasm-codecs";

export function lazNodeRecords(
  file: Uint8Array,
  stride: number,
  url: string,
): Uint8Array {
  const decoded = decodeLazFile(file);
  try {
    if (decoded.pointSize !== stride) {
      throw new VoxelkloudError(
        "unsupported-point-data",
        `${url} holds ${decoded.pointSize}-byte records but the dataset ` +
          `was opened against ${stride}-byte ones. Every node of an ` +
          `EPT dataset must share one point format.`,
        { url },
      );
    }
    return decoded.points;
  } finally {
    decoded.free();
  }
}
