from src.services.jwt_service import (
    JWTService
)

token = JWTService.create_access_token(

    user_id=1,

    email="test@example.com"

)

print("TOKEN:")
print(token)

print()

print("DECODED:")

print(

    JWTService.verify_token(
        token
    )

)