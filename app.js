const STORAGE_KEY = "painel_rotina_estudos_v2";
const LEGACY_STORAGE_KEY = "painel_rotina_estudos_v1";
const FILA_SEMANAL_ID = "2026-12-10-itsm";
const TITULO_PADRAO = "Painel Diário — Chamados, Estudos e Leitura";

const DIAS_SEMANA = [
  { id: "todos", nome: "Todos", curto: "Sem.", foco: "Visão completa dos estudos da semana e reposições pendentes", trilhas: [] },
  { id: "seg", nome: "Segunda", curto: "Seg", foco: "Estudo planejado de Segunda — foco em GLPI Módulo 3", trilhas: ["trainee"] },
  { id: "ter", nome: "Terça", curto: "Ter", foco: "Estudo planejado de Terça — Linux (Fase 1) ou Combo Linux + Docker (Fase 2)", trilhas: ["linux", "docker"] },
  { id: "qua", nome: "Quarta", curto: "Qua", foco: "Estudo planejado de Quarta — prática no GLPI Módulo 3", trilhas: ["trainee"] },
  { id: "qui", nome: "Quinta", curto: "Qui", foco: "Estudo planejado de Quinta — Bootcamp Microsoft DP-900", trilhas: ["bootcamp"] },
  { id: "sex", nome: "Sexta", curto: "Sex", foco: "Estudo planejado de Sexta — fechamento semanal do GLPI Módulo 3", trilhas: ["trainee"] },
  { id: "sab", nome: "Sábado", curto: "Sáb", foco: "Estudo planejado de Sábado — Bloco Combo Prático", trilhas: ["linux", "docker", "bootcamp"] },
  { id: "dom", nome: "Domingo", curto: "Dom", foco: "Descanso técnico (manter apenas os 30 min de leitura, se quiser)", trilhas: [] }
];

const AGENDA_PADRAO_POR_FASE = {
  fase1: {
    seg: [
      { id: "ag-seg-1", texto: "Trainee GLPI Mód. 3 — Avançar na etapa atual (MC6–MC10 / GATE 3)", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    ter: [
      { id: "ag-ter-1", texto: "Linux Fundamentals (DIO) — Foco nos Módulos 1 e 2 + prática no terminal", duracao: "45 min", trilha: "linux", padrao: true }
    ],
    qua: [
      { id: "ag-qua-1", texto: "Trainee GLPI Mód. 3 — Laboratório prático em VM e anotações", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    qui: [
      { id: "ag-qui-1", texto: "Bootcamp Microsoft DP-900 (DIO) — Estudar domínio do dia + checar voucher", duracao: "45 min", trilha: "bootcamp", padrao: true }
    ],
    sex: [
      { id: "ag-sex-1", texto: "Trainee GLPI Mód. 3 — Fechamento e revisão da semana", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    sab: [
      { id: "ag-sab-1", texto: "Linux Fundamentals (DIO) — Prática guiada (pacotes, discos, redes/serviços)", duracao: "45 min", trilha: "linux", padrao: true },
      { id: "ag-sab-2", texto: "Bootcamp DP-900 — Revisão e questões práticas no Microsoft Learn", duracao: "30 min", trilha: "bootcamp", padrao: true }
    ],
    dom: [
      { id: "ag-dom-1", texto: "Descanso técnico (opcional: revisão leve de anotações)", duracao: "Opcional", trilha: "geral", padrao: true }
    ]
  },
  fase2: {
    seg: [
      { id: "ag-seg-1", texto: "Trainee GLPI Mód. 3 — Avançar na etapa atual (MC6–MC10 / GATE 3)", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    ter: [
      { id: "ag-ter-1-f2", texto: "Linux Fundamentals (DIO) — Serviços, redes e servidores", duracao: "25 min", trilha: "linux", padrao: true },
      { id: "ag-ter-2-f2", texto: "Docker Fundamentals (DIO) — Aplicar conceitos em contêineres/CLI", duracao: "25 min", trilha: "docker", padrao: true }
    ],
    qua: [
      { id: "ag-qua-1", texto: "Trainee GLPI Mód. 3 — Laboratório prático em VM e anotações", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    qui: [
      { id: "ag-qui-1", texto: "Bootcamp Microsoft DP-900 (DIO) — Domínios do exame e simulado", duracao: "45 min", trilha: "bootcamp", padrao: true }
    ],
    sex: [
      { id: "ag-sex-1", texto: "Trainee GLPI Mód. 3 — Fechamento e revisão da semana", duracao: "50 min", trilha: "trainee", padrao: true }
    ],
    sab: [
      { id: "ag-sab-1-f2", texto: "Docker Fundamentals (DIO) — Dockerfile, Compose, volumes e Swarm", duracao: "45 min", trilha: "docker", padrao: true },
      { id: "ag-sab-2-f2", texto: "Revisão combinada — Simulado DP-900 ou ajustes pendentes da semana", duracao: "30 min", trilha: "bootcamp", padrao: true }
    ],
    dom: [
      { id: "ag-dom-1", texto: "Descanso técnico (opcional: revisão leve de anotações)", duracao: "Opcional", trilha: "geral", padrao: true }
    ]
  }
};

const AMBIENTES_PADRAO = [
  {
    id: "cnpq",
    nome: "CNPq",
    cor: "#38bdf8",
    url: "",
    usaRemmina: true,
    remminaPerfil: "CNPq - GLPI / Jump Host",
    remminaHost: "Definir IP ou hostname em Editar",
    remminaUsuario: "Definir usuário",
    remminaPassos: "1. Abrir o Remmina no menu de aplicativos\n2. Selecionar o perfil do CNPq (RDP ou SSH)\n3. Conferir se a VPN necessária está ativa e conectar\n4. Na sessão remota (ou navegador local), abrir o painel GLPI do CNPq"
  },
  {
    id: "hucam",
    nome: "HUCAM",
    cor: "#f87171",
    url: "",
    usaRemmina: true,
    remminaPerfil: "HUCAM - GLPI / Acesso Remoto",
    remminaHost: "Definir IP ou hostname em Editar",
    remminaUsuario: "Definir usuário",
    remminaPassos: "1. Abrir o Remmina no menu de aplicativos\n2. Selecionar o perfil do HUCAM\n3. Conectar com suas credenciais da rede/servidor\n4. Acessar o painel GLPI do HUCAM pelo link salvo"
  }
];

function obterDiaAtualId() {
  const mapa = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
  return mapa[new Date().getDay()] || "todos";
}

function obterDataLocalISO(data = new Date()) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function criarAgendaInicial(fase = "fase1") {
  const modelo = AGENDA_PADRAO_POR_FASE[fase] || AGENDA_PADRAO_POR_FASE.fase1;
  const resultado = {};
  Object.keys(modelo).forEach(dia => {
    resultado[dia] = modelo[dia].map(item => ({
      ...item,
      done: false,
      elapsedMs: 0,
      runningSince: null
    }));
  });
  return resultado;
}

const ESTADO_INICIAL = {
  filaSyncId: FILA_SEMANAL_ID,
  faseAtiva: "fase1",
  diaSelecionado: obterDiaAtualId(),
  ambienteAbertoId: null,
  ambienteEditando: false,
  ambientes: JSON.parse(JSON.stringify(AMBIENTES_PADRAO)),
  agendaSemana: criarAgendaInicial("fase1"),
  chamados: [
    { id: 675, texto: "Dia 1 — #675 [CNPq • Pendente] CHAMADO DUPLICADO GLPI (Req: Anderson S. Costa)", done: false, elapsedMs: 0, runningSince: null },
    { id: 683, texto: "Dia 2 — #683 [CNPq • Em atendimento] Criação de Categoria AD/LDAP (Req: Carolina C. Motta)", done: false, elapsedMs: 0, runningSince: null },
    { id: 739, texto: "Dia 3 — #739 [CNPq • Pendente] Criação de categorias para o SEI (Req: Carolina C. Motta)", done: false, elapsedMs: 0, runningSince: null },
    { id: 686, texto: "Dia 4 — #686 [HUCAM • Pendente] INCLUIR CATEGORIAS NO GLPI (Req: Everton M. Mariano)", done: false, elapsedMs: 0, runningSince: null },
    { id: 735, texto: "Dia 5 — #735 [CNPq • Em atendimento] Inclusão Coleta de E-mails Monitoramento (Req: Anderson S. Costa)", done: false, elapsedMs: 0, runningSince: null },
    { id: 741, texto: "Dia 6 — #741 [CNPq • Pendente] Formulário duplicando (Req: Carolina C. Motta)", done: false, elapsedMs: 0, runningSince: null }
  ],
  trilhas: {
    trainee: [
      { id: 100, texto: "Passo 0 — Abrir trilha do Módulo 3 e preparar VM/ambiente para o MC6 (20 min)", done: false, elapsedMs: 0, runningSince: null },
      { id: 101, texto: "MC6 — Arquitetura e instalação nativa do GLPI (bare metal) [2 sem.]", done: false, elapsedMs: 0, runningSince: null },
      { id: 102, texto: "MC7 — Performance e segurança: Apache event, PHP-FPM, MariaDB e SO [2 sem.]", done: false, elapsedMs: 0, runningSince: null },
      { id: 103, texto: "MC8 — Publicação e exposição do GLPI: interno, direto e via proxy/WAF [1 sem.]", done: false, elapsedMs: 0, runningSince: null },
      { id: 104, texto: "MC9 — Entidade raiz, perfis e permissões [1 sem.]", done: false, elapsedMs: 0, runningSince: null },
      { id: 105, texto: "MC10 — Base de chamados: categorias, SLA/OLA e ações automáticas [1 sem.]", done: false, elapsedMs: 0, runningSince: null },
      { id: 106, texto: "GATE 3 — Implantação nativa em 2 hosts [2 sem.]", done: false, elapsedMs: 0, runningSince: null }
    ],
    linux: [
      { id: 201, texto: "Mód. 1 — Introdução ao Linux, terminal e atalhos (retomar de onde parei)", done: false, elapsedMs: 0, runningSince: null },
      { id: 202, texto: "Mód. 2 — Usuários, grupos, arquivos, diretórios e permissões (base p/ Docker)", done: false, elapsedMs: 0, runningSince: null },
      { id: 203, texto: "Mód. 3 — Gerenciamento de pacotes, compactação e discos", done: false, elapsedMs: 0, runningSince: null },
      { id: 204, texto: "Mód. 4 — Fundamentos de redes e gerenciamento de serviços em servidores", done: false, elapsedMs: 0, runningSince: null },
      { id: 205, texto: "Prática — Concluir desafios de código e projetos de portfólio Linux", done: false, elapsedMs: 0, runningSince: null }
    ],
    docker: [
      { id: 401, texto: "Fase 1 — Concluir Módulos 1 e 2 de Linux antes de acelerar no Docker", done: false, elapsedMs: 0, runningSince: null },
      { id: 402, texto: "Mód. 1 — Introdução ao Docker, imagens vs. contêineres e CLI básica", done: false, elapsedMs: 0, runningSince: null },
      { id: 403, texto: "Mód. 2 — Dockerfile, Docker Compose, volumes e redes locais", done: false, elapsedMs: 0, runningSince: null },
      { id: 404, texto: "Mód. 3 — Cluster e orquestração com Docker Swarm (nodes e services)", done: false, elapsedMs: 0, runningSince: null },
      { id: 405, texto: "Portfólio — Contêiner app web + ambiente Compose + cluster Swarm local", done: false, elapsedMs: 0, runningSince: null }
    ],
    bootcamp: [
      { id: 300, texto: "Regra do Voucher — Conferir na página do bootcamp DIO se há campanha ativa e prazo", done: false, elapsedMs: 0, runningSince: null },
      { id: 301, texto: "Domínio 1 (15–20%) — Dados estruturados/não estruturados, OLTP vs. OLAP, Batch/Streaming", done: false, elapsedMs: 0, runningSince: null },
      { id: 302, texto: "Domínio 2 (20–25%) — Dados relacionais no Azure (Azure SQL, PostgreSQL, MySQL)", done: false, elapsedMs: 0, runningSince: null },
      { id: 303, texto: "Domínio 3 (15–20%) — Dados não relacionais (Cosmos DB, Blob Storage, Data Lake Gen2)", done: false, elapsedMs: 0, runningSince: null },
      { id: 304, texto: "Domínio 4 (30–35%) — Análise no Azure (Synapse, Data Factory, Power BI, Databricks)", done: false, elapsedMs: 0, runningSince: null },
      { id: 305, texto: "Simulado — Fazer Practice Assessment gratuito do DP-900 no Microsoft Learn (meta 700+)", done: false, elapsedMs: 0, runningSince: null }
    ]
  },
  leitura: {
    edu: 0,
    rec: 0,
    livroEdu: "",
    paginaEdu: "",
    livroRec: "",
    paginaRec: "",
    notas: "",
    layoutTamanho: "padrao",
    recolhido: false,
    historico: {}
  }
};

const IDS_PADRAO_V1 = new Set([101, 102, 103, 104, 201, 202, 203, 204, 301, 302, 303]);
const IDS_CHAMADOS_PLACEHOLDER = new Set([1, 2, 3, 4, 5, 6]);

let timerIntervalId = null;
let state = carregarEstado();

function normalizarItem(item, fallbackId) {
  return {
    id: item && item.id != null ? item.id : fallbackId,
    texto: item && typeof item.texto === "string" ? item.texto : "",
    duracao: item && typeof item.duracao === "string" ? item.duracao : "",
    trilha: item && typeof item.trilha === "string" ? item.trilha : "",
    padrao: Boolean(item && item.padrao),
    done: Boolean(item && item.done),
    elapsedMs: item && Number.isFinite(item.elapsedMs) && item.elapsedMs >= 0 ? item.elapsedMs : 0,
    runningSince: item && Number.isFinite(item.runningSince) && item.runningSince > 0 ? item.runningSince : null
  };
}

function normalizarAmbiente(amb, idx) {
  const base = AMBIENTES_PADRAO[idx] || AMBIENTES_PADRAO[0];
  return {
    id: amb && typeof amb.id === "string" ? amb.id : `env-${Date.now()}-${idx}`,
    nome: amb && typeof amb.nome === "string" && amb.nome.trim() ? amb.nome.trim() : base.nome,
    cor: amb && typeof amb.cor === "string" ? amb.cor : "#38bdf8",
    url: amb && typeof amb.url === "string" ? amb.url.trim() : "",
    usaRemmina: amb && typeof amb.usaRemmina === "boolean" ? amb.usaRemmina : true,
    remminaPerfil: amb && typeof amb.remminaPerfil === "string" ? amb.remminaPerfil : base.remminaPerfil,
    remminaHost: amb && typeof amb.remminaHost === "string" ? amb.remminaHost : base.remminaHost,
    remminaUsuario: amb && typeof amb.remminaUsuario === "string" ? amb.remminaUsuario : base.remminaUsuario,
    remminaPassos: amb && typeof amb.remminaPassos === "string" ? amb.remminaPassos : base.remminaPassos
  };
}

function normalizarAgenda(agendaRaw, fase) {
  const padrao = criarAgendaInicial(fase);
  if (!agendaRaw || typeof agendaRaw !== "object") return padrao;
  const resultado = {};
  Object.keys(padrao).forEach(dia => {
    resultado[dia] = Array.isArray(agendaRaw[dia])
      ? agendaRaw[dia].map((item, idx) => normalizarItem(item, `ag-${dia}-${Date.now()}-${idx}`))
      : padrao[dia];
  });
  return resultado;
}

function normalizarHistoricoLeitura(histRaw) {
  if (!histRaw || typeof histRaw !== "object") return {};
  const limpo = {};
  Object.keys(histRaw).forEach(dataKey => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataKey)) return;
    const reg = histRaw[dataKey];
    if (!reg || typeof reg !== "object") return;
    limpo[dataKey] = {
      edu: Number.isFinite(reg.edu) ? Math.max(0, Math.min(180, reg.edu)) : 0,
      rec: Number.isFinite(reg.rec) ? Math.max(0, Math.min(180, reg.rec)) : 0,
      livroEdu: typeof reg.livroEdu === "string" ? reg.livroEdu : "",
      livroRec: typeof reg.livroRec === "string" ? reg.livroRec : ""
    };
  });
  return limpo;
}

function normalizarEstado(dados) {
  const base = JSON.parse(JSON.stringify(ESTADO_INICIAL));
  if (!dados || typeof dados !== "object") return base;

  const faseAtiva = dados.faseAtiva === "fase2" ? "fase2" : "fase1";
  const trilhasDados = dados.trilhas && typeof dados.trilhas === "object" ? dados.trilhas : {};
  const leituraDados = dados.leitura && typeof dados.leitura === "object" ? dados.leitura : {};
  const tamanhosValidos = new Set(["compacto", "padrao", "expandido"]);

  const normalizado = {
    filaSyncId: typeof dados.filaSyncId === "string" ? dados.filaSyncId : null,
    faseAtiva,
    diaSelecionado: DIAS_SEMANA.some(d => d.id === dados.diaSelecionado) ? dados.diaSelecionado : base.diaSelecionado,
    ambienteAbertoId: typeof dados.ambienteAbertoId === "string" ? dados.ambienteAbertoId : null,
    ambienteEditando: Boolean(dados.ambienteEditando),
    ambientes: Array.isArray(dados.ambientes) && dados.ambientes.length > 0
      ? dados.ambientes.map((a, idx) => normalizarAmbiente(a, idx))
      : base.ambientes,
    agendaSemana: normalizarAgenda(dados.agendaSemana, faseAtiva),
    chamados: Array.isArray(dados.chamados)
      ? dados.chamados.map((item, idx) => normalizarItem(item, Date.now() + idx))
      : base.chamados,
    trilhas: {
      trainee: Array.isArray(trilhasDados.trainee)
        ? trilhasDados.trainee.map((item, idx) => normalizarItem(item, Date.now() + 100 + idx))
        : base.trilhas.trainee,
      linux: Array.isArray(trilhasDados.linux)
        ? trilhasDados.linux.map((item, idx) => normalizarItem(item, Date.now() + 200 + idx))
        : base.trilhas.linux,
      docker: Array.isArray(trilhasDados.docker)
        ? trilhasDados.docker.map((item, idx) => normalizarItem(item, Date.now() + 400 + idx))
        : base.trilhas.docker,
      bootcamp: Array.isArray(trilhasDados.bootcamp)
        ? trilhasDados.bootcamp.map((item, idx) => normalizarItem(item, Date.now() + 300 + idx))
        : base.trilhas.bootcamp
    },
    leitura: {
      edu: Number.isFinite(leituraDados.edu) ? Math.max(0, Math.min(180, leituraDados.edu)) : 0,
      rec: Number.isFinite(leituraDados.rec) ? Math.max(0, Math.min(180, leituraDados.rec)) : 0,
      livroEdu: typeof leituraDados.livroEdu === "string" ? leituraDados.livroEdu : "",
      paginaEdu: typeof leituraDados.paginaEdu === "string" ? leituraDados.paginaEdu : "",
      livroRec: typeof leituraDados.livroRec === "string" ? leituraDados.livroRec : "",
      paginaRec: typeof leituraDados.paginaRec === "string" ? leituraDados.paginaRec : "",
      notas: typeof leituraDados.notas === "string" ? leituraDados.notas : "",
      layoutTamanho: tamanhosValidos.has(leituraDados.layoutTamanho) ? leituraDados.layoutTamanho : "padrao",
      recolhido: Boolean(leituraDados.recolhido),
      historico: normalizarHistoricoLeitura(leituraDados.historico)
    }
  };

  sincronizarHistoricoHojeNoObjeto(normalizado);
  return normalizado;
}

function mesclarTrilhaV1ComV2(itensV1, itensV2) {
  if (!Array.isArray(itensV1) || itensV1.length === 0) return itensV2;
  const extrasUsuario = itensV1
    .filter(item => !IDS_PADRAO_V1.has(item.id) || item.done || (item.elapsedMs && item.elapsedMs > 0))
    .map((item, idx) => normalizarItem(item, Date.now() + 1000 + idx));
  return [...itensV2, ...extrasUsuario];
}

function migrarV1SeExistir() {
  try {
    const v1Raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!v1Raw) return null;
    const v1 = JSON.parse(v1Raw);
    const base = JSON.parse(JSON.stringify(ESTADO_INICIAL));

    const migrado = normalizarEstado({
      diaSelecionado: v1.diaSelecionado || base.diaSelecionado,
      chamados: Array.isArray(v1.chamados) ? v1.chamados : base.chamados,
      trilhas: {
        trainee: mesclarTrilhaV1ComV2(v1.trilhas && v1.trilhas.trainee, base.trilhas.trainee),
        linux: mesclarTrilhaV1ComV2(v1.trilhas && v1.trilhas.linux, base.trilhas.linux),
        docker: base.trilhas.docker,
        bootcamp: mesclarTrilhaV1ComV2(v1.trilhas && v1.trilhas.bootcamp, base.trilhas.bootcamp)
      },
      leitura: v1.leitura || base.leitura
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrado));
    return migrado;
  } catch (e) {
    return null;
  }
}

function sincronizarFilaSemanal(estado) {
  if (estado.filaSyncId === FILA_SEMANAL_ID) return estado;

  const novosChamados = JSON.parse(JSON.stringify(ESTADO_INICIAL.chamados));
  const idsNovos = new Set(novosChamados.map(item => item.id));

  const preservados = (estado.chamados || []).filter(item => {
    if (idsNovos.has(item.id)) return false;
    const ehPlaceholderAntigo =
      IDS_CHAMADOS_PLACEHOLDER.has(item.id) &&
      !item.done &&
      (!item.elapsedMs || item.elapsedMs === 0) &&
      item.runningSince == null &&
      typeof item.texto === "string" &&
      item.texto.startsWith("Dia ");
    return !ehPlaceholderAntigo;
  });

  estado.chamados = [...novosChamados, ...preservados];
  estado.filaSyncId = FILA_SEMANAL_ID;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  return estado;
}

function carregarEstado() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) return sincronizarFilaSemanal(normalizarEstado(JSON.parse(salvo)));
    const migrado = migrarV1SeExistir();
    return sincronizarFilaSemanal(migrado || normalizarEstado(null));
  } catch (e) {
    return normalizarEstado(null);
  }
}

function persistirEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Erro ao salvar progresso no localStorage:", e);
  }
}

function salvarEstado() {
  persistirEstado();
  renderizarTudo();
}

function obterTodasListas() {
  const listasAgenda = Object.values(state.agendaSemana || {});
  return [
    ...listasAgenda,
    state.chamados,
    state.trilhas.trainee,
    state.trilhas.linux,
    state.trilhas.docker,
    state.trilhas.bootcamp
  ];
}

function calcularTempoItem(item, agora = Date.now()) {
  const base = item.elapsedMs || 0;
  if (item.runningSince == null) return base;
  return base + Math.max(0, agora - item.runningSince);
}

function formatarTempo(ms) {
  const totalSeg = Math.floor(ms / 1000);
  const horas = Math.floor(totalSeg / 3600);
  const minutos = Math.floor((totalSeg % 3600) / 60);
  const segundos = totalSeg % 60;
  return [horas, minutos, segundos]
    .map(v => String(v).padStart(2, "0"))
    .join(":");
}

function pausarItem(item, agora = Date.now()) {
  if (item.runningSince != null) {
    item.elapsedMs = calcularTempoItem(item, agora);
    item.runningSince = null;
  }
}

function pausarTodosCronometros(agora = Date.now()) {
  obterTodasListas().forEach(lista => {
    lista.forEach(item => pausarItem(item, agora));
  });
}

function alternarCronometro(item) {
  const agora = Date.now();
  if (item.runningSince != null) {
    pausarItem(item, agora);
  } else {
    pausarTodosCronometros(agora);
    item.runningSince = agora;
  }
  salvarEstado();
}

function zerarCronometro(item) {
  item.elapsedMs = 0;
  item.runningSince = null;
  salvarEstado();
}

function atualizarCronometrosNaTela() {
  const agora = Date.now();
  let itemAtivo = null;
  let totalGeralMs = 0;

  const itensAgenda = Object.values(state.agendaSemana || {}).flat();
  const secoes = [
    { id: "total-agenda", itens: itensAgenda },
    { id: "total-chamados", itens: state.chamados },
    { id: "total-trainee", itens: state.trilhas.trainee },
    { id: "total-linux", itens: state.trilhas.linux },
    { id: "total-docker", itens: state.trilhas.docker },
    { id: "total-bootcamp", itens: state.trilhas.bootcamp }
  ];

  secoes.forEach(secao => {
    let totalSecaoMs = 0;
    secao.itens.forEach(item => {
      const tempoMs = calcularTempoItem(item, agora);
      totalSecaoMs += tempoMs;
      if (item.runningSince != null) itemAtivo = item;

      const span = document.querySelector(`[data-timer-id="${item.id}"]`);
      if (span) {
        span.textContent = formatarTempo(tempoMs);
      }

      const resetBtn = document.querySelector(`[data-reset-id="${item.id}"]`);
      if (resetBtn) {
        resetBtn.disabled = tempoMs < 1000 && item.runningSince == null;
      }
    });

    totalGeralMs += totalSecaoMs;
    const badgeSecao = document.getElementById(secao.id);
    if (badgeSecao) {
      badgeSecao.textContent = `⏱ ${formatarTempo(totalSecaoMs)}`;
    }
  });

  const totalGeralEl = document.getElementById("total-tracked-time");
  if (totalGeralEl) {
    totalGeralEl.textContent = formatarTempo(totalGeralMs);
  }

  document.title = itemAtivo
    ? `⏱ ${formatarTempo(calcularTempoItem(itemAtivo, agora))} — Painel Diário`
    : TITULO_PADRAO;
}

function gerenciarIntervaloCronometro() {
  const existeAtivo = obterTodasListas().some(lista =>
    lista.some(item => item.runningSince != null)
  );

  if (existeAtivo && timerIntervalId == null) {
    timerIntervalId = setInterval(atualizarCronometrosNaTela, 500);
  } else if (!existeAtivo && timerIntervalId != null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

/* ===========================
   PLANO DE EXECUÇÃO & FASES
   =========================== */

function alterarFaseAtiva(novaFase) {
  if (novaFase !== "fase1" && novaFase !== "fase2") return;
  if (state.faseAtiva === novaFase) return;
  state.faseAtiva = novaFase;

  const modeloNovo = AGENDA_PADRAO_POR_FASE[novaFase];
  ["ter", "sab"].forEach(dia => {
    const atuais = state.agendaSemana[dia] || [];
    const customizados = atuais.filter(item => !item.padrao);
    const novosPadrao = modeloNovo[dia].map(item => ({
      ...item,
      done: false,
      elapsedMs: 0,
      runningSince: null
    }));
    state.agendaSemana[dia] = [...novosPadrao, ...customizados];
  });

  salvarEstado();
}

function renderizarPlanoExecucao() {
  const btn1 = document.getElementById("btn-fase1");
  const btn2 = document.getElementById("btn-fase2");
  if (btn1 && btn2) {
    btn1.classList.toggle("active", state.faseAtiva === "fase1");
    btn2.classList.toggle("active", state.faseAtiva === "fase2");
  }

  const baseLinux = state.trilhas.linux.filter(item => item.id === 201 || item.id === 202);
  const concluidosBase = baseLinux.filter(item => item.done).length;
  const pct = baseLinux.length ? Math.round((concluidosBase / baseLinux.length) * 100) : 0;

  const titleEl = document.getElementById("phase-readiness-title");
  const barEl = document.getElementById("bar-phase-readiness");
  const descEl = document.getElementById("phase-readiness-desc");
  if (titleEl && barEl && descEl) {
    titleEl.textContent = `Base Linux: ${concluidosBase} / ${baseLinux.length} módulos iniciais`;
    barEl.style.width = `${pct}%`;
    if (concluidosBase >= baseLinux.length && baseLinux.length > 0) {
      descEl.textContent = "Base concluída! Você já pode ativar a Fase 2 (Combo Linux + Docker).";
    } else if (state.faseAtiva === "fase2") {
      descEl.textContent = "Fase 2 ativa: terça e sábado já exibem o combo Linux + Docker na agenda.";
    } else {
      descEl.textContent = "Conclua os Módulos 1 e 2 de Linux antes de dividir a terça com Docker.";
    }
  }
}

/* ===========================
   AGENDA SEMANAL & REPOSIÇÃO
   =========================== */

function adicionarEstudoNoDia(diaId) {
  const input = document.getElementById("input-agenda-" + diaId);
  if (!input) return;
  const texto = input.value.trim();
  if (!texto) return;
  if (!state.agendaSemana[diaId]) state.agendaSemana[diaId] = [];
  state.agendaSemana[diaId].push({
    id: `ag-${diaId}-${Date.now()}`,
    texto,
    duracao: "Extra",
    trilha: "geral",
    padrao: false,
    done: false,
    elapsedMs: 0,
    runningSince: null
  });
  input.value = "";
  salvarEstado();
}

function novaSemanaAgenda() {
  if (!confirm("Zerar os checkboxes e cronômetros da agenda semanal para iniciar uma nova semana? (Suas trilhas de cursos permanecem intactas.)")) {
    return;
  }
  Object.keys(state.agendaSemana).forEach(dia => {
    state.agendaSemana[dia].forEach(item => {
      item.done = false;
      item.elapsedMs = 0;
      item.runningSince = null;
    });
  });
  salvarEstado();
}

function renderizarAgendaDiaSelecionado(diaAtual) {
  const container = document.getElementById("agenda-content");
  container.innerHTML = "";

  if (diaAtual.id === "todos") {
    const grid = document.createElement("div");
    grid.className = "agenda-week-grid";

    DIAS_SEMANA.filter(d => d.id !== "todos").forEach(d => {
      const itens = state.agendaSemana[d.id] || [];
      const card = document.createElement("div");
      card.className = "week-day-card";

      const head = document.createElement("div");
      head.className = "week-day-card-header";
      const title = document.createElement("strong");
      title.textContent = d.nome;
      const openBtn = document.createElement("button");
      openBtn.className = "small-action-btn";
      openBtn.textContent = "Abrir dia";
      openBtn.onclick = () => {
        state.diaSelecionado = d.id;
        salvarEstado();
      };
      head.appendChild(title);
      head.appendChild(openBtn);
      card.appendChild(head);

      const ul = document.createElement("ul");
      ul.className = "week-mini-list";
      itens.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "week-mini-item" + (item.done ? " done" : "");

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = item.done;
        cb.onchange = () => alternarConclusaoItem(state.agendaSemana[d.id], idx);

        const span = document.createElement("span");
        span.textContent = item.duracao ? `${item.texto} (${item.duracao})` : item.texto;

        li.appendChild(cb);
        li.appendChild(span);
        ul.appendChild(li);
      });

      card.appendChild(ul);
      grid.appendChild(card);
    });

    container.appendChild(grid);
    return;
  }

  const header = document.createElement("div");
  header.className = "agenda-day-header";

  const title = document.createElement("div");
  title.className = "agenda-day-title";
  title.textContent = `Estudo planejado de ${diaAtual.nome}`;

  const itensDia = state.agendaSemana[diaAtual.id] || [];
  const feitosDia = itensDia.filter(i => i.done).length;
  const counterTag = document.createElement("span");
  counterTag.className = "tag";
  counterTag.textContent = `${feitosDia} / ${itensDia.length} concluídos`;

  header.appendChild(title);
  header.appendChild(counterTag);
  container.appendChild(header);

  const ul = document.createElement("ul");
  ul.className = "checklist";
  ul.id = "list-agenda-dia";
  container.appendChild(ul);

  renderizarListaElementos(
    ul,
    itensDia,
    (i) => alternarConclusaoItem(state.agendaSemana[diaAtual.id], i),
    (i, txt) => { state.agendaSemana[diaAtual.id][i].texto = txt; persistirEstado(); },
    (i) => { state.agendaSemana[diaAtual.id].splice(i, 1); salvarEstado(); }
  );

  const addRow = document.createElement("div");
  addRow.className = "add-row";
  const input = document.createElement("input");
  input.type = "text";
  input.id = "input-agenda-" + diaAtual.id;
  input.placeholder = `Adicionar estudo ou reposição em ${diaAtual.nome}...`;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") adicionarEstudoNoDia(diaAtual.id);
  });
  const btn = document.createElement("button");
  btn.textContent = "Adicionar no dia";
  btn.onclick = () => adicionarEstudoNoDia(diaAtual.id);
  addRow.appendChild(input);
  addRow.appendChild(btn);
  container.appendChild(addRow);
}

function renderizarPendentesReposicao() {
  const box = document.getElementById("makeup-box");
  box.innerHTML = "";

  const pendentes = [];
  DIAS_SEMANA.filter(d => d.id !== "todos" && d.id !== "dom").forEach(d => {
    const itens = state.agendaSemana[d.id] || [];
    itens.forEach((item, idx) => {
      if (!item.done) {
        pendentes.push({ dia: d, item, idx });
      }
    });
  });

  const header = document.createElement("div");
  header.className = "makeup-header";
  const title = document.createElement("div");
  title.className = "makeup-title";

  if (pendentes.length === 0) {
    box.className = "makeup-box all-clear";
    title.textContent = "Semana em dia — nenhum estudo pendente para repor!";
    header.appendChild(title);
    box.appendChild(header);
    return;
  }

  box.className = "makeup-box";
  title.textContent = `Pendentes na semana para repor quando puder (${pendentes.length})`;
  header.appendChild(title);
  box.appendChild(header);

  const list = document.createElement("div");
  list.className = "makeup-list";

  pendentes.forEach(({ dia, item, idx }) => {
    const pill = document.createElement("div");
    pill.className = "makeup-pill";

    const dayTag = document.createElement("span");
    dayTag.className = "makeup-day-tag";
    dayTag.textContent = dia.curto;

    const text = document.createElement("span");
    text.textContent = item.texto;

    const doneBtn = document.createElement("button");
    doneBtn.className = "primary";
    doneBtn.textContent = "Repor ✓";
    doneBtn.title = "Marcar estudo como reposto/concluído";
    doneBtn.onclick = () => alternarConclusaoItem(state.agendaSemana[dia.id], idx);

    const goBtn = document.createElement("button");
    goBtn.textContent = "Abrir";
    goBtn.title = `Ir para ${dia.nome}`;
    goBtn.onclick = () => {
      state.diaSelecionado = dia.id;
      salvarEstado();
    };

    pill.appendChild(dayTag);
    pill.appendChild(text);
    pill.appendChild(doneBtn);
    pill.appendChild(goBtn);
    list.appendChild(pill);
  });

  box.appendChild(list);
}

function renderizarDias() {
  const container = document.getElementById("day-buttons");
  container.innerHTML = "";
  DIAS_SEMANA.forEach(d => {
    const btn = document.createElement("button");
    btn.className = "day-btn" + (state.diaSelecionado === d.id ? " active" : "");

    const label = document.createElement("span");
    label.textContent = d.nome;
    btn.appendChild(label);

    if (d.id !== "todos") {
      const itens = state.agendaSemana[d.id] || [];
      const pend = itens.filter(i => !i.done).length;
      const pill = document.createElement("span");
      pill.className = "day-status-pill" + (pend === 0 ? " done" : "");
      pill.textContent = pend === 0 ? "✓" : `${pend}`;
      btn.appendChild(pill);
    }

    btn.onclick = () => {
      state.diaSelecionado = d.id;
      salvarEstado();
    };
    container.appendChild(btn);
  });

  const diaAtual = DIAS_SEMANA.find(d => d.id === state.diaSelecionado) || DIAS_SEMANA[0];
  document.getElementById("day-focus-text").textContent = diaAtual.foco;

  ["trainee", "linux", "docker", "bootcamp"].forEach(t => {
    const panel = document.getElementById("panel-" + t);
    if (!panel) return;
    if (diaAtual.trilhas.includes(t)) {
      panel.classList.add("highlighted");
    } else {
      panel.classList.remove("highlighted");
    }
  });

  renderizarAgendaDiaSelecionado(diaAtual);
  renderizarPendentesReposicao();
}

/* ===========================
   AMBIENTES GLPI & REMMINA
   =========================== */

function urlSegura(url) {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "";
}

function criarTooltipAmbiente(amb) {
  const tip = document.createElement("div");
  tip.className = "env-tooltip";

  const title = document.createElement("div");
  title.className = "env-tooltip-title";
  title.textContent = `Acesso ${amb.nome} — GLPI & Remmina`;
  tip.appendChild(title);

  const l1 = document.createElement("div");
  l1.className = "env-tooltip-line";
  const s1 = document.createElement("strong");
  s1.textContent = "Link GLPI: ";
  l1.appendChild(s1);
  l1.appendChild(document.createTextNode(amb.url ? amb.url : "Não cadastrado (clique para adicionar)"));
  tip.appendChild(l1);

  const l2 = document.createElement("div");
  l2.className = "env-tooltip-line";
  const s2 = document.createElement("strong");
  s2.textContent = "Remmina: ";
  l2.appendChild(s2);
  l2.appendChild(document.createTextNode(`${amb.remminaPerfil} (${amb.remminaHost})`));
  tip.appendChild(l2);

  const l3 = document.createElement("div");
  l3.className = "env-tooltip-line";
  const s3 = document.createElement("strong");
  s3.textContent = "Usuário: ";
  l3.appendChild(s3);
  l3.appendChild(document.createTextNode(amb.remminaUsuario || "Não definido"));
  tip.appendChild(l3);

  const hint = document.createElement("div");
  hint.className = "env-tooltip-hint";
  hint.textContent = "Clique para abrir o link e ver o passo a passo";
  tip.appendChild(hint);

  return tip;
}

function abrirAmbiente(envId) {
  if (state.ambienteAbertoId === envId) {
    state.ambienteAbertoId = null;
    state.ambienteEditando = false;
  } else {
    state.ambienteAbertoId = envId;
    state.ambienteEditando = false;
  }
  salvarEstado();
}

function adicionarNovoAmbiente() {
  const novo = {
    id: `env-${Date.now()}`,
    nome: "Novo Painel",
    cor: "#a78bfa",
    url: "",
    usaRemmina: true,
    remminaPerfil: "Perfil no Remmina",
    remminaHost: "IP ou hostname",
    remminaUsuario: "usuário",
    remminaPassos: "1. Abrir o Remmina\n2. Conectar ao perfil\n3. Acessar o painel GLPI"
  };
  state.ambientes.push(novo);
  state.ambienteAbertoId = novo.id;
  state.ambienteEditando = true;
  salvarEstado();
}

function copiarTexto(texto, botaoEl) {
  if (!texto) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(() => {
      if (botaoEl) {
        const original = botaoEl.textContent;
        botaoEl.textContent = "Copiado!";
        setTimeout(() => { botaoEl.textContent = original; }, 1200);
      }
    }).catch(() => {});
  }
}

function detectarAmbienteNoTexto(texto) {
  if (!texto) return null;
  const lower = texto.toLowerCase();
  return state.ambientes.find(a => a.nome && lower.includes(a.nome.toLowerCase())) || null;
}

function renderizarAmbientesChamados() {
  const bar = document.getElementById("env-bar");
  const drawer = document.getElementById("env-drawer");
  bar.innerHTML = "";
  drawer.innerHTML = "";

  const label = document.createElement("span");
  label.className = "env-bar-label";
  label.textContent = "Painéis & Remmina:";
  bar.appendChild(label);

  state.ambientes.forEach(amb => {
    const wrap = document.createElement("div");
    wrap.className = "env-chip-wrap";

    const btn = document.createElement("button");
    btn.className = "env-chip" + (state.ambienteAbertoId === amb.id ? " active" : "");
    btn.onclick = () => abrirAmbiente(amb.id);

    const dot = document.createElement("span");
    dot.className = "env-dot";
    dot.style.background = amb.cor;

    const name = document.createElement("span");
    name.textContent = amb.nome;

    btn.appendChild(dot);
    btn.appendChild(name);
    wrap.appendChild(btn);
    wrap.appendChild(criarTooltipAmbiente(amb));
    bar.appendChild(wrap);
  });

  const addEnvBtn = document.createElement("button");
  addEnvBtn.className = "small-action-btn";
  addEnvBtn.textContent = "+ Ambiente";
  addEnvBtn.onclick = adicionarNovoAmbiente;
  bar.appendChild(addEnvBtn);

  const ativo = state.ambientes.find(a => a.id === state.ambienteAbertoId);
  if (!ativo) {
    drawer.hidden = true;
    return;
  }

  drawer.hidden = false;
  const dHead = document.createElement("div");
  dHead.className = "env-drawer-header";

  const dTitle = document.createElement("div");
  dTitle.className = "env-drawer-title";
  const dot = document.createElement("span");
  dot.className = "env-dot";
  dot.style.background = ativo.cor;
  dTitle.appendChild(dot);
  dTitle.appendChild(document.createTextNode(`${ativo.nome} — Link GLPI & Passo a Passo Remmina`));

  const dRight = document.createElement("div");
  dRight.className = "panel-tags";

  const editToggle = document.createElement("button");
  editToggle.className = "small-action-btn";
  editToggle.textContent = state.ambienteEditando ? "Fechar Edição" : "Editar Dados / Link";
  editToggle.onclick = () => {
    state.ambienteEditando = !state.ambienteEditando;
    salvarEstado();
  };

  const closeBtn = document.createElement("button");
  closeBtn.className = "small-action-btn";
  closeBtn.textContent = "Fechar ✕";
  closeBtn.onclick = () => {
    state.ambienteAbertoId = null;
    state.ambienteEditando = false;
    salvarEstado();
  };

  dRight.appendChild(editToggle);
  dRight.appendChild(closeBtn);
  dHead.appendChild(dTitle);
  dHead.appendChild(dRight);
  drawer.appendChild(dHead);

  const actions = document.createElement("div");
  actions.className = "env-drawer-actions";
  const validUrl = urlSegura(ativo.url);

  if (validUrl) {
    const link = document.createElement("a");
    link.className = "env-link-btn";
    link.href = validUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `Abrir GLPI ${ativo.nome} ↗`;
    actions.appendChild(link);

    const copyUrlBtn = document.createElement("button");
    copyUrlBtn.className = "small-action-btn";
    copyUrlBtn.textContent = "Copiar URL";
    copyUrlBtn.onclick = () => copiarTexto(validUrl, copyUrlBtn);
    actions.appendChild(copyUrlBtn);
  } else {
    const setUrlBtn = document.createElement("button");
    setUrlBtn.className = "small-action-btn primary";
    setUrlBtn.textContent = "Cadastrar Link do GLPI";
    setUrlBtn.onclick = () => {
      state.ambienteEditando = true;
      salvarEstado();
    };
    actions.appendChild(setUrlBtn);
  }

  if (ativo.remminaHost) {
    const copyHostBtn = document.createElement("button");
    copyHostBtn.className = "small-action-btn";
    copyHostBtn.textContent = "Copiar Host Remmina";
    copyHostBtn.onclick = () => copiarTexto(ativo.remminaHost, copyHostBtn);
    actions.appendChild(copyHostBtn);
  }

  drawer.appendChild(actions);

  const remminaBox = document.createElement("div");
  remminaBox.className = "remmina-box";

  const meta = document.createElement("div");
  meta.className = "remmina-meta";

  const m1 = document.createElement("span");
  m1.innerHTML = "";
  m1.appendChild(document.createTextNode("Perfil Remmina: "));
  const b1 = document.createElement("strong");
  b1.textContent = ativo.remminaPerfil || "-";
  m1.appendChild(b1);

  const m2 = document.createElement("span");
  m2.appendChild(document.createTextNode("Host/IP: "));
  const b2 = document.createElement("strong");
  b2.textContent = ativo.remminaHost || "-";
  m2.appendChild(b2);

  const m3 = document.createElement("span");
  m3.appendChild(document.createTextNode("Usuário: "));
  const b3 = document.createElement("strong");
  b3.textContent = ativo.remminaUsuario || "-";
  m3.appendChild(b3);

  meta.appendChild(m1);
  meta.appendChild(m2);
  meta.appendChild(m3);
  remminaBox.appendChild(meta);

  const ol = document.createElement("ol");
  ol.className = "remmina-steps";
  (ativo.remminaPassos || "").split("\n").filter(l => l.trim()).forEach(linha => {
    const li = document.createElement("li");
    li.textContent = linha.replace(/^\d+\.\s*/, "");
    ol.appendChild(li);
  });
  remminaBox.appendChild(ol);
  drawer.appendChild(remminaBox);

  if (state.ambienteEditando) {
    const form = document.createElement("div");
    form.className = "env-edit-form";

    const campos = [
      { key: "nome", label: "Nome do Ambiente", type: "input", placeholder: "CNPq", full: false },
      { key: "url", label: "Link do GLPI (https://...)", type: "input", placeholder: "https://glpi.exemplo.gov.br", full: false },
      { key: "remminaPerfil", label: "Nome do Perfil no Remmina", type: "input", placeholder: "CNPq - Jump Host", full: false },
      { key: "remminaHost", label: "Host / IP no Remmina", type: "input", placeholder: "10.0.0.10", full: false },
      { key: "remminaUsuario", label: "Usuário de Conexão", type: "input", placeholder: "paulo.mendonca", full: true },
      { key: "remminaPassos", label: "Passo a passo no Remmina (1 passo por linha)", type: "textarea", placeholder: "1. Abrir Remmina...", full: true }
    ];

    const inputs = {};
    campos.forEach(c => {
      const wrapField = document.createElement("div");
      if (c.full) wrapField.className = "full-col";
      const lbl = document.createElement("label");
      lbl.textContent = c.label;
      const el = document.createElement(c.type);
      if (c.type === "input") el.type = "text";
      el.value = ativo[c.key] || "";
      el.placeholder = c.placeholder;
      inputs[c.key] = el;
      wrapField.appendChild(lbl);
      wrapField.appendChild(el);
      form.appendChild(wrapField);
    });

    const btnRow = document.createElement("div");
    btnRow.className = "full-col env-drawer-actions";
    const saveBtn = document.createElement("button");
    saveBtn.className = "primary small-action-btn";
    saveBtn.textContent = "Salvar Configurações";
    saveBtn.onclick = () => {
      ativo.nome = inputs.nome.value.trim() || ativo.nome;
      ativo.url = inputs.url.value.trim();
      ativo.remminaPerfil = inputs.remminaPerfil.value.trim();
      ativo.remminaHost = inputs.remminaHost.value.trim();
      ativo.remminaUsuario = inputs.remminaUsuario.value.trim();
      ativo.remminaPassos = inputs.remminaPassos.value;
      state.ambienteEditando = false;
      salvarEstado();
    };
    btnRow.appendChild(saveBtn);

    if (state.ambientes.length > 1) {
      const delEnvBtn = document.createElement("button");
      delEnvBtn.className = "danger small-action-btn";
      delEnvBtn.textContent = "Remover Ambiente";
      delEnvBtn.onclick = () => {
        state.ambientes = state.ambientes.filter(a => a.id !== ativo.id);
        state.ambienteAbertoId = null;
        state.ambienteEditando = false;
        salvarEstado();
      };
      btnRow.appendChild(delEnvBtn);
    }

    form.appendChild(btnRow);
    drawer.appendChild(form);
  }
}

/* ===========================
   LISTAS & CRONÔMETROS
   =========================== */

function renderizarListaElementos(ul, itens, onToggle, onEdit, onDelete, opcoes = {}) {
  ul.innerHTML = "";
  const agora = Date.now();

  itens.forEach((item, idx) => {
    const ativo = item.runningSince != null;
    const tempoMs = calcularTempoItem(item, agora);

    const li = document.createElement("li");
    li.className = "check-item" + (item.done ? " done" : "") + (ativo ? " running" : "");

    const mainRow = document.createElement("div");
    mainRow.className = "check-item-main";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = item.done;
    cb.onchange = () => onToggle(idx);

    const input = document.createElement("input");
    input.type = "text";
    input.className = "item-text";
    input.value = item.texto;
    input.oninput = (e) => onEdit(idx, e.target.value);

    mainRow.appendChild(cb);
    mainRow.appendChild(input);

    if (opcoes.detectarAmbiente) {
      const amb = detectarAmbienteNoTexto(item.texto);
      if (amb) {
        const ambWrap = document.createElement("div");
        ambWrap.className = "ticket-env-wrap";
        const ambBtn = document.createElement("button");
        ambBtn.className = "ticket-env-badge";
        ambBtn.textContent = `${amb.nome} ↗`;
        ambBtn.style.borderColor = amb.cor;
        ambBtn.onclick = () => abrirAmbiente(amb.id);
        ambWrap.appendChild(ambBtn);
        ambWrap.appendChild(criarTooltipAmbiente(amb));
        mainRow.appendChild(ambWrap);
      }
    }

    const del = document.createElement("button");
    del.className = "del-btn";
    del.textContent = "✕";
    del.title = "Remover item";
    del.onclick = () => onDelete(idx);
    mainRow.appendChild(del);

    const timerRow = document.createElement("div");
    timerRow.className = "check-item-timer";

    const metaWrap = document.createElement("div");
    metaWrap.className = "item-timer-meta";

    const timerDisplay = document.createElement("span");
    timerDisplay.className = "item-timer-display";

    const dot = document.createElement("span");
    dot.className = "timer-dot";

    const timeText = document.createElement("span");
    timeText.setAttribute("data-timer-id", String(item.id));
    timeText.textContent = formatarTempo(tempoMs);

    timerDisplay.appendChild(dot);
    timerDisplay.appendChild(timeText);
    metaWrap.appendChild(timerDisplay);

    if (item.duracao) {
      const dur = document.createElement("span");
      dur.className = "duration-badge";
      dur.textContent = item.duracao;
      metaWrap.appendChild(dur);
    }

    const timerActions = document.createElement("div");
    timerActions.className = "item-timer-actions";

    const toggleTimerBtn = document.createElement("button");
    toggleTimerBtn.className = "timer-btn" + (ativo ? " active" : "");
    toggleTimerBtn.textContent = ativo ? "⏸ Pausar" : "▶ Iniciar";
    toggleTimerBtn.title = ativo ? "Pausar cronômetro" : "Iniciar cronômetro";
    toggleTimerBtn.onclick = () => alternarCronometro(item);

    const resetTimerBtn = document.createElement("button");
    resetTimerBtn.className = "timer-btn reset-btn";
    resetTimerBtn.setAttribute("data-reset-id", String(item.id));
    resetTimerBtn.textContent = "↺";
    resetTimerBtn.title = "Zerar cronômetro";
    resetTimerBtn.disabled = tempoMs < 1000 && !ativo;
    resetTimerBtn.onclick = () => zerarCronometro(item);

    timerActions.appendChild(toggleTimerBtn);
    timerActions.appendChild(resetTimerBtn);

    timerRow.appendChild(metaWrap);
    timerRow.appendChild(timerActions);

    li.appendChild(mainRow);
    li.appendChild(timerRow);
    ul.appendChild(li);
  });
}

function renderizarLista(ulId, itens, onToggle, onEdit, onDelete, opcoes = {}) {
  const ul = document.getElementById(ulId);
  if (!ul) return;
  renderizarListaElementos(ul, itens, onToggle, onEdit, onDelete, opcoes);
}

function criarNovoItem(texto) {
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    texto,
    duracao: "",
    trilha: "",
    padrao: false,
    done: false,
    elapsedMs: 0,
    runningSince: null
  };
}

function addChamado() {
  const input = document.getElementById("input-chamado");
  const val = input.value.trim();
  if (!val) return;
  state.chamados.push(criarNovoItem(val));
  input.value = "";
  salvarEstado();
}

function addModulo(trilha) {
  const input = document.getElementById("input-" + trilha);
  const val = input.value.trim();
  if (!val) return;
  state.trilhas[trilha].push(criarNovoItem(val));
  input.value = "";
  salvarEstado();
}

/* ===========================
   LEITURA DIÁRIA & SEMANAL
   =========================== */

function sincronizarHistoricoHojeNoObjeto(estadoObj) {
  const hoje = obterDataLocalISO();
  if (!estadoObj.leitura.historico || typeof estadoObj.leitura.historico !== "object") {
    estadoObj.leitura.historico = {};
  }
  estadoObj.leitura.historico[hoje] = {
    edu: estadoObj.leitura.edu,
    rec: estadoObj.leitura.rec,
    livroEdu: estadoObj.leitura.livroEdu || "",
    livroRec: estadoObj.leitura.livroRec || ""
  };
}

function alterarLeitura(tipo, delta) {
  state.leitura[tipo] = Math.max(0, Math.min(180, state.leitura[tipo] + delta));
  sincronizarHistoricoHojeNoObjeto(state);
  salvarEstado();
}

function atualizarLivroLeitura(campo, valor) {
  state.leitura[campo] = valor;
  sincronizarHistoricoHojeNoObjeto(state);
  persistirEstado();
  atualizarResumoLivrosSemana();
}

function salvarNotas(texto) {
  state.leitura.notas = texto;
  persistirEstado();
}

function novoDiaLeitura() {
  state.leitura.edu = 0;
  state.leitura.rec = 0;
  state.leitura.notas = "";
  sincronizarHistoricoHojeNoObjeto(state);
  salvarEstado();
}

function alterarTamanhoLeitura(tamanho) {
  if (!["compacto", "padrao", "expandido"].includes(tamanho)) return;
  state.leitura.layoutTamanho = tamanho;
  state.leitura.recolhido = false;
  salvarEstado();
}

function alternarRecolherLeitura() {
  state.leitura.recolhido = !state.leitura.recolhido;
  salvarEstado();
}

function obterDiasSemanaOffset(offsetSemanas = 0) {
  const hoje = new Date();
  const diaSemana = hoje.getDay(); // 0=Dom, 1=Seg...
  const diffParaSegunda = diaSemana === 0 ? -6 : 1 - diaSemana;
  const segunda = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + diffParaSegunda + offsetSemanas * 7);
  const nomes = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

  return nomes.map((nome, idx) => {
    const dt = new Date(segunda.getFullYear(), segunda.getMonth(), segunda.getDate() + idx);
    return {
      nome,
      iso: obterDataLocalISO(dt),
      ehHoje: obterDataLocalISO(dt) === obterDataLocalISO(hoje)
    };
  });
}

function atualizarResumoLivrosSemana() {
  const logEl = document.getElementById("weekly-books-log");
  if (!logEl) return;
  logEl.innerHTML = "";

  const diasSemanaAtual = obterDiasSemanaOffset(0);
  const livros = new Set();
  diasSemanaAtual.forEach(d => {
    const reg = state.leitura.historico[d.iso];
    if (reg) {
      if (reg.livroEdu && reg.livroEdu.trim()) livros.add(`Edu: ${reg.livroEdu.trim()}`);
      if (reg.livroRec && reg.livroRec.trim()) livros.add(`Rec: ${reg.livroRec.trim()}`);
    }
  });
  if (state.leitura.livroEdu.trim()) livros.add(`Edu: ${state.leitura.livroEdu.trim()}`);
  if (state.leitura.livroRec.trim()) livros.add(`Rec: ${state.leitura.livroRec.trim()}`);

  const prefix = document.createElement("span");
  prefix.textContent = "Livros da semana:";
  logEl.appendChild(prefix);

  if (livros.size === 0) {
    const vazio = document.createElement("span");
    vazio.textContent = "preencha acima o livro educacional e/ou recreativo que está lendo.";
    logEl.appendChild(vazio);
    return;
  }

  livros.forEach(titulo => {
    const pill = document.createElement("span");
    pill.className = "book-log-pill";
    pill.textContent = titulo;
    logEl.appendChild(pill);
  });
}

function renderizarLeituraSemanal() {
  const panel = document.getElementById("panel-leitura");
  if (!panel) return;

  panel.classList.remove("size-compacto", "size-padrao", "size-expandido", "collapsed");
  panel.classList.add("size-" + state.leitura.layoutTamanho);
  if (state.leitura.recolhido) panel.classList.add("collapsed");

  document.querySelectorAll(".size-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-size") === state.leitura.layoutTamanho);
  });

  const collapseBtn = document.getElementById("btn-collapse-leitura");
  if (collapseBtn) {
    collapseBtn.textContent = state.leitura.recolhido ? "Expandir" : "Recolher";
  }

  document.getElementById("livro-edu").value = state.leitura.livroEdu || "";
  document.getElementById("pagina-edu").value = state.leitura.paginaEdu || "";
  document.getElementById("livro-rec").value = state.leitura.livroRec || "";
  document.getElementById("pagina-rec").value = state.leitura.paginaRec || "";

  const diasAtual = obterDiasSemanaOffset(0);
  const diasAnterior = obterDiasSemanaOffset(-1);

  let totalAtual = 0;
  let diasMetaBatida = 0;
  let diasComRegistro = 0;
  const valoresDias = diasAtual.map(d => {
    const reg = state.leitura.historico[d.iso] || { edu: 0, rec: 0 };
    const total = (reg.edu || 0) + (reg.rec || 0);
    totalAtual += total;
    if (total >= 30) diasMetaBatida += 1;
    if (total > 0) diasComRegistro += 1;
    return { ...d, edu: reg.edu || 0, rec: reg.rec || 0, total };
  });

  let totalAnterior = 0;
  diasAnterior.forEach(d => {
    const reg = state.leitura.historico[d.iso];
    if (reg) totalAnterior += (reg.edu || 0) + (reg.rec || 0);
  });

  const media = diasComRegistro ? Math.round(totalAtual / diasComRegistro) : 0;
  const diffSemana = totalAtual - totalAnterior;
  const textoComparativo = totalAnterior === 0
    ? (totalAtual > 0 ? `+${totalAtual}m (início)` : "Sem base anterior")
    : `${diffSemana >= 0 ? "+" : ""}${diffSemana}m vs sem. ant.`;

  const statsEl = document.getElementById("weekly-reading-stats");
  statsEl.innerHTML = "";
  const cards = [
    { label: "Total Semana", val: `${totalAtual} / 210m`, cls: "" },
    { label: "Meta (30m+)", val: `${diasMetaBatida} / 7 dias`, cls: diasMetaBatida > 0 ? "pos" : "" },
    { label: "Média nos Dias Lidos", val: `${media} min/dia`, cls: "" },
    { label: "Comparativo", val: textoComparativo, cls: diffSemana >= 0 && totalAtual > 0 ? "pos" : (totalAnterior > 0 ? "neg" : "") }
  ];

  cards.forEach(c => {
    const card = document.createElement("div");
    card.className = "weekly-stat-card";
    const lbl = document.createElement("div");
    lbl.className = "weekly-stat-label";
    lbl.textContent = c.label;
    const val = document.createElement("div");
    val.className = "weekly-stat-value" + (c.cls ? " " + c.cls : "");
    val.textContent = c.val;
    card.appendChild(lbl);
    card.appendChild(val);
    statsEl.appendChild(card);
  });

  const maxMin = Math.max(60, ...valoresDias.map(v => v.total));
  const barsEl = document.getElementById("weekly-reading-bars");
  barsEl.innerHTML = "";
  valoresDias.forEach(d => {
    const col = document.createElement("div");
    col.className = "weekly-bar-col";
    col.title = `${d.nome} (${d.iso}): ${d.edu}m educacional + ${d.rec}m recreativa = ${d.total}m`;

    const minLbl = document.createElement("span");
    minLbl.className = "weekly-bar-min";
    minLbl.textContent = d.total > 0 ? `${d.total}m` : "-";

    const track = document.createElement("div");
    track.className = "weekly-bar-track";

    const goalLine = document.createElement("div");
    goalLine.className = "weekly-bar-goal";
    goalLine.style.bottom = `${Math.min(100, (30 / maxMin) * 100)}%`;

    const segEdu = document.createElement("div");
    segEdu.className = "weekly-bar-seg";
    segEdu.style.background = "var(--blue)";
    segEdu.style.height = `${Math.min(100, (d.edu / maxMin) * 100)}%`;

    const segRec = document.createElement("div");
    segRec.className = "weekly-bar-seg";
    segRec.style.background = "var(--green)";
    segRec.style.height = `${Math.min(100, (d.rec / maxMin) * 100)}%`;

    track.appendChild(segEdu);
    track.appendChild(segRec);
    track.appendChild(goalLine);

    const dayLbl = document.createElement("span");
    dayLbl.className = "weekly-bar-day" + (d.ehHoje ? " today" : "");
    dayLbl.textContent = d.nome;

    col.appendChild(minLbl);
    col.appendChild(track);
    col.appendChild(dayLbl);
    barsEl.appendChild(col);
  });

  const sub = document.getElementById("reading-summary-subtitle");
  if (sub) {
    const livroAtualResumo = [state.leitura.livroEdu, state.leitura.livroRec].filter(Boolean).join(" • ");
    sub.textContent = livroAtualResumo
      ? `Lendo: ${livroAtualResumo} • Semana: ${totalAtual} min`
      : `Meta: 30 min/dia • Semana: ${totalAtual} min (${diasMetaBatida}/7 dias na meta)`;
  }

  atualizarResumoLivrosSemana();
}

/* ===========================
   BACKUP, KPIs E RENDER GERAL
   =========================== */

function resetarTudo() {
  if (confirm("Deseja restaurar todos os chamados, agenda, ambientes, módulos, cronômetros e leitura para o padrão inicial?")) {
    state = normalizarEstado(null);
    salvarEstado();
  }
}

function exportarBackup() {
  const agora = Date.now();
  const copia = JSON.parse(JSON.stringify(state));
  [
    ...Object.values(copia.agendaSemana || {}),
    copia.chamados,
    copia.trilhas.trainee,
    copia.trilhas.linux,
    copia.trilhas.docker,
    copia.trilhas.bootcamp
  ].forEach(lista => {
    lista.forEach(item => {
      if (item.runningSince != null) {
        item.elapsedMs = (item.elapsedMs || 0) + Math.max(0, agora - item.runningSince);
        item.runningSince = null;
      }
    });
  });

  const blob = new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dataHoje = obterDataLocalISO();
  link.href = url;
  link.download = `painel-diario-backup-${dataHoje}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importarBackup(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const dados = JSON.parse(String(reader.result));
      state = normalizarEstado(dados);
      salvarEstado();
    } catch (e) {
      alert("Arquivo de backup inválido.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function atualizarKPIs() {
  const totalChamados = state.chamados.length;
  const feitosChamados = state.chamados.filter(c => c.done).length;
  const pctChamados = totalChamados ? Math.round((feitosChamados / totalChamados) * 100) : 0;
  document.getElementById("kpi-chamados").textContent = `${feitosChamados} / ${totalChamados}`;
  document.getElementById("bar-chamados").style.width = `${pctChamados}%`;

  const totalTrainee = state.trilhas.trainee.length;
  const feitosTrainee = state.trilhas.trainee.filter(m => m.done).length;
  const pctTrainee = totalTrainee ? Math.round((feitosTrainee / totalTrainee) * 100) : 0;
  document.getElementById("kpi-trainee").textContent = `${pctTrainee}%`;
  document.getElementById("bar-trainee").style.width = `${pctTrainee}%`;

  const cursosItens = [
    ...state.trilhas.linux,
    ...state.trilhas.docker,
    ...state.trilhas.bootcamp
  ];
  const feitosCursos = cursosItens.filter(m => m.done).length;
  const pctCursos = cursosItens.length ? Math.round((feitosCursos / cursosItens.length) * 100) : 0;
  document.getElementById("kpi-cursos").textContent = `${pctCursos}%`;
  document.getElementById("bar-cursos").style.width = `${pctCursos}%`;

  const totalMin = state.leitura.edu + state.leitura.rec;
  const pctLeitura = Math.min(100, Math.round((totalMin / 30) * 100));
  document.getElementById("kpi-leitura").textContent = `${totalMin} / 30 min`;
  document.getElementById("bar-leitura").style.width = `${pctLeitura}%`;

  document.getElementById("time-edu").textContent = `${state.leitura.edu} / 15m`;
  document.getElementById("bar-edu").style.width = `${Math.min(100, (state.leitura.edu / 15) * 100)}%`;

  document.getElementById("time-rec").textContent = `${state.leitura.rec} / 15m`;
  document.getElementById("bar-rec").style.width = `${Math.min(100, (state.leitura.rec / 15) * 100)}%`;

  document.getElementById("notas-leitura").value = state.leitura.notas || "";
}

function alternarConclusaoItem(lista, idx) {
  const item = lista[idx];
  item.done = !item.done;
  if (item.done) {
    pausarItem(item);
  }
  salvarEstado();
}

function renderizarTudo() {
  renderizarPlanoExecucao();
  renderizarDias();
  renderizarAmbientesChamados();
  renderizarLeituraSemanal();
  renderizarHubEstudos();

  renderizarLista(
    "list-chamados",
    state.chamados,
    (i) => alternarConclusaoItem(state.chamados, i),
    (i, txt) => { state.chamados[i].texto = txt; persistirEstado(); },
    (i) => { state.chamados.splice(i, 1); salvarEstado(); },
    { detectarAmbiente: true }
  );

  ["trainee", "linux", "docker", "bootcamp"].forEach(trilha => {
    renderizarLista(
      "list-" + trilha,
      state.trilhas[trilha],
      (i) => alternarConclusaoItem(state.trilhas[trilha], i),
      (i, txt) => { state.trilhas[trilha][i].texto = txt; persistirEstado(); },
      (i) => { state.trilhas[trilha].splice(i, 1); salvarEstado(); }
    );
  });

  atualizarKPIs();
  atualizarCronometrosNaTela();
  gerenciarIntervaloCronometro();
}

function configurarAtalhosTeclado() {
  document.getElementById("input-chamado").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addChamado();
  });

  ["trainee", "linux", "docker", "bootcamp"].forEach(trilha => {
    document.getElementById("input-" + trilha).addEventListener("keydown", (e) => {
      if (e.key === "Enter") addModulo(trilha);
    });
  });

  window.addEventListener("beforeunload", persistirEstado);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      persistirEstado();
    }
  });
}

configurarAtalhosTeclado();
renderizarTudo();


// ===== Central de Matérias, Bootcamps, Materiais & Prints =====
function garantirHubEstudos() {
  if (!Array.isArray(state.hubEstudos)) {
    state.hubEstudos = [];
    persistirEstado();
  }
  return state.hubEstudos;
}

function toggleFormNovoEstudo(forcar) {
  const form = document.getElementById("hub-form-novo");
  if (!form) return;
  if (typeof forcar === "boolean") {
    form.classList.toggle("hidden", !forcar);
  } else {
    form.classList.toggle("hidden");
  }
}

function adicionarItemHubEstudos() {
  const tituloEl = document.getElementById("hub-novo-titulo");
  const catEl = document.getElementById("hub-novo-categoria");
  const statusEl = document.getElementById("hub-novo-status");
  const matEl = document.getElementById("hub-novo-materiais");

  const titulo = (tituloEl?.value || "").trim();
  if (!titulo) {
    tituloEl?.focus();
    return;
  }

  const lista = garantirHubEstudos();
  lista.unshift({
    id: "hub-" + Date.now(),
    titulo,
    categoria: catEl?.value || "Matéria",
    status: statusEl?.value || "Em andamento",
    materiais: (matEl?.value || "").trim(),
    links: [],
    prints: []
  });

  if (tituloEl) tituloEl.value = "";
  if (matEl) matEl.value = "";
  toggleFormNovoEstudo(false);
  persistirEstado();
  renderizarHubEstudos();
}

function removerItemHubEstudos(id) {
  const lista = garantirHubEstudos();
  const idx = lista.findIndex(item => item.id === id);
  if (idx === -1) return;
  lista.splice(idx, 1);
  persistirEstado();
  renderizarHubEstudos();
}

function atualizarStatusHub(id, novoStatus) {
  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item) return;
  item.status = novoStatus;
  persistirEstado();
  renderizarHubEstudos();
}

function atualizarMateriaisHub(id, texto) {
  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item) return;
  item.materiais = texto;
  persistirEstado();
}

function adicionarLinkHub(id) {
  const tituloInput = document.getElementById("hub-link-titulo-" + id);
  const urlInput = document.getElementById("hub-link-url-" + id);
  const urlRaw = (urlInput?.value || "").trim();
  if (!urlRaw) {
    urlInput?.focus();
    return;
  }
  const url = /^https?:\/\//i.test(urlRaw) ? urlRaw : "https://" + urlRaw;
  const titulo = (tituloInput?.value || "").trim() || url;

  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item) return;
  if (!Array.isArray(item.links)) item.links = [];
  item.links.push({ titulo, url });

  if (tituloInput) tituloInput.value = "";
  if (urlInput) urlInput.value = "";
  persistirEstado();
  renderizarHubEstudos();
}

function removerLinkHub(id, linkIndex) {
  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item || !Array.isArray(item.links)) return;
  item.links.splice(linkIndex, 1);
  persistirEstado();
  renderizarHubEstudos();
}

function adicionarPrintsHub(id, files) {
  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item || !files || !files.length) return;
  if (!Array.isArray(item.prints)) item.prints = [];

  Array.from(files).forEach(file => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      item.prints.push({
        nome: file.name,
        dataUrl: e.target.result
      });
      persistirEstado();
      renderizarHubEstudos();
    };
    reader.readAsDataURL(file);
  });
}

function removerPrintHub(id, printIndex) {
  const item = garantirHubEstudos().find(x => x.id === id);
  if (!item || !Array.isArray(item.prints)) return;
  item.prints.splice(printIndex, 1);
  persistirEstado();
  renderizarHubEstudos();
}

function abrirModalPrint(dataUrl, legenda) {
  const modal = document.getElementById("hub-print-modal");
  const img = document.getElementById("hub-print-modal-img");
  const leg = document.getElementById("hub-print-modal-legenda");
  if (!modal || !img) return;
  img.src = dataUrl;
  if (leg) leg.textContent = legenda || "";
  modal.classList.remove("hidden");
}

function fecharModalPrint(event) {
  if (event && event.target && event.target.id !== "hub-print-modal") return;
  const modal = document.getElementById("hub-print-modal");
  if (modal) modal.classList.add("hidden");
}

function escaparHtmlHub(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderizarHubEstudos() {
  const grid = document.getElementById("hub-estudos-grid");
  const countEl = document.getElementById("hub-estudos-count");
  if (!grid) return;

  const lista = garantirHubEstudos();
  const busca = (document.getElementById("hub-busca")?.value || "").trim().toLowerCase();
  const catFiltro = document.getElementById("hub-filtro-categoria")?.value || "todas";

  const filtrados = lista.filter(item => {
    if (catFiltro !== "todas" && item.categoria !== catFiltro) return false;
    if (!busca) return true;
    const textoLinks = (item.links || []).map(l => `${l.titulo} ${l.url}`).join(" ");
    const alvo = `${item.titulo} ${item.categoria} ${item.status} ${item.materiais || ""} ${textoLinks}`.toLowerCase();
    return alvo.includes(busca);
  });

  if (countEl) {
    countEl.textContent = `${filtrados.length} ${filtrados.length === 1 ? "item" : "itens"}`;
  }

  if (filtrados.length === 0) {
    grid.innerHTML = `<p class="panel-subtitle">Nenhuma matéria, bootcamp ou material encontrado.</p>`;
    return;
  }

  grid.innerHTML = filtrados.map(item => {
    const statusClass = item.status === "Concluído"
      ? "status-concluido"
      : item.status === "Pausado"
        ? "status-pausado"
        : "";

    const linksHtml = (item.links || []).map((link, idx) => `
      <div class="hub-link-item">
        <a href="${escaparHtmlHub(link.url)}" target="_blank" rel="noopener noreferrer">${escaparHtmlHub(link.titulo)} ↗</a>
        <button type="button" class="btn-icon" title="Remover link" onclick="removerLinkHub('${item.id}', ${idx})">✕</button>
      </div>
    `).join("");

    const printsHtml = (item.prints || []).map((print, idx) => `
      <div class="hub-print-thumb" onclick="abrirModalPrint('${print.dataUrl}', '${escaparHtmlHub(print.nome)}')">
        <img src="${print.dataUrl}" alt="${escaparHtmlHub(print.nome)}" />
        <button type="button" class="hub-print-remove" title="Remover print" onclick="event.stopPropagation(); removerPrintHub('${item.id}', ${idx})">✕</button>
      </div>
    `).join("");

    return `
      <article class="hub-card">
        <div class="hub-card-top">
          <div>
            <h3 class="hub-card-title">${escaparHtmlHub(item.titulo)}</h3>
            <div class="hub-card-badges">
              <span class="hub-badge">${escaparHtmlHub(item.categoria)}</span>
              <span class="hub-badge ${statusClass}">${escaparHtmlHub(item.status)}</span>
            </div>
          </div>
          <div class="hub-card-badges">
            <select aria-label="Status" onchange="atualizarStatusHub('${item.id}', this.value)">
              <option value="Em andamento" ${item.status === "Em andamento" ? "selected" : ""}>Em andamento</option>
              <option value="Planejado" ${item.status === "Planejado" ? "selected" : ""}>Planejado</option>
              <option value="Pausado" ${item.status === "Pausado" ? "selected" : ""}>Pausado</option>
              <option value="Concluído" ${item.status === "Concluído" ? "selected" : ""}>Concluído</option>
            </select>
            <button type="button" class="btn-icon" title="Excluir item" onclick="removerItemHubEstudos('${item.id}')">🗑</button>
          </div>
        </div>

        <span class="hub-section-label">Materiais &amp; Anotações</span>
        <textarea rows="2" placeholder="Anotações, capítulos, comandos, resumo..." oninput="atualizarMateriaisHub('${item.id}', this.value)">${escaparHtmlHub(item.materiais || "")}</textarea>

        <span class="hub-section-label">Links de Estudo</span>
        <div class="hub-links-list">${linksHtml}</div>
        <div class="hub-add-link-row">
          <input type="text" id="hub-link-titulo-${item.id}" placeholder="Nome do link" />
          <input type="text" id="hub-link-url-${item.id}" placeholder="https://..." />
          <button type="button" class="btn-secondary btn-compact" onclick="adicionarLinkHub('${item.id}')">+ Link</button>
        </div>

        <span class="hub-section-label">Prints &amp; Imagens</span>
        ${printsHtml ? `<div class="hub-prints-grid">${printsHtml}</div>` : ""}
        <label class="hub-upload-label">
          <span>📎 Adicionar print(s)</span>
          <input type="file" accept="image/*" multiple onchange="adicionarPrintsHub('${item.id}', this.files)" />
        </label>
      </article>
    `;
  }).join("");
}

// ===== Lista Expansível de Trilhas e Histórico do Último Acesso =====
function configurarTrilhasExpansiveis() {
  document.querySelectorAll(".trilhas-grid .panel").forEach(panel => {
    const header = panel.querySelector(".panel-header");
    if (!header || header.dataset.toggleBound) return;
    header.dataset.toggleBound = "1";
    header.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      panel.classList.toggle("is-open");
    });
  });
}

function gerarResumoAtual() {
  const chamadosConcluidos = (state.chamados || []).filter(c => c.feito).map(c => c.texto);
  const trilhasConcluidas = [];
  ["trainee", "linux", "docker", "bootcamp"].forEach(t => {
    const itens = (state.trilhas && state.trilhas[t]) || [];
    itens.filter(i => i.feito).forEach(i => trilhasConcluidas.push(`${t.toUpperCase()}: ${i.texto}`));
  });
  const leituraMin = state.leitura ? (state.leitura.minutosHoje || 0) : 0;
  const livroAtual = state.leitura && state.leitura.livroAtual ? state.leitura.livroAtual : "Nenhum livro informado";

  return {
    dataHora: new Date().toLocaleString("pt-BR"),
    chamadosConcluidos,
    trilhasConcluidas,
    leituraMin,
    livroAtual,
    totalArsenal: Array.isArray(state.hubEstudos) ? state.hubEstudos.length : 0
  };
}

function registrarUltimoAcesso() {
  state.ultimoAcessoResumo = gerarResumoAtual();
  persistirEstado();
}

function abrirHistorico() {
  const modal = document.getElementById("historico-modal");
  const conteudo = document.getElementById("historico-conteudo");
  if (!modal || !conteudo) return;

  const h = state.ultimoAcessoResumo || gerarResumoAtual();
  const listaChamados = h.chamadosConcluidos && h.chamadosConcluidos.length
    ? h.chamadosConcluidos.map(c => `<li>${escaparHtmlHub(c)}</li>`).join("")
    : "<li>Nenhum chamado concluído registrado.</li>";
  const listaTrilhas = h.trilhasConcluidas && h.trilhasConcluidas.length
    ? h.trilhasConcluidas.map(t => `<li>${escaparHtmlHub(t)}</li>`).join("")
    : "<li>Nenhuma etapa de trilha concluída registrada.</li>";

  conteudo.innerHTML = `
    <div class="historico-bloco">
      <strong>Último registro:</strong> ${escaparHtmlHub(h.dataHora)}
    </div>
    <div class="historico-bloco">
      <strong>Leitura:</strong> ${h.leituraMin} min • ${escaparHtmlHub(h.livroAtual)}
    </div>
    <div class="historico-bloco">
      <strong>Chamados concluídos:</strong>
      <ul style="margin:6px 0 0 18px; padding:0;">${listaChamados}</ul>
    </div>
    <div class="historico-bloco">
      <strong>Estudos / Trilhas concluídas:</strong>
      <ul style="margin:6px 0 0 18px; padding:0;">${listaTrilhas}</ul>
    </div>
    <div class="historico-bloco">
      <strong>Arsenal de Estudos:</strong> ${h.totalArsenal} itens salvos
    </div>
  `;

  modal.classList.remove("hidden");
}

function fecharHistorico(event) {
  if (event && event.target && event.target.id !== "historico-modal") return;
  const modal = document.getElementById("historico-modal");
  if (modal) modal.classList.add("hidden");
}

window.addEventListener("beforeunload", registrarUltimoAcesso);
configurarTrilhasExpansiveis();

// ===== Controle de Acesso Básico (Usuário + Senha 4 dígitos) =====
const AUTH_CONFIG = {
  usuario: "Paulo",
  senha: "1727",
  sessionKey: "painel_estudos_auth_ok"
};

function verificarAutenticacao() {
  const autenticado = sessionStorage.getItem(AUTH_CONFIG.sessionKey) === "1";
  const gate = document.getElementById("auth-gate");
  const app = document.getElementById("app-container");
  if (!gate || !app) return;
  gate.classList.toggle("hidden", autenticado);
  app.classList.toggle("hidden", !autenticado);
}

function realizarLogin(event) {
  event.preventDefault();
  const usuario = (document.getElementById("auth-usuario")?.value || "").trim().toLowerCase();
  const senha = (document.getElementById("auth-senha")?.value || "").trim();
  const erro = document.getElementById("auth-erro");

  if (usuario === AUTH_CONFIG.usuario.toLowerCase() && senha === AUTH_CONFIG.senha) {
    sessionStorage.setItem(AUTH_CONFIG.sessionKey, "1");
    if (erro) erro.classList.add("hidden");
    verificarAutenticacao();
  } else {
    if (erro) erro.classList.remove("hidden");
  }
}

verificarAutenticacao();
