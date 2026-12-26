# links.caiob.com.br

Página de links de Caio Barbosa, Cloud DevOps Engineer & AI Builder: carreira, GitHub, LinkedIn e e-mail num só endereço, em português e inglês.

*Link page of Caio Barbosa, Cloud DevOps Engineer & AI Builder. Plain HTML, CSS and JavaScript, served by Caddy in a read-only container behind Cloudflare.*

## Arquitetura

```
Visitante
   │ HTTPS
   ▼
Cloudflare ── DNS gerenciado com Terraform, proxy e TLS
   │
   ▼
VM ARM64 na Oracle Cloud
   └─ Caddy de borda (TLS, compressão)
        └─ container com Caddy servindo os arquivos estáticos
```

## Decisões

- **Sem framework e sem build.** Uma página só não precisa de Node: HTML, CSS e cerca de 70 linhas de JavaScript. A imagem final tem poucos megabytes e sobe em segundos.
- **Bilíngue no próprio navegador.** O português está no HTML; o inglês troca os textos na hora e a escolha fica salva no navegador. Quem abre a página num sistema em outro idioma já vê em inglês.
- **Contato e QR code.** "Salvar contato" baixa um vCard (servido como `text/vcard`, que o iPhone abre como novo contato). O QR code foi gerado uma vez como SVG, sem biblioteca no navegador.
- **Segurança.** CSP fechada (só arquivos da própria origem, nada embutido), `nosniff`, `X-Frame-Options`, HSTS na borda. O container roda com sistema de arquivos somente leitura e limite de memória.
- **Cache.** Fontes com cache de um ano; o resto revalida a cada visita por ETag, então uma versão nova aparece na hora.
- **Acessibilidade.** Contraste AA, alvos de toque de 44 px, foco visível pelo teclado, foco devolvido ao fechar o QR code e animações desligadas para quem pede menos movimento.
- **Identidade visual.** Cores, fonte (Inter Tight), raios e curvas de movimento seguem o manual da marca. As linhas ao fundo desenham o mergulho do falcão do símbolo.

## Rodar localmente

```sh
docker build -t caiob-links .
docker run --rm -p 8080:8080 caiob-links
```

Ou, sem Docker: `python -m http.server -d site 8080`.

## Licença

Código sob a licença MIT. A marca (selo e símbolo) é de uso exclusivo do autor. A fonte Inter Tight segue a SIL Open Font License (`site/fonts/OFL.txt`).
