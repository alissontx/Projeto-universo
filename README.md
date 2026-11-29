# Da Química à Vida — Edição Digital

Leitor digital da obra **Da Química à Vida**, com apresentação em formato de livro e notas de revisão científica, histórica e editorial.

## Conteúdo

- 182 páginas do PDF fornecido, preservadas na ordem original.
- Imagens WebP de alta resolução, renderizadas novamente a partir do PDF.
- Leitor responsivo com efeito de virar páginas.
- Navegação por botões, teclado, toque e campo de página.
- Painel lateral com notas associadas às páginas que merecem atenção.
- As páginas originais não são alteradas; as observações são apresentadas separadamente.

## Executar localmente

Na pasta do projeto, execute:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` no navegador.

## Publicação

O projeto pode ser publicado em qualquer alojamento de sites estáticos, incluindo GitHub Pages ou Cloudflare Pages.

O efeito de virar páginas utiliza PageFlip.js 2.0.7, carregado através de CDN, pelo que essa funcionalidade requer ligação à Internet.

## Notas de revisão

As notas registam problemas factuais, imprecisões, necessidades de contextualização e questões de diagramação identificadas na auditoria de trabalho disponível para esta obra.

A auditoria não certifica integralmente todas as 182 páginas. A ausência de uma nota numa página significa apenas que não existe uma observação específica registada para ela; não equivale a validação científica.


## Renderização e nitidez

O leitor utiliza uma área interna de renderização ampliada para reduzir a suavização do efeito de viragem de páginas. As imagens originais da edição foram preservadas sem nova compressão.


## Integridade do pacote — verificação técnica

Foi detetado que `assets/pages/page-133.webp` estava vazio (0 bytes) no ZIP recebido. Para impedir que o leitor falhe nessa posição, foi colocado um marcador visual de página indisponível. **Este marcador não recupera nem substitui o conteúdo original**; é necessário voltar a exportar a página 133 a partir do PDF-fonte e substituir `page-133.webp`. As restantes 181 imagens passaram na verificação de leitura do formato WebP.
