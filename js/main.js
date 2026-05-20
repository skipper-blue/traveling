const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

window.addEventListener("load", () => {
  $(".site-loader")?.classList.add("hide");
});

document.addEventListener("DOMContentLoaded", () => {
  const nav = $(".navbar");
  const hamburger = $(".hamburger");
  const links = $(".nav-links");

  const setNav = () => nav?.classList.toggle("scrolled", window.scrollY > 20);
  setNav();
  window.addEventListener("scroll", setNav);

  hamburger?.addEventListener("click", () => links?.classList.toggle("open"));
  $$(".nav-links a").forEach((link) =>
    link.addEventListener("click", () => links?.classList.remove("open")),
  );

  const page = location.pathname.split("/").pop() || "index.html";
  $$(`.nav-links a[href="${page}"], .side-nav a[href="${page}"]`).forEach((a) =>
    a.classList.add("active"),
  );

  $$(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 70));
    const run = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString();
        return;
      }
      counter.textContent = current.toLocaleString();
      requestAnimationFrame(run);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(counter);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.15 },
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  const track = $(".testimonial-track");
  const dots = $$(".dot");
  let slide = 0;
  const showSlide = (index) => {
    if (!track) return;
    slide = index % dots.length;
    track.style.transform = `translateX(-${slide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === slide));
  };
  dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
  if (dots.length)
    setInterval(() => showSlide((slide + 1) % dots.length), 5200);

  $$(".accordion-button").forEach((button) => {
    button.addEventListener("click", () =>
      button.closest(".accordion-item")?.classList.toggle("open"),
    );
  });

  $$(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.tab;
      $$(".tab-btn").forEach((btn) =>
        btn.classList.toggle("active", btn === button),
      );
      $$(".tab-panel").forEach((panel) =>
        panel.classList.toggle("active", panel.id === target),
      );
    });
  });

  $$(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.previousElementSibling;
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      button.textContent = input.type === "password" ? "Show" : "Hide";
    });
  });

  $$(".file-preview-input").forEach((input) => {
    input.addEventListener("change", () => {
      const preview = input.parentElement?.querySelector(".upload-preview");
      if (preview)
        preview.textContent = input.files[0]?.name || "No file selected";
      toast(input.files[0] ? "File attached for review." : "File removed.");
    });
  });

  $$(".validated-form").forEach((form) => {
    const progress = $(
      ".progress span",
      form.closest(".form-shell") || document,
    );
    const fields = $$("input, select, textarea", form);
    const updateProgress = () => {
      if (!progress) return;
      const filled = fields.filter((field) =>
        field.type === "file" ? field.files.length : field.value.trim(),
      ).length;
      progress.style.width = `${Math.max(15, Math.round((filled / fields.length) * 100))}%`;
    };
    fields.forEach((field) => field.addEventListener("input", updateProgress));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      fields.forEach((field) => {
        const ok =
          !field.required ||
          (field.type === "file" ? field.files.length : field.value.trim());
        field.style.borderColor = ok ? "" : "#d63d3d";
        valid = valid && ok;
      });
      if (!valid) return toast("Please complete the highlighted fields.");
      $(".modal-backdrop")?.classList.add("show");
      toast("Submitted successfully. Our team will contact you shortly.");
      form.reset();
      updateProgress();
    });
    updateProgress();
  });

  $$(".modal-close").forEach((button) =>
    button.addEventListener("click", () =>
      $(".modal-backdrop")?.classList.remove("show"),
    ),
  );
  $$(".pay-button").forEach((button) => {
    button.addEventListener("click", () => {
      $(".modal-backdrop")?.classList.add("show");
      toast("Payment confirmation generated.");
    });
  });
  $(".modal-backdrop")?.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal-backdrop"))
      event.target.classList.remove("show");
  });

  $$(".newsletter").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("You are subscribed to KINTAMANI updates.");
      form.reset();
    });
  });

  $$(".search-filter").forEach((input) => {
    input.addEventListener("input", () => {
      const q = input.value.toLowerCase();
      $$(".filter-card").forEach((card) => {
        card.style.display = card.textContent.toLowerCase().includes(q)
          ? ""
          : "none";
      });
    });
  });
});

function toast(message) {
  let node = $(".toast");
  if (!node) {
    node = document.createElement("div");
    node.className = "toast";
    document.body.appendChild(node);
  }
  node.textContent = message;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), 3200);
}
