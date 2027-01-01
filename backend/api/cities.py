# api/cities.py
from flask import Blueprint, session
from sqlalchemy import text
from db import db
from models import User

cities_bp = Blueprint("cities", __name__)

# Replace with the exact enum values from your ProcessType schema
VALID_PROCESS_TYPES = {"anmeldung", "residence_permit"}


def _get_current_user():
    user_id = session.get("user_id")
    if not user_id:
        return None, ({"code": "UNAUTHORIZED", "message": "Authentication required."}, 401)

    user = db.session.get(User, user_id)
    if not user:
        session.clear()
        return None, ({"code": "UNAUTHORIZED", "message": "Session user no longer exists."}, 401)

    return user, None


def list_cities():
    """operationId: api.cities.list_cities -> array<City>"""
    _, auth_err = _get_current_user()
    if auth_err:
        return auth_err

    rows = db.session.execute(
        text(
            """
            SELECT id, name
            FROM cities
            WHERE is_active = TRUE
            ORDER BY name ASC
            """
        )
    ).mappings().all()

    return [dict(r) for r in rows], 200


def checklist(cityId: str, process: str | None = None):
    """operationId: api.cities.checklist -> Checklist"""
    _, auth_err = _get_current_user()
    if auth_err:
        return auth_err

    print(f"Received request for checklist: cityId={cityId}, process={process}")
    if not process or process not in VALID_PROCESS_TYPES:
        return {
            "code": "INVALID_PROCESS",
            "message": f"Invalid or missing 'process'. Allowed: {sorted(VALID_PROCESS_TYPES)}",
        }, 400

    normalized_city = cityId.strip().lower()

    checklist_row = db.session.execute(
        text(
            """
            SELECT c.id AS checklist_id,
                   c.city_id AS city,
                   c.process_type AS process,
                   c.deadline_hint AS "deadlineHint"
            FROM checklists c
            JOIN cities ci ON ci.id = c.city_id
            WHERE c.city_id = :city_id
              AND c.process_type = :process
              AND ci.is_active = TRUE
            """
        ),
        {"city_id": normalized_city, "process": process},
    ).mappings().first()

    if not checklist_row:
        return {
            "code": "NOT_FOUND",
            "message": f"Checklist not found for city '{cityId}' and process '{process}'.",
        }, 404

    checklist_id = checklist_row["checklist_id"]

    item_rows = db.session.execute(
        text(
            """
            SELECT id,
                   label,
                   is_required AS required,
                   hint
            FROM checklist_items
            WHERE checklist_id = :checklist_id
            ORDER BY sort_order ASC, id ASC
            """
        ),
        {"checklist_id": checklist_id},
    ).mappings().all()

    checklist = {
        "city": checklist_row["city"],
        "process": checklist_row["process"],
        "items": [dict(r) for r in item_rows],
        "deadlineHint": checklist_row["deadlineHint"],
    }
    return checklist, 200


def get_checklist_state(cityId: str, process: str | None = None):
    """Returns ChecklistState for the signed-in session user."""
    user, auth_err = _get_current_user()
    if auth_err:
        return auth_err

    checklist, status = check_list(cityId, process)
    if status != 200:
        return checklist, status

    state_row = db.session.execute(
        text(
            """
            SELECT ucs.checked_item_ids
            FROM user_checklist_states ucs
            JOIN checklists c ON c.id = ucs.checklist_id
            WHERE ucs.user_id = :user_id
              AND c.city_id = :city_id
              AND c.process_type = :process
            """
        ),
        {"user_id": user.id, "city_id": cityId.strip().lower(), "process": process},
    ).mappings().first()

    valid_ids = {item["id"] for item in checklist["items"]}
    raw_ids = state_row["checked_item_ids"] if state_row else []
    checked_ids = [item_id for item_id in raw_ids if item_id in valid_ids]

    return {
        "checklist": checklist,
        "checkedItemIds": checked_ids,
    }, 200


cities_bp.add_url_rule("/cities", view_func=list_cities, methods=["GET"])