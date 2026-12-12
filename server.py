import os
import re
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


def _normalize_master(name: Any) -> str:
    s = str(name or "").strip().lower()
    s = re.sub(r"\([^)]*\)", "", s)
    return re.sub(r"\s+", " ", s).strip()


def _normalize_time(t: Any) -> str:
    s = str(t or "").strip()
    m = re.match(r"^(\d{1,2}):(\d{2})$", s)
    if m:
        return f"{int(m.group(1)):02d}:{m.group(2)}"
    return s


def _is_cancelled(status: Any) -> bool:
    s = str(status or "").strip().lower()
    return any(word in s for word in ("бас тартылды", "отмен", "жойыл", "cancel"))


def _is_slot_taken(record: dict[str, Any], ignore_id: str | None = None) -> bool:
    if _is_cancelled(record.get("status")):
        return False

    target_master = _normalize_master(record.get("master"))
    target_date = str(record.get("date") or "").strip()
    target_time = _normalize_time(record.get("time"))
    target_city_id = str(record.get("cityId") or "").strip().lower()
    target_city = str(record.get("city") or "").strip().lower()

    for b in BOOKINGS_DB:
        if ignore_id is not None and str(b.get("id")) == ignore_id:
            continue
        if _is_cancelled(b.get("status")):
            continue

        b_city_id = str(b.get("cityId") or "").strip().lower()
        b_city = str(b.get("city") or "").strip().lower()
        same_city = (
            (target_city_id and b_city_id and target_city_id == b_city_id)
            or (target_city and b_city and target_city == b_city)
            or (not target_city_id and not target_city)
        )

        if (
            same_city
            and _normalize_master(b.get("master")) == target_master
            and str(b.get("date") or "").strip() == target_date
            and _normalize_time(b.get("time")) == target_time
        ):
            return True

    return False


@app.get("/api/bookings")
def list_bookings() -> list[dict[str, Any]]:
    return BOOKINGS_DB


@app.post("/api/bookings")
def create_booking(item: BookingIn) -> dict[str, Any]:
    record = item.model_dump()
    record["time"] = _normalize_time(record.get("time"))
    if not record.get("username"):
        record["username"] = record["user"]

    rec_id = str(record["id"])
    existing_idx = next(
        (i for i, b in enumerate(BOOKINGS_DB) if str(b.get("id")) == rec_id),
        None,
    )

    if _is_slot_taken(record, ignore_id=rec_id if existing_idx is not None else None):
        raise HTTPException(
            status_code=409,
            detail="This time slot is already booked for this master",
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
    host = os.getenv("HOST", "0.0.0.0")
    uvicorn.run("server:app", host=host, port=port, reload=False)
