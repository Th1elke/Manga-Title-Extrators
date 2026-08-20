# Manga Title Extractors

Dois userscripts para Tampermonkey que extraem os títulos de mangás listados numa página e permitem baixá-los como `.txt`. Úteis para exportar sua biblioteca/lista de leitura do **MangaDex** ou do **AniList**.

| Script | Site | Onde funciona |
|---|---|---|
| `mangadex-title-extractor.user.js` | [MangaDex](https://mangadex.org) | Qualquer página do MangaDex (`mangadex.org/*`) |
| `anilist-title-extractor.user.js` | [AniList](https://anilist.co) | Páginas de lista de mangá (`anilist.co/user/*/mangalist*`) |

## Como funcionam

Cada script injeta um painel flutuante e arrastável no canto da tela com três botões:

- **Extrair Títulos** — varre a página atual em busca de links de título (`a[href^="/title/"]` no MangaDex, `div.title a` / `a.title` no AniList), e salva os novos na memória do navegador (via `GM_setValue`/`GM_getValue`), evitando duplicados.
- **Limpar Memória** — apaga tudo o que foi salvo (pede confirmação antes).
- **Baixar TXT** — gera e baixa um arquivo `.txt` numerado com todos os títulos salvos até o momento.

Como as listas costumam ser paginadas ou carregadas via scroll infinito, a ideia é: abrir a página → clicar em **Extrair** → rolar/avançar página → clicar em **Extrair** de novo → repetir até cobrir tudo → **Baixar TXT** no final. Os dados ficam salvos entre sessões, então dá pra fazer isso aos poucos.

## Instalação

1. Instale a extensão [Tampermonkey](https://www.tampermonkey.net/) no seu navegador (Chrome, Firefox, Edge, etc).
2. No painel do Tampermonkey, clique em **Criar novo script**.
3. Apague o conteúdo padrão e cole o conteúdo do arquivo `.user.js` desejado.
4. Salve (`Ctrl+S`).
5. Acesse o site correspondente — o painel flutuante deve aparecer automaticamente.

> Alternativa: se o repositório estiver no GitHub, você pode usar o link "raw" de cada arquivo `.user.js` — o Tampermonkey detecta automaticamente e oferece para instalar direto.

## Observações

- Os dados extraídos ficam armazenados localmente no navegador (armazenamento do próprio Tampermonkey), não são enviados a lugar nenhum.
- Os scripts dependem da estrutura HTML atual dos sites; se MangaDex ou AniList mudarem o layout, os seletores (`querySelectorAll`) podem precisar de ajuste.
- Uso pessoal — respeite os Termos de Uso de cada site ao extrair dados.

## Licença

Sinta-se à vontade para usar, modificar e distribuir. Sugestão: licença MIT.
