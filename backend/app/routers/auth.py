from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.user import User
from app.schemas.user import UserCreate, UserResponse,Token,UserLogin
from app.core.security import create_access_token, verify_password, hash_password


router=APIRouter(prefix="/auth",tags=["Authentication"])

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(user: UserCreate, db: Session=Depends(get_db)):
    existing_user=db.query(User).filter(user.email==User.email).first()
    
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered") 
    
    new_user = User(
        email=user.email,
        password=hash_password(user.password),
        role="user"   # 🔒 role controlled by server
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login", response_model=Token)
def login(user: UserLogin, db: Session=Depends(get_db)):
    db_user=db.query(User).filter(user.email==User.email).first()
    
    if not db_user or not verify_password(user.password,db_user.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    token=create_access_token(db_user.id)
    
    return {
        "access_token": token,
        "token_type": "bearer"
    }
    
    