# HS Soluções Contábeis — site institucional

Site estático (HTML, CSS e um JS mínimo). Sem build, sem cookies, sem analytics.

## Estrutura

```
index.html                 home
politica-de-privacidade/   política LGPD
404.html                   autocontida (CSS e SVG embutidos)
robots.txt, sitemap.xml
favicon.svg/.ico, favicon-32.png, apple-touch-icon.png
assets/css/style.css       tokens de cor/tipografia em :root
assets/js/main.js          menu mobile + botão fixo do WhatsApp
assets/fonts/              Schibsted Grotesk (auto-hospedada)
assets/img/                logo, símbolo, forma, fotos (webp/jpg), og-hs.jpg
_rascunhos/                NÃO publicado (pasta com "_" é ignorada pelo Jekyll do GitHub Pages)
```

Os HTML foram gerados com marcação idêntica nas páginas; edite direto nos arquivos.
Não crie `.nojekyll` (é o Jekyll que esconde `_rascunhos/`). Depois do deploy, confira que `/_rascunhos/modelo-artigo.html` dá 404.

## Publicar no GitHub Pages

1. Envie o conteúdo desta pasta para um repositório no GitHub (branch `main`, arquivos na raiz).
2. Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)`.
3. O site fica em `usuario.github.io/repo/`. Os caminhos são relativos, então funciona ali e em domínio próprio (exceto a 404, aceitável em teste).

### Domínio próprio (opcional)

Quando a cliente confirmar o domínio `hssolucoescontabeis.com.br` (com "b"):
- Crie na raiz um arquivo `CNAME` com uma linha: `hssolucoescontabeis.com.br` (ainda não foi criado).
- DNS (Registro.br): registros `A` do apex para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `CNAME` de `www` para `usuario.github.io`.
- **Não altere os registros MX nem TXT**: o e-mail `hemilly@...` usa esse domínio e deixaria de funcionar.
- No GitHub: Pages → Custom domain e "Enforce HTTPS".
- As URLs canônicas, Open Graph, JSON-LD e sitemap já usam `https://hssolucoescontabeis.com.br/`.

## Como adicionar um artigo (seção Conteúdos)

A seção e o item de menu só entram com 2 artigos reais.

1. Copie `_rascunhos/modelo-artigo.html` para `conteudos/<slug>/index.html` (slug minúsculo, sem acento, com hífens). Os caminhos `../../` já estão certos.
2. Remova o `noindex` e o comentário de rascunho; preencha title, description, canonical, og:*, JSON-LD, h1, data e corpo.
3. Copie `_rascunhos/conteudos-index.html` para `conteudos/index.html` e adicione um item por artigo (mais recente no topo).
4. Na home, adicione a seção `#conteudos` (3 últimos artigos) antes de `#contato`.
5. Adicione cada `<url>` no `sitemap.xml` com `<lastmod>`.
6. Na primeira publicação: inclua `<li><a href="conteudos/">Conteúdos</a></li>` no menu de todas as páginas (há um comentário marcando o lugar) e o link no rodapé.

Rascunhos prontos: `prestacao-de-contas-projeto-cultural.html` e `enquadramento-tributario.html` (corpo todo `[PREENCHER]`). Alternativa ao segundo, se a cliente preferir: "Reforma tributária: o que acompanhar na sua empresa" (exige texto dela com datas e regras verificadas).

## SEO local (fora do site)

Criar/atualizar o Perfil da Empresa no Google com o mesmo nome, telefone e link do site; manter o mesmo nome/cidade/telefone nas redes.

## Pendências

Procure por `PREENCHER` e `CONFIRMAR` (aparecem destacados em amarelo na página e como comentário no HTML):

- `politica-de-privacidade/index.html`: data da última atualização; provedor de e-mail; decidir se nomeia encarregado.
- `_rascunhos/`: todo o texto dos artigos, resumos, datas, slugs.
- Depois: domínio (criar `CNAME`), redes sociais (`sameAs`), endereço/horário no JSON-LD, depoimentos autorizados (nenhum foi inventado).
- Revisão da Política de Privacidade pela cliente (texto-base, não é parecer jurídico).
