from sqlalchemy.orm import Session
from app.models.user import User
from app.core.roles import ALLOWED_ROLES

def get_all_users(db: Session):
    return db.query(User).all()

def update_user_role(db: Session, user_id: int, new_role: str):
    if new_role not in ALLOWED_ROLES:
        return None
    
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    
    user.role = new_role
    db.commit()
    db.refresh(user)
    return user