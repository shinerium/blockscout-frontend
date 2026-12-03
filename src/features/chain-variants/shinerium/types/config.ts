// SPDX-License-Identifier: LicenseRef-Blockscout

export interface ShineriumReleaseKey {
  readonly name: string;
  readonly fingerprint: string;
}

export interface ShineriumWalletRelease {
  readonly version: string;
  readonly date: string;
  readonly sha256sums_hash: string;
  readonly keys: Array<ShineriumReleaseKey>;
}

export interface ShineriumNodeRelease {
  readonly version: string;
  readonly sequence: number;
  readonly released: string;
  readonly update_url: string;
  readonly signature_namespace: string;
  readonly keys: Array<ShineriumReleaseKey>;
}
