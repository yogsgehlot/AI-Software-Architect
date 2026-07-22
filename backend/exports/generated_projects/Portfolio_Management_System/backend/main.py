from fastapi import FastAPI

app = FastAPI(
    title="Portfolio Management System"
)


from app.authentication.router import router as authentication_router

app.include_router(
    authentication_router
)


from app.users.router import router as users_router

app.include_router(
    users_router
)


from app.orders.router import router as orders_router

app.include_router(
    orders_router
)


from app.payments.router import router as payments_router

app.include_router(
    payments_router
)


from app.notifications.router import router as notifications_router

app.include_router(
    notifications_router
)


@app.get("/")

def health():

    return {

        "project":"Portfolio Management System",

        "status":"running"

    }