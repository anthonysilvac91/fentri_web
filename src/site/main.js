/* Landing page: copy (ES/EN), product views and interactions. Global listeners
   are tied to `signal`, so a remount (client navigation back to /) starts clean. */
import "./shared";

export function boot(signal) {
  /* everything started here is released when `signal` aborts (unmount) */
  const observers = [], timers = [];
  const watch = (o) => { observers.push(o); return o; };
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
  signal.addEventListener("abort", () => {
    observers.forEach((o) => o.disconnect());
    timers.forEach(clearTimeout);
  }, { once: true });

  window.DICT = {
    es: {
      doc_title: "Fentri · Gestión de servicios y activos",
      meta_desc: "Fentri es una plataforma de gestión de servicios y activos para empresas que prestan servicios sobre activos de sus clientes. Organiza clientes, activos, equipos y trabajos, y ofrece a tus clientes un historial claro. 3 meses gratis, sin tarjeta de crédito.",
      nav_aria: "Principal", menu_open: "Abrir menú", menu_close: "Cerrar menú", menu_label: "Menú",
      nav_how: "Cómo funciona", nav_ind: "Industrias", nav_roadmap: "Roadmap", nav_login: "Iniciar sesión", nav_cta: "Comenzar gratis",

      hero_eyebrow: "Software de gestión de servicios y activos",
      hero_h1a: "Gestiona tus servicios sobre", hero_h1c: "los activos de tus clientes.",
      hero_lede: "Organiza tus trabajos, coordina a tu equipo y comparte los resultados desde una sola plataforma.",
      cta_start: "Comenzar gratis", cta_how: "Ver cómo funciona",
      tick_1: "3 meses gratis", tick_2: "Sin tarjeta de crédito", tick_3: "Acceso inmediato",
      app_desc: "Vista de Trabajos en Fentri y el teléfono de un cliente, que recibe un aviso cuando su trabajo se completa.",
      who_client: "Tu cliente", lock_date: "martes, 12 de mayo", n_lock: "{job} · {asset}",
      hs1_t: "Tu empresa", hs1_p: "Control y supervisión", hs2_t: "Tu equipo", hs2_p: "Ejecución y documentación", hs3_t: "Tus clientes", hs3_p: "Seguimiento y confianza",
      sb_dash: "Resumen", sb_jobs: "Trabajos", sb_mgmt: "Gestión", sb_users: "Usuarios", sb_settings: "Configuración",
      fx_search: "Buscar trabajos...", k_asg: "Sin iniciar", k_prog: "En progreso", k_reo: "Reabiertos", k_done: "Completados",
      col_job: "Trabajo", col_who: "Responsable", col_ev: "Evidencia", col_status: "Estado",
      st_asg: "Sin iniciar", st_prog: "En progreso", st_done: "Completado",
      m_now: "ahora", n_title: "Trabajo completado", n_body: "{job} para {asset} fue completado.", n_cta: "Ver trabajo",
      sample_note: "Datos de ejemplo.",
      prob_ha: "Menos información dispersa.", prob_hb: "Más control.",
      prob_p: "Los registros, fotografías y documentos de cada servicio no tienen por qué estar repartidos entre distintas herramientas. Reúne toda la información en un solo lugar.",
      pr_before: "Antes", pr_after: "Con Fentri", pr_mess: "Antes: la información repartida entre chats, documentos, planillas, fotos y listas.",
      g1: "Gestión de trabajos", g2: "Evidencias organizadas", g3: "Historial por activo", g4: "Clientes informados",
      how_ha: "Cada trabajo,", how_hb: "de principio a fin.",
      how_p: "Gestiona cada etapa del servicio y construye el historial de cada activo.",
      s1_t: "Organiza y asigna", s1_p: "Los trabajos pueden originarse a partir de una solicitud del cliente o ser creados por el administrador. Asigna un responsable para su ejecución.",
      s2_t: "Ejecuta y documenta", s2_p: "El responsable realiza el trabajo y documenta las actividades con fotografías, videos y documentos.",
      s3_t: "Revisa y aprueba", s3_p: "El administrador revisa el trabajo realizado y aprueba los resultados antes de que estén disponibles para el cliente.",
      s4_t: "Historial y visibilidad", s4_p: "Cada trabajo queda registrado en el historial del activo, con la información autorizada disponible para el cliente.",
      w1_h: "Trabajo asignado", w_asg: "Asignado", w_from: "Solicitud del cliente", w2_h: "Ejecución y documentación", w_photo: "Foto", w_doc: "Informe", w_vid: "Video",
      w3_h: "Revisión y aprobación", w_by: "Revisado por", w_admin: "Administrador", w_ok: "Aprobado", w_chk: "Evidencias y resultados revisados",
      w4_h: "Historial del activo", w_insp: "Inspección general", w_dates: ["2 dic 2026", "12 oct 2026", "18 ago 2026"],
      f_who: "Responsable", f_date: "Fecha",
      f_desc: "Se reemplazaron las piezas y se probó el funcionamiento. Se adjuntan fotos del antes y después, el video de la prueba y el informe.",
      f_vis: "Visible para el cliente", f_evn: "{n} evidencias",
      ind_ha: "Fentri se adapta a tu", ind_hb: "negocio.",
      ind_p: "La misma plataforma, aplicada a diferentes industrias, activos y servicios.",
      ind_t1: "Terminología adaptada a tu industria", ind_t2: "Gestión de diferentes tipos de activos", ind_t3: "Trabajos adaptados a tu actividad",
      ind_dates: ["12 dic 2026", "28 nov 2026", "14 nov 2026"], ind_kdate: "12 dic", ind_pend: "Pendientes", ind_tabs: ["Trabajos", "Detalles"],
      phone_desc: "Fentri en el navegador de un teléfono: la vista de Trabajos.", pm_req: "Solicitudes",
      m_client: "Cliente", fx_loc: "Ubicación:", fx_total: "Total de trabajos", fx_last: "Último trabajo", fx_hist: "Historial de trabajos", d1: "2 dic 2026", m_more: "Más",
      trust_ha: "Tu operación,", trust_hb: "estés donde estés.",
      trust_p: "Accede a Fentri desde cualquier dispositivo.",
      t1_t: "Computador", t1_p: "Gestiona y supervisa toda la operación.",
      t2_t: "Teléfono y tablet", t2_p: "Gestiona y documenta trabajos desde el lugar del servicio.",
      t3_t: "Acceso en la nube", t3_p: "Una plataforma en la nube, sin instalaciones.",
      lap_desc: "Fentri en un computador: la vista de Trabajos.",
      sec1_t: "Accesos y permisos", sec1: "Define el rol y el nivel de acceso de cada usuario.",
      sec2_t: "Información por cliente", sec2: "Gestiona los activos y servicios de cada cliente de forma independiente.",
      sec3_t: "Seguridad reforzada", sec3: "Protege el acceso a tu cuenta con verificación en dos pasos.",

      off_ha: "Tu empresa. Tus servicios.", off_hb: "Fentri.",
      off_p: "Comienza a utilizar Fentri sin costo y descubre una nueva forma de gestionar tu operación.",
      plan_big: "3 meses gratis",
      c1: "Acceso a todos los módulos", c2: "Sin tarjeta de crédito", c3: "Sin compromiso de permanencia", c4: "Acompañamiento personalizado",
      off_cta: "Comenzar gratis", off_help: "¿Necesitas ayuda? Habla con nosotros.",
      off_fine: "Sin cobros automáticos al finalizar el período gratuito.",
      faq_ha: "Preguntas", faq_hb: "frecuentes", faq_p: "Todo lo que necesitas saber antes de comenzar.",
      faq_more_h: "¿Tienes alguna otra pregunta?", faq_more_p: "Estamos aquí para ayudarte.", faq_more_cta: "Contáctanos", faq_all: "Ver más preguntas",
      faq: [
        ["¿Para qué empresas está pensado Fentri?", "Para empresas que realizan servicios, mantenimiento, reparaciones o inspecciones sobre activos de sus clientes."],
        ["¿Qué incluye el acceso gratuito?", "Tres meses con acceso a todos los módulos de Fentri, sin tarjeta de crédito y sin compromiso de permanencia."],
        ["¿Qué ocurre después de los tres meses?", "Antes de que terminen te contaremos las condiciones para continuar. No hay cobros automáticos: tú decides si sigues."],
        ["¿Mis clientes pueden acceder a Fentri?", "Sí. Cada cliente ve sus activos y los trabajos que decides publicarle, y puede solicitarte nuevos servicios."],
        ["¿Puedo personalizar Fentri con mi marca?", "Sí. Agrega el logo y los colores de tu empresa, y tu equipo y tus clientes los verán al usar Fentri."],
        ["¿Puedo utilizar Fentri desde mi teléfono?", "Sí, desde el navegador del teléfono o la tablet. Por ahora no hay aplicaciones en App Store ni Google Play."],
        ["¿Cómo se protege mi información?", "La información de cada empresa está separada, cada usuario accede según su rol y puedes activar la verificación en dos pasos."],
        ["¿Puedo recibir ayuda para comenzar?", "Sí. Durante el acceso anticipado te acompañamos personalmente en la puesta en marcha."]
      ],
      close_ha: "El próximo servicio de tu empresa,", close_hb: "en Fentri.",
      close_p: "Organiza tu operación y conecta a tus clientes.", cl_done: "Trabajo completado",
      foot_p: "Software de gestión de servicios y activos.", f_nav: "Enlaces de Fentri",
      f_prod: "Producto", f_res: "Recursos", f_faq: "Preguntas frecuentes", f_contact: "Contacto", f_help: "Ayuda",
      f_acc: "Acceso", f_signup: "Crear cuenta", f_leg: "Información legal", f_privacy: "Política de privacidad", f_terms: "Términos de uso",
    },
    en: {
      doc_title: "Fentri · Service and asset management",
      meta_desc: "Fentri is a service and asset management platform for companies that service their clients' assets. Organize clients, assets, teams and jobs, and give your clients a clear history. 3 months free, no credit card.",
      nav_aria: "Main", menu_open: "Open menu", menu_close: "Close menu", menu_label: "Menu",
      nav_how: "How it works", nav_ind: "Industries", nav_roadmap: "Roadmap", nav_login: "Log in", nav_cta: "Get started for free",

      hero_eyebrow: "Service and asset management platform",
      hero_h1a: "Manage your services on", hero_h1c: "your clients' assets.",
      hero_lede: "Organize your jobs, coordinate your team and share the results from a single platform.",
      cta_start: "Get started for free", cta_how: "See how it works",
      tick_1: "3 months free", tick_2: "No credit card", tick_3: "Instant access",
      app_desc: "Fentri's Jobs view and a client's phone, which gets an alert when their job is completed.",
      who_client: "Your client", lock_date: "Tuesday, May 12", n_lock: "{job} · {asset}",
      hs1_t: "Your company", hs1_p: "Control and oversight", hs2_t: "Your team", hs2_p: "Execution and documentation", hs3_t: "Your clients", hs3_p: "Visibility and trust",
      sb_dash: "Overview", sb_jobs: "Jobs", sb_mgmt: "Management", sb_users: "Users", sb_settings: "Settings",
      fx_search: "Search jobs...", k_asg: "Not started", k_prog: "In progress", k_reo: "Reopened", k_done: "Completed",
      col_job: "Job", col_who: "Assignee", col_ev: "Evidence", col_status: "Status",
      st_asg: "Not started", st_prog: "In progress", st_done: "Completed",
      m_now: "now", n_title: "Job completed", n_body: "{job} for {asset} was completed.", n_cta: "View job",
      sample_note: "Sample data.",
      prob_ha: "Less scattered information.", prob_hb: "More control.",
      prob_p: "The records, photos and documents for each service don't have to be spread across different tools. Bring all your information together in one place.",
      pr_before: "Before", pr_after: "With Fentri", pr_mess: "Before: information spread across chats, documents, spreadsheets, photos and lists.",
      g1: "Job management", g2: "Organized evidence", g3: "History for every asset", g4: "Informed clients",
      how_ha: "Every job,", how_hb: "from start to finish.",
      how_p: "Manage every stage of the service and build the history of every asset.",
      s1_t: "Organize and assign", s1_p: "Jobs can start from a client request or be created by an admin. Assign someone to carry them out.",
      s2_t: "Do and document", s2_p: "The assignee does the work and documents it with photos, videos and documents.",
      s3_t: "Review and approve", s3_p: "An admin reviews the work and approves the results before they're available to the client.",
      s4_t: "History and visibility", s4_p: "Every job is recorded in the asset's history, with the approved information available to the client.",
      w1_h: "Job assigned", w_asg: "Assigned", w_from: "Client request", w2_h: "Work and documentation", w_photo: "Photo", w_doc: "Report", w_vid: "Video",
      w3_h: "Review and approval", w_by: "Reviewed by", w_admin: "Admin", w_ok: "Approved", w_chk: "Evidence and results reviewed",
      w4_h: "Asset history", w_insp: "General inspection", w_dates: ["Dec 2, 2026", "Oct 12, 2026", "Aug 18, 2026"],
      f_who: "Assignee", f_date: "Date",
      f_desc: "Parts replaced and operation tested. Before-and-after photos, the test video and the report are attached.",
      f_vis: "Visible to the client", f_evn: "{n} files",
      ind_ha: "Fentri adapts to your", ind_hb: "business.",
      ind_p: "One platform, applied to different industries, assets and services.",
      ind_t1: "Terminology adapted to your industry", ind_t2: "Manage different types of assets", ind_t3: "Jobs adapted to your line of work",
      ind_dates: ["Dec 12, 2026", "Nov 28, 2026", "Nov 14, 2026"], ind_kdate: "Dec 12", ind_pend: "Pending", ind_tabs: ["Jobs", "Details"],
      phone_desc: "Fentri in a phone's browser: the Jobs view.", pm_req: "Requests",
      m_client: "Client", fx_loc: "Location:", fx_total: "Total Jobs", fx_last: "Last Job", fx_hist: "Job History", d1: "Dec 2, 2026", m_more: "More",
      trust_ha: "Your operation,", trust_hb: "wherever you are.",
      trust_p: "Use Fentri on any device.",
      t1_t: "Computer", t1_p: "Manage and oversee your whole operation.",
      t2_t: "Phone and tablet", t2_p: "Manage and document jobs from the service site.",
      t3_t: "Cloud access", t3_p: "A cloud platform, nothing to install.",
      lap_desc: "Fentri on a computer: the Jobs view.",
      sec1_t: "Access and permissions", sec1: "Set each user's role and access level.",
      sec2_t: "Information by client", sec2: "Manage each client's assets and services separately.",
      sec3_t: "Stronger security", sec3: "Protect access to your account with two-step verification.",

      off_ha: "Your company. Your services.", off_hb: "Fentri.",
      off_p: "Start using Fentri at no cost and discover a new way to run your operation.",
      plan_big: "3 months free",
      c1: "Access to all modules", c2: "No credit card", c3: "No lock-in", c4: "Personal onboarding support",
      off_cta: "Get started for free", off_help: "Need help? Talk to us.",
      off_fine: "No automatic charges when the free period ends.",
      faq_ha: "Frequently asked", faq_hb: "questions", faq_p: "Everything you need to know before you start.",
      faq_more_h: "Have another question?", faq_more_p: "We're here to help.", faq_more_cta: "Contact us", faq_all: "See more questions",
      faq: [
        ["What kind of companies is Fentri for?", "Companies that provide services, maintenance, repairs or inspections on their clients' assets."],
        ["What does free access include?", "Three months with access to all of Fentri's modules, no credit card and no lock-in."],
        ["What happens after the three months?", "Before they end, we'll tell you the terms for continuing. There are no automatic charges: you decide whether to stay."],
        ["Can my clients use Fentri?", "Yes. Each client sees their assets and the jobs you choose to publish, and can request new services from you."],
        ["Can I customize Fentri with my brand?", "Yes. Add your company's logo and colors, and your team and clients will see them when they use Fentri."],
        ["Can I use Fentri on my phone?", "Yes, in your phone's or tablet's browser. There are no apps on the App Store or Google Play yet."],
        ["How is my information protected?", "Each company's information is kept separate, every user's access depends on their role, and you can turn on two-step verification."],
        ["Can I get help getting started?", "Yes. During early access we personally help you get up and running."]
      ],
      close_ha: "Your company's next service,", close_hb: "in Fentri.",
      close_p: "Organize your operation and connect your clients.", cl_done: "Job completed",
      foot_p: "Service and asset management software.", f_nav: "Fentri links",
      f_prod: "Product", f_res: "Resources", f_faq: "FAQ", f_contact: "Contact", f_help: "Help",
      f_acc: "Account", f_signup: "Create account", f_leg: "Legal", f_privacy: "Privacy policy", f_terms: "Terms of use",
    }
  };

  const F = window.FENTRI;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  let heroDone = reduce;
  const STATUS = { ASSIGNED: ["st-asg", "st_asg"], IN_PROGRESS: ["st-prog", "st_prog"], COMPLETED: ["st-done", "st_done"] };
  const pill = (s, d) => `<span class="st ${STATUS[s][0]}">${esc(d[STATUS[s][1]])}</span>`;

  document.getElementById("inds").innerHTML = F.INDUSTRIES.map((i) => `<button type="button" class="il" data-ind="${i.code}" aria-pressed="false"><span class="ii"><svg class="i" aria-hidden="true"><use href="#ind-${i.code}"/></svg></span><b></b><svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg></button>`).join("");
  let shownInd = null;
  function renderInd(d, x, L) {
    const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
    const card = document.getElementById("ind-card");
    const ini = x.tech.split(" ").map((w) => w[0]).join("").replace(".", "");
    card.innerHTML = `<div class="ic-top"><span class="ic-av">${ic("ind-" + x.code)}</span><div style="min-width:0"><h3>${esc(x.asset[L])}</h3><p class="ic-meta"><span>${ic("i-building")}${esc(x.client[L])}</span><span>${ic("i-pin")}${esc(x.loc[L])}</span></p></div><span class="ic-one">${esc(x.one[L])}</span></div>
      <div class="ic-kpis"><div class="k1"><b>12</b><small>${esc(d.fx_total)}</small><i>${ic("i-wrench")}</i></div><div class="k2"><b>1</b><small>${esc(d.ind_pend)}</small><i>${ic("i-clock")}</i></div><div class="k3"><b>${esc(d.ind_kdate)}</b><small>${esc(d.fx_last)}</small><i>${ic("i-cal")}</i></div></div>
      <div class="ic-tabs" aria-hidden="true"><span>${esc(d.ind_tabs[0])}</span><span>${esc(d.ind_tabs[1])}</span></div>
      <ul class="ic-jobs">${x.jobs.slice(0, 2).map((j, k) => `<li><span class="ic-th">${ic("i-image")}<em>${ic("i-image")}${j.ev || 4}</em></span><div style="min-width:0"><b>${esc(j.s[L])}</b><div class="ic-jl"><span>${ic("i-cal")}${esc(d.ind_dates[k])}</span><span><i class="ini">${esc(ini)}</i>${esc(x.tech)}</span></div><span class="st st-done">${esc(d.st_done)}</span></div><svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg></li>`).join("")}</ul>`;
    if (shownInd && shownInd !== x.code && !reduce) { card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap"); }
    shownInd = x.code;
  }

  function renderPhone(d, x, L) {
    const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
    const ini = x.tech.split(" ").map((w) => w[0]).join("").replace(".", "");
    const kp = (cls, icon, label, n) => `<div><span class="ki ${cls}">${ic(icon)}</span><div><small>${esc(label)}</small><b>${n}</b></div></div>`;
    const jobs = [[x.jobs[0], "IN_PROGRESS"], [x.jobs[1], "COMPLETED"], [x.jobs[2], "COMPLETED"]];
    document.getElementById("pm-main").innerHTML = `<div class="pm-kp"><div class="rq"><span class="ki">${ic("i-inbox")}</span><em>0</em><small>${esc(d.pm_req)}</small></div>${kp("k-asg", "i-clip", d.k_asg, 2)}${kp("k-prog", "i-playc", d.k_prog, 1)}${kp("k-reo", "i-rotate", d.k_reo, 0)}${kp("k-done", "i-checkc", d.k_done, 18)}</div>
      <div class="pm-srch">${ic("i-search")}${esc(d.fx_search)}</div>
      <div class="pm-chips"><i>${esc(d.f_date)}${ic("i-chev")}</i><i>${esc(x.one[L])}${ic("i-chev")}</i><i>${esc(d.f_who)}${ic("i-chev")}</i></div>
      ${jobs.map(([j, st], k) => `<div class="pm-job"><span class="pm-ja${st === "COMPLETED" ? " dn" : ""}">${ic(st === "COMPLETED" ? "ind-" + x.code : "i-wrench")}</span><div style="min-width:0"><b>${esc(j.s[L])}</b><strong>${esc(x.short[L])}</strong><div class="pm-jl"><span><i>${esc(ini)}</i>${esc(x.tech)}</span><span>${ic("i-cal")}${esc(d.ind_dates[k])}</span></div>${pill(st, d)}</div>${ic("i-chev")}</div>`).join("")}`;
  }

  function renderHero(d, x, L) {
    const rows = [
      [x.jobs[0], heroDone ? "COMPLETED" : "IN_PROGRESS", x.tech],
      [x.jobs[1], "IN_PROGRESS", "Paula V."],
      [x.jobs[2], "ASSIGNED", x.tech]
    ];
    document.getElementById("hero-rows").innerHTML = rows.map(([j, s, who]) => `<div class="tr"><span class="tj"><i class="tav"><svg class="i"><use href="#ind-${x.code}"/></svg></i><span>${esc(j.s[L])}</span></span><span class="muted">${esc(x.short[L])}</span><span class="muted">${esc(who)}</span>${pill(s, d)}</div>`).join("");
    document.getElementById("k-prog").textContent = heroDone ? 2 : 3;
    document.getElementById("k-done").textContent = heroDone ? 19 : 18;
    document.getElementById("note-p").textContent = d.n_lock.replace("{job}", x.jobs[0][L]).replace("{asset}", x.asset[L]);
  }

  function renderHow(d, x, L) {
    const j = x.jobs[0], ic = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
    const head = (icon, title, sub) => `<div class="wh2"><span class="wi">${ic(icon)}</span><div><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`;
    const ph = `<span class="ph" role="img" aria-label="${esc(d.w_photo)}">${ic("i-image")}</span>`;
    document.getElementById("wf-cards").innerHTML = [
      `<div class="wc">${head("i-clip", d.w1_h, d.w_from)}<div class="wrow"><span class="wav">${ic("i-person")}</span><span>${esc(d.f_who)}: <b>${esc(x.tech)}</b></span><span class="st st-asg">${esc(d.w_asg)}</span></div></div>`,
      `<div class="wc">${head("i-wrench", d.w2_h, d.f_evn.replace("{n}", j.ev))}<div class="wth">${ph}${ph}<span class="dc" role="img" aria-label="${esc(d.w_doc)}">${ic("i-doc")}</span><span class="vd" role="img" aria-label="${esc(d.w_vid)}">${ic("i-play")}</span></div></div>`,
      `<div class="wc">${head("i-shield", d.w3_h)}<div class="wrow"><span class="wav">${ic("i-person")}</span><b>${esc(d.w_admin)}</b><span class="st st-done">${ic("i-check")}${esc(d.w_ok)}</span></div></div>`,
      `<div class="wc">${head("ind-" + x.code, d.w4_h, x.short[L])}<div class="wrow" style="margin-top:10px"><span class="st st-vis" style="margin-left:0">${ic("i-eye")}${esc(d.f_vis)}</span></div>
        <ul class="wtl">${[[j.s[L], d.w_dates[0]], [x.past[L], d.w_dates[1]], [d.w_insp, d.w_dates[2]]].map(([t, dt]) => `<li><i></i><span>${esc(t)}</span><em>${esc(dt)}</em></li>`).join("")}</ul></div>`
    ].join("");
    drawPath();
  }

  /* one path through the four numbered nodes, in the same order as the steps:
     1 -> 2 across the top, down to 3 on the right, back to 4 along the bottom */
  const wf = document.getElementById("wf");
  function drawPath() {
    const cs = [...wf.querySelectorAll(".wc")];
    if (cs.length < 4) return;
    const svg = wf.querySelector(".wpath");
    svg.setAttribute("viewBox", `0 0 ${wf.offsetWidth} ${wf.offsetHeight}`);
    const g = wf.querySelector(".wgrid"), ox = g.offsetLeft, oy = g.offsetTop;
    const r = cs.map((c) => ({ l: ox + c.offsetLeft, t: oy + c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }));
    r.forEach((q) => { q.r = q.l + q.w; q.b = q.t + q.h; q.cx = q.l + q.w / 2; q.cy = q.t + q.h / 2; });
    const [a, b, c, dd] = r;
    let p, n;
    if (b.t > a.b) {
      /* one column: the path runs down the left gutter */
      const x0 = a.l - 22;
      n = r.map((q) => [x0, q.t + 30]);
      p = `M${x0} ${a.t - 10} L${x0} ${dd.b - 10}`;
    } else {
      const y1 = a.cy, y2 = c.cy, xr = b.cx, k = 18;
      n = [[a.l, y1], [b.l, y1], [xr, c.t], [dd.r, y2]];
      p = `M${a.l - 34} ${y1} L${xr - k} ${y1} Q${xr} ${y1} ${xr} ${y1 + k} L${xr} ${y2 - k} Q${xr} ${y2} ${xr - k} ${y2} L${dd.cx} ${y2}`;
    }
    svg.querySelectorAll("path").forEach((el) => el.setAttribute("d", p));
    document.getElementById("wf-nodes").innerHTML = n.map(([x, y], i) => `<span class="wn" style="left:${x}px;top:${y}px">0${i + 1}</span>`).join("");
  }
  watch(new ResizeObserver(drawPath)).observe(wf);

  /* mobile shows four questions until "Ver más preguntas" is pressed */
  const faqToggle = document.getElementById("faq-toggle");
  faqToggle.addEventListener("click", () => {
    document.getElementById("faq").classList.add("all");
    faqToggle.setAttribute("aria-expanded", "true");
    faqToggle.hidden = true;
  }, { signal });

  function render() {
    document.querySelectorAll("[data-pm-lang]").forEach((el) => el.classList.toggle("on", el.dataset.pmLang === F.state.lang));
    const L = F.state.lang, d = window.DICT[L], x = F.ind();
    document.querySelectorAll(".ind-one").forEach((el) => { el.textContent = x.one[L]; });
    document.querySelectorAll(".ind-asset").forEach((el) => { el.textContent = x.asset[L]; });
    document.querySelectorAll(".ind-client").forEach((el) => { el.textContent = x.client[L]; });
    document.querySelectorAll(".ind-loc").forEach((el) => { el.textContent = x.loc[L]; });
    document.querySelectorAll(".ind-tech").forEach((el) => { el.textContent = x.tech; });
    document.querySelectorAll(".ind-job0").forEach((el) => { el.textContent = x.jobs[0][L]; });
    document.querySelectorAll(".ind-ic").forEach((el) => el.setAttribute("href", "#ind-" + x.code));
    document.querySelectorAll("#inds .il").forEach((b) => {
      const i = F.INDUSTRIES.find((n) => n.code === b.dataset.ind); b.querySelector("b").textContent = (i.tab || i.name)[L];
    });
    renderInd(d, x, L);
    renderPhone(d, x, L);
    const cj = x.jobs[0], more = Math.max((cj.ev || 6) - 3, 1), ci = (n) => `<svg class="i"><use href="#${n}"/></svg>`;
    document.getElementById("cl-job").innerHTML = `<div class="cl-cover">${ci("ind-" + x.code)}<span class="cl-ok">${ci("i-check")}${esc(d.cl_done)}</span></div><b>${esc(cj.s[L])}</b><small>${esc(x.short[L])}</small><div class="cl-th"><span>${ci("i-image")}</span><span>${ci("i-image")}</span><span>${ci("i-doc")}</span><span>+${more}</span></div>`;
    renderHero(d, x, L);
    document.getElementById("lap-win").innerHTML = document.querySelector(".app .win").innerHTML.replace(/ id="[^"]*"/g, "");
    renderHow(d, x, L);
    const FQI = ["i-layers", "i-gift", "i-calcheck", "i-users", "i-tag", "i-phone", "i-shield", "i-headset"];
    const fq = d.faq.map(([q, a], k) => `<details><summary><span class="fq-ic" aria-hidden="true"><svg class="i"><use href="#${FQI[k]}"/></svg></span><span>${esc(q)}</span><svg class="i" aria-hidden="true"><use href="#i-plus"/></svg></summary><p>${esc(a)}</p></details>`);
    const half = Math.ceil(fq.length / 2);
    document.getElementById("faq").innerHTML = `<div class="faq-col">${fq.slice(0, half).join("")}</div><div class="faq-col">${fq.slice(half).join("")}</div>`;
    const mb = document.querySelector(".menu-btn");
    mb.setAttribute("aria-label", mb.getAttribute("aria-expanded") === "true" ? d.menu_close : d.menu_open);
  }

  document.addEventListener("fentri:render", render, { signal });

  /* mobile menu */
  const mb = document.querySelector(".menu-btn"), mnav = document.getElementById("mnav");
  const setMenu = (open) => {
    mb.setAttribute("aria-expanded", String(open));
    mnav.classList.toggle("open", open);
    mb.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
    const d = window.DICT[F.state.lang];
    mb.setAttribute("aria-label", open ? d.menu_close : d.menu_open);
  };
  mb.addEventListener("click", () => setMenu(mb.getAttribute("aria-expanded") !== "true"), { signal });
  mnav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); }, { signal });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mb.getAttribute("aria-expanded") === "true") { setMenu(false); mb.focus(); } }, { signal });


  /* problem: the scattered tools drift in, then the four gains rise on first view */
  const prob = document.getElementById("problema");
  if (!reduce && "IntersectionObserver" in window) {
    prob.classList.add("pre");
    const io = watch(new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); later(() => prob.classList.remove("pre"), 150); }
    }, { threshold: .3 }));
    io.observe(prob.querySelector(".ba"));
  }

  /* how it works: the path draws itself and the cards rise in order on first view */
  const how = document.getElementById("como");
  if (!reduce && "IntersectionObserver" in window) {
    how.classList.add("pre");
    const io2 = watch(new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io2.disconnect(); later(() => how.classList.remove("pre"), 120); }
    }, { threshold: .25 }));
    io2.observe(wf);
  }


  F.init(signal);

  /* product views are rendered at app width and scaled to their box */
  const fitTo = (box, win, W) => {
    const fit = () => {
      const w = typeof W === "function" ? W() : W;
      win.style.width = w + "px";
      const k = box.clientWidth / w;
      win.style.transform = "scale(" + k + ")";
      box.style.height = Math.ceil(win.offsetHeight * k) + "px";
    };
    watch(new ResizeObserver(fit)).observe(box);
    watch(new ResizeObserver(fit)).observe(win);
    fit();
  };
  fitTo(document.querySelector(".app"), document.querySelector(".app .win"), () => (window.matchMedia("(max-width: 600px)").matches ? 560 : 760));
  const lscr = document.querySelector(".lscreen"), lwin = document.getElementById("lap-win");
  const fitLap = () => { lwin.style.width = "760px"; lwin.style.transform = "scale(" + lscr.clientWidth / 760 + ")"; };
  watch(new ResizeObserver(fitLap)).observe(lscr);
  fitLap();
  const screen = document.querySelector(".screen"), pm = screen.querySelector(".pm");
  const fitPhone = () => { pm.style.transform = "scale(" + screen.clientWidth / 390 + ")"; };
  watch(new ResizeObserver(fitPhone)).observe(screen);
  window.addEventListener("resize", fitPhone, { signal });
  fitPhone();

  /* hero: a job is completed and the client's phone lights up with the alert (final state is the default) */
  if (!reduce) {
    const phone = document.getElementById("hero-phone");
    phone.classList.add("wait");
    later(() => { heroDone = true; render(); }, 1300);
    later(() => phone.classList.remove("wait"), 1800);
  }
}
