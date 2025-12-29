from fastapi import APIRouter, Depends
from app.dependencies import require_role,get_db
from app.models.user import User
from app.schemas.admin import RoleUpdate
from app.schemas.user import UserResponse 
from app.crud.admin import get_all_users, update_user_role
from sqlalchemy.orm import Session


router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/dashboard")
def admin_dashboard(current_user: User = Depends(require_role("admin"))):
    return {"message": f"Welcome to the admin dashboard, {current_user.username}!"}

@router.get("/users",response_model=list[UserResponse])
def list_users(db:Session =Depends(get_db),
               admin_user=Depends(require_role("admin"))):
    return get_all_users(db)

@router.put("/users/{user_id}/role",response_model=UserResponse)
def change_user_role(
    user_id:int,
    role_update:RoleUpdate,
    db:Session=Depends(get_db),
    admin_user=Depends(require_role("admin"))
):
    updated_user=update_user_role(db,user_id,role_update.role)
    if not updated_user:
        return {"error":"User not found or invalid role"}
    return updated_user