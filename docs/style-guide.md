# Guia de Estilo: Front-end Vanilla (HTML, CSS & JS)

Este guia estabelece os padrões técnicos e organizacionais para o desenvolvimento de aplicações utilizando tecnologias web nativas. O foco é manter o código sustentável, performático e legível sem a dependência de frameworks complexos.

---

## 1. HTML: Estrutura e Acessibilidade

O HTML deve focar na semântica para garantir que a aplicação seja interpretada corretamente por motores de busca (SEO) e tecnologias assistivas.

### 1.1 Semântica Obrigatória

- Use `<header>`, `<main>`, `<footer>` para definir as áreas principais.
- Use `<section>` para agrupamentos temáticos e `<article>` para conteúdo independente.
- **Acessibilidade (A11y):** Sempre use o atributo `alt` em imagens e `aria-label` em botões que possuem apenas ícones.

### 1.2 Regras de Formatação

- Identação de 2 espaços.
- Tags e atributos sempre em letras minúsculas.
- Atributos devem usar aspas duplas: `class="container"`.

```html
<main>
  <section class="hero">
    <h1>Bem-vindo ao Projeto</h1>
    <button
      type="button"
      class="btn btn--primary"
      aria-label="Iniciar cadastro"
    >
      Começar
    </button>
  </section>
</main>
```

---

## 2. CSS: Organização e Escalabilidade

Para evitar que o CSS se torne um emaranhado de seletores, adotamos a metodologia **BEM (Block, Element, Modifier)**.

### 2.1 Metodologia BEM

- **Block:** Componente funcional (ex: `.card`).
- **Element:** Parte do bloco que não tem significado sozinho (ex: `.card__image`).
- **Modifier:** Variação de estado ou aparência (ex: `.card--highlighted`).

### 2.2 Variáveis e Tokens

Centralize cores, fontes e espaçamentos no seletor `:root`.

```css
:root {
  /* Cores */
  --color-primary: #2563eb;
  --color-text: #1f2937;

  /* Espaçamento */
  --space-sm: 0.5rem;
  --space-md: 1rem;
}

.card {
  padding: var(--space-md);
  color: var(--color-text);
  border: 1px solid var(--color-primary);
}
```

### 2.3 Layout

- Utilize **Flexbox** para componentes unidimensionais (barras de navegação, listas).
- Utilize **CSS Grid** para layouts de página ou componentes bidimensionais complexos.
- Pratique o **Mobile-First**: comece estilizando para telas menores e use `@media` para telas grandes.

---

## 3. JavaScript: Lógica e Performance

O JavaScript deve ser modular e evitar o acoplamento excessivo com o HTML.

### 3.1 Nomenclatura e Variáveis

- **const:** Use para todas as referências que não serão reatribuídas.
- **let:** Use apenas para contadores ou variáveis de escopo que mudam.
- **camelCase:** Para nomes de variáveis e funções.

### 3.2 Manipulação do DOM

- Não use atributos de evento no HTML (ex: `onclick=""`). Use `addEventListener`.
- Prefira `textContent` em vez de `innerHTML` para evitar ataques de XSS, a menos que você realmente precise injetar HTML.

```javascript
// Seletores centralizados
const elements = {
  form: document.querySelector(".js-contact-form"),
  submitBtn: document.querySelector(".js-submit-btn"),
};

// Lógica isolada
const handleSubmit = (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  console.log("Dados enviados:", Object.fromEntries(data));
};

// Inicialização
if (elements.form) {
  elements.form.addEventListener("submit", handleSubmit);
}
```

---

## 4. Estrutura de Pastas Sugerida

Manter os arquivos organizados facilita a localização de recursos.

```text
/
├── index.html
├── /css
│   ├── base.css       # Resets e estilos globais
│   ├── components.css # Componentes (BEM)
│   └── main.css       # Ponto de entrada (importação)
├── /js
│   ├── utils.js       # Funções auxiliares
│   ├── main.js        # Lógica principal
│   └── components/    # Lógica específica de componentes
└── /assets
    ├── /img
    └── /icons
```

---

## 5. Boas Práticas Gerais

1.  **DRY (Don't Repeat Yourself):** Se um valor de cor é usado 10 vezes, ele deve ser uma variável.
2.  **Performance:** Otimize imagens e use fontes web de forma consciente para não degradar o Core Web Vitals.
3.  **Comentários:** Comente o "porquê" de decisões não óbvias, não o que o código faz (o código limpo deve ser autoexplicativo).
