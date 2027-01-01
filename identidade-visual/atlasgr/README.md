# Birthub 360 - pack de identidade visual

Este diretório reúne os tokens e as regras de aplicação da identidade visual do **Birthub 360**. Use este README como checklist; em caso de dúvida, prevalece o `DESIGN.md` do Birthub-360.

> Pendente: os arquivos de logo/ícone/padrão herdados nas subpastas `logos/`, `icones/` e `padroes/` ainda aguardam substituição pelos assets oficiais do Birthub 360 e renomeação das pastas/arquivos. Os tokens, a paleta, a tipografia e o preview já usam a identidade Birthub 360.

## Uso rápido

- Importe a folha de tokens CSS da subpasta `tokens/` em projetos web, ou os objetos JSON/TypeScript da mesma subpasta em outras stacks.
- Para favicon, avatar ou app, use o emblema orbital do Birthub 360 (anel cônico azul/rosa/dourado).
- Gradiente de assinatura: `linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%)`.

## Paleta oficial

| Papel | Cor | HEX | RGB |
| --- | --- | --- | --- |
| Primária | Azul Neon | `#00D4FF` | 0, 212, 255 |
| Primária | Rosa Neon | `#FF2D9B` | 255, 45, 155 |
| Destaque | Dourado Neon | `#FFC107` | 255, 193, 7 |
| Claro (AA) | Azul | `#0284C7` | 2, 132, 199 |
| Claro (AA) | Rosa | `#D91B7C` | 217, 27, 124 |
| Fundo dark | Preto Neon | `#0D0D0D` | 13, 13, 13 |
| Superfície dark | Cards | `#14141A` | 20, 20, 26 |
| Texto dark | Branco Neon | `#F8F9FF` | 248, 249, 255 |
| Fundo light | Canvas Claro | `#F8FAFC` | 248, 250, 252 |
| Texto light | Azul Escuro | `#0B132B` | 11, 19, 43 |

## Tipografia

- Display: **Sora** - títulos, heros, botões de ação e números de destaque (400, 600, 700, 800).
- Interface: **Inter** - menus, tabelas, modais e formulários, com `font-feature-settings: "cv05", "cv11", "ss01"`.
- Mono: **IBM Plex Mono** - dados tabulares, contadores, logs e badges técnicos.
- Consulte `fontes/README.md` antes de distribuir arquivos de fonte.

## Regras do logo

- Área de proteção: mantenha livre, em todos os lados, o espaço definido pela altura do símbolo.
- Redução mínima digital: símbolo `14 px`, logo principal `56 px` e versão com assinatura `114 px` de largura.
- Aplicativo mobile: ícones em `40 px`, `60 px` e `80 px`.
- Use positivo/negativo, monocromático, preto e branco ou tons de cinza quando a reprodução das cores institucionais não for possível.
- Em fotografia, escolha a versão com maior contraste, sem alterar o logo.

## Nunca faça

- Não altere as cores do arquivo oficial.
- Não distorça, desmembre ou rotacione.
- Não transforme em outline.
- Não aplique filtros ou efeitos.
- Não use sobre fundo sem contraste.

## Conteúdo do pack

- `logos/`: versões vetoriais SVG e exportações PNG transparentes (pendente de troca de assets).
- `icones/`: símbolo em SVG e PNG quadrado de 14 a 512 px (pendente de troca de assets).
- `padroes/`: grafismos editáveis (pendente de troca de assets).
- `tokens/`: variáveis CSS e objetos JSON/TypeScript do Birthub 360.
- `fontes/`: orientação de licenças e aquisição.
- `preview.html`: prancha local para conferência rápida.
