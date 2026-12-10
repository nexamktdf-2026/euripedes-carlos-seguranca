# Carlos Eurípides — Segurança do Trabalho (site institucional)

Site institucional e comercial em **React + Vite + TypeScript + Tailwind CSS + Framer Motion + React Router**.
Sem banco de dados e sem backend. Pronto para GitHub e Vercel.

## Executar localmente

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # gera sitemap/robots, checa tipos e gera /dist
npm run preview    # serve o build de produção
```
Requer Node 18+ (testado com Node 22).

## Publicar (GitHub + Vercel)

1. Crie um repositório no GitHub e envie o projeto:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
   git branch -M main && git push -u origin main
   ```
2. Na Vercel: **Add New → Project → Import** o repositório. Framework: *Vite* (detectado). Build: `npm run build`. Output: `dist`.
3. Em **Settings → Environment Variables**, defina `VITE_SITE_URL` com o domínio final (ex.: `https://www.dominio.com.br`). Ele alimenta canonical, Open Graph, `sitemap.xml` e `robots.txt`. Sem ele, a Vercel usa o domínio de produção automaticamente no sitemap, mas o canonical usa a origem atual.
4. As rotas diretas (ex.: `/normas-regulamentadoras/nr-35`) funcionam via `vercel.json` (rewrite para `index.html`).
5. Depois de apontar o domínio, rode um novo deploy para regenerar o sitemap.

## Onde editar o conteúdo (sem mexer nos componentes)

| Arquivo | O que controla |
|---|---|
| `src/data/profissional.ts` | WhatsApp, telefone, e-mail, Instagram, cidade/UF, anos de experiência, formação, qualificações, foto, crédito NEXA MKT, **`MODO_RASCUNHO`** |
| `src/data/imagens.ts` | Fotografias do hero e das seções (arquivos em `public/images`) |
| `src/data/servicos.ts` | Serviços (`confirmado: true` após validar com o profissional) |
| `src/data/cursos.ts` | Catálogo de treinamentos (`publicado: true` + campos preenchidos) |
| `src/data/normas.ts` | Biblioteca das NRs (textos, status, links oficiais) |
| `src/data/banners.ts` | Textos e botões do carrossel |
| `src/data/segmentos.ts`, `navegacao.ts` | Segmentos atendidos e menu |

### Regras importantes
- **Nenhum dado do profissional foi inventado.** Campos vazios aparecem como "pendente" apenas enquanto `MODO_RASCUNHO = true`. Ao concluir a validação, mude para `false` (selos e avisos provisórios somem).
- **WhatsApp**: preencha `whatsapp` (somente dígitos com DDI+DDD, ex.: `5562999999999`). Sem número, o formulário não finge envio: mostra a mensagem pronta para copiar e avisa que nada foi enviado.
- **Treinamentos**: nenhum está publicado. Só publique cursos para os quais o profissional tenha qualificação, habilitação e condições legais.
- **NRs**: os textos são resumos originais e informativos. Situação conferida na lista do MTE (38 NRs; NR-02 e NR-27 revogadas, exibidas em área histórica). As NRs mudam com frequência: revise `normas.ts` (campo `verificadoEm`) periodicamente e confirme anexos e redações na página oficial. Os links por NR apontam para a lista oficial do gov.br (exceto a NR-38, com link direto).

## Estrutura

```
src/
  components/  Header, Hero (carrossel), Footer, Cards, OrcamentoForm, WhatsAppFloat…
  pages/       Home, Sobre, Servicos, Cursos, Normas, NormaDetalhe, Empresas, Contato, Legal, NotFound
  data/        conteúdo editável (ver tabela acima)
  hooks/       useSeo (title, description, canonical, Open Graph, JSON-LD por página)
  lib/         whatsapp, ícones, site
scripts/gerar-sitemap.mjs   gera sitemap.xml e robots.txt no prebuild
vercel.json                 rewrites de SPA e cache de assets
```

## SEO e limitações conhecidas
- Title, description, canonical, Open Graph e JSON-LD são definidos por página no navegador. Por ser uma SPA, rastreadores que não executam JavaScript veem apenas as tags padrão do `index.html`. Se o SEO local for prioridade, considere pré-renderização no futuro.
- JSON-LD não inclui endereço nem telefone até que sejam confirmados.
- Fontes (Sora/Inter) carregam do Google Fonts. Para máxima performance, considere hospedá-las localmente.
- Fotografias: o briefing exige fotos reais. Até serem fornecidas, o site usa composições gráficas provisórias com o aviso "Espaço para fotografia" (visível só em modo rascunho).
