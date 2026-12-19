// SPDX-License-Identifier: LicenseRef-Blockscout

export interface ShineriumPqScheme {
  readonly id: number;
  readonly name: string;
}

export interface ShineriumBlock {
  readonly block_type: string | null;
  readonly control_block_number: number | null;
  readonly control_block_hash: string | null;
  readonly reward: string | null;
  readonly total_supply: string | null;
  readonly block_access_list_hash: string | null;
  readonly poq_miner_hash: string | null;
  readonly anchor_chain_hash: string | null;
  readonly epoch: number | null;
  readonly view: number | null;
  readonly justify: ShineriumBlockJustify | null;
}

export interface ShineriumBlockJustify {
  readonly epoch: number;
  readonly view: number;
  readonly scheme: number;
  readonly signers_count: number;
}

export interface ShineriumOperation {
  readonly contract: string;
  readonly code: number;
  readonly name: string | null;
  readonly identity: string | null;
  readonly proposal: number | null;
  readonly kind: string | null;
  readonly choice: string | null;
  readonly scheme: ShineriumPqScheme | null;
  readonly policy: string | null;
  readonly binary: string | null;
  readonly version: number | null;
}

export interface ShineriumTransaction {
  readonly version: number | null;
  readonly form: string | null;
  readonly pq_scheme: ShineriumPqScheme | null;
  readonly pq_sender_hash: string | null;
  readonly metadata_hash: string | null;
  readonly operation: ShineriumOperation | null;
}

export interface ShineriumWithdrawal {
  readonly reward_type: string | null;
  readonly validator_hash: string | null;
}

export interface ShineriumAccountKey {
  readonly policy: string;
  readonly scheme: ShineriumPqScheme | null;
  readonly version: number;
  readonly changed_at_block: number;
  readonly key_hash: string | null;
  readonly verifiable: boolean;
}

export interface ShineriumVestingRecord {
  readonly amount: string;
  readonly start: string | null;
  readonly cliff: string | null;
  readonly end: string | null;
  readonly step: number;
  readonly pool: boolean;
}

export interface ShineriumVesting {
  readonly locked_until: string | null;
  readonly wholly_locked: boolean;
  readonly locked: string | null;
  readonly spendable: string | null;
  readonly vested: string | null;
  readonly next_vest: string | null;
  readonly record: ShineriumVestingRecord | null;
}

export interface ShineriumAccount {
  readonly account_key: ShineriumAccountKey | null;
  readonly vesting: ShineriumVesting | null;
}

export type ShineriumLocation = Readonly<Record<string, unknown>>;

export interface ShineriumRemoval {
  readonly code: number;
  readonly name: string | null;
}

export interface ShineriumEpoch {
  readonly number: number;
  readonly control_block_hash: string;
  readonly committee_hash: string | null;
  readonly started_at: string;
  readonly ended_at: string | null;
  readonly carrier_block_number: number | null;
  readonly first_block_number: number;
  readonly end_block_number: number | null;
  readonly members_count: number;
  readonly qcs: number | null;
  readonly signed: number | null;
  readonly absent_kept: number | null;
  readonly joined_count: number | null;
  readonly joined_seal: ShineriumJoinedSeal | null;
  readonly removed_count: number | null;
  readonly is_current: boolean;
}

export interface ShineriumJoinedSeal {
  readonly nonce: string;
  readonly porc_generation: number;
  readonly porc_version: number;
  readonly tier: string | null;
}

export interface ShineriumCheckpoint {
  readonly checkpoint: string;
  readonly number: number;
  readonly hash: string;
  readonly time: number;
  readonly timestamp: string;
  readonly epoch: number | null;
  readonly is_indexed: boolean;
  readonly genesis_hash: string | null;
}

export interface ShineriumThroughputWindow {
  readonly seconds: number;
  readonly blocks: number;
  readonly transactions: number;
  readonly tps: number;
}

export interface ShineriumThroughput {
  readonly block_number: number;
  readonly block_timestamp: string;
  readonly is_stale: boolean;
  readonly minute: ShineriumThroughputWindow;
  readonly ten_seconds: ShineriumThroughputWindow;
}

export interface ShineriumEpochProgress {
  readonly number: number;
  readonly started_at: string;
  readonly ended_at: string | null;
  readonly carrier_block_number: number | null;
  readonly is_stored: boolean;
  readonly latest_block: {
    readonly number: number;
    readonly timestamp: string;
  };
  readonly blocks: number;
  readonly max_blocks: number;
  readonly seconds: number;
  readonly max_seconds: number;
  readonly progress: number;
}

export interface ShineriumRecordFigures {
  readonly correlated: number | null;
  readonly credited: number | null;
  readonly slow: number | null;
}

export interface ShineriumEpochMember extends ShineriumRecordFigures {
  readonly index: number;
  readonly identity: string;
  readonly ed_address_hash: string;
  readonly name: string | null;
  readonly coinbase_hash: string | null;
  readonly pq_key_hash: string | null;
  readonly location: ShineriumLocation | null;
  readonly signed: number | null;
  readonly removal: ShineriumRemoval | null;
  readonly reward: string | null;
}

export interface ShineriumJoinedNode {
  readonly identity: string | null;
  readonly ed_address_hash: string | null;
  readonly coinbase_hash: string | null;
  readonly pq_key_hash: string | null;
  readonly location: ShineriumLocation | null;
}

export interface ShineriumEpochDetailed extends ShineriumEpoch {
  readonly next_first: number | null;
  readonly members: Array<ShineriumEpochMember>;
  readonly joined: Array<ShineriumJoinedNode> | null;
}

export interface ShineriumEpochsResponse {
  readonly items: Array<ShineriumEpoch>;
  readonly next_page_params: { readonly number: number } | null;
}

export interface ShineriumValidator {
  readonly identity: string;
  readonly ed_address_hash: string;
  readonly name: string | null;
  readonly status: string | null;
  readonly genesis: boolean | null;
  readonly amount: string | null;
  readonly is_member: boolean;
  readonly epochs: number;
  readonly first_epoch: number | null;
  readonly last_epoch: number | null;
  readonly signed: number | null;
  readonly qcs: number | null;
  readonly rewards_total: string | null;
  readonly rewards_count: number;
  readonly location: ShineriumLocation | null;
  readonly location_epoch: number | null;
}

export interface ShineriumPenalty {
  readonly reason: string | null;
  readonly active: boolean | null;
  readonly awaiting_removal: boolean | null;
  readonly until: string | null;
  readonly requires_rebond: boolean | null;
}

export interface ShineriumPenaltyBox {
  readonly seat_from: number | null;
  readonly since: number | null;
  readonly strikes: number | null;
  readonly reason: number | null;
  readonly reason_name: string | null;
  readonly active: boolean | null;
  readonly epochs_left: number | null;
}

export interface ShineriumValidatorDetailed extends ShineriumValidator {
  readonly bond_owner_hash: string | null;
  readonly refund_address_hash: string | null;
  readonly bls_hash: string | null;
  readonly pq_hash: string | null;
  readonly active_at: number | null;
  readonly exiting: boolean | null;
  readonly release_at: string | null;
  readonly forced_exit: boolean | null;
  readonly required: string | null;
  readonly shortfall: string | null;
  readonly penalty: ShineriumPenalty | null;
  readonly penalty_box: ShineriumPenaltyBox | null;
  readonly bond_block_number: number | null;
}

export interface ShineriumValidatorsResponse {
  readonly items: Array<ShineriumValidator>;
  readonly next_page_params: null;
}

export interface ShineriumValidatorEpoch extends ShineriumRecordFigures {
  readonly epoch_number: number;
  readonly index: number;
  readonly started_at: string;
  readonly ended_at: string | null;
  readonly signed: number | null;
  readonly qcs: number | null;
  readonly removal: ShineriumRemoval | null;
  readonly reward: string | null;
}

export interface ShineriumValidatorEpochsResponse {
  readonly items: Array<ShineriumValidatorEpoch>;
  readonly next_page_params: { readonly number: number } | null;
}

export interface ShineriumCertificateSigner {
  readonly index: number;
  readonly identity: string | null;
  readonly ed_address_hash: string | null;
  readonly name: string | null;
}

export interface ShineriumCertificate {
  readonly certified_block_number: number;
  readonly certified_block_hash: string;
  readonly carried_by_block_number: number;
  readonly carried_by_block_hash: string;
  readonly epoch: number | null;
  readonly view: number | null;
  readonly scheme: { readonly id: number | null; readonly name: string | null };
  readonly committee_size: number | null;
  readonly signers: Array<ShineriumCertificateSigner>;
}

export interface ShineriumBlockConsensus {
  readonly epoch: number | null;
  readonly view: number | null;
  readonly proposer: ShineriumCertificateSigner | null;
  readonly justify: ShineriumCertificate | null;
  readonly certificate: ShineriumCertificate | null;
}

export interface ShineriumControlBlockEndedEpoch {
  readonly number: number;
  readonly first_block_number: number;
  readonly qcs: number | null;
  readonly signed: number | null;
  readonly absent_kept: number | null;
  readonly joined_count: number | null;
  readonly removed_count: number | null;
}

export interface ShineriumControlBlock {
  readonly number: number;
  readonly hash: string;
  readonly timestamp: string;
  readonly carrier_block_number: number | null;
  readonly committee_hash: string | null;
  readonly committee_size: number;
  readonly ended_epoch: ShineriumControlBlockEndedEpoch | null;
}

export interface ShineriumControlBlocksResponse {
  readonly items: Array<ShineriumControlBlock>;
  readonly next_page_params: { readonly number: number } | null;
}

interface ShineriumControlBlockMember {
  readonly index: number;
  readonly identity: string;
  readonly ed_address_hash: string;
  readonly name: string | null;
}

export interface ShineriumControlBlockEndingMember extends ShineriumControlBlockMember {
  readonly signed: number | null;
  readonly correlated: number | null;
  readonly credited: number | null;
  readonly removal: ShineriumRemoval | null;
}

export interface ShineriumControlBlockSeatedMember extends ShineriumControlBlockMember {
  readonly slow: number | null;
  readonly missed_by: number | null;
  readonly is_joined: boolean;
}

// parent_hash, qualification_difficulty, poq_miner_hash and missed_by come from the node's JSON (raw), null without it.
export interface ShineriumControlBlockDetailed extends ShineriumControlBlock {
  readonly parent_hash: string | null;
  readonly qualification_difficulty: string | null;
  readonly poq_miner_hash: string | null;
  readonly ending_committee: Array<ShineriumControlBlockEndingMember>;
  readonly seated_committee: Array<ShineriumControlBlockSeatedMember>;
  readonly joined: Array<ShineriumJoinedNode> | null;
  readonly raw: Record<string, unknown> | null;
}

export interface ShineriumMetadataReferences {
  readonly ipfs: string | null;
  readonly url: string | null;
  readonly note: string | null;
  readonly device_id: string | null;
  readonly server: string | null;
  readonly off_chain_key: string | null;
  readonly location: string | null;
  readonly origin_app: string | null;
  readonly source_system: string | null;
}

export interface ShineriumMetadataIdentity {
  readonly type: string | null;
  readonly did: string | null;
  readonly vc: string | null;
  readonly biometric_hash: string | null;
  readonly id_proof_cid: string | null;
}

export interface ShineriumMetadataSecurity {
  readonly hash_proof: string | null;
  readonly pub_key_proof: string | null;
  readonly encryption_key: string | null;
  readonly verification_key: string | null;
  readonly attestation: string | null;
}

export interface ShineriumMetadataIso20022 {
  readonly type: string | null;
  readonly tx_type: string | null;
  readonly msg_id: string | null;
  readonly reference: string | null;
  readonly creditor_hash: string | null;
}

export interface ShineriumMetadata {
  readonly metadata_hash: string;
  readonly transactions_count: number;
  readonly first_transaction: {
    readonly hash: string;
    readonly block_number: number | null;
    readonly timestamp: string | null;
  };
  readonly read_from_node: boolean;
  readonly metadata: ShineriumMetadataReferences | null;
  readonly identity: ShineriumMetadataIdentity | null;
  readonly security: ShineriumMetadataSecurity | null;
  readonly iso20022: ShineriumMetadataIso20022 | null;
}
