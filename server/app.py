from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.upload import router as upload_router
from routes.analytics import router as analytics_router
app = FastAPI(title="PharmaIQ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(upload_router)
app.include_router(analytics_router)
@app.get("/")
def home():
    return {
        "message": "Welcome to PharmaIQ"
    }