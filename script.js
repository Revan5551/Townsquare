(() => {
  const restricted = document.getElementById("restricted-screen");
  const message = document.getElementById("restricted-copy");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("site-search");
  const accountModal = document.getElementById("account-modal");

  function deny(request) {
    const cleanRequest = (request || "").trim();
    message.textContent = cleanRequest
      ? `The search for “${cleanRequest}” is outside the material you were permitted to access.`
      : "This request does not appear to be related to the material you were permitted to access.";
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

  function openAccountModal() {
    accountModal.hidden = false;
    document.getElementById("modal-confirm").focus();
  }
  function closeAccountModal() {
    accountModal.hidden = true;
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

  // Reply branches stay closed until the explicit replies control is opened.
  document.querySelectorAll("[data-toggle-replies]").forEach(button => {
    button.addEventListener("click", () => {
      const list = button.nextElementSibling;
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      list.hidden = isOpen;
      const count = button.dataset.replyCount || (button.textContent.includes("1 reply") ? "1" : "2");
      button.textContent = isOpen ? `View ${count} ${count === "1" ? "reply" : "replies"}` : "Hide replies";
    });
  });

  document.querySelectorAll(".reply-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const composer = button.closest(".comment-main").querySelector(":scope > .reply-composer");
      if (!composer) return;
      const opening = composer.hidden;
      composer.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      if (opening) composer.querySelector("textarea").focus();
    });
  });

  document.querySelectorAll(".reply-composer").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = form.querySelector("textarea").value.trim();
      if (!text) {
        form.querySelector("textarea").focus();
        return;
      }
      openAccountModal();
    });
  });

  document.getElementById("modal-close").addEventListener("click", closeAccountModal);
  document.getElementById("modal-confirm").addEventListener("click", closeAccountModal);
  accountModal.addEventListener("click", event => {
    if (event.target === accountModal) closeAccountModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !accountModal.hidden) closeAccountModal();
  });

  document.querySelectorAll('[data-gate="more"]').forEach(button => {
    button.addEventListener("click", () => deny("Additional post options"));
  });
})();
