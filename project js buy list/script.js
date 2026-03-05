"use strict";

const shoppingDB = {
  items: [
    { name: "Молоко", urgent: false },
    { name: "Хліб", urgent: false },
    { name: "Яблука", urgent: false },
  ],
};

const addForm = document.querySelector(".add-item"),
  textInput = addForm.querySelector(".item-input"),
  checkbox = addForm.querySelector(".urgent-checkbox"),
  list = document.querySelector(".shopping-list");

function sortArr(arr) {
  arr.sort((a, b) => a.name.localeCompare(b.name));
}

function renderList(items, parent) {
  parent.innerHTML = "";
  sortArr(items);

  items.forEach((item, i) => {
    const urgentClass = item.urgent ? "urgent" : "";

    parent.innerHTML += `
      <li class="shop-item ${urgentClass}">
        ${i + 1}: ${item.name}
        <button class="delete-btn">Del</button>
      </li>
    `;
  });

  parent.querySelectorAll(".delete-btn").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      items.splice(i, 1);
      renderList(items, parent);
    });
  });
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let resIn = textInput.value.trim();
  let resCheck = checkbox.checked;

  if (resIn) {
    if (resIn.length > 21) {
      resIn = resIn.substring(0, 21) + "...";
    }

    shoppingDB.items.push({
      name: resIn,
      urgent: resCheck,
    });

    renderList(shoppingDB.items, list);
    e.target.reset();
  }
});

renderList(shoppingDB.items, list);
