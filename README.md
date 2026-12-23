# Portfólio de João Rodrigues, editor de vídeos

Site no ar: https://joaorodriguesfn1511-ux.github.io/portfolio-editor/

É um site estático (HTML, CSS e JavaScript). Funciona só com o GitHub Pages: sem servidor, sem banco de dados e sem assinatura.

## Adicionar um vídeo pelo navegador

1. **Envie os arquivos** (pule este passo se o vídeo estiver no YouTube ou no Vimeo).
   - Abra a pasta `videos`, clique em **Add file > Upload files**, solte o MP4 e clique em **Commit changes**.
   - Faça o mesmo com a capa na pasta `assets/thumbnails`.
2. **Abra `data/videos.json`** e clique no lápis (**Edit this file**).
3. **Cole um bloco novo** logo depois do primeiro `[`:

```json
  {
    "titulo": "Nome do projeto",
    "descricao": "Uma frase sobre o vídeo.",
    "categorias": ["Reels", "Vídeos de retenção"],
    "data": "2027-01-15",
    "formato": "vertical",
    "miniatura": "assets/thumbnails/minha-capa.jpg",
    "video": "videos/meu-video.mp4"
  },
```

4. Clique em **Commit changes**. Em um ou dois minutos o projeto aparece no site.

A galeria organiza tudo sozinha, do mais recente para o mais antigo, pela `data` (ano-mês-dia).

### O que vai em cada campo

| Campo | Obrigatório | O que colocar |
| --- | --- | --- |
| `titulo` | sim | Nome do projeto |
| `video` | sim | Caminho do MP4, ou link do YouTube, YouTube Shorts ou Vimeo |
| `data` | recomendado | `ano-mês-dia`, define a ordem |
| `categorias` | recomendado | Uma ou mais: Reels, TikTok, YouTube Shorts, Motion Design, Publicidade, Vídeos de retenção, Outros projetos |
| `descricao` | não | Uma ou duas frases |
| `miniatura` | não | Capa. Sem ela, o YouTube usa a capa do próprio vídeo e o MP4 mostra o primeiro quadro. No Vimeo, coloque sempre |
| `formato` | não | `vertical` ou `horizontal`. Para vídeo vertical do Vimeo, escreva `vertical` |
| `exemplo` | não | `true` mostra a etiqueta "Exemplo" |

### Cuidados

- Separe os blocos com vírgula. **O último bloco não leva vírgula** depois do `}`.
- Use nomes de arquivo sem espaço e sem acento: `meu-video.mp4`. Maiúsculas e minúsculas fazem diferença.
- Pelo navegador, cada arquivo pode ter até **25 MB**. Exporte em 720p ou 1080p com taxa de bits menor. Para vídeos longos, prefira o YouTube.
- O GitHub recomenda até 1 GB por site.
- Se a galeria sumir, quase sempre é uma vírgula ou aspas faltando. Cole o conteúdo em https://jsonlint.com para achar a linha, ou volte à versão anterior em **History**.

## Editar ou remover um projeto

Abra `data/videos.json`, clique no lápis, mude o texto ou apague o bloco inteiro (de `{` até `},`) e clique em **Commit changes**.

## Mudar WhatsApp, mensagem ou Instagram

Edite `data/config.js`. O número vai com 55 e DDD, só números.

## Mudar textos e foto

- Textos: `index.html`. As seções estão marcadas com comentários, como `SOBRE` e `SERVIÇOS`.
- Foto: substitua `assets/images/joao.webp` por outra com o mesmo nome.
- Imagem que aparece ao compartilhar o link: `assets/images/compartilhar.jpg` (1200 x 630).

## Publicar em outro repositório

1. Crie um repositório público e envie todos os arquivos.
2. Vá em **Settings > Pages**, escolha **Deploy from a branch**, `main` e `/ (root)`, e salve.
3. No começo do `index.html`, troque o endereço antigo pelo novo.

## Pastas

```
index.html
css/style.css          visual
js/main.js             animações, menu e contato
js/videos.js           galeria automática
data/videos.json       seus projetos
data/config.js         WhatsApp, mensagem, Instagram e categorias
videos/                arquivos MP4
assets/images          foto e imagem de compartilhamento
assets/icons           ícones
assets/thumbnails      capas dos vídeos
assets/fonts           fontes Barlow (licença aberta SIL OFL)
```
