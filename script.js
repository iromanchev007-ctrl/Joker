/* =========================================================
   Автосервис Joker — клиентская логика
   ========================================================= */

/* ---------- ДАННЫЕ: УСЛУГИ И ЦЕНЫ ---------- */
const SERVICES = [
  { title: "Ремонт ходовой части", desc: "Диагностика и ремонт ходовой: рычаги, ступицы, сайлентблоки.", price: "1 500" },
  { title: "Ремонт двигателей", desc: "От замены ремня ГРМ до капитального ремонта ДВС.", price: "5 000" },
  { title: "Ремонт подвески", desc: "Замена амортизаторов, стоек, пружин и опор.", price: "2 000" },
  { title: "Ремонт электрики", desc: "Поиск и устранение неисправностей электрооборудования.", price: "1 000" },
  { title: "Замена охлаждающей жидкости", desc: "Полная замена антифриза с промывкой системы.", price: "800" },
  { title: "Замена масла ДВС", desc: "Замена моторного масла и масляного фильтра.", price: "700" },
  { title: "Замена масла в КПП", desc: "Замена трансмиссионного масла в механической коробке.", price: "1 000" },
  { title: "Частичная замена масла в АКПП", desc: "Частичная замена масла в автоматической коробке.", price: "2 500" },
  { title: "Тормозная жидкость и колодки", desc: "Замена тормозной жидкости и тормозных колодок.", price: "1 200" },
  { title: "Ремонт выхлопной системы", desc: "Замена и ремонт глушителя, резонатора, гофры.", price: "1 500" },
  { title: "Сварочные работы", desc: "Сварка кузова, глушителя и других металлических деталей.", price: "1 000" },
];

/* ---------- ДАННЫЕ: МАРКИ И МОДЕЛИ ---------- */
const CARS = {
  "LADA (ВАЗ)": ["Granta", "Vesta", "Largus", "Niva", "Priora", "Kalina", "2107", "2114"],
  "Toyota": ["Camry", "Corolla", "RAV4", "Land Cruiser", "Avensis", "Yaris"],
  "Volkswagen": ["Polo", "Golf", "Passat", "Tiguan", "Touareg", "Jetta"],
  "Kia": ["Rio", "Ceed", "Sportage", "Sorento", "Optima", "Cerato"],
  "Hyundai": ["Solaris", "Creta", "Tucson", "Santa Fe", "Elantra", "Accent"],
  "Nissan": ["Almera", "Qashqai", "X-Trail", "Note", "Juke", "Teana"],
  "Renault": ["Logan", "Sandero", "Duster", "Megane", "Kaptur"],
  "Ford": ["Focus", "Fiesta", "Mondeo", "Kuga", "Explorer"],
  "BMW": ["3 серии", "5 серии", "X3", "X5", "X1", "7 серии"],
  "Mercedes-Benz": ["C-класс", "E-класс", "GLC", "GLE", "A-класс"],
  "Skoda": ["Octavia", "Rapid", "Kodiaq", "Fabia", "Superb"],
  "Chevrolet": ["Lacetti", "Cruze", "Niva", "Aveo", "Captiva"],
  "Mazda": ["3", "6", "CX-5", "CX-30", "CX-9"],
  "Honda": ["Civic", "Accord", "CR-V", "Fit"],
  "Mitsubishi": ["Lancer", "Outlander", "ASX", "Pajero"],
};

const MANUAL = "__manual__";

/* ---------- РЕНДЕР КАРТОЧЕК УСЛУГ ---------- */
function renderServices() {
  const grid = document.getElementById("servicesGrid");
  const select = document.getElementById("service");
  if (!grid) return;

  const cardsHtml = SERVICES.map(
    (s) => `
    <article class="service-card">
      <h3 class="service-card__title">${s.title}</h3>
      <p class="service-card__desc">${s.desc}</p>
      <div class="service-card__price">от ${s.price} ₽ <span>примерно</span></div>
    </article>`
  ).join("");
  grid.innerHTML = cardsHtml;

  if (select) {
    SERVICES.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.title;
      opt.textContent = s.title;
      select.appendChild(opt);
    });
  }
}

/* ---------- ЗАПОЛНЕНИЕ МАРОК ---------- */
function fillBrands() {
  const brandSelect = document.getElementById("brand");
  if (!brandSelect) return;

  Object.keys(CARS).forEach((brand) => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    brandSelect.appendChild(opt);
  });

  const manualOpt = document.createElement("option");
  manualOpt.value = MANUAL;
  manualOpt.textContent = "Другая марка (ввести вручную)";
  brandSelect.appendChild(manualOpt);
}

/* ---------- ЗАВИСИМЫЕ МОДЕЛИ ---------- */
function setupCarSelectors() {
  const brandSelect = document.getElementById("brand");
  const brandManual = document.getElementById("brandManual");
  const modelSelect = document.getElementById("model");
  const modelManual = document.getElementById("modelManual");
  if (!brandSelect) return;

  brandSelect.addEventListener("change", () => {
    const value = brandSelect.value;

    // ручной ввод марки
    if (value === MANUAL) {
      brandManual.classList.remove("hidden");
    } else {
      brandManual.classList.add("hidden");
      brandManual.value = "";
    }

    // сброс моделей
    modelSelect.innerHTML = "";
    modelManual.classList.add("hidden");
    modelManual.value = "";

    if (!value) {
      modelSelect.disabled = true;
      modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
      return;
    }

    modelSelect.disabled = false;
    modelSelect.innerHTML = '<option value="">Выберите модель</option>';

    const models = CARS[value] || [];
    models.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      modelSelect.appendChild(opt);
    });

    const manualOpt = document.createElement("option");
    manualOpt.value = MANUAL;
    manualOpt.textContent = "Нет в списке (ввести вручную)";
    modelSelect.appendChild(manualOpt);

    // если марка введена вручную — сразу даём ручной ввод модели
    if (value === MANUAL) {
      modelSelect.disabled = true;
      modelManual.classList.remove("hidden");
    }
  });

  modelSelect.addEventListener("change", () => {
    if (modelSelect.value === MANUAL) {
      modelManual.classList.remove("hidden");
    } else {
      modelManual.classList.add("hidden");
      modelManual.value = "";
    }
  });
}

/* ---------- ОТПРАВКА ФОРМЫ (заглушка) ---------- */
function setupForm() {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;

  const name = document.getElementById("name");
  const phone = document.getElementById("phone");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    [name, phone].forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("invalid");
        valid = false;
      } else {
        field.classList.remove("invalid");
      }
    });

    if (!valid) return;

    // Здесь в будущем — отправка заявки менеджеру (API / Telegram / CRM).
    // Сейчас это заглушка без реальной отправки.
    form.reset();
    document.getElementById("model").innerHTML =
      '<option value="">Сначала выберите марку</option>';
    document.getElementById("model").disabled = true;
    document.querySelectorAll(".manual-input").forEach((el) => el.classList.add("hidden"));

    success.classList.remove("hidden");
    success.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => success.classList.add("hidden"), 6000);
  });

  // убираем подсветку ошибки при вводе
  [name, phone].forEach((field) =>
    field.addEventListener("input", () => field.classList.remove("invalid"))
  );
}

/* ---------- АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ ---------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------- МОБИЛЬНОЕ МЕНЮ ---------- */
function setupMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;

  const toggle = (open) => {
    nav.classList.toggle("open", open);
    burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  burger.addEventListener("click", () =>
    toggle(!nav.classList.contains("open"))
  );
  nav.querySelectorAll(".nav__link").forEach((link) =>
    link.addEventListener("click", () => toggle(false))
  );
}

/* ---------- ГОД В ПОДВАЛЕ ---------- */
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- ИНИЦИАЛИЗАЦИЯ ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  fillBrands();
  setupCarSelectors();
  setupForm();
  setupReveal();
  setupMenu();
  setYear();
});
