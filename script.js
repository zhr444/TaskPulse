    // =========================================================================
    // ДАННЫЕ ПРИЛОЖЕНИЯ
    // =========================================================================
    const INITIAL_DB = {
      priorities: [
        { id: 1, name: 'Низкий', level: 1, color: '#10B981' },
        { id: 2, name: 'Средний', level: 2, color: '#3B82F6' },
        { id: 3, name: 'Высокий', level: 3, color: '#F59E0B' },
        { id: 4, name: 'Критический', level: 4, color: '#EF4444' }
      ],
      statuses: [
        { id: 1, name: 'К выполнению', color: '#64748B', is_final: false },
        { id: 2, name: 'В процессе', color: '#2563EB', is_final: false },
        { id: 3, name: 'Сдано', color: '#16A34A', is_final: true },
        { id: 4, name: 'Просрочено', color: '#DC2626', is_final: false }
      ],
      task_types: [
        { id: 1, name: 'Рабочий проект' },
        { id: 2, name: 'Личная задача' },
        { id: 3, name: 'Обучение / Курс' }
      ],
      reminder_types: [
        { id: 1, name: 'За 3 дня', offset_seconds: 259200 },
        { id: 2, name: 'За 24 часа', offset_seconds: 86400 },
        { id: 3, name: 'В день дедлайна', offset_seconds: 10800 }
      ],
      disciplines: [
        { id: 1, name: 'Веб-разработка', description: 'Создание современных веб-приложений, работа с API и интерфейсами.' },
        { id: 2, name: 'Базы данных', description: 'Проектирование структур хранения данных, SQL-запросы и оптимизация.' },
        { id: 3, name: 'Проектирование и дизайн', description: 'Прототипирование интерфейсов, архитектура и тестирование.' },
        { id: 4, name: 'Личные проекты', description: 'Собственные идеи, пет-проекты и саморазвитие.' },
        { id: 5, name: 'Организационные дела', description: 'Планирование встреч, документов и текущих поручений.' }
      ],
      teachers: [
        { id: 1, last_name: 'Соколов', first_name: 'Андрей', patronymic: 'Викторович', email: 'sokolov.av@uni.edu.ru', phone: '+7 (916) 240-11-22', degree: 'к.т.н., доцент' },
        { id: 2, last_name: 'Морозова', first_name: 'Елена', patronymic: 'Сергеевна', email: 'morozova.es@uni.edu.ru', phone: '+7 (916) 355-44-18', degree: 'к.ф.-м.н., доцент' },
        { id: 3, last_name: 'Волков', first_name: 'Дмитрий', patronymic: 'Игоревич', email: 'volkov.di@uni.edu.ru', phone: '+7 (925) 780-90-05', degree: 'ст. преподаватель' },
        { id: 4, last_name: 'Кравцова', first_name: 'Ольга', patronymic: 'Николаевна', email: 'kravtsova.on@uni.edu.ru', phone: '+7 (903) 512-33-67', degree: 'д.т.н., профессор' }
      ],
      groups: [
        { id: 1, name: 'ИСП-23', course: 4, start_year: 2023 },
        { id: 2, name: 'ИСП-24', course: 3, start_year: 2024 },
        { id: 3, name: 'ТМ-26', course: 1, start_year: 2026 },
        { id: 4, name: 'Л-24', course: 3, start_year: 2024 },
        { id: 5, name: 'Л-25', course: 2, start_year: 2025 },
        { id: 6, name: 'Р-25', course: 2, start_year: 2025 },
        { id: 7, name: 'ПОРТ-24', course: 3, start_year: 2024 },
        { id: 8, name: 'ДПИ-25', course: 2, start_year: 2025 }
      ],
      schedule: [
        { id: 1, user_id: 1, title: 'Планерка по веб-разработке', group_id: 1, discipline_id: 1, teacher_id: 1, day_of_week: 1, pair_number: 1, is_even_week: false, audience: 'Ауд. 402 (К-1)', start_time: '09:00', end_time: '10:30' },
        { id: 2, user_id: 1, group_id: 1, discipline_id: 2, teacher_id: 2, day_of_week: 1, pair_number: 2, is_even_week: false, audience: 'Лаб. 305 (К-1)', start_time: '10:45', end_time: '12:15' },
        { id: 3, user_id: 1, group_id: 1, discipline_id: 3, teacher_id: 4, day_of_week: 2, pair_number: 1, is_even_week: false, audience: 'Ауд. 210 (К-2)', start_time: '09:00', end_time: '10:30' },
        { id: 4, user_id: 1, group_id: 1, discipline_id: 4, teacher_id: 3, day_of_week: 3, pair_number: 2, is_even_week: false, audience: 'Ауд. 408 (К-1)', start_time: '10:45', end_time: '12:15' },
        { id: 5, user_id: 1, group_id: 1, discipline_id: 1, teacher_id: 1, day_of_week: 4, pair_number: 3, is_even_week: false, audience: 'Лаб. 404 (К-1)', start_time: '13:00', end_time: '14:30' },
        { id: 6, user_id: 1, group_id: 1, discipline_id: 5, teacher_id: 3, day_of_week: 5, pair_number: 1, is_even_week: false, audience: 'Ауд. 112 (К-1)', start_time: '09:00', end_time: '10:30' },
        { id: 7, user_id: 1, group_id: 1, discipline_id: 2, teacher_id: 2, day_of_week: 1, pair_number: 1, is_even_week: true, audience: 'Лаб. 305 (К-1)', start_time: '09:00', end_time: '10:30' },
        { id: 8, user_id: 1, group_id: 1, discipline_id: 1, teacher_id: 1, day_of_week: 2, pair_number: 2, is_even_week: true, audience: 'Лаб. 404 (К-1)', start_time: '10:45', end_time: '12:15' },
        { id: 9, user_id: 1, group_id: 1, discipline_id: 3, teacher_id: 4, day_of_week: 3, pair_number: 1, is_even_week: true, audience: 'Ауд. 210 (К-2)', start_time: '09:00', end_time: '10:30' },
        { id: 10, user_id: 1, group_id: 1, discipline_id: 4, teacher_id: 3, day_of_week: 4, pair_number: 2, is_even_week: true, audience: 'Ауд. 408 (К-1)', start_time: '10:45', end_time: '12:15' },
        { id: 11, user_id: 1, group_id: 1, discipline_id: 5, teacher_id: 3, day_of_week: 5, pair_number: 2, is_even_week: true, audience: 'Лаб. 115 (К-1)', start_time: '10:45', end_time: '12:15' }
      ],
      admins: [
        { id: 1, login: 'admin', password_hash: 'admin123', full_name: 'Администратор', is_super_admin: true, last_login_at: '2026-10-24T09:15:00' }
      ],
      users: [
        { id: 1, last_name: 'Иванов', first_name: 'Захар', patronymic: 'Александрович', email: 'zahar@student.edu.ru', phone: '+7 (999) 123-45-67', password_hash: '123456', group_id: 1, registration_date: '2026-09-01T10:00:00', is_admin: false, is_blocked: false, block_reason: '' },
        { id: 2, last_name: 'Смирнова', first_name: 'Анна', patronymic: 'Дмитриевна', email: 'smirnova.ad@student.edu.ru', phone: '+7 (999) 234-56-78', password_hash: '123456', group_id: 1, registration_date: '2026-09-02T14:20:00', is_admin: false, is_blocked: false, block_reason: '' },
        { id: 3, last_name: 'Кузнецов', first_name: 'Максим', patronymic: 'Олегович', email: 'kuznetsov.mo@student.edu.ru', phone: '+7 (999) 345-67-89', password_hash: '123456', group_id: 2, registration_date: '2026-09-05T09:15:00', is_admin: false, is_blocked: true, block_reason: 'Академический отпуск' }
      ],
      tasks: [
        { id: 1, title: 'Лабораторная работа №3: Запросы и индексы SQL', description: 'Написать сложные выборки с JOIN и проверить план выполнения запросов.', deadline: '2026-10-20T12:15', priority_id: 4, status_id: 2, type_id: 1, discipline_id: 2, user_id: 1, schedule_id: 2, created_at: '2026-10-05T11:00', completed_at: null },
        { id: 2, title: 'Адаптивная вёрстка и логика личного кабинета', description: 'Сделать страницу профиля, фильтры задач и сохранение настроек темы.', deadline: '2026-10-22T14:30', priority_id: 4, status_id: 2, type_id: 3, discipline_id: 1, user_id: 1, schedule_id: 5, created_at: '2026-10-07T15:30', completed_at: null },
        { id: 3, title: 'Презентация по архитектуре микросервисов', description: 'Подготовить 10 слайдов с примерами взаимодействия сервисов и разбором плюсов/минусов.', deadline: '2026-10-16T10:30', priority_id: 3, status_id: 3, type_id: 2, discipline_id: 3, user_id: 1, schedule_id: 3, created_at: '2026-10-03T09:00', completed_at: '2026-10-15T18:40' },
        { id: 4, title: 'Лабораторная работа №4: Сбалансированные деревья', description: 'Реализовать АВЛ-дерево и сравнить скорость поиска на 100 000 элементов.', deadline: '2026-10-23T10:45', priority_id: 2, status_id: 1, type_id: 1, discipline_id: 4, user_id: 1, schedule_id: 4, created_at: '2026-10-10T12:00', completed_at: null },
        { id: 5, title: 'Анализ сетевого трафика в Wireshark', description: 'Разобрать этапы установки соединения HTTPS и оформить отчёт со скриншотами.', deadline: '2026-10-14T09:00', priority_id: 3, status_id: 4, type_id: 1, discipline_id: 5, user_id: 1, schedule_id: 6, created_at: '2026-10-01T16:00', completed_at: null },
        { id: 6, title: 'Подготовка отчёта по практике веб-разработки', description: 'Собрать описание выполненных модулей и приложить скриншоты интерфейса.', deadline: '2026-10-25T13:00', priority_id: 3, status_id: 1, type_id: 3, discipline_id: 1, user_id: 1, schedule_id: 5, created_at: '2026-10-12T10:20', completed_at: null },
        { id: 7, title: 'Практическая работа: Нормализация таблиц', description: 'Привести исходную схему магазина к третьей нормальной форме.', deadline: '2026-10-19T10:45', priority_id: 4, status_id: 1, type_id: 2, discipline_id: 2, user_id: 1, schedule_id: 2, created_at: '2026-10-11T09:30', completed_at: null },
        { id: 8, title: 'Чек-лист тестирования веб-сайта', description: 'Проверить отображение всех страниц на мобильных устройствах и в десктоп-браузерах.', deadline: '2026-10-27T15:00', priority_id: 2, status_id: 1, type_id: 3, discipline_id: 3, user_id: 2, schedule_id: 3, created_at: '2026-10-14T11:00', completed_at: null }
      ],
      reminders: [
        { id: 1, task_id: 1, user_id: 1, reminder_type_id: 1, scheduled_at: '2026-10-17T12:15', sent_at: '2026-10-17T12:15', is_sent: true },
        { id: 2, task_id: 1, user_id: 1, reminder_type_id: 2, scheduled_at: '2026-10-19T12:15', sent_at: null, is_sent: false },
        { id: 3, task_id: 1, user_id: 1, reminder_type_id: 3, scheduled_at: '2026-10-20T09:00', sent_at: null, is_sent: false },
        { id: 4, task_id: 7, user_id: 1, reminder_type_id: 2, scheduled_at: '2026-10-18T10:45', sent_at: null, is_sent: false },
        { id: 5, task_id: 2, user_id: 1, reminder_type_id: 1, scheduled_at: '2026-10-19T14:30', sent_at: null, is_sent: false }
      ],
      report_exports: [
        { id: 1, user_id: 1, format: 'XLSX', period_from: '2026-09-01', period_to: '2026-10-15', created_at: '2026-10-15T19:00' },
        { id: 2, user_id: 1, format: 'PDF', period_from: '2026-10-01', period_to: '2026-10-31', created_at: '2026-10-17T14:10' }
      ]
    };

    const DISCIPLINE_COLORS = ['#2563EB', '#7C3AED', '#0D9488', '#D97706', '#DB2777', '#4F46E5', '#059669'];

    function getDisciplineColor(discId) {
      const idx = Math.max(0, Number(discId) - 1) % DISCIPLINE_COLORS.length;
      return DISCIPLINE_COLORS[idx];
    }

    let db = JSON.parse(JSON.stringify(INITIAL_DB));
    try {
      const saved = localStorage.getItem('studyflow_db_v3');
      if (saved) {
        db = JSON.parse(saved);
      } else {
        localStorage.setItem('studyflow_db_v3', JSON.stringify(db));
      }
    } catch (e) {}

    function saveDb() {
      try {
        localStorage.setItem('studyflow_db_v3', JSON.stringify(db));
      } catch (e) {}
    }

    const state = {
      role: 'guest', // 'guest' | 'student' | 'admin'
      currentUserId: null,
      currentAdminId: null,
      activeTab: 'guest-home',
      searchQuery: '',
      taskFilterStatus: 'all',
      taskFilterPriority: 'all',
      taskFilterDiscipline: 'all',
      calendarMode: 'week',
      calendarColorBy: 'priority',
      calendarDiscipline: 'all',
      calendarSelectedDay: '2026-10-20',
      scheduleEvenWeek: false,
      scheduleGroupId: 1,
      reportFrom: '2026-10-01',
      reportTo: '2026-10-31',
      adminUserGroupFilter: 'all',
      adminUserStatusFilter: 'all',
      editingDiscId: null,
      editingTeacherId: null,
      editingGroupId: null,
      editingSchedId: null,
      theme: 'light',
      lang: 'ru',
      taskViewMode: 'list', // 'list' | 'kanban'
      pomodoroSeconds: 1500,
      pomodoroTotal: 1500,
      pomodoroRunning: false,
      pomodoroTaskId: ''
    };
    let pomodoroTimerId = null;

    try {
      const savedSession = localStorage.getItem('studyflow_session_v3');
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed.role === 'student' && parsed.currentUserId) {
          const u = db.users.find(x => x.id === Number(parsed.currentUserId));
          if (u && !u.is_blocked) {
            state.role = 'student';
            state.currentUserId = u.id;
            state.scheduleGroupId = u.group_id;
            state.activeTab = parsed.activeTab || 'dashboard';
          }
        } else if (parsed.role === 'admin' && parsed.currentAdminId) {
          state.role = 'admin';
          state.currentAdminId = Number(parsed.currentAdminId);
          state.activeTab = parsed.activeTab || 'admin-users';
        }
      }
    } catch (e) {}

    try {
      const savedPrefs = localStorage.getItem('studyflow_prefs_v1');
      if (savedPrefs) {
        const prefs = JSON.parse(savedPrefs);
        if (prefs.theme === 'dark' || prefs.theme === 'light') state.theme = prefs.theme;
        if (['ru', 'en', 'es', 'fr', 'zh-cn', 'zh-tw', 'kk', 'by', 'uk', 'uz'].includes(prefs.lang)) state.lang = prefs.lang;
      }
    } catch (e) {}

    function saveSession() {
      try {
        localStorage.setItem('studyflow_session_v3', JSON.stringify({
          role: state.role,
          currentUserId: state.currentUserId,
          currentAdminId: state.currentAdminId,
          activeTab: state.activeTab
        }));
      } catch (e) {}
      try {
        history.replaceState({ role: state.role, activeTab: state.activeTab }, '', '#' + state.activeTab);
      } catch (e) {}
    }

    function savePrefs() {
      try {
        localStorage.setItem('studyflow_prefs_v1', JSON.stringify({
          theme: state.theme,
          lang: state.lang
        }));
      } catch (e) {}
    }

    window.addEventListener('popstate', () => {
      if (state.role === 'guest' && !['guest-home', 'login', 'register', 'admin-login'].includes(state.activeTab)) {
        state.activeTab = 'guest-home';
      }

    renderMain();
    });

    const DAY_NAMES = ['', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const DAY_SHORT = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

    function showToast(msg, type = 'info') {
      const container = document.getElementById('toastContainer');
      const el = document.createElement('div');
      const bg = type === 'success' ? 'bg-emerald-600' : type === 'error' ? 'bg-rose-600' : 'bg-slate-900';
      el.className = `${bg} text-white px-4 py-3 rounded-xl shadow-lg text-xs font-medium flex items-center justify-between gap-3 pointer-events-auto transition-all`;
      el.innerHTML = `<span>${msg}</span><button type="button" class="opacity-75 hover:opacity-100 font-bold">✕</button>`;
      el.querySelector('button').addEventListener('click', () => el.remove());
      container.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.remove(); }, 4000);
    }

    function getCurrentUser() {
      return db.users.find(u => u.id === Number(state.currentUserId)) || db.users[0];
    }
    function getDiscipline(id) {
      return db.disciplines.find(d => d.id === Number(id)) || { id: 0, name: 'Не указано', description: '' };
    }
    function getPriority(id) {
      return db.priorities.find(p => p.id === Number(id)) || db.priorities[0];
    }
    function getStatus(id) {
      return db.statuses.find(s => s.id === Number(id)) || db.statuses[0];
    }
    function getTaskType(id) {
      return db.task_types.find(t => t.id === Number(id)) || db.task_types[0];
    }
    function getTeacher(id) {
      return db.teachers.find(t => t.id === Number(id)) || { id: 0, last_name: 'Не назначен', first_name: '', patronymic: '', degree: '' };
    }
    function getGroup(id) {
      return db.groups.find(g => g.id === Number(id)) || { id: 0, name: 'Личный', course: '', start_year: 2026 };
    }

    function formatDateTime(dtStr) {
      if (!dtStr) return '—';
      const d = new Date(dtStr);
      if (isNaN(d.getTime())) return dtStr;
      return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
             d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    // =========================================================================
    // ШАПКА И НАВИГАЦИЯ
    // =========================================================================
    function renderHeaderAndNav() {
      const roleBadge = document.getElementById('roleBadge');
      const profilePanel = document.getElementById('headerProfilePanel');
      const navContainer = document.getElementById('mainNavLinks');
      const navWrapper = document.getElementById('mainNavWrapper');
      const searchWrapper = document.getElementById('globalSearchWrapper');
      const remBtn = document.getElementById('remindersDrawerBtn');

      if (state.role === 'guest') {
        roleBadge.classList.add('hidden');
        searchWrapper.classList.add('hidden');
        remBtn.classList.add('hidden');
        navWrapper.classList.remove('hidden');

        profilePanel.innerHTML = `
          <button type="button" data-nav="login" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition shadow-sm">Войти</button>
          <button type="button" data-nav="register" class="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition">Создать аккаунт</button>
        `;

        const guestTabs = [
          { id: 'guest-home', label: 'Главная' },
          { id: 'login', label: 'Вход' },
          { id: 'register', label: 'Регистрация' }
        ];
        navContainer.innerHTML = guestTabs.map(t => `
          <button type="button" data-nav="${t.id}" class="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${state.activeTab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/70'}">${t.label}</button>
        `).join('');
      } else if (state.role === 'student') {
        const u = getCurrentUser();
        roleBadge.classList.add('hidden');
        searchWrapper.classList.remove('hidden');
        remBtn.classList.remove('hidden');
        navWrapper.classList.remove('hidden');

        const pendingRems = db.reminders.filter(r => r.user_id === u.id && !r.is_sent);
        const badge = document.getElementById('reminderCountBadge');
        if (badge) {
          badge.textContent = pendingRems.length;
          badge.style.display = pendingRems.length > 0 ? 'flex' : 'none';
        }

        profilePanel.innerHTML = `
          <button type="button" data-nav="profile" class="flex items-center gap-2 text-left hover:bg-slate-100 p-1.5 rounded-xl transition" title="Личный кабинет">
            <div class="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
              ${u.last_name[0]}${u.first_name[0]}
            </div>
            <div class="hidden sm:block leading-tight">
              <div class="text-xs font-bold text-slate-900">${u.last_name} ${u.first_name}</div>
              <div class="text-[11px] text-slate-500">${u.email}</div>
            </div>
          </button>
          <button type="button" id="logoutBtn" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition text-xs font-semibold">Выйти</button>
        `;

        const studentTabs = [
          { id: 'dashboard', label: 'Обзор' },
          { id: 'tasks', label: 'Задачи' },
          { id: 'calendar', label: 'Календарь' },
          { id: 'schedule', label: 'Расписание' },
          { id: 'reports', label: 'Отчёты' },
          { id: 'profile', label: 'Профиль' }
        ];
        navContainer.innerHTML = studentTabs.map(t => `
          <button type="button" data-nav="${t.id}" class="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${state.activeTab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/70'}">${t.label}</button>
        `).join('');
      } else if (state.role === 'admin') {
        const adm = db.admins.find(a => a.id === Number(state.currentAdminId)) || db.admins[0];
        roleBadge.textContent = 'Администратор';
        roleBadge.className = 'text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200';
        searchWrapper.classList.add('hidden');
        remBtn.classList.add('hidden');
        navWrapper.classList.remove('hidden');

        profilePanel.innerHTML = `
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center">АД</div>
            <div class="hidden sm:block leading-tight">
              <div class="text-xs font-bold text-slate-900">${adm.full_name}</div>
              <div class="text-[11px] text-slate-500">Панель управления</div>
            </div>
          </div>
          <button type="button" id="logoutBtn" class="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition text-xs font-semibold">Выйти</button>
        `;

        const adminTabs = [
          { id: 'admin-users', label: 'Пользователи' },
          { id: 'admin-disciplines', label: 'Категории и кураторы' },
          { id: 'admin-schedule', label: 'Группы и расписание' },
          { id: 'admin-records', label: 'Настройки и записи' }
        ];
        navContainer.innerHTML = adminTabs.map(t => `
          <button type="button" data-nav="${t.id}" class="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${state.activeTab === t.id ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/70'}">${t.label}</button>
        `).join('');
      }
    }

    function triggerSuccessConfetti() {
      try {
        if (typeof confetti === 'function') {
          confetti({ particleCount: 75, spread: 65, origin: { y: 0.72 } });
        }
      } catch (err) {}
    }

    function formatPomodoro(sec) {
      const m = Math.floor(sec / 60);
      const sc = sec % 60;
      return String(m).padStart(2, '0') + ':' + String(sc).padStart(2, '0');
    }

    function stopPomodoroInterval() {
      if (pomodoroTimerId) {
        clearInterval(pomodoroTimerId);
        pomodoroTimerId = null;
      }
      state.pomodoroRunning = false;
    }

    function startPomodoroInterval() {
      stopPomodoroInterval();
      state.pomodoroRunning = true;
      pomodoroTimerId = setInterval(() => {
        if (state.pomodoroSeconds > 0) {
          state.pomodoroSeconds -= 1;
          const clockEl = document.getElementById('pomodoroClockDisplay');
          const barEl = document.getElementById('pomodoroProgressBar');
          if (clockEl) clockEl.textContent = formatPomodoro(state.pomodoroSeconds);
          if (barEl && state.pomodoroTotal > 0) {
            const pct = Math.round(((state.pomodoroTotal - state.pomodoroSeconds) / state.pomodoroTotal) * 100);
            barEl.style.width = pct + '%';
          }
        } else {
          stopPomodoroInterval();
          triggerSuccessConfetti();
          showToast('Время фокуса вышло! Отличная работа — сделайте короткий перерыв.', 'success');

    renderMain();
        }
      }, 1000);
    }

    function renderMain() {
      if (state.role === 'guest' && !['guest-home', 'login', 'register', 'admin-login'].includes(state.activeTab)) {
        state.activeTab = 'guest-home';
      }
      if (state.role === 'student' && !['dashboard', 'tasks', 'calendar', 'schedule', 'reports', 'profile'].includes(state.activeTab)) {
        state.activeTab = 'dashboard';
      }
      if (state.role === 'admin' && !['admin-users', 'admin-disciplines', 'admin-schedule', 'admin-records'].includes(state.activeTab)) {
        state.activeTab = 'admin-users';
      }

      saveSession();
      renderHeaderAndNav();
      const main = document.getElementById('appMainContent');

      if (state.role === 'guest') {
        if (state.activeTab === 'login') main.innerHTML = renderLoginView();
        else if (state.activeTab === 'register') main.innerHTML = renderRegisterView();
        else if (state.activeTab === 'admin-login') main.innerHTML = renderAdminLoginView();
        else main.innerHTML = renderGuestHomeView();
      } else if (state.role === 'student') {
        if (state.activeTab === 'tasks') main.innerHTML = renderTasksView();
        else if (state.activeTab === 'calendar') main.innerHTML = renderCalendarView();
        else if (state.activeTab === 'schedule') main.innerHTML = renderScheduleView();
        else if (state.activeTab === 'reports') main.innerHTML = renderReportsView();
        else if (state.activeTab === 'profile') main.innerHTML = renderProfileView();
        else main.innerHTML = renderDashboardView();
      } else if (state.role === 'admin') {
        if (state.activeTab === 'admin-disciplines') main.innerHTML = renderAdminDisciplinesView();
        else if (state.activeTab === 'admin-schedule') main.innerHTML = renderAdminScheduleView();
        else if (state.activeTab === 'admin-records') main.innerHTML = renderAdminRecordsView();
        else main.innerHTML = renderAdminUsersView();
      }

      applyTheme();
      translateDomTree(document.body);
    }

    // =========================================================================
    // 1. ГЛАВНАЯ СТРАНИЦА (ЛЕНДИНГ ДЛЯ ОБЫЧНЫХ ПОЛЬЗОВАТЕЛЕЙ)
    // =========================================================================
    function renderGuestHomeView() {
      return `
        <div class="space-y-10">
          <!-- Hero-блок -->
          <div class="bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div class="max-w-3xl space-y-5 relative z-10">
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-sm">
                ✨ Всё для продуктивности в одном месте
              </span>
              <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Держите все дедлайны и дела под контролем
              </h1>
              <p class="text-sm sm:text-base text-blue-100 leading-relaxed max-w-2xl">
                TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.
              </p>
              <div class="pt-2 flex flex-wrap gap-3">
                <button type="button" data-nav="register" class="px-6 py-3 rounded-xl bg-white text-blue-700 font-bold text-sm shadow-md hover:bg-blue-50 transition">Начать бесплатно</button>
                <button type="button" data-nav="login" class="px-5 py-3 rounded-xl text-blue-100 hover:text-white font-semibold text-sm transition">Уже есть аккаунт →</button>
              </div>
            </div>
          </div>

          <!-- Преимущества -->
          <div>
            <div class="text-center max-w-xl mx-auto mb-6">
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">Почему выбирают TaskPulse</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">Никаких лишних таблиц — только то, что помогает успевать всё вовремя</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl mb-4">📝</div>
                <h3 class="font-bold text-base text-slate-900 mb-2">Умный список задач</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Разделяйте задачи по проектам и категориям, ставьте приоритеты от низкого до критического и отслеживайте статус в один клик.</p>
              </div>
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl mb-4">📅</div>
                <h3 class="font-bold text-base text-slate-900 mb-2">Календарь и расписание</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Смотрите дедлайны по дням, неделям или на весь месяц вперёд. Привязывайте задачи прямо к нужным событиям в расписании.</p>
              </div>
              <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div class="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-4">🔔</div>
                <h3 class="font-bold text-base text-slate-900 mb-2">Напоминания и отчёты</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Получайте предупреждения за 3 дня, за 24 часа и в день сдачи, а также выгружайте красивую статистику в Excel или PDF.</p>
              </div>
            </div>
          </div>

          <!-- Как начать -->
          <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
            <h2 class="text-lg font-extrabold text-slate-900 mb-5">Как начать пользоваться за 1 минуту</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div class="font-extrabold text-blue-600 mb-1.5">1. Создайте профиль</div>
                <p class="text-slate-600">Укажите имя и электронную почту — и сразу переходите к планированию своих дел.</p>
              </div>
              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div class="font-extrabold text-blue-600 mb-1.5">2. Добавьте дедлайны</div>
                <p class="text-slate-600">Занесите ближайшие проекты и задачи, выберите приоритет и включите напоминания.</p>
              </div>
              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div class="font-extrabold text-blue-600 mb-1.5">3. Отмечайте прогресс</div>
                <p class="text-slate-600">Следите за горящими задачами на главном экране и закрывайте дела без авралов.</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderLoginView() {
      return `
        <div class="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 my-6">
          <h2 class="text-xl font-bold text-slate-900 mb-1">Вход в аккаунт</h2>
          <p class="text-xs text-slate-500 mb-6">Введите вашу электронную почту и пароль</p>
          <form id="studentLoginForm" class="space-y-4 text-sm">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Электронная почта *</label>
              <input type="email" id="loginEmail" required placeholder="name@example.com" class="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:border-blue-600 focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Пароль *</label>
              <input type="password" id="loginPassword" required placeholder="Введите пароль" class="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:border-blue-600 focus:outline-none">
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition">Войти</button>
            <div class="text-center text-xs text-slate-500 pt-2">
              Ещё нет аккаунта? <button type="button" data-nav="register" class="text-blue-600 font-semibold hover:underline">Зарегистрироваться</button>
            </div>
          </form>
        </div>
      `;
    }

    function renderRegisterView() {
      return `
        <div class="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 my-4">
          <h2 class="text-xl font-bold text-slate-900 mb-1">Регистрация</h2>
          <p class="text-xs text-slate-500 mb-6">Создайте личный аккаунт, чтобы управлять задачами, календарём и дедлайнами</p>
          <form id="studentRegisterForm" class="space-y-4 text-sm">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Фамилия *</label>
                <input type="text" id="regLastName" required placeholder="Иванов" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Имя *</label>
                <input type="text" id="regFirstName" required placeholder="Алексей" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Отчество</label>
                <input type="text" id="regPatronymic" placeholder="Необязательно" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                <input type="email" id="regEmail" required placeholder="name@example.com" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Телефон *</label>
                <input type="tel" id="regPhone" required placeholder="+7 (999) 123-45-67" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Пароль *</label>
                <input type="password" id="regPassword" required minlength="6" placeholder="Минимум 6 символов" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Повторите пароль *</label>
                <input type="password" id="regConfirm" required minlength="6" placeholder="Повторите пароль" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition">Создать аккаунт</button>
          </form>
        </div>
      `;
    }

    function renderAdminLoginView() {
      return `
        <div class="max-w-md mx-auto bg-white rounded-2xl border border-rose-200 shadow-sm p-6 sm:p-8 my-6">
          <div class="inline-block px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 font-semibold text-xs mb-2">Служебный вход</div>
          <h2 class="text-xl font-bold text-slate-900 mb-1">Панель администратора</h2>
          <p class="text-xs text-slate-500 mb-6">Управление пользователями, категориями, группами и общим расписанием</p>
          <form id="adminLoginForm" class="space-y-4 text-sm">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Логин *</label>
              <input type="text" id="adminLoginInput" required placeholder="Введите логин" class="w-full px-3.5 py-2 border border-slate-300 rounded-xl">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Пароль *</label>
              <input type="password" id="adminPasswordInput" required placeholder="Введите пароль" class="w-full px-3.5 py-2 border border-slate-300 rounded-xl">
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-sm transition">Войти в панель управления</button>
          </form>
        </div>
      `;
    }

    // =========================================================================
    // 2. ОБЗОР (ДАШБОРД ПОЛЬЗОВАТЕЛЯ)
    // =========================================================================
    function renderDashboardView() {
      const user = getCurrentUser();
      const userTasks = db.tasks.filter(t => t.user_id === user.id);

      const q = state.searchQuery.trim().toLowerCase();
      const filteredTasks = q
        ? userTasks.filter(t => t.title.toLowerCase().includes(q) || getDiscipline(t.discipline_id).name.toLowerCase().includes(q))
        : userTasks;

      const activeTasks = filteredTasks.filter(t => !getStatus(t.status_id).is_final)
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

      const highPriorityTasks = filteredTasks.filter(t => !getStatus(t.status_id).is_final)
        .sort((a, b) => getPriority(b.priority_id).level - getPriority(a.priority_id).level || new Date(a.deadline) - new Date(b.deadline));

      const completedCount = userTasks.filter(t => t.status_id === 3).length;
      const inProgressCount = userTasks.filter(t => t.status_id === 2).length;
      const overdueCount = userTasks.filter(t => t.status_id === 4).length;

      const hotCardsHtml = activeTasks.map(t => {
        const prio = getPriority(t.priority_id);
        const disc = getDiscipline(t.discipline_id);
        const tp = getTaskType(t.type_id);
        return `
          <div class="min-w-[275px] sm:min-w-[300px] bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white" style="background:${prio.color}">${prio.name}</span>
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">${tp.name}</span>
              </div>
              <h4 class="font-bold text-sm text-slate-900 line-clamp-2 mb-1">${t.title}</h4>
              <p class="text-xs text-slate-500 mb-3">${disc.name}</p>
            </div>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div>
                <span class="text-slate-400 block text-[10px]">Сдать до:</span>
                <span class="font-bold text-slate-800">${formatDateTime(t.deadline)}</span>
              </div>
              <button type="button" data-edit-task="${t.id}" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold transition">Открыть</button>
            </div>
          </div>
        `;
      }).join('');

      const weekSchedule = db.schedule.filter(s => s.user_id === user.id && s.is_even_week === state.scheduleEvenWeek);
      const weekColsHtml = [1, 2, 3, 4, 5].map(dayNum => {
        const dayPairs = weekSchedule.filter(s => s.day_of_week === dayNum).sort((a, b) => a.pair_number - b.pair_number);
        const pairsHtml = dayPairs.map(p => {
          const disc = getDiscipline(p.discipline_id);
          const attachedTasks = userTasks.filter(t => Number(t.schedule_id) === p.id);
          return `
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
              <div class="flex items-center justify-between text-[11px] font-semibold text-blue-700">
                <span>${p.start_time}–${p.end_time}</span>
                <span class="text-slate-500">${p.audience || ''}</span>
              </div>
              <div class="font-semibold text-slate-800 leading-snug">${p.title || disc.name}</div>
              ${attachedTasks.map(at => `
                <div data-edit-task="${at.id}" class="cursor-pointer mt-1 px-2 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-medium flex items-center justify-between gap-1">
                  <span class="truncate">📌 ${at.title}</span>
                </div>
              `).join('')}
            </div>
          `;
        }).join('') || `<div class="text-xs text-slate-400 italic py-4 text-center">Занятий нет</div>`;

        return `
          <div class="bg-white rounded-2xl border border-slate-200 p-3 flex flex-col">
            <div class="font-bold text-xs text-slate-900 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
              <span>${DAY_NAMES[dayNum]}</span>
              <span class="text-[11px] font-normal text-slate-400">${dayPairs.length} пар(ы)</span>
            </div>
            <div class="space-y-2 flex-1">${pairsHtml}</div>
          </div>
        `;
      }).join('');

      const priorityRowsHtml = highPriorityTasks.slice(0, 6).map(t => {
        const prio = getPriority(t.priority_id);
        const disc = getDiscipline(t.discipline_id);
        const tp = getTaskType(t.type_id);
        return `
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full" style="background:${prio.color}"></span>
                <span class="font-bold text-sm text-slate-900">${t.title}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-md font-semibold text-white" style="background:${prio.color}">${prio.name}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">${tp.name}</span>
              </div>
              <div class="text-xs text-slate-500">${disc.name} • Дедлайн: <strong class="text-slate-700">${formatDateTime(t.deadline)}</strong></div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <select data-quick-status="${t.id}" aria-label="Статус задачи" class="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium">
                ${db.statuses.map(s => `<option value="${s.id}" ${s.id === t.status_id ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
              <button type="button" data-edit-task="${t.id}" class="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700">Изменить</button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 class="text-xl font-extrabold text-slate-900">Привет, ${user.first_name}! 👋</h1>
              <p class="text-xs text-slate-500 mt-0.5">Твоя сводка по задачам и планам на сегодня</p>
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <div class="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                Всего задач: <strong class="text-slate-900">${userTasks.length}</strong>
              </div>
              <div class="px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800">
                В процессе: <strong>${inProgressCount}</strong>
              </div>
              <div class="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                Сдано: <strong>${completedCount}</strong>
              </div>
              <div class="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                Просрочено: <strong>${overdueCount}</strong>
              </div>
              <button type="button" id="openNewTaskModalBtn" class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition">+ Новая задача</button>
            </div>
          </div>

          <!-- Быстрое добавление и Фокус-таймер -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
              <div>
                <h2 class="text-sm font-bold text-slate-900">⚡ Быстрое добавление задачи</h2>
                <p class="text-xs text-slate-500">Запишите идею или задачу в одну строку — дедлайн поставится на завтра</p>
              </div>
              <form id="quickAddTaskForm" class="flex flex-col sm:flex-row gap-2">
                <input type="text" id="quickAddTitle" required placeholder="Например: Подготовить презентацию к пятнице..." class="flex-1 px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:border-blue-600 focus:outline-none">
                <select id="quickAddCategory" aria-label="Категория" class="px-3 py-2 border border-slate-300 rounded-xl text-xs bg-white font-medium">
                  ${db.disciplines.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
                </select>
                <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition shrink-0">Добавить</button>
              </form>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-sm font-bold text-slate-900">⏱️ Фокус-таймер</span>
                <div class="flex items-center gap-1 text-[11px]">
                  <button type="button" data-pomo-min="15" class="px-2 py-0.5 rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold">15м</button>
                  <button type="button" data-pomo-min="25" class="px-2 py-0.5 rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold">25м</button>
                  <button type="button" data-pomo-min="45" class="px-2 py-0.5 rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold">45м</button>
                </div>
              </div>
              <div class="flex items-center justify-between gap-3">
                <div id="pomodoroClockDisplay" class="text-2xl font-extrabold tracking-tight text-indigo-600 tabular-nums">${formatPomodoro(state.pomodoroSeconds)}</div>
                <div class="flex items-center gap-1.5">
                  <button type="button" id="pomoToggleBtn" class="px-3 py-1.5 rounded-xl ${state.pomodoroRunning ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-xs font-bold transition">${state.pomodoroRunning ? 'Пауза' : 'Старт'}</button>
                  <button type="button" id="pomoResetBtn" class="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-600">Сброс</button>
                </div>
              </div>
              <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div id="pomodoroProgressBar" class="h-full bg-indigo-600 rounded-full transition-all" style="width:${state.pomodoroTotal > 0 ? Math.round(((state.pomodoroTotal - state.pomodoroSeconds) / state.pomodoroTotal) * 100) : 0}%"></div>
              </div>
            </div>
          </div>

          <!-- Ближайшие дедлайны -->
          <section class="space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-base font-bold text-slate-900">🔥 Ближайшие дедлайны</h2>
                <p class="text-xs text-slate-500">То, что нужно сдать в первую очередь</p>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" id="carouselPrevBtn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold">←</button>
                <button type="button" id="carouselNextBtn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold">→</button>
              </div>
            </div>
            <div id="deadlineCarouselTrack" class="flex gap-4 overflow-x-auto custom-scroll pb-2 scroll-smooth">
              ${hotCardsHtml || `<div class="bg-white rounded-2xl p-6 border border-slate-200 text-xs text-slate-500 w-full text-center">Активных задач пока нет.</div>`}
            </div>
          </section>

          <!-- Неделя и пары -->
          <section class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-base font-bold text-slate-900">📅 Расписание и задачи на неделю</h2>
                <p class="text-xs text-slate-500">Занятия с привязанными работами к сдаче</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" id="dashToggleWeekTypeBtn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700">
                  Неделя: ${state.scheduleEvenWeek ? 'Чётная' : 'Нечётная'} (Сменить)
                </button>
                <button type="button" data-nav="calendar" class="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100">Весь календарь →</button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
              ${weekColsHtml}
            </div>
          </section>

          <!-- Важные задачи -->
          <section class="space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-base font-bold text-slate-900">⚡ Важные задачи</h2>
                <p class="text-xs text-slate-500">По приоритету и сроку сдачи</p>
              </div>
              <button type="button" data-nav="tasks" class="text-xs font-semibold text-blue-600 hover:underline">Все задачи (${userTasks.length}) →</button>
            </div>
            <div class="space-y-2.5">
              ${priorityRowsHtml}
            </div>
          </section>
        </div>
      `;
    }

    // =========================================================================
    // 3. ЗАДАЧИ
    // =========================================================================
    function renderTasksView() {
      const user = getCurrentUser();
      let tasks = db.tasks.filter(t => t.user_id === user.id);

      const q = state.searchQuery.trim().toLowerCase();
      if (q) {
        tasks = tasks.filter(t =>
          t.title.toLowerCase().includes(q) ||
          (t.description && t.description.toLowerCase().includes(q)) ||
          getDiscipline(t.discipline_id).name.toLowerCase().includes(q)
        );
      }
      if (state.taskFilterStatus !== 'all') {
        tasks = tasks.filter(t => t.status_id === Number(state.taskFilterStatus));
      }
      if (state.taskFilterPriority !== 'all') {
        tasks = tasks.filter(t => t.priority_id === Number(state.taskFilterPriority));
      }
      if (state.taskFilterDiscipline !== 'all') {
        tasks = tasks.filter(t => t.discipline_id === Number(state.taskFilterDiscipline));
      }

      const rowsHtml = tasks.map(t => {
        const prio = getPriority(t.priority_id);
        const st = getStatus(t.status_id);
        const disc = getDiscipline(t.discipline_id);
        const tp = getTaskType(t.type_id);
        const sched = db.schedule.find(s => s.id === Number(t.schedule_id));
        const schedLabel = sched
          ? `${DAY_SHORT[sched.day_of_week]}, ${sched.start_time} — ${sched.title || getDiscipline(sched.discipline_id).name}`
          : 'Без привязки к паре';

        return `
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:border-blue-300 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="space-y-1.5 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white" style="background:${prio.color}">${prio.name}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style="background:${st.color}">${st.name}</span>
                <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">${tp.name}</span>
              </div>
              <h3 class="font-bold text-base text-slate-900">${t.title}</h3>
              <p class="text-xs text-slate-600">${t.description || 'Без описания'}</p>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-500">
                <span>📁 <strong>Категория:</strong> ${disc.name}</span>
                <span>⏰ <strong>Дедлайн:</strong> <span class="text-slate-900 font-semibold">${formatDateTime(t.deadline)}</span></span>
                <span>🗓️ <strong>Событие:</strong> ${schedLabel}</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
              <select data-quick-status="${t.id}" aria-label="Статус" class="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 font-semibold">
                ${db.statuses.map(s => `<option value="${s.id}" ${s.id === t.status_id ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
              <button type="button" data-edit-task="${t.id}" class="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition">Редактировать</button>
              <button type="button" data-delete-task="${t.id}" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition">Удалить</button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="space-y-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Мои задачи</h1>
              <p class="text-xs text-slate-500">Проекты, личные дела, поручения и сроки их выполнения</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-semibold">
                <button type="button" data-task-view="list" class="px-3 py-1.5 rounded-lg ${state.taskViewMode === 'list' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Список</button>
                <button type="button" data-task-view="kanban" class="px-3 py-1.5 rounded-lg ${state.taskViewMode === 'kanban' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Канбан-доска</button>
              </div>
              <button type="button" id="openNewTaskModalBtn" class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition">+ Добавить задачу</button>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Статус</label>
              <select id="filterStatusSelect" class="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white">
                <option value="all">Все статусы</option>
                ${db.statuses.map(s => `<option value="${s.id}" ${String(s.id) === String(state.taskFilterStatus) ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Приоритет</label>
              <select id="filterPrioritySelect" class="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white">
                <option value="all">Любой приоритет</option>
                ${db.priorities.map(p => `<option value="${p.id}" ${String(p.id) === String(state.taskFilterPriority) ? 'selected' : ''}>${p.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Категория</label>
              <select id="filterDisciplineSelect" class="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white">
                <option value="all">Все категории</option>
                ${db.disciplines.map(d => `<option value="${d.id}" ${String(d.id) === String(state.taskFilterDiscipline) ? 'selected' : ''}>${d.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${state.taskViewMode === 'kanban' ? `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              ${db.statuses.map(st => {
                const colTasks = tasks.filter(t => t.status_id === st.id);
                return `
                  <div class="bg-slate-50 rounded-2xl border border-slate-200 p-3 flex flex-col min-h-[320px]" data-kanban-col="${st.id}">
                    <div class="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
                      <div class="flex items-center gap-2">
                        <span class="w-2.5 h-2.5 rounded-full" style="background:${st.color}"></span>
                        <span class="font-bold text-xs text-slate-900">${st.name}</span>
                      </div>
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">${colTasks.length}</span>
                    </div>
                    <div class="space-y-2.5 flex-1">
                      ${colTasks.map(t => {
                        const prio = getPriority(t.priority_id);
                        const disc = getDiscipline(t.discipline_id);
                        return `
                          <div draggable="true" data-kanban-task="${t.id}" class="bg-white rounded-xl border border-slate-200 p-3 shadow-sm cursor-grab active:cursor-grabbing hover:border-blue-300 transition space-y-2">
                            <div class="flex items-center justify-between gap-1">
                              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style="background:${prio.color}">${prio.name}</span>
                              <button type="button" data-edit-task="${t.id}" class="text-[11px] text-blue-600 hover:underline font-semibold">Открыть</button>
                            </div>
                            <div class="font-bold text-xs text-slate-900 leading-snug">${t.title}</div>
                            <div class="text-[11px] text-slate-500">${disc.name}</div>
                            <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                              <span>⏰ ${formatDateTime(t.deadline)}</span>
                              <select data-quick-status="${t.id}" aria-label="Статус" class="border border-slate-200 rounded-md px-1.5 py-0.5 bg-slate-50 font-semibold text-slate-700">
                                ${db.statuses.map(opt => `<option value="${opt.id}" ${opt.id === t.status_id ? 'selected' : ''}>${opt.name}</option>`).join('')}
                              </select>
                            </div>
                          </div>
                        `;
                      }).join('') || `<div class="text-xs text-slate-400 italic text-center py-6">Перетащите задачу сюда</div>`}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="space-y-3">
              ${rowsHtml || `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">Ничего не найдено по выбранным фильтрам.</div>`}
            </div>
          `}
        </div>
      `;
    }

    // =========================================================================
    // 4. КАЛЕНДАРЬ
    // =========================================================================
    function getTaskCalendarColor(task) {
      if (state.calendarColorBy === 'discipline') {
        return getDisciplineColor(task.discipline_id);
      }
      return getPriority(task.priority_id).color;
    }

    function renderCalendarView() {
      const user = getCurrentUser();
      let tasks = db.tasks.filter(t => t.user_id === user.id);
      if (state.calendarDiscipline !== 'all') {
        tasks = tasks.filter(t => t.discipline_id === Number(state.calendarDiscipline));
      }

      let modeBodyHtml = '';
      if (state.calendarMode === 'day') {
        const dayTasks = tasks.filter(t => t.deadline.startsWith(state.calendarSelectedDay));
        modeBodyHtml = `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 class="font-bold text-sm text-slate-900">Задачи на ${state.calendarSelectedDay}</h3>
                <p class="text-xs text-slate-500">Выберите дату, чтобы посмотреть дедлайны</p>
              </div>
              <input type="date" id="calendarDayPicker" value="${state.calendarSelectedDay}" class="px-3 py-1.5 border border-slate-300 rounded-xl text-xs">
            </div>
            <div class="space-y-2.5">
              ${dayTasks.map(t => {
                const cardColor = getTaskCalendarColor(t);
                const disc = getDiscipline(t.discipline_id);
                const st = getStatus(t.status_id);
                return `
                  <div class="p-4 rounded-xl border-l-4 bg-slate-50 flex items-center justify-between gap-4" style="border-left-color:${cardColor}">
                    <div>
                      <div class="text-xs font-bold text-slate-900">${t.title}</div>
                      <div class="text-xs text-slate-500">${disc.name} • ${st.name} • ${formatDateTime(t.deadline)}</div>
                    </div>
                    <button type="button" data-edit-task="${t.id}" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold">Открыть</button>
                  </div>
                `;
              }).join('') || `<div class="text-xs text-slate-500 py-6 text-center">На эту дату (${state.calendarSelectedDay}) дедлайнов нет.</div>`}
            </div>
          </div>
        `;
      } else if (state.calendarMode === 'week') {
        const weekDays = [
          { date: '2026-10-19', label: 'Пн, 19 окт', dow: 1 },
          { date: '2026-10-20', label: 'Вт, 20 окт', dow: 2 },
          { date: '2026-10-21', label: 'Ср, 21 окт', dow: 3 },
          { date: '2026-10-22', label: 'Чт, 22 окт', dow: 4 },
          { date: '2026-10-23', label: 'Пт, 23 окт', dow: 5 },
          { date: '2026-10-24', label: 'Сб, 24 окт', dow: 6 }
        ];
        modeBodyHtml = `
          <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
            ${weekDays.map(wd => {
              const dTasks = tasks.filter(t => t.deadline.startsWith(wd.date));
              const dPairs = db.schedule.filter(s => s.user_id === user.id && s.day_of_week === wd.dow && s.is_even_week === state.scheduleEvenWeek);
              return `
                <div class="bg-white rounded-2xl border border-slate-200 p-3 flex flex-col justify-between min-h-[240px]">
                  <div>
                    <div class="font-bold text-xs text-slate-900 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                      <span>${wd.label}</span>
                      <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${dTasks.length} задач</span>
                    </div>
                    <div class="space-y-2">
                      ${dTasks.map(t => {
                        const cardColor = getTaskCalendarColor(t);
                        return `
                          <div data-edit-task="${t.id}" class="cursor-pointer p-2 rounded-xl text-white text-xs shadow-sm transition hover:opacity-90" style="background:${cardColor}">
                            <div class="font-bold leading-snug">${t.title}</div>
                            <div class="text-[10px] opacity-90 mt-1">${t.deadline.split('T')[1]} • ${getDiscipline(t.discipline_id).name}</div>
                          </div>
                        `;
                      }).join('')}
                      ${dPairs.map(p => `
                        <div class="p-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                          <div class="font-semibold text-slate-800">🗓️ ${p.start_time}–${p.end_time}</div>
                          <div class="truncate">${p.title || getDiscipline(p.discipline_id).name}</div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        const cells = [];
        for (let day = 1; day <= 31; day++) {
          const dStr = `2026-10-${String(day).padStart(2, '0')}`;
          const dTasks = tasks.filter(t => t.deadline.startsWith(dStr));
          cells.push(`
            <div class="bg-white rounded-xl border border-slate-200 p-2 min-h-[95px] flex flex-col justify-between">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold ${day === 20 ? 'bg-blue-600 text-white px-1.5 py-0.5 rounded-md' : 'text-slate-700'}">${day} окт</span>
              </div>
              <div class="space-y-1 mt-1">
                ${dTasks.map(t => {
                  const cardColor = getTaskCalendarColor(t);
                  return `<div data-edit-task="${t.id}" class="cursor-pointer truncate text-[10px] font-semibold px-1.5 py-0.5 rounded text-white" style="background:${cardColor}" title="${t.title}">${t.title}</div>`;
                }).join('')}
              </div>
            </div>
          `);
        }
        modeBodyHtml = `<div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">${cells.join('')}</div>`;
      }

      const legendHtml = state.calendarColorBy === 'priority'
        ? db.priorities.map(p => `<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-full" style="background:${p.color}"></span>${p.name}</span>`).join('')
        : db.disciplines.map(d => `<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-full" style="background:${getDisciplineColor(d.id)}"></span>${d.name}</span>`).join('');

      return `
        <div class="space-y-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Календарь</h1>
              <p class="text-xs text-slate-500">Переключайтесь между днём, неделей и месяцем</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-semibold">
                <button type="button" data-cal-mode="day" class="px-3 py-1.5 rounded-lg ${state.calendarMode === 'day' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">День</button>
                <button type="button" data-cal-mode="week" class="px-3 py-1.5 rounded-lg ${state.calendarMode === 'week' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Неделя</button>
                <button type="button" data-cal-mode="month" class="px-3 py-1.5 rounded-lg ${state.calendarMode === 'month' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Месяц</button>
              </div>
              <select id="calendarColorBySelect" aria-label="Цвет" class="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white font-semibold text-slate-700">
                <option value="priority" ${state.calendarColorBy === 'priority' ? 'selected' : ''}>Цвет: По срочности</option>
                <option value="discipline" ${state.calendarColorBy === 'discipline' ? 'selected' : ''}>Цвет: По категориям</option>
              </select>
              <select id="calendarDisciplineSelect" aria-label="Предмет" class="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white font-medium">
                <option value="all">Все категории</option>
                ${db.disciplines.map(d => `<option value="${d.id}" ${String(d.id) === String(state.calendarDiscipline) ? 'selected' : ''}>${d.name}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-4 text-xs bg-white px-4 py-2.5 rounded-xl border border-slate-200">
            <span class="font-semibold text-slate-700">${state.calendarColorBy === 'priority' ? 'По срочности:' : 'По категориям:'}</span>
            ${legendHtml}
          </div>

          ${modeBodyHtml}
        </div>
      `;
    }

    // =========================================================================
    // 5. РАСПИСАНИЕ
    // =========================================================================
    function renderScheduleView() {
      const user = getCurrentUser();
      const items = db.schedule.filter(s => s.user_id === user.id && s.is_even_week === state.scheduleEvenWeek);

      const daysHtml = [1, 2, 3, 4, 5, 6].map(dayNum => {
        const dayItems = items.filter(s => s.day_of_week === dayNum).sort((a, b) => a.start_time.localeCompare(b.start_time));
        return `
          <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span class="font-bold text-sm text-slate-900">${DAY_NAMES[dayNum]}</span>
              <span class="text-xs text-slate-500">${state.scheduleEvenWeek ? 'Чётная неделя' : 'Нечётная неделя'}</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${dayItems.map(p => {
                const disc = getDiscipline(p.discipline_id);
                const boundTasks = db.tasks.filter(t => t.user_id === user.id && Number(t.schedule_id) === p.id);
                return `
                  <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2 text-xs font-bold text-blue-700">
                        <span class="px-2 py-0.5 rounded bg-blue-50">${p.start_time}–${p.end_time}</span>
                        ${p.audience ? `<span class="text-slate-600">📍 ${p.audience}</span>` : ''}
                      </div>
                      <div class="font-bold text-sm text-slate-900">${p.title || disc.name}</div>
                      <div class="text-xs text-slate-500">Категория: ${disc.name}</div>
                      ${boundTasks.length > 0 ? `
                        <div class="pt-1 flex flex-wrap gap-1.5">
                          ${boundTasks.map(bt => `<span data-edit-task="${bt.id}" class="cursor-pointer inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900">📌 ${bt.title}</span>`).join('')}
                        </div>
                      ` : ''}
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <button type="button" data-bind-pair="${p.id}" data-bind-disc="${p.discipline_id}" class="px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition">+ Задача</button>
                      <button type="button" data-del-user-sched="${p.id}" class="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition">✕</button>
                    </div>
                  </div>
                `;
              }).join('') || `<div class="p-5 text-xs text-slate-400 italic">На этот день событий нет.</div>`}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="space-y-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Моё расписание</h1>
              <p class="text-xs text-slate-500">Добавляйте регулярные дела, встречи или занятия на неделю</p>
            </div>
            <div class="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-semibold">
              <button type="button" data-week-even="false" class="px-3 py-1.5 rounded-lg ${!state.scheduleEvenWeek ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Нечётная неделя</button>
              <button type="button" data-week-even="true" class="px-3 py-1.5 rounded-lg ${state.scheduleEvenWeek ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}">Чётная неделя</button>
            </div>
          </div>

          <form id="userAddScheduleForm" class="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-6 gap-3 text-xs items-end">
            <div class="sm:col-span-2">
              <label class="block font-semibold text-slate-700 mb-1">Название события *</label>
              <input type="text" id="usrSchTitle" required placeholder="Например: Встреча с командой или тренировка" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
            </div>
            <div>
              <label class="block font-semibold text-slate-700 mb-1">Категория</label>
              <select id="usrSchDisc" class="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white">
                ${db.disciplines.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-semibold text-slate-700 mb-1">День недели</label>
              <select id="usrSchDay" class="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white">
                ${[1,2,3,4,5,6].map(d => `<option value="${d}">${DAY_NAMES[d]}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-semibold text-slate-700 mb-1">Время и место</label>
              <div class="flex gap-1.5">
                <input type="time" id="usrSchStart" value="10:00" class="w-1/2 px-2 py-2 border border-slate-300 rounded-xl">
                <input type="time" id="usrSchEnd" value="11:30" class="w-1/2 px-2 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>
            <div>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm transition">+ Добавить</button>
            </div>
          </form>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            ${daysHtml}
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 6. ОТЧЁТЫ И ЭКСПОРТ
    // =========================================================================
    function renderReportsView() {
      const user = getCurrentUser();
      const fromDate = new Date(state.reportFrom + 'T00:00:00');
      const toDate = new Date(state.reportTo + 'T23:59:59');

      const periodTasks = db.tasks.filter(t => {
        if (t.user_id !== user.id) return false;
        const d = new Date(t.deadline);
        return d >= fromDate && d <= toDate;
      });

      const total = periodTasks.length;
      const done = periodTasks.filter(t => t.status_id === 3).length;
      const inProg = periodTasks.filter(t => t.status_id === 2).length;
      const overdue = periodTasks.filter(t => t.status_id === 4).length;
      const rate = total > 0 ? Math.round((done / total) * 100) : 0;

      const historyRows = db.report_exports
        .filter(r => r.user_id === user.id)
        .slice()
        .reverse()
        .map(r => `
          <tr class="border-b border-slate-100 text-xs">
            <td class="py-2.5 px-3 font-semibold">#${r.id}</td>
            <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded font-bold ${r.format === 'XLSX' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">${r.format}</span></td>
            <td class="py-2.5 px-3">${r.period_from} — ${r.period_to}</td>
            <td class="py-2.5 px-3 text-slate-500">${formatDateTime(r.created_at)}</td>
          </tr>
        `).join('');

      return `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Отчёты и статистика</h1>
              <p class="text-xs text-slate-500">Смотрите прогресс за выбранный период и скачивайте отчёты в Excel или PDF</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <label class="font-semibold text-slate-600">С:</label>
              <input type="date" id="reportFromInput" value="${state.reportFrom}" class="px-2.5 py-1.5 border border-slate-300 rounded-xl">
              <label class="font-semibold text-slate-600">по:</label>
              <input type="date" id="reportToInput" value="${state.reportTo}" class="px-2.5 py-1.5 border border-slate-300 rounded-xl">
              <button type="button" id="exportXlsxBtn" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition">⬇ Скачать Excel</button>
              <button type="button" id="exportPdfBtn" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-sm transition">⬇ Сохранить PDF</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="text-xs text-slate-500">Всего задач</div>
              <div class="text-2xl font-extrabold text-slate-900 mt-1">${total}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="text-xs text-emerald-600 font-semibold">Сдано</div>
              <div class="text-2xl font-extrabold text-emerald-600 mt-1">${done}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="text-xs text-blue-600 font-semibold">В процессе</div>
              <div class="text-2xl font-extrabold text-blue-600 mt-1">${inProg}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="text-xs text-rose-600 font-semibold">Просрочено</div>
              <div class="text-2xl font-extrabold text-rose-600 mt-1">${overdue}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200 col-span-2 sm:col-span-1">
              <div class="text-xs text-slate-500">Прогресс</div>
              <div class="text-2xl font-extrabold text-indigo-600 mt-1">${rate}%</div>
              <div class="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                <div class="h-full bg-indigo-600 rounded-full" style="width:${rate}%"></div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5">
            <h2 class="font-bold text-sm text-slate-900 mb-3">Список работ за период (${state.reportFrom} — ${state.reportTo})</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-slate-200 text-slate-500 bg-slate-50">
                    <th class="py-2.5 px-3">Задача</th>
                    <th class="py-2.5 px-3">Предмет</th>
                    <th class="py-2.5 px-3">Тип</th>
                    <th class="py-2.5 px-3">Приоритет</th>
                    <th class="py-2.5 px-3">Статус</th>
                    <th class="py-2.5 px-3">Дедлайн</th>
                    <th class="py-2.5 px-3">Сдано</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${periodTasks.map(t => `
                    <tr>
                      <td class="py-2.5 px-3 font-semibold text-slate-900">${t.title}</td>
                      <td class="py-2.5 px-3">${getDiscipline(t.discipline_id).name}</td>
                      <td class="py-2.5 px-3">${getTaskType(t.type_id).name}</td>
                      <td class="py-2.5 px-3">${getPriority(t.priority_id).name}</td>
                      <td class="py-2.5 px-3 font-semibold" style="color:${getStatus(t.status_id).color}">${getStatus(t.status_id).name}</td>
                      <td class="py-2.5 px-3">${formatDateTime(t.deadline)}</td>
                      <td class="py-2.5 px-3">${t.completed_at ? formatDateTime(t.completed_at) : '—'}</td>
                    </tr>
                  `).join('') || `<tr><td colspan="7" class="py-6 text-center text-slate-400">За этот период задач нет</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 no-print">
            <h2 class="font-bold text-sm text-slate-900 mb-3">История скачиваний</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                    <th class="py-2 px-3">№</th>
                    <th class="py-2 px-3">Формат</th>
                    <th class="py-2 px-3">Период</th>
                    <th class="py-2 px-3">Дата выгрузки</th>
                  </tr>
                </thead>
                <tbody>${historyRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 7. ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ
    // =========================================================================
    function renderProfileView() {
      const u = getCurrentUser();
      return `
        <div class="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div class="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-blue-600 text-white font-extrabold text-xl flex items-center justify-center">
                ${u.last_name[0]}${u.first_name[0]}
              </div>
              <div>
                <h1 class="text-lg font-bold text-slate-900">${u.last_name} ${u.first_name} ${u.patronymic || ''}</h1>
                <p class="text-xs text-slate-500">${u.email} • С нами с ${formatDateTime(u.registration_date)}</p>
              </div>
            </div>
          </div>

          <form id="profileUpdateForm" class="space-y-4 text-sm">
            <h2 class="font-bold text-sm text-slate-800">Личные данные</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Фамилия *</label>
                <input type="text" id="profLastName" value="${u.last_name}" required class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Имя *</label>
                <input type="text" id="profFirstName" value="${u.first_name}" required class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Отчество</label>
                <input type="text" id="profPatronymic" value="${u.patronymic || ''}" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                <input type="email" id="profEmail" value="${u.email}" required class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Телефон *</label>
                <input type="tel" id="profPhone" value="${u.phone || ''}" required class="w-full px-3 py-2 border border-slate-300 rounded-xl">
              </div>
            </div>


            <div class="pt-4 border-t border-slate-100 space-y-3">
              <h2 class="font-bold text-sm text-slate-800">Безопасность</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Новый пароль</label>
                  <input type="password" id="profNewPassword" minlength="6" placeholder="Оставьте пустым, если не меняете" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Подтвердите пароль</label>
                  <input type="password" id="profConfirmPassword" minlength="6" placeholder="Повторите новый пароль" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
                </div>
              </div>
            </div>

            <div class="pt-3 flex justify-end">
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition">Сохранить изменения</button>
            </div>
          </form>
        </div>
      `;
    }

    // =========================================================================
    // 8. АДМИНИСТРАТОР: ПОЛЬЗОВАТЕЛИ
    // =========================================================================
    function renderAdminUsersView() {
      let users = db.users.slice();
      if (state.adminUserGroupFilter !== 'all') {
        users = users.filter(u => u.group_id === Number(state.adminUserGroupFilter));
      }

      const userRows = users.map(u => {
        const grp = getGroup(u.group_id);
        let uTasks = db.tasks.filter(t => t.user_id === u.id);
        if (state.adminUserStatusFilter !== 'all') {
          uTasks = uTasks.filter(t => t.status_id === Number(state.adminUserStatusFilter));
        }
        const doneCount = db.tasks.filter(t => t.user_id === u.id && t.status_id === 3).length;
        const inProgCount = db.tasks.filter(t => t.user_id === u.id && t.status_id === 2).length;
        const overdueCount = db.tasks.filter(t => t.user_id === u.id && t.status_id === 4).length;

        return `
          <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
            <td class="py-3 px-3 font-bold text-slate-900">#${u.id}</td>
            <td class="py-3 px-3">
              <div class="font-bold text-slate-900">${u.last_name} ${u.first_name} ${u.patronymic || ''}</div>
              <div class="text-slate-500">${u.email} • ${u.phone || '—'}</div>
            </td>
            <td class="py-3 px-3 font-semibold">${grp.name} (${grp.course} курс)</td>
            <td class="py-3 px-3">${formatDateTime(u.registration_date)}</td>
            <td class="py-3 px-3">
              <div class="font-bold text-slate-900">Всего: ${uTasks.length}</div>
              <div class="text-[11px] text-slate-500">В работе: ${inProgCount} | Сдано: <span class="text-emerald-600 font-semibold">${doneCount}</span> | Просрочено: <span class="text-rose-600 font-semibold">${overdueCount}</span></div>
            </td>
            <td class="py-3 px-3">
              ${u.is_blocked
                ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[11px]">Заблокирован</span><div class="text-[10px] text-rose-600 mt-0.5">${u.block_reason || ''}</div>`
                : `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">Активен</span>`}
            </td>
            <td class="py-3 px-3 text-right space-x-1 whitespace-nowrap">
              <button type="button" data-admin-edit-user="${u.id}" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold">Изменить</button>
              <button type="button" data-toggle-block="${u.id}" class="px-2.5 py-1 rounded-lg ${u.is_blocked ? 'bg-emerald-600 text-white' : 'bg-rose-50 text-rose-700 border border-rose-200'} font-semibold">
                ${u.is_blocked ? 'Разблокировать' : 'Блокировать'}
              </button>
              <button type="button" data-reset-pass="${u.id}" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">Сбросить пароль</button>
            </td>
          </tr>
        `;
      }).join('');

      return `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Пользователи сервиса</h1>
              <p class="text-xs text-slate-500">Просмотр активности пользователей, фильтрация по группам и управление доступом</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <select id="adminGroupFilterSelect" aria-label="Группа" class="px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold">
                <option value="all">Все группы</option>
                ${db.groups.map(g => `<option value="${g.id}" ${String(g.id) === String(state.adminUserGroupFilter) ? 'selected' : ''}>Группа ${g.name}</option>`).join('')}
              </select>
              <select id="adminStatusFilterSelect" aria-label="Статус задач" class="px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold">
                <option value="all">Все статусы задач</option>
                ${db.statuses.map(s => `<option value="${s.id}" ${String(s.id) === String(state.adminUserStatusFilter) ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <th class="py-3 px-3">ID</th>
                    <th class="py-3 px-3">Пользователь</th>
                    <th class="py-3 px-3">Группа</th>
                    <th class="py-3 px-3">Регистрация</th>
                    <th class="py-3 px-3">Задачи</th>
                    <th class="py-3 px-3">Статус</th>
                    <th class="py-3 px-3 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody>${userRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 9. АДМИНИСТРАТОР: ПРЕДМЕТЫ И ПРЕПОДАВАТЕЛИ
    // =========================================================================
    function renderAdminDisciplinesView() {
      const editDisc = state.editingDiscId ? db.disciplines.find(d => d.id === Number(state.editingDiscId)) : null;
      const editTch = state.editingTeacherId ? db.teachers.find(t => t.id === Number(state.editingTeacherId)) : null;

      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 class="text-base font-bold text-slate-900">Категории и проекты</h2>
            <form id="addDisciplineForm" class="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div class="font-bold text-slate-700">${editDisc ? `Редактирование предмета #${editDisc.id}` : 'Добавить предмет'}</div>
              <input type="text" id="newDiscName" required value="${editDisc ? editDisc.name : ''}" placeholder="Название предмета *" class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              <input type="text" id="newDiscDesc" value="${editDisc ? (editDisc.description || '') : ''}" placeholder="Краткое описание" class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              <div class="flex items-center gap-2">
                <button type="submit" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold">${editDisc ? 'Сохранить' : '+ Добавить'}</button>
                ${editDisc ? `<button type="button" id="cancelEditDiscBtn" class="px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold">Отмена</button>` : ''}
              </div>
            </form>
            <div class="divide-y divide-slate-100 text-xs">
              ${db.disciplines.map(d => `
                <div class="py-3 flex items-start justify-between gap-3">
                  <div>
                    <div class="font-bold text-slate-900">${d.name}</div>
                    <div class="text-slate-500 mt-0.5">${d.description || '—'}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <button type="button" data-edit-disc="${d.id}" class="text-blue-600 hover:underline font-semibold">Изменить</button>
                    <button type="button" data-del-disc="${d.id}" class="text-rose-600 hover:underline font-semibold">Удалить</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 class="text-base font-bold text-slate-900">Преподаватели</h2>
            <form id="addTeacherForm" class="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div class="font-bold text-slate-700">${editTch ? `Редактирование преподавателя #${editTch.id}` : 'Добавить преподавателя'}</div>
              <div class="grid grid-cols-3 gap-2">
                <input type="text" id="newTchLast" required value="${editTch ? editTch.last_name : ''}" placeholder="Фамилия *" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                <input type="text" id="newTchFirst" required value="${editTch ? editTch.first_name : ''}" placeholder="Имя *" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                <input type="text" id="newTchPatr" value="${editTch ? (editTch.patronymic || '') : ''}" placeholder="Отчество" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div class="grid grid-cols-3 gap-2">
                <input type="email" id="newTchEmail" value="${editTch ? (editTch.email || '') : ''}" placeholder="Email" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                <input type="tel" id="newTchPhone" value="${editTch ? (editTch.phone || '') : ''}" placeholder="Телефон" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                <input type="text" id="newTchDegree" value="${editTch ? (editTch.degree || '') : ''}" placeholder="Должность" class="px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div class="flex items-center gap-2">
                <button type="submit" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold">${editTch ? 'Сохранить' : '+ Добавить'}</button>
                ${editTch ? `<button type="button" id="cancelEditTchBtn" class="px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold">Отмена</button>` : ''}
              </div>
            </form>
            <div class="divide-y divide-slate-100 text-xs">
              ${db.teachers.map(t => `
                <div class="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div class="font-bold text-slate-900">${t.last_name} ${t.first_name} ${t.patronymic || ''}</div>
                    <div class="text-slate-500">${t.degree || 'Преподаватель'} • ${t.email || ''} • ${t.phone || ''}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <button type="button" data-edit-teacher="${t.id}" class="text-blue-600 hover:underline font-semibold">Изменить</button>
                    <button type="button" data-del-teacher="${t.id}" class="text-rose-600 hover:underline font-semibold">Удалить</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 10. АДМИНИСТРАТОР: ГРУППЫ И РАСПИСАНИЕ
    // =========================================================================
    function renderAdminScheduleView() {
      const editGrp = state.editingGroupId ? db.groups.find(g => g.id === Number(state.editingGroupId)) : null;
      const editSch = state.editingSchedId ? db.schedule.find(s => s.id === Number(state.editingSchedId)) : null;

      return `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 class="text-base font-bold text-slate-900">Группы и команды</h2>
            <form id="adminGroupForm" class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label class="block font-semibold mb-1">Название группы *</label>
                <input type="text" id="admGrpName" required value="${editGrp ? editGrp.name : ''}" placeholder="Например: ИСП-23" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div>
                <label class="block font-semibold mb-1">Курс *</label>
                <input type="number" id="admGrpCourse" min="1" max="6" required value="${editGrp ? editGrp.course : 3}" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div>
                <label class="block font-semibold mb-1">Год набора *</label>
                <input type="number" id="admGrpYear" min="2020" max="2030" required value="${editGrp ? editGrp.start_year : 2024}" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div class="flex items-end gap-2">
                <button type="submit" class="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold">${editGrp ? 'Сохранить' : '+ Добавить группу'}</button>
                ${editGrp ? `<button type="button" id="cancelEditGrpBtn" class="px-3 py-2 rounded-lg border border-slate-300 bg-white">✕</button>` : ''}
              </div>
            </form>
            <div class="flex flex-wrap gap-2 text-xs">
              ${db.groups.map(g => `
                <div class="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <span><strong>${g.name}</strong> (${g.course} курс, ${g.start_year} г.)</span>
                  <button type="button" data-edit-group="${g.id}" class="text-blue-600 hover:underline font-semibold">Изм.</button>
                  <button type="button" data-del-group="${g.id}" class="text-rose-600 hover:underline font-semibold">Удал.</button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 class="text-base font-bold text-slate-900">Общее расписание пар</h2>
            <form id="addScheduleForm" class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label class="block font-semibold mb-1">Группа</label>
                <select id="admSchGroup" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                  ${db.groups.map(g => `<option value="${g.id}" ${editSch && editSch.group_id === g.id ? 'selected' : ''}>${g.name}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Предмет</label>
                <select id="admSchDisc" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                  ${db.disciplines.map(d => `<option value="${d.id}" ${editSch && editSch.discipline_id === d.id ? 'selected' : ''}>${d.name}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Преподаватель</label>
                <select id="admSchTeach" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                  ${db.teachers.map(t => `<option value="${t.id}" ${editSch && editSch.teacher_id === t.id ? 'selected' : ''}>${t.last_name} ${t.first_name[0]}.</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">День и № пары</label>
                <div class="flex gap-1.5">
                  <select id="admSchDay" class="w-2/3 px-2 py-2 border border-slate-300 rounded-lg bg-white">
                    ${[1,2,3,4,5,6].map(d => `<option value="${d}" ${editSch && editSch.day_of_week === d ? 'selected' : ''}>${DAY_NAMES[d]}</option>`).join('')}
                  </select>
                  <input type="number" id="admSchPair" min="1" max="7" value="${editSch ? editSch.pair_number : 1}" class="w-1/3 px-2 py-2 border border-slate-300 rounded-lg bg-white">
                </div>
              </div>
              <div>
                <label class="block font-semibold mb-1">Аудитория *</label>
                <input type="text" id="admSchAud" required value="${editSch ? editSch.audience : ''}" placeholder="Ауд. 301" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
              </div>
              <div>
                <label class="block font-semibold mb-1">Время</label>
                <div class="flex gap-1.5">
                  <input type="time" id="admSchStart" value="${editSch ? editSch.start_time : '09:00'}" class="w-1/2 px-2 py-2 border border-slate-300 rounded-lg bg-white">
                  <input type="time" id="admSchEnd" value="${editSch ? editSch.end_time : '10:30'}" class="w-1/2 px-2 py-2 border border-slate-300 rounded-lg bg-white">
                </div>
              </div>
              <div>
                <label class="block font-semibold mb-1">Неделя</label>
                <select id="admSchEven" class="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white">
                  <option value="false" ${editSch && !editSch.is_even_week ? 'selected' : ''}>Нечётная</option>
                  <option value="true" ${editSch && editSch.is_even_week ? 'selected' : ''}>Чётная</option>
                </select>
              </div>
              <div class="flex items-end gap-1.5">
                <button type="submit" class="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold">${editSch ? 'Сохранить' : '+ Добавить пару'}</button>
                ${editSch ? `<button type="button" id="cancelEditSchBtn" class="px-3 py-2 rounded-lg border border-slate-300 bg-white">✕</button>` : ''}
              </div>
            </form>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-slate-500">
                    <th class="py-2 px-3">Группа</th>
                    <th class="py-2 px-3">День / Пара</th>
                    <th class="py-2 px-3">Неделя</th>
                    <th class="py-2 px-3">Предмет</th>
                    <th class="py-2 px-3">Преподаватель</th>
                    <th class="py-2 px-3">Аудитория</th>
                    <th class="py-2 px-3 text-right">Действие</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${db.schedule.map(s => `
                    <tr>
                      <td class="py-2 px-3 font-bold">${getGroup(s.group_id).name}</td>
                      <td class="py-2 px-3">${DAY_NAMES[s.day_of_week]}, ${s.pair_number} пара (${s.start_time}–${s.end_time})</td>
                      <td class="py-2 px-3">${s.is_even_week ? 'Чётная' : 'Нечётная'}</td>
                      <td class="py-2 px-3 font-semibold">${getDiscipline(s.discipline_id).name}</td>
                      <td class="py-2 px-3">${getTeacher(s.teacher_id).last_name}</td>
                      <td class="py-2 px-3">${s.audience}</td>
                      <td class="py-2 px-3 text-right space-x-2 whitespace-nowrap">
                        <button type="button" data-edit-sched="${s.id}" class="text-blue-600 hover:underline font-semibold">Изменить</button>
                        <button type="button" data-del-sched="${s.id}" class="text-rose-600 hover:underline font-semibold">Удалить</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 11. АДМИНИСТРАТОР: НАСТРОЙКИ И ЗАПИСИ
    // =========================================================================
    function renderAdminRecordsView() {
      return `
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-lg font-bold text-slate-900">Настройки системы и все задачи</h1>
              <p class="text-xs text-slate-500">Просмотр справочников и модерация записей пользователей</p>
            </div>
            <button type="button" id="resetDemoDataBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700">Сбросить данные по умолчанию</button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="font-bold text-slate-900 mb-2">Приоритеты</div>
              <div class="space-y-1.5">
                ${db.priorities.map(p => `<div class="flex items-center justify-between"><span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:${p.color}"></span>${p.name}</span><span class="text-slate-400">Ур. ${p.level}</span></div>`).join('')}
              </div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="font-bold text-slate-900 mb-2">Статусы задач</div>
              <div class="space-y-1.5">
                ${db.statuses.map(s => `<div class="flex items-center justify-between"><span style="color:${s.color}" class="font-semibold">${s.name}</span><span class="text-slate-400">${s.is_final ? 'Закрыта' : 'Открыта'}</span></div>`).join('')}
              </div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="font-bold text-slate-900 mb-2">Типы работ</div>
              <div class="space-y-1.5">
                ${db.task_types.map(t => `<div class="text-slate-700">• ${t.name}</div>`).join('')}
              </div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <div class="font-bold text-slate-900 mb-2">Уведомления</div>
              <div class="space-y-1.5">
                ${db.reminder_types.map(r => `<div class="text-slate-700">• ${r.name}</div>`).join('')}
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5">
            <h2 class="font-bold text-sm text-slate-900 mb-3">Все задачи пользователей</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-slate-500">
                    <th class="py-2 px-3">ID</th>
                    <th class="py-2 px-3">Пользователь</th>
                    <th class="py-2 px-3">Задача</th>
                    <th class="py-2 px-3">Предмет</th>
                    <th class="py-2 px-3">Дедлайн</th>
                    <th class="py-2 px-3">Статус</th>
                    <th class="py-2 px-3 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${db.tasks.map(t => {
                    const stUser = db.users.find(u => u.id === t.user_id) || { last_name: '—', first_name: '' };
                    return `
                      <tr>
                        <td class="py-2.5 px-3 font-bold">#${t.id}</td>
                        <td class="py-2.5 px-3">${stUser.last_name} ${stUser.first_name}</td>
                        <td class="py-2.5 px-3 font-semibold text-slate-900">${t.title}</td>
                        <td class="py-2.5 px-3">${getDiscipline(t.discipline_id).name}</td>
                        <td class="py-2.5 px-3">${formatDateTime(t.deadline)}</td>
                        <td class="py-2.5 px-3 font-semibold" style="color:${getStatus(t.status_id).color}">${getStatus(t.status_id).name}</td>
                        <td class="py-2.5 px-3 text-right space-x-2 whitespace-nowrap">
                          <button type="button" data-edit-task="${t.id}" class="text-blue-600 hover:underline font-semibold">Изменить</button>
                          <button type="button" data-delete-task="${t.id}" class="text-rose-600 hover:underline font-semibold">Удалить</button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // МОДАЛЬНЫЕ ОКНА
    // =========================================================================
    function openTaskModal(taskId = null, prefillScheduleId = null, prefillDiscId = null) {
      const modal = document.getElementById('taskModal');
      const titleEl = document.getElementById('taskModalTitle');
      const user = getCurrentUser();

      document.getElementById('taskFormDiscipline').innerHTML = db.disciplines
        .map(d => `<option value="${d.id}">${d.name}</option>`).join('');
      document.getElementById('taskFormType').innerHTML = db.task_types
        .map(t => `<option value="${t.id}">${t.name}</option>`).join('');
      document.getElementById('taskFormPriority').innerHTML = db.priorities
        .map(p => `<option value="${p.id}">${p.name}</option>`).join('');
      document.getElementById('taskFormStatus').innerHTML = db.statuses
        .map(s => `<option value="${s.id}">${s.name}</option>`).join('');

      const userSched = db.schedule.filter(s => s.user_id === user.id);
      document.getElementById('taskFormSchedule').innerHTML = `<option value="">— Без привязки к паре —</option>` +
        userSched.map(s => `<option value="${s.id}">${DAY_SHORT[s.day_of_week]}, ${s.start_time} — ${s.title || getDiscipline(s.discipline_id).name}</option>`).join('');

      if (taskId) {
        const t = db.tasks.find(x => x.id === Number(taskId));
        if (!t) return;
        titleEl.textContent = 'Редактирование задачи';
        document.getElementById('taskFormId').value = t.id;
        document.getElementById('taskFormTitle').value = t.title;
        document.getElementById('taskFormDiscipline').value = t.discipline_id;
        document.getElementById('taskFormType').value = t.type_id;
        document.getElementById('taskFormDeadline').value = t.deadline;
        document.getElementById('taskFormPriority').value = t.priority_id;
        document.getElementById('taskFormStatus').value = t.status_id;
        document.getElementById('taskFormSchedule').value = t.schedule_id || '';
        document.getElementById('taskFormDesc').value = t.description || '';
      } else {
        titleEl.textContent = 'Новая задача';
        document.getElementById('taskFormId').value = '';
        document.getElementById('taskFormTitle').value = '';
        document.getElementById('taskFormDiscipline').value = prefillDiscId || db.disciplines[0].id;
        document.getElementById('taskFormType').value = 1;
        document.getElementById('taskFormDeadline').value = '2026-10-24T12:00';
        document.getElementById('taskFormPriority').value = 3;
        document.getElementById('taskFormStatus').value = 1;
        document.getElementById('taskFormSchedule').value = prefillScheduleId || '';
        document.getElementById('taskFormDesc').value = '';
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      translateDomTree(modal);
    }

    function closeTaskModal() {
      const modal = document.getElementById('taskModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function openRemindersModal() {
      const modal = document.getElementById('remindersModal');
      const body = document.getElementById('remindersModalBody');
      const userRems = db.reminders.filter(r => r.user_id === Number(state.currentUserId));

      body.innerHTML = userRems.map(r => {
        const task = db.tasks.find(t => t.id === r.task_id);
        const rt = db.reminder_types.find(x => x.id === r.reminder_type_id);
        return `
          <div class="p-3.5 rounded-xl border ${r.is_sent ? 'bg-slate-50 border-slate-200 opacity-75' : 'bg-blue-50/60 border-blue-200'} flex items-center justify-between gap-3">
            <div>
              <div class="text-xs font-bold text-slate-900">${task ? task.title : 'Задача удалена'}</div>
              <div class="text-[11px] text-slate-600 mt-0.5">${rt ? rt.name : ''} • ${formatDateTime(r.scheduled_at)}</div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${r.is_sent ? 'bg-slate-200 text-slate-700' : 'bg-blue-600 text-white'}">
              ${r.is_sent ? 'Прочитано' : 'Новое'}
            </span>
          </div>
        `;
      }).join('') || `<div class="text-center text-xs text-slate-400 py-6">Уведомлений пока нет.</div>`;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      translateDomTree(modal);
    }

    function closeRemindersModal() {
      const modal = document.getElementById('remindersModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function openAdminUserModal(userId) {
      const u = db.users.find(x => x.id === Number(userId));
      if (!u) return;
      document.getElementById('admEditUserId').value = u.id;
      document.getElementById('admEditUserLast').value = u.last_name;
      document.getElementById('admEditUserFirst').value = u.first_name;
      document.getElementById('admEditUserPatr').value = u.patronymic || '';
      document.getElementById('admEditUserEmail').value = u.email;
      document.getElementById('admEditUserPhone').value = u.phone || '';
      document.getElementById('admEditUserBlockReason').value = u.block_reason || '';
      document.getElementById('admEditUserGroup').innerHTML = db.groups
        .map(g => `<option value="${g.id}" ${g.id === u.group_id ? 'selected' : ''}>${g.name} (${g.course} курс)</option>`).join('');

      const modal = document.getElementById('adminEditUserModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      translateDomTree(modal);
    }

    function closeAdminUserModal() {
      const modal = document.getElementById('adminEditUserModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // =========================================================================
    // ЭКСПОРТ ОТЧЁТА
    // =========================================================================
    function exportReport(format) {
      const user = getCurrentUser();
      const grpName = user.first_name || "user";
      const fromDate = new Date(state.reportFrom + 'T00:00:00');
      const toDate = new Date(state.reportTo + 'T23:59:59');

      const tasks = db.tasks.filter(t => {
        if (t.user_id !== user.id) return false;
        const d = new Date(t.deadline);
        return d >= fromDate && d <= toDate;
      });

      const newId = db.report_exports.length > 0 ? Math.max(...db.report_exports.map(r => r.id)) + 1 : 1;
      db.report_exports.push({
        id: newId,
        user_id: user.id,
        format: format,
        period_from: state.reportFrom,
        period_to: state.reportTo,
        created_at: new Date().toISOString().slice(0, 16)
      });
      saveDb();

      if (format === 'XLSX') {
        const xmlRows = tasks.map(t => `
          <Row>
            <Cell><Data ss:Type="Number">${t.id}</Data></Cell>
            <Cell><Data ss:Type="String">${t.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</Data></Cell>
            <Cell><Data ss:Type="String">${getDiscipline(t.discipline_id).name}</Data></Cell>
            <Cell><Data ss:Type="String">${getTaskType(t.type_id).name}</Data></Cell>
            <Cell><Data ss:Type="String">${getPriority(t.priority_id).name}</Data></Cell>
            <Cell><Data ss:Type="String">${getStatus(t.status_id).name}</Data></Cell>
            <Cell><Data ss:Type="String">${formatDateTime(t.deadline)}</Data></Cell>
            <Cell><Data ss:Type="String">${t.completed_at ? formatDateTime(t.completed_at) : '—'}</Data></Cell>
          </Row>`).join('');

        const excelXml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="Отчёт">
  <Table>
   <Row>
    <Cell><Data ss:Type="String">ID</Data></Cell>
    <Cell><Data ss:Type="String">Задача</Data></Cell>
    <Cell><Data ss:Type="String">Предмет</Data></Cell>
    <Cell><Data ss:Type="String">Тип работы</Data></Cell>
    <Cell><Data ss:Type="String">Приоритет</Data></Cell>
    <Cell><Data ss:Type="String">Статус</Data></Cell>
    <Cell><Data ss:Type="String">Дедлайн</Data></Cell>
    <Cell><Data ss:Type="String">Сдано</Data></Cell>
   </Row>
   ${xmlRows}
  </Table>
 </Worksheet>
</Workbook>`;

        const blob = new Blob([excelXml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `TaskPulse_${grpName}_${state.reportFrom}_${state.reportTo}.xlsx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Файл Excel успешно скачан!', 'success');
      } else {
        showToast('Открыто окно печати для сохранения в PDF.', 'success');
        window.print();
      }

    renderMain();
    }

    // =========================================================================
    // СОБЫТИЯ
    // =========================================================================
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        state.activeTab = navBtn.dataset.nav;

    renderMain();
        return;
      }

      if (e.target.closest('#logoutBtn')) {
        state.role = 'guest';
        state.currentUserId = null;
        state.currentAdminId = null;
        state.activeTab = 'guest-home';
        state.searchQuery = '';
        const searchInputEl = document.getElementById('globalSearchInput');
        if (searchInputEl) searchInputEl.value = '';
        saveSession();
        showToast('Вы вышли из аккаунта.', 'info');

    renderMain();
        return;
      }

      if (e.target.closest('#brandLogoBtn')) {
        state.activeTab = state.role === 'guest' ? 'guest-home' : state.role === 'admin' ? 'admin-users' : 'dashboard';

    renderMain();
        return;
      }

      if (e.target.closest('#openNewTaskModalBtn')) {
        openTaskModal(null);
        return;
      }
      const bindBtn = e.target.closest('[data-bind-pair]');
      if (bindBtn) {
        openTaskModal(null, bindBtn.dataset.bindPair, bindBtn.dataset.bindDisc);
        return;
      }
      const editBtn = e.target.closest('[data-edit-task]');
      if (editBtn) {
        openTaskModal(editBtn.dataset.editTask);
        return;
      }
      const delBtn = e.target.closest('[data-delete-task]');
      if (delBtn) {
        const id = Number(delBtn.dataset.deleteTask);
        db.tasks = db.tasks.filter(t => t.id !== id);
        db.reminders = db.reminders.filter(r => r.task_id !== id);
        saveDb();
        showToast('Задача удалена.', 'info');

    renderMain();
        return;
      }
      if (e.target.closest('#closeTaskModalBtn') || e.target.closest('#cancelTaskModalBtn')) {
        closeTaskModal();
        return;
      }

      if (e.target.closest('#remindersDrawerBtn')) {
        openRemindersModal();
        return;
      }
      if (e.target.closest('#closeRemindersModalBtn') || e.target.closest('#closeRemindersBottomBtn')) {
        closeRemindersModal();
        return;
      }
      if (e.target.closest('#markAllRemindersSentBtn')) {
        db.reminders.forEach(r => {
          if (r.user_id === Number(state.currentUserId)) {
            r.is_sent = true;
            r.sent_at = new Date().toISOString().slice(0, 16);
          }
        });
        saveDb();
        openRemindersModal();
        renderHeaderAndNav();
        showToast('Все уведомления отмечены прочитанными.', 'success');
        return;
      }

      if (e.target.closest('#carouselPrevBtn')) {
        const track = document.getElementById('deadlineCarouselTrack');
        if (track) track.scrollBy({ left: -320, behavior: 'smooth' });
        return;
      }
      if (e.target.closest('#carouselNextBtn')) {
        const track = document.getElementById('deadlineCarouselTrack');
        if (track) track.scrollBy({ left: 320, behavior: 'smooth' });
        return;
      }

      if (e.target.closest('#dashToggleWeekTypeBtn')) {
        state.scheduleEvenWeek = !state.scheduleEvenWeek;

    renderMain();
        return;
      }
      const weekEvenBtn = e.target.closest('[data-week-even]');
      if (weekEvenBtn) {
        state.scheduleEvenWeek = weekEvenBtn.dataset.weekEven === 'true';

    renderMain();
        return;
      }

      const calModeBtn = e.target.closest('[data-cal-mode]');
      if (calModeBtn) {
        state.calendarMode = calModeBtn.dataset.calMode;

    renderMain();
        return;
      }

      if (e.target.closest('#exportXlsxBtn')) {
        exportReport('XLSX');
        return;
      }
      if (e.target.closest('#exportPdfBtn')) {
        exportReport('PDF');
        return;
      }

      const admEditUserBtn = e.target.closest('[data-admin-edit-user]');
      if (admEditUserBtn) {
        openAdminUserModal(admEditUserBtn.dataset.adminEditUser);
        return;
      }
      if (e.target.closest('#closeAdminUserModalBtn') || e.target.closest('#cancelAdminUserModalBtn')) {
        closeAdminUserModal();
        return;
      }

      const blockBtn = e.target.closest('[data-toggle-block]');
      if (blockBtn) {
        const uid = Number(blockBtn.dataset.toggleBlock);
        const u = db.users.find(x => x.id === uid);
        if (u) {
          u.is_blocked = !u.is_blocked;
          u.block_reason = u.is_blocked ? (u.block_reason || 'Заблокирован администратором') : '';
          saveDb();
          showToast(u.is_blocked ? `Пользователь ${u.last_name} заблокирован.` : `Пользователь ${u.last_name} разблокирован.`, 'info');

    renderMain();
        }
        return;
      }

      const resetPassBtn = e.target.closest('[data-reset-pass]');
      if (resetPassBtn) {
        const uid = Number(resetPassBtn.dataset.resetPass);
        const u = db.users.find(x => x.id === uid);
        if (u) {
          u.password_hash = '123456';
          u.is_blocked = false;
          u.block_reason = '';
          saveDb();
          showToast(`Пароль для ${u.last_name} ${u.first_name} сброшен на 123456`, 'success');

    renderMain();
        }
        return;
      }

      const editDiscBtn = e.target.closest('[data-edit-disc]');
      if (editDiscBtn) { state.editingDiscId = Number(editDiscBtn.dataset.editDisc); renderMain(); return; }
      if (e.target.closest('#cancelEditDiscBtn')) { state.editingDiscId = null; renderMain(); return; }
      const delDisc = e.target.closest('[data-del-disc]');
      if (delDisc) {
        db.disciplines = db.disciplines.filter(d => d.id !== Number(delDisc.dataset.delDisc));
        saveDb();
        showToast('Предмет удалён.');

    renderMain();
        return;
      }

      const editTchBtn = e.target.closest('[data-edit-teacher]');
      if (editTchBtn) { state.editingTeacherId = Number(editTchBtn.dataset.editTeacher); renderMain(); return; }
      if (e.target.closest('#cancelEditTchBtn')) { state.editingTeacherId = null; renderMain(); return; }
      const delTch = e.target.closest('[data-del-teacher]');
      if (delTch) {
        db.teachers = db.teachers.filter(t => t.id !== Number(delTch.dataset.delTeacher));
        saveDb();
        showToast('Преподаватель удалён.');

    renderMain();
        return;
      }

      const editGrpBtn = e.target.closest('[data-edit-group]');
      if (editGrpBtn) { state.editingGroupId = Number(editGrpBtn.dataset.editGroup); renderMain(); return; }
      if (e.target.closest('#cancelEditGrpBtn')) { state.editingGroupId = null; renderMain(); return; }
      const delGrpBtn = e.target.closest('[data-del-group]');
      if (delGrpBtn) {
        db.groups = db.groups.filter(g => g.id !== Number(delGrpBtn.dataset.delGroup));
        saveDb();
        showToast('Группа удалена.');

    renderMain();
        return;
      }

      const editSchBtn = e.target.closest('[data-edit-sched]');
      if (editSchBtn) { state.editingSchedId = Number(editSchBtn.dataset.editSched); renderMain(); return; }
      if (e.target.closest('#cancelEditSchBtn')) { state.editingSchedId = null; renderMain(); return; }
      const delSch = e.target.closest('[data-del-sched]');
      if (delSch) {
        db.schedule = db.schedule.filter(s => s.id !== Number(delSch.dataset.delSched));
        saveDb();
        showToast('Занятие удалено.');

    renderMain();
        return;
      }

      if (e.target.closest('#resetDemoDataBtn')) {
        db = JSON.parse(JSON.stringify(INITIAL_DB));
        saveDb();
        showToast('Данные сброшены к исходным.', 'success');

    renderMain();
        return;
      }

      const socBtn = e.target.closest('[data-action="social-link"]');
      if (socBtn) {
        showToast(`${socBtn.dataset.network}: скоро появится публичная ссылка!`);
        return;
      }

      if (e.target.closest('#themeToggleBtn')) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        savePrefs();
        applyTheme();
        const msg = state.lang === 'en'
          ? `Theme switched to ${state.theme === 'dark' ? 'Dark' : 'Light'}`
          : `Включена ${state.theme === 'dark' ? 'тёмная' : 'светлая'} тема`;
        showToast(msg, 'info');
        return;
      }

    });



    document.addEventListener('change', (e) => {
      const quickStatus = e.target.closest('[data-quick-status]');
      if (quickStatus) {
        const taskId = Number(quickStatus.dataset.quickStatus);
        const newStatusId = Number(quickStatus.value);
        const task = db.tasks.find(t => t.id === taskId);
        if (task) {
          task.status_id = newStatusId;
          const st = getStatus(newStatusId);
          task.completed_at = st.is_final ? new Date().toISOString().slice(0, 16) : null;
          saveDb();
          if (st.is_final) triggerSuccessConfetti();
          showToast(`Статус обновлён: «${st.name}»`, 'success');

    renderMain();
        }
        return;
      }



      if (e.target.id === 'filterStatusSelect') { state.taskFilterStatus = e.target.value; renderMain(); }
      if (e.target.id === 'filterPrioritySelect') { state.taskFilterPriority = e.target.value; renderMain(); }
      if (e.target.id === 'filterDisciplineSelect') { state.taskFilterDiscipline = e.target.value; renderMain(); }
      if (e.target.id === 'calendarColorBySelect') { state.calendarColorBy = e.target.value; renderMain(); }
      if (e.target.id === 'calendarDisciplineSelect') { state.calendarDiscipline = e.target.value; renderMain(); }
      if (e.target.id === 'calendarDayPicker') { state.calendarSelectedDay = e.target.value; renderMain(); }
      if (e.target.id === 'scheduleGroupSelect') { state.scheduleGroupId = Number(e.target.value); renderMain(); }
      if (e.target.id === 'reportFromInput') { state.reportFrom = e.target.value; renderMain(); }
      if (e.target.id === 'reportToInput') { state.reportTo = e.target.value; renderMain(); }
      if (e.target.id === 'adminGroupFilterSelect') { state.adminUserGroupFilter = e.target.value; renderMain(); }
      if (e.target.id === 'adminStatusFilterSelect') { state.adminUserStatusFilter = e.target.value; renderMain(); }
    });

    const searchInput = document.getElementById('globalSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
      if (state.role === 'student' && state.activeTab !== 'dashboard' && state.activeTab !== 'tasks') {
        state.activeTab = 'tasks';
      }

    renderMain();
    });
    clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');

    renderMain();
    });

    document.addEventListener('submit', (e) => {
      e.preventDefault();

      if (e.target.id === 'studentLoginForm') {
        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const pass = document.getElementById('loginPassword').value;
        const user = db.users.find(u => u.email.toLowerCase() === email && u.password_hash === pass);
        if (!user) {
          showToast('Неверный email или пароль.', 'error');
          return;
        }
        if (user.is_blocked) {
          showToast(`Доступ ограничен: ${user.block_reason || 'обратитесь в поддержку'}`, 'error');
          return;
        }
        state.currentUserId = user.id;
        state.currentAdminId = null;
        state.scheduleGroupId = user.group_id;
        state.role = 'student';
        state.activeTab = 'dashboard';
        saveSession();
        showToast(`С возвращением, ${user.first_name}!`, 'success');

    renderMain();
      }

      if (e.target.id === 'studentRegisterForm') {
        const last = document.getElementById('regLastName').value.trim();
        const first = document.getElementById('regFirstName').value.trim();
        const patr = document.getElementById('regPatronymic').value.trim();
        const email = document.getElementById('regEmail').value.trim().toLowerCase();
        const phone = document.getElementById('regPhone').value.trim();
        const groupId = null;
        const pass = document.getElementById('regPassword').value;
        const conf = document.getElementById('regConfirm').value;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneDigits = phone.replace(/\D/g, '');
        if (!emailRegex.test(email)) {
          showToast('Введите корректный email.', 'error');
          return;
        }
        if (phoneDigits.length < 10) {
          showToast('Введите корректный номер телефона.', 'error');
          return;
        }
        if (pass !== conf) {
          showToast('Пароли не совпадают.', 'error');
          return;
        }
        if (db.users.some(u => u.email.toLowerCase() === email || (u.phone && u.phone.replace(/\D/g, '') === phoneDigits))) {
          showToast('Пользователь с таким email или телефоном уже зарегистрирован.', 'error');
          return;
        }
        const newId = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
        db.users.push({
          id: newId,
          last_name: last,
          first_name: first,
          patronymic: patr,
          email: email,
          phone: phone,
          password_hash: pass,
          group_id: groupId,
          registration_date: new Date().toISOString().slice(0, 16),
          is_admin: false,
          is_blocked: false,
          block_reason: ''
        });
        saveDb();
        state.currentUserId = newId;
        state.currentAdminId = null;
        state.scheduleGroupId = groupId;
        state.role = 'student';
        state.activeTab = 'dashboard';
        saveSession();
        showToast('Аккаунт создан! Добро пожаловать в TaskPulse.', 'success');

    renderMain();
      }

      if (e.target.id === 'adminLoginForm') {
        const login = document.getElementById('adminLoginInput').value.trim();
        const pass = document.getElementById('adminPasswordInput').value;
        const adm = db.admins.find(a => a.login === login && a.password_hash === pass);
        if (!adm) {
          showToast('Неверный логин или пароль администратора.', 'error');
          return;
        }
        adm.last_login_at = new Date().toISOString().slice(0, 16);
        saveDb();
        state.role = 'admin';
        state.currentAdminId = adm.id;
        state.currentUserId = null;
        state.activeTab = 'admin-users';
        saveSession();
        showToast('Вход в панель управления выполнен.', 'success');

    renderMain();
      }

      if (e.target.id === 'taskForm') {
        const idVal = document.getElementById('taskFormId').value;
        const title = document.getElementById('taskFormTitle').value.trim();
        const discId = Number(document.getElementById('taskFormDiscipline').value);
        const typeId = Number(document.getElementById('taskFormType').value);
        const deadline = document.getElementById('taskFormDeadline').value;
        const prioId = Number(document.getElementById('taskFormPriority').value);
        const statusId = Number(document.getElementById('taskFormStatus').value);
        const schedVal = document.getElementById('taskFormSchedule').value;
        const desc = document.getElementById('taskFormDesc').value.trim();
        const stObj = getStatus(statusId);

        if (idVal) {
          const t = db.tasks.find(x => x.id === Number(idVal));
          if (t) {
            t.title = title;
            t.discipline_id = discId;
            t.type_id = typeId;
            t.deadline = deadline;
            t.priority_id = prioId;
            t.status_id = statusId;
            t.schedule_id = schedVal ? Number(schedVal) : null;
            t.description = desc;
            t.completed_at = stObj.is_final ? (t.completed_at || new Date().toISOString().slice(0, 16)) : null;
          }
          showToast('Задача обновлена!', 'success');
        } else {
          const ownerId = state.role === 'student' ? Number(state.currentUserId) : 1;
          const newId = db.tasks.length > 0 ? Math.max(...db.tasks.map(x => x.id)) + 1 : 1;
          db.tasks.push({
            id: newId,
            title: title,
            description: desc,
            deadline: deadline,
            priority_id: prioId,
            status_id: statusId,
            type_id: typeId,
            discipline_id: discId,
            user_id: ownerId,
            schedule_id: schedVal ? Number(schedVal) : null,
            created_at: new Date().toISOString().slice(0, 16),
            completed_at: stObj.is_final ? new Date().toISOString().slice(0, 16) : null
          });

          const checks = [
            { el: 'rem3d', typeId: 1 },
            { el: 'rem24h', typeId: 2 },
            { el: 'remDay', typeId: 3 }
          ];
          checks.forEach(c => {
            if (document.getElementById(c.el).checked) {
              const rId = db.reminders.length > 0 ? Math.max(...db.reminders.map(r => r.id)) + 1 : 1;
              db.reminders.push({
                id: rId,
                task_id: newId,
                user_id: ownerId,
                reminder_type_id: c.typeId,
                scheduled_at: deadline,
                sent_at: null,
                is_sent: false
              });
            }
          });
          showToast('Задача добавлена!', 'success');
        }
        saveDb();
        closeTaskModal();

    renderMain();
      }

      if (e.target.id === 'profileUpdateForm') {
        const u = getCurrentUser();
        const newPass = document.getElementById('profNewPassword').value;
        const confPass = document.getElementById('profConfirmPassword').value;
        if (newPass && newPass !== confPass) {
          showToast('Новые пароли не совпадают.', 'error');
          return;
        }
        u.last_name = document.getElementById('profLastName').value.trim();
        u.first_name = document.getElementById('profFirstName').value.trim();
        u.patronymic = document.getElementById('profPatronymic').value.trim();
        u.email = document.getElementById('profEmail').value.trim();
        u.phone = document.getElementById('profPhone').value.trim();

        if (newPass) u.password_hash = newPass;
        saveDb();
        showToast('Профиль сохранён!', 'success');

    renderMain();
      }

      if (e.target.id === 'adminEditUserForm') {
        const uid = Number(document.getElementById('admEditUserId').value);
        const u = db.users.find(x => x.id === uid);
        if (u) {
          u.last_name = document.getElementById('admEditUserLast').value.trim();
          u.first_name = document.getElementById('admEditUserFirst').value.trim();
          u.patronymic = document.getElementById('admEditUserPatr').value.trim();
          u.email = document.getElementById('admEditUserEmail').value.trim();
          u.phone = document.getElementById('admEditUserPhone').value.trim();
          u.group_id = Number(document.getElementById('admEditUserGroup').value);
          u.block_reason = document.getElementById('admEditUserBlockReason').value.trim();
          saveDb();
          closeAdminUserModal();
          showToast('Профиль пользователя обновлён.', 'success');

    renderMain();
        }
      }

      if (e.target.id === 'addDisciplineForm') {
        const name = document.getElementById('newDiscName').value.trim();
        const desc = document.getElementById('newDiscDesc').value.trim();
        if (state.editingDiscId) {
          const d = db.disciplines.find(x => x.id === Number(state.editingDiscId));
          if (d) { d.name = name; d.description = desc; }
          state.editingDiscId = null;
          showToast('Предмет обновлён.', 'success');
        } else {
          const newId = db.disciplines.length > 0 ? Math.max(...db.disciplines.map(d => d.id)) + 1 : 1;
          db.disciplines.push({ id: newId, name, description: desc });
          showToast(`Предмет «${name}» добавлен.`, 'success');
        }
        saveDb();

    renderMain();
      }

      if (e.target.id === 'addTeacherForm') {
        const last = document.getElementById('newTchLast').value.trim();
        const first = document.getElementById('newTchFirst').value.trim();
        const patr = document.getElementById('newTchPatr').value.trim();
        const email = document.getElementById('newTchEmail').value.trim();
        const phone = document.getElementById('newTchPhone').value.trim();
        const degree = document.getElementById('newTchDegree').value.trim();
        if (state.editingTeacherId) {
          const t = db.teachers.find(x => x.id === Number(state.editingTeacherId));
          if (t) {
            t.last_name = last; t.first_name = first; t.patronymic = patr;
            t.email = email; t.phone = phone; t.degree = degree;
          }
          state.editingTeacherId = null;
          showToast('Данные преподавателя обновлены.', 'success');
        } else {
          const newId = db.teachers.length > 0 ? Math.max(...db.teachers.map(t => t.id)) + 1 : 1;
          db.teachers.push({ id: newId, last_name: last, first_name: first, patronymic: patr, email, phone, degree });
          showToast(`Преподаватель ${last} ${first} добавлен.`, 'success');
        }
        saveDb();

    renderMain();
      }

      if (e.target.id === 'adminGroupForm') {
        const name = document.getElementById('admGrpName').value.trim();
        const course = Number(document.getElementById('admGrpCourse').value);
        const year = Number(document.getElementById('admGrpYear').value);
        if (state.editingGroupId) {
          const g = db.groups.find(x => x.id === Number(state.editingGroupId));
          if (g) { g.name = name; g.course = course; g.start_year = year; }
          state.editingGroupId = null;
          showToast('Группа обновлена.', 'success');
        } else {
          const newId = db.groups.length > 0 ? Math.max(...db.groups.map(g => g.id)) + 1 : 1;
          db.groups.push({ id: newId, name, course, start_year: year });
          showToast(`Группа ${name} добавлена.`, 'success');
        }
        saveDb();

    renderMain();
      }

      if (e.target.id === 'addScheduleForm') {
        const payload = {
          group_id: Number(document.getElementById('admSchGroup').value),
          discipline_id: Number(document.getElementById('admSchDisc').value),
          teacher_id: Number(document.getElementById('admSchTeach').value),
          day_of_week: Number(document.getElementById('admSchDay').value),
          pair_number: Number(document.getElementById('admSchPair').value),
          is_even_week: document.getElementById('admSchEven').value === 'true',
          audience: document.getElementById('admSchAud').value.trim(),
          start_time: document.getElementById('admSchStart').value,
          end_time: document.getElementById('admSchEnd').value
        };
        if (state.editingSchedId) {
          const s = db.schedule.find(x => x.id === Number(state.editingSchedId));
          if (s) Object.assign(s, payload);
          state.editingSchedId = null;
          showToast('Расписание обновлено!', 'success');
        } else {
          const newId = db.schedule.length > 0 ? Math.max(...db.schedule.map(s => s.id)) + 1 : 1;
          db.schedule.push({ id: newId, ...payload });
          showToast('Пара добавлена в расписание!', 'success');
        }
        saveDb();

    renderMain();
      }
    });

    // =========================================================================
    // ЖИВЫЕ ЧАСЫ (ДАТА И ВРЕМЯ), ТЕМА И МУЛЬТИЯЗЫЧНОСТЬ (10 ЯЗЫКОВ, macOS 27)
    // =========================================================================
    let liveClockTimerId = null;
    const LANG_META = {
      'ru':    { flag: '🇷🇺', code: 'RU',    locale: 'ru-RU', name: 'Русский' },
      'en':    { flag: '🇬🇧', code: 'EN',    locale: 'en-US', name: 'English' },
      'es':    { flag: '🇪🇸', code: 'ES',    locale: 'es-ES', name: 'Español' },
      'fr':    { flag: '🇫🇷', code: 'FR',    locale: 'fr-FR', name: 'Français' },
      'zh-cn': { flag: '🇨🇳', code: 'ZH-CN', locale: 'zh-CN', name: '简体中文' },
      'zh-tw': { flag: '🇹🇼', code: 'ZH-TW', locale: 'zh-TW', name: '繁體中文' },
      'kk':    { flag: '🇰🇿', code: 'KK',    locale: 'kk-KZ', name: 'Қазақша' },
      'by':    { flag: '🇧🇾', code: 'BY',    locale: 'be-BY', name: 'Беларуская' },
      'uk':    { flag: '🇺🇦', code: 'UK',    locale: 'uk-UA', name: 'Українська' },
      'uz':    { flag: '🇺🇿', code: 'UZ',    locale: 'uz-UZ', name: "O'zbekcha" }
    };

    function updateLiveClock() {
      const el = document.getElementById('liveDateTimeText');
      if (!el) return;
      const now = new Date();
      const meta = LANG_META[state.lang] || LANG_META['ru'];
      try {
        const datePart = now.toLocaleDateString(meta.locale, { day: '2-digit', month: 'short', year: 'numeric' });
        const timePart = now.toLocaleTimeString(meta.locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        el.textContent = `${datePart} • ${timePart}`;
      } catch (err) {
        el.textContent = now.toLocaleString('ru-RU');
      }
    }

    function startLiveClock() {
      if (liveClockTimerId) clearInterval(liveClockTimerId);
      updateLiveClock();
      liveClockTimerId = setInterval(updateLiveClock, 1000);
    }

    function applyTheme() {
      const root = document.documentElement;
      if (state.theme === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');

      const iconEl = document.getElementById('themeToggleIcon');
      const labelEl = document.getElementById('themeToggleLabel');
      if (iconEl) iconEl.textContent = state.theme === 'dark' ? '☀️' : '🌙';
      if (labelEl) {
        const themeNames = {
          'ru': state.theme === 'dark' ? 'Светлая' : 'Тёмная',
          'en': state.theme === 'dark' ? 'Light' : 'Dark',
          'es': state.theme === 'dark' ? 'Claro' : 'Oscuro',
          'fr': state.theme === 'dark' ? 'Clair' : 'Sombre',
          'zh-cn': state.theme === 'dark' ? '浅色' : '深色',
          'zh-tw': state.theme === 'dark' ? '淺色' : '深色',
          'kk': state.theme === 'dark' ? 'Ашық' : 'Қараңғы',
          'by': state.theme === 'dark' ? 'Светлая' : 'Цёмная',
          'uk': state.theme === 'dark' ? 'Світла' : 'Темна',
          'uz': state.theme === 'dark' ? 'Yorugʻ' : 'Qorongʻi'
        };
        labelEl.textContent = themeNames[state.lang] || themeNames['ru'];
      }

      const meta = LANG_META[state.lang] || LANG_META['ru'];
      const flagEl = document.getElementById('langToggleFlag');
      const codeEl = document.getElementById('langToggleCode');
      if (flagEl) flagEl.textContent = meta.flag;
      if (codeEl) codeEl.textContent = meta.code;

      document.querySelectorAll('#langDropdownMenu [data-lang]').forEach(btn => {
        const isActive = btn.dataset.lang === state.lang;
        btn.classList.toggle('bg-blue-600', isActive);
        btn.classList.toggle('text-white', isActive);
      });

      document.documentElement.lang = meta.locale.split('-')[0];
      updateLiveClock();
    }

    const I18N = {
      en: {
        'Планировщик задач, расписания и дедлайнов': 'Task, schedule & deadline planner',
        'Поиск задач или категорий...': 'Search tasks or categories...',
        'Войти': 'Log In',
        'Создать аккаунт': 'Sign Up',
        'Выйти': 'Log Out',
        'Главная': 'Home',
        'Вход': 'Login',
        'Регистрация': 'Sign Up',
        'Обзор': 'Overview',
        'Задачи': 'Tasks',
        'Календарь': 'Calendar',
        'Расписание': 'Schedule',
        'Отчёты': 'Reports',
        'Профиль': 'Profile',
        'Администратор': 'Admin',
        '✨ Всё для продуктивности в одном месте': '✨ Everything for productivity in one place',
        'Держите все дедлайны и дела под контролем': 'Keep all your deadlines and tasks under control',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse helps you plan work projects, personal tasks, and studies, sync them with your schedule, and never miss a deadline again.',
        'Начать бесплатно': 'Get Started Free',
        'Уже есть аккаунт →': 'Already have an account →',
        'Почему выбирают TaskPulse': 'Why choose TaskPulse',
        'Никаких лишних таблиц — только то, что помогает успевать всё вовремя': 'No clutter — just the tools that help you finish everything on time',
        'Умный список задач': 'Smart Task List',
        'Разделяйте задачи по проектам и категориям, ставьте приоритеты от низкого до критического и отслеживайте статус выполнения в один клик.': 'Organize tasks by projects and categories, set priorities from low to critical, and update status in one click.',
        'Календарь и расписание': 'Calendar & Schedule',
        'Смотрите дедлайны по дням, неделям или на весь месяц вперёд. Привязывайте задачи прямо к нужным событиям в расписании.': 'View deadlines by day, week, or month. Link tasks directly to events in your schedule.',
        'Напоминания и отчёты': 'Reminders & Reports',
        'Получайте предупреждения за 3 дня, за 24 часа и в день сдачи, а также выгружайте красивую статистику в Excel или PDF.': 'Get notified 3 days, 24 hours, and on the deadline day, plus export clean reports to Excel or PDF.',
        'Как начать пользоваться за 1 минуту': 'Get started in 1 minute',
        '1. Создайте профиль': '1. Create a profile',
        'Укажите имя и электронную почту — и сразу переходите к планированию своих дел.': 'Enter your name and email — and start planning your tasks right away.',
        '2. Добавьте дедлайны': '2. Add deadlines',
        'Занесите ближайшие проекты и задачи, выберите приоритет и включите напоминания.': 'Add upcoming projects and tasks, set priorities, and turn on reminders.',
        '3. Отмечайте прогресс': '3. Track progress',
        'Следите за горящими задачами на главном экране и закрывайте дела без авралов.': 'Watch urgent tasks on your dashboard and finish everything without stress.',
        'Вход в аккаунт': 'Sign In',
        'Введите вашу электронную почту и пароль': 'Enter your email and password',
        'Электронная почта *': 'Email *',
        'Пароль *': 'Password *',
        'Введите пароль': 'Enter password',
        'Ещё нет аккаунта?': 'No account yet?',
        'Зарегистрироваться': 'Sign up',
        'Создайте личный аккаунт, чтобы управлять задачами, календарём и дедлайнами': 'Create a personal account to manage your tasks, calendar, and deadlines',
        'Фамилия *': 'Last Name *',
        'Имя *': 'First Name *',
        'Отчество': 'Middle Name',
        'Необязательно': 'Optional',
        'Email *': 'Email *',
        'Телефон *': 'Phone *',
        'Повторите пароль *': 'Confirm Password *',
        '+ Новая задача': '+ New Task',
        '⚡ Быстрое добавление задачи': '⚡ Quick Add Task',
        'Запишите идею или задачу в одну строку — дедлайн поставится на завтра': 'Write an idea or task in one line — deadline defaults to tomorrow',
        'Добавить': 'Add',
        '⏱️ Фокус-таймер': '⏱️ Focus Timer',
        'Старт': 'Start',
        'Пауза': 'Pause',
        'Сброс': 'Reset',
        '🔥 Ближайшие дедлайны': '🔥 Upcoming Deadlines',
        'Открыть': 'Open',
        'Изменить': 'Edit',
        'Редактировать': 'Edit',
        'Удалить': 'Delete',
        '📅 Расписание и задачи на неделю': '📅 Weekly Schedule & Tasks',
        'Весь календарь →': 'Full Calendar →',
        '⚡ Важные задачи': '⚡ Priority Tasks',
        'Мои задачи': 'My Tasks',
        'Список': 'List',
        'Канбан-доска': 'Kanban Board',
        '+ Добавить задачу': '+ Add Task',
        'Статус': 'Status',
        'Приоритет': 'Priority',
        'Категория': 'Category',
        'День': 'Day',
        'Неделя': 'Week',
        'Месяц': 'Month',
        'Моё расписание': 'My Schedule',
        'Нечётная неделя': 'Odd Week',
        'Чётная неделя': 'Even Week',
        'Отчёты и статистика': 'Reports & Statistics',
        '⬇ Скачать Excel': '⬇ Download Excel',
        '⬇ Сохранить PDF': '⬇ Save PDF',
        'Личные данные': 'Personal Information',
        'Безопасность': 'Security',
        'Сохранить изменения': 'Save Changes',
        'Новая задача': 'New Task',
        'Отмена': 'Cancel',
        'Сохранить': 'Save',
        'Закрыть': 'Close',
        'TaskPulse — Планировщик задач': 'TaskPulse — Task Planner',
        'Удобный онлайн-сервис для планирования дел: контролируйте дедлайны, ведите расписание по неделям, получайте напоминания и выгружайте отчёты.': 'A convenient online planner: control deadlines, keep a weekly schedule, get reminders, and export reports.',
        'Поддержка и помощь': 'Support & Help',
        'Мы в сети': 'Socials',
        'Панель управления (для администраторов)': 'Admin Panel',
        '© 2026 TaskPulse. Все права защищены.': '© 2026 TaskPulse. All rights reserved.'
      },
      es: {
        'Планировщик задач, расписания и дедлайнов': 'Planificador de tareas, horarios y plazos',
        'Поиск задач или категорий...': 'Buscar tareas o categorías...',
        'Войти': 'Iniciar sesión',
        'Создать аккаунт': 'Registrarse',
        'Выйти': 'Cerrar sesión',
        'Главная': 'Inicio',
        'Вход': 'Acceso',
        'Регистрация': 'Registro',
        'Обзор': 'Resumen',
        'Задачи': 'Tareas',
        'Календарь': 'Calendario',
        'Расписание': 'Horario',
        'Отчёты': 'Informes',
        'Профиль': 'Perfil',
        '✨ Всё для продуктивности в одном месте': '✨ Todo para tu productividad en un solo lugar',
        'Держите все дедлайны и дела под контролем': 'Mantén todos tus plazos y tareas bajo control',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse te ayuda a planificar proyectos, tareas personales y estudios, sincronizarlos con tu horario y no perder nunca una fecha límite.',
        'Начать бесплатно': 'Empezar gratis',
        'Уже есть аккаунт →': 'Ya tengo cuenta →',
        'Почему выбирают TaskPulse': 'Por qué elegir TaskPulse',
        'Умный список задач': 'Lista inteligente de tareas',
        'Календарь и расписание': 'Calendario y horario',
        'Напоминания и отчёты': 'Recordatorios e informes',
        'Как начать пользоваться за 1 минуту': 'Empieza en 1 minuto',
        '1. Создайте профиль': '1. Crea tu perfil',
        '2. Добавьте дедлайны': '2. Añade plazos',
        '3. Отмечайте прогресс': '3. Sigue tu progreso',
        'Вход в аккаунт': 'Iniciar sesión',
        'Электронная почта *': 'Correo electrónico *',
        'Пароль *': 'Contraseña *',
        'Фамилия *': 'Apellido *',
        'Имя *': 'Nombre *',
        'Отчество': 'Segundo nombre',
        'Телефон *': 'Teléfono *',
        'Повторите пароль *': 'Confirmar contraseña *',
        '+ Новая задача': '+ Nueva tarea',
        '⚡ Быстрое добавление задачи': '⚡ Añadir tarea rápida',
        'Добавить': 'Añadir',
        '⏱️ Фокус-таймер': '⏱️ Temporizador',
        'Старт': 'Iniciar',
        'Пауза': 'Pausa',
        'Сброс': 'Reiniciar',
        '🔥 Ближайшие дедлайны': '🔥 Próximos plazos',
        'Открыть': 'Abrir',
        'Изменить': 'Editar',
        'Редактировать': 'Editar',
        'Удалить': 'Eliminar',
        '📅 Расписание и задачи на неделю': '📅 Horario y tareas semanales',
        '⚡ Важные задачи': '⚡ Tareas prioritarias',
        'Мои задачи': 'Mis tareas',
        'Список': 'Lista',
        'Канбан-доска': 'Tablero Kanban',
        '+ Добавить задачу': '+ Añadir tarea',
        'День': 'Día',
        'Неделя': 'Semana',
        'Месяц': 'Mes',
        'Моё расписание': 'Mi horario',
        'Отчёты и статистика': 'Informes y estadísticas',
        '⬇ Скачать Excel': '⬇ Descargar Excel',
        '⬇ Сохранить PDF': '⬇ Guardar PDF',
        'Личные данные': 'Datos personales',
        'Безопасность': 'Seguridad',
        'Сохранить изменения': 'Guardar cambios',
        'Отмена': 'Cancelar',
        'Сохранить': 'Guardar',
        'Закрыть': 'Cerrar',
        'Поддержка и помощь': 'Soporte y ayuda',
        'Мы в сети': 'Redes sociales',
        'Панель управления (для администраторов)': 'Panel de administración',
        '© 2026 TaskPulse. Все права защищены.': '© 2026 TaskPulse. Todos los derechos reservados.'
      },
      fr: {
        'Планировщик задач, расписания и дедлайнов': 'Planificateur de tâches, horaires et délais',
        'Поиск задач или категорий...': 'Rechercher des tâches ou catégories...',
        'Войти': 'Connexion',
        'Создать аккаунт': 'Créer un compte',
        'Выйти': 'Déconnexion',
        'Главная': 'Accueil',
        'Вход': 'Connexion',
        'Регистрация': 'Inscription',
        'Обзор': 'Aperçu',
        'Задачи': 'Tâches',
        'Календарь': 'Calendrier',
        'Расписание': 'Emploi du temps',
        'Отчёты': 'Rapports',
        'Профиль': 'Profil',
        '✨ Всё для продуктивности в одном месте': '✨ Tout pour votre productivité au même endroit',
        'Держите все дедлайны и дела под контролем': 'Gardez tous vos délais et tâches sous contrôle',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse vous aide à planifier vos projets, tâches personnelles et études, et à ne plus jamais manquer une échéance.',
        'Начать бесплатно': 'Commencer gratuitement',
        'Уже есть аккаунт →': 'Déjà un compte →',
        'Почему выбирают TaskPulse': 'Pourquoi choisir TaskPulse',
        'Умный список задач': 'Liste de tâches intelligente',
        'Календарь и расписание': 'Calendrier et planning',
        'Напоминания и отчёты': 'Rappels et rapports',
        'Как начать пользоваться за 1 минуту': 'Démarrez en 1 minute',
        '1. Создайте профиль': '1. Créez votre profil',
        '2. Добавьте дедлайны': '2. Ajoutez vos délais',
        '3. Отмечайте прогресс': '3. Suivez vos progrès',
        'Вход в аккаунт': 'Connexion',
        'Электронная почта *': 'E-mail *',
        'Пароль *': 'Mot de passe *',
        'Фамилия *': 'Nom *',
        'Имя *': 'Prénom *',
        'Отчество': 'Deuxième prénom',
        'Телефон *': 'Téléphone *',
        'Повторите пароль *': 'Confirmer le mot de passe *',
        '+ Новая задача': '+ Nouvelle tâche',
        '⚡ Быстрое добавление задачи': '⚡ Ajout rapide',
        'Добавить': 'Ajouter',
        '⏱️ Фокус-таймер': '⏱️ Minuteur Focus',
        'Старт': 'Démarrer',
        'Пауза': 'Pause',
        'Сброс': 'Réinitialiser',
        '🔥 Ближайшие дедлайны': '🔥 Prochaines échéances',
        'Открыть': 'Ouvrir',
        'Изменить': 'Modifier',
        'Редактировать': 'Modifier',
        'Удалить': 'Supprimer',
        '📅 Расписание и задачи на неделю': '📅 Planning de la semaine',
        '⚡ Важные задачи': '⚡ Tâches prioritaires',
        'Мои задачи': 'Mes tâches',
        'Список': 'Liste',
        'Канбан-доска': 'Tableau Kanban',
        '+ Добавить задачу': '+ Ajouter une tâche',
        'День': 'Jour',
        'Неделя': 'Semaine',
        'Месяц': 'Mois',
        'Моё расписание': 'Mon planning',
        'Отчёты и статистика': 'Rapports et statistiques',
        '⬇ Скачать Excel': '⬇ Télécharger Excel',
        '⬇ Сохранить PDF': '⬇ Enregistrer PDF',
        'Личные данные': 'Informations personnelles',
        'Безопасность': 'Sécurité',
        'Сохранить изменения': 'Enregistrer',
        'Отмена': 'Annuler',
        'Сохранить': 'Enregistrer',
        'Закрыть': 'Fermer',
        'Поддержка и помощь': 'Support et aide',
        'Мы в сети': 'Réseaux sociaux',
        'Панель управления (для администраторов)': 'Administration',
        '© 2026 TaskPulse. Все права защищены.': '© 2026 TaskPulse. Tous droits réservés.'
      },
      'zh-cn': {
        'Планировщик задач, расписания и дедлайнов': '任务、日程与截止日期规划助手',
        'Поиск задач или категорий...': '搜索任务或分类...',
        'Войти': '登录',
        'Создать аккаунт': '注册账号',
        'Выйти': '退出登录',
        'Главная': '首页',
        'Вход': '登录',
        'Регистрация': '注册',
        'Обзор': '概览',
        'Задачи': '任务',
        'Календарь': '日历',
        'Расписание': '日程表',
        'Отчёты': '报告',
        'Профиль': '个人资料',
        '✨ Всё для продуктивности в одном месте': '✨ 一站式高效规划工具',
        'Держите все дедлайны и дела под контролем': '轻松掌控所有任务与截止日期',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse 帮助您规划工作项目、个人事务与学习安排，与日程同步，不再错过任何重要期限。',
        'Начать бесплатно': '免费开始',
        'Уже есть аккаунт →': '已有账号 →',
        'Почему выбирают TaskPulse': '为什么选择 TaskPulse',
        'Умный список задач': '智能任务列表',
        'Календарь и расписание': '日历与日程',
        'Напоминания и отчёты': '提醒与统计报告',
        'Как начать пользоваться за 1 минуту': '1 分钟快速上手',
        '1. Создайте профиль': '1. 创建个人资料',
        '2. Добавьте дедлайны': '2. 添加截止日期',
        '3. Отмечайте прогресс': '3. 追踪完成进度',
        'Вход в аккаунт': '登录账号',
        'Электронная почта *': '电子邮箱 *',
        'Пароль *': '密码 *',
        'Фамилия *': '姓氏 *',
        'Имя *': '名字 *',
        'Телефон *': '电话 *',
        'Повторите пароль *': '确认密码 *',
        '+ Новая задача': '+ 新建任务',
        '⚡ Быстрое добавление задачи': '⚡ 快速添加任务',
        'Добавить': '添加',
        '⏱️ Фокус-таймер': '⏱️ 专注计时器',
        'Старт': '开始',
        'Пауза': '暂停',
        'Сброс': '重置',
        '🔥 Ближайшие дедлайны': '🔥 即将到期',
        'Открыть': '打开',
        'Изменить': '编辑',
        'Редактировать': '编辑',
        'Удалить': '删除',
        'Мои задачи': '我的任务',
        'Список': '列表',
        'Канбан-доска': '看板视图',
        'День': '日',
        'Неделя': '周',
        'Месяц': '月',
        'Моё расписание': '我的日程',
        'Отчёты и статистика': '报告与统计',
        '⬇ Скачать Excel': '⬇ 导出 Excel',
        '⬇ Сохранить PDF': '⬇ 保存 PDF',
        'Сохранить изменения': '保存更改',
        'Отмена': '取消',
        'Сохранить': '保存',
        'Закрыть': '关闭',
        'Поддержка и помощь': '支持与帮助',
        'Мы в сети': '社交平台',
        'Панель управления (для администраторов)': '管理后台',
        '© 2026 TaskPulse. Все права защищены.': '© 2026 TaskPulse. 保留所有权利。'
      },
      'zh-tw': {
        'Планировщик задач, расписания и дедлайнов': '任務、行程與截止日期規劃工具',
        'Поиск задач или категорий...': '搜尋任務或分類...',
        'Войти': '登入',
        'Создать аккаунт': '建立帳號',
        'Выйти': '登出',
        'Главная': '首頁',
        'Вход': '登入',
        'Регистрация': '註冊',
        'Обзор': '總覽',
        'Задачи': '任務',
        'Календарь': '行事曆',
        'Расписание': '時間表',
        'Отчёты': '報表',
        'Профиль': '個人資料',
        '✨ Всё для продуктивности в одном месте': '✨ 一站式高效規劃平台',
        'Держите все дедлайны и дела под контролем': '輕鬆掌握所有任務與截止日期',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse 協助您規劃工作專案、個人事務與學習進度，整合行事曆，再也不錯過重要期限。',
        'Начать бесплатно': '免費開始',
        'Уже есть аккаунт →': '已有帳號 →',
        'Почему выбирают TaskPulse': '為何選擇 TaskPulse',
        'Умный список задач': '智慧任務清單',
        'Календарь и расписание': '行事曆與行程表',
        'Напоминания и отчёты': '提醒與統計報表',
        'Как начать пользоваться за 1 минуту': '1 分鐘快速開始',
        '1. Создайте профиль': '1. 建立個人資料',
        '2. Добавьте дедлайны': '2. 新增截止日期',
        '3. Отмечайте прогресс': '3. 追蹤完成進度',
        '+ Новая задача': '+ 新增任務',
        '⚡ Быстрое добавление задачи': '⚡ 快速新增任務',
        'Добавить': '新增',
        '⏱️ Фокус-таймер': '⏱️ 專注計時器',
        'Старт': '開始',
        'Пауза': '暫停',
        'Сброс': '重設',
        'Мои задачи': '我的任務',
        'Список': '清單',
        'Канбан-доска': '看板模式',
        'День': '日',
        'Неделя': '週',
        'Месяц': '月',
        'Моё расписание': '我的行程',
        'Отчёты и статистика': '報表與統計',
        'Сохранить': '儲存',
        'Отмена': '取消',
        'Закрыть': '關閉',
        'Поддержка и помощь': '支援與協助',
        'Мы в сети': '社群連結',
        'Панель управления (для администраторов)': '管理後台'
      },
      kk: {
        'Планировщик задач, расписания и дедлайнов': 'Тапсырмалар, кесте және мерзімдер жоспарлаушысы',
        'Поиск задач или категорий...': 'Тапсырмалар мен санаттарды іздеу...',
        'Войти': 'Кіру',
        'Создать аккаунт': 'Тіркелу',
        'Выйти': 'Шығу',
        'Главная': 'Басты бет',
        'Вход': 'Кіру',
        'Регистрация': 'Тіркелу',
        'Обзор': 'Шолу',
        'Задачи': 'Тапсырмалар',
        'Календарь': 'Күнтізбе',
        'Расписание': 'Кесте',
        'Отчёты': 'Есептер',
        'Профиль': 'Профиль',
        '✨ Всё для продуктивности в одном месте': '✨ Өнімділікке арналған барлық құралдар бір жерде',
        'Держите все дедлайны и дела под контролем': 'Барлық мерзімдер мен істерді бақылауда ұстаңыз',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse жұмыс жобаларын, жеке істерді және оқуды жоспарлауға, кестемен байланыстыруға және маңызды мерзімдерді өткізіп алмауға көмектеседі.',
        'Начать бесплатно': 'Тегін бастау',
        'Уже есть аккаунт →': 'Аккаунтыңыз бар ма? →',
        'Почему выбирают TaskPulse': 'Неліктен TaskPulse таңдалады',
        'Умный список задач': 'Ақылды тапсырмалар тізімі',
        'Календарь и расписание': 'Күнтізбе және кесте',
        'Напоминания и отчёты': 'Еске салғыштар мен есептер',
        '+ Новая задача': '+ Жаңа тапсырма',
        '⚡ Быстрое добавление задачи': '⚡ Жылдам тапсырма қосу',
        'Добавить': 'Қосу',
        '⏱️ Фокус-таймер': '⏱️ Фокус-таймер',
        'Старт': 'Бастау',
        'Пауза': 'Кідірту',
        'Сброс': 'Қалпына келтіру',
        'Мои задачи': 'Менің тапсырмаларым',
        'Список': 'Тізім',
        'Канбан-доска': 'Канбан тақтасы',
        'День': 'Күн',
        'Неделя': 'Апта',
        'Месяц': 'Ай',
        'Моё расписание': 'Менің кестем',
        'Отчёты и статистика': 'Есептер мен статистика',
        'Сохранить': 'Сақтау',
        'Отмена': 'Болдырмау',
        'Закрыть': 'Жабу',
        'Поддержка и помощь': 'Қолдау қызметі',
        'Мы в сети': 'Әлеуметтік желілер',
        'Панель управления (для администраторов)': 'Әкімші панелі'
      },
      by: {
        'Планировщик задач, расписания и дедлайнов': 'Планіроўшчык задач, раскладу і дэдлайнаў',
        'Поиск задач или категорий...': 'Пошук задач або катэгорый...',
        'Войти': 'Увайсці',
        'Создать аккаунт': 'Стварыць акаўнт',
        'Выйти': 'Выйсці',
        'Главная': 'Галоўная',
        'Вход': 'Уваход',
        'Регистрация': 'Рэгістрацыя',
        'Обзор': 'Агляд',
        'Задачи': 'Задачы',
        'Календарь': 'Каляндар',
        'Расписание': 'Расклад',
        'Отчёты': 'Справаздачы',
        'Профиль': 'Профіль',
        '✨ Всё для продуктивности в одном месте': '✨ Усё для прадуктыўнасці ў адным месцы',
        'Держите все дедлайны и дела под контролем': 'Трымайце ўсе дэдлайны і справы пад кантролем',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse дапамагае планаваць працоўныя праекты, асабістыя справы і навучанне, сінхранізаваць іх з раскладам і ніколі не прапускаць важныя тэрміны.',
        'Начать бесплатно': 'Пачаць бясплатна',
        'Уже есть аккаунт →': 'Ужо ёсць акаўнт →',
        'Почему выбирают TaskPulse': 'Чаму выбіраюць TaskPulse',
        'Умный список задач': 'Разумны спіс задач',
        'Календарь и расписание': 'Каляндар і расклад',
        'Напоминания и отчёты': 'Напаміны і справаздачы',
        '+ Новая задача': '+ Новая задача',
        '⚡ Быстрое добавление задачи': '⚡ Хуткае даданне задачы',
        'Добавить': 'Дадаць',
        '⏱️ Фокус-таймер': '⏱️ Фокус-таймер',
        'Старт': 'Старт',
        'Пауза': 'Паўза',
        'Сброс': 'Скід',
        'Мои задачи': 'Мае задачы',
        'Список': 'Спіс',
        'Канбан-доска': 'Канбан-дошка',
        'День': 'Дзень',
        'Неделя': 'Тыдзень',
        'Месяц': 'Месяц',
        'Моё расписание': 'Мой расклад',
        'Отчёты и статистика': 'Справаздачы і статыстыка',
        'Сохранить': 'Захаваць',
        'Отмена': 'Адмена',
        'Закрыть': 'Закрыць',
        'Поддержка и помощь': 'Падтрымка і дапамога',
        'Мы в сети': 'Мы ў сетцы',
        'Панель управления (для администраторов)': 'Панэль кіравання'
      },
      uk: {
        'Планировщик задач, расписания и дедлайнов': 'Планувальник завдань, розкладу та дедлайнів',
        'Поиск задач или категорий...': 'Пошук завдань або категорій...',
        'Войти': 'Увійти',
        'Создать аккаунт': 'Створити акаунт',
        'Выйти': 'Вийти',
        'Главная': 'Головна',
        'Вход': 'Вхід',
        'Регистрация': 'Реєстрація',
        'Обзор': 'Огляд',
        'Задачи': 'Завдання',
        'Календарь': 'Календар',
        'Расписание': 'Розклад',
        'Отчёты': 'Звіти',
        'Профиль': 'Профіль',
        '✨ Всё для продуктивности в одном месте': '✨ Усе для продуктивності в одному місці',
        'Держите все дедлайны и дела под контролем': 'Тримайте всі дедлайни та справи під контролем',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse допомагає планувати робочі проєкти, особисті справи та навчання, синхронізувати їх із розкладом і ніколи не пропускати важливі терміни.',
        'Начать бесплатно': 'Почати безкоштовно',
        'Уже есть аккаунт →': 'Вже є акаунт →',
        'Почему выбирают TaskPulse': 'Чому обирають TaskPulse',
        'Умный список задач': 'Розумний список завдань',
        'Календарь и расписание': 'Календар і розклад',
        'Напоминания и отчёты': 'Нагадування та звіти',
        '+ Новая задача': '+ Нове завдання',
        '⚡ Быстрое добавление задачи': '⚡ Швидке додавання завдання',
        'Добавить': 'Додати',
        '⏱️ Фокус-таймер': '⏱️ Фокус-таймер',
        'Старт': 'Старт',
        'Пауза': 'Пауза',
        'Сброс': 'Скинути',
        'Мои задачи': 'Мої завдання',
        'Список': 'Список',
        'Канбан-доска': 'Канбан-дошка',
        'День': 'День',
        'Неделя': 'Тиждень',
        'Месяц': 'Місяць',
        'Моё расписание': 'Мій розклад',
        'Отчёты и статистика': 'Звіти та статистика',
        'Сохранить': 'Зберегти',
        'Отмена': 'Скасувати',
        'Закрыть': 'Закрити',
        'Поддержка и помощь': 'Підтримка та допомога',
        'Мы в сети': 'Ми в мережі',
        'Панель управления (для администраторов)': 'Панель керування'
      },
      uz: {
        'Планировщик задач, расписания и дедлайнов': 'Vazifalar, jadval va muddatlar rejalashtiruvchisi',
        'Поиск задач или категорий...': 'Vazifa yoki toifalarni qidirish...',
        'Войти': 'Kirish',
        'Создать аккаунт': 'Roʻyxatdan oʻtish',
        'Выйти': 'Chiqish',
        'Главная': 'Bosh sahifa',
        'Вход': 'Kirish',
        'Регистрация': 'Roʻyxatdan oʻtish',
        'Обзор': 'Sharh',
        'Задачи': 'Vazifalar',
        'Календарь': 'Taqvim',
        'Расписание': 'Jadval',
        'Отчёты': 'Hisobotlar',
        'Профиль': 'Profil',
        '✨ Всё для продуктивности в одном месте': '✨ Samaradorlik uchun hamma narsa bir joyda',
        'Держите все дедлайны и дела под контролем': 'Barcha muddatlar va ishlarni nazoratda saqlang',
        'TaskPulse помогает планировать рабочие проекты, личные дела и обучение, синхронизировать их с расписанием и больше никогда не пропускать важные сроки.': 'TaskPulse ish loyihalari, shaxsiy vazifalar va oʻqishni rejalashtirishga, jadval bilan moslashtirishga va muhim muddatlarni oʻtkazib yubormaslikka yordam beradi.',
        'Начать бесплатно': 'Bepul boshlash',
        'Уже есть аккаунт →': 'Hisobingiz bormi? →',
        'Почему выбирают TaskPulse': 'Nega TaskPulse tanlanadi',
        'Умный список задач': 'Aqlli vazifalar roʻyxati',
        'Календарь и расписание': 'Taqvim va jadval',
        'Напоминания и отчёты': 'Eslatmalar va hisobotlar',
        '+ Новая задача': '+ Yangi vazifa',
        '⚡ Быстрое добавление задачи': '⚡ Tezkor vazifa qoʻshish',
        'Добавить': 'Qoʻshish',
        '⏱️ Фокус-таймер': '⏱️ Fokus-taymer',
        'Старт': 'Boshlash',
        'Пауза': 'Pauza',
        'Сброс': 'Tiklash',
        'Мои задачи': 'Mening vazifalarim',
        'Список': 'Roʻyxat',
        'Канбан-доска': 'Kanban doskasi',
        'День': 'Kun',
        'Неделя': 'Hafta',
        'Месяц': 'Oy',
        'Моё расписание': 'Mening jadvalim',
        'Отчёты и статистика': 'Hisobotlar va statistika',
        'Сохранить': 'Saqlash',
        'Отмена': 'Bekor qilish',
        'Закрыть': 'Yopish',
        'Поддержка и помощь': 'Yordam va qoʻllab-quvvatlash',
        'Мы в сети': 'Ijtimoiy tarmoqlar',
        'Панель управления (для администраторов)': 'Boshqaruv paneli'
      }
    };

    const origTextMap = new WeakMap();
    const origPlaceholderMap = new WeakMap();

    function translateDomTree(rootEl) {
      if (!rootEl) return;
      const dict = I18N[state.lang] || null;

      const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      nodes.forEach(node => {
        if (node.parentElement && (
          node.parentElement.tagName === 'SCRIPT' ||
          node.parentElement.tagName === 'STYLE' ||
          node.parentElement.id === 'liveDateTimeText' ||
          node.parentElement.closest('#langMenuWrapper')
        )) {
          return;
        }
        if (!origTextMap.has(node)) {
          origTextMap.set(node, node.nodeValue);
        }
        const orig = origTextMap.get(node);
        const trimmed = orig.trim();
        if (!trimmed) return;

        if (state.lang === 'ru' || !dict) {
          node.nodeValue = orig;
        } else if (dict[trimmed]) {
          node.nodeValue = orig.replace(trimmed, dict[trimmed]);
        }
      });

      rootEl.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        if (!origPlaceholderMap.has(el)) {
          origPlaceholderMap.set(el, el.getAttribute('placeholder'));
        }
        const origPh = origPlaceholderMap.get(el);
        if (state.lang === 'ru' || !dict) {
          el.setAttribute('placeholder', origPh);
        } else if (dict[origPh]) {
          el.setAttribute('placeholder', dict[origPh]);
        }
      });
    }

    function toggleLangDropdown(forceState = null) {
      const menu = document.getElementById('langDropdownMenu');
      const btn = document.getElementById('langToggleBtn');
      const chev = document.getElementById('langToggleChevron');
      if (!menu || !btn) return;
      const shouldOpen = forceState !== null ? forceState : menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !shouldOpen);
      btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      if (chev) chev.style.transform = shouldOpen ? 'rotate(180deg)' : 'rotate(0deg)';
    }

    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('#langToggleBtn');
      if (toggleBtn) {
        e.stopPropagation();
        toggleLangDropdown();
        return;
      }

      const langItem = e.target.closest('#langDropdownMenu [data-lang]');
      if (langItem) {
        state.lang = langItem.dataset.lang;
        savePrefs();
        toggleLangDropdown(false);
        renderMain();
        translateDomTree(document.body);
        const meta = LANG_META[state.lang] || LANG_META['ru'];
        showToast(`${meta.flag} ${meta.name} (${meta.code})`, 'info');
        return;
      }

      if (!e.target.closest('#langMenuWrapper')) {
        toggleLangDropdown(false);
      }
    });

    startLiveClock();

    // Добавление и удаление событий личного расписания
    document.addEventListener('click', (e) => {
      const delUsrSch = e.target.closest('[data-del-user-sched]');
      if (delUsrSch) {
        const id = Number(delUsrSch.dataset.delUserSched);
        db.schedule = db.schedule.filter(x => x.id !== id);
        saveDb();
        showToast('Событие удалено из расписания.', 'info');
        renderMain();
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.id === 'userAddScheduleForm') {
        e.preventDefault();
        const user = getCurrentUser();
        const title = document.getElementById('usrSchTitle').value.trim();
        if (!title) return;
        const newId = db.schedule.length > 0 ? Math.max(...db.schedule.map(s => s.id)) + 1 : 1;
        db.schedule.push({
          id: newId,
          user_id: user.id,
          title: title,
          group_id: null,
          discipline_id: Number(document.getElementById('usrSchDisc').value),
          teacher_id: null,
          day_of_week: Number(document.getElementById('usrSchDay').value),
          pair_number: 1,
          is_even_week: state.scheduleEvenWeek,
          audience: '',
          start_time: document.getElementById('usrSchStart').value,
          end_time: document.getElementById('usrSchEnd').value
        });
        saveDb();
        showToast('Событие добавлено в ваше расписание!', 'success');
        renderMain();
      }
    });

    // Обработчики Канбан-доски (Drag & Drop), Фокус-таймера и Быстрого добавления
    let draggedTaskId = null;
    document.addEventListener('dragstart', (e) => {
      const card = e.target.closest('[data-kanban-task]');
      if (card) {
        draggedTaskId = Number(card.dataset.kanbanTask);
      }
    });
    document.addEventListener('dragover', (e) => {
      if (e.target.closest('[data-kanban-col]')) {
        e.preventDefault();
      }
    });
    document.addEventListener('drop', (e) => {
      const col = e.target.closest('[data-kanban-col]');
      if (col && draggedTaskId) {
        e.preventDefault();
        const newStatusId = Number(col.dataset.kanbanCol);
        const task = db.tasks.find(t => t.id === draggedTaskId);
        draggedTaskId = null;
        if (task && task.status_id !== newStatusId) {
          task.status_id = newStatusId;
          const st = getStatus(newStatusId);
          task.completed_at = st.is_final ? new Date().toISOString().slice(0, 16) : null;
          saveDb();
          if (st.is_final) triggerSuccessConfetti();
          showToast(`Задача перенесена в «${st.name}»`, 'success');
          renderMain();
        }
      }
    });

    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-task-view]');
      if (viewBtn) {
        state.taskViewMode = viewBtn.dataset.taskView;
        renderMain();
        return;
      }
      const pomoMinBtn = e.target.closest('[data-pomo-min]');
      if (pomoMinBtn) {
        stopPomodoroInterval();
        const mins = Number(pomoMinBtn.dataset.pomoMin);
        state.pomodoroTotal = mins * 60;
        state.pomodoroSeconds = mins * 60;
        renderMain();
        return;
      }
      if (e.target.closest('#pomoToggleBtn')) {
        if (state.pomodoroRunning) {
          stopPomodoroInterval();
        } else {
          startPomodoroInterval();
        }
        renderMain();
        return;
      }
      if (e.target.closest('#pomoResetBtn')) {
        stopPomodoroInterval();
        state.pomodoroSeconds = state.pomodoroTotal;
        renderMain();
        return;
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.id === 'quickAddTaskForm') {
        e.preventDefault();
        const titleEl = document.getElementById('quickAddTitle');
        const catEl = document.getElementById('quickAddCategory');
        const title = titleEl ? titleEl.value.trim() : '';
        if (!title) return;
        const ownerId = state.role === 'student' ? Number(state.currentUserId) : 1;
        const newId = db.tasks.length > 0 ? Math.max(...db.tasks.map(x => x.id)) + 1 : 1;
        const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10) + 'T18:00';
        db.tasks.push({
          id: newId,
          title: title,
          description: '',
          deadline: tomorrow,
          priority_id: 2,
          status_id: 1,
          type_id: 2,
          discipline_id: catEl ? Number(catEl.value) : 1,
          user_id: ownerId,
          schedule_id: null,
          created_at: new Date().toISOString().slice(0, 16),
          completed_at: null
        });
        saveDb();
        showToast('Задача быстро добавлена!', 'success');
        renderMain();
      }
    });

    renderMain();
