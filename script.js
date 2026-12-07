(() => {
  const threadCard = document.querySelector(".thread-card");
  const breadcrumbs = document.querySelector(".breadcrumbs");
  const restricted = document.getElementById("restricted-screen");
  const message = document.getElementById("restricted-copy");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("site-search");

  function deny(request) {
    const cleanRequest = (request || "").trim();
    if (cleanRequest) {
      message.textContent = `The search for “${cleanRequest}” is outside the material you were permitted to access.`;
    } else {
      message.textContent = "This request does not appear to be related to the material you were permitted to access.";
    }
    document.body.classList.add("restricted");
    restricted.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.title = "Access restricted — The Town Square";
  }

  function returnHome() {
    document.body.classList.remove("restricted");
    restricted.hidden = true;
    message.textContent = "This request does not appear to be related to the material you were permitted to access.";
    if (searchInput) searchInput.value = "";
    document.title = "Disappearance of Holiday Girl : General Discussion — The Town Square";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("login-button").addEventListener("click", () => deny("Log in"));
  document.getElementById("join-button").addEventListener("click", () => deny("Create an account"));
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    deny(searchInput.value || "Search");
  });
  document.getElementById("return-button").addEventListener("click", returnHome);
  document.getElementById("home-link").addEventListener("click", event => {
    event.preventDefault();
    returnHome();
  });
  document.getElementById("comments-button").addEventListener("click", () => {
    document.querySelector(".comments").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("share-button").addEventListener("click", () => deny("Share this discussion"));
  document.querySelectorAll(".attachment-open").forEach(button => {
    button.addEventListener("click", () => deny("Open attached material"));
  });
  document.querySelectorAll("[data-gate]").forEach(button => {
    button.addEventListener("click", () => deny(button.dataset.gate === "reply" ? "Reply to this discussion" : "Additional post options"));
  });
})();
