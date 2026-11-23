import { it, expect } from 'vitest'
import { walletState } from './network'
it.each([[false,undefined,'disconnected'],[true,31612,'switch'],[true,31611,'ready']] as const)('wallet state %s %s', (connected,id,result)=>expect(walletState(connected,id)).toBe(result))