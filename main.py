from fastapi import FastAPI

app = FastAPI(title="My Chat Server")

@app.get("/api/health")
async def health():
    return {"status": "OK"}

# def main():
#     print("Hello from chat-client-server!")


# if __name__ == "__main__":
#     main()
