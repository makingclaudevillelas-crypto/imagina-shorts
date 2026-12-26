# Sefossópolis: estilo de animação v3 (aprovado pelo dono em 25/12/2026)

Vídeo de referência: `src/videos/47_lei52` (Lei 52: o salário cai na conta de quem dorme mais).
O estilo antigo continua funcionando: tudo que é novo só liga com flags, então os vídeos antigos não mudam.

## Render
```
EXP / RF_PROPS = {"exp":"dopa+fsz=-0.4+shop=0.6+sef+anim2+rua2"}
```
- `anim2`: animação com peso (engine/chars_full/rig.tsx).
- `rua2`: a rua realista. O vídeo também precisa pôr `<Realismo .../>` no `set.tsx` (veja abaixo).
- Não use `real`: esse flag troca a cidade inteira para PBR e deixa tudo estourado.

## 1. Animação com peso (`anim2`)
- Toda troca de ação ou de expressão tem uma reação em três tempos, em cerca de 0,5 s:
  - antecipação: o boneco agacha e a cabeça desce;
  - exagero: estica e sobe;
  - acomodação: volta ao normal.
  - Ele pisca no meio.
- A transição entre gestos usa uma curva com balanço (backOut) e dura 9 quadros.
- Ninguém fica parado: respiração, mudança de peso entre as pernas e cabeça que balança, cada personagem com um ritmo.
- No `stage.ts`, dê 2 a 3 mudanças de emoção por personagem por cena, sempre na palavra que a provoca (`fr(shot, 'palavra')`). Quem escuta também reage.

## 2. Rua realista com degradê de realismo (`rua2`, `engine/kits/sef/realismo.tsx`)
- **Árvores:**
  - canteiro quadrado de terra com meio-fio de concreto, grama e folhas caídas em volta;
  - tronco com casca e 5 galhos;
  - copa com massa escura por dentro e cartões de folha instanciados.
- **Degradê pela distância até a câmera:**
  - até 11 m: 1100 folhas pequenas, mais a grama;
  - de 11 a 24 m: 260 folhas grandes;
  - acima de 24 m: volumes toon simples.
  - A copa balança com o vento.
- **Calçada:** placas de concreto de 0,5 m com manchas, rachaduras e juntas, mais a faixa de piso tátil amarelo junto ao meio-fio.
- **Poste de concreto brasileiro:**
  - cruzeta com 3 isoladores e braço de luz virado para a rua;
  - 3 cabos de telefone e internet a 4,5–5 m, com caixa e rolo de cabo de sobra;
  - transformador em postes alternados;
  - placa azul de rua quando houver nome.
  - Fios em catenária ligam um poste ao outro.
- Tem um orelhão e o Pombo Fiscal.
- **Vertical é estreito:** o quadro 9:16 só mostra cerca de ±1,5 m em volta do boneco. Então árvore e poste vão logo atrás da ação, definidos pelo `back` do vídeo:
  ```
  const BACK = {trees: [[0.12, 4.85], [-3.1, 5.0], [3.4, 5.0], ...], poles: [[-1.95, 5.05], [2.25, 5.05], ...]};
  <Realismo cam={cam} f={f} back={BACK} night={NIGHT(f/30)} moonDir={MOON} focus={...} />
  ```
  - A copa começa a cerca de 2 m de altura para aparecer no topo do quadro.
- **Nada tapa a cena:** some qualquer árvore ou poste a menos de 2,6 m da lente ou no caminho entre a câmera e o `focus` do plano (por exemplo, o ônibus).
- Os materiais usam `lookToon` com textura pintada em canvas. Folhas, grama e fios ficam na camada `NOINK`, sem contorno.

## 3. Luz que segue a hora da história (aprovada em 25/12, `SUN` no `look.ts`, lida por `engine/render/Video.tsx`)
`export const SUN = (t) => ({off: [x, y, z], col, i, moon})` é a direção do sol ou da lua, sem flags. Ela mexe no sol, na sombra e na luz do rosto ao mesmo tempo.

| Hora da história | off (x, y, z) | Cor | Efeito |
| --- | --- | --- | --- |
| Manhã | [7, 9, 6] | #fff3e2 | sol alto de lado |
| Meio-dia ou almoço | [0.6, 15, 1.2] | #ffffff | sol a pino, sombra curta embaixo do pé |
| Tarde | [11, 4.5, 1.8] | #fff0d0 | um lado do rosto iluminado, sombra para o outro |
| Fim de tarde | [12, 3.2, 2.5] | #ffb46c | dourado, sombra comprida |
| Pôr do sol | [13, 2.6, -3] | #ff9a50 | baixo, contraluz |
| Noite | [-7, 9, -6] | #8fa8ff, i 0.38 | lua azul por trás, que contorna o boneco |

- Cuidado: à noite o poste perto do ônibus estoura as janelas; afaste o refletor ou baixe a intensidade nessa cena.
- Na noite, `NIGHT(t)` (0..1) acende os postes:
  - os 3 mais perto da câmera viram refletores de verdade (spot quente #ffc27a, com sombra no mais perto);
  - todas as lâmpadas ganham brilho;
  - a lua aparece no céu na direção da luz.
- `MOOD` deve ficar em cerca de 0,85 e o `FILTER` com `brightness(0.86–0.88)`.
- A troca de hora acontece no corte. Na passagem do pôr do sol para a noite, a direção da luz é interpolada.

## 4. Processo de um vídeo
1. Voz: ElevenLabs via Zapier com `/with-timestamps`. O `words.json` sai direto do alinhamento de caracteres, sem precisar de ASR.
2. `marked.txt` com `[shot]` e `timeline.py` para gerar o `timeline.ts`.
3. Arquivos da pasta do vídeo:
   - `stage.ts`: emoções na palavra certa;
   - `props.tsx`: tudo que a narração cita vira objeto;
   - `takes.ts`: arco ou dolly em todo plano, punch-in nas reações e whip nas trocas;
   - `look.ts`: `SUN`, `NIGHT`, `MOON`, `MOOD`, `FILTER`;
   - `set.tsx`: `Realismo` mais as sobreposições (`LeiStamp`, `Notif`, `ConfeteBurst`).
4. Stills em todos os planos, folha de contato e correções. Só depois renderize (`tools/sef/r52c.sh`, 2 workers, cerca de 60 min para 42 s).
5. Áudio: `tools/sef/sefaudio.py <n>`, com efeito em toda ação visível, corte de silêncio antes da virada e mixagem a −14 LUFS.
6. Final: `tools/sef/sef_final_hq.sh` (história em 1,08x, pausa de 0,8 s, bordão em velocidade normal, crf 16, `-tune animation`, BT.709).
7. Qualidade: folha de 1 quadro por segundo do MP4 final. **Mande o vídeo ao dono e só poste com a autorização dele.**
