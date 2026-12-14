// SPDX-License-Identifier: LicenseRef-Blockscout

import config from 'src/config';

export default function getChainValidationActionText(chainConfig = config, subject: 'block' | 'transaction' = 'block') {
  switch (chainConfig.chain.verificationType) {
    case 'validation': {
      return 'validated';
    }
    case 'mining': {
      return 'mined';
    }
    case 'posting': {
      return 'posted';
    }
    case 'fee reception': {
      return 'validated';
    }
    case 'proposing': {
      return subject === 'block' ? 'proposed' : 'validated';
    }
    default: {
      return 'mined';
    }
  }
}
