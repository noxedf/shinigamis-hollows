/* Exibe na ficha os parâmetros das mesmas tabelas usadas pelo Compêndio. */
(function () {
  "use strict";

  var fontes = {
    criacao: ["regras", "Criação de ficha no nível 1"],
    kido: ["kido", "Kidō: aprendizado e domínio"],
    qn: ["quincys", "Identidade e natureza"], reishi: ["quincys", "Absorção de Reishi"],
    arma: ["quincys", "Armamentos espirituais"], blut: ["quincys", "Blut Vene e Arterie"],
    anhaben: ["quincys", "Blut Anhaben"], hir: ["quincys", "Hirenkyaku"],
    ran: ["quincys", "Ransōtengai"], letzt: ["quincys", "Letzt Stil"],
    voll: ["quincys", "Vollständig"], skl: ["quincys", "Sklaverei"],
    ausw: ["quincys", "Auswählen"], schrift: ["quincys", "Schrift"],
    gin: ["quincys", "Gintō — fundamentos"],
    zan: ["shinigamis", "Vínculo, Shikai e Bankai"], shikai: ["shinigamis", "Shikai: graus e benefícios"],
    bankai: ["shinigamis", "Bankai: graus e benefícios"], shin: ["shinigamis", "Gotei 13 e organizações"],
    vaiz: ["shinigamis", "Vaizards"], shunk: ["shinigamis", "Shunkō"],
    shinRac: ["shinigamis", "Habilidades raciais Shinigami"],
    artes: ["shinigamis", "Proficiências dos Shinigamis"],
    espiritoZan: ["shinigamis", "Espírito da arma"],
    academia: ["shinigamis", "Academia Shin'ō"],
    holHab: ["hollows", "Habilidades Hollow e Ceros"], holConsumo: ["hollows", "Consumo de almas"],
    holCarac: ["hollows", "Aprimoramento das características"],
    arr: ["hollows", "Arrancars"], ress: ["hollows", "Ressurreição: graus e benefícios"],
    seg: ["hollows", "Segunda Etapa: graus e benefícios"],
    fbProg: ["fullbringers", "Progressão"], fbIndividual: ["fullbringers", "Fullbring individual: estágios e custos"],
    fbc: ["fullbringers", "Twin Soul: graus e benefícios"],
    fbTrans: ["fullbringers", "Transferência Anímica"], fbUso: ["fullbringers", "Resolução das técnicas Fullbring"]
  };

  function fonte(k) {
    var f = fontes[k];
    return f ? document.querySelector('#p-' + f[0] + ' > .blk[data-t="' + f[1] + '"]') : null;
  }

  function guia(k, rotulo) {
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
    return '<details class="fx-regra"><summary>' + (rotulo || "Regras do Compêndio") + " " + estado + '</summary><div class="fx-regra-corpo">' +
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
    ran: ["ran", "grau"], letzt: ["letzt", "grau"], voll: ["voll", "grau"], skl: ["skl", "grau"],
    gin: ["gin", "grau"]
  };
  function custoForma(r, contexto) {
    if (!/^(Ativação|Manutenção por turno|Sustentação)( \(% máx\.\))?$/.test(r[0]) || !/^\d+%$/.test(r[1])) return r;
    var custo = Math.max(5, Math.ceil(contexto.reiMax * parseInt(r[1], 10) / 100));
    return [r[0], r[1] + " · " + custo.toLocaleString("pt-BR") + " Reiatsu"];
  }
  function atributosForma(r, dados) {
    var escolhas = [dados.atrib1, dados.atrib2].filter(Boolean);
    return [r[0], "+" + r[1] + (escolhas.length ? " · " + escolhas.join(" e ") : "")];
  }
  function divisoes() { return tabela("shin", 0).slice(1); }

  function resumoFormaShinigami(k, f, contexto) {
    var d = f.d, forma = d[k], bloco = fonte(k);
    if (k === "shikai" && forma.desbl !== "Sim") return [["Progressão", "Aguardando reconhecimento da Zanpakutō e a provação com o mestre."]];
    if (k === "bankai" && d.shikai.desbl !== "Sim") return [["Progressão", "Requer Shikai avançada."]];
    if (k === "bankai" && forma.desbl !== "Sim") return [["Progressão", "Requer materialização do espírito, provação e reconhecimento."]];
    if (k === "shunk" && !forma.grau) return [["Treinamento", "Hakuda e Kidō em grau 4 ou mais, Controle compatível e treinamento narrativo."]];
    if (k === "vaiz" && !forma.hollowficado) return [["Origem", "Registre a Hollowficação após o evento aprovado pelo mestre."]];
    if (k === "vaiz" && forma.desbl !== "Sim") return [["Progressão", "As características Hollow ficam disponíveis desde a Hollowficação. A máscara é liberada no domínio I."]];

    var atributos = k === "bankai" ? d.shikai : forma;
    var baseCusto = k === "vaiz" ? { reiMax: contexto.reiAntesMascara } : contexto;
    var linhas = valores(k, forma.grau).map(function (r) {
      return r[0].indexOf("Bônus") === 0 ? atributosForma(r, atributos) : custoForma(r, baseCusto);
    });
    if (bloco && bloco.dataset.acaoForma) linhas.unshift(["Ação para liberar", bloco.dataset.acaoForma]);
    if (bloco && bloco.dataset.ccForma) linhas.push(["CC da forma", bloco.dataset.ccForma]);
    var ccs = linhas.find(function (r) { return r[0] === "CCS exigida"; });
    if (ccs && Number(ccs[1]) > contexto.ccs) {
      linhas.push(["CCS da ficha", contexto.ccs + " · abaixo do custo de ativação"]);
    }
    if (k === "shikai") {
      linhas.push(["Aplicação do bônus", "Apenas em testes que usam diretamente a Zanpakutō liberada."]);
      var classes = (window.SH_DADOS.CLASSES_ZAN || []).filter(function (c) {
        return c[0] === forma.classe || c[0] === forma.sec;
      });
      linhas = linhas.concat(classes);
    }
    if (k === "bankai") linhas.push(["Origem do bônus", "Substitui a Shikai e usa os mesmos atributos."]);
    if (k === "shunk") {
      linhas.push(["Aplicação do bônus", "Apenas nos testes de Hakuda ou Hohō que usam Shunkō."]);
      if (contexto.grau(f.prof.hakuda) < 4 || contexto.grau(f.prof.kido) < 4) {
        linhas.unshift(["Proficiência exigida", "Hakuda IV e Kidō IV"]);
      }
    }
    if (k === "vaiz" && bloco) {
      var indice = ["", "I", "II", "III", "IV", "V"].indexOf(forma.grau);
      var marco = bloco.querySelector('[data-marco-vaizard="' + indice + '"]');
      if (marco) linhas.push(["Marco do domínio", marco.textContent.trim()]);
    }
    return linhas;
  }

  function resumo(k, f, contexto) {
    if (["shikai", "bankai", "shunk", "vaiz"].indexOf(k) !== -1) return resumoFormaShinigami(k, f, contexto);
    if (k === "shin") {
      var numero = f.d.shin.divisao.match(/\b(1[0-3]|[1-9])\b/);
      var divisao = numero && divisoes().find(function (r) { return r[0] === numero[1]; });
      return divisao ? [["Especialização da " + divisao[0] + "ª Divisão", divisao[1]]] : [];
    }
    if (k === "fb") {
      var grau = f.d.fb.bringer || f.d.fb.dominio;
      return [["Bringer Light", "Grau " + grau]].concat(valores("fbProg", grau).filter(function (r) {
        return r[0] !== "Domínio" && r[0] !== "Marco de aprendizado";
      }).map(function (r) { return r[0] === "Reiatsu" ? [r[0], r[1] + " Reiatsu"] : r; }));
    }
    if (k === "fbc") {
      var afinidade = f.d.fb.estagio, poder = f.d.fbc;
      if (afinidade === "Twin Soul") return [["Domínio", poder.twin]].concat(valores("fbc", poder.twin).map(function (r) {
        return r[0].indexOf("Bônus") === 0 ? atributosForma(r, poder) : custoForma(r, contexto);
      }));
      var partes = valores("fbIndividual", afinidade).filter(function (r) { return r[0] === "Manifestação"; });
      if (afinidade !== "Fullbring Completo") return partes;
      partes.push(["Amplificação do Completo", poder.amplificacao ? atributosForma(["Amplificação", poder.amplificacao + "%"], poder)[1] : "Opcional · até +15%"]);
      return partes.concat(valores("fbIndividual", afinidade).filter(function (r) {
        return ["Ativação", "Manutenção por turno", "CCS exigida"].indexOf(r[0]) !== -1;
      }).map(function (r) { return custoForma(r, contexto); }));
    }
    if (window.SHHollow && (k === "ress" || k === "seg")) {
      if (k === "seg" && f.d.seg.desbl !== "Sim") return [];
      return SHHollow.valoresForma(k, f.d[k].grau).map(function (r, i) {
        if (i === 0) {
          var atributos = [f.d.ress.atrib1, f.d.ress.atrib2].filter(Boolean);
          return [r[0], "+" + r[1] + (atributos.length ? " · " + atributos.join(" e ") : "")];
        }
        if (i !== 2 && i !== 3) return r;
        var custo = Math.max(5, Math.ceil(contexto.reiMax * parseInt(r[1], 10) / 100));
        return [r[0], r[1] + " · " + custo.toLocaleString("pt-BR") + " Reiatsu"];
      });
    }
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
    if (k === "reishi") {
      var nomes = ["Nula", "Muito baixa", "Baixa", "Normal", "Elevada", "Muito elevada", "Excepcional"];
      var m = [0, 0.25, 0.5, 1, 1.5, 2, 3][nomes.indexOf(f.d.reishi.ambiente)];
      var mc = contexto.mod(contexto.attrEfetivo(f, "con"));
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
    var itens = valores(spec[0], grau, spec[2]);
    if (k === "hir" && itens.length) {
      var mv = Math.max(0, contexto.mod(contexto.attrEfetivo(f, "vel")));
      var controle = Math.max(0, contexto.mod(contexto.attrEfetivo(f, "con")));
      var fator = Number(f.d.hir.ambiente.replace(",", "."));
      itens.unshift(["Distância no ambiente", Math.floor((parseInt(itens[0][1], 10) + (mv + controle) / 4) * fator) + " m"]);
    }
    if (k === "voll" || k === "letzt") itens = itens.map(function (r) { return custoForma(r, contexto); });
    if (k === "anhaben" && grau && f.d.blut.vene !== "V") itens.unshift(["Requisito", "Blut Vene V"]);
    if (k === "skl" && grau && (f.d.voll.desbl !== "Sim" || ["III", "IV", "V"].indexOf(f.d.voll.grau) === -1)) {
      itens.unshift(["Requisito", "Aprende com Vollständig III. Para usar, mantenha Vollständig ativo."]);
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

  window.SHRacial = { guia: guia, resumo: resumo, mostrarResumo: mostrarResumo, divisoes: divisoes };
})();
