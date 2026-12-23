# 01 — Referência da vida real: luz, sombra e mecânica (regras codáveis)

Unidades: metros, segundos, graus, 30 fps (1 frame = 33,3 ms). "Fonte" = dado publicado. "Estimativa" = valor de engenharia/prática sem fonte direta encontrada nesta pesquisa (usar como ponto de partida e ajustar a olho).

---

## 1. Luz e sombra

**L1. Proporção sol : céu (key : fill).** Sol direto ao meio-dia ≈ 120.000 lux; sombra só com céu azul ≈ 20.000 lux; dia nublado 1.000–2.000 lux. Ou seja, num dia limpo, o lado na sombra recebe ~1/6 da luz do lado no sol (~2,6 stops).
- Código: `sunIntensity = 1.0`, `hemiSkyIntensity ≈ 0.17–0.25` (meio-dia limpo). Nublado: sol 0–0,15 e céu 1,0 (luz quase só difusa, sem direção).
- Fonte: https://en.wikipedia.org/wiki/Daylight

**L2. Sombras são azuladas, não pretas.** Onde o sol é bloqueado, só chega luz do céu, que é azul (espalhamento de Rayleigh). A cor da sombra = cor do objeto × cor do céu.
- Código: sombra planar dos bonecos com `color = #3a4a6a` a `#4a5878` e `opacity 0.35–0.55` (meio-dia); nunca `#000` puro. No lado escuro do rampa de luz do personagem, multiplicar por azul frio (`#b8c8e8`), não por cinza.
- Fonte: https://en.wikipedia.org/wiki/Shadow

**L3. Comprimento da sombra = altura / tan(elevação do sol).**
| Momento | Elevação | Sombra de 1,7 m |
|---|---|---|
| Meio-dia trópico | 70–80° | 0,3–0,6 m |
| Meio da manhã/tarde | 35–45° | 1,7–2,4 m |
| Golden hour | 10–12° | 8–9,6 m (≈5× a altura) |
- Fonte (cotangente): https://en.wikipedia.org/wiki/Shadow ; golden hour 10–12°: https://en.wikipedia.org/wiki/Golden_hour_(photography)

**L4. Suavidade da sombra cresce com a distância do ponto de contato.** O sol tem diâmetro angular 0,52–0,54°. Largura da penumbra ≈ `d × tan(0,53°) ≈ d / 108`, onde d = distância entre o ponto que projeta e o chão. Pés: penumbra 0 (sombra nítida, colada). Cabeça a 1,7 m com sol a 45°: d ≈ 2,4 m → borda borrada ~2,2 cm. Golden hour: d ≈ 9 m → ~8 cm.
- Código: blur da sombra planar variando linearmente do pé (0) até a ponta (d/108). Implementável como gradiente de opacidade/blur ao longo do eixo da sombra.
- Fonte: https://en.wikipedia.org/wiki/Angular_diameter + https://en.wikipedia.org/wiki/Shadow

**L5. Sombra de contato (AO) sempre presente.** Mesmo com sol bloqueado ou nublado, há um escurecimento oval sob os pés (céu também é ocluído pelo corpo). Estimativa: elipse 1,2× largura dos pés, opacidade 0,5–0,7 no centro, raio de queda 10–20 cm, independente da direção do sol. É o que "cola" o boneco no chão — a falta disso dá sensação de flutuar.
- Estimativa (prática de render; fundamento físico em L2).

**L6. Temperatura de cor por hora do dia** (converter Kelvin → RGB para `sun.color` e `sky.color`):
| Situação | K |
|---|---|
| Nascer/pôr do sol | 2.000 |
| 1 h após nascer | 3.500 |
| 2 h após nascer | 4.500 |
| Sol médio ao meio-dia | 5.300 |
| Céu nublado | 6.500 |
| Sombra em dia limpo | 8.000 |
| Céu azul limpo | 12.000 |
| Tungstênio (interior) | 3.000 |
| Vela | 2.000 |
- Regra: sol quente + sombra fria (azul) = contraste complementar. Na golden hour, sol 2.500–3.500 K e preenchimento 8.000+ K.
- Fonte: https://www.ephotozine.com/article/colour-temperature-tables-23151

**L7. Noite na rua.** Lâmpadas de sódio 1.400–2.700 K (laranja quase monocromático, 589 nm — dessatura tudo para laranja); LED urbano moderno 3.000–4.000 K (estimativa). Luz pontual cai com 1/d² (`PointLight.decay = 2`). Lua cheia ≈ 0,25 lux: fill azul muito fraco.
- Fonte: https://en.wikipedia.org/wiki/Sodium-vapor_lamp ; lux noturno: https://en.wikipedia.org/wiki/Daylight

**L8. Golden hour tem menos contraste.** Sombras menos escuras e realces sem estourar; meio-dia = sombras duras e escuras. Código: no pôr do sol, subir fill para 0,35–0,5 do sol; ao meio-dia, 0,17–0,25.
- Fonte: https://en.wikipedia.org/wiki/Golden_hour_(photography)

**L9. Perspectiva atmosférica (neblina).** Com a distância: contraste cai, saturação cai, cor tende ao azul do céu (ou laranja no pôr do sol). Lei de Koschmieder: `contraste(d) = C0 · e^(−σd)`, visibilidade `V = 3,912/σ`. Cidade limpa V ≈ 10–20 km (estimativa) → numa rua de 200 m o efeito é pequeno: misturar 5–15% da cor do céu nos prédios do fundo, não mais.
- Código: `scene.fog = new THREE.FogExp2(skyColor, density)` com density ≈ 0,002–0,006 /m (ajustar à escala da cena).
- Fonte: https://en.wikipedia.org/wiki/Aerial_perspective ; https://glossary.ametsoc.org/wiki/Airlight_formula

**L10. Luz de janela em interiores (estimativa).** Retângulo de sol no chão com a mesma direção/cor do sol externo; o resto da sala iluminado por luz rebatida (chão/paredes) quente e fraca: 10–20% da intensidade do retângulo. A luz cai rápido com a profundidade da sala (2–3× mais escuro a cada ~2 m de distância da janela).

---

## 2. Caminhar e corpo

**C1. Ritmo básico.** Cadência ≈ 117 passos/min (≈1,95 passos/s, ou 1 passo a cada ~15 frames a 30 fps). Passo 66 cm (mulher) – 79 cm (homem); passada (2 passos) 132–158 cm; velocidade 1,31–1,54 m/s. Pés afastados lateralmente ~7–8 cm; ponta do pé virada 6–7° para fora.
- Regra de ouro anti-patinação: `distância andada por passo = comprimento do passo`; velocidade = cadência × passo. Se o roteiro pede velocidade v, calcular a fase do ciclo pela distância percorrida (`phase += dx / stepLength`), nunca pelo tempo.
- Fonte: https://ouhsc.edu/bserdac/dthompso/web/gait/KNMATICS/stride.htm

**C2. Sobe-e-desce do corpo.** Centro de massa oscila ~5 cm na vertical, **2 ciclos por passada** (1 por passo): ponto mais BAIXO no apoio duplo (calcanhar tocando), mais ALTO no meio do apoio (perna esticada embaixo). Lateral: ~6 cm (amplitude), **1 ciclo por passada**, desvio máximo sobre o pé de apoio no fim do meio-apoio.
- Código: `bobY = −A·cos(2π·2·p)` com A ≈ 2–2,5 cm (pico a pico 4–5 cm), `p` = fase da passada 0..1, mínimo no contato do calcanhar; `swayX = B·sin(2π·p)` com B ≈ 2–3 cm. Para o boneco 2D (card), aplicar bob na cabeça/corpo e sway como leve inclinação (1–2°).
- Fonte: https://ouhsc.edu/bserdac/dthompso/web/gait/KNMATICS/gait.htm

**C3. Braços.** Cada braço balança junto com a perna OPOSTA (braço esquerdo à frente com pé direito à frente). Abaixo de ~0,8 m/s (andar devagar) os braços fazem 2 oscilações por passada; acima, 1:1. Amplitude cresce com a velocidade. Estimativa de amplitude: ombro ±10–15° andando normal, ±25–35° andando rápido; correndo, cotovelo dobrado ~90° (andando, braço quase reto).
- Fonte: https://en.wikipedia.org/wiki/Arm_swing_in_human_locomotion ; cotovelo andar×correr: https://hsrc.himmelfarb.gwu.edu/smhs_psych_facpubs/1801

**C4. Corrida.** 150–165 passos/min (trote), 160–180 (moderado), 170–190 (rápido) → ~2,7–3,2 passos/s (1 passo a cada 9–11 frames). Há fase de voo (os dois pés no ar). Estimativa: oscilação vertical 6–10 cm, tronco inclinado 5–10° para frente.
- Fonte: https://www.nike.com/a/what-is-cadence-running

**C5. Começar a andar (antecipação real).** Antes do primeiro passo há ajustes posturais de ~500 ms em ritmo natural (~300 ms com pressa): o corpo primeiro desloca o peso para trás e para o lado do pé que vai ficar de apoio, só depois inclina para frente e solta o pé.
- Código: 0–0,3 s: corpo shift 2–3 cm para o lado do pé de apoio + leve recuo; 0,3–0,5 s: inclina 3–5° para frente; 0,5 s: primeiro passo (mais curto, ~60% do passo normal). Velocidade atinge regime em ~2–3 passos (estimativa).
- Fonte: https://pmc.ncbi.nlm.nih.gov/articles/PMC8543010

**C6. Parar (estimativa).** Leva 1–2 passos; último passo mais curto (~50–70%); tronco inclina 2–4° para trás no último apoio e depois volta com pequeno overshoot (~1°, 0,3 s). Nunca parar em frame único.

**C7. Meio-fio / degrau.** Meio-fio típico 15 cm (estimativa). Regras: (a) o PÉ muda de altura só no instante de pousar (planta no novo nível); (b) o QUADRIL/corpo sobe suavemente ao longo do passo inteiro (~0,5 s), nunca no mesmo frame; (c) o pé em balanço precisa de folga: levantar até `altura_do_degrau + 5–10 cm` antes de chegar à borda; (d) a fase de subida usa mais flexão de joelho — no 2D, encurtar a perna/dobrar um pouco no passo de subida.
- Código: `bodyY = lerp(levelA, levelB, smoothstep(tStepStart, tStepEnd, t))` + bob de C2; pé: `footY = max(levelUnderFoot, arcoDoBalanço)`. Isso elimina o "tranco" ao atravessar a calçada.
- Base: cinemática de escada https://pmc.ncbi.nlm.nih.gov/articles/PMC9219291

---

## 3. Objetos (bola, moeda, papel, tecido)

**O1. Coeficiente de restituição (e) real.** `e = √(h_volta / h_queda)`.
| Bola (superfície dura) | e |
|---|---|
| Basquete FIBA (1,8 m → 1,035–1,085 m) | 0,76–0,78 |
| Tênis ITF | 0,73–0,78 |
| Tênis de mesa | ~0,88 |
| Golfe (máx.) | ≤0,83 |
| Futebol | não especificado; estimativa 0,70–0,80 em concreto, 0,5–0,6 em grama |
- Conclusão: os 0,55–0,62 atuais são baixos para bola cheia em asfalto/calçada — usar 0,75 (basquete/futebol na rua), 0,55 só para grama ou bola murcha.
- Fonte: https://en.wikipedia.org/wiki/Bouncing_ball ; https://www.topendsports.com/biomechanics/coefficient-of-restitution.htm

**O2. Sequência de quiques analítica (fórmula fechada).** Velocidade de impacto `v0 = √(2gh)`; após cada quique `v(n+1) = e·v(n)`; tempo de voo do quique n `T(n) = 2·v(n)/g`; altura `h(n) = e^(2n)·h0`. Tempo total até parar = `(v0/g)·(1 + 2e/(1−e))` — é FINITO (os quiques aceleram e somem). Cortar para repouso quando `h(n) < 0,5 cm` (menor que 1 px de sombra): a partir daí, bola fica no chão e só rola.
- Anti-travada: calcular a posição como função pura do tempo (qual quique estamos + parábola dentro dele), nunca por integração frame-a-frame com colisão — isso causa "tremor/stick" nos quiques pequenos.
- Exemplo: basquete de 1 m, e = 0,76 → quiques 0,58 / 0,33 / 0,19 / 0,11 m; tempo total ≈ 3,0 s.

**O3. Contato com o chão é instantâneo.** Bola de futebol fica 8 ms em contato, basquete 11 ms — MENOS que 1 frame (33 ms). Na vida real a câmera quase nunca captura o achatamento.
- Código: squash no máximo em 1 frame, 5–10% de achatamento só nos quiques fortes (v > 4 m/s); nos pequenos, sem squash. Nunca "segurar" a bola no chão por vários frames.
- Fonte: https://arxiv.org/pdf/1708.01282

**O4. Quique com velocidade horizontal e giro.** Bola sem giro que quica perde parte da velocidade horizontal e sai girando (topspin). Estimativa: velocidade horizontal × 0,6–0,8 a cada quique; depois que parar de quicar, ela rola com `ω = v/r` (rotação visual casada com o deslocamento). Backspin pode até fazer voltar.
- Fonte qualitativa: https://en.wikipedia.org/wiki/Bouncing_ball

**O5. Rolando até parar.** Desaceleração constante `a = Crr·g` (velocidade cai em linha reta, não exponencial). Estimativas: bola no asfalto Crr ≈ 0,02–0,04 (a ≈ 0,2–0,4 m/s²); grama 0,05–0,15 (0,5–1,5 m/s²); carpete ~0,05. Distância até parar = `v²/(2a)`: bola a 3 m/s no asfalto rola ~11–22 m. Pneu de carro no concreto 0,010–0,015 (referência).
- Fonte (Crr pneu e conceito): https://en.wikipedia.org/wiki/Rolling_resistance

**O6. Moeda caindo.** (a) quica 2–4 vezes, baixo e rápido (estimativa e ≈ 0,3–0,5 em piso duro); (b) se cair de quina, rola em círculo e entra em "spin-down": inclina cada vez mais, o bamboleio ACELERA (lei de potência, expoente ≈ −1/3 até a singularidade em t0) e o som sobe de frequência até parar de repente. Um disco de Euler gira ~100 s; moeda comum, poucos segundos (estimativa 3–8 s).
- Código: `wobbleRate(t) = k·(t0 − t)^(−1/3)`, inclinação `→ 0` no fim; última fase em ~0,5 s com tremido rápido + "trrrr" ascendente.
- Fonte: https://en.wikipedia.org/wiki/Euler%27s_Disk ; https://physicsworld.com/a/the-physics-of-a-spinning-coin/

**O7. Papel caindo.** Dois modos: FLUTTER (balança de um lado ao outro como pêndulo, deslizando) e TUMBLE (gira em torno de si e deriva lateralmente). Papel mais "pesado"/rígido em relação ao tamanho → tumble. Estimativa: folha A4 desce a 0,5–1 m/s, período de oscilação 0,6–1,2 s, desvio lateral ±20–40 cm, inclinação até ±45°; no fim de cada balanço ela "sobe" um pouquinho (glide) antes de virar.
- Fonte: https://dragonfly.tam.cornell.edu/falling_paper.html ; https://physicsworld.com/a/flutter-and-tumble-in-fluids/

**O8. Tecido/bandeira/toldo.** Frequência de bater `f ≈ St·U/L` com St ≈ 0,1–1 (típico ~0,5); U = vento m/s, L = comprimento. Bandeira de 1 m com vento 3 m/s → ~1,5 Hz. Frequência proporcional ao vento. Toldo (lona esticada) só ondula a borda: estimativa 0,3–0,8 Hz, ±1–3°, com ruído (não senoide pura: somar 2–3 senos de frequências não múltiplas).
- Fonte: https://arxiv.org/html/2602.06237v1

---

## 4. Carros

**K1. Acelerar e frear na cidade.** Aceleração confortável ≈ 2,0 m/s² (0→50 km/h em ~7 s). Frenagem confortável ≈ 3,4 m/s²; forte/emergência ≥ 4,5 m/s² (estimativa: pneu em asfalto seco chega a 7–9 m/s²).
- Código: perfis de velocidade com jerk limitado (rampa em ~0,5 s até a aceleração alvo — nunca degrau). Distância de parada a 40 km/h com 3,4 m/s² = 18 m.
- Fonte: https://www.fhwa.dot.gov/publications/research/safety/06033/appendixa.cfm

**K2. Mergulho ao frear e agachamento ao acelerar.** Transferência de carga `ΔW = m·a·h/L` (h = altura do CG ~0,55 m, L = entre-eixos ~2,6 m). Estimativa para carro de passeio: pitch ≈ 3–4°/g → frenagem confortável (0,35 g) ≈ 1–1,5° nariz para baixo; acelerando (0,2 g) ≈ 0,5–0,8° traseira para baixo. Ao parar totalmente, o carro "volta" com 1 oscilação amortecida (a cabeça de quem está dentro balança).

**K3. Rolagem em curva.** Carro de produção a 0,8–0,9 g rola ~6° (≈7°/g); sedã pesado/esportivo firme 4–5°/g. Curva urbana típica (0,2–0,3 g) → 1,5–2° inclinando para FORA da curva.
- Fonte: https://eng-tips.com/threads/body-roll.97831

**K4. Suspensão = mola amortecida.** Frequência natural: carro comum 0,5–1 Hz; esportivo 1–1,5 Hz. Estimativa de amortecimento ζ ≈ 0,25–0,4 (1 overshoot visível e some).
- Código: para pitch/roll/altura usar mola crítica-sub: `x'' = −ω²(x − alvo) − 2ζωx'`, ω = 2π·1,0. Alvo do pitch = `kPitch·aLongitudinal`, alvo do roll = `kRoll·aLateral`. Buracos/juntas: impulso de 1–2 cm na roda + mesma mola.
- Fonte: https://hpacademy.com/courses/suspension-tuning-and-optimization/foundation-concepts-suspension-frequency

**K5. Rodas e efeito estroboscópico.** `ω = v/r` (r ≈ 0,30 m). A 36 km/h: ω = 33 rad/s → 63°/frame a 30 fps. Com 5 raios (72° entre raios) a roda parece girar devagar ou PARA TRÁS. Regra: acima de ~15 km/h, substituir raios por textura borrada (blur radial) ou rotacionar a roda em `ω·dt` mas aplicar motion blur angular; filmagem real faz exatamente isso (shutter 1/60).
- Derivado de K1 + C1 do shutter (Câmera).

**K6. Detalhes que vendem realidade (estimativa).** Carro parado em marcha lenta vibra 0,5–1 mm a ~15–25 Hz (motor); ao arrancar, leve torção de roll (~0,3°) pelo torque do motor; pneus da frente esterçam até ~35° em manobra, ~2–5° em curva normal; carroceria nunca se move "colada" na roda.

---

## 5. Câmera real

**R1. Motion blur com obturador 180°.** Exposição = metade do frame: `shutter = 1/(2·fps)` → 1/60 s a 30 fps. Cada frame deve mostrar o borrão do movimento de MEIO frame. 90° fica "picado/nervoso"; 360° fica "melado".
- Código: no Remotion/Three, acumular 4–8 sub-amostras temporais dentro de [t, t + 0,5/30] e fazer média (ou velocity buffer). Aplicar ao menos em rodas, bola rápida, braços em corrida e pans de câmera.
- Fonte: https://www.studiobinder.com/blog/what-is-the-180-degree-shutter-rule/

**R2. Tremor de câmera na mão.** Amplitude máxima ~0,43–0,53° (yaw/pitch), espectro 1/f: componente dominante lenta 1–2 Hz + tremor fisiológico pequeno 8–12 Hz.
- Código: `shake = Σ noise` com 0,30°@1,2 Hz + 0,15°@2,7 Hz + 0,03°@9 Hz (Perlin/sinos não harmônicos), roll ≈ metade do yaw. Num quadro vertical com FOV horizontal ~45°, 0,5° ≈ 12 px. Gimbal/estabilizado: 10–20% disso (0,05–0,1°), só a parte lenta.
- Fonte: https://image-engineering.de/content/library/conference_papers/before_2009/Image_stabilizing.pdf

**R3. Câmera acompanhando pessoa andando (estimativa).** Operador andando adiciona bob vertical de 1–2 cm na cadência dele (~2 Hz) mesmo com gimbal; câmera "atrasa" 0,2–0,4 s em relação ao sujeito (follow com mola, ζ ≈ 0,7–1), nunca grudada no pixel.

**R4. Exposição/balanço de branco (estimativa).** Câmeras reais ajustam exposição lentamente (0,5–1,5 s) ao passar do sol para a sombra; isso vende realismo em cortes de interior/exterior.

---

## Top 10 mudanças para o motor (prioridade)

1. **Bola 100% analítica por quique (O2/O3):** posição = função do tempo, e real 0,75 em calçada (0,55 só grama), corte para repouso em h < 0,5 cm, depois rolagem com `a = Crr·g` e `ω = v/r`. Squash só 1 frame. → mata as "travadas" da bola.
2. **Altura do corpo suavizada em degrau/meio-fio (C7):** pé muda de nível só ao pousar; quadril interpola com smoothstep ao longo do passo (~0,5 s); pé em balanço sobe `degrau + 5–10 cm`. → mata o tranco na calçada.
3. **Ciclo de caminhada guiado por distância (C1/C2):** fase = distância/comprimento do passo (0,66–0,79 m), cadência ~2 passos/s, bob 4–5 cm pico-a-pico 2×/passada (mínimo no calcanhar), sway lateral 1×/passada. → fim da patinação.
4. **Sombras azuladas + sombra de contato (L2/L5):** sombra `#3a4a6a` opacidade 0,35–0,55, nunca preta; elipse AO sob os pés sempre ligada.
5. **Proporção sol:céu e temperatura de cor por hora (L1/L6/L8):** presets: meio-dia (5.300 K, fill 0,2), tarde (4.500 K, 0,25), golden hour (2.500–3.500 K, sol 10–12°, fill 8.000 K 0,4), nublado (sol 0,1, céu 1,0, 6.500 K), noite (sódio 2.000 K / LED 3.500 K, decay 2).
6. **Sombra com comprimento e penumbra físicos (L3/L4):** comprimento = h/tan(elevação); blur da sombra crescendo do pé (0) até a ponta (d/108).
7. **Suspensão do carro como mola amortecida (K2/K3/K4):** 1 Hz, ζ 0,3; pitch alvo 3–4°/g (≈1–1,5° freando), roll ~6–7°/g para fora da curva; aceleração 2,0 m/s², frenagem 3,4 m/s² com jerk limitado.
8. **Motion blur 180° (R1/K5):** sub-amostras em meio frame; rodas acima de 15 km/h com blur radial para evitar giro "para trás".
9. **Antecipação e parada realistas (C5/C6):** 0,3–0,5 s de shift de peso antes do 1º passo (mais curto), parada em 1–2 passos com overshoot de tronco ~1°.
10. **Câmera de mão/gimbal com ruído 1/f (R2/R3) + leve neblina atmosférica (L9):** 0,3°@1,2 Hz + 0,15°@2,7 Hz + 0,03°@9 Hz (gimbal ×0,15), follow com atraso 0,2–0,4 s; FogExp2 misturando 5–15% da cor do céu nos prédios distantes.
