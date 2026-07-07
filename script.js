/**
 * @Auteur : Venance Kaou
 * @Projet : Liste de cours dynamique
 * @Date : Mai 2026
 */

//Les variables
const itemCount = document.getElementById("item-count");
const checkedCount = document.getElementById("checked-count");
const itemInput = document.getElementById("item-input");
const inputSelect = document.getElementById("category-select");
const quantityInput = document.getElementById("quantity-input");
const addBtn = document.getElementById("add-btn");
const filterBtn = document.querySelectorAll(".filter-btn");
const emptyState = document.getElementById("empty-state");
const clearDoneBtn = document.getElementById("clear-done-btn");
const clearAllBtn = document.getElementById("clear-all-btn");
const shoppingList = document.getElementById("shopping-list");

let articles = window.localStorage.getItem("articles");
if (articles === null) {
  //Le tableau des articles
  articles = [
    {
      id: 1,
      name: "Tomates",
      category: "🥦 Légumes",
      quantity: 2,
      done: false,
    },
    {
      id: 2,
      name: "Fruits",
      category: "🍎 Fruits",
      quantity: 23,
      done: false,
    },
  ];
} else {
  articles = JSON.parse(articles);
}

/**
 * Charge la liste des courses
 * et met à jour l’interface utilisateur.
 *
 * @param {object[]} tableau - Tableau des articles
 * @returns {void}
 */
function renderList(tableau) {
  let liste = "",
    i = 0;
  emptyState.classList.add("hidden");
  shoppingList.innerHTML = "";
  if (tableau.length > 0) {
    const articles = tableau.map(
      (article) =>
        `<li class="list-item  ${article.done ? "list-item--done" : ""}" data-id="${article.id}">
          <button class="item-check" data-id="${article.id}">✓</button>
          <div class="item-info">
            <span class="item-name">${article.name}</span>
            <span class="item-meta">${article.category} · x${article.quantity}</span>
          </div>
          <button class="item-delete" data-id="${article.id}">✕</button>
        </li>`,
    );

    for (let article of articles) {
      liste += article;
    }

    for (let article of tableau) {
      if (article.done === true) i++;
    }
  } else {
    emptyState.classList.remove("hidden");
  }
  shoppingList.innerHTML = liste;
  itemCount.innerText = tableau.length;
  checkedCount.innerText = i;
}

/**
 * Ajoute un nouvel élément au tableau des articles
 * et met à jour l’interface utilisateur.
 *
 * @param {string} name - Nom de l'objet
 * @param {string} category - Category de l'objet
 * @param {number} quantity - Quantity de l'objet
 * @returns {void}
 */
function addList(name, category, quantity) {
  const newArticle = {
    id: Date.now(),
    name: name,
    category: category,
    quantity: quantity,
    done: false,
  };
  articles.unshift(newArticle);
  window.localStorage.setItem("articles", JSON.stringify(articles));
  renderList(articles);
}

/**
 * Coche ou décoche une liste des courses
 * et met à jour l’interface utilisateur.
 *
 * @returns {void}
 */
function checkList() {
  shoppingList.addEventListener("click", (e) => {
    if (e.target.classList.contains("item-check")) {
      const id = e.target.dataset.id;
      const article = articles.find((a) => a.id == id);
      article.done = !article.done;
      window.localStorage.setItem("articles", JSON.stringify(articles));
      renderList(articles);
    }
  });
}

/**
 * Supprime une liste des courses
 * et met à jour l’interface utilisateur.
 *
 * @returns {void}
 */
function deleteList() {
  shoppingList.addEventListener("click", (e) => {
    if (e.target.classList.contains("item-delete")) {
      const id = e.target.dataset.id;
      for (let i = 0; i < articles.length; i++) {
        if (articles[i].id == id) {
          articles.splice(i, 1);
        }
      }
      window.localStorage.setItem("articles", JSON.stringify(articles));
      renderList(articles);
    }
  });
}

/**
 * Filtre la liste des courses selon le btn cliqué
 * et met à jour l’interface utilisateur.
 *
 * @returns {void}
 */
function filterList() {
  filterBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      filterBtn.forEach((btn) => {
        btn.classList.remove("active");
      });
      if (e.target.dataset.filter === "all") {
        renderList(articles);
        btn.classList.toggle("active");
      } else if (e.target.dataset.filter === "pending") {
        const pendingTab = articles.filter((article) => article.done === false);
        btn.classList.toggle("active");
        renderList(pendingTab);
      } else if (e.target.dataset.filter === "done") {
        const doneTab = articles.filter((article) => article.done === true);
        btn.classList.toggle("active");
        renderList(doneTab);
      }
    });
  });
}

/**
 * La fonction principale de l'App
 *
 * @returns {void}
 */
function main() {
  renderList(articles);
  checkList();
  deleteList();
  filterList();

  //Ajouter un nouvel article
  addBtn.addEventListener("click", () => {
    if (itemInput.value.trim() !== "") {
      addList(itemInput.value, inputSelect.value, quantityInput.value);
      itemInput.value = "";
    }
  });

  //Supprimer la liste des articles déjà éffectuées
  clearDoneBtn.addEventListener("click", () => {
    for (let i = articles.length - 1; i >= 0; i--) {
      if (articles[i].done === true) {
        articles.splice(i, 1);
      }
    }
    window.localStorage.setItem("articles", JSON.stringify(articles));
    renderList(articles);
  });

  //Supprimer tous les articles
  clearAllBtn.addEventListener("click", () => {
    articles = [];
    window.localStorage.removeItem("articles");
    renderList(articles);
  });
}

main();
