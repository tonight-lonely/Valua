const textContainer = document.querySelector('.eventsText');
const img = document.querySelector('.eventsImage');
const sliders = document.querySelectorAll('.slider-circle')
showText('1559 – Окончание Итальянских войн. Гибель Генриха II Валуа на рыцарском турнире. Подтверждение новым монархом – Франциском II – шведско-французского договора, заключенного в Монтье-сюр-Со в 1542 г. Соглашение предполагало шведское содействие французской коммерции на Балтике и помощь в борьбе против Габсбургов. Смерть Кристиана III Ольденбурга и воцарение на датском престоле Фредерика II. Возобновление датско-французских союзных договоренностей, основанных на договоре, заключенном в Фонтенбло в 1541 г.', '1.jpg');


const circle1 = document.querySelector('#circle1');

circle1.addEventListener('click', function circle1Fun() {
    showText('1559 – Окончание Итальянских войн. Гибель Генриха II Валуа на рыцарском турнире. Подтверждение новым монархом – Франциском II – шведско-французского договора, заключенного в Монтье-сюр-Со в 1542 г. Соглашение предполагало шведское содействие французской коммерции на Балтике и помощь в борьбе против Габсбургов. Смерть Кристиана III Ольденбурга и воцарение на датском престоле Фредерика II. Возобновление датско-французских союзных договоренностей, основанных на договоре, заключенном в Фонтенбло в 1541 г.', '1.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle1.classList.add('slider-circle-active')
    
});

const circle2 = document.querySelector('#circle2');

circle2.addEventListener('click', function circle1Fun() {
    showText('1560 – Смерть Густава I Васы и восшествие на шведский престол Эрика XIV. Предоставление шведским купцам широких привилегий для ведения торговли во Французском королевстве. Франциск II просит Фредерика II оказать содействие французским негоциантам на Балтике.', '2.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle2.classList.add('slider-circle-active')
});

const circle3 = document.querySelector('#circle3');

circle3.addEventListener('click', function circle1Fun() {
    showText('1561 – Присяга Ревеля (ныне – Таллинн) шведской короне. Инициация Эриком XIV морской блокады Нарвы, захваченной войсками царя Ивана Грозного в 1558 г. Отправление парижского купца Тьерри Бадуэра в Нарву. Датское посольство Георга Люкке ко французскому королевскому двору, одним из результатов которого стало дарование Фредерику II цепи ордена Святого Михаила и посвящение его в кавалеры ордена. Шведское посольство Шарля де Морне, сеньора де Варенна, результатом которого стало подтверждение новым французским монархом – Карлом IX Валуа – шведско-французских договоров, заключенных ранее. Карл IX дает свое разрешение на ввоз прусского поташа во Францию.', '3.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle3.classList.add('slider-circle-active')
});

const circle4 = document.querySelector('#circle4');

circle4.addEventListener('click', function circle1Fun() {
    showText('1562 – Обращение Карла IX к ганзетагу в Любеке по вопросу ганзейских привилегий во Франции. Ганзетаг сообщает о принятии решения отправить посольство во Францию после воцарения там прочного мира. Эрик XIV обращается к Франсуа I Лотарингскому, герцогу де Гизу, с просьбой устроить брак между ним и Марией Стюарт, королевой Шотландии.', '4.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle4.classList.add('slider-circle-active')
});

const circle5 = document.querySelector('#circle5');

circle5.addEventListener('click', function circle1Fun() {
    showText('1563 – Начало Северной семилетней войны. Новое разрешение на ввоз прусского поташа во Францию. Начало мирной посреднической миссии Шарля Киссарма, сеньора де Данзе, французского посла-резидента в Дании. Конфискация шведами корабля дьеппского купца Жака Ле Приёра, возвращавшегося из Нарвы.', '5.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle5.classList.add('slider-circle-active')
});

const circle6 = document.querySelector('#circle6');

circle6.addEventListener('click', function circle1Fun() {
    showText('1564 – Обращение Карла IX к Эрику XIV с просьбой снять блокаду русской Нарвы для обеспечения свободной коммерции французских купцов в Ливонии. Королевское поручение к адмиралу Гаспару II де Колиньи, сеньору де Шатийону, поразмышлять над предоставлением гарантий безопасности для французских негоциантов, торгующих на Балтике. Обращение Карла IX к Фредерику II с просьбой обеспечить безопасный проход для французских судов, идущих торговать в русскую Нарву. Включение в «северную коммерцию» купцов из Лилля. Первая попытка провести мирный конгресс в Ростоке с целью урегулировать датско-шведские противоречия.', '6.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle6.classList.add('slider-circle-active')
});

const circle7 = document.querySelector('#circle7');

circle7.addEventListener('click', function circle1Fun() {
    showText('1565 – Карл IX ходатайствует перед Эриком XIV за французских купцов, идущих в русскую Нарву или возвращающихся из нее. Король и Екатерина Медичи заступаются за Педера Оксе, прося Фредерика II помиловать его и вернуть на датскую службу. Посреднические переговоры Шарля де Данзе, сопровождавшиеся его поездками в Данию, Швецию и Любек. Карл IX заступается перед Фредериком II за французских рыбаков, захваченных и обезглавленных у берегов Норвегии. Кроме того, король и адмирал Колиньи просят датского короля обеспечить французским купцам, идущим на Балтику, безопасный проход через Эресуннский пролив. Миссия датского агента Андерса Лорихса во Франции, заключавшаяся в найме солдат на датскую службу.', '7.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle7.classList.add('slider-circle-active')
});

const circle8 = document.querySelector('#circle8');

circle8.addEventListener('click', function circle1Fun() {
    showText('1566 – Отказ дома Валуа разрешить набор французских наемников для датской короны. Создание Дьеппской торговой компании Жака Ива и последующий королевский запрет совершать «нарвское плавание» всем французским негоциантам, кроме тех, кто состоит в данной компании. Продолжение посреднической миссии Шарля де Данзе: инициация мирных переговоров в Фалькенберге. Начало «польского проекта» Валуа. Обращение Шарля де Данзе к ганзетагу в Любеке с просьбой как можно скорее снарядить посольство ко французскому двору.', '8.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle8.classList.add('slider-circle-active')
});

const circle9 = document.querySelector('#circle9');

circle9.addEventListener('click', function circle1Fun() {
    showText('1567 – Поручение Екатерины Медичи к Жану де Муи, сеньору де Ла Мейере, вице-адмиралу Франции, генеральному наместнику Нормандии, отыскать самых опытных нормандских лоцманов, обладающих большим опытом навигации в североевропейских морях. Новый отказ дома Валуа обеспечить найм французских солдат для датской короны. Снаряжение ганзейского посольства во Францию для ведения переговоров об открытии торговой конторы. Закрепление лилльских торговых агентов в русской Нарве.', '9.jpeg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle9.classList.add('slider-circle-active')
});

const circle10 = document.querySelector('#circle10');

circle10.addEventListener('click', function circle1Fun() {
    showText('1568 – Начало Третьей религиозной войны во Франции и срыв ганзейского посольства ко двору Валуа. Свержение Эрика XIV и восшествие на шведский престол Юхана III. Обращение нового шведского короля к Карлу IX с описанием детронизации Эрика XIV и просьбой продолжить посреднические действия, направленные на завершение Северной семилетней войны. Наращивание польского морского флота для усиления морской блокады русской Нарвы. Многократные ходатайства Карла IX перед Сигизмундом II Августом за французских купцов, ведущих торговлю на Балтике, в частности – в Русской Ливонии.ц', '10.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle10.classList.add('slider-circle-active')
});

const circle11 = document.querySelector('#circle11');

circle11.addEventListener('click', function circle1Fun() {
    showText('1569 – Продолжение посреднической миссии Шарля де Данзе. Согласование им места для проведения мирных переговоров. Попытка провести конгресс в Ростоке, закончившаяся неудачей. Спор Шарля де Данзе и Сигизмунда II Августа по поводу свободы «нарвского плавания». Валуа настаивают на скорейшем отправлении ко французскому двору польского посольства для разрешения противоречий по вопросам балтийской торговли.', '11.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle11.classList.add('slider-circle-active')
});

const circle12 = document.querySelector('#circle12');

circle12.addEventListener('click', function circle1Fun() {
    showText('1570 – Проведение Штеттинского конгресса и завершение Северной семилетней войны. Успешные посреднические усилия Шарля де Данзе приводят к росту французского влияния в Балтийском регионе. Дом Валуа продолжает пристально наблюдать за развитием событий на севере и северо-востоке Европы, в том числе – за рождением «ливонского проекта» Русского царства.', '12.jpg')
    for (let i = 0; i < sliders.length; i++) {
        sliders[i].classList.remove('slider-circle-active');
    }
    circle12.classList.add('slider-circle-active')
});













function showText(textRepl, imageSrc){
    const textTemplate = '%text%';
    const text = textTemplate.replace('%text%', textRepl);
    textContainer.innerHTML = text;

    img.src = 'img/timeline/' + imageSrc
}