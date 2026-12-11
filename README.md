# Shinigamis & Hollows

Site do sistema de RPG de mesa Shinigamis & Hollows (Bleach). Página única em HTML, CSS e JavaScript, sem dependências para instalar.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a raiz dele.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Aguarde alguns minutos. O site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

As fontes (Shippori Mincho, Hanken Grotesk e IBM Plex Mono) ficam na pasta `fonts/` e são declaradas com `@font-face` no topo de `design.css`; o site funciona offline.

## Conteúdo

A página **Kidō** traz os catálogos de Hadō, Bakudō e Kaidō (1 a 99), com filtros. Os dados ficam em `index.html`, nas listas `HADO`, `HADOX`, `BAKUDO` e `KAIDO`.

As ilustrações vetoriais locais ficam em `art/`.


Tema preto e dourado (redesenho: coluna única centralizada, sem barra lateral no PC, índice do capítulo no topo). Imagens originais em azul ficam em art/originais/ Ícone e card incluídos em art/. Para prévias em redes sociais, substitua o valor relativo de og:image pela URL pública absoluta de art/share-card.jpg após publicar.

Banner e fundo atualizados com os novos cenários espirituais azul-noite e dourado. O card social permanece separado em art/share-card.jpg.

## Hollows (09/12/2026)

O catálogo de 250 características Hollow (lista `TR` em `index.html`) substituiu o de 150. O sorteio é 3#1d250, sem repetição de duplicatas. A página Hollows e Arrancars também traz a progressão até Arrancar, as habilidades universais, os Ceros e os Vaizards (propostas, ainda sem balanceamento).

## Fase 4 — Fullbringers (09/12/2026)

Nova página **Fullbringers** (`#fullbringers`, entre Hollows e Mundo de Bleach): tipo e âncora, progressão (Manipulação da Alma da Matéria, Afinidade Anímica, Twin Soul), Transferência Anímica, organizações, aprendizado racial, regras de revisão e o catálogo de 150 técnicas com busca e filtros (dados na lista `D`, dentro da própria página). Custos de Reiatsu foram omitidos de propósito. Home, rodapé, navegação e Novidades atualizados.


## Redesign visual, leva 1 (09/12/2026)

- `design.css` (novo, carregado por último) dá a cada seção a sua cor: Sistema azul, Kidō violeta, Regras turquesa, Hollows carmesim, Fullbringers verde, Mundo ametista, Fórum âmbar, Sobre rosa-sakura. As cores ficam no bloco "cores por seção" no topo do arquivo. O fundo (`bg.jpg`) é colorizado pela cor da seção.
- `art/hero/*.svg`: 8 imagens de abertura, uma por página. Elas aparecem no topo de cada página, nas capas dos cartões da home e no rodapé.
- Ícones e ilustrações do Kidō recoloridos por tipo: Hadō laranja, Bakudō azul, Kaidō verde.
- `tools/gerar-imagens.py` gera os SVG de `art/hero/`. Rode `python3 tools/gerar-imagens.py` na raiz do projeto para refazê-los.
- O bloco de CSS da navegação lateral foi movido do meio do `<body>` para o `<head>`, antes de `design.css`.

## Redesign visual, leva 2 (09/12/2026)

- Aspectos da Morte: 10 ícones coloridos em `art/aspectos/`, cada Aspecto com a sua cor.
- Fullbringers: três cartões ilustrados dos tipos (Objeto, Revestimento, Especial) com ícones em `art/fullbring/`.
- Evolução do Hollow: o anel e o título de cada estágio mudam de cor (osso, âmbar, carmesim, violeta).
- Kanji em marca d'água em cada seção, divisor ornamental acima da navegação entre páginas e faixa das quatro raças no título da home.
- Novo card de compartilhamento colorido, `art/share-card-cores.jpg`, já apontado em `og:image` e `twitter:image`. Depois de publicar, troque o endereço pelo seu endereço público, se ele for diferente.
- `tools/gerar-imagens-2.py` gera os ícones novos.

## Página Shinigamis separada (09/12/2026)

- Nova página **Shinigamis** (`#shinigamis`, no grupo Mundo, antes de Hollows). Ela recebeu todas as seções de Shinigami que estavam em Sistema de Jogo: habilidades, proficiências, Zanjutsu, Hakuda, Hohō, Shunkō, Zanpakutō, Shikai e Bankai, Academia, Gotei 13 e criação de personagem. O conteúdo não mudou, só de lugar.
- Sistema de Jogo ficou com os nove atributos e um bloco com atalhos para as páginas de cada raça. Home, rodapé, menu e Novidades foram atualizados.
- Cores: Shinigamis usa amarelo (`--c-shinigamis`). Sistema de Jogo passou a ser prata. O azul fica livre para os Quincies. Nas ilustrações, o orbe de Shinigami do Mundo de Bleach e o card de compartilhamento também viraram amarelos.

## Ícones do Kidō por código

`kido.js` desenha em SVG os selos de Hadō, Bakudō e Kaidō (substitui `art/kido-icons/` e `art/{hado,bakudo,kaido}.svg`) e cuida das partículas e animações.

## Gavetas, ícones e sorteio do tipo de Fullbringer (09/12/2026)

- `gavetas.js` (novo, carregado no fim do `<body>`): nas páginas Hollows e Fullbringers, cada subtítulo `<h4 class="st">`, cada sorteio/calculadora (`.tool`) e cada tabela solta vira uma gaveta (`<details>`) que abre e fecha. Os blocos só são movidos, então busca, filtros e botões continuam funcionando. Cada seção ganha os botões "Abrir todas" e "Fechar todas". No `<h4 class="st">` dá para usar `data-open` (gaveta já aberta) e `data-sub="..."` (resumo ao lado do título); `data-fora` num bloco solto o mantém sempre visível. Para usar em outra página, acrescente o id dela em `PAGINAS` no topo do arquivo.
- `icones.js` (novo, carregado no `<head>`): ícones desenhados por código. `SH_ICO.fb(categoria, grau)` dá um ícone por categoria de técnica Fullbring (7 categorias, com o grau em algarismo romano no canto). `SH_ICO.tr(grupo, nome)` dá um ícone por grupo de característica Hollow (11 grupos); nos Elementais o símbolo e a cor mudam conforme o elemento do nome (fogo, gelo, raio, água, vento, cristal, luz, sombra, onda).
- Página Fullbringers: novo sorteio **1d6 do tipo** (1 ou 4 Objeto, 2 ou 5 Revestimento, 3 ou 6 Especial), com dado animado e o cartão do tipo sorteado destacado em "Os três tipos".
- Correção: havia um `</div>` a mais no fim da página Fullbringers, que fechava o contêiner das páginas seguintes antes da hora. Foi removido.
- A classe `.ic` já existia no site (ícones do menu); os cartões com ícone usam `.card.tec`.
- Página Shinigamis: as 8 classificações de Zanpakutō (Corpo a Corpo, Elemental, Kidō, Controle, Ilusão, Suporte, Transformação, Especial) ganharam ícone na tabela do 1d8, via `SH_ICO.zan(nome)`.
- Sorteio do mestre (Shinigamis): ao sortear, aparece um card com o ícone da classificação principal (e o da secundária, se houver), as descrições, o elemento, a raridade e o espírito.

## Ícones dos elementos de Zanpakutō (09/12/2026)

- Os 12 elementos do 1d12 (Fogo, Água, Gelo, Vento, Terra, Eletricidade, Luz, Trevas, Natureza, Metal, Veneno, Elemento especial) ganharam ícone e cor nos chips da página Shinigamis, via `SH_ICO.el(nome)`. Glifos novos em `icones.js`: terra, natureza, metal e veneno.
- O card do "Sorteio do mestre" agora mostra, além das classificações, um bloco com o ícone e a descrição do elemento sorteado.
- Nos Hollows, os elementos Terra, Metal e Vegetal passaram a usar os glifos próprios (antes usavam cristal e regeneração).

## Página Quincys (09/12/2026), publicada por levas

Nova página **Quincys** (`#quincys`, no grupo Mundo, depois de Fullbringers), montada a partir do manual consolidado dos Quincys. Cor azul-celeste (`--c-quincys`), imagem de abertura `art/hero/quincys.svg` (gerada por `tools/gerar-imagens.py`), kanji 滅却師, cartões na home, no Sistema de Jogo e no Mundo de Bleach. As gavetas (`gavetas.js`) valem também para `p-quincys`.

- **Leva 1 (capítulos 1 a 8):** regras gerais (com as propostas separadas), linhagens Echt e Gemischt, sorteio 1d100 da natureza, natureza Ordinária e especializações, absorção de Reishi (com calculadora), armamentos espirituais e Seele Schneider, Blut Vene e Arterie, Blut Anhaben (proposta), Hirenkyaku (com calculadora) e Ransōtengai.
- Os selos Definido, Proposta e Pendente seguem o manual: o que ele marca como proposto ou a revisar ficou como Proposta ou Pendente.
- Os blocos novos entram antes do comentário `<!-- QUINCYS:FIM -->` dentro de `#p-quincys` em `index.html`.

- **Levas 2 a 4 (09/12/2026), refeitas a partir do manual:** § 9 Letzt Stil; § 10 Vollständig (com calculadora de custos e sobrecarga); § 11 Sklaverei (calculadora de energia); § 12 Auswählen; § 13 Schrift (sorteio 1d26 da letra); § 14 fundamentos dos Gintō (calculadora de CC, CCS e carga dos tubos); § 15 catálogo dos 100 Gintō, com busca e filtros por categoria, poder, complexidade, ativação e origem; § 16 as 150 anomalias, com sorteio (quantidade 85/13/2%, raridade 45/30/15/8/2%, sem duplicatas) e filtros por raridade, potencial e origem dos efeitos; § 17 hierarquia; § 18 pendências.
- Os dados dos 100 Gintō e das 150 anomalias foram extraídos do manual por programa (100 de 100 e 150 de 150, numeração 001–100 e 001–150). As 110 anomalias reconstruídas aparecem marcadas como proposta, como no manual.
- `icones.js` ganhou `SH_ICO.gi(categoria, poder)` (5 categorias de Gintō) e `SH_ICO.an(raridade)` (5 raridades).

## Quincys, leva 1 do redesign: ícones dos Gintō (09/12/2026)

- `icones-quincy.js` (novo, carregado no `<head>` logo depois de `icones.js`): `SH_ICO.gi(categoria, poder, numero)` desenha um ícone **próprio para cada um dos 100 Gintō** (antes eram só 5, um por categoria). Moldura exclusiva dos Quincys: anel com a cruz de quatro pontas nos pontos cardeais e cinco arcos de Poder que se acendem de 1 a 5. A cor segue a categoria (Ofensiva vermelha, Defensiva azul, Restritiva violeta, Utilitária dourada, Suporte verde). `SH_ICO.giCat(categoria)` dá o selo da categoria.
- O arquivo é **gerado** por `tools/gerar-icones-quincy.py`. Para mudar um desenho, edite o glifo no dicionário `GI` do script e rode `python3 tools/gerar-icones-quincy.py`. O dicionário `AN` já está reservado para a leva das anomalias.
- Catálogo de Gintō: cartão novo (ícone maior, nome, tradução, descrição e chips de Poder, Complexidade, ativação, consumo, tubos, alcance e duração) e **legenda clicável das 5 categorias** com contagem, sincronizada com o filtro de categoria.
- Página Quincys: faixa de números na abertura (100 Gintō, 150 anomalias, 4 formas superiores, 18 capítulos). Estilos no fim de `design.css`, bloco "Quincys — leva 1".
- Próxima leva: ícones das 150 anomalias.

## Revisão de organização — 10/12/2026

- Regras reúne os atributos, modificadores, níveis/XP espiritual, Reiatsu, recuperação por rodada, pressão espiritual, predominância, testes, ações/reações, defesa, críticos, concentração e propostas de dano/custos.
- Sistema de Jogo funciona como índice. Kidō permanece em uma página de catálogo vinculada a Shinigamis (para manter a consulta das 297 técnicas).
- Vaizards passa a integrar Shinigamis; o catálogo e o sorteio de características Hollow preservam seus IDs.
- As páginas raciais possuem visão geral e roteiro de desenvolvimento. Foram revisadas as descrições raciais, as 250 características Hollow e as 150 técnicas Fullbring, com separação entre conceito e efeito.
- O modificador usa o divisor 5 em Regras e na ficha. O teto permanente agora é 300 (+58) e o temporário é 450 (+88). O limite por nível é `10 + 3 × (nível − 1)`, acompanhando os 3 pontos recebidos por avanço até o nível 100.
- A criação usa `2d4 + 2` para cada atributo e `2d20 + Resistência inicial` para o HP. A ficha aplica as rolagens automaticamente e permite refazê-las no nível 1 mediante confirmação.
- Todos os 297 Kidō recebem custo de Reiatsu calculado por Poder e Complexidade, em uma matriz calibrada pela escala energética dos Gintō. Técnicas mantidas pagam 20% do custo-base por turno, arredondado para cima em múltiplos de 5.
- As anomalias Quincy não concedem mais aumentos no atributo bruto. Os antigos bônus fixos foram convertidos em bônus de teste equivalentes (+1 para cada 5 pontos), enquanto amplificações percentuais continuam temporárias e limitadas ao teto efetivo 450.
- O núcleo de combate foi balanceado: Reiatsu máxima `50 + Espírito × 5 + Nível × 5`, HP ganha de 5 a 15 pontos por avanço, CDs usam metade do modificador, redução normal para em 50% e cura/regeneração recebeu limites. As faixas de dano por Poder são somente uma régua aproximada para compreender a ordem de grandeza de cada Grau; não calculam, limitam ou modificam o dano individual das habilidades.
- As tabelas, efeitos originais dos catálogos e propostas pendentes permanecem. A revisão editorial não representa um rebalanceamento.

## Ficha, leva 1 (10/12/2026)

- `ficha.html`, `ficha.css`, `nuvem.js` e `fichas.js` foram refeitos no visual do compêndio (fundo e abertura coloridos por raça, tipografia e cartões iguais aos do site). `fichas.css` e `tema.css` saíram.
- Nada é guardado no navegador: as fichas ficam só no Firestore (`shFichas`); o único dado local é a sessão de login do próprio Firebase. Exportar/importar JSON continua, como arquivo.
- Telas: login, Meu perfil (nome, imagem, fichas, trocar senha) e editor. O perfil usa o mesmo documento `users/{uid}` do Never Heroes.
- Leva 2: Painel do Mestre (#mestre), só para contas com role master.
- Painel do Mestre: todas as fichas ao vivo, agrupadas por jogador, com busca, filtro por raça, ordem, tabela de atributos e botões de Dano, Cura, Reiatsu e XP (aplicados por transação). As suas fichas aparecem como NPCs e vilões. Não precisa mudar o `firestore.rules`.

## Ficha, leva 3: redesign de ficha, perfil e Painel do Mestre (10/12/2026)

- **Ficha:** cabeçalho de dossiê (retrato com cantoneiras, anel de nível que mostra o progresso de XP, kanji da raça em marca d'água, medidores de HP e Reiatsu com marcações de 10% e aviso de "ferido"/"caído"). Atributos viraram placas com modificador em hexágono, medidor até 300 e total em destaque. A barra de seções acompanha a rolagem e destaca a seção atual. Os IDs e `data-*` do editor não mudaram, então cálculos, rolagens, exportação e Discord seguem iguais.
- **Perfil:** abertura com avatar circular e números da conta; fichas em cartões com retrato, nível, estado (Ferido/Caído) e medidores; "Nova ficha" em cartão tracejado; bloco "Minha conta" com prévia da imagem.
- **Painel do Mestre:** resumo da mesa (fichas, jogadores, nível médio, feridos, caídos e barra de raças), barra de filtros fixa com busca, chips de raça com contagem, ordem e modo (cartões/tabela). Cartões de combate com borda da cor da raça, ações coloridas (Dano, Cura, ± Rei, + XP) e estados Ferido (HP ≤ 30%) e Caído (HP 0). A tabela tem cabeçalho fixo, minibarras de HP/Reiatsu e linhas por estado.
- Estilos no fim de `ficha.css` (bloco "REDESIGN — leva 3"). Arquivos alterados: `ficha.css`, `fichas.js`, `nuvem.js`. Nada muda em `firestore.rules`.


---

## Leva 5 · ficha dentro do Compêndio (11/12/2026)

**Um site só.** Perfil, Painel do Mestre e o editor da ficha agora são páginas do próprio `index.html`
(`#perfil`, `#mestre`, `#ficha/<id>`), com a mesma barra lateral. O grupo "Fichas" da barra mostra "Painel do
Mestre" só para contas de mestre. `ficha.html` virou um redirecionador para o `index.html`, para links antigos.

**Catálogos na ficha (`catalogos.js`, novo).** O `index.html` publica os dados em `window.SH_DADOS`
(TR, GRUPOS_TR, AN, GI, FB, HADO, HADOX, BAKUDO, KAIDO, kidoCost). Seções com seletor (busca, filtros, "adicionar"),
sorteio e anotação por item: Características Hollow, Anomalias Quincy (sorteio 45/30/15/8/2), Gintō, Técnicas
Fullbring, Hadō, Bakudō e Kaidō. A ficha guarda só o número da entrada (`f.cat.<chave> = [{i, n}]`);
nome, efeito e descrição vêm sempre do catálogo. Listas e campos de texto antigos só aparecem se tiverem conteúdo.
Quincy ganhou o campo Natureza (Ordinário/Anômalo). Para ligar outro catálogo: adaptador em `CATS` (catalogos.js) + chave em `CATCH` (fichas.js).

**Galeria de imagens (`f.imgs`).** Até 16 imagens por ficha, reduzidas para 900 px (JPEG) no navegador, com
orçamento de ~600 KB no total (o Firestore limita o documento a ~1 MB). Categorias: Retrato, Capa, Máscara Hollow,
Aparência, Zanpakutō, Shikai, Bankai, Ressurreição, Fullbring, Arma Quincy, Vollständig, Cenário, Outro. A galeria
fica logo após a Identidade, e cada seção racial mostra as imagens da sua categoria com botão "+ Imagem". "Capa"
vira o fundo do topo da ficha. Clique na imagem para ampliar.

**CSS.** `ficha.css` agora é todo escopado em `.fxs` (páginas da ficha), então não interfere no resto do Compêndio.

**Mobile, leva 1.** O trilho de seções que cobria o conteúdo virou um botão "Seções" no canto; o seletor de
catálogo abre em tela cheia; cartões e galeria ajustados; campos com 16 px (sem zoom no iPhone).
Próximas levas sugeridas: (2) cabeçalho/herói e atributos, (3) blocos raciais e listas, (4) Painel do Mestre e perfil.

Arquivos que **não** vieram no zip e continuam sendo os seus: `design.css`, `kido.js`, `bg.jpg` e parte de `art/`.

## Ficha: redundâncias removidas

Estágio evolutivo, habilidades raciais, variação, afiliação, retrato, transformação em Arrancar e botões de HP/Reiatsu agora aparecem em um lugar só. Os dados antigos são migrados ao abrir a ficha (`migrar` em `fichas.js`).
