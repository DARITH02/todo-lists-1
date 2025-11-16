let persons = [
  { id: 1, name: "DaRa" },
  { id: 2, name: "Sok" },
  { id: 3, name: "LyNa" },
  { id: 4, name: "Bora" },
  { id: 5, name: "Lyly" },
];

const list = document.querySelector(".lists");
console.log(list);

list.innerHTML = persons
  .map((p, i) => {
    return `
   <li>
          <span style="display: flex; gap: 2rem">
            <span>${i + 1}.</span>
            ${p["name"]}
          </span>
          <button class="btn-remove" data-id='${p["id"]}'>
            <i class="fa-solid fa-trash"></i>
          </button>
        </li>
  `;
  })
  .join("");
document.getElementById("count").innerText = `Counts ${persons.length}`;

const btnRemove = document.querySelectorAll(".btn-remove");
btnRemove.forEach((btn, i) => {
  btn.addEventListener("click", function (b) {
    // persons.splice(i, 1);

    let id = Number(btn.dataset.id);
    persons = persons.filter((e) => e.id != id);

    btn.parentElement.remove();
    document.getElementById("count").innerText = `Counts ${persons.length}`;
  });
});
