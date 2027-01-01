from flask import session, jsonify
from sqlalchemy.exc import IntegrityError
from sqlalchemy import select
from werkzeug.security import check_password_hash, generate_password_hash
from db import db
from models import User, Role

def login(body):
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""
    requested_role = body.get("role")  # e.g. "applicant" or "admin"

    row = db.session.execute(
        select(User, Role.name)
        .join(Role, User.role_id == Role.id)
        .where(User.email == email)
    ).first()

    if row is None:
        return {"code": "INVALID_CREDENTIALS", "message": "Invalid email or password."}, 401

    user, role_name = row
    user.role_name = role_name  # Attach role name to user object for later use

    # 401: Wrong email or password
    if not user or not check_password_hash(user.password_hash, password):
        return {
            "code": "INVALID_CREDENTIALS",
            "message": "Email or password is wrong.",
        }, 401

    # 403: Account does not have the chosen role
    if requested_role and role_name != requested_role:
        return {
            "code": "ROLE_MISMATCH",
            "message": f"This account is not an {requested_role}.",
        }, 403

    # Store user ID in the signed Flask session cookie
    session.clear()
    session["user_id"] = user.id
    session["role"] = user.role_name

    return {
        "user": user.to_dict(),
    }, 200


def get_me():
    user_id = session.get("user_id")
    if not user_id:
        return {
            "code": "UNAUTHORIZED",
            "message": "Authentication required.",
        }, 401

    user = db.session.get(User, user_id)
    if not user:
        session.clear()
        return {
            "code": "UNAUTHORIZED",
            "message": "Session user no longer exists.",
        }, 401

    return user.to_dict(), 200


def logout():
    if "user_id" not in session:
        return {
            "code": "UNAUTHORIZED",
            "message": "Authentication required.",
        }, 401

    session.clear()
    return None, 204

def register(body: dict):
    email = body["email"].strip().lower()
    password = body["password"]
    full_name = (body.get("full_name") or "").strip() or None

    role = db.session.scalar(db.select(Role).where(Role.name == "applicant"))
    if role is None:
        return jsonify({"error": "Default role not configured"}), 500

    user = User(
        email=email,
        password_hash=generate_password_hash(password),
        full_name=full_name,
        role_id=role.id,
    )
    db.session.add(user)

    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"error": "Email already registered"}), 409

    return (
        jsonify(
            {
                "id": str(user.id),
                "email": user.email,
                "full_name": user.full_name,
                "role": role.name,
                "created_at": user.created_at.isoformat(),
            }
        ),
        201,
    )