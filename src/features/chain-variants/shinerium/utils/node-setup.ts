// SPDX-License-Identifier: LicenseRef-Blockscout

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
