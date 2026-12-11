/* Exibe na ficha os parâmetros das mesmas tabelas usadas pelo Compêndio. */
(function () {
  "use strict";

  var fontes = {
    kido: ["kido", "Kidō: aprendizado e domínio"],
    qn: ["quincys", "Identidade e natureza"], reishi: ["quincys", "Absorção de Reishi"],
    arma: ["quincys", "Armamentos espirituais"], blut: ["quincys", "Blut Vene e Arterie"],
    anhaben: ["quincys", "Blut Anhaben"], hir: ["quincys", "Hirenkyaku"],
    ran: ["quincys", "Ransōtengai"], letzt: ["quincys", "Letzt Stil"],
    voll: ["quincys", "Vollständig"], skl: ["quincys", "Sklaverei"],
    ausw: ["quincys", "Auswählen"], schrift: ["quincys", "Schrift"],
    gin: ["quincys", "Gintō — fundamentos"],
    zan: ["shinigamis", "Vínculo, Shikai e Bankai"], liberacao: ["shinigamis", "Shikai e Bankai"],
    bankai: ["shinigamis", "Vínculo, Shikai e Bankai"], shin: ["shinigamis", "Gotei 13 e organizações"],
    vaiz: ["shinigamis", "Vaizards"], shunk: ["shinigamis", "Shunkō"],
    shinRac: ["shinigamis", "Habilidades raciais Shinigami"],
    holHab: ["hollows", "Habilidades Hollow e Ceros"], holConsumo: ["hollows", "Consumo de almas"],
    holCarac: ["hollows", "Aprimoramento das características"],
    arr: ["hollows", "Arrancars"], ress: ["hollows", "Progressão Hollow e Arrancar"],
    fb: ["fullbringers", "Fullbring e âncora"], fbProg: ["fullbringers", "Progressão"],
    fbTrans: ["fullbringers", "Transferência Anímica"], fbUso: ["fullbringers", "Resolução das técnicas Fullbring"]
  };

  function fonte(k) {
    var f = fontes[k];
    return f ? document.querySelector('#p-' + f[0] + ' > .blk[data-t="' + f[1] + '"]') : null;
  }

  function guia(k) {
    var original = fonte(k);
    if (!original) return "";
    var copia = original.cloneNode(true);
    copia.querySelectorAll(".ref, .tool, .gav-bar, script, button, input, select, textarea").forEach(function (el) { el.remove(); });
    copia.querySelectorAll("details.gav").forEach(function (el) {
      var corpo = el.querySelector(".gav-body");
      if (!corpo || !corpo.children.length) { el.remove(); return; }
      if (el.classList.contains("gav-tool")) { el.replaceWith.apply(el, Array.from(corpo.children)); return; }
    });
    copia.querySelectorAll("[id]").forEach(function (el) { el.removeAttribute("id"); });
    var titulo = copia.querySelector("h3");
    var estado = titulo ? Array.from(titulo.querySelectorAll(".badge")).map(function (b) { return b.outerHTML; }).join(" ") : "";
    if (titulo) titulo.remove();
    return '<details class="fx-regra"><summary>Regras do Compêndio ' + estado + '</summary><div class="fx-regra-corpo">' +
      copia.innerHTML + '</div></details>';
  }

  var tabelas = {};
  function tabela(k, indice) {
    var chave = k + ":" + indice;
    if (tabelas[chave]) return tabelas[chave];
    var bloco = fonte(k), el = bloco && bloco.querySelectorAll("table")[indice];
    return el ? (tabelas[chave] = Array.from(el.rows, function (r) {
      return Array.from(r.cells, function (c) { return c.textContent.trim(); });
    })) : [];
  }
  function valores(k, grau, indice) {
    var rows = tabela(k, indice || 0);
    if (!grau || !rows.length) return [];
    var cab = rows[0], coluna = cab.indexOf(grau);
    if (coluna > 0) return rows.slice(1).map(function (r) { return [r[0], r[coluna]]; });
    var linha = rows.slice(1).find(function (r) { return r[0] === grau; });
    return linha ? linha.slice(1).map(function (v, i) { return [cab[i + 1], v]; }) : [];
  }
  var fx = {
    arma: ["arma", "grauArma"], anhaben: ["anhaben", "grau"], hir: ["hir", "grau"],
    ran: ["ran", "grau"], letzt: ["letzt", "grau"], voll: ["voll", "grau"], skl: ["skl", "grau"], shunk: ["shunk", "grau"],
    gin: ["gin", "grau"], fb: ["fbProg", "dominio"], fbc: ["fbProg", "twin", 2]
  };
  function resumo(k, f, contexto) {
    if (k === "artes") {
      var grauHoho = contexto.grau(f.prof.hoho), shunpo = document.getElementById("shTable");
      var distancia = grauHoho && shunpo && shunpo.rows[grauHoho];
      return distancia ? [["Shunpo · Ação de Movimento", "+" + distancia.cells[1].textContent.trim() + " ao deslocamento"]] : [];
    }
    if (k === "blut") {
      var vene = f.d.blut.vene || (f.d.qn.linh === "Echt" ? "I" : ""), arterie = f.d.blut.arterie;
      var modos = [[vene, "Blut Vene", 0], [arterie, "Blut Arterie", 1]];
      var linhas = modos.flatMap(function (m) {
        var v = valores("blut", m[0]);
        return v.length === 3 ? [[m[1] + " " + m[0], v[m[2]][0] + " " + v[m[2]][1] + " · sustentação " + v[2][1] + " por turno"]] : [];
      });
      var tipo = f.d.blut.modo;
      if ((tipo === "Vene" && !vene) || (tipo === "Arterie" && !arterie)) {
        linhas.push(["Modo ativo", "Registre o grau aprendido de " + tipo + " para ativá-lo."]);
      }
      return linhas;
    }
    if (k === "shikai" && f.d.shikai.desbl === "Sim") {
      return ((window.SH_DADOS || {}).CLASSES_ZAN || []).filter(function (c) {
        return c[0] === f.d.shikai.classe || c[0] === f.d.shikai.sec;
      });
    }
    if (k === "reishi") {
      var nomes = ["Nula", "Muito baixa", "Baixa", "Normal", "Elevada", "Muito elevada", "Excepcional"];
      var m = [0, 0.25, 0.5, 1, 1.5, 2, 3][nomes.indexOf(f.d.reishi.ambiente)];
      var mc = contexto.mod(f.attrs.con.b + f.attrs.con.x);
      var calcular = function (n) { return Math.max(0, Math.floor(n * m)).toLocaleString("pt-BR") + " Reiatsu"; };
      return [["Passiva · início do turno", calcular(2 + mc * 0.25)], ["Ativa · Suporte", calcular(5 + mc)],
        ["Concentrada · Principal", f.d.reishi.concentrada ? calcular(10 + 2 * mc) : "A aprender"],
        ["Recuperação", "Valores antes dos limites por rodada e bônus raciais."]];
    }
    if (k === "zan") {
      var faixa = tabela("zan", 0).slice(1).find(function (r) {
        var limites = r[0].split("–").map(Number);
        return f.d.zan.vinculo >= limites[0] && f.d.zan.vinculo <= (limites[1] === undefined ? limites[0] : limites[1]);
      });
      return faixa ? [["Estado do vínculo", faixa[1]]] : [];
    }
    if (k === "hol") {
      var tabelaXp = document.getElementById("evoXpTable");
      var i = ["Hollow", "Gillian", "Adjucha"].indexOf(f.d.hol.estagio);
      var meta = tabelaXp && tabelaXp.rows[i + 1] && tabelaXp.rows[i + 1].cells[1];
      return [["Evolução racial", f.d.hol.variacao === "Arrancar" ? "Segue a progressão de Arrancar" :
        i === -1 ? "Vasto Lorde · melhorias raciais" : f.xpHollow.toLocaleString("pt-BR") + (meta ? " / " + meta.textContent.trim() : " XP")]];
    }
    if (k === "qn") {
      var linhagens = ["Echt", "Gemischt"];
      var bloco = fonte("qn"), i = linhagens.indexOf(f.d.qn.linh);
      var cards = bloco ? bloco.querySelectorAll(".card") : [];
      var p = i >= 0 && cards[i] && cards[i].querySelector("p");
      var quincy = p ? [[f.d.qn.linh, p.textContent.trim()]] : [];
      if (f.d.qn.nat === "Ordinário") {
        quincy.push(["Ordinário", "+5 pontos livres iniciais e uma especialização natural"]);
        var especial = tabela("qn", 1).slice(1).find(function (r) { return r[0] === f.d.qn.especial; });
        if (especial) quincy.push(especial);
      }
      return quincy;
    }
    if (k === "ausw") {
      var indice = ["Fragmentado", "Redistribuição"].indexOf(f.d.ausw.variante);
      return indice < 0 ? [] : valores(k, f.d.ausw.grau, indice);
    }
    if (!fx[k]) return [];
    var spec = fx[k], grau = f.d[k][spec[1]];
    if (k === "voll" && f.d.voll.desbl !== "Sim") return [];
    if (k === "fbc" && f.d.fb.estagio !== "Twin Soul") return [];
    var itens = valores(spec[0], grau, spec[2]);
    if (k === "hir" && itens.length) {
      var mv = Math.max(0, contexto.mod(f.attrs.vel.b + f.attrs.vel.x));
      var controle = Math.max(0, contexto.mod(f.attrs.con.b + f.attrs.con.x));
      var fator = Number(f.d.hir.ambiente.replace(",", "."));
      itens.unshift(["Distância no ambiente", Math.floor((parseInt(itens[0][1], 10) + (mv + controle) / 4) * fator) + " m"]);
    }
    if (k === "voll") itens = itens.map(function (r) {
      if (r[0].indexOf("(% máx.)") === -1) return r;
      var custo = Math.max(1, Math.floor(contexto.reiMax * parseInt(r[1], 10) / 100));
      return [r[0], r[1] + " · " + custo.toLocaleString("pt-BR") + " Reiatsu"];
    });
    if (k === "anhaben" && grau && f.d.blut.vene !== "V") itens.unshift(["Requisito", "Blut Vene V"]);
    if (k === "skl" && grau && (f.d.voll.desbl !== "Sim" || ["III", "IV", "V"].indexOf(f.d.voll.grau) === -1)) {
      itens.unshift(["Requisito", "Aprende com Vollständig III. Para usar, mantenha Vollständig ativo."]);
    }
    if (k === "shunk" && grau && (contexto.grau(f.prof.hakuda) < 4 || contexto.grau(f.prof.kido) < 4)) {
      itens.unshift(["Requisito de proficiência", "Hakuda IV e Kidō IV"]);
    }
    return itens;
  }

  function mostrarResumo(el, k, f, contexto) {
    var linhas = resumo(k, f, contexto);
    el.hidden = !linhas.length;
    var chave = JSON.stringify(linhas);
    if (el.dataset.conteudo === chave) return;
    el.dataset.conteudo = chave;
    el.innerHTML = "";
    linhas.forEach(function (r) {
      var item = document.createElement("div");
      var termo = document.createElement("dt"), valor = document.createElement("dd");
      termo.textContent = r[0]; valor.textContent = r[1];
      item.append(termo, valor); el.append(item);
    });
  }

  window.SHRacial = { guia: guia, mostrarResumo: mostrarResumo };
})();
