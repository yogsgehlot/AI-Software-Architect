from src.services.security_service import (

    SecurityService

)

password = "admin123"

hashed = SecurityService.hash_password(

    password

)

print(

    hashed

)

print(

    SecurityService.verify_password(

        password,

        hashed

    )

)

print(

    SecurityService.verify_password(

        "wrongpassword",

        hashed

    )

)