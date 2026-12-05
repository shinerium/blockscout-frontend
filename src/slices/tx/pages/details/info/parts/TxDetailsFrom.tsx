// SPDX-License-Identifier: LicenseRef-Blockscout

import { Flex } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';

import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';

import { Badge } from 'src/toolkit/chakra/badge';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

interface Props {
  readonly address: schemas['TransactionResponse']['from'];
  readonly isLoading: boolean;
}

const TxDetailsFrom = ({ address, isLoading }: Props) => {
  // AddressEntity shows a name in place of the hash. The name is shown beside the entity
  // here, so the entity is given the address without it and shows the hash.
  const entityAddress = React.useMemo(() => (address.name ? { ...address, name: null } : address), [ address ]);

  const tags = [
    ...address.private_tags || [],
    ...address.public_tags || [],
    ...address.watchlist_names || [],
  ].map((tag) => <Badge key={ tag.label }>{ tag.display_name }</Badge>);

  return (
    <>
      <DetailedInfo.ItemLabel
        hint="Address (external or contract) sending the transaction"
        isLoading={ isLoading }
      >
        From
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue
        flexWrap={{ base: 'wrap', lg: 'nowrap' }}
        columnGap={ 3 }
        rowGap={ 1 }
      >
        <AddressEntity
          address={ entityAddress }
          isLoading={ isLoading }
          flexShrink={ 0 }
        />
        { address.name && (
          <Truncate
            type="end"
            value={ address.name }
            loading={ isLoading }
            flexBasis={{ base: '100%', lg: 'auto' }}
            minW={ 0 }
          />
        ) }
        { tags.length > 0 && (
          <Flex columnGap={ 3 }>
            { tags }
          </Flex>
        ) }
      </DetailedInfo.ItemValue>
    </>
  );
};

export default React.memo(TxDetailsFrom);
