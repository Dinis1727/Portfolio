
# Portfolio Monorepo

Personal portfolio monorepo with a NestJS + Prisma backend and a Next.js + Tailwind CSS frontend, using pnpm workspaces.

## Structure

- `apps/api`: NestJS API (Prisma + PostgreSQL)
- `apps/web`: Next.js frontend (App Router, Tailwind)
- `prisma/`: centralized schema and migrations
- `infra/`: Docker/CI/CD and deployment configs

## Requirements

- Node.js 18+
- pnpm
- PostgreSQL only for the optional NestJS API, locally or via Docker (`docker compose up -d postgres`)
- (Optional) `sharp` to optimize images in production (`pnpm --filter web add sharp`)

## Setup

1) Install dependencies
```sh
pnpm install
```

2) Environment variables  
Copy the examples and adjust URLs/ports:
```sh
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```
The frontend sends contact messages through Formspree and works independently of the API.
`NEXT_PUBLIC_FORMSPREE_ENDPOINT` can override the public form URL already configured in the site.
For the optional NestJS API, `DATABASE_URL` must point to Postgres.
Set `ADMIN_API_TOKEN` to a long random value to enable `POST /projects`; without it, the route rejects every request.
`CORS_ORIGINS` lists the allowed browser origins, and `TRUST_PROXY_HOPS` the number of trusted reverse proxies.

3) Database (optional API)
```sh
pnpm prisma migrate dev --schema=prisma/schema.prisma
pnpm prisma db seed --schema=prisma/schema.prisma   # optional
```

## Development

- API: `pnpm --filter api dev` (runs at `http://localhost:4000`)
- Web: `pnpm --filter web dev` (portfolio and Formspree contact form)
- Run frontend and optional API together: `pnpm dev`

## Build and local production

- API:  
  ```sh
  pnpm --filter api build
  pnpm --filter api start   # listens on http://localhost:4000
  ```

- Web:  
  ```sh
  pnpm --filter web build
  pnpm --filter web start   # listens on http://localhost:3000
  ```

Note: Next.js recommends installing `sharp` for production image optimization.

## Main API endpoints

- `GET /projects` - list projects
- `POST /projects` - create project; requires `Authorization: Bearer <ADMIN_API_TOKEN>`
- `POST /contact` - register contact (5 requests per minute per IP)

## Useful scripts

- `pnpm lint` - lint all apps
- `pnpm format` - format with Prettier
- `pnpm prisma:deploy` - `prisma migrate deploy` (production)
- `pnpm prisma:seed` - run seed (`prisma/seed.ts`)
- `pnpm prisma studio --schema=prisma/schema.prisma` - DB UI

Contributions and suggestions are welcome!

## Nova apresentação do portefólio

A direção visual e as referências estão em [DESIGN.md](DESIGN.md). A revisão,
limitações e capturas estão em [REVIEW.md](REVIEW.md).

Para desenvolver o site, incluindo o envio do formulário: `pnpm --filter web dev`
e abrir http://localhost:3000. O portefólio funciona sem iniciar a API NestJS.
Para rever o build de produção: `pnpm --filter web build`, seguido de
`pnpm --filter web start` no mesmo endereço.

## Formulário por email

O formulário envia diretamente para `https://formspree.io/f/xaeepgya` e confirma
o envio quando o Formspree aceita o pedido. Não usa `/api/contact` nem depende da
API NestJS ou de PostgreSQL. Os contactos anteriores na base de dados mantêm-se;
as novas mensagens deste formulário passam a ser tratadas pelo Formspree.

O destinatário é o email confirmado nas definições do formulário no Formspree.
O campo `email` define o endereço de resposta do visitante. O formulário mantém
os estados de envio, sucesso e erro, conserva os campos se o envio falhar e
inclui o campo antispam `_gotcha`.

Para trocar de formulário, definir `NEXT_PUBLIC_FORMSPREE_ENDPOINT` em
`apps/web/.env.local` e no alojamento, antes da build. É um URL público; não é
precisa uma API key nem a palavra-passe do email. As variáveis `NEXT_PUBLIC_*`
são incluídas na build, pelo que uma alteração exige voltar a publicar.

O [plano gratuito do Formspree](https://formspree.io/plans) inclui 50 submissões
por mês. Confirmar o email destinatário e manter as notificações por email
ativas no painel do serviço. A eventual configuração de CAPTCHA é gerida no
Formspree; para CAPTCHA com AJAX, seguir a integração indicada no respetivo painel.

## Publicação gratuita como site estático

Gerar a versão para alojamento estático:

```sh
pnpm --filter web build:static
```

A pasta a publicar é `apps/web/out`. Esta versão inclui HTML, CSS, JavaScript,
imagens e CV, e pode ser servida sem um processo Node.js ou uma base de dados.
Os temas, idiomas, detalhes de projetos, animações Three.js e o formulário
continuam a funcionar no browser.

No Render, criar um **Blueprint** a partir deste repositório usando o ficheiro
`render.yaml` da raiz. Este configura apenas um **Static Site**, sem criar
serviços pagos, uma API ou uma base de dados. Também é possível criar o Static
Site manualmente com estas opções:

- Build command: `pnpm install --frozen-lockfile --filter web... && pnpm --filter web build:static`
- Publish directory: `apps/web/out`
- Variável pública: `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xaeepgya`

O URL `*.onrender.com` permite publicar sem comprar um domínio. Aplicam-se os
[limites de utilização do plano gratuito](https://render.com/docs/free).
Os ficheiros `render.yaml.yaml` e `infra/render.yaml` são configurações anteriores
da API; não são necessários para esta publicação estática.
