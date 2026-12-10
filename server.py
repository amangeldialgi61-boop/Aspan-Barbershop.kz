import os
from typing import Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ASPAN Barber Shop Bookings API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BOOKINGS_DB: list[dict[str, Any]] = []


class BookingIn(BaseModel):
    id: int | str
    cityId: str
    city: str
    address: str
    user: str
    username: str | None = None
    phone: str | None = None
    service: str
    master: str
    date: str
    time: str
    status: str = "Расталды (TG Бот)"


class StatusUpdate(BaseModel):
    status: str


@app.get("/api/bookings")
def list_bookings() -> list[dict[str, Any]]:
    return BOOKINGS_DB


@app.post("/api/bookings")
def create_booking(item: BookingIn) -> dict[str, Any]:
    record = item.model_dump()
    if not record.get("username"):
        record["username"] = record["user"]
    existing_idx = next(
        (i for i, b in enumerate(BOOKINGS_DB) if str(b.get("id")) == str(record["id"])),
        None,
    )
    if existing_idx is not None:
        BOOKINGS_DB[existing_idx] = record
    else:
        BOOKINGS_DB.insert(0, record)
    return {"ok": True, "booking": record}


@app.patch("/api/bookings/{booking_id}")
def patch_booking_status(booking_id: str, payload: StatusUpdate) -> dict[str, Any]:
    for b in BOOKINGS_DB:
        if str(b.get("id")) == str(booking_id):
            b["status"] = payload.status
            return {"ok": True, "booking": b}
    raise HTTPException(status_code=404, detail="Booking not found")


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("server:app", host="127.0.0.1", port=port, reload=False)