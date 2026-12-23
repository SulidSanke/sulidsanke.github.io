(function () {
  const data = window.PORTFOLIO;
  if (!data) return;

  const $ = (id) => document.getElementById(id);

  document.title = data.name + " — portfolio";
  $("brand-name").textContent = data.name;
  $("hero-name").textContent = data.name;
  $("foot-name").textContent = data.name;
  $("status").textContent = data.status || "";
  $("status").hidden = !data.status;
  $("tagline").textContent = data.tagline || "";

  const about = $("about");
  (data.about || []).forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    about.appendChild(p);
  });

  fillLinks($("hero-links"), data.links);
  fillLinks($("contact-links"), data.links);

  renderProjects($("software-list"), data.software || []);
  renderProjects($("hardware-list"), data.hardware || []);

  const extras = data.extras || [];
  if (extras.length) {
    $("drobne").hidden = false;
    $("nav-extras").hidden = false;
    renderProjects($("extras-list"), extras);
  }

  setupLightbox();

  function fillLinks(container, links) {
    const items = [];
    if (links.itch) items.push({ label: "itch.io", href: links.itch });
    if (links.github) items.push({ label: "GitHub", href: links.github });
    if (links.email) items.push({ label: links.email, href: "mailto:" + links.email });
    items.forEach((item) => container.appendChild(linkButton(item)));
  }

  function linkButton(item) {
    const a = document.createElement("a");
    a.className = "btn";
    a.href = item.href;
    a.textContent = item.label;
    if (!item.href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function renderProjects(container, projects) {
    projects.forEach((project, index) => {
      container.appendChild(projectCard(project, index));
    });
  }

  function projectCard(project, index) {
    const article = document.createElement("article");
    article.className = "project" + (index % 2 ? " reverse" : "");

    const media = document.createElement("div");
    media.className = "project-media";

    const youtubeId = youtubeIdFrom(project.youtube);
    if (youtubeId) {
      media.appendChild(youtubeEmbed(youtubeId, project.title));
    } else if (project.cover) {
      media.appendChild(photoButton(project.cover, project.title));
    } else {
      media.appendChild(emptyMedia(project));
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = [project.kind, project.year].filter(Boolean).join(" · ");
    body.appendChild(meta);

    const title = document.createElement("h3");
    title.textContent = project.title;
    body.appendChild(title);

    if (project.summary) {
      const summary = document.createElement("p");
      summary.className = "summary";
      summary.textContent = project.summary;
      body.appendChild(summary);
    }

    if (project.details && project.details.length) {
      const list = document.createElement("ul");
      project.details.forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        list.appendChild(li);
      });
      body.appendChild(list);
    }

    if (project.links && project.links.length) {
      const row = document.createElement("div");
      row.className = "hero-links";
      project.links.forEach((item) => row.appendChild(linkButton(item)));
      body.appendChild(row);
    }

    const photos = (project.photos || []).filter((photo) => photo && photo.src);
    if (photos.length) {
      const gallery = document.createElement("div");
      gallery.className = "gallery";
      photos.forEach((photo) => {
        gallery.appendChild(photoButton(photo.src, photo.alt || project.title, true));
      });
      body.appendChild(gallery);
    }

    if (!youtubeId && project.youtube === "") {
      const hint = document.createElement("p");
      hint.className = "hint";
      hint.textContent = "Nagranie z prezentacji pojawi się tutaj.";
      if (!project.cover && !(project.photos || []).length) body.appendChild(hint);
    }

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function emptyMedia(project) {
    const box = document.createElement("div");
    box.className = "media-empty";
    const strong = document.createElement("strong");
    strong.textContent = project.title;
    const span = document.createElement("span");
    span.textContent = "Zdjęcia i film pojawią się tutaj.";
    box.appendChild(strong);
    box.appendChild(span);
    return box;
  }

  function photoButton(src, alt, thumb) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = thumb ? "thumb" : "cover";
    button.setAttribute("data-full", src);
    button.setAttribute("data-alt", alt || "");
    button.setAttribute("aria-label", "Powiększ: " + (alt || "zdjęcie"));
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    button.appendChild(img);
    return button;
  }

  function youtubeEmbed(id, title) {
    const wrap = document.createElement("div");
    wrap.className = "video";
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id;
    iframe.title = title + " — YouTube";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    wrap.appendChild(iframe);
    return wrap;
  }

  function youtubeIdFrom(value) {
    if (!value) return "";
    const text = String(value).trim();
    if (/^[\w-]{11}$/.test(text)) return text;
    try {
      const url = new URL(text);
      if (url.hostname.includes("youtu.be")) return url.pathname.slice(1, 12);
      if (url.searchParams.get("v")) return url.searchParams.get("v").slice(0, 11);
      const parts = url.pathname.split("/").filter(Boolean);
      const marker = parts.findIndex((part) => part === "embed" || part === "shorts");
      if (marker >= 0 && parts[marker + 1]) return parts[marker + 1].slice(0, 11);
    } catch (err) {
      return "";
    }
    return "";
  }

  function setupLightbox() {
    const lightbox = $("lightbox");
    const image = $("lightbox-image");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-full]");
      if (!trigger) return;
      image.src = trigger.getAttribute("data-full");
      image.alt = trigger.getAttribute("data-alt") || "";
      lightbox.hidden = false;
      document.body.classList.add("locked");
    });

    function close() {
      lightbox.hidden = true;
      image.removeAttribute("src");
      document.body.classList.remove("locked");
    }

    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) close();
    });
  }
})();
