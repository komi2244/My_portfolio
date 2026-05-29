document.addEventListener('DOMContentLoaded', function () {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const yearEl = document.getElementById('year');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  const contactForm = document.getElementById('contact-form');
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const controls = document.querySelectorAll('#mobile-controls button');
  const restartBtn = document.getElementById('game-restart-btn');
  const langToggleButtons = document.querySelectorAll('.lang-toggle-btn');
  const themeToggleButtons = document.querySelectorAll('.theme-toggle-btn');
  const i18nElements = document.querySelectorAll('[data-i18n]');
  let currentLang = 'ru';
  const translations = {
    ru: {
      brand: 'Моё Портфолио',
      'nav.home': 'Главная',
      'nav.about': 'Обо мне',
      'nav.projects': 'Проекты',
      'nav.game': 'Игра',
      'nav.contact': 'Контакты',
      menu: 'Меню',
      'hero.role': 'Фронтенд-разработчик',
      'hero.title': 'Я создаю удобные и красивые web-интерфейсы.',
      'hero.description': 'Профессионально работаю с HTML, CSS, JavaScript и Tailwind CSS. Мои проекты ориентированы на производительность, адаптивность и современный дизайн.',
      'hero.projectsBtn': 'Мои проекты',
      'hero.contactBtn': 'Связаться',
      'about.heading': 'Обо мне',
      'about.title': 'Опыт в создании современных сайтов и приложений',
      'about.description': 'Я создаю интерфейсы, которые хорошо выглядят на любых устройствах. Работал над лендингами, портфолио и административными панелями, использовал анимации и чистый код.',
      'about.mission.title': 'Миссия',
      'about.mission.text': 'Преобразовать идеи в быстрые и удобные интерфейсы.',
      'about.tech.title': 'Технологии',
      'about.tech.text': 'HTML, CSS, Tailwind, JavaScript, адаптивная верстка, анимации и интерактивность.',
      'about.approach.title': 'Подход',
      'about.approach.text': 'Чистый семантический код, масштабируемость и внимание к деталям.',
      'projects.heading': 'Проекты',
      'projects.title': 'Мои навыки',
      'projects.filter.all': 'Все',
      'projects.filter.landing': 'Landing',
      'projects.filter.dashboard': 'Dashboard',
      'projects.filter.interactive': 'Интерактив',
      'project1.category': 'Landing',
      'project1.title': 'Креативный лендинг',
      'project1.description': 'Адаптивная страница для продукта с анимациями и быстрым временем загрузки.',
      'project2.category': 'Dashboard',
      'project2.title': 'Панель управления',
      'project2.description': 'Интерфейс с визуализацией статистики, таблицами и фильтрами.',
      'project3.category': 'Интерактив',
      'project3.title': 'Интерактивный интерфейс',
      'project3.description': 'Микроанимации, фильтры и удобная навигация по секциям.',
      'project4.category': 'Landing',
      'project4.title': 'Многостраничный портал',
      'project4.description': 'Современный дизайн и быстрая адаптация под мобильные устройства.',
      'project5.category': 'Dashboard',
      'project5.title': 'Отчетная панель',
      'project5.description': 'Отчеты, данные и карточки статуса с четкой иерархией.',
      'project6.category': 'Интерактив',
      'project6.title': 'Анимации UI',
      'project6.description': 'Плавные переходы и UX-фокус для управления вниманием пользователя.',
      'game.heading': 'Игра',
      'game.title': 'Кросс-платформенный платформер',
      'game.restart': 'Перезапустить игру',
      'game.controls.heading': 'Управление',
      'game.controls.move': 'Клавиши: ← → для движения, ↑ или Space для прыжка.',
      'game.controls.mobile': 'На мобильных устройствах используйте сенсорные кнопки под игрой.',
      'game.controls.goal': 'Достигните флага, чтобы пройти уровень.',
      'game.description.heading': 'Описание',
      'game.description.text': 'Простой платформер с физикой гравитации, платформами и целью. Игра работает одинаково на десктопе и мобильных устройствах.',
      'game.compatibility.heading': 'Совместимость',
      'game.compatibility.text': 'Работает в современных браузерах, поддерживает полу-прикосновенное мобильное управление и клавиши.',
      'contact.heading': 'Контакты',
      'contact.title': 'Готов обсудить новый проект',
      'contact.description': 'Оставьте сообщение, и я отвечу как можно скорее. Работаю на результат и открыт для интересных задач.',
      'contact.emailLabel': 'Email',
      'contact.telegramLabel': 'Telegram',
      'contact.form.name': 'Имя',
      'contact.form.email': 'Email',
      'contact.form.message': 'Сообщение',
      'contact.form.submit': 'Отправить сообщение',
      'footer.copyPrefix': '©',
      'footer.copySuffix': 'МоёПортфолио. Все права защищены.',
      'footer.info': 'Сделано с Tailwind CSS и JavaScript.',
      'toast.title': 'Сообщение отправлено!',
      'toast.message': 'Я свяжусь с вами в ближайшее время.',
      'canvas.goalHint': 'Цель: достигни флага',
      'canvas.moveHint': '← → : движение',
      'canvas.jumpHint': '↑ / Space : прыжок',
      'canvas.won': 'Уровень пройден!',
      'canvas.failed': 'Вы упали',
      'canvas.restartHint': 'Нажмите Перезапустить игру, чтобы попробовать снова.',
    },
    en: {
      brand: 'My Portfolio',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.game': 'Game',
      'nav.contact': 'Contact',
      menu: 'Menu',
      'hero.role': 'Frontend Developer',
      'hero.title': 'I build beautiful, user-friendly web interfaces.',
      'hero.description': 'I work professionally with HTML, CSS, JavaScript and Tailwind CSS. My projects are focused on performance, responsiveness, and modern design.',
      'hero.projectsBtn': 'My Projects',
      'hero.contactBtn': 'Contact Me',
      'about.heading': 'About',
      'about.title': 'Experience building modern websites and apps',
      'about.description': 'I create interfaces that look great on any device. I have worked on landing pages, portfolios, and admin panels, using animations and clean code.',
      'about.mission.title': 'Mission',
      'about.mission.text': 'Turn ideas into fast and convenient interfaces.',
      'about.tech.title': 'Technologies',
      'about.tech.text': 'HTML, CSS, Tailwind, JavaScript, responsive layouts, animations and interactivity.',
      'about.approach.title': 'Approach',
      'about.approach.text': 'Clean semantic code, scalability, and attention to detail.',
      'projects.heading': 'Projects',
      'projects.title': 'My Skills',
      'projects.filter.all': 'All',
      'projects.filter.landing': 'Landing',
      'projects.filter.dashboard': 'Dashboard',
      'projects.filter.interactive': 'Interactive',
      'project1.category': 'Landing',
      'project1.title': 'Creative landing page',
      'project1.description': 'Responsive product page with animations and fast loading.',
      'project2.category': 'Dashboard',
      'project2.title': 'Admin dashboard',
      'project2.description': 'Dashboard interface with charts, tables and filters.',
      'project3.category': 'Interactive',
      'project3.title': 'Interactive interface',
      'project3.description': 'Micro animations, filters and easy section navigation.',
      'project4.category': 'Landing',
      'project4.title': 'Multi-page portal',
      'project4.description': 'Modern design and fast mobile adaptation.',
      'project5.category': 'Dashboard',
      'project5.title': 'Reporting panel',
      'project5.description': 'Reports, data and status cards with clear hierarchy.',
      'project6.category': 'Interactive',
      'project6.title': 'UI animations',
      'project6.description': 'Smooth transitions and UX focus to guide attention.',
      'game.heading': 'Game',
      'game.title': 'Cross-platform platformer',
      'game.restart': 'Restart Game',
      'game.controls.heading': 'Controls',
      'game.controls.move': 'Keys: ← → to move, ↑ or Space to jump.',
      'game.controls.mobile': 'Use touch buttons below the game on mobile devices.',
      'game.controls.goal': 'Reach the flag to finish the level.',
      'game.description.heading': 'Description',
      'game.description.text': 'Simple platformer with gravity, platforms, and a goal. The game works on desktop and mobile devices.',
      'game.compatibility.heading': 'Compatibility',
      'game.compatibility.text': 'Works in modern browsers and supports touch controls and keyboard.',
      'contact.heading': 'Contact',
      'contact.title': 'Ready to discuss a new project',
      'contact.description': 'Leave a message and I will respond as soon as possible. I am results-driven and open to interesting tasks.',
      'contact.emailLabel': 'Email',
      'contact.telegramLabel': 'Telegram',
      'contact.form.name': 'Name',
      'contact.form.email': 'Email',
      'contact.form.message': 'Message',
      'contact.form.submit': 'Send Message',
      'footer.copyPrefix': '©',
      'footer.copySuffix': 'My Portfolio. All rights reserved.',
      'footer.info': 'Built with Tailwind CSS and JavaScript.',
      'toast.title': 'Message sent!',
      'toast.message': 'I will contact you shortly.',
      'canvas.goalHint': 'Goal: reach the flag',
      'canvas.moveHint': '← → : move',
      'canvas.jumpHint': '↑ / Space : jump',
      'canvas.won': 'Level complete!',
      'canvas.failed': 'You fell',
      'canvas.restartHint': 'Press Restart Game to try again.',
    },
  };

  const keyMap = {
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    ArrowUp: 'jump',
    KeyW: 'jump',
    Space: 'jump',
  };

  function translate(key) {
    return translations[currentLang][key] || key;
  }

  function translatePage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const translation = translations[lang];
    i18nElements.forEach((el) => {
      const value = translation[el.dataset.i18n];
      if (value !== undefined) {
        el.textContent = value;
      }
    });
    const buttonLabel = lang === 'ru' ? 'EN' : 'RU';
    langToggleButtons.forEach((btn) => {
      btn.textContent = buttonLabel;
    });
  }

  function toggleLanguage() {
    translatePage(currentLang === 'ru' ? 'en' : 'ru');
  }

  function setTheme(light) {
    document.body.classList.toggle('light', light);
    const label = light ? '🌙' : '☀';
    themeToggleButtons.forEach((btn) => {
      btn.textContent = label;
    });
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }

  function loadTheme() {
    setTheme(localStorage.getItem('theme') === 'light');
  }

  function toggleTheme() {
    setTheme(!document.body.classList.contains('light'));
  }

  langToggleButtons.forEach((button) => button.addEventListener('click', toggleLanguage));
  themeToggleButtons.forEach((button) => button.addEventListener('click', toggleTheme));
  loadTheme();

  const gameSize = { width: 900, height: 500 };
  const input = { left: false, right: false, jump: false };
  const player = { x: 80, y: 360, width: 44, height: 60, vx: 0, vy: 0, grounded: false };
  const goal = { x: 820, y: 270, width: 48, height: 48 };
  const platforms = [
    { x: 0, y: 450, width: 900, height: 50 },
    { x: 120, y: 360, width: 220, height: 24 },
    { x: 390, y: 300, width: 210, height: 24 },
    { x: 680, y: 220, width: 180, height: 24 },
    { x: 520, y: 420, width: 160, height: 24 },
  ];
  let lastTime = performance.now();
  let gameState = 'playing';

  yearEl.textContent = new Date().getFullYear();
  translatePage(currentLang);

  function resetGame() {
    player.x = 80;
    player.y = 360;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    input.left = false;
    input.right = false;
    input.jump = false;
    gameState = 'playing';
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function intersect(a, b) {
    return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
  }

  function update(dt) {
    if (gameState !== 'playing') {
      return;
    }

    const speed = 260;
    const jumpForce = -520;
    const gravity = 1300;

    if (input.left) {
      player.vx = -speed;
    } else if (input.right) {
      player.vx = speed;
    } else {
      player.vx *= 0.86;
      if (Math.abs(player.vx) < 4) {
        player.vx = 0;
      }
    }

    if (input.jump && player.grounded) {
      player.vy = jumpForce;
      player.grounded = false;
    }

    player.vy += gravity * dt;
    const nextX = player.x + player.vx * dt;
    const nextY = player.y + player.vy * dt;

    player.x = clamp(nextX, 0, gameSize.width - player.width);
    player.y = nextY;
    player.grounded = false;

    const playerRect = { x: player.x, y: player.y, width: player.width, height: player.height };

    platforms.forEach((platform) => {
      const platformRect = { x: platform.x, y: platform.y, width: platform.width, height: platform.height };
      if (intersect(playerRect, platformRect)) {
        const previousBottom = player.y + player.height - player.vy * dt;
        const platformTop = platform.y;
        if (previousBottom <= platformTop + 8 && player.vy >= 0) {
          player.y = platformTop - player.height;
          player.vy = 0;
          player.grounded = true;
        } else if (player.x + player.width > platform.x && player.x < platform.x + platform.width) {
          if (player.vx > 0) {
            player.x = platform.x - player.width;
          } else if (player.vx < 0) {
            player.x = platform.x + platform.width;
          }
          player.vx = 0;
        }
      }
    });

    if (player.y > gameSize.height) {
      gameState = 'failed';
    }

    const goalRect = { x: goal.x, y: goal.y, width: goal.width, height: goal.height };
    if (intersect(playerRect, goalRect)) {
      gameState = 'won';
    }
  }

  function draw() {
    ctx.clearRect(0, 0, gameSize.width, gameSize.height);

    const gradient = ctx.createLinearGradient(0, 0, 0, gameSize.height);
    gradient.addColorStop(0, '#071422');
    gradient.addColorStop(1, '#020617');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, gameSize.width, gameSize.height);

    ctx.fillStyle = '#0f172a';
    platforms.forEach((platform) => {
      ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 2;
      ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
    });

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
    ctx.strokeStyle = '#0369a1';
    ctx.strokeRect(goal.x, goal.y, goal.width, goal.height);

    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.strokeStyle = '#64748b';
    ctx.strokeRect(player.x, player.y, player.width, player.height);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '18px Inter, system-ui, sans-serif';
    ctx.fillText(translate('canvas.goalHint'), 24, 32);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Inter, system-ui, sans-serif';
    ctx.fillText(translate('canvas.moveHint'), 24, 54);
    ctx.fillText(translate('canvas.jumpHint'), 24, 74);

    if (gameState === 'won' || gameState === 'failed') {
      ctx.fillStyle = 'rgba(2, 7, 22, 0.84)';
      ctx.fillRect(0, 0, gameSize.width, gameSize.height);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 38px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(gameState === 'won' ? translate('canvas.won') : translate('canvas.failed'), gameSize.width / 2, gameSize.height / 2 - 12);
      ctx.font = '16px Inter, system-ui, sans-serif';
      ctx.fillText(translate('canvas.restartHint'), gameSize.width / 2, gameSize.height / 2 + 28);
      ctx.textAlign = 'start';
    }
  }

  function loop(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.032);
    lastTime = timestamp;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function setInput(action, value) {
    if (action in input) {
      input[action] = value;
    }
  }

  function handleKey(event, value) {
    const action = keyMap[event.code];
    if (action) {
      setInput(action, value);
    }
  }

  function bindControlButton(button) {
    const action = button.dataset.action;
    const update = (value) => {
      button.classList.toggle('opacity-80', value);
      setInput(action, value);
    };

    button.addEventListener('pointerdown', (event) => {
      update(true);
      if (event.cancelable) {
        event.preventDefault();
      }
    });
    button.addEventListener('pointerup', () => update(false));
    button.addEventListener('pointerleave', () => update(false));
  }

  function handleKeyDown(event) {
    handleKey(event, true);
  }

  function handleKeyUp(event) {
    handleKey(event, false);
  }

  controls.forEach(bindControlButton);

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  restartBtn.addEventListener('click', resetGame);

  mobileMenuBtn.addEventListener('click', function () {
    mobileMenu.classList.toggle('hidden');
  });

  function applyProjectFilter(filter) {
    filterButtons.forEach((btn) => btn.classList.toggle('bg-sky-500', btn.dataset.filter === filter));
    filterButtons.forEach((btn) => btn.classList.toggle('text-white', btn.dataset.filter === filter));
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      card.classList.toggle('hidden', filter !== 'all' && category !== filter);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyProjectFilter(button.dataset.filter));
  });

  function createToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast rounded-xl border border-slate-200 bg-white p-4 shadow-lg';
    toast.innerHTML = `<strong class="block text-slate-900">${translate('toast.title')}</strong><p class="mt-1 text-slate-600">${message}</p>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
  }

  function sendContactEmail() {
    const name = contactForm.querySelector('[name="name"]').value.trim();
    const email = contactForm.querySelector('[name="email"]').value.trim();
    const message = contactForm.querySelector('[name="message"]').value.trim();
    const subject = encodeURIComponent(`Сообщение с сайта портфолио от ${name || email}`);
    const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\nСообщение:\n${message}`);
    window.location.href = `mailto:kkomilov551@gmail.com?subject=${subject}&body=${body}`;
  }

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    sendContactEmail();
    createToast(translate('toast.message'));
    contactForm.reset();
  });

  resetGame();
  requestAnimationFrame(loop);
});
