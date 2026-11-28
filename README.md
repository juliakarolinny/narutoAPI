
# 🍥 Personagens de Naruto 🍥

Uma aplicação web simples e responsiva que consome a API pública **Dattebayo API** para listar e exibir informações sobre os personagens do universo de Naruto.

---

##  Sobre o Projeto

Este projeto faz uma requisição assíncrona para buscar os primeiros 100 personagens cadastrados na API e renderiza dinamicamente cartões individuais na tela contendo a imagem, o nome, o clã e a vila (afiliação) de cada ninja.

---

##  Funcionalidades

* **Consumo de API REST:** Busca dados em tempo real através do endpoint `https://dattebayo-api.onrender.com/characters?limit=100`.
* **Renderização Dinâmica:** Criação automática †dos cards no DOM utilizando JavaScript puro (`fetch` e `forEach`).
* **Tratamento de Dados Ausentes:** Caso o personagem não possua clã ou vila cadastrados na API, a interface exibe automaticamente `"Não informado"` ou `"Não informada"`.
* **Layout Responsivo em Grid:** Organização automática dos cards utilizando CSS Grid (`auto-fill` e `minmax`) para se adaptar a diferentes tamanhos de tela.
* **Tema Escuro & Interatividade:** Interface em dark mode com detalhes em laranja temático (`#ff7b00`) e efeitos suaves de elevação e sombra ao passar o mouse (`:hover`) sobre os cards.

---

##  Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página (`Naruto.html`).†
* **CSS3:** Estilização, tema escuro, CSS Grid e animações de hover (`Naruto.css`).
* **JavaScript (ES6+):** Consumo da API com `fetch` e manipulação do DOM (`Naruto.js`).
* **Dattebayo API:** Fonte externa dos dados e imagens dos personagens.

---

##  Estrutura de Arquivos

```text
📦 projeto-naruto
 ┣ 📜 Naruto.html   # Estrutura principal da página e importação dos scripts/estilos
 ┣ 📜 Naruto.css    # Estilização do tema escuro, grid responsivo e cards
 ┗ 📜 Naruto.js     # Lógica de requisição à API e injeção dos cards no HTML
```

---

##  Como Executar

Como o projeto utiliza apenas tecnologias front-end nativas, não é necessária nenhuma instalação de dependências:

1. Clone ou baixe os arquivos deste repositório para uma mesma pasta.
2. Certifique-se de que os três arquivos (`Naruto.html`, `Naruto.css` e `Naruto.js`) est†ejam no mesmo diretório.
3. Abra o arquivo **`Naruto.html`** diretamente no seu navegador de preferência (ou utilize a extensão *Live Server* no VS Code).
