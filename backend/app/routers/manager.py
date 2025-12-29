from fastapi import APIRouter, Depends
from app.dependencies import require_role
from app.models.user import User

router= APIRouter(prefix="/manager", tags=["Manager"])

@router.get("/reports")
def manager_reports(
    manager_user:User=Depends(require_role("manager"))
):
    return{
        "message":"Manager Reports Access Granted",
        "email":manager_user.email
    }