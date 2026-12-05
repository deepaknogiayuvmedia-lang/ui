const siteAssets = "https://xtremedesign.in/data1";

const featuredProjects = [
  ["NewBnnr_3.jpg", "Jack N Jill", "Effective design for a ", "competitive scenario", "Jack N Jill Brand Packaging"],
  ["Bannr_4-copy.jpg", "R & S", "Key strategies", "to hit with the right design", "Dennis Special Packaging"],
  ["client.jpg", "Clients", "Team of innovators ", "for a impactful communication", "Clients"],
  ["lifelong.jpg", "Lifelong", "Each design", "is detailed masterly", "Home Appliance Packaging"],
  ["noodle_1.jpg", "Bharat Group", "Competitive designs for", "this challenging world", "Happie Noodles Packaging"],
  ["BMONKEY AWD 2.jpg", "Bad Monkey ", "Packaging to tower above", "the competition", "Beer Packaging"],
  ["barents 2.jpg", "Barents", "The right packaging", "makes all the difference", "Whisky Packaging"],
  ["white-blue2.jpg", "Alcobrew", "Luxurious packaging", "for a valuable product", "White & Blue Packaging"],
  ["blue-eys.jpg", "R & S", "Designs to contribute", "with the right essence", "Blue Eyes Packaging"],
  ["white hills.jpg", "Alcobrew", "Simple elements to make", "more powerful impact", "White Hills Packaging"]
];

const projects = [
  ["PACKAGING", "BAD MONKEY BEER", "SINQ BEVERAGES", "Monky1.jpg", "Monky-big.jpg"],
  ["PACKAGING", "JACK N JILL WHISKY", "MAA SHEETLA UDYOG", "JnJBlk_1.jpg", "JnJblk_2.jpg"],
  ["PACKAGING", "BREW MONKEY BEER", "AMARA BREWERIES", "BrewMnky1.jpg", "BrewMnky2.jpg"],
  ["PACKAGING", "GINSBERG BEER", "AMARA BREWERIES", "Gins_1.jpg", "Gins_2.jpg"],
  ["PACKAGING", "GARRISON WHISKY", "ROCK & STORM", "Garrison_1.jpg", "Garrison_2.jpg"],
  ["PACKAGING", "WHITE & BLUE WHISKY", "ALCOBREW", "Wblue-1.jpg", "Wblue.jpg"],
  ["PACKAGING", "DENNIS WHISKY", "ROCK & STORM", "dennis_1.jpg", "dennis_2.jpg"],
  ["PACKAGING", "HILTON CLUB WHISKY", "SINGLA GROUP", "hiltnClub_1.jpg", "hiltnClub_2.jpg"],
  ["PACKAGING", "PURE GRAIN VODKA", "ROCK AND STORM", "brand09.png", "brand09.png"],
  ["PACKAGING", "ROYAL CASINO WHISKY", "ROCK & STORM", "roaylcasino_1.jpg", "roaylcasino_2.jpg"],
  ["PACKAGING", "BARENTS WHISKY", "ROCK & STORM", "Brents_1.jpg", "Brents_2.jpg"],
  ["PACKAGING", "WHITE HILLS WHISKY", "ALCOBREW", "WhiteHills_1.jpg", "WhiteHills_2.jpg"],
  ["POINT OF PURCHASE", "STAX CHIPS", "PEPSICO", "brand18.png", "brand18.png"],
  ["PACKAGING", "MARUTI GENIUNE PARTS", "MARUTI", "brand20.png", "maruti1.jpg"],
  ["PACKAGING", "AUBERGE GREEN APPLE PREMIUM VODKA", "ALCOBREW", "brand21.png", "auberge apple.jpg"],
  ["PACKAGING", "RED & WHITE LIMITED EDITION PACK", "GPI", "brand26.png", "brand26.png"],
  ["PACKAGING", "STERILE HYPODERMIC SYRINGES", "LIFELONG", "lifelong thu.jpg", "lifelong.jpg"],
  ["PACKAGING", "HAIR SHAMPOO", "JOVEES", "jov-hairthumb.jpg", "jov-hair jpg.jpg"],
  ["PACKAGING", "SPICES", "BHARAT GROUP", "masalaJPG.jpg", "masala-jpg.jpg"],
  ["PACKAGING", "NOODLES", "BHARAT GROUP", "Noodle1-JPG.jpg", "Noodle_1-Jpg.jpg"],
  ["PACKAGING", "COCKTAIL MIX", "TWYST", "twyst_thumb_jpg.jpg", "twyst_JPG.jpg"]
];

const clients = [
  "tea-city.png", "singla2.png", "rockandstorm.png", "ranaspirits.png", "old smugler.png",
  "maa sheetla 2.png", "lifelong.png", "kellogs.png", "jovees.png", "alcobres.png",
  "8 nestle.png", "7 lays.png", "5 samsun.png", "3 dabr.png", "2 cadbry.png",
  "2 bingo.png", "1honda.png", "1 cocacola.png", "1 bacardi.png"
];

const heroImage = document.querySelector(".hero-image");
const heroWorkname = document.querySelector(".hero-workname");
const heroTitle = document.querySelector(".hero-title");
const heroSubtitle = document.querySelector(".hero-subtitle");
const heroProject = document.querySelector(".hero-project");
const heroCurrent = document.querySelector(".hero-current");
if (heroImage) {
  const heroHeading = heroTitle.closest("h1");
  let activeSlide = 0;
  let displayedSlide = 0;
  let slideRequest = 0;
  let slideTimer;
  const heroImageWrap = heroImage.parentElement;
  const heroShade = heroImageWrap.querySelector(".hero-shade");
  const heroContent = heroTitle.closest(".hero-content");

  function updateSlideContent(index) {
    const [, workname, title, subtitle, project] = featuredProjects[index];
    heroWorkname.textContent = workname;
    heroTitle.textContent = title;
    heroSubtitle.textContent = subtitle;
    heroProject.textContent = project;
    heroCurrent.textContent = String(index + 1).padStart(2, "0");
    heroContent.classList.remove("slide-text");
    heroHeading.classList.remove("slide-text");
    requestAnimationFrame(() => {
      heroContent.classList.add("slide-text");
      heroHeading.classList.add("slide-text");
    });
  }

  function showSlide(index, direction = "next") {
    const requestId = ++slideRequest;
    const previousTransition = heroImageWrap.querySelector(".hero-image-transition");
    if (previousTransition) {
      heroImage.src = previousTransition.src;
      heroImage.alt = previousTransition.dataset.alt;
      displayedSlide = Number(previousTransition.dataset.slideIndex);
      previousTransition.remove();
    }

    activeSlide = (index + featuredProjects.length) % featuredProjects.length;
    const [image, workname, , , project] = featuredProjects[activeSlide];
    const imageUrl = `${siteAssets}/images/${encodeURIComponent(image)}`;
    const imageAlt = `${workname.trim()} — ${project}`;
    const incomingImage = new Image();
    incomingImage.decoding = "async";
    incomingImage.onload = () => {
      if (requestId !== slideRequest) return;

      updateSlideContent(activeSlide);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroImage.src = imageUrl;
        heroImage.alt = imageAlt;
        displayedSlide = activeSlide;
        return;
      }

      incomingImage.className = `hero-image hero-image-transition hero-image-transition-${direction}`;
      incomingImage.alt = "";
      incomingImage.setAttribute("aria-hidden", "true");
      incomingImage.dataset.alt = imageAlt;
      incomingImage.dataset.slideIndex = String(activeSlide);
      incomingImage.addEventListener("animationend", () => {
        if (requestId !== slideRequest) return;
        heroImage.src = imageUrl;
        heroImage.alt = imageAlt;
        displayedSlide = activeSlide;
        incomingImage.remove();
      }, { once: true });
      heroImageWrap.insertBefore(incomingImage, heroShade);
    };
    incomingImage.onerror = () => {
      if (requestId !== slideRequest) return;
      activeSlide = displayedSlide;
      console.error(`Unable to load featured project image: ${imageUrl}`);
    };
    incomingImage.src = imageUrl;
  }

  function resetSlideTimer() {
    window.clearInterval(slideTimer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 7000);
    }
  }

  document.querySelector(".hero-prev").addEventListener("click", () => {
    showSlide(activeSlide - 1, "previous");
    resetSlideTimer();
  });

  document.querySelector(".hero-next").addEventListener("click", () => {
    showSlide(activeSlide + 1);
    resetSlideTimer();
  });
  resetSlideTimer();
}

const projectGrid = document.querySelector("#project-grid");
if (projectGrid) projects.forEach(([type, title, client, thumbnail, fullImage]) => {
  const card = document.createElement("article");
  card.className = "project-card";

  const button = document.createElement("button");
  button.className = "project-image";
  button.type = "button";
  button.setAttribute("aria-label", `View full-size ${type}: ${title}`);

  const image = document.createElement("img");
  image.src = `${siteAssets}/images/${encodeURIComponent(thumbnail)}`;
  image.alt = `${title} packaging`;
  image.loading = "lazy";
  image.decoding = "async";

  const zoomOverlay = document.createElement("span");
  zoomOverlay.className = "project-zoom-overlay";
  zoomOverlay.setAttribute("aria-hidden", "true");
  const zoomLabel = document.createElement("span");
  zoomLabel.className = "project-zoom-label";
  const zoomIcon = document.createElement("span");
  zoomIcon.className = "project-zoom-icon";
  zoomIcon.textContent = "+";
  zoomOverlay.append(zoomLabel, zoomIcon);
  button.append(image, zoomOverlay);

  let hoverFrame;
  button.addEventListener("pointerenter", (event) => {
    const bounds = button.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const edges = [
      ["left", x],
      ["right", bounds.width - x],
      ["top", y],
      ["bottom", bounds.height - y]
    ];
    const [direction] = edges.reduce((nearest, edge) => edge[1] < nearest[1] ? edge : nearest);

    cancelAnimationFrame(hoverFrame);
    zoomOverlay.style.transition = "none";
    button.dataset.enterDirection = direction;
    button.classList.remove("is-hovering");
    zoomOverlay.getBoundingClientRect();
    zoomOverlay.style.transition = "";
    hoverFrame = requestAnimationFrame(() => button.classList.add("is-hovering"));
  });
  button.addEventListener("pointerleave", () => {
    cancelAnimationFrame(hoverFrame);
    button.classList.remove("is-hovering");
  });

  const meta = document.createElement("div");
  meta.className = "project-meta";
  const projectName = document.createElement("span");
  projectName.textContent = `${type}: ${title}`;
  const projectClient = document.createElement("span");
  projectClient.textContent = `CLIENT: ${client}`;
  meta.append(projectName, projectClient);
  card.append(button, meta);
  projectGrid.append(card);

  button.addEventListener("click", () => openProject(fullImage, `${type}: ${title}`, client));
});

const workShowcase = document.querySelector("#work-showcase");
if (workShowcase) {
  const workSection = document.querySelector("#work");
  const workFeatureImage = workShowcase.querySelector(".work-feature-img");
  const workFeatureOpen = workShowcase.querySelector("#work-feature-open");
  const workFeatureCount = workShowcase.querySelector("#work-feature-count");
  const workFeatureType = workShowcase.querySelector("#work-feature-type");
  const workFeatureTitle = workShowcase.querySelector("#work-feature-title");
  const workFeatureClient = workShowcase.querySelector("#work-feature-client");
  const workSliderTrack = workShowcase.querySelector("#work-slider-track");
  const cloneCount = Math.min(4, projects.length);
  const slideHeight = parseFloat(getComputedStyle(workShowcase).getPropertyValue("--work-slider-item-height"));
  let activeWorkIndex = 0;
  let physicalWorkIndex = cloneCount;
  let workSlideTimer;
  let isWorkScrollActive = false;

  function createWorkSliderItem(project, index, isClone = false) {
    const [type, title, client, thumbnail] = project;
    const button = document.createElement("button");
    button.className = "work-slider-item";
    button.type = "button";
    button.dataset.projectIndex = String(index);
    button.setAttribute("aria-pressed", String(!isClone && index === activeWorkIndex));

    const image = document.createElement("img");
    image.src = `${siteAssets}/images/${encodeURIComponent(thumbnail)}`;
    image.alt = isClone ? "" : `${title} packaging`;
    image.loading = "lazy";
    image.decoding = "async";

    const number = document.createElement("span");
    number.className = "work-slider-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("span");
    copy.className = "work-slider-copy";
    const projectTitle = document.createElement("span");
    projectTitle.className = "work-slider-title";
    projectTitle.textContent = title;
    const projectClient = document.createElement("span");
    projectClient.className = "work-slider-client";
    projectClient.textContent = client;
    copy.append(projectTitle, projectClient);
    button.append(image, number, copy);

    if (isClone) {
      button.classList.add("is-clone");
      button.setAttribute("aria-hidden", "true");
      button.tabIndex = -1;
    } else {
      button.addEventListener("click", () => {
        showWorkSlide(index, "select");
        resetWorkSlideTimer();
      });
    }

    return button;
  }

  const sliderItems = [
    ...projects.slice(-cloneCount).map((project, index) => ({
      project,
      index: projects.length - cloneCount + index,
      isClone: true
    })),
    ...projects.map((project, index) => ({ project, index, isClone: false })),
    ...projects.slice(0, cloneCount).map((project, index) => ({
      project,
      index,
      isClone: true
    }))
  ];
  sliderItems.forEach(({ project, index, isClone }) => {
    workSliderTrack.append(createWorkSliderItem(project, index, isClone));
  });

  function positionWorkSlider(index, animate = true) {
    physicalWorkIndex = index;
    workSliderTrack.style.transition = animate ? "" : "none";
    workSliderTrack.style.transform = `translateY(-${physicalWorkIndex * slideHeight}px)`;
    if (!animate) {
      workSliderTrack.getBoundingClientRect();
      workSliderTrack.style.transition = "";
    }
  }

  function updateWorkFeature(index, animate = true) {
    const [type, title, client, thumbnail] = projects[index];
    workFeatureImage.src = `${siteAssets}/images/${encodeURIComponent(thumbnail)}`;
    workFeatureImage.alt = `${title} packaging`;
    workFeatureOpen.setAttribute("aria-label", `View featured project: ${type}: ${title}`);
    workFeatureCount.textContent = String(index + 1).padStart(2, "0");
    workFeatureType.textContent = type;
    workFeatureTitle.textContent = title;
    workFeatureClient.textContent = `CLIENT: ${client}`;
    workSliderTrack.querySelectorAll(".work-slider-item:not(.is-clone)").forEach((item) => {
      const selected = Number(item.dataset.projectIndex) === index;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    if (animate) {
      workFeatureImage.classList.remove("is-changing");
      requestAnimationFrame(() => workFeatureImage.classList.add("is-changing"));
    }
  }

  function showWorkSlide(index, direction = "select") {
    const previousIndex = activeWorkIndex;
    activeWorkIndex = (index + projects.length) % projects.length;
    if (activeWorkIndex === previousIndex) return;
    let targetPhysicalIndex = cloneCount + activeWorkIndex;

    if (direction === "next" && previousIndex === projects.length - 1 && activeWorkIndex === 0) {
      targetPhysicalIndex = cloneCount + projects.length;
    } else if (direction === "previous" && previousIndex === 0 && activeWorkIndex === projects.length - 1) {
      targetPhysicalIndex = cloneCount - 1;
    } else if (direction === "select") {
      const forwardDistance = (activeWorkIndex - previousIndex + projects.length) % projects.length;
      const backwardDistance = (previousIndex - activeWorkIndex + projects.length) % projects.length;
      if (forwardDistance < backwardDistance && activeWorkIndex < previousIndex) {
        targetPhysicalIndex = cloneCount + projects.length + activeWorkIndex;
      } else if (backwardDistance < forwardDistance && activeWorkIndex > previousIndex) {
        targetPhysicalIndex = cloneCount + activeWorkIndex - projects.length;
      }
    }

    const shouldAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!shouldAnimate) targetPhysicalIndex = cloneCount + activeWorkIndex;
    positionWorkSlider(targetPhysicalIndex, shouldAnimate);
    updateWorkFeature(activeWorkIndex);
  }

  workSliderTrack.addEventListener("transitionend", (event) => {
    if (event.target !== workSliderTrack || event.propertyName !== "transform") return;
    if (physicalWorkIndex >= cloneCount + projects.length) {
      positionWorkSlider(cloneCount, false);
    } else if (physicalWorkIndex < cloneCount) {
      positionWorkSlider(cloneCount + projects.length - 1, false);
    }
  });

  workFeatureOpen.addEventListener("click", () => {
    const [type, title, client, , fullImage] = projects[activeWorkIndex];
    openProject(fullImage, `${type}: ${title}`, client);
  });

  workShowcase.querySelector("#work-slider-prev").addEventListener("click", () => {
    showWorkSlide(activeWorkIndex - 1, "previous");
    resetWorkSlideTimer();
  });
  workShowcase.querySelector("#work-slider-next").addEventListener("click", () => {
    showWorkSlide(activeWorkIndex + 1, "next");
    resetWorkSlideTimer();
  });

  function resetWorkSlideTimer() {
    window.clearInterval(workSlideTimer);
    if (isWorkScrollActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
    if (workShowcase.matches(":hover") || workShowcase.contains(document.activeElement)) return;
    workSlideTimer = window.setInterval(() => showWorkSlide(activeWorkIndex + 1, "next"), 5000);
  }

  workShowcase.addEventListener("mouseenter", () => window.clearInterval(workSlideTimer));
  workShowcase.addEventListener("mouseleave", resetWorkSlideTimer);
  workShowcase.addEventListener("focusin", () => window.clearInterval(workSlideTimer));
  workShowcase.addEventListener("focusout", () => window.setTimeout(resetWorkSlideTimer, 0));
  document.addEventListener("visibilitychange", resetWorkSlideTimer);

  function updateWorkSectionHeight() {
    const scrollDistance = Math.max(0, projects.length - 1) * window.innerHeight * .35;
    workSection.style.height = `${window.innerHeight + scrollDistance}px`;
  }

  function updateWorkSlideFromScroll() {
    const sectionStart = workSection.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = workSection.offsetHeight - window.innerHeight;
    const sectionScroll = window.scrollY - sectionStart;
    const isPinnedRange = sectionScroll >= -1 && sectionScroll <= scrollDistance + 1;

    if (!isPinnedRange) {
      if (isWorkScrollActive) {
        isWorkScrollActive = false;
        resetWorkSlideTimer();
      }
      return;
    }

    if (!isWorkScrollActive) {
      isWorkScrollActive = true;
      window.clearInterval(workSlideTimer);
    }

    const progress = Math.min(1, Math.max(0, sectionScroll / scrollDistance));
    showWorkSlide(Math.round(progress * (projects.length - 1)), "scroll");
  }

  let scrollFrame;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;

    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateWorkSlideFromScroll();
    });
  }, { passive: true });
  window.addEventListener("resize", () => {
    updateWorkSectionHeight();
    updateWorkSlideFromScroll();
  });

  updateWorkSectionHeight();
  positionWorkSlider(cloneCount, false);
  updateWorkFeature(activeWorkIndex, false);
  updateWorkSlideFromScroll();
  resetWorkSlideTimer();
}

const clientGrid = document.querySelector("#client-grid");
if (clientGrid) clients.forEach((filename) => {
  const item = document.createElement("div");
  item.className = "client-logo";
  const image = document.createElement("img");
  image.src = `${siteAssets}/client-img/${encodeURIComponent(filename)}`;
  image.alt = filename.replace(/\.[^.]+$/, "").replace(/\d+/g, "").trim();
  image.loading = "lazy";
  image.decoding = "async";
  item.append(image);
  clientGrid.append(item);
});

const projectDialog = document.querySelector(".project-dialog");
const dialogImage = document.querySelector(".dialog-image");
const dialogTitle = document.querySelector(".dialog-title");
const dialogClient = document.querySelector(".dialog-client");

function openProject(image, title, client) {
  if (!projectDialog || !dialogImage || !dialogTitle || !dialogClient) return;
  dialogImage.src = `${siteAssets}/images/big/${encodeURIComponent(image)}`;
  dialogImage.alt = title;
  dialogTitle.textContent = title;
  dialogClient.textContent = `CLIENT: ${client}`;
  projectDialog.showModal();
}

if (projectDialog) {
  document.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-navigation");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  primaryNavigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  primaryNavigation.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
});

primaryNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".page-intro, .section-heading, .feature-image, .about-copy, .service-card, .process-intro, .process-card, .project-card, .client-logo, .contact-details").forEach((element) => {
    element.setAttribute("data-reveal", "");
    revealObserver.observe(element);
  });
}
