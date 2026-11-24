# Site da lista Ampliar Lisboa

Site estático, sem frameworks e sem passo de compilação, para pôr no GitHub Pages.
Abre o `index.html` no browser e já funciona.

## Peso (medido no protótipo)

| Ficheiro | Tamanho | Comprimido (gzip, o que o GitHub Pages envia) |
|---|---|---|
| `index.html` (inclui o mapa das 24 freguesias em SVG) | 33 KB | 7,5 KB |
| `assets/site.css` | 11 KB | 4 KB |
| `assets/riscos.webp` (textura de pastel, tirada dos posts) | 6 KB | 6 KB |
| `assets/site.js` (só o mapa clicável) | 1,4 KB | 0,7 KB |
| `assets/freckle-face.woff2` (lettering e títulos, só as letras precisas) | 24 KB | 24 KB |
| `assets/permanent-marker.woff2` (nomes das pessoas) | 16 KB | 16 KB |
| **Total sem fotografias** | | **cerca de 58 KB** |

As fotografias vêm de fora e só carregam quando aparecem no ecrã (`loading="lazy"`).
Para comparar: uma única fotografia de telemóvel tem 3 a 5 MB.

## Estrutura

```
/
├── index.html            ← todo o conteúdo (equipa, mapa, propostas, encontros, moção)
├── assets/
│   ├── site.css          ← cores, fundos, polaroids, cards
│   ├── site.js           ← mapa clicável (o site funciona sem ele)
│   ├── riscos.webp       ← textura de pastel dos fundos
│   ├── freckle-face.woff2
│   └── permanent-marker.woff2
├── 404.html              ← página de erro (usa caminhos a partir da raiz: num site
│                            CONTA.github.io/REPO, trocar "/" por "/REPO/")
└── CNAME                 ← (opcional) se usarem um domínio próprio
```

A pasta `imagens/` só serve para o protótipo. **Não vai para o repositório**:
em produção, a ilustração e as fotografias vêm do alojamento de imagens.

Como é tudo HTML, quem editar não precisa de saber programar: para acrescentar uma pessoa,
copia-se um `<li>…</li>` da equipa e muda-se o nome, o número e a freguesia. Quem vive em duas
freguesias leva as duas separadas por " / " (ex.: `data-freguesia="Lumiar / Carnide"`).

## Regras da marca aplicadas

Seguem os slides "Regras da marca", "Guia da marca" e "Cores do desenho":

- AMPLIAR LISBOA sempre no canto inferior esquerdo, com o texto da Lista A no canto oposto. Mandato 2026/2028.
- Lettering e títulos em Freckle Face, texto em Avenir Next (Montserrat ou letra do sistema se não houver),
  nomes de pessoas em Permanent Marker.
- Verde sempre pinheiro #3B6B4B. No pinheiro, LISBOA em papoila clara #F0574A. Sem lima, sem oliva, sem verde sobre vermelho.
- No fundo amarelo, AMPLIAR fica a branco e tudo o que seria verde ou vermelho passa a preto.
- Polaroids em vez de bolhas: moldura creme #F6F1E9, foto #D9D3C0, fita-cola colorida e sombra sólida da cor
  do fundo (pinheiro #2A4E36, papel #CFC6AE, terracota #8E3E20, azul #2E5F8A, amarelo #C58A35, pêssego #D8BFA4).
  Legenda com número (papoila) e nome em Permanent Marker e freguesia por baixo, centrada.
- Fundos = papel antigo: cor + riscos de pastel (`riscos.webp`, tirado dos teus posts). As fotografias de
  pessoas nunca levam papel por cima.
- Cada fundo é uma classe (`f-papel`, `f-pinheiro`, `f-terracota`, `f-rio`, `f-amarelo`, `f-pessego`) que já
  define a cor do texto, da sombra e do AMPLIAR/LISBOA. Para outra secção, basta escolher a classe.

## O que já está no protótipo

- **Capa** (papel): a ilustração a pastel numa polaroid ("Para Ampliar Lisboa"), AMPLIAR LISBOA em baixo à esquerda
  e a Lista A em baixo à direita.
- **O nosso desejo político** (pêssego): três passagens da moção (moção 2026/2028) tal e qual, ao lado da ilustração
  vertical, e o fecho "Para Ampliar o LIVRE, Para Ampliar Lisboa!".
- **Os efetivos** (pinheiro) e **os suplentes** (terracota), pela ordem da lista, com os nomes completos. Até haver
  fotografia, a foto fica cor #D9D3C0, como nos posts. A 24 já tem a fotografia de exemplo.
- **Onde vivemos** (papel): o mapa das 24 freguesias a pinheiro, com uma polaroid pequenina por pessoa nas
  mesmas posições do post do mapa. Ao carregar numa freguesia aparecem os nomes.
- **As nossas propostas** (azul rio): os objetivos políticos A a D e 16 cards organizados pelos capítulos 3, 4 e 5
  da moção. Cada card tem o título da secção e o "Objetivo" (ou a primeira frase) tal e qual a moção.
- **Encontra-nos** (amarelo): polaroids com o rótulo "Encontro presencial" em papel rasgado e a data numa fita
  escura (os três são exemplos).
- **A moção** (papel): botão para o PDF, alojado fora do repositório.
- **404.html**: página de erro com a mesma marca.

O texto da moção no `index.html` está marcado com um comentário. Se a moção mudar, muda-se lá também, tal e qual.

## Onde alojar as imagens

| Serviço | Grátis | Redimensiona e converte para AVIF/WebP? | Prós | Contras |
|---|---|---|---|---|
| **Cloudinary** ⭐ | 25 créditos/mês (1 crédito = 1 GB guardado, 1 GB enviado ou 1000 transformações) | Sim, pelo URL (`f_auto,q_auto,w_480`) | Envio pelo site, sem programar. Recorte automático pela cara (`g_face`). Também guarda o PDF. | Se o limite passar, a conta é bloqueada até ao mês seguinte (não cobra). |
| **ImageKit** | 20 GB enviados/mês, 3 GB guardados | Sim, pelo URL (`tr=w-480,f-auto`) | Limites generosos e simples de perceber. | No plano grátis não há domínio próprio. |
| **Cloudflare R2** (+ Images) | R2: 10 GB guardados, sem custo de envio. Images: 5000 transformações/mês | Só com o Cloudflare Images (ou com as imagens já convertidas) | Mais robusto, sem custos de tráfego, dá para escolher a UE. | Pede cartão e uma conta Cloudflare. Mais passos para configurar. |
| **Segundo repositório + jsDelivr** | Sem limites práticos para um site destes | Não: as imagens têm de ir já convertidas | Não é preciso criar conta nova. CDN rápida. | Exige converter as imagens antes (script mais abaixo). Cada ficheiro até 20 MB. |
| Bunny.net | Sem plano grátis (cerca de 1 €/mês) | Sim, com o Optimizer (pago à parte) | Barato, europeu e rápido. | É pago. |
| ImgBB / Imgur / GitHub Releases | Grátis | Não | | **Evitar**: não redimensionam, podem apagar imagens ou bloquear links a partir de outros sites, e o GitHub Releases não é uma CDN. |

Os limites foram verificados a 12 de novembro de 2026 e mudam com frequência.

**Recomendação: Cloudinary.** Para 33 fotografias, a ilustração e meia dúzia de eventos, o site gasta uma
fração do plano grátis. Ninguém da equipa tem de converter imagens: carrega-se a fotografia original e o URL
trata do tamanho e do formato. Se mais tarde quiserem sair do Cloudinary, só muda a função que gera o URL.
A alternativa sem contas novas é o segundo repositório com jsDelivr.

## Snippets

### Fotografia da equipa (Cloudinary)

Carrega-se `joana-alves-pereira.jpg` na pasta `equipa/` do Cloudinary. No HTML:

```html
<img
  src="https://res.cloudinary.com/ampliar-lisboa/image/upload/f_auto,q_auto,c_fill,g_face,w_320,h_320/equipa/joana-alves-pereira"
  srcset="https://res.cloudinary.com/ampliar-lisboa/image/upload/f_auto,q_auto,c_fill,g_face,w_160,h_160/equipa/joana-alves-pereira 160w,
          https://res.cloudinary.com/ampliar-lisboa/image/upload/f_auto,q_auto,c_fill,g_face,w_320,h_320/equipa/joana-alves-pereira 320w,
          https://res.cloudinary.com/ampliar-lisboa/image/upload/f_auto,q_auto,c_fill,g_face,w_640,h_640/equipa/joana-alves-pereira 640w"
  sizes="(min-width:56rem) 14rem, 45vw"
  width="320" height="320" loading="lazy" decoding="async"
  alt="Joana Alves Pereira">
```

- `f_auto` envia AVIF ou WebP conforme o browser, e `q_auto` escolhe a qualidade.
- `c_fill,g_face` recorta em quadrado, centrado na cara.
- `width`/`height` evitam que a página salte enquanto a imagem carrega.
- `loading="lazy"` só descarrega quando a imagem está perto do ecrã. Na imagem da capa usa-se `fetchpriority="high"` sem `lazy`.

Substitui-se o `<span class="foto" …></span>` da pessoa por este `<img>`. Troca-se `ampliar-lisboa` pelo nome da conta.

### Se não quiserem escrever URLs à mão (opcional, +300 bytes)

```html
<img data-foto="equipa/joana-alves-pereira" alt="Joana Alves Pereira" width="320" height="320">
<script>
  const BASE = 'https://res.cloudinary.com/ampliar-lisboa/image/upload/';
  const url = (id, w) => `${BASE}f_auto,q_auto,c_fill,g_face,w_${w},h_${w}/${id}`;
  document.querySelectorAll('img[data-foto]').forEach(img => {
    const id = img.dataset.foto;
    img.loading = 'lazy'; img.decoding = 'async';
    img.sizes = '(min-width:56rem) 14rem, 45vw';
    img.srcset = [160, 320, 640].map(w => `${url(id, w)} ${w}w`).join(', ');
    img.src = url(id, 320);
  });
</script>
```

Para mudar de serviço, só se altera a função `url`. Para o ImageKit, seria
`` `https://ik.imagekit.io/ampliar/${id}?tr=w-${w},h-${w},fo-face,f-auto` ``.

### Alternativa sem conta: segundo repositório + jsDelivr

Converte-se uma vez no computador (macOS: `brew install webp libavif`):

```sh
for f in originais/*.jpg; do
  n=$(basename "$f" .jpg)
  for w in 320 640 1280; do
    cwebp -q 75 -resize $w 0 "$f" -o "imagens/$n-$w.webp"
    avifenc --min 28 --max 36 "imagens/$n-$w.webp" "imagens/$n-$w.avif" 2>/dev/null
  done
done
```

Envia-se a pasta `imagens/` para um repositório público à parte, por exemplo `ampliar-lisboa-imagens`. No HTML:

```html
<picture>
  <source type="image/avif" srcset="https://cdn.jsdelivr.net/gh/CONTA/ampliar-lisboa-imagens@main/imagens/joana-320.avif 320w,
                                    https://cdn.jsdelivr.net/gh/CONTA/ampliar-lisboa-imagens@main/imagens/joana-640.avif 640w" sizes="14rem">
  <img src="https://cdn.jsdelivr.net/gh/CONTA/ampliar-lisboa-imagens@main/imagens/joana-320.webp"
       srcset="…-320.webp 320w, …-640.webp 640w" sizes="14rem"
       width="320" height="320" loading="lazy" decoding="async" alt="Joana">
</picture>
```

## Publicar no GitHub Pages

1. Criar o repositório (ex.: `ampliar-lisboa`) e enviar `index.html` e `assets/`.
2. Em **Settings › Pages**, escolher *Deploy from a branch*, `main`, pasta `/ (root)`.
3. O site fica em `https://CONTA.github.io/ampliar-lisboa/`. Para um domínio próprio, criar o ficheiro `CNAME` e ligar o DNS.

O GitHub Pages já comprime o HTML/CSS/JS e serve tudo por CDN. Não é preciso mais nada.

## Ideias para depois (ainda sem peso)

- Ligações de partilha: a `og:image` (1200×630) já aponta para o Cloudinary. Falta carregar a imagem `partilha`.
- Eventos num ficheiro `eventos.json`, se forem muitos. Para 3 a 6 eventos, HTML direto é mais simples.
- Se a Freckle Face for só para títulos, já está subconjuntada. Para descer mais, pode limitar-se às letras dos títulos.

## Atualização (13 nov. 2026)

- **Mapa:** cada polaroid pequenina mostra a foto da pessoa (quando existe). Ao passar o cursor, a freguesia e as polaroids crescem suavemente. Ao carregar numa freguesia (ou numa polaroid), as polaroids dessa freguesia deslizam do mapa para o painel à direita e aparecem maiores, com foto e nome. Respeita `prefers-reduced-motion`.
- **Hovers suaves** também nas polaroids da equipa, nos cards das propostas e nos objetivos.
- **Fotos sem zoom:** a moldura segue as proporções da fotografia (`img.inteira`). No `gerar.py`, cada foto é `(caminho, largura, altura)`.
- **Subpágina `mocao.html`:** a moção como no PDF a cores (capa, índice, aberturas de capítulo a cor, texto a duas colunas em papel). Texto copiado tal e qual da "Moção colorida". Só no fim, o botão para descarregar a moção formal em PDF.
  - O PDF formal fica no alojamento de ficheiros (Cloudinary ou 2.º repositório), não neste repositório. No protótipo aponta para `imagens/mocao-formal.pdf`.
- **`_ferramentas/`:** geradores (`gerar.py`, `gerar_mocao.py`) e modelos. Correm com `python3 gerar.py` dentro dessa pasta. Não vão para o GitHub Pages (acrescentar ao `.gitignore` se preferires).

## Atualização (13 nov. 2026, tarde)

- **Letra nova:** o lettering passou de Freckle Face para **Gochi Hand** (`assets/gochi-hand.woff2`, 19 KB), com o contorno rugoso de pastel (filtro `#pastel`), como nas cópias "· Gochi Hand" do Affinity e do Canva. O ícone é o A da Gochi Hand.
- **AMPLIAR LISBOA escrito ao abrir:** na capa, cada letra é um contorno da Gochi Hand em SVG; o traço é desenhado e depois pintado (só CSS). Com "reduzir movimento" aparece logo pronto.
- **Polaroids que viram:** ao passar o cursor (ou tocar, no telemóvel) a polaroid vira e mostra a biografia. As biografias vão no dicionário `bios` de `_ferramentas/gerar.py` (número → texto, até ~250 caracteres).
- **Formulário "Tens uma ideia?":** para Lisboa ou para o GCL, com tema, freguesia, ideia e contacto opcional. Grava numa folha Google (gratuita) através de um Apps Script:
  1. Abrir a folha **Ampliar Lisboa · Ideias e sugestões (site)** no Google Drive.
  2. Extensões › Apps Script › colar `_ferramentas/formulario/Codigo.gs` › guardar.
  3. Implementar › Nova implementação › Aplicação Web · Executar como: eu · Acesso: Qualquer pessoa › copiar o URL `/exec`.
  4. Pôr esse URL em `data-destino` do `<form class="ideias-form">` (no `_ferramentas/index.tpl.html`) e voltar a gerar.
  - Tem armadilha para robôs (campo escondido) e proteção contra fórmulas na folha. Alternativas gratuitas: Tally (com ligação ao Google Sheets) ou Supabase.
