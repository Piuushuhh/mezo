import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http, useAccount, useBalance, useConnect, useDisconnect, useSwitchChain, useReadContract } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { erc20Abi, formatUnits } from 'viem'
import { chain, musd, walletState } from './network'
import './style.css'

const config = createConfig({ chains: [chain], connectors: [injected()], transports: { [chain.id]: http() } })
const queries = new QueryClient()

function Overview() {
  const account = useAccount()
  const connect = useConnect()
  const disconnect = useDisconnect()
  const network = useSwitchChain()
  const state = walletState(account.isConnected, account.chainId)
  const enabled = state === 'ready'
  const btc = useBalance({ address: account.address, chainId: chain.id, query: { enabled } })
  const token = { address: musd, abi: erc20Abi, chainId: chain.id } as const
  const balance = useReadContract({ ...token, functionName: 'balanceOf', args: account.address ? [account.address] : undefined, query: { enabled } })
  const decimals = useReadContract({ ...token, functionName: 'decimals', query: { enabled } })
  const waiting = enabled ? 'Reading balance…' : 'Connect on Mezo Testnet'
  return <><header><b>Mezo YieldPilot</b><span>Mezo Testnet · 31611</span></header><main><h1>Wallet overview</h1>
    <p>Make every MUSD work smarter.</p><section><h2>Connected wallet</h2>
    <p>{account.address || 'Connect your wallet to view your testnet balances.'}</p>
    {state === 'disconnected' ? <button disabled={connect.isPending || !connect.connectors.length} onClick={() => connect.connect({connector:connect.connectors[0]})}>{connect.isPending ? 'Waiting for wallet…' : 'Connect wallet'}</button> : <>
    {state === 'switch' && <button disabled={network.isPending} onClick={() => network.switchChain({chainId:chain.id})}>Switch to Mezo Testnet</button>}
    <button onClick={() => disconnect.disconnect()}>Disconnect</button></>}
    {(connect.error || network.error) && <p role="alert">{(connect.error || network.error)?.message}</p>}</section>
    <div className="balances" aria-live="polite"><section><h2>MUSD balance</h2><strong>{enabled && balance.data !== undefined && decimals.data !== undefined ? formatUnits(balance.data, decimals.data) : enabled && (balance.isError || decimals.isError) ? 'Data unavailable' : waiting}</strong></section>
    <section><h2>BTC balance</h2><strong>{enabled && btc.data ? formatUnits(btc.data.value, btc.data.decimals) : enabled && btc.isError ? 'Data unavailable' : waiting}</strong></section></div>
    <footer>Source · Mezo Testnet RPC {enabled && balance.dataUpdatedAt > 0 && ' · MUSD last read '+new Date(balance.dataUpdatedAt).toLocaleTimeString()} · <a href={chain.blockExplorers.default.url+'/address/'+musd}>Inspect MUSD contract</a></footer></main></>
}
createRoot(document.getElementById('root')!).render(<WagmiProvider config={config}><QueryClientProvider client={queries}><Overview/></QueryClientProvider></WagmiProvider>)