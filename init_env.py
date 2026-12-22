from pathlib import Path
from secrets import token_urlsafe

root = Path(__file__).resolve().parent
template = (root / ".env.example").read_text()
config = template.replace("SECRET_KEY=change-me", "SECRET_KEY=" + token_urlsafe(64))
with (root / ".env").open("x") as out:
    out.write(config.replace("change-me", token_urlsafe(36)))
