(function () {
  "use strict";
  var D = window.UIFCE, SW = window.UIFCE_SOFTWARE || [];
  var KEY = "uifce-contenido-monitores-v3";
  var $ = function (id) { return document.getElementById(id); };

  // ---------- Estado persistente ----------
  var state = load();
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.items)) { s.areas = s.areas || {}; return s; }
    } catch (e) {}
    return { items: seedItems(), areas: {} };
  }
  function seedItems() { return (D.seed || []).map(function (x) { var o = Object.assign({}, x); o.id = uid(); return o; }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  // ---------- Utilidades ----------
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function opt(v, l) { return el("option", { value: v, text: l }); }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function monitor(id) { return byId(D.monitors, id); }
  function type(id) { return byId(D.types, id); }
  function service(id) { return byId(D.services, id); }
  function areaOf(m) { return state.areas[m.id] || m.area; }
  function shortName(n) { var p = n.split(" "); return p.length > 3 ? p[0] + " " + p[p.length - 2] : n; }
  function today() { return new Date().toISOString().slice(0, 10); }
  function openCount(mid) { return state.items.filter(function (i) { return i.monitorId === mid && i.status !== "publicado"; }).length; }
  var toastT;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2600); }
  function say(msg) { $("bubble").textContent = msg; }
  function scrollTo(id) { $(id).scrollIntoView(); }

  // ---------- Catálogo unificado ----------
  var catalog = [];
  SW.forEach(function (s) { catalog.push({ kind: "apoyo", name: s.name, area: s.area, sw: s }); });
  D.courses.forEach(function (c) { catalog.push({ kind: "curso", name: c.name, area: c.area, course: c }); });
  function pieces(kind, name) { return state.items.filter(function (i) { return i.service === kind && i.topic === name; }); }
  function findCat(kind, name) { return catalog.filter(function (c) { return c.kind === kind && c.name === name; })[0]; }

  var GENERAL = ["General UIFCE", "Uifcito, la mascota", "Equipo de monitores", "Cómo solicitar un apoyo académico", "Cómo inscribirte a un curso libre"];

  // ---------- Autocompletar guion ----------
  function autofill(kind, topic, typeId) {
    var out = { title: "", hook: "", why: "", cta: "", notes: "", hint: "" };
    var L = D.links;
    if (kind === "apoyo") {
      var sw = (findCat("apoyo", topic) || {}).sw; if (!sw) return out;
      var hooks = {
        sabias: "¿Sabías que en la UIFCE ofrecemos apoyo académico en " + topic + "?",
        hacks: topic + ": un truco en 30 segundos",
        tutorial: "Aprende lo básico de " + topic + " en 45 segundos",
        convocatoria: "¿Das clase en la FCE? Pide tu apoyo en " + topic,
        curiosidades: "Lo que no sabías de " + topic + " en la UIFCE"
      };
      out.hook = hooks[typeId]; out.title = out.hook;
      out.why = sw.aporte + " Lo solicitan profesores y administrativos de la FCE.";
      out.cta = "Solicítalo en el formulario de Apoyos Académicos, con dos semanas de anticipación.";
      out.notes = "Qué es: " + sw.desc + " Temas: " + sw.temas.join(", ") + ". Sesiones sugeridas: " + sw.sesiones + ".";
      out.hint = "Apoyo dirigido a profesores y administrativos. Temas: " + sw.temas.join(" · ") + ".";
    } else if (kind === "curso") {
      var c = (findCat("curso", topic) || {}).course; if (!c) return out;
            var h2 = {
        sabias: "¿Sabías que la UIFCE tiene un curso libre de " + topic + "?",
        hacks: topic + ": un truco en 30 segundos",
        tutorial: "Adelanto del curso libre de " + topic + " en 45 segundos",
        convocatoria: "Así te inscribes al curso libre de " + topic,
        curiosidades: "Así es el curso libre de " + topic + " en la UIFCE"
      };
      out.hook = h2[typeId]; out.title = out.hook;
      out.why = c.desc || D.courseWhy[c.area];
      out.cta = "Inscríbete en el formulario de cursos libres de la UIFCE.";
      out.notes = "Área: " + c.area + ". Nivel: " + c.level + ". Prerrequisito: " + (c.prereq || "consultar en el mapa de rutas") + ".";;
      out.hint = "Curso libre para estudiantes. Nivel " + c.level + (c.prereq ? " · Prerrequisito: " + c.prereq : "") +
        (c.monitor ? " · Dictado por " + shortName(monitor(c.monitor).name) + "." : ".");
      out.monitor = c.monitor || "";
    } else if (kind === "participar") {
      var h = D.howto.filter(function (x) { return x.name === topic; })[0]; if (!h) return out;
      var hk = {
        inscribirse: "¿Quieres un curso libre de la UIFCE? Así te inscribes",
        solicitar: "¿Das clase en la FCE? Así pides un apoyo académico a la UIFCE",
        rutas: "¿Por dónde empezar con los cursos libres de la UIFCE?",
        certificado: "Tu certificado de curso libre UIFCE, directo a LinkedIn"
      };
      out.hook = hk[h.id]; out.title = out.hook;
      out.why = h.note;
      out.cta = h.id === "solicitar" ? "Solicítalo en el formulario de Apoyos Académicos, con dos semanas de anticipación." :
        h.id === "certificado" ? "Ingresa al aplicativo de cursos libres con tu correo institucional." :
        "Inscríbete en el formulario de cursos libres de la UIFCE.";
      out.hint = h.note;
    } else {
      out.hook = type(typeId).id === "curiosidades" ? "¿Sabías esto de la UIFCE?" : "¿Sabías que la UIFCE puede ayudarte con esto?";
      out.title = topic;
      out.why = "";
      out.cta = "Escríbenos a " + L.contacto + " o pasa por la oficina de la UIFCE (Edificio 310).";
    }
    return out;
  }

  // ---------- Formulario ----------
  var fService = $("f-service"), fTopic = $("f-topic"), fType = $("f-type"), fFormat = $("f-format"), fMonitor = $("f-monitor"), fStatus = $("f-status");

  function groupBy(list, key) { var m = {}; list.forEach(function (x) { (m[x[key]] = m[x[key]] || []).push(x); }); return m; }
  function fillTopics(kind, keep) {
    fTopic.textContent = "";
    if (kind === "apoyo" || kind === "curso") {
      var g = groupBy(catalog.filter(function (c) { return c.kind === kind; }), "area");
      Object.keys(g).forEach(function (a) {
        var og = el("optgroup", { label: a });
        g[a].forEach(function (c) { og.appendChild(opt(c.name, c.name)); });
        fTopic.appendChild(og);
      });
    } else if (kind === "participar") {
      D.howto.forEach(function (h) { fTopic.appendChild(opt(h.name, h.name)); });
    } else {
      GENERAL.forEach(function (g) { fTopic.appendChild(opt(g, g)); });
    }
    if (keep) fTopic.value = keep;
  }
  function fillFormats(keep) {
    var t = type(fType.value);
    fFormat.textContent = "";
    t.formats.forEach(function (f) { fFormat.appendChild(opt(f, f)); });
    if (keep && t.formats.indexOf(keep) > -1) fFormat.value = keep;
  }
  function initSelects() {
    D.services.forEach(function (s) { fService.appendChild(opt(s.id, s.name)); });
    D.types.forEach(function (t) { fType.appendChild(opt(t.id, t.name)); });
    D.statuses.forEach(function (s) { fStatus.appendChild(opt(s.id, s.name)); });
    fMonitor.appendChild(opt("", "— Sin asignar —"));
    D.monitors.forEach(function (m) { fMonitor.appendChild(opt(m.id, m.name)); });
    var fm = $("flt-monitor"); fm.appendChild(opt("", "Todos")); fm.appendChild(opt("none", "Sin asignar"));
    D.monitors.forEach(function (m) { fm.appendChild(opt(m.id, m.name)); });
    var ft = $("flt-type"); ft.appendChild(opt("", "Todas"));
    D.types.forEach(function (t) { ft.appendChild(opt(t.id, t.name)); });
  }

  function applyAutofill(force) {
    var a = autofill(fService.value, fTopic.value, fType.value);
    function put(id, v) { var n = $(id); if (force || !n.value.trim()) n.value = v || ""; }
    put("f-title", a.title); put("f-hook", a.hook); put("f-why", a.why); put("f-cta", a.cta); put("f-notes", a.notes);
    $("f-hint").textContent = a.hint || "";
    if (a.monitor && !fMonitor.value) { fMonitor.value = a.monitor; $("f-hint").textContent += " Monitor sugerido: quien dictó el curso."; }
  }
  fService.addEventListener("change", function () { fillTopics(fService.value); applyAutofill(true); });
  fTopic.addEventListener("change", function () { applyAutofill(true); });
  fType.addEventListener("change", function () { fillFormats(); applyAutofill(true); });
  $("f-auto").addEventListener("click", function () { applyAutofill(true); toast("Guion base cargado desde el catálogo"); });

  function resetForm() {
    $("form").reset(); $("f-id").value = "";
    fService.value = "apoyo"; fillTopics("apoyo");
    fType.value = "sabias"; fillFormats();
    fStatus.value = "idea"; fMonitor.value = "";
    $("f-hint").textContent = "";
    $("f-submit").textContent = "Guardar asignación"; $("f-cancel").hidden = true;
    applyAutofill(true);
  }
  $("f-cancel").addEventListener("click", resetForm);

  // Prellena el formulario desde otra sección (catálogo, cómo participar) y baja a él.
  function prefill(kind, topic, typeId, over) {
    resetForm();
    fService.value = kind; fillTopics(kind, topic);
    fType.value = typeId; fillFormats();
    applyAutofill(true);
    if (over) Object.keys(over).forEach(function (k) { $(k).value = over[k]; });
    scrollTo("asignar"); fMonitor.focus();
  }

  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var id = $("f-id").value;
    var item = {
      id: id || uid(), service: fService.value, topic: fTopic.value, type: fType.value, format: fFormat.value,
      monitorId: fMonitor.value, title: $("f-title").value.trim(), hook: $("f-hook").value.trim(), why: $("f-why").value.trim(),
      cta: $("f-cta").value.trim(), due: $("f-due").value, status: fStatus.value, notes: $("f-notes").value.trim()
    };
    if (!item.title) return;
    if (!item.monitorId && item.status !== "idea") item.status = "idea";
    if (id) { state.items = state.items.map(function (i) { return i.id === id ? item : i; }); toast("Asignación actualizada"); }
    else {
      state.items.push(item);
      var m = monitor(item.monitorId);
      toast(m ? "Asignada a " + shortName(m.name) : "Idea guardada sin monitor");
      say(m ? "¡Listo! " + shortName(m.name) + " ya tiene una pieza de " + item.topic + "." : "Idea guardada. Falta asignarle un monitor.");
    }
    save(); resetForm(); render();
  });

  function editItem(item) {
    $("f-id").value = item.id;
    fService.value = item.service; fillTopics(item.service, item.topic);
    fType.value = item.type; fillFormats(item.format);
    fMonitor.value = item.monitorId; fStatus.value = item.status;
    $("f-title").value = item.title; $("f-hook").value = item.hook || ""; $("f-why").value = item.why || "";
    $("f-cta").value = item.cta || ""; $("f-due").value = item.due || ""; $("f-notes").value = item.notes || "";
    $("f-hint").textContent = "";
    $("f-submit").textContent = "Actualizar asignación"; $("f-cancel").hidden = false;
    scrollTo("asignar"); $("f-title").focus();
  }

  // ---------- Filtros ----------
  var activeType = "";
  function matches(i) {
    if (activeType && i.type !== activeType) return false;
    var ft = $("flt-type").value; if (ft && i.type !== ft) return false;
    var fm = $("flt-monitor").value;
    if (fm === "none" && i.monitorId) return false;
    if (fm && fm !== "none" && i.monitorId !== fm) return false;
    var q = $("flt-q").value.trim().toLowerCase();
    if (q && (i.title + " " + i.topic + " " + (i.hook || "")).toLowerCase().indexOf(q) < 0) return false;
    return true;
  }

  // ---------- Render ----------
  function renderStats() {
    var total = state.items.length;
    var done = state.items.filter(function (i) { return i.status === "publicado"; }).length;
    var uncovered = catalog.filter(function (c) { return !pieces(c.kind, c.name).length; }).length;
    var withWork = D.monitors.filter(function (m) { return state.items.some(function (i) { return i.monitorId === m.id; }); }).length;
    var data = [[total, "Piezas planeadas"], [done, "Publicadas"], [uncovered + "/" + catalog.length, "Software y cursos sin video"], [withWork + "/" + D.monitors.length, "Monitores con tarea"]];
    var box = $("stats"); box.textContent = "";
    data.forEach(function (d) { box.appendChild(el("div", { class: "stat" }, [el("span", { class: "n", text: String(d[0]) }), el("span", { class: "l", text: d[1] })])); });
  }

  function renderTypes() {
    var box = $("types"); box.textContent = "";
    D.types.forEach(function (t) {
      var n = state.items.filter(function (i) { return i.type === t.id; }).length;
      box.appendChild(el("button", { type: "button", class: "type", "aria-pressed": String(activeType === t.id),
        onclick: function () { activeType = activeType === t.id ? "" : t.id; render(); if (activeType) scrollTo("tablero"); } }, [
        el("span", { class: "ic", text: t.icon, "aria-hidden": "true" }),
        el("h3", { text: t.name }), el("p", { text: t.desc }),
        el("span", { class: "cnt", text: n + (n === 1 ? " pieza" : " piezas") })
      ]));
    });
  }

  function renderHowto() {
    var box = $("launches"); box.textContent = "";
    D.howto.forEach(function (h) {
      var n = pieces("participar", h.name).length;
      box.appendChild(el("article", { class: "launch" }, [
        el("h3", { text: h.name }),
        el("p", { text: h.note }),
        el("div", { class: "row" }, [
          el("span", { class: "cnt", text: n + (n === 1 ? " pieza" : " piezas") }),
          el("button", { type: "button", class: "btn sm primary", text: "Crear pieza", onclick: function () { prefill("participar", h.name, "convocatoria"); } })
        ])
      ]));
    });
  }

  function renderCatalog() {
    var box = $("cat"); box.textContent = "";
    var sv = $("cat-service").value, cov = $("cat-cov").value, q = $("cat-q").value.trim().toLowerCase();
    var list = catalog.filter(function (c) {
      var n = pieces(c.kind, c.name).length;
      if (sv && c.kind !== sv) return false;
      if (cov === "sin" && n) return false;
      if (cov === "con" && !n) return false;
      if (q && (c.name + " " + c.area).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    $("cat-count").textContent = list.length + " de " + catalog.length + " en pantalla";
    list.forEach(function (c) {
      var n = pieces(c.kind, c.name).length;
      var tags = [el("span", { class: "pill " + (c.kind === "apoyo" ? "t-audiovisual" : "t-informativo"), text: c.kind === "apoyo" ? "Apoyo" : "Curso libre" })];
      box.appendChild(el("div", { class: "item" + (n ? "" : " empty-cov") }, [
        el("div", { class: "meta" }, tags),
        el("h4", { text: c.name }),
        el("small", { text: c.area }),
        el("div", { class: "row" }, [
          el("span", { class: "cnt", text: n + (n === 1 ? " pieza" : " piezas") }),
          el("button", { type: "button", class: "btn sm primary", text: "Crear pieza", onclick: function () { prefill(c.kind, c.name, "sabias"); } })
        ])
      ]));
    });
  }

  function script_(i) {
    var m = monitor(i.monitorId);
    return ["TÍTULO: " + i.title, "FORMATO: " + i.format + " · Monitor: " + (m ? m.name : "sin asignar"),
      "0–3 s · GANCHO: " + (i.hook || ""), "3–15 s · QUÉ ES: " + (i.notes || ""),
      "15–30 s · POR QUÉ IMPORTA EN LA FCE: " + (i.why || ""), "30–40 s · LLAMADO A LA ACCIÓN: " + (i.cta || "")].join("\n");
  }
  function copy(text) {
    function fallback() {
      var t = el("textarea", { style: "position:fixed;opacity:0" }); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); toast("Guion copiado"); } catch (e) { toast("No se pudo copiar"); }
      t.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast("Guion copiado"); }, fallback);
    else fallback();
  }

  var BEATS = [["0–3 s", "Gancho", "hook"], ["3–15 s", "Qué es", "notes"], ["15–30 s", "Por qué importa en la FCE", "why"], ["30–40 s", "Llamado a la acción", "cta"]];
  var activeStatus = "";

  function card(i) {
    var m = monitor(i.monitorId), t = type(i.type), sv = service(i.service);
    var late = i.due && i.due < today() && i.status !== "publicado";
    var st = byId(D.statuses, i.status);
    var stSel = el("select", { "aria-label": "Estado de " + i.title, onchange: function (e) {
      if (!i.monitorId && e.target.value !== "idea") { toast("Asigna un monitor antes de avanzar"); e.target.value = i.status; return; }
      i.status = e.target.value; save(); render();
    } });
    D.statuses.forEach(function (s) { stSel.appendChild(opt(s.id, s.name)); });
    stSel.value = i.status;

    var beats = el("div", { class: "beats" });
    BEATS.forEach(function (b) {
      if (!i[b[2]]) return;
      beats.appendChild(el("div", { class: "beat" }, [
        el("span", { class: "bt" }, [el("b", { text: b[0] }), document.createTextNode(" · " + b[1])]),
        el("p", { text: i[b[2]] })
      ]));
    });
    var script = el("details", { class: "script" }, [el("summary", { text: "Ver guion" }), beats]);

    return el("article", { class: "gcard" }, [
      el("header", { class: "g-head" }, [
        el("span", { class: "pill t-" + i.type, text: t.name }),
        el("span", { class: "pill st-" + i.status, text: st ? st.name : i.status })
      ]),
      el("h4", { text: i.title }),
      el("div", { class: "g-meta" }, [
        el("span", { class: "who" + (m ? "" : " none"), text: m ? m.name : "Sin monitor" }),
        el("span", { text: (sv ? sv.name : "") + " · " + i.topic }),
        el("span", { text: i.format }),
        i.due ? el("span", { class: late ? "pill late" : "", text: (late ? "Vencida · " : "Entrega ") + i.due }) : null
      ]),
      script,
      el("footer", { class: "g-actions" }, [
        stSel,
        el("button", { type: "button", class: "btn sm", text: "Copiar guion", onclick: function () { copy(script_(i)); } }),
        el("button", { type: "button", class: "btn sm", text: "Editar", onclick: function () { editItem(i); } }),
        el("button", { type: "button", class: "btn sm ghost", text: "Borrar", onclick: function () {
          if (!confirm("¿Borrar “" + i.title + "”?")) return;
          state.items = state.items.filter(function (x) { return x.id !== i.id; }); save(); render();
        } })
      ])
    ]);
  }

  function renderBoard() {
    var shown = state.items.filter(matches);
    var chips = $("chips"); chips.textContent = "";
    [{ id: "", name: "Todos" }].concat(D.statuses).forEach(function (s) {
      var n = s.id ? shown.filter(function (i) { return i.status === s.id; }).length : shown.length;
      chips.appendChild(el("button", { type: "button", class: "chip", "aria-pressed": String(activeStatus === s.id),
        onclick: function () { activeStatus = s.id; renderBoard(); } }, [document.createTextNode(s.name + " "), el("span", { text: String(n) })]));
    });
    var box = $("board"); box.textContent = "";
    var list = shown.filter(function (i) { return !activeStatus || i.status === activeStatus; });
    if (!list.length) box.appendChild(el("p", { class: "empty", text: "No hay piezas con estos filtros." }));
    list.forEach(function (i) { box.appendChild(card(i)); });
  }

  function renderTeam() {
    var box = $("team"); box.textContent = "";
    var max = Math.max(3, Math.max.apply(null, D.monitors.map(function (m) { return openCount(m.id); })));
    D.monitors.forEach(function (m) {
      var all = state.items.filter(function (i) { return i.monitorId === m.id; }).length, open = openCount(m.id);
      var taught = D.courses.filter(function (c) { return c.monitor === m.id; }).map(function (c) { return c.name; });
      var sel = el("select", { "aria-label": "Área de " + m.name, onchange: function (e) { state.areas[m.id] = e.target.value; save(); } });
      D.areas.forEach(function (a) { sel.appendChild(opt(a, a)); });
      sel.value = areaOf(m);
      box.appendChild(el("div", { class: "member" }, [
        el("div", { class: "nm" }, [el("a", { href: m.link, target: "_blank", rel: "noopener", text: m.name })]),
        sel,
        el("div", { class: "bar", "aria-hidden": "true" }, [el("i", { style: "width:" + Math.round(open / max * 100) + "%" })]),
        el("small", { text: open + " en curso · " + all + " en total" }),
        taught.length ? el("small", { class: "taught", text: "Dictó: " + taught.join(", ") }) : null
      ]));
    });
  }

  function render() { renderStats(); renderTypes(); renderHowto(); renderCatalog(); renderBoard(); renderTeam(); }

  ["flt-monitor", "flt-type"].forEach(function (id) { $(id).addEventListener("change", renderBoard); });
  $("flt-q").addEventListener("input", renderBoard);
  ["cat-service", "cat-cov"].forEach(function (id) { $(id).addEventListener("change", renderCatalog); });
  $("cat-q").addEventListener("input", renderCatalog);

  // ---------- Exportar / importar ----------
  function download(name, mime, text) {
    var a = el("a", { href: URL.createObjectURL(new Blob([text], { type: mime })), download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  $("btn-json").addEventListener("click", function () { download("contenido-monitores-uifce.json", "application/json", JSON.stringify(state, null, 2)); });
  $("btn-csv").addEventListener("click", function () {
    function q(v) { v = String(v == null ? "" : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
    var rows = [["Monitor", "Área", "Línea", "Formato", "Servicio", "Tema", "Título", "Gancho", "Por qué importa en la FCE", "Llamado a la acción", "Entrega", "Estado", "Notas"]];
    state.items.forEach(function (i) {
      var m = monitor(i.monitorId), st = byId(D.statuses, i.status), sv = service(i.service);
      rows.push([m ? m.name : "Sin asignar", m ? areaOf(m) : "", type(i.type).name, i.format, sv ? sv.name : i.service, i.topic, i.title, i.hook, i.why, i.cta, i.due, st ? st.name : i.status, i.notes]);
    });
    download("contenido-monitores-uifce.csv", "text/csv;charset=utf-8", "﻿" + rows.map(function (r) { return r.map(q).join(","); }).join("\r\n"));
  });
  $("btn-seed").addEventListener("click", function () {
    var added = 0;
    seedItems().forEach(function (x) {
      var dup = state.items.some(function (i) { return i.monitorId === x.monitorId && i.topic === x.topic && i.service === x.service; });
      if (!dup) { state.items.push(x); added++; }
    });
    save(); render(); toast(added ? "Cargadas " + added + " asignaciones sugeridas" : "Ya están todas cargadas");
  });
  $("btn-import").addEventListener("click", function () { $("file-import").click(); });
  $("file-import").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var s = JSON.parse(r.result);
        if (!s || !Array.isArray(s.items)) throw new Error("formato");
        var okT = D.types.map(function (t) { return t.id; }), okS = D.statuses.map(function (x) { return x.id; }), okV = D.services.map(function (x) { return x.id; });
        function str(v, n) { return String(v == null ? "" : v).slice(0, n); }
        state = {
          areas: (s.areas && typeof s.areas === "object") ? s.areas : {},
          items: s.items.filter(function (i) { return i && okT.indexOf(i.type) > -1 && typeof i.title === "string"; }).map(function (i) {
            return { id: str(i.id || uid(), 40), service: okV.indexOf(i.service) > -1 ? i.service : "general", topic: str(i.topic || "General UIFCE", 120),
              type: i.type, format: str(i.format, 80), monitorId: monitor(i.monitorId) ? i.monitorId : "", title: str(i.title, 120),
              hook: str(i.hook, 160), why: str(i.why, 400), cta: str(i.cta, 200), due: str(i.due, 10),
              status: okS.indexOf(i.status) > -1 ? i.status : "idea", notes: str(i.notes, 400) };
          })
        };
        save(); render(); toast("Importadas " + state.items.length + " asignaciones");
      } catch (err) { toast("Archivo no válido"); }
      e.target.value = "";
    };
    r.readAsText(f);
  });

  initSelects(); resetForm(); render();
})();
