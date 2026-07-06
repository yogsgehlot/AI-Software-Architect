from fastapi import FastAPI

app = FastAPI(
    title="Food Delivery"
)


from app.users.router import router as users_router

app.include_router(
    users_router
)


from app.orders.router import router as orders_router

app.include_router(
    orders_router
)


@app.get("/")

def health():

    return {

        "project":"Food Delivery",

        "status":"running"

    }