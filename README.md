# Site do Coe RedM

Site estático (HTML + CSS, sem build, sem script e sem requisições externas). Abra `index.html` (pt-BR) ou `en/index.html` (en-US).
Para servir localmente: `python -m http.server 8080` nesta pasta (ou qualquer servidor estático).

## Ideia
O site é a **Gazeta do Condado**, o jornal que o personagem novo lê no trem (`coe_arrival`). Ele apresenta o território pela lore (cidades, vida, ofícios, ferrovia) e só no fim fala do framework ("A oficina").

## Visual
O visual é o do NUI do servidor (padrão "1899", `framework/docs/NUI_STYLE.md`). A pasta `kit/` é uma **cópia** de `framework/resources/[plataforma]/coe_ui/html` (`tokens.css`, `textures.css`, `components.css` e `fonts/`); não edite ali. Quando o kit mudar no `coe_ui`, copie de novo. O que é só do site fica em `site.css`.

## Conteúdo a manter em dia
- Textos das cidades: vêm de `framework/resources/[personagem]/coe_arrival/config.lua`.
- Carimbos de situação ("confirmado", "na bancada", "em obra", "planejado") e a seção "O que já está de pé": seguem `framework/docs/ROADMAP.md`. "Confirmado" só para o que foi visto no jogo.
- Linhas do trem: `framework/resources/[dominios]/coe_railway/config.lua`.
- Lista de resources e contagem: pastas `coe_*` em `framework/resources/[<camada>]/`.
- Toda mudança de texto vale para as duas línguas.

Estado refletido: 2026-12-22.
