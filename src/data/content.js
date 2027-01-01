// Oldaltartalom nyelvenként. HU = migrált eredeti; EN/ZH = professzionális fordítás
// (a 中文 verziót kínai anyanyelvű kolléga review-zza élesítés előtt).
// KO (한국어, Dél-Korea) = a magyar eredetiből készült fordítás, 합니다체 regiszterben; terminológia:
// GDPR → a koreai adatvédelmi hatóság (PIPC) fordítása szerint; magyar nevek → a koreai átírási szabály szerint.
// A DHH-nak nincs hivatalos koreai neve: „베이징 DHH 법률사무소(北京德和衡)" — SOHA nem „더헝" (az a 德恒, másik iroda).

export const ui = {
  hu: {
    nav: { about: 'Bemutatkozás', practice: 'Szakterületek', team: 'Munkatársak', blog: 'Blog', contact: 'Kapcsolat' },
    skipToContent: 'Ugrás a tartalomra',
    contactCta: 'Lépjen velünk kapcsolatba',
    readMore: 'Tovább',
    officeBudapest: 'Budapesti iroda',
    officeBalassagyarmat: 'Balassagyarmati iroda',
    langName: 'Magyar',
  },
  en: {
    nav: { about: 'About', practice: 'Practice areas', team: 'Our team', blog: 'Blog', contact: 'Contact' },
    skipToContent: 'Skip to content',
    contactCta: 'Get in touch',
    readMore: 'Read more',
    officeBudapest: 'Budapest office',
    officeBalassagyarmat: 'Balassagyarmat office',
    langName: 'English',
  },
  zh: {
    nav: { about: '关于我们', practice: '业务领域', team: '团队', blog: '资讯', contact: '联系我们' },
    skipToContent: '跳至正文',
    contactCta: '联系我们',
    readMore: '阅读更多',
    officeBudapest: '布达佩斯办公室',
    officeBalassagyarmat: '巴洛绍焦尔毛特办公室',
    langName: '中文',
  },
  ko: {
    nav: { about: '사무소 소개', practice: '업무분야', team: '구성원', blog: '인사이트', contact: '연락처' },
    skipToContent: '본문 바로가기',
    contactCta: '문의하기',
    readMore: '더 보기',
    officeBudapest: '부다페스트 사무소',
    officeBalassagyarmat: '벌러셔저르머트 사무소',
    langName: '한국어',
  },
};

export const home = {
  hu: {
    heroTitle: 'Jogi megoldások személyre szabva',
    heroSub: 'Hatékony és optimalizált jogvédelem — a Czudar DHH Ügyvédi Iroda (DHH Hungary), a Beijing DHH Law Firm (北京德和衡) hálózatának önálló magyarországi irodája.',
    valuesTitle: 'Értékeink',
    values: [
      { t: 'Professzionális szolgáltatás', d: 'Magas szintű szakértelemmel, kifinomult problémamegoldó készségekkel, etikus hozzáállással és jogi optimalizációval állunk Ügyfeleink rendelkezésére.' },
      { t: 'Innováció és kreativitás', d: 'A modern kor változó, és minden eset egyedi. E kihívásokra proaktív gondolkodással, haladó szemlélettel találjuk meg a legoptimálisabb megoldásokat.' },
      { t: 'Csapatmunka', d: 'Ügyfeleinket hosszú távú üzleti céljaik elérésében elkötelezett, ütőképes csapatként, velük együtt gondolkodva, testre szabott megoldásokkal támogatjuk.' },
    ],
    aboutTitle: 'Bemutatkozás',
    aboutBody: [
      'Szakértelmünk, évtizedes tapasztalatunk és elkötelezettségünk révén minden Ügyfelünk számára egyedi megközelítéssel állunk rendelkezésre.',
      'Számos hazai és nemzetközi megbízónk részére nyújtunk magas szintű jogi szolgáltatásokat a társasági és üzleti jog, ingatlanjog, vállalati pénzügyek, projektfinanszírozás, szabadalmak és védjegyek, peres ügyek és adóügyek területén, valamint számos egyéb jogterületen.',
      'Akár a Budapest szívében található irodánkban, akár online, szerte a világon, 15+ év jogi tapasztalattal állunk rendelkezésére az optimális jogi konstrukció kialakításában. A Beijing DHH Law Firm hálózatának tagjaként hídként szolgálunk a magyar és a nemzetközi — kiemelten a kínai — üzleti világ között.',
    ],
    practiceTitle: 'Szakterületeink',
    proBonoTitle: 'Pro Bono',
    proBonoBody: 'Célunk, hogy támogatást nyújtsunk a hátrányos helyzetű személyeknek és családoknak, különösen a kiszolgáltatott helyzetben lévő fiataloknak a jogérvényesítésben. Hiszünk abban, hogy egy modern társadalom kötelessége segíteni azoknak, akiknek erre szükségük van.',
    teamTitle: 'Munkatársaink',
    blogTitle: 'Blog',
  },
  en: {
    heroTitle: 'Legal solutions, tailored to you',
    heroSub: 'Effective, optimised protection — Czudar DHH Law Firm (DHH Hungary), the independent Hungarian office of the Beijing DHH Law Firm (北京德和衡) network.',
    valuesTitle: 'Our values',
    values: [
      { t: 'Professional service', d: 'We serve our clients with deep expertise, refined problem-solving, an ethical approach and genuine legal optimisation.' },
      { t: 'Innovation and creativity', d: 'The modern world keeps changing and every case is unique. We meet these challenges with proactive thinking and a forward-looking approach to find the optimal solution.' },
      { t: 'Teamwork', d: 'We support our clients as a committed, effective team — thinking together with them and delivering tailored solutions for their long-term business goals.' },
    ],
    aboutTitle: 'About us',
    aboutBody: [
      'Through our expertise, decades of experience and commitment, we offer every client a bespoke approach.',
      'We provide high-level legal services to numerous domestic and international clients in corporate and business law, real estate, corporate finance, project finance, patents and trademarks, litigation and tax — and many other areas of law.',
      'Whether in our office in the heart of Budapest or online, anywhere in the world, we bring 15+ years of legal experience to designing the optimal legal structure. As part of the Beijing DHH Law Firm network, we serve as a bridge between the Hungarian and the international — especially the Chinese — business world.',
    ],
    practiceTitle: 'Practice areas',
    proBonoTitle: 'Pro Bono',
    proBonoBody: 'We aim to support disadvantaged individuals and families — especially vulnerable young people — in asserting their rights. We believe a modern society has a duty to help those who need it.',
    teamTitle: 'Our team',
    blogTitle: 'Insights',
  },
  zh: {
    heroTitle: '量身定制的法律解决方案',
    heroSub: '高效、务实的法律保障——德和衡（匈牙利）律师事务所（Czudar DHH Law Firm），北京德和衡律师事务所网络在匈牙利的独立办公室。',
    valuesTitle: '我们的理念',
    values: [
      { t: '专业服务', d: '我们以深厚的专业功底、务实的问题解决能力、恪守职业道德的态度，为客户提供切实可行的法律方案。' },
      { t: '创新与创造力', d: '时代不断变化，每个案件都独一无二。我们以前瞻性的思维主动应对挑战，为客户寻求最佳解决方案。' },
      { t: '团队协作', d: '我们作为一支稳健而高效的团队，与客户并肩同行，围绕其长期商业目标提供量身定制的解决方案。' },
    ],
    aboutTitle: '关于我们',
    aboutBody: [
      '凭借专业能力、数十年的经验与敬业精神，我们为每一位客户提供量身定制的法律方案。',
      '我们为众多匈牙利本地及国际客户提供高水准的法律服务，涵盖公司法与商法、房地产法、公司金融、项目融资、专利与商标、诉讼与税务等诸多法律领域。',
      '无论客户身在布达佩斯市中心还是全球各地，我们均以逾15年的法律经验，协助客户构建最优法律架构。作为德和衡全球网络的成员，我们致力于成为匈牙利与国际——尤其是中国——商界之间的桥梁。',
    ],
    practiceTitle: '业务领域',
    proBonoTitle: '公益法律服务',
    proBonoBody: '我们致力于帮助弱势群体，尤其是处境困难的青少年，维护其合法权益。我们相信，回馈社会是法律职业的应有之义。',
    teamTitle: '团队',
    blogTitle: '资讯',
  },
  ko: {
    heroTitle: '고객 맞춤형 법률 솔루션',
    heroSub: '효율적이고 최적화된 법적 보호 — Czudar DHH 법률사무소(DHH Hungary)는 베이징 DHH 법률사무소(北京德和衡) 네트워크의 독립적인 헝가리 사무소입니다.',
    valuesTitle: '핵심 가치',
    values: [
      { t: '전문적인 서비스', d: '높은 수준의 전문성과 정교한 문제 해결 능력, 윤리적인 자세, 그리고 법적 구조의 최적화를 바탕으로 고객을 지원합니다.' },
      { t: '혁신과 창의성', d: '시대는 끊임없이 변화하고, 모든 사건은 저마다 다릅니다. 저희는 능동적인 사고와 앞서가는 관점으로 이러한 과제에 가장 적합한 해결책을 찾아냅니다.' },
      { t: '팀워크', d: '고객이 장기적인 사업 목표를 달성할 수 있도록, 헌신적이고 역량 있는 팀으로서 고객과 함께 고민하며 맞춤형 해결책을 제공합니다.' },
    ],
    aboutTitle: '사무소 소개',
    aboutBody: [
      '전문성과 10년이 넘는 경험, 그리고 헌신을 바탕으로 모든 고객에게 개별 사안에 맞는 접근 방식을 제공합니다.',
      '저희는 헝가리 국내외의 다수 고객에게 회사법 및 기업법무, 부동산, 기업금융, 프로젝트 파이낸싱, 특허 및 상표, 소송, 조세를 비롯한 다양한 법률 분야에서 수준 높은 법률 서비스를 제공하고 있습니다.',
      '부다페스트 중심부에 위치한 사무소에서든, 온라인을 통해 세계 어디에서든, 15년 이상의 법률 실무 경험을 바탕으로 최적의 법적 구조를 설계해 드립니다. 베이징 DHH 법률사무소 네트워크의 일원으로서 헝가리와 국제 비즈니스 세계, 특히 중국 비즈니스 세계를 잇는 가교 역할을 하고 있습니다.',
    ],
    practiceTitle: '업무분야',
    proBonoTitle: '프로보노(공익활동)',
    proBonoBody: '저희는 사회적 약자와 그 가족, 특히 취약한 처지에 놓인 청소년이 자신의 권리를 행사할 수 있도록 지원하는 것을 목표로 합니다. 도움이 필요한 이들을 돕는 것이 현대 사회의 책무라고 믿습니다.',
    teamTitle: '구성원',
    blogTitle: '인사이트',
  },
};

// DHH nemzetközi hálózat — szerkesztői/brand blokk.
// Forrás: KIZÁRÓLAG a DHH saját honlapja (deheheng.com) — MP-döntés, 2026-10-11.
// Adatok (lekérdezve 2027-01-01): alapítva 2010 (enUS/about/jianjie); „50+ iroda”, „3000+ ügyvéd” (főoldal és about);
// 41 kínai + 16 tengerentúli iroda Ázsiában, Európában, Észak-Amerikában és Óceániában = 4 kontinens (enUS/organization).
// FIGYELEM: a dehenglaw.com NEM a DHH, hanem a 德恒 (DeHeng Law Offices) — másik iroda; oda link nem mutathat.
// MEGJEGYZÉS (VIS-D15, tenant-ready): a hálózati hovatartozás iroda-specifikus brand-adat;
// éles brand-tokens.yaml frissítéskor ez a blokk promótálható a tokenekbe.
export const network = {
  // A DHH saját honlapja: ZH → kínai főoldal; HU/EN/KO → ugyanennek az angol nyelvű bemutatkozó oldala (a főoldal csak kínaiul érhető el).
  url: { hu: 'https://www.deheheng.com/enUS/about/jianjie', en: 'https://www.deheheng.com/enUS/about/jianjie', zh: 'https://www.deheheng.com/', ko: 'https://www.deheheng.com/enUS/about/jianjie' },
  parentName: { hu: 'Beijing DHH Law Firm', en: 'Beijing DHH Law Firm', zh: '北京德和衡律师事务所', ko: '베이징 DHH 법률사무소' },
  hu: {
    eyebrow: 'Nemzetközi háló',
    title: 'Átfogó jogi szolgáltatás, nemzetközi háttérrel',
    tagline: 'Helyi jelenlét. Globális kapcsolatok.',
    body: 'Irodánk átfogó jogi támogatást nyújt hazai vállalatoknak, állami és önkormányzati szervezeteknek, valamint nemzetközi ügyfeleknek — magyar és angol nyelven. Kínai és tágabb ázsiai vonatkozású ügyekben a Beijing DHH Law Firm (北京德和衡) hálózatának ügyvédeivel együttműködve kínai nyelvi és nemzetközi szakmai támogatást biztosítunk. A Beijing DHH Law Firm (北京德和衡) hálózatának önálló magyarországi irodájaként egyaránt segítjük az ázsiai piacra lépő hazai cégeket és a Magyarországon keresztül az Európai Unióba terjeszkedő ázsiai befektetőket.',
    stats: [
      { n: '2010', l: 'alapítva' },
      { n: '50+', l: 'iroda világszerte' },
      { n: '3000+', l: 'ügyvéd' },
      { n: '4', l: 'kontinens' },
    ],
    cta: 'A DHH nemzetközi hálózata',
  },
  en: {
    eyebrow: 'Global network',
    title: 'Comprehensive legal services, international reach',
    tagline: 'Local presence. Global connections.',
    body: 'Our firm provides comprehensive legal support to domestic companies, state and municipal bodies, and international clients — in Hungarian and English. On China- and wider Asia-related matters, we work with lawyers across the Beijing DHH Law Firm (北京德和衡) network to provide Chinese-language and international expertise. As the independent Hungarian office of the Beijing DHH Law Firm network, we support both domestic companies entering Asian markets and Asian investors expanding into the European Union through Hungary.',
    stats: [
      { n: '2010', l: 'founded' },
      { n: '50+', l: 'offices worldwide' },
      { n: '3,000+', l: 'lawyers' },
      { n: '4', l: 'continents' },
    ],
    cta: 'Explore the DHH network',
  },
  zh: {
    eyebrow: '全球网络',
    title: '全面法律服务，背靠国际网络',
    tagline: '立足本地，联通全球。',
    body: '我们为匈牙利本地企业、国家与地方公共机构以及国际客户提供全面的法律服务——以匈牙利语和英语沟通。涉及中国及更广泛亚洲事务时，我们与北京德和衡律师事务所网络的律师协作，提供中文及国际专业支持。作为北京德和衡律师事务所网络在匈牙利的独立办公室，我们既协助进入亚洲市场的匈牙利本地企业，也协助经由匈牙利进入欧盟的亚洲投资者。',
    stats: [
      { n: '2010', l: '成立' },
      { n: '50+', l: '全球办公室' },
      { n: '3000+', l: '名律师' },
      { n: '4', l: '大洲' },
    ],
    cta: '了解德和衡全球网络',
  },
  ko: {
    eyebrow: '글로벌 네트워크',
    title: '국제적 기반을 갖춘 종합 법률 서비스',
    tagline: '현지에 뿌리내리고, 세계와 연결됩니다.',
    body: '저희 사무소는 헝가리 국내 기업, 국가기관 및 지방자치단체, 그리고 해외 고객에게 헝가리어와 영어로 종합적인 법률 지원을 제공합니다. 중국 및 아시아 전반과 관련된 사안에서는 베이징 DHH 법률사무소(北京德和衡) 네트워크 소속 변호사들과 협력하여 중국어 지원과 국제적 전문성을 제공합니다. 베이징 DHH 법률사무소(北京德和衡) 네트워크의 독립적인 헝가리 사무소로서, 아시아 시장에 진출하는 헝가리 기업과 헝가리를 거점으로 유럽연합(EU)에 진출하는 아시아 투자자를 모두 지원합니다.',
    stats: [
      { n: '2010', l: '설립 연도' },
      { n: '50+', l: '전 세계 사무소' },
      { n: '3,000+', l: '소속 변호사' },
      { n: '4', l: '대륙' },
    ],
    cta: 'DHH 글로벌 네트워크 살펴보기',
  },
};

// Kapcsolat — térkép, online időpontfoglalás (Google Naptár), közösségi média.
// A foglalási linkek a meglévő drczudar.hu Google Naptár időpontfoglalásából.
export const contact = {
  social: {
    facebook: 'https://www.facebook.com/drczudar',
    instagram: 'https://www.instagram.com/czudarugyvediiroda/',
  },
  budapest: {
    booking: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0eOyfRchUEw2ZYZj-e4HNRZfovwxmdi0WMoRg-r-QFSg53dcjMA10TyYkoib5mGuzJR4nYL_H-?gv=true',
    map: 'https://www.google.com/maps?q=1054%20Budapest%2C%20Szemere%20utca%2023&output=embed',
    mapLink: 'https://maps.google.com/?q=1054+Budapest+Szemere+utca+23',
  },
  balassagyarmat: {
    booking: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3dbRfFq6kJG0i9hTf5C_d2Njdlb4Phh3VHaXEPlMiZwXTJR-iAfbt_1TRIyWtJF8OL-r0He0E8?gv=true',
    map: 'https://www.google.com/maps?q=2660%20Balassagyarmat%2C%20R%C3%A1k%C3%B3czi%20fejedelem%20%C3%BAt%2013&output=embed',
    mapLink: 'https://maps.google.com/?q=2660+Balassagyarmat+Rakoczi+fejedelem+ut+13',
  },
  book: { hu: 'Időpont foglalása', en: 'Book a consultation', zh: '预约咨询', ko: '상담 예약' },
  followUs: { hu: 'Kövessen minket', en: 'Follow us', zh: '关注我们', ko: '소셜 미디어' },
};

// Adatkezelési tájékoztató — a dokumentum neve és útvonala nyelvenként (egyetlen forrás:
// lábléc, cookie-sáv, hreflang, nyelvváltó). A régi /…/adatvedelmi-tajekoztato címek
// átirányítása az astro.config.mjs `redirects` blokkjában van.
export const notice = {
  title: { hu: 'Adatkezelési tájékoztató', en: 'Data Processing Notice', zh: '数据处理告知书', ko: '개인정보 처리 안내' },
  path: {
    hu: '/adatkezelesi-tajekoztato/',
    en: '/en/data-processing-notice/',
    zh: '/zh/data-processing-notice/',
    ko: '/ko/data-processing-notice/',
  },
};

// Cookie-hozzájárulás — a honlap maga nem tesz le cookie-t; a beágyazott Google Térkép
// hozzájárulás nélkül nem töltődik be (adatvédő alapértelmezés). A döntés a böngésző
// helyi tárolójában marad, nem kerül harmadik félhez.
export const cookie = {
  message: {
    hu: 'Ez a honlap maga nem használ cookie-t. A beágyazott Google Térkép csak az Ön hozzájárulásával töltődik be, és ekkor a Google cookie-kat helyezhet el.',
    en: 'This website itself uses no cookies. The embedded Google Map loads only with your consent, and Google may then set cookies.',
    zh: '本网站自身不使用 Cookie。嵌入式谷歌地图仅在您同意后才会加载，届时谷歌可能设置 Cookie。',
    ko: '본 웹사이트 자체는 쿠키를 사용하지 않습니다. 삽입된 Google 지도는 귀하가 동의하신 경우에만 불러오며, 이 경우 Google이 쿠키를 설정할 수 있습니다.',
  },
  accept: { hu: 'Elfogadom', en: 'Accept', zh: '接受', ko: '동의' },
  reject: { hu: 'Elutasítom', en: 'Decline', zh: '拒绝', ko: '거부' },
  settings: { hu: 'Cookie-beállítások', en: 'Cookie settings', zh: 'Cookie 设置', ko: '쿠키 설정' },
  more: notice.title,
  mapNotice: {
    hu: 'A térkép a Google-tól töltődik be, amely cookie-kat helyezhet el.',
    en: 'The map loads from Google, which may set cookies.',
    zh: '地图由谷歌加载，谷歌可能设置 Cookie。',
    ko: '지도는 Google에서 불러오며, Google이 쿠키를 설정할 수 있습니다.',
  },
  mapLoad: { hu: 'Térkép betöltése', en: 'Load map', zh: '加载地图', ko: '지도 불러오기' },
};

// Bizalmi jelek — GYŰJTÉS ALATT, NEM PUBLIKUS.
// published:false → a szekció NEM jelenik meg a honlapon. Ha megtelt tartalommal,
// MP-döntéssel published:true, és megjelenik. Csak bizonyítható, engedélyezett elemek kerülhetnek be.
export const trust = {
  published: false,
  title: { hu: 'Referenciák és elismerések', en: 'Track record & recognition', zh: '业绩与荣誉', ko: '주요 실적 및 수상' },
  // Kategóriánként töltendő (engedéllyel!): { t: cím, d: leírás }
  references: [],   // anonimizált, reprezentatív ügyek / ügyféllogók (engedéllyel)
  rankings: [],     // rangsorok (pl. Legal 500, Chambers) — csak valós
  memberships: [],  // szakmai tagságok, kamarai/szövetségi
  press: [],        // sajtómegjelenések (cím, forrás, URL)
};

// "Miért minket" — csak bizonyítható, általános állítások (nincs kitalált referencia/díj).
export const whyus = {
  hu: {
    title: 'Miért a Czudar DHH?',
    items: [
      { t: 'Budapesti jelenlét, globális háttér', d: 'Helyi, magyar nyelvű ügyvédi képviselet, közvetlen hozzáféréssel a DHH nemzetközi hálózatához.' },
      { t: 'Magyar–kínai hídszerep', d: 'Két jogrendszert és üzleti kultúrát összekötő munkamódszer, kétnyelvű koordinációval.' },
      { t: 'Integrált ügykezelés', d: 'Hatósági, engedélyezési és beruházási ügyek egy kézben, a megfeleléstől a jogorvoslatig.' },
      { t: '15+ év tapasztalat', d: 'Nemzetközi befektetési tranzakciók, vállalati és ingatlanügyletek, összetett szerződési struktúrák.' },
    ],
  },
  en: {
    title: 'Why Czudar DHH?',
    items: [
      { t: 'Budapest presence, global reach', d: 'Local representation in Hungarian and English, with direct access to the DHH international network.' },
      { t: 'A Hungary–China bridge', d: 'A working method that connects two legal systems and business cultures, with bilingual coordination.' },
      { t: 'Integrated matter handling', d: 'Regulatory, permitting and investment matters in one hand — from compliance to remedies.' },
      { t: '15+ years of experience', d: 'International investment transactions, corporate and real-estate deals, complex contractual structures.' },
    ],
  },
  zh: {
    title: '为什么选择 Czudar DHH？',
    items: [
      { t: '立足布达佩斯，背靠全球', d: '提供匈牙利语与英语的本地律师代理，并可直接对接德和衡国际网络。' },
      { t: '匈中桥梁', d: '连接两种法律制度与商业文化的工作方法，提供双语协调。' },
      { t: '一体化案件处理', d: '监管、审批与投资事务一站式办理——从合规到救济。' },
      { t: '15年以上经验', d: '跨境投资交易、公司与房地产交易、复杂合同架构。' },
    ],
  },
  ko: {
    title: '왜 Czudar DHH인가?',
    items: [
      { t: '부다페스트 현지 기반, 글로벌 네트워크', d: '현지 변호사가 헝가리어로 직접 대리하며, DHH 국제 네트워크를 바로 활용할 수 있습니다.' },
      { t: '헝가리–중국 간 가교', d: '두 법체계와 비즈니스 문화를 잇는 방식으로 일하며, 업무를 이중 언어로 조율합니다.' },
      { t: '통합적 사건 관리', d: '행정 절차, 인허가 및 투자 관련 사안을 컴플라이언스부터 권리구제까지 한곳에서 처리합니다.' },
      { t: '15년 이상의 경험', d: '국제 투자 거래, 기업 및 부동산 거래, 복잡한 계약 구조에 관한 경험을 갖추고 있습니다.' },
    ],
  },
};

// Szakterületek — 12 terület, nyelvenként
export const practices = [
  { key: 'buntetojog', hu: ['Büntetőjog', 'Büntetőjogi védelmet biztosítunk elsősorban gazdasági bűncselekményekkel kapcsolatos ügyekben.'], en: ['Criminal law', 'Criminal defence, primarily in matters involving economic and white-collar offences.'], zh: ['刑法', '主要为经济犯罪案件提供刑事辩护。'], ko: ['형사법', '주로 경제범죄와 관련된 사건에서 형사 변호를 제공합니다.'] },
  { key: 'szerzodesek', hu: ['Szerződések joga', 'Professzionális tanácsadás üzleti és egyéb szerződések kialakításához, képviselet vitarendezés és igényérvényesítés során.'], en: ['Contract law', 'Professional advice on drafting business and other contracts; representation in dispute resolution and enforcement of claims.'], zh: ['合同法', '就商业及其他合同的起草提供专业咨询，并在争议解决与债权主张中代理客户。'], ko: ['계약법', '사업상 계약을 비롯한 각종 계약의 작성에 관하여 전문적으로 자문하고, 분쟁 해결 및 권리 행사 과정에서 의뢰인을 대리합니다.'] },
  { key: 'ingatlanjog', hu: ['Ingatlanjog', 'Ingatlanügyletek bonyolítása, tulajdon- és birtokvédelem, zálogjog alapítása és érvényesítése.'], en: ['Real-estate law', 'Handling real-estate transactions, protection of ownership and possession, creating and enforcing liens.'], zh: ['房地产法', '办理房地产交易，保护所有权与占有权，设立并实现抵押权。'], ko: ['부동산법', '부동산 거래의 진행, 소유권 및 점유의 보호, 담보권(저당권)의 설정 및 실행을 지원합니다.'] },
  { key: 'tarsasagi', hu: ['Társasági jog', 'Gazdasági társaságok alapítása, felvásárlása, módosítása, átalakulása, a tagok közötti viszonyok rendezése.'], en: ['Corporate law', 'Formation, acquisition, amendment and transformation of companies; resolving relationships between members.'], zh: ['公司法', '公司的设立、并购、变更与改制，以及股东之间关系的处理。'], ko: ['회사법', '회사의 설립, 인수, 정관 변경, 조직 변경 및 사원(주주) 간 관계의 조정을 지원합니다.'] },
  { key: 'karterites', hu: ['Kártérítések joga', 'Kárigények érvényesítése szerződéses és szerződésen kívüli viszonyokban.'], en: ['Tort & damages', 'Enforcement of damage claims in both contractual and non-contractual relationships.'], zh: ['损害赔偿法', '在合同及非合同关系中主张损害赔偿。'], ko: ['손해배상', '계약 관계 및 계약 외 관계에서 발생한 손해에 대한 배상 청구를 수행합니다.'] },
  { key: 'energiajog', hu: ['Energiajog', 'Az energiapiacra vonatkozó ágazati szabályok követése, tranzakciók jogi elemzése.'], en: ['Energy law', 'Monitoring sector regulation of the energy market and legal analysis of transactions.'], zh: ['能源法', '关注能源市场监管动态，并对交易进行法律分析。'], ko: ['에너지법', '에너지 시장에 적용되는 분야별 규제를 지속적으로 파악하고, 관련 거래를 법적으로 분석합니다.'] },
  { key: 'versenyjog', hu: ['Versenyjog', 'Jogi képviselet versenyfelügyeleti eljárásban, tanácsadás egyedi versenyjogi ügyekben.'], en: ['Competition law', 'Representation in competition-authority proceedings and advice on individual competition matters.'], zh: ['竞争法', '在竞争监管程序中提供法律代理，并就具体竞争法事务提供咨询。'], ko: ['경쟁법', '경쟁당국의 조사 절차에서 의뢰인을 대리하고, 개별 경쟁법 사안에 관하여 자문합니다.'] },
  { key: 'nemzetkozi', hu: ['Külföldi beruházás Magyarországon', 'Komplex jogi szolgáltatások külföldi természetes és jogi személyek magyarországi beruházásaihoz és piacra lépéséhez.'], en: ['Foreign investment in Hungary', 'Comprehensive legal services for the Hungarian investments and market entry of foreign individuals and companies.'], zh: ['外商在匈投资', '为外国自然人及法人在匈牙利的投资与市场进入提供综合法律服务。'], ko: ['헝가리 내 외국인 투자', '외국 개인 및 법인의 헝가리 투자와 시장 진출을 위한 종합적인 법률 서비스를 제공합니다.'] },
  { key: 'kozossegi', hu: ['Közösségi jog', 'Tanácsadás jogszabályok uniós joggal való összhangjával, megfelelőségével kapcsolatban.'], en: ['EU law', 'Advice on the compliance of legislation with EU law.'], zh: ['欧盟法', '就法律法规与欧盟法的一致性与合规性提供咨询。'], ko: ['EU법', '법령의 EU법 합치 여부 및 적합성에 관하여 자문합니다.'] },
  { key: 'szellemi', hu: ['Szellemi tulajdon joga', 'Tanácsadás és teljes körű ügyintézés szabadalmak, védjegyek és egyéb szellemi tulajdon terén.'], en: ['Intellectual property', 'Advice and full-scope administration in patents, trademarks and other intellectual property.'], zh: ['知识产权法', '就专利、商标及其他知识产权提供咨询与全流程办理。'], ko: ['지식재산권', '특허, 상표 및 그 밖의 지식재산권 분야에서 자문하고, 제반 절차를 대행합니다.'] },
  { key: 'adatvedelem', hu: ['Adatvédelem', 'Tanácsadás személyes adatok kezelésével kapcsolatban, adatvédelmi tisztviselői feladatok ellátása.'], en: ['Data protection', 'Advice on the processing of personal data and acting as data protection officer.'], zh: ['数据保护', '就个人数据处理提供咨询，并担任数据保护官。'], ko: ['개인정보보호', '개인정보 처리에 관하여 자문하고, 데이터보호담당관(DPO) 업무를 수행합니다.'] },
  { key: 'nemzetkozi-kap', hu: ['Kína-desk', 'Magyar–kínai üzleti hídszerep a Beijing DHH hálózatában: befektetések, letelepedés, kereskedelmi ügyek kétnyelvű támogatással.'], en: ['China desk', 'A Hungary–China business bridge within the Beijing DHH network: investments, establishment and commercial matters with bilingual support.'], zh: ['中国事务组', '依托德和衡网络，搭建中匈商业桥梁，就投资、落地及商事事务提供双语支持。'], ko: ['차이나 데스크', '베이징 DHH 네트워크를 기반으로 헝가리와 중국의 비즈니스를 잇는 가교로서, 투자, 현지 진출 및 상사 사안을 이중 언어로 지원합니다.'] },
];

// Munkatárs-tartalom (szerkesztői: fotó, lajstromszám, életrajz) — slug szerint.
// A NÉV/TITULUS/EMAIL a brand-tokens.yaml-ból jön (auto-sync); ez itt a bővebb tartalom.
export const peopleContent = {
  'czudar-balazs': {
    photo: '/balazs-czudar.jpg',
    regNo: '01-19827',
    bio: {
      hu: 'Az ügyvédi iroda alapító partnere és vezető jogásza. Széleskörű tapasztalatot szerzett az EU-jogharmonizációtól az ágazati szabályozáson át a pénzügyi és vezetői pozíciókig. Kiemelkedő tapasztalattal rendelkezik nemzetközi befektetési tranzakciók, stratégiai tőkebefektetések, ingatlanügyletek, vállalatfelvásárlások és összetett szerződési struktúrák terén. Jelenlegi szakmai érdeklődése a blokklánc-technológia és a mesterséges intelligencia jogi vonatkozásai köré összpontosul.',
      en: 'Founding partner and lead lawyer of the firm. Extensive experience spanning EU legal harmonisation, sector-specific regulation, and financial and executive roles. Outstanding track record in international investment transactions, strategic capital investments, real-estate deals, corporate acquisitions and complex contractual structures. Current professional focus: the legal aspects of blockchain technology and artificial intelligence.',
      zh: '本所创始合伙人及主任律师。在欧盟法律协调、行业监管以及财务与管理岗位方面拥有广泛经验，尤其擅长跨境投资交易、战略资本投资、房地产交易、企业并购及复杂合同架构。当前专业重点为区块链技术与人工智能的法律问题。',
      ko: '본 사무소의 설립자이자 대표변호사입니다. EU 법제 조화 업무에서부터 산업 분야별 규제, 재무 및 경영진 직책에 이르기까지 폭넓은 경험을 쌓았습니다. 국제 투자 거래, 전략적 자본 투자, 부동산 거래, 기업 인수 및 복잡한 계약 구조 분야에서 특히 풍부한 경험을 보유하고 있습니다. 현재는 블록체인 기술과 인공지능의 법적 쟁점에 전문적 관심을 두고 있습니다.',
    },
  },
  'simon-domokos': {
    photo: '/simon-domokos.jpg',
    bio: {
      hu: '2023-ban csatlakozott az irodához. 2003-ban végzett az Eötvös Loránd Tudományegyetemen, 2006-ban európai jogi szakjogász diplomát szerzett a Pécsi Tudományegyetemen, ügyvédi szakvizsgáját 2008-ban, energiagazdálkodási specialista képesítését 2011-ben szerezte. Uniós versenyjogi és belső piaci szabályozást elemző feladatokat végzett, részt vett gazdasági ágazati szabályozások kidolgozásában. Jelentős tapasztalattal rendelkezik az információs önrendelkezési jog és az adatvédelem területén.',
      en: 'Joined the firm in 2023. Graduated from Eötvös Loránd University in 2003, earned a postgraduate degree in EU law from the University of Pécs in 2006, passed the bar exam in 2008 and qualified as an energy-management specialist in 2011. Has analysed EU competition and internal-market regulation and contributed to sectoral economic regulation. Significant experience in the right to informational self-determination and data protection.',
      zh: '2023年加入本所。2003年毕业于罗兰大学，2006年在佩奇大学获得欧盟法专业法学学位，2008年通过律师资格考试，2011年取得能源管理专家资格。曾从事欧盟竞争法与内部市场监管分析，并参与行业经济监管的制定。在信息自决权与数据保护领域拥有丰富经验。',
      ko: '2023년 본 사무소에 합류하였습니다. 2003년 외트뵈시 로란드 대학교(ELTE)를 졸업하고, 2006년 페치 대학교에서 유럽법 전문과정(법학 석사 후 과정)을 수료하여 학위를 취득하였으며, 2008년 변호사 자격시험에 합격하고 2011년 에너지 관리 전문가 자격을 취득하였습니다. EU 경쟁법 및 역내시장 규제를 분석하는 업무를 수행하였고, 산업 분야별 경제 규제의 입안에 참여하였습니다. 개인정보자기결정권 및 개인정보보호 분야에서 풍부한 경험을 보유하고 있습니다.',
    },
  },
  'lorincz-csiri-anna': {
    photo: '/lorincz-csiri-anna.jpg',
    bio: {
      hu: '2020-ban „cum laude" minősítéssel végzett a Pázmány Péter Katolikus Egyetemen. 2021-ben ügyvédjelöltként csatlakozott az irodához, 2025-ben sikeres szakvizsgát tett. Magas szintű készségeket szerzett különösen a társasági jog, a követeléskezelés és a végrehajtási jog területén, valamint bevándorlási és idegenrendészeti eljárásokban.',
      en: 'Graduated cum laude from Pázmány Péter Catholic University in 2020. Joined the firm as a trainee lawyer in 2021 and passed the bar exam in 2025. Has developed strong expertise in corporate law, receivables management and enforcement law, as well as in immigration and residency proceedings.',
      zh: '2020年以优异成绩（cum laude）毕业于帕兹曼尼·彼得天主教大学，2021年作为实习律师加入本所，2025年通过律师资格考试。在公司法、债权管理与强制执行法，以及移民与居留程序方面具备扎实的专业能力。',
      ko: '2020년 파즈마니 페테르 가톨릭 대학교를 우등(cum laude)으로 졸업하였습니다. 2021년 변호사 시보(ügyvédjelölt)로 본 사무소에 합류하였으며, 2025년 변호사 자격시험에 합격하였습니다. 특히 회사법, 채권 회수 및 강제집행법 분야와 이민·체류 관련 절차에서 높은 수준의 역량을 갖추고 있습니다.',
    },
  },
};
