const COURSE_WORDS = [

    // People & Family//
    { id: "nn1", term: "가족", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "gajok", pron: "ga-jok (approximate)", def: "Family.", ex: "우리 가족은 네 명이에요.", extr: "My family has four people.", status: "new" },
    { id: "nn2", term: "부모", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "bumo", pron: "bu-mo (approximate)", def: "Parent / Parents.", ex: "부모를 사랑해요.", extr: "I love my parents.", status: "new" },
    { id: "nn3", term: "부모님", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "bumonim", pron: "bu-mo-nim (approximate)", def: "Parent / Parents (respectful term).", ex: "부모님과 함께 살아요.", extr: "I live with my parents.", status: "new" },
    { id: "nn4", term: "어머니", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "eomeoni", pron: "eo-meo-ni (approximate)", def: "Mother (formal).", ex: "어머니가 집에 계세요.", extr: "Mother is at home.", status: "new" },
    { id: "nn5", term: "엄마", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "eomma", pron: "eom-ma (approximate)", def: "Mum (casual).", ex: "엄마가 요리해요.", extr: "Mom cooks.", status: "new" },
    { id: "nn6", term: "아버지", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "abeoji", pron: "a-beo-ji (approximate)", def: "Father (formal).", ex: "아버지는 신문을 읽으세요.", extr: "Father reads the newspaper.", status: "new" },
    { id: "nn7", term: "아빠", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "appa", pron: "ap-pa (approximate)", def: "Dad (casual).", ex: "아빠는 회사에 가요.", extr: "Dad goes to work.", status: "new" },
    { id: "nn8", term: "아들", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "adeul", pron: "a-deul (approximate)", def: "Son.", ex: "아들이 축구를 해요.", extr: "The son plays soccer.", status: "new" },
    { id: "nn9", term: "딸", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "ttal", pron: "ttal (approximate)", def: "Daughter.", ex: "딸이 피아노를 쳐요.", extr: "The daughter plays the piano.", status: "new" },

    // === Lesson 2 – Siblings (People & Family) ===
    { id: "nn10", term: "형", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "hyeong", pron: "hyeong (approximate)", def: "An older brother (for men).", ex: "형이 운동해요.", extr: "My older brother exercises.", status: "new" },
    { id: "nn11", term: "누나", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "nuna", pron: "nu-na (approximate)", def: "An older sister (for men).", ex: "누나가 친절해요.", extr: "My older sister is kind.", status: "new" },
    { id: "nn12", term: "오빠", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "oppa", pron: "op-pa (approximate)", def: "An older brother (for women).", ex: "오빠가 학생이에요.", extr: "My older brother is a student.", status: "new" },
    { id: "nn13", term: "언니", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "eonni", pron: "eon-ni (approximate)", def: "An older sister (for women).", ex: "언니가 학교에 가요.", extr: "My older sister goes to school.", status: "new" },
    { id: "nn14", term: "동생", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "dongsaeng", pron: "dong-saeng (approximate)", def: "A younger sibling.", ex: "동생이 어려요.", extr: "My younger sibling is young.", status: "new" },
    { id: "nn15", term: "남동생", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "namdongsaeng", pron: "nam-dong-saeng (approximate)", def: "A younger brother.", ex: "남동생이 게임을 해요.", extr: "My younger brother plays games.", status: "new" },
    { id: "nn16", term: "여동생", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "yeodongsaeng", pron: "yeo-dong-saeng (approximate)", def: "A younger sister.", ex: "여동생이 노래를 불러요.", extr: "My younger sister sings a song.", status: "new" },
    { id: "nn17", term: "친~", pos: "Adjective", section: "Adjective", level: "Beginner", category: "People & Family", cls: 1, roman: "chin", pron: "chin (approximate)", def: "Blood related.", ex: "친형과 같이 살아요.", extr: "I live together with my biological older brother.", status: "new" },

    // === Lesson 3 – Extended Family (People & Family) ===
    { id: "nn18", term: "친", pos: "Adjective", section: "Adjective", level: "Beginner", category: "People & Family", cls: 1, roman: "chin", pron: "chin (approximate)", def: "Father's side.", ex: "친할머니가 서울에 계세요.", extr: "My paternal grandmother is in Seoul.", status: "new" },
    { id: "nn19", term: "외", pos: "Adjective", section: "Adjective", level: "Beginner", category: "People & Family", cls: 1, roman: "oe", pron: "oe (approximate)", def: "Mother's side.", ex: "외삼촌이 오셨어요.", extr: "My maternal uncle came.", status: "new" },
    { id: "nn20", term: "조부모님", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "jobumonim", pron: "jo-bu-mo-nim (approximate)", def: "Grandparents.", ex: "조부모님을 자주 찾아봬요.", extr: "I visit my grandparents often.", status: "new" },
    { id: "nn21", term: "할아버지", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "harabeoji", pron: "ha-ra-beo-ji (approximate)", def: "Grandfather.", ex: "할아버지가 산책하세요.", extr: "Grandfather takes a walk.", status: "new" },
    { id: "nn22", term: "할머니", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "halmeoni", pron: "hal-meo-ni (approximate)", def: "Grandmother.", ex: "할머니가 따뜻해요.", extr: "Grandmother is warm.", status: "new" },
    { id: "nn23", term: "삼촌", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "samchon", pron: "sam-chon (approximate)", def: "Uncle.", ex: "삼촌이 선물을 줬어요.", extr: "Uncle gave a gift.", status: "new" },
    { id: "nn24", term: "고모", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "gomo", pron: "go-mo (approximate)", def: "Aunt (father's side).", ex: "고모가 부산에 살아요.", extr: "My paternal aunt lives in Busan.", status: "new" },
    { id: "nn25", term: "이모", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "imo", pron: "i-mo (approximate)", def: "Aunt (mother's side).", ex: "이모가 맛있는 음식을 만들어요.", extr: "Aunt makes delicious food.", status: "new" },
    { id: "nn26", term: "사촌", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "sachon", pron: "sa-chon (approximate)", def: "Cousin.", ex: "사촌과 같이 놀아요.", extr: "I play with my cousin.", status: "new" },
    { id: "nn27", term: "조카", pos: "Noun", section: "Noun", level: "Beginner", category: "People & Family", cls: 1, roman: "joka", pron: "jo-ka (approximate)", def: "Nephew & niece.", ex: "조카가 귀여워요.", extr: "My niece/nephew is cute.", status: "new" },

    // === Lesson 4 – Clothes (Tops) ===
    { id: "nn28", term: "옷", pos: "Noun", section: "Noun", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "ot", pron: "ot (approximate)", def: "Clothes.", ex: "옷을 입어요.", extr: "I wear clothes.", status: "new" },
    { id: "nn29", term: "윗도리", pos: "Noun", section: "Noun", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "witdori", pron: "wit-do-ri (approximate)", def: "A top.", ex: "윗도리를 골라요.", extr: "I pick a top.", status: "new" },
    { id: "nn30", term: "셔츠", pos: "Noun", section: "Noun", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "syeocheu", pron: "syeo-cheu (approximate)", def: "A shirt.", ex: "셔츠를 입어요.", extr: "I wear a shirt.", status: "new" },
    { id: "nn31", term: "티셔츠", pos: "Noun", section: "Noun", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "tisyeocheu", pron: "ti-syeo-cheu (approximate)", def: "A t-shirt.", ex: "티셔츠를 입어요.", extr: "I wear a t-shirt.", status: "new" },
    { id: "nn32", term: "러닝셔츠", pos: "Noun", section: "Noun", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "reoning syeocheu", pron: "reo-ning-syeo-cheu (approximate)", def: "A vest / undershirt.", ex: "안에 러닝셔츠를 입어요.", extr: "I wear an undershirt inside.", status: "new" },
    { id: "nn33", term: "반팔", pos: "Adjective", section: "Adjective", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "banpal", pron: "ban-pal (approximate)", def: "Short-sleeve.", ex: "여름에는 반팔을 입어요.", extr: "In summer, I wear short sleeves.", status: "new" },
    { id: "nn34", term: "긴팔", pos: "Adjective", section: "Adjective", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "ginpal", pron: "gin-pal (approximate)", def: "Long-sleeve.", ex: "겨울에는 긴팔을 입어요.", extr: "In winter, I wear long sleeves.", status: "new" },
    { id: "nn35", term: "입다", pos: "Verb", section: "Verb", level: "Beginner", category: "Clothes (Tops)", cls: 1, roman: "ipda", pron: "ip-da (approximate)", def: "To wear.", ex: "새 옷을 입다.", extr: "To wear new clothes.", status: "new" },

    // === Lesson 5 – Women's Clothes ===
    { id: "nn36", term: "치마", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "chima", pron: "chi-ma (approximate)", def: "A skirt.", ex: "치마를 입어요.", extr: "I wear a skirt.", status: "new" },
    { id: "nn37", term: "미니스커트", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "miniseukeoteu", pron: "mi-ni-seu-keo-teu (approximate)", def: "A miniskirt.", ex: "미니스커트가 예뻐요.", extr: "The miniskirt is pretty.", status: "new" },
    { id: "nn38", term: "블라우스", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "beullauseu", pron: "beul-la-u-seu (approximate)", def: "A blouse.", ex: "블라우스를 입어요.", extr: "I wear a blouse.", status: "new" },
    { id: "nn39", term: "원피스", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "wonpiseu", pron: "won-pi-seu (approximate)", def: "A dress.", ex: "원피스를 샀어요.", extr: "I bought a dress.", status: "new" },
    { id: "nn40", term: "드레스", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "deureseu", pron: "deu-re-seu (approximate)", def: "A dress.", ex: "파티에 드레스를 입어요.", extr: "I wear a dress to the party.", status: "new" },
    { id: "nn41", term: "레깅스", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "regingseu", pron: "re-ging-seu (approximate)", def: "Leggings.", ex: "레깅스를 신고 운동해요.", extr: "I wear leggings and exercise.", status: "new" },
    { id: "nn42", term: "정장", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "jeongjang", pron: "jeong-jang (approximate)", def: "Formal clothes (suit).", ex: "정장을 입어요.", extr: "I wear formal clothes.", status: "new" },
    { id: "nn43", term: "여성", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "yeoseong", pron: "yeo-seong (approximate)", def: "Women's.", ex: "여성 정장이 많아요.", extr: "There are many women's suits.", status: "new" },
    { id: "nn44", term: "남성", pos: "Noun", section: "Noun", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "namseong", pron: "nam-seong (approximate)", def: "Men's.", ex: "남성 정장을 골라요.", extr: "I pick a men's suit.", status: "new" },
    { id: "nn45", term: "입어요", pos: "Verb", section: "Verb", level: "Beginner", category: "Women's Clothes", cls: 1, roman: "ibeoyo", pron: "i-beo-yo (approximate)", def: "To wear (polite form).", ex: "코트를 입어요.", extr: "I wear a coat.", status: "new" },

    // === Lesson 6 – Trousers & Jumpers ===
    { id: "nn46", term: "바지", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "baji", pron: "ba-ji (approximate)", def: "Trousers & pants.", ex: "바지를 입어요.", extr: "I wear trousers/pants.", status: "new" },
    { id: "nn47", term: "청바지", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "cheongbaji", pron: "cheong-ba-ji (approximate)", def: "Jeans.", ex: "청바지를 입어요.", extr: "I wear jeans.", status: "new" },
    { id: "nn48", term: "반바지", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "banbaji", pron: "ban-ba-ji (approximate)", def: "Shorts.", ex: "더워서 반바지를 입어요.", extr: "Because it's hot, I wear shorts.", status: "new" },
    { id: "nn49", term: "스웨터", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "seuweteo", pron: "seu-we-teo (approximate)", def: "A sweater.", ex: "스웨터를 입어요.", extr: "I wear a sweater.", status: "new" },
    { id: "nn50", term: "카디건", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "kadigeon", pron: "ka-di-geon (approximate)", def: "A cardigan.", ex: "카디건을 걸쳐요.", extr: "I throw on a cardigan.", status: "new" },
    { id: "nn51", term: "조끼", pos: "Noun", section: "Noun", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "jokki", pron: "jok-ki (approximate)", def: "A waistcoat/vest.", ex: "조끼가 따뜻해요.", extr: "The vest is warm.", status: "new" },
    { id: "nn52", term: "입어요", pos: "Verb", section: "Verb", level: "Beginner", category: "Trousers & Jumpers", cls: 1, roman: "ibeoyo", pron: "i-beo-yo (approximate)", def: "To wear (polite form).", ex: "바지와 스웨터를 입어요.", extr: "I wear pants and a sweater.", status: "new" },
    // === Lesson 7 – Fashion Accessories ===
    { id: "nn53", term: "가방", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "gabang", pron: "ga-bang (approximate)", def: "A bag.", ex: "가방을 메다.", extr: "To put a bag over the shoulder / carry a bag.", status: "new" },
    { id: "nn54", term: "핸드백", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "haendeubaek", pron: "haen-deu-baek (approximate)", def: "A handbag.", ex: "핸드백을 들다.", extr: "To carry a handbag.", status: "new" },
    { id: "nn55", term: "지갑", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "jigap", pron: "ji-gap (approximate)", def: "A wallet / purse.", ex: "지갑을 찾아요.", extr: "I look for my wallet.", status: "new" },
    { id: "nn56", term: "벨트", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "belteu", pron: "bel-teu (approximate)", def: "A belt.", ex: "벨트를 차다.", extr: "To wear / wrap a belt around.", status: "new" },
    { id: "nn57", term: "허리띠", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "heoritti", pron: "heo-ri-tti (approximate)", def: "A belt.", ex: "허리띠를 매다.", extr: "To wear / fasten a belt.", status: "new" },
    { id: "nn58", term: "안경", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "angyeong", pron: "an-gyeong (approximate)", def: "Glasses.", ex: "안경을 쓰다.", extr: "To wear glasses.", status: "new" },
    { id: "nn59", term: "선글라스", pos: "Noun", section: "Noun", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "seongeullaseu", pron: "seon-geul-la-seu (approximate)", def: "Sunglasses.", ex: "선글라스를 써요.", extr: "I wear sunglasses.", status: "new" },
    { id: "nn60", term: "메다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "meda", pron: "me-da (approximate)", def: "To put something over the shoulder.", ex: "가방을 메다.", extr: "To put a bag over the shoulder.", status: "new" },
    { id: "nn61", term: "들다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "deulda", pron: "deul-da (approximate)", def: "To lift / carry.", ex: "핸드백을 들다.", extr: "To carry a handbag.", status: "new" },
    { id: "nn62", term: "차다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "chada", pron: "cha-da (approximate)", def: "To wrap around a part of a body.", ex: "벨트를 차다.", extr: "To wrap a belt around.", status: "new" },
    { id: "nn63", term: "매다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "maeda", pron: "mae-da (approximate)", def: "To fasten.", ex: "허리띠를 매다.", extr: "To fasten a belt.", status: "new" },
    { id: "nn64", term: "하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "hada", pron: "ha-da (approximate)", def: "To do.", ex: "머리띠를 하다.", extr: "To wear a hairband.", status: "new" },
    { id: "nn65", term: "쓰다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fashion Accessories", cls: 1, roman: "sseuda", pron: "sseu-da (approximate)", def: "To put something around the face, head.", ex: "안경을 쓰다.", extr: "To wear glasses.", status: "new" },

    // === Lesson 8 – Jewellery & Accessory ===
    { id: "nn66", term: "목걸이", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "mokgeori", pron: "mok-geo-ri (approximate)", def: "A necklace.", ex: "목걸이를 걸다.", extr: "To wear / hang a necklace.", status: "new" },
    { id: "nn67", term: "귀걸이", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "gwigeori", pron: "gwi-geo-ri (approximate)", def: "An earring.", ex: "귀걸이를 해요.", extr: "I wear earrings.", status: "new" },
    { id: "nn68", term: "반지", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "banji", pron: "ban-ji (approximate)", def: "A ring.", ex: "반지를 끼다.", extr: "To wear / fit a ring.", status: "new" },
    { id: "nn69", term: "팔찌", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "paljji", pron: "pal-jji (approximate)", def: "A bracelet.", ex: "팔찌가 예뻐요.", extr: "The bracelet is pretty.", status: "new" },
    { id: "nn70", term: "시계", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "sigye", pron: "si-gye (approximate)", def: "A watch.", ex: "시계를 차다.", extr: "To wear / wrap a watch around the wrist.", status: "new" },
    { id: "nn71", term: "머리띠", pos: "Noun", section: "Noun", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "meoritti", pron: "meo-ri-tti (approximate)", def: "A hairband.", ex: "머리띠를 하다.", extr: "To wear a hairband.", status: "new" },
    { id: "nn72", term: "걸다", pos: "Verb", section: "Verb", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "geolda", pron: "geol-da (approximate)", def: "To hang.", ex: "목걸이를 걸다.", extr: "To wear / hang a necklace.", status: "new" },
    { id: "nn73", term: "끼다", pos: "Verb", section: "Verb", level: "Beginner", category: "Jewellery & Accessory", cls: 1, roman: "kkida", pron: "kki-da (approximate)", def: "To fit tightly.", ex: "반지를 끼다.", extr: "To wear / fit a ring.", status: "new" },

    // === Lesson 9 – Winter Clothes ===
    { id: "nn74", term: "재킷", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "jaekit", pron: "jae-kit (approximate)", def: "A jacket.", ex: "재킷을 입어요.", extr: "I wear a jacket.", status: "new" },
    { id: "nn75", term: "코트", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "koteu", pron: "ko-teu (approximate)", def: "A coat.", ex: "코트를 입다.", extr: "To wear a coat.", status: "new" },
    { id: "nn76", term: "목도리", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "mokdori", pron: "mok-do-ri (approximate)", def: "A scarf.", ex: "목도리를 두르다.", extr: "To wear / wrap a scarf around the neck/head.", status: "new" },
    { id: "nn77", term: "장갑", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "janggap", pron: "jang-gap (approximate)", def: "Gloves.", ex: "장갑을 끼다.", extr: "To wear / fit gloves.", status: "new" },
    { id: "nn78", term: "우산", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "usan", pron: "u-san (approximate)", def: "An umbrella.", ex: "우산을 써요.", extr: "I use/hold an umbrella.", status: "new" },
    { id: "nn79", term: "모자", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "moja", pron: "mo-ja (approximate)", def: "A hat.", ex: "모자를 쓰다.", extr: "To wear a hat.", status: "new" },
    { id: "nn80", term: "켤레", pos: "Noun", section: "Noun", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "kyeolle", pron: "kyeol-le (approximate)", def: "A pair.", ex: "장갑 한 켤레.", extr: "A pair of gloves.", status: "new" },
    { id: "nn81", term: "두르다", pos: "Verb", section: "Verb", level: "Beginner", category: "Winter Clothes", cls: 1, roman: "dureuda", pron: "du-reu-da (approximate)", def: "To wrap around our body.", ex: "목도리를 두르다.", extr: "To wrap a scarf around.", status: "new" },

    // === Lesson 10 – Underwear ===
    { id: "nn82", term: "속옷", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "sogot", pron: "so-got (approximate)", def: "Underwear.", ex: "속옷을 입다.", extr: "To wear underwear.", status: "new" },
    { id: "nn83", term: "팬티", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "paenti", pron: "paen-ti (approximate)", def: "Underpants.", ex: "새 팬티를 샀어요.", extr: "I bought new underpants.", status: "new" },
    { id: "nn84", term: "브래지어", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "beuraejieo", pron: "beu-rae-ji-eo (approximate)", def: "A brassiere.", ex: "브래지어를 착용해요.", extr: "To wear a brassiere.", status: "new" },
    { id: "nn85", term: "브라자", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "beuraja", pron: "beu-ra-ja (approximate)", def: "A bra (old-fashioned).", ex: "브라자는 옛날 말이에요.", extr: "Buraja is an old-fashioned word.", status: "new" },
    { id: "nn86", term: "브라", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "beura", pron: "beu-ra (approximate)", def: "A bra (commonly used).", ex: "편한 브라를 골라요.", extr: "I pick a comfortable bra.", status: "new" },
    { id: "nn87", term: "내복", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "naebok", pron: "nae-bok (approximate)", def: "Long johns.", ex: "추워서 내복을 입어요.", extr: "Because it's cold, I wear long johns.", status: "new" },
    { id: "nn88", term: "잠옷", pos: "Noun", section: "Noun", level: "Beginner", category: "Underwear", cls: 1, roman: "jamot", pron: "ja-mot (approximate)", def: "Pyjamas.", ex: "잠옷을 입다.", extr: "To wear pyjamas.", status: "new" },
    { id: "nn89", term: "삼각", pos: "Adjective", section: "Adjective", level: "Beginner", category: "Underwear", cls: 1, roman: "samgak", pron: "sam-gak (approximate)", def: "Triangular.", ex: "삼각 팬티를 입어요.", extr: "I wear triangular briefs/underpants.", status: "new" },
    { id: "nn90", term: "사각", pos: "Adjective", section: "Adjective", level: "Beginner", category: "Underwear", cls: 1, roman: "sagak", pron: "sa-gak (approximate)", def: "Square.", ex: "사각 팬티가 편해요.", extr: "Square boxer briefs are comfortable.", status: "new" },

    // === Lesson 11 – Shoes ===
    { id: "nn91", term: "신발", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "sinbal", pron: "sin-bal (approximate)", def: "Shoes (general word).", ex: "신발 한 켤레.", extr: "A pair of shoes.", status: "new" },
    { id: "nn92", term: "구두", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "gudu", pron: "gu-du (approximate)", def: "Formal shoes.", ex: "구두를 신다.", extr: "To wear formal shoes.", status: "new" },
    { id: "nn93", term: "운동화", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "undonghwa", pron: "un-dong-hwa (approximate)", def: "Sneakers / trainers.", ex: "운동화를 신다.", extr: "To wear sneakers / trainers.", status: "new" },
    { id: "nn94", term: "부츠", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "bucheu", pron: "bu-cheu (approximate)", def: "Boots.", ex: "부츠를 신어요.", extr: "I wear boots.", status: "new" },
    { id: "nn95", term: "샌들", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "saendeul", pron: "saen-deul (approximate)", def: "Sandals.", ex: "여름에 샌들을 신어요.", extr: "I wear sandals in summer.", status: "new" },
    { id: "nn96", term: "양말", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "yangmal", pron: "yang-mal (approximate)", def: "Socks.", ex: "양말 한 켤레.", extr: "A pair of socks.", status: "new" },
    { id: "nn97", term: "켤레", pos: "Noun", section: "Noun", level: "Beginner", category: "Shoes", cls: 1, roman: "kyeolle", pron: "kyeol-le (approximate)", def: "A pair.", ex: "양말 한 켤레.", extr: "A pair of socks.", status: "new" },
    { id: "nn98", term: "신다", pos: "Verb", section: "Verb", level: "Beginner", category: "Shoes", cls: 1, roman: "sinda", pron: "sin-da (approximate)", def: "To wear (to put on things around our feet).", ex: "운동화를 신다.", extr: "To wear sneakers/trainers.", status: "new" },
    
    // === Lesson 12 – Colours 1 ===
    { id: "nn99", term: "색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "saek", pron: "saek (approximate)", def: "Colour.", ex: "예쁜 색이에요.", extr: "It's a pretty colour.", status: "new" },
    { id: "nn100", term: "색깔", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "saekkkal", pron: "saek-kkal (approximate)", def: "Colour.", ex: "무슨 색깔을 좋아해요?", extr: "What colour do you like?", status: "new" },
    { id: "nn101", term: "검은색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "geomeunsaek", pron: "geo-meun-saek (approximate)", def: "Black.", ex: "검은 신발을 신어요.", extr: "I wear black shoes.", status: "new" },
    { id: "nn102", term: "하얀색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "hayansaek", pron: "ha-yan-saek (approximate)", def: "White.", ex: "하얀 셔츠를 입어요.", extr: "I wear a white shirt.", status: "new" },
    { id: "nn103", term: "파란색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "paransaek", pron: "pa-ran-saek (approximate)", def: "Blue.", ex: "파란 가방이 있어요.", extr: "I have a blue bag.", status: "new" },
    { id: "nn104", term: "빨간색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "ppalgansaek", pron: "ppal-gan-saek (approximate)", def: "Red.", ex: "빨간색 사과를 먹어요.", extr: "I eat a red apple.", status: "new" },
    { id: "nn105", term: "노란색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 1", cls: 1, roman: "noransaek", pron: "no-ran-saek (approximate)", def: "Yellow.", ex: "노란색 우산이 예뻐요.", extr: "The yellow umbrella is pretty.", status: "new" },

    // === Lesson 13 – Colours 2 ===
    { id: "nn106", term: "회색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "hoesaek", pron: "hoe-saek (approximate)", def: "Grey.", ex: "회색 코트를 입어요.", extr: "I wear a grey coat.", status: "new" },
    { id: "nn107", term: "갈색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "galsaek", pron: "gal-saek (approximate)", def: "Brown.", ex: "갈색 지갑을 들어요.", extr: "I carry a brown wallet.", status: "new" },
    { id: "nn108", term: "주황색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "juhwangsaek", pron: "ju-hwang-saek (approximate)", def: "Orange.", ex: "주황색 귤이 많아요.", extr: "There are many orange tangerines.", status: "new" },
    { id: "nn109", term: "초록색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "choroksaek", pron: "cho-rok-saek (approximate)", def: "Green.", ex: "초록색 티셔츠를 입어요.", extr: "I wear a green t-shirt.", status: "new" },
    { id: "nn110", term: "보라색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "borasaek", pron: "bo-ra-saek (approximate)", def: "Purple.", ex: "보라색 스웨터를 골라요.", extr: "I pick a purple sweater.", status: "new" },
    { id: "nn111", term: "분홍색", pos: "Noun", section: "Noun", level: "Beginner", category: "Colours 2", cls: 1, roman: "bunhongsaek", pron: "bun-hong-saek (approximate)", def: "Pink.", ex: "분홍색 우산을 써요.", extr: "I use a pink umbrella.", status: "new" },

    // === Lesson 14 – Fruit ===
    { id: "nn112", term: "사과", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "sagwa", pron: "sa-gwa (approximate)", def: "An apple.", ex: "사과를 깎다.", extr: "To peel an apple.", status: "new" },
    { id: "nn113", term: "배", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "bae", pron: "bae (approximate)", def: "A pear.", ex: "배가 달콤해요.", extr: "The pear is sweet.", status: "new" },
    { id: "nn114", term: "복숭아", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "boksunga", pron: "bok-sung-a (approximate)", def: "A peach.", ex: "복숭아를 좋아해요.", extr: "I like peaches.", status: "new" },
    { id: "nn115", term: "귤", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "gyul", pron: "gyul (approximate)", def: "A tangerine.", ex: "귤을 까다.", extr: "To peel a tangerine.", status: "new" },
    { id: "nn116", term: "수박", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "subak", pron: "su-bak (approximate)", def: "A watermelon.", ex: "수박을 자르다.", extr: "To cut a watermelon.", status: "new" },
    { id: "nn117", term: "딸기", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "ttalgi", pron: "ttal-gi (approximate)", def: "A strawberry.", ex: "딸기가 맛있어요.", extr: "The strawberries are delicious.", status: "new" },
    { id: "nn118", term: "포도", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "podo", pron: "po-do (approximate)", def: "A grape.", ex: "포도를 씻다.", extr: "To wash a grape.", status: "new" },
    { id: "nn119", term: "껍질", pos: "Noun", section: "Noun", level: "Beginner", category: "Fruit", cls: 1, roman: "kkeopjil", pron: "kkeop-jil (approximate)", def: "Skin of a fruit or vegetable / peel.", ex: "껍질을 벗겨요.", extr: "I peel off the skin.", status: "new" },
    { id: "nn120", term: "깎다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fruit", cls: 1, roman: "kkakda", pron: "kkak-da (approximate)", def: "To peel (with a knife).", ex: "사과를 깎다.", extr: "To peel an apple.", status: "new" },
    { id: "nn121", term: "까다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fruit", cls: 1, roman: "kkada", pron: "kka-da (approximate)", def: "To peel (with hands).", ex: "귤을 까다.", extr: "To peel a tangerine.", status: "new" },
    { id: "nn122", term: "자르다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fruit", cls: 1, roman: "jareuda", pron: "ja-reu-da (approximate)", def: "To cut.", ex: "수박을 자르다.", extr: "To cut a watermelon.", status: "new" },
    { id: "nn123", term: "씻다", pos: "Verb", section: "Verb", level: "Beginner", category: "Fruit", cls: 1, roman: "ssitda", pron: "ssit-da (approximate)", def: "To wash.", ex: "포도를 씻다.", extr: "To wash a grape.", status: "new" },

    // === Lesson 15 – Vegetable 1 ===
    { id: "nn124", term: "채소", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "chaeso", pron: "chae-so (approximate)", def: "Vegetable (more common).", ex: "채소를 많이 먹어요.", extr: "I eat lots of vegetables.", status: "new" },
    { id: "nn125", term: "야채", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "yachae", pron: "ya-chae (approximate)", def: "Vegetable.", ex: "신선한 야채를 사요.", extr: "I buy fresh vegetables.", status: "new" },
    { id: "nn126", term: "배추", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "baechu", pron: "bae-chu (approximate)", def: "A cabbage.", ex: "배추를 썰다.", extr: "To chop up a cabbage.", status: "new" },
    { id: "nn127", term: "파", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "pa", pron: "pa (approximate)", def: "Spring onion / scallion.", ex: "파를 썰다.", extr: "To chop up spring onion.", status: "new" },
    { id: "nn128", term: "상추", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "sangchu", pron: "sang-chu (approximate)", def: "Lettuce.", ex: "상추를 씻어요.", extr: "I wash lettuce.", status: "new" },
    { id: "nn129", term: "시금치", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "sigeumchi", pron: "si-geum-chi (approximate)", def: "Spinach.", ex: "시금치 반찬이 있어요.", extr: "There is a spinach side dish.", status: "new" },
    { id: "nn130", term: "오이", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "oi", pron: "o-i (approximate)", def: "A cucumber.", ex: "오이를 잘라요.", extr: "I cut a cucumber.", status: "new" },
    { id: "nn131", term: "고추", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "gochu", pron: "go-chu (approximate)", def: "A (hot) pepper.", ex: "고추를 썰다.", extr: "To chop up a pepper.", status: "new" },
    { id: "nn132", term: "썰다", pos: "Verb", section: "Verb", level: "Beginner", category: "Vegetable 1", cls: 1, roman: "sseolda", pron: "sseol-da (approximate)", def: "To chop up.", ex: "파를 썰다.", extr: "To chop up spring onion.", status: "new" },

    // === Lesson 16 – Vegetable 2 ===
    { id: "nn133", term: "당근", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "danggeun", pron: "dang-geun (approximate)", def: "A carrot.", ex: "당근을 깎다.", extr: "To peel a carrot.", status: "new" },
    { id: "nn134", term: "감자", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "gamja", pron: "gam-ja (approximate)", def: "A potato.", ex: "감자를 까다.", extr: "To peel a potato.", status: "new" },
    { id: "nn135", term: "고구마", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "goguma", pron: "go-gu-ma (approximate)", def: "A sweet potato.", ex: "고구마를 구워요.", extr: "I roast sweet potatoes.", status: "new" },
    { id: "nn136", term: "양파", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "yangpa", pron: "yang-pa (approximate)", def: "An onion.", ex: "양파를 썰어요.", extr: "I chop an onion.", status: "new" },
    { id: "nn137", term: "마늘", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "maneul", pron: "ma-neul (approximate)", def: "A garlic.", ex: "마늘을 까다.", extr: "To peel garlic.", status: "new" },
    { id: "nn138", term: "버섯", pos: "Noun", section: "Noun", level: "Beginner", category: "Vegetable 2", cls: 1, roman: "beoseot", pron: "beo-seot (approximate)", def: "A mushroom.", ex: "버섯을 자르다.", extr: "To cut a mushroom.", status: "new" },

    // === Lesson 17 – Meat ===
    { id: "nn139", term: "고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "gogi", pron: "go-gi (approximate)", def: "Meat.", ex: "고기를 굽다.", extr: "To cook meat.", status: "new" },
    { id: "nn140", term: "돼지고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "dwaejigogi", pron: "dwae-ji-go-gi (approximate)", def: "Pork.", ex: "돼지고기를 좋아해요.", extr: "I like pork.", status: "new" },
    { id: "nn141", term: "소고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "sogogi", pron: "so-go-gi (approximate)", def: "Beef.", ex: "소고기를 구워요.", extr: "I cook/grill beef.", status: "new" },
    { id: "nn142", term: "닭고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "dakgogi", pron: "dak-go-gi (approximate)", def: "Chicken (meat).", ex: "닭고기를 튀기다.", extr: "To fry chicken.", status: "new" },
    { id: "nn143", term: "양고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "yanggogi", pron: "yang-go-gi (approximate)", def: "Lamb (meat).", ex: "양고기가 맛있어요.", extr: "The lamb is delicious.", status: "new" },
    { id: "nn144", term: "삼겹살", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "samgyeopsal", pron: "sam-gyeop-sal (approximate)", def: "Pork belly.", ex: "삼겹살을 굽다.", extr: "To cook pork belly.", status: "new" },
    { id: "nn145", term: "한우", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "hanu", pron: "ha-nu (approximate)", def: "Korean beef.", ex: "한우가 유명해요.", extr: "Korean beef is famous.", status: "new" },
    { id: "nn146", term: "프라이드 치킨", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "peuraideu chikin", pron: "peu-ra-i-deu chi-kin (approximate)", def: "Fried chicken (also called 후라이드 치킨).", ex: "프라이드 치킨을 먹어요.", extr: "I eat fried chicken.", status: "new" },
    { id: "nn147", term: "소시지", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "sosiji", pron: "so-si-ji (approximate)", def: "A sausage.", ex: "소시지를 구워요.", extr: "I grill sausages.", status: "new" },
    { id: "nn148", term: "베이컨", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "beikeon", pron: "be-i-keon (approximate)", def: "Bacon.", ex: "아침에 베이컨을 먹어요.", extr: "I eat bacon in the morning.", status: "new" },
    { id: "nn149", term: "햄", pos: "Noun", section: "Noun", level: "Beginner", category: "Meat", cls: 1, roman: "haem", pron: "haem (approximate)", def: "Ham.", ex: "햄을 넣어요.", extr: "I put ham in.", status: "new" },
    { id: "nn150", term: "굽다", pos: "Verb", section: "Verb", level: "Beginner", category: "Meat", cls: 1, roman: "gupda", pron: "gup-da (approximate)", def: "To cook (on heat).", ex: "고기를 굽다.", extr: "To cook meat.", status: "new" },
    { id: "nn151", term: "튀기다", pos: "Verb", section: "Verb", level: "Beginner", category: "Meat", cls: 1, roman: "twigida", pron: "twi-gi-da (approximate)", def: "To fry.", ex: "닭고기를 튀기다.", extr: "To fry chicken.", status: "new" },

    // === Lesson 18 – Fish ===
    { id: "nn152", term: "물고기", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "mulgogi", pron: "mul-go-gi (approximate)", def: "Fish (in water, wild).", ex: "강에 물고기가 많아요.", extr: "There are many fish in the river.", status: "new" },
    { id: "nn153", term: "생선", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "saengseon", pron: "saeng-seon (approximate)", def: "Fish (caught, to be eaten).", ex: "생선을 굽다.", extr: "To cook fish.", status: "new" },
    { id: "nn154", term: "고래", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "gorae", pron: "go-rae (approximate)", def: "A whale.", ex: "고래가 아주 커요.", extr: "The whale is very big.", status: "new" },
    { id: "nn155", term: "상어", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "sangeo", pron: "sang-eo (approximate)", def: "A shark.", ex: "바다에 상어가 있어요.", extr: "There is a shark in the sea.", status: "new" },
    { id: "nn156", term: "대구", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "daegu", pron: "dae-gu (approximate)", def: "A cod.", ex: "대구 요리를 먹어요.", extr: "I eat a cod dish.", status: "new" },
    { id: "nn157", term: "고등어", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "godeungeo", pron: "go-deung-eo (approximate)", def: "A mackerel.", ex: "고등어를 굽다.", extr: "To cook a mackerel.", status: "new" },
    { id: "nn158", term: "멸치", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "myeolchi", pron: "myeol-chi (approximate)", def: "An anchovy.", ex: "멸치 반찬이 있어요.", extr: "There is an anchovy side dish.", status: "new" },
    { id: "nn159", term: "참치", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "chamchi", pron: "cham-chi (approximate)", def: "A tuna.", ex: "참치를 좋아해요.", extr: "I like tuna.", status: "new" },
    { id: "nn160", term: "연어", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "yeoneo", pron: "yeo-neo (approximate)", def: "A salmon.", ex: "연어가 신선해요.", extr: "The salmon is fresh.", status: "new" },
    { id: "nn161", term: "회", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "hoe", pron: "hoe (approximate)", def: "Raw fish (sashimi).", ex: "회를 먹어요.", extr: "I eat raw fish.", status: "new" },
    { id: "nn162", term: "어", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "eo", pron: "eo (approximate)", def: "Related to fish.", ex: "어업이 발달했어요.", extr: "The fishing industry developed.", status: "new" },
    { id: "nn163", term: "어부", pos: "Noun", section: "Noun", level: "Beginner", category: "Fish", cls: 1, roman: "eobu", pron: "eo-bu (approximate)", def: "A fisherman.", ex: "어부가 배를 타요.", extr: "The fisherman rides a boat.", status: "new" },

    // === Lesson 19 – Seafood ===
    { id: "nn164", term: "해산물", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "haesanmul", pron: "hae-san-mul (approximate)", def: "Seafood.", ex: "해산물을 좋아해요.", extr: "I like seafood.", status: "new" },
    { id: "nn165", term: "새우", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "saeu", pron: "sae-u (approximate)", def: "A prawn / shrimp.", ex: "새우를 굽다.", extr: "To cook a prawn.", status: "new" },
    { id: "nn166", term: "게", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "ge", pron: "ge (approximate)", def: "A crab.", ex: "게를 쪄요.", extr: "I steam crabs.", status: "new" },
    { id: "nn167", term: "바닷가재", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "badatgajae", pron: "ba-dat-ga-jae (approximate)", def: "A lobster.", ex: "바닷가재가 비싸요.", extr: "Lobster is expensive.", status: "new" },
    { id: "nn168", term: "랍스터", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "rapseuteo", pron: "rap-seu-teo (approximate)", def: "A lobster.", ex: "랍스터를 먹어요.", extr: "I eat lobster.", status: "new" },
    { id: "nn169", term: "조개", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "jogae", pron: "jo-gae (approximate)", def: "Shellfish.", ex: "조개를 잡아요.", extr: "I catch shellfish.", status: "new" },
    { id: "nn170", term: "홍합", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "honghap", pron: "hong-hap (approximate)", def: "A mussel.", ex: "홍합탕이 맛있어요.", extr: "Mussel soup is delicious.", status: "new" },
    { id: "nn171", term: "굴", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "gul", pron: "gul (approximate)", def: "An oyster.", ex: "겨울에 굴을 먹어요.", extr: "I eat oysters in winter.", status: "new" },
    { id: "nn172", term: "미역", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "miyeok", pron: "mi-yeok (approximate)", def: "Seaweed.", ex: "미역이 몸에 좋아요.", extr: "Seaweed is good for the body.", status: "new" },
    { id: "nn173", term: "미역국", pos: "Noun", section: "Noun", level: "Beginner", category: "Seafood", cls: 1, roman: "miyeokguk", pron: "mi-yeok-guk (approximate)", def: "A seaweed soup.", ex: "생일에 미역국을 먹어요.", extr: "I eat seaweed soup on my birthday.", status: "new" },

    // === Lesson 20 – Non-alcoholic drink ===
    { id: "nn174", term: "물", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "mul", pron: "mul (approximate)", def: "Water.", ex: "물을 마시다.", extr: "To drink water.", status: "new" },
    { id: "nn175", term: "수돗물", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "sudonmul", pron: "su-don-mul (approximate)", def: "Tap water.", ex: "수돗물을 틀어요.", extr: "I turn on the tap water.", status: "new" },
    { id: "nn176", term: "우유", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "uyu", pron: "u-yu (approximate)", def: "Milk.", ex: "우유를 마시다.", extr: "To drink milk.", status: "new" },
    { id: "nn177", term: "모유", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "moyu", pron: "mo-yu (approximate)", def: "Breast milk.", ex: "아기가 모유를 먹어요.", extr: "The baby drinks breast milk.", status: "new" },
    { id: "nn178", term: "음료수", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "eumryosu", pron: "eum-ryo-su (approximate)", def: "A beverage.", ex: "시원한 음료수를 마셔요.", extr: "I drink a cool beverage.", status: "new" },
    { id: "nn179", term: "탄산음료", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "tansaneumryo", pron: "tan-san-eum-ryo (approximate)", def: "A fizzy drink / soda.", ex: "탄산음료를 줄여요.", extr: "I cut down on fizzy drinks.", status: "new" },
    { id: "nn180", term: "주스", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "juseu", pron: "ju-seu (approximate)", def: "Juice.", ex: "오렌지 주스를 마셔요.", extr: "I drink orange juice.", status: "new" },
    { id: "nn181", term: "커피", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "keopi", pron: "keo-pi (approximate)", def: "Coffee.", ex: "커피를 마시다.", extr: "To drink coffee.", status: "new" },
    { id: "nn182", term: "차", pos: "Noun", section: "Noun", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "cha", pron: "cha (approximate)", def: "Tea.", ex: "따뜻한 차를 마셔요.", extr: "I drink warm tea.", status: "new" },
    { id: "nn183", term: "마시다", pos: "Verb", section: "Verb", level: "Beginner", category: "Non-alcoholic drink", cls: 1, roman: "masida", pron: "ma-si-da (approximate)", def: "To drink.", ex: "물을 마시다.", extr: "To drink water.", status: "new" },

    // === Lesson 21 – Alcoholic drink ===
    { id: "nn184", term: "술", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "sul", pron: "sul (approximate)", def: "Alcoholic drink.", ex: "술을 따르다.", extr: "To pour an alcoholic drink.", status: "new" },
    { id: "nn185", term: "주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "ju", pron: "ju (approximate)", def: "Alcoholic drink (used in drink names).", ex: "맥주 한 잔 마셔요.", extr: "I drink a glass of beer.", status: "new" },
    { id: "nn186", term: "소주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "soju", pron: "so-ju (approximate)", def: "Soju.", ex: "소주를 따르다.", extr: "To pour soju.", status: "new" },
    { id: "nn187", term: "맥주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "maekju", pron: "maek-ju (approximate)", def: "Beer.", ex: "시원한 맥주를 마셔요.", extr: "I drink cold beer.", status: "new" },
    { id: "nn188", term: "양주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "yangju", pron: "yang-ju (approximate)", def: "Hard liquor / spirits.", ex: "양주를 조금 마셔요.", extr: "I drink a little hard liquor.", status: "new" },
    { id: "nn189", term: "와인", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "wain", pron: "wa-in (approximate)", def: "Wine.", ex: "와인을 따르다.", extr: "To pour wine.", status: "new" },
    { id: "nn190", term: "포도주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "podoju", pron: "po-do-ju (approximate)", def: "Wine (old-fashioned term).", ex: "포도주를 잔에 따라요.", extr: "I pour wine into a glass.", status: "new" },
    { id: "nn191", term: "막걸리", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "makgeolli", pron: "mak-geol-li (approximate)", def: "Korean rice wine.", ex: "비 오는 날에 막걸리를 마셔요.", extr: "I drink Korean rice wine on rainy days.", status: "new" },
    { id: "nn192", term: "안주", pos: "Noun", section: "Noun", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "anju", pron: "an-ju (approximate)", def: "Food (ordered with drinks).", ex: "맛있는 안주를 시켜요.", extr: "I order delicious food to go with drinks.", status: "new" },
    { id: "nn193", term: "따르다", pos: "Verb", section: "Verb", level: "Beginner", category: "Alcoholic drink", cls: 1, roman: "ttareuda", pron: "tta-reu-da (approximate)", def: "To pour (drinks).", ex: "소주를 따르다.", extr: "To pour soju.", status: "new" },

    // === Lesson 22 – Korean Food ===
    { id: "nn194", term: "쌀", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "ssal", pron: "ssal (approximate)", def: "Uncooked rice.", ex: "쌀을 씻어요.", extr: "I wash uncooked rice.", status: "new" },
    { id: "nn195", term: "밥", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "bap", pron: "bap (approximate)", def: "Cooked rice.", ex: "밥을 먹어요.", extr: "I eat cooked rice.", status: "new" },
    { id: "nn196", term: "반찬", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "banchan", pron: "ban-chan (approximate)", def: "Side dish.", ex: "반찬이 많아요.", extr: "There are many side dishes.", status: "new" },
    { id: "nn197", term: "국", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "guk", pron: "guk (approximate)", def: "A type of soup (side dish).", ex: "국자로 국을 뜨다.", extr: "To scoop up soup with a ladle.", status: "new" },
    { id: "nn198", term: "탕", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "tang", pron: "tang (approximate)", def: "A type of soup (main meal).", ex: "따뜻한 탕을 먹어요.", extr: "I eat warm soup as a main meal.", status: "new" },
    { id: "nn199", term: "찌개", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "jjigae", pron: "jji-gae (approximate)", def: "A type of soup (thicker broth).", ex: "김치찌개가 맛있어요.", extr: "Kimchi stew is delicious.", status: "new" },
    { id: "nn200", term: "국수", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "guksu", pron: "guk-su (approximate)", def: "Noodle.", ex: "국수를 삶아요.", extr: "I boil noodles.", status: "new" },
    { id: "nn201", term: "후식", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "husik", pron: "hu-sik (approximate)", def: "Dessert (Korean).", ex: "후식으로 과일을 먹어요.", extr: "I eat fruit for dessert.", status: "new" },
    { id: "nn202", term: "디저트", pos: "Noun", section: "Noun", level: "Beginner", category: "Korean Food", cls: 1, roman: "dijeoteu", pron: "di-jeo-teu (approximate)", def: "Dessert (English).", ex: "디저트를 좋아해요.", extr: "I like dessert.", status: "new" },

    // === Lesson 23 – Types of Homes ===
    { id: "nn203", term: "집", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "jip", pron: "jip (approximate)", def: "A house / home.", ex: "집에 가요.", extr: "I go home.", status: "new" },
    { id: "nn204", term: "아파트", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "apateu", pron: "a-pa-teu (approximate)", def: "A flat / apartment.", ex: "아파트에 살다.", extr: "To live in an apartment.", status: "new" },
    { id: "nn205", term: "빌라", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "billa", pron: "bil-la (approximate)", def: "A flat (smaller building).", ex: "빌라에 살아요.", extr: "I live in a small apartment building.", status: "new" },
    { id: "nn206", term: "층", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "cheung", pron: "cheung (approximate)", def: "Storey / floor.", ex: "5층에 살다.", extr: "To live on the 5th floor.", status: "new" },
    { id: "nn207", term: "주택", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "jutaek", pron: "ju-taek (approximate)", def: "A detached house.", ex: "주택에 마당이 있어요.", extr: "The detached house has a yard.", status: "new" },
    { id: "nn208", term: "원룸", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "wonrum", pron: "won-rum (approximate)", def: "A studio apartment.", ex: "원룸에서 살아요.", extr: "I live in a studio apartment.", status: "new" },
    { id: "nn209", term: "오피스텔", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "opiseutel", pron: "o-pi-seu-tel (approximate)", def: "A studio apartment (studio + office).", ex: "오피스텔에 살다.", extr: "To live in a studio apartment.", status: "new" },
    { id: "nn210", term: "한옥", pos: "Noun", section: "Noun", level: "Beginner", category: "Types of Homes", cls: 1, roman: "hanok", pron: "ha-nok (approximate)", def: "A traditional Korean house.", ex: "한옥이 아름다워요.", extr: "The traditional Korean house is beautiful.", status: "new" },
    { id: "nn211", term: "살다", pos: "Verb", section: "Verb", level: "Beginner", category: "Types of Homes", cls: 1, roman: "salda", pron: "sal-da (approximate)", def: "To live.", ex: "아파트에 살다.", extr: "To live in an apartment.", status: "new" },
    { id: "nn212", term: "에", pos: "Particle", section: "Particle", level: "Beginner", category: "Types of Homes", cls: 1, roman: "e", pron: "e (approximate)", def: "In / on / at.", ex: "5층에 살다.", extr: "To live on the 5th floor.", status: "new" },

    // === Lesson 24 – Rooms in a House ===
    { id: "nn213", term: "방", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "bang", pron: "bang (approximate)", def: "A room.", ex: "방에 있다.", extr: "To be in the room.", status: "new" },
    { id: "nn214", term: "실", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "sil", pron: "sil (approximate)", def: "A room (used at the end of room names).", ex: "침실이 넓어요.", extr: "The bedroom is spacious.", status: "new" },
    { id: "nn215", term: "거실", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "geosil", pron: "geo-sil (approximate)", def: "A living room.", ex: "거실에 있다.", extr: "To be in the living room.", status: "new" },
    { id: "nn216", term: "부엌", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "bueok", pron: "bu-eok (approximate)", def: "A kitchen.", ex: "부엌에 있다.", extr: "To be in the kitchen.", status: "new" },
    { id: "nn217", term: "주방", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "jubang", pron: "ju-bang (approximate)", def: "A kitchen.", ex: "주방에서 요리해요.", extr: "I cook in the kitchen.", status: "new" },
    { id: "nn218", term: "안방", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "anbang", pron: "an-bang (approximate)", def: "A master bedroom.", ex: "안방에 침대가 있어요.", extr: "There is a bed in the master bedroom.", status: "new" },
    { id: "nn219", term: "침실", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "chimsil", pron: "chim-sil (approximate)", def: "A bedroom.", ex: "침실에서 자요.", extr: "I sleep in the bedroom.", status: "new" },
    { id: "nn220", term: "욕실", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: " yoksil", pron: " yok-sil (approximate)", def: "A bathroom.", ex: "욕실에서 샤워해요.", extr: "I shower in the bathroom.", status: "new" },
    { id: "nn221", term: "화장실", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "hwajangsil", pron: "hwa-jang-sil (approximate)", def: "A toilet.", ex: "화장실이 어디예요?", extr: "Where is the toilet?", status: "new" },
    { id: "nn222", term: "서제", pos: "Noun", section: "Noun", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "seoje", pron: "seo-je (approximate)", def: "A study.", ex: "서제에 책이 많아요.", extr: "There are many books in the study.", status: "new" },
    { id: "nn223", term: "있다", pos: "Verb", section: "Verb", level: "Beginner", category: "Rooms in a House", cls: 1, roman: "itda", pron: "it-da (approximate)", def: "To be / exist.", ex: "방에 있다.", extr: "To be in the room.", status: "new" },

    // === Lesson 25 – General Furniture ===
    { id: "nn224", term: "가구", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "gagu", pron: "ga-gu (approximate)", def: "Furniture.", ex: "새 가구를 샀어요.", extr: "I bought new furniture.", status: "new" },
    { id: "nn225", term: "소파", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "sopa", pron: "so-pa (approximate)", def: "A sofa.", ex: "소파에 앉다.", extr: "To sit on a sofa.", status: "new" },
    { id: "nn226", term: "식탁", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "siktak", pron: "sik-tak (approximate)", def: "A dining table.", ex: "식탁에서 밥을 먹어요.", extr: "I eat at the dining table.", status: "new" },
    { id: "nn227", term: "의자", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "uija", pron: "ui-ja (approximate)", def: "A chair.", ex: "의자에 앉다.", extr: "To sit on a chair.", status: "new" },
    { id: "nn228", term: "식탁의자", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "siktak-uija", pron: "sik-tak-ui-ja (approximate)", def: "A dining chair.", ex: "식탁의자가 네 개 있어요.", extr: "There are four dining chairs.", status: "new" },
    { id: "nn229", term: "책장", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "chaekjang", pron: "chaek-jang (approximate)", def: "A bookshelf.", ex: "책장에 책을 꽂아요.", extr: "I put books on the bookshelf.", status: "new" },
    { id: "nn230", term: "탁자", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "takja", pron: "tak-ja (approximate)", def: "A table.", ex: "탁자 위에 컵이 있어요.", extr: "There is a cup on the table.", status: "new" },
    { id: "nn231", term: "거실탁자", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "geosil-takja", pron: "geo-sil-tak-ja (approximate)", def: "A coffee table.", ex: "거실탁자가 작아요.", extr: "The coffee table is small.", status: "new" },
    { id: "nn232", term: "문", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "mun", pron: "mun (approximate)", def: "A door.", ex: "문을 열다.", extr: "To open a door.", status: "new" },
    { id: "nn233", term: "손잡이", pos: "Noun", section: "Noun", level: "Beginner", category: "General Furniture", cls: 1, roman: "sonjabi", pron: "son-ja-bi (approximate)", def: "A handle.", ex: "문 손잡이를 잡아요.", extr: "I hold the door handle.", status: "new" },
    { id: "nn234", term: "앉다", pos: "Verb", section: "Verb", level: "Beginner", category: "General Furniture", cls: 1, roman: "anda", pron: "an-da (approximate)", def: "To sit.", ex: "의자에 앉다.", extr: "To sit on a chair.", status: "new" },
    { id: "nn235", term: "열다", pos: "Verb", section: "Verb", level: "Beginner", category: "General Furniture", cls: 1, roman: "yeolda", pron: "yeol-da (approximate)", def: "To open.", ex: "문을 열다.", extr: "To open a door.", status: "new" },

    // === Lesson 26 – Bedroom Furniture ===
    { id: "nn236", term: "침대", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "chimdae", pron: "chim-dae (approximate)", def: "A bed.", ex: "침대에 눕다.", extr: "To lie on a bed.", status: "new" },
    { id: "nn237", term: "옷장", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "otjang", pron: "ot-jang (approximate)", def: "A wardrobe / a closet.", ex: "옷장에 넣다.", extr: "To put in a wardrobe.", status: "new" },
    { id: "nn238", term: "장롱", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "jangnong", pron: "jang-nong (approximate)", def: "A wardrobe / a closet (old-fashioned term).", ex: "장롱이 커요.", extr: "The wardrobe is big.", status: "new" },
    { id: "nn239", term: "서랍장", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "seorapjang", pron: "seo-rap-jang (approximate)", def: "A chest of drawer / a dresser.", ex: "서랍장에 넣다.", extr: "To put in a dresser.", status: "new" },
    { id: "nn240", term: "화장대", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "hwajangdae", pron: "hwa-jang-dae (approximate)", def: "A dressing table.", ex: "화장대 앞에 앉아요.", extr: "I sit in front of the dressing table.", status: "new" },
    { id: "nn241", term: "책상", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "chaeksang", pron: "chaek-sang (approximate)", def: "A desk.", ex: "책상에서 공부해요.", extr: "I study at the desk.", status: "new" },
    { id: "nn242", term: "책상의자", pos: "Noun", section: "Noun", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "chaeksang-uija", pron: "chaek-sang-ui-ja (approximate)", def: "A desk chair.", ex: "책상의자가 편해요.", extr: "The desk chair is comfortable.", status: "new" },
    { id: "nn243", term: "눕다", pos: "Verb", section: "Verb", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "nupda", pron: "nup-da (approximate)", def: "To lie (on a bed).", ex: "침대에 눕다.", extr: "To lie on a bed.", status: "new" },
    { id: "nn244", term: "넣다", pos: "Verb", section: "Verb", level: "Beginner", category: "Bedroom Furniture", cls: 1, roman: "neota", pron: "neo-ta (approximate)", def: "To put in.", ex: "옷장에 넣다.", extr: "To put in a wardrobe.", status: "new" },

    // === Lesson 27 – Kitchen Tableware ===
    { id: "nn245", term: "그릇", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "geureut", pron: "geu-reut (approximate)", def: "A bowl.", ex: "그릇을 씻어요.", extr: "I wash the bowl.", status: "new" },
    { id: "nn246", term: "밥그릇", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "bapgeureut", pron: "bap-geu-reut (approximate)", def: "A rice bowl.", ex: "밥그릇에 밥을 담아요.", extr: "I put rice into the rice bowl.", status: "new" },
    { id: "nn247", term: "국그릇", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "gukgeureut", pron: "guk-geu-reut (approximate)", def: "A soup bowl.", ex: "국그릇이 작아요.", extr: "The soup bowl is small.", status: "new" },
    { id: "nn248", term: "접시", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "jeopsi", pron: "jeop-si (approximate)", def: "A plate.", ex: "접시에 음식을 놓아요.", extr: "I put food on the plate.", status: "new" },
    { id: "nn249", term: "컵", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "keop", pron: "keop (approximate)", def: "A cup.", ex: "컵에 물을 따라요.", extr: "I pour water into a cup.", status: "new" },
    { id: "nn250", term: "머그컵", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "meogeukeop", pron: "meo-geu-keop (approximate)", def: "A mug.", ex: "머그컵에 커피를 마셔요.", extr: "I drink coffee from a mug.", status: "new" },
    { id: "nn251", term: "잔", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "jan", pron: "jan (approximate)", def: "A glass.", ex: "물 한 잔 주세요.", extr: "Please give me a glass of water.", status: "new" },
    { id: "nn252", term: "숟가락", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "sutgarak", pron: "sut-ga-rak (approximate)", def: "A spoon.", ex: "숟가락으로 국을 먹어요.", extr: "I eat soup with a spoon.", status: "new" },
    { id: "nn253", term: "젓가락", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "jeotgarak", pron: "jeot-ga-rak (approximate)", def: "Chopsticks.", ex: "젓가락을 잘 써요.", extr: "I use chopsticks well.", status: "new" },
    { id: "nn254", term: "나이프", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "naipeu", pron: "na-i-peu (approximate)", def: "A knife.", ex: "나이프로 자르다.", extr: "To cut with a knife.", status: "new" },
    { id: "nn255", term: "포크", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Tableware", cls: 1, roman: "pokeu", pron: "po-keu (approximate)", def: "A fork.", ex: "포크로 먹어요.", extr: "I eat with a fork.", status: "new" },

    // === Lesson 28 – Kitchen Utensils (Pots & Pans) ===
    { id: "nn256", term: "냄비", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "naembi", pron: "naem-bi (approximate)", def: "A pot.", ex: "냄비에 물을 끓여요.", extr: "I boil water in a pot.", status: "new" },
    { id: "nn257", term: "국자", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "gukja", pron: "guk-ja (approximate)", def: "A ladle.", ex: "국자로 뜨다.", extr: "To scoop up with a ladle.", status: "new" },
    { id: "nn258", term: "프라이팬", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "peuripaen", pron: "peu-ra-i-paen (approximate)", def: "A frying pan (후라이팬).", ex: "프라이팬에 계란을 부쳐요.", extr: "I fry eggs in a frying pan.", status: "new" },
    { id: "nn259", term: "뒤집개", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "dwijipgae", pron: "dwi-jip-gae (approximate)", def: "A turner.", ex: "뒤집개로 뒤집어요.", extr: "I flip it over with a turner.", status: "new" },
    { id: "nn260", term: "주전자", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "jujeonja", pron: "ju-jeon-ja (approximate)", def: "A kettle.", ex: "주전자에 차를 끓여요.", extr: "I boil tea in a kettle.", status: "new" },
    { id: "nn261", term: "밥솥", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "bapsot", pron: "bap-sot (approximate)", def: "A rice pot.", ex: "밥솥에 쌀을 넣어요.", extr: "I put rice into the rice pot.", status: "new" },
    { id: "nn262", term: "전기밥솥", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "jeongibapsot", pron: "jeon-gi-bap-sot (approximate)", def: "An electric rice cooker.", ex: "전기밥솥으로 밥을 해요.", extr: "I cook rice with an electric rice cooker.", status: "new" },
    { id: "nn263", term: "주걱", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "jugeok", pron: "ju-geok (approximate)", def: "A rice paddle.", ex: "주걱으로 밥을 뜨다.", extr: "To scoop up rice with a rice paddle.", status: "new" },
    { id: "nn264", term: "뜨다", pos: "Verb", section: "Verb", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "tteuda", pron: "tteu-da (approximate)", def: "To scoop up / serve.", ex: "국자로 국을 뜨다.", extr: "To scoop up soup with a ladle.", status: "new" },
    { id: "nn265", term: "로, 으로", pos: "Particle", section: "Particle", level: "Beginner", category: "Kitchen Utensils", cls: 1, roman: "ro, euro", pron: "ro, eu-ro (approximate)", def: "Do something with or by something.", ex: "주걱으로 뜨다.", extr: "To scoop up with a rice paddle.", status: "new" },

    // === Lesson 29 – Kitchen Appliances ===
    { id: "nn266", term: "가스레인지", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "gaseureinji", pron: "ga-seu-re-in-ji (approximate)", def: "A gas range cooker.", ex: "가스레인지를 켜다.", extr: "To turn on the gas range cooker.", status: "new" },
    { id: "nn267", term: "전기레인지", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "jeongireinji", pron: "jeon-gi-re-in-ji (approximate)", def: "An electric range cooker.", ex: "전기레인지를 써요.", extr: "I use an electric range cooker.", status: "new" },
    { id: "nn268", term: "전자레인지", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "jeonjareinji", pron: "jeon-ja-re-in-ji (approximate)", def: "A microwave.", ex: "전자레인지에 데워요.", extr: "I heat it up in the microwave.", status: "new" },
    { id: "nn269", term: "냉장고", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "naengjanggo", pron: "naeng-jang-go (approximate)", def: "A fridge.", ex: "냉장고에서 우유를 꺼내요.", extr: "I take milk out of the fridge.", status: "new" },
    { id: "nn270", term: "냉동고", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "naengdonggo", pron: "naeng-dong-go (approximate)", def: "A freezer.", ex: "냉동고에 아이스크림이 있어요.", extr: "There is ice cream in the freezer.", status: "new" },
    { id: "nn271", term: "식기세척기", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "sikgiseCheokgi", pron: "sik-gi-se-cheok-gi (approximate)", def: "A dishwasher.", ex: "식기세척기를 켜다.", extr: "To turn on the dishwasher.", status: "new" },
    { id: "nn272", term: "오븐", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "obeun", pron: "o-beun (approximate)", def: "An oven.", ex: "오븐에 빵을 구워요.", extr: "I bake bread in the oven.", status: "new" },
    { id: "nn273", term: "세탁기", pos: "Noun", section: "Noun", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "setakgi", pron: "se-tak-gi (approximate)", def: "A washing machine.", ex: "세탁기를 켜다.", extr: "To turn on the washing machine.", status: "new" },
    { id: "nn274", term: "켜다", pos: "Verb", section: "Verb", level: "Beginner", category: "Kitchen Appliances", cls: 1, roman: "kyeoda", pron: "kyeo-da (approximate)", def: "To turn on.", ex: "가스레인지를 켜다.", extr: "To turn on the gas range cooker.", status: "new" },

    // === Lesson 30 – General Appliances ===
    { id: "nn275", term: "텔레비전", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "tellebijeon", pron: "tel-le-bi-jeon (approximate)", def: "A television.", ex: "텔레비전을 봐요.", extr: "I watch television.", status: "new" },
    { id: "nn276", term: "티비", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "tibi", pron: "ti-bi (approximate)", def: "A TV.", ex: "티비를 켜요.", extr: "I turn on the TV.", status: "new" },
    { id: "nn277", term: "컴퓨터", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "keompyuteo", pron: "keom-pyu-teo (approximate)", def: "A computer.", ex: "컴퓨터로 일해요.", extr: "I work on a computer.", status: "new" },
    { id: "nn278", term: "노트북", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "noteubuk", pron: "no-teu-buk (approximate)", def: "A laptop.", ex: "노트북을 끄다.", extr: "To turn off the laptop.", status: "new" },
    { id: "nn279", term: "진공청소기", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "jingongcheongsogi", pron: "jin-gong-cheong-so-gi (approximate)", def: "A vacuum cleaner.", ex: "진공청소기를 돌리다.", extr: "To operate the vacuum cleaner.", status: "new" },
    { id: "nn280", term: "보일러", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "boilleo", pron: "bo-il-leo (approximate)", def: "A boiler.", ex: "보일러를 돌리다.", extr: "To operate the boiler.", status: "new" },
    { id: "nn281", term: "에어컨", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "eeokeon", pron: "e-eo-keon (approximate)", def: "An air-conditioner.", ex: "에어컨을 틀어요.", extr: "I turn on the air-conditioner.", status: "new" },
    { id: "nn282", term: "선풍기", pos: "Noun", section: "Noun", level: "Beginner", category: "General Appliances", cls: 1, roman: "seonpunggi", pron: "seon-pung-gi (approximate)", def: "An electric fan.", ex: "선풍기를 끄다.", extr: "To turn off the fan.", status: "new" },
    { id: "nn283", term: "돌리다", pos: "Verb", section: "Verb", level: "Beginner", category: "General Appliances", cls: 1, roman: "dollida", pron: "dol-li-da (approximate)", def: "To work / operate.", ex: "보일러를 돌리다.", extr: "To operate the boiler.", status: "new" },
    { id: "nn284", term: "끄다", pos: "Verb", section: "Verb", level: "Beginner", category: "General Appliances", cls: 1, roman: "kkeuda", pron: "kkeu-da (approximate)", def: "To turn off.", ex: "노트북을 끄다.", extr: "To turn off the laptop.", status: "new" },

    // === Lesson 31 – Washing Face ===
    { id: "nn285", term: "세면대", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "semyondae", pron: "se-myeon-dae (approximate)", def: "A wash basin.", ex: "세면대에서 손을 씻어요.", extr: "I wash my hands in the wash basin.", status: "new" },
    { id: "nn286", term: "세수", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "sesu", pron: "se-su (approximate)", def: "Washing face.", ex: "아침에 세수를 해요.", extr: "I wash my face in the morning.", status: "new" },
    { id: "nn287", term: "비누", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "binu", pron: "bi-nu (approximate)", def: "Soap.", ex: "비누로 손을 씻어요.", extr: "I wash my hands with soap.", status: "new" },
    { id: "nn288", term: "칫솔", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "chitsol", pron: "chit-sol (approximate)", def: "A toothbrush.", ex: "새 칫솔을 샀어요.", extr: "I bought a new toothbrush.", status: "new" },
    { id: "nn289", term: "치약", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "chiyak", pron: "chi-yak (approximate)", def: "Toothpaste.", ex: "칫솔에 치약을 짜요.", extr: "I squeeze toothpaste onto the toothbrush.", status: "new" },
    { id: "nn290", term: "양치질", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "yangchijil", pron: "yang-chi-jil (approximate)", def: "Brushing teeth.", ex: "밥 먹고 양치질을 해요.", extr: "I brush my teeth after eating.", status: "new" },
    { id: "nn291", term: "쉐이빙폼", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "sweibingpom", pron: "swe-i-bing-pom (approximate)", def: "Shaving foam.", ex: "쉐이빙폼을 발라요.", extr: "I apply shaving foam.", status: "new" },
    { id: "nn292", term: "면도", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "myeondo", pron: "myeon-do (approximate)", def: "Shaving.", ex: "아침마다 면도를 해요.", extr: "I shave every morning.", status: "new" },
    { id: "nn293", term: "면도기", pos: "Noun", section: "Noun", level: "Beginner", category: "Washing Face", cls: 1, roman: "myeondogi", pron: "myeon-do-gi (approximate)", def: "A shaver.", ex: "전기 면도기를 써요.", extr: "I use an electric shaver.", status: "new" },
    { id: "nn294", term: "세수하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Washing Face", cls: 1, roman: "sesuhada", pron: "se-su-ha-da (approximate)", def: "To wash face.", ex: "일어나서 세수하다.", extr: "To wake up and wash one's face.", status: "new" },
    { id: "nn295", term: "양치질하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Washing Face", cls: 1, roman: "yangchijilhada", pron: "yang-chi-jil-ha-da (approximate)", def: "To brush teeth.", ex: "자기 전에 양치질하다.", extr: "To brush teeth before going to bed.", status: "new" },
    { id: "nn296", term: "바르다", pos: "Verb", section: "Verb", level: "Beginner", category: "Washing Face", cls: 1, roman: "bareuda", pron: "ba-reu-da (approximate)", def: "To put on.", ex: "로션을 바르다.", extr: "To put on lotion.", status: "new" },
    { id: "nn297", term: "면도하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Washing Face", cls: 1, roman: "myeondohada", pron: "myeon-do-ha-da (approximate)", def: "To shave.", ex: "거울을 보며 면도하다.", extr: "To shave while looking in the mirror.", status: "new" },

    // === Lesson 32 – Showers & Baths ===
    { id: "nn298", term: "샤워", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "syawo", pron: "sya-wo (approximate)", def: "A shower.", ex: "저녁에 샤워를 해요.", extr: "I take a shower in the evening.", status: "new" },
    { id: "nn299", term: "샤워실", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "syawosil", pron: "sya-wo-sil (approximate)", def: "A shower cubicle.", ex: "샤워실이 깨끗해요.", extr: "The shower cubicle is clean.", status: "new" },
    { id: "nn300", term: "샴푸", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "syampu", pron: "syam-pu (approximate)", def: "A shampoo.", ex: "샴푸로 머리를 감아요.", extr: "I wash my hair with shampoo.", status: "new" },
    { id: "nn301", term: "린스", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "rinseu", pron: "rin-seu (approximate)", def: "A conditioner.", ex: "샴푸 후에 린스를 써요.", extr: "I use conditioner after shampoo.", status: "new" },
    { id: "nn302", term: "바디워시", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "badiwosi", pron: "ba-di-wo-si (approximate)", def: "A body wash (shower gel).", ex: "바디워시 향이 좋아요.", extr: "The body wash smells good.", status: "new" },
    { id: "nn303", term: "목욕", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "mogyok", pron: "mo-gyok (approximate)", def: "A bath.", ex: "따뜻한 물로 목욕을 해요.", extr: "I take a bath in warm water.", status: "new" },
    { id: "nn304", term: "수건", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "sugeon", pron: "su-geon (approximate)", def: "A towel.", ex: "수건으로 몸을 닦아요.", extr: "I dry my body with a towel.", status: "new" },
    { id: "nn305", term: "타월", pos: "Noun", section: "Noun", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "tawol", pron: "ta-wol (approximate)", def: "A towel (English).", ex: "큰 타월이 필요해요.", extr: "I need a big towel.", status: "new" },
    { id: "nn306", term: "샤워하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "syawoboda", pron: "sya-wo-ha-da (approximate)", def: "To shower.", ex: "운동 후에 샤워하다.", extr: "To shower after exercising.", status: "new" },
    { id: "nn307", term: "머리감다", pos: "Verb", section: "Verb", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "meorigamda", pron: "meo-ri-gam-da (approximate)", def: "To wash one's hair.", ex: "아침에 머리감다.", extr: "To wash one's hair in the morning.", status: "new" },
    { id: "nn308", term: "목욕하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Showers & Baths", cls: 1, roman: "mogyokhada", pron: "mo-gyok-ha-da (approximate)", def: "To have a bath.", ex: "주말에 목욕하다.", extr: "To have a bath on the weekend.", status: "new" },

    // === Lesson 33 – People (Adults) ===
    { id: "nn309", term: "성인", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "seongin", pron: "seong-in (approximate)", def: "An adult.", ex: "성인 요금이에요.", extr: "It is the adult fare.", status: "new" },
    { id: "nn310", term: "어른", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "eoreun", pron: "eo-reun (approximate)", def: "An adult.", ex: "어른 말씀을 잘 들어요.", extr: "I listen well to adults' advice.", status: "new" },
    { id: "nn311", term: "어르신", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "eoreusin", pron: "eo-reu-sin (approximate)", def: "An elderly person.", ex: "어르신께 자리를 양보해요.", extr: "I give my seat to an elderly person.", status: "new" },
    { id: "nn312", term: "아저씨", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "ajeossi", pron: "a-jeo-ssi (approximate)", def: "A married man.", ex: "아저씨가 친절해요.", extr: "The man/uncle is kind.", status: "new" },
    { id: "nn313", term: "아줌마", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "ajumma", pron: "a-jum-ma (approximate)", def: "A married woman.", ex: "식당 아줌마가 반가워요.", extr: "The restaurant lady is welcoming.", status: "new" },
    { id: "nn314", term: "아가씨", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "agassi", pron: "a-ga-ssi (approximate)", def: "A young lady.", ex: "그 아가씨가 예뻐요.", extr: "That young lady is pretty.", status: "new" },
    { id: "nn315", term: "총각", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "chonggak", pron: "chong-gak (approximate)", def: "An unmarried man.", ex: "옆집 총각이 부지런해요.", extr: "The unmarried man next door is diligent.", status: "new" },
    { id: "nn316", term: "처녀", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Adults)", cls: 1, roman: "cheonyeo", pron: "cheo-nyeo (approximate)", def: "An unmarried woman.", ex: "그분은 아직 처녀예요.", extr: "She is still unmarried.", status: "new" },

    // === Lesson 34 – People (Children) ===
    { id: "nn317", term: "아이", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "ai", pron: "a-i (approximate)", def: "A child.", ex: "아이가 공원에서 놀아요.", extr: "The child plays in the park.", status: "new" },
    { id: "nn318", term: "애", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "ae", pron: "ae (approximate)", def: "A child (contracted form).", ex: "그 애는 제 친구예요.", extr: "That kid is my friend.", status: "new" },
    { id: "nn319", term: "어린아이", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "eorin-ai", pron: "eo-rin-a-i (approximate)", def: "A young child.", ex: "어린아이를 조심하세요.", extr: "Please watch out for young children.", status: "new" },
    { id: "nn320", term: "아기", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "agi", pron: "a-gi (approximate)", def: "A baby.", ex: "아기가 잠을 자요.", extr: "The baby is sleeping.", status: "new" },
    { id: "nn321", term: "애기", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "aegi", pron: "ae-gi (approximate)", def: "A baby (spoken).", ex: "애기가 정말 귀여워요.", extr: "The baby is really cute.", status: "new" },
    { id: "nn322", term: "아가", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "aga", pron: "a-ga (approximate)", def: "A baby (baby talk).", ex: "아가야, 밥 먹자.", extr: "Baby, let's eat.", status: "new" },
    { id: "nn323", term: "십대", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "sipdae", pron: "sip-dae (approximate)", def: "Teens.", ex: "십대아이예요.", extr: "They are a teenage child.", status: "new" },
    { id: "nn324", term: "청년", pos: "Noun", section: "Noun", level: "Beginner", category: "People (Children)", cls: 1, roman: "cheongnyeon", pron: "cheong-nyeon (approximate)", def: "Young people (man).", ex: "청년들이 열심히 일해요.", extr: "Young people work hard.", status: "new" },

    // === Lesson 35 – Schools ===
    { id: "nn325", term: "어린이집", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "eorinijip", pron: "eo-ri-ni-jip (approximate)", def: "A pre-school.", ex: "동생이 어린이집에 가요.", extr: "My younger sibling goes to pre-school.", status: "new" },
    { id: "nn326", term: "유치원", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "yuchiwon", pron: "yu-chi-won (approximate)", def: "A reception / kindergarten.", ex: "유치원에 다녀요.", extr: "I attend kindergarten.", status: "new" },
    { id: "nn327", term: "학교", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "hakgyo", pron: "hak-gyo (approximate)", def: "A school.", ex: "학교를 다니다.", extr: "To attend a school.", status: "new" },
    { id: "nn328", term: "초등학교", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "chodeunghakgyo", pron: "cho-deung-hak-gyo (approximate)", def: "A primary school.", ex: "초등학교에 입학했어요.", extr: "I entered primary school.", status: "new" },
    { id: "nn329", term: "중학교", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "junghakgyo", pron: "jung-hak-gyo (approximate)", def: "A middle school.", ex: "중학교를 다니다.", extr: "To attend a middle school.", status: "new" },
    { id: "nn330", term: "고등학교", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "godeunghakgyo", pron: "go-deung-hak-gyo (approximate)", def: "A high school.", ex: "고등학교 학생이에요.", extr: "I am a high school student.", status: "new" },
    { id: "nn331", term: "대학교", pos: "Noun", section: "Noun", level: "Beginner", category: "Schools", cls: 1, roman: "daehakgyo", pron: "dae-hak-gyo (approximate)", def: "A university.", ex: "대학교를 다니다.", extr: "To attend a university.", status: "new" },
    { id: "nn332", term: "다니다", pos: "Verb", section: "Verb", level: "Beginner", category: "Schools", cls: 1, roman: "danida", pron: "da-ni-da (approximate)", def: "To go / attend (to go somewhere regularly to do something).", ex: "학교를 다니다.", extr: "To attend a school.", status: "new" },

    // === Lesson 36 – Classroom ===
    { id: "nn333", term: "교실", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "gyosil", pron: "gyo-sil (approximate)", def: "A classroom.", ex: "교실에 들어가요.", extr: "I go into the classroom.", status: "new" },
    { id: "nn334", term: "수업", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "sueop", pron: "su-eop (approximate)", def: "A lesson.", ex: "수업을 듣다.", extr: "To take a lesson.", status: "new" },
    { id: "nn335", term: "선생님", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "seonsaengnim", pron: "seon-saeng-nim (approximate)", def: "A teacher.", ex: "선생님이 설명하세요.", extr: "The teacher explains.", status: "new" },
    { id: "nn336", term: "학생", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "haksaeng", pron: "hak-saeng (approximate)", def: "A student.", ex: "학생들이 공부해요.", extr: "The students study.", status: "new" },
    { id: "nn337", term: "공부", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "gongbu", pron: "gong-bu (approximate)", def: "Studying.", ex: "한국어 공부가 재미있어요.", extr: "Studying Korean is fun.", status: "new" },
    { id: "nn338", term: "숙제", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "sukje", pron: "suk-je (approximate)", def: "Homework.", ex: "숙제를 다 했어요.", extr: "I finished all the homework.", status: "new" },
    { id: "nn339", term: "시험", pos: "Noun", section: "Noun", level: "Beginner", category: "Classroom", cls: 1, roman: "siheom", pron: "si-heom (approximate)", def: "An exam.", ex: "시험을 치다.", extr: "To take an exam.", status: "new" },
    { id: "nn340", term: "듣다", pos: "Verb", section: "Verb", level: "Beginner", category: "Classroom", cls: 1, roman: "deutda", pron: "deut-da (approximate)", def: "To listen (to take a class / lesson).", ex: "수업을 듣다.", extr: "To take a lesson.", status: "new" },
    { id: "nn341", term: "공부하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Classroom", cls: 1, roman: "gongbuhada", pron: "gong-bu-ha-da (approximate)", def: "To study.", ex: "도서관에서 공부하다.", extr: "To study at the library.", status: "new" },
    { id: "nn342", term: "숙제하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Classroom", cls: 1, roman: "sukjehada", pron: "suk-je-ha-da (approximate)", def: "To do homework.", ex: "집에서 숙제하다.", extr: "To do homework at home.", status: "new" },
    { id: "nn343", term: "치다/보다/하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Classroom", cls: 1, roman: "chida / boda / hada", pron: "chi-da / bo-da / ha-da (approximate)", def: "To take (an exam).", ex: "시험을 보다.", extr: "To take an exam.", status: "new" },

    // === Lesson 37 – School Subjects ===
    { id: "nn344", term: "과목", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "gwamok", pron: "gwa-mok (approximate)", def: "A (school) subject.", ex: "좋아하는 과목이 뭐예요?", extr: "What is your favourite subject?", status: "new" },
    { id: "nn345", term: "수학", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "suhak", pron: "su-hak (approximate)", def: "Maths.", ex: "수학을 잘 한다.", extr: "To be good at maths.", status: "new" },
    { id: "nn346", term: "과학", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "gwahak", pron: "gwa-hak (approximate)", def: "Science.", ex: "과학 실험을 해요.", extr: "I do a science experiment.", status: "new" },
    { id: "nn347", term: "국어", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "gugeo", pron: "gu-geo (approximate)", def: "Korean.", ex: "국어 시간이 있어요.", extr: "There is a Korean class.", status: "new" },
    { id: "nn348", term: "영어", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "yeongeo", pron: "yeong-eo (approximate)", def: "English.", ex: "영어를 잘 한다.", extr: "To be good at English.", status: "new" },
    { id: "nn349", term: "미술", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "misul", pron: "mi-sul (approximate)", def: "Art.", ex: "미술 시간에 그림을 그려요.", extr: "I draw a picture in art class.", status: "new" },
    { id: "nn350", term: "음악", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "eumak", pron: "eu-mak (approximate)", def: "Music.", ex: "음악을 좋아해요.", extr: "I like music.", status: "new" },
    { id: "nn351", term: "역사", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "yeoksa", pron: "yeok-sa (approximate)", def: "History.", ex: "한국 역사를 배워요.", extr: "I learn Korean history.", status: "new" },
    { id: "nn352", term: "지리", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "jiri", pron: "ji-ri (approximate)", def: "Geography.", ex: "지리가 재미있어요.", extr: "Geography is interesting.", status: "new" },
    { id: "nn353", term: "체육", pos: "Noun", section: "Noun", level: "Beginner", category: "School Subjects", cls: 1, roman: "cheyuk", pron: "che-yuk (approximate)", def: "PE (Physical Education).", ex: "체육 시간에 뛰어요.", extr: "I run in PE class.", status: "new" },
    { id: "nn354", term: "잘 한다", pos: "Verb Phrase", section: "Verb Phrase", level: "Beginner", category: "School Subjects", cls: 1, roman: "jal handa", pron: "jal han-da (approximate)", def: "To be good (at something).", ex: "수학을 잘 한다.", extr: "To be good at maths.", status: "new" },

    // === Lesson 38 – Students' Tools ===
    { id: "nn355", term: "책가방", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "chaekgabang", pron: "chaek-ga-bang (approximate)", def: "A school bag.", ex: "책가방을 메요.", extr: "I carry a school bag over my shoulder.", status: "new" },
    { id: "nn356", term: "교과서", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "gyogwaseo", pron: "gyo-gwa-seo (approximate)", def: "A textbook.", ex: "교과서를 펼쳐요.", extr: "I open the textbook.", status: "new" },
    { id: "nn357", term: "공책", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "gongchaek", pron: "gong-chaek (approximate)", def: "A notebook.", ex: "공책에 적어요.", extr: "I write it down in my notebook.", status: "new" },
    { id: "nn358", term: "필통", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "piltong", pron: "pil-tong (approximate)", def: "A pencil case.", ex: "필통을 열어요.", extr: "I open my pencil case.", status: "new" },
    { id: "nn359", term: "연필", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "yeonpil", pron: "yeon-pil (approximate)", def: "A pencil.", ex: "연필을 쓰다.", extr: "To use a pencil.", status: "new" },
    { id: "nn360", term: "지우개", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "jiugae", pron: "ji-u-gae (approximate)", def: "A rubber / eraser.", ex: "지우개를 쓰다.", extr: "To use a rubber/eraser.", status: "new" },
    { id: "nn361", term: "자", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "ja", pron: "ja (approximate)", def: "A ruler.", ex: "자로 선을 그어요.", extr: "I draw a line with a ruler.", status: "new" },
    { id: "nn362", term: "계산기", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "gyesangi", pron: "gye-san-gi (approximate)", def: "A calculator.", ex: "계산기를 쓰다.", extr: "To use a calculator.", status: "new" },
    { id: "nn363", term: "펜", pos: "Noun", section: "Noun", level: "Beginner", category: "Students' Tools", cls: 1, roman: "pen", pron: "pen (approximate)", def: "A pen.", ex: "펜으로 이름을 써요.", extr: "I write my name with a pen.", status: "new" },
    { id: "nn364", term: "쓰다", pos: "Verb", section: "Verb", level: "Beginner", category: "Students' Tools", cls: 1, roman: "sseuda", pron: "sseu-da (approximate)", def: "To use (also 'to write').", ex: "연필을 쓰다.", extr: "To use a pencil.", status: "new" },

    // === Lesson 39 – Team Sport ===
    { id: "nn365", term: "스포츠", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "seupocheu", pron: "seu-po-cheu (approximate)", def: "Sport.", ex: "스포츠를 좋아해요.", extr: "I like sports.", status: "new" },
    { id: "nn366", term: "축구", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "chukgu", pron: "chuk-gu (approximate)", def: "Football / soccer.", ex: "주말에 축구를 해요.", extr: "I play football on weekends.", status: "new" },
    { id: "nn367", term: "야구", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "yagu", pron: "ya-gu (approximate)", def: "Baseball.", ex: "야구하다.", extr: "To play baseball.", status: "new" },
    { id: "nn368", term: "농구", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "nonggu", pron: "nong-gu (approximate)", def: "Basketball.", ex: "농구공이 있어요.", extr: "There is a basketball.", status: "new" },
    { id: "nn369", term: "배구", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "baegu", pron: "bae-gu (approximate)", def: "Volleyball.", ex: "배구하다.", extr: "To play volleyball.", status: "new" },
    { id: "nn370", term: "공", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "gong", pron: "gong (approximate)", def: "A ball.", ex: "공을 차요.", extr: "I kick the ball.", status: "new" },
    { id: "nn371", term: "미식축구", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "misikchukgu", pron: "mi-sik-chuk-gu (approximate)", def: "American football.", ex: "미식축구를 봐요.", extr: "I watch American football.", status: "new" },
    { id: "nn372", term: "하키", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "haki", pron: "ha-ki (approximate)", def: "Hockey.", ex: "하키 선수가 멋있어요.", extr: "The hockey player is cool.", status: "new" },
    { id: "nn373", term: "럭비", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "reokbi", pron: "reok-bi (approximate)", def: "Rugby.", ex: "럭비 경기를 봐요.", extr: "I watch a rugby match.", status: "new" },
    { id: "nn374", term: "크리켓", pos: "Noun", section: "Noun", level: "Beginner", category: "Team Sport", cls: 1, roman: "keuriket", pron: "keu-ri-ket (approximate)", def: "Cricket.", ex: "크리켓을 해요.", extr: "I play cricket.", status: "new" },
    { id: "nn375", term: "하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Team Sport", cls: 1, roman: "hada", pron: "ha-da (approximate)", def: "To do / play.", ex: "야구하다.", extr: "To play baseball.", status: "new" },

    // === Lesson 40 – Individual Sport ===
    { id: "nn376", term: "골프", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "golpeu", pron: "gol-peu (approximate)", def: "Golf.", ex: "골프를 치다.", extr: "To play golf.", status: "new" },
    { id: "nn377", term: "테니스", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "teniseu", pron: "te-ni-seu (approximate)", def: "Tennis.", ex: "테니스를 치다.", extr: "To play tennis.", status: "new" },
    { id: "nn378", term: "배드민턴", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "baedeuminteon", pron: "bae-deu-min-teon (approximate)", def: "Badminton.", ex: "배드민턴을 쳐요.", extr: "I play badminton.", status: "new" },
    { id: "nn379", term: "탁구", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "takgu", pron: "tak-gu (approximate)", def: "Table tennis.", ex: "탁구를 잘 쳐요.", extr: "I play table tennis well.", status: "new" },
    { id: "nn380", term: "포켓볼", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "poketbol", pron: "po-ket-bol (approximate)", def: "Pool.", ex: "친구와 포켓볼을 쳐요.", extr: "I play pool with a friend.", status: "new" },
    { id: "nn381", term: "당구", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "danggu", pron: "dang-gu (approximate)", def: "Three-cushion billiards game.", ex: "당구를 치다.", extr: "To play three-cushion billiards.", status: "new" },
    { id: "nn382", term: "수영", pos: "Noun", section: "Noun", level: "Beginner", category: "Individual Sport", cls: 1, roman: "suyeong", pron: "su-yeong (approximate)", def: "Swimming.", ex: "수영을 배워요.", extr: "I learn swimming.", status: "new" },
    { id: "nn383", term: "치다", pos: "Verb", section: "Verb", level: "Beginner", category: "Individual Sport", cls: 1, roman: "chida", pron: "chi-da (approximate)", def: "To hit (used with sports that involve hitting a ball with a tool).", ex: "골프를 치다.", extr: "To play golf.", status: "new" },
    { id: "nn384", term: "수영하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Individual Sport", cls: 1, roman: "suyeonghada", pron: "su-yeong-ha-da (approximate)", def: "To swim.", ex: "수영장에서 수영하다.", extr: "To swim in the pool.", status: "new" },

    // === Lesson 41 – Transport ===
    { id: "nn385", term: "자전거", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "jajeongeo", pron: "ja-jeon-geo (approximate)", def: "A bicycle.", ex: "자전거를 타다.", extr: "To ride a bicycle.", status: "new" },
    { id: "nn386", term: "오토바이", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "otobai", pron: "o-to-ba-i (approximate)", def: "A motorcycle.", ex: "오토바이를 타요.", extr: "I ride a motorcycle.", status: "new" },
    { id: "nn387", term: "자동차", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "jadongcha", pron: "ja-dong-cha (approximate)", def: "A car.", ex: "새 자동차를 샀어요.", extr: "I bought a new car.", status: "new" },
    { id: "nn388", term: "차", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "cha", pron: "cha (approximate)", def: "A car (more commonly used in speech).", ex: "차를 운전하다.", extr: "To drive a car.", status: "new" },
    { id: "nn389", term: "지하철", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "jihacheol", pron: "ji-ha-cheol (approximate)", def: "The subway.", ex: "지하철로 출근해요.", extr: "I commute by subway.", status: "new" },
    { id: "nn390", term: "기차", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "gicha", pron: "gi-cha (approximate)", def: "A train.", ex: "기차를 타고 가요.", extr: "I go by train.", status: "new" },
    { id: "nn391", term: "택시", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "taeksi", pron: "taek-si (approximate)", def: "A taxi.", ex: "택시를 타다.", extr: "To ride a taxi.", status: "new" },
    { id: "nn392", term: "버스", pos: "Noun", section: "Noun", level: "Beginner", category: "Transport", cls: 1, roman: "beoseu", pron: "beo-seu (approximate)", def: "A bus.", ex: "버스를 기다려요.", extr: "I wait for the bus.", status: "new" },
    { id: "nn393", term: "타다", pos: "Verb", section: "Verb", level: "Beginner", category: "Transport", cls: 1, roman: "tada", pron: "ta-da (approximate)", def: "To ride / get on.", ex: "자전거를 타다.", extr: "To ride a bicycle.", status: "new" },
    { id: "nn394", term: "운전하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Transport", cls: 1, roman: "unjeonhada", pron: "un-jeon-ha-da (approximate)", def: "To drive.", ex: "차를 운전하다.", extr: "To drive a car.", status: "new" },

    // === Lesson 42 – Airport ===
    { id: "nn395", term: "공항", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "gonghang", pron: "gong-hang (approximate)", def: "An airport.", ex: "공항에 가요.", extr: "I go to the airport.", status: "new" },
    { id: "nn396", term: "터미널", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "teomineol", pron: "teo-mi-neol (approximate)", def: "A terminal.", ex: "제1터미널이에요.", extr: "It's Terminal 1.", status: "new" },
    { id: "nn397", term: "비행기", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "bihaenggi", pron: "bi-haeng-gi (approximate)", def: "An aeroplane.", ex: "비행기가 출발해요.", extr: "The aeroplane departs.", status: "new" },
    { id: "nn398", term: "티켓", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "tiket", pron: "ti-ket (approximate)", def: "A ticket.", ex: "티켓을 보여 주세요.", extr: "Please show me the ticket.", status: "new" },
    { id: "nn399", term: "표", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "pyo", pron: "pyo (approximate)", def: "A ticket.", ex: "표를 샀어요.", extr: "I bought a ticket.", status: "new" },
    { id: "nn400", term: "비행기표", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "bihaenggipyo", pron: "bi-haeng-gi-pyo (approximate)", def: "An aeroplane ticket.", ex: "비행기표를 예매했어요.", extr: "I booked an aeroplane ticket.", status: "new" },
    { id: "nn401", term: "항공권", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "hanggonggwon", pron: "hang-gong-gwon (approximate)", def: "A flight ticket.", ex: "왕복 항공권이에요.", extr: "It's a round-trip flight ticket.", status: "new" },
    { id: "nn402", term: "짐", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "jim", pron: "jim (approximate)", def: "A luggage.", ex: "짐을 부치다.", extr: "To check in luggage.", status: "new" },
    { id: "nn403", term: "면세점", pos: "Noun", section: "Noun", level: "Beginner", category: "Airport", cls: 1, roman: "myeonsejeom", pron: "myeon-se-jeom (approximate)", def: "A duty-free store.", ex: "면세점에서 쇼핑해요.", extr: "I shop at the duty-free store.", status: "new" },
    { id: "nn404", term: "부치다", pos: "Verb", section: "Verb", level: "Beginner", category: "Airport", cls: 1, roman: "buchida", pron: "bu-chi-da (approximate)", def: "To send.", ex: "짐을 부치다.", extr: "To check in luggage.", status: "new" },

    // === Lesson 43 – Police & Fire Service ===
    { id: "nn405", term: "범죄", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "beomjoe", pron: "beom-joe (approximate)", def: "A crime.", ex: "범죄를 예방해요.", extr: "We prevent crime.", status: "new" },
    { id: "nn406", term: "범죄자", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "beomjoeja", pron: "beom-joe-ja (approximate)", def: "A criminal.", ex: "경찰이 범죄자를 잡았어요.", extr: "The police caught the criminal.", status: "new" },
    { id: "nn407", term: "도둑", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "doduk", pron: "do-duk (approximate)", def: "A thief (theft).", ex: "도둑을 잡다.", extr: "To catch a thief.", status: "new" },
    { id: "nn408", term: "경찰", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "gyeongchal", pron: "gyeong-chal (approximate)", def: "The police.", ex: "경찰에 신고해요.", extr: "I report to the police.", status: "new" },
    { id: "nn409", term: "경찰서", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "gyeongchalseo", pron: "gyeong-chal-seo (approximate)", def: "A police station.", ex: "경찰서가 가까이 있어요.", extr: "The police station is nearby.", status: "new" },
    { id: "nn410", term: "경찰관", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "gyeongchalgwan", pron: "gyeong-chal-gwan (approximate)", def: "A police officer.", ex: "경찰관이 길을 안내해요.", extr: "The police officer gives directions.", status: "new" },
    { id: "nn411", term: "경찰차", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "gyeongchalcha", pron: "gyeong-chal-cha (approximate)", def: "A police car.", ex: "경찰차가 빨리 와요.", extr: "The police car comes quickly.", status: "new" },
    { id: "nn412", term: "불", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "bul", pron: "bul (approximate)", def: "A fire.", ex: "불을 끄다.", extr: "To put out a fire.", status: "new" },
    { id: "nn413", term: "소방대", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "sobangdae", pron: "so-bang-dae (approximate)", def: "The fire service.", ex: "소방대가 출동했어요.", extr: "The fire service dispatched.", status: "new" },
    { id: "nn414", term: "소방서", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "sobangseo", pron: "so-bang-seo (approximate)", def: "A fire station.", ex: "소방서에서 일해요.", extr: "They work at the fire station.", status: "new" },
    { id: "nn415", term: "소방관", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "sobanggwan", pron: "so-bang-gwan (approximate)", def: "A fire fighter.", ex: "소방관이 용감해요.", extr: "The firefighter is brave.", status: "new" },
    { id: "nn416", term: "소방차", pos: "Noun", section: "Noun", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "sobangcha", pron: "so-bang-cha (approximate)", def: "A fire engine.", ex: "소방차가 지나가요.", extr: "The fire engine passes by.", status: "new" },
    { id: "nn417", term: "잡다", pos: "Verb", section: "Verb", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "japda", pron: "jap-da (approximate)", def: "To catch (a thief).", ex: "도둑을 잡다.", extr: "To catch a thief.", status: "new" },
    { id: "nn418", term: "끄다", pos: "Verb", section: "Verb", level: "Beginner", category: "Police & Fire Service", cls: 1, roman: "kkeuda", pron: "kkeu-da (approximate)", def: "To put out.", ex: "불을 끄다.", extr: "To put out a fire.", status: "new" },

    // === Lesson 44 – Hospital ===
    { id: "nn419", term: "병", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "byeong", pron: "byeong (approximate)", def: "An illness.", ex: "병에 걸리다.", extr: "To catch an illness.", status: "new" },
    { id: "nn420", term: "병원", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "byeongwon", pron: "byeong-won (approximate)", def: "A hospital.", ex: "병원에 가요.", extr: "I go to the hospital.", status: "new" },
    { id: "nn421", term: "환자", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "hwanja", pron: "hwan-ja (approximate)", def: "A patient.", ex: "환자가 쉬어요.", extr: "The patient rests.", status: "new" },
    { id: "nn422", term: "의사", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "uisa", pron: "ui-sa (approximate)", def: "A doctor.", ex: "의사가 진찰해요.", extr: "The doctor examines the patient.", status: "new" },
    { id: "nn423", term: "의사 선생님", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "uisa seonsaengnim", pron: "ui-sa seon-saeng-nim (approximate)", def: "A doctor (used to address doctors).", ex: "의사 선생님께 물어요.", extr: "I ask the doctor.", status: "new" },
    { id: "nn424", term: "간호사", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "ganhosa", pron: "gan-ho-sa (approximate)", def: "A nurse.", ex: "간호사가 친절해요.", extr: "The nurse is kind.", status: "new" },
    { id: "nn425", term: "구급차", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "gugeupcha", pron: "gu-geup-cha (approximate)", def: "An ambulance.", ex: "구급차가 도착했어요.", extr: "The ambulance arrived.", status: "new" },
    { id: "nn426", term: "응급실", pos: "Noun", section: "Noun", level: "Beginner", category: "Hospital", cls: 1, roman: "eunggeupsil", pron: "eung-geup-sil (approximate)", def: "An A&E room.", ex: "응급실로 갔어요.", extr: "They went to the A&E room.", status: "new" },
    { id: "nn427", term: "걸리다", pos: "Verb", section: "Verb", level: "Beginner", category: "Hospital", cls: 1, roman: "geollida", pron: "geol-li-da (approximate)", def: "To catch (an illness).", ex: "병에 걸리다.", extr: "To catch an illness.", status: "new" },
    { id: "nn428", term: "간호하다", pos: "Verb", section: "Verb", level: "Beginner", category: "Hospital", cls: 1, roman: "ganhohada", pron: "gan-ho-ha-da (approximate)", def: "To nurse.", ex: "환자를 간호하다.", extr: "To nurse a patient.", status: "new" },

    // === Lesson 45 – Shops 1 ===
    { id: "nn429", term: "약국", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "yakguk", pron: "yak-guk (approximate)", def: "A pharmacy.", ex: "약국에서 약을 사요.", extr: "I buy medicine at the pharmacy.", status: "new" },
    { id: "nn430", term: "서점", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "seojeom", pron: "seo-jeom (approximate)", def: "A bookstore.", ex: "서점에 들어가다.", extr: "To go in a bookstore.", status: "new" },
    { id: "nn431", term: "점원", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "jeomwon", pron: "jeom-won (approximate)", def: "A shop staff.", ex: "점원에게 물어봐요.", extr: "I ask the shop staff.", status: "new" },
    { id: "nn432", term: "우체국", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "ucheguk", pron: "u-che-guk (approximate)", def: "A post office.", ex: "우체국에 들어가다.", extr: "To go in a post office.", status: "new" },
    { id: "nn433", term: "은행", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "eunhaeng", pron: "eun-haeng (approximate)", def: "A bank.", ex: "은행에 들어가다.", extr: "To go in a bank.", status: "new" },
    { id: "nn434", term: "현금인출기", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "hyeongeuminchulgi", pron: "hyeon-geum-in-chul-gi (approximate)", def: "A cash machine.", ex: "현금인출기에서 돈을 찾아요.", extr: "I withdraw money from a cash machine.", status: "new" },
    { id: "nn435", term: "미용실", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "miyongsil", pron: "mi-yong-sil (approximate)", def: "A hairdresser's.", ex: "미용실에 가요.", extr: "I go to the hairdresser's.", status: "new" },
    { id: "nn436", term: "이발소", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "ibalso", pron: "i-bal-so (approximate)", def: "A barbershop.", ex: "이발소에서 머리를 깎아요.", extr: "I get my hair cut at a barbershop.", status: "new" },
    { id: "nn437", term: "꽃집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 1", cls: 1, roman: "kkotjip", pron: "kkot-jip (approximate)", def: "A flower shop.", ex: "꽃집에서 꽃을 사요.", extr: "I buy flowers at a flower shop.", status: "new" },
    { id: "nn438", term: "들어가다", pos: "Verb", section: "Verb", level: "Beginner", category: "Shops 1", cls: 1, roman: "deureogada", pron: "deu-reo-ga-da (approximate)", def: "To go in (enter).", ex: "서점에 들어가다.", extr: "To go in a bookstore.", status: "new" },

    // === Lesson 46 – Shops 2 ===
    { id: "nn439", term: "카페", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "kape", pron: "ka-pe (approximate)", def: "A café.", ex: "카페에서 커피를 마셔요.", extr: "I drink coffee at a café.", status: "new" },
    { id: "nn440", term: "제과점", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "jegwajeom", pron: "je-gwa-jeom (approximate)", def: "A bakery.", ex: "제과점에서 케이크를 사요.", extr: "I buy a cake at a bakery.", status: "new" },
    { id: "nn441", term: "빵집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "ppangjip", pron: "ppang-jip (approximate)", def: "A bakery.", ex: "빵집에 빵 냄새가 좋아요.", extr: "The bakery smells good of bread.", status: "new" },
    { id: "nn442", term: "집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "jip", pron: "jip (approximate)", def: "A house (restaurant).", ex: "맛집에 가요.", extr: "I go to a well-known restaurant.", status: "new" },
    { id: "nn443", term: "중국집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "junggukjip", pron: "jung-guk-jip (approximate)", def: "A Chinese restaurant.", ex: "중국집에서 짜장면을 먹어요.", extr: "I eat jajangmyeon at a Chinese restaurant.", status: "new" },
    { id: "nn444", term: "국수집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "guksujip", pron: "guk-su-jip (approximate)", def: "A noodle restaurant.", ex: "국수집에 사람이 많아요.", extr: "There are many people at the noodle restaurant.", status: "new" },
    { id: "nn445", term: "회집", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "hoejip", pron: "hoe-jip (approximate)", def: "A raw fish restaurant (sashimi).", ex: "바다 근처 회집에 갔어요.", extr: "We went to a raw fish restaurant near the sea.", status: "new" },
    { id: "nn446", term: "식당", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "sikdang", pron: "sik-dang (approximate)", def: "A restaurant (more formal).", ex: "식당에서 점심을 먹어요.", extr: "I eat lunch at a restaurant.", status: "new" },
    { id: "nn447", term: "편의점", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "pyeonuijeom", pron: "pyeo-nui-jeom (approximate)", def: "A convenience store.", ex: "편의점에 들러요.", extr: "I stop by a convenience store.", status: "new" },
    { id: "nn448", term: "백화점", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "baekhwajeom", pron: "baek-hwa-jeom (approximate)", def: "A department store.", ex: "백화점에서 옷을 구경해요.", extr: "I browse clothes at a department store.", status: "new" },
    { id: "nn449", term: "마트", pos: "Noun", section: "Noun", level: "Beginner", category: "Shops 2", cls: 1, roman: "mateu", pron: "ma-teu (approximate)", def: "A supermarket.", ex: "마트에서 장을 봐요.", extr: "I do grocery shopping at a supermarket.", status: "new" },

    // === Lesson 47 – Money ===
    { id: "nn450", term: "돈", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "don", pron: "don (approximate)", def: "Money.", ex: "돈이 많다.", extr: "To have a lot of money.", status: "new" },
    { id: "nn451", term: "지폐", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "jipye", pron: "ji-pye (approximate)", def: "A banknote.", ex: "새 지폐를 받았어요.", extr: "I received a new banknote.", status: "new" },
    { id: "nn452", term: "동전", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "dongjeon", pron: "dong-jeon (approximate)", def: "A coin.", ex: "동전이 없다.", extr: "Don't have coins.", status: "new" },
    { id: "nn453", term: "현금", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "hyeongeum", pron: "hyeon-geum (approximate)", def: "Cash.", ex: "현금이 많다.", extr: "To have a lot of cash.", status: "new" },
    { id: "nn454", term: "거스름돈", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "geoseureumdon", pron: "geo-seu-reum-don (approximate)", def: "Change (money you get after paying for something).", ex: "거스름돈을 확인해요.", extr: "I check the change.", status: "new" },
    { id: "nn455", term: "잔돈", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "jandon", pron: "jan-don (approximate)", def: "(Small/loose) change.", ex: "잔돈이 없다.", extr: "Don't have change.", status: "new" },
    { id: "nn456", term: "체크카드", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "chekeukadeu", pron: "che-keu-ka-deu (approximate)", def: "A debit card.", ex: "체크카드로 계산해요.", extr: "I pay with a debit card.", status: "new" },
    { id: "nn457", term: "신용카드", pos: "Noun", section: "Noun", level: "Beginner", category: "Money", cls: 1, roman: "sinyongkadeu", pron: "si-nyong-ka-deu (approximate)", def: "A credit card.", ex: "신용카드를 써요.", extr: "I use a credit card.", status: "new" },
    { id: "nn458", term: "많다", pos: "Verb", section: "Verb", level: "Beginner", category: "Money", cls: 1, roman: "manta", pron: "man-ta (approximate)", def: "To have a lot of.", ex: "돈이 많다.", extr: "To have a lot of money.", status: "new" },
    { id: "nn459", term: "없다", pos: "Verb", section: "Verb", level: "Beginner", category: "Money", cls: 1, roman: "eopda", pron: "eop-da (approximate)", def: "Don't have.", ex: "동전이 없다.", extr: "Don't have coins.", status: "new" },

    // === Lesson 48 – Zoo Animals ===
    { id: "nn460", term: "원숭이", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "wonsungi", pron: "won-sung-i (approximate)", def: "A monkey.", ex: "원숭이 한 마리.", extr: "One monkey.", status: "new" },
    { id: "nn461", term: "기린", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "girin", pron: "gi-rin (approximate)", def: "A giraffe.", ex: "기린 세 마리.", extr: "Three giraffes.", status: "new" },
    { id: "nn462", term: "코끼리", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "kokkiri", pron: "kok-ki-ri (approximate)", def: "An elephant.", ex: "코끼리 두 마리.", extr: "Two elephants.", status: "new" },
    { id: "nn463", term: "얼룩말", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "eollungmal", pron: "eol-lung-mal (approximate)", def: "A zebra.", ex: "얼룩말 줄무늬가 멋져요.", extr: "The zebra's stripes are cool.", status: "new" },
    { id: "nn464", term: "곰", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "gom", pron: "gom (approximate)", def: "A bear.", ex: "곰이 숲에 살아요.", extr: "A bear lives in the forest.", status: "new" },
    { id: "nn465", term: "하마", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "hama", pron: "ha-ma (approximate)", def: "A hippo.", ex: "하마가 물속에 있어요.", extr: "The hippo is in the water.", status: "new" },
    { id: "nn466", term: "악어", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "ageo", pron: "a-geo (approximate)", def: "A crocodile.", ex: "악어 이빨이 날카로워요.", extr: "A crocodile's teeth are sharp.", status: "new" },
    { id: "nn467", term: "마리", pos: "Noun", section: "Noun", level: "Beginner", category: "Zoo Animals", cls: 1, roman: "mari", pron: "ma-ri (approximate)", def: "Counter word for animals, insects, and fish.", ex: "코끼리 두 마리.", extr: "Two elephants.", status: "new" },

    // === Lesson 49 – Big Cats ===
    { id: "nn468", term: "사자", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "saja", pron: "sa-ja (approximate)", def: "A lion.", ex: "사자는 무섭다.", extr: "A lion is scary.", status: "new" },
    { id: "nn469", term: "호랑이", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "horangi", pron: "ho-rang-i (approximate)", def: "A tiger.", ex: "호랑이는 무섭다.", extr: "A tiger is scary.", status: "new" },
    { id: "nn470", term: "표범", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "pyobeom", pron: "pyo-beom (approximate)", def: "A leopard.", ex: "표범이 나무에 올라가요.", extr: "The leopard climbs a tree.", status: "new" },
    { id: "nn471", term: "치타", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "chita", pron: "chi-ta (approximate)", def: "A cheetah.", ex: "치타는 빠르다.", extr: "A cheetah is fast.", status: "new" },
    { id: "nn472", term: "늑대", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "neukdae", pron: "neuk-dae (approximate)", def: "A wolf.", ex: "늑대가 울어요.", extr: "The wolf howls.", status: "new" },
    { id: "nn473", term: "여우", pos: "Noun", section: "Noun", level: "Beginner", category: "Big Cats", cls: 1, roman: "yeou", pron: "yeo-u (approximate)", def: "A fox.", ex: "여우는 빠르다.", extr: "A fox is fast.", status: "new" },
    { id: "nn474", term: "무섭다", pos: "Verb", section: "Verb", level: "Beginner", category: "Big Cats", cls: 1, roman: "museopda", pron: "mu-seop-da (approximate)", def: "To be scary.", ex: "사자는 무섭다.", extr: "A lion is scary.", status: "new" },
    { id: "nn475", term: "빠르다", pos: "Verb", section: "Verb", level: "Beginner", category: "Big Cats", cls: 1, roman: "ppareuda", pron: "ppa-reu-da (approximate)", def: "To be fast.", ex: "치타는 빠르다.", extr: "A cheetah is fast.", status: "new" },

    // === Lesson 50 – Common Pets ===
    { id: "nn476", term: "개", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "gae", pron: "gae (approximate)", def: "A dog.", ex: "개를 키워요.", extr: "I raise a dog.", status: "new" },
    { id: "nn477", term: "강아지", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "gangaji", pron: "gang-a-ji (approximate)", def: "A puppy.", ex: "강아지는 귀엽다.", extr: "A puppy is cute.", status: "new" },
    { id: "nn478", term: "고양이", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "goyangi", pron: "go-yang-i (approximate)", def: "A cat.", ex: "고양이가 자요.", extr: "The cat sleeps.", status: "new" },
    { id: "nn479", term: "새끼 고양이", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "saekki goyangi", pron: "saek-ki go-yang-i (approximate)", def: "A kitten.", ex: "새끼 고양이가 작아요.", extr: "The kitten is small.", status: "new" },
    { id: "nn480", term: "토끼", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "tokki", pron: "tok-ki (approximate)", def: "A rabbit.", ex: "토끼는 귀엽다.", extr: "A rabbit is cute.", status: "new" },
    { id: "nn481", term: "앵무새", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "aengmusae", pron: "aeng-mu-sae (approximate)", def: "A parrot.", ex: "앵무새가 말을 해요.", extr: "The parrot talks.", status: "new" },
    { id: "nn482", term: "햄스터", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "haemseuteo", pron: "haem-seu-teo (approximate)", def: "A hamster.", ex: "햄스터가 귀여워요.", extr: "The hamster is cute.", status: "new" },
    { id: "nn483", term: "뱀", pos: "Noun", section: "Noun", level: "Beginner", category: "Common Pets", cls: 1, roman: "baem", pron: "baem (approximate)", def: "A snake.", ex: "뱀이 길어요.", extr: "The snake is long.", status: "new" },
    { id: "nn484", term: "귀엽다", pos: "Verb", section: "Verb", level: "Beginner", category: "Common Pets", cls: 1, roman: "gwiyeopda", pron: "gwi-yeop-da (approximate)", def: "To be cute.", ex: "강아지는 귀엽다.", extr: "A puppy is cute.", status: "new" },


]


const COURSE_CLASS_NAMES = {
  ko: {
    "Noun": {
        1: "People & Family", 2: "Siblings", 3: "Extended Family", 4: "Clothes (Tops)", 5: "Women's Clothes", 6: "Trousers & Jumpers", 7: "Fashion Accessories", 8: "Jewellery & Accessory", 9: "Winter Clothes", 10: "Underwear", 11: "Shoes", 12: "Colours 1", 13: "Colours 2", 14: "Fruit", 15: "Vegetable 1", 16: "Vegetable 2", 17: "Meat", 18: "Fish", 19: "Seafood",
        20: "Non-alcoholic drink", 21: "Alcoholic drink", 22: "Korean Food", 23: "Types of Homes", 24: "Rooms in a House", 25: "General Furniture", 26: "Bedroom Furniture", 27: "Kitchen Tableware", 28: "Kitchen Utensils (Pots & Pans)", 29: "Kitchen Appliances", 30: "General Appliances", 31: "Washing Face", 32: "Showers & Baths", 33: "People (Adults)",
        34: "People (Children)", 35: "Schools", 36: "Classroom", 37: "School Subjects", 38: "Students' Tools", 39: "Team Sport", 40: "Individual Sport", 41: "Transport", 42: "Airport", 43: "Police & Fire Service", 44: "Hospital", 45: "Shops 1", 46: "Shops 2", 47: "Money", 48: "Zoo Animals", 49: "Big Cats", 50: "Common Pets",
        }
    }
}




























// nn1 : family
// nn2 : parent, parents
// nn3 : parent, parents (respectful term)
// nn4 : mother (formal)
// nn5 : mum (casual)
// nn6 : father (formal)
// nn7 : dad (casual)
// nn8 : son
// nn9 : daughter
// nn10 : an older brother (for men)
// nn11 : an older sister (for men)
// nn12 : an older brother (for women)
// nn13 : an older sister (for women)
// nn14 : a younger sibling
// nn15 : a younger brother
// nn16 : a younger sister
// nn17 : blood related
// nn18 : father's side
// nn19 : mother's side
// nn20 : grandparents
// nn21 : grandfather
// nn22 : grandmother
// nn23 : uncle
// nn24 : aunt (father's side)
// nn25 : aunt (mother's side)
// nn26 : cousin
// nn27 : nephew & niece
// nn28 : clothes
// nn29 : a top
// nn30 : a shirt
// nn31 : a t-shirt
// nn32 : a vest / undershirt
// nn33 : short-sleeve
// nn34 : long-sleeve
// nn35 : to wear
// nn36 : a skirt
// nn37 : a miniskirt
// nn38 : a blouse
// nn39 : a dress
// nn40 : a dress
// nn41 : leggings
// nn42 : formal clothes (suit)
// nn43 : women's
// nn44 : men's
// nn45 : to wear (polite form)
// nn46 : trousers & pants
// nn47 : jeans
// nn48 : shorts
// nn49 : a sweater
// nn50 : a cardigan
// nn51 : a waistcoat/vest
// nn52 : to wear (polite form)
// nn53 : a bag
// nn54 : a handbag
// nn55 : a wallet, purse
// nn56 : a belt
// nn57 : a belt
// nn58 : glasses
// nn59 : sunglasses
// nn60 : to put something over the shoulder
// nn61 : to lift, carry
// nn62 : to wrap around a part of a body
// nn63 : to fasten
// nn64 : to do
// nn65 : to put something around the face, head
// nn66 : a necklace
// nn67 : an earring
// nn68 : a ring
// nn69 : a bracelet
// nn70 : a watch
// nn71 : a hairband
// nn72 : to hang
// nn73 : to fit tightly
// nn74 : a jacket
// nn75 : a coat
// nn76 : a scarf
// nn77 : gloves
// nn78 : an umbrella
// nn79 : a hat
// nn80 : a pair
// nn81 : to wrap around our body
// nn82 : underwear
// nn83 : underpants
// nn84 : a brassiere
// nn85 : a bra (old-fashioned)
// nn86 : a bra (commonly used)
// nn87 : long johns
// nn88 : pyjamas
// nn89 : triangular
// nn90 : square
// nn91 : shoes (general word)
// nn92 : formal shoes
// nn93 : sneakers, trainers
// nn94 : boots
// nn95 : sandals
// nn96 : socks
// nn97 : a pair
// nn98 : to wear (to put on things around our feet)
// nn99 : colour
// nn100 : colour
// nn101 : black
// nn102 : white
// nn103 : blue
// nn104 : red
// nn105 : yellow
// nn106 : grey
// nn107 : brown
// nn108 : orange
// nn109 : green
// nn110 : purple
// nn111 : pink
// nn112 : an apple
// nn113 : a pear
// nn114 : a peach
// nn115 : a tangerine
// nn116 : a watermelon
// nn117 : a strawberry
// nn118 : a grape
// nn119 : skin of a fruit or vegetable, peel
// nn120 : to peel (with a knife)
// nn121 : to peel (with hands)
// nn122 : to cut
// nn123 : to wash
// nn124 : vegetable (more common)
// nn125 : vegetable
// nn126 : a cabbage
// nn127 : spring onion/ scallion
// nn128 : lettuce
// nn129 : spinach
// nn130 : a cucumber
// nn131 : a (hot) pepper
// nn132 : to chop up
// nn133 : a carrot
// nn134 : a potato
// nn135 : a sweet potato
// nn136 : an onion
// nn137 : a garlic
// nn138 : a mushroom
// nn139 : meat
// nn140 : pork
// nn141 : beef
// nn142 : chicken (meat)
// nn143 : lamb (meat)
// nn144 : pork belly
// nn145 : Korean beef
// nn146 : fried chicken (also called 후라이드 치킨)
// nn147 : a sausage
// nn148 : bacon
// nn149 : ham
// nn150 : to cook (on heat)
// nn151 : to fry
// nn152 : fish (in water, wild)
// nn153 : fish (caught, to be eaten)
// nn154 : a whale
// nn155 : a shark
// nn156 : a cod
// nn157 : a mackerel
// nn158 : an anchovy
// nn159 : a tuna
// nn160 : a salmon
// nn161 : raw fish (sashimi)
// nn162 : related to fish
// nn163 : a fisherman
// nn164 : seafood
// nn165 : a prawn, shrimp
// nn166 : a crab
// nn167 : a lobster
// nn168 : a lobster
// nn169 : shellfish
// nn170 : a mussel
// nn171 : an oyster
// nn172 : seaweed
// nn173 : a seaweed soup
// nn174 : water
// nn175 : tap water
// nn176 : milk
// nn177 : breast milk
// nn178 : a beverage
// nn179 : a fizzy drink, soda
// nn180 : juice
// nn181 : coffee
// nn182 : tea
// nn183 : to drink
// nn184 : alcoholic drink
// nn185 : alcoholic drink (used in drink names)
// nn186 : soju
// nn187 : beer
// nn188 : hard liquor, spirits
// nn189 : wine
// nn190 : wine (old-fashioned term)
// nn191 : Korean rice wine
// nn192 : food (ordered with drinks)
// nn193 : to pour (drinks)
// nn194 : uncooked rice
// nn195 : cooked rice
// nn196 : side dish
// nn197 : a type of soup (side dish)
// nn198 : a type of soup (main meal)
// nn199 : a type of soup (thicker broth)
// nn200 : noodle
// nn201 : dessert (Korean)
// nn202 : dessert (English)
// nn203 : a house, home
// nn204 : a flat, apartment
// nn205 : a flat (smaller building)
// nn206 : storey, floor
// nn207 : a detached house
// nn208 : a studio apartment
// nn209 : a studio apartment (studio + office)
// nn210 : a traditional Korean house
// nn211 : to live
// nn212 : in, on, at
// nn213 : a room
// nn214 : a room (used at the end of room names)
// nn215 : a living room
// nn216 : a kitchen
// nn217 : a kitchen
// nn218 : a master bedroom
// nn219 : a bedroom
// nn220 : a bathroom
// nn221 : a toilet
// nn222 : a study
// nn223 : to be, exist
// nn224 : furniture
// nn225 : a sofa
// nn226 : a dining table
// nn227 : a chair
// nn228 : a dining chair
// nn229 : a bookshelf
// nn230 : a table
// nn231 : a coffee table
// nn232 : a door
// nn233 : a handle
// nn234 : to sit
// nn235 : to open
// nn236 : a bed
// nn237 : a wardrobe, a closet
// nn238 : a wardrobe, a closet (old-fashioned term)
// nn239 : a chest of drawer, a dresser
// nn240 : a dressing table
// nn241 : a desk
// nn242 : a desk chair
// nn243 : to lie (on a bed)
// nn244 : to put in
// nn245 : a bowl
// nn246 : a rice bowl
// nn247 : a soup bowl
// nn248 : a plate
// nn249 : a cup
// nn250 : a mug
// nn251 : a glass
// nn252 : a spoon
// nn253 : chopsticks
// nn254 : a knife
// nn255 : a fork
// nn256 : a pot
// nn257 : a ladle
// nn258 : a frying pan (후라이팬)
// nn259 : a turner
// nn260 : a kettle
// nn261 : a rice pot
// nn262 : an electric rice cooker
// nn263 : a rice paddle
// nn264 : to scoop up / serve
// nn265 : do something with or by something
// nn266 : a gas range cooker
// nn267 : an electric range cooker
// nn268 : a microwave
// nn269 : a fridge
// nn270 : a freezer
// nn271 : a dishwasher
// nn272 : an oven
// nn273 : a washing machine
// nn274 : to turn on
// nn275 : a television
// nn276 : a TV
// nn277 : a computer
// nn278 : a laptop
// nn279 : a vacuum cleaner
// nn280 : a boiler
// nn281 : an air-conditioner
// nn282 : an electric fan
// nn283 : to work / operate
// nn284 : to turn off
// nn285 : a wash basin
// nn286 : washing face
// nn287 : soap
// nn288 : a toothbrush
// nn289 : toothpaste
// nn290 : brushing teeth
// nn291 : shaving foam
// nn292 : shaving
// nn293 : a shaver
// nn294 : to wash face
// nn295 : to brush teeth
// nn296 : to put on
// nn297 : to shave
// nn298 : a shower
// nn299 : a shower cubicle
// nn300 : a shampoo
// nn301 : a conditioner
// nn302 : a body wash (shower gel)
// nn303 : a bath
// nn304 : a towel
// nn305 : a towel (English)
// nn306 : to shower
// nn307 : to wash one's hair
// nn308 : to have a bath
// nn309 : an adult
// nn310 : an adult
// nn311 : an elderly person
// nn312 : a married man
// nn313 : a married woman
// nn314 : a young lady
// nn315 : an unmarried man
// nn316 : an unmarried woman
// nn317 : a child
// nn318 : a child (contracted form)
// nn319 : a young child
// nn320 : a baby
// nn321 : a baby (spoken)
// nn322 : a baby (baby talk)
// nn323 : teens
// nn324 : young people (man)
// nn325 : a pre-school
// nn326 : a reception / kindergarten
// nn327 : a school
// nn328 : a primary school
// nn329 : a middle school
// nn330 : a high school
// nn331 : a university
// nn332 : to go / attend (to go somewhere regularly to do something)
// nn333 : a classroom
// nn334 : a lesson
// nn335 : a teacher
// nn336 : a student
// nn337 : studying
// nn338 : homework
// nn339 : an exam
// nn340 : to listen (to take a class / lesson)
// nn341 : to study
// nn342 : to do homework
// nn343 : to take (an exam)
// nn344 : a (school) subject
// nn345 : maths
// nn346 : science
// nn347 : Korean
// nn348 : English
// nn349 : art
// nn350 : music
// nn351 : history
// nn352 : geography
// nn353 : PE (Physical Education)
// nn354 : to be good (at something)
// nn355 : a school bag
// nn356 : a textbook
// nn357 : a notebook
// nn358 : a pencil case
// nn359 : a pencil
// nn360 : a rubber / eraser
// nn361 : a ruler
// nn362 : a calculator
// nn363 : a pen
// nn364 : to use (also 'to write')
// nn365 : sport
// nn366 : football, soccer
// nn367 : baseball
// nn368 : basketball
// nn369 : volleyball
// nn370 : a ball
// nn371 : American football
// nn372 : hockey
// nn373 : rugby
// nn374 : cricket
// nn375 : to do / play
// nn376 : golf
// nn377 : tennis
// nn378 : badminton
// nn379 : table tennis
// nn380 : pool
// nn381 : three-cushion billiards game
// nn382 : swimming
// nn383 : to hit (used with sports that involve hitting a ball with a tool)
// nn384 : to swim
// nn385 : a bicycle
// nn386 : a motorcycle
// nn387 : a car
// nn388 : a car (more commonly used in speech)
// nn389 : the subway
// nn390 : a train
// nn391 : a taxi
// nn392 : a bus
// nn393 : to ride / get on
// nn394 : to drive
// nn395 : an airport
// nn396 : a terminal
// nn397 : an aeroplane
// nn398 : a ticket
// nn399 : a ticket
// nn400 : an aeroplane ticket
// nn401 : a flight ticket
// nn402 : a luggage
// nn403 : a duty-free store
// nn404 : to send
// nn405 : a crime
// nn406 : a criminal
// nn407 : a thief (theft)
// nn408 : the police
// nn409 : a police station
// nn410 : a police officer
// nn411 : a police car
// nn412 : a fire
// nn413 : the fire service
// nn414 : a fire station
// nn415 : a fire fighter
// nn416 : a fire engine
// nn417 : to catch (a thief)
// nn418 : to put out
// nn419 : an illness
// nn420 : a hospital
// nn421 : a patient
// nn422 : a doctor
// nn423 : a doctor (used to address doctors)
// nn424 : a nurse
// nn425 : an ambulance
// nn426 : an A&E room
// nn427 : to catch (an illness)
// nn428 : to nurse
// nn429 : a pharmacy
// nn430 : a bookstore
// nn431 : a shop staff
// nn432 : a post office
// nn433 : a bank
// nn434 : a cash machine
// nn435 : a hairdresser's
// nn436 : a barbershop
// nn437 : a flower shop
// nn438 : to go in (enter)
// nn439 : a café
// nn440 : a bakery
// nn441 : a bakery
// nn442 : a house (restaurant)
// nn443 : a Chinese restaurant
// nn444 : a noodle restaurant
// nn445 : a raw fish restaurant (sashimi)
// nn446 : a restaurant (more formal)
// nn447 : a convenience store
// nn448 : a department store
// nn449 : a supermarket
// nn450 : money
// nn451 : a banknote
// nn452 : a coin
// nn453 : cash
// nn454 : change (money you get after paying for something)
// nn455 : (small/loose) change
// nn456 : a debit card
// nn457 : a credit card
// nn458 : to have a lot of
// nn459 : don't have
// nn460 : a monkey
// nn461 : a giraffe
// nn462 : an elephant
// nn463 : a zebra
// nn464 : a bear
// nn465 : a hippo
// nn466 : a crocodile
// nn467 : counter word for animals, insects, and fish
// nn468 : a lion
// nn469 : a tiger
// nn470 : a leopard
// nn471 : a cheetah
// nn472 : a wolf
// nn473 : a fox
// nn474 : to be scary
// nn475 : to be fast
// nn476 : a dog
// nn477 : a puppy
// nn478 : a cat
// nn479 : a kitten
// nn480 : a rabbit
// nn481 : a parrot
// nn482 : a hamster
// nn483 : a snake
// nn484 : to be cute