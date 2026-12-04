
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

function cardHTML(t) {
  const isSaved = savedIds.includes(t.id);

  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${t.title}</h3>
          <img src="${t.image}" class="card-img">
          <p>${t.category}</p>
          <p>${t.description}</p>

          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
            data-id="${t.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}


// - Draw the cards into #tourList with map and join.

const projectList = document.querySelector("#projectList");

projectList.innerHTML = projects.map(cardHTML).join("");

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

projectList.addEventListener("click", event => {
const btn = event.target.closest(".save-btn");
if (!btn) return;
const id = Number(btn.dataset.id);
const isSaved = btn.classList.toggle("is-saved");
btn.textContent = isSaved ? "Saved" : "Save";
btn.setAttribute("aria-pressed", isSaved);

if (isSaved) {
savedIds.push(id);
} else {
savedIds.splice(savedIds.indexOf(id), 1);
}
savedCount.textContent = savedIds.length;
});
