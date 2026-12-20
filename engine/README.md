# Motor dos shorts "imagina se fosse verdade"
- `kit/` engine original (three.js + cards 2D + ink + DOF); `common/` mundo compartilhado, personagens extras, helpers de historia, som (`sound.py`) e finalizacao com bordao (`finish.py`).
- Novo video: `bash common/mk.sh <slug>` (ajuste S= no script), escreva `web/story.js` (veja `exemplos/`), `python3 timing.py voice.mp3 script.txt --out work`, stills, `node render.mjs frames "0-<catch-1>"`, `python3 audio.py`, `python3 common/finish.py <slug> <total> <catch_frame> <linha2_frame>`.
- Videos publicados ficam na raiz (link raw publico usado pelo Windsor).
- **Série de Natal** (`exemplos/serie-natal-1`): set `SETS.natal` no world.js = sala da vó Cida (0), rua com a loja de música e o relógio (+50), shopping (+100); `worldAt` precisa devolver `natal: 1` e `cam`. Nas próximas partes, copie o story.js e mude `PARTE`, `VALOR`, `META`, `DIAS` no topo (contador fixo `T.fxNatalHud`). Personagens: `romanVo` (vó Cida), `romanNoel` (gorro/barba), `donoLoja`. Peças: `fxSanfona`, `fxPig`, `fxSeDer`, `fxRifa`, `fxKnit`.
- finish.py desta parte: `serie-natal-1 1567 1524 1539 "PARTE 2" "NO PERFIL ↑"`. O render leva ~17 min em 2 processos.
