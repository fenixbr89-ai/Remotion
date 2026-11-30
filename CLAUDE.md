# Instruções do projeto

## Vídeos: sempre usar as skills do Remotion

Em TODO vídeo (novo ou ajuste), antes de escrever qualquer código:

1. Carregar a skill `remotion:remotion-best-practices` e seguir as referências que ela indica
   (criar vídeo, markup, multi-cena, transições, efeitos/motion blur, light leaks, timing, sfx, fontes, render).
2. Carregar também a skill de motion comercial quando disponível (`anthropic-skills:video-motion-comercial`,
   e `anthropic-skills:remotion-video`), e seguir as instruções dela.
3. Seguir as regras das skills à risca:
   - animações com `useCurrentFrame()` + `interpolate()` inline no `style`, usando `scale`/`translate`/`rotate`;
   - componentes `Interactive.*` para tudo ser editável no Remotion Studio;
   - transições com `@remotion/transitions` (e os recursos prontos, como motion blur), em vez de reinventar;
   - cada cena em seu arquivo, registrada como composição conectada.

## Estilo esperado pelo usuário

- **Seguir sempre a skill `estilo-videos-criativos`** (`.claude/skills/estilo-videos-criativos/SKILL.md`):
  imagens/keyframes para aprovação antes de renderizar, sem slam/tremida, sem anéis/linhas decorativas,
  transições suaves e conectadas, ritmo calmo, sem áudio (ele narra), uma versão sem marca d'água.

- Nada de vídeo estático: câmera viva (push-in, drift, roll), transições dinâmicas entre todas as cenas,
  ícones 3D sempre flutuando/balançando, texto entrando com motion blur.
- Quando houver vídeo de referência, analisar quadro a quadro (ex.: 10 fps) e copiar efeitos, transições e ritmo.

## Ambiente

- Renderizar com o Chromium local: `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Fontes ficam em `public/fonts` (o Google Fonts não carrega durante o render). Aplique `fontFamily: "Poppins"`
  no `AbsoluteFill` raiz de cada cena, senão o texto cai em fonte serifada.
- Transições com shader (`zoomBlur`, `crossZoom`, `blurSlide`, `linearBlur`, `zoomInOut`) funcionam, mas são pesadas:
  renderize com `--concurrency=2` (com 4 o navegador trava por memória) e em segundo plano (~15–20 min).
- `lightLeak()` não funciona aqui (sai vazio); use o `FlashOverlay` em `src/kayke/FlashOverlay.tsx`.
- `remotion.media` (SFX oficiais) é bloqueado pela rede; os SFX ficam em `public/sfx` (gerados com ffmpeg).
- Dentro de `TransitionSeries.Sequence`, `useVideoConfig().durationInFrames` devolve a duração do vídeo inteiro;
  envolva cada cena num `<Sequence durationInFrames={...} layout="none">` interno.
- `interpolate()` não aceita strings como `"blur(16px)"`; para `filter` use `` `blur(${interpolate(...)}px)` ``.
