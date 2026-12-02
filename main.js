(function () {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const moreDropdown = document.getElementById("moreDropdown");
  const moreToggle = document.getElementById("moreToggle");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a.nav-link, a.dropdown-item").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (moreDropdown && moreToggle) {
    moreToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = moreDropdown.classList.toggle("open");
      moreToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (e) {
      if (!moreDropdown.contains(e.target)) {
        moreDropdown.classList.remove("open");
        moreToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (navLinks && menuBtn) {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
      if (moreDropdown && moreToggle) {
        moreDropdown.classList.remove("open");
        moreToggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Crisp inline SVG tech icons
  const TECH_ICONS = {
    html: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" fill="#E34F26"/><path d="M12 4.5v15l5.1-1.4L18.4 4.5H12z" fill="#EF652A"/><path d="M8 8h8l-.3 2.5H10.5l.2 2h4.8l-.5 4.2-3 .9-3-.9-.2-2h2.1l.1.9 1 .3 1-.3.2-1.8H8.3L8 8z" fill="#fff"/></svg>',
    css: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" fill="#1572B6"/><path d="M12 4.5v15l5.1-1.4L18.4 4.5H12z" fill="#33A9DC"/><path d="M8 8h8l-.2 2.2H10.6l.2 1.8h4.8l-.5 4.4-3.1.9-3.1-.9-.2-2h2.1l.1.9 1.1.3 1.1-.3.2-1.7H8.4L8 8z" fill="#fff"/></svg>',
    js: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E"/><path d="M11 16.2c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.9-1l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.8V11H11v5.2zm2.2.7l1.2-.7c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 1 0 1.7.3 2.1 1.2l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.6 2 1.1 2 2.3 0 1.3-1 2.1-2.4 2.1-1.3 0-2.2-.6-2.8-1.5z" fill="#0F172A"/></svg>',
    ts: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6"/><path d="M6.5 11.5h5v1.4H9.8V18H8.2v-5.1H6.5v-1.4zm6.1 4.9l1-.7c.3.5.7.9 1.4.9.5 0 .9-.2.9-.6 0-.4-.3-.6-1-.9l-.4-.2c-1-.4-1.7-.9-1.7-2s.8-1.9 2-1.9c.9 0 1.5.3 1.9 1l-1 .6c-.2-.4-.5-.5-.9-.5s-.7.2-.7.5c0 .4.3.5.9.8l.4.2c1.1.5 1.8 1 1.8 2.1 0 1.2-.9 1.9-2.2 1.9-1.2 0-2-.5-2.4-1.2z" fill="#fff"/></svg>',
    react: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.1" fill="#06B6D4"/><ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#06B6D4" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#06B6D4" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#06B6D4" stroke-width="1.5"/></svg>',
    nextjs: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#0F172A"/><path d="M8.5 16V8h1.4l5.8 7.8V8H17v8h-1.3L9.9 8.4V16H8.5z" fill="#fff"/></svg>',
    tailwind: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" fill="#06B6D4"/></svg>',
    bootstrap: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="3" width="19" height="18" rx="4" fill="#7952B3"/><path d="M9 7.5h3.5c1.5 0 2.5.8 2.5 2 0 .9-.5 1.6-1.3 1.9v.1c1 .2 1.7 1 1.7 2.1 0 1.4-1.1 2.4-2.8 2.4H9V7.5zm1.8 3.5h1.5c.8 0 1.2-.4 1.2-1s-.4-.9-1.2-.9h-1.5V11zm0 3.6h1.7c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-1.7v2.2z" fill="#fff"/></svg>',
    nodejs: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#339933"/><path d="M12 7.2l4.2 2.4v4.8L12 16.8l-4.2-2.4V9.6L12 7.2z" fill="#fff" opacity="0.22"/><text x="12" y="14.5" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="sans-serif">JS</text></svg>',
    express: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#1E293B"/><text x="12" y="14.8" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="sans-serif">ex</text></svg>',
    mongodb: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5s5 4.9 5 10.1c0 3.7-2.2 6.6-5 8.4-2.8-1.8-5-4.7-5-8.4C7 7.4 12 2.5 12 2.5z" fill="#47A248"/><path d="M12 2.5v18.5c2.8-1.8 5-4.7 5-8.4C17 7.4 12 2.5 12 2.5z" fill="#3F8E40"/><rect x="11.4" y="18.5" width="1.2" height="3.2" fill="#94A3B8"/></svg>',
    mongoose: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#880000"/><text x="12" y="14.5" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="sans-serif">M</text></svg>',
    python: '<svg viewBox="0 0 24 24" fill="none"><path d="M11.9 3c-2.6 0-2.5 1.1-2.5 1.1v1.2h2.6v.4H7.4S5 5.4 5 8.8s2.1 3.3 2.1 3.3h1.3v-1.6s-.1-2.1 2.1-2.1h3.6s2 .1 2-1.9V4.8S16.4 3 11.9 3zm-1.4 1.1a.6.6 0 110 1.2.6.6 0 010-1.2z" fill="#3776AB"/><path d="M12.1 21c2.6 0 2.5-1.1 2.5-1.1v-1.2H12v-.4h4.6s2.4.3 2.4-3.1-2.1-3.3-2.1-3.3h-1.3v1.6s.1 2.1-2.1 2.1H9.9s-2-.1-2 1.9v1.7S7.6 21 12.1 21zm1.4-1.1a.6.6 0 110-1.2.6.6 0 010 1.2z" fill="#FFD43B"/></svg>',
    php: '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4"/><text x="12" y="14.3" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="sans-serif">php</text></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="1.8"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#EFF6FF"/><path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13"/><path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"/></svg>',
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="7" height="6" rx="1.5" fill="#E0F2FE"/><rect x="15" y="3" width="7" height="6" rx="1.5" fill="#E0F2FE"/><rect x="8.5" y="15" width="7" height="6" rx="1.5" fill="#E0F2FE"/><path d="M5.5 9v3h13V9M12 12v3"/></svg>',
    b2b: '<svg viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" fill="#ECFDF5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none"><path d="M21.4 11.2l-8.6-8.6a1.1 1.1 0 0 0-1.6 0L9.4 4.4l2.2 2.2a1.3 1.3 0 0 1 1.6 1.6l2.1 2.1a1.3 1.3 0 1 1-.8.8l-2-2v5.2a1.3 1.3 0 1 1-1.1 0V9a1.3 1.3 0 0 1-.7-1.7L8.5 5.1 2.6 11a1.1 1.1 0 0 0 0 1.6l8.6 8.6a1.1 1.1 0 0 0 1.6 0l8.6-8.6a1.1 1.1 0 0 0 0-1.4z" fill="#F05032"/></svg>',
    postgresql: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="3" width="19" height="18" rx="4" fill="#336791"/><ellipse cx="12" cy="8" rx="5.2" ry="2.1" fill="#fff" opacity="0.92"/><path d="M6.8 8v6.2c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1V8" stroke="#fff" stroke-width="1.5" opacity="0.92"/><path d="M6.8 11.2c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1" stroke="#fff" stroke-width="1.4" opacity="0.85"/></svg>',
    sql: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#4F46E5"/><text x="12" y="14.6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="sans-serif">SQL</text></svg>',
    mysql: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#00758F"/><text x="12" y="14.3" text-anchor="middle" font-size="6.4" font-weight="800" fill="#F29111" font-family="sans-serif">MySQL</text></svg>',
    saas: '<svg viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 19h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 9.6 4 4 0 0 0 6.5 19z" fill="#E0F2FE"/><path d="M9 14l3-2.5L15 14"/></svg>',
    testing: '<svg viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.5-3 8.1-7 9.5-4-1.4-7-5-7-9.5V6l7-3z" fill="#ECFDF5"/><polyline points="9 12.2 11.2 14.4 15.5 9.8"/></svg>',
    aitesting: '<svg viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="4" fill="#F5F3FF"/><path d="M8.5 12.2l1.8 1.8 4-4"/><path d="M17.5 7.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" fill="#7C3AED" stroke="none"/></svg>',
    electron: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#1B2230"/><circle cx="12" cy="12" r="1.7" fill="#9FEAF9"/><ellipse cx="12" cy="12" rx="7.2" ry="2.8" stroke="#9FEAF9" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="7.2" ry="2.8" transform="rotate(60 12 12)" stroke="#9FEAF9" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="7.2" ry="2.8" transform="rotate(120 12 12)" stroke="#9FEAF9" stroke-width="1.2"/></svg>',
    tanstack: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#0F172A"/><path d="M5.5 8.5h13M5.5 12h13M5.5 15.5h13M10 8.5v7M15 8.5v7" stroke="#38BDF8" stroke-width="1.4" stroke-linecap="round"/></svg>',
    zod: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#1E3A8A"/><path d="M7.5 8.5h9l-9 7h9" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    windows: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 5.4l8-1.1v7.2H3V5.4zm9-1.2l9-1.3v8.6h-9V4.2zM3 12.5h8v7.2l-8-1.1v-6.1zm9 0h9v8.6l-9-1.3v-7.3z" fill="#0078D4"/></svg>'
  };

  document.querySelectorAll(".tech-chip[data-icon]").forEach(function (chip) {
    const key = chip.getAttribute("data-icon");
    if (TECH_ICONS[key]) {
      chip.insertAdjacentHTML("afterbegin", TECH_ICONS[key]);
    }
  });

  // Scroll & initial load reveal animations (left / right / bottom)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Contact form handler -> sends via FormSubmit to kazirafibd@gmail.com (with mailto fallback when opened via file://)
  document.querySelectorAll(".js-contact-form").forEach(function (form) {
    const statusBox = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultBtnText = submitBtn ? submitBtn.textContent : "Send Message";

    function showStatus(type, msg) {
      if (!statusBox) return;
      statusBox.className = "form-status " + type;
      statusBox.textContent = msg;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = (form.querySelector('[name="name"]') || {}).value || "";
      const email = (form.querySelector('[name="email"]') || {}).value || "";
      const phone = (form.querySelector('[name="phone"]') || {}).value || "";
      const subject = (form.querySelector('[name="subject"]') || {}).value || "Portfolio Inquiry";
      const message = (form.querySelector('[name="message"]') || {}).value || "";

      const mailBody =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        (phone ? "Phone: " + phone + "\n" : "") +
        "\nMessage:\n" + message;

      const mailtoUrl =
        "mailto:kazirafibd@gmail.com?subject=" +
        encodeURIComponent("[Portfolio] " + subject) +
        "&body=" +
        encodeURIComponent(mailBody);

      // Local file:// previews cannot receive AJAX CORS responses from FormSubmit
      if (window.location.protocol === "file:") {
        showStatus(
          "info",
          "Opening your email app to send directly to kazirafibd@gmail.com (for automatic background delivery, deploy on GitHub Pages, Netlify, or Vercel)."
        );
        window.location.href = mailtoUrl;
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      fetch("https://formsubmit.co/ajax/kazirafibd@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone || "Not provided",
          _subject: "[Portfolio] " + subject,
          message: message,
          _template: "table"
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          return res.json();
        })
        .then(function () {
          showStatus(
            "success",
            "Thank you! Your message has been sent to kazirafibd@gmail.com."
          );
          form.reset();
        })
        .catch(function () {
          showStatus(
            "info",
            "Could not send automatically right now—opening your email app to send directly to kazirafibd@gmail.com."
          );
          window.location.href = mailtoUrl;
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnText;
          }
        });
    });
  });

  // Typing animation for home hero heading ("Hi, I'm Fahim Rafi" only)
  const typingEl = document.getElementById("heroTyping");
  if (typingEl) {
    const fullText = typingEl.getAttribute("data-text") || typingEl.textContent || "";
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced && fullText) {
      let charIndex = 0;
      let isDeleting = false;
      typingEl.textContent = "";

      function stepTyping() {
        if (!isDeleting) {
          charIndex += 1;
          typingEl.textContent = fullText.slice(0, charIndex);
          if (charIndex >= fullText.length) {
            isDeleting = true;
            setTimeout(stepTyping, 2200);
            return;
          }
          setTimeout(stepTyping, 85);
        } else {
          charIndex -= 1;
          typingEl.textContent = fullText.slice(0, charIndex);
          if (charIndex <= 0) {
            isDeleting = false;
            setTimeout(stepTyping, 420);
            return;
          }
          setTimeout(stepTyping, 45);
        }
      }

      setTimeout(stepTyping, 250);
    }
  }

  // IP-based visitor location zone map (no browser geolocation permission prompt)
  const mapEl = document.getElementById("visitorMap");
  if (mapEl) {
    const locationTextEl = document.getElementById("mapLocationText");
    const ipTextEl = document.getElementById("mapIpText");
    const coordsTextEl = document.getElementById("mapCoordsText");
    const ispTextEl = document.getElementById("mapIspText");
    const noteTextEl = document.getElementById("mapNoteText");

    function renderZoneMap(info) {
      const lat = Number(info.lat);
      const lon = Number(info.lon);
      const label = [info.city, info.region, info.country].filter(Boolean).join(", ") || "Approximate Zone";

      if (locationTextEl) locationTextEl.textContent = label;
      if (ipTextEl) ipTextEl.textContent = info.ip || "Unavailable";
      if (coordsTextEl) coordsTextEl.textContent = lat.toFixed(4) + ", " + lon.toFixed(4);
      if (ispTextEl) ispTextEl.textContent = info.isp || "Public ISP";
      if (noteTextEl && info.isFallback) {
        noteTextEl.textContent =
          "Could not reach public IP lookup from this environment—showing default zone (Dhaka, Bangladesh).";
      }

      if (typeof L !== "undefined") {
        const map = L.map(mapEl, {
          scrollWheelZoom: false
        }).setView([lat, lon], 11);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        // Shaded zone circle around the approximate IP point
        L.circle([lat, lon], {
          color: "#2563eb",
          weight: 2,
          fillColor: "#3b82f6",
          fillOpacity: 0.16,
          radius: 7500
        }).addTo(map);

        const marker = L.circleMarker([lat, lon], {
          radius: 8,
          color: "#ffffff",
          weight: 2.5,
          fillColor: "#2563eb",
          fillOpacity: 1
        }).addTo(map);

        const popupEl = document.createElement("div");
        const titleEl = document.createElement("strong");
        titleEl.textContent = label;
        popupEl.appendChild(titleEl);
        popupEl.appendChild(document.createElement("br"));
        popupEl.appendChild(document.createTextNode("Approximate IP location zone"));

        marker.bindPopup(popupEl).openPopup();
      } else {
        const delta = 0.08;
        const bbox =
          (lon - delta).toFixed(4) +
          "," +
          (lat - delta).toFixed(4) +
          "," +
          (lon + delta).toFixed(4) +
          "," +
          (lat + delta).toFixed(4);
        mapEl.innerHTML =
          '<iframe title="Approximate Visitor Location Map" width="100%" height="100%" style="border:0;display:block;" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' +
          encodeURIComponent(bbox) +
          "&layer=mapnik&marker=" +
          encodeURIComponent(lat + "," + lon) +
          '"></iframe>';
      }
    }

    async function fetchIpLocation() {
      const providers = [
        async function () {
          const r = await fetch("https://ipwho.is/");
          if (!r.ok) throw new Error("ipwho failed");
          const d = await r.json();
          if (!d || d.success === false || typeof d.latitude !== "number") {
            throw new Error("ipwho invalid");
          }
          return {
            lat: d.latitude,
            lon: d.longitude,
            city: d.city,
            region: d.region,
            country: d.country,
            ip: d.ip,
            isp: d.connection && d.connection.isp
          };
        },
        async function () {
          const r = await fetch("https://ipapi.co/json/");
          if (!r.ok) throw new Error("ipapi failed");
          const d = await r.json();
          if (!d || typeof d.latitude !== "number") throw new Error("ipapi invalid");
          return {
            lat: d.latitude,
            lon: d.longitude,
            city: d.city,
            region: d.region,
            country: d.country_name,
            ip: d.ip,
            isp: d.org
          };
        },
        async function () {
          const r = await fetch("https://get.geojs.io/v1/ip/geo.json");
          if (!r.ok) throw new Error("geojs failed");
          const d = await r.json();
          const lat = parseFloat(d.latitude);
          const lon = parseFloat(d.longitude);
          if (Number.isNaN(lat) || Number.isNaN(lon)) throw new Error("geojs invalid");
          return {
            lat: lat,
            lon: lon,
            city: d.city,
            region: d.region,
            country: d.country,
            ip: d.ip,
            isp: d.organization_name
          };
        }
      ];

      for (let i = 0; i < providers.length; i += 1) {
        try {
          const result = await providers[i]();
          renderZoneMap(result);
          return;
        } catch (err) {
          // Try next IP geolocation provider
        }
      }

      renderZoneMap({
        lat: 23.8103,
        lon: 90.4125,
        city: "Dhaka",
        region: "Dhaka Division",
        country: "Bangladesh",
        ip: "Protected / Offline",
        isp: "Default Zone",
        isFallback: true
      });
    }

    fetchIpLocation();
  }

  // Screenshot gallery lightbox
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg) {
    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-lightbox-src]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        lightboxImg.src = trigger.getAttribute("data-lightbox-src") || "";
        lightboxImg.alt = trigger.getAttribute("data-lightbox-title") || "Screenshot preview";
        if (lightboxTitle) {
          lightboxTitle.textContent = trigger.getAttribute("data-lightbox-title") || "";
        }
        if (lightboxDesc) {
          lightboxDesc.textContent = trigger.getAttribute("data-lightbox-desc") || "";
        }
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
})();
