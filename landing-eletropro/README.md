# Landing page ELETROPRO (versão independente, sem Lovable)

Cópia estática fiel de https://eletricaresidencial.lovable.app/ — sem o selo nem os scripts do Lovable.

## Arquivos
- `index.html` — página de vendas
- `privacidade.html` — política de privacidade
- `app.js` — contadores, pop-ups de compra, FAQ, banner de cookies, Meta Pixel e repasse de UTMs ao checkout
- `assets/` — CSS original, imagens e favicon

## Como publicar
É só HTML/CSS/JS: suba a pasta inteira em qualquer hospedagem estática
(Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger…).

## O que editar
No topo de `app.js` (`CONFIG`): link do checkout Cakto, ID do Pixel e duração do contador do topo (48h).
Textos e preços ficam direto no `index.html`.
