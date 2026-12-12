import asyncio
import os
import re
from datetime import datetime, timedelta
from aiogram import Bot, Dispatcher, F, Router
from aiogram.filters import CommandStart
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import CallbackQuery, InlineKeyboardButton, InlineKeyboardMarkup, Message
import aiohttp

router = Router()

# Сайттағы 5 қала және әр қалаға тиесілі 4 барбер (барлығы 20 барбер)
CITIES_DATA = {
    "almaty": {
        "name": "Алматы",
        "address": "Алматы қ., Абай даңғылы, 40",
        "barbers": [
            "Асхат Төлеуов (Аға барбер)",
            "Данияр Сәрсенов (Барбер)",
            "Ерлан Болатұлы (Барбер)",
            "Нұрсұлтан Әлімов (Тағылымдамашы)",
        ],
    },
    "astana": {
        "name": "Астана",
        "address": "Астана қ., Мәңгілік Ел даңғылы, 24",
        "barbers": [
            "Темірлан Қайратов (Аға барбер)",
            "Мақсат Нұрпейісов (Барбер)",
            "Әлішер Жұмабеков (Барбер)",
            "Санжар Оспанов (Тағылымдамашы)",
        ],
    },
    "shymkent": {
        "name": "Шымкент",
        "address": "Шымкент қ., Тәуке хан даңғылы, 88",
        "barbers": [
            "Бағдат Тұрсынбаев (Аға барбер)",
            "Бекзат Мұхтаров (Барбер)",
            "Дәурен Кенжебаев (Барбер)",
            "Жандос Сәдуақасов (Тағылымдамашы)",
        ],
    },
    "aktau": {
        "name": "Ақтау",
        "address": "Ақтау қ., 14-шағынаудан, 32",
        "barbers": [
            "Айбек Досанов (Аға барбер)",
            "Расул Құрманов (Барбер)",
            "Тимур Есенов (Барбер)",
            "Мирас Әбдіров (Тағылымдамашы)",
        ],
    },
    "karaganda": {
        "name": "Қарағанды",
        "address": "Қарағанды қ., Бұқар жырау даңғылы, 50",
        "barbers": [
            "Нұрбол Қасымов (Аға барбер)",
            "Әділет Төлегенов (Барбер)",
            "Еркебұлан Сейітов (Барбер)",
            "Серік Омаров (Тағылымдамашы)",
        ],
    },
}

SERVICES = [
    "Ерлердің шаш қиюы",
    "Сақалды сәндеу",
    "Балалардың шаш қиюы",
    "Әке мен баланың шаш қиюы",
    "Ерлердің шаш қиюы + сақалды сәндеу",
    "Бетті қыру",
    "Балауызбен эпиляция: 1 аймақ",
    "Ақ шашты камуфляждау",
    "Корольдік қырыну (ыстық орамал)",
    "Шаш пен сақалдың кешенді SPA күтімі",
]

TIME_SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:00"]
DAYS_COUNT = 7
WEEKDAYS_KK = ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жк"]

BOOKINGS: list[dict] = []
BACKEND_API_URL = os.getenv(
    "BACKEND_API_URL", "https://aspan-barbershop-kz.onrender.com/api/bookings"
)


class BookingFlow(StatesGroup):
    choosing_city = State()
    choosing_service = State()
    choosing_master = State()
    choosing_date = State()
    choosing_time = State()
    entering_contact = State()


def _normalize_master(name: object) -> str:
    """Алып тастаймыз жақшадағы рөлді және артық бос орындарды салыстыру үшін."""
    s = str(name or "").strip().lower()
    s = re.sub(r"\([^)]*\)", "", s)
    return re.sub(r"\s+", " ", s).strip()


def _normalize_time(t: object) -> str:
    s = str(t or "").strip()
    m = re.match(r"^(\d{1,2}):(\d{2})$", s)
    if m:
        return f"{int(m.group(1)):02d}:{m.group(2)}"
    return s


def get_available_dates(days_count: int = DAYS_COUNT) -> list[tuple[str, str]]:
    today = datetime.now().date()
    result: list[tuple[str, str]] = []
    for offset in range(days_count):
        d = today + timedelta(days=offset)
        iso_date = d.strftime("%Y-%m-%d")
        short_dm = d.strftime("%d.%m")
        wd = WEEKDAYS_KK[d.weekday()]
        if offset == 0:
            label = f"Бүгін ({short_dm}, {wd})"
        elif offset == 1:
            label = f"Ертең ({short_dm}, {wd})"
        else:
            label = f"{short_dm} ({wd})"
        result.append((iso_date, label))
    return result


def _is_cancelled_status(status: object) -> bool:
    s = str(status or "").lower()
    return any(word in s for word in ("бас тартылды", "отмен", "жойыл", "cancel"))


async def get_booked_times_for_day(city_id: str, master: str, date_str: str) -> set[str]:
    booked: set[str] = set()
    target_master = _normalize_master(master)
    target_city_name = CITIES_DATA.get(city_id, {}).get("name", "").lower()

    def _matches_city(b: dict) -> bool:
        b_city_id = str(b.get("cityId") or "").strip().lower()
        b_city = str(b.get("city") or "").strip().lower()
        if not b_city_id and not b_city:
            return True
        return b_city_id == city_id.lower() or (target_city_name and b_city == target_city_name)

    # 1. Бэкендтегі /api/bookings тізімінен аламыз
    try:
        async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=10)) as session:
            async with session.get(BACKEND_API_URL) as resp:
                if resp.status == 200:
                    items = await resp.json()
                    if isinstance(items, list):
                        for b in items:
                            if not isinstance(b, dict):
                                continue
                            if (
                                _normalize_master(b.get("master")) == target_master
                                and str(b.get("date") or "").strip() == date_str
                                and _matches_city(b)
                                and not _is_cancelled_status(b.get("status"))
                                and b.get("time")
                            ):
                                booked.add(_normalize_time(b["time"]))
    except Exception as exc:
        print(f"Backend booked slots fetch error: {exc}")

    # 2. Жергілікті BOOKINGS тізімінен де тексереміз
    for b in BOOKINGS:
        if (
            _normalize_master(b.get("master")) == target_master
            and str(b.get("date") or "").strip() == date_str
            and _matches_city(b)
            and not _is_cancelled_status(b.get("status"))
            and b.get("time")
        ):
            booked.add(_normalize_time(b["time"]))

    return booked


def kb_cities() -> InlineKeyboardMarkup:
    rows = [
        [InlineKeyboardButton(text=f"{info['name']} — {info['address']}", callback_data=f"city:{cid}")]
        for cid, info in CITIES_DATA.items()
    ]
    return InlineKeyboardMarkup(inline_keyboard=rows)


def kb_services() -> InlineKeyboardMarkup:
    rows = [
        [InlineKeyboardButton(text=srv, callback_data=f"srv:{i}")]
        for i, srv in enumerate(SERVICES)
    ]
    rows.append([InlineKeyboardButton(text="← Қаланы өзгерту", callback_data="restart")])
    return InlineKeyboardMarkup(inline_keyboard=rows)


def kb_masters(city_id: str) -> InlineKeyboardMarkup:
    barbers = CITIES_DATA[city_id]["barbers"]
    rows = [
        [InlineKeyboardButton(text=b, callback_data=f"mst:{i}")]
        for i, b in enumerate(barbers)
    ]
    rows.append([InlineKeyboardButton(text="← Қызметті өзгерту", callback_data="back:srv")])
    return InlineKeyboardMarkup(inline_keyboard=rows)


def kb_dates() -> InlineKeyboardMarkup:
    dates = get_available_dates()
    rows: list[list[InlineKeyboardButton]] = []
    for i in range(0, len(dates), 2):
        pair = [
            InlineKeyboardButton(text=label, callback_data=f"dt:{iso_date}")
            for iso_date, label in dates[i : i + 2]
        ]
        rows.append(pair)
    rows.append([InlineKeyboardButton(text="← Шеберді өзгерту", callback_data="back:mst")])
    return InlineKeyboardMarkup(inline_keyboard=rows)


def kb_times(booked_times: set[str] | None = None) -> InlineKeyboardMarkup:
    booked = {_normalize_time(t) for t in (booked_times or set())}

    def make_slot_btn(slot: str) -> InlineKeyboardButton:
        norm = _normalize_time(slot)
        if norm in booked:
            return InlineKeyboardButton(text=f"⛔ {slot}", callback_data=f"busy:{slot}")
        return InlineKeyboardButton(text=slot, callback_data=f"tm:{slot}")

    rows = [
        [
            make_slot_btn(TIME_SLOTS[0]),
            make_slot_btn(TIME_SLOTS[1]),
            make_slot_btn(TIME_SLOTS[2]),
            make_slot_btn(TIME_SLOTS[3]),
        ],
        [
            make_slot_btn(TIME_SLOTS[4]),
            make_slot_btn(TIME_SLOTS[5]),
            make_slot_btn(TIME_SLOTS[6]),
            make_slot_btn(TIME_SLOTS[7]),
        ],
        [InlineKeyboardButton(text="← Күнді өзгерту", callback_data="back:dt")],
    ]
    return InlineKeyboardMarkup(inline_keyboard=rows)


def format_booking_summary(d: dict) -> str:
    return (
        "<b>ASPAN Barber Shop — Таңдалған деректер:</b>\n"
        f"• Қала: <b>{d['city_name']}</b>\n"
        f"• Мекенжай: {d['address']}\n"
        f"• Қызмет: <b>{d['service']}</b>\n"
        f"• Шебер: <b>{d['master']}</b>\n"
        f"• Күні: <b>{d['date']}</b>\n"
        f"• Уақыты: <b>{d['time']}</b>"
    )


async def send_booking_to_site_backend(payload: dict) -> tuple[bool, int | None]:
    try:
        async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=15)) as session:
            async with session.post(BACKEND_API_URL, json=payload) as resp:
                if resp.status in (200, 201):
                    return True, resp.status
                print(f"Backend booking sync status: {resp.status}")
                return False, resp.status
    except Exception as exc:
        print(f"Backend booking sync error: {exc}")
        return False, None


@router.message(CommandStart())
async def cmd_start(message: Message, state: FSMContext) -> None:
    await state.clear()
    await state.set_state(BookingFlow.choosing_city)
    await message.answer(
        "<b>ASPAN Barber Shop</b> онлайн жазылу ботына қош келдіңіз!\n\n"
        "<b>1/5 қадам:</b> Қаланы таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_cities(),
    )


@router.callback_query(F.data == "restart")
async def cb_restart(callback: CallbackQuery, state: FSMContext) -> None:
    await state.clear()
    await state.set_state(BookingFlow.choosing_city)
    await callback.message.edit_text(
        "<b>1/5 қадам:</b> Қаланы таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_cities(),
    )
    await callback.answer()


@router.callback_query(F.data.startswith("city:"))
async def cb_city(callback: CallbackQuery, state: FSMContext) -> None:
    city_id = callback.data.split(":", 1)[1]
    city_info = CITIES_DATA.get(city_id)
    if not city_info:
        await callback.answer("Қала табылмады", show_alert=True)
        return

    await state.set_data(
        {
            "city_id": city_id,
            "city_name": city_info["name"],
            "address": city_info["address"],
            "service": None,
            "master": None,
            "date": None,
            "time": None,
        }
    )
    await state.set_state(BookingFlow.choosing_service)
    await callback.message.edit_text(
        f"Қала: <b>{city_info['name']}</b> ({city_info['address']})\n\n"
        "<b>2/5 қадам:</b> Қызметті таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_services(),
    )
    await callback.answer()


@router.callback_query(F.data == "back:srv")
async def cb_back_srv(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    if not data.get("city_id"):
        await cb_restart(callback, state)
        return
    await state.update_data(service=None, master=None, date=None, time=None)
    await state.set_state(BookingFlow.choosing_service)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n\n<b>2/5 қадам:</b> Қызметті таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_services(),
    )
    await callback.answer()


@router.callback_query(F.data.startswith("srv:"))
async def cb_service(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    city_id = data.get("city_id")
    if not city_id or city_id not in CITIES_DATA:
        await cb_restart(callback, state)
        return

    idx = int(callback.data.split(":", 1)[1])
    if idx < 0 or idx >= len(SERVICES):
        await callback.answer("Қызмет табылмады", show_alert=True)
        return

    service = SERVICES[idx]
    await state.update_data(service=service, master=None, date=None, time=None)
    await state.set_state(BookingFlow.choosing_master)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n"
        f"Қызмет: <b>{service}</b>\n\n"
        "<b>3/5 қадам:</b> Шеберді таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_masters(city_id),
    )
    await callback.answer()


@router.callback_query(F.data == "back:mst")
async def cb_back_mst(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    if not data.get("city_id") or not data.get("service"):
        await cb_restart(callback, state)
        return
    await state.update_data(master=None, date=None, time=None)
    await state.set_state(BookingFlow.choosing_master)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n"
        f"Қызмет: <b>{data['service']}</b>\n\n"
        "<b>3/5 қадам:</b> Шеберді таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_masters(data["city_id"]),
    )
    await callback.answer()


@router.callback_query(F.data.startswith("mst:"))
async def cb_master(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    city_id = data.get("city_id")
    service = data.get("service")
    if not city_id or not service:
        await cb_restart(callback, state)
        return

    barbers = CITIES_DATA[city_id]["barbers"]
    idx = int(callback.data.split(":", 1)[1])
    if idx < 0 or idx >= len(barbers):
        await callback.answer("Шебер табылмады", show_alert=True)
        return

    master = barbers[idx]
    await state.update_data(master=master, date=None, time=None)
    await state.set_state(BookingFlow.choosing_date)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n"
        f"Қызмет: <b>{service}</b>\n"
        f"Шебер: <b>{master}</b>\n\n"
        "<b>4/5 қадам:</b> Күнді таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_dates(),
    )
    await callback.answer()


@router.callback_query(F.data == "back:dt")
async def cb_back_dt(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    if not data.get("city_id") or not data.get("service") or not data.get("master"):
        await cb_restart(callback, state)
        return
    await state.update_data(date=None, time=None)
    await state.set_state(BookingFlow.choosing_date)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n"
        f"Қызмет: <b>{data['service']}</b>\n"
        f"Шебер: <b>{data['master']}</b>\n\n"
        "<b>4/5 қадам:</b> Күнді таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_dates(),
    )
    await callback.answer()


@router.callback_query(F.data.startswith("dt:"))
async def cb_date(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    chosen_date = callback.data.split(":", 1)[1]
    valid_dates = {iso_date for iso_date, _ in get_available_dates()}

    if not data.get("city_id"):
        await cb_restart(callback, state)
        return
    if not data.get("service"):
        await state.set_state(BookingFlow.choosing_service)
        await callback.message.edit_text("Алдымен қызметті таңдаңыз:", reply_markup=kb_services())
        await callback.answer()
        return
    if not data.get("master"):
        await state.set_state(BookingFlow.choosing_master)
        await callback.message.edit_text("Алдымен шеберді таңдаңыз:", reply_markup=kb_masters(data["city_id"]))
        await callback.answer()
        return
    if chosen_date not in valid_dates:
        await callback.answer("Күн қате таңдалды", show_alert=True)
        return

    booked_times = await get_booked_times_for_day(data["city_id"], data["master"], chosen_date)
    busy_text = ", ".join(sorted(booked_times)) if booked_times else "жоқ (бәрі бос)"

    await state.update_data(date=chosen_date, time=None)
    await state.set_state(BookingFlow.choosing_time)
    await callback.message.edit_text(
        f"Қала: <b>{data['city_name']}</b>\n"
        f"Қызмет: <b>{data['service']}</b>\n"
        f"Шебер: <b>{data['master']}</b>\n"
        f"Күні: <b>{chosen_date}</b>\n"
        f"Бос емес уақыттар (⛔): <b>{busy_text}</b>\n\n"
        "<b>5/5 қадам:</b> Бос уақытты таңдаңыз:",
        parse_mode="HTML",
        reply_markup=kb_times(booked_times),
    )
    await callback.answer()


@router.callback_query(F.data.startswith("busy:"))
async def cb_busy_slot(callback: CallbackQuery) -> None:
    slot = callback.data.split(":", 1)[1]
    await callback.answer(
        f"⛔ {slot} уақыты бұл күні шеберде бос емес. Басқа уақытты таңдаңыз.",
        show_alert=True,
    )


@router.callback_query(F.data.startswith("tm:"))
async def cb_time(callback: CallbackQuery, state: FSMContext) -> None:
    data = await state.get_data()
    chosen_time = _normalize_time(callback.data.split(":", 1)[1])

    if not data.get("city_id"):
        await cb_restart(callback, state)
        return
    if not data.get("service"):
        await state.set_state(BookingFlow.choosing_service)
        await callback.message.edit_text("Алдымен қызметті таңдаңыз:", reply_markup=kb_services())
        await callback.answer()
        return
    if not data.get("master"):
        await state.set_state(BookingFlow.choosing_master)
        await callback.message.edit_text("Алдымен шеберді таңдаңыз:", reply_markup=kb_masters(data["city_id"]))
        await callback.answer()
        return
    if not data.get("date"):
        await state.set_state(BookingFlow.choosing_date)
        await callback.message.edit_text("Алдымен күнді таңдаңыз:", reply_markup=kb_dates())
        await callback.answer()
        return
    if chosen_time not in TIME_SLOTS:
        await callback.answer("Уақыт қате таңдалды", show_alert=True)
        return

    booked_times = await get_booked_times_for_day(data["city_id"], data["master"], data["date"])
    if chosen_time in booked_times:
        await callback.message.edit_text(
            f"Қала: <b>{data['city_name']}</b>\n"
            f"Қызмет: <b>{data['service']}</b>\n"
            f"Шебер: <b>{data['master']}</b>\n"
            f"Күні: <b>{data['date']}</b>\n\n"
            f"⛔ <b>{chosen_time}</b> уақыты енді бос емес. Басқа уақытты таңдаңыз:",
            parse_mode="HTML",
            reply_markup=kb_times(booked_times),
        )
        await callback.answer("Бұл уақыт бос емес", show_alert=True)
        return

    await state.update_data(time=chosen_time)
    updated = await state.get_data()
    await state.set_state(BookingFlow.entering_contact)
    await callback.message.edit_text(
        f"{format_booking_summary(updated)}\n\n"
        "Жазбаны растау үшін <b>Атыңызды және телефоныңызды</b> бір хабарламамен жазыңыз:\n"
        "(мысалы: <i>Арман, +7 702 823 6736</i>)",
        parse_mode="HTML",
    )
    await callback.answer()


@router.message(BookingFlow.entering_contact)
async def msg_contact(message: Message, state: FSMContext) -> None:
    text = (message.text or "").strip()
    phone_match = re.search(r"\+?\d[\d\s\-()]{8,16}\d", text)

    if not phone_match:
        await message.answer(
            "Телефон нөмірі табылмады. Мына үлгімен қайта жазыңыз:\n"
            "<i>Арман, +7 702 823 6736</i>",
            parse_mode="HTML",
        )
        return

    phone = re.sub(r"[^\d+]", "", phone_match.group(0))
    name_part = text[: phone_match.start()].strip(" ,;-")
    if not name_part:
        name_part = text[phone_match.end() :].strip(" ,;-") or "Қонақ клиент"

    data = await state.get_data()
    if not all(data.get(k) for k in ("city_id", "city_name", "address", "service", "master", "date", "time")):
        await cmd_start(message, state)
        return

    norm_time = _normalize_time(data["time"])

    # Финалдық тексеру: коннект кезінде слот бос емес болып кетпеді ме
    booked_times = await get_booked_times_for_day(data["city_id"], data["master"], data["date"])
    if norm_time in booked_times:
        await state.update_data(time=None)
        await state.set_state(BookingFlow.choosing_time)
        await message.answer(
            f"⛔ Кешіріңіз, <b>{data['date']}</b> күні <b>{norm_time}</b> уақытын басқа клиент алып қойды.\n\n"
            "<b>5/5 қадам:</b> Басқа бос уақытты таңдаңыз:",
            parse_mode="HTML",
            reply_markup=kb_times(booked_times),
        )
        return

    booking_record = {
        "id": int(datetime.now().timestamp() * 1000),
        "cityId": data["city_id"],
        "city": data["city_name"],
        "address": data["address"],
        "user": name_part,
        "username": message.from_user.username if (message.from_user and message.from_user.username) else name_part,
        "phone": phone,
        "service": data["service"],
        "master": data["master"],
        "date": data["date"],
        "time": norm_time,
        "status": "Расталды (TG Бот)",
    }

    ok, status_code = await send_booking_to_site_backend(booking_record)
    if not ok and status_code == 409:
        booked_times = await get_booked_times_for_day(data["city_id"], data["master"], data["date"])
        booked_times.add(norm_time)
        await state.update_data(time=None)
        await state.set_state(BookingFlow.choosing_time)
        await message.answer(
            f"⛔ Серверде <b>{norm_time}</b> уақыты бос емес екені анықталды. Басқа уақыт таңдаңыз:",
            parse_mode="HTML",
            reply_markup=kb_times(booked_times),
        )
        return

    BOOKINGS.append(booking_record)
    await state.clear()
    await message.answer(
        "✅ <b>Жазба сәтті рәсімделді!</b>\n\n"
        f"{format_booking_summary(data)}\n"
        f"• Аты: <b>{name_part}</b>\n"
        f"• Телефон: <b>{phone}</b>\n\n"
        "Жаңа жазба бастау үшін /start басыңыз.",
        parse_mode="HTML",
    )


async def main() -> None:
    token = os.getenv("BOT_TOKEN", "").strip()
    if not token:
        raise RuntimeError("BOT_TOKEN орнатыңыз: $env:BOT_TOKEN='СІЗДІҢ_ТОКЕН'")

    bot = Bot(token=token)
    dp = Dispatcher()
    dp.include_router(router)
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
