// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumControlBlockEndingMember } from 'src/features/chain-variants/shinerium/types/api';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';

import ShineriumValidatorEntity from 'src/features/chain-variants/shinerium/components/ShineriumValidatorEntity';

type Member = Pick<ShineriumControlBlockEndingMember, 'identity' | 'name' | 'ed_address_hash'>;

interface Props {
  readonly member: Member;
  readonly isLoading: boolean;
}

const ControlBlockShineriumMember = ({ member, isLoading }: Props) => {
  return (
    <>
      <ShineriumValidatorEntity identity={ member.identity } label={ member.name } isLoading={ isLoading } fontWeight={ 600 } minW={ 0 }/>
      <AddressEntity address={{ hash: member.ed_address_hash }} noIcon isLoading={ isLoading } color="text.secondary" mt={ 1 }/>
    </>
  );
};

export default React.memo(ControlBlockShineriumMember);
