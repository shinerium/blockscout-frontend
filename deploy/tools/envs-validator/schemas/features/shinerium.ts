import * as yup from 'yup';
import type { ShineriumNodeRelease, ShineriumReleaseKey, ShineriumWalletRelease } from 'src/features/chain-variants/shinerium/types/config';
import { urlTest } from '../../utils';
import { replaceQuotes } from 'src/config/utils/envs';

const SHA256_HEX = /^[0-9a-f]{64}$/;
const SSH_KEY_FINGERPRINT = /^SHA256:[A-Za-z0-9+/]{43}$/;
const ENODE_URL = /^enode:\/\/[0-9a-f]{128}@[^\s@:/]+:\d{1,5}(\?discport=\d{1,5})?$/;
const WEBSOCKET_PROTOCOLS = [ 'ws:', 'wss:' ];

const keysSchema = yup
  .array()
  .of(
    yup.object<ShineriumReleaseKey>().shape({
      name: yup.string().required(),
      fingerprint: yup.string().matches(SSH_KEY_FINGERPRINT).required(),
    }),
  )
  .min(1)
  .required();

const walletReleaseSchema = yup
  .object<ShineriumWalletRelease>()
  .transform(replaceQuotes)
  .json()
  .shape({
    version: yup.string().required(),
    date: yup.string().required(),
    sha256sums_hash: yup.string().matches(SHA256_HEX).required(),
    keys: keysSchema,
  });

const nodeReleaseSchema = yup
  .object<ShineriumNodeRelease>()
  .transform(replaceQuotes)
  .json()
  .shape({
    version: yup.string().required(),
    sequence: yup.number().integer().positive().required(),
    released: yup.string().required(),
    update_url: yup.string().test(urlTest).required(),
    signature_namespace: yup.string().required(),
    keys: keysSchema,
  });

const isShinerium = (value: boolean) => value;

const notWithoutShinerium = (name: string) => [
  'not-exist',
  `${ name } can only be used if NEXT_PUBLIC_SHINERIUM_ENABLED is set to "true"`,
  (value: unknown) => value === undefined,
] as const;

export const shineriumSchema = yup
  .object()
  .shape({
    NEXT_PUBLIC_SHINERIUM_ENABLED: yup.boolean(),
    NEXT_PUBLIC_SHINERIUM_WALLET_URL: yup
      .string()
      .when('NEXT_PUBLIC_SHINERIUM_ENABLED', {
        is: isShinerium,
        then: (schema) => schema.test(urlTest),
        otherwise: (schema) => schema.test(...notWithoutShinerium('NEXT_PUBLIC_SHINERIUM_WALLET_URL')),
      }),
    NEXT_PUBLIC_SHINERIUM_WALLET_RELEASE: yup
      .mixed()
      .when('NEXT_PUBLIC_SHINERIUM_WALLET_URL', {
        is: (value: string) => Boolean(value),
        then: (schema) => schema.test(
          'shape',
          'Invalid schema for NEXT_PUBLIC_SHINERIUM_WALLET_RELEASE, it should have version, date, sha256sums_hash (64 hex digits) and keys (name, SHA256 fingerprint)',
          (data) => data === undefined || walletReleaseSchema.isValidSync(data),
        ),
        otherwise: (schema) => schema.test(
          'not-exist',
          'NEXT_PUBLIC_SHINERIUM_WALLET_RELEASE can only be used with NEXT_PUBLIC_SHINERIUM_WALLET_URL',
          value => value === undefined,
        ),
      }),
    NEXT_PUBLIC_SHINERIUM_NODE_RELEASE: yup
      .mixed()
      .when('NEXT_PUBLIC_SHINERIUM_ENABLED', {
        is: isShinerium,
        then: (schema) => schema.test(
          'shape',
          'Invalid schema for NEXT_PUBLIC_SHINERIUM_NODE_RELEASE, it should have version, sequence, released, update_url, signature_namespace and keys (name, SHA256 fingerprint)',
          (data) => data === undefined || nodeReleaseSchema.isValidSync(data),
        ),
        otherwise: (schema) => schema.test(...notWithoutShinerium('NEXT_PUBLIC_SHINERIUM_NODE_RELEASE')),
      }),
    NEXT_PUBLIC_SHINERIUM_RPC_WS_URL: yup
      .string()
      .when('NEXT_PUBLIC_SHINERIUM_ENABLED', {
        is: isShinerium,
        then: (schema) => schema.test(urlTest).test(
          'websocket',
          'NEXT_PUBLIC_SHINERIUM_RPC_WS_URL should be a ws:// or wss:// address',
          (value) => !value || WEBSOCKET_PROTOCOLS.includes(new URL(value).protocol),
        ),
        otherwise: (schema) => schema.test(...notWithoutShinerium('NEXT_PUBLIC_SHINERIUM_RPC_WS_URL')),
      }),
    NEXT_PUBLIC_SHINERIUM_BOOTNODES: yup
      .array()
      .transform(replaceQuotes)
      .json()
      .of(yup.string().matches(ENODE_URL, 'NEXT_PUBLIC_SHINERIUM_BOOTNODES should list enode://<128 hex digits>@<host>:<port> URLs'))
      .when('NEXT_PUBLIC_SHINERIUM_ENABLED', {
        is: isShinerium,
        then: (schema) => schema,
        otherwise: (schema) => schema.max(-1, 'NEXT_PUBLIC_SHINERIUM_BOOTNODES can only be used if NEXT_PUBLIC_SHINERIUM_ENABLED is set to "true"'),
      }),
  });
