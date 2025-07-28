document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("#categoryList button");
  const posts = document.querySelectorAll(".blog-post");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      posts.forEach((post) => {
        post.style.display =
          category === "all" || post.dataset.category === category
            ? "block"
            : "none";
      });
    });
  });
});