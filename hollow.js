/* Regras raciais compartilhadas entre o capítulo Hollow e a ficha. */
(function () {
  "use strict";

  var perfis = ["Hollow comum", "Gillian", "Adjuchas", "Vasto Lorde", "Menoscar", "Adjuchcar", "Vastocar"];
  var graus = ["", "I", "II", "III"];
  var marcos = ["Gillian", "Adjuchas", "Vasto Lorde"];
  var marcasPorGrau = 3;
  var bonusCorporais = [0, 3, 4, 5];
  var tecnicas = [
    {
      id: 1, nome: "Cero", tipo: "Ofensiva", acao: "Principal", acesso: [0, 1, 2, 3, 1, 2, 3],
      efeito: "Dispare uma descarga espiritual contra um alvo. Ataque à distância com 1d20 + Mod. Foco, usando as regras gerais de defesa.",
      regra: "O feixe segue uma linha desobstruída até o alvo. Criaturas fora do alvo não recebem dano da versão fundamental. O modificador de Espírito no dano tem mínimo zero.",
      niveis: [
        ["10 Reiatsu", "1 CCS", "15 m · 3d6 + Mod. Espírito"],
        ["35 Reiatsu", "2 CCS", "25 m · 4d8 + Mod. Espírito"],
        ["75 Reiatsu", "3 CCS", "35 m · 6d8 + Mod. Espírito"]
      ]
    },
    {
      id: 2, nome: "Bala", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 1, 2, 1, 2, 3],
      efeito: "Atire um projétil espiritual rápido. Ataque à distância com 1d20 + Mod. Foco contra um alvo.",
      regra: "Até um Bala por turno. O ataque usa uma Ação Principal e segue as regras gerais de defesa.",
      niveis: [
        ["10 Reiatsu", "1 CCS", "12 m · 2d4 de dano espiritual"],
        ["20 Reiatsu", "1 CCS", "18 m · 3d4 de dano espiritual"],
        ["35 Reiatsu", "2 CCS", "24 m · 4d4 de dano espiritual"]
      ]
    },
    {
      id: 3, nome: "Hierro", tipo: "Defesa", acao: "Reação", acesso: [0, 0, 1, 2, 1, 2, 3],
      efeito: "Endureça o corpo no momento do impacto e reduza o dano recebido de um único ataque.",
      regra: "Declare após o acerto e antes de aplicar o dano. Gasta uma Reação, sem teste. Use a maior proteção equivalente já aplicável e arredonde o dano final para baixo. A redução do Hierro vale para o dano, sem impedir condições ou outros efeitos do ataque.",
      niveis: [
        ["10 Reiatsu", "1 CCS", "15% de redução · dano físico direto"],
        ["20 Reiatsu", "1 CCS", "20% de redução · dano físico direto"],
        ["35 Reiatsu", "2 CCS", "25% de redução · dano físico ou espiritual direto"]
      ]
    },
    {
      id: 4, nome: "Sonído", tipo: "Movimento", acao: "Movimento", acesso: [0, 0, 1, 2, 1, 2, 3],
      efeito: "Percorra a distância do grau no lugar do movimento básico de 5 m. Você pode repartir o trajeto antes e depois das outras ações.",
      regra: "Um Sonído por turno. O trajeto precisa ser transitável. Se precisar passar despercebido pelo som, role 1d20 + Mod. Velocidade contra 1d20 + Mod. Foco do observador. Empate favorece quem observa. O Sonído usa ação de Movimento e não substitui uma Esquiva.",
      niveis: [
        ["10 Reiatsu", "1 CCS", "10 m no total"],
        ["20 Reiatsu", "1 CCS", "15 m no total"],
        ["35 Reiatsu", "2 CCS", "20 m no total"]
      ]
    },
    {
      id: 5, nome: "Pesquisa", tipo: "Percepção", acao: "Suporte", acesso: [1, 1, 2, 3, 2, 2, 3],
      efeito: "Vasculhe o entorno em busca de energia espiritual. Em presença oculta, role 1d20 + Mod. Foco contra 1d20 + Mod. Controle de quem se oculta. Empate favorece quem se oculta.",
      regra: "Uma única rolagem de Pesquisa é comparada com cada presença oculta no alcance. Presenças manifestas são percebidas automaticamente na região examinada. Barreiras que bloqueiam percepção espiritual impedem a leitura.",
      niveis: [
        ["5 Reiatsu", "1 CCS", "15 m · direção aproximada"],
        ["10 Reiatsu", "1 CCS", "30 m · posição e intensidade aproximadas"],
        ["20 Reiatsu", "2 CCS", "60 m · posição, intensidade e reconhecimento de assinaturas conhecidas"]
      ]
    },
    {
      id: 6, nome: "Garganta", tipo: "Travessia", acao: "Principal", acesso: [0, 0, 1, 2, 1, 2, 3],
      efeito: "Abra uma passagem entre planos para um destino previamente visitado ou ancorado. Travessar a abertura usa Movimento.",
      regra: "A abertura surge no início do seu próximo turno e dura até o início do turno seguinte. O limite de viajantes inclui você. Cada pessoa atravessa voluntariamente. Se abrir em combate ou sob interferência, role 1d20 + Mod. Controle contra CD 15. A falha consome o custo e a abertura não se forma. Selos interplanares impedem a abertura, salvo regra expressa.",
      niveis: [
        ["25 Reiatsu", "2 CCS", "Até 2 viajantes"],
        ["40 Reiatsu", "2 CCS", "Até 4 viajantes"],
        ["60 Reiatsu", "3 CCS", "Até 6 viajantes"]
      ]
    },
    {
      id: 7, nome: "Regeneração de alta velocidade", tipo: "Recuperação", acao: "Suporte", acesso: [0, 0, 1, 3, 0, 1, 3],
      efeito: "Gaste Reiatsu para recuperar seu próprio HP. É uma cura emergencial e exige que você possa agir. Um uso entre descansos curtos ou longos.",
      regra: "A cura é arredondada para baixo, com mínimo de 1 HP se houver dano, e respeita seu HP máximo. Pode recuperar ferimentos comuns. Membros destruídos, órgãos vitais e lesões na alma dependem de uma capacidade específica e aprovação do mestre. Um Menoscar só conserva a regeneração se uma característica própria já a concedia, usando a regra dessa característica.",
      niveis: [
        ["20 Reiatsu", "1 CCS", "Recupera 5% do HP máximo"],
        ["35 Reiatsu", "2 CCS", "Recupera 8% do HP máximo"],
        ["50 Reiatsu", "2 CCS", "Recupera 10% do HP máximo"]
      ]
    },
    {
      id: 8, nome: "Negación", tipo: "Proteção", acao: "Principal", acesso: [0, 1, 1, 1, 1, 1, 1],
      efeito: "Isole um aliado voluntário em um feixe protetor a até 20 m. Dano externo atinge a barreira antes de atingir o aliado.",
      regra: "A barreira tem 6d8 + Mod. Controle de integridade (mínimo 1). O excedente após a quebra chega ao alvo. O aliado não pode atacar para fora pelo feixe. No próximo turno, se a barreira ainda existir, ele pode gastar Movimento para sair num ponto desocupado e visível a até 10 m do ponto inicial. A barreira termina quando ele sai, se for quebrada ou no fim do próximo turno do conjurador.",
      niveis: [["75 Reiatsu", "2 CCS · 2 CC enquanto ativa", "1 aliado · suporte à retirada"]]
    },
    {
      id: 9, nome: "Caja Negación", tipo: "Contenção", acao: "Principal", acesso: [0, 0, 0, 0, 1, 1, 1],
      efeito: "Use uma Caja Negación obtida em jogo contra outro Arrancar a até 2 m. O alvo resiste com 1d20 + Mod. Vontade contra CD 14 + piso(Mod. Controle ÷ 2).",
      regra: "A Caja e a Reiatsu são gastas na tentativa. Se o alvo falhar, fica isolado até o fim do seu segundo turno após a aplicação, sem interagir com o exterior. No fim do primeiro turno, pode repetir o teste para sair antes. Ao sair, retorna ao espaço original ou ao mais próximo que estiver livre. Alvos dentro da Caja ficam fora do alcance de ataques externos. Se a concentração do usuário cair, a Caja se abre.",
      niveis: [["140 Reiatsu + 1 Caja", "3 CCS · 3 CC enquanto ativa", "1 Arrancar · até 2 turnos do alvo"]]
    },
    {
      id: 10, nome: "Gran Rey Cero", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 0, 0, 0, 1, 1],
      efeito: "Versão em linha que usa o próprio sangue como catalisador. Role 1d20 + Mod. Foco uma vez e compare com a defesa de cada alvo.",
      regra: "Requer treinamento em Cero II ou superior. Escolha a linha de 30 m por 2 m. O dano total é rolado uma vez e dividido em partes iguais por todas as criaturas na área, arredondando para baixo, antes das defesas. Criaturas que evitarem o ataque não redistribuem sua parte. Um uso por combate.",
      niveis: [["140 Reiatsu", "3 CCS", "Linha de 30 × 2 m · 10d10 + Mod. Espírito no total"]]
    },
    {
      id: 11, nome: "Cero Oscuras", tipo: "Ofensiva", acao: "Principal", acesso: [0, 0, 0, 0, 0, 1, 1],
      efeito: "Dispare contra um alvo durante a Ressurreição ou Segunda Etapa. Ataque à distância com 1d20 + Mod. Foco.",
      regra: "Exige domínio de Cero II ou superior. Conte três turnos próprios após o uso. O próximo uso fica disponível depois que esses três turnos terminarem. O modificador de Espírito no dano tem mínimo zero.",
      niveis: [["140 Reiatsu", "3 CCS", "35 m · 10d10 + Mod. Espírito"]]
    },
    {
      id: 12, nome: "Cero Doble", tipo: "Defesa", acao: "Reação", acesso: [0, 0, 0, 1, 0, 0, 1],
      efeito: "Tente conter um Cero de alvo único dirigido a você. Role 1d20 + Mod. Controle contra o resultado do ataque. Empate favorece quem lançou o Cero original.",
      regra: "Requer domínio de Cero III, preparação especial com o mestre e um turno de recarga após o uso. Se vencer, anule o ataque e guarde a energia até o fim do seu próximo turno. Você pode devolvê-la em uma Principal a até 25 m, com ataque de Foco e dano espiritual igual à metade do dano original rolado, limitado a 6d8 (role o limite). A devolução exige 2 CCS, sem custo extra, e não pode alimentar outro Cero Doble. Se falhar, receba o ataque pelas regras gerais, sem nova Reação.",
      niveis: [["75 Reiatsu", "3 CCS na captura · 2 CCS na devolução", "Contém um Cero fundamental de alvo único"]]
    }
  ];

  function perfil(f) {
    if (f.d.hol.variacao !== "Arrancar") {
      return { Hollow: 0, Gillian: 1, Adjucha: 2, "Vasto Lorde": 3 }[f.d.hol.estagio];
    }
    var classif = { Menoscar: 4, Adjuchcar: 5, Vastocar: 6 }[f.d.arr.classif];
    return classif === undefined ? { Gillian: 4, Adjucha: 5, "Vasto Lorde": 6 }[f.d.hol.estagio] : classif;
  }

  function nivel(t, f) { return t.acesso[perfil(f)] || 0; }
  function nomeGrau(t, g) { return t.niveis.length > 1 ? "Grau " + graus[g] : "Regra própria"; }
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

  window.SHHollow = {
    perfis: perfis, tecnicas: tecnicas, nivel: nivel, nomeGrau: nomeGrau, acesso: acesso,
    marcos: marcos, totalMarcos: totalMarcos, marcasPorGrau: marcasPorGrau, bonusCorporais: bonusCorporais, progresso: progresso
  };
})();
