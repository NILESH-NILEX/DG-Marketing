const planSelect = document.getElementById("consult-plan");

if (planSelect) {
  document.querySelectorAll(".pricing-button[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      planSelect.value = button.dataset.plan;
    });
  });
}
