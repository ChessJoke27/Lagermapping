"""Zugriff von Tablets (z. B. iPad) im eigenen WLAN.

Standard: Das Programm ist nur am Rechner selbst erreichbar (127.0.0.1).
Mit dem Schalter „Auch Tablets im WLAN“ lauscht es im lokalen Netz – Anfragen
werden aber nur von privaten Netzadressen (WLAN/LAN) angenommen, nie aus dem Internet.
"""
from __future__ import annotations

import ipaddress
import socket
import threading
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import Response
from pydantic import BaseModel

from . import db
from .verwaltung import angemeldet

router = APIRouter(prefix="/api/admin/netz", dependencies=[Depends(angemeldet)])

MODI = ("lokal", "wlan")


def modus() -> str:
    try:
        with db.verbindung() as con:
            r = con.execute("SELECT wert FROM einstellung WHERE schluessel='netz'").fetchone()
        return r[0] if r and r[0] in MODI else "lokal"
    except Exception:
        return "lokal"


def bind_adresse() -> str:
    return "0.0.0.0" if modus() == "wlan" else "127.0.0.1"


def erlaubt(adresse: str) -> bool:
    """Nur dieser Rechner und private Netze (WLAN/LAN) – niemals öffentliche Internet-Adressen."""
    try:
        ip = ipaddress.ip_address(adresse.split("%")[0])
    except ValueError:
        return False
    if getattr(ip, "ipv4_mapped", None):
        ip = ip.ipv4_mapped
    return ip.is_loopback or ip.is_private or ip.is_link_local


def eigene_adressen() -> List[str]:
    """IPv4-Adressen dieses Rechners im lokalen Netz (für den Link/QR-Code)."""
    gefunden = []
    try:  # Trick: „Verbindung“ per UDP öffnen (es wird nichts gesendet) und eigene Adresse ablesen
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("10.255.255.255", 1))
            gefunden.append(s.getsockname()[0])
    except OSError:
        pass
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            gefunden.append(info[4][0])
    except OSError:
        pass
    ergebnis = []
    for a in gefunden:
        ip = ipaddress.ip_address(a)
        if ip.is_private and not ip.is_loopback and a not in ergebnis:
            ergebnis.append(a)
    return ergebnis


class NetzDaten(BaseModel):
    modus: str


@router.get("")
def netz_status() -> dict:
    from .main import PORT, SERVER
    aktiv = getattr(getattr(SERVER, "config", None), "host", "127.0.0.1")
    return {
        "modus": modus(),
        "aktiv": "wlan" if aktiv == "0.0.0.0" else "lokal",
        "adressen": [f"http://{a}:{PORT}" for a in eigene_adressen()],
    }


@router.put("")
def netz_setzen(d: NetzDaten) -> dict:
    if d.modus not in MODI:
        raise HTTPException(400, "Unbekannte Einstellung.")
    with db.verbindung() as con:
        con.execute("INSERT OR REPLACE INTO einstellung VALUES ('netz', ?)", (d.modus,))
    from . import main
    main.neu_starten()  # Server kurz neu starten, damit die Einstellung greift
    return {"ok": True, "neustart": True}


@router.get("/qr")
def qr_code(url: str = Query(..., max_length=100)) -> Response:
    if not url.startswith("http://"):
        raise HTTPException(400, "Ungültige Adresse.")
    import qrcode
    import qrcode.image.svg

    bild = qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, box_size=12, border=2)
    return Response(bild.to_string(), media_type="image/svg+xml")


def neustart_spaeter(server, verzoegerung: float = 0.6) -> None:
    def los():
        server.should_exit = True
    threading.Timer(verzoegerung, los).start()
