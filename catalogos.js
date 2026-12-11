/* =====================================================================
   Shinigamis & Hollows — catalogos.js
   Liga a ficha aos catálogos do Compêndio. O index.html publica os dados em
   window.SH_DADOS (TR, GRUPOS_TR, AN, GI, FB, HADO, BAKUDO, KAIDO, kidoCost).
   Aqui cada catálogo vira um "adaptador" com a mesma forma, e o seletor
   (janela com busca e filtros) funciona igual para todos.
   A ficha guarda só o número da entrada (+ uma anotação). Nome, efeito e
   descrição vêm sempre do catálogo, então uma correção no Compêndio chega
   a todas as fichas.
   Para ligar mais um catálogo: acrescente um adaptador em CATS e a chave
   em f.cat (fichas.js).
   ===================================================================== */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(t) { return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function pad3(n) { return ("00" + n).slice(-3); }
  function dados() { return window.SH_DADOS || {}; }
  function ico(fn) { try { return fn() || ""; } catch (e) { return ""; } }
  function num(v) { var n = parseInt(v, 10); return isNaN(n) ? 0 : n; }

  /* ---------- adaptadores ---------- */
  /* linha normalizada: { i, nome, sub, tags[], efeito, desc, extra, f1, f2, icone, cor } */
  var RCOR = { "Comum": "#b8c4d6", "Incomum": "#7dffc4", "Rara": "#5cc8ff", "Épica": "#b98aff", "Lendária": "#ffd633" };
  var GCOR = { "Ofensiva": "#ff6b6b", "Defensiva": "#5cc8ff", "Restritiva": "#b98aff", "Utilitária": "#ffd633", "Suporte": "#7dffc4" };
  var FBCOR = { "I": "#b8c4d6", "II": "#7dffc4", "III": "#5cc8ff", "IV": "#b98aff", "V": "#ffd633" };
  var FBCUSTO = { I: 10, II: 35, III: 75, IV: 140, V: 250 };

  var CATS = {
    tr: {
      titulo: "Características Hollow", um: "característica", rec: 2,
      dica: "Cada Hollow tem 2 características raciais, sorteadas em 1d250 no catálogo. O sorteio é sem repetição.",
      f1: "Grupo", f2: null, sortear: true, prefixo: "#",
      linhas: function () {
        var d = dados(), G = d.GRUPOS_TR || [];
        return (d.TR || []).map(function (t) {
          return { i: t[0], nome: t[1], sub: G[t[3]] || "", tags: [], efeito: t[2], desc: t[4], f1: G[t[3]] || "",
            icone: ico(function () { return SH_ICO.tr(t[3], t[1]); }) };
        });
      }
    },
    an: {
      titulo: "Anomalias Quincy", um: "anomalia", rec: 1,
      dica: "Só o Quincy de natureza Anômala tem anomalia (a Ordinária não tem). Quantidade no sorteio: 85% uma, 13% duas, 2% três. Raridade: 45% Comum, 30% Incomum, 15% Rara, 8% Épica, 2% Lendária, sem duplicatas.",
      f1: "Raridade", f2: "Origem", sortear: true, prefixo: "#",
      linhas: function () {
        return (dados().AN || []).map(function (a) {
          return { i: a[0], nome: a[1], sub: a[2], tags: [a[7] === "A definir" ? "potencial a definir" : "potencial " + a[7] + (a[8] ? " até " + a[8] : "")],
            efeito: a[5], desc: a[4], extra: a[6] ? "Complemento proposto: " + a[6] : "",
            f1: a[2], f2: a[3] === "Recuperada" ? "Recuperada do manual" : "Reconstruída (proposta)", cor: RCOR[a[2]],
            icone: ico(function () { return SH_ICO.an(a[2]); }) };
        });
      }
    },
    gi: {
      titulo: "Gintō", um: "Gintō", rec: null,
      dica: "Técnicas de Gintō aprendidas. Os tubos disponíveis ficam no bloco Gintō, acima.",
      f1: "Categoria", f2: "Poder", sortear: false, prefixo: "#",
      linhas: function () {
        return (dados().GI || []).map(function (g) {
          return { i: g[0], nome: g[1], sub: g[3] + " · " + g[2], tags: ["Poder " + g[6], "Complexidade " + g[7], g[8], g[9] + " de energia", g[10] + (g[10] === 1 ? " tubo" : " tubos"), g[11], g[12]].filter(Boolean),
            efeito: g[5], desc: "", f1: g[3], f2: "Poder " + g[6], cor: GCOR[g[3]],
            icone: ico(function () { return SH_ICO.gi(g[3], g[6], g[0]); }) };
        });
      }
    },
    fb: {
      titulo: "Técnicas Fullbring", um: "técnica", rec: null,
      dica: "As 150 técnicas do catálogo Fullbringer. Os custos de Reiatsu seguem o grau: I = 10, II = 35, III = 75, IV = 140, V = 250.",
      f1: "Grau", f2: "Categoria", sortear: false, prefixo: "#",
      linhas: function () {
        return (dados().FB || []).map(function (t) {
          return { i: t[0], nome: t[1], sub: "Grau " + t[3] + " · " + t[4], tags: ["Custo " + FBCUSTO[t[3]] + " Reiatsu"],
            efeito: t[2], desc: t[5], f1: "Grau " + t[3], f2: t[4], cor: FBCOR[t[3]],
            icone: ico(function () { return SH_ICO.fb(t[4], t[3]); }) };
        });
      }
    },
    hado: {
      titulo: "Hadō", um: "Hadō", rec: null, dica: "Feitiços de ataque do Kidō (1 a 99).", f1: "Origem", f2: "Poder", sortear: false, prefixo: "Nº ",
      linhas: function () {
        var d = dados(), X = d.HADOX || [], C = d.kidoCost;
        return (d.HADO || []).map(function (h) {
          var x = X[h[0] - 1] || [];
          return { i: h[0], nome: h[1], sub: h[2] + " · " + h[5], tags: ["Poder " + h[3], "Complexidade " + h[4]].concat(C ? ["Custo " + ico(function () { return C(h[3], h[4]); }) + " Reiatsu"] : []),
            efeito: x[1] ? "Tipo: " + x[1] : "", desc: h[6], f1: h[2], f2: "Poder " + h[3],
            icone: ico(function () { return KIDO.icon("hado", h[0], x[1]); }) };
        });
      }
    },
    bakudo: {
      titulo: "Bakudō", um: "Bakudō", rec: null, dica: "Feitiços de contenção e defesa do Kidō (1 a 99).", f1: "Origem", f2: "Poder", sortear: false, prefixo: "Nº ",
      linhas: function () {
        var d = dados(), C = d.kidoCost;
        return (d.BAKUDO || []).map(function (b) {
          return { i: b[0], nome: b[1], sub: b[2] + " · " + b[6], tags: ["Poder " + b[3], "Complexidade " + b[4], b[5]].concat(C ? ["Custo " + ico(function () { return C(b[3], b[4]); }) + " Reiatsu"] : []),
            efeito: "", desc: b[7], f1: b[2], f2: "Poder " + b[3],
            icone: ico(function () { return KIDO.icon("bakudo", b[0], b[6]); }) };
        });
      }
    },
    kaido: {
      titulo: "Kaidō", um: "Kaidō", rec: null, dica: "Feitiços de cura e fortalecimento do Kidō.", f1: "Categoria", f2: "Poder", sortear: false, prefixo: "Nº ",
      linhas: function () {
        var d = dados(), C = d.kidoCost;
        return (d.KAIDO || []).map(function (k) {
          var p = num(k["Poder"]), c = num(k["Complexidade"]);
          return { i: k.n, nome: k.nome, sub: String(k["Categoria"] || "").replace(/\.$/, "") + " · " + String(k["Classificação"] || "").replace(/\.$/, ""),
            tags: ["Poder " + p, "Complexidade " + c].concat(C && p && c ? ["Custo " + ico(function () { return C(p, c); }) + " Reiatsu"] : []),
            efeito: String(k["Subtítulo funcional"] || ""), desc: String(k["Descrição"] || ""),
            f1: String(k["Categoria"] || "").replace(/\.$/, ""), f2: "Poder " + p,
            icone: ico(function () { return KIDO.icon("kaido", k.n, k["Categoria"]); }) };
        });
      }
    }
  };
  var ORDEM = ["tr", "an", "gi", "fb", "hado", "bakudo", "kaido"];

  var cache = {};
  function linhas(k) {
    if (!CATS[k]) return [];
    var l = cache[k];
    if (l && l.length) return l;
    l = CATS[k].linhas();
    var m = {}; l.forEach(function (r) { m[r.i] = r; }); l.por = m;
    if (l.length) cache[k] = l;
    return l;
  }
  function achar(k, i) { var l = linhas(k); return l.por ? l.por[i] : null; }

  /* ---------- cartão de um item escolhido (dentro da ficha) ---------- */
  function cartao(k, it, idx) {
    var C = CATS[k], r = achar(k, it.i), p = "cat." + k + "." + idx + ".";
    if (!r) return '<article class="cat-it sem"><div class="cat-b"><span class="tag">' + esc(C.prefixo + (C.prefixo === "#" ? pad3(it.i) : it.i)) + '</span><h5>Entrada ' + esc(it.i) + '</h5><p class="fx-hint">Não achei essa entrada no catálogo carregado.</p></div>' +
      '<button type="button" class="fx-x" data-catdel="' + k + ":" + idx + '" aria-label="Remover">×</button></article>';
    return '<article class="cat-it" style="--c:' + (r.cor || "var(--blood)") + '">' +
      '<div class="cat-ic">' + r.icone + '</div>' +
      '<div class="cat-b"><span class="tag">' + esc(C.prefixo + (C.prefixo === "#" ? pad3(r.i) : r.i)) + (r.sub ? " · " + esc(r.sub) : "") + '</span>' +
      '<h5>' + esc(r.nome) + '</h5>' +
      (r.tags.length ? '<div class="cat-tags">' + r.tags.map(function (t) { return "<i>" + esc(t) + "</i>"; }).join("") + "</div>" : "") +
      (r.efeito ? '<p class="cat-ef">' + esc(r.efeito) + "</p>" : "") +
      ((r.desc || r.extra) ? '<details class="cat-d"><summary>Descrição completa</summary>' + (r.desc ? "<p>" + esc(r.desc) + "</p>" : "") + (r.extra ? '<p class="fx-hint">' + esc(r.extra) + "</p>" : "") + "</details>" : "") +
      '<label class="fx-f cat-n"><span>Anotação</span><input type="text" data-b="' + p + 'n" data-t="s" value="' + esc(it.n) + '" maxlength="300" placeholder="Seu uso, restrições, observações do mestre"></label></div>' +
      '<button type="button" class="fx-x" data-catdel="' + k + ":" + idx + '" aria-label="Remover ' + esc(r.nome) + '">×</button></article>';
  }
  function lista(k, f) {
    var a = (f.cat && f.cat[k]) || [];
    return a.length ? a.map(function (it, i) { return cartao(k, it, i); }).join("") : '<p class="fx-empty">Nada escolhido ainda. Use o catálogo ou o sorteio abaixo.</p>';
  }
  function contagem(k, f) {
    var C = CATS[k], n = ((f.cat && f.cat[k]) || []).length;
    return C.rec ? n + " de " + C.rec + (n === C.rec ? "" : n > C.rec ? " (acima do recomendado)" : " recomendadas") : String(n);
  }
  /* seção completa: usada por fichas.js dentro do complemento racial */
  function secao(k, f, extra) {
    var C = CATS[k], n = ((f.cat && f.cat[k]) || []).length;
    return '<section class="fx-sec" data-cat="' + k + '"><h4 class="st">' + esc(C.titulo) + ' <span class="badge ' + (C.rec && n > C.rec ? "b-todo" : "b-def") + '" id="fx-catn-' + k + '">' + esc(contagem(k, f)) + "</span></h4>" +
      '<div class="cat-list" id="fx-cat-' + k + '">' + lista(k, f) + "</div>" +
      '<div class="cat-bar fx-noprint"><button type="button" class="go alt" data-catadd="' + k + '">+ Escolher no catálogo</button>' +
      (C.sortear ? '<button type="button" class="go alt" data-catroll="' + k + '">🎲 Sortear</button>' : "") + "</div>" +
      '<p class="fx-hint">' + esc(C.dica) + "</p>" + (extra || "") + "</section>";
  }
  function redesenhar(k, f) {
    var a = $("fx-cat-" + k); if (a) a.innerHTML = lista(k, f);
    var b = $("fx-catn-" + k); if (b) { b.textContent = contagem(k, f); b.className = "badge " + (CATS[k].rec && ((f.cat[k] || []).length > CATS[k].rec) ? "b-todo" : "b-def"); }
  }
  function texto(k, f) {
    var a = (f.cat && f.cat[k]) || [];
    if (!a.length) return "➤ N/A";
    return a.map(function (it) {
      var r = achar(k, it.i), C = CATS[k];
      if (!r) return "➤ " + C.prefixo + it.i;
      return "➤ " + C.prefixo + (C.prefixo === "#" ? pad3(r.i) : r.i) + " " + r.nome + (r.sub ? " (" + r.sub + ")" : "") + (r.efeito ? " — " + r.efeito : "") + (it.n ? " [" + it.n + "]" : "");
    }).join("\n");
  }

  /* ---------- sorteio ---------- */
  function ri(n) { return Math.floor(Math.random() * n); }
  function tem(f, k, i) { return ((f.cat && f.cat[k]) || []).some(function (x) { return x.i === i; }); }
  function sortear(k, f) {
    var l = linhas(k), pool = l.filter(function (r) { return !tem(f, k, r.i); });
    if (!pool.length) return null;
    if (k === "an") {                       /* raridade ponderada: 45/30/15/8/2 */
      var d = ri(100) + 1, rar = d <= 45 ? "Comum" : d <= 75 ? "Incomum" : d <= 90 ? "Rara" : d <= 98 ? "Épica" : "Lendária";
      var p2 = pool.filter(function (r) { return r.f1 === rar; });
      if (p2.length) pool = p2;
    }
    return pool[ri(pool.length)];
  }

  /* ---------- janela do seletor ---------- */
  var modal = null, est = null;
  function fechar() { if (!modal) return; modal._casca.remove(); modal = null; est = null; document.removeEventListener("keydown", tecla); document.documentElement.classList.remove("fx-trava"); if (est0 && est0.onFechar) est0.onFechar(); est0 = null; }
  var est0 = null;
  function tecla(e) { if (e.key === "Escape") fechar(); }
  function opcoes(l, fn) { var s = {}, o = []; l.forEach(function (r) { var v = fn(r); if (v && !s[v]) { s[v] = 1; o.push(v); } }); return o; }
  function abrir(k, f, cb) {
    var C = CATS[k], l = linhas(k);
    est0 = cb || {};
    fechar0();
    est = { k: k, f: f, q: "", a: "", b: "", ate: 40, cb: cb || {} };
    /* o CSS da ficha só vale dentro de .fxs, então a janela leva um invólucro .fxs */
    var casca = document.createElement("div"); casca.className = "fxs";
    var tema = document.querySelector("#p-ficha"); if (tema && tema.getAttribute("data-tema")) casca.setAttribute("data-tema", tema.getAttribute("data-tema"));
    modal = document.createElement("div"); modal.className = "cat-wrap"; casca.appendChild(modal); modal._casca = casca;
    var oa = C.f1 ? opcoes(l, function (r) { return r.f1; }) : [], ob = C.f2 ? opcoes(l, function (r) { return r.f2; }) : [];
    modal.innerHTML = '<div class="cat-m" role="dialog" aria-modal="true" aria-label="' + esc(C.titulo) + '">' +
      '<header class="cat-mh"><h3>' + esc(C.titulo) + '</h3><button type="button" class="fx-x" data-cx="fechar" aria-label="Fechar">×</button></header>' +
      '<div class="cat-mt"><label class="fx-f cat-q"><span>Buscar</span><input type="search" id="catQ" placeholder="Nome, efeito ou descrição" autocomplete="off"></label>' +
      (C.f1 ? '<label class="fx-f"><span>' + esc(C.f1) + '</span><select id="catA"><option value="">Todos</option>' + oa.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("") + "</select></label>" : "") +
      (C.f2 ? '<label class="fx-f"><span>' + esc(C.f2) + '</span><select id="catB"><option value="">Todos</option>' + ob.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("") + "</select></label>" : "") +
      "</div>" +
      '<div class="cat-ms"><span id="catCnt"></span>' + (C.sortear ? '<button type="button" class="go alt" data-cx="sorteio">🎲 Sortear um</button>' : "") + "</div>" +
      '<div class="cat-mr" id="catRes"></div>' +
      '<footer class="cat-mf"><button type="button" class="go" data-cx="fechar">Concluir</button></footer></div>';
    document.body.appendChild(casca);
    document.documentElement.classList.add("fx-trava");
    document.addEventListener("keydown", tecla);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) { fechar(); return; }
      var b = e.target.closest("button"); if (!b) return;
      var x = b.getAttribute("data-cx");
      if (x === "fechar") fechar();
      else if (x === "mais") { est.ate += 40; desenhar(); }
      else if (x === "sorteio") { var r = sortear(est.k, est.f); if (r) { alternar(r.i, true); desenhar(); var el = modal.querySelector('[data-i="' + r.i + '"]'); if (el) el.scrollIntoView({ block: "center" }); } else if (est.cb.aviso) est.cb.aviso("Todas as entradas já foram escolhidas."); }
      else if (b.hasAttribute("data-pick")) { alternar(parseInt(b.getAttribute("data-pick"), 10)); desenhar(true); }
    });
    var t; modal.querySelector("#catQ").addEventListener("input", function (e) { var v = e.target.value; clearTimeout(t); t = setTimeout(function () { est.q = norm(v.trim()); est.ate = 40; desenhar(); }, 120); });
    if ($("catA")) $("catA").addEventListener("change", function (e) { est.a = e.target.value; est.ate = 40; desenhar(); });
    if ($("catB")) $("catB").addEventListener("change", function (e) { est.b = e.target.value; est.ate = 40; desenhar(); });
    desenhar();
    setTimeout(function () { var q = $("catQ"); if (q && !window.matchMedia("(hover:none)").matches) q.focus(); }, 30);
  }
  function fechar0() { if (modal) { modal._casca.remove(); modal = null; document.removeEventListener("keydown", tecla); } }
  function alternar(i, soAdd) {
    var f = est.f, k = est.k, a = f.cat[k], j = -1;
    a.forEach(function (x, n) { if (x.i === i) j = n; });
    if (j > -1) { if (soAdd) return; a.splice(j, 1); } else { if (a.length >= 80) { if (est.cb.aviso) est.cb.aviso("Limite de 80 entradas."); return; } a.push({ i: i, n: "" }); }
    if (est.cb.mudou) est.cb.mudou(k);
  }
  function desenhar(manter) {
    if (!modal) return;
    var C = CATS[est.k], l = linhas(est.k), box = $("catRes"), st = box.scrollTop;
    if (!l.length) { box.innerHTML = '<p class="fx-empty">O catálogo ainda não carregou. Abra o Compêndio por inteiro (recarregue a página) e tente de novo.</p>'; $("catCnt").textContent = ""; return; }
    var r = l.filter(function (x) {
      return (!est.a || x.f1 === est.a) && (!est.b || x.f2 === est.b) &&
        (!est.q || norm(x.nome + " " + x.efeito + " " + x.desc + " " + x.sub + " " + x.i).indexOf(est.q) > -1);
    });
    $("catCnt").textContent = r.length + " de " + l.length + " · " + (est.f.cat[est.k] || []).length + " na ficha";
    box.innerHTML = r.slice(0, est.ate).map(function (x) {
      var on = tem(est.f, est.k, x.i);
      return '<article class="cat-r' + (on ? " on" : "") + '" data-i="' + x.i + '" style="--c:' + (x.cor || "var(--blood)") + '"><div class="cat-ic">' + x.icone + '</div><div class="cat-b">' +
        '<span class="tag">' + esc(C.prefixo + (C.prefixo === "#" ? pad3(x.i) : x.i)) + (x.sub ? " · " + esc(x.sub) : "") + "</span><h5>" + esc(x.nome) + "</h5>" +
        (x.tags.length ? '<div class="cat-tags">' + x.tags.map(function (t) { return "<i>" + esc(t) + "</i>"; }).join("") + "</div>" : "") +
        (x.efeito ? '<p class="cat-ef">' + esc(x.efeito) + "</p>" : "") +
        ((x.desc || x.extra) ? '<details class="cat-d"><summary>Descrição completa</summary>' + (x.desc ? "<p>" + esc(x.desc) + "</p>" : "") + (x.extra ? '<p class="fx-hint">' + esc(x.extra) + "</p>" : "") + "</details>" : "") +
        '</div><button type="button" class="go' + (on ? " alt" : "") + ' cat-pk" data-pick="' + x.i + '" aria-pressed="' + on + '">' + (on ? "✓ Na ficha" : "Adicionar") + "</button></article>";
    }).join("") + (r.length > est.ate ? '<button type="button" class="go alt cat-mais" data-cx="mais">Mostrar mais (' + (r.length - est.ate) + ")</button>" : "") + (!r.length ? '<p class="fx-empty">Nada encontrado com esses filtros.</p>' : "");
    if (manter) box.scrollTop = st;
  }

  window.SHCat = { CATS: CATS, ORDEM: ORDEM, linhas: linhas, achar: achar, secao: secao, lista: lista, redesenhar: redesenhar, texto: texto, sortear: sortear, abrir: abrir, fechar: fechar, tem: tem, limpar: function () { cache = {}; } };
})();
