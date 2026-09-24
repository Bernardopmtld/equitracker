// ══════════════════════════════════════════════════════════════════
//  TRANSLATIONS
// ══════════════════════════════════════════════════════════════════
const T = {
  en:{
    'nav.features':'Features','nav.log':'Log a ride','nav.athlete':"Athlete's Area",
    'nav.myArea':'My Area','nav.signin':'Sign in','nav.signout':'Sign out',
    'nav.openMenu':'Open navigation','nav.closeMenu':'Close navigation',
    'theme.dark':'Switch to dark mode','theme.light':'Switch to light mode',
    'modal.sub':'Your equestrian performance tracker',
    'modal.signin':'Sign in','modal.signup':'Create account',
    'modal.email':'Email','modal.password':'Password','modal.name':'Your name',
    'modal.show':'Show','modal.hide':'Hide','modal.confirmPw':'Confirm password',
    'modal.createBtn':'Create account',
    'modal.emailErr':'Please enter a valid email.','modal.pwErr':'Please enter your password.',
    'modal.nameErr':'Please enter your name.','modal.pwLenErr':'Password must be at least 8 characters.',
    'modal.pwMatchErr':"Passwords don't match.",
    'modal.noAccount':"No account yet? <span onclick=\"switchTab('signup')\">Create one free</span>",
    'modal.hasAccount':"Already have an account? <span onclick=\"switchTab('signin')\">Sign in</span>",
    'modal.confirmMsg':'✅ Account created! Check your email to confirm, then sign in.',
    'modal.signinBtn':'Sign in','modal.signupBtn':'Create account',
    'hero.badge':'🏆 Built for equestrian athletes',
    'hero.h1':'Train smarter, <em>ride better</em>',
    'hero.desc':'EquiTrack gives equestrian athletes a complete performance log — from daily rides and dressage scores to horse health and competition results.',
    'hero.cta':'Get started free','hero.cta2':'See how it works',
    'hero.dashGreeting':'Good morning,','hero.rides':'Rides',
    'hero.thisMonth':'this month','hero.avgScore':'Avg score','hero.hours':'Hours',
    'hero.recentSessions':'Recent sessions',
    'features.eyebrow':'Everything you need','features.h2':'Tools built for the equestrian world',
    'features.desc':'Whether you compete in dressage, show jumping, eventing, or trail riding, EquiTrack adapts to your training style.',
    'features.f1title':'Session logging','features.f1desc':'Log every ride with duration, discipline, horse, gait work, notes, and a personal rating.',
    'features.f2title':'Horse health tracker','features.f2desc':"Monitor each horse's health, shoeing schedule, vet visits, feed, and fitness level.",
    'features.f3title':'Competition results','features.f3desc':"Record scores, placements, and judges' remarks from every competition.",
    'features.f4title':'Performance analytics','features.f4desc':'Visualize trends across weeks and months. See which training types improve your scores.',
    'features.f5title':'Goal setting','features.f5desc':'Set weekly ride targets, dressage score goals, or competition milestones.',
    'features.f6title':'Coach sharing','features.f6desc':'Share your session logs and competition history with your trainer for faster feedback.',
    'disc.eyebrow':'Supported disciplines','disc.h2':'Every equestrian discipline, covered',
    'disc.desc':'EquiTrack is designed for all equestrian sports, with discipline-specific metrics and scoring.',
    'disc.d1':'Dressage','disc.d2':'Show jumping','disc.d3':'Eventing',
    'disc.d4':'Endurance','disc.d5':'Reining','disc.d6':'Cross-country',
    'disc.d7':'Vaulting','disc.d8':'Trail riding','disc.d9':'Western pleasure',
    'tracker.eyebrow':'Try it now','tracker.h2':'Log a ride in seconds',
    'tracker.desc':'Fill in your session details and build your personal training history.',
    'tracker.formTitle':'🐴 New session log','tracker.horse':'Horse name',
    'tracker.discipline':'Discipline','tracker.select':'Select…',
    'tracker.duration':'Duration (min)','tracker.score':'Score (%)','tracker.date':'Date',
    'tracker.rating':'Session rating','tracker.notes':'Notes',
    'tracker.logBtn':'Log this session →','tracker.successMsg':'Session logged!',
    'tracker.successSub':'Your ride has been added to your training history.',
    'tracker.logAnother':'Log another',
    'athlete.eyebrow':'Performance insights','athlete.h2':"Athlete's Area",
    'athlete.desc':'Track your evolution over time — rides, duration, scores, and discipline breakdown.',
    'athlete.last30':'Last 30 days','athlete.last90':'Last 90 days',
    'athlete.lastYear':'Last year','athlete.allTime':'All time',
    'athlete.lockedTitle':'Your performance charts await',
    'athlete.lockedSub':'Sign in and log your first session to see your evolution over time.',
    'athlete.lockedCta':'Get started free',
    'kpi.totalRides':'Total rides','kpi.sessions':'sessions',
    'kpi.totalTime':'Total time','kpi.avgScore':'Avg score','kpi.avgRating':'Avg rating',
    'chart.ridesOverTime':'Rides over time','chart.ridesOverTimeSub':'Sessions logged per week',
    'chart.scoreEvolution':'Score evolution','chart.scoreEvolutionSub':'Avg competition score per session',
    'chart.disciplineBreakdown':'Discipline breakdown','chart.disciplineBreakdownSub':'Sessions by discipline',
    'chart.durationTrend':'Duration trend','chart.durationTrendSub':'Avg ride duration per week (min)',
    'chart.ratingTrend':'Rating trend','chart.ratingTrendSub':'Self-assessed session quality over time',
    'faq.eyebrow':'Common questions','faq.h2':'Questions about EquiTrack',
    'faq.desc':'Everything you need to know about tracking your equestrian performance.',
    'faq.q1':'Who is EquiTrack designed for?','faq.a1':'Any equestrian athlete — amateur or professional — who wants to track training progress, horse health, and competition performance.',
    'faq.q2':'Can I track multiple horses?','faq.a2':'Yes. EquiTrack supports unlimited horses, each with their own health records, session logs, and performance history.',
    'faq.q3':'Does EquiTrack work for dressage scoring?','faq.a3':'Absolutely. Log test marks by movement, track percentage scores, and monitor progression over time.',
    'faq.q4':'Can I share logs with my trainer?','faq.a4':'Yes. Share read-only or collaborative access with your coach so they can review sessions and leave feedback.',
    'faq.q5':'Is there a mobile app?','faq.a5':'EquiTrack is a progressive web app — works on any device and can be saved to your home screen.',
    'faq.q6':'Is my data private and secure?','faq.a6':'All data is encrypted and private. Passwords are hashed by Supabase — never stored in plain text.',
    'cta.h2':'Ready to ride smarter?','cta.desc':'Join equestrian athletes already using EquiTrack to train more intentionally and compete with confidence.',
    'cta.btn':'Start tracking for free',
    'footer.privacy':'Privacy','footer.terms':'Terms','footer.tagline':'Built for equestrian athletes worldwide',
  },
  pt:{
    'nav.features':'Funcionalidades','nav.log':'Registrar treino','nav.athlete':'Área do Atleta',
    'nav.myArea':'Minha Área','nav.signin':'Entrar','nav.signout':'Sair',
    'nav.openMenu':'Abrir navegação','nav.closeMenu':'Fechar navegação',
    'theme.dark':'Ativar modo escuro','theme.light':'Ativar modo claro',
    'modal.sub':'Seu rastreador de desempenho equestre',
    'modal.signin':'Entrar','modal.signup':'Criar conta',
    'modal.email':'E-mail','modal.password':'Senha','modal.name':'Seu nome',
    'modal.show':'Ver','modal.hide':'Ocultar','modal.confirmPw':'Confirmar senha',
    'modal.createBtn':'Criar conta',
    'modal.emailErr':'Por favor, insira um e-mail válido.','modal.pwErr':'Por favor, insira sua senha.',
    'modal.nameErr':'Por favor, insira seu nome.','modal.pwLenErr':'A senha deve ter pelo menos 8 caracteres.',
    'modal.pwMatchErr':'As senhas não coincidem.',
    'modal.noAccount':"Não tem conta? <span onclick=\"switchTab('signup')\">Crie uma gratuitamente</span>",
    'modal.hasAccount':"Já tem conta? <span onclick=\"switchTab('signin')\">Entrar</span>",
    'modal.confirmMsg':'✅ Conta criada! Verifique seu e-mail para confirmar e depois entre.',
    'modal.signinBtn':'Entrar','modal.signupBtn':'Criar conta',
    'hero.badge':'🏆 Feito para atletas de hipismo',
    'hero.h1':'Treine melhor, <em>cavalque com excelência</em>',
    'hero.desc':'O EquiTrack oferece aos atletas equestres um registro completo de desempenho — de treinos diários à saúde do cavalo e resultados de competição.',
    'hero.cta':'Comece gratuitamente','hero.cta2':'Veja como funciona',
    'hero.dashGreeting':'Bom dia,','hero.rides':'Treinos',
    'hero.thisMonth':'este mês','hero.avgScore':'Nota média','hero.hours':'Horas',
    'hero.recentSessions':'Sessões recentes',
    'features.eyebrow':'Tudo que você precisa','features.h2':'Ferramentas para o mundo equestre',
    'features.desc':'Seja adestramento, salto, três dias ou equitação de trilha, o EquiTrack se adapta ao seu estilo de treino.',
    'features.f1title':'Registro de sessões','features.f1desc':'Registre cada treino com duração, modalidade, cavalo, notas e uma avaliação pessoal.',
    'features.f2title':'Saúde do cavalo','features.f2desc':'Monitore a saúde de cada cavalo, ferrageamento, visitas veterinárias, alimentação e condicionamento.',
    'features.f3title':'Resultados de competição','features.f3desc':'Registre notas, colocações e observações dos juízes de cada competição.',
    'features.f4title':'Análise de desempenho','features.f4desc':'Visualize tendências ao longo de semanas e meses. Veja quais treinos melhoram suas notas.',
    'features.f5title':'Definição de metas','features.f5desc':'Defina metas semanais de treino, notas de adestramento ou marcos de competição.',
    'features.f6title':'Compartilhamento com treinador','features.f6desc':'Compartilhe seus registros com seu treinador para feedback mais rápido.',
    'disc.eyebrow':'Modalidades suportadas','disc.h2':'Todas as modalidades equestres, cobertas',
    'disc.desc':'O EquiTrack foi criado para todos os esportes equestres, com métricas e pontuações específicas por modalidade.',
    'disc.d1':'Adestramento','disc.d2':'Salto','disc.d3':'Três dias',
    'disc.d4':'Enduro','disc.d5':'Reining','disc.d6':'Cross-country',
    'disc.d7':'Volteio','disc.d8':'Equitação de trilha','disc.d9':'Western pleasure',
    'tracker.eyebrow':'Experimente agora','tracker.h2':'Registre um treino em segundos',
    'tracker.desc':'Preencha os detalhes da sessão e construa seu histórico de treinos.',
    'tracker.formTitle':'🐴 Nova sessão','tracker.horse':'Nome do cavalo',
    'tracker.discipline':'Modalidade','tracker.select':'Selecione…',
    'tracker.duration':'Duração (min)','tracker.score':'Nota (%)','tracker.date':'Data',
    'tracker.rating':'Avaliação da sessão','tracker.notes':'Observações',
    'tracker.logBtn':'Registrar sessão →','tracker.successMsg':'Sessão registrada!',
    'tracker.successSub':'Seu treino foi adicionado ao seu histórico.',
    'tracker.logAnother':'Registrar outra',
    'athlete.eyebrow':'Insights de desempenho','athlete.h2':'Área do Atleta',
    'athlete.desc':'Acompanhe sua evolução — treinos, duração, notas e distribuição por modalidade.',
    'athlete.last30':'Últimos 30 dias','athlete.last90':'Últimos 90 dias',
    'athlete.lastYear':'Último ano','athlete.allTime':'Todo o período',
    'athlete.lockedTitle':'Seus gráficos de desempenho aguardam',
    'athlete.lockedSub':'Entre e registre sua primeira sessão para ver sua evolução ao longo do tempo.',
    'athlete.lockedCta':'Comece gratuitamente',
    'kpi.totalRides':'Total de treinos','kpi.sessions':'sessões',
    'kpi.totalTime':'Tempo total','kpi.avgScore':'Nota média','kpi.avgRating':'Avaliação média',
    'chart.ridesOverTime':'Treinos ao longo do tempo','chart.ridesOverTimeSub':'Sessões registradas por semana',
    'chart.scoreEvolution':'Evolução de notas','chart.scoreEvolutionSub':'Nota média de competição por sessão',
    'chart.disciplineBreakdown':'Distribuição por modalidade','chart.disciplineBreakdownSub':'Sessões por modalidade',
    'chart.durationTrend':'Tendência de duração','chart.durationTrendSub':'Duração média por semana (min)',
    'chart.ratingTrend':'Tendência de avaliação','chart.ratingTrendSub':'Qualidade autoavaliada das sessões',
    'faq.eyebrow':'Perguntas frequentes','faq.h2':'Dúvidas sobre o EquiTrack',
    'faq.desc':'Tudo o que você precisa saber sobre como rastrear seu desempenho equestre.',
    'faq.q1':'Para quem o EquiTrack foi criado?','faq.a1':'Para qualquer atleta equestre — amador ou profissional — que queira acompanhar seu progresso de treino, saúde do cavalo e desempenho em competições.',
    'faq.q2':'Posso rastrear vários cavalos?','faq.a2':'Sim. O EquiTrack suporta cavalos ilimitados, cada um com seus próprios registros de saúde, sessões e histórico de desempenho.',
    'faq.q3':'O EquiTrack funciona para pontuação de adestramento?','faq.a3':'Com certeza. Registre notas por movimento, acompanhe pontuações percentuais e monitore sua progressão ao longo do tempo.',
    'faq.q4':'Posso compartilhar registros com meu treinador?','faq.a4':'Sim. Compartilhe acesso com seu técnico para que ele possa revisar as sessões e deixar feedback.',
    'faq.q5':'Existe um aplicativo móvel?','faq.a5':'O EquiTrack é um aplicativo web progressivo — funciona em qualquer dispositivo e pode ser salvo na tela inicial.',
    'faq.q6':'Meus dados são privados e seguros?','faq.a6':'Todos os dados são criptografados e privados. As senhas são tratadas pelo Supabase — nunca armazenadas em texto simples.',
    'cta.h2':'Pronto para cavalgar melhor?','cta.desc':'Junte-se a atletas equestres que já usam o EquiTrack para treinar com mais inteligência e competir com confiança.',
    'cta.btn':'Começar gratuitamente',
    'footer.privacy':'Privacidade','footer.terms':'Termos','footer.tagline':'Feito para atletas equestres do mundo todo',
  }
};

// ── Cached DOM refs ──────────────────────────────────────────────
const $ = id => document.getElementById(id);
const DOM = {
  modal: $('authModal'), signinLi: $('nav-signin-li'), navUser: $('nav-user'),
  navMenuToggle: $('nav-menu-toggle'), navLinks: $('nav-links'),
  navName: $('nav-name'), navInitials: $('nav-initials'), dbUserName: $('db-user-name'),
  athleteBtn: $('nav-athlete-btn'), athleteLocked: $('athlete-locked'),
  athleteDash: $('athlete-dashboard'), sessionList: $('sessionList'),
  formContent: $('formContent'), successMsg: $('successMsg'),
  kpiRides: $('kpi-rides'), kpiTime: $('kpi-time'), kpiScore: $('kpi-score'), kpiRating: $('kpi-rating'),
};

// ── App state ────────────────────────────────────────────────────
let currentLang = 'en';
let rating = 0;
let sessions = [];       // in-memory session log
let activePeriod = 30;
let charts = {};         // Chart.js instances
let authInitialized = false;

// ── Chart palette ────────────────────────────────────────────────
const PALETTE = { forest:'#2D4A3E', tan:'#C9A96E', blue:'#4A7FB5', amber:'#E8943A', green:'#4CAF50' };
const DISC_COLORS = ['#2D4A3E','#C9A96E','#4A7FB5','#E8943A','#4CAF50','#9B7845','#3D6455','#6B6B6B'];
const THEME_KEY = 'equitrack-theme';
const MOBILE_NAV_QUERY = window.matchMedia('(max-width: 768px)');

// ══════════════════════════════════════════════════════════════════
//  MOBILE NAVIGATION
// ══════════════════════════════════════════════════════════════════
function isMobileNavOpen() {
  return document.body.classList.contains('nav-open');
}

function syncMobileNav() {
  const mobile = MOBILE_NAV_QUERY.matches;
  const open = mobile && isMobileNavOpen();
  const label = T[currentLang][open ? 'nav.closeMenu' : 'nav.openMenu'];

  DOM.navMenuToggle.setAttribute('aria-expanded', String(open));
  DOM.navMenuToggle.setAttribute('aria-label', label);
  DOM.navLinks.toggleAttribute('inert', mobile && !open);
  DOM.navLinks.setAttribute('aria-hidden', String(mobile && !open));
}

function setMobileNavOpen(open) {
  document.body.classList.toggle('nav-open', MOBILE_NAV_QUERY.matches && open);
  syncMobileNav();
}

function closeMobileNav() {
  setMobileNavOpen(false);
}

DOM.navMenuToggle.addEventListener('click', () => setMobileNavOpen(!isMobileNavOpen()));
DOM.navLinks.addEventListener('click', event => {
  if (event.target.closest('a,button')) closeMobileNav();
});
MOBILE_NAV_QUERY.addEventListener('change', closeMobileNav);

// ══════════════════════════════════════════════════════════════════
//  THEME
// ══════════════════════════════════════════════════════════════════
function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getStoredTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncThemeToggles(theme) {
  const dark = theme === 'dark';
  const t = T[currentLang];
  const label = dark ? t['theme.light'] : t['theme.dark'];
  const icon = dark ? '☀️' : '🌙';
  ['theme-toggle', 'theme-toggle-db'].forEach(id => {
    const btn = $(id);
    if (!btn) return;
    btn.textContent = icon;
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', label);
    btn.title = label;
  });
}

function applyTheme(theme) {
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem(THEME_KEY, theme);
  syncThemeToggles(theme);
  refreshChartsForTheme();
}

function toggleTheme() {
  applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function refreshChartsForTheme() {
  if (window._userProfile && sessions.length && DOM.athleteDash.style.display !== 'none') {
    renderAthleteArea();
  }
  if ($('dashboard-view')?.classList.contains('active') && dbSessions.length) {
    renderDbCharts();
  }
}

// ══════════════════════════════════════════════════════════════════
//  CHART HELPERS
// ══════════════════════════════════════════════════════════════════
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function weekKey(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

function avg(arr) {
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
}

function buildWeekMap(sessionList, { positiveRatingOnly = false } = {}) {
  const weekMap = {};
  sessionList.forEach(s => {
    const w = weekKey(s.date);
    if (!weekMap[w]) weekMap[w] = { count: 0, totalDur: 0, scores: [], ratings: [] };
    weekMap[w].count++;
    weekMap[w].totalDur += s.duration;
    if (s.score != null) weekMap[w].scores.push(Number(s.score));
    if (positiveRatingOnly ? s.rating > 0 : s.rating) weekMap[w].ratings.push(s.rating);
  });
  return weekMap;
}

function weekLabels(weeks) {
  return weeks.map(w =>
    new Date(w + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  );
}

function getChartColors() {
  const dark = getTheme() === 'dark';
  return {
    grid: dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
    doughnutBorder: dark ? '#1E1E1E' : '#fff',
  };
}

function chartBaseOptions(extraY = {}) {
  const { grid } = getChartColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { bodyFont: { family: 'DM Sans' }, titleFont: { family: 'DM Sans' } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 }, maxRotation: 45 } },
      y: { grid: { color: grid }, ticks: { font: { family: 'DM Sans', size: 11 } }, ...extraY },
    },
  };
}

function updateSessionKpis(fs, els, { positiveRatingOnly = false } = {}) {
  const totalMins = fs.reduce((a, s) => a + s.duration, 0);
  const scored = fs.filter(s => s.score != null);
  const rated = positiveRatingOnly ? fs.filter(s => s.rating > 0) : fs.filter(s => s.rating);
  els.rides.textContent = fs.length;
  els.time.textContent = (totalMins / 60).toFixed(1);
  els.score.textContent = scored.length
    ? (scored.reduce((a, s) => a + Number(s.score), 0) / scored.length).toFixed(1)
    : '—';
  els.rating.textContent = rated.length
    ? (rated.reduce((a, s) => a + s.rating, 0) / rated.length).toFixed(1)
    : '—';
}

function renderSessionCharts(chartStore, fs, canvasIds, { positiveRatingOnly = false, storeKeys = {} } = {}) {
  if (!fs.length) return;
  const weekMap = buildWeekMap(fs, { positiveRatingOnly });
  const weeks = Object.keys(weekMap).sort();
  const labels = weekLabels(weeks);
  const base = chartBaseOptions();
  const { doughnutBorder } = getChartColors();
  const sKey = k => storeKeys[k] || k;

  function mkC(key, type, canvasId, ds, extra = {}) {
    const store = sKey(key);
    if (chartStore[store]) chartStore[store].destroy();
    chartStore[store] = new Chart($(canvasId), {
      type,
      data: { labels, datasets: [ds] },
      options: { ...base, ...extra, scales: { ...base.scales, ...(extra.scales || {}) } },
    });
  }

  mkC('rides', 'bar', canvasIds.rides, {
    data: weeks.map(w => weekMap[w].count),
    backgroundColor: PALETTE.forest,
    borderRadius: 6,
    borderSkipped: false,
  });
  mkC('score', 'line', canvasIds.score, {
    spanGaps: true,
    data: weeks.map(w => avg(weekMap[w].scores)?.toFixed(1) ?? null),
    borderColor: PALETTE.tan,
    backgroundColor: 'rgba(201,169,110,0.1)',
    tension: 0.4,
    pointRadius: 4,
    pointBackgroundColor: PALETTE.tan,
  });
  mkC('duration', 'line', canvasIds.duration, {
    data: weeks.map(w => (weekMap[w].totalDur / weekMap[w].count).toFixed(0)),
    borderColor: PALETTE.blue,
    backgroundColor: 'rgba(74,127,181,0.1)',
    tension: 0.4,
    pointRadius: 4,
    pointBackgroundColor: PALETTE.blue,
  });
  mkC('rating', 'line', canvasIds.rating, {
    spanGaps: true,
    data: weeks.map(w => avg(weekMap[w].ratings)?.toFixed(1) ?? null),
    borderColor: PALETTE.amber,
    backgroundColor: 'rgba(232,148,58,0.1)',
    tension: 0.4,
    pointRadius: 4,
    pointBackgroundColor: PALETTE.amber,
  }, { scales: { ...base.scales, y: { min: 0, max: 5, ticks: { stepSize: 1, font: { family: 'DM Sans', size: 11 } } } } });

  const discKey = sKey('disc');
  if (chartStore[discKey]) chartStore[discKey].destroy();
  const discMap = fs.reduce((acc, s) => {
    acc[s.discipline] = (acc[s.discipline] || 0) + 1;
    return acc;
  }, {});
  chartStore[discKey] = new Chart($(canvasIds.disc), {
    type: 'doughnut',
    data: {
      labels: Object.keys(discMap),
      datasets: [{ data: Object.values(discMap), backgroundColor: DISC_COLORS, borderWidth: 2, borderColor: doughnutBorder }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { font: { family: 'DM Sans', size: 12 }, boxWidth: 12 } } },
    },
  });
}

// ══════════════════════════════════════════════════════════════════
//  SUPABASE INITIALIZATION
// ══════════════════════════════════════════════════════════════════
window.addEventListener('load', () => {
  if (typeof supabase === 'undefined' || typeof Chart === 'undefined') {
    console.error('EquiTrack: CDN scripts failed to load. Check your network.');
    return;
  }

  const cfg = window.EQUITRACK_CONFIG;
  if (!cfg?.supabaseUrl || !cfg?.supabaseAnonKey) {
    console.error('EquiTrack: missing config.js (supabaseUrl / supabaseAnonKey).');
    return;
  }

  const sb = supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);

  sb.auth.getSession().then(({ data: { session } }) => {
    if (session?.user) applySignedIn(session.user);
    authInitialized = true;
  });

  sb.auth.onAuthStateChange((event, session) => {
    if (!authInitialized && event === 'INITIAL_SESSION') return;
    if (session?.user) applySignedIn(session.user);
    else applySignedOut();
  });

  window._sb = sb;
});

// ── Auth actions ─────────────────────────────────────────────────
async function doSignUp() {
  clearErrors();
  const t = T[currentLang];
  const name  = $('su-name').value.trim();
  const email = $('su-email').value.trim().toLowerCase();
  const pw    = $('su-pw').value;
  const pw2   = $('su-pw2').value;
  let valid = true;
  if (!name)                                 { markErr('su-name','su-name-err');   valid=false; }
  if (!email||!/\S+@\S+\.\S+/.test(email))   { markErr('su-email','su-email-err'); valid=false; }
  if (pw.length < 8)                         { markErr('su-pw','su-pw-err');       valid=false; }
  if (pw !== pw2)                            { markErr('su-pw2','su-pw2-err');     valid=false; }
  if (!valid) return;

  setBtnLoading('signup-btn', true);
  const { error } = await window._sb.auth.signUp({ email, password: pw, options: { data: { full_name: name } } });
  setBtnLoading('signup-btn', false);

  if (error) showMsg('signup-msg', error.message, 'error');
  else       showMsg('signup-msg', t['modal.confirmMsg'], 'success');
}

async function doSignIn() {
  clearErrors();
  const email = $('si-email').value.trim().toLowerCase();
  const pw    = $('si-pw').value;
  let valid = true;
  if (!email||!/\S+@\S+\.\S+/.test(email)) { markErr('si-email','si-email-err'); valid=false; }
  if (!pw)                                  { markErr('si-pw','si-pw-err');       valid=false; }
  if (!valid) return;

  setBtnLoading('signin-btn', true);
  const { error } = await window._sb.auth.signInWithPassword({ email, password: pw });
  setBtnLoading('signin-btn', false);

  if (error) showMsg('signin-msg', error.message, 'error');
}

async function doSignOut() {
  await window._sb.auth.signOut();
}

// ── UI helpers ───────────────────────────────────────────────────
function showMsg(id, text, type) {
  const el = $(id);
  el.textContent = text;
  el.className = `auth-msg ${type} show`;
}
function markErr(inputId, errId) {
  $(inputId)?.classList.add('err');
  $(errId)?.classList.add('show');
}
function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.classList.remove('show'));
  document.querySelectorAll('.field input').forEach(el => el.classList.remove('err'));
  document.querySelectorAll('.auth-msg').forEach(el => { el.classList.remove('show'); el.textContent=''; });
}
function setBtnLoading(btnId, loading) {
  const btn = $(btnId);
  const t = T[currentLang];
  btn.disabled = loading;
  btn.textContent = loading ? '…' : t[btnId === 'signin-btn' ? 'modal.signinBtn' : 'modal.signupBtn'];
}

// ── Modal ────────────────────────────────────────────────────────
function openModal(tab) {
  switchTab(tab || 'signin');
  DOM.modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.querySelector(`#panel-${tab||'signin'} input`)?.focus(), 80);
}
function closeModal() { DOM.modal.classList.remove('open'); document.body.style.overflow = ''; }
DOM.modal.addEventListener('click', e => { if (e.target === DOM.modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeModal();
  closeMobileNav();
});

function switchTab(tab) {
  ['signin','signup'].forEach(id => {
    $(`tab-${id}`).classList.toggle('active', id === tab);
    $(`panel-${id}`).classList.toggle('active', id === tab);
  });
  clearErrors();
}

// ── Password helpers ─────────────────────────────────────────────
function togglePw(inputId, btn) {
  const inp = $(inputId);
  const t = T[currentLang];
  const hidden = inp.type === 'password';
  inp.type = hidden ? 'text' : 'password';
  btn.textContent = hidden ? t['modal.hide'] : t['modal.show'];
}

const PW_LEVELS = [
  { w:'25%', bg:'#C94F4F', txt:'Weak / Fraca' },
  { w:'50%', bg:'#E8943A', txt:'Fair / Regular' },
  { w:'75%', bg:'#C9A96E', txt:'Good / Boa' },
  { w:'100%',bg:'#4CAF50', txt:'Strong / Forte' },
];
function checkStrength(pw) {
  const wrap = $('pw-strength'), bar = $('pw-bar'), label = $('pw-label');
  if (!pw) { wrap.classList.remove('show'); return; }
  wrap.classList.add('show');
  let score = (pw.length>=8)+((/[A-Z]/).test(pw))+((/[0-9]/).test(pw))+((/[^A-Za-z0-9]/).test(pw));
  const lvl = PW_LEVELS[score-1] || PW_LEVELS[0];
  bar.style.cssText = `width:${lvl.w};background:${lvl.bg}`;
  label.textContent = lvl.txt; label.style.color = lvl.bg;
}

// ── Signed-in / signed-out state ────────────────────────────────
async function applySignedIn(user) {
  closeModal();
  const name = user.user_metadata?.full_name || user.email.split('@')[0];
  const first = name.split(' ')[0];
  const initials = name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();
  DOM.signinLi.style.display   = 'none';
  DOM.navUser.style.display    = 'flex';
  DOM.athleteBtn.style.display = 'inline-flex';
  DOM.navName.textContent      = first;
  DOM.navInitials.textContent  = initials;
  DOM.dbUserName.textContent   = first;

  const { data: profile } = await window._sb
    .from('profiles').select('role,full_name').eq('id', user.id).single();
  window._userProfile = { ...profile, id: user.id, email: user.email,
    name: profile?.full_name || name };

  await loadUserSessions();
}

function getActiveSessionUserId() {
  return viewingAthlete?.id || window._userProfile?.id;
}

function normalizeSession(row) {
  return {
    id: row.id,
    horse: row.horse,
    discipline: row.discipline,
    duration: row.duration,
    score: row.score,
    rating: row.rating,
    date: row.date,
    notes: row.notes,
  };
}

async function loadUserSessions() {
  const userId = window._userProfile?.id;
  if (!userId || !window._sb) return;

  const { data, error } = await window._sb
    .from('sessions')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    showToast('Error loading sessions');
    return;
  }

  sessions = (data || []).map(normalizeSession);
  renderSessionList();
  renderAthleteArea();
  updateHeroPreview();
}

function renderSessionList() {
  DOM.sessionList.innerHTML = '';
  sessions.slice(0, 10).forEach(s => {
    const item = document.createElement('div');
    item.className = 'session-item';
    const dLabel = new Date(s.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const stars = s.rating > 0 ? '★'.repeat(s.rating) + '☆'.repeat(5 - s.rating) : '—';
    item.innerHTML = `<div><div class="s-horse">${escapeHtml(s.horse)}</div><div class="s-type">${escapeHtml(s.discipline)} · ${dLabel}</div></div><div class="s-right"><div class="s-duration">${s.duration} <span class="s-dur-unit">min</span></div><div class="s-stars">${stars}</div></div>`;
    DOM.sessionList.appendChild(item);
  });
}

function updateHeroPreview() {
  const ridesEl = $('hero-stat-rides');
  const scoreEl = $('hero-stat-score');
  const hoursEl = $('hero-stat-hours');
  if (!ridesEl) return;

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const thisMonth = sessions.filter(s => new Date(s.date + 'T12:00:00') >= monthStart);
  const scored = thisMonth.filter(s => s.score !== null && s.score !== undefined);
  const totalMins = thisMonth.reduce((a, s) => a + s.duration, 0);
  const monthLabel = T[currentLang]['hero.thisMonth'] || 'this month';

  ridesEl.innerHTML = `${thisMonth.length} <span class="stat-unit">${monthLabel}</span>`;
  hoursEl.innerHTML = `${(totalMins / 60).toFixed(1)} <span class="stat-unit">hrs</span>`;
  scoreEl.innerHTML = scored.length
    ? `${(scored.reduce((a, s) => a + Number(s.score), 0) / scored.length).toFixed(0)} <span class="stat-unit">%</span>`
    : `— <span class="stat-unit">%</span>`;
}

function applySignedOut() {
  DOM.signinLi.style.display   = '';
  DOM.navUser.style.display    = 'none';
  DOM.athleteBtn.style.display = 'none';
  DOM.dbUserName.textContent   = 'Rider';
  DOM.athleteLocked.style.display = '';
  DOM.athleteDash.style.display   = 'none';
  window._userProfile = null;
  sessions = [];
  DOM.sessionList.innerHTML = '';
  Object.values(charts).forEach(c => c?.destroy?.());
  charts = {};
  updateHeroPreview();
  exitDashboard();
}

// ══════════════════════════════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════════════════════════════
let dbSessions   = [];   
let dbActiveDays = 30;
let dbCharts     = {};
let dbRating     = 0;
let viewingAthlete = null; 

function enterDashboard() {
  const profile = window._userProfile;
  if (!profile) { openModal('signin'); return; }

  $('main-view').classList.add('hidden');
  $('dashboard-view').classList.add('active');
  document.body.style.overflow = 'auto';

  $('db-topbar-name').textContent = profile.name;
  const roleLabel = { admin:'Admin', trainer:'Trainer', athlete:'Athlete' }[profile.role] || 'Athlete';
  const badgeClass = { admin:'badge-admin', trainer:'badge-trainer', athlete:'badge-athlete' }[profile.role] || 'badge-athlete';
  $('db-role-badge').textContent = roleLabel;
  $('db-role-badge').className   = `db-role-badge ${badgeClass}`;

  $('db-athletes-nav').style.display = (profile.role === 'admin' || profile.role === 'trainer') ? '' : 'none';

  try { $('db-date').valueAsDate = new Date(); } catch(e) {}

  if (!$('db-period-filters').dataset.bound) {
    $('db-period-filters').dataset.bound = '1';
    $('db-period-filters').querySelectorAll('.filter-btn').forEach(btn =>
      btn.addEventListener('click', () => {
        dbActiveDays = +btn.dataset.days;
        $('db-period-filters').querySelectorAll('.filter-btn')
          .forEach(b => b.classList.toggle('active', b === btn));
        renderDbCharts();
      })
    );
  }

  if (!$('panel-add').dataset.bound) {
    $('panel-add').dataset.bound = '1';
    document.querySelectorAll('.db-star').forEach(btn =>
      btn.addEventListener('click', () => {
        dbRating = +btn.dataset.val;
        document.querySelectorAll('.db-star').forEach(b =>
          b.classList.toggle('active', +b.dataset.val <= dbRating));
      })
    );
  }

  showPanel('overview', document.querySelector('.db-nav-item'));
  loadDbSessions();
}

function exitDashboard() {
  $('main-view').classList.remove('hidden');
  $('dashboard-view').classList.remove('active');
  viewingAthlete = null;
}

function showPanel(name, btn) {
  document.querySelectorAll('.db-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.db-nav-item').forEach(b => b.classList.remove('active'));
  $(`panel-${name}`)?.classList.add('active');
  btn?.classList.add('active');
  if (name === 'athletes') loadAthletes();
}

async function loadDbSessions(userId) {
  const targetId = userId || window._userProfile?.id;
  if (!targetId) return;

  const { data, error } = await window._sb
    .from('sessions')
    .select('*')
    .eq('user_id', targetId)
    .order('date', { ascending: false });

  if (error) { showToast('Error loading sessions'); return; }
  dbSessions = data || [];
  renderDbCharts();
  renderSessionTable();
}

async function dbLogSession() {
  const horse = $('db-horse').value.trim();
  const disc  = $('db-discipline').value;
  const dur   = parseInt($('db-duration').value);
  const score = parseFloat($('db-score').value) || null;
  const date  = $('db-date').value;
  const notes = $('db-notes').value.trim();

  if (!horse || !disc || !dur || !date) {
    $('db-form-msg').textContent = 'Please fill in horse, discipline, duration and date.';
    return;
  }

  const btn = $('db-submit-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>Saving…';
  $('db-form-msg').textContent = '';

  const targetUserId = getActiveSessionUserId();
  const { error } = await window._sb.from('sessions').insert({
    user_id: targetUserId,
    horse, discipline: disc, duration: dur, score,
    rating: dbRating || null, notes, date
  });

  btn.disabled = false;
  btn.textContent = 'Log session →';

  if (error) {
    $('db-form-msg').textContent = error.message;
  } else {
    showToast('✅ Session saved!');
    ['db-horse','db-discipline','db-score','db-notes'].forEach(id => { $(id).value=''; });
    $('db-duration').value='';
    try { $('db-date').valueAsDate = new Date(); } catch(e) {}
    dbRating = 0;
    document.querySelectorAll('.db-star').forEach(b => b.classList.remove('active'));
    await loadDbSessions(targetUserId);
    if (!viewingAthlete && targetUserId === window._userProfile.id) {
      await loadUserSessions();
    }
    showPanel('overview', document.querySelector('.db-nav-item'));
  }
}

function renderSessionTable() {
  const tbody = $('db-session-tbody');
  const empty = $('db-sessions-empty');
  const table = $('db-session-table');

  if (!tbody.dataset.bound) {
    tbody.dataset.bound = '1';
    tbody.addEventListener('click', e => {
      const btn = e.target.closest('.btn-delete-session');
      if (btn?.dataset.sessionId) deleteSession(btn.dataset.sessionId);
    });
  }

  if (!dbSessions.length) {
    empty.style.display = ''; table.style.display = 'none'; return;
  }
  empty.style.display = 'none'; table.style.display = '';
  tbody.innerHTML = dbSessions.map(s => `
    <tr id="row-${escapeHtml(s.id)}">
      <td>${new Date(s.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</td>
      <td><strong>${escapeHtml(s.horse)}</strong></td>
      <td>${escapeHtml(s.discipline)}</td>
      <td>${s.duration} min</td>
      <td>${s.score !== null ? `<span class="score-pill">${escapeHtml(String(s.score))}%</span>` : '—'}</td>
      <td>${s.rating ? '★'.repeat(s.rating)+'☆'.repeat(5-s.rating) : '—'}</td>
      <td><button type="button" class="btn-delete-session" data-session-id="${escapeHtml(s.id)}" aria-label="Delete session" title="Delete">🗑</button></td>
    </tr>`).join('');
}

async function loadAthletes() {
  const grid = $('athlete-list-grid');
  grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">⏳</div><div class="empty-state-msg">Loading…</div></div>';

  const profile = window._userProfile;
  let query;

  if (profile.role === 'admin') {
    const { data } = await window._sb
      .from('profiles').select('id,full_name,role')
      .neq('id', profile.id);
    query = data;
  } else if (profile.role === 'trainer') {
    const { data } = await window._sb
      .from('trainer_athletes')
      .select('athlete_id, profiles!trainer_athletes_athlete_id_fkey(id,full_name,role)')
      .eq('trainer_id', profile.id);
    query = data?.map(r => r.profiles) || [];
  }

  if (!query?.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">👥</div><div class="empty-state-msg">No athletes found</div><div class="empty-state-sub">Athletes will appear here once assigned in Supabase.</div></div>';
    return;
  }

  const counts = await Promise.all(query.map(async a => {
    const { count } = await window._sb
      .from('sessions').select('*', { count:'exact', head:true }).eq('user_id', a.id);
    return count || 0;
  }));

  if (!grid.dataset.bound) {
    grid.dataset.bound = '1';
    grid.addEventListener('click', e => {
      const card = e.target.closest('.athlete-card');
      if (!card?.dataset.athleteId) return;
      viewAthlete(card.dataset.athleteId, card.dataset.athleteName, card.dataset.athleteRole);
    });
  }

  grid.innerHTML = query.map((a, i) => {
    const name = a.full_name || 'Unknown';
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const roleLabel = { admin:'Admin', trainer:'Trainer', athlete:'Athlete' }[a.role] || 'Athlete';
    return `<div class="athlete-card" data-athlete-id="${escapeHtml(a.id)}" data-athlete-name="${escapeHtml(name)}" data-athlete-role="${escapeHtml(a.role || 'athlete')}">
      <div class="athlete-avatar">${escapeHtml(initials)}</div>
      <div class="athlete-card-name">${escapeHtml(name)}</div>
      <div class="athlete-card-email">${escapeHtml(roleLabel)}</div>
      <div class="athlete-card-meta">${counts[i]} session${counts[i] !== 1 ? 's' : ''}</div>
    </div>`;
  }).join('');
}

async function viewAthlete(id, name, role) {
  viewingAthlete = { id, name };
  const initials = name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();
  $('viewing-avatar').textContent = initials;
  $('viewing-name').textContent   = name;
  $('viewing-email').textContent  = { admin:'Admin', trainer:'Trainer', athlete:'Athlete' }[role]||'Athlete';
  $('viewing-header').style.display = '';
  $('overview-title').textContent = `${name}'s Dashboard`;
  $('overview-sub').textContent   = 'Viewing this athlete\'s training data';

  showPanel('overview', document.querySelector('.db-nav-item'));
  await loadDbSessions(id);
}

function clearViewingAthlete() {
  viewingAthlete = null;
  $('viewing-header').style.display = 'none';
  $('overview-title').textContent = 'My Dashboard';
  $('overview-sub').textContent   = 'Your training at a glance';
  loadDbSessions();
  showPanel('athletes', document.querySelectorAll('.db-nav-item')[3]);
}

function dbFilteredSessions() {
  if (dbActiveDays === 0) return dbSessions;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - dbActiveDays);
  return dbSessions.filter(s => new Date(s.date+'T12:00:00') >= cutoff);
}

function renderDbCharts() {
  const fs = dbFilteredSessions();
  updateSessionKpis(fs, {
    rides: $('db-kpi-rides'),
    time: $('db-kpi-time'),
    score: $('db-kpi-score'),
    rating: $('db-kpi-rating'),
  });
  renderSessionCharts(dbCharts, fs, {
    rides: 'db-chartRides',
    score: 'db-chartScore',
    duration: 'db-chartDur',
    rating: 'db-chartRating',
    disc: 'db-chartDisc',
  }, { storeKeys: { duration: 'dur' } });
}

async function deleteSession(id) {
  if (!confirm('Remove this session from your log?')) return;

  const row = $(`row-${id}`);
  if (row) { row.style.opacity = '0.4'; row.style.pointerEvents = 'none'; }

  const ownerId = getActiveSessionUserId();
  const { error } = await window._sb
    .from('sessions')
    .delete()
    .eq('id', id)
    .eq('user_id', ownerId);

  if (error) {
    showToast('❌ Could not delete session');
    if (row) { row.style.opacity = ''; row.style.pointerEvents = ''; }
    return;
  }

  dbSessions = dbSessions.filter(s => s.id !== id);
  showToast('🗑 Session removed');
  renderSessionTable();
  renderDbCharts();
  if (!viewingAthlete && ownerId === window._userProfile?.id) {
    sessions = sessions.filter(s => s.id !== id);
    renderSessionList();
    renderAthleteArea();
    updateHeroPreview();
  }
}

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

document.querySelectorAll('.star-btn').forEach(btn =>
  btn.addEventListener('click', () => {
    rating = +btn.dataset.val;
    document.querySelectorAll('.star-btn').forEach(b =>
      b.classList.toggle('active', +b.dataset.val <= rating));
  })
);

try { $('date').valueAsDate = new Date(); } catch(e) {}

async function logSession() {
  if (!window._userProfile) {
    openModal('signin');
    showToast(currentLang === 'pt' ? 'Entre para registrar um treino' : 'Sign in to log a session');
    return;
  }

  const horse = $('horse').value.trim();
  const disc  = $('discipline').value;
  const dur   = parseInt($('duration').value, 10);
  const score = parseFloat($('session-score').value) || null;
  const date  = $('date').value || new Date().toISOString().slice(0, 10);
  const notes = $('notes').value.trim();
  if (!horse || !disc || !dur) {
    showToast(currentLang === 'pt' ? 'Preencha cavalo, modalidade e duração' : 'Fill in horse, discipline, and duration');
    return;
  }

  const btn = document.querySelector('#formContent .submit-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '…';
  }

  const { data, error } = await window._sb
    .from('sessions')
    .insert({
      user_id: window._userProfile.id,
      horse,
      discipline: disc,
      duration: dur,
      score,
      rating: rating || null,
      notes: notes || null,
      date,
    })
    .select()
    .single();

  if (btn) {
    btn.disabled = false;
    btn.textContent = T[currentLang]['tracker.logBtn'];
  }

  if (error) {
    showToast(error.message);
    return;
  }

  sessions.unshift(normalizeSession(data));
  renderSessionList();
  DOM.formContent.style.display = 'none';
  DOM.successMsg.style.display  = 'block';
  renderAthleteArea();
  updateHeroPreview();
  if ($('dashboard-view')?.classList.contains('active')) {
    await loadDbSessions();
  }
}

function resetForm() {
  ['horse','discipline','session-score','notes'].forEach(id => { $(id).value=''; });
  $('duration').value='';
  try { $('date').valueAsDate = new Date(); } catch(e) {}
  rating = 0;
  document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
  DOM.formContent.style.display = 'block';
  DOM.successMsg.style.display  = 'none';
}

// ══════════════════════════════════════════════════════════════════
//  ATHLETE'S AREA
// ══════════════════════════════════════════════════════════════════
document.querySelectorAll('#period-filters .filter-btn').forEach(btn =>
  btn.addEventListener('click', () => {
    activePeriod = +btn.dataset.days;
    document.querySelectorAll('#period-filters .filter-btn').forEach(b =>
      b.classList.toggle('active', b === btn));
    renderAthleteArea();
  })
);

function filteredSessions() {
  if (activePeriod === 0) return sessions;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - activePeriod);
  return sessions.filter(s => new Date(s.date+'T12:00:00') >= cutoff);
}

function renderAthleteArea() {
  if (!window._userProfile || !sessions.length) {
    DOM.athleteLocked.style.display = '';
    DOM.athleteDash.style.display   = 'none';
    return;
  }
  DOM.athleteLocked.style.display = 'none';
  DOM.athleteDash.style.display   = 'block';

  const fs = filteredSessions();
  updateSessionKpis(fs, {
    rides: DOM.kpiRides,
    time: DOM.kpiTime,
    score: DOM.kpiScore,
    rating: DOM.kpiRating,
  }, { positiveRatingOnly: true });
  renderSessionCharts(charts, fs, {
    rides: 'chartRidesOverTime',
    score: 'chartScore',
    duration: 'chartDuration',
    rating: 'chartRating',
    disc: 'chartDiscipline',
  }, { positiveRatingOnly: true, storeKeys: { rides: 'ridesOverTime', disc: 'discipline' } });
}


// ══════════════════════════════════════════════════════════════════
//  LANGUAGE
// ══════════════════════════════════════════════════════════════════
function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('lang-en').classList.toggle('active', lang==='en');
  $('lang-pt').classList.toggle('active', lang==='pt');
  applyTranslations();
  syncThemeToggles(getTheme());
}

function applyTranslations() {
  const t = T[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = t[el.dataset.i18nHtml];
    if (v !== undefined) el.innerHTML = v;
  });
  syncThemeToggles(getTheme());
  syncMobileNav();
}

window.addEventListener('load', () => {
  applyTheme(getStoredTheme());
});

applyTranslations();

// ── Bind functions to window scope for HTML inline execution ──
window.switchTab = switchTab;
window.togglePw = togglePw;
window.checkStrength = checkStrength;
window.doSignUp = doSignUp;
window.doSignIn = doSignIn;
window.doSignOut = doSignOut;
window.openModal = openModal;
window.closeModal = closeModal;
window.enterDashboard = enterDashboard;
window.exitDashboard = exitDashboard;
window.showPanel = showPanel;
window.clearViewingAthlete = clearViewingAthlete;
window.dbLogSession = dbLogSession;
window.deleteSession = deleteSession;
window.logSession = logSession;
window.resetForm = resetForm;
window.setLang = setLang;
window.toggleTheme = toggleTheme;
window.viewAthlete = viewAthlete;
