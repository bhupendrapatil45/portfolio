// ===== Fade the About section in when it scrolls into view =====
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===== Smooth custom cursor dot (mouse devices only) =====
const cursor = document.querySelector(".cursor-dot");

if (cursor && window.matchMedia("(hover: hover)").matches) {
  let mouseX = 0,
    mouseY = 0;
  let currentX = 0,
    currentY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const smoothCursor = () => {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(smoothCursor);
  };

  smoothCursor();
}

// ===== Mobile navigation menu =====
const navToggle = document.getElementById("navToggle");
const navbar = document.getElementById("navbar");

function setNav(open) {
  navbar.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.textContent = open ? "✕" : "☰";
}

navToggle.addEventListener("click", () => {
  setNav(!navbar.classList.contains("open"));
});

navbar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNav(false));
});

// ===== Skills popup =====
const skillsData = {
  core: {
    title: "Core Programming & Data",
    sub: "Foundational programming and data handling skills.",
    skills: ["Python", "SQL", "MySQL", "Excel", "Statistics"],
  },
  analysis: {
    title: "Data Analysis & Visualization",
    sub: "Transform raw data into visual and meaningful insights.",
    skills: ["Power BI", "Pandas", "NumPy", "Data Cleaning", "Dashboards"],
  },
  ml: {
    title: "Machine Learning & AI",
    sub: "Build predictive models and intelligent systems.",
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "Deep Learning",
      "Neural Networks",
      "NLP",
      "PyTorch",
      "TensorFlow",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  genai: {
    title: "Generative AI & LLMs",
    sub: "Next-gen AI with language models and agents.",
    skills: [
      "GenAI Models (LLMs)",
      "Agentic AI",
      "Prompt Engineering",
      "OpenAI",
      "RAG",
      "LangChain",
      "Fine-tuning",
      "Ollama",
    ],
  },
  mlops: {
    title: "MLOps & Deployment",
    sub: "Production-ready ML pipelines and deployment.",
    skills: ["MLOps", "CI/CD", "Airflow", "MLflow"],
  },
  cloud: {
    title: "Cloud & Tools",
    sub: "Cloud platform and development tools.",
    skills: ["Azure", "Docker", "Streamlit", "Jupyter Notebook"],
  },
};

const modal = document.getElementById("skillsModal");
const modalTitle = document.getElementById("skillsModalTitle");
const modalSub = document.getElementById("skillsModalSub");
const modalList = document.getElementById("skillsModalList");
const modalClose = document.getElementById("skillsModalClose");
let lastFocused = null;

function openSkills(key, trigger) {
  const data = skillsData[key];
  if (!data) return;

  modalTitle.textContent = data.title;
  modalSub.textContent = data.sub;
  modalList.innerHTML = "";
  data.skills.forEach((name, i) => {
    const li = document.createElement("li");
    li.textContent = name;
    li.style.animationDelay = `${i * 0.05}s`;
    modalList.appendChild(li);
  });

  lastFocused = trigger;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeSkills() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("click", () => openSkills(card.dataset.skill, card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSkills(card.dataset.skill, card);
    }
  });
});

modalClose.addEventListener("click", closeSkills);

// Clicking the dark background closes the popup
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeSkills();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) closeSkills();
});

// ===== Project details popup =====
const projectsData = {
  gpt: {
    title: "Custom GPT-Based Large Language Model (LLM)",
    sub: "A decoder-only Transformer language model built from scratch in PyTorch.",
    points: [
      [
        "Dataset & Tokenization",
        "Prepared and processed the WikiText-2 Raw dataset and developed a custom Byte-Level BPE tokenizer with a 5,000-token vocabulary using Hugging Face Tokenizers.",
      ],
      [
        "GPT Architecture",
        "Designed a decoder-only Transformer architecture with 2 Transformer blocks, 4 attention heads, 128-dimensional token and positional embeddings, and approximately 1.7 million trainable parameters.",
      ],
      [
        "Attention Mechanism",
        "Implemented Query-Key-Value (QKV) projections, Scaled Dot-Product Attention, Causal Masking, Multi-Head Attention, and Residual Connections using PyTorch.",
      ],
      [
        "Neural Network Components",
        "Developed Feed Forward Networks with GELU activation, Layer Normalization, and a Language Modeling Head for next-token prediction.",
      ],
      [
        "Model Training & Optimization",
        "Built a training pipeline using Cross Entropy Loss, AdamW optimizer, backpropagation, validation monitoring, early stopping, and model checkpointing.",
      ],
      [
        "Text Generation & Evaluation",
        "Implemented autoregressive text generation using Temperature and Top-K Sampling, with model evaluation using Training Loss, Validation Loss, and Perplexity.",
      ],
    ],
    tags: [
      "Python",
      "PyTorch",
      "Hugging Face Tokenizers",
      "Hugging Face Datasets",
      "NLP",
      "Deep Learning",
      "CUDA",
    ],
  },
};

const projectModal = document.getElementById("projectModal");
const projectTitle = document.getElementById("projectModalTitle");
const projectSub = document.getElementById("projectModalSub");
const projectPoints = document.getElementById("projectModalPoints");
const projectTags = document.getElementById("projectModalTags");
const projectClose = document.getElementById("projectModalClose");
let lastProjectTrigger = null;

function openProject(key, trigger) {
  const data = projectsData[key];
  if (!data) return;

  projectTitle.textContent = data.title;
  projectSub.textContent = data.sub;

  projectPoints.innerHTML = "";
  data.points.forEach(([label, text]) => {
    const li = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = label;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(text));
    projectPoints.appendChild(li);
  });

  projectTags.innerHTML = "";
  data.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    projectTags.appendChild(span);
  });

  lastProjectTrigger = trigger;
  projectModal.classList.add("active");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  projectClose.focus();
}

function closeProject() {
  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastProjectTrigger) lastProjectTrigger.focus();
}

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project, card));
  card.addEventListener("keydown", (e) => {
    if (e.target !== card) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProject(card.dataset.project, card);
    }
  });
});

projectClose.addEventListener("click", closeProject);
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProject();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && projectModal.classList.contains("active"))
    closeProject();
});


// ===== Contact form email delivery (FormSubmit) =====
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const contactSubmit = document.getElementById("contactSubmit");

if (contactForm && formStatus && contactSubmit) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Honeypot field: quietly ignore likely automated spam submissions.
    if (contactForm.elements["_honey"].value) return;

    const originalButtonText = contactSubmit.textContent;
    contactSubmit.disabled = true;
    contactSubmit.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/bhupendrapatil9111@gmail.com",
        {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        }
      );

      const result = await response.json();

      if (!response.ok || result.success !== "true") {
        throw new Error(result.message || "The message could not be sent.");
      }

      contactForm.reset();
      formStatus.textContent =
        "Thank you! Your message has been sent. I will get back to you soon.";
      formStatus.classList.add("success");
    } catch (error) {
      formStatus.textContent =
        "Sorry, your message could not be sent right now. Please email bhupendrapatil9111@gmail.com directly.";
      formStatus.classList.add("error");
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = originalButtonText;
    }
  });
}
