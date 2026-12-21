from getpass import getpass

from app.core.database import SessionLocal
from app.models.user import User
from app.services.auth_service import hash_password


def main():
    email = input("Administrator email: ").strip().lower()
    name = input("Administrator name: ").strip()

    if not email or len(name) < 2:
        print("A valid email and name are required.")
        return

    password = getpass("Administrator password (hidden): ")
    confirm = getpass("Confirm password (hidden): ")

    if len(password) < 8:
        print("Password must contain at least 8 characters.")
        return

    if password != confirm:
        print("Passwords do not match.")
        return

    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == email).first()

        if user:
            user.name = name
            user.role = "admin"
            user.hashed_password = hash_password(password)
            print("Existing account promoted to administrator.")
        else:
            user = User(
                name=name,
                email=email,
                hashed_password=hash_password(password),
                role="admin",
            )
            db.add(user)
            print("Administrator account created.")

        db.commit()
        print("Administrator setup successful.")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
