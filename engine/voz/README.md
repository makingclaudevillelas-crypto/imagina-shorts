# Voz automática do canal

Perfil medido nas narrações de 8 vídeos (caracol, escola, meias, pao, pipoca, predio, rio, trem):

| Medida | Original (média) | Voz automática |
|---|---|---|
| Ritmo total | ~148 palavras/min | ~151 |
| Ritmo ao falar | ~183 palavras/min | ~185 |
| Tom (F0 mediano) | ~131 Hz | ~137 Hz |
| Expressividade (faixa de tom) | ~17 semitons | ~16,6 |
| Pausas | ~0,33 s, uma a cada frase | ~0,37 s |
| Variação de energia | ~6,7 dB | ~6,8 dB |

Motor: Kokoro (código aberto, Apache-2.0), voz pt-BR `pm_santa`, velocidade 0,9, frases sintetizadas uma a uma com pausas por pontuação, EQ de presença + compressão + loudnorm.

Instalação (a cada execução):

    pip install --break-system-packages -q kokoro-onnx soundfile
    cd engine/voz && curl -sL -O https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx -O https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin

Uso: `python3 engine/voz/narrar.py roteiro.txt voice.wav` (o texto é exatamente a narração do e-mail, com o bordão).
