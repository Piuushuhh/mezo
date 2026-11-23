# Mezo YieldPilot

## Foundation

The React client connects an injected EVM wallet through Wagmi and reads balances through Viem. Requests target Mezo Testnet. The FastAPI health route independently verifies the chain and reads its latest block. PostgreSQL is configured for the upcoming discovery snapshot service.

| Integration | Evidence | Phase 1 support |
| --- | --- | --- |
| Mezo Testnet | [Network guide](https://testnet.mezo.org/docs/users/getting-started/connect) | Chain 31611, native BTC with 18 decimals |
| MUSD | [Contract inventory](https://mezo.org/docs/users/resources/contracts-reference) | Testnet token 0x118917a40FAF1CD7a13dB0Ef56C86De7973Ac503. Reads ERC-20 balanceOf and decimals |
| Mezo Earn vaults | [Vault reference](https://mezo.org/docs/users/mezo-earn/vaults/) | Discovery candidate. Testnet deployment and deposit ABI verification pending |
| Mezo liquidity pools | [Pool reference](https://testnet.mezo.org/docs/developers/features/mezo-pools/) | Separate adapter required. Mainnet deployments are ineligible for testnet transactions |

## Local commands

From frontend, run npm ci, npm test, npm run build, then npm run dev. Open the displayed local URL with an injected EVM wallet.

From backend, run python -m venv .venv, then on Windows:

```powershell
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python -m pytest -q
.\.venv\Scripts\python -m uvicorn app:app --reload
```

Open http://localhost:8000/api/health. A 503 means the RPC check failed.

From the project root copy .env.example to .env, set a local PostgreSQL password, and run docker compose up -d postgres.

## Implementation sequence

1. Foundation in frontend/, backend/, and compose.yaml.
2. Verify individual deployments and ABIs, implement read adapters, record sourced yield snapshots in PostgreSQL.
3. Derive explainable risk components and data completeness.
4. Implement constrained allocations with limited-history fallback.
5. Add hypothetical stress scenarios.
6. Enable wallet-confirmed transactions per verified deployment.
7. Track positions, alerts, portfolio history, and deployment checks.
