import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    "postgresql://appuser:secretpassword@db:5432/appdb",
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


def ensure_test_table():
    try:
        db.session.execute(
            text(
                """
                CREATE TABLE IF NOT EXISTS connection_checks (
                    id SERIAL PRIMARY KEY,
                    message TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
                """
            )
        )
        db.session.commit()
    except IntegrityError:
        db.session.rollback()


@app.route("/api/health")
def health():
    ensure_test_table()
    version = db.session.execute(text("SELECT version();")).scalar()
    return jsonify({"status": "ok", "postgres_version": version})


@app.route("/api/checks", methods=["GET"])
def list_checks():
    ensure_test_table()
    rows = db.session.execute(
        text("SELECT id, message, created_at FROM connection_checks ORDER BY id DESC LIMIT 10;")
    ).mappings().all()
    return jsonify([dict(r, created_at=r["created_at"].isoformat()) for r in rows])


@app.route("/api/checks", methods=["POST"])
def create_check():
    ensure_test_table()
    payload = request.get_json(silent=True) or {}
    message = (payload.get("message") or "").strip()
    if not message:
        return jsonify({"error": "message is required"}), 400

    row = db.session.execute(
        text(
            """
            INSERT INTO connection_checks (message)
            VALUES (:message)
            RETURNING id, message, created_at;
            """
        ),
        {"message": message},
    ).mappings().one()
    db.session.commit()

    return jsonify(dict(row, created_at=row["created_at"].isoformat())), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)