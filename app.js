const WA1 = "79859278595";
const WA2 = "79852858765";

const icons = {
  arrow: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>`,
  box: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 8a7 7 0 0 1 11.6-2L20 8M4 16l2.3 2A7 7 0 0 0 18 16"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></svg>`,
  light: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8l2 6H6l2-6ZM12 9v4M5 15l-2 4M19 15l2 4M9 18l-1 3M15 18l1 3"/></svg>`,
  climate: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8M8 11h3M8 15h3"/><circle cx="16" cy="15" r="2"/></svg>`,
  fan: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M12 10c-4-5-1-8 2-7 3 1 2 5-2 7ZM14 12c5-4 8-1 7 2-1 3-5 2-7-2ZM12 14c4 5 1 8-2 7-3-1-2-5 2-7ZM10 12c-5 4-8 1-7-2 1-3 5-2 7 2Z"/></svg>`,
  water: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>`,
  co2: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="14" rx="4"/><path d="M10 7V4h4v3M12 11v6M10 13h4"/></svg>`,
  trol: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M7 8h4M7 12h7"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4h.1c6.5 0 11.8-5.4 11.8-11.9 0-3.2-1.2-6.2-3.5-8.3ZM12.1 21.8h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 0 1-1.5-5.2C2.3 6.4 6.7 2 12.2 2c2.6 0 5.1 1 6.9 2.8a9.7 9.7 0 0 1 2.8 6.9c0 5.5-4.4 10.1-9.8 10.1Zm5.4-7.6c-.3-.1-1.8-.9-2.1-1s-.5-.1-.7.2c-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.3Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/></svg>`,
  document: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>`,
  user: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
};

const dict = {
  ru: {
    docTitle: "D&Z Horti — комплексные решения для гроушопов",
    topbar: "Москва · поставки для гроушопов",
    topbarNote: "Оптовые цены — после проверки компании",
    nav: { home: "Главная", catalog: "Каталог", solutions: "Решения", trolmaster: "TrolMaster", greatphar: "Greatphar", wholesale: "Оптовикам", delivery: "Доставка", contact: "Контакты" },
    headerWa: "Написать в WhatsApp",
    partnerAccess: "Вход для партнёров",
    partnerTitle: "Доступ для партнёров",
    partnerDesc: "После входа оптовые цены не отображаются. Менеджер проверит компанию и пришлёт актуальное КП.",
    partnerEmail: "Рабочий email", partnerPassword: "Пароль", partnerSubmit: "Запросить доступ", partnerNote: "Демо-режим: доступ подтверждает менеджер через WhatsApp.",
    heroEyebrow: "Комплексный поставщик для гроушопов",
    heroTitle: "D&Z Horti — комплексные решения для гроушопов: подберём, укомплектуем и доставим со склада в Москве.",
    heroSub: "Свет, климат, вентиляция, полив и CO₂ — в одном месте. Малые партии, локальный склад и без импортных сложностей.",
    heroCta1: "Смотреть каталог",
    heroCta2: "Запросить КП",
    heroNote: "Цены по запросу · проверка компании · работа с гроушопами",
    heroStickerTitle: "Склад в Москве",
    heroStickerText: "Комплектуем и отправляем",
    trust1: "Склад в Москве", trust1s: "Локальное наличие",
    trust2: "Малые партии", trust2s: "Для частого пополнения",
    trust3: "Документы EAC", trust3s: "Для электрического оборудования",
    trust4: "Без импорта", trust4s: "Не нужно проходить таможню",
    pillarsKicker: "Почему D&Z Horti",
    pillarsTitle: "Не просто товары. Готовое наполнение для вашего гроушопа.",
    pillarsDesc: "Собираем ассортимент под задачи магазина: от первой полки до регулярного пополнения склада.",
    pillar1: "Ассортимент под один магазин", pillar1p: "Освещение, климат, вентиляция, полив и CO₂ — у одного поставщика.",
    pillar2: "Склад в Москве", pillar2p: "Товар уже в России. Не нужно ждать импорт, таможню и длительную логистику.",
    pillar3: "Малые партии и допоставка", pillar3p: "Пополняйте ходовые позиции небольшими партиями, не замораживая деньги на складе.",
    pillar4: "Готовые комплекты", pillar4p: "Подберём совместимые позиции под гроутент, стеллаж, теплицу или коммерческую зону.",
    categoriesKicker: "Каталог",
    categoriesTitle: "Всё, что нужно гроушопу",
    categoriesDesc: "Начните с одной категории или соберите комплексное решение.",
    catLighting: "Освещение", catClimate: "Контроллер", catVentilation: "Вентиляция", catIrrigation: "Полив и питание", catCo2: "CO₂", catTrol: "TrolMaster", catGreatphar: "Greatphar",
    catLightingCount: "8 моделей", catClimateCount: "1 позиция", catVentilationCount: "2 позиции", catIrrigationCount: "Скоро", catCo2Count: "2 позиции", catTrolCount: "Официальный дистрибьютор", catGreatpharCount: "LED для теплиц",
    featuredKicker: "D&Z Horti Lighting",
    featuredTitle: "Светильники для разных форматов",
    featuredDesc: "От компактных моделей для небольших зон до мощных систем с FR и UV.",
    allProducts: "Весь каталог",
    badgeHit: "Хит", badgeHot: "Hot", badgeNew: "Новинка", badgeSoon: "Скоро", photoSoon: "Фото скоро",
    priceRequest: "Цена по запросу",
    details: "Подробнее",
    addQuote: "В список КП",
    addedQuote: "В списке КП",
    trolKicker: "Профессиональный сегмент",
    trolTitle: "TrolMaster — системы управления климатом и поливом",
    trolDesc: "Официальный дистрибьютор в России. Отдельная подборка профессиональных решений для гроушопов, теплиц и коммерческих объектов.",
    trolCta1: "Смотреть решения TrolMaster",
    trolCta2: "Запросить каталог",
    trolSys1: "Hydro-X", trolSys1s: "Профессиональный контроль среды",
    trolSys2: "Tent-X", trolSys2s: "Управление гроутентом",
    trolSys3: "Aqua-X / Green-X", trolSys3s: "Полив и автоматизация теплиц",
    howKicker: "Как мы работаем",
    howTitle: "От выбора до локальной допоставки",
    howDesc: "Без публичных цен и сложного личного кабинета. Всё общение — с живым менеджером.",
    step1: "Выберите товары", step1p: "Соберите список в каталоге или отправьте модели сообщением.",
    step2: "Запросите КП", step2p: "Нажмите «Запросить КП» — список уйдёт менеджеру в WhatsApp.",
    step3: "Проверка компании", step3p: "Уточним реквизиты гроушопа и отправим актуальные оптовые цены.",
    step4: "Комплектация и доставка", step4p: "Соберём заказ со склада в Москве и согласуем удобный способ получения.",
    wholesaleKicker: "Для гроушопов",
    wholesaleTitle: "Поставка, которая не мешает магазину расти",
    wholesaleDesc: "Вы занимаетесь продажами и клиентами. Мы закрываем вопросы ассортимента, наличия и логистики.",
    whole1: "Малые партии", whole1p: "Начните с тестовой партии и пополняйте только то, что действительно продаётся.",
    whole2: "Один менеджер", whole2p: "Подбор, наличие, документы и доставка — в одном диалоге.",
    whole3: "Понятная комплектация", whole3p: "Поможем собрать совместимый набор под формат вашего магазина.",
    whole4: "Локальный склад", whole4p: "Меньше зависимостей от импортных сроков и валютных колебаний.",
    whole5: "Документы EAC", whole5p: "Подготовим документы для электрического оборудования.",
    whole6: "Защита цен", whole6p: "Оптовые цены не публикуем и отправляем только после проверки компании.",
    ctaTitle: "Готовы собрать первую поставку для вашего гроушопа?",
    ctaDesc: "Отправьте список моделей или задайте вопрос — поможем подобрать ассортимент.",
    ctaBtn: "Написать в WhatsApp",
    footerDesc: "Комплексные решения для гроушопов: свет, климат, вентиляция, полив и CO₂ со склада в Москве.",
    footerCatalog: "Каталог", footerCompany: "Компания", footerContact: "Связаться",
    footerRights: "© 2026 D&Z Horti. Все права защищены.",
    footerNote: "Цены по запросу после проверки компании",
    catalogKicker: "Каталог D&Z Horti",
    catalogTitle: "Каталог для гроушопа",
    catalogDesc: "8 моделей освещения D&Z Horti, контроллеры, вентиляция и оборудование CO₂. Фото добавлены; точные характеристики и наличие подтверждает менеджер.",
    filterAll: "Все", filterLighting: "Освещение", filterClimate: "Контроллер", filterVentilation: "Вентиляция", filterCo2: "CO₂",
    searchPlaceholder: "Поиск по модели или категории",
    noResults: "По вашему запросу ничего не найдено.",
    modelPending: "Модель уточняется",
    specsPending: "Характеристики уточняются",
    trolPageKicker: "Официальный дистрибьютор в России",
    trolPageTitle: "TrolMaster: профессиональный контроль без перегрузки каталога",
    trolPageDesc: "Мы не выкладываем весь ассортимент TrolMaster в общий каталог. Вместо сотен SKU — понятные системные решения и помощь менеджера по подбору.",
    trolPageCta: "Запросить актуальный каталог",
    systemsKicker: "Системные решения",
    systemsTitle: "Выберите уровень управления",
    systemsDesc: "Поможем определить, какие контроллеры, модули и датчики нужны под ваш объект.",
    hydroTitle: "Hydro-X", hydroDesc: "Профессиональная платформа для управления микроклиматом, поливом и освещением на коммерческих объектах.",
    tentTitle: "Tent-X", tentDesc: "Компактная система для гроутентов: контроль температуры, влажности, вентиляции и света.",
    aquaTitle: "Aqua-X / Green-X", aquaDesc: "Автоматизация полива и управления теплицей с датчиками, клапанами и модулями расширения.",
    systemCta: "Запросить подборку",
    supplyKicker: "Что поставляем",
    supplyTitle: "Не только контроллеры — вся система",
    supply1: "Контроллеры", supply1s: "Базовые и профессиональные",
    supply2: "Модули", supply2s: "Расширение и управление",
    supply3: "Датчики", supply3s: "Климат, CO₂, влажность",
    supply4: "Связь", supply4s: "Кабели и аксессуары",
    supply5: "Шкафы", supply5s: "Коммерческие решения",
    trolCompatTitle: "Совместимость с освещением D&Z Horti",
    trolCompatDesc: "Обсудим управление совместимыми светильниками и сценариями. Конкретную конфигурацию подтвердим по выбранным моделям.",
    greatKicker: "Greatphar · свет для коммерческих теплиц",
    greatTitle: "LED-освещение для крупных овощных теплиц",
    greatDesc: "Отдельное направление Greatphar для проектов дополнительного освещения овощных культур. Подбор модели, схемы монтажа и комплектации — по параметрам объекта.",
    greatCta: "Обсудить проект",
    greatCta2: "Запросить каталог",
    greatScenariosKicker: "Применение",
    greatScenariosTitle: "Под задачу теплицы, а не под универсальную лампу",
    greatScenario1: "Дополнительный свет", greatScenario1p: "Освещение при недостаточном естественном свете и в короткие зимние дни.",
    greatScenario2: "Овощные культуры", greatScenario2p: "Решения для зон выращивания овощей: от всходов до продуктивной стадии — по агрономической задаче.",
    greatScenario3: "Масштаб объекта", greatScenario3p: "Комплектация с учётом площади, высоты монтажа, количества секций и электроснабжения.",
    greatProductsKicker: "Продукция",
    greatProductsTitle: "Модели Greatphar для теплиц",
    greatProductsDesc: "Представляем GP-600pro и GP-1000pro для проектов дополнительного освещения. Доступны одно- и двухканальные исполнения, внешний драйвер и управление 0–10 В / Bluetooth.",
    greatProductDesc: "Профессиональный светильник Greatphar для теплиц: внешний драйвер, управление 0–10 В / Bluetooth, IP65 и широкий угол рассеивания 135° × 110°. Модель и комплектацию подберём под параметры объекта.",
    greatSpecsTitle: "Что уточним для подбора",
    greatSpec1: "Площадь и культура", greatSpec1p: "Тип теплицы, культура, стадия роста и целевой режим освещения.",
    greatSpec2: "Монтаж и электрика", greatSpec2p: "Высота подвеса, шаг установки, напряжение и доступная мощность.",
    greatSpec3: "Условия среды", greatSpec3p: "Влажность, температура, влагозащита и особенности эксплуатации.",
    greatNote: "Характеристики и совместимость подтверждаются по выбранным моделям. Актуальное наличие и условия поставки уточняйте у менеджера.",
    greatPendingModel: "Модель уточняется", greatPendingDesc: "Позиция для будущей модели Greatphar. Фото, артикул и характеристики будут добавлены после получения материалов.",
    wholesalePageKicker: "B2B-партнёрство",
    wholesalePageTitle: "Оптовые поставки для гроушопов",
    wholesalePageDesc: "Работаем с магазинами, которые закупают небольшими партиями и регулярно пополняют ассортимент. Цены не публикуем — отправляем после проверки компании.",
    formTitle: "Оставить заявку",
    formDesc: "Заполните короткую форму — менеджер продолжит общение в WhatsApp.",
    formName: "Ваше имя", formCompany: "Название компании / магазина", formCity: "Город", formInterest: "Что интересует", formMessage: "Комментарий", formPlaceholder: "Например: интересуют DZ58 150W и 250W, нужна цена на малую партию",
    formSubmit: "Отправить в WhatsApp", formNote: "Нажимая кнопку, вы откроете WhatsApp с готовым сообщением. Данные не сохраняются на сайте.",
    deliveryKicker: "Наличие и логистика",
    deliveryTitle: "Склад в Москве — без импортных сложностей",
    deliveryDesc: "Товар находится в России. Это снижает зависимость от таможни, международной логистики и длительных сроков ожидания.",
    delivery1: "Самовывоз со склада", delivery1p: "Согласуем время и адрес самовывоза после подтверждения заказа.",
    delivery2: "Доставка по Москве", delivery2p: "Рассчитаем стоимость и удобное время доставки под ваш заказ.",
    delivery3: "Регионы России", delivery3p: "Отправим транспортной компанией после согласования условий и документов.",
    deliveryInfoTitle: "Что согласуем перед отправкой",
    deliveryRow1: "Наличие", deliveryRow1v: "Подтверждаем по выбранным SKU перед оформлением.",
    deliveryRow2: "Сроки", deliveryRow2v: "Зависят от комплектации заказа и способа доставки.",
    deliveryRow3: "Документы", deliveryRow3v: "EAC и сопроводительные документы — по запросу.",
    deliveryRow4: "Оплата", deliveryRow4v: "Условия согласуются с менеджером после проверки компании.",
    contactKicker: "Контакты",
    contactTitle: "Давайте обсудим вашу поставку",
    contactDesc: "Напишите в WhatsApp — поможем с подбором, наличием и условиями сотрудничества.",
    contactWa: "WhatsApp · основной", contactWa2: "WhatsApp · дополнительный",
    contactDetails: "Реквизиты и адрес склада", contactDetailsValue: "Заполняется перед публикацией",
    quoteTitle: "Ваш список для КП",
    quoteDesc: "Проверьте модели и отправьте список менеджеру. Цены пришлём после подтверждения компании.",
    quoteEmpty: "Список пока пуст. Добавьте товары из каталога.",
    quoteSend: "Отправить список в WhatsApp",
    quoteClear: "Очистить список",
    toastAdded: "Товар добавлен в список КП",
    toastRemoved: "Товар удалён из списка КП",
    toastCleared: "Список КП очищен",
    productDescLight: "Светильник D&Z Horti для оснащения гроутентов и растительных зон. Подберём конфигурацию под площадь и формат магазина.",
    productDescClimate: "Контроллер для управления освещением и климатом. Фото добавлено; точную модель, характеристики и наличие подтвердит менеджер.",
    productDescVentilation: "Вентиляция для гроутента и канальных систем. Фото добавлено; диаметр, производительность и наличие уточняются.",
    productDescCo2: "Оборудование Barbara для подачи и контроля CO₂. Фото добавлено; модель, параметры и совместимость подтверждаются при заказе.",
  },
  zh: {
    docTitle: "D&Z Horti — 为种植商店提供一站式配套方案",
    topbar: "莫斯科 · 种植商店渠道供货",
    topbarNote: "批发价需核实公司身份后提供",
    nav: { home: "首页", catalog: "产品目录", solutions: "方案", trolmaster: "TrolMaster", greatphar: "Greatphar", wholesale: "批发合作", delivery: "现货物流", contact: "联系" },
    headerWa: "WhatsApp 咨询",
    partnerAccess: "合作方入口",
    partnerTitle: "合作方访问",
    partnerDesc: "登录后仍不显示批发价。客服核实公司身份后，会发送最新报价单。",
    partnerEmail: "工作邮箱", partnerPassword: "密码", partnerSubmit: "申请访问权限", partnerNote: "原型演示：访问权限由客服通过 WhatsApp 确认。",
    heroEyebrow: "面向种植商店的一站式配套商",
    heroTitle: "D&Z Horti — 为种植商店提供一站式配套方案：选品、配套，并从莫斯科仓发货。",
    heroSub: "灯具、控制、通风、灌溉与 CO₂ 一站配齐。小批量补货、本地现货，无需客户处理进口清关。",
    heroCta1: "查看产品目录",
    heroCta2: "申请报价单",
    heroNote: "价格需询价 · 核实公司身份 · 面向种植商店供货",
    heroStickerTitle: "莫斯科本地仓",
    heroStickerText: "配套打包与发货",
    trust1: "莫斯科本地仓", trust1s: "本地现货",
    trust2: "小批量补货", trust2s: "适合高频补单",
    trust3: "EAC 认证资料", trust3s: "电气产品配套文件",
    trust4: "无需客户进口", trust4s: "不涉及清关环节",
    pillarsKicker: "为什么选择 D&Z Horti",
    pillarsTitle: "不只是卖产品，而是帮你的种植商店把货架配齐。",
    pillarsDesc: "按门店任务组织货源：从首批上架，到后续高频补货。",
    pillar1: "一家配齐门店品类", pillar1p: "照明、控制、通风、灌溉与 CO₂，都由同一家供应商提供。",
    pillar2: "莫斯科本地仓", pillar2p: "货已经在俄罗斯，不用等待进口、清关和漫长物流。",
    pillar3: "小批量与快速补货", pillar3p: "小批量补畅销品，不把资金压在库存里。",
    pillar4: "现成组合方案", pillar4p: "按帐篷、层架、温室或商业种植空间搭配兼容产品。",
    categoriesKicker: "产品目录",
    categoriesTitle: "种植商店需要的，这里都有",
    categoriesDesc: "可以从一个品类开始，也可以直接做整套配套。",
    catLighting: "照明", catClimate: "控制器", catVentilation: "通风", catIrrigation: "灌溉水肥", catCo2: "CO₂", catTrol: "TrolMaster", catGreatphar: "Greatphar",
    catLightingCount: "8 个型号", catClimateCount: "1 款产品", catVentilationCount: "2 款产品", catIrrigationCount: "即将上线", catCo2Count: "2 款产品", catTrolCount: "官方分销商", catGreatpharCount: "温室 LED 补光",
    featuredKicker: "D&Z Horti 自有灯具",
    featuredTitle: "不同规模空间，都有对应的灯具",
    featuredDesc: "从小空间走量款，到带 FR / UV 的高端组合。",
    allProducts: "查看全部产品",
    badgeHit: "热销", badgeHot: "Hot", badgeNew: "新品", badgeSoon: "待补充", photoSoon: "图片待补充",
    priceRequest: "价格需询价",
    details: "查看详情",
    addQuote: "加入询价清单",
    addedQuote: "已加入清单",
    trolKicker: "专业产品线",
    trolTitle: "TrolMaster — 环境控制与灌溉系统",
    trolDesc: "俄罗斯官方分销商。为种植商店、温室和商业种植空间提供独立的高端专业配套。",
    trolCta1: "查看 TrolMaster 方案",
    trolCta2: "索取产品目录",
    trolSys1: "Hydro-X", trolSys1s: "专业环境控制",
    trolSys2: "Tent-X", trolSys2s: "种植帐篷控制",
    trolSys3: "Aqua-X / Green-X", trolSys3s: "灌溉与温室自动化",
    howKicker: "合作流程",
    howTitle: "从选品到本地补货",
    howDesc: "不公开价格，也不做复杂会员系统。直接与真实业务员沟通。",
    step1: "选择产品", step1p: "在目录中建立清单，或直接把型号发给业务员。",
    step2: "申请报价", step2p: "点击“申请报价单”，清单会发到 WhatsApp。",
    step3: "核实公司身份", step3p: "确认门店信息后，发送最新批发价目表。",
    step4: "配套与发货", step4p: "从莫斯科仓打包，并确认合适的收货方式。",
    wholesaleKicker: "面向种植商店",
    wholesaleTitle: "让供货不再拖慢门店增长",
    wholesaleDesc: "你负责销售和客户，我们负责品类、现货和物流。",
    whole1: "小批量起订", whole1p: "先测试少量 SKU，只补真正卖得动的产品。",
    whole2: "固定业务员", whole2p: "选品、库存、文件和物流都在一个对话框里解决。",
    whole3: "清晰配套", whole3p: "按门店形式搭配兼容产品。",
    whole4: "本地仓库", whole4p: "减少进口时效和汇率波动带来的影响。",
    whole5: "EAC 文件", whole5p: "为电气产品准备相应认证资料。",
    whole6: "价格保护", whole6p: "不公开批发价，核实公司身份后单独发送。",
    ctaTitle: "准备为你的种植商店安排第一批货了吗？",
    ctaDesc: "把型号清单或问题发过来，我们帮你选品和报价。",
    ctaBtn: "WhatsApp 咨询",
    footerDesc: "为种植商店提供照明、控制、通风、灌溉与 CO₂ 的一站式配套，从莫斯科仓发货。",
    footerCatalog: "产品目录", footerCompany: "公司", footerContact: "联系",
    footerRights: "© 2026 D&Z Horti. 保留所有权利。",
    footerNote: "批发价需核实公司身份后提供",
    catalogKicker: "D&Z Horti 产品目录",
    catalogTitle: "种植商店产品目录",
    catalogDesc: "8 款 D&Z Horti 灯具，以及控制器、通风和 CO₂ 设备。图片已补齐，准确参数与库存由业务员确认。",
    filterAll: "全部", filterLighting: "照明", filterClimate: "控制器", filterVentilation: "通风", filterCo2: "CO₂",
    searchPlaceholder: "搜索型号或品类",
    noResults: "没有找到匹配的产品。",
    modelPending: "型号待确认",
    specsPending: "参数待补充",
    trolPageKicker: "俄罗斯官方分销商",
    trolPageTitle: "TrolMaster：专业控制，不做繁杂型号堆砌",
    trolPageDesc: "我们不把 TrolMaster 全部 SKU 塞进普通目录，而是按系统方案展示，并由业务员协助选型。",
    trolPageCta: "索取最新产品目录",
    systemsKicker: "系统方案",
    systemsTitle: "选择适合你的控制层级",
    systemsDesc: "根据种植空间，协助确认控制器、模块和传感器。",
    hydroTitle: "Hydro-X", hydroDesc: "面向商业种植空间的专业平台，管理微气候、灌溉与照明。",
    tentTitle: "Tent-X", tentDesc: "适合种植帐篷的紧凑系统，控制温湿度、通风与光照。",
    aquaTitle: "Aqua-X / Green-X", aquaDesc: "灌溉与温室自动化，配备传感器、阀门和扩展模块。",
    systemCta: "索取选型清单",
    supplyKicker: "供货范围",
    supplyTitle: "不只是控制器，而是整套系统",
    supply1: "控制器", supply1s: "基础与专业级",
    supply2: "扩展模块", supply2s: "扩展与控制",
    supply3: "传感器", supply3s: "气候、CO₂、湿度",
    supply4: "连接配件", supply4s: "线缆与附件",
    supply5: "控制柜", supply5s: "商业级方案",
    trolCompatTitle: "与 D&Z Horti 灯具的兼容性",
    trolCompatDesc: "可讨论兼容灯具的控制方式与场景。具体配置需根据最终选型确认。",
    greatKicker: "Greatphar · 商业温室补光",
    greatTitle: "面向大型蔬菜温室的 LED 补光",
    greatDesc: "Greatphar 是面向蔬菜温室补光项目的独立产品方向。根据种植区域、作物阶段和安装条件，确认适配型号、安装方案与配套清单。",
    greatCta: "咨询项目方案",
    greatCta2: "索取产品目录",
    greatScenariosKicker: "应用方向",
    greatScenariosTitle: "按温室种植任务选型，而不是通用换灯",
    greatScenario1: "自然光不足时补光", greatScenario1p: "针对冬季短日照、阴天及温室遮挡造成的光照不足。",
    greatScenario2: "蔬菜作物补光", greatScenario2p: "结合蔬菜种类、生长阶段和目标光照模式确认配置。",
    greatScenario3: "大型温室项目", greatScenario3p: "结合面积、安装高度、分区数量和供电条件进行配套。",
    greatProductsKicker: "产品资料",
    greatProductsTitle: "Greatphar 温室补光产品",
    greatProductsDesc: "已加入 GP-600pro 与 GP-1000pro 两款温室补光产品，支持单通道或双通道版本、外置电源及 0–10V / 蓝牙控制。",
    greatProductDesc: "Greatphar 专业温室补光灯，配备外置电源、0–10V / 蓝牙控制、IP65 防护和 135° × 110° 配光。将根据种植空间确认型号、通道和配套方案。",
    greatSpecsTitle: "选型前需要确认的信息",
    greatSpec1: "面积与作物", greatSpec1p: "温室类型、种植作物、生长阶段和目标补光时长。",
    greatSpec2: "安装与供电", greatSpec2p: "安装高度、灯具排布间距、电压和可用功率。",
    greatSpec3: "温室环境", greatSpec3p: "温湿度、防护要求及实际运行条件。",
    greatNote: "具体参数与适配性以最终确认的型号为准；最新库存和供货条件请咨询业务员。",
    greatPendingModel: "型号待确认", greatPendingDesc: "Greatphar 产品资料占位。收到图片、货号和技术参数后将替换为正式产品。",
    wholesalePageKicker: "B2B 合作",
    wholesalePageTitle: "面向种植商店的批发供货",
    wholesalePageDesc: "服务小批量、高频补货的门店。价格不公开，核实公司身份后单独发送。",
    formTitle: "提交合作意向",
    formDesc: "填写简短信息，业务员会在 WhatsApp 中继续沟通。",
    formName: "你的姓名", formCompany: "公司 / 门店名称", formCity: "城市", formInterest: "感兴趣的产品", formMessage: "备注", formPlaceholder: "例如：需要 DZ58 150W 和 250W，请报小批量价格",
    formSubmit: "通过 WhatsApp 发送", formNote: "点击后会打开 WhatsApp 并生成消息，网站不会保存表单数据。",
    deliveryKicker: "现货与物流",
    deliveryTitle: "莫斯科仓发货，没有进口清关负担",
    deliveryDesc: "货在俄罗斯本地，减少清关、国际物流和长期等待带来的不确定性。",
    delivery1: "仓库自提", delivery1p: "确认订单后协商自提时间和地址。",
    delivery2: "莫斯科市内配送", delivery2p: "根据订单计算运费并确认配送时间。",
    delivery3: "俄罗斯其他地区", delivery3p: "确认条件和文件后，通过物流公司发出。",
    deliveryInfoTitle: "发货前会确认这些信息",
    deliveryRow1: "库存", deliveryRow1v: "根据所选 SKU 在发货前逐一确认。",
    deliveryRow2: "时效", deliveryRow2v: "取决于订单配套方式和配送渠道。",
    deliveryRow3: "文件", deliveryRow3v: "EAC 及随货文件可按要求提供。",
    deliveryRow4: "付款", deliveryRow4v: "核实公司身份后，由业务员确认具体条件。",
    contactKicker: "联系方式",
    contactTitle: "聊聊你的下一批货",
    contactDesc: "发 WhatsApp 给我们，协助选品、确认库存和合作条件。",
    contactWa: "WhatsApp · 主号码", contactWa2: "WhatsApp · 备用号码",
    contactDetails: "公司信息与仓库地址", contactDetailsValue: "正式上线前补充",
    quoteTitle: "你的询价清单",
    quoteDesc: "确认型号后发给业务员。核实公司身份后我们会提供批发价。",
    quoteEmpty: "清单还是空的，请先从目录中添加产品。",
    quoteSend: "把清单发到 WhatsApp",
    quoteClear: "清空清单",
    toastAdded: "已加入询价清单",
    toastRemoved: "已从询价清单移除",
    toastCleared: "询价清单已清空",
    productDescLight: "D&Z Horti 植物补光灯具，适用于种植帐篷和植物空间。可根据面积与门店形式协助选型。",
    productDescClimate: "用于照明与环境控制的控制器。图片已补齐，具体型号、参数和库存由业务员确认。",
    productDescVentilation: "适用于种植帐篷和管道系统的风机。图片已补齐，直径、风量和库存需确认。",
    productDescCo2: "Barbara 的 CO₂ 供给与控制设备。图片已补齐，具体型号、参数和兼容性在询价时确认。",
  }
};

const products = [
  {
    id: "dz18-800", category: "lighting", brand: "D&Z Horti", model: "DZ18 800W + 100W UV", badge: "hot", power: "900 Вт", spectrum: "Full + FR + UV", eac: true, featured: true, image: "assets/products/dz18-800-uv.webp",
    shortRu: "Два канала: 800 Вт Full Spectrum + FR и отдельный UV на 100 Вт. PPF 2240 мкмоль/с.",
    shortZh: "双通道设计：800W 全光谱 + 远红，另配 100W 独立 UV，PPF 2240 μmol/s。",
    descRu: "Двухканальный светильник DZ18 Grow Start: 800 Вт Full Spectrum с FR и отдельный канал UV на 100 Вт. Три варианта спектра, независимый димминг и управление 0–10 В / 6P4C. Вход 200–277 В; PPF 2240 мкмоль/с; эффективность 2,8 мкмоль/Дж; рассеивание 120°. Алюминиевый радиатор, складная конструкция 180°, IP54, гарантия 3 года.",
    descZh: "DZ18 Grow Start 双通道补光灯：800W 全光谱 + 远红，以及 100W 独立 UV 通道。支持三种光谱方案、独立调光和 0–10V / 6P4C 控制。输入 200–277V，PPF 2240 μmol/s，光效 2.8 μmol/J，配光角度 120°，铝制散热、180° 折叠结构，IP54，质保 3 年。",
    specsRu: [["Мощность", "900 Вт макс."], ["Каналы", "800W Full + FR · 100W UV"], ["PPF / эффективность", "2240 мкмоль/с · 2,8 мкмоль/Дж"], ["Напряжение", "200–277 В"], ["Габариты / вес", "1105 × 1060 × 38 мм · 10 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "900W 最大"], ["通道", "800W 全光谱 + 远红 · 100W UV"], ["PPF / 光效", "2240 μmol/s · 2.8 μmol/J"], ["电压", "200–277V"], ["尺寸 / 净重", "1105 × 1060 × 38mm · 10kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz58-150", category: "lighting", brand: "D&Z Horti", model: "DZ58 150W", badge: "hit", power: "150 Вт", spectrum: "Full spectrum", eac: true, featured: true, image: "assets/products/dz58-150.webp",
    shortRu: "Полноспектральный светильник с ручным диммером и управлением 0–10 В. PPF 405 мкмоль/с.",
    shortZh: "全光谱植物补光灯，支持手动调光与 0–10V 控制，PPF 405 μmol/s。",
    descRu: "Надёжный встроенный источник питания в едином корпусе. Полноспектральный LED с ручным диммером и управлением 0–10 В / 6P4C. Подходит для вегетации и цветения. Вход 220–240 В; PPF 405 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Высота монтажа 20–60 см над растениями, ресурс L90 > 50 000 часов, IP54, гарантия 3 года.",
    descZh: "采用耐用可靠的一体式电源设计，配备全光谱 LED、手动调光及 0–10V / 6P4C 控制，适用于营养生长和开花阶段。输入 220–240V，PPF 405 μmol/s，光效 2.70 μmol/J，配光角度 120°，建议安装高度距植株 20–60cm，L90 寿命 >50,000 小时，IP54，质保 3 年。",
    specsRu: [["Мощность", "150 Вт макс."], ["PPF / эффективность", "405 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Диммирование", "OFF / 60 / 90 / 120 / 150 Вт / EXT"], ["Габариты / вес", "380 × 380 × 38 мм · 2,0 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "150W 最大"], ["PPF / 光效", "405 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["调光", "OFF / 60 / 90 / 120 / 150W / EXT"], ["尺寸 / 净重", "380 × 380 × 38mm · 2.0kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz58-250", category: "lighting", brand: "D&Z Horti", model: "DZ58 250W", badge: "hit", power: "250 Вт", spectrum: "Full spectrum", eac: true, featured: true, image: "assets/products/dz58-250.webp",
    shortRu: "Полноспектральный светильник с ручным диммером и управлением 0–10 В. PPF 675 мкмоль/с.",
    shortZh: "全光谱植物补光灯，支持手动调光与 0–10V 控制，PPF 675 μmol/s。",
    descRu: "Надёжный встроенный источник питания в едином корпусе. Полноспектральный LED с ручным диммером и управлением 0–10 В / 6P4C. Подходит для вегетации и цветения. Вход 220–240 В; PPF 675 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Высота монтажа 20–60 см, ресурс L90 > 50 000 часов, IP54, гарантия 3 года.",
    descZh: "耐用可靠的一体式电源设计，全光谱 LED，支持手动调光与 0–10V / 6P4C 控制，适用于营养生长和开花阶段。输入 220–240V，PPF 675 μmol/s，光效 2.70 μmol/J，配光角度 120°，建议安装高度 20–60cm，L90 寿命 >50,000 小时，IP54，质保 3 年。",
    specsRu: [["Мощность", "250 Вт макс."], ["PPF / эффективность", "675 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Диммирование", "OFF / 100 / 150 / 200 / 250 Вт / EXT"], ["Габариты / вес", "380 × 580 × 38 мм · 2,8 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "250W 最大"], ["PPF / 光效", "675 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["调光", "OFF / 100 / 150 / 200 / 250W / EXT"], ["尺寸 / 净重", "380 × 580 × 38mm · 2.8kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz58-360", category: "lighting", brand: "D&Z Horti", model: "DZ58 360W", badge: "", power: "360 Вт", spectrum: "Full spectrum", eac: true, featured: true, image: "assets/products/dz58-360.webp",
    shortRu: "Полноспектральный светильник с ручным диммером и управлением 0–10 В. PPF 972 мкмоль/с.",
    shortZh: "全光谱植物补光灯，支持手动调光与 0–10V 控制，PPF 972 μmol/s。",
    descRu: "Надёжный встроенный источник питания в едином корпусе. Полноспектральный LED с ручным диммером и управлением 0–10 В / 6P4C. Подходит для вегетации и цветения. Вход 220–240 В; PPF 972 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Высота монтажа 20–60 см, ресурс L90 > 50 000 часов, IP54, гарантия 3 года.",
    descZh: "耐用可靠的一体式电源设计，全光谱 LED，支持手动调光与 0–10V / 6P4C 控制，适用于营养生长和开花阶段。输入 220–240V，PPF 972 μmol/s，光效 2.70 μmol/J，配光角度 120°，建议安装高度 20–60cm，L90 寿命 >50,000 小时，IP54，质保 3 年。",
    specsRu: [["Мощность", "360 Вт макс."], ["PPF / эффективность", "972 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Диммирование", "OFF / 150 / 220 / 290 / 360 Вт / EXT"], ["Габариты / вес", "580 × 580 × 38 мм · 4,0 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "360W 最大"], ["PPF / 光效", "972 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["调光", "OFF / 150 / 220 / 290 / 360W / EXT"], ["尺寸 / 净重", "580 × 580 × 38mm · 4.0kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz29-1000", category: "lighting", brand: "D&Z Horti", model: "DZ29 1000W PRO", badge: "new", power: "1000 Вт", spectrum: "Full + FR + UV", eac: true, featured: true, image: "assets/products/dz29-1000-pro.webp",
    shortRu: "Три канала: 900 Вт Full Spectrum, 50 Вт FR и 50 Вт UV. Шесть спектральных комбинаций.",
    shortZh: "三通道独立调光：900W 全光谱、50W 远红与 50W UV，支持六种光谱组合。",
    descRu: "Трёхканальный светильник DZ29 Pro: 900 Вт Full Spectrum, 50 Вт FR и 50 Вт UV. Шесть готовых спектральных комбинаций, независимый димминг каналов и управление 0–10 В / 6P4C. Подходит для группового управления коммерческих зон. Вход 220–240 В; PPF 2520 мкмоль/с; эффективность 2,8 мкмоль/Дж; алюминиевый радиатор, складная конструкция 180°, IP54, гарантия 3 года.",
    descZh: "DZ29 Pro 三通道植物补光灯：900W 全光谱、50W 远红和 50W UV，提供六种光谱组合，支持通道独立调光及 0–10V / 6P4C 控制，可用于商业种植区分组控制。输入 220–240V，PPF 2520 μmol/s，光效 2.8 μmol/J，采用铝制散热片和 180° 折叠结构，IP54，质保 3 年。",
    specsRu: [["Мощность", "1000 Вт макс."], ["Каналы", "900W Full + 50W FR + 50W UV"], ["PPF / эффективность", "2520 мкмоль/с · 2,8 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Габариты / вес", "1110 × 1070 × 70 мм · 16,8 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "1000W 最大"], ["通道", "900W 全光谱 + 50W 远红 + 50W UV"], ["PPF / 光效", "2520 μmol/s · 2.8 μmol/J"], ["电压", "220–240V"], ["尺寸 / 净重", "1110 × 1070 × 70mm · 16.8kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz19-800", category: "lighting", brand: "D&Z Horti", model: "DZ19 800W + 60W FR + 60W UV", badge: "new", power: "920 Вт", spectrum: "Full + FR + UV", eac: true, featured: true, image: "assets/products/dz19-800.webp",
    shortRu: "Три независимых канала: 800 Вт Full Spectrum, 60 Вт FR и 60 Вт UV. PPF 2160 мкмоль/с.",
    shortZh: "三通道独立调光：800W 全光谱、60W 远红与 60W UV，PPF 2160 μmol/s。",
    descRu: "Трёхканальный светильник DZ19: 800 Вт Full Spectrum, 60 Вт FR и 60 Вт UV. Шесть спектральных комбинаций, независимый димминг и управление 0–10 В / 6P4C. Вход 220–240 В; PPF 2160 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Алюминиевый радиатор, складная конструкция 180°, IP54, гарантия 3 года.",
    descZh: "DZ19 三通道植物补光灯：800W 全光谱、60W 远红和 60W UV，支持六种光谱组合、通道独立调光及 0–10V / 6P4C 控制。输入 220–240V，PPF 2160 μmol/s，光效 2.70 μmol/J，配光角度 120°，铝制散热、180° 折叠结构，IP54，质保 3 年。",
    specsRu: [["Мощность", "920 Вт макс."], ["Каналы", "800W Full + 60W FR + 60W UV"], ["PPF / эффективность", "2160 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Габариты / вес", "1105 × 1060 × 38 мм · 13,5 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "920W 最大"], ["通道", "800W 全光谱 + 60W 远红 + 60W UV"], ["PPF / 光效", "2160 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["尺寸 / 净重", "1105 × 1060 × 38mm · 13.5kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz19-1000", category: "lighting", brand: "D&Z Horti", model: "DZ19 1000W + 100W FR + 100W UV", badge: "", power: "1200 Вт", spectrum: "Full + FR + UV", eac: true, featured: true, image: "assets/products/dz19-1000.webp",
    shortRu: "Три независимых канала: 1000 Вт Full Spectrum, 100 Вт FR и 100 Вт UV. PPF 2520 мкмоль/с.",
    shortZh: "三通道独立调光：1000W 全光谱、100W 远红与 100W UV，PPF 2520 μmol/s。",
    descRu: "Трёхканальный светильник DZ19: 1000 Вт Full Spectrum, 100 Вт FR и 100 Вт UV. Шесть спектральных комбинаций, независимый димминг и управление 0–10 В / 6P4C. Вход 220–240 В; PPF 2520 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Алюминиевый радиатор, складная конструкция 180°, IP54, гарантия 3 года.",
    descZh: "DZ19 三通道植物补光灯：1000W 全光谱、100W 远红和 100W UV，支持六种光谱组合、通道独立调光及 0–10V / 6P4C 控制。输入 220–240V，PPF 2520 μmol/s，光效 2.70 μmol/J，配光角度 120°，铝制散热、180° 折叠结构，IP54，质保 3 年。",
    specsRu: [["Мощность", "1200 Вт макс."], ["Каналы", "1000W Full + 100W FR + 100W UV"], ["PPF / эффективность", "2520 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Габариты / вес", "1640 × 1100 × 38 мм · 17,5 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "1200W 最大"], ["通道", "1000W 全光谱 + 100W 远红 + 100W UV"], ["PPF / 光效", "2520 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["尺寸 / 净重", "1640 × 1100 × 38mm · 17.5kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "dz19-1200", category: "lighting", brand: "D&Z Horti", model: "DZ19 1200W + 100W FR + 100W UV", badge: "", power: "1400 Вт", spectrum: "Full + FR + UV", eac: true, featured: true, image: "assets/products/dz19-1200.webp",
    shortRu: "Три независимых канала: 1200 Вт Full Spectrum, 100 Вт FR и 100 Вт UV. PPF 3240 мкмоль/с.",
    shortZh: "三通道独立调光：1200W 全光谱、100W 远红与 100W UV，PPF 3240 μmol/s。",
    descRu: "Трёхканальный светильник DZ19: 1200 Вт Full Spectrum, 100 Вт FR и 100 Вт UV. Шесть спектральных комбинаций, независимый димминг и управление 0–10 В / 6P4C. Вход 220–240 В; PPF 3240 мкмоль/с; эффективность 2,70 мкмоль/Дж; рассеивание 120°. Алюминиевый радиатор, складная конструкция 180°, IP54, гарантия 3 года.",
    descZh: "DZ19 三通道植物补光灯：1200W 全光谱、100W 远红和 100W UV，支持六种光谱组合、通道独立调光及 0–10V / 6P4C 控制。输入 220–240V，PPF 3240 μmol/s，光效 2.70 μmol/J，配光角度 120°，铝制散热、180° 折叠结构，IP54，质保 3 年。",
    specsRu: [["Мощность", "1400 Вт макс."], ["Каналы", "1200W Full + 100W FR + 100W UV"], ["PPF / эффективность", "3240 мкмоль/с · 2,70 мкмоль/Дж"], ["Напряжение", "220–240 В"], ["Габариты / вес", "1640 × 1100 × 38 мм · 21 кг"], ["Документы", "CE · EAC"]],
    specsZh: [["功率", "1400W 最大"], ["通道", "1200W 全光谱 + 100W 远红 + 100W UV"], ["PPF / 光效", "3240 μmol/s · 2.70 μmol/J"], ["电压", "220–240V"], ["尺寸 / 净重", "1640 × 1100 × 38mm · 21kg"], ["认证", "CE · EAC"]]
  },
  {
    id: "climate-01", category: "climate", brand: "D&Z Horti Selection", model: "Многоканальный контроллер освещения", modelZh: "多通道植物灯控制器", badge: "", power: "DC 12 В / 1 А", spectrum: "До 4 каналов", eac: false, featured: false, image: "assets/products/controller-01.webp",
    shortRu: "До четырёх независимых каналов, таймер, пресеты спектра, APP и управление 0–10 В / PWM.",
    shortZh: "最多四通道独立控制，支持定时、光谱预设、手机 APP 和 0–10V / PWM 调光。",
    descRu: "Многоканальный контроллер для независимого управления до четырёх каналов освещения. Точное диммирование, таймер восхода и заката, пресеты спектра и управление через мобильное приложение. Вход DC 12 В / 1 А; выходы RJ45 8P и RJ14 6P; совместимость с 0–10 В / PWM. Датчик температуры и влажности приобретается отдельно. Сертификации CE / FCC.",
    descZh: "多通道植物灯控制器，可独立控制最多四个照明通道，支持精确调光、日出日落定时、光谱预设及手机 APP 远程控制。输入 DC 12V / 1A，输出 RJ45 8P 与 RJ14 6P，兼容 0–10V / PWM。温湿度传感器为可选配件，需单独购买。认证：CE / FCC。",
    specsRu: [["Каналы", "До 4 независимых"], ["Питание", "DC 12 В / 1 А"], ["Выходы", "RJ45 8P + RJ14 6P"], ["Управление", "APP · 0–10 В / PWM"], ["Функции", "Таймер · димминг · пресеты спектра"], ["Датчик", "Температура / влажность, опция"], ["Сертификации", "CE · FCC"]],
    specsZh: [["通道", "最多 4 个独立通道"], ["供电", "DC 12V / 1A"], ["输出", "RJ45 8P + RJ14 6P"], ["控制", "APP · 0–10V / PWM"], ["功能", "定时 · 调光 · 光谱预设"], ["传感器", "温湿度传感器，选配"], ["认证", "CE · FCC"]]
  },
  {
    id: "fan-01", category: "ventilation", brand: "D&Z Horti Selection", model: "Клипсовый вентилятор", modelZh: "夹持式循环风扇", badge: "", power: "10 Вт", spectrum: "330 CFM", eac: false, featured: false, image: "assets/products/clip-fan.webp",
    shortRu: "Тихий EC-вентилятор с креплением на стойку, десятью скоростями и расходом 330 CFM.",
    shortZh: "静音 EC 无刷电机，支持杆件夹持安装和十档调速，风量 330 CFM。",
    descRu: "Тихий клипсовый вентилятор с долговечным EC-бесщёточным двигателем. Десять скоростей для разных стадий роста, три положения потока и крепление на стойку. Диаметр 6 дюймов; мощность 10 Вт; скорость 2500 об/мин; воздушный поток 330 CFM; уровень шума <35 дБА. Питание 100–240 В, 50/60 Гц. Комплектуется креплением и пультом в зависимости от исполнения.",
    descZh: "采用长寿命 EC 无刷电机的静音夹持风扇，提供十档转速和三种风向角度，可夹装在种植帐篷杆件上。规格：直径 6 英寸，功率 10W，转速 2500rpm，风量 330CFM，噪音 <35dBA，供电 100–240V / 50–60Hz。随货附夹持支架，遥控器视具体版本配置。",
    specsRu: [["Диаметр", "6 дюймов"], ["Мощность", "10 Вт"], ["Воздушный поток", "330 CFM"], ["Скорость", "2500 об/мин · 10 режимов"], ["Шум", "<35 дБА"], ["Напряжение", "100–240 В · 50/60 Гц"], ["Крепление", "Стойка 0,6–1,2 дюйма"]],
    specsZh: [["直径", "6 英寸"], ["功率", "10W"], ["风量", "330CFM"], ["转速", "2500rpm · 10 档"], ["噪音", "<35dBA"], ["电压", "100–240V · 50–60Hz"], ["夹持范围", "0.6–1.2 英寸杆件"]]
  },
  {
    id: "fan-02", category: "ventilation", brand: "D&Z Horti Selection", model: "Канальный вентилятор", modelZh: "管道风机", badge: "", power: "По модели", spectrum: "Канальный", eac: false, featured: false, image: "assets/products/inline-fan.webp",
    shortRu: "Канальный вентилятор для вентиляции и фильтрации гроутента. Диаметр и воздушный поток — по модели.",
    shortZh: "用于种植帐篷通风与过滤系统的管道风机，直径和风量按具体型号确认。",
    descRu: "Канальный вентилятор для организации притока и вытяжки в гроутенте и фильтрационной системе. Компоновка включает входной и выходной монтажные фланцы, лопасти, EC-двигатель и клеммную коробку. Мощность, диаметр, воздушный поток и уровень шума подтверждаются по выбранной модели перед оформлением заказа.",
    descZh: "用于种植帐篷进排气及过滤系统的管道风机，结构包含进风法兰、出风法兰、叶片、EC 电机和接线盒。具体功率、直径、风量和噪音按所选型号确认，报价前由业务员核对。",
    specsRu: [["Тип", "Канальный вентилятор"], ["Компоновка", "Фланцы · лопасти · EC-мотор · клеммная коробка"], ["Мощность", "По выбранной модели"], ["Диаметр", "По выбранной модели"], ["Воздушный поток", "По выбранной модели"], ["Напряжение", "Уточняется перед заказом"]],
    specsZh: [["类型", "管道风机"], ["结构", "法兰 · 叶片 · EC 电机 · 接线盒"], ["功率", "按型号确认"], ["直径", "按型号确认"], ["风量", "按型号确认"], ["电压", "下单前确认"]]
  },
  {
    id: "co2-01", category: "co2", brand: "Barbara Selection", model: "Регулятор давления CO₂", modelZh: "CO₂ 压力调节器", badge: "", power: "120 В", spectrum: "5–15 scf/ч", eac: false, featured: false, image: "assets/products/co2-regulator.webp",
    shortRu: "Регулятор с точным расходомером 5–15 scf/ч, соленоидным клапаном и шлангом 3,7 м.",
    shortZh: "配备 5–15 scf/h 精密流量计、电磁阀和 3.7 米 CO₂ 供气管。",
    descRu: "Регулятор давления для систем подачи CO₂. Совместим с CO₂-контроллерами Barbara и таймерами на 120 В. Точный расходомер 5–15 scf/ч, соленоидный клапан, 12-футовый шланг, два пластиковых уплотнителя и безмасляный манометр. Питание от заземлённой сети 120 В. Для работы в сети 220–240 В необходимо подтвердить исполнение или использовать преобразователь.",
    descZh: "用于 CO₂ 供给系统的压力调节器，可搭配 Barbara CO₂ 控制器或 120V 定时器。配备 5–15 scf/h 精密流量计、电磁阀、12 英尺供气管、两个塑料密封垫和无油压力表。输入为 120V 接地电源；在 220–240V 电网使用前，需确认版本或配置变压器。",
    specsRu: [["Расход", "5–15 scf/ч"], ["Питание", "120 В"], ["Клапан", "Соленоидный"], ["Шланг", "12 футов / 3,7 м"], ["Комплект", "Два уплотнителя"], ["Манометр", "Безмасляный"], ["Совместимость", "CO₂-контроллеры / таймеры 120 В"]],
    specsZh: [["流量", "5–15 scf/h"], ["供电", "120V"], ["阀门", "电磁阀"], ["供气管", "12 英尺 / 3.7m"], ["配件", "两个密封垫"], ["压力表", "无油式"], ["兼容", "120V CO₂ 控制器 / 定时器"]]
  },
  {
    id: "co2-02", category: "co2", brand: "Barbara Selection", model: "PPM-B1 CO₂-контроллер", modelZh: "PPM-B1 CO₂ 控制器", badge: "", power: "120 В / 14,5 А", spectrum: "CO₂ / PPM", eac: false, featured: false, image: "assets/products/co2-controller.webp",
    shortRu: "Контроллер CO₂ с датчиком PPM, фотоячейкой и автоматическим отключением нагрузки ночью.",
    shortZh: "CO₂ 控制器，内置 PPM 传感器和光敏元件，夜间自动关闭负载输出。",
    descRu: "PPM-B1 управляет подачей CO₂ по настраиваемому уставному значению. Датчик Amphenol, фотоячейка день/ночь, функции повышения и снижения CO₂, фиксированная мёртвая зона 50 PPM и калибровка 400 PPM. Максимальная нагрузка 14,5 А при 120 В / 60 Гц; датчик 4,5 м; 130 × 120 × 50 мм; IP20, только для помещения. Для сети 220–240 В требуется подтвердить исполнение или преобразователь.",
    descZh: "PPM-B1 根据可设定的 CO₂ 目标浓度自动控制供给，采用 Amphenol CO₂ 传感器和昼夜光敏元件，夜间自动关闭负载。支持 CO₂ 提升与降低模式，死区 50PPM，校准点 400PPM。最大负载 14.5A @ 120V / 60Hz，传感器线长 4.5m，尺寸 130 × 120 × 50mm，IP20，仅限室内使用。接入 220–240V 前需确认版本或配置变压器。",
    specsRu: [["Нагрузка", "14,5 А макс. · 120 В / 60 Гц"], ["Датчик", "Amphenol CO₂ · кабель 4,5 м"], ["Уставка по умолчанию", "1000 PPM"], ["Мёртвая зона", "50 PPM"], ["Калибровка", "400 PPM"], ["Габариты / вес", "130 × 120 × 50 мм · 1 кг"], ["Защита / применение", "IP20 · только помещение"]],
    specsZh: [["负载", "最大 14.5A · 120V / 60Hz"], ["传感器", "Amphenol CO₂ · 线长 4.5m"], ["默认设定", "1000PPM"], ["死区", "50PPM"], ["校准", "400PPM"], ["尺寸 / 重量", "130 × 120 × 50mm · 1kg"], ["防护 / 环境", "IP20 · 仅限室内"]]
  }
];

const greatpharProducts = [
  {
    id: "greatphar-gp600pro", category: "greatphar", brand: "Greatphar", model: "GP-600pro", badge: "", power: "600 Вт", spectrum: "465 / 660 / 730 нм", eac: true, featured: false, image: "assets/products/greatphar-gp600pro.webp",
    shortRu: "Профессиональный светильник 600 Вт с PPF 2100 мкмоль/с, внешним драйвером и IP65.",
    shortZh: "600W 专业温室补光灯，PPF 2100 μmol/s，外置电源，IP65 防护。",
    descRu: "GP-600pro — профессиональный светильник для гидропоники и теплиц. Внешний драйвер, регулировка 0–10 В и Bluetooth, одно- или двухканальное исполнение. Спектр канала 1: 465 + 660 + 730 нм; канал 2 (опция): 730 нм. PPF 2100 мкмоль/с; эффективность ≥3,5 мкмоль/Дж; угол 135° × 110°; вход 200–480 В; IP65; ресурс Q90 > 36 000 часов; гарантия 5 лет. Сертификации CE / RoHS / EAC.",
    descZh: "GP-600pro 是面向水培和温室的专业植物补光灯，采用外置电源，支持 0–10V 调光和蓝牙控制，可选单通道或双通道版本。通道 1 光谱为 465 + 660 + 730nm，通道 2（选配）为 730nm。PPF 2100 μmol/s，光效 ≥3.5 μmol/J，配光角度 135° × 110°，输入 200–480V，IP65，Q90 寿命 >36,000 小时，质保 5 年。认证：CE / RoHS / EAC。",
    specsRu: [["Мощность", "600 Вт"], ["PPF / эффективность", "2100 мкмоль/с · ≥3,5 мкмоль/Дж"], ["Напряжение", "200–480 В · 50/60 Гц"], ["Каналы", "1 или 2"], ["Спектр", "465 + 660 + 730 нм · опция 730 нм"], ["Управление", "0–10 В · Bluetooth"], ["Габариты / вес", "322 × 332,2 × 93,3 мм · 11 кг"], ["Защита / гарантия", "IP65 · 5 лет"], ["Сертификации", "CE · RoHS · EAC"]],
    specsZh: [["功率", "600W"], ["PPF / 光效", "2100 μmol/s · ≥3.5 μmol/J"], ["电压", "200–480V · 50–60Hz"], ["通道", "1 或 2 通道"], ["光谱", "465 + 660 + 730nm · 可选 730nm"], ["控制", "0–10V · 蓝牙"], ["尺寸 / 净重", "322 × 332.2 × 93.3mm · 11kg"], ["防护 / 质保", "IP65 · 5 年"], ["认证", "CE · RoHS · EAC"]]
  },
  {
    id: "greatphar-gp1000pro", category: "greatphar", brand: "Greatphar", model: "GP-1000pro", badge: "", power: "1000 Вт", spectrum: "465 / 660 / 730 нм", eac: true, featured: false, image: "assets/products/greatphar-gp1000pro.webp",
    shortRu: "Профессиональный светильник 1000 Вт с PPF 3500 мкмоль/с, внешним драйвером и IP65.",
    shortZh: "1000W 专业温室补光灯，PPF 3500 μmol/s，外置电源，IP65 防护。",
    descRu: "GP-1000pro — профессиональный светильник для гидропоники и теплиц. Внешний драйвер, регулировка 0–10 В и Bluetooth, одно- или двухканальное исполнение. Спектр канала 1: 465 + 660 + 730 нм; канал 2 (опция): 730 нм. PPF 3500 мкмоль/с; эффективность ≥3,5 мкмоль/Дж; угол 135° × 110°; вход 200–480 В; IP65; ресурс Q90 > 36 000 часов; гарантия 5 лет. Сертификации CE / RoHS / EAC.",
    descZh: "GP-1000pro 是面向水培和温室的专业植物补光灯，采用外置电源，支持 0–10V 调光和蓝牙控制，可选单通道或双通道版本。通道 1 光谱为 465 + 660 + 730nm，通道 2（选配）为 730nm。PPF 3500 μmol/s，光效 ≥3.5 μmol/J，配光角度 135° × 110°，输入 200–480V，IP65，Q90 寿命 >36,000 小时，质保 5 年。认证：CE / RoHS / EAC。",
    specsRu: [["Мощность", "1000 Вт"], ["PPF / эффективность", "3500 мкмоль/с · ≥3,5 мкмоль/Дж"], ["Напряжение", "200–480 В · 50/60 Гц"], ["Каналы", "1 или 2"], ["Спектр", "465 + 660 + 730 нм · опция 730 нм"], ["Управление", "0–10 В · Bluetooth"], ["Габариты / вес", "614,5 × 332,2 × 93,3 мм · 18 кг"], ["Защита / гарантия", "IP65 · 5 лет"], ["Сертификации", "CE · RoHS · EAC"]],
    specsZh: [["功率", "1000W"], ["PPF / 光效", "3500 μmol/s · ≥3.5 μmol/J"], ["电压", "200–480V · 50–60Hz"], ["通道", "1 或 2 通道"], ["光谱", "465 + 660 + 730nm · 可选 730nm"], ["控制", "0–10V · 蓝牙"], ["尺寸 / 净重", "614.5 × 332.2 × 93.3mm · 18kg"], ["防护 / 质保", "IP65 · 5 年"], ["认证", "CE · RoHS · EAC"]]
  }
];
const allProducts = [...products, ...greatpharProducts];

const initialLang = new URLSearchParams(location.search).get("lang");
const state = {
  lang: initialLang === "zh" ? "zh" : initialLang === "ru" ? "ru" : (localStorage.getItem("dz_horti_lang") || "ru"),
  route: getRoute(),
  filter: "all",
  search: "",
  quote: new Set(JSON.parse(localStorage.getItem("dz_horti_quote") || "[]")),
  modal: null,
  menu: false,
};

function getRoute() {
  const raw = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ["home", "catalog", "trolmaster", "greatphar", "wholesale", "delivery", "contact"].includes(raw) ? raw : "home";
}

function t(key) {
  return dict[state.lang][key] ?? key;
}

function navT(key) {
  return dict[state.lang].nav[key];
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[ch]));
}

function modelText(product) {
  return state.lang === "zh" && product.modelZh ? product.modelZh : product.model;
}

function productDescription(product) {
  if (product.descRu) return state.lang === "ru" ? product.descRu : product.descZh;
  return t(product.descKey);
}

function productShortDescription(product) {
  if (product.shortRu) return state.lang === "ru" ? product.shortRu : product.shortZh;
  return productDescription(product);
}

function productSpecs(product) {
  if (product.specsRu) return state.lang === "ru" ? product.specsRu : product.specsZh;
  return state.lang === "ru"
    ? [["Мощность", product.power], ["Спектр / серия", product.spectrum], ["Напряжение", product.placeholder ? "Уточняется" : "220–240 В"], ["Документы", product.eac ? "EAC" : "По запросу"]]
    : [["功率", product.power], ["光谱 / 系列", product.spectrum], ["电压", product.placeholder ? "待确认" : "220–240 V"], ["文件", product.eac ? "EAC" : "按需提供"]];
}

function waLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function productMessage(product) {
  return state.lang === "ru"
    ? `Здравствуйте! Интересует ${product.brand} ${modelText(product)}. Прошу прислать оптовую цену, наличие и условия поставки со склада в Москве.`
    : `你好！我想咨询 ${product.brand} ${modelText(product)}，请提供批发价、莫斯科仓库存和供货条件。`;
}

function quoteMessage() {
  const list = [...state.quote].map(id => allProducts.find(p => p.id === id)).filter(Boolean);
  if (state.lang === "ru") {
    return `Здравствуйте! Прошу прислать КП для гроушопа на следующие позиции:\n\n${list.map((p, i) => `${i + 1}. ${p.brand} ${modelText(p)}`).join("\n")}\n\nГород: \nНазвание магазина: `;
  }
  return `你好！请为以下产品提供批发报价：\n\n${list.map((p, i) => `${i + 1}. ${p.brand} ${modelText(p)}`).join("\n")}\n\n城市：\n门店名称：`;
}

function icon(name, size = 20) {
  return icons[name] || icons.box;
}

function productArt(category) {
  if (category === "lighting") {
    return `<svg viewBox="0 0 260 180" fill="none" aria-hidden="true"><path d="M68 18v28M192 18v28" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="34" y="46" width="192" height="86" rx="18" fill="currentColor" opacity=".08"/><rect x="34" y="46" width="192" height="86" rx="18" stroke="currentColor" stroke-width="3"/><rect x="52" y="64" width="156" height="50" rx="10" fill="currentColor" opacity=".12"/>${[0,1,2,3,4,5].map(i => `<circle cx="${72 + i * 23}" cy="89" r="6" fill="currentColor" opacity=".55"/>`).join("")}<path d="M76 150h108M92 160h76" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/></svg>`;
  }
  if (category === "climate") {
    return `<svg viewBox="0 0 260 180" fill="none" aria-hidden="true"><rect x="64" y="24" width="132" height="132" rx="22" fill="currentColor" opacity=".07"/><rect x="64" y="24" width="132" height="132" rx="22" stroke="currentColor" stroke-width="3"/><rect x="82" y="44" width="96" height="42" rx="8" fill="currentColor" opacity=".13"/><path d="M96 58h34M96 70h54" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".6"/><circle cx="104" cy="116" r="12" stroke="currentColor" stroke-width="3"/><circle cx="156" cy="116" r="12" stroke="currentColor" stroke-width="3"/><path d="M104 104v8M156 104v8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
  }
  if (category === "ventilation") {
    return `<svg viewBox="0 0 260 180" fill="none" aria-hidden="true"><rect x="54" y="24" width="152" height="132" rx="24" fill="currentColor" opacity=".07"/><rect x="54" y="24" width="152" height="132" rx="24" stroke="currentColor" stroke-width="3"/><circle cx="130" cy="90" r="42" stroke="currentColor" stroke-width="3"/><circle cx="130" cy="90" r="8" fill="currentColor" opacity=".5"/><path d="M130 82c-20-28-4-43 10-36 14 7 7 25-10 36ZM138 90c28-20 43-4 36 10-7 14-25 7-36-10ZM130 98c20 28 4 43-10 36-14-7-7-25 10-36ZM122 90c-28 20-43 4-36-10 7-14 25-7 36 10Z" fill="currentColor" opacity=".28"/></svg>`;
  }
  return `<svg viewBox="0 0 260 180" fill="none" aria-hidden="true"><rect x="92" y="42" width="76" height="114" rx="28" fill="currentColor" opacity=".07"/><rect x="92" y="42" width="76" height="114" rx="28" stroke="currentColor" stroke-width="3"/><path d="M112 42V26h36v16" stroke="currentColor" stroke-width="3"/><circle cx="130" cy="76" r="16" stroke="currentColor" stroke-width="3"/><path d="M130 68v10l7 4M112 112h36M112 126h24" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
}

function heroArt() {
  return `<svg viewBox="0 0 620 520" fill="none" aria-hidden="true">
    <defs><linearGradient id="tent" x1="160" y1="90" x2="470" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="#294c38"/><stop offset="1" stop-color="#13271c"/></linearGradient><linearGradient id="bar" x1="220" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#05DA54"/><stop offset="1" stop-color="#9affbd"/></linearGradient></defs>
    <ellipse cx="315" cy="464" rx="230" ry="30" fill="#000" opacity=".25"/>
    <path d="M142 442V188L315 82l173 106v254H142Z" fill="url(#tent)" stroke="#6b8c76" stroke-width="2"/>
    <path d="M142 188h346M315 82v360M204 154v288M426 154v288" stroke="#779682" stroke-width="1.5" opacity=".45"/>
    <path d="M315 82 142 188v254M315 82l173 106v254" stroke="#9ab6a3" stroke-width="2" opacity=".6"/>
    <rect x="206" y="158" width="218" height="12" rx="6" fill="url(#bar)"/>
    <rect x="206" y="248" width="218" height="10" rx="5" fill="url(#bar)" opacity=".8"/>
    <path d="M206 170 160 360h90l-44-190ZM426 170l46 190h-90l44-190Z" fill="#05DA54" opacity=".08"/>
    <path d="M232 430v-72M270 430v-58M360 430v-58M398 430v-72" stroke="#7ca088" stroke-width="3"/>
    <path d="M232 376c-28-8-38-34-24-52 22 2 34 26 24 52ZM270 388c-30-4-44-30-32-50 24 0 39 22 32 50ZM360 388c30-4 44-30 32-50-24 0-39 22-32 50ZM398 376c28-8 38-34 24-52-22 2-34 26-24 52Z" fill="#05DA54" opacity=".55"/>
    <rect x="276" y="330" width="78" height="100" rx="8" fill="#0a140e" stroke="#57715f" stroke-width="2"/>
    <rect x="288" y="344" width="54" height="30" rx="5" fill="#05DA54" opacity=".18"/>
    <path d="M296 354h28M296 363h18" stroke="#05DA54" stroke-width="2" stroke-linecap="round"/>
    <circle cx="315" cy="398" r="9" stroke="#6d8a77" stroke-width="2"/>
    <path d="M107 442h416" stroke="#6d8a77" stroke-width="2" opacity=".5"/>
  </svg>`;
}

function headerHTML() {
  const links = ["catalog", "trolmaster", "greatphar", "wholesale", "delivery", "contact"];
  return `<header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#/home" aria-label="D&Z Horti">
        <img class="brand-logo" src="assets/brand/dz-horti-logo.png" alt="D&Z Horti" width="42" height="48">
      </a>
      <nav class="main-nav ${state.menu ? "open" : ""}" aria-label="Main navigation">
        ${links.map(key => `<a class="nav-link ${state.route === key ? "active" : ""}" href="#/${key}">${navT(key)}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <div class="lang-switch" aria-label="Language">
          <button class="lang-btn ${state.lang === "ru" ? "active" : ""}" data-lang="ru">RU</button>
          <button class="lang-btn ${state.lang === "zh" ? "active" : ""}" data-lang="zh">中文</button>
        </div>
        <button class="icon-btn" data-open-login aria-label="${t("partnerAccess")}">${icon("user")}</button>
        <button class="icon-btn" data-open-quote aria-label="${t("quoteTitle")}">${icon("bag")}<span class="quote-count" style="${state.quote.size ? "" : "display:none"}">${state.quote.size}</span></button>
        <a class="header-wa" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Интересует сотрудничество с D&Z Horti." : "你好！我想了解 D&Z Horti 的合作。")}" target="_blank" rel="noopener">${icon("whatsapp")}<span>${t("headerWa")}</span></a>
        <button class="icon-btn menu-btn" data-menu aria-label="Menu">${icon(state.menu ? "close" : "menu")}</button>
      </div>
    </div>
  </header>`;
}

function topbarHTML() {
  return `<div class="topbar"><div class="container topbar-inner"><div class="topbar-group"><span class="topbar-item"><i class="topbar-dot"></i>${t("topbar")}</span><span class="topbar-item optional">${t("topbarNote")}</span></div><div class="topbar-group"><a class="topbar-item" href="${waLink(WA2, state.lang === "ru" ? "Здравствуйте! Пишу по сайту D&Z Horti." : "你好！我通过 D&Z Horti 网站咨询。")}" target="_blank" rel="noopener">+7 985 287-86-65</a></div></div></div>`;
}

function footerHTML() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div class="footer-brand"><a class="brand" href="#/home"><img class="brand-logo footer-logo" src="assets/brand/dz-horti-logo.png" alt="D&Z Horti" width="50" height="57"></a><p>${t("footerDesc")}</p></div>
      <div class="footer-col"><h4>${t("footerCatalog")}</h4><a href="#/catalog">${navT("catalog")}</a><a href="#/catalog" data-filter-link="lighting">${t("catLighting")}</a><a href="#/catalog" data-filter-link="climate">${t("catClimate")}</a><a href="#/catalog" data-filter-link="ventilation">${t("catVentilation")}</a></div>
      <div class="footer-col"><h4>${t("footerCompany")}</h4><a href="#/trolmaster">TrolMaster</a><a href="#/greatphar">Greatphar</a><a href="#/wholesale">${navT("wholesale")}</a><a href="#/delivery">${navT("delivery")}</a><a href="#/contact">${navT("contact")}</a></div>
      <div class="footer-col footer-contact"><h4>${t("footerContact")}</h4><a href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Пишу с сайта D&Z Horti." : "你好！我通过 D&Z Horti 网站咨询。")}" target="_blank" rel="noopener">WhatsApp +7 985 927-85-95</a><a href="${waLink(WA2, state.lang === "ru" ? "Здравствуйте! Пишу с сайта D&Z Horti." : "你好！我通过 D&Z Horti 网站咨询。")}" target="_blank" rel="noopener">WhatsApp +7 985 285-87-65</a><span style="color:rgba(255,255,255,.42);font-size:11px">${t("footerNote")}</span></div>
    </div>
    <div class="footer-bottom"><span>${t("footerRights")}</span><span>${icon("pin", 13)} Москва · Россия</span></div>
  </div></footer>`;
}

function quoteBarHTML() {
  if (!state.quote.size) return "";
  return `<div class="quote-bar visible" role="region" aria-label="${t("quoteTitle")}">
    <div class="quote-bar-info"><div class="quote-bar-icon">${icon("bag")}</div><div><strong>${t("quoteTitle")}: ${state.quote.size}</strong><span>${t("quoteDesc")}</span></div></div>
    <button class="btn btn-green btn-sm" data-open-quote>${t("quoteSend")} ${icon("arrow", 15)}</button>
  </div>`;
}

function trustHTML() {
  const items = [
    ["pin", "trust1", "trust1s"],
    ["box", "trust2", "trust2s"],
    ["shield", "trust3", "trust3s"],
    ["truck", "trust4", "trust4s"],
  ];
  return `<div class="trust-strip">${items.map(([ic, k, s]) => `<div class="trust-item"><div class="trust-icon">${icon(ic)}</div><div><strong>${t(k)}</strong><span>${t(s)}</span></div></div>`).join("")}</div>`;
}

function pillarsHTML() {
  const items = [
    ["layers", "pillar1", "pillar1p"],
    ["pin", "pillar2", "pillar2p"],
    ["refresh", "pillar3", "pillar3p"],
    ["box", "pillar4", "pillar4p"],
  ];
  return `<section class="section"><div class="container">
    <div class="section-head"><div><div class="section-kicker">${t("pillarsKicker")}</div><h2 class="section-title">${t("pillarsTitle")}</h2></div><p class="section-desc">${t("pillarsDesc")}</p></div>
    <div class="pillar-grid">${items.map(([ic, k, p], i) => `<article class="pillar-card"><span class="pillar-num">0${i + 1}</span><div class="pillar-icon">${icon(ic, 23)}</div><h3>${t(k)}</h3><p>${t(p)}</p></article>`).join("")}</div>
  </div></section>`;
}

function categoriesHTML() {
  const cats = [
    ["lighting", "light", "catLighting", "catLightingCount"],
    ["climate", "climate", "catClimate", "catClimateCount"],
    ["ventilation", "fan", "catVentilation", "catVentilationCount"],
    ["irrigation", "water", "catIrrigation", "catIrrigationCount"],
    ["co2", "co2", "catCo2", "catCo2Count"],
    ["trolmaster", "trol", "catTrol", "catTrolCount"],
    ["greatphar", "light", "catGreatphar", "catGreatpharCount"],
  ];
  const thumbs = {
    lighting: "assets/products/dz18-800-uv.webp",
    climate: "assets/products/controller-01.webp",
    ventilation: "assets/products/clip-fan.webp",
    co2: "assets/products/co2-regulator.webp",
    greatphar: "assets/products/greatphar-gp600pro.webp"
  };
  return `<section class="section section-soft"><div class="container">
    <div class="section-head"><div><div class="section-kicker">${t("categoriesKicker")}</div><h2 class="section-title">${t("categoriesTitle")}</h2></div><p class="section-desc">${t("categoriesDesc")}</p></div>
    <div class="category-grid">${cats.map(([key, ic, title, count]) => {
      const href = key === "trolmaster" ? "#/trolmaster" : key === "greatphar" ? "#/greatphar" : key === "irrigation" ? "#/contact" : `#/catalog`;
      const thumb = thumbs[key] ? `<img src="${thumbs[key]}" alt="" loading="lazy">` : icon(ic, 34);
      return `<a class="category-card" href="${href}" ${["lighting","climate","ventilation","co2"].includes(key) ? `data-filter-link="${key}"` : ""}><div class="category-thumb">${thumb}</div><div class="category-info"><h3>${t(title)}</h3><div class="category-meta"><span class="category-count">${t(count)}</span><span class="category-arrow">${icon("arrow", 17)}</span></div></div></a>`;
    }).join("")}</div>
  </div></section>`;
}

function productCardHTML(p) {
  const added = state.quote.has(p.id);
  const badgeKey = p.badge === "hot" ? "badgeHot" : p.badge === "hit" ? "badgeHit" : p.badge === "new" ? "badgeNew" : "badgeSoon";
  return `<article class="product-card ${p.placeholder && !p.image ? "is-placeholder" : ""}">
    <div class="product-visual">${p.image ? `<img src="${p.image}" alt="${esc(modelText(p))}" loading="lazy">` : productArt(p.category)}${p.badge ? `<span class="product-badge ${p.badge === "soon" ? "gray" : ["new", "hot"].includes(p.badge) ? "orange" : ""}">${t(badgeKey)}</span>` : ""}${p.placeholder && !p.image ? `<span class="photo-soon">${t("photoSoon")}</span>` : ""}</div>
    <div class="product-body">
      <span class="product-brand">${esc(p.brand)}</span>
      <h3 class="product-title">${esc(modelText(p))}</h3>
      <p class="product-short">${productShortDescription(p)}</p>
      <div class="product-specs"><span class="spec-pill">${esc(p.power)}</span><span class="spec-pill">${esc(p.spectrum)}</span></div>
      <div class="product-bottom">
        <div class="price-request"><strong>${t("priceRequest")}</strong>${p.eac ? `<span class="eac-mini">${icon("shield", 12)} EAC</span>` : ""}</div>
        <div class="product-actions"><button class="btn btn-dark" data-product="${p.id}">${t("details")}</button><a class="wa-mini" href="${waLink(WA1, productMessage(p))}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp", 17)}</a></div>
        <button class="btn btn-outline btn-sm btn-block" data-quote="${p.id}" style="margin-top:8px">${icon(added ? "check" : "bag", 14)} ${added ? t("addedQuote") : t("addQuote")}</button>
      </div>
    </div>
  </article>`;
}

function featuredHTML() {
  return `<section class="section"><div class="container">
    <div class="section-head"><div><div class="section-kicker">${t("featuredKicker")}</div><h2 class="section-title">${t("featuredTitle")}</h2><p class="section-desc">${t("featuredDesc")}</p></div><a class="text-link" href="#/catalog">${t("allProducts")} ${icon("arrow")}</a></div>
    <div class="product-grid">${products.filter(p => p.featured).slice(0, 4).map(productCardHTML).join("")}</div>
  </div></section>`;
}

function trolBannerHTML() {
  return `<section class="section section-soft"><div class="container"><div class="trol-banner">
    <div><div class="trol-logo">Trol<span>Master</span></div><div class="distributor-badge">${icon("shield", 13)} ${t("trolPageKicker")}</div><h2>${t("trolTitle")}</h2><p>${t("trolDesc")}</p><div class="trol-actions"><a class="btn btn-green" href="#/trolmaster">${t("trolCta1")} ${icon("arrow", 16)}</a><a class="btn btn-ghost-light" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Прошу прислать актуальный каталог TrolMaster и оптовые условия." : "你好！请发送 TrolMaster 最新目录和批发合作条件。")}" target="_blank" rel="noopener">${t("trolCta2")}</a></div></div>
    <div class="trol-systems">${[["trol", "trolSys1", "trolSys1s"], ["climate", "trolSys2", "trolSys2s"], ["water", "trolSys3", "trolSys3s"]].map(([ic, k, s]) => `<div class="trol-system"><div class="trol-system-icon">${icon(ic)}</div><div><strong>${t(k)}</strong><span>${t(s)}</span></div></div>`).join("")}</div>
  </div></div></section>`;
}

function greatpharBannerHTML() {
  return `<section class="section" style="padding-top:0"><div class="container"><div class="greatphar-banner">
    <div><img class="greatphar-logo" src="assets/brand/greatphar-logo.png" alt="Greatphar" width="220" height="28"><div class="section-kicker" style="color:var(--green)">${t("greatKicker")}</div><h2 class="section-title">${t("greatTitle")}</h2><p class="section-desc">${t("greatDesc")}</p><div class="hero-actions" style="margin-top:24px"><a class="btn btn-dark" href="#/greatphar">${t("greatCta")} ${icon("arrow", 16)}</a><a class="btn btn-outline" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Прошу прислать каталог Greatphar и условия для проекта." : "你好！请发送 Greatphar 产品目录和项目合作条件。")}" target="_blank" rel="noopener">${t("greatCta2")}</a></div></div>
    <div class="greatphar-visual">${[["light", "LED", "Greenhouse"], ["layers", "Scale", "Commercial"], ["shield", "Support", "Project"]].map(([ic, a, b]) => `<div class="greatphar-mini">${icon(ic, 26)}<div><strong>${a}</strong><span>${b}</span></div></div>`).join("")}</div>
  </div></div></section>`;
}

function stepsHTML() {
  return `<section class="section"><div class="container">
    <div class="section-head"><div><div class="section-kicker">${t("howKicker")}</div><h2 class="section-title">${t("howTitle")}</h2></div><p class="section-desc">${t("howDesc")}</p></div>
    <div class="steps-grid">${[1,2,3,4].map(i => `<article class="step-card"><h3>${t("step" + i)}</h3><p>${t("step" + i + "p")}</p></article>`).join("")}</div>
  </div></section>`;
}

function wholesaleHomeHTML() {
  const items = [1,2,3,4,5,6];
  return `<section class="section section-soft"><div class="container"><div class="split-feature">
    <div class="feature-panel">${heroArt()}</div>
    <div><div class="section-kicker">${t("wholesaleKicker")}</div><h2 class="section-title">${t("wholesaleTitle")}</h2><p class="section-desc">${t("wholesaleDesc")}</p><div class="check-list">${items.map(i => `<div class="check-item"><span class="check-icon">${icon("check", 13)}</span><div><strong>${t("whole" + i)}</strong><span>${t("whole" + i + "p")}</span></div></div>`).join("")}</div><a class="btn btn-dark" href="#/wholesale">${navT("wholesale")} ${icon("arrow", 16)}</a></div>
  </div></div></section>`;
}

function ctaHTML() {
  return `<section class="section" style="padding-top:0"><div class="container"><div class="cta-band"><div><h2>${t("ctaTitle")}</h2><p>${t("ctaDesc")}</p></div><div class="cta-actions"><a class="btn btn-dark" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Хочу обсудить первую поставку для гроушопа." : "你好！我想聊聊种植商店的第一批货。")}" target="_blank" rel="noopener">${icon("whatsapp", 17)} ${t("ctaBtn")}</a><a class="btn btn-light" href="#/catalog">${navT("catalog")}</a></div></div></div></section>`;
}

function homeHTML() {
  return `<main>
    <section class="hero"><div class="container"><div class="hero-shell">
      <img class="hero-photo" src="assets/products/hero-family.webp" alt="${state.lang === "ru" ? "Гроутенты, освещение и контроллеры D&Z Horti" : "D&Z Horti 种植帐篷、灯具与控制器全家福"}" fetchpriority="high">
      <div class="hero-shade"></div>
      <div class="hero-content"><span class="eyebrow eyebrow-pill">${t("heroEyebrow")}</span><h1><span class="hero-brand">D&Z Horti</span> — ${state.lang === "ru" ? "комплексные решения для гроушопов: подберём, укомплектуем и доставим со склада в Москве." : "为种植商店提供一站式配套方案：选品、配套，并从莫斯科仓发货。"}</h1><p class="hero-sub">${t("heroSub")}</p><div class="hero-actions"><a class="btn btn-green" href="#/catalog">${t("heroCta1")} ${icon("arrow", 17)}</a><button class="btn btn-ghost-light" data-open-quote>${t("heroCta2")} ${icon("document", 16)}</button></div><div class="hero-note">${icon("shield", 14)} ${t("heroNote")}</div></div>
      <div class="hero-sticker"><div class="trust-icon" style="background:rgba(5,218,84,.16);color:#05DA54">${icon("pin")}</div><div><strong>${t("heroStickerTitle")}</strong><span>${t("heroStickerText")}</span></div></div>
    </div>${trustHTML()}</div></section>
    ${pillarsHTML()}${categoriesHTML()}${featuredHTML()}${trolBannerHTML()}${greatpharBannerHTML()}${stepsHTML()}${wholesaleHomeHTML()}${ctaHTML()}
  </main>`;
}

function filteredProducts() {
  const q = state.search.trim().toLowerCase();
  return products.filter(p => (state.filter === "all" || p.category === state.filter) && (!q || `${p.brand} ${p.model} ${p.modelZh || ""} ${p.category}`.toLowerCase().includes(q)));
}

function productGridHTML() {
  const list = filteredProducts();
  return list.length ? list.map(productCardHTML).join("") : `<div class="empty-state">${t("noResults")}</div>`;
}

function catalogHTML() {
  const filters = [["all", "filterAll"], ["lighting", "filterLighting"], ["climate", "filterClimate"], ["ventilation", "filterVentilation"], ["co2", "filterCo2"]];
  return `<main><section class="page-hero"><div class="container"><div class="page-hero-shell"><div class="breadcrumb"><button data-route="home">${navT("home")}</button>${icon("chevron", 12)}<span>${navT("catalog")}</span></div><div class="section-kicker">${t("catalogKicker")}</div><h1>${t("catalogTitle")}</h1><p>${t("catalogDesc")}</p></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="product-toolbar"><div class="filter-chips">${filters.map(([key, label]) => `<button class="chip ${state.filter === key ? "active" : ""}" data-filter="${key}">${t(label)}</button>`).join("")}</div><label class="search-box">${icon("search")}<input id="product-search" type="search" value="${esc(state.search)}" placeholder="${t("searchPlaceholder")}" aria-label="${t("searchPlaceholder")}" /></label></div><div class="product-grid" id="product-grid">${productGridHTML()}</div></div></section>${ctaHTML()}
  </main>`;
}

function trolmasterHTML() {
  const systems = [
    ["climate", "hydroTitle", "hydroDesc", ["Контроллеры", "Модули", "Датчики"]],
    ["trol", "tentTitle", "tentDesc", ["Tent-X", "Климат", "Вентиляция"]],
    ["water", "aquaTitle", "aquaDesc", ["Полив", "Клапаны", "Теплицы"]],
  ];
  return `<main><section class="page-hero" style="padding-bottom:0"><div class="container"><div class="trol-hero"><div class="trol-hero-grid"><div><div class="trol-logo">Trol<span>Master</span></div><div class="distributor-badge">${icon("shield", 13)} ${t("trolPageKicker")}</div><h1>${t("trolPageTitle")}</h1><p>${t("trolPageDesc")}</p><div class="trol-actions"><a class="btn btn-green" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Прошу прислать актуальный каталог TrolMaster и помочь с подбором системы." : "你好！请发送 TrolMaster 最新目录，并协助选择系统方案。")}" target="_blank" rel="noopener">${t("trolPageCta")} ${icon("arrow", 16)}</a><a class="btn btn-ghost-light" href="#/catalog">${navT("catalog")}</a></div></div><div class="trol-hero-visual">${[["trol", "Hydro-X", "Control"], ["climate", "Sensors", "Climate"], ["water", "Aqua-X", "Irrigation"], ["layers", "Modules", "Expand"]].map(([ic, a, b]) => `<div class="trol-mini">${icon(ic, 28)}<div><strong>${a}</strong><span>${b}</span></div></div>`).join("")}</div></div></div></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><div class="section-kicker">${t("systemsKicker")}</div><h2 class="section-title">${t("systemsTitle")}</h2></div><p class="section-desc">${t("systemsDesc")}</p></div><div class="system-grid">${systems.map(([ic, title, desc, tags]) => `<article class="system-card"><div class="system-icon">${icon(ic, 26)}</div><h3>${t(title)}</h3><p>${t(desc)}</p><div class="system-tags">${tags.map(tag => `<span class="spec-pill">${tag}</span>`).join("")}</div><a class="btn btn-outline btn-sm" href="${waLink(WA1, state.lang === "ru" ? `Здравствуйте! Интересует система TrolMaster ${t(title)}. Прошу помочь с подбором.` : `你好！我想咨询 TrolMaster ${t(title)} 系统，请协助选型。`)}" target="_blank" rel="noopener">${t("systemCta")} ${icon("arrow", 14)}</a></article>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div><div class="section-kicker">${t("supplyKicker")}</div><h2 class="section-title">${t("supplyTitle")}</h2></div></div><div class="supply-grid">${[1,2,3,4,5].map(i => `<div class="supply-item">${icon(["trol","layers","climate","refresh","box"][i-1], 24)}<strong>${t("supply" + i)}</strong><span>${t("supply" + i + "s")}</span></div>`).join("")}</div></div></section>
    <section class="section"><div class="container"><div class="split-feature"><div class="feature-panel" style="background:var(--orange-soft)">${heroArt()}</div><div><div class="section-kicker">D&Z Horti × TrolMaster</div><h2 class="section-title">${t("trolCompatTitle")}</h2><p class="section-desc">${t("trolCompatDesc")}</p><div class="check-list"><div class="check-item"><span class="check-icon">${icon("check", 13)}</span><div><strong>${state.lang === "ru" ? "Подбор под объект" : "按种植空间选型"}</strong><span>${state.lang === "ru" ? "Учитываем площадь, количество зон и сценарии работы." : "结合面积、分区数量和使用场景。"}</span></div></div><div class="check-item"><span class="check-icon">${icon("check", 13)}</span><div><strong>${state.lang === "ru" ? "Одна точка комплектации" : "一站配套"}</strong><span>${state.lang === "ru" ? "Светильники, контроль и аксессуары можно обсудить в одном запросе." : "灯具、控制和配件可以在同一次询价中确认。"}</span></div></div></div><a class="btn btn-dark" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Нужна консультация по совместимости TrolMaster и D&Z Horti." : "你好！我需要咨询 TrolMaster 与 D&Z Horti 的兼容配套。")}" target="_blank" rel="noopener">${t("headerWa")} ${icon("arrow", 16)}</a></div></div></div></section>${ctaHTML()}
  </main>`;
}

function greatpharHTML() {
  const scenarios = [1, 2, 3];
  const slots = greatpharProducts;
  const wa = waLink(WA1, state.lang === "ru" ? "Здравствуйте! Интересует проект LED-освещения теплицы Greatphar. Помогите, пожалуйста, с подбором." : "你好！我想咨询 Greatphar 蔬菜温室 LED 补光项目，请协助选型。");
  return `<main><section class="page-hero" style="padding-bottom:0"><div class="container"><div class="trol-hero greatphar-hero"><div class="trol-hero-grid"><div><img class="greatphar-logo" src="assets/brand/greatphar-logo.png" alt="Greatphar" width="220" height="28"><div class="distributor-badge">${icon("light", 13)} ${t("greatKicker")}</div><h1>${t("greatTitle")}</h1><p>${t("greatDesc")}</p><div class="trol-actions"><a class="btn btn-green" href="${wa}" target="_blank" rel="noopener">${t("greatCta")} ${icon("arrow", 16)}</a><a class="btn btn-ghost-light" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Прошу прислать актуальный каталог Greatphar." : "你好！请发送 Greatphar 最新产品目录。")}" target="_blank" rel="noopener">${t("greatCta2")}</a></div></div><div class="greatphar-visual">${[["light", "LED", "Greenhouse"], ["layers", "Scale", "Commercial"], ["shield", "Support", "Project"]].map(([ic, a, b]) => `<div class="greatphar-mini">${icon(ic, 26)}<div><strong>${a}</strong><span>${b}</span></div></div>`).join("")}</div></div></div></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><div class="section-kicker">${t("greatScenariosKicker")}</div><h2 class="section-title">${t("greatScenariosTitle")}</h2></div></div><div class="system-grid">${scenarios.map(i => `<article class="system-card"><div class="system-icon">${icon(["light", "water", "layers"][i - 1], 26)}</div><h3>${t("greatScenario" + i)}</h3><p>${t("greatScenario" + i + "p")}</p></article>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div><div class="section-kicker">${t("greatProductsKicker")}</div><h2 class="section-title">${t("greatProductsTitle")}</h2><p class="section-desc">${t("greatProductsDesc")}</p></div><a class="btn btn-dark" href="${wa}" target="_blank" rel="noopener">${t("greatCta2")} ${icon("arrow", 16)}</a></div><div class="product-grid">${slots.map(productCardHTML).join("")}</div><p class="form-note" style="margin-top:18px">${t("greatNote")}</p></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><div class="section-kicker">B2B · Greatphar</div><h2 class="section-title">${t("greatSpecsTitle")}</h2></div></div><div class="benefit-grid">${[1,2,3].map(i => `<article class="benefit-card">${icon(["layers", "trol", "climate"][i - 1], 26)}<h3>${t("greatSpec" + i)}</h3><p>${t("greatSpec" + i + "p")}</p></article>`).join("")}</div></div></section>${ctaHTML()}
  </main>`;
}

function wholesaleHTML() {
  return `<main><section class="page-hero"><div class="container"><div class="page-hero-shell"><div class="breadcrumb"><button data-route="home">${navT("home")}</button>${icon("chevron", 12)}<span>${navT("wholesale")}</span></div><div class="section-kicker">${t("wholesalePageKicker")}</div><h1>${t("wholesalePageTitle")}</h1><p>${t("wholesalePageDesc")}</p></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="benefit-grid">${[1,2,3,4,5,6].map(i => `<article class="benefit-card">${icon(["box","phone","layers","pin","shield","document"][i-1], 26)}<h3>${t("whole" + i)}</h3><p>${t("whole" + i + "p")}</p></article>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container"><div class="split-feature"><div><div class="section-kicker">B2B</div><h2 class="section-title">${t("formTitle")}</h2><p class="section-desc">${t("formDesc")}</p><div class="check-list"><div class="check-item"><span class="check-icon">${icon("check", 13)}</span><div><strong>${state.lang === "ru" ? "Без публичных цен" : "不公开价格"}</strong><span>${state.lang === "ru" ? "Прайс отправляется после проверки реквизитов." : "核实公司信息后单独发送价目表。"}</span></div></div><div class="check-item"><span class="check-icon">${icon("check", 13)}</span><div><strong>${state.lang === "ru" ? "Прямая связь" : "直接沟通"}</strong><span>${state.lang === "ru" ? "Менеджер продолжит диалог в WhatsApp." : "业务员会在 WhatsApp 中继续沟通。"}</span></div></div></div></div><form class="form-panel" id="wholesale-form"><div class="form-grid"><div class="field"><label>${t("formName")}</label><input name="name" required /></div><div class="field"><label>${t("formCompany")}</label><input name="company" required /></div><div class="field"><label>${t("formCity")}</label><input name="city" required /></div><div class="field"><label>${t("formInterest")}</label><select name="interest"><option>${t("catLighting")}</option><option>${t("catClimate")}</option><option>${t("catVentilation")}</option><option>${t("catCo2")}</option><option>TrolMaster</option><option>Greatphar</option><option>${state.lang === "ru" ? "Комплексное решение" : "整套方案"}</option></select></div><div class="field full"><label>${t("formMessage")}</label><textarea name="message" placeholder="${t("formPlaceholder")}"></textarea></div></div><button class="btn btn-green btn-block" type="submit" style="margin-top:16px">${icon("whatsapp", 17)} ${t("formSubmit")}</button><p class="form-note">${t("formNote")}</p></form></div></div></section>${ctaHTML()}
  </main>`;
}

function deliveryHTML() {
  const cards = [
    ["box", "delivery1", "delivery1p", [state.lang === "ru" ? "После подтверждения наличия" : "确认库存后", state.lang === "ru" ? "Согласование времени" : "协商提货时间"]],
    ["truck", "delivery2", "delivery2p", [state.lang === "ru" ? "Стоимость по заказу" : "按订单计算运费", state.lang === "ru" ? "Удобное окно доставки" : "确认配送时段"]],
    ["pin", "delivery3", "delivery3p", [state.lang === "ru" ? "Транспортная компания" : "物流公司发货", state.lang === "ru" ? "Документы по запросу" : "文件按需提供"]],
  ];
  return `<main><section class="page-hero"><div class="container"><div class="page-hero-shell"><div class="breadcrumb"><button data-route="home">${navT("home")}</button>${icon("chevron", 12)}<span>${navT("delivery")}</span></div><div class="section-kicker">${t("deliveryKicker")}</div><h1>${t("deliveryTitle")}</h1><p>${t("deliveryDesc")}</p></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="delivery-grid">${cards.map(([ic, k, p, list]) => `<article class="delivery-card"><div class="delivery-icon">${icon(ic, 25)}</div><h3>${t(k)}</h3><p>${t(p)}</p><ul>${list.map(x => `<li>${x}</li>`).join("")}</ul></article>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div><div class="section-kicker">${t("deliveryKicker")}</div><h2 class="section-title">${t("deliveryInfoTitle")}</h2></div></div><div class="info-table">${[1,2,3,4].map(i => `<div class="info-row"><div class="info-key">${t("deliveryRow" + i)}</div><div class="info-val">${t("deliveryRow" + i + "v")}</div></div>`).join("")}</div></div></section>${ctaHTML()}
  </main>`;
}

function contactHTML() {
  return `<main><section class="page-hero"><div class="container"><div class="page-hero-shell"><div class="breadcrumb"><button data-route="home">${navT("home")}</button>${icon("chevron", 12)}<span>${navT("contact")}</span></div><div class="section-kicker">${t("contactKicker")}</div><h1>${t("contactTitle")}</h1><p>${t("contactDesc")}</p></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="contact-grid"><div class="contact-card"><h2>WhatsApp</h2><p>${t("contactDesc")}</p><a class="wa-contact" href="${waLink(WA1, state.lang === "ru" ? "Здравствуйте! Пишу с сайта D&Z Horti. Интересует сотрудничество." : "你好！我通过 D&Z Horti 网站咨询合作。")}" target="_blank" rel="noopener"><span class="wa-contact-icon">${icon("whatsapp", 22)}</span><div><strong>+7 985 927-85-95</strong><span>${t("contactWa")}</span></div></a><a class="wa-contact" href="${waLink(WA2, state.lang === "ru" ? "Здравствуйте! Пишу с сайта D&Z Horti. Интересует сотрудничество." : "你好！我通过 D&Z Horti 网站咨询合作。")}" target="_blank" rel="noopener"><span class="wa-contact-icon">${icon("whatsapp", 22)}</span><div><strong>+7 985 285-87-65</strong><span>${t("contactWa2")}</span></div></a><div class="contact-details"><div class="contact-detail">${icon("document", 17)}<span>${t("contactDetails")}: ${t("contactDetailsValue")}</span></div><div class="contact-detail">${icon("pin", 17)}<span>Москва · Россия</span></div></div></div>
    <form class="form-panel" id="wholesale-form"><h2 style="font-size:26px">${t("formTitle")}</h2><p style="color:var(--muted);font-size:12px;margin:8px 0 20px">${t("formDesc")}</p><div class="form-grid"><div class="field"><label>${t("formName")}</label><input name="name" required /></div><div class="field"><label>${t("formCompany")}</label><input name="company" required /></div><div class="field"><label>${t("formCity")}</label><input name="city" required /></div><div class="field"><label>${t("formInterest")}</label><select name="interest"><option>${t("catLighting")}</option><option>${t("catClimate")}</option><option>${t("catVentilation")}</option><option>${t("catCo2")}</option><option>TrolMaster</option><option>Greatphar</option></select></div><div class="field full"><label>${t("formMessage")}</label><textarea name="message" placeholder="${t("formPlaceholder")}"></textarea></div></div><button class="btn btn-green btn-block" type="submit" style="margin-top:16px">${icon("whatsapp", 17)} ${t("formSubmit")}</button><p class="form-note">${t("formNote")}</p></form></div></div></section>
  </main>`;
}

function renderApp() {
  document.documentElement.lang = state.lang === "ru" ? "ru" : "zh-CN";
  document.title = t("docTitle");
  const views = { home: homeHTML, catalog: catalogHTML, trolmaster: trolmasterHTML, greatphar: greatpharHTML, wholesale: wholesaleHTML, delivery: deliveryHTML, contact: contactHTML };
  document.getElementById("app").innerHTML = `${topbarHTML()}${headerHTML()}${views[state.route]()}${footerHTML()}${quoteBarHTML()}`;
  renderModal();
}

function renderModal() {
  const root = document.getElementById("modal-root");
  document.body.classList.toggle("modal-open", Boolean(state.modal));
  if (!state.modal) { root.innerHTML = ""; return; }
  if (state.modal.type === "product") {
    const p = allProducts.find(x => x.id === state.modal.id);
    if (!p) { state.modal = null; root.innerHTML = ""; return; }
    const added = state.quote.has(p.id);
    const specs = productSpecs(p);
    root.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(modelText(p))}"><button class="modal-close" data-close-modal aria-label="Close">${icon("close")}</button><div class="product-modal-grid"><div class="modal-visual">${p.image ? `<img src="${p.image}" alt="${esc(modelText(p))}">` : productArt(p.category)}${p.placeholder && !p.image ? `<span class="photo-soon">${t("photoSoon")}</span>` : ""}</div><div class="modal-content"><span class="product-brand">${esc(p.brand)}</span><h2>${esc(modelText(p))}</h2><p class="modal-desc">${productDescription(p)}</p><div class="modal-spec-table">${specs.map(([k,v]) => `<div class="modal-spec-row"><span>${k}</span><strong>${esc(v)}</strong></div>`).join("")}</div><div class="modal-actions"><a class="btn btn-green" href="${waLink(WA1, productMessage(p))}" target="_blank" rel="noopener">${icon("whatsapp", 17)} ${t("priceRequest")}</a><button class="btn btn-outline" data-quote="${p.id}">${icon(added ? "check" : "bag", 16)} ${added ? t("addedQuote") : t("addQuote")}</button></div><p class="modal-note">${t("topbarNote")}</p></div></div></div></div>`;
  } else if (state.modal.type === "login") {
    root.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal" style="max-width:520px" role="dialog" aria-modal="true" aria-label="${t("partnerTitle")}"><button class="modal-close" data-close-modal aria-label="Close">${icon("close")}</button><div class="quote-modal"><div class="section-kicker">D&Z Horti · B2B</div><h2>${t("partnerTitle")}</h2><p>${t("partnerDesc")}</p><form id="partner-access-form" style="margin-top:22px"><div class="field"><label>${t("partnerEmail")}</label><input name="email" type="email" required /></div><div class="field" style="margin-top:12px"><label>${t("partnerPassword")}</label><input name="password" type="password" minlength="4" required /></div><button class="btn btn-green btn-block" type="submit" style="margin-top:16px">${t("partnerSubmit")} ${icon("arrow", 16)}</button><p class="form-note">${t("partnerNote")}</p></form></div></div></div>`;
  } else if (state.modal.type === "quote") {
    const list = [...state.quote].map(id => allProducts.find(p => p.id === id)).filter(Boolean);
    root.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal" style="max-width:640px" role="dialog" aria-modal="true" aria-label="${t("quoteTitle")}"><button class="modal-close" data-close-modal aria-label="Close">${icon("close")}</button><div class="quote-modal"><div class="section-kicker">D&Z Horti · B2B</div><h2>${t("quoteTitle")}</h2><p>${t("quoteDesc")}</p>${list.length ? `<div class="quote-list">${list.map(p => `<div class="quote-item"><div class="quote-item-visual">${p.image ? `<img src="${p.image}" alt="${esc(modelText(p))}">` : productArt(p.category)}</div><div><strong>${esc(modelText(p))}</strong><span>${esc(p.brand)} · ${t("priceRequest")}</span></div><button data-quote="${p.id}" aria-label="Remove">${icon("trash")}</button></div>`).join("")}</div><a class="btn btn-green btn-block" href="${waLink(WA1, quoteMessage())}" target="_blank" rel="noopener">${icon("whatsapp", 17)} ${t("quoteSend")}</a><button class="btn btn-outline btn-block" data-clear-quote style="margin-top:9px">${t("quoteClear")}</button>` : `<div class="quote-empty">${t("quoteEmpty")}</div><a class="btn btn-dark btn-block" href="#/catalog" data-close-modal style="margin-top:14px">${navT("catalog")} ${icon("arrow", 16)}</a>`}</div></div></div>`;
  }
}

function toast(message, green = false) {
  const root = document.getElementById("toast-root");
  root.innerHTML = `<div class="toast ${green ? "green" : ""}">${esc(message)}</div>`;
  setTimeout(() => { root.innerHTML = ""; }, 2400);
}

function saveQuote() {
  localStorage.setItem("dz_horti_quote", JSON.stringify([...state.quote]));
}

function toggleQuote(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  if (state.quote.has(id)) { state.quote.delete(id); toast(t("toastRemoved")); }
  else { state.quote.add(id); toast(t("toastAdded"), true); }
  saveQuote();
  renderApp();
}

function setFilter(filter) {
  state.filter = filter;
  if (state.route !== "catalog") {
    location.hash = "#/catalog";
    setTimeout(renderApp, 0);
  } else {
    renderApp();
  }
}

document.addEventListener("click", (e) => {
  const langBtn = e.target.closest("[data-lang]");
  if (langBtn) {
    state.lang = langBtn.dataset.lang;
    localStorage.setItem("dz_horti_lang", state.lang);
    renderApp();
    return;
  }
  if (e.target.closest("[data-menu]")) { state.menu = !state.menu; renderApp(); return; }
  const routeBtn = e.target.closest("[data-route]");
  if (routeBtn) { location.hash = `#/${routeBtn.dataset.route}`; return; }
  const filterLink = e.target.closest("[data-filter-link]");
  if (filterLink) { e.preventDefault(); state.filter = filterLink.dataset.filterLink; location.hash = "#/catalog"; return; }
  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn) { state.filter = filterBtn.dataset.filter; renderApp(); return; }
  const productBtn = e.target.closest("[data-product]");
  if (productBtn) { state.modal = { type: "product", id: productBtn.dataset.product }; renderModal(); return; }
  const quoteBtn = e.target.closest("[data-quote]");
  if (quoteBtn) { toggleQuote(quoteBtn.dataset.quote); return; }
  if (e.target.closest("[data-open-login]")) { state.modal = { type: "login" }; renderModal(); return; }
  if (e.target.closest("[data-open-quote]")) { state.modal = { type: "quote" }; renderModal(); return; }
  if (e.target.closest("[data-clear-quote]")) { state.quote.clear(); saveQuote(); renderApp(); toast(t("toastCleared")); return; }
  if (e.target.closest("[data-close-modal]") || e.target.hasAttribute("data-backdrop")) { state.modal = null; renderModal(); return; }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "product-search") {
    state.search = e.target.value;
    const grid = document.getElementById("product-grid");
    if (grid) grid.innerHTML = productGridHTML();
  }
});

document.addEventListener("submit", (e) => {
  if (e.target.id === "partner-access-form") {
    e.preventDefault();
    const data = new FormData(e.target);
    const msg = state.lang === "ru"
      ? `Здравствуйте! Прошу доступ для партнёров D&Z Horti.\nEmail: ${data.get("email")}\nКомпания / магазин: `
      : `你好！我想申请 D&Z Horti 合作方访问权限。\n邮箱：${data.get("email")}\n公司 / 门店：`;
    window.open(waLink(WA1, msg), "_blank", "noopener");
    return;
  }
  if (e.target.id !== "wholesale-form") return;
  e.preventDefault();
  const data = new FormData(e.target);
  const msg = state.lang === "ru"
    ? `Здравствуйте! Заявка с сайта D&Z Horti.\n\nИмя: ${data.get("name")}\nКомпания: ${data.get("company")}\nГород: ${data.get("city")}\nИнтересует: ${data.get("interest")}\nКомментарий: ${data.get("message") || "—"}`
    : `你好！D&Z Horti 网站合作意向。\n\n姓名：${data.get("name")}\n公司 / 门店：${data.get("company")}\n城市：${data.get("city")}\n意向：${data.get("interest")}\n备注：${data.get("message") || "—"}`;
  window.open(waLink(WA1, msg), "_blank", "noopener");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.modal) { state.modal = null; renderModal(); }
});

window.addEventListener("hashchange", () => {
  state.route = getRoute();
  state.menu = false;
  state.modal = null;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderApp();
