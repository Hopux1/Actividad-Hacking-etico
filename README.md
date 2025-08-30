# 🎓 Simulación académica de phishing (Flask + SQLite)
> Solo para fines académicos, corriendo **en local**. No usar credenciales reales.

## Instalación rápida
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt
python app.py
```
- Login en: http://127.0.0.1:5000
- Panel (solo admin): http://127.0.0.1:5000/panel?key=<tu_token>

## Metadatos capturados
- user_agent (crudo y parseado a browser/os/device)
- ip (vista por servidor)
- timestamp (UTC)
- cookie_demo (de demostración)
- screen_resolution, timezone, language
- geo_lat/geo_lon (solo si el usuario acepta)
