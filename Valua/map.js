const arrow1 = document.querySelector('.slide-arrow1');
const arrow2 = document.querySelector('.slide-arrow2');
const descriptionContainer = document.querySelector('.description');
const descriptionData = document.querySelector('.description-data');
const descriptionPlace = document.querySelector('.description-place');
const descriptionSource = document.querySelector('.description-source');
const descriptionPublic = document.querySelector('.description-publication');
const descriptionContent = document.querySelector('.description-content');

let count = -1;
const btnRotate = document.querySelector('.rotate');
const btnRotateBack = document.querySelector('.rotateBack');

const paris = document.querySelector('#paris');
const tuluza = document.querySelector('#tuluza');
const bordo = document.querySelector('#bordo');
const nyor = document.querySelector('#nyor');
const shatobrian = document.querySelector('#shatobrian');
const plesse = document.querySelector('#plesse');
const blua = document.querySelector('#blua');
const shenonso = document.querySelector('#shenonso');
const dizhon = document.querySelector('#dizhon');
const mulen = document.querySelector('#mulen');
const laSharite = document.querySelector('#laSharite');
const ambuaz = document.querySelector('#ambuaz');
const fontenblo = document.querySelector('#fontenblo');
const sans = document.querySelector('#sans');
const villerKotre = document.querySelector('#villerKotre');
const guyon = document.querySelector('#guyon');
const barLeDyuk = document.querySelector('#barLeDyuk');
const azhen = document.querySelector('#azhen')

points = [paris, tuluza, bordo, nyor, shatobrian, plesse, blua,
    shenonso, dizhon, mulen, laSharite, ambuaz, fontenblo, sans,
    villerKotre, guyon, barLeDyuk, azhen
]



const descriptions = [
    {
        descriptionsDataBase: "19 марта 1559",
        descriptionsPlaceBase: "Виллер-Котре",
        descriptionsSourceBase: "Послание Франсуа де Валуа, дофина Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Французский дофин и король-консорт Шотландии приносит соболезнования Фредерику II в связи с кончиной его отца, Кристиана III, а также просит сохранить добрые отношения между Шотландией и Данией в период нового царствования",
        indexPoints: 14,
    },
    {
        descriptionsDataBase: "15 января 1560 ",
        descriptionsPlaceBase: "Блуа",
        descriptionsSourceBase: "Послание Франциска II Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король ходатайствует за сентонжского купца Пьера Рельёна из Йер-сюр-Бруажа, обманутого датскими торговыми партнерами. Датчане обещали доставить груз соли в Гавр-де-Грас, однако продали ее в Зеландии и Оланде. Франциск II просит Фредерика II разрешить данное дело и возместить ущерб французскому негоцианту",
        indexPoints: 6,
    },
    {
        descriptionsDataBase: "26 марта 1561",
        descriptionsPlaceBase: "Фонтенбло",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.II.6. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать подтверждает прибытие Георга Люкке, посланника Фредерика II, ко французскому двору, заверяет датского монарха в приятельстве и дружбе",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "10 июня 1561",
        descriptionsPlaceBase: "Сен-Жермен-ан-Ле",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Archives des missions scientifiques et littéraires. T. IV. P. 486–487",
        descriptionsContentBase: "Король благодарит Эрика XIV за письмо, привезенное Шарлем де Морне, сеньором де Варенном, с соболезнованиями по поводу кончины Франциска II. Обещает сохранить союзные договоры между Францией и Швецией, заключенные ранее",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "14 июня 1561",
        descriptionsPlaceBase: "Сен-Жермен-ан-Ле",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Альбрехту I Гогенцоллерну, герцогу Прусскому",
        descriptionsPublicBase: "Inventare Hansischer Archive. Danziger Inventar. S. 295",
        descriptionsContentBase: "Король дает свое разрешение на ввоз прусского поташа во Францию",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "20 июля 1561", 
        descriptionsPlaceBase: "Сен-Жермен-ан-Ле",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король пишет Фредерику II о даровании ему цепи ордена Святого Михаила и посвящении в кавалеры ордена. Сообщает, что он будет ему вручен рейнграфом Иоганном Филиппом, графом фон Сальмом, который отправляется в Данию со специальной миссией",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "29 августа 1561",
        descriptionsPlaceBase: "Сен-Жермен-ан-Ле",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Бернардену Бошетелю, епископу Реннскому // BnF. Ms. Cinq cents de Colbert 390. Fol. 67–68. Оригинал",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. I. P. 231–232",
        descriptionsContentBase: "Королева-мать благодарит посла за информацию о лейпцигской свадьбе и переговорах Ольденбурга об императорской короне. Просит следить за мнением князей и ждёт данных от Данзе. Из письма узнала об отмене поездки Фредерика II и провале миссии его матери, а также о слухах насчёт брака с Бранденбургом. Просит внимательно следить за выборами римского короля.",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "26 апреля 1562",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к ганзетагу в Любеке",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 152",
        descriptionsContentBase: "Король просит выслушать Данзе по вопросу ганзейских привилегий во Франции",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: '17 июня 1562 ',
        descriptionsPlaceBase: 'Венсеннский лес',
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Эрику XIV Васа, королю Швеции // RA. DG. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Уп. в: Archives des missions scientifiques et littéraires. T. IV. P. 487 ",
        descriptionsContentBase: "Королева-мать просит шведского короля возместить французскому послу в Дании Шарлю Киссарму, сеньору де Данзе, денежные средства, переданные им в долг сеньору де Ла Розу",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: '12 апреля 1563',
        descriptionsPlaceBase: "Замок Амбуаз",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Альбрехту I Гогенцоллерну, герцогу Прусскому",
        descriptionsPublicBase: "Inventare Hansischer Archive. Danziger Inventar. S. 316",
        descriptionsContentBase: "Король дает новое разрешение на ввоз прусского поташа во Францию",
        indexPoints: 11,
    },
    {
        descriptionsDataBase: "20 апреля 1563 ",
        descriptionsPlaceBase: "Замок Шенонсо",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король заступается за Шарля де Данзе. Заверяет, что его посол никогда не вступал в заговорщические планы против датского монарха и не подстрекал Эрика XIV к войне против Дании. Утверждает, что у французского двора никогда не было планов вести тайные переговоры со шведским престолом. Выражает надежду на сохранение мира между Копенгагеном и Стокгольмом, а также заверяет Фредерика II в искренней дружбе ",
        indexPoints: 7,
    },
    {
        descriptionsDataBase: "22 октября 1563",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король благодарит Фредерика II за дружбу, сообщает о взятии Гавра и надежде на мир с Англией. Сокрушается о датско-шведской войне и сообщает об отправке Данзе с посреднической миссией в Данию, а также о готовности направить его в Швецию для мирных переговоров.",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "22 октября 1563",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать благодарит за выражение искренней дружбы и сокрушается по поводу начавшейся датско-шведской войны. Подтверждает желание короля как можно скорее отправить Данзе обратно в Данию с посреднической миссией. Просит содействовать его миротворческим усилиям",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "29 декабря 1563",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX, короля Франции, к Бернардену Бошетелю, епископу Реннскому // BnF. Ms. Cinq cents de Colbert 390. Fol. 252–253. Оригинал",
        descriptionsPublicBase: "Упом. в: Lettres de Catherine de Médicis. T. II. P. 125–126",
        descriptionsContentBase: "Король благодарит посла за сведения о браках Медичи и д'Эсте с австрийскими принцессами, а также о перевороте в Молдавии. Сообщает об отправке Данзе с миротворческой миссией, опасаясь волнений в Германии. Итоги Тридентского собора пока неизвестны, но он надеется их получить. Просит сообщить о положении Вильгельма фон Грумбаха, поднявшего восстание в империи.",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "1 марта 1564",
        descriptionsPlaceBase: "Замок Фонтенбло",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Частично опубликовано с неверной датировкой в: Archives des missions scientifiques et littéraires. T. IV. P. 487–488",
        descriptionsContentBase: "Король просит шведского губернатора освободить дьеппского купца Ле Приёра с командой, вернуть конфискованные товары и возместить ущерб, а также обеспечить свободный доступ французским негоциантам в шведские порты для торговли с Россией, угрожая в противном случае применить силу.",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "1 марта 1564",
        descriptionsPlaceBase: "Замок Фонтенбло",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Уп. с неверной датировкой в: Archives des missions scientifiques et littéraires. T. IV. P. 489",
        descriptionsContentBase: "Королева-мать сокрушается по поводу начавшихся боевых действий между датской и шведской коронами. Просит принять отправляющего в скандинавские страны Данзе и воспользоваться его посредническими услугами",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "1 марта 1564",
        descriptionsPlaceBase: "Замок Фонтенбло",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король просит принять Данзе и верить его словам. Уверяет, что ни ему, ни кому-либо из его подданных, в том числе и Данзе, никогда не придет в голову совершить что-либо противоречащее искрнеей дружбе между Францией и Данией",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "1 марта 1564",
        descriptionsPlaceBase: "Замок Фонтенбло",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать просит принять Данзе и выслушать его",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "17 марта 1564 ",
        descriptionsPlaceBase: "Санс",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Бернардену Бошетелю, епископу Реннскому // BnF. Ms. Cinq cents de Colbert 390. Fol. 277–281. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать просит посла при императорском дворе подробнейшим образом рассказать ей о битве при Чашниках (битве на Улле). Затем сообщает о предстоящем праздновании Пасхи и посланниках, отправленных в Англию, для заключения мира",
        indexPoints: 13,
    },
    {
        descriptionsDataBase: "17 апреля 1564 ",
        descriptionsPlaceBase: "Бар-ле-Дюк",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Гаспару II де Колиньи, сеньору де Шатийону, адмиралу Франции // BnF. Ms. Français 17832. Fol. 66. Оригинал",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. 2. P. 176–178",
        descriptionsContentBase: "Королева-мать обещает написать скандинавским королям после получения списка купцов от адмирала, но сомневается в безопасности плавания из-за датско-шведской войны. Просит Колиньи продумать защиту торговцев и обещает сделать всё для их свободного прохода на Балтику, что принесёт королевству выгоду.",
        indexPoints: 16,
    },
    {
        descriptionsDataBase: "8 мая 1564 ",
        descriptionsPlaceBase: "Бар-ле-Дюк",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Рябов С.М. Несбывшиеся мечты о балтийском мире: русско-французские контакты второй половины XVI века. С. 218–221",
        descriptionsContentBase: "Король просит Фредерика II обеспечить безопасный проход для французских судов, идущих торговать в русскую Нарву. Отмечает, что и датским подданным в этом случае будет обеспечена свобода торговли во Франции",
        indexPoints: 16,
    },
    {
        descriptionsDataBase: "23 мая 1564",
        descriptionsPlaceBase: "Дижон",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Бернардену Бошетелю, епископу Реннскому // BnF. Ms. Cinq cents de Colbert 390. Fol. 291–293. Оригинал",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. 2. P. 182–183",
        descriptionsContentBase: "Королева-мать сообщает послу при императорском дворе, что Данзе отправился обратно в Копенгаген с миссией по примирению королей Дании и Швеции. Сообщает, что ей известно о миротворческих усилиях императора Фердинанда I, однако стараниями Данзе она намерена показать, что французский двор также желает восстановить спокойствие в регионе и не намерен способствовать тому, чтобы пожар войны перекинулся на Германию",
        indexPoints: 8,
    },
    {
        descriptionsDataBase: "13 февраля 1565",
        descriptionsPlaceBase: "Тулуза",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король хадатайствует за дьеппского купца Франсуа Ле Эна, чье судно потерпело крушение у берегов Финляндии. Утверждает, что в Ревеле у упомянутого негоцинта конфисковали пять тысяч триста сорок два жокондаля. Просит распорядиться вернуть Ле Эну данную сумму. Отмечает, что это все, что у него осталось после кораблекрушения",
        indexPoints: 1,
    },
    {
        descriptionsDataBase: "27 февраля 1565 ",
        descriptionsPlaceBase: "Тулуза",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король заступается за Педера Оксе. Просит Фредерика II помиловать его и вновь принять на службу",
        indexPoints: 1,
    },
    {
        descriptionsDataBase: "27 февраля 1565 ",
        descriptionsPlaceBase: "Тулуза",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать заступается за Педера Оксе. Просит Фредерика II помиловать его и вновь принять на службу",
        indexPoints: 1,
    },
    {
        descriptionsDataBase: "27 марта 1565",
        descriptionsPlaceBase: "Ажен",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Уп. в: Archives des missions scientifiques et littéraires. T. IV. P. 489",
        descriptionsContentBase: "Король благодарит Эрика XIV за желание заключить мир с датской короной, а также за принятие миротворческих действий Шарля де Данзе. Просит как можно скорее определиться с местом и временем переговоров. Извиняется за задержку Данзе во Франции по причине сразившей посла болезни. Отмечает, что уже отдал приказ о его возвращении в Данию. Вновь заступается за дьеппского купца Франсуа Ле Эна. Просит не препятствовать торговле французских подданных в русской Нарве",
        indexPoints: 17,
    },
    {
        descriptionsDataBase: "27 марта 1565",
        descriptionsPlaceBase: "Ажен",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Уп. с неверной датировкой в: Archives des missions scientifiques et littéraires. T. IV. P. 489",
        descriptionsContentBase: "Королева-мать сообщает об отправлении Данзе, просит принять его",
        indexPoints: 17,
    },
    {
        descriptionsDataBase: "20 апреля 1565 ",
        descriptionsPlaceBase: "Бордо",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король, получив письма от Фредерика II и Данзе, узнал о готовности датского короля к миру со Швецией. Благодарит за принятие посредничества Данзе и просит перейти к переговорам (аналогичное воззвание направлено и шведскому королю). Извиняется за задержку Данзе из-за болезни и сообщает о его скором возвращении в Данию. Просит разобраться с захваченными у Норвегии дьеппскими рыбаками",
        indexPoints: 2,
    },
    {
        descriptionsDataBase: "20 апреля 1565 ",
        descriptionsPlaceBase: "Бордо",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Королева-мать сообщает об отправке Данзе в Данию, просит принять его в роли посредника в деле заключения мира со шведской короной",
        indexPoints: 2,
    },
    {
        descriptionsDataBase: "20 сентября 1565 ",
        descriptionsPlaceBase: "Ньор",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король вновь хадатайствует за сентонжского купца Пьера Рельёна, который так и не смог добиться возмещения убытков в Дании. Просит выслушать Данзе по этому делу и как можно скорее принять решение в пользу французского негоцианта",
        indexPoints: 3,
    },
    {
        descriptionsDataBase: "20 октября 1565 ",
        descriptionsPlaceBase: "Шатобриан",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король просит разобраться в деле рыбаков, захваченных у норвежских берегов людьми на датско-любекской службе: они были замучены и казнены. Король взывает к дружбе с Данией и положению вдов и детей, призывает выслушать Данзе, возместить ущерб, вернуть суда и скорее ответить.",
        indexPoints: 4,
    },
    {
        descriptionsDataBase: "23 ноября 1565",
        descriptionsPlaceBase: "Плесси-ле-Тур",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Эрику XIV Васа, королю Швеции // RA. Diplomatica Gallica. 2105. III. 517. Non fol. Оригинал",
        descriptionsPublicBase: "Опубликовано неполностью в: Archives des missions scientifiques et littéraires. T. IV. P. 489–490",
        descriptionsContentBase: "Король благодарит Эрика XIV за поддержку миссии Данзе и просит начать переговоры с Данией. В ответ на просьбу о поставках сообщает, что продовольствия во Франции не хватает, но остальные товары (оружие, соль, сукно) будут доставлены негоциантами, если им обеспечат безопасный проход.",
        indexPoints: 5,
    },
    {
        descriptionsPlaceBase: "Плесси-ле-Тур",
        descriptionsDataBase: "23 ноября 1565 ",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король пишет датскому монарху, что получил его письма, составленное 18 сентября. Благодарит за принятие миротворческих усилий Данзе. Просит и дальше верить послу и принимать его посреднические услуги",
        indexPoints: 5,
    },
    {
        descriptionsDataBase: "30 января 1566 ",
        descriptionsPlaceBase: "Мулен",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Gaffarel P. Le capitaine Peyrot de Monluc. P. 331–332",
        descriptionsContentBase: "Король сообщает, что получил просьбу Фредерика II о найме двух тысяч гасконских аркебузиров, но выполнить её невозможно из-за тяжёлого положения Франции: Гасконь и Гиень разорены войной и чумой. Он не может отправить солдат в Данию, лишившись их для собственной службы. Просит простить отказ и сожалеет, что мир со Швецией не достигнут.",
        indexPoints: 9,
    },
    {
        descriptionsDataBase: "30 января 1566 ",
        descriptionsPlaceBase: "Мулен",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Gaffarel P. Le capitaine Peyrot de Monluc. P. 332; Lettres de Catherine de Médicis. T. II. P. 345",
        descriptionsContentBase: "Королева-мать просит Фредерика II принять во внимание объяснения Карла IX по отказу в найме двух тысяч гасконских аркебузиров на датскую службу. Обращается к давней дружбе между Францией и Данией. Отмечает, что если бы условия позволяли, то пожелания Ольденбурга были бы исполнены",
        indexPoints: 9,
    },
    {
        descriptionsDataBase: "13 апреля 1566 ",
        descriptionsPlaceBase: "Ла-Шарите-сюр-Луар",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Фредерику II Ольденбургу, королю Дании // RAK. TKUA. SD. Frankrig. A.I.1. Non fol. Оригинал",
        descriptionsPublicBase: "Рябов С.М. Несбывшиеся мечты о балтийском мире: русско-французские контакты второй половины XVI века. С. 225–229",
        descriptionsContentBase: "Король сообщает Фредерику II, что распорядился, чтобы в течение двух следующих лет никто, кроме купца Жака Ле Приёра и его компаньонов из Дьеппа, за которых поручился адмирал Колиньи, не мог вести торговлю в русской Нарве. Отмечает, что королевскими грамотами будут снабжены исключительно данные негоцианты. Уведомляет, что в этом году Ле Приёр и его компаньоны отправятся в Русскую Ливонию на шести судах. В связи с этим просит, чтобы им был обеспечен безопасный и свободный проход",
        indexPoints: 10,
    },
    {
        descriptionsDataBase: "24 сентября 1566",
        descriptionsPlaceBase: "Гайон",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Шарлю Киссарму, сеньору де Данзе // BnF. Ms. Clairambault 355. Fol. 6123–6124. Копия",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. II. P. 386",
        descriptionsContentBase: "Король сообщает о согласии Дании и Швеции на переговоры о перемирии и просит Данзе продолжать посредничество. Запретил подданным поступать на службу к иностранным государям из дружбы с обоими монархами и из-за волнений во Фландрии. Ждёт ганзейское посольство для подтверждения привилегий. Просит поблагодарить датского короля за поддержку французских купцов в Ливонии и сообщает, что \"нарвское плавание\" разрешено только компании Жака Ива.",
        indexPoints: 15,
    },
    {
        descriptionsDataBase: "24 сентября 1566",
        descriptionsPlaceBase: "Гайон",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Шарлю Киссарму, сеньору де Данзе // BnF. Ms. Clairambault 355. Fol. 6121. Копия",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. II. P. 385–386",
        descriptionsContentBase: "Королева-мать просит посла держать ее в курсе датско-шведских переговоров. Сообщает, что во Франции сейчас все спокойно. Передает свое сожаление по поводу волнений во Фландрии, начавшихся из-за попыток установить испанскую инквизицию",
        indexPoints: 15,
    },
    {
        descriptionsDataBase: "24 января 1567",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Жану де Муи, сеньору де Ла Мейере, вице-адмиралу Франции, генеральному наместнику Нормандии // BnF. Ms. Français 23193. Fol. 37. Оригинал",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. III. P. 4",
        descriptionsContentBase: "Королева-мать просит прислать опытных нормандских лоцманов с картами северных морей. Предупреждает о польских судах, препятствующих торговле в Нарве, и просит предупредить дьеппских купцов. Обещает письма Карла IX к Сигизмунду II и поручает арестовать пиратов в Дьеппе.",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "7 апреля 1567",
        descriptionsPlaceBase: "Фонтенбло",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Шарлю Киссарму, сеньору де Данзе // BnF. Ms. Français 17832. Fol. 136. Оригинал",
        descriptionsPublicBase: "Упом. в: Lettres de Catherine de Médicis. T. III. P. 26",
        descriptionsContentBase: "Монарх просит посла донести до Фредерика II, что набор французских солдат на датскую службу невозможен по причине разгорающегося конфликта во Фландрии – на границе Французского королевства. Поручает принести извинения датскому монарху, а также сказать, что он запретил всем своим подданным, независимо от сословия, покидать пределы страны",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "7 апреля 1567",
        descriptionsPlaceBase: "Фонтенбло",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Шарлю Киссарму, сеньору де Данзе // BnF. Ms. Français 17832. Fol. 135. Оригинал",
        descriptionsPublicBase: "Lettres de Catherine de Médicis. T. III. P. 26",
        descriptionsContentBase: "Королева-мать подтверждает получение депеш от 26 февраля и 5 марта. Просит принести извинения Фредерику II за отказ Карла IX разрешить найм французских капитов и аркебузиров на датскую службу, поручая усилить возражения дополнительными доводами: у границ королевства разгорается война, и лишиться солдат было бы неблагоразумно; кроме того, французский двор не может помогать Фредерику II в ущерб Эрику XIV.",
        indexPoints: 12,
    },
    {
        descriptionsDataBase: "12 декабря 1567",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Екатерины Медичи, королевы Франции, к Шарлю Киссарму, сеньору де Данзе",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 251",
        descriptionsContentBase: "Королева-мать отправляет Данзе охранную грамоту для ганзейский послов",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "12 декабря 1567",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Жану Ферею, сеньору де Дюрескю",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 251",
        descriptionsContentBase: "Король поручает своему послу в Нидерландах добиться у Маргариты Пармской свободного и безопасного проезда для ганзейского посольства. Просит оказать всяческую поддержку дипломатическим представителям",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "12 декабря 1567",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Шарлю Киссарму, сеньору де Данзе",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 251",
        descriptionsContentBase: "Король выражает признательность за организацию ганзейского посольства. Пересылает для него охранную грамоту. Уведомляет, что дал указания своему послу в Брюсселе",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "16 января 1568",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к синдику Генриху Зудерманну и данцигскому ратману Клеофасу Мею",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 254",
        descriptionsContentBase: "Король просит отложить ганзейское посольство из-за начавшихся во Франции беспорядков",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "17 января 1568",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Жану Ферею, сеньору де Дюрескю // BnF. Ms. Français 16123. Fol. 36. Копия",
        descriptionsPublicBase: "Не опубликовано",
        descriptionsContentBase: "Король поручает сообщить ганзейским послам, что на сегодняшний день их продвижение во Францию невозможно в связи с волнениями внутри страны. Просит передать им, что сможет их принять, как только удастся установить мир в королевстве",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "30 января 1568",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к магистрату Любека",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 254",
        descriptionsContentBase: "Король вновь просит отсрочить ганзейское посольство из-за волнений во Франции. Обещает принять его позже. Выражает надежду на скорое завершение войны Любека со Швецией",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "26 февраля 1568",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к синдику Генриху Зудерману и данцигскому ратману Клеофасу Мею",
        descriptionsPublicBase: "Inventare Hansischer Archive. Band 1: Köln. S. 256",
        descriptionsContentBase: "Король просит не воспринимать отсрочку ганзейского посольства как его отмену. Замечает, что они всегда будут желанными гостями при его дворе",
        indexPoints: 0,
    },
    {
        descriptionsDataBase: "2 ноября 1570",
        descriptionsPlaceBase: "Париж",
        descriptionsSourceBase: "Послание Карла IX Валуа, короля Франции, к Шарлю Киссарму, сеньору де Данзе",
        descriptionsPublicBase: "Indberetninger fra Charles de Dançay til det franske hof om forholdene i Norden: 1567–1573. S. 116–117",
        descriptionsContentBase: "Король благодарит своего посла за верную службу и усилия в деле примирения Дании, Швеции, Любека и Польши. Очень рад, что его посредническая миссия в скором времени завершится заключением соглашения в Штеттине. Подтверждает роль Данзе как посредника на переговорах",
        indexPoints: 0,
    },
]


function showDescription(index, newPoint, lastPoint) {
    descriptionData.innerHTML = descriptions[index].descriptionsDataBase;
    descriptionPlace.innerHTML = descriptions[index].descriptionsPlaceBase;
    descriptionSource.innerHTML = descriptions[index].descriptionsSourceBase;
    descriptionPublic.innerHTML = descriptions[index].descriptionsPublicBase;
    descriptionContent.innerHTML = descriptions[index].descriptionsContentBase;
    if (lastPoint !== undefined){
        points[lastPoint].classList.remove('active-point');
    }
    points[newPoint].classList.add('active-point');
};

arrow1.addEventListener("click", function() {
    descriptionContainer.classList.remove('opacity');
    descriptionContainer.classList.remove('card-container-rotate'); 
    if (count > 0) {
        count = count - 1;
        showDescription(count, descriptions[count].indexPoints, descriptions[count + 1].indexPoints);
    }
});

arrow2.addEventListener("click", function() {
    descriptionContainer.classList.remove('opacity');
    descriptionContainer.classList.remove('card-container-rotate'); 

    if (count < 49) {
        count = count + 1;
        if (count === 0){
            showDescription(count, descriptions[count].indexPoints)
        } else{
            showDescription(count, descriptions[count].indexPoints, descriptions[count - 1].indexPoints);
        }
    }
});

btnRotate.addEventListener("click", function() {
    descriptionContainer.classList.toggle('card-container-rotate');
});

btnRotateBack.addEventListener("click", function() {
    descriptionContainer.classList.toggle('card-container-rotate');
});