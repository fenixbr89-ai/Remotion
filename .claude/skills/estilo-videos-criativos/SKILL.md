---
name: "estilo-videos-criativos"
description: "Guia de estilo e preferências para criar vídeos verticais de anúncio/criativos do usuário (motion, transições, cores, o que evitar)."
---

# Estilo dos vídeos do usuário

Use sempre que criar ou editar vídeos de anúncio/criativo para este usuário.

## Oferta e conteúdo
- Serviço: criativos (vídeos de anúncio) a partir de **R$80**.
- Criar vídeos **do zero**. Vídeos, sites e prints de outros servem só de inspiração de ritmo e estilo. Nunca copiar marca, logo, layout ou textos de outras empresas (ex.: Uber, 99), e não deixar parecido demais com a referência (mudar roteiro e cenas).
- Quando houver cliente: usar a marca dele (logo em alta resolução, cores, nome). Fotos só as reais que ele mandar (ex.: foto do dono como motorista). Não inventar recursos do produto; avisar o que não estiver confirmado.
- Formato vertical 1080x1920, 30fps.
- Handle/assinatura do usuário: **Kayke.hs**.
- O usuário é uma pessoa (autônomo), não uma empresa: **não tem logo**. Nos anúncios dele **não usar a foto dele nem o @ do Instagram em lugar nenhum, nem no CTA final**. O CTA termina só com a chamada, o botão "Chamar no WhatsApp" e o número. Tom em primeira pessoa ("eu crio", "me chama"). Não colocar "kayke.hs" no canto das cenas.
- **Exceção:** quando ele mandar um roteiro/storyboard pronto, o roteiro não muda. Se o roteiro tiver CTA do Instagram (@kayke.hs, "me segue", "comenta"), manter; não trocar por WhatsApp nem pedir número. Se ele pedir a foto dele (ex.: em cima do nome no encerramento), usar a foto que ele mandou, em círculo limpo com sombra, sem anel.
- Cor de destaque da marca pessoal dele: **verde-limão #D4F55A** em fundo preto (não o verde #22c55e). Texto/ícones sobre o limão em preto.

## Fluxo de trabalho
1. **Sempre criar só as imagens primeiro**: as telas estáticas (keyframes) de cada cena, mais a prancha numerada, para aprovação. **Nunca renderizar o vídeo antes de ele aprovar as imagens.** Vale também quando ele muda o estilo de um vídeo já pronto: mostrar as novas imagens e esperar a aprovação.
2. Quando ele pedir, descrever como fica a animação de cada cena e então fazer o vídeo.
3. Narração: o vídeo sai sem áudio (ele faz a narração). Entregar o texto da narração **corrido, sem números nem minutagem**. Quando ele mandar o áudio, detectar as pausas entre as frases, fazer cada cena começar logo depois que a frase anterior termina (a transição cai na pausa) e colocar o áudio no vídeo.
4. Entregar **uma única versão, sem marca d'água**. Não fazer mais versão com marca d'água.

## Visual
- Estilo "app grande" (anúncio no nível de Uber/99/InDrive) quando o produto é um app:
  - Protagonista: **celular 3D realista** (iPhone com moldura de titânio, espessura, reflexo, ilha dinâmica, sombra), em perspectiva, grande e sangrando pra fora da tela embaixo. Ângulos variados entre cenas.
  - Interface do app desenhada do zero e bem acabada (mapa realista com quarteirões e prédios, rotas, carrinhos vistos de cima, painéis, cards, notificações).
  - **Cards flutuando à frente do celular** (pop-out), sempre na frente: o celular inclinado nunca pode cortar um card.
  - Mistura de cenas (umas 15–16): app no celular, **closes** de um componente com o celular desfocado atrás, telas **só de tipografia** pra dar ritmo.
- Fundos alternando escuro (com brilho da cor da marca atrás do celular) e claro. **Sem linhas ou padrões decorativos no fundo.**
- Fonte sem serifa pesada: Inter Display Bold/ExtraBold (ou Poppins). Títulos curtos de campanha em 2 linhas, palavra-chave na cor de destaque (no escuro) ou com marca-texto (no claro).
- Logo do cliente pequeno no canto superior de cada cena.
- Cores: as da marca do cliente (ex.: TOUT = preto + amarelo #F5C400). Sem cliente definido: branco, preto e verde #22c55e.

## Movimento (o que ele quer)
- **Mais fluidez nas curvas e transições** (pedido recente): todo movimento com curvas de easing suaves e contínuas, sem aceleração ou freada brusca.
  - Usar ease-in-out suave (ex.: cubic-bezier(0.65, 0, 0.35, 1), easeInOutSine/Quart) ou spring bem amortecida; nunca linear em movimento de câmera ou elemento.
  - Molas com pouco overshoot (um assentamento leve, sem quique repetido).
  - Transições mais longas (~0,5–0,8s) e sobrepostas: a cena seguinte já começa a entrar enquanto a anterior sai, sem pausa entre elas.
  - Velocidade contínua na emenda: o movimento que termina uma cena continua na mesma direção e velocidade no início da próxima (sem parar e recomeçar).
  - Rotas, linhas de movimento e trajetórias em curvas (Bézier), não em retas com quinas.
- **Ritmo calmo** (preferência mais recente): cenas de ~2 a 3,5s, ou a duração da frase quando há narração. Animações internas suaves. Nada de cortes de 1s.
- Câmera sempre em movimento suave (zoom contínuo, leve inclinação) **até o fim da cena**, sem quadros congelados antes da transição.
- Texto entrando palavra por palavra com desfoque. Marca-texto varrendo por baixo da palavra-chave.
- Mockups animados: celular sobe com efeito de mola, cards saltam em sequência e depois balançam de leve, notificações descendo, contadores, rotas se desenhando, carrinho andando na rota, digitação, rodinha de horário girando.
- Transições: misturar clássicas (chicote lateral/para cima, zoom atravessando, giro, flash) com **conectadas** em cerca de metade das passagens:
  - elemento que cresce e vira o fundo da próxima cena (bolinha, ícone, tarja);
  - logo voando até o canto da cena seguinte (só se o cliente tiver logo);
  - câmera mergulhando num elemento que vira o close seguinte;
  - mesmo celular parado, só a tela muda.
- Renderizar com motion blur real (amostrar 60fps e mesclar para 30fps).
- Antes de entregar: medir a diferença entre quadros para garantir que não há salto no primeiro quadro das transições nem trechos congelados.

## Estilo "motion premium" para serviço/empresa local (aprovado no vídeo WJ Empilhadeira)
Usar quando o cliente não é app (assistência técnica, loja, serviço).
- Estrutura: parte do **problema** em fundo escuro com brilho radial na cor da marca; virada com o logo; parte da **solução** em fundo claro. Termina no CTA de contato.
- Abrir com ícone 3D + pergunta direta (ex.: "sua empilhadeira parou no meio do turno?"). Nada de abertura de "alerta" com faixas zebradas.
- Texto pequeno e em minúsculas: linha fina pequena + palavra grande em negrito (ex.: "quando a demanda" / "aperta...").
- **Ícones 3D brilhantes** na cor da marca (squircle com gradiente, brilho no topo, sombra colorida) flutuando, com ícones grandes desfocados nos cantos para dar profundidade.
- **Cards de vidro** (glassmorphism) girando em perspectiva 3D.
- Elementos que funcionaram: medidor com ponteiro indo ao vermelho, ícones virando X, logo em ícone 3D (sem linhas radiando), carrossel 3D de marcas, foto real em card 3D inclinado, contador de bateria 0→100%, celular com borda neon e chat "digitando...", lente circular com notificações empilhando.
- **CTA final**: logo em ícone 3D, @ do perfil, "chame no whatsapp agora", botão grande na cor da marca escrito "Chamar no WhatsApp" (ícone genérico de balão, não o logo oficial do WhatsApp), e cada contato numa **caixa** com ícone de telefone na cor da marca, NOME em cima e número grande. **Sem cursor.** Nada de verde se a marca não usa verde.
- Fotos do cliente: só as que ele indicar. Recortar na vertical, ampliar com nitidez (Lanczos + unsharp) e usar zoom leve para não perder qualidade.
- Entregar também uma **prancha única** com todas as cenas numeradas para mostrar ao cliente.
- Ao mudar uma cena depois de pronto, mostrar a imagem para aprovar, depois re-renderizar só aquele trecho e emendar.

## Marca d'água
- **Não usar marca d'água.** Os vídeos saem sempre limpos, numa versão só.

## O que NÃO fazer
- **Nada de efeitos que "batem" ou "tremem"**: sem screen shake, sem palavras batendo na tela vindo gigantes (slam), sem impactos com tremida.
- Sem cenas paradas, transições com tranco ou cortes rápidos demais.
- Sem linhas decorativas no fundo, sem visual de "cartaz chapado" só com texto e ícones.
- **Nada de rabiscos, raios, linhas radiando ou círculos/anéis em volta de elementos, ícones, fotos e logos** (nem anel neon em volta da foto de perfil). O elemento fica limpo, só com sombra suave.
- Sem fonte serifada de site institucional como protagonista.

## Técnica que funcionou
- Telas em HTML/CSS com 3D real (perspective, preserve-3d, camadas de espessura) renderizadas quadro a quadro no Chrome headless (Playwright, viewport 540x960 com escala 2 = 1080x1920) e enviadas ao ffmpeg (tmix 60→30fps).
- IDs de SVG únicos por cena quando todas as cenas ficam no DOM.
- Zoom em torno de um ponto: usar translate/scale/translate; nunca trocar transform-origin no meio (causa salto).
- Renderizar em 2 partes em paralelo e juntar com concat -c copy.
