import os
from connexion.exceptions import OAuthProblem


def _is_dev_bypass_enabled() -> bool:
    env = os.getenv("FLASK_ENV", "").lower()
    flag = os.getenv("DEV_AUTH_BYPASS", "").lower() in {"1", "true", "yes"}
    return env == "development" and flag


def decode_bearer_token(token: str, required_scopes=None):
    env = os.getenv("FLASK_ENV", "").lower()
    bypass = os.getenv("DEV_AUTH_BYPASS", "").lower() in {"1", "true", "yes"}
    if env == "development" and bypass and token == "dev-dummy-token":
        return {"sub": "dev-user", "role": "user", "dev_bypass": True}
    raise OAuthProblem(description="Invalid or expired token", status_code=401)