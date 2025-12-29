from fastapi import APIRouter, Depends
from app.dependencies import get_current_user
from app.models.user import User


router=APIRouter(prefix="/user",tags=["User"])

@router.get("/profile")
def user_profile(
    user: User=Depends(get_current_user)
):
    return{
        "email":user.email,
        "role":user.role
    }

