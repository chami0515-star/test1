// 국민 체감 정책 데이터
const POLICIES = [
  {
    id: 1,
    category: 'network',
    categoryLabel: '통신·생활',
    title: '5G 중저가 요금제 및 알뜰폰 활성화',
    summary: '데이터 사용량에 맞춰 합리적으로 선택할 수 있는 중저가 요금제와 알뜰폰 서비스를 확대합니다.',
    target: '전 국민 (청년·어르신 맞춤형 요금제 포함)',
    benefit: '가계 통신비 절감 및 요금제 선택권 확대',
    channel: '각 통신사 고객센터, 알뜰폰 허브, 스마트초이스'
  },
  {
    id: 2,
    category: 'ai',
    categoryLabel: 'AI·디지털',
    title: '전국 디지털 배움터 무료 교육',
    summary: '스마트폰 활용, 키오스크 주문, 모바일 금융, 생성형 AI 기초까지 생활 밀착형 디지털 교육을 무료로 제공합니다.',
    target: '고령층, 장애인, 일반 국민 누구나',
    benefit: '수준별 맞춤형 디지털 역량 교육 무료 수강',
    channel: '디지털 배움터 누리집 및 콜센터(1800-0096)'
  },
  {
    id: 3,
    category: 'science',
    categoryLabel: '과학·인재',
    title: '이공계 대학원생 연구생활장려금',
    summary: '이공계 대학원생이 경제적 부담 없이 연구에 몰입할 수 있도록 안정적인 연구생활장려금을 지원합니다.',
    target: '참여 대학 이공계 석·박사 과정 재학생',
    benefit: '매월 일정 금액 이상의 안정적 연구비 지원',
    channel: '소속 대학 산학협력단 및 한국연구재단'
  },
  {
    id: 4,
    category: 'security',
    categoryLabel: '보안·우정',
    title: '스미싱·피싱 예방 및 118 사이버 상담',
    summary: '의심스러운 문자나 악성 앱 감염이 걱정될 때 24시간 무료로 점검받고 대응 방법을 안내받을 수 있습니다.',
    target: '디지털 보안 위협이 의심되는 모든 국민',
    benefit: '악성 URL 판별, 피해 예방 조치 및 24시간 상담',
    channel: '국번 없이 118 또는 카카오톡 ‘보호나라’ 채널'
  },
  {
    id: 5,
    category: 'ai',
    categoryLabel: 'AI·디지털',
    title: 'AI·데이터 바우처 지원사업',
    summary: '중소·벤처기업과 소상공인이 AI 기술과 데이터를 제품·서비스에 쉽게 도입할 수 있도록 바우처를 지원합니다.',
    target: '중소·벤처기업, 소상공인, 예비창업자',
    benefit: 'AI 솔루션 도입 및 데이터 구매·가공 비용 지원',
    channel: '정보통신산업진흥원(NIPA), 한국데이터산업진흥원'
  },
  {
    id: 6,
    category: 'security',
    categoryLabel: '보안·우정',
    title: '우체국 복지 등기 및 공적 금융 서비스',
    summary: '전국 우체국 네트워크를 활용해 위기가구 안부 확인 등 복지 등기 서비스를 제공하고 안전한 예금·보험을 운영합니다.',
    target: '전 국민 및 지역 내 복지 사각지대 가구',
    benefit: '도서·산간까지 차별 없는 우편·금융·복지 연계',
    channel: '가까운 우체국 및 인터넷우체국'
  }
];

// DOM 요소
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
const quickJumpCards = document.querySelectorAll('[data-jump-tab]');

const policyGrid = document.getElementById('policyGrid');
const emptyState = document.getElementById('emptyState');
const filterChips = document.querySelectorAll('.chip');
const policySearch = document.getElementById('policySearch');

const modal = document.getElementById('policyModal');
const modalClose = document.getElementById('modalClose');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalDetails = document.getElementById('modalDetails');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

let currentFilter = 'all';
let currentQuery = '';

// 탭 전환 함수
function activateTab(tabName) {
  tabButtons.forEach((btn) => {
    const isMatch = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  tabPanels.forEach((panel) => {
    const isMatch = panel.id === `panel-${tabName}`;
    panel.classList.toggle('active', isMatch);
    panel.hidden = !isMatch;
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

quickJumpCards.forEach((card) => {
  card.addEventListener('click', () => {
    activateTab(card.dataset.jumpTab);
  });
});

// 정책 카드 렌더링
function renderPolicies() {
  const query = currentQuery.trim().toLowerCase();
  const filtered = POLICIES.filter((item) => {
    const matchCategory = currentFilter === 'all' || item.category === currentFilter;
    const matchQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  policyGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'policy-card';
    card.innerHTML = `
      <span class="policy-cat">${item.categoryLabel}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <button class="policy-link" type="button" data-policy-id="${item.id}">
        자세히 보기 →
      </button>
    `;
    policyGrid.appendChild(card);
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    filterChips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.filter;
    renderPolicies();
  });
});

policySearch.addEventListener('input', (e) => {
  currentQuery = e.target.value;
  renderPolicies();
});

// 모달 열기/닫기
function openModal(policyId) {
  const item = POLICIES.find((p) => p.id === Number(policyId));
  if (!item) return;

  modalTag.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalDetails.innerHTML = `
    <p><strong>지원 대상:</strong> ${item.target}</p>
    <p><strong>주요 혜택:</strong> ${item.benefit}</p>
    <p style="margin-bottom:0;"><strong>이용·문의처:</strong> ${item.channel}</p>
  `;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

policyGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-policy-id]');
  if (btn) {
    openModal(btn.dataset.policyId);
  }
});

modalClose.addEventListener('click', closeModal);
modalConfirmBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// FAQ 아코디언
const accordionTriggers = document.querySelectorAll('.accordion-trigger');
accordionTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const panel = trigger.nextElementSibling;
    const icon = trigger.querySelector('.acc-icon');

    trigger.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
    icon.textContent = expanded ? '+' : '−';
  });
});

// 모바일 메뉴 토글
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 초기 렌더링
renderPolicies();
