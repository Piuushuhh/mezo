import { defineChain } from 'viem'
export const chain = defineChain({
  id: 31611, name: 'Mezo Testnet', testnet: true,
  nativeCurrency: { name: 'Bitcoin', symbol: 'BTC', decimals: 18 },
  rpcUrls: { default: { http: [import.meta.env.VITE_MEZO_RPC_URL || 'https://rpc.test.mezo.org'] } },
  blockExplorers: { default: { name: 'Mezo Explorer', url: 'https://explorer.test.mezo.org' } }
})
export const musd = '0x118917a40FAF1CD7a13dB0Ef56C86De7973Ac503'
export function walletState(connected: boolean, id?: number) {
  if (!connected) return 'disconnected'
  return id === chain.id ? 'ready' : 'switch'
}