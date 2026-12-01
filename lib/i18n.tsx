"use client"

import { createContext, useContext, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { LOCALE_COOKIE, localePath, stripLocale, type Language } from "@/lib/locales"

export type { Language }

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      team: "Team",
      program: "Program",
      donate: "Donate",
      contact: "Contact",
      shop: "Shop",
      openMenu: "Open main menu",
    },
    hero: {
      tagline: "Come! Be! Fly!",
      quoteBefore: "From what is old and broken, ",
      quoteHighlight: "something beautiful",
      quoteAfter: " is created.",
      intro:
        "Peperuda is a place where young women and mothers can learn practical skills and gain knowledge that will enable them to find better job opportunities and provide for their children.",
      discoverMission: "Discover Our Mission",
      supportUs: "Support Us",
    },
    about: {
      eyebrow: "About Us",
      butterflyBefore: " means butterfly. It's a place where women can come as caterpillars—and one day spread their wings and fly like butterflies.",
      intro1:
        "Peperuda is a place where young women and mothers can learn practical skills and gain knowledge that will enable them to find better job opportunities and provide for their children.",
      intro2:
        "Many struggle to find work in their communities due to limited education and difficult circumstances, which leads them to leave the country in search of a job—often having to leave their children behind.",
      intro3:
        "Peperuda aims to offer hope, open new perspectives, and give families the chance to stay together.",
      intro4:
        "Using old fabrics and other recyclable materials, new handmade products are created. From what is old and broken, something beautiful is created.",
      slivenTitle: "What’s happening in Sliven, Bulgaria?",
      slivenText:
        ' Sliven has been identified as a significant center for trafficking in Bulgaria. Sexual exploitation is the predominant form of trafficking in the area, with many victims trafficked to other European countries. The city also faces significant socioeconomic challenges, including Bulgaria’s highest proportion of residents with only primary-level education or below, as well as unemployment and poverty rates that exceed national averages.',
      valuesTitle: "Our Core Values",
      values: {
        one: {
          title: "The One",
          description:
            "We want to see each individual woman and each individual family in the midst of the crowd. Every person is valuable, and within every woman there is so much beauty and potential.",
        },
        community: {
          title: "Community",
          description:
            "We want to see the community each woman belongs to. The holistic strengthening of a woman impacts her entire community.",
        },
        setFree: {
          title: "Set Free",
          description:
            "We want to discover, draw out, and encourage the value and potential within every woman, and empower her to pass it on and to move forward in freedom.",
        },
        sustainability: {
          title: "Sustainability",
          description:
            "We want to see sustainability in our products as well as supporting sustainable growth and development in women - growth that has lasting impact on their children, relationships, community, and the whole society.",
        },
      },
      stats: {
        education: "Low education rate",
        teenMothers: "Teenage mothers",
        unemployment: "Unemployment rate",
        poverty: "Poverty rate",
      },
      originTitle: "A moment when a dream was born",
      origin1:
        "A young woman is standing in front of a store. Our eyes meet. I catch myself quickly looking away, hoping she won't come towards me. I just wanted to do a quick grocery run. Out of the corner of my eye, I see her coming closer. Her hair is tangled, her expressions empty but yet so piercing. There's layers of dirt on her clothes and hands. I stop walking. Suddenly I'm fully awake, and before she has the chance to ask me for money, I ask her:",
      originQuote: '"What\'s your name?"',
      origin2:
        "Her being changes instantly. A smile appears at the corners of her mouth, and she quietly says her name. My eyes wander to her belly – she's heavily pregnant.",
      origin3:
        "Isn't this exactly why I moved to Bulgaria? For young mothers, even teenage mothers? I ask her when her due date is, how she is physically doing, whether she has other children. I buy her bread and bananas. She didn't ask me for money again.",
      origin4: "No – someone asking her name is worth more to her than money.",
      originHighlight: "Someone sees her. She matters. She is someone.",
      origin5:
        "I feel ashamed of my first reaction to her, yet I am grateful that in that moment I remembered what truly matters.",
      origin6:
        "What is my assignment, my puzzle piece, through which I can help young mothers find freedom and regain the dignity that belongs to them?",
    },
    team: {
      eyebrow: "Our Team",
      title: "The people behind Peperuda",
      subtitle: "Meet the team who bring Peperuda to life every day.",
      photoAlt:
        "The Peperuda team – Salome, Jessica and Didi – smiling in front of a purple balloon arch decorated with paper butterflies",
      funFactLabel: "Fun fact",
      members: [
        {
          name: "Salome",
          role: "Founder & CEO",
          origin: "From Switzerland",
          bio: [
            "Meet Salome, the founder and CEO of Peperuda. Through this organization, she is bringing a long-held vision to life – creating a space where people can connect, grow and discover their potential.",
            "Originally from Switzerland, Salome moved to the beautiful mountains of Sliven in 2023. Her background in social work and sales brings valuable experience and a unique perspective to Peperuda.",
            "While keeping the bigger picture in focus and guiding the organization forward, she is also the creative mind behind our sewing projects.",
            "Above all, Salome loves connecting with people, discovering their inner beauty and helping them bring it to light.",
          ],
          funFact: "Salome loves everything with dots on it!",
        },
        {
          name: "Jessica",
          role: "Co-founder & Midwife",
          origin: "From Finland",
          bio: [
            "Meet Jessica, co-founder of Peperuda and an essential part of our team. As a qualified midwife, she brings a wealth of knowledge and experience, offering valuable guidance on women’s health, family life and overall well-being.",
            "Originally from Finland, Jessica spends several days each week in Sliven. Through her expertise, warmth and dedication, she creates opportunities for women and families to learn, connect and feel supported.",
          ],
          funFact: "Jessica loves coffee and all things pink!",
        },
        {
          name: "Didi",
          role: "Accounting, Administration & Social Media",
          origin: "From Sliven, Bulgaria",
          bio: [
            "Let us introduce you to Didi! Peperuda simply wouldn’t be the same without her!",
            "Her skills and passion, combined with her deep understanding of Bulgarian culture, bring so many different aspects of our work together. She is the person behind all things accounting, administration and social media, making sure everything runs smoothly, both behind the scenes and in the digital world.",
            "Having grown up in Sliven, Didi has a special connection to the local community. Today, she is a true blessing to Peperuda and to the community as a whole, bringing her knowledge, dedication and heart into everything she does.",
          ],
          funFact: "Didi loves everything to do with lions!",
        },
      ],
    },
    program: {
      eyebrow: "Our Program",
      title: "Metamorphosis",
      subtitle: "A little help leaves a big mark!",
      intro1:
        "\"Metamorphosis\" is a program for women and mothers who are going through a difficult period in their lives but have not given up on their desire to grow, learn, and build a better future for themselves and their children. It is suitable for women who wish to develop their knowledge, skills, and opportunities for a more independent life.",
      intro2:
        "Sometimes, to change your life, all you need is one opportunity. That is why \"Metamorphosis\" combines support for the family with the opportunity for development. Participants can join trainings and educational activities to acquire practical skills – such as sewing, knitting, and other useful activities.",
      stepsTitle: "Every small step matters",
      steps1:
        "For each visit and active participation, the women receive \"Peperuda points.\" These points can be exchanged for products from various categories that the family needs – essential goods, food and hygiene products, children's items, clothing, and more. So every visit matters.",
      steps2:
        "A woman comes to learn something new. She takes part in creating new handmade products and receives points with which she can help her family. She comes back again, learns, and improves. With each next step she becomes more confident in her skills.",
      stepsHighlight: "This is \"Metamorphosis.\"",
      impact1:
        "This change is possible because of you! Every donation turns a small help into a big change.",
      impact2:
        "Behind every \"Peperuda point\" stands real support. With your donation we can provide the necessary products, materials, and conditions so the program can reach more women and families.",
      impact3:
        "Your support can give a woman a reason to keep attending the program, to learn, to develop her skills, and to believe that she can change her life.",
      packagesTitle: "You can support \"Metamorphosis\" with:",
      packages: [
        { amount: "5 €", label: "\"Essentials\" / \"Starter\" - package" },
        { amount: "10 €", label: "\"Additional products\" - package" },
        { amount: "20 €", label: "\"For children\" & \"Hygiene products\" - package" },
        { amount: "30 €", label: "One seamstress's wage for one month" },
        { amount: "60 €", label: "Two seamstresses' wages for one month" },
      ],
      closingLines: [
        "Not every change begins with a big step.",
        "Sometimes it begins with one lesson.",
        "With one newly learned stitch.",
        "With one visit.",
        "With one food package.",
        "With one helping hand.",
      ],
    },
    donate: {
      eyebrow: "Support Our Mission",
      heading: "Every contribution, big or small, adds a new piece to our story.",
      subtextBefore: "Whatever amount you feel led to give, your name will have a place on our ",
      subtextQuilt: "Peperuda Community Patchwork Quilt",
      subtextAfter: " — honoring your part in this mission.",
      heroTitle: "Be a part of the mission!",
      heroText:
        "Your support will make a real difference. With your help, women can learn new skills, gain independence, and families can stay together.",
      investQuote: "Invest already today—change the stories of tomorrow.",
      waysToHelp: {
        share: {
          title: "Share",
          description:
            "Tell your family, friends, workplace, or organization about Peperuda and what we are doing!",
        },
        purchase: {
          title: "Purchase Products",
          description: "Buy our products for yourself and your loved ones!",
        },
        finances: {
          title: "Finances",
          description: "With a one-time contribution, you can already make a big difference!",
        },
      },
      bankInfoTitle: "Bank Account Information",
      onlineBanking: "Online banking",
      receiver: "Receiver",
      iban: "IBAN",
      bic: "BIC",
      bankByCountryTitle: "Where are you donating from?",
      bankByCountryIntro: "Choose the account for your country – this keeps bank fees low and, in Switzerland and Germany, gives you a tax receipt.",
      taxDeductible: "Donations made to the Swiss and German accounts are tax-deductible.",
      taxBadge: "Tax-deductible",
      countryBulgaria: "Bulgaria",
      countrySwitzerland: "Switzerland",
      countryGermany: "Germany",
      bulgariaSubtitle: "Foundation Peperuda · bank transfer, PayPal & Revolut",
      switzerlandSubtitle: "Swiss bank account via Globe Mission Schweiz",
      germanySubtitle: "German PayPal account",
      address: "Address",
      reference: "Reference / remark",
      referenceRequired: "Please always include this reference so your donation reaches Peperuda.",
      scanSwissQr: "Scan with your Swiss e-banking app",
      donateWithPaypal: "Donate with PayPal",
      orDonateOnline: "Or donate online",
      scanPaypal: "Scan to donate via PayPal",
      scanRevolut: "Scan to donate via Revolut",
      becomeSponsor: "Become a Sponsor",
      sponsorIntro: "You can secure a 50% position for one vulnerable woman with:",
      perDay: "per day",
      perWeek: "per week",
      perMonth: "per month",
      tierDay: "Secure a 50% position for one vulnerable woman",
      tierWeek: "Weekly support for sustainable impact",
      tierMonth: "Monthly contribution for lasting change",
      moreWaysTitle: "More ways to contribute:",
      moreWay1: "Organize your own fundraising event in your environment!",
      moreWay2: "With a regular monthly contribution, you help us to work more effectively!",
      thankYou:
        "Thank you for being part of our mission to empower women and strengthen communities.",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Contact Us",
      subtitle: "Have questions or want to get involved? We would love to hear from you.",
      connectTitle: "Connect With Us",
      addressLabel: "Address",
      address: "Sliven\nDame Gruev 7",
      workingTimeLabel: "Monday - Friday",
      workingTime: "09:00 - 16:00",
      directTitle: "Write to Us Directly",
      directText: "Whether you want to volunteer, donate, partner with us, or simply learn more, the quickest way to reach us is by email or phone. We would love to hear from you.",
      emailButton: "Email Us",
      callButton: "Call Us",
      orMessage: "Or send us a message on social media",
    },
    footer: {
      tagline: "Empowering women through community, freedom, and sustainable growth.",
      organization: "Organization",
      support: "Support",
      connect: "Connect",
      aboutUs: "About Us",
      ourValues: "Our Values",
      ourTeam: "Our Team",
      news: "News",
      donate: "Donate",
      volunteer: "Volunteer",
      shop: "Shop",
      contact: "Contact",
      rights: "2026 Peperuda. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },
  bg: {
    nav: {
      home: "Начало",
      about: "За нас",
      team: "Екип",
      program: "Програма",
      donate: "Дарете",
      contact: "Контакти",
      shop: "Магазин",
      openMenu: "Отвори менюто",
    },
    hero: {
      tagline: "Ела! Бъди! Лети!",
      quoteBefore: "От това, което е старо и счупено, ",
      quoteHighlight: "се създава нещо красиво",
      quoteAfter: ".",
      intro:
        "Пеперуда е място, където млади жени и майки могат да научат практически умения и знания, които ще им позволят да намерят по-добри възможности за работа и да се грижат за децата си.",
      discoverMission: "Открийте нашата мисия",
      supportUs: "Подкрепете ни",
    },
    about: {
      eyebrow: "За нас",
      butterflyBefore: " е място, където жените могат да дойдат като гъсеници - и един ден да разперят криле и да полетят като пеперуди.",
      intro1:
        "Пеперуда е място, където млади жени и майки могат да научат практически умения и знания, които ще им позволят да намерят по-добри възможности за работа и да се грижат за децата си.",
      intro2:
        "Много от тях трудно намират работа в своите общности поради ограничено образование и трудни обстоятелства, което ги кара да напуснат страната в търсене на работа — често принудени да оставят децата си.",
      intro3:
        "Пеперуда се стреми да дава надежда, да отваря нови перспективи и да дава на семействата шанс да останат заедно.",
      intro4:
        "От стари платове и други рециклируеми материали се създават нови ръчно изработени продукти. От това, което е старо и счупено, се създава нещо красиво.",
      slivenTitle: "Много неща се случват в Сливен, България",
      slivenText:
        'Сливен често е наричан „неофициалната столица на проституцията в Източна Европа“. Трафикът с цел сексуална експлоатация е основната форма, като повечето жени биват трафикирани към други европейски държави. Сливен има най-високия дял в България на хора само с основно или по-ниско образование, висока безработица и значителна бедност — всичко над средните за страната стойности.',
      valuesTitle: "Нашите основни ценности",
      values: {
        one: {
          title: "Личността",
          description:
            "Искаме да видим всяка отделна жена и всяко отделно семейство сред тълпата. Всеки човек е ценен и във всяка жена има толкова много красота и потенциал.",
        },
        community: {
          title: "Общност",
          description:
            "Искаме да видим общността, към която принадлежи всяка жена. Цялостното укрепване на една жена оказва влияние върху цялата ѝ общност.",
        },
        setFree: {
          title: "Свобода",
          description:
            "Искаме да откриваме, извличаме и насърчаваме стойността и потенциала във всяка жена и да ѝ дадем сила да ги предаде нататък и да върви напред в свобода.",
        },
        sustainability: {
          title: "Устойчивост",
          description:
            "Искаме да виждаме устойчивост в нашите продукти, както и да подкрепяме устойчивия растеж и развитие на жените — растеж, който има траен ефект върху техните деца, взаимоотношения, общност и цялото общество.",
        },
      },
      stats: {
        education: "Ниско ниво на образование",
        teenMothers: "Непълнолетни майки",
        unemployment: "Ниво на безработица",
        poverty: "Ниво на бедност",
      },
      originTitle: "Моментът, в който се роди една мечта",
      origin1:
        "Млада жена стои пред Кауфланд. Погледите ни се срещат. Хващам се, че бързо извръщам очи, надявайки се да не дойде към мен. Просто исках да напазарувам набързо. С крайчеца на окото си я виждам да се приближава. Косата ѝ е разрошена, изражението ѝ празно, но толкова пронизващо. По дрехите и ръцете ѝ има слоеве мръсотия. Спирам. Изведнъж съм напълно будна и преди тя да успее да ме помоли за пари, я питам:",
      originQuote: "„Как се казваш?“",
      origin2:
        "Тя се променя мигновено. В ъгълчетата на устните ѝ се появява усмивка и тя тихо казва името си. Погледът ми се насочва към корема ѝ — тя е бременна в напреднал стадий.",
      origin3:
        "Нали точно затова се преместих в България? Заради младите майки, дори непълнолетните майки? Питам я кога е термът ѝ, как се чувства физически, дали има други деца. Купувам ѝ хляб и банани. Тя повече не ме помоли за пари.",
      origin4: "Не — някой да я попита за името ѝ струва повече от пари.",
      originHighlight: "Някой я вижда. Тя има значение. Тя е някой.",
      origin5:
        "Срам ме е от първата ми реакция към нея, но съм благодарна, че в онзи момент си спомних какво наистина има значение.",
      origin6:
        "Каква е моята задача, моето парченце от пъзела, чрез което мога да помогна на младите майки да намерят свобода и да си върнат достойнството, което им принадлежи?",
    },
    team: {
      eyebrow: "Нашият екип",
      title: "Хората зад Пеперуда",
      subtitle: "Запознайте се с екипа, който всеки ден вдъхва живот на Пеперуда.",
      photoAlt:
        "Екипът на Пеперуда – Саломе, Джесика и Диди – усмихнати пред арка от лилави балони, украсена с хартиени пеперуди",
      funFactLabel: "Любопитен факт",
      members: [
        {
          name: "Саломе",
          role: "Основател и изпълнителен директор",
          origin: "От Швейцария",
          bio: [
            "Запознайте се със Саломе – основател и изпълнителен директор на Пеперуда. Чрез тази организация тя осъществява своя дългогодишна мечта – да създаде място, където хората могат да се свързват, да растат и да откриват своя потенциал.",
            "Родом от Швейцария, Саломе се премества в красивите планини на Сливен през 2023 г. Опитът ѝ в социалната работа и продажбите внася ценни знания и уникална гледна точка в Пеперуда.",
            "Докато държи фокуса върху голямата картина и води организацията напред, тя е и творческият ум зад нашите шивашки проекти.",
            "Повече от всичко Саломе обича да се среща с хора, да открива вътрешната им красота и да им помага да я покажат на света.",
          ],
          funFact: "Саломе обожава всичко на точки!",
        },
        {
          name: "Джесика",
          role: "Съосновател и акушерка",
          origin: "От Финландия",
          bio: [
            "Запознайте се с Джесика – съосновател на Пеперуда и незаменима част от нашия екип. Като квалифицирана акушерка тя притежава богати знания и опит и дава ценни насоки за женското здраве, семейния живот и цялостното благополучие.",
            "Родом от Финландия, Джесика прекарва по няколко дни всяка седмица в Сливен. С експертизата, топлотата и всеотдайността си тя създава възможности жените и семействата да учат, да се свързват помежду си и да се чувстват подкрепени.",
          ],
          funFact: "Джесика обича кафе и всичко розово!",
        },
        {
          name: "Диди",
          role: "Счетоводство, администрация и социални мрежи",
          origin: "От Сливен, България",
          bio: [
            "Позволете ни да ви представим Диди! Пеперуда просто нямаше да е същата без нея!",
            "Нейните умения и страст, съчетани с дълбокото ѝ познаване на българската култура, обединяват много различни аспекти на нашата работа. Тя е човекът зад счетоводството, администрацията и социалните мрежи и се грижи всичко да върви гладко – както зад кулисите, така и в дигиталния свят.",
            "Израснала в Сливен, Диди има специална връзка с местната общност. Днес тя е истинска благословия за Пеперуда и за цялата общност, като влага своите знания, всеотдайност и сърце във всичко, което прави.",
          ],
          funFact: "Диди обожава всичко, свързано с лъвове!",
        },
      ],
    },
    program: {
      eyebrow: "Нашата програма",
      title: "Метаморфоза",
      subtitle: "Малката помощ оставя голяма следа!",
      intro1:
        "„Метаморфоза“ е програма за жени и майки, които преминават през труден период от живота си, но не са се отказали от желанието да се развиват, да учат и да изградят по-добро бъдеще за себе си и своите деца. Подходяща е за жени, които имат желание да развиват своите знания, умения и възможности за по-самостоятелен живот.",
      intro2:
        "Понякога, за да промениш живота си, е нужна само една възможност. Затова „Метаморфоза“ съчетава подкрепа за семейството с възможност за развитие. Участничките могат да се включат в обучения и образователни занимания за придобиване на практически умения – като шиене, плетене и други полезни дейности.",
      stepsTitle: "Всяка малка стъпка има значение",
      steps1:
        "За всяко свое посещение и активно участие жените получават „Пеперуда точки“. Тези точки могат да бъдат обменяни за продукти от различни категории, от които семейството има нужда – продукти от първа необходимост, хранителни и хигиенни продукти, детски стоки, дрехи и други. Така всяко посещение има значение.",
      steps2:
        "Една жена идва, за да научи нещо ново. Участва в изработването на нови ръчно изработени продукти и получава точки, с които може да помогне на своето семейство. Връща се отново, учи се и се усъвършенства. С всяка следваща стъпка става по-уверена в своите умения.",
      stepsHighlight: "Това е „Метаморфоза“.",
      impact1:
        "Тази промяна е възможна благодарение на вас! Всяко ваше дарение превръща малката помощ в голяма промяна.",
      impact2:
        "Зад всяка „Пеперуда точка“ стои реална подкрепа. С вашето дарение можем да осигурим необходимите продукти, материали и условия, за да може програмата да достигне до повече жени и семейства.",
      impact3:
        "Вашата подкрепа може да даде на една жена причина да продължи да посещава програмата, да се учи, да развива уменията си и да повярва, че може да промени живота си.",
      packagesTitle: "Можете да подкрепите „Метаморфоза“ с:",
      packages: [
        { amount: "5 €", label: "пакет „Първа необходимост“ / „Начален пакет“" },
        { amount: "10 €", label: "пакет „Допълнителни продукти“" },
        { amount: "20 €", label: "пакет „За деца“ и „Хигиенни продукти“" },
        { amount: "30 €", label: "възнаграждение на една шивачка за един месец" },
        { amount: "60 €", label: "възнаграждение на две шивачки за един месец" },
      ],
      closingLines: [
        "Не всяка промяна започва с голяма крачка.",
        "Понякога започва с един урок.",
        "С един нов научен шев.",
        "С едно посещение.",
        "С един пакет храна.",
        "С една подадена ръка.",
      ],
    },
    donate: {
      eyebrow: "Подкрепете нашата мисия",
      heading: "Всеки принос, голям или малък, добавя ново парченце към нашата история.",
      subtextBefore: "Каквато и сума да решите да дарите, вашето име ще има място в нашата ",
      subtextQuilt: "Пеперуда — общностна одеяло от парчета",
      subtextAfter: " — в чест на вашето участие в тази мисия.",
      heroTitle: "Бъдете част от мисията!",
      heroText:
        "Вашата подкрепа ще направи истинска разлика. С ваша помощ жените могат да научат нови умения, да получат независимост, а семействата да останат заедно.",
      investQuote: "Инвестирайте още днес — променете историите на утрешния ден.",
      waysToHelp: {
        share: {
          title: "Споделете",
          description:
            "Разкажете на вашето семейство, приятели, колеги или организация за Пеперуда и за това, което правим!",
        },
        purchase: {
          title: "Купете продукти",
          description: "Купете нашите продукти за себе си и за вашите близки!",
        },
        finances: {
          title: "Финанси",
          description: "С еднократен принос вече можете да направите голяма разлика!",
        },
      },
      bankInfoTitle: "Банкова информация",
      onlineBanking: "Онлайн банкиране",
      receiver: "Получател",
      iban: "IBAN",
      bic: "BIC",
      bankByCountryTitle: "От коя държава дарявате?",
      bankByCountryIntro: "Изберете сметката за вашата държава – така банковите такси са по-ниски, а в Швейцария и Германия получавате данъчна бележка.",
      taxDeductible: "Даренията по швейцарската и германската сметка се приспадат от данъците.",
      taxBadge: "Данъчно облекчение",
      countryBulgaria: "България",
      countrySwitzerland: "Швейцария",
      countryGermany: "Германия",
      bulgariaSubtitle: "Фондация „Пеперуда“ · банков превод, PayPal и Revolut",
      switzerlandSubtitle: "Швейцарска банкова сметка чрез Globe Mission Schweiz",
      germanySubtitle: "Германска PayPal сметка",
      address: "Адрес",
      reference: "Основание / бележка",
      referenceRequired: "Моля, винаги посочвайте това основание, за да достигне дарението ви до „Пеперуда“.",
      scanSwissQr: "Сканирайте с швейцарското си приложение за е-банкиране",
      donateWithPaypal: "Дарете чрез PayPal",
      orDonateOnline: "Или дарете онлайн",
      scanPaypal: "Сканирайте, за да дарите чрез PayPal",
      scanRevolut: "Сканирайте, за да дарите чрез Revolut",
      becomeSponsor: "Станете спонсор",
      sponsorIntro: "Можете да осигурите 50% позиция за една уязвима жена с:",
      perDay: "на ден",
      perWeek: "на седмица",
      perMonth: "на месец",
      tierDay: "Осигурете 50% позиция за една уязвима жена",
      tierWeek: "Седмична подкрепа за устойчиво въздействие",
      tierMonth: "Месечен принос за трайна промяна",
      moreWaysTitle: "Още начини да допринесете:",
      moreWay1: "Организирайте собствено благотворително събитие във вашата среда!",
      moreWay2: "С редовен месечен принос ни помагате да работим по-ефективно!",
      thankYou:
        "Благодарим ви, че сте част от нашата мисия да даваме сила на жените и да укрепваме общностите.",
    },
    contact: {
      eyebrow: "Свържете се с нас",
      title: "Контакти",
      subtitle: "Имате въпроси или искате да се включите? Ще се радваме да ви чуем.",
      connectTitle: "Свържете се с нас",
      addressLabel: "Адрес",
      address: "гр. Сливен\nж.к. Даме Груев 7",
      workingTimeLabel: "Понеделник - Петък",
      workingTime: "09:00 - 16:00",
      directTitle: "Пишете ни директно",
      directText: "Независимо дали искате да станете доброволец, да дарите, да си партнирате с нас или просто да научите повече, най-бързият начин да се свържете с нас е по имейл или телефон. Ще се радваме да ви чуем.",
      emailButton: "Пишете ни",
      callButton: "Обадете се",
      orMessage: "Или ни пишете в социалните мрежи",
    },
    footer: {
      tagline: "Даваме сила на жените чрез общност, свобода и устойчив растеж.",
      organization: "Организация",
      support: "Подкрепа",
      connect: "Свържете се",
      aboutUs: "За нас",
      ourValues: "Нашите ценности",
      ourTeam: "Нашият екип",
      news: "Новини",
      donate: "Дарете",
      volunteer: "Доброволчество",
      shop: "Магазин",
      contact: "Контакти",
      rights: "2026 Пеперуда. Всички права запазени.",
      privacy: "Политика за поверителност",
      terms: "Общи условия",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      team: "Team",
      program: "Programm",
      donate: "Spenden",
      contact: "Kontakt",
      shop: "Shop",
      openMenu: "Hauptmenü öffnen",
    },
    hero: {
      tagline: "Komm! Sei! Flieg!",
      quoteBefore: "Aus dem, was alt und kaputt ist, ",
      quoteHighlight: "entsteht etwas Schönes",
      quoteAfter: ".",
      intro:
        "Peperuda ist ein Ort, an dem junge Frauen und Mütter praktische Fähigkeiten erlernen und Wissen erwerben können, das ihnen bessere Chancen auf dem Arbeitsmarkt eröffnet und ihnen ermöglicht, für ihre Kinder zu sorgen.",
      discoverMission: "Unsere Mission entdecken",
      supportUs: "Unterstützen Sie uns",
    },
    about: {
      eyebrow: "Über uns",
      butterflyBefore: " bedeutet Schmetterling. Es ist ein Ort, an den Frauen als Raupen kommen können – um eines Tages ihre Flügel auszubreiten und wie Schmetterlinge zu fliegen.",
      intro1:
        "Peperuda ist ein Ort, an dem junge Frauen und Mütter praktische Fähigkeiten erlernen und Wissen erwerben können, das ihnen bessere Chancen auf dem Arbeitsmarkt eröffnet und ihnen ermöglicht, für ihre Kinder zu sorgen.",
      intro2:
        "Viele finden aufgrund geringer Bildung und schwieriger Lebensumstände in ihren Gemeinden keine Arbeit. Deshalb verlassen sie das Land auf der Suche nach einem Job – und müssen ihre Kinder oft zurücklassen.",
      intro3:
        "Peperuda möchte Hoffnung schenken, neue Perspektiven eröffnen und Familien die Chance geben, zusammenzubleiben.",
      intro4:
        "Aus alten Stoffen und anderen wiederverwertbaren Materialien entstehen neue, handgemachte Produkte. Aus dem, was alt und kaputt ist, entsteht etwas Schönes.",
      slivenTitle: "Was geschieht in Sliven, Bulgarien?",
      slivenText:
        " Sliven gilt als bedeutendes Zentrum des Menschenhandels in Bulgarien. Sexuelle Ausbeutung ist die vorherrschende Form des Menschenhandels in der Region; viele Betroffene werden in andere europäische Länder verschleppt. Zudem steht die Stadt vor großen sozioökonomischen Herausforderungen: Sie hat den höchsten Anteil an Einwohnern in Bulgarien, die höchstens einen Grundschulabschluss haben, und Arbeitslosigkeit sowie Armut liegen über dem Landesdurchschnitt.",
      valuesTitle: "Unsere Grundwerte",
      values: {
        one: {
          title: "Die Einzelne",
          description:
            "Wir wollen jede einzelne Frau und jede einzelne Familie inmitten der Menge sehen. Jeder Mensch ist wertvoll, und in jeder Frau steckt so viel Schönheit und Potenzial.",
        },
        community: {
          title: "Gemeinschaft",
          description:
            "Wir wollen die Gemeinschaft sehen, zu der jede Frau gehört. Die ganzheitliche Stärkung einer Frau wirkt sich auf ihre gesamte Gemeinschaft aus.",
        },
        setFree: {
          title: "Freiheit",
          description:
            "Wir wollen den Wert und das Potenzial in jeder Frau entdecken, hervorbringen und fördern und sie befähigen, es weiterzugeben und in Freiheit voranzugehen.",
        },
        sustainability: {
          title: "Nachhaltigkeit",
          description:
            "Wir wollen Nachhaltigkeit in unseren Produkten sehen und nachhaltiges Wachstum und die Entwicklung von Frauen unterstützen – Wachstum, das dauerhaft auf ihre Kinder, Beziehungen, ihre Gemeinschaft und die ganze Gesellschaft wirkt.",
        },
      },
      stats: {
        education: "Niedriges Bildungsniveau",
        teenMothers: "Minderjährige Mütter",
        unemployment: "Arbeitslosenquote",
        poverty: "Armutsquote",
      },
      originTitle: "Ein Moment, in dem ein Traum geboren wurde",
      origin1:
        "Eine junge Frau steht vor einem Geschäft. Unsere Blicke treffen sich. Ich ertappe mich dabei, wie ich schnell wegschaue, in der Hoffnung, dass sie nicht auf mich zukommt. Ich wollte doch nur schnell einkaufen. Aus dem Augenwinkel sehe ich, wie sie näher kommt. Ihr Haar ist verfilzt, ihr Gesichtsausdruck leer und doch so durchdringend. Auf ihrer Kleidung und ihren Händen liegen Schichten von Schmutz. Ich bleibe stehen. Plötzlich bin ich hellwach, und bevor sie mich um Geld bitten kann, frage ich sie:",
      originQuote: "„Wie heißt du?“",
      origin2:
        "Ihr ganzes Wesen verändert sich augenblicklich. In ihren Mundwinkeln erscheint ein Lächeln, und sie sagt leise ihren Namen. Mein Blick wandert zu ihrem Bauch – sie ist hochschwanger.",
      origin3:
        "Bin ich nicht genau deshalb nach Bulgarien gezogen? Für junge Mütter, sogar minderjährige Mütter? Ich frage sie, wann der Geburtstermin ist, wie es ihr körperlich geht, ob sie schon andere Kinder hat. Ich kaufe ihr Brot und Bananen. Um Geld hat sie mich nicht mehr gebeten.",
      origin4: "Nein – dass jemand nach ihrem Namen fragt, ist ihr mehr wert als Geld.",
      originHighlight: "Jemand sieht sie. Sie ist wichtig. Sie ist jemand.",
      origin5:
        "Ich schäme mich für meine erste Reaktion, und doch bin ich dankbar, dass ich mich in diesem Moment daran erinnert habe, was wirklich zählt.",
      origin6:
        "Was ist meine Aufgabe, mein Puzzleteil, mit dem ich jungen Müttern helfen kann, Freiheit zu finden und die Würde zurückzugewinnen, die ihnen zusteht?",
    },
    team: {
      eyebrow: "Unser Team",
      title: "Die Menschen hinter Peperuda",
      subtitle: "Lernen Sie das Team kennen, das Peperuda jeden Tag mit Leben füllt.",
      photoAlt:
        "Das Peperuda-Team – Salome, Jessica und Didi – lächelnd vor einem lila Ballonbogen, geschmückt mit Papierschmetterlingen",
      funFactLabel: "Fun Fact",
      members: [
        {
          name: "Salome",
          role: "Gründerin & Geschäftsführerin",
          origin: "Aus der Schweiz",
          bio: [
            "Das ist Salome, die Gründerin und Geschäftsführerin von Peperuda. Mit dieser Organisation verwirklicht sie eine lang gehegte Vision – einen Ort zu schaffen, an dem Menschen einander begegnen, wachsen und ihr Potenzial entdecken können.",
            "Ursprünglich aus der Schweiz, zog Salome 2023 in die wunderschönen Berge von Sliven. Ihr Hintergrund in Sozialarbeit und Verkauf bringt wertvolle Erfahrung und eine besondere Perspektive in Peperuda ein.",
            "Während sie das große Ganze im Blick behält und die Organisation voranbringt, ist sie zugleich der kreative Kopf hinter unseren Nähprojekten.",
            "Vor allem liebt Salome es, Menschen zu begegnen, ihre innere Schönheit zu entdecken und ihnen zu helfen, sie zum Vorschein zu bringen.",
          ],
          funFact: "Salome liebt alles mit Punkten!",
        },
        {
          name: "Jessica",
          role: "Mitgründerin & Hebamme",
          origin: "Aus Finnland",
          bio: [
            "Das ist Jessica, Mitgründerin von Peperuda und ein unverzichtbarer Teil unseres Teams. Als ausgebildete Hebamme bringt sie einen reichen Schatz an Wissen und Erfahrung mit und bietet wertvolle Begleitung rund um Frauengesundheit, Familienleben und ganzheitliches Wohlbefinden.",
            "Ursprünglich aus Finnland, verbringt Jessica jede Woche mehrere Tage in Sliven. Mit ihrem Fachwissen, ihrer Herzlichkeit und ihrem Engagement schafft sie Gelegenheiten, in denen Frauen und Familien lernen, Gemeinschaft erleben und sich unterstützt fühlen.",
          ],
          funFact: "Jessica liebt Kaffee und alles, was rosa ist!",
        },
        {
          name: "Didi",
          role: "Buchhaltung, Verwaltung & Social Media",
          origin: "Aus Sliven, Bulgarien",
          bio: [
            "Wir stellen vor: Didi! Ohne sie wäre Peperuda einfach nicht dasselbe!",
            "Ihre Fähigkeiten und ihre Leidenschaft, verbunden mit ihrem tiefen Verständnis der bulgarischen Kultur, bringen viele verschiedene Bereiche unserer Arbeit zusammen. Sie ist zuständig für Buchhaltung, Verwaltung und Social Media und sorgt dafür, dass alles reibungslos läuft – hinter den Kulissen ebenso wie in der digitalen Welt.",
            "Da sie in Sliven aufgewachsen ist, hat Didi eine besondere Verbindung zur örtlichen Gemeinschaft. Heute ist sie ein wahrer Segen für Peperuda und für die ganze Gemeinschaft und bringt ihr Wissen, ihre Hingabe und ihr Herz in alles ein, was sie tut.",
          ],
          funFact: "Didi liebt alles, was mit Löwen zu tun hat!",
        },
      ],
    },
    program: {
      eyebrow: "Unser Programm",
      title: "Metamorphose",
      subtitle: "Kleine Hilfe hinterlässt große Spuren!",
      intro1:
        "„Metamorphose“ ist ein Programm für Frauen und Mütter, die eine schwierige Zeit in ihrem Leben durchmachen, aber ihren Wunsch nicht aufgegeben haben, zu wachsen, zu lernen und eine bessere Zukunft für sich und ihre Kinder aufzubauen. Es richtet sich an Frauen, die ihr Wissen, ihre Fähigkeiten und ihre Möglichkeiten für ein selbstständigeres Leben weiterentwickeln möchten.",
      intro2:
        "Manchmal braucht es nur eine einzige Chance, um das eigene Leben zu verändern. Deshalb verbindet „Metamorphose“ Unterstützung für die Familie mit der Möglichkeit zur Weiterentwicklung. Die Teilnehmerinnen können an Schulungen und Bildungsangeboten teilnehmen und praktische Fähigkeiten erwerben – zum Beispiel Nähen, Stricken und andere nützliche Tätigkeiten.",
      stepsTitle: "Jeder kleine Schritt zählt",
      steps1:
        "Für jeden Besuch und jede aktive Teilnahme erhalten die Frauen „Peperuda-Punkte“. Diese Punkte können gegen Produkte aus verschiedenen Kategorien eingetauscht werden, die die Familie braucht – Dinge des täglichen Bedarfs, Lebensmittel und Hygieneartikel, Kinderartikel, Kleidung und mehr. So zählt jeder Besuch.",
      steps2:
        "Eine Frau kommt, um etwas Neues zu lernen. Sie wirkt an der Herstellung neuer handgemachter Produkte mit und erhält Punkte, mit denen sie ihrer Familie helfen kann. Sie kommt wieder, lernt dazu und wird besser. Mit jedem weiteren Schritt gewinnt sie mehr Vertrauen in ihre Fähigkeiten.",
      stepsHighlight: "Das ist „Metamorphose“.",
      impact1:
        "Diese Veränderung ist dank Ihnen möglich! Jede Spende verwandelt eine kleine Hilfe in eine große Veränderung.",
      impact2:
        "Hinter jedem „Peperuda-Punkt“ steht echte Unterstützung. Mit Ihrer Spende können wir die nötigen Produkte, Materialien und Rahmenbedingungen bereitstellen, damit das Programm mehr Frauen und Familien erreicht.",
      impact3:
        "Ihre Unterstützung kann einer Frau einen Grund geben, weiterhin am Programm teilzunehmen, zu lernen, ihre Fähigkeiten zu entwickeln und daran zu glauben, dass sie ihr Leben verändern kann.",
      packagesTitle: "Sie können „Metamorphose“ unterstützen mit:",
      packages: [
        { amount: "5 €", label: "Paket „Grundbedarf“ / „Starterpaket“" },
        { amount: "10 €", label: "Paket „Zusätzliche Produkte“" },
        { amount: "20 €", label: "Paket „Für Kinder“ & „Hygieneartikel“" },
        { amount: "30 €", label: "Lohn einer Näherin für einen Monat" },
        { amount: "60 €", label: "Lohn von zwei Näherinnen für einen Monat" },
      ],
      closingLines: [
        "Nicht jede Veränderung beginnt mit einem großen Schritt.",
        "Manchmal beginnt sie mit einer Unterrichtsstunde.",
        "Mit einem neu gelernten Stich.",
        "Mit einem Besuch.",
        "Mit einem Lebensmittelpaket.",
        "Mit einer helfenden Hand.",
      ],
    },
    donate: {
      eyebrow: "Unterstützen Sie unsere Mission",
      heading: "Jeder Beitrag, ob groß oder klein, fügt unserer Geschichte ein neues Stück hinzu.",
      subtextBefore: "Welchen Betrag Sie auch geben möchten – Ihr Name bekommt einen Platz auf unserer ",
      subtextQuilt: "Peperuda-Gemeinschafts-Patchworkdecke",
      subtextAfter: " – als Würdigung Ihres Beitrags zu dieser Mission.",
      heroTitle: "Werden Sie Teil der Mission!",
      heroText:
        "Ihre Unterstützung macht einen echten Unterschied. Mit Ihrer Hilfe können Frauen neue Fähigkeiten erlernen, unabhängig werden, und Familien können zusammenbleiben.",
      investQuote: "Investieren Sie schon heute – verändern Sie die Geschichten von morgen.",
      waysToHelp: {
        share: {
          title: "Teilen",
          description:
            "Erzählen Sie Ihrer Familie, Ihren Freunden, Ihrem Arbeitsplatz oder Ihrer Organisation von Peperuda und dem, was wir tun!",
        },
        purchase: {
          title: "Produkte kaufen",
          description: "Kaufen Sie unsere Produkte für sich und Ihre Liebsten!",
        },
        finances: {
          title: "Finanzen",
          description: "Schon mit einem einmaligen Beitrag können Sie viel bewirken!",
        },
      },
      bankInfoTitle: "Bankverbindung",
      onlineBanking: "Online-Banking",
      receiver: "Empfänger",
      iban: "IBAN",
      bic: "BIC",
      bankByCountryTitle: "Aus welchem Land spenden Sie?",
      bankByCountryIntro: "Wählen Sie das Konto für Ihr Land – so bleiben die Bankgebühren niedrig, und in der Schweiz und in Deutschland erhalten Sie eine Spendenbescheinigung.",
      taxDeductible: "Spenden auf die Schweizer und deutschen Konten sind steuerlich absetzbar.",
      taxBadge: "Steuerlich absetzbar",
      countryBulgaria: "Bulgarien",
      countrySwitzerland: "Schweiz",
      countryGermany: "Deutschland",
      bulgariaSubtitle: "Stiftung Peperuda · Überweisung, PayPal & Revolut",
      switzerlandSubtitle: "Schweizer Bankkonto über Globe Mission Schweiz",
      germanySubtitle: "Deutsches PayPal-Konto",
      address: "Adresse",
      reference: "Zahlungszweck / Bemerkung",
      referenceRequired: "Bitte geben Sie immer diesen Vermerk an, damit Ihre Spende Peperuda erreicht.",
      scanSwissQr: "Mit Ihrer Schweizer E-Banking-App scannen",
      donateWithPaypal: "Mit PayPal spenden",
      orDonateOnline: "Oder online spenden",
      scanPaypal: "Scannen, um über PayPal zu spenden",
      scanRevolut: "Scannen, um über Revolut zu spenden",
      becomeSponsor: "Werden Sie Sponsor",
      sponsorIntro: "Sie können eine 50-%-Stelle für eine benachteiligte Frau sichern mit:",
      perDay: "pro Tag",
      perWeek: "pro Woche",
      perMonth: "pro Monat",
      tierDay: "Sichern Sie eine 50-%-Stelle für eine benachteiligte Frau",
      tierWeek: "Wöchentliche Unterstützung für nachhaltige Wirkung",
      tierMonth: "Monatlicher Beitrag für dauerhafte Veränderung",
      moreWaysTitle: "Weitere Möglichkeiten, beizutragen:",
      moreWay1: "Organisieren Sie Ihre eigene Spendenaktion in Ihrem Umfeld!",
      moreWay2: "Mit einem regelmäßigen monatlichen Beitrag helfen Sie uns, effektiver zu arbeiten!",
      thankYou:
        "Vielen Dank, dass Sie Teil unserer Mission sind, Frauen zu stärken und Gemeinschaften aufzubauen.",
    },
    contact: {
      eyebrow: "Nehmen Sie Kontakt auf",
      title: "Kontakt",
      subtitle: "Haben Sie Fragen oder möchten Sie sich engagieren? Wir freuen uns, von Ihnen zu hören.",
      connectTitle: "Bleiben Sie in Verbindung",
      addressLabel: "Adresse",
      address: "Sliven\nDame Gruev 7",
      workingTimeLabel: "Montag – Freitag",
      workingTime: "09:00 – 16:00",
      directTitle: "Schreiben Sie uns direkt",
      directText: "Ob Sie sich ehrenamtlich engagieren, spenden, mit uns zusammenarbeiten oder einfach mehr erfahren möchten – am schnellsten erreichen Sie uns per E-Mail oder Telefon. Wir freuen uns, von Ihnen zu hören.",
      emailButton: "E-Mail schreiben",
      callButton: "Anrufen",
      orMessage: "Oder schreiben Sie uns in den sozialen Medien",
    },
    footer: {
      tagline: "Wir stärken Frauen durch Gemeinschaft, Freiheit und nachhaltiges Wachstum.",
      organization: "Organisation",
      support: "Unterstützung",
      connect: "Kontakt",
      aboutUs: "Über uns",
      ourValues: "Unsere Werte",
      ourTeam: "Unser Team",
      news: "Neuigkeiten",
      donate: "Spenden",
      volunteer: "Ehrenamt",
      shop: "Shop",
      contact: "Kontakt",
      rights: "2026 Peperuda. Alle Rechte vorbehalten.",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
    },
  },
} as const

type WidenTranslation<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly WidenTranslation<Item>[]
    : T extends object
      ? { [Key in keyof T]: WidenTranslation<T[Key]> }
      : T

export type Translation = WidenTranslation<(typeof translations)["en"]>

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  /** Prefixes an internal path with the current locale ("/privacy-policy" -> "/bg/privacy-policy"). */
  localize: (path: string) => string
  t: Translation
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const setLang = (next: Language) => {
    if (next === lang) return
    // Remember the choice for one year so "/" can send returning visitors to their language.
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    router.push(localePath(next, stripLocale(pathname)) + window.location.hash)
  }

  const localize = (path: string) => localePath(lang, path)

  return (
    <LanguageContext.Provider value={{ lang, setLang, localize, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
