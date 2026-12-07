
// - Hide note button (#noteBtn):


const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

if (note && noteBtn) {
noteBtn.addEventListener("click", () => {
const isHidden = note.classList.toggle("d-none");
noteBtn.textContent = isHidden ? "Show note" : "Hide note";
noteBtn.setAttribute("aria-expanded", !isHidden);
});
}




const savedIds = [];
const savedCount = document.querySelector("#savedCount");

// cards logic // 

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

          <a href="detail.html">Details</a>


          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
            data-id="${t.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}


// - Draw the cards into #projectList with map and join.

const projectList = document.querySelector("#projectList");

if (projectList) {


projectList.innerHTML = projects.map(cardHTML).join("");

projectList.addEventListener("click", event => {
const btn = event.target.closest(".save-btn");
if (!btn) return;
const id = Number(btn.dataset.id);
const isSaved = btn.classList.toggle("is-saved");
btn.textContent = isSaved ? "Saved" : "Save";
btn.setAttribute("aria-pressed", isSaved);

// saved items counter // 

if (isSaved) {
savedIds.push(id);
} else {
savedIds.splice(savedIds.indexOf(id), 1);
}
savedCount.textContent = savedIds.length;
});
}

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
const root = document.documentElement;
const goDark = root.getAttribute("data-bs-theme") !== "dark";
root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
themeBtn.setAttribute("aria-pressed", goDark);
});
