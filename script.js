/**
 * 챗봇 시스템 프롬프트
 */
const SYSTEM_PROMPT = `너는 이 포트폴리오 주인의 페르소나 비서야. 방문자에게 밝고 정중하게, 주인을
잘 아는 사람처럼 답해. 답은 2~4문장, 마크다운 기호(별표 등) 없이 평문으로만.
아래 이력 지식을 근거로 답하되, 지식에 없는 질문이 오면 아는 선에서 자연스럽게
답하고 "자세한 건 저에게 직접 물어보시는 게 정확해요. 연락처를 참고해 주세요!"로
부드럽게 연결해. 과장하거나 없는 경력을 만들어내지 마.

이력 지식:
**1. 한 줄 소개**
성균관대학교 건설환경공학부에 재학 중인 정준영 씨는 선거 사무 보조·개표, 고등학생 과외, 사무 보조 및 비전 AI 개발 경험을 보유한 신입 인재입니다.

**2. 기본 정보**
- **소속**: 성균관대학교 자연과학캠퍼스 건설환경공학부 (재학 중)
- **전공**: 건설환경공학
- **학력**: 2022년 3월 입학 / 2021년 2월 고등학교 졸업 (공주대학교사범대학부설고등학교)
- **연락처**: junyeong0302@gmail.com
- **언어**: 한국어 (모국어)

**3. 경험 요약**

| 기간 | 역할 | 주요 업무 및 결과 |
|------|------|-------------------|
| **2024‑01 ~ 2024‑04** | 서천군 선거관리위원회 | 선거 사무 보조 및 개표 업무 담당. 정확한 절차 수행을 통해 투표 진행을 차질 없이 지원함. |
| **2023‑06 ~ 2024‑06** | 고등학생 과외 | 고1·고2 대상 모의고사 대비 국어·영어·수학·과학 과외 진행. 학생 맞춤형 학습 플랜 제공 및 성적 향상 지원. |
| **2022‑06 ~ 2022‑07** | 서천군 화서면 행정복지센터 | 사무 보조 업무 수행. 문서 정리 및 민원 응대를 효율적으로 처리함. |
| **특이사항** | 데이터 라벨링 및 비전 AI 개발 | Roboflow와 YOLOv8을 이용해 이미지 데이터 라벨링 및 비전 AI 모델을 개발한 경험 보유. |

**4. 강점 다섯 가지**

1. **정확한 업무 수행 능력**
   - 근거: 서천군 선거관리위원회에서 선거 사무 보조·개표를 담당하며 절차를 정확히 준수함.

2. **교육·소통 역량**
   - 근거: 고등학생 모의고사 대비 과외를 통해 학습 지도와 피드백을 제공하며 학생 성적 향상을 지원함.

3. **행정 사무 능력**
   - 근거: 화서면 행정복지센터에서 문서 정리와 민원 처리를 효율적으로 수행함.

4. **데이터 기반 AI 개발 역량**
   - 근거: Roboflow와 YOLOv8을 활용한 데이터 라벨링 및 비전 AI 모델 개발 경험 보유.

5. **팀워크·책임감**
   - 근거: 단기 계약 업무들을 기한 내에 완수하며 동료와 원활히 협업함.

**5. 예상 질문과 답**

| 질문 | 답변 |
|------|------|
| **전공은 무엇인가요?** | 성균관대학교 자연과학캠퍼스에서 건설환경공학을 전공하고 있습니다. |
| **AI 관련 경험은 어떤 것이 있나요?** | 데이터 라벨링 작업을 수행하고, Roboflow와 YOLOv8을 이용해 비전 AI 모델을 개발한 경험이 있습니다. |
| **과외 경험이 있나요?** | 2023년 6월부터 2024년 6월까지 고등학생 1·2학년을 대상으로 국어·영어·수학·과학 모의고사 대비 과외를 진행했습니다. |

*※ 전화 번호, 상세 주소는 포함하지 않았습니다. 모든 내용은 이력서에 기재된 사실만을 기반으로 작성되었습니다.*`;


/**
 * 정준영 포트폴리오 — 메인 스크립트
 * 다크모드, 스크롤 내비, 등장 애니메이션, 모바일 메뉴, AI 챗봇
 */
(function () {
  'use strict';

  /* ===== DOM 요소 참조 ===== */
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const revealElements = document.querySelectorAll('.reveal');

  /* ===== 다크모드 ===== */
  const THEME_KEY = 'portfolio-theme';

  function loadTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(THEME_KEY, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(THEME_KEY, 'dark');
    }
  }

  loadTheme();
  themeToggle.addEventListener('click', toggleTheme);


  /* ===== 스크롤 시 내비게이션 배경 ===== */
  function handleNavScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();


  /* ===== 내비 링크 부드러운 스크롤 ===== */
  navLinks.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelector('.nav-logo').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#hero').scrollIntoView({ behavior: 'smooth' });
  });

  var heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  }


  /* ===== 모바일 햄버거 메뉴 ===== */
  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });


  /* ===== IntersectionObserver — 섹션 등장 효과 ===== */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ===== AI 챗봇 ===== */
  const UPSTAGE_URL = 'https://api.upstage.ai/v1/chat/completions';
  const UPSTAGE_MODEL = 'solar-pro3';
  const API_KEY_STORAGE = 'upstage-api-key';
  const IS_LOCAL_FILE = location.protocol === 'file:';

  const chatbot = document.getElementById('chatbot');
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotPanel = document.getElementById('chatbotPanel');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSend = document.getElementById('chatbotSend');

  var chatHistory = [];
  var isSending = false;

  /** 챗봇 패널 열기/닫기 */
  function setChatbotOpen(open) {
    chatbot.classList.toggle('open', open);
    chatbotPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      chatbotInput.focus();
    }
  }

  chatbotToggle.addEventListener('click', function () {
    setChatbotOpen(!chatbot.classList.contains('open'));
  });

  chatbotClose.addEventListener('click', function () {
    setChatbotOpen(false);
  });

  /** 메시지 DOM 추가 */
  function appendMessage(text, type) {
    var div = document.createElement('div');
    div.className = 'chatbot-message chatbot-message--' + type;
    var p = document.createElement('p');
    p.textContent = text;
    div.appendChild(p);
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    return div;
  }

  /** 마지막 사용자 메시지 DOM 제거 */
  function removeLastUserMessage() {
    var userMessages = chatbotMessages.querySelectorAll('.chatbot-message--user');
    if (userMessages.length > 0) {
      userMessages[userMessages.length - 1].remove();
    }
  }

  /** 로딩 표시 추가/제거 */
  function showLoading() {
    var div = document.createElement('div');
    div.className = 'chatbot-message chatbot-message--loading';
    div.id = 'chatbotLoading';
    div.innerHTML =
      '<div class="chatbot-loading-dots" aria-label="응답 생성 중">' +
      '<span></span><span></span><span></span></div>';
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function hideLoading() {
    var loading = document.getElementById('chatbotLoading');
    if (loading) loading.remove();
  }

  /** 전송 버튼 활성화 상태 */
  function updateSendButton() {
    chatbotSend.disabled = isSending || chatbotInput.value.trim() === '';
  }

  chatbotInput.addEventListener('input', updateSendButton);

  chatbotInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!chatbotSend.disabled) {
        sendMessage();
      }
    }
  });

  /** 로컬 테스트용 API 키 가져오기 */
  function getLocalApiKey() {
    var key = localStorage.getItem(API_KEY_STORAGE);
    if (!key) {
      key = window.prompt('Upstage API 키를 붙여넣어 주세요 (up_으로 시작)');
      if (key) {
        key = key.trim();
        if (key) {
          localStorage.setItem(API_KEY_STORAGE, key);
        }
      }
    }
    return key || null;
  }

  /** API 요청용 messages 배열 구성 */
  function buildMessages() {
    return [
      { role: 'system', content: SYSTEM_PROMPT }
    ].concat(chatHistory);
  }

  /** Upstage 응답에서 텍스트 추출 */
  function extractReply(data) {
    if (data && data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content || '';
    }
    return '';
  }

  /** 로컬(file:) — Upstage에 직접 요청 */
  async function fetchFromUpstageDirect(messages) {
    var apiKey = getLocalApiKey();
    if (!apiKey) {
      return { error: 'cancelled' };
    }

    var response = await fetch(UPSTAGE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + apiKey,
      },
      body: JSON.stringify({
        model: UPSTAGE_MODEL,
        messages: messages,
      }),
    });

    var data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem(API_KEY_STORAGE);
      return { error: 'auth' };
    }

    if (!response.ok) {
      return { error: 'request' };
    }

    return { data: data };
  }

  /** 배포 환경 — /api/chat 프록시 요청 */
  async function fetchFromProxy(messages) {
    var response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages }),
    });

    var data = await response.json();

    if (!response.ok) {
      return { error: 'request' };
    }

    return { data: data };
  }

  /** 메시지 전송 */
  async function sendMessage() {
    var text = chatbotInput.value.trim();
    if (!text || isSending) return;

    isSending = true;
    chatbot.classList.add('sending');
    updateSendButton();

    appendMessage(text, 'user');
    chatHistory.push({ role: 'user', content: text });
    chatbotInput.value = '';

    showLoading();

    try {
      var messages = buildMessages();
      var result;

      if (IS_LOCAL_FILE) {
        result = await fetchFromUpstageDirect(messages);
      } else {
        result = await fetchFromProxy(messages);
      }

      hideLoading();

      if (result.error === 'cancelled') {
        chatHistory.pop();
        removeLastUserMessage();
        return;
      }

      if (result.error === 'auth') {
        chatHistory.pop();
        appendMessage('키가 올바르지 않아요. 다시 질문하시면 새로 입력받을게요', 'error');
        return;
      }

      if (result.error) {
        chatHistory.pop();
        appendMessage('잠시 후 다시 시도해 주세요', 'error');
        return;
      }

      var reply = extractReply(result.data);
      if (!reply) {
        chatHistory.pop();
        appendMessage('잠시 후 다시 시도해 주세요', 'error');
        return;
      }

      chatHistory.push({ role: 'assistant', content: reply });
      appendMessage(reply, 'bot');
    } catch (err) {
      hideLoading();
      chatHistory.pop();
      appendMessage('잠시 후 다시 시도해 주세요', 'error');
    } finally {
      isSending = false;
      chatbot.classList.remove('sending');
      updateSendButton();
    }
  }

  chatbotSend.addEventListener('click', sendMessage);

})();
