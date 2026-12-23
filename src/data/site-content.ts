export type Locale = "uk" | "en";

export type Service = {
  title: string;
  items: string[];
  featured?: boolean;
};

export type SiteContent = {
  localeLabel: string;
  languageName: string;
  otherLocaleLabel: string;
  otherLocaleHref: string;
  navigation: {
    services: string;
    about: string;
    prices: string;
    results: string;
    contacts: string;
  };
  common: {
    contact: string;
    call: string;
    telegram: string;
    email: string;
    close: string;
    previous: string;
    next: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    brandLine: string;
    tagline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    proof: string[];
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    cards: Array<{ title: string; description: string }>;
  };
  services: {
    kicker: string;
    title: string;
    intro: string;
    cards: Service[];
  };
  process: {
    kicker: string;
    title: string;
    description: string;
    steps: Array<{ title: string; description: string }>;
  };
  pricing: {
    kicker: string;
    title: string;
    note: string;
    items: Array<{ name: string; value: string }>;
    extrasTitle: string;
    extrasHint: string;
    extrasOpenLabel: string;
    extras: Array<{ title: string; description: string }>;
  };
  why: {
    kicker: string;
    title: string;
    subtitle: string;
    benefits: Array<{ title: string; description: string }>;
    closing: string;
  };
  gallery: {
    kicker: string;
    title: string;
    description: string;
    imageAlts: string[];
  };
  video: {
    kicker: string;
    title: string;
    description: string;
    soundOn: string;
    soundOff: string;
    play: string;
    retry: string;
    unavailable: string;
    openOnYoutube: string;
  };
  finalCta: {
    kicker: string;
    title: string;
    description: string;
    button: string;
    instagramKicker: string;
    instagramTitle: string;
    instagramAction: string;
  };
  footer: {
    message: string;
    slogan: string;
    navigation: string;
    contacts: string;
    rights: string;
  };
};

export const siteContent: Record<Locale, SiteContent> = {
  uk: {
    localeLabel: "UA",
    languageName: "Українська",
    otherLocaleLabel: "EN",
    otherLocaleHref: "/en",
    navigation: {
      services: "Наші послуги",
      about: "Про нас",
      prices: "Наші ціни",
      results: "Результати",
      contacts: "Контакти",
    },
    common: {
      contact: "Зв’язатися з нами",
      call: "Зателефонувати",
      telegram: "Написати в Telegram",
      email: "Написати на email",
      close: "Закрити",
      previous: "Попереднє фото",
      next: "Наступне фото",
      menu: "Відкрити меню",
    },
    hero: {
      eyebrow: "Професійний клінінг у Києві та Київській області",
      brandLine: "Detail clean",
      tagline: "Детальний фокус у всьому",
      description:
        "Бездоганна чистота для дому, офісу та простору після ремонту — професійно, безпечно і за вашим графіком.",
      primaryCta: "Замовити прибирання",
      secondaryCta: "Переглянути послуги",
      proof: ["Безпечні засоби", "Професійна техніка", "Гарантований результат"],
    },
    about: {
      kicker: "Про SWEEPER",
      title: "Кожен клієнт для нас головний",
      intro:
        "Ми не просто прибираємо. Ми повертаємо простору відчуття свіжості, порядку та спокою.",
      cards: [
        {
          title: "Ні смітинки, ні порошинки",
          description:
            "Команда кваліфікованих клінерів працює з професійною технікою та безпечними, ефективними засобами. Сучасне обладнання й перевірені технології забезпечують бездоганну чистоту у вашому домі, офісі чи іншому приміщенні.",
        },
        {
          title: "Працюємо по Києву та області",
          description:
            "Замовляйте клінінг від професіоналів і насолоджуйтеся ідеальною чистотою без зайвих зусиль.",
        },
        {
          title: "Ідеальна чистота без турбот",
          description:
            "Професійне прибирання економить ваш час і сили, залишаючи простір бездоганно чистим.",
        },
        {
          title: "Чистота без компромісів",
          description:
            "Використовуємо якісні та безпечні засоби, що не шкодять здоров’ю дітей і домашніх улюбленців.",
        },
        {
          title: "Затишок починається з чистоти",
          description:
            "Ефективне прибирання за вашим графіком, уважність до деталей і гарантований результат.",
        },
      ],
    },
    services: {
      kicker: "Що ми прибираємо",
      title: "Наші послуги",
      intro: "Широкий спектр робіт, щоб ваш простір знову сяяв чистотою.",
      cards: [
        {
          title: "Прибирання у вітальні",
          items: [
            "Видаляємо пил з меблів та декору",
            "Очищаємо електроприлади та елементи інтер’єру",
            "Поліруємо дзеркальні та лакові поверхні",
            "Миємо підлогу та плінтуси",
            "Очищаємо вікна та підвіконня",
            "Акуратно складаємо одяг і речі",
            "Виносимо сміття",
          ],
        },
        {
          title: "Прибирання у спальні",
          items: [
            "Очищаємо меблі та елементи інтер’єру від пилу",
            "Поліруємо дзеркальні та лакові поверхні",
            "Миємо підвіконня",
            "Складаємо одяг і впорядковуємо речі",
            "Застеляємо ліжко",
            "Миємо підлогу та плінтуси",
            "Виносимо сміття",
          ],
        },
        {
          title: "Прибирання на кухні",
          items: [
            "Чистимо раковину та зовнішні поверхні обладнання",
            "Миємо фасади, робочі поверхні, плиту та духову шафу",
            "Видаляємо пил з меблів та елементів інтер’єру",
            "Протираємо вертикальні та горизонтальні поверхні",
            "Миємо підвіконня",
            "Очищаємо підлогу та плінтуси",
            "Миємо посуд і виносимо сміття",
          ],
        },
        {
          title: "Прибирання у санвузлі",
          items: [
            "Миємо та дезінфікуємо унітаз",
            "Очищаємо умивальник, ванну, душову кабіну та змішувачі",
            "Протираємо дзеркальні поверхні до блиску",
            "Видаляємо пил і протираємо всі поверхні",
            "Очищаємо та дезінфікуємо кахельні стіни",
            "Протираємо сушарку для рушників",
            "Миємо підлогу та плінтуси",
          ],
        },
        {
          title: "Прибирання після ремонту",
          featured: true,
          items: [
            "Миття вікон",
            "Протирання приладів освітлення",
            "Протирання розеток та вимикачів",
            "Миття та протирання раковини",
            "Миття кухонного гарнітура ззовні та всередині",
            "Протирання меблів і побутової техніки",
            "Миття кахельних стін",
            "Миття сантехніки та душової кабіни",
            "Полірування хромованих деталей",
            "Прибирання сміття",
          ],
        },
        {
          title: "Професійна хімчистка меблів",
          featured: true,
          items: [
            "Дивани: тканинні, велюрові та шкіряні",
            "Крісла та пуфи",
            "Матраци",
            "Стільці та м’які куточки",
            "Килими",
            "Глибоке очищення від пилу та плям",
            "Видалення неприємних запахів",
            "Дезінфекція та знищення бактерій",
            "Безпечні засоби для дітей і тварин",
          ],
        },
      ],
    },
    process: {
      kicker: "Все просто",
      title: "Від заявки до бездоганного результату",
      description:
        "Три зрозумілі кроки — без зайвої метушні та з увагою до вашого простору.",
      steps: [
        {
          title: "Розкажіть про простір",
          description:
            "Напишіть або зателефонуйте: уточнимо тип прибирання, площу та зручний час.",
        },
        {
          title: "Узгодимо деталі",
          description:
            "Оцінимо обсяг робіт, підберемо потрібну техніку та погодимо формат прибирання.",
        },
        {
          title: "Повернемо чистоту",
          description:
            "Команда виконає роботу за погодженим планом і приділить увагу кожній деталі.",
        },
      ],
    },
    pricing: {
      kicker: "Прозорий орієнтир",
      title: "Прайс на наші послуги",
      note: "Ціни приблизні та залежать від площі, стану приміщення і складності роботи. Вартість базового прибирання уточнюйте під час звернення.",
      items: [
        { name: "Базове прибирання", value: "Площа — від 150 м²" },
        { name: "Генеральне прибирання", value: "від 250 грн/м²" },
        { name: "Хімчистка меблів", value: "від 3 500 грн" },
      ],
      extrasTitle: "Додаткові послуги за запитом",
      extrasHint: "Натисніть на послугу, щоб переглянути опис і деталі.",
      extrasOpenLabel: "Переглянути опис",
      extras: [
        {
          title: "Косметичний ремонт",
          description: "Локально оновлюємо приміщення після прибирання або перед заселенням: підфарбовуємо поверхні, усуваємо дрібні дефекти та освіжаємо оздоблення. Обсяг робіт і матеріали погоджуємо після огляду.",
        },
        {
          title: "Демонтаж",
          description: "Акуратно розбираємо непотрібні конструкції, меблі, покриття або окремі елементи інтер’єру. Заздалегідь оцінюємо складність, захищаємо сусідні поверхні та готуємо залишки до вивезення.",
        },
        {
          title: "Вивіз сміття",
          description: "Збираємо, пакуємо та організовуємо вивезення будівельного або побутового сміття після робіт. Формат послуги залежить від об’єму, ваги та можливості під’їзду транспорту.",
        },
        {
          title: "Перевезення меблів",
          description: "Допомагаємо перемістити меблі всередині приміщення або перевезти їх на іншу адресу. За потреби розбираємо, захисно пакуємо та збираємо предмети після доставки.",
        },
        {
          title: "Мийка прибудинкової території",
          description: "Очищаємо плитку, доріжки, сходи, тераси та інші зовнішні поверхні від пилу, бруду й сезонних нашарувань. Метод і тиск підбираємо відповідно до матеріалу покриття.",
        },
        {
          title: "Озонування приміщення",
          description: "Обробляємо приміщення озоном для нейтралізації стійких запахів після усунення їхнього джерела. Процедура проводиться без людей, тварин і рослин; після завершення приміщення обов’язково провітрюється.",
        },
        {
          title: "Консультація дизайнера",
          description: "Дизайнер допоможе оцінити простір, підібрати кольори, матеріали та практичні зміни без повного ремонту. Після консультації ви отримаєте зрозумілі рекомендації для подальших робіт.",
        },
      ],
    },
    why: {
      kicker: "Чому ми",
      title: "Чому варто обрати SWEEPER Detail clean?",
      subtitle: "Ми не просто прибираємо — ми створюємо чистоту, яка надихає.",
      benefits: [
        {
          title: "Професійність та якість",
          description: "Сучасне обладнання та безпечні засоби для ідеальної чистоти.",
        },
        {
          title: "Швидкість та зручність",
          description: "Працюємо оперативно й підлаштовуємося під ваш графік.",
        },
        {
          title: "Індивідуальний підхід",
          description: "Підбираємо рішення під ваш простір і конкретне завдання.",
        },
        {
          title: "Довіра та відповідальність",
          description: "Цінуємо вашу довіру і ставимося до простору як до власного.",
        },
      ],
      closing: "Обираючи SWEEPER, ви обираєте бездоганну чистоту та комфорт.",
    },
    gallery: {
      kicker: "Результат говорить сам за себе",
      title: "Наші роботи: до та після",
      description:
        "Реальні результати прибирання після ремонту, санвузлів, підлог і м’яких меблів.",
      imageAlts: [
        "Прибирання квартири після ремонту — до",
        "Прибирання квартири після ремонту — після",
        "Чищення санвузла — до і після",
        "Чищення ковроліну — до і після",
        "Хімчистка дивана — до і після",
        "Хімчистка крісла — до і після",
      ],
    },
    video: {
      kicker: "SWEEPER у роботі",
      title: "Подивіться, як ми створюємо чистоту",
      description: "Коротке відео про наш підхід, увагу до деталей і результат.",
      soundOn: "Увімкнути звук",
      soundOff: "Вимкнути звук",
      play: "Відтворити відео",
      retry: "Спробувати ще раз",
      unavailable: "Відео не вдалося завантажити.",
      openOnYoutube: "Відкрити на YouTube",
    },
    finalCta: {
      kicker: "Готові до чистоти?",
      title: "Залиште прибирання нам, а час — собі",
      description:
        "Розкажіть, який простір потрібно прибрати. Ми уточнимо деталі та запропонуємо рішення.",
      button: "Обговорити прибирання",
      instagramKicker: "Більше результатів",
      instagramTitle: "Щоденні роботи в Instagram",
      instagramAction: "Перейти до @sweeperclean",
    },
    footer: {
      message: "Кожен клієнт для нас головний",
      slogan: "Чистота в деталях.",
      navigation: "Навігація",
      contacts: "Контакти",
      rights: "Усі права захищені.",
    },
  },
  en: {
    localeLabel: "EN",
    languageName: "English",
    otherLocaleLabel: "UA",
    otherLocaleHref: "/",
    navigation: {
      services: "Our services",
      about: "About us",
      prices: "Prices",
      results: "Results",
      contacts: "Contacts",
    },
    common: {
      contact: "Contact us",
      call: "Call us",
      telegram: "Message on Telegram",
      email: "Send an email",
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
      menu: "Open menu",
    },
    hero: {
      eyebrow: "Professional cleaning in Kyiv and the Kyiv region",
      brandLine: "Detail clean",
      tagline: "Attention to detail in everything",
      description:
        "Impeccable cleanliness for homes, offices and post-renovation spaces — professional, safe and scheduled around you.",
      primaryCta: "Book a cleaning",
      secondaryCta: "Explore services",
      proof: ["Safe products", "Professional equipment", "Guaranteed result"],
    },
    about: {
      kicker: "About SWEEPER",
      title: "Every customer matters most",
      intro:
        "We do more than clean. We restore the feeling of freshness, order and calm to your space.",
      cards: [
        {
          title: "Absolutely spotless",
          description:
            "Our qualified cleaners use professional equipment and safe, effective products. Modern tools and proven techniques deliver immaculate results in your home, office or any other space.",
        },
        {
          title: "Kyiv and the Kyiv region",
          description:
            "Book professional cleaning and enjoy perfect cleanliness without any extra effort.",
        },
        {
          title: "Perfect results without hassle",
          description:
            "Professional cleaning saves your time and energy while leaving your space impeccably clean.",
        },
        {
          title: "Cleanliness without compromise",
          description:
            "We use high-quality, safe products that are suitable for homes with children and pets.",
        },
        {
          title: "Comfort starts with cleanliness",
          description:
            "Efficient cleaning on your schedule, close attention to detail and a guaranteed result.",
        },
      ],
    },
    services: {
      kicker: "What we clean",
      title: "Our services",
      intro: "A broad range of services designed to make your space shine again.",
      cards: [
        {
          title: "Living room cleaning",
          items: [
            "Dusting furniture and decor",
            "Cleaning appliances and interior elements",
            "Polishing mirrored and lacquered surfaces",
            "Washing floors and baseboards",
            "Cleaning windows and window sills",
            "Neatly folding clothes and belongings",
            "Taking out the rubbish",
          ],
        },
        {
          title: "Bedroom cleaning",
          items: [
            "Dusting furniture and interior elements",
            "Polishing mirrored and lacquered surfaces",
            "Cleaning window sills",
            "Folding clothes and organizing belongings",
            "Making the bed",
            "Washing floors and baseboards",
            "Taking out the rubbish",
          ],
        },
        {
          title: "Kitchen cleaning",
          items: [
            "Cleaning the sink and exterior equipment surfaces",
            "Washing fronts, worktops, the hob and oven",
            "Dusting furniture and interior elements",
            "Wiping vertical and horizontal surfaces",
            "Cleaning window sills",
            "Cleaning floors and baseboards",
            "Washing dishes and taking out the rubbish",
          ],
        },
        {
          title: "Bathroom cleaning",
          items: [
            "Washing and disinfecting the toilet",
            "Cleaning the basin, bath, shower and taps",
            "Polishing mirror surfaces",
            "Dusting and wiping all surfaces",
            "Cleaning and disinfecting tiled walls",
            "Wiping the towel rail",
            "Washing floors and baseboards",
          ],
        },
        {
          title: "Post-renovation cleaning",
          featured: true,
          items: [
            "Window washing",
            "Wiping light fixtures",
            "Wiping sockets and switches",
            "Cleaning the sink",
            "Cleaning kitchen furniture inside and out",
            "Wiping furniture and appliances",
            "Washing tiled walls",
            "Cleaning sanitary fixtures and showers",
            "Polishing chrome parts",
            "Removing rubbish",
          ],
        },
        {
          title: "Professional upholstery cleaning",
          featured: true,
          items: [
            "Fabric, velvet and leather sofas",
            "Armchairs and poufs",
            "Mattresses",
            "Chairs and upholstered corners",
            "Carpets",
            "Deep removal of dust and stains",
            "Removal of unpleasant odours",
            "Disinfection and bacteria elimination",
            "Products safe for children and pets",
          ],
        },
      ],
    },
    process: {
      kicker: "Simple by design",
      title: "From your request to an immaculate result",
      description:
        "Three clear steps, shaped around your space and without unnecessary fuss.",
      steps: [
        {
          title: "Tell us about your space",
          description:
            "Message or call us to share the cleaning type, area and preferred time.",
        },
        {
          title: "We agree the details",
          description:
            "We assess the scope, prepare the right equipment and confirm the cleaning plan.",
        },
        {
          title: "We bring back the clean",
          description:
            "Our team follows the agreed plan and gives every detail the attention it deserves.",
        },
      ],
    },
    pricing: {
      kicker: "A clear guide",
      title: "Our service prices",
      note: "Prices are approximate and depend on area, condition and the complexity of the job. Please contact us for the basic cleaning price.",
      items: [
        { name: "Basic cleaning", value: "Area — from 150 m²" },
        { name: "Deep cleaning", value: "from 250 UAH/m²" },
        { name: "Upholstery cleaning", value: "from 3,500 UAH" },
      ],
      extrasTitle: "Additional services on request",
      extrasHint: "Select a service to read its description and see what is included.",
      extrasOpenLabel: "View details",
      extras: [
        {
          title: "Cosmetic repairs",
          description: "We refresh individual areas after cleaning or before move-in by touching up surfaces, fixing minor defects and renewing finishes. The scope and materials are agreed after an inspection.",
        },
        {
          title: "Dismantling",
          description: "We carefully remove unwanted structures, furniture, coverings or individual interior elements. We assess the complexity, protect adjacent surfaces and prepare the remaining material for removal.",
        },
        {
          title: "Rubbish removal",
          description: "We collect, pack and arrange the removal of household or construction waste after the work. The service format depends on the volume, weight and vehicle access to the property.",
        },
        {
          title: "Furniture transportation",
          description: "We move furniture within the property or transport it to another address. When needed, items are disassembled, protected for transit and reassembled after delivery.",
        },
        {
          title: "Outdoor area washing",
          description: "We clean paving, paths, steps, terraces and other outdoor surfaces from dirt and seasonal buildup. The cleaning method and pressure are selected for the specific surface material.",
        },
        {
          title: "Room ozonation",
          description: "We use ozone to neutralise persistent odours after their source has been removed. The procedure is carried out without people, animals or plants present, and the room must be thoroughly ventilated afterwards.",
        },
        {
          title: "Designer consultation",
          description: "A designer helps assess the space and select colours, materials and practical updates without a complete renovation. You receive clear recommendations for the next stage of work.",
        },
      ],
    },
    why: {
      kicker: "Why us",
      title: "Why choose SWEEPER Detail clean?",
      subtitle: "We do not just clean — we create inspiring cleanliness.",
      benefits: [
        {
          title: "Professionalism and quality",
          description: "Modern equipment and safe products for an immaculate result.",
        },
        {
          title: "Speed and convenience",
          description: "We work efficiently and adapt to your schedule.",
        },
        {
          title: "A personal approach",
          description: "We tailor the solution to your space and the task at hand.",
        },
        {
          title: "Trust and responsibility",
          description: "We value your trust and care for your space as if it were our own.",
        },
      ],
      closing: "Choose SWEEPER for impeccable cleanliness and comfort.",
    },
    gallery: {
      kicker: "Results that speak for themselves",
      title: "Our work: before and after",
      description:
        "Real results from post-renovation cleaning, bathrooms, flooring and upholstery.",
      imageAlts: [
        "Post-renovation apartment cleaning — before",
        "Post-renovation apartment cleaning — after",
        "Bathroom cleaning — before and after",
        "Carpet cleaning — before and after",
        "Sofa cleaning — before and after",
        "Armchair cleaning — before and after",
      ],
    },
    video: {
      kicker: "SWEEPER at work",
      title: "See how we create cleanliness",
      description: "A short video about our approach, attention to detail and results.",
      soundOn: "Turn sound on",
      soundOff: "Turn sound off",
      play: "Play video",
      retry: "Try again",
      unavailable: "The video could not be loaded.",
      openOnYoutube: "Open on YouTube",
    },
    finalCta: {
      kicker: "Ready for a cleaner space?",
      title: "Leave the cleaning to us and keep your time",
      description:
        "Tell us what needs cleaning. We will clarify the details and recommend the right solution.",
      button: "Discuss your cleaning",
      instagramKicker: "More real results",
      instagramTitle: "Follow our daily work on Instagram",
      instagramAction: "Visit @sweeperclean",
    },
    footer: {
      message: "Every customer matters most",
      slogan: "Cleanliness in every detail.",
      navigation: "Navigation",
      contacts: "Contacts",
      rights: "All rights reserved.",
    },
  },
};
