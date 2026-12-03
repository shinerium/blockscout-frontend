// SPDX-License-Identifier: LicenseRef-Blockscout

const RELEASE_PRINCIPAL = 'release@shinerium.org';

export function getInstallCommands(updateUrl: string, signatureNamespace: string): string {
  return [
    `B=${ updateUrl.replace(/\/+$/, '') }`,
    'curl --fail --show-error --proto \'=https\' --proto-redir \'=https\' \\',
    '  -O $B/installShine.sh -O $B/SHA256SUMS -O $B/SHA256SUMS.sig -O $B/release-signers',
    'awk \'!/^#/ && NF { l = $3; for (i = 4; i <= NF; i++) l = l " " $i; print l }\' release-signers | ssh-keygen -lf -',
    `ssh-keygen -Y verify -f release-signers -I ${ RELEASE_PRINCIPAL } -n ${ signatureNamespace } \\`,
    '  -s SHA256SUMS.sig < SHA256SUMS',
    'grep \' installShine.sh$\' SHA256SUMS | sha256sum -c',
    'sh -n installShine.sh && sh installShine.sh',
  ].join('\n');
}

export function getBootnodesToml(bootnodes: Array<string>): string {
  return [
    '[BaseNode.P2P]',
    'BootstrapNodes = [',
    ...bootnodes.map((enode) => `  "${ enode }",`),
    ']',
  ].join('\n');
}

export function getEnodeHost(enode: string): string | undefined {
  return enode.match(/@([^:/?]+):\d+/)?.[1];
}
