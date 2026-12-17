const games = [
  {title:"Neon Drift",category:"Racing",icon:"🏎️",art:"art-violet",label:"COMING SOON"},
  {title:"Orbit Breaker",category:"Action",icon:"🚀",art:"art-blue",label:"COMING SOON"},
  {title:"Mind Garden",category:"Puzzle",icon:"🧩",art:"art-green",label:"COMING SOON"},
  {title:"Goal Rush",category:"Sports",icon:"⚽",art:"art-orange",label:"COMING SOON"},
  {title:"Tiny Kingdom",category:"Simulation",icon:"🏰",art:"art-gold",label:"COMING SOON"},
  {title:"Bubble Pop",category:"Puzzle",icon:"🫧",art:"art-pink",label:"COMING SOON"},
  {title:"Skybound",category:"Action",icon:"☁️",art:"art-blue",label:"COMING SOON"},
  {title:"Pixel Rally",category:"Racing",icon:"🏁",art:"art-orange",label:"COMING SOON"}
];
let selectedCategory = "All";
const grid = document.querySelector("#gameGrid");
const search = document.querySelector("#gameSearch");
const empty = document.querySelector("#emptyState");

function renderGames(){
  const term = search.value.trim().toLowerCase();
  const visible = games.filter(game =>
    (selectedCategory === "All" || game.category === selectedCategory) &&
    (game.title.toLowerCase().includes(term) || game.category.toLowerCase().includes(term))
  );
  grid.innerHTML = visible.map(game => `
    <article class="game-card">
      <div class="game-art ${game.art}"><span>${game.icon}</span></div>
      <div class="game-info"><h3>${game.title}</h3><div class="game-meta"><span>${game.category}</span><span class="game-tag">${game.label}</span></div></div>
    </article>`
  ).join("");
  empty.hidden = visible.length !== 0;
}

document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach(item => item.classList.toggle("selected", item === button));
    renderGames();
  });
});
search.addEventListener("input", renderGames);
const dialog = document.querySelector("#accountDialog");
["loginButton","signupButton","bannerSignup"].forEach(id => document.getElementById(id).addEventListener("click", () => dialog.showModal()));
["closeDialog","dialogOk"].forEach(id => document.getElementById(id).addEventListener("click", () => dialog.close()));
document.querySelector("#mobileMenu").addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const shown = nav.style.display === "flex";
  nav.style.display = shown ? "none" : "flex";
  nav.style.position = shown ? "" : "absolute";
  nav.style.top = shown ? "" : "68px";
  nav.style.left = shown ? "" : "0";
  nav.style.right = shown ? "" : "0";
  nav.style.padding = shown ? "" : "20px";
  nav.style.background = shown ? "" : "#111827";
  nav.style.flexDirection = "column";
  nav.style.zIndex = "10";
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderGames();
