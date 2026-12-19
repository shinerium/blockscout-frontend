// SPDX-License-Identifier: LicenseRef-Blockscout

import type {
  ShineriumAccount,
  ShineriumBlockConsensus,
  ShineriumCheckpoint,
  ShineriumControlBlock,
  ShineriumControlBlockDetailed,
  ShineriumEpoch,
  ShineriumEpochDetailed,
  ShineriumEpochProgress,
  ShineriumMetadata,
  ShineriumThroughput,
  ShineriumValidator,
  ShineriumValidatorDetailed,
  ShineriumValidatorEpoch,
} from './types/api';

export const SHINERIUM_ACCOUNT: ShineriumAccount = {
  account_key: {
    policy: 'required',
    scheme: { id: 32, name: 'FN-DSA-512 (pre-standard)' },
    version: 1,
    changed_at_block: 0,
    key_hash: '0x5c7ddae5401b6e3a9c166009009ff49ed2317a986c9643a10376c9f93fd6cad2',
    verifiable: true,
  },
  vesting: {
    locked_until: '2032-10-14T15:30:00Z',
    wholly_locked: false,
    locked: '7990000000000000000000000',
    spendable: '10000000000000000000000',
    vested: '0',
    next_vest: '2028-12-04T15:30:00Z',
    record: {
      amount: '7990000000000000000000000',
      start: '2028-11-04T15:30:00Z',
      cliff: '2028-11-04T15:30:00Z',
      end: '2032-10-14T15:30:00Z',
      step: 2592000,
      pool: true,
    },
  },
};

export const SHINERIUM_EPOCH: ShineriumEpoch = {
  number: 287,
  control_block_hash: '0xb12eb66cc51f43c2b794a8d8f6a01f907f336cc2711577acf9fdb1cbc73f7f19',
  committee_hash: '0x3f0c7fde01d44fc6de342ac29d65391ed19775829a8ef8501d48e8ecf6f805af',
  started_at: '2026-11-06T15:28:11.000000Z',
  ended_at: '2026-11-06T15:38:11.000000Z',
  carrier_block_number: 3507,
  first_block_number: 3508,
  end_block_number: 3510,
  members_count: 7,
  qcs: 2,
  signed: 14,
  absent_kept: 0,
  joined_count: 0,
  joined_seal: null,
  removed_count: 0,
  is_current: false,
};

export const SHINERIUM_CHECKPOINT: ShineriumCheckpoint = {
  checkpoint: '1146030:0xb5814956101f749813b2e1e7f20932c003ed5f5644077fa9ea6173d304cc6557:1795968362',
  number: 1146030,
  hash: '0xb5814956101f749813b2e1e7f20932c003ed5f5644077fa9ea6173d304cc6557',
  time: 1795968362,
  timestamp: '2026-11-29T16:06:02Z',
  epoch: 4819,
  is_indexed: true,
  genesis_hash: '0xdd7d014c4f3d1c3a7a3c4b5f6e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6fe750',
};

export const SHINERIUM_EPOCH_PROGRESS: ShineriumEpochProgress = {
  number: 2786,
  started_at: '2026-11-22T19:51:13.000000Z',
  ended_at: null,
  carrier_block_number: 171097,
  is_stored: true,
  latest_block: { number: 171300, timestamp: '2026-11-22T19:52:48.000000Z' },
  blocks: 203,
  max_blocks: 512,
  seconds: 95,
  max_seconds: 600,
  progress: 0.3965,
};

export const SHINERIUM_THROUGHPUT: ShineriumThroughput = {
  block_number: 171300,
  block_timestamp: '2026-11-22T19:52:48.000000Z',
  is_stale: false,
  minute: { seconds: 60, blocks: 138, transactions: 447, tps: 7.45 },
  ten_seconds: { seconds: 10, blocks: 23, transactions: 60, tps: 6 },
};

export const SHINERIUM_EPOCH_DETAILED: ShineriumEpochDetailed = {
  ...SHINERIUM_EPOCH,
  next_first: 1,
  members: [
    {
      index: 0,
      identity: '0x7a8c7e56b6d2741a685511134b3e7e44c7a044784566e2c84e91816a730ea791',
      ed_address_hash: '0x62adbfea805c0baf48b88a9e8c011dae7e450765',
      name: 'SCM01',
      coinbase_hash: '0x0b5f7268a8081e9b871c902b3bd968443b3fa173',
      pq_key_hash: '0xf985fb7c937d6d126f35ab9a07e2bb848ab90aa8760e1ee66cfe3640d383f3b1',
      location: { country: 'CA', region: 'Quebec', asn: 16276, source: 'declared' },
      signed: 2,
      correlated: 0,
      credited: 2,
      slow: 0,
      removal: null,
      reward: '15219100281300000000',
    },
  ],
  joined: [],
};

export const SHINERIUM_VALIDATOR: ShineriumValidator = {
  identity: '0x7a8c7e56b6d2741a685511134b3e7e44c7a044784566e2c84e91816a730ea791',
  ed_address_hash: '0x62adbfea805c0baf48b88a9e8c011dae7e450765',
  name: 'SCM01',
  status: 'active',
  genesis: true,
  amount: '100000000000000000000000',
  is_member: true,
  epochs: 288,
  first_epoch: 0,
  last_epoch: 287,
  signed: 574,
  qcs: 574,
  rewards_total: '4383100000000000000000',
  rewards_count: 287,
  location: { country: 'CA', region: 'Quebec', asn: 16276, source: 'declared' },
  location_epoch: 287,
};

export const SHINERIUM_VALIDATOR_DETAILED: ShineriumValidatorDetailed = {
  ...SHINERIUM_VALIDATOR,
  bond_owner_hash: '0xb67a9585b0d8b6d3b1b8e7e5a2a9d6f1c3e4b5a6',
  refund_address_hash: '0xb67a9585b0d8b6d3b1b8e7e5a2a9d6f1c3e4b5a6',
  bls_hash: '0x5c7ddae5401b6e3a9c166009009ff49ed2317a986c9643a10376c9f93fd6cad2',
  pq_hash: '0xf985fb7c937d6d126f35ab9a07e2bb848ab90aa8760e1ee66cfe3640d383f3b1',
  active_at: 0,
  exiting: false,
  release_at: null,
  forced_exit: false,
  required: '100000000000000000000000',
  shortfall: '0',
  penalty: null,
  penalty_box: null,
  bond_block_number: 3510,
};

export const SHINERIUM_VALIDATOR_EPOCH: ShineriumValidatorEpoch = {
  epoch_number: 287,
  index: 0,
  started_at: '2026-11-06T15:28:11.000000Z',
  ended_at: '2026-11-06T15:38:11.000000Z',
  signed: 2,
  qcs: 2,
  correlated: 0,
  credited: 2,
  slow: 0,
  removal: null,
  reward: '15219100281300000000',
};

export const SHINERIUM_BLOCK_CONSENSUS: ShineriumBlockConsensus = {
  epoch: 287,
  view: 4106,
  proposer: {
    index: 1,
    identity: '0xccc31774059cb9bb8b667e3693d31052f555e6328b18f73c79ac862b78530a18',
    ed_address_hash: '0x9434c7b49e217ba9a65c427b8de9cff2c77fde80',
    name: null,
  },
  justify: null,
  certificate: null,
};

export const SHINERIUM_CONTROL_BLOCK: ShineriumControlBlock = {
  number: 8391,
  hash: '0x2ad4426aab3587710d91a074e116ed08a18a340993b3ee69bc246f67edd7c1f6',
  timestamp: '2026-12-14T18:32:26.000000Z',
  carrier_block_number: 2838678,
  committee_hash: '0xb78db5a16f92f18c75e139583b41b5c4ee18a3a58d582683f76e4c5da8f48b01',
  committee_size: 7,
  ended_epoch: {
    number: 8390,
    first_block_number: 2838167,
    qcs: 511,
    signed: 3577,
    absent_kept: 0,
    joined_count: 0,
    removed_count: 0,
  },
};

export const SHINERIUM_CONTROL_BLOCK_DETAILED: ShineriumControlBlockDetailed = {
  ...SHINERIUM_CONTROL_BLOCK,
  parent_hash: '0x7b0e6a5bfa7d4e1d8a9c2c3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a',
  qualification_difficulty: '1024',
  poq_miner_hash: null,
  ending_committee: [
    {
      index: 0,
      identity: '0x7a8c7e56b6d2741a685511134b3e7e44c7a044784566e2c84e91816a730ea791',
      ed_address_hash: '0x62adbfea805c0baf48b88a9e8c011dae7e450765',
      name: 'SCM01',
      signed: 511,
      correlated: 0,
      credited: 511,
      removal: null,
    },
  ],
  seated_committee: [
    {
      index: 0,
      identity: '0x7a8c7e56b6d2741a685511134b3e7e44c7a044784566e2c84e91816a730ea791',
      ed_address_hash: '0x62adbfea805c0baf48b88a9e8c011dae7e450765',
      name: 'SCM01',
      slow: 0,
      missed_by: 0,
      is_joined: false,
    },
  ],
  joined: [],
  raw: { number: '0x20c7' },
};

export const SHINERIUM_METADATA: ShineriumMetadata = {
  metadata_hash: '0x37e7dbb1f631d894bd75930267f12765298ead5e3db586823fee2867a403efbe',
  transactions_count: 1,
  first_transaction: {
    hash: '0xd30d0a2f942cf8b5323f4e80cad0f959738cf3218e9b9340c06a74b5104c5ed5',
    block_number: 144359,
    timestamp: '2026-11-22T14:04:51.000000Z',
  },
  read_from_node: true,
  metadata: {
    ipfs: 'Qm7HvQPGYim878Ykzg94cEgw4T8SCh1M5YtteqxwT3i2yv',
    url: 'https://docs.example.org/buvjnn/24c17771903c3351',
    note: 'Delivery of order 186742',
    device_id: 'c7352bc3-3901-424e-836e-9b831e7fc0e7',
    server: 'https://erp.example.org/r2',
    off_chain_key: 'order-186742',
    location: null,
    origin_app: null,
    source_system: null,
  },
  identity: null,
  security: null,
  iso20022: null,
};
