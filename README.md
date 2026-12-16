# Ciclo Vida | site

Site da **Ciclo Vida**, empresa de compostagem e educação ambiental de Rio Claro/SP que coleta resíduos orgânicos de bicicleta, transforma tudo em adubo no próprio pátio de compostagem e leva educação ambiental para escolas, universidades e empresas.

Instagram: [@ciclovida_rc](https://www.instagram.com/ciclovida_rc/) · Links: [linktr.ee/ciclovidarioclaro](https://linktr.ee/ciclovidarioclaro)

## O que tem no site

- **Abertura** com as raízes do logo crescendo do chão, ligando a superfície ao "solo" onde o ciclo acontece.
- **Como o ciclo funciona**: uma roda de bicicleta que gira conforme a página rola. Cada raio marcado é uma etapa, do baldinho na cozinha até o adubo que volta para a terra. Dá para clicar nas etapas.
- **Compostômetro**: contador no estilo odômetro com os quilos já compostados, o relatório de impacto de 2025 e uma calculadora do quanto a sua casa tiraria do aterro por ano.
- **Pode ou não pode no baldinho?**: jogo de arrastar (ou tocar e escolher) cada item para o lugar certo, com a explicação de cada resposta.
- **Monte sua mensagem**: formulário que prepara a primeira mensagem para o WhatsApp da Ciclo Vida. Nada é enviado pelo site.
- **Quem somos**: os cartões da equipe em forma de baralho e o manifesto "por que a coleta é paga?".
- **Guia do baldinho**: passo a passo, o jogo completo e uma cola do que pode e do que não pode.

O logo e as raízes foram vetorizados a partir da arte oficial (SVG em `public/brand` e `src/assets/brand`). Fotos, textos e números vêm do Instagram da Ciclo Vida, usados com autorização.

## Tecnologias

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [React Icons](https://react-icons.github.io/react-icons/) (Tabler)
- Fontes via `next/font/google`: Baloo 2 e Barlow Semi Condensed
- [Yarn 4](https://yarnpkg.com/)

Sem bibliotecas de animação: a roda, o odômetro, o jogo e o baralho são React + CSS. Todas as animações respeitam `prefers-reduced-motion`.

## Como executar

Pré-requisitos: Node.js 26+ (LTS) e Yarn 4+.

```bash
git clone https://github.com/rolisola/ciclovida-site.git
cd ciclovida-site
corepack enable
yarn install
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando      | O que faz                                |
| ------------ | ---------------------------------------- |
| `yarn dev`   | servidor de desenvolvimento com recarga  |
| `yarn build` | gera a versão de produção em `.next/`    |
| `yarn start` | serve a versão de produção localmente    |
| `yarn lint`  | roda o ESLint                            |

## Estrutura

```txt
ciclovida-site/
├── public/                 # favicon, manifest, imagem de compartilhamento, logos SVG
├── src/
│   ├── app/                # rotas App Router (layout, /, /quem-somos, /baldinho, 404)
│   ├── assets/
│   │   ├── brand/          # logo e raízes vetorizados
│   │   └── img/            # fotos
│   ├── components/
│   │   ├── cyclewheel/     # a roda do ciclo
│   │   ├── impacto/        # compostômetro, relatório e calculadora
│   │   ├── sortinggame/    # jogo "pode ou não pode?"
│   │   ├── whatsapp/       # montador de mensagem
│   │   ├── teamdeck/       # baralho da equipe
│   │   ├── galeria/        # faixa de fotos
│   │   └── header/ footer/ logo/ roots/ icone/
│   ├── data/               # todo o conteúdo do site (textos, números, itens do jogo)
│   ├── hooks/
│   └── styles/base.css     # paleta, tipografia, botões e estilos compartilhados
├── jsconfig.json
└── next.config.mjs
```

Para atualizar números, serviços ou itens do jogo, edite `src/data/site.js`. A equipe fica em `src/data/equipe.js`.

## Deploy

Pronto para deploy na [Vercel](https://vercel.com/) ou em qualquer hospedagem compatível com Next.js (`yarn build` e `yarn start`).

---

Desenvolvido por [rolisola](https://github.com/rolisola) para a Ciclo Vida.
