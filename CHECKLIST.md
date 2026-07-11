# Checklist — DevMotors

Etapas do projeto alinhadas às regras do repositório (Next.js 16, App Router, TypeScript, CSS Modules/SCSS, dados via Cosmic CMS).

---

## 1. Configuração inicial

- [x] Projeto Next.js 16 criado (`create-next-app`)
- [x] Dependências instaladas (`next`, `react`, `lucide-react`)
- [x] TypeScript configurado
- [x] ESLint configurado
- [x] Variáveis de ambiente (`.env` com `NEXT_PUBLIC_API_URL` e `READ_KEY`)
- [x] `next.config.ts` com `remotePatterns` para `cdn.cosmicjs.com`
- [x] `turbopack.root` definido (evita conflito de lockfiles)
- [x] `images.qualities: [100, 75]` configurado

---

## 2. Estrutura e tipagem

- [x] Tipos da home em `app/utils/home.type.ts`
- [x] Server Action/fetch em `app/utils/actions/get-data.ts`
- [x] Padrão de pastas por componente (`index.tsx` + `styles.module.css`)
- [x] Componente `Container` reutilizável
- [ ] Padronizar extensões de estilo (hoje há `.css` e `.scss` misturados)

---

## 3. Layout global

- [x] `app/layout.tsx` com metadata (title/description)
- [x] `globals.scss` importado
- [x] Header com navegação e efeito no scroll (`client component`)
- [x] Links de âncora: `#servico` e `#contatos`
- [ ] Aplicar fontes Geist no `<body>` (variáveis definidas, mas não usadas no layout)

---

## 4. Integração com CMS (Cosmic)

- [x] Buscar dados da home no servidor (`getDataHome`)
- [x] Cache com `revalidate: 60`
- [x] Tratamento básico de erro quando API falha
- [x] Props tipadas passadas para componentes filhos
- [ ] Validar se todos os campos do CMS estão mapeados corretamente no Footer

---

## 5. Seções da Home (`app/page.tsx`)

- [x] **Submenu** — menu mobile de serviços (`client component`)
- [x] **Hero** — banner, título e CTA
- [x] **Services** — seção Sobre + grid de serviços
- [x] **Footer** — contatos e botão de ação
- [ ] Usar prop `icon` no Hero (está na interface, mas não renderizada)
- [ ] Corrigir estrutura HTML do Footer (`.item` vazios e ícones fora do lugar)

---

## 6. Imagens (`next/image`)

- [x] Hero com `fill`, `priority` e `sizes="100vw"`
- [ ] Services — adicionar `sizes` nas imagens com `fill` (evita avisos de performance)
- [x] Domínio remoto configurado no `next.config.ts`

---

## 7. Responsividade

- [x] Hero responsivo (breakpoint 640px)
- [x] Seção Sobre em coluna → linha no desktop
- [x] Grid de serviços:
  - 1 coluna (mobile)
  - 2 colunas (≥640px)
  - 4 colunas (≥1024px)
- [x] Footer em grid responsivo
- [x] Submenu com toggle no mobile
- [ ] Revisar Header em telas pequenas (menu fixo vs. hamburger)

---

## 8. Interatividade e UX

- [x] Header muda estilo ao rolar a página
- [x] Hover nas imagens dos serviços (scale + texto em negrito)
- [x] Submenu abre/fecha no mobile
- [ ] Links do Submenu apontam para `/post/pagina-1` e `/post/pagina-2` — rotas ainda não existem
- [ ] Scroll suave ao clicar nos links `#servico` e `#contatos`

---

## 9. Qualidade e boas práticas

- [x] Server Components por padrão; `"use client"` só onde necessário
- [x] CSS Modules por componente (sem estilos globais desnecessários)
- [x] Imports com caminhos relativos ou alias `@/`
- [ ] Rodar `npm run lint` e corrigir avisos
- [ ] Rodar `npm run build` e garantir build de produção sem erros
- [ ] Revisar `key` no `.map()` dos serviços (hoje usa `description`; ideal usar id único)

---

## 10. Páginas extras (próximas etapas)

- [ ] Criar rota `app/post/[slug]/page.tsx` (ou similar)
- [ ] Buscar conteúdo das páginas no Cosmic
- [ ] Conectar links do Submenu às páginas reais
- [ ] Tipagem para posts/páginas internas

---

## 11. Deploy

- [ ] Testar build local: `npm run build && npm start`
- [ ] Configurar variáveis de ambiente na Vercel/hosting
- [ ] Deploy e teste em produção
- [ ] Verificar imagens e API do Cosmic em produção

---

## Resumo

| Etapa              | Status         |
| ------------------ | -------------- |
| Setup & config     | Quase completo |
| CMS & tipagem      | Completo       |
| Home (4 seções)    | Completo       |
| Responsividade     | Quase completo |
| Páginas internas   | Pendente       |
| Build & deploy     | Pendente       |
