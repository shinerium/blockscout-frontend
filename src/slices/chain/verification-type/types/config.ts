// SPDX-License-Identifier: LicenseRef-Blockscout

export type NetworkVerificationTypeEnvs = 'mining' | 'validation' | 'fee reception';
export type NetworkVerificationTypeComputed = 'posting' | 'proposing';
export type NetworkVerificationType = NetworkVerificationTypeEnvs | NetworkVerificationTypeComputed;
