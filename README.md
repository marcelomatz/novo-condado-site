# Site do Novo Condado

Site estático (HTML + CSS, sem build, sem script e sem requisições externas). Abra `index.html` (pt-BR) ou `en/index.html` (en-US).
Para servir localmente: `python -m http.server 8080` nesta pasta (ou qualquer servidor estático).

## Ideia
O site é a **Gazeta do Novo Condado**, o jornal que o personagem novo lê no trem (`coe_arrival`). Todo o texto serve para atrair jogadores: apresenta as cidades, os caminhos de vida, os ofícios, a ferrovia e os preços, sempre na voz do jornal de 1899. Nada de termos técnicos (framework, servidor, resources) nem de situação de desenvolvimento.

## Visual
O visual é o do NUI do servidor (padrão "1899", `framework/docs/NUI_STYLE.md`). A pasta `kit/` é uma **cópia** de `framework/resources/[plataforma]/coe_ui/html` (`tokens.css`, `textures.css`, `components.css` e `fonts/`); não edite ali. Quando o kit mudar no `coe_ui`, copie de novo. O que é só do site fica em `site.css`.

A identidade é a do Manual de Identidade Visual do Novo Condado: Carmesim de Lacre `#8B1E16`, Ouro Velho `#C99A3A`, Pergaminho de Imprensa `#EFE2C4`, Tinta Ferrogálica `#231A12` e Ferro Escurecido `#14100C`; títulos em Rye, texto em IM Fell English. O brasão fica em `img/` (`brasao.jpg` sobre o papel, `letreiro.jpg` na oficina, `brasao-icone.jpg` no letreiro e no ícone da aba); não esticar nem recolorir.

A página é uma folha de jornal que ocupa toda a largura da tela: cabeçalho com orelhas, primeira página em três colunas (brasão, matéria, índice), "O território de ponta a ponta" (cinco territórios, cada um com as suas cidades e povoados), "Os caminhos de uma vida" em colunas de jornal, página dupla (cartaz de ofícios ao lado da ferrovia e dos preços), "Os primeiros dias" e a chamada final na faixa escura.

## Conteúdo a manter em dia
- Territórios, povoados e vocações: seguem `planning/Território - lugares e vocações.md`, que também diz o que o servidor já atende em cada lugar.
- Textos das cinco cidades: vêm de `framework/resources/[personagem]/coe_arrival/config.lua`.
- "Os caminhos de uma vida" e o cartaz "Precisa-se": seguem o que existe ou está planejado em `framework/docs/ROADMAP.md`. O que ainda não existe aparece como vaga anunciada para breve.
- "Preços da praça" e o ganho por hora: seguem a economia de centavos (25¢ por hora, mestre três vezes, preços de 1899). Atualizar quando a tabela de equilíbrio do `coe_economy` existir.
- Linhas do trem: `framework/resources/[dominios]/coe_railway/config.lua`.
- Toda mudança de texto vale para as duas línguas.

Estado refletido: 2026-12-22.
