/* Fentri web: shared data, language switch, industry switch, configured links and
   click tracking. Sample content only: assets, clients, jobs and people below are
   illustrative. */
{
  const INDUSTRIES = [
    {
      code: "nautica",
      name: { es: "Náutica", en: "Marine" },
      one: { es: "Embarcación", en: "Vessel" },
      many: { es: "Embarcaciones", en: "Vessels" },
      asset: { es: "Velero Albatros, 38 pies", en: "Sailboat Albatros, 38 ft" },
      short: { es: "Velero Albatros", en: "Sailboat Albatros" },
      client: { es: "Náutica Bahía Azul", en: "Blue Bay Yachting" },
      loc: { es: "Marina Puerto Claro, muelle B", en: "Puerto Claro Marina, dock B" },
      tech: "Tomás R.",
      jobs: [
        { es: "Cambio de impulsores, motor de babor", en: "Port engine impeller replacement", ev: 6, s: { es: "Cambio de impulsores", en: "Impeller replacement" } },
        { es: "Antifouling del casco", en: "Hull antifouling", ev: 12, s: { es: "Antifouling del casco", en: "Hull antifouling" } },
        { es: "Revisión de baterías de servicio", en: "House battery check", ev: 0, s: { es: "Revisión de baterías", en: "Battery check" } }
      ],
      past: { es: "Revisión general de motores", en: "Full engine inspection", ev: 9 }
    },
    {
      code: "automotriz",
      name: { es: "Automotriz", en: "Automotive" },
      one: { es: "Vehículo", en: "Vehicle" },
      many: { es: "Vehículos", en: "Vehicles" },
      asset: { es: "Furgón de reparto KX-217", en: "Delivery van KX-217" },
      short: { es: "Furgón KX-217", en: "Van KX-217" },
      client: { es: "Logística Cordillera", en: "Cordillera Logistics" },
      loc: { es: "Bodega central, andén 4", en: "Main warehouse, bay 4" },
      tech: "Valentina S.",
      jobs: [
        { es: "Cambio de pastillas de freno", en: "Brake pad replacement", ev: 5, s: { es: "Cambio de frenos", en: "Brake replacement" } },
        { es: "Mantención de 40.000 km", en: "40,000 km service", ev: 9, s: { es: "Mantención 40.000 km", en: "40,000 km service" } },
        { es: "Revisión de neumáticos", en: "Tyre inspection", ev: 0, s: { es: "Revisión de neumáticos", en: "Tyre check" } }
      ],
      past: { es: "Cambio de aceite y filtros", en: "Oil and filter change", ev: 4 }
    },
    {
      code: "inmobiliario",
      name: { es: "Inmobiliaria", en: "Real estate" },
      one: { es: "Propiedad", en: "Property" },
      many: { es: "Propiedades", en: "Properties" },
      asset: { es: "Depto. 806, Edificio Altamar", en: "Apt. 806, Altamar Building" },
      short: { es: "Depto. 806", en: "Apt. 806" },
      client: { es: "Administradora Los Robles", en: "Los Robles Property Management" },
      loc: { es: "Calle Los Aromos 320", en: "320 Los Aromos St." },
      tech: "Diego F.",
      jobs: [
        { es: "Reparación de filtración en baño", en: "Bathroom leak repair", ev: 7, s: { es: "Reparación de filtración", en: "Leak repair" } },
        { es: "Mantención de calefón", en: "Water heater service", ev: 4, s: { es: "Mantención de calefón", en: "Water heater service" } },
        { es: "Pintura de muros del living", en: "Living room repaint", ev: 0, s: { es: "Pintura del living", en: "Living room repaint" } }
      ],
      past: { es: "Revisión de instalación eléctrica", en: "Electrical inspection", ev: 6 }
    },
    {
      code: "industria",
      name: { es: "Industrial", en: "Industrial" },
      one: { es: "Equipo", en: "Equipment" },
      many: { es: "Equipos", en: "Equipment" },
      asset: { es: "Compresor de tornillo CT-14", en: "Screw compressor CT-14" },
      short: { es: "Compresor C-14", en: "Compressor C-14" },
      client: { es: "Envases Del Valle", en: "Del Valle Packaging" },
      loc: { es: "Planta 2, sala de compresores", en: "Plant 2, compressor room" },
      tech: "Ignacio L.",
      jobs: [
        { es: "Cambio de filtro de aire", en: "Air filter replacement", ev: 4, s: { es: "Cambio de filtro", en: "Filter replacement" } },
        { es: "Análisis de vibraciones", en: "Vibration analysis", ev: 2, s: { es: "Análisis de vibraciones", en: "Vibration analysis" } },
        { es: "Cambio de aceite y separador", en: "Oil and separator change", ev: 0, s: { es: "Cambio de aceite", en: "Oil change" } }
      ],
      past: { es: "Inspección preventiva anual", en: "Annual preventive inspection", ev: 8 }
    },
    {
      code: "tecnologia",
      name: { es: "Tecnología", en: "Technology" },
      one: { es: "Dispositivo", en: "Device" },
      many: { es: "Dispositivos", en: "Devices" },
      asset: { es: "Servidor en rack NOD-3", en: "Rack server NOD-3" },
      short: { es: "Servidor NOD-3", en: "Server NOD-3" },
      client: { es: "Estudio Jurídico Arce", en: "Arce Law Office" },
      loc: { es: "Oficina central, piso 3", en: "Head office, 3rd floor" },
      tech: "Camila O.",
      jobs: [
        { es: "Reemplazo de disco en RAID", en: "RAID disk replacement", ev: 3, s: { es: "Reemplazo de disco", en: "Disk replacement" } },
        { es: "Actualización de firmware", en: "Firmware update", ev: 2, s: { es: "Actualizar firmware", en: "Firmware update" } },
        { es: "Limpieza y revisión de ventiladores", en: "Fan cleaning and check", ev: 0, s: { es: "Limpieza de ventiladores", en: "Fan cleaning" } }
      ],
      past: { es: "Revisión de respaldos", en: "Backup review", ev: 3 }
    },
    {
      code: "construccion",
      name: { es: "Construcción y maquinaria", en: "Construction & machinery" },
      tab: { es: "Construcción", en: "Construction" },
      one: { es: "Máquina", en: "Machine" },
      many: { es: "Máquinas", en: "Machines" },
      asset: { es: "Excavadora EXC-09", en: "Excavator EXC-09" },
      short: { es: "Excavadora X-9", en: "Excavator X-9" },
      client: { es: "Constructora Las Lomas", en: "Las Lomas Builders" },
      loc: { es: "Obra Vista Norte", en: "Vista Norte site" },
      tech: "Matías H.",
      jobs: [
        { es: "Cambio de mangueras hidráulicas", en: "Hydraulic hose replacement", ev: 8, s: { es: "Cambio de mangueras", en: "Hose replacement" } },
        { es: "Engrase general", en: "Full greasing", ev: 3, s: { es: "Engrase general", en: "Full greasing" } },
        { es: "Revisión del tren de rodaje", en: "Undercarriage inspection", ev: 0, s: { es: "Revisión del rodaje", en: "Undercarriage check" } }
      ],
      past: { es: "Cambio de filtros hidráulicos", en: "Hydraulic filter change", ev: 5 }
    },
    {
      code: "mantenimiento",
      name: { es: "Mantenimiento general", en: "General maintenance" },
      tab: { es: "Mantenimiento", en: "Maintenance" },
      one: { es: "Activo", en: "Asset" },
      many: { es: "Activos", en: "Assets" },
      asset: { es: "Climatización, Torre Mirador", en: "HVAC system, Mirador Tower" },
      short: { es: "Clima Torre Mirador", en: "Mirador Tower HVAC" },
      client: { es: "Oficinas Mirador", en: "Mirador Offices" },
      loc: { es: "Torre Mirador, azotea", en: "Mirador Tower, rooftop" },
      tech: "Sofía M.",
      jobs: [
        { es: "Limpieza de filtros del sistema de climatización", en: "HVAC filter cleaning", ev: 5, s: { es: "Limpieza de filtros", en: "Filter cleaning" } },
        { es: "Revisión de bombas de agua", en: "Water pump check", ev: 4, s: { es: "Revisión de bombas", en: "Water pump check" } },
        { es: "Cambio de luminarias del hall", en: "Lobby light fixture replacement", ev: 0, s: { es: "Cambio de luminarias", en: "Light replacement" } }
      ],
      past: { es: "Mantención preventiva trimestral", en: "Quarterly preventive maintenance", ev: 7 }
    }
  ];

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  const state = {
    lang: store.get("fentri-lang") === "en" ? "en" : "es",
    industry: "nautica"
  };

  const dict = () => (window.DICT && window.DICT[state.lang]) || {};
  const t = (key) => dict()[key] ?? key;
  const ind = () => INDUSTRIES.find((i) => i.code === state.industry) || INDUSTRIES[0];
  const emit = () => document.dispatchEvent(new CustomEvent("fentri:render", { detail: { ...state } }));

  /* ---------- configured links ---------- */
  const CFG = window.FENTRI_CONFIG || { urls: {}, analytics: {}, previewPending: true };
  /* always visible; while unset a click does nothing */
  const PRIMARY = ["signup", "login", "roadmap", "contact", "terms", "privacy"];
  function urlFor(key) {
    const u = (CFG.urls || {})[key];
    if (u) return u;
    if (CFG.appBaseUrl && key === "signup") return CFG.appBaseUrl + "/signup";
    if (CFG.appBaseUrl && key === "login") return CFG.appBaseUrl + "/login";
    return null;
  }

  function track(el) {
    const detail = { event: el.dataset.track, location: el.dataset.trackLoc || null, lang: state.lang };
    document.dispatchEvent(new CustomEvent("fentri:track", { detail }));
    const a = CFG.analytics || {};
    if (a.enabled) {
      const name = a.dataLayerName || "dataLayer";
      (window[name] = window[name] || []).push(detail);
    }
  }

  function wireLinks(signal) {
    document.querySelectorAll("[data-link]").forEach((el) => {
      const key = el.dataset.link;
      const url = urlFor(key);
      const holder = el.closest("[data-link-holder]") || el;
      if (url) {
        el.setAttribute("href", url);
        el.classList.remove("pending");
        holder.hidden = false;
        return;
      }
      if (!PRIMARY.includes(key) && !CFG.previewPending) { holder.hidden = true; return; }
      el.setAttribute("href", "#");
      el.dataset.pending = key;
      if (!PRIMARY.includes(key)) el.classList.add("pending");
    });
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-link]");
      if (!el) return;
      if (el.dataset.track) track(el);
      if (el.dataset.pending) e.preventDefault();
    }, { signal });
  }

  /* ---------- text ---------- */
  function applyText() {
    const d = dict();
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i]").forEach((el) => {
      const v = d[el.dataset.i];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i-aria]").forEach((el) => {
      const v = d[el.dataset.iAria];
      if (v != null) el.setAttribute("aria-label", v);
    });
    if (d.doc_title) document.title = d.doc_title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && d.meta_desc) desc.setAttribute("content", d.meta_desc);
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  }

  function setLang(lang) {
    state.lang = lang === "en" ? "en" : "es";
    store.set("fentri-lang", state.lang);
    applyText();
    emit();
  }

  function setIndustry(code) {
    if (!INDUSTRIES.some((i) => i.code === code)) return;
    state.industry = code;
    document.querySelectorAll("[data-ind]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ind === code)));
    emit();
  }

  function init(signal) {
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.querySelectorAll("[data-ind]").forEach((b) => b.addEventListener("click", () => setIndustry(b.dataset.ind)));
    wireLinks(signal);
    applyText();
    setIndustry(state.industry);
  }

  window.FENTRI = { INDUSTRIES, state, t, ind, setLang, setIndustry, init };
}

export {};
