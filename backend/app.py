import os
from datetime import datetime, timezone

import httpx
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Mezo YieldPilot")
RPC = os.getenv("MEZO_RPC_URL", "https://rpc.test.mezo.org")

class NetworkHealth(BaseModel):
    chain_id: int
    block_number: int
    checked_at: datetime

async def read_rpc(client, method):
    response = await client.post(RPC, json={"jsonrpc": "2.0", "id": 1, "method": method, "params": []})
    response.raise_for_status()
    return int(response.json()["result"], 16)

@app.get("/api/health", response_model=NetworkHealth)
async def health():
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            chain_id = await read_rpc(client, "eth_chainId")
            if chain_id != 31611:
                raise ValueError("Wrong network")
            height = await read_rpc(client, "eth_blockNumber")
    except (httpx.HTTPError, ValueError, KeyError, TypeError) as exc:
        raise HTTPException(503, "Mezo Testnet RPC unavailable or wrong network") from exc
    return NetworkHealth(chain_id=chain_id, block_number=height, checked_at=datetime.now(timezone.utc))