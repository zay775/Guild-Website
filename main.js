document.addEventListener("DOMContentLoaded", () => {
  const secretBtn = document.getElementById("secret-btn");
  const sigil = document.querySelector(".sigil");

  function goToGuild() {
    window.location.href = "guild.html";
  }

  if (secretBtn) {
    secretBtn.addEventListener("click", goToGuild);
  }

  if (sigil) {
    sigil.addEventListener("click", goToGuild);
  }
});
