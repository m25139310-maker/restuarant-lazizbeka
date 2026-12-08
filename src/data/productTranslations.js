// Localized Category names/descriptions, Dining Tables, Statuses, and all 56 Menu Products in UZ & RU

export const CATEGORY_TRANSLATIONS = {
  all: {
    uz: { name: 'Barcha taomlar', description: "AROMA ROYALE to'liq gastronomik kolleksiyasini kashf eting." },
    ru: { name: 'Всё меню', description: 'Откройте для себя полную гастрономическую коллекцию AROMA ROYALE.' }
  },
  Coffee: {
    uz: { name: 'Qahva', description: 'Single-origin espresso va mualliflik barista ichimliklari.' },
    ru: { name: 'Кофе', description: 'Спешелти-эспрессо моносортов и авторские напитки бариста.' }
  },
  Tea: {
    uz: { name: 'Choy', description: 'Bargli sara choylar, mevali damlamalar va Yaponiya matchasi.' },
    ru: { name: 'Чай', description: 'Листовые купажи, ботанические сборы и церемониальный матча.' }
  },
  'Fresh Drinks': {
    uz: { name: 'Salqin ichimliklar', description: 'Yangi siqilgan sharbatlar, limonadlar va mevali mokteyllar.' },
    ru: { name: 'Свежие напитки', description: 'Свежевыжатые соки, авторские лимонады и моктейли.' }
  },
  Breakfast: {
    uz: { name: 'Nonushta', description: 'Yangi pishirilgan briosh va sara masalliqlar bilan nafis nonushtalar.' },
    ru: { name: 'Завтраки', description: 'Изысканные утренние блюда с ремесленной выпечкой.' }
  },
  Burgers: {
    uz: { name: 'Burgerlar', description: "Saryog'li briosh bulkasida mol go'shtli mualliflik burgerlar." },
    ru: { name: 'Бургеры', description: 'Авторские бургеры на бриоши с выдержанными сырами.' }
  },
  Pizza: {
    uz: { name: 'Pitsa', description: "48 soat yetilgan neapolitan xamirida o'tinda pishirilgan pitsalar." },
    ru: { name: 'Пицца', description: 'Неаполитанская пицца на закваске 48-часовой ферментации.' }
  },
  Pasta: {
    uz: { name: 'Pasta', description: 'Tryufel, zafaron va qaymoqli souslar bilan tayyorlangan italyan pastasi.' },
    ru: { name: 'Паста', description: 'Свежая паста с трюфелем, шафраном и томлёными соусами.' }
  },
  'Main Courses': {
    uz: { name: 'Asosiy taomlar', description: 'Bosh oshpazdan sara go‘sht va baliqdan tayyorlangan mualliflik taomlari.' },
    ru: { name: 'Основные блюда', description: 'Авторские горячие блюда из отборного мяса и рыбы от шефа.' }
  },
  Salads: {
    uz: { name: 'Salatlar', description: 'Yangi ko‘katlar, italyan pishloqlari va sovuq siqilgan zaytun yog‘i.' },
    ru: { name: 'Салаты', description: 'Свежая зелень, ремесленные сыры и фирменные заправки.' }
  },
  Desserts: {
    uz: { name: 'Desertlar', description: 'Fransuz va italyan an’analaridagi nafis desertlar.' },
    ru: { name: 'Десерты', description: 'Изысканные десерты французской и итальянской классики.' }
  },
  Cakes: {
    uz: { name: 'Tortlar', description: 'Qandolatchi ustamiz har kuni pishiradigan qatlamli mualliflik tortlari.' },
    ru: { name: 'Торты', description: 'Авторские слоёные торты ежедневной выпечки от нашего шеф-кондитера.' }
  }
};

export const TABLE_TRANSLATIONS = {
  T1: {
    uz: { name: '01-stol — Deraza bo‘yi', zone: 'Asosiy zal', note: "Ko'chaga qaragan shinam burchak" },
    ru: { name: 'Стол 01 — Ниша у окна', zone: 'Основной зал', note: 'Уютная латунная ниша с видом на улицу' }
  },
  T2: {
    uz: { name: '02-stol — Baxmal divan', zone: 'Asosiy zal', note: 'Yumshoq espresso rangli baxmal o‘rindiq' },
    ru: { name: 'Стол 02 — Бархатный диван', zone: 'Основной зал', note: 'Мягкая посадка из тёмного бархата' }
  },
  T3: {
    uz: { name: '03-stol — Barista burchagi', zone: 'Espresso Bar', note: 'Baristalar mahoratini yaqindan kuzating' },
    ru: { name: 'Стол 03 — У эспрессо-бара', zone: 'Эспрессо-бар', note: 'Наблюдайте за работой шеф-бариста' }
  },
  T4: {
    uz: { name: '04-stol — Markaziy qandil stoli', zone: 'Markaziy zal', note: 'Oila va bayramona kechki ovqatlar uchun' },
    ru: { name: 'Стол 04 — Под люстрой', zone: 'Центральный зал', note: 'Идеально для семьи и торжеств' }
  },
  T5: {
    uz: { name: '05-stol — Sokin burchak', zone: 'Sokin Lounge', note: "Sham yorug'idagi shinam stol" },
    ru: { name: 'Стол 05 — Уютный угол', zone: 'Тихий лаунж', note: 'Камерный столик при свечах' }
  },
  T6: {
    uz: { name: '06-stol — Royal VIP Salon', zone: 'VIP Salon', note: "Yong'oq daraxti bilan bezatilgan yarim yopiq zal" },
    ru: { name: 'Стол 06 — Королевский VIP-салон', zone: 'VIP-салон', note: 'Приватный зал с отделкой из ореха' }
  }
};

export const STATUS_TRANSLATIONS = {
  Pending: { uz: 'Kutilmoqda', ru: 'Ожидает' },
  Preparing: { uz: 'Tayyorlanmoqda', ru: 'Готовится' },
  Ready: { uz: 'Tayyor', ru: 'Готов' },
  Completed: { uz: 'Yakunlandi', ru: 'Выполнен' },
  Cancelled: { uz: 'Bekor qilindi', ru: 'Отменён' },
  Confirmed: { uz: 'Tasdiqlangan', ru: 'Подтверждена' },
  Seated: { uz: 'Mehmonlar kelgan', ru: 'Гости за столом' }
};

export const PRODUCT_TRANSLATIONS = {
  // COFFEE
  'cof-01': {
    uz: { name: 'Royale Gold Espresso', description: "Efiopiya Yirgacheffe donalaridan tayyorlangan qo'shaloq espresso, yong'oqli quyuq krema va shokolad ta'mi bilan." },
    ru: { name: 'Рояль Голд Эспрессо', description: 'Двойной эспрессо из моносорта Эфиопия Иргачеффе с бархатной кремой и нотами тёмного какао.' }
  },
  'cof-02': {
    uz: { name: 'Baxmal Karamelli Raf', description: 'Madagaskar vanilli qaymoq va sho‘r karamel bilan ko‘pirtirilgan mualliflik espresso ichimligi.' },
    ru: { name: 'Бархатный Карамельный Раф', description: 'Авторский эспрессо, взбитый со сливками, мадагаскарской ванилью и солёной карамелью.' }
  },
  'cof-03': {
    uz: { name: 'Artisan Kapuchino Klassiko', description: "Qo'shaloq ristretto va ipakdek ko'pirtirilgan sut bilan tayyorlangan klassik italyan kapuchinosi." },
    ru: { name: 'Артизан Капучино Классико', description: 'Сбалансированный двойной ристретто с глянцевой молочной микропеной и латте-артом.' }
  },
  'cof-04': {
    uz: { name: 'Sitsiliya Pistali Latte', description: "Qovurilgan Sitsiliya pista pastasi, mayin espresso va qovurilgan pista bo'laklari bilan latte." },
    ru: { name: 'Фисташковый Латте Сицилия', description: 'Пралине из сицилийской фисташки с бархатным эспрессо, молоком и хрустящей фисташковой крошкой.' }
  },
  'cof-05': {
    uz: { name: 'Flet Uayt Rezerv', description: 'Kolumbiya Supremo qo‘shaloq espressosi va yupqa baxmal sut ko‘pigi — bodom va olxo‘ri notalari bilan.' },
    ru: { name: 'Флэт Уайт Резерв', description: 'Насыщенный двойной шот Колумбия Супремо с тонкой шёлковой молочной пеной.' }
  },
  'cof-06': {
    uz: { name: 'Kold Bryu Sitrus Tonik', description: '18 soat sovuq damlangan Keniya qahvasi, tonik, muz va karamellashgan apelsin po‘sti bilan.' },
    ru: { name: 'Колд Брю Цитрус Тоник', description: 'Кенийский колд-брю 18-часовой экстракции с тоником, льдом и карамелизированным апельсином.' }
  },
  'cof-07': {
    uz: { name: 'Belgiya Mokka Nuar', description: '70% eritilgan Belgiya qora shokoladi, espresso va yengil vanilli qaymoq bilan boy ichimlik.' },
    ru: { name: 'Бельгийский Мокка Нуар', description: 'Ганаш из 70% бельгийского тёмного шоколада с эспрессо и воздушным ванильным шантильи.' }
  },
  // TEA
  'tea-01': {
    uz: { name: 'Imperial Erl Grey Bergamot', description: 'Kalabriya bergamoti yog‘i va ko‘k bo‘tako‘z yaproqlari bilan xushbo‘y Seylon qora choyi.' },
    ru: { name: 'Императорский Эрл Грей', description: 'Крупнолистовой цейлонский чёрный чай с маслом калабрийского бергамота и лепестками василька.' }
  },
  'tea-02': {
    uz: { name: 'Marokash Yalpizli va Asalli Choy', description: "Yangi bog' yalpizi, laym qobig'i va tog' gullari asali bilan damlangan xushbo'y ko'k choy." },
    ru: { name: 'Марокканский чай с мятой и мёдом', description: 'Ароматный зелёный чай ганпаудер со свежей мятой, цедрой лайма и горным мёдом.' }
  },
  'tea-03': {
    uz: { name: 'Uji Matcha Latte', description: "Yaponiyaning Uji viloyatidan keltirilgan saralangan matcha kukuni va suli suti bilan tayyorlangan latte." },
    ru: { name: 'Церемониальный Матча Латте Удзи', description: 'Японский церемониальный матча первого урожая, взбитый бамбуковым венчиком на овсяном молоке.' }
  },
  'tea-04': {
    uz: { name: 'Chakanda va Zanjabilli Choy', description: "Ezilgan chakanda rezavorlari, yangi zanjabil ildizi, dolchin va apelsin bo'laklari bilan isituvchi choy." },
    ru: { name: 'Облепиховый чай с имбирём', description: 'Согревающий настой из протёртой облепихи, свежего корня имбиря, корицы и апельсина.' }
  },
  'tea-05': {
    uz: { name: 'Yasminli Kumush Igna Oq Choyi', description: 'Tungi yasmin gullari ifori singdirilgan noyob Fujian oq choyi kurtaklari.' },
    ru: { name: 'Белый чай Жасминовые Иглы', description: 'Нежные почки белого чая из Фуцзяни, ароматизированные живыми цветами жасмина.' }
  },
  // FRESH DRINKS
  'frd-01': {
    uz: { name: 'Mango va Marakuyya Baxmali', description: 'Alfonso mango pyuresi, yangi marakuyya, laym sharbati va gazlangan mineral suv bilan tetiklantiruvchi ichimlik.' },
    ru: { name: 'Манго-Маракуйя Вельвет', description: 'Пюре манго Альфонсо со свежей маракуйей, соком лайма и искристой минеральной водой.' }
  },
  'frd-02': {
    uz: { name: 'Anor va Rozmarinli Sprits', description: "Yangi siqilgan yoqut anor sharbati, mualliflik rozmarin siropi va gazlangan suv uyg'unligi." },
    ru: { name: 'Гранатово-розмариновый Спритц', description: 'Свежевыжатый рубиновый гранатовый сок с домашним сиропом розмарина и тоником.' }
  },
  'frd-03': {
    uz: { name: "O'rmon Mevali Karkade Limonadi", description: "Sovutilgan gibiskus choyi, yangi malina, maymunjon, Sitsiliya limoni va yalpiz bilan." },
    ru: { name: 'Ягодный лимонад с гибискусом', description: 'Охлаждённый каркаде со свежей малиной, ежевикой, сицилийским лимоном и мятой.' }
  },
  'frd-04': {
    uz: { name: 'Sitsiliya Qizil Apelsin Fresh', description: 'Shakar qo‘shilmagan, buyurtma paytida yangi siqilgan 100% tabiiy apelsin va greypfrut sharbati.' },
    ru: { name: 'Фреш из сицилийского апельсина', description: '100% свежевыжатый сок сицилийских апельсинов и грейпфрута без добавления сахара.' }
  },
  'frd-05': {
    uz: { name: 'Bodring va Buzina Fizzi', description: 'Yangi bodring tasmachalari, buzina gullari siropi, rayhon va gazlangan suv bilan yengil ichimlik.' },
    ru: { name: 'Изумрудный физз с огурцом и бузиной', description: 'Свежий огурец, кордиал из цветов бузины, сладкий базилик и игристая минеральная вода.' }
  },
  // BREAKFAST
  'brk-01': {
    uz: { name: 'Lososli Benedikt Royale', description: "Saryog'li briosh ustida ikkita pashet tuxumi, Norvegiya dudlangan lososi, ismaloq va golland sousi." },
    ru: { name: 'Бенедикт Рояль с лососем', description: 'Два яйца пашот на тёплой бриоши с норвежским лососем слабой соли, шпинатом и соусом голландез.' }
  },
  'brk-02': {
    uz: { name: 'Tryufelli Avokado Tosti', description: "Qishloq noni ustida mayin Hass avokadosi, pashet tuxumi, feta pishlog'i va oq tryufel yog'i." },
    ru: { name: 'Тост с авокадо и белым трюфелем', description: 'Ремесленный хлеб на закваске с муссом из авокадо Хасс, яйцом пашот, фетой и трюфельным маслом.' }
  },
  'brk-03': {
    uz: { name: 'Parijcha Briosh Fransuz Tosti', description: 'Karamellashgan vanilli briosh, maskarpone kremi, rezavor mevalar va chinor siropi bilan.' },
    ru: { name: 'Парижский французский тост', description: 'Карамелизированная ванильная бриошь с кремом маскарпоне, ягодным компоте и кленовым сиропом.' }
  },
  'brk-04': {
    uz: { name: 'Choyan Tovada Shakshuka Royale', description: 'Pishirilgan pomidor va qalampirli sous, ikkita fermer tuxumi, labne va issiq non bilan.' },
    ru: { name: 'Шакшука Рояль на чугунной сковороде', description: 'Томлёное рагу из томатов и печёного перца с двумя яйцами, нежным лабне и тёплой питой.' }
  },
  'brk-05': {
    uz: { name: 'Rikotta va Pistali Pankeyklar', description: "Uchta mayin limonli rikotta pankeyki, asalli saryog', yangi anjir va qovurilgan pista bilan." },
    ru: { name: 'Панкейки с рикоттой и фисташкой', description: 'Три воздушных панкейка с рикоттой и цедрой лимона, медовым маслом, инжиром и фисташками.' }
  },
  // BURGERS
  'brg-01': {
    uz: { name: 'Black Angus Tryufel Burgeri', description: "200g Black Angus mol go'shti kotleti, Gryuyer pishlog'i, karamellashgan piyoz va qora tryufel sousi." },
    ru: { name: 'Трюфельный бургер Black Angus', description: 'Котлета 200 г из мраморной говядины, выдержанный грюйер, карамелизированный лук и трюфельный айоли.' }
  },
  'brg-02': {
    uz: { name: 'Double Cheddar Smash Royale', description: "Ikkita qarsildoq smash mol go'shti kotleti, chedder pishlog'i, tuzlangan bodring va kartoshka fri." },
    ru: { name: 'Дабл Чеддер Смэш Рояль', description: 'Две хрустящие говяжьи котлеты, расплавленный чеддер, соус эспрессо-BBQ и картофель фри.' }
  },
  'brg-03': {
    uz: { name: 'Qarsildoq Tovuqli Briosh Burger', description: "24 soat ziravorli sutda marinadlangan tovuq soni, tryufelli salat va asal-xantal sousi bilan." },
    ru: { name: 'Хрустящий бургер с цыплёнком на бриоши', description: 'Сочное куриное бедро в хрустящей панировке с трюфельным коул-слоу и медово-горчичным соусом.' }
  },
  'brg-04': {
    uz: { name: 'Portobello va Hallumi Burger', description: "Grilda pishirilgan portobello qo'ziqorini, Kipr hallumi pishlog'i va shirin kartoshka fri bilan." },
    ru: { name: 'Гурмэ-бургер с портобелло и халлуми', description: 'Шляпка портобелло на гриле и обжаренный кипрский халлуми с песто из печёного перца и бататом фри.' }
  },
  // PIZZA
  'piz-01': {
    uz: { name: "Tryufel va O'rmon Qo'ziqorinli Pitsa", description: "48 soat yetilgan xamir, baxmal tryufel qaymog'i, motsarella va xushbo'y o'rmon qo'ziqorinlari." },
    ru: { name: 'Пицца Тартуфо с белыми грибами', description: 'Тесто 48-часовой ферментации, трюфельный крем, фьор-ди-латте, белые грибы и тимьян.' }
  },
  'piz-02': {
    uz: { name: 'Margarita di Bufala DOP', description: 'San-Martsano pomidor sousi, yumshoq bufala motsarellasi, yangi rayhon va zaytun yog‘i.' },
    ru: { name: 'Маргарита ди Буфала DOP', description: 'Томаты Сан-Марцано, нежная моцарелла из молока буйволицы, свежий базилик и оливковое масло.' }
  },
  'piz-03': {
    uz: { name: 'Dudlangan Pepperoni va Achchiq Asal', description: "Halol dudlangan mol go'shti pepperonisi, motsarella va achchiq gullar asali bilan qarsildoq pitsa." },
    ru: { name: 'Пепперони из говядины с острым мёдом', description: 'Хрустящая халяль-пепперони из копчёной говядины, моцарелла и пикантный мёд с перцем чили.' }
  },
  'piz-04': {
    uz: { name: "To'rt Pishloqli va Yong'oqli Pitsa", description: "Gorgonzola, Parmezan, dudlangan Skamortsa va Motsarella — qovurilgan yong'oq va asal bilan." },
    ru: { name: 'Четыре сыра с грецким орехом и мёдом', description: 'Горгонзола, пармезан, копчёная скаморца и моцарелла с обжаренным грецким орехом и мёдом.' }
  },
  'piz-05': {
    uz: { name: 'Burrata va Brezaola Rukkola', description: "Pechdan chiqqan issiq pitsa ustida butun italyan burratasi, mol go'shti brezaolasi va rukkola." },
    ru: { name: 'Пицца с бурратой, брезаолой и рукколой', description: 'Воздушная основа с вяленой говядиной брезаола, целой сливочной бурратой и свежей рукколой.' }
  },
  // PASTA
  'pas-01': {
    uz: { name: 'Qora Tryufelli Talyatelle', description: "Yangi tuxumli talyatelle, Normandiya saryog'i, 24 oylik Parmezan va yangi qirilgan qora tryufel." },
    ru: { name: 'Тальятелле с чёрным трюфелем', description: 'Свежая яичная паста в эмульсии нормандского масла, выдержанного пармезана и чёрного трюфеля.' }
  },
  'pas-02': {
    uz: { name: 'Tovuqli Fettuchini Alfredo', description: "Qaymoqli parmezan sousi, rozmarinli qovurilgan tovuq ko'kragi va yangi yanchilgan qora murch." },
    ru: { name: 'Феттучини Альфредо с цыплёнком', description: 'Шёлковый сливочный соус с пармезаном, нежной куриной грудкой в травах и свежемолотым перцем.' }
  },
  'pas-03': {
    uz: { name: 'Zafaronli Qirol Krevetkali Lingvini', description: 'Kashmir zafaroni sousida qovurilgan qirol krevetkalari, cherri pomidorlari va limon qobig‘i.' },
    ru: { name: 'Лингвини с тигровыми креветками и шафраном', description: 'Паста в нежном шафрановом биске с обжаренными тигровыми креветками и томатами конфи.' }
  },
  'pas-04': {
    uz: { name: "Dimlangan Mol Go'shtli Pappardelle", description: "8 soat past olovda dimlangan mol go'shti ragusi, rozmarin va pekorino pishlog'i bilan keng pasta." },
    ru: { name: 'Паппарделле с томлёным рагу из говядины', description: 'Широкие ленты пасты с 8-часовым рагу из говяжьих щёчек, розмарином и сыром пекорино.' }
  },
  'pas-05': {
    uz: { name: 'Pistali Pesto va Burratali Rigatoni', description: 'Rayhon va pistali yorqin pesto sousi, salqin italyan burratasi va qarag‘ay yong‘oqlari.' },
    ru: { name: 'Ригатони с фисташковым песто и бурратой', description: 'Паста аль денте в ароматном соусе песто из базилика и фисташек с нежной бурратой.' }
  },
  // MAIN COURSES
  'main-01': {
    uz: { name: 'Espresso Sousli Filet-Minyon', description: "240g sara mol go'shti bon-filesi, tryufelli kartoshka pyuresi, sparja va mualliflik espresso sousi." },
    ru: { name: 'Филе-Миньон с соусом эспрессо', description: '240 г отборной говяжьей вырезки с трюфельным муссом из картофеля, спаржей и демигласом эспрессо.' }
  },
  'main-02': {
    uz: { name: 'Qovurilgan Norvegiya Lososi', description: 'Qarsildoq po‘stli losos filesi, zafaronli gulkaram pyuresi, brokkolini va sitrusli ber-blan sousi.' },
    ru: { name: 'Обжаренный норвежский лосось', description: 'Филе лосося с хрустящей корочкой, пюре из цветной капусты, брокколини и цитрусовым соусом.' }
  },
  'main-03': {
    uz: { name: "Ziravorli Qo'zi Qovurg'alari", description: "Pista va rozmarin qobig'ida pishirilgan qo'zi qovurg'alari, sabzi va anorli sous bilan." },
    ru: { name: 'Каре ягнёнка в фисташковой корочке', description: 'Сочное каре ягнёнка с травами и фисташками, пюре из пастернака и гранатовым соусом.' }
  },
  'main-04': {
    uz: { name: 'Tryufelli Tovuq Ruleti', description: "Qo'ziqorin va ismaloq bilan to'ldirilgan tovuq filesi, smorchok qaymoqli sousi va kartoshka bilan." },
    ru: { name: 'Куриный рулет с белыми грибами и трюфелем', description: 'Супрем из фермерского цыплёнка с грибным дюкселем, соусом из сморчков и картофелем фондан.' }
  },
  'main-05': {
    uz: { name: "Grilda O'rta Yer Dengizi Sibasi", description: "Ko'mirda pishirilgan sibas filesi, zaytun va kapersli salsa-verde hamda yosh kartoshka bilan." },
    ru: { name: 'Средиземноморский сибас на гриле', description: 'Филе сибаса на углях с сицилийской сальсой верде из каперсов и оливок и печёным фенхелем.' }
  },
  'main-06': {
    uz: { name: "Oq Qo'ziqorinli Parmezan Rizotto", description: 'Karnaroli guruchida asta-sekin pishirilgan qaymoqli rizotto, oq qo‘ziqorin va qarsildoq shalfey.' },
    ru: { name: 'Ризотто с белыми грибами и пармезаном', description: 'Рис Карнароли в ароматном грибном бульоне с выдержанным пармезаном и хрустящим шалфеем.' }
  },
  // SALADS
  'sal-01': {
    uz: { name: 'Burrata va Shohona Pomidor Kapreze', description: "Butun qaymoqli burrata, shirin bog' pomidorlari, rayhon yog'i va balzamik sous." },
    ru: { name: 'Капрезе с бурратой и розовыми томатами', description: 'Целая сливочная буррата со сладкими томатами, базиликовым маслом и выдержанным бальзамиком.' }
  },
  'sal-02': {
    uz: { name: 'Qirol Krevetkali Sezar Royale', description: 'Qarsildoq romen barglari, mualliflik Sezar sousi, parmezan va grilda pishirilgan qirol krevetkalari.' },
    ru: { name: 'Цезарь Рояль с тигровыми креветками', description: 'Хрустящий ромен с фирменным соусом Цезарь, гренками бриошь, пармезаном и креветками на гриле.' }
  },
  'sal-03': {
    uz: { name: 'Iliq Steyk va Anjirli Salat', description: "Medium-rare mol go'shti bo'laklari, rukkola, karamellashgan anjir, gorgonzola va pekan yong'og'i." },
    ru: { name: 'Тёплый салат со стейком и инжиром', description: 'Сочная вырезка прожарки medium-rare с рукколой, инжиром, горгонзолой и орехом пекан.' }
  },
  'sal-04': {
    uz: { name: 'Kinoa, Avokado va Sitrus Salati', description: 'Uch xil kinoa, pishirilgan sariq lavlagi, avokado, greypfrut, anor donalari va asal-laym sousi.' },
    ru: { name: 'Салат с киноа, авокадо и цитрусами', description: 'Трёхцветное киноа, запечённая свёкла, авокадо Хасс, рубиновый грейпфрут и зёрна граната.' }
  },
  // DESSERTS
  'des-01': {
    uz: { name: 'Klassik Espresso Tiramisu Royale', description: 'Royale espressosiga botirilgan savoyardi pechenyelari, italyan maskarpone kremi va Valrhona kakaosi.' },
    ru: { name: 'Классический Тирамису Рояль', description: 'Печенье савоярди с пропиткой из эспрессо Рояль, нежный крем маскарпоне и какао Valrhona.' }
  },
  'des-02': {
    uz: { name: 'San-Sebastyan Chizkeyki', description: "Ichi mayin eruvchi baskcha chizkeyk — dasturxoningizda iliq Belgiya shokoladi quyib tortiladi." },
    ru: { name: 'Чизкейк Сан-Себастьян', description: 'Карамелизированный баскский чизкейк с тающей сердцевиной и тёплым бельгийским шоколадом.' }
  },
  'des-03': {
    uz: { name: 'Pista va Malinali Parij-Brest', description: 'Qarsildoq shuu xamiri, qovurilgan Sitsiliya pista kremi, yangi malina va maydalangan pista.' },
    ru: { name: 'Пари-Брест с фисташкой и малиной', description: 'Хрустящее заварное кольцо с фисташковым муслином, свежим малиновым кули и орехами.' }
  },
  'des-04': {
    uz: { name: 'Madagaskar Vanilli Krem-Bryule', description: 'Tabiiy vanil donachali mayin krem, qarsildoq qahrabo karamel qobig‘i va yangi rezavorlar bilan.' },
    ru: { name: 'Крем-брюле с мадагаскарской ванилью', description: 'Нежный заварной крем на стручковой ванили под хрустящей карамельной корочкой со свежими ягодами.' }
  },
  'des-05': {
    uz: { name: 'Iliq Belgiya Shokoladli Fondan', description: "70% qora shokoladli eruvchi lava-kek, Taiti vanilli muzqaymog'i va sho'r karamel bilan." },
    ru: { name: 'Тёплый шоколадный фондан', description: 'Шоколадный бисквит из 70% бельгийского шоколада с жидкой начинкой и ванильным джелато.' }
  },
  // CAKES
  'cak-01': {
    uz: { name: 'Oltin Bargli Opera Torti', description: 'Espresso siropi singdirilgan bodomli biskvit, qora shokolad ganashi, qahva kremi va yeyiladigan oltin.' },
    ru: { name: 'Торт Опера с сусальным золотом', description: 'Шесть тонких слоёв миндального бисквита с кофейным сиропом, ганашем и пищевым золотом.' }
  },
  'cak-02': {
    uz: { name: 'Imperial Asalli Medovik', description: "O'n ikkita yupqa grechixa asalli qatlam, qaymoqli smetana kremi va qovurilgan yong'oq." },
    ru: { name: 'Императорский Медовик', description: 'Двенадцать тончайших медовых коржей с нежным сметанным шантильи и пралине из грецкого ореха.' }
  },
  'cak-03': {
    uz: { name: 'Napoleon Milfey Royale', description: "Fransuz saryog'li qatlama xamiri va yengil Madagaskar vanilli qaynatma krem qatlamlari." },
    ru: { name: 'Наполеон Мильфей Рояль', description: 'Хрустящее слоёное тесто на французском масле с воздушным ванильным кремом дипломат.' }
  },
  'cak-04': {
    uz: { name: 'Qizil Baxmal va Rezavor Torti', description: "Mayin kakaoli qizil baxmal biskvit, maskarpone kremi va yangi malina konfiti." },
    ru: { name: 'Торт Красный Бархат с ягодами', description: 'Нежный бархатный бисквит с кремом маскарпоне, малиновым конфи и свежими ягодами.' }
  },
  'cak-05': {
    uz: { name: 'O‘rmon Yong‘oqli Janduia Torti', description: "Qovurilgan Pemont funduk mussi, qarsildoq feyetin asosi va sutli shokoladli janduia glazuri." },
    ru: { name: 'Ореховый торт Джандуйя', description: 'Мусс из обжаренного пьемонтского фундука, хрустящая основа и глазурь из молочного шоколада.' }
  }
};
