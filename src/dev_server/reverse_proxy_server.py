# install deps:
#   pip install fastapi uvicorn httpx
#
# run: 
#   export REMOTE_API="https://api.example.com"
#   python proxy.py

import logging
import os

import httpx
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Configuration
REMOTE_API = os.getenv(
    "REMOTE_API",
    "https://api.carburanti.dev.white3.it"
)

LOCAL_HOST = "127.0.0.1"
LOCAL_PORT = 8080
TIMEOUT = 30.0

#logging.basicConfig(level=logging.INFO)
logging.basicConfig(
    level=logging.DEBUG,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s"
)
logging.getLogger("httpx").setLevel(logging.DEBUG)
logging.getLogger("httpcore").setLevel(logging.DEBUG)
logger = logging.getLogger("proxy")

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://localhost:5173",
        "http://127.0.0.1:8080",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Persistent HTTP connection pool
client = httpx.AsyncClient(
    timeout=TIMEOUT,
    follow_redirects=False,
    verify=False
)

# Headers that should not be forwarded
HOP_BY_HOP_HEADERS = {
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "te",
    "trailer",
    "transfer-encoding",
    "upgrade",
    "host",
}


@app.api_route(
    "/{path:path}",
    methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"]
)
async def proxy(request: Request, path: str):

    # Build remote URL
    remote_url = f"{REMOTE_API.rstrip('/')}/{path}"

    if request.url.query:
        remote_url += f"?{request.url.query}"

    # Forward request headers
    headers = {
        key: value
        for key, value in request.headers.items()
        if key.lower() not in HOP_BY_HOP_HEADERS
    }

    # Read request body
    body = await request.body()

    logger.info(
        "%s %s -> %s",
        request.method,
        request.url.path,
        remote_url
    )

    try:
        # Send request to remote REST API
        remote_response = await client.request(
            method=request.method,
            url=remote_url,
            headers=headers,
            content=body
        )

        # Filter response headers
        response_headers = {
            key: value
            for key, value in remote_response.headers.items()
            if key.lower() not in HOP_BY_HOP_HEADERS
        }

        # Return remote response to local client
        return Response(
            content=remote_response.content,
            status_code=remote_response.status_code,
            headers=response_headers
        )

    except httpx.TimeoutException:
        logger.error("Remote API timeout")
        return Response(
            content=f"Gateway Timeout: {str(exc)}",
            status_code=504
        )

    except httpx.RequestError as exc:
        logger.error("Remote API connection error: %s", exc)
        return Response(
            content=f"Bad Gateway: {type(exc).__name__}: {str(exc)}",
            status_code=502
        )


@app.on_event("shutdown")
async def shutdown():
    await client.aclose()


if __name__ == "__main__":
    uvicorn.run(
        app,
        host=LOCAL_HOST,
        port=LOCAL_PORT
    )
