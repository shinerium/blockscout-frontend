// SPDX-License-Identifier: LicenseRef-Blockscout

import { SHINERIUM_CONTROL_BLOCK } from 'src/features/chain-variants/shinerium/stubs';

import config from 'src/config';
import type { ApiPaginatedQueryResult } from 'src/shared/pagination/useApiPaginatedQuery';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';

export type ControlBlocksShineriumQuery = ApiPaginatedQueryResult<'core:shinerium_control_blocks'>;

export default function useControlBlocksShineriumQuery(isTabActive: boolean): ControlBlocksShineriumQuery {
  return useApiPaginatedQuery({
    resourceName: 'core:shinerium_control_blocks',
    options: {
      enabled: isTabActive && config.features.shinerium.isEnabled,
      placeholderData: generateListStub<'core:shinerium_control_blocks'>(SHINERIUM_CONTROL_BLOCK, 50, { next_page_params: null }),
    },
  });
}
