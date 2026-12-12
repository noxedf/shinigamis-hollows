/* Regras raciais compartilhadas entre o capítulo Hollow e a ficha. */
(function () {
  "use strict";

  var perfis = ["Hollow comum", "Gillian", "Adjuchas", "Vasto Lorde", "Menoscar", "Adjuchcar", "Vastocar"];
  var graus = ["", "I", "II", "III", "IV", "V"];
  var marcos = ["Gillian", "Adjuchas", "Vasto Lorde"];
  var marcasPorGrau = 3;
  var bonusCorporais = [0, 3, 4, 5];
  var categoriasAlma = [
    ["Humano comum", 75],
    ["Humano espiritualmente desperto", 100],
    ["Shinigami", 115],
    ["Quincy", 115],
    ["Fullbringer", 115],
    ["Hollow ou Arrancar", 150]
  ];
  var bonusGanancia = 10;
  var propriedadesForma = ["Bônus em dois atributos", "Dano espiritual das técnicas Hollow e da forma",
    "Ativação (% da Reiatsu máxima)", "Sustentação (% da Reiatsu máxima por turno)", "CCS exigida",
    "Redução de dano físico ou espiritual direto", "Desconto na ativação de técnicas Hollow e da forma",
    "Duração", "Técnicas ou aprimoramentos que pode desenvolver"];
  var formas = {
    ress: [
      ["15%", "+5%", "12%", "4%", "1", "5%", "—", "Enquanto sustentada", "1 técnica"],
      ["20%", "+8%", "11%", "4%", "1", "8%", "—", "Enquanto sustentada", "2 técnicas"],
      ["26%", "+12%", "10%", "3%", "2", "10%", "5%", "Enquanto sustentada", "3 técnicas"],
      ["32%", "+16%", "9%", "3%", "2", "12%", "8%", "Enquanto sustentada", "4 técnicas"],
      ["40%", "+20%", "8%", "2%", "3", "15%", "10%", "Enquanto sustentada", "5 técnicas"]
    ],
    seg: [
      ["40%", "+25%", "22%", "9%", "3", "15%", "10%", "Enquanto sustentada", "1 aprimoramento"],
      ["47%", "+27%", "21%", "8%", "3", "17%", "12%", "Enquanto sustentada", "2 aprimoramentos"],
      ["54%", "+30%", "20%", "8%", "4", "19%", "15%", "Enquanto sustentada", "3 aprimoramentos"],
      ["62%", "+32%", "18%", "7%", "4", "22%", "18%", "Enquanto sustentada", "4 aprimoramentos"],
      ["70%", "+35%", "16%", "7%", "4", "25%", "20%", "Enquanto sustentada", "5 aprimoramentos"]
    ]
  };
  var tecnicas = [
    {
      id: 1, nome: "Cero", tipo: "Ofensiva", acao: "Principal", acesso: [0, 1, 3, 5, 1, 3, 5],
      efeito: "O Hollow condensa Reiatsu em um feixe para atingir um alvo à distância. O grau escolhido define o alcance, a potência e o custo do disparo.",
      passos: [
        ["Alvo e acerto", "Escolha um alvo dentro do alcance com linha desobstruída. Role 1d20 + Mod. Foco e resolva a defesa normalmente."],
        ["Dano espiritual", "Role os dados do grau e some o Mod. Espírito, com mínimo zero e o máximo indicado na tabela. Esse teto se aplica ao modificador. Bônus de outras origens seguem a regra geral."]
      ],
      niveis: [
        ["10 Reiatsu", "1 CCS", "15 m · 2d8 + Mod. Espírito (até +2)"],
        ["25 Reiatsu", "1 CCS", "20 m · 3d6 + Mod. Espírito (até +4)"],
        ["50 Reiatsu", "2 CCS", "25 m · 5d8 + Mod. Espírito (até +6)"],
        ["90 Reiatsu", "3 CCS", "35 m · 7d10 + Mod. Espírito (até +8)"],
        ["140 Reiatsu", "4 CCS", "45 m · 12d10 + Mod. Espírito (até +10)"]
      ]
    },
    {
      id: 2, nome: "Bala", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 2, 5, 1, 3, 5],
      efeito: "Uma porção compacta de Reiatsu vira um projétil rápido. O Bala oferece um disparo mais econômico para situações em que a potência de um Cero é desnecessária.",
      passos: [
        ["Disparo", "Use uma Ação Principal e role 1d20 + Mod. Foco contra um alvo no alcance. Resolva a defesa normalmente."],
        ["Dano e frequência", "Use os dados da tabela para o dano espiritual, sem somar Mod. Espírito. Limite de um Bala por turno."]
      ],
      niveis: [
        ["5 Reiatsu", "1 CCS", "12 m · 2d4"],
        ["12 Reiatsu", "1 CCS", "16 m · 3d4"],
        ["24 Reiatsu", "2 CCS", "20 m · 4d4"],
        ["45 Reiatsu", "3 CCS", "24 m · 5d6"],
        ["70 Reiatsu", "4 CCS", "30 m · 6d6"]
      ]
    },
    {
      id: 3, nome: "Hierro", tipo: "Defesa", acao: "Reação", acesso: [0, 0, 2, 5, 1, 3, 5],
      efeito: "O Hollow endurece a região atingida no instante do impacto. A camada espiritual distribui a força do golpe pelo corpo.",
      passos: [
        ["Gatilho", "Depois de sofrer um acerto e antes de aplicar o dano, gaste a Reação e o custo do grau. O Hierro protege contra um único ataque de um tipo indicado na tabela."],
        ["Proteção", "Use a maior redução equivalente da mesma origem e some as reduções de origens distintas conforme a regra geral. Arredonde o dano final para baixo. Condições e efeitos secundários seguem a resolução normal."]
      ],
      niveis: [
        ["10 Reiatsu", "1 CCS", "15% de redução · dano físico direto"],
        ["20 Reiatsu", "1 CCS", "20% de redução · dano físico direto"],
        ["35 Reiatsu", "2 CCS", "25% de redução · dano físico ou espiritual direto"],
        ["50 Reiatsu", "3 CCS", "30% de redução · dano físico ou espiritual direto"],
        ["70 Reiatsu", "4 CCS", "35% de redução · dano físico ou espiritual direto"]
      ]
    },
    {
      id: 4, nome: "Sonído", tipo: "Movimento", acao: "Movimento", acesso: [0, 0, 2, 5, 1, 3, 5],
      efeito: "Uma descarga curta de Reiatsu acelera o corpo pelo terreno. O Sonído ajuda a cruzar uma abertura, mudar de ângulo ou chegar a um ponto de apoio rapidamente.",
      passos: [
        ["Deslocamento", "Use uma vez por turno. A distância da tabela já inclui os 5 m básicos e pode ser dividida antes e depois de outras ações."],
        ["Superfícies verticais", "Nos graus IV e V, o trecho vertical indicado conta dentro da distância total. Use uma superfície contínua e termine sobre apoio estável."],
        ["Som e defesa", "Para evitar que o som revele o movimento, use 1d20 + Mod. Velocidade contra 1d20 + Mod. Foco do observador. O observador vence empates. Esquivar continua exigindo a Reação correspondente."]
      ],
      niveis: [
        ["10 Reiatsu", "1 CCS", "10 m no total"],
        ["17 Reiatsu", "1 CCS", "15 m no total"],
        ["25 Reiatsu", "2 CCS", "20 m no total"],
        ["40 Reiatsu", "3 CCS", "25 m no total · até 5 m por superfície vertical"],
        ["55 Reiatsu", "4 CCS", "30 m no total · até 10 m por superfície vertical"]
      ]
    },
    {
      id: 5, nome: "Pesquisa", tipo: "Percepção", acao: "Suporte", acesso: [1, 2, 3, 5, 2, 4, 5],
      efeito: "O Hollow percebe os rastros que a energia espiritual deixa ao seu redor. Com prática, distingue assinaturas próximas e reconhece presenças familiares.",
      passos: [
        ["Sinais visíveis espiritualmente", "Presenças e manifestações evidentes são percebidas automaticamente dentro do alcance."],
        ["Presenças ocultas", "Role 1d20 + Mod. Foco uma vez. Compare o resultado com 1d20 + Mod. Controle de cada alvo oculto. Empates favorecem a ocultação."],
        ["Limites", "Barreiras que bloqueiam percepção espiritual interrompem a leitura. Cada grau também oferece as informações dos graus anteriores."]
      ],
      niveis: [
        ["5 Reiatsu", "1 CCS", "15 m · direção aproximada"],
        ["10 Reiatsu", "1 CCS", "25 m · posição aproximada"],
        ["20 Reiatsu", "2 CCS", "40 m · intensidade aproximada"],
        ["30 Reiatsu", "3 CCS", "60 m · reconhecimento de assinaturas conhecidas"],
        ["45 Reiatsu", "4 CCS", "80 m · distingue quem emite e onde se concentra a energia detectada"]
      ]
    },
    {
      id: 6, nome: "Garganta", tipo: "Travessia", acao: "Principal", acesso: [0, 0, 2, 5, 1, 3, 5],
      efeito: "Uma fenda conecta o local atual a um destino interplanar visitado ou ancorado. O grau indica quantos viajantes cabem na passagem.",
      passos: [
        ["Abertura", "Sob ameaça ou interferência, teste 1d20 + Mod. Controle contra CD 15. Uma falha consome a Reiatsu da tentativa. Selos interplanares ativos impedem a abertura."],
        ["Janela de travessia", "A Garganta abre no início do próximo turno do usuário e fecha no início do turno seguinte. No grau V ela permanece aberta por mais um turno."],
        ["Travessia", "Cada viajante atravessa voluntariamente e gasta uma Ação de Movimento. O conjurador conta para o limite de viajantes."]
      ],
      niveis: [
        ["25 Reiatsu", "1 CCS", "Até 2 viajantes"],
        ["35 Reiatsu", "1 CCS", "Até 3 viajantes"],
        ["50 Reiatsu", "2 CCS", "Até 4 viajantes"],
        ["65 Reiatsu", "3 CCS", "Até 6 viajantes"],
        ["85 Reiatsu", "4 CCS", "Até 8 viajantes · fica aberta por mais 1 turno"]
      ]
    },
    {
      id: 7, nome: "Regeneração de alta velocidade", tipo: "Recuperação", acao: "Suporte", acesso: [0, 0, 2, 5, 0, 2, 5],
      efeito: "O Hollow envia Reiatsu aos tecidos feridos para recompô-los. Em combate, funciona como cura emergencial do próprio usuário, que precisa estar apto a agir.",
      passos: [
        ["Uso e cura", "Use uma vez entre descansos curtos ou longos. Calcule a cura sobre o PV máximo e arredonde para baixo. Se houver dano, a cura mínima é 1 PV. Respeite o PV máximo."],
        ["Limites", "Reconstruir membros destruídos, órgãos vitais ou lesões na alma exige capacidade específica aprovada pelo mestre. Um Menoscar depende de regeneração especial concedida por uma característica própria."]
      ],
      niveis: [
        ["20 Reiatsu", "1 CCS", "5% do HP máximo"],
        ["30 Reiatsu", "1 CCS", "7% do HP máximo"],
        ["45 Reiatsu", "2 CCS", "9% do HP máximo"],
        ["60 Reiatsu", "3 CCS", "12% do HP máximo"],
        ["80 Reiatsu", "4 CCS", "15% do HP máximo"]
      ]
    },
    {
      id: 8, nome: "Negación", tipo: "Proteção", acao: "Principal", acesso: [0, 1, 3, 5, 1, 3, 5],
      efeito: "Um feixe envolve um aliado voluntário numa barreira de integridade própria. A Negación protege durante um intervalo curto para facilitar a retirada.",
      passos: [
        ["Proteção", "Escolha um aliado voluntário no alcance. Some Mod. Controle à integridade-base, com mínimo total de 1. O dano externo atinge a barreira primeiro e o excedente da quebra chega ao aliado. O protegido fica isolado de ataques para fora."],
        ["Retirada", "No próximo turno do aliado, ele pode gastar Movimento para sair num ponto livre e visível. Meça a distância de retirada a partir do ponto em que foi protegido."],
        ["Encerramento", "A barreira acaba quando o aliado sai, a barreira quebra, a concentração cai ou chega o fim do próximo turno do conjurador."]
      ],
      niveis: [
        ["30 Reiatsu", "1 CCS · 1 CC", "12 m · 3d8 de integridade-base · retirada até 5 m"],
        ["45 Reiatsu", "1 CCS · 1 CC", "16 m · 4d8 de integridade-base · retirada até 7 m"],
        ["75 Reiatsu", "2 CCS · 2 CC", "20 m · 6d8 de integridade-base · retirada até 10 m"],
        ["105 Reiatsu", "3 CCS · 3 CC", "25 m · 8d8 de integridade-base · retirada até 12 m"],
        ["140 Reiatsu", "4 CCS · 4 CC", "30 m · 10d8 de integridade-base · retirada até 15 m"]
      ]
    },
    {
      id: 9, nome: "Caja Negación", tipo: "Contenção", acao: "Principal", acesso: [0, 0, 0, 0, 2, 4, 5],
      efeito: "O uso da Caja isola temporariamente outro Arrancar. O alvo pode resistir à abertura e tentar escapar durante o efeito.",
      passos: [
        ["Ativação e resistência", "Consuma uma Caja Negación e a Reiatsu da tentativa. O alvo rola 1d20 + Mod. Vontade contra a CD-base do grau + Mod. Controle do usuário."],
        ["Isolamento", "Em falha, o alvo fica isolado de interações e ataques externos até o fim do último turno indicado para ele. No fim de cada turno anterior ao último, pode repetir a resistência."],
        ["Retorno", "Perder concentração encerra a técnica. Ao sair, o alvo volta ao seu espaço original ou ao ponto livre mais próximo."]
      ],
      niveis: [
        ["50 Reiatsu + 1 Caja", "1 CCS · 1 CC", "Contato · CD-base 11 · 1 turno do alvo"],
        ["75 Reiatsu + 1 Caja", "1 CCS · 1 CC", "2 m · CD-base 12 · 1 turno do alvo"],
        ["105 Reiatsu + 1 Caja", "2 CCS · 2 CC", "2 m · CD-base 13 · até 2 turnos do alvo"],
        ["140 Reiatsu + 1 Caja", "3 CCS · 3 CC", "3 m · CD-base 14 · até 2 turnos do alvo"],
        ["175 Reiatsu + 1 Caja", "4 CCS · 4 CC", "4 m · CD-base 15 · até 2 turnos do alvo"]
      ]
    },
    {
      id: 10, nome: "Gran Rey Cero", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 0, 0, 0, 3, 5], ceroMin: 2,
      efeito: "O Arrancar usa o próprio sangue para catalisar o Cero de maior potência no mesmo grau. O feixe pode concentrar toda a descarga num alvo isolado ou dividir sua energia entre criaturas alinhadas.",
      passos: [
        ["Frequência", "Até dois usos por combate, contando todos os graus em conjunto."],
        ["Linha e acerto", "Trace a linha da tabela e escolha um alvo principal alcançável. Faça um único teste de ataque com 1d20 + Mod. Foco. Resolva a defesa de cada criatura separadamente."],
        ["Dano isolado", "Role o dano espiritual uma vez. Some Mod. Espírito, com mínimo zero e o teto indicado. Se houver só o alvo principal na linha, aplique todo o dano a ele."],
        ["Dano repartido", "Se houver outras criaturas, reserve metade do dano para elas, arredondada para baixo. Divida essa metade igualmente entre elas e arredonde cada parcela para baixo. O alvo principal recebe a outra metade, incluindo o ponto ímpar. Faça a divisão antes de críticos, raspões e reduções. Quem escapar perde sua parcela, sem redistribuição."]
      ],
      niveis: [
        ["50 Reiatsu", "2 CCS", "Linha de 15 × 2 m · 5d6 + Mod. Espírito (até +2) no total"],
        ["75 Reiatsu", "2 CCS", "Linha de 20 × 2 m · 8d6 + Mod. Espírito (até +4) no total"],
        ["115 Reiatsu", "3 CCS", "Linha de 25 × 2 m · 10d8 + Mod. Espírito (até +6) no total"],
        ["185 Reiatsu", "4 CCS", "Linha de 30 × 3 m · 15d10 + Mod. Espírito (até +8) no total"],
        ["270 Reiatsu", "5 CCS", "Linha de 40 × 3 m · 24d10 + Mod. Espírito (até +10) no total"]
      ]
    },
    {
      id: 11, nome: "Cero Oscuras", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 0, 0, 0, 3, 5], ceroMin: 2,
      efeito: "A forma liberada concentra sua Reiatsu num feixe escuro contra um único alvo. O Oscuras é um disparo de alto impacto entre os ataques que o Arrancar pode repetir em combate.",
      passos: [
        ["Pré-requisito e acerto", "Use durante a Ressurreição ou a Segunda Etapa. Ataque à distância com 1d20 + Mod. Foco."],
        ["Dano espiritual", "Some o Mod. Espírito aos dados, com mínimo zero e o teto do grau."],
        ["Recarga", "A técnica fica indisponível por três turnos próprios completos após o disparo, independentemente do grau usado."]
      ],
      niveis: [
        ["35 Reiatsu", "2 CCS", "20 m · 3d6 + Mod. Espírito (até +2)"],
        ["55 Reiatsu", "2 CCS", "25 m · 4d6 + Mod. Espírito (até +4)"],
        ["85 Reiatsu", "2 CCS", "30 m · 6d8 + Mod. Espírito (até +6)"],
        ["130 Reiatsu", "3 CCS", "35 m · 9d10 + Mod. Espírito (até +8)"],
        ["190 Reiatsu", "4 CCS", "45 m · 15d10 + Mod. Espírito (até +10)"]
      ]
    },
    {
      id: 12, nome: "Cero Doble", tipo: "Defesa", acao: "Reação", acesso: [0, 0, 0, 5, 0, 0, 5], ceroMin: 3,
      efeito: "O Hollow envolve um Cero fundamental com sua própria Reiatsu e tenta reter a descarga. Se conseguir, pode redirecioná-la no turno seguinte.",
      passos: [
        ["Captura", "Use a Reação diante de um Cero fundamental de alvo único, de grau igual ou inferior ao Doble escolhido. Role 1d20 + Mod. Controle contra o resultado do ataque. Empates favorecem o atacante. Na falha, o golpe segue sem outra Reação."],
        ["Devolução", "Se passar no teste, anule o golpe e retenha a descarga até o fim do próximo turno. Para devolvê-la, use uma Ação Principal, pague a CCS da devolução e faça um ataque de Foco dentro do alcance da tabela."],
        ["Dano e recarga", "O contra-disparo causa metade do dano espiritual original rolado, limitado pela rolagem da tabela. Ele não alimenta outro Doble. A recarga dura um turno próprio completo após a tentativa."]
      ],
      niveis: [
        ["20 Reiatsu", "1 CCS na captura · 1 CCS na devolução", "Devolução até 12 m · limite 2d6"],
        ["35 Reiatsu", "1 CCS na captura · 1 CCS na devolução", "Devolução até 16 m · limite 3d6"],
        ["50 Reiatsu", "2 CCS na captura · 2 CCS na devolução", "Devolução até 20 m · limite 4d8"],
        ["75 Reiatsu", "3 CCS na captura · 3 CCS na devolução", "Devolução até 25 m · limite 6d8"],
        ["105 Reiatsu", "4 CCS na captura · 4 CCS na devolução", "Devolução até 30 m · limite 8d8"]
      ]
    }
  ];

  tecnicas.forEach(function (t) { t.regra = t.passos.map(function (p) { return p[1]; }).join(" "); });

  function perfil(f) {
    if (f.d.hol.variacao !== "Arrancar") {
      return { Hollow: 0, Gillian: 1, Adjucha: 2, "Vasto Lorde": 3 }[f.d.hol.estagio];
    }
    var classif = { Menoscar: 4, Adjuchcar: 5, Vastocar: 6 }[f.d.arr.classif];
    return classif === undefined ? { Gillian: 4, Adjucha: 5, "Vasto Lorde": 6 }[f.d.hol.estagio] : classif;
  }

  function nivel(t, f) { return t.acesso[perfil(f)] || 0; }
  function grauUsado(t, f, item) {
    var teto = nivel(t, f);
    return item && item.grau >= 1 ? Math.min(teto, item.grau) : teto;
  }
  function nomeGrau(g) { return "Grau " + graus[g]; }
  function valoresForma(chave, grau) {
    var forma = formas[chave], i = graus.indexOf(grau) - 1;
    return forma && forma[i] ? propriedadesForma.map(function (p, j) { return [p, forma[i][j]]; }) : [];
  }
  function acesso(t) {
    return perfis.filter(function (_, i) { return t.acesso[i]; }).join(", ");
  }

  function totalMarcos(f) {
    var p = perfil(f);
    return p === undefined ? 0 : p >= 4 ? p - 3 : p;
  }

  function treino(item) {
    return Math.max(0, Math.min(2, Math.floor((Number(item.treino) || 0) / marcasPorGrau)));
  }

  function progresso(f, item) {
    var corporal = (f.evolCarac || []).slice(0, totalMarcos(f)).filter(function (e) { return e.i === item.i; }).length;
    var treinado = treino(item);
    return {
      treino: treinado,
      corporal: corporal,
      bonus: Math.max(treinado, bonusCorporais[corporal])
    };
  }
  function xpAlma(espirito, categoria, anterior, parcela, ganancia) {
    var tipo = categoriasAlma[categoria];
    if (!tipo) return { ganho: 0, total: 0 };
    var esp = Math.max(1, Math.min(600, Math.floor(Number(espirito) || 1)));
    function pontos(percentual) {
      return Math.min(10000, Math.max(0, Math.round((Number(percentual) || 0) * 100)));
    }
    var inicio = pontos(anterior), fim = Math.min(10000, inicio + pontos(parcela));
    function acumulado(p) {
      return Math.floor(esp * tipo[1] * (ganancia ? 100 + bonusGanancia : 100) * p / 500000000);
    }
    return { ganho: acumulado(fim) - acumulado(inicio), total: acumulado(10000) };
  }

  window.SHHollow = {
    perfis: perfis, graus: graus, tecnicas: tecnicas, nivel: nivel, grauUsado: grauUsado, nomeGrau: nomeGrau, acesso: acesso,
    valoresForma: valoresForma,
    marcos: marcos, totalMarcos: totalMarcos, marcasPorGrau: marcasPorGrau, bonusCorporais: bonusCorporais, progresso: progresso,
    categoriasAlma: categoriasAlma, xpAlma: xpAlma
  };
})();
