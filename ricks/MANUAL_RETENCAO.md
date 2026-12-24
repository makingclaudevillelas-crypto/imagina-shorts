# Manual de retenção — o que prende o espectador (pesquisa de 7 agentes, 24/12/2026)

Regras OBRIGATÓRIAS para todo roteiro e todo vídeo do canal "Imagina Se Fosse Verdade?". Os números vêm da pesquisa; onde a fonte é fraca, está marcado "teste".

## 1. História (roteiro)
- **Gancho em 0–2 s:** a frase 1 é a premissa mais estranha do vídeo, curta (até ~10 palavras) e afirmativa, como se fosse fato. Ela abre uma PERGUNTA específica ("como assim?"). Nada de introdução, ano ou "era uma vez".
- **Fórmulas de gancho:**
  1. Ação estranha sem contexto: "Nessa cidade, todo mundo enterra um sapato no aniversário… e quem esquece some."
  2. Regra absurda + ameaça: "Nessa vila é proibido rir às terças. E o motivo é assustador."
  3. "Por que X perfeito não funciona": "Por que as pontes mais seguras são construídas tortas?"
  4. Contradição com número: "Um menino de nove anos enganou trezentos guardas com uma colher de pau."
  5. Segredo que "ninguém conta": "Os pilotos sabem de uma regra que nunca contam aos passageiros."
- **Encadeamento:** use "MAS / ENTÃO", nunca "e aí". Abra uma mini-pergunta nova a cada 8–10 s ("…mas isso não era o pior").
- **Esqueleto de 45 s (105–120 palavras, cerca de 150 ppm antes do 1,08x):**

| Tempo | O que acontece |
|---|---|
| 0–2 s | Gancho |
| 2–6 s | Reação ou dúvida dos outros, que mostra o que está em jogo |
| 6–12 s | Contexto mínimo |
| 12–18 s | 1º "MAS" |
| 18–25 s | PISTA escondida na tela, que só faz sentido depois da virada (é o que faz a pessoa reassistir) |
| 25–32 s | 2º "MAS", a escalada |
| 32–34 s | SILÊNCIO e câmera parada |
| 34–40 s | Virada / revelação, que explica de uma vez 2–3 estranhezas mostradas antes |
| 40–45 s | Bordão |

- **Revelação** entre 70% e 85% do vídeo. Nunca antes de 60% e nunca nos últimos 2 s.
- **Emoção:** a revelação provoca "uau" ou riso (emoções de alta ativação são as que mais se compartilham). Tristeza não.
- **Loop:** a última imagem rima com o primeiro quadro (mesmo lugar, mesmo enquadramento e cor). A música termina sem fechar, no acorde do início. Nada de "deixa o like" no fim.
- **Comentário:** a legenda do post termina com uma pergunta de SIM/NÃO ou de escolha ("Você entraria nesse elevador?"). Fixe a mesma pergunta num comentário.
- **Premissas que mais prendem:** uma regra impossível que cabe numa imagem, mais uma ameaça, mais alguém pequeno que vence o sistema (criança, preso, velhinho). Exemplos: a prisão onde os presos são obrigados a fugir uma vez por ano; a criança que descobre que os adultos esquecem tudo depois das 21h; o cofre que só abre com uma piada boa; a vila sem espelhos porque o reflexo atrasa 3 s, até o dia em que adianta; o elevador com o 13º botão que leva ao andar de "ontem"; o faroleiro cujo farol mantém algo dormindo debaixo d'água.

## 2. Câmera e edição (motor: flag `dopa`, já ajustado)
- **Duração dos planos:** 1,2 a 4 s, nunca no mesmo intervalo (metrônomo cansa). Referência: Ricks Clips, cerca de 2,4 s por plano.
- **Gancho (0–3 s):** corte a cada 1–1,5 s, punch-in de cerca de 15% na palavra-chave e um tremor de impacto.
- **Explicação:** planos de 2,5–4 s, push-in lento e close com drift no objeto citado. O ritmo vem da INFORMAÇÃO NOVA, não do corte.
- **Virada ("freeze-slam"):** a câmera para por cerca de 20 quadros em silêncio, depois um snap de 100% → 122% em 2 quadros, com tremor de 8 quadros e impacto sonoro. Use speed ramp só aqui, no máximo 1–2 por vídeo.
- **Final:** plano longo (3–5 s), zoom-out lento, sem tremor, terminando no enquadramento do 1º quadro (loop).
- **Movimentos de assinatura:**
  - match cut de objeto (forma igual na mesma posição) em cerca de 1 de cada 3 transições;
  - pull-back reveal: de 130% para 100% em 18–24 quadros, para "na verdade era…";
  - parallax com objeto em primeiro plano passando pela lente.
- **Já aplicado no motor em 24/12:**
  - o giro no corte só acontece em cerca de 1 de cada 4 cortes;
  - o zoom de ênfase só vem no fim de frase ou em palavra longa, no máximo 1 a cada 6 s depois do gancho. Ele entra em 2 quadros, fica em cerca de +9% e segura por ~1,5 s;
  - o balanço de câmera na mão caiu pela metade.

## 3. Cor
- **Filtro global (aplicado):** saturate 1.16, contrast 1.07 (antes 1.38 / 1.1, que cansavam e estouravam o vermelho na compressão). Sature só 1–2 objetos de destaque por cena.
- **Cabeças brancas** são o ponto mais claro da tela, com fundo atrás mais escuro (contraste de pelo menos 3:1). Use contraluz quente no personagem.
- **Paleta:** 60% de cor dominante, 30% complementar, 10% de acento. Sombras azul-petróleo, luzes laranja/dourado.
- **Roteiro de cor:**
  - Gancho: fundo escuro e complementar, com 1 objeto "impossível" saturado.
  - Desenvolvimento: paleta normal.
  - Virada: troca de cor BRUSCA num único quadro (esfria/escurece, ou entra uma luz verde-amarelada ou vermelha).
  - Final: golden hour (emocional) ou noite azul com uma luz quente (mistério).
- **Cor guardada:** guarde uma cor que só aparece na virada ou no final (truque do WALL-E).
- **Legenda:** amarelo com contorno grosso. Vermelho só em 1 palavra por frase. Fora dos 20% de cima e dos 25% de baixo (está a 64%).

## 4. Som
- **Música:** de 17 a 18 dB abaixo da voz (aplicado: `ricks_mix` com music_db=-17, antes -12,5). Nas pausas pode subir 3–6 dB.
- **SFX:** foley a −11 dB e impacto da virada a −6/−8 dB. Faça 3 a 5 eventos a cada 10 s; mais de 6 cansa.
- **Timing:**
  - o whoosh começa 150–250 ms antes do corte e tem o pico no corte;
  - o impacto vem de 0 a 1 quadro antes do contato visual;
  - o pop do texto cai no quadro em que o texto aparece;
  - J-cut: o som da próxima cena entra 200–400 ms antes da imagem.
- **Virada:**
  1. riser de 1–2 s;
  2. a música CORTA a zero por 300–500 ms;
  3. impacto/boom no quadro da revelação;
  4. a frase-chave sem música;
  5. a música volta 2–3 dB mais alta.
- **Gancho sonoro:** impacto ou "record scratch" no quadro 0. A música entra depois do 1º impacto.
- **Loop:** o som do fim emenda com o do quadro 0.
- **Master:** −14 LUFS, −1 dBTP.

## 5. Música (receitas sintetizáveis, todas loopáveis)
| Clima | BPM | Tom e progressão | Instrumentos | O que muda na virada |
|---|---|---|---|---|
| Mistério / curiosidade (padrão) | 96 | Ré menor harmônica, i–VI–iv–V | pizzicato + baixo pizz + marimba abafada + shaker | 1 compasso de silêncio, volta no V |
| Comédia | 144 | Dó maior, I–IV–I–II–V | marimba saltitante, pizz no contratempo, baixo "oom-pah", woodblock | cromatismo subindo, corte seco e volta meio tom acima |
| Fofo / emocional | 80 | Sol maior, I–V–vi–IV | iv emprestado antes da virada; marimba, pad suave | progressão um tom acima |
| Sinistro | valsa 60 | Mi menor | caixinha de música desafinada (±10 cents), drone em E, segundas menores | silêncio de 1 s e cluster grave |

Em todas: começa sem introdução e termina sem resolver, no acorde do início. Nunca copiar melodia conhecida.

## 6. Plataforma
- **Duração:** 45–60 s para histórias (picos de desempenho em ~13 s e ~60 s). Sem trecho morto.
- **YouTube:** a métrica-chave é "Visualizado vs. deslizado" (meta de 70% ou mais) e a duração média. Cada replay conta como view desde 31/03/2025.
- **Instagram:** a métrica-chave são os ENVIOS por alcance (vontade de mandar para um amigo), seguidos de tempo de exibição e curtidas por alcance. Poste o arquivo limpo, sem marca d'água.
- **Título:** 4–8 palavras, no máximo 1 emoji, 3–5 hashtags de nicho.
- **Capa:** rosto expressivo e texto-gancho, que funcione recortada em 1:1.
- **Horário (teste):** 11:30 ou 19:30 cobrem YouTube e Instagram no Brasil. Hoje postamos às 18:30.
- **Frequência:** 1 por dia, sempre no mesmo horário. Responda aos comentários na 1ª hora.
- **Depois de 48 h:** confira "Visualizado vs. deslizado", a duração média e, no Instagram, os envios por alcance. Mude 1 variável por vídeo e compare com a mediana do canal.
