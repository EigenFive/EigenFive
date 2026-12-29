import os
from pathlib import Path
import connexion
from connexion.middleware import MiddlewarePosition
from starlette.middleware.cors import CORSMiddleware
from db import db
from dev_resolver import DevStubResolver
from security import decode_bearer_token

app = connexion.FlaskApp(__name__, specification_dir="./")

# Connexion 3 runs on ASGI, so attach CORS via Starlette middleware
app.add_middleware(
    CORSMiddleware,
    position=MiddlewarePosition.BEFORE_ROUTING,
    allow_origins=[os.getenv("CORS_ORIGIN", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

flask_app = app.app
flask_app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg://eigenfive:eigenfive@db:5432/eigenfive",
)
flask_app.secret_key = os.getenv("SECRET_KEY", "dev-only-insecure-secret-change-me")
flask_app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db.init_app(flask_app)

stub_unimplemented = os.getenv("DEV_STUB_UNIMPLEMENTED", "").lower() in {"1", "true", "yes"}
resolver = DevStubResolver(allow_stubs=stub_unimplemented)

app.add_api(
    "openapi.yaml",
    strict_validation=True,
    resolver=resolver,
)

if __name__ == "__main__":
    app.run(f"{Path(__file__).stem}:app", host="0.0.0.0", port=5000)