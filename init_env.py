from pathlib import Path
from secrets import token_urlsafe

root = Path(__file__).resolve().parent
with (root / ".env").open("x") as out:
    for line in (root / ".env.example").read_text().splitlines():
        print(line + token_urlsafe(48) if line.endswith("=") else line, file=out)
