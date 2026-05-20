document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".admin-search").forEach((input) => {
    input.addEventListener("input", () => {
      const q = input.value.toLowerCase();
      document.querySelectorAll("tbody tr").forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(q)
          ? ""
          : "none";
      });
    });
  });

  document.querySelectorAll("[data-admin-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.adminAction;
      toast(`Application ${action}. Notification sent to client.`);
    });
  });
});
