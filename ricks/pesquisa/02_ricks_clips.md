# Pesquisa 02 — Ricks Clips: o que faz o visual funcionar

Data: 22/12/2026. Método: só WebSearch/WebFetch (não deu para assistir vídeos). Tudo abaixo vem de páginas de estatística e de análises/tutoriais feitos por terceiros. Marquei o que é **dado verificado**, o que é **afirmação de terceiro** e o que é **inferência minha**.

---

## 1. O canal em números

| Métrica | Valor | Fonte |
|---|---|---|
| Handle | @RicksClips3000 — descrição: "Hey I'm Rick! Just a regular guy who loves doing voiceovers." | https://www.youtube.com/@ricksclips3000/shorts |
| Criado em | 26/08/2025 | Social Blade, vidIQ |
| Inscritos | ~253 mil (22/12/2026); 236 mil em 09/12 (+66 mil em 28 dias) | https://socialblade.com/youtube/handle/ricksclips3000 , https://vidiq.com/youtube-stats/channel/@ricksclips3000/ |
| Views totais | ~505 milhões; ~2 milhões/dia hoje | Social Blade |
| Vídeos | 152 → média ~3,3 mi/vídeo (mas a média esconde a curva: o formato atual é que explodiu) | Social Blade / PostIgniter |
| Frequência | ~2,3 uploads/semana (dom e qua mais comuns) | https://postigniter.com/tools/youtube/channel-analyzer/ricksclips3000 |

**Top vídeos (vidIQ, 09/12/2026):**
1. "The Ancient Jar That Warned an Empire" — 36,2 mi (19/10/2026)
2. "Why Perfect Railroads Don't Work" — 33,6 mi (01/11)
3. "The Job Nobody Wants in Japan" — 19,5 mi (22/10)
4. "Why Sailors Carried Storm Oil" — 17,8 mi (30/10)
5. "Your Brain's Secret Idea Zone" — 16,9 mi (11/10)

Os vídeos mais recentes ("The Spike Effect" 1,8 mi; "Why Astronauts Can't Flush in Space" 1,3 mi) estão bem abaixo do pico de outubro/novembro — **o canal está esfriando** em relação ao auge (dado verificado em PostIgniter/vidIQ).

**História do crescimento (afirmação de terceiros):** antes o canal postava esquetes de humor sobre gameplay de Minecraft; mudou para o formato atual em ~07/10/2026 e o vídeo típico saltou de ~200 mil para ~7,7 mi de views; +90 mil inscritos em 28 dias (tutorial "Nicole AI" via https://sozai.app/transcript/make-videos-like-ricks-clips-claude-workflow/). A Revid diz que os 15 Shorts de 19/10 a 06/11 somaram ~167 mi de views e 4,4 mi de likes, 5 deles acima de 10 mi (https://www.revid.ai/true-story-cartoon-shorts). Outro tutorial diz que "histórias verdadeiras" fazem ~16 mi de média contra ~4 mi das "e se..." (https://videohighlight.com/v/M_1IGXSQX_g).

**TikTok / Instagram:** não encontrei contas oficiais verificáveis do Ricks Clips nessas plataformas. Pode existir, mas não consegui confirmar — tratar o canal como YouTube-first.

## 2. Como são feitos (ferramentas)

**Não há entrevista nem making-of do próprio Rick.** O que existe são engenharias reversas de terceiros, que convergem num pipeline "feito por código":

- **Kit "2.5D stickman" (@caesarscales, via YouMind)** — analisou 20 vídeos mais vistos (~33 mil frames) de um canal deste estilo (não cita o nome, mas o vídeo de ~32 mi bate com o Jar): personagens desenhados em canvas HTML por código (círculos/linhas), poses como recortes 2D salvos; cenário em **Blender EEVEE** montado por Python; **three.js** para planejar trajetória de câmera e posição dos personagens por frame; ElevenLabs para voz, Whisper para timestamps, ffmpeg para glow, legenda e mixagem; SFX grátis (Mixkit/Pixabay). https://youmind.com/landing/x-viral-articles/viral-25d-stickman-claude-kit
- **Pasquale Pillitteri** — pipeline reconstruído (Claude + MCP Blender + Remotion + Whisper), explicitamente "não é o método de nenhum canal". https://pasqualepillitteri.it/en/news/31182/how-to-make-25d-animated-videos-claude-blender
- **Revid** — diz que quem *reproduziu* o formato o fez em código (Claude escreve, three.js monta os sets).
- Tutoriais alternativos usam IA generativa de vídeo (Google Flow + CapCut) — resultado inferior em consistência.

**Conclusão honesta:** a ferramenta real do Ricks Clips é **não verificada**. Mas o consenso dos analistas é: personagem 2D plano + set 3D renderizado com toon/EEVEE + montagem programática. Isso é exatamente a arquitetura do nosso motor (Three.js + Remotion) — estamos na rota certa.

## 3. Câmera

- **A câmera praticamente nunca para.** Análise de 33 mil frames: movimento em 96,6% dos frames, movimento *de câmera* em 83,5%, só 3,4% de frames "mortos" (YouMind).
- **Poucos cortes secos**: "a mediana dos vídeos não tem corte duro" (YouMind); Revid: "baixa, larga, deslizando constantemente, poucos cortes duros". A troca de "plano" acontece por **deslizamento contínuo** de um ponto do set a outro, não por corte.
- Mas a **imagem muda de composição a cada ~2,1–2,5 s** (YouMind: 2,1 s; Nicole AI: 27 "shots" em 65 s no vídeo do Jar = 1 a cada 2,4 s). E **algo novo aparece a cada ~1 s** (prop, personagem, efeito).
- **Altura baixa e lente larga** (Revid) — câmera perto do chão, perto da altura dos personagens, mostrando muito set atrás deles.
- Pillitteri recomenda push-ins lentos e dollies motivados, **sem órbitas contínuas**.
- Inferência: os "whips" são substituídos por *glides* rápidos com whoosh no SFX — o som vende a transição.

## 4. Iluminação e cor

- **Sol baixo e quente contra sombras frias azul-arroxeadas**; sombras **nunca pretas**; verde nunca é a cor dominante (Revid). Ou seja: golden hour permanente, look de "hora mágica".
- **Rosto do personagem sempre branco puro.** A luz da cena *nunca* tinge o personagem de laranja ou azul; um **glow suave** é aplicado no rosto em pós (YouMind). Pillitteri confirma: personagem com material emissivo/sem shading, para a luz do set não escurecê-lo, e **sem sombra realista** — só uma **sombra suave de contato sob os pés**.
- Sets: uma luz-chave motivada (sol/janela), luzes ambientes quentes (velas, tochas, postes), HDRI de preenchimento; **rejeita iluminação de estúdio de três pontos**; profundidade de campo focada onde o personagem está; materiais gastos, nada "perfeitamente limpo" (Pillitteri).
- **Contorno grosso escuro também nos objetos 3D** (não só nos personagens), para os props casarem com os bonecos (YouMind).

**Atenção para o pedido do usuário** ("sol de lado, sombra, luz batendo no rosto"): o que os analistas observam no Ricks Clips é que o *mundo* recebe sol lateral e sombras ricas, mas o *personagem* é praticamente "unlit" — legibilidade acima de realismo. Sugestão de meio-termo: personagem ainda claro e legível, mas com (a) sombra projetada no chão na direção oposta ao sol, (b) um leve rim/meio-tom quente do lado do sol e frio do lado oposto, em baixa intensidade (≤15–20%). Isso dá a sensação de "luz batendo" sem sujar o rosto. Isso é recomendação minha, não observado no canal.

## 5. Personagens e movimento

- Cabeça redonda grande branca, olhos de ponto, corpo de feijão, pernas/braços de palito, contorno escuro grosso (Revid, Pillitteri, Nicole AI).
- **Expressões trocam a cada 0,3–0,8 s; olhos dão "darts"** (movimentos rápidos laterais) (YouMind). Isso é um motor central de "vida" — rosto quase nunca parado.
- Bocas trocam só em **palavras tônicas**; olhos em ~5 estados (neutro, arregalado, semicerrado, fechado, de lado) e bocas em ~5 (Pillitteri).
- Atuação por plano: **pensamento → antecipação → ação → pausa**; "sem quique vazio"; todo movimento começa com um olhar (Pillitteri).
- **O personagem faz exatamente o que o narrador diz, na palavra exata** (YouMind).
- ≥25% dos frames com **3+ personagens** em cena; elenco fixo por arquétipo: herói calmo, zombador sarcástico, narrador (Revid/YouMind). Multidão rindo é recorrente.
- Ancoragem no mundo: **sombra de contato macia sob os pés** (Pillitteri). Não encontrei descrição detalhada do ciclo de caminhada — não verificado.

## 6. Mecânica de objetos e carros

Pouco material específico sobre carros. O que há:
- **Timing físico em frames, não em segundos**: bola caindo 30 cm ≈ 7–8 frames a 30 fps; mais lento que isso "parece flutuar" (Pillitteri). Ou seja: gravidade real (≈9,8 m/s²) para objetos, mesmo com personagens cartoon.
- **Objeto-chave da história é 3D de verdade** (chanfrado, bronze gasto), ganha close-ups e é checado de 6 ângulos (Pillitteri). Ex.: o jarro com dragões e bolas de bronze (Nicole AI).
- **Fundo sempre vivo**: água, fumaça, pássaros, multidões (YouMind).
- **SFX no frame exato do evento físico** (pico da forma de onda alinhado ao frame do impacto).
- Inferência para o nosso bug da bola "travando" ao quicar na calçada: o canal evita isso porque eventos físicos são poucos, curtos e sincronizados a mão; no nosso motor, use física determinística por frame (posição = f(frame), nunca acumulada em tempo real), colisão com a altura real da superfície (calçada vs. rua) e quique com coeficiente de restituição ~0,5–0,7.

## 7. Ritmo e gancho

- Duração mediana **64 s** (56–78 s) (Revid); Pillitteri: 55–70 s, 1080×1920, 30 fps.
- **Narração rápida**: ~220 palavras/min (Revid) / 3,67 palavras/s (YouMind), praticamente sem pausas; voz única levemente acelerada.
- Estrutura: gancho nos 3 primeiros segundos → setup com **um número exato** → zombador ri do herói calmo → 3 escalonamentos → um único "You see," → explicação via experiência cotidiana → payoff nos últimos 10 s; final que provoca debate nos comentários (Revid, Nicole AI).
- Títulos "Why ..." / "The ... That ..." (história + ciência/curiosidade).
- **Legendas**: 1–2 palavras por vez, branco bold com contorno escuro; Nicole AI diz **centralizadas no meio da tela** ("os olhos nunca saem da tela"); Pillitteri sugere base-centro dentro da safe area. Animação de entrada só nas palavras tônicas.

## 8. Som

- **SFX em quase todo corte/movimento**: whoosh nos movimentos de câmera, clink/chime em revelações, thud/squeak em ações, risada de multidão (Nicole AI, YouMind).
- Densidade: ~**8 efeitos a cada 10 s**, sempre abaixo da voz (YouMind). Pillitteri é mais contido (no máx. 2 whooshes) — divergência entre fontes; o canal parece estar mais perto da versão "densa".
- Música de fundo sob a narração, resolvendo na última frase.

## 9. O que explica as views

1. **Formato narrativo** ("riram do gênio" + ciência/história verdadeira) — é o fator nº 1 segundo todas as fontes; o visual era parecido antes, mas o salto de 200 mil → 7 mi coincide com a mudança de formato (afirmação de terceiro).
2. **Densidade visual por segundo**: câmera sempre em movimento, algo novo a cada ~1 s, expressão trocando a cada <1 s → retenção alta em Shorts.
3. **Contraste "barato × caro"**: boneco simplíssimo em cenário rico e iluminado faz o vídeo parecer caro (Nicole AI).
4. **Legibilidade**: rosto branco puro, contorno grosso, legenda central grande — funciona em tela de celular pequena.
5. **Final que gera debate** → comentários → empurrão do algoritmo.
6. **Consistência**: personagens por código (não IA generativa) não "derretem" entre planos.

## 10. O que copiar no nosso motor — Top 10 priorizado

1. **Sol baixo quente + sombras frias arroxeadas (nunca pretas)** no set: DirectionalLight lateral ~15–25° acima do horizonte, cor ~#FFB070; HemisphereLight/ambiente azul-lilás ~#6A6FB0; shadow maps suaves (PCFSoft/VSM) com bias ajustado. Atende diretamente o pedido de "sol de lado".
2. **Personagem legível: rosto quase "unlit" + sombra projetada real no chão** na direção do sol (sprite em plano com `castShadow` por máscara alpha, ou sombra-blob alongada orientada pelo sol) + leve tint quente/frio ≤20% e glow suave no rosto. Nunca deixar o rosto escuro.
3. **Sombra de contato sob os pés** (blob macio) sempre, além da sombra solar — é o que "cola" o boneco ao chão.
4. **Física determinística por frame** para bola/carros (pos = f(frame), gravidade real, colisão com a altura da superfície correta — calçada ≠ rua, restituição 0,5–0,7, damping), elimina as "travadas"; carros com aceleração/frenagem suaves (ease), rodas girando por distância percorrida (ângulo = distância / raio), leve inclinação de carroceria em curvas e frenagens.
5. **Câmera sempre viva**: baixa, lente larga (FOV ~50–60° vertical), glides contínuos entre "planos", nova composição a cada ~2–2,5 s, quase sem cortes secos; sem órbitas longas. Nenhum frame totalmente parado (meta <5%).
6. **Algo novo a cada ~1 s** e **fundo sempre vivo** (pedestres, pássaros, fumaça, carros passando ao fundo).
7. **Rosto ativo**: troca de expressão a cada 0,3–0,8 s, olhos com "darts", boca só nas palavras tônicas; personagem executa a ação na palavra exata do narrador (sincronizar por timestamps Whisper).
8. **Contorno escuro grosso também nos objetos 3D** (outline por inverted hull ou pós-processo de bordas) + materiais levemente gastos, para casar boneco 2D e mundo 3D.
9. **Legendas 1–2 palavras, branco bold com contorno escuro**, grandes, perto do centro (fora dos rostos), pop só em palavras tônicas.
10. **SFX denso e sincronizado ao frame** (~6–8 por 10 s): whoosh em cada glide de câmera, thud no quique da bola/porta, motor/pneu nos carros, risada de multidão; tudo abaixo da voz. Duração-alvo 55–70 s, 30 fps.

---

**Limites desta pesquisa:** não assisti nenhum vídeo; não há entrevista do criador; os números de frames/cortes vêm de análises de terceiros não auditadas (uma delas nem cita o canal pelo nome); não encontrei contas TikTok/Instagram oficiais nem descrição do ciclo de caminhada ou de carros nos vídeos do Ricks Clips.
