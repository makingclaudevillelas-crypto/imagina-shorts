# Realismo em animação 3D com personagens 2D: técnicas e implementação em Three.js

Agente 3 de 3. Pesquisa web, dez/2026. Stack de referência: Three.js r187, R3F, @react-three/postprocessing (pmndrs), Remotion, render offline no SwiftShader (sem GPU, de 3 a 5 s por frame).

**Regra de ouro para o render offline:** tudo precisa ser função pura do número do frame. Nada de `Math.random()` sem seed, `clock.getDelta()`, `useFrame` acumulando estado ou passes "temporais" que dependem do frame anterior. O Remotion pode renderizar frames fora de ordem e em paralelo. Muitas das "travadas" que você vê (bola quicando, personagem atravessando a calçada) costumam vir de estado acumulado entre frames ou de colisão que não é avaliada no frame exato. A solução está na seção Movimento.

---

## 1. Luz

| Técnica | Efeito visual | Custo | Como fazer em Three.js | Determinístico? |
|---|---|---|---|---|
| **Céu físico (Sky)** | Céu com gradiente correto, horizonte claro e cor que muda com a altura do sol | Baixo | `three/examples/jsm/objects/Sky.js` (ou `SkyMesh` no WebGPU). Parâmetros: `turbidity` 2 a 10, `rayleigh` 1 a 3, `mieCoefficient` cerca de 0.005, `mieDirectionalG` cerca de 0.8, `sunPosition` igual à direção da DirectionalLight. Docs: https://threejs.org/docs/pages/SkyMesh.html | Sim |
| **IBL / PMREM do próprio céu** | Luz ambiente que vem do céu: azulada nas sombras e quente no lado do sol. É o maior salto de "realismo" barato que existe | Médio, uma vez por cena | `pmrem.fromScene(skyScene)` e depois `scene.environment = rt.texture`. Ajuste `scene.environmentIntensity` entre 0.3 e 0.8. Docs: https://threejs.org/docs/pages/PMREMGenerator.html. No drei: `<Environment>` com `<Sky>` ou um HDRI (Poly Haven) em `files` | Sim. Gere uma vez, ou só quando o sol se mover |
| **Light probes / bounce falso** | A cor do chão "sobe" nas paredes e nos personagens (luz rebatida) | Baixo | `LightProbeGenerator.fromCubeRenderTarget` depois de um `CubeCamera` no centro do set. Ou uma `HemisphereLight` com `groundColor` igual à cor média do asfalto ou da calçada, mais uma `RectAreaLight` fraca e quente rente ao chão no lado do sol | Sim |
| **GI "assada" (bake)** | Cantos escuros e cor sangrando entre superfícies | Alto, mas só uma vez | Gerar lightmap/AO de cada prop estático no Blender (Cycles bake) e carregar como `aoMap` ou `lightMap`. Alternativa em tempo real: `three-gpu-pathtracer`, pesado demais no SwiftShader | Sim |
| **Neblina atmosférica / perspectiva aérea** | Objetos distantes ficam mais claros e azulados, o que dá profundidade | Muito baixo | `scene.fog = new THREE.FogExp2(corDoHorizonteDoSky, 0.01–0.02)`. A cor da neblina **tem que** ser a cor do horizonte | Sim |
| **God rays / luz volumétrica** | Feixes de sol atravessando árvores e prédios, poeira no ar | Alto: raymarch de cerca de 60 passos por pixel | `three-good-godrays` (pmndrs, usa o shadow map da DirectionalLight). Padrões: `density` 1/128, `maxDensity` 0.5, `raymarchSteps` 60. Exige `castShadow` e foi testado até three 0.182, então teste no r187. https://cdn.jsdelivr.net/npm/three-good-godrays@0.12.0/README.md. Mais barato: `GodRaysEffect` do pmndrs (radial blur a partir de um mesh-sol) | Sim, se `blur` for fixo |

**Receita de luz "golden hour" realista:** sol baixo (15° a 35°) e quente (`#ffd6a0`, intensidade 2.5 a 3.5). Céu do Sky como environment, que preenche as sombras com azul. Hemisphere com chão quente. **Reduza ou remova o `AmbientLight` plano**, porque ele achata tudo; deixe a luz ambiente vir do environment.

## 2. Sombras

| Técnica | Efeito | Custo | Implementação | Det.? |
|---|---|---|---|---|
| **Sombra com cor e intensidade** | Sombra azulada e translúcida, não preta | Zero | `light.shadow.intensity` existe (0 a 1, padrão 1). https://threejs.org/docs/pages/LightShadow. Use cerca de 0.75 e deixe o environment azul "tingir" a área sombreada. No toon ramp, faça o último degrau azul-violeta, nunca cinza | Sim |
| **PCF soft / radius / mapSize** | Borda macia | Baixo | `mapSize` 4096, `radius` entre 3 e 6 (com PCF), `normalBias` de 0.02 a 0.05 contra acne. Ajuste o frustum da câmera de sombra bem justo ao enquadramento | Sim |
| **PCSS (penumbra variável)** | Sombra dura perto do pé e macia longe, como no sol real | Médio (muitas amostras no fragment) | drei `<SoftShadows size={25} samples={16} focus={0} />`, que injeta PCSS no shader de sombra. Demo e discussão: https://discourse.threejs.org/t/new-realistic-pcss-soft-shadow-implementation-react-vanilla/48579 | Sim (ruído fixo) |
| **VSM** | Sombra difusa, sem serrilhado | Médio | `renderer.shadowMap.type = VSMShadowMap`, `shadow.blurSamples` (padrão 8), `radius` | Sim |
| **Accumulative shadows** | Sombra de "render de estúdio" com AO de contato embutida | Alto, mas offline é ok | drei `<AccumulativeShadows frames={40..100} temporal={false}>` com `<RandomizedLight amount={8} radius={...}>`. Com `temporal={false}` acumula tudo no mesmo frame. https://drei.docs.pmnd.rs/staging/accumulative-shadows. Ideal para o chão do set estático; para objetos que se movem, recalcule a cada frame (caro) | Sim se `temporal=false` |
| **Contact shadows** | Escurecimento forte só onde o objeto toca o chão. É isso que "cola" pé, bola e roda no chão | Baixo/médio | drei `<ContactShadows opacity={0.6} blur={2.5} far={0.6} resolution={512}/>`. Para os cards 2D, um **blob** elíptico escuro com gradiente radial sob cada pé, mais escuro e menor quanto mais perto do chão. Use em bola, roda de carro e pés | Sim |

## 3. Ambient Occlusion (substituir ou complementar o SSAO atual)

- **N8AO** (https://github.com/N8python/n8ao, wrapper R3F em https://react-postprocessing.docs.pmnd.rs/effects/n8ao). AO de alta qualidade com denoise. Parâmetros: `aoRadius` uma ou duas ordens de grandeza abaixo da escala da cena; `distanceFalloff` 1; `intensity` 2 (suave) a 5 (forte); `color` escuro (use azul-escuro, não preto); `halfRes` acelera de 2x a 4x. Modos de qualidade vão de Performance (8/4 amostras) a Ultra (64/16). **Para o pipeline offline: NÃO ative `accumulate`.** Ele só funciona com câmera parada e borra objetos em movimento. Use `setQualityMode('High')` ou `'Ultra'`, que no offline cabe no orçamento. No pmndrs use `N8AOPostPass` depois do RenderPass e SMAA no fim.
- **GTAO** (`GTAOPass` do three, ou `GTAONode` no WebGPU): AO mais "física" e com bent normals. Alternativa válida se o N8AO der problema no SwiftShader. https://threejs.org/docs/pages/GTAOPass.html

## 4. Materiais

| Técnica | Ganho | Implementação |
|---|---|---|
| **Texturas PBR reais** (albedo, normal, roughness, AO) | Asfalto, calçada, tijolo e madeira ganham micro-relevo que reage ao sol rasante | Poly Haven / ambientCG (CC0) em 1K. `MeshStandardMaterial` com `normalScale` 0.5 a 1. Funciona com o toon: use só normal e AO no toon para manter o estilo |
| **Triplanar** | Some o "esticado" de UV em caixas e paredes procedurais | `onBeforeCompile` com amostragem em XY/YZ/XZ ponderada por `abs(normal)` |
| **Desgaste de borda e sujeira** | Cantos claros e base das paredes mais suja | Gradiente vertical no shader (mais escuro perto de y=0) e AO multiplicada no albedo |
| **Decais** | Manchas, rachaduras, faixa de pedestre gasta, folhas | `DecalGeometry` (three/examples) ou planos com `polygonOffset` |
| **Superfície molhada / reflexo** | Asfalto molhado refletindo o céu, vitrine refletindo a rua | Barato: `roughness` baixo mais environment (o IBL já reflete o céu). Médio: drei `<MeshReflectorMaterial blur mixStrength mirror>` no chão. O SSR do `realism-effects` está **abandonado e incompatível** com o three atual (https://discourse.threejs.org/t/substitutes-for-realism-effects/86443). Evite |
| **Variação** | Nada de cópias idênticas | Seed por objeto que varia matiz, escala e rotação (sempre com PRNG determinístico, tipo mulberry32) |

## 5. Movimento

**5.1 Corrigir as travadas (prioridade máxima)**
1. **Simulação pré-computada:** rode a física (quique da bola, suspensão do carro, cabelo) com `dt` fixo (por exemplo 1/240 s) do frame 0 até o fim, **uma vez**, e guarde um array. Na hora de renderizar, `estado = tabela[frame]`, interpolando os sub-passos. Isso elimina a dependência de ordem de render.
2. **Quique analítico da bola:** altura `h(t) = v0·t − g·t²/2` por segmento; a cada impacto, `v0 *= e` (restituição de 0.6 a 0.75). O instante do contato é calculado exatamente, então a bola nunca "atravessa" o chão nem trava. No frame do contato: squash (escala Y 0.7, XZ 1.2) por 1 ou 2 frames, depois stretch na subida proporcional à velocidade. **Mantenha o volume constante** (sx·sy·sz = 1).
3. **Altura do chão por amostragem:** personagem que sobe na calçada consulta uma função `groundHeight(x,z)` e passa o Y por um spring (abaixo) em vez de "teleportar" 15 cm.

**5.2 Molas (second-order dynamics).** A técnica de "Giving Personality to Procedural Animations using Math" (t3ssel8r), com gist em https://gist.github.com/Andicraft/ab605dda924a0321e755abf8f573ebd7. Constantes `k1 = z/(πf)`, `k2 = 1/(2πf)²`, `k3 = r·z/(2πf)`. **f** é a frequência (Hz), **z** o amortecimento (0 vibra para sempre, entre 0 e 1 oscila e assenta, 1 é crítico) e **r** a resposta inicial (acima de 1 dá overshoot, que é antecipação natural). Use para:
- **Carro:** carroceria presa às rodas por mola (f≈1.5, z≈0.4). Na frenagem a frente mergulha (pitch), na curva inclina (roll) proporcional à aceleração lateral. **Rodas giram com ângulo = distância percorrida / raio**, nunca por tempo. Isso tira o "patinando".
- **Cabeça-bola, cabelo, roupa, antena, rabo:** secondary motion com f entre 2 e 4 e z entre 0.3 e 0.5, seguindo o corpo com atraso (follow-through / overlapping action).
- **Câmera:** segue o alvo com f≈0.8, z≈1 (sem tremer), e fica levemente atrasada.

**5.3 Os 12 princípios aplicados de forma procedural:** ease in/out em tudo (nunca linear; `easeInOutCubic` ou springs); antecipação de 3 a 6 frames antes de um pulo ou arrancada; arcos (mãos e cabeça em curvas, não em retas); timing do passo da caminhada sincronizado com o deslocamento (pé "planta" no chão, sem deslizar: avance o corpo só quando o pé de apoio está fixo); bob vertical de 2 a 4 cm a cada passo; peso (desaceleração mais longa que a aceleração em objetos pesados).

## 6. Câmera

- **Motion blur real por subframes (factível offline):** renderize N subamostras dentro do mesmo frame (t = frame + (i/N)·shutter, com shutter 0.5 = 180°) num render target float e faça a média. Custa N vezes mais (N de 4 a 8). É o que mais vende "filmado de verdade" em movimentos rápidos (rodas, bola, chicote de câmera). O Remotion tem `<CameraMotionBlur samples shutterAngle>`, que faz exatamente essa média (https://www.remotion.dev/docs/motion-blur/camera-motion-blur). Ele avisa que é "destrutivo para cores" com muitas amostras e duplica o canvas inteiro. É melhor implementar dentro do R3F: render N vezes, somar num `WebGLRenderTarget` HalfFloat e passar para o composer **antes** da pós-produção. Alternativa barata: velocity buffer só para as rodas (blur radial no shader da roda). Obs.: o Spider-Verse **desligou** o motion blur de propósito por causa do estilo ilustrado (https://www.awn.com/animationworld/creating-stylized-universe-sonys-spider-man-spider-verse). Para o objetivo "realista", use, mas com shutter baixo (90° a 180°).
- **Handheld:** ruído Perlin/simplex com seed, de baixa frequência (0.3 a 0.8 Hz), amplitude de 0.2° a 0.5° em yaw e pitch e um pouco de roll. O drei `<CameraShake>` usa `maxYaw/maxPitch/maxRoll/yawFrequency/decay` (https://drei.docs.pmnd.rs/staging/camera-shake), mas é baseado em clock. Reimplemente com `noise(frame/fps)`.
- **Lente:** distâncias focais de 35 a 50 mm para conversa e de 24 a 28 mm para ambiente; vinheta leve, aberração cromática mínima (0.0005 a 0.001), distorção de barril leve.
- **Rack focus:** anime o `focusDistance` do DOF com ease entre personagens quando a fala muda.

## 7. Pós-processamento (ordem sugerida no pmndrs)

`RenderPass → N8AO → (Godrays) → Bloom (threshold alto, ~0.9) → DOF → ToneMapping AgX → LUT3D → ChromaticAberration/Vinheta → Noise (seed por frame) → SMAA`

- **Tone mapping AgX:** padrão do `ToneMappingEffect` do pmndrs. Lida melhor que o ACES com luzes fortes saturadas (o sol não vira amarelo-neon) e aceita CDL (slope, offset, power, saturation) para grade primária (https://pmndrs.github.io/postprocessing/manual/demos/color-grading/tone-mapping). Discussão: https://discourse.threejs.org/t/is-agx-tonemapping-implemented-correctly/60609. Exposição de 0.9 a 1.2.
- **LUT 3D:** `LUT3DEffect` (pmndrs) carregando um `.cube` com look de cinema (teal-orange suave, pretos levantados). https://pmndrs.github.io/postprocessing/public/docs/class/src/effects/LUT3DEffect.js~LUT3DEffect.html. Crie a LUT no DaVinci a partir de um frame exportado.
- **Ruído de filme:** seed = número do frame, para ficar determinístico.

## 8. Personagens 2D no mundo 3D

O que as produções fazem e como adaptar:
1. **Normais falsas no card (o mais importante):** o card plano recebe uma **normal map esférica/arredondada** gerada a partir da silhueta (distance field da máscara alfa, normal = gradiente). Assim o sol de lado ilumina **meio rosto** e deixa a outra metade na sombra, com terminator suave. Usado em jogos 2.5D (técnica de "sprite lighting" com normal maps, GDC 2005: https://gamedeveloper.com/programming/gdc-2005-proceeding-interactive-3d-lighting-in-sprites-rendering). Para a cabeça-bola, calcule a normal analítica de esfera no shader: `n = vec3(uv*2-1, sqrt(1-r²))`, rotacionada pela orientação do card.
2. **Rim light:** borda clara no lado do sol (`pow(1-dot(n,v),3)`) com a cor do sol. Separa o personagem do fundo.
3. **Recebe sombra do cenário:** o card precisa de `receiveShadow` e amostrar o shadow map (o personagem entra na sombra de uma árvore e escurece). Com `ShaderMaterial` próprio, inclua os chunks `shadowmap_pars_fragment`. Para projetar sombra, use `customDepthMaterial` com alphaTest pela silhueta; as sombras planares já existentes servem como fallback.
4. **Ambiente tinge o card:** multiplique a parte sombreada pela cor do environment/hemisphere (sombra azul), e a parte iluminada pela cor do sol. Também a mesma neblina (`fog: true`) e a mesma LUT dos cenários. Personagem "colado" em cima do grade parece recortado.
5. **Contato:** blob de sombra de contato sob cada pé e oclusão leve na base do card.
6. **Linha de tinta com peso por luz:** traço mais grosso no lado da sombra, como fazem os ilustradores. O Spider-Verse construiu linhas nos rigs e usou shaders ajustados à mão por plano em vez de um toon shader genérico (AWN, link acima).
7. **Billboarding parcial:** rotacione o card só em Y (nunca em pitch), para que a sombra projetada continue coerente.

---

## Top 10 para implementar (maior ganho visual por esforço primeiro)

1. **Movimento determinístico e sem travadas:** física pré-computada com dt fixo indexada por frame, quique analítico com restituição e squash/stretch preservando volume, `groundHeight()` mais spring para subir a calçada, PRNG com seed. Corrige os bugs que o dono já notou. *Esforço baixo-médio, ganho enorme.*
2. **Céu físico (Sky) mais PMREM como `scene.environment`:** remover o AmbientLight plano, ajustar `environmentIntensity`, deixar a neblina na cor do horizonte. Sombras ficam azuladas e a luz ganha direção. *Baixo.*
3. **Iluminação real nos cards 2D:** normal esférica/arredondada no shader, terminator suave, rim light quente e `receiveShadow` do shadow map do cenário. Atende diretamente ao pedido "sol de lado, sombra, luz batendo no rosto". *Médio.*
4. **Sombras de contato** (blob escuro sob pés, bola e rodas, mais `ContactShadows` nos props) **e sombra colorida e translúcida** (`shadow.intensity` ≈ 0.75, último degrau do ramp em azul-violeta). *Baixo.*
5. **Second-order dynamics (molas f/z/r)** em suspensão do carro (pitch/roll), cabeça, cabelo, acessórios e câmera. Rodas giradas pela distância/raio. *Baixo-médio.*
6. **AgX mais LUT 3D (.cube) mais exposição calibrada:** grade de "cinema" consistente entre cenário e personagens. *Baixo.*
7. **N8AO em qualidade High/Ultra, sem `accumulate`, com cor azul-escura**, no lugar do SSAO atual. *Baixo.*
8. **Motion blur por subframes** (4 a 8 amostras, shutter de 90° a 180°) acumulado num render target float dentro do R3F. Custo de 4 a 8 vezes no render, mas offline cabe. *Médio.*
9. **Sombras suaves de verdade:** PCSS (`SoftShadows` do drei) ou `AccumulativeShadows` com `temporal=false` para o chão estático, shadow map 4096 com frustum justo. *Médio.*
10. **Texturas PBR (normal e roughness) nos materiais toon do cenário mais god rays** (`three-good-godrays`, testar compatibilidade com r187) nas cenas com sol atravessando prédios e árvores, mais câmera handheld por ruído com seed e rack focus. *Médio-alto, polimento final.*
