

## LEIA PRIMEIRO: MANUAL_RETENCAO.md (24/12/2026)
Todo roteiro e todo vídeo seguem ricks/MANUAL_RETENCAO.md (gancho, esqueleto de 45 s com revelação a 70–85%, pista escondida, silêncio + freeze-slam na virada, loop final, cores, som com música −17 dB e corte na virada, receitas de música). Em caso de conflito com regras antigas deste arquivo, o MANUAL vence.
# Estilo Ricks Clips (aprovado pelo dono em 21/12/2026)

Bonecos 2D (kit) + cenários 3D detalhados, câmera SEMPRE em movimento e TUDO o que a narração cita aparece na tela.
Vídeos de referência prontos: `src/videos/10_centavo3`, `11_segredos1..13_segredos3`, `14_abraco1..16_abraco3` (copie o mais parecido).

## Montar a pasta (sandbox)
```
cd ricks && npm ci            # Remotion + three r187 (uns 2-3 min)
# tsconfig.json: "@story/*": ["src/videos/<id>/*"]  (troque o id)
VIDEO=<id> npx remotion bundle src/index.ts --out-dir ~/bundle_<id>
npx remotion still ~/bundle_<id> Video out.jpeg --frame=N --gl=swangle --browser-executable=/usr/bin/google-chrome
```
Render final: 2 workers com `python3 src/engine/tools/render_frames.py ~/bundle_<id> out/fr_<id> A B 60`
(metade dos quadros cada; ~4-8 s/quadro/worker no sandbox; 60 s de vídeo ≈ 60-90 min). Depois
`python3 src/engine/tools/assemble.py out/fr_<id> mix.wav final.mp4 <total>`.

## Do áudio ao vídeo
1. Tempos de palavras: `python3 ../engine/kit/tools/timing.py voice.mp3 script.txt --out work` (script = texto exato do e-mail).
2. `marked.txt` = o roteiro com `[shot]` antes de cada batida (1 batida a cada 2-4 s, um shot por objeto/ação citada).
   `python3 src/engine/tools/timeline.py marked.txt work/words.json voice.wav src/videos/<id>/timeline.ts`
   (cuidado: `T(shot, palavra)` usa a palavra como está no words.json, ex. `meia-noite.`).
3. `stage.ts`: quem está onde por shot (`LOC` escolhe o cenário). Abraço = dois de lado, frente a frente, `act: 'push'`.
4. `props.tsx`: TODO objeto citado vira prop 3D (moeda, pinça, carteira, caderno, celular, cachorro, placa...).
   Use `engine/kits/props/common.tsx` (moedas, raios de brilho, estrelas, lanterna, pinça, cachorro, gato, notebook, tela, página)
   e `engine/kits/props/bubbles.tsx` (balões com ícones: o que o personagem diz/pensa). Glow + raios no objeto importante.
5. `takes.ts`: 2-4 keys por shot (`move: 'dolly' | 'arc' | 'pullpush' | 'whip'`), `push` em toda key, `settle` no corte,
   insert `prop:<nome>` CU/MCU no objeto quando ele é citado, KICKS nas palavras fortes, WHIPS nas trocas de lugar, FLASHES nas revelações.
6. `set.tsx`: cenários (`Sala` casa, `Esgoto`, `Campo`, loja `Set`, rua `Town`) + `export const Overlay = seriesOverlay({part, next, endAt})`
   para séries (selo PARTE N + cartão "PARTE N+1 NO PERFIL ↑"). Última parte: `seriesOverlay({part})` e shot final `bordao` com `extra: 'sepia'`.
7. `look.ts`: `TOD` (day/golden), `INTERIOR.shots` (interiores), `MOOD(f)` (0 dia … 0.85 noite).
8. Stills de 20-30 quadros → folha → corrigir câmera dentro de parede/poste, objeto fora do quadro, legenda cobrindo o objeto. Só então renderize.
9. Som (v2, pedido do dono em 22/12): `audio.py` com `engine/common/sound.py`. A trilha `S.music(...)` agora é a trilha cômica de pizzicato (baixo no 1 e 3, acordes no 2 e 4, melodia em pizzicato e assobio, woodblock leve) de `engine/common/music2.py`: **nada de sinos/marimba**. Para cenas de noite/roubo/suspense use `music2.comedy(S, ..., sneaky=[(t0, t1)])` (modo 'na ponta dos pés'). **Todo acontecimento visível tem barulhinho**, com `from sfx2 import *` (`engine/common/sfx2.py`): moeda caindo `coin_drop`, lanterna/interruptor `click`, passos `steps`, bater na porta `knock`, queda `thud`, bueiro/água `splash_echo`, vidro/xícara `glass`, papel `swish`, objeto aparecendo `sparkle`, pancada `punch`, risada `crowd_laugh`, susto `gasp`, ronco `snore`, fritura/queimado `sizzle`, bip `camera_beep`/`alarm_beep`, moedas `coins_pour`, mola `boing`, movimento rápido `zip_`; cada efeito começa no quadro em que a ação aparece. Mixagem: `ricks/src/engine/tools/ricksmix.py` (`ricks_mix(S)`): música contínua −12,5 dB sob a voz, efeitos −11 dB, master −14 LUFS. Exemplo completo: `ricks/src/engine/tools/remix2.py` (blocos de efeitos por vídeo).

## Estilo "dopamina" (aprovado pelo dono em 23/12/2026) — PADRÃO A PARTIR DE AGORA
Renderize SEMPRE com `RF_PROPS` apontando para `{"exp":"dopa+fsz=-0.4+shop=0.6"}` (stills: `EXP="dopa+fsz=-0.4+shop=0.6"`). O flag `dopa` liga:
- **Legenda**: 1 palavra MAIÚSCULA, grande, que entra com "pulo" e leve inclinação; palavras fortes (6+ letras ou fim de frase) em amarelo, números/negações (nada, nunca, não, nenhum, ninguém) em vermelho.
- **Cores**: saturação 1.38, contraste 1.1.
- **Câmera**: zoom-batida + giro leve em todo corte, empurrão contínuo em cada cena, tranco de zoom nas palavras fortes, balanço de câmera na mão.
- **Expressões exageradas, SEM balões de fala**: o kit troca happy→grin, surprised→shock, angry→rage, proud→smug; olhos/boca maiores, sobrancelha mais expressiva, "pulo" da cabeça na troca de expressão; bochecha corada, lágrimas de riso, veia de raiva. Novas expressões `laugh` (gargalhada animada com lágrimas) e `cry`. Balões (`say`/`bubAt`) ficam invisíveis: use a EXPRESSÃO para contar a emoção (riso = `laugh`, bronca = `angry`).
- **Voz/ritmo 8 % mais rápido**: depois do `assemble.py`, acelere o vídeo inteiro (imagem+som juntos):
  `ffmpeg -i n.mp4 -filter_complex "[0:v]setpts=PTS/1.08,fps=30[v];[0:a]atempo=1.08,loudnorm=I=-14:TP=-1:LRA=7[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k final.mp4`
  e divida os tempos do .srt por 1.08.
