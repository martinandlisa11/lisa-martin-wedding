
      (function(){
        "use strict";

        /* ----- Langues : français / English ----- */
        var STR = {
          fr: {
            docTitle: "Mariage Martin & Lisa — 8 octobre 2027, Paris",
            giftKicker: "Martin & Lisa · 8 octobre 2027",
            rsvpDeadline: "Merci de nous répondre avant le <strong>1<sup>er</sup> septembre 2027</strong>.",
            guestDear: "Chère",
            copied: "Réponse copiée ✓",
            rsvpHead: "RSVP — Mariage de Martin & Lisa (8 octobre 2027, Paris)",
            lblName: "Nom et prénom : ",
            lblPresence: "Présence : ",
            lblPlus: "Accompagnant : ",
            lblFood: "Restrictions alimentaires / allergies : ",
            lblNone: "Aucune",
            lblMsg: "Message : ",
            icsSummary: "Mariage de Martin & Lisa",
            icsLocation: "Ritz Paris, 15 place Vendôme, Paris 1er",
            icsDesc: "Mariage de Martin Chalain et Lisa Yang au Ritz Paris : cérémonie à 17h, cocktail à 18h, dîner à 19h30. Fin de soirée à minuit.",
            envHintOpen: "Faites défiler pour découvrir le site",
            openBtnDone: "Découvrir le site"
          },
          en: {
            docTitle: "Martin & Lisa's Wedding — October 8, 2027, Paris",
            giftKicker: "Martin & Lisa · October 8, 2027",
            rsvpDeadline: "Please reply by <strong>September 1, 2027</strong>.",
            guestDear: "Dear",
            copied: "Reply copied ✓",
            rsvpHead: "RSVP — Martin & Lisa's Wedding (October 8, 2027, Paris)",
            lblName: "Full name: ",
            lblPresence: "Attending: ",
            lblPlus: "Guest: ",
            lblFood: "Dietary restrictions / allergies: ",
            lblNone: "None",
            lblMsg: "Message: ",
            icsSummary: "Martin & Lisa's Wedding",
            icsLocation: "Ritz Paris, Paris",
            icsDesc: "Wedding of Martin Chalain and Lisa Yang at the Ritz Paris: ceremony at 5:00 p.m., drinks at 6:00 p.m., dinner at 7:30 p.m. Evening ends at midnight.",
            navAria: "Site navigation",
            navDay: "The Big Day",
            navStory: "Our Story",
            navPhotos: "Gallery",
            navRegistry: "Gift Registry",
            navRsvp: "RSVP",
            envAria: "Invitation to Martin and Lisa's wedding",
            envOpenAria: "Open the envelope",
            envFor: "You have received an invitation",
            letterMarry: "Are getting married",
            letterDate: "Friday, October 8, 2027",
            openBtn: "Open the invitation",
            envHint: "Tap the envelope to reveal the date",
            envHintOpen: "Scroll down to discover the site",
            openBtnDone: "Discover the site",
            heroSave: "Save the Date",
            heroDate: "Friday, October 8, 2027",
            heroPlace: "Ritz Paris",
            heroDiscover: "Discover the Big Day",
            calHero: "Add to my calendar",
            scrollCue: "Scroll",
            cdAria: "Countdown to the wedding",
            cdKicker: "The countdown is on…",
            cdTitle: "The Countdown",
            cdLead: "On Friday, October 8, 2027, we will exchange our vows before our families and our friends, at the Ritz Paris. Here is how long we still have to wait:",
            cdDays: "Days",
            cdHours: "Hours",
            cdMins: "Minutes",
            cdSecs: "Seconds",
            cdDone: "The big day is here!",
            progKicker: "Friday, October 8, 2027 · Paris",
            progTitle: "The Day's Schedule",
            progLead: "We will welcome you from 4:30 p.m. The ceremony will begin at 5:00 p.m., followed by drinks at 6:00 p.m. and dinner at 7:30 p.m.",
            navVenue: "The Venue",
            navDress: "Dress Code",
            venueKicker: "The Venue · Place Vendôme",
            venueTitle: "The Ritz Paris",
            venueLead: "A legendary setting in the heart of Paris. It is here, at the Ritz Paris, that we will celebrate all day long, from the ceremony to dinner.",
            vCap1: "The ceremony at the Ritz Paris",
            altV1: "The Ritz Paris",
            vCap2Title: "Drinks Reception",
            vCap2: "Drinks at the Ritz Paris",
            altV2: "The Ritz Paris",
            vCap3Title: "Dinner",
            vCap3: "Dinner at the Ritz Paris",
            altV3: "The Ritz Paris, set for dinner",
            vs1: "Founded by César Ritz",
            vs2: "Place Vendôme, Paris 1st",
            vs3: "One day, one venue",
            t1When: "5:00 – 5:45 p.m. · Ceremony",
            t1Title: "The Ceremony",
            t1Text: "Guests are welcome from 4:30 p.m. At 5:00 p.m., we will exchange our vows, surrounded by everyone we love.",
            altT1: "The Ritz Paris",
            mapLink: "See the Ritz on the map →",
            t2When: "6:00 – 7:15 p.m. · Drinks",
            t2Title: "Drinks Reception",
            t2Text: "From 6:00 p.m., we will raise a glass together: champagne, group photos and reunions before dinner.",
            altT2: "The Ritz Paris",
            t3When: "7:30 – 11:30 p.m. · Dinner",
            t3Title: "Dinner",
            t3Text: "At 7:30 p.m., we will gather for dinner.",
            altT3: "The Ritz Paris, set for dinner",
            t4When: "12:00 a.m. · End of the evening",
            t4Title: "Closing — Midnight",
            t4Text: "The evening will end at midnight, after dessert and a final glass beneath the Ritz's gilding. There will be no dancing party: a gentle close, in the spirit of the day.",
            dcKicker: "Dress Code",
            dcTitle: "Evening Dress — Formal",
            dcLead: "For this evening at the Ritz, we invite you to dress formally and elegantly: long gowns and dark suits, in the spirit of a grand Parisian evening.",
            dcWomenTag: "For Her",
            dcWomenTitle: "Long Evening Gown",
            dcWomenText: "A long gown or an elegant cocktail dress, heels and a clutch. Deep tones and noble fabrics — satin, velvet, crepe — will be perfect beneath the Ritz's gilding.",
            dcMenTag: "For Him",
            dcMenTitle: "Dark Suit & Tie",
            dcMenText: "A dark suit — navy, charcoal or black — a light shirt, a tie or bow tie and dress shoes. Black tie is warmly welcome for those who wish.",
            dcPaletteTitle: "The Evening Palette",
            dcPaletteText: "In harmony with the venue and the season, these colours will photograph beautifully:",
            pal1: "Burgundy",
            pal2: "Midnight blue",
            pal3: "Emerald green",
            pal4: "Champagne gold",
            pal5: "Blush pink",
            pal6: "Charcoal",
            dcNote: "One small request: please avoid <strong>white, ivory and cream</strong>, reserved for the bride — as well as casual wear (jeans, trainers, shorts).",
            storyKicker: "From Le Touquet to Paris",
            storyTitle: "Our Story",
            storyLead: "A first Valentine's Day in Le Touquet, a proposal by the sea, a birthday over sushi, an evening for research, a cooking class, a bike ride in Menorca… and soon, the big day in Paris. Here is our story, in pictures.",
            s1Date: "Le Touquet · Our First Valentine's Day",
            s1Title: "Our First Valentine's Day",
            s1Text: "This film photograph was taken in Le Touquet, during our first Valentine's Day together: Lisa in Martin's arms, a tender, close moment — a foretaste of everything that was to come.",
            altS1: "Lisa tenderly embracing Martin in Le Touquet, film photograph",
            s2Date: "The Proposal · By the Sea",
            s2Title: "“Will you marry me?”",
            s2Text: "Two deckchairs planted in the sand, a bottle chilling… and Martin, down on one knee, offering Lisa a bouquet of red roses before presenting the ring box. Lisa, in her blue dress, burst out laughing as much as with emotion. She said yes — and everything began.",
            altS2: "On the beach, Martin on one knee offers a bouquet of red roses to Lisa, in a blue dress, laughing with joy",
            s3Date: "The Same Day · The Ring on Her Finger",
            s3Title: "She Said Yes",
            s3Text: "A few moments later, the ring found its place on Lisa's finger, before a first toast facing the ocean. It has not left her hand since.",
            altS3: "Close-up: Martin holds the engagement ring before placing it on Lisa's finger",
            s4Date: "Martin's Birthday · Japanese Restaurant",
            s4Title: "Sushi for His Birthday",
            s4Text: "For Martin's birthday, we headed to a Japanese restaurant: a playful selfie, Martin mid-bite and Lisa holding her sushi up to the camera, beaming. A simple, joyful dinner — just the way we like them.",
            altS4: "Selfie at a Japanese restaurant: Martin eats a sushi while Lisa holds hers up to the camera, for Martin's birthday",
            s5Date: "Charity Evening · Alzheimer's Research",
            s5Title: "An Evening for Research",
            s5Text: "At an evening dedicated to Alzheimer's research, we posed in front of the Alzheimer's Drug Discovery Foundation backdrop, on the purple carpet: Lisa in a blue dress and Martin in a light suit, glad to support a cause that matters.",
            altS5: "Martin and Lisa pose in front of the Alzheimer's Drug Discovery Foundation backdrop, on a purple carpet, at an evening for Alzheimer's research",
            s6Date: "Cooking Class · Behind the Stove",
            s6Title: "A Cooking Class for Two",
            s6Text: "Black aprons, name badges and a big pot on the stove: during a cooking class, Lisa stirs the pan while Martin presents the dish. Another way of sharing good times — and eating well.",
            altS6: "Martin and Lisa in black aprons in front of a pot, during a cooking class",
            s7Date: "Menorca · Bike Ride",
            s7Title: "A Bike Ride in Menorca",
            s7Text: "Helmets on and bikes in hand, we rode along the Menorca coast at sunset, facing the sea: a golden selfie, the boats in the distance and the evening light on the rocks. One of those simple moments that stay with you.",
            altS7: "Martin and Lisa, wearing bike helmets, pose facing the sea at sunset in Menorca",
            galKicker: "Gallery",
            galTitle: "Our Photos",
            galLead: "From the proposal by the sea to the tender moments we have shared: the pictures that tell our story. Tap a photo to enlarge it.",
            galNote: "More pictures will be added to this gallery as the preparations unfold.",
            ariaG1: "Enlarge the photo: the proposal and the bouquet",
            altG1: "Martin on one knee offers the bouquet of red roses to Lisa, in a blue dress, both laughing",
            ariaG2: "Enlarge the photo: the proposal",
            altG2: "Martin on one knee on the beach, ring box in hand, before a moved Lisa",
            ariaG3: "Enlarge the photo: the ring",
            altG3: "Martin about to place the ring on Lisa's finger",
            ariaG4: "Enlarge the photo: the toast",
            altG4: "Martin and Lisa clink champagne glasses, the engagement ring on Lisa's finger",
            ariaG5: "Enlarge the photo: running on the beach",
            altG5: "Lisa, bouquet of red roses in hand, runs hand in hand with Martin along the beach",
            ariaG6: "Enlarge the photo: the deckchairs facing the sea",
            altG6: "Martin and Lisa toast, seated in deckchairs facing the sea",
            ariaG7: "Enlarge the photo: Le Touquet, first Valentine's Day",
            altG7: "Lisa tenderly embraces Martin in Le Touquet, during their first Valentine's Day",
            ariaG8: "Enlarge the photo: sushi for Martin's birthday",
            altG8: "At a Japanese restaurant, Martin eats a sushi and Lisa holds hers up, smiling — Martin's birthday",
            ariaG9: "Enlarge the photo: the evening for Alzheimer's research",
            altG9: "Martin and Lisa in front of the white Alzheimer's Drug Discovery Foundation backdrop, on the purple carpet",
            ariaG10: "Enlarge the photo: the cooking class",
            altG10: "Martin and Lisa in black aprons, behind the stove during a cooking class",
            ariaG11: "Enlarge the photo: the bike ride in Menorca",
            altG11: "Martin and Lisa on a bike ride in Menorca, wearing helmets, at sunset facing the sea",
            infosKicker: "Everything you need to know",
            infosTitle: "Good to Know",
            i1Title: "When?",
            i1Text: "Friday, October 8, 2027.<br />Ceremony at 5:00 p.m. at the Ritz Paris, evening until midnight.",
            i2Title: "Where?",
            i2Text: "Ritz Paris,<br />15 Place Vendôme, Paris 1st arrondissement.<br />Ceremony, drinks and dinner will all take place on site.",
            i3Title: "What next?",
            i3Text: "Keep an eye on this page: directions, the gift list and answers to your questions will be added as the preparations unfold.",
            infosCalText: "So that you don't miss a thing on the big day, add the date to your calendar now:",
            calBtn: "Add October 8, 2027 to my calendar",
            rsvpKicker: "Please reply",
            rsvpTitle: "Will You Join Us?",
            rsvpLead: "Tell us whether you will be able to share this day with us by completing the form below.",
            fName: "Full name",
            fNamePh: "E.g.: Jane Smith",
            fPresence: "Will you be attending?",
            choiceYes: "Joyfully accepts",
            choiceNo: "Regretfully declines",
            valYes: "Joyfully accepts",
            valNo: "Regretfully declines",
            fPlus: "Will you be bringing a guest?",
            choiceSolo: "I'll come on my own",
            choicePlus: "I'll bring a +1",
            valSolo: "I will come on my own",
            valPlus: "I will bring a +1",
            fFood: "Dietary restrictions or allergies",
            fFoodPh: "Vegetarian, gluten-free, nut allergy… (leave blank if none)",
            fMsg: "A little message for the couple",
            fMsgPh: "A song to request from the DJ, a memory, a kind word…",
            submitBtn: "Send my RSVP",
            rsvpDeadline: "Please reply before <strong>September 1, 2027</strong>.",
            resultTitle: "Thank you — your RSVP has been received.",
            resultText: "Your response has been saved.",
            copyBtn: "Copy my reply",
            giftTitle: "Gift List",
            giftText: "Your presence is the greatest gift. If you would still like to treat us, we have prepared a registry on Zola.",
            giftBtn: "View our registry",
            fDate: "October 8, 2027 · Paris",
            fNote: "We can't wait to celebrate this day with you.",
            lbAria: "Enlarged photo",
            lbImgAlt: "Enlarged photo of Martin and Lisa",
            lbClose: "Close",
            lbPrev: "Previous photo",
            lbNext: "Next photo"
          },
          zh: {
            docTitle: "Martin 和 Lisa 的婚礼 — 2027年10月8日，巴黎",
            giftKicker: "Martin 和 Lisa · 2027年10月8日",
            rsvpDeadline: "请于<strong>2027年9月1日</strong>之前回复。",
            guestDear: "亲爱的",
            copied: "回复已复制 ✓",
            rsvpHead: "RSVP — Martin 和 Lisa 的婚礼（2027年10月8日，巴黎）",
            lblName: "姓名：",
            lblPresence: "是否出席：",
            lblPlus: "同行安排：",
            lblFood: "饮食限制 / 食物过敏：",
            lblNone: "无",
            lblMsg: "留言：",
            icsSummary: "Martin 和 Lisa 的婚礼",
            icsLocation: "巴黎丽思酒店，巴黎",
            icsDesc: "Martin Chalain 和 Lisa Yang 的婚礼，在巴黎丽思酒店：下午5点举行仪式，6点鸡尾酒会，7点半晚宴，午夜结束。",
            envHintOpen: "向下滚动即可查看网站",
            openBtnDone: "查看网站",
            navAria: "网站导航",
            navDay: "婚礼当天",
            navStory: "我们的故事",
            navPhotos: "照片集",
            navRegistry: "结婚礼物清单",
            navRsvp: "回复",
            envAria: "Martin 和 Lisa 的婚礼邀请",
            envOpenAria: "打开信封",
            envFor: "您收到了一份邀请",
            letterMarry: "即将结婚",
            letterDate: "2027年10月8日，星期五",
            openBtn: "打开邀请函",
            envHint: "点击信封即可看到日期",
            heroSave: "请记住这一天",
            heroDate: "2027年10月8日，星期五",
            heroPlace: "巴黎丽思酒店",
            heroDiscover: "查看婚礼当天的安排",
            calHero: "添加到我的日历",
            scrollCue: "向下滚动",
            cdAria: "婚礼倒计时",
            cdKicker: "就快到了…",
            cdTitle: "倒计时",
            cdLead: "2027年10月8日星期五，我们将在巴黎丽思酒店，在家人和朋友面前交换誓言。距离那一天还有：",
            cdDays: "天",
            cdHours: "小时",
            cdMins: "分钟",
            cdSecs: "秒",
            cdDone: "大喜之日到了！",
            progKicker: "2027年10月8日星期五 · 巴黎",
            progTitle: "婚礼当天的安排",
            progLead: "下午4点半开始迎宾，5点举行仪式，6点鸡尾酒会，7点半晚宴。",
            navVenue: "场地",
            navDress: "着装要求",
            venueKicker: "场地 · 旺多姆广场",
            venueTitle: "巴黎丽思酒店",
            venueLead: "巴黎市中心一个传奇的地方。就在巴黎丽思酒店，我们将从仪式庆祝到晚宴。",
            vCap1: "在巴黎丽思酒店举行仪式",
            altV1: "巴黎丽思酒店",
            vCap2Title: "鸡尾酒会",
            vCap2: "在巴黎丽思酒店举行鸡尾酒会",
            altV2: "巴黎丽思酒店",
            vCap3Title: "晚宴",
            vCap3: "在巴黎丽思酒店享用晚宴",
            altV3: "巴黎丽思酒店，已布置好准备晚宴",
            vs1: "由 César Ritz 创办",
            vs2: "巴黎第一区旺多姆广场",
            vs3: "一天，一个地方",
            t1When: "下午5点 — 5点45分 · 仪式",
            t1Title: "仪式",
            t1Text: "宾客可从下午4点半开始入场。下午5点，我们将交换誓言，有我们最爱的人陪伴在身边。",
            altT1: "巴黎丽思酒店",
            mapLink: "在地图上查看丽思酒店 →",
            t2When: "下午6点 — 7点15分 · 鸡尾酒会",
            t2Title: "鸡尾酒会",
            t2Text: "从下午6点开始，我们将一起举杯庆祝：香槟、合影，以及晚宴前的相聚。",
            altT2: "巴黎丽思酒店",
            t3When: "晚上7点半 — 11点半 · 晚宴",
            t3Title: "晚宴",
            t3Text: "晚上7点半，我们将一起享用晚宴。",
            altT3: "巴黎丽思酒店，已布置好准备晚宴",
            t4When: "午夜12点 · 结束",
            t4Title: "结束 — 午夜",
            t4Text: "享用甜点、喝完最后一杯后，晚会将在午夜结束，在丽思酒店的金色装饰之下。当晚不会有舞会派对：这将是一个温柔的结束，与这一天的氛围相称。",
            dcKicker: "着装要求",
            dcTitle: "晚装 — 正式着装",
            dcLead: "为了在丽思酒店的这个夜晚，请大家穿着正式而优雅：长晚礼服和深色西装，如同一场巴黎盛大晚会。",
            dcWomenTag: "女士",
            dcWomenTitle: "长款晚礼服",
            dcWomenText: "长晚礼服或优雅的鸡尾酒裙，高跟鞋配手包。深色和高贵的面料——缎面、天鹅绒、绉纱——在丽思酒店的金色装饰下会非常美丽。",
            dcMenTag: "男士",
            dcMenTitle: "深色西装配领带",
            dcMenText: "深色西装——海军蓝、炭灰或黑色——浅色衬衫、领带或领结，配皮鞋。欢迎穿礼服（tuxedo）。",
            dcPaletteTitle: "当晚的色彩搭配",
            dcPaletteText: "与场地和季节相衬，这些颜色拍照会非常好看：",
            pal1: "酒红色",
            pal2: "午夜蓝",
            pal3: "祖母绿",
            pal4: "香槟金",
            pal5: "粉红色",
            pal6: "炭灰色",
            dcNote: "小小请求：请避免穿<strong>白色、象牙色和奶油色</strong>，这些是留给新娘的——也请不要穿太随意的衣服（牛仔裤、运动鞋、短裤）。",
            storyKicker: "从勒图凯到巴黎",
            storyTitle: "我们的故事",
            storyLead: "第一次在勒图凯过情人节、在海边求婚、吃寿司庆祝生日、一个为研究而设的晚会、一个烹饪班、在梅诺卡骑自行车……很快就到巴黎的大喜之日了。这就是我们的故事，用照片讲给您听。",
            s1Date: "勒图凯 · 第一次情人节",
            s1Title: "我们的第一次情人节",
            s1Text: "这张胶片照片是在勒图凯拍的，是我们第一次一起过情人节时：Lisa 抱着 Martin，那一刻很温暖、很亲密，仿佛预告了之后所有美好的事。",
            altS1: "Lisa 在勒图凯温柔地抱着 Martin，胶片照片",
            s2Date: "求婚 · 在海边",
            s2Title: "“你愿意嫁给我吗？”",
            s2Text: "沙滩上有两张沙滩椅，一瓶冰镇的酒……然后 Martin 单膝跪地，送给 Lisa 一束红玫瑰，然后拿出戒指盒。Lisa 穿着蓝色裙子，开心得笑出了眼泪。她答应了——一切就这样开始。",
            altS2: "在沙滩上，Martin 单膝跪地送红玫瑰给穿蓝色裙子的 Lisa，Lisa 笑得很开心",
            s3Date: "同一天 · 戴上戒指",
            s3Title: "她答应了",
            s3Text: "不久之后，戒指就戴在了 Lisa 的手指上，然后我们对着大海干了第一杯。从那天起，戒指就没有离开过她的手。",
            altS3: "特写：Martin 拿着订婚戒指，准备戴在 Lisa 手指上",
            s4Date: "Martin 生日 · 日本餐厅",
            s4Title: "生日吃寿司",
            s4Text: "Martin 生日，我们去了日本餐厅：拍了一张搞笑自拍，Martin 吃着寿司，Lisa 拿着她的寿司对着镜头，笑得很开心。简简单单、开开心心地吃一顿饭，就是我们最喜欢的样子。",
            altS4: "在日本餐厅自拍：Martin 吃着寿司，Lisa 拿着她的寿司对着镜头，是 Martin 的生日",
            s5Date: "慈善晚会 · 阿尔茨海默病研究",
            s5Title: "一个为研究而设的夜晚",
            s5Text: "在一个为阿尔茨海默病研究而设的晚会上，我们在 Alzheimer's Drug Discovery Foundation 的背景板前，站在紫色地毯上拍照：Lisa 穿蓝色裙子，Martin 穿浅色西装，很开心能支持一件这么重要的事。",
            altS5: "Martin 和 Lisa 在 Alzheimer's Drug Discovery Foundation 背景板前，站在紫色地毯上，在一个阿尔茨海默病研究晚会上",
            s6Date: "烹饪班 · 进厨房",
            s6Title: "两个人一起上烹饪班",
            s6Text: "穿着黑色围裙，戴着写了名字的牌子，炉子上有一大锅东西：上烹饪班时，Lisa 炒着锅，Martin 介绍菜肴。这是另一种一起开心的方法——还可以吃好吃的。",
            altS6: "Martin 和 Lisa 穿着黑色围裙，站在一锅东西前面，上烹饪班",
            s7Date: "梅诺卡 · 骑自行车",
            s7Title: "在梅诺卡骑自行车",
            s7Text: "戴着头盔，推着自行车，我们在日落时沿着梅诺卡海岸骑行，望着大海：拍了一张金色的自拍，远处有船，黄昏的光照在石头上。这些简单的时刻，最令人难忘。",
            altS7: "Martin 和 Lisa 戴着自行车头盔，在梅诺卡日落时对着大海拍照",
            galKicker: "相册",
            galTitle: "我们的照片",
            galLead: "从海边求婚到我们一起分享的温馨时刻：这些照片讲述着我们的故事。点击一张照片即可放大查看。",
            galNote: "筹备期间，会陆续添加更多照片到这个相册中。",
            ariaG1: "放大照片：求婚和花束",
            altG1: "Martin 单膝跪地送红玫瑰给穿蓝色裙子的 Lisa，两个人都笑着",
            ariaG2: "放大照片：求婚",
            altG2: "Martin 单膝跪在沙滩上，手拿戒指盒，在感动的 Lisa 面前",
            ariaG3: "放大照片：戒指",
            altG3: "Martin 准备将戒指戴在 Lisa 手指上",
            ariaG4: "放大照片：干杯",
            altG4: "Martin 和 Lisa 碰香槟杯，Lisa 手指上戴着订婚戒指",
            ariaG5: "放大照片：在沙滩上跑",
            altG5: "Lisa 拿着红玫瑰花束，和 Martin 手牵手在沙滩上跑",
            ariaG6: "放大照片：对着大海的沙滩椅",
            altG6: "Martin 和 Lisa 坐在对着大海的沙滩椅上干杯",
            ariaG7: "放大照片：勒图凯，第一次情人节",
            altG7: "Lisa 在勒图凯温柔地抱着 Martin，是他们的第一次情人节",
            ariaG8: "放大照片：Martin 生日吃寿司",
            altG8: "在日本餐厅，Martin 吃着寿司，Lisa 拿着她的寿司笑着——Martin 的生日",
            ariaG9: "放大照片：阿尔茨海默病研究晚会",
            altG9: "Martin 和 Lisa 在白色 Alzheimer's Drug Discovery Foundation 背景板前，站在紫色地毯上",
            ariaG10: "放大照片：烹饪班",
            altG10: "Martin 和 Lisa 穿着黑色围裙，在烹饪班中站在炉子后面",
            ariaG11: "放大照片：在梅诺卡骑自行车",
            altG11: "Martin 和 Lisa 在梅诺卡骑自行车，戴着头盔，日落时对着大海",
            infosKicker: "您需要知道的",
            infosTitle: "实用信息",
            i1Title: "什么时候？",
            i1Text: "2027年10月8日，星期五。<br />下午5点在巴黎丽思酒店举行仪式，晚会到午夜。",
            i2Title: "在哪里？",
            i2Text: "巴黎丽思酒店，<br />巴黎第一区旺多姆广场15号。<br />仪式、鸡尾酒会和晚宴都会在那里举行。",
            i3Title: "接下来呢？",
            i3Text: "记得回来查看这一页：如何前往、礼物清单和您的问题的答案，都会在筹备期间陆续添加在这里。",
            infosCalText: "为了不错过这个大日子，现在就把日期添加到您的日历中吧：",
            calBtn: "将2027年10月8日添加到我的日历",
            rsvpKicker: "请回复",
            rsvpTitle: "您会来和我们一起庆祝吗？",
            rsvpLead: "填写以下表格，告诉我们您是否能来和我们一起庆祝。",
            fName: "姓名",
            fNamePh: "例如：陈大文",
            fPresence: "您会出席吗？",
            choiceYes: "很开心，会来",
            choiceNo: "很可惜，来不了",
            valYes: "很开心，会来",
            valNo: "很可惜，来不了",
            fPlus: "您会带一位同伴来吗？",
            choiceSolo: "我自己来",
            choicePlus: "我会带一位同伴 (+1)",
            valSolo: "我自己来",
            valPlus: "我会带一位同伴",
            fFood: "饮食限制或食物过敏",
            fFoodPh: "素食、无麸质、对坚果过敏……（如果没有就留空）",
            fMsg: "给新人的一句话",
            fMsgPh: "想点的歌、一段回忆、一句暖心的话……",
            submitBtn: "提交回复",
            rsvpDeadline: "请在 <strong>2027年9月1日</strong> 之前回复我们。",
            resultTitle: "谢谢您！我们已收到您的回复。",
            resultText: "我们已成功保存您的回复。",
            copyBtn: "复制我的回复",
            giftTitle: "结婚礼物清单",
            giftText: "您的出席就是最好的礼物。如果您想送礼物，我们在 Zola 准备了一份礼物清单。",
            giftBtn: "查看礼物清单",
            fDate: "2027年10月8日 · 巴黎",
            fNote: "我们真的很期待和您一起庆祝这一天。",
            lbAria: "放大后的照片",
            lbImgAlt: "放大后的 Martin 和 Lisa 的照片",
            lbClose: "关闭",
            lbPrev: "上一张照片",
            lbNext: "下一张照片"
          }
        };
        var savedLang = '';
        try { savedLang = localStorage.getItem('mlWeddingLanguage') || ''; if (savedLang === 'yue') savedLang = 'zh'; } catch (e) {}
        var lang = (savedLang && STR[savedLang]) ? savedLang : 'fr';
        var langSwitcher = document.getElementById('langSwitcher');
        /* ----- Secure invitation lookup ----- */
        var guestName = '';
        var inviteToken = new URLSearchParams(window.location.search).get('invite') || '';
        var guestEls = ['envGuest', 'letterGuest', 'heroGuest', 'inviteGuest'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
        function updateGuestGreeting() {
          if (!guestName) { guestEls.forEach(function (el) { el.hidden = true; el.textContent = ''; }); return; }
          var dear = (STR[lang] && STR[lang].guestDear) || STR.fr.guestDear || 'Chère';
          guestEls.forEach(function (el) { el.textContent = dear + ' ' + guestName; el.hidden = false; });
        }
        if (inviteToken) {
          fetch((WEDDING_CONFIG.inviteEndpoint || '/api/invite') + '?token=' + encodeURIComponent(inviteToken), {cache:'no-store'})
            .then(function(r){ if(!r.ok) throw new Error('Invalid invitation'); return r.json(); })
            .then(function(invite){ guestName = invite.householdName || ''; updateGuestGreeting(); var input=document.getElementById('rsvpName'); if(input) input.value=guestName; var plus=document.querySelector('input[name="accompagnant"][data-i18n-val="valPlus"]'); if(plus && Number(invite.maxGuests)<2){ plus.disabled=true; plus.closest('label').hidden=true; } })
            .catch(function(){ var form=document.getElementById('rsvpForm'); if(form){form.hidden=true;} var lead=document.querySelector('#rsvp .lead'); if(lead) lead.textContent='This invitation link could not be verified. Please contact Martin and Lisa.'; });
        } else { var form=document.getElementById('rsvpForm'); if(form) form.hidden=true; var lead=document.querySelector('#rsvp .lead'); if(lead) lead.textContent='Please use the personal invitation link sent to you to reply.'; }
        updateGuestGreeting();
        /* Le français par défaut est capturé depuis le HTML, pour pouvoir y revenir. */
        function captureFr(attr, prop){
          document.querySelectorAll('[' + attr + ']').forEach(function(el){
            var k = el.getAttribute(attr);
            if(!(k in STR.fr)) STR.fr[k] = prop(el);
          });
        }
        captureFr('data-i18n', function(el){ return el.innerHTML; });
        captureFr('data-i18n-ph', function(el){ return el.getAttribute('placeholder') || ''; });
        captureFr('data-i18n-aria', function(el){ return el.getAttribute('aria-label') || ''; });
        captureFr('data-i18n-alt', function(el){ return el.getAttribute('alt') || ''; });
        captureFr('data-i18n-val', function(el){ return el.value; });
        function applyLang(attr, fn){
          document.querySelectorAll('[' + attr + ']').forEach(function(el){
            var v = STR[lang][el.getAttribute(attr)];
            if(v != null) fn(el, v);
          });
        }
        function setLang(l){
          lang = l;
          document.documentElement.setAttribute('lang', l === 'zh' ? 'zh' : l);
          if(STR[l].docTitle) document.title = STR[l].docTitle;
          applyLang('data-i18n', function(el, v){ el.innerHTML = v; });
          applyLang('data-i18n-ph', function(el, v){ el.setAttribute('placeholder', v); });
          applyLang('data-i18n-aria', function(el, v){ el.setAttribute('aria-label', v); });
          applyLang('data-i18n-alt', function(el, v){ el.setAttribute('alt', v); });
          applyLang('data-i18n-val', function(el, v){ el.value = v; });
          if(langSwitcher){
            langSwitcher.querySelectorAll('button').forEach(function(b){
              b.classList.toggle('active', b.getAttribute('data-lang') === l);
            });
          }
          updateGuestGreeting();
        }
        var langOverlay = document.getElementById('langOverlay');
        function chooseLang(l){
          setLang(l);
          try { localStorage.setItem('mlWeddingLanguage', l); } catch (e) {}
          langOverlay.classList.add('gone');
          /* L'enveloppe reste ensuite affichée aussi longtemps que nécessaire :
             elle ne s'ouvre que lorsque l'invité la touche. */
        }
        if (savedLang && STR[savedLang]) {
          setLang(savedLang);
          if (langOverlay) langOverlay.classList.add('gone');
        }
        if (langOverlay) {
          var langFrBtn = document.getElementById('langFr');
          var langEnBtn = document.getElementById('langEn');
          if (langFrBtn) langFrBtn.addEventListener('click', function(){ chooseLang('fr'); });
          if (langEnBtn) langEnBtn.addEventListener('click', function(){ chooseLang('en'); });
        }
        var langZhBtn = document.getElementById('langZh');
        if(langZhBtn) langZhBtn.addEventListener('click', function(){ chooseLang('zh'); });
        if(langSwitcher){
          langSwitcher.querySelectorAll('button').forEach(function(b){
            b.addEventListener('click', function(){ var nextLang=b.getAttribute('data-lang'); setLang(nextLang); try { localStorage.setItem('mlWeddingLanguage', nextLang); } catch (e) {} });
          });
        }

        var overlay = document.getElementById('envelopeOverlay');
        var envelope = document.getElementById('envelope');
        var openBtn = document.getElementById('openBtn');
        var letterEl = envelope ? envelope.querySelector('.letter') : null;
        var hintEl = overlay ? overlay.querySelector('.env-hint') : null;
        var invitationAlreadyOpened = false;
        try { invitationAlreadyOpened = sessionStorage.getItem('mlWeddingEnvelopeOpened') === 'yes'; } catch (e) {}
        if (invitationAlreadyOpened && overlay) {
          overlay.classList.add('gone');
          document.body.classList.remove('locked');
          document.body.classList.add('opened', 'site-revealed');
        }
        var opened = false;
        var dismissArmed = false;

        function openInvitation(){
          if(opened) return; opened = true;
          envelope.classList.add('open');
          /* Aucune minuterie ne fait partir l'enveloppe : une fois la lettre
             sortie, elle reste affichée aussi longtemps que l'invité ne fait
             rien. On se contente d'armer, à la fin de l'animation, les gestes
             naturels (défilement, toucher) qui la feront s'effacer. */
          var armTimer = setTimeout(armDismiss, 1800);
          letterEl.addEventListener('transitionend', function onEnd(e){
            if(e.propertyName !== 'transform') return;
            letterEl.removeEventListener('transitionend', onEnd);
            clearTimeout(armTimer);
            armDismiss();
          });
        }
        function armDismiss(){
          if(dismissArmed) return; dismissArmed = true;
          hintEl.textContent = STR[lang].envHintOpen;
          openBtn.textContent = STR[lang].openBtnDone;
          window.addEventListener('wheel', dismissEnvelope, {passive:true});
          window.addEventListener('touchmove', dismissEnvelope, {passive:true});
          overlay.addEventListener('click', dismissEnvelope);
          window.addEventListener('keydown', onDismissKey);
        }
        function onDismissKey(e){
          if(['ArrowDown','ArrowUp','PageDown','PageUp','End','Home',' ','Enter'].indexOf(e.key) !== -1) dismissEnvelope();
        }
        function dismissEnvelope(){
          if(!dismissArmed) return; dismissArmed = false;
          try { sessionStorage.setItem('mlWeddingEnvelopeOpened', 'yes'); } catch (e) {}
          window.removeEventListener('wheel', dismissEnvelope);
          window.removeEventListener('touchmove', dismissEnvelope);
          overlay.removeEventListener('click', dismissEnvelope);
          window.removeEventListener('keydown', onDismissKey);
          overlay.classList.add('gone');
          document.body.classList.remove('locked');
          document.body.classList.add('opened');
          var heroVideo = document.querySelector('.hero video');
          if(heroVideo){ var p = heroVideo.play(); if(p && p.catch) p.catch(function(){}); }
          /* Le reste du site n'apparaît qu'au premier défilement :
             on masque le contenu à cet instant précis, puis on écoute
             le premier geste de défilement pour le révéler. Les écoutes
             sont posées un instant plus tard, pour que le geste qui vient
             de faire partir l'enveloppe ne révèle pas déjà le contenu. */
          document.body.classList.add('gate-on');
          setTimeout(function(){
            window.addEventListener('scroll', onFirstScroll, {passive:true});
            window.addEventListener('wheel', revealSite, {passive:true});
            window.addEventListener('touchmove', revealSite, {passive:true});
            window.addEventListener('keydown', onScrollKey);
          }, 80);
        }
        function revealSite(){
          if(document.body.classList.contains('site-revealed')) return;
          document.body.classList.add('site-revealed');
          window.removeEventListener('scroll', onFirstScroll);
          window.removeEventListener('wheel', revealSite);
          window.removeEventListener('touchmove', revealSite);
          window.removeEventListener('keydown', onScrollKey);
        }
        function onFirstScroll(){
          if(window.scrollY > 24) revealSite();
        }
        function onScrollKey(e){
          if(['ArrowDown','ArrowUp','PageDown','PageUp','End','Home',' '].indexOf(e.key) !== -1) revealSite();
        }
        if (openBtn && envelope && overlay) {
          openBtn.addEventListener('click', openInvitation);
          envelope.addEventListener('click', openInvitation);
          envelope.addEventListener('keydown', function(e){
            if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openInvitation(); }
          });
        }
        /* ----- Compte à rebours ----- */
        var target = new Date('2027-10-08T00:00:00+02:00').getTime();
        var dEl = document.getElementById('cd-days'),
            hEl = document.getElementById('cd-hours'),
            mEl = document.getElementById('cd-mins'),
            sEl = document.getElementById('cd-secs'),
            doneEl = document.getElementById('cdDone'),
            cdWrap = document.getElementById('countdown');
        function pad(n){ return (n < 10 ? '0' : '') + n; }
        function tick(){
          var diff = target - Date.now();
          if(diff <= 0){
            cdWrap.style.display = 'none';
            doneEl.hidden = false;
            return;
          }
          var d = Math.floor(diff / 86400000);
          var h = Math.floor(diff % 86400000 / 3600000);
          var m = Math.floor(diff % 3600000 / 60000);
          var s = Math.floor(diff % 60000 / 1000);
          dEl.textContent = d;
          hEl.textContent = pad(h);
          mEl.textContent = pad(m);
          sEl.textContent = pad(s);
          setTimeout(tick, 1000);
        }
        if (cdWrap && dEl && hEl && mEl && sEl) tick();

        /* ----- Ajouter au calendrier (.ics) ----- */
        function downloadIcs(){
          var ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Mariage Martin et Lisa//FR',
            'BEGIN:VEVENT',
            'UID:mariage-martin-lisa-20271008@martin-et-lisa',
            'DTSTAMP:20261210T120000Z',
            'DTSTART;VALUE=DATE:20271008',
            'DTEND;VALUE=DATE:20271009',
            'SUMMARY:' + STR[lang].icsSummary,
            'LOCATION:' + STR[lang].icsLocation.replace(/,/g, '\\,'),
            'DESCRIPTION:' + STR[lang].icsDesc,
            'END:VEVENT',
            'END:VCALENDAR'
          ].join('\r\n');
          var blob = new Blob([ics], {type:'text/calendar;charset=utf-8'});
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'mariage-martin-lisa-2027-10-08.ics';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
        }
        var calBtn = document.getElementById('calBtn');
        if (calBtn) calBtn.addEventListener('click', downloadIcs);

        /* ----- Lightbox galerie ----- */
        var galleryBtns = Array.prototype.slice.call(document.querySelectorAll('#gallery button'));
        var lightbox = document.getElementById('lightbox');
        var lbImg = document.getElementById('lbImg');
        var current = 0;
        function showLb(i){
          current = (i + galleryBtns.length) % galleryBtns.length;
          lbImg.src = galleryBtns[current].getAttribute('data-full');
          lightbox.classList.add('show');
        }
        function hideLb(){ lightbox.classList.remove('show'); lbImg.src = ''; }
        galleryBtns.forEach(function(btn, i){ btn.addEventListener('click', function(){ showLb(i); }); });
        var lbClose=document.getElementById('lbClose'), lbPrev=document.getElementById('lbPrev'), lbNext=document.getElementById('lbNext');
        if (lbClose) lbClose.addEventListener('click', hideLb);
        if (lbPrev) lbPrev.addEventListener('click', function(e){ e.stopPropagation(); showLb(current - 1); });
        if (lbNext) lbNext.addEventListener('click', function(e){ e.stopPropagation(); showLb(current + 1); });
        if (lightbox) lightbox.addEventListener('click', function(e){ if(e.target === lightbox) hideLb(); });
        document.addEventListener('keydown', function(e){
          if(!lightbox || !lightbox.classList.contains('show')) return;
          if(e.key === 'Escape') hideLb();
          if(e.key === 'ArrowLeft') showLb(current - 1);
          if(e.key === 'ArrowRight') showLb(current + 1);
        });

        /* ----- RSVP : envoi vers l'API Cloudflare Worker ----- */
        var rsvpForm = document.getElementById('rsvpForm');
        var rsvpResult = document.getElementById('rsvpResult');
        var rsvpResultTitle = document.getElementById('rsvpResultTitle');
        var rsvpResultText = document.getElementById('rsvpResultText');
        if (rsvpForm) {
          rsvpForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            if (!rsvpForm.reportValidity()) return;
            var submit = rsvpForm.querySelector('[type="submit"]');
            var original = submit.textContent;
            submit.disabled = true;
            submit.textContent = (lang === 'en') ? 'Sending…' : (lang === 'zh' ? '发送中…' : 'Envoi en cours…');
            var data = new FormData(rsvpForm);
            var payload = {
              name: String(data.get('nom') || '').trim(),
              attendance: String(data.get('presence') || ''),
              plusOne: String(data.get('accompagnant') || ''),
              dietary: String(data.get('restrictions') || '').trim(),
              message: String(data.get('message') || '').trim(),
              language: lang,
              guestToken: inviteToken,
              website: String(data.get('website') || '')
            };
            try {
              var response = await fetch(WEDDING_CONFIG.rsvpEndpoint, {
                method: 'POST', headers: {'Content-Type':'application/json'},
                body: JSON.stringify(payload)
              });
              var result = await response.json().catch(function(){ return {}; });
              if (!response.ok) throw new Error(result.error || 'Submission failed');
              rsvpResultTitle.textContent = (lang === 'en') ? 'Thank you — your RSVP has been received.' : (lang === 'zh' ? '谢谢您！我们已收到您的回复。' : 'Merci, votre réponse a bien été envoyée.');
              rsvpResultText.textContent = (lang === 'en') ? 'Your response has been saved.' : (lang === 'zh' ? '您的回复已成功保存。' : 'Votre réponse a bien été enregistrée.');
              rsvpResult.hidden = false;
              rsvpForm.reset();
              rsvpResult.scrollIntoView({behavior:'smooth',block:'center'});
            } catch (error) {
              rsvpResultTitle.textContent = (lang === 'en') ? 'We could not send your response.' : (lang === 'zh' ? '暂时未能发送您的回复。' : 'Votre réponse n’a pas pu être envoyée.');
              rsvpResultText.textContent = (lang === 'en') ? 'Please try again in a moment.' : (lang === 'zh' ? '请稍后再试。' : 'Veuillez réessayer dans quelques instants.');
              rsvpResult.hidden = false;
            } finally {
              submit.disabled = false;
              submit.textContent = original;
            }
          });
        }
        var registryLink = document.getElementById('registryLink');
        if (registryLink) { if (WEDDING_CONFIG.registryUrl) registryLink.href = WEDDING_CONFIG.registryUrl; else registryLink.hidden = true; }

        /* ----- Révélation douce au scroll ----- */
        if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
          var io = new IntersectionObserver(function(entries){
            entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
          }, {threshold: 0.12});
          document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
        } else {
          document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
        }
      })();
    