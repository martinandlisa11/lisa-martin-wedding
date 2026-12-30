
      (function(){
        "use strict";

        /* ----- Langues : français / English ----- */
        var STR = {
          fr: {
            docTitle: "Mariage Lisa & Martin — 8 octobre 2027, Paris",
            giftKicker: "Lisa & Martin · 8 octobre 2027",
            rsvpDeadline: "Merci de nous répondre avant le <strong>1<sup>er</sup> septembre 2027</strong>.",
            guestDear: "Chère",
            copied: "Réponse copiée ✓",
            rsvpHead: "RSVP — Mariage de Lisa & Martin (8 octobre 2027, Paris)",
            lblName: "Nom et prénom : ",
            lblPresence: "Présence : ",
            lblPlus: "Accompagnant : ",
            lblFood: "Restrictions alimentaires / allergies : ",
            lblNone: "Aucune",
            lblMsg: "Message : ",
            icsSummary: "Mariage de Lisa & Martin",
            icsLocation: "Ritz Paris, 15 place Vendôme, Paris 1er",
            icsDesc: "Mariage de Lisa Yang et Martin Chalain au Ritz Paris : cérémonie à 17h, cocktail à 18h, dîner à 19h30. Fin de soirée à minuit.",
            envHintOpen: "Faites défiler pour découvrir le site",
            openBtnDone: "Découvrir le site"
          },
          en: {
            docTitle: "Lisa & Martin's Wedding — October 8, 2027, Paris",
            giftKicker: "Lisa & Martin · October 8, 2027",
            rsvpDeadline: "Please reply by <strong>September 1, 2027</strong>.",
            guestDear: "Dear",
            copied: "Reply copied ✓",
            rsvpHead: "RSVP — Lisa & Martin's Wedding (October 8, 2027, Paris)",
            lblName: "Full name: ",
            lblPresence: "Attending: ",
            lblPlus: "Guest: ",
            lblFood: "Dietary restrictions / allergies: ",
            lblNone: "None",
            lblMsg: "Message: ",
            icsSummary: "Lisa & Martin's Wedding",
            icsLocation: "Ritz Paris, Paris",
            icsDesc: "Wedding of Lisa Yang and Martin Chalain at the Ritz Paris: ceremony at 5:00 p.m., drinks at 6:00 p.m., dinner at 7:30 p.m. Evening ends at midnight.",
            navAria: "Site navigation",
            navDay: "The Big Day",
            navStory: "Our Story",
            navPhotos: "Gallery",
            navRegistry: "Gift Registry",
            navRsvp: "RSVP",
            envAria: "Invitation to Lisa and Martin's wedding",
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
            envCdTitle: "The countdown is on!",
            envMonths: "Months",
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
            t3When: "7:30 p.m. · Dinner",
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
            dcPaletteText: "A wine-inspired palette, from Chablis to Bordeaux:",
            pal1: "Chablis",
            pal2: "Champagne",
            pal3: "Sauternes",
            pal4: "Pinot Noir",
            pal5: "Bordeaux",
            pal6: "Charcoal",
            dcNote: "One small request: please avoid <strong>white, ivory and cream</strong>, reserved for the bride — as well as casual wear (jeans, trainers, shorts).",
            storyKicker: "From Paris to New York",
            storyTitle: "Our Story",
            storyLead: "From Paris to New York, a few moments from our story.",
            st1Date: "Paris · Winter 2025–2026",
            st1Title: "The beginning, in Paris",
            st1Text: "Lisa was in Paris on a six-month assignment when we met. Among our first dates, a walk through the Tuileries Garden. Our first kiss: at the Trocadéro.",
            stCruiseDate: "7 February 2026 · Paris",
            stCruiseTitle: "Seine river cruise",
            stCruiseText: "For our fifth date, a river cruise on the Seine at sunset.",
            st2Date: "14 February 2026 · Le Touquet",
            st2Title: "Our first Valentine's Day",
            st2Text: "Our first Valentine's Day together, in Le Touquet, at Martin's family home.",
            st3Date: "March 2026 · Paris",
            st3Title: "An evening at the Opéra-Comique",
            st3Text: "Lisa invited Martin to an evening at the Opéra-Comique. One of our loveliest Parisian evenings.",
            st4Date: "May 2026 · Paris",
            st4Title: "With Lisa's parents",
            st4Text: "Drinks at the Hôtel de Crillon with Lisa's parents, visiting Paris.",
            st5Date: "May 2026 · Giverny",
            st5Title: "Monet's garden",
            st5Text: "A day in Giverny, at Monet's house and garden.",
            st6Date: "Summer 2026 · New York",
            st6Title: "Coffee in New York",
            st6Text: "Living apart between Paris and New York, we called each other every day. In summer 2026, Martin came to visit Lisa in New York.",
            st7Date: "Summer 2026 · Brooklyn",
            st7Title: "Fresh pasta in Brooklyn",
            st7Text: "In Brooklyn, an Italian cooking class to learn how to make fresh homemade pasta and ragù. We share the same passion for cooking.",
            st8Date: "August–September 2026 · Menorca",
            st8Title: "Two weeks in Menorca",
            st8Text: "We enjoy simple moments, like riding a bike at sunset. Two weeks in Menorca with our family and friends.",
            st9Date: "The proposal · By the sea",
            st9Title: "“Will you marry me?”",
            st9Text: "Martin proposed to Lisa by the sea, holding a bouquet of red roses. She said yes.",
            s1Date: "Paris · How we met",
            s1Title: "A first kiss at the Trocadéro",
            s1Text: "We first met in Paris. Lisa had come on a mission to discover France — and that is where she fell in love with Martin. Among our first dates: a river cruise on the Seine and a walk through the Tuileries Garden. And our first kiss, at the Trocadéro, in the most romantic setting.",
            altS1: "Lisa tenderly embracing Martin in Le Touquet, film photograph",
            sNyDate: "Summer 2026 · New York",
            sNyTitle: "Coffee in New York",
            sNyText: "Living apart between Paris and New York, we called each other every day. In summer 2026, Martin came to visit Lisa in New York.",
            altSNy: "Lisa and Martin having coffee on a rooftop facing the Manhattan skyline, in New York",
            s2Date: "The Proposal · By the Sea",
            s2Title: "“Will you marry me?”",
            s2Text: "Martin proposed to Lisa by the sea, holding a bouquet of red roses. She said yes.",
            altS2: "On the beach, Martin on one knee offers a bouquet of red roses to Lisa, in a blue dress, laughing with joy",
            s3Date: "The Same Day · The Ring on Her Finger",
            s3Title: "She Said Yes",
            s3Text: "After the yes, a first toast facing the ocean.",
            altS3: "Close-up: Martin holds the engagement ring before placing it on Lisa's finger",
            s4Date: "Martin's Birthday · Japanese Restaurant",
            s4Title: "Sushi for His Birthday",
            s4Text: "For Martin's birthday, dinner at a Japanese restaurant.",
            altS4: "Selfie at a Japanese restaurant: Martin eats a sushi while Lisa holds hers up to the camera, for Martin's birthday",
            s5Date: "Charity Evening · Alzheimer's Research",
            s5Title: "An Evening for Research",
            s5Text: "An evening supporting Alzheimer's research, a cause close to our hearts.",
            altS5: "Lisa and Martin pose in front of the Alzheimer's Drug Discovery Foundation backdrop, on a purple carpet, at an evening for Alzheimer's research",
            s6Date: "Summer 2026 · Brooklyn",
            s6Title: "A Cooking Class for Two",
            s6Text: "In Brooklyn, Lisa and Martin took an Italian cooking class to learn how to make fresh homemade pasta and ragù. They share the same passion for cooking.",
            altS6: "Lisa and Martin in black aprons in front of a pot, during a cooking class",
            s7Date: "August–September 2026 · Menorca",
            s7Title: "A Bike Ride in Menorca",
            s7Text: "We enjoy simple moments, like riding a bike at sunset. We spent two weeks in Menorca with our family and friends.",
            altS7: "Lisa and Martin, wearing bike helmets, pose facing the sea at sunset in Menorca",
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
            altG4: "Lisa and Martin clink champagne glasses, the engagement ring on Lisa's finger",
            ariaG5: "Enlarge the photo: running on the beach",
            altG5: "Lisa, bouquet of red roses in hand, runs hand in hand with Martin along the beach",
            ariaG6: "Enlarge the photo: the deckchairs facing the sea",
            altG6: "Lisa and Martin toast, seated in deckchairs facing the sea",
            ariaG7: "Enlarge the photo: Le Touquet, first Valentine's Day",
            altG7: "Lisa tenderly embraces Martin in Le Touquet, during their first Valentine's Day",
            ariaG8: "Enlarge the photo: sushi for Martin's birthday",
            altG8: "At a Japanese restaurant, Martin eats a sushi and Lisa holds hers up, smiling — Martin's birthday",
            ariaG9: "Enlarge the photo: the evening for Alzheimer's research",
            altG9: "Lisa and Martin in front of the white Alzheimer's Drug Discovery Foundation backdrop, on the purple carpet",
            ariaG10: "Enlarge the photo: the cooking class",
            altG10: "Lisa and Martin in black aprons, behind the stove during a cooking class",
            ariaG11: "Enlarge the photo: the bike ride in Menorca",
            altG11: "Lisa and Martin on a bike ride in Menorca, wearing helmets, at sunset facing the sea",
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
            giftBtn: "View our registry", giftWero: "If you prefer, you can also give us a gift in euros via Wero by scanning this code:", giftWeroHint: "On your phone: tap the code to save it, then scan it from your banking app.", giftVenmo: "And for a gift in dollars, via Venmo:", giftVenmoHint: "On your phone: tap the code to open Venmo directly.",
            fDate: "October 8, 2027 · Paris",
            fNote: "We can't wait to celebrate this day with you.",
            lbAria: "Enlarged photo",
            lbImgAlt: "Enlarged photo of Lisa and Martin",
            lbClose: "Close",
            lbPrev: "Previous photo",
            lbNext: "Next photo"
          },
          zh: {
            docTitle: "Lisa 和 Martin 的婚礼 — 2027年10月8日，巴黎",
            giftKicker: "Lisa 和 Martin · 2027年10月8日",
            rsvpDeadline: "请于<strong>2027年9月1日</strong>之前回复。",
            guestDear: "亲爱的",
            copied: "回复已复制 ✓",
            rsvpHead: "RSVP — Lisa 和 Martin 的婚礼（2027年10月8日，巴黎）",
            lblName: "姓名：",
            lblPresence: "是否出席：",
            lblPlus: "同行安排：",
            lblFood: "饮食限制 / 食物过敏：",
            lblNone: "无",
            lblMsg: "留言：",
            icsSummary: "Lisa 和 Martin 的婚礼",
            icsLocation: "巴黎丽思酒店，巴黎",
            icsDesc: "Lisa Yang 和 Martin Chalain 的婚礼，在巴黎丽思酒店：下午5点举行仪式，6点鸡尾酒会，7点半晚宴，午夜结束。",
            envHintOpen: "向下滚动即可查看网站",
            openBtnDone: "查看网站",
            navAria: "网站导航",
            navDay: "婚礼当天",
            navStory: "我们的故事",
            navPhotos: "照片集",
            navRegistry: "结婚礼物清单",
            navRsvp: "回复",
            envAria: "Lisa 和 Martin 的婚礼邀请",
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
            envCdTitle: "倒计时开始啦！",
            envMonths: "个月",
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
            t3When: "晚上7点半 · 晚宴",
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
            dcPaletteText: "以葡萄酒为灵感的色彩搭配，从夏布利到波尔多：",
            pal1: "夏布利 Chablis",
            pal2: "香槟 Champagne",
            pal3: "苏玳 Sauternes",
            pal4: "黑皮诺 Pinot Noir",
            pal5: "波尔多 Bordeaux",
            pal6: "炭灰色",
            dcNote: "小小请求：请避免穿<strong>白色、象牙色和奶油色</strong>，这些是留给新娘的——也请不要穿太随意的衣服（牛仔裤、运动鞋、短裤）。",
            storyKicker: "从巴黎到纽约",
            storyTitle: "我们的故事",
            storyLead: "从巴黎到纽约，这是我们故事中的几个时刻。",
            st1Date: "巴黎 · 2025–2026年冬天",
            st1Title: "开始，在巴黎",
            st1Text: "我们相遇时，Lisa 正在巴黎进行为期六个月的工作任务。在我们最初的几次约会中，有在杜乐丽花园散步。我们的初吻：在特罗卡德罗。",
            stCruiseDate: "2026年2月7日 · 巴黎",
            stCruiseTitle: "塞纳河游船",
            stCruiseText: "我们的第五次约会，是在日落时乘船游览塞纳河。",
            st2Date: "2026年2月14日 · 勒图凯",
            st2Title: "我们的第一个情人节",
            st2Text: "我们一起过的第一个情人节，在勒图凯 Martin 的家族住宅。",
            st3Date: "2026年3月 · 巴黎",
            st3Title: "在喜歌剧院的一个夜晚",
            st3Text: "Lisa 邀请 Martin 去喜歌剧院参加晚会。那是我们最美好的巴黎夜晚之一。",
            st4Date: "2026年5月 · 巴黎",
            st4Title: "和 Lisa 的父母在一起",
            st4Text: "在克里雍酒店和来巴黎的 Lisa 父母一起喝一杯。",
            st5Date: "2026年5月 · 吉维尼",
            st5Title: "莫奈的花园",
            st5Text: "在吉维尼度过一天，参观莫奈的故居和花园。",
            st6Date: "2026年夏天 · 纽约",
            st6Title: "在纽约喝咖啡",
            st6Text: "分隔在巴黎和纽约两地时，我们每天都通电话。2026年夏天，Martin 来到纽约看望 Lisa。",
            st7Date: "2026年夏天 · 布鲁克林",
            st7Title: "在布鲁克林做新鲜意面",
            st7Text: "在布鲁克林上意大利烹饪班，学习制作新鲜的手工意面和肉酱。我们都热爱烹饪。",
            st8Date: "2026年8月至9月 · 梅诺卡",
            st8Title: "在梅诺卡的两周",
            st8Text: "我们喜欢简单的时刻，比如在日落时骑自行车。在梅诺卡和家人朋友一起度过了两周。",
            st9Date: "求婚 · 在海边",
            st9Title: "“你愿意嫁给我吗？”",
            st9Text: "Martin 在海边向 Lisa 求婚，手里拿着一束红玫瑰。她答应了。",
            s1Date: "巴黎 · 我们的相遇",
            s1Title: "在特罗卡德罗的初吻",
            s1Text: "我们第一次相遇是在巴黎。Lisa 当时是带着使命来探索法国的——正是在那里，她爱上了 Martin。在我们最初的几次约会中，有乘船游览塞纳河，也有在杜乐丽花园散步。而我们的初吻，是在特罗卡德罗，在最浪漫的景色之中。",
            altS1: "Lisa 在勒图凯温柔地抱着 Martin，胶片照片",
            sNyDate: "2026年夏天 · 纽约",
            sNyTitle: "在纽约喝咖啡",
            sNyText: "分隔在巴黎和纽约两地时，我们每天都通电话。2026年夏天，Martin 来到纽约看望 Lisa。",
            altSNy: "Lisa 和 Martin 在纽约的屋顶上喝咖啡，面对曼哈顿的天际线",
            s2Date: "求婚 · 在海边",
            s2Title: "“你愿意嫁给我吗？”",
            s2Text: "Martin 在海边向 Lisa 求婚，手里拿着一束红玫瑰。她答应了。",
            altS2: "在沙滩上，Martin 单膝跪地送红玫瑰给穿蓝色裙子的 Lisa，Lisa 笑得很开心",
            s3Date: "同一天 · 戴上戒指",
            s3Title: "她答应了",
            s3Text: "答应之后，我们对着大海干了第一杯。",
            altS3: "特写：Martin 拿着订婚戒指，准备戴在 Lisa 手指上",
            s4Date: "Martin 生日 · 日本餐厅",
            s4Title: "生日吃寿司",
            s4Text: "Martin 生日时，我们在一家日本餐厅吃晚饭。",
            altS4: "在日本餐厅自拍：Martin 吃着寿司，Lisa 拿着她的寿司对着镜头，是 Martin 的生日",
            s5Date: "慈善晚会 · 阿尔茨海默病研究",
            s5Title: "一个为研究而设的夜晚",
            s5Text: "一个支持阿尔茨海默病研究的晚会，这是我们很在乎的一件事。",
            altS5: "Lisa 和 Martin 在 Alzheimer's Drug Discovery Foundation 背景板前，站在紫色地毯上，在一个阿尔茨海默病研究晚会上",
            s6Date: "2026年夏天 · 布鲁克林",
            s6Title: "两个人一起上烹饪班",
            s6Text: "在布鲁克林，Lisa 和 Martin 上了一个意大利烹饪班，学习制作新鲜的手工意面和肉酱。他们都热爱烹饪。",
            altS6: "Lisa 和 Martin 穿着黑色围裙，站在一锅东西前面，上烹饪班",
            s7Date: "2026年8月至9月 · 梅诺卡",
            s7Title: "在梅诺卡骑自行车",
            s7Text: "我们喜欢简单的时刻，比如在日落时骑自行车。我们在梅诺卡和家人朋友一起度过了两周。",
            altS7: "Lisa 和 Martin 戴着自行车头盔，在梅诺卡日落时对着大海拍照",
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
            altG4: "Lisa 和 Martin 碰香槟杯，Lisa 手指上戴着订婚戒指",
            ariaG5: "放大照片：在沙滩上跑",
            altG5: "Lisa 拿着红玫瑰花束，和 Martin 手牵手在沙滩上跑",
            ariaG6: "放大照片：对着大海的沙滩椅",
            altG6: "Lisa 和 Martin 坐在对着大海的沙滩椅上干杯",
            ariaG7: "放大照片：勒图凯，第一次情人节",
            altG7: "Lisa 在勒图凯温柔地抱着 Martin，是他们的第一次情人节",
            ariaG8: "放大照片：Martin 生日吃寿司",
            altG8: "在日本餐厅，Martin 吃着寿司，Lisa 拿着她的寿司笑着——Martin 的生日",
            ariaG9: "放大照片：阿尔茨海默病研究晚会",
            altG9: "Lisa 和 Martin 在白色 Alzheimer's Drug Discovery Foundation 背景板前，站在紫色地毯上",
            ariaG10: "放大照片：烹饪班",
            altG10: "Lisa 和 Martin 穿着黑色围裙，在烹饪班中站在炉子后面",
            ariaG11: "放大照片：在梅诺卡骑自行车",
            altG11: "Lisa 和 Martin 在梅诺卡骑自行车，戴着头盔，日落时对着大海",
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
            giftBtn: "查看礼物清单", giftWero: "如果您愿意，也可以通过扫描此二维码，使用 Wero 以欧元赠送礼物：", giftWeroHint: "使用手机时：点击二维码保存，然后在您的银行应用中扫描它。", giftVenmo: "如需以美元赠送礼物，可以使用 Venmo：", giftVenmoHint: "手机上：点击二维码即可直接打开 Venmo。",
            fDate: "2027年10月8日 · 巴黎",
            fNote: "我们真的很期待和您一起庆祝这一天。",
            lbAria: "放大后的照片",
            lbImgAlt: "放大后的 Lisa 和 Martin 的照片",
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
            .catch(function(){ var form=document.getElementById('rsvpForm'); if(form){form.hidden=true;} var lead=document.querySelector('#rsvp .lead'); if(lead) lead.textContent='This invitation link could not be verified. Please contact Lisa and Martin.'; });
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
          var armTimer = setTimeout(armDismiss, 2900);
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

        /* ----- Compte à rebours de l'enveloppe (mois/jours/heures/min/sec) ----- */
        (function(){
          var ids=['env-cd-months','env-cd-days','env-cd-hours','env-cd-mins','env-cd-secs'];
          var els=ids.map(function(id){return document.getElementById(id);});
          if(els.indexOf(null)!==-1) return;
          var end=new Date('2027-10-08T17:00:00+02:00');
          function tickEnv(){
            var now=new Date(); if(now>=end){els.forEach(function(e){e.textContent='0';});return;}
            var months=(end.getFullYear()-now.getFullYear())*12+(end.getMonth()-now.getMonth());
            var anchor=new Date(now.getFullYear(),now.getMonth()+months,now.getDate(),now.getHours(),now.getMinutes(),now.getSeconds());
            if(anchor>end){months--;anchor=new Date(now.getFullYear(),now.getMonth()+months,now.getDate(),now.getHours(),now.getMinutes(),now.getSeconds());}
            var diff=end-anchor;
            var vals=[months,Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
            vals.forEach(function(v,i){els[i].textContent=(i>1&&v<10?'0':'')+v;});
            setTimeout(tickEnv,1000);
          }
          tickEnv();
        })();

        /* ----- Ajouter au calendrier (.ics) ----- */
        function downloadIcs(){
          var ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Mariage Lisa et Martin//FR',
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
    