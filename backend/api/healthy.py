from db import db

def hello():
    db.session.execute(db.text("SELECT 1"))
    return {"status": "ok"}, 200