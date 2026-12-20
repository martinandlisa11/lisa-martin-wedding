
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
            icsDesc: "Mariage de Martin Chalain et Lisa Yang : cérémonie à 17h dans le Jardin d'Été, cocktail au Salon d'Été, dîner au Salon Marie-Antoinette ou Psyché. Fin de soirée à minuit.",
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
            icsDesc: "Wedding of Martin Chalain and Lisa Yang: ceremony at 5:00 p.m., drinks at 6:00 p.m., dinner at 7:30 p.m. Exact rooms will be confirmed closer to the date. Evening ends at midnight.",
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
            progLead: "We will welcome you in Paris from 4:30 p.m. The ceremony will begin at 5:00 p.m., followed by drinks at 6:00 p.m., dinner at 7:30 p.m. and an evening ending at midnight. The exact rooms will be confirmed closer to the date.",
            navVenue: "The Venue",
            navDress: "Dress Code",
            venueKicker: "The Venue · Place Vendôme",
            venueTitle: "The Ritz Paris",
            venueLead: "A legendary setting in the heart of Paris: hidden gardens, historic salons and the light of Place Vendôme. It is here, at 15 Place Vendôme, that we will celebrate all day long, from the ceremony to dinner.",
            vCap1: "The Jardin d'Été — the ceremony, surrounded by greenery in the heart of Paris",
            altV1: "The Jardin d'Été of the Ritz Paris, a terrace lined with greenery in the heart of Place Vendôme",
            vCap2Title: "Salon d'Été",
            vCap2: "Drinks, in the grand light-filled salon opening onto the garden",
            altV2: "The Salon d'Été of the Ritz Paris, with its green velvet seating and glass dome",
            vCap3Title: "Salons Marie-Antoinette & Psyché",
            vCap3: "Dinner, in one of the hotel's historic salons",
            altV3: "An elegant historic salon of the Ritz Paris, set for dinner",
            vs1: "Founded by César Ritz",
            vs2: "Place Vendôme, Paris 1st",
            vs3: "One day, one venue",
            t1When: "5:00 – 5:45 p.m. · Ceremony",
            t1Title: "The Ceremony — Jardin d'Été",
            t1Text: "Guests are welcome from 4:30 p.m. At 5:00 p.m. sharp, we will exchange our vows in the Jardin d'Été of the Ritz Paris, a green oasis in the heart of Place Vendôme, surrounded by everyone we love.",
            altT1: "The Jardin d'Été of the Ritz Paris, a terrace lined with greenery",
            mapLink: "See the Ritz on the map →",
            t2When: "6:00 – 7:15 p.m. · Drinks",
            t2Title: "Drinks Reception — Salon d'Été",
            t2Text: "From 6:00 p.m., we will raise a glass in the Salon d'Été, the Ritz's grand, light-filled salon opening onto the garden: champagne, group photos and reunions before dinner.",
            altT2: "The Salon d'Été of the Ritz Paris, with its green velvet seating and glass dome",
            t3When: "7:30 – 11:30 p.m. · Dinner",
            t3Title: "Dinner — Salon Marie-Antoinette or Salon Psyché",
            t3Text: "At 7:30 p.m., a seated dinner will be served in one of the Ritz Paris's historic salons — the Salon Marie-Antoinette or the Salon Psyché.",
            altT3: "An elegant historic salon of the Ritz Paris, set for dinner",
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
          yue: {
            docTitle: "Martin 同 Lisa 嘅婚禮 — 2027年10月8日，巴黎",
            giftKicker: "Martin 同 Lisa · 2027年10月8日",
            rsvpDeadline: "請於<strong>2027年9月1日</strong>或之前回覆。",
            guestDear: "親愛的",
            copied: "回覆已複製 ✓",
            rsvpHead: "RSVP — Martin 同 Lisa 嘅婚禮 (2027年10月8日，巴黎)",
            lblName: "姓名：",
            lblPresence: "出席：",
            lblPlus: "同行安排：",
            lblFood: "飲食限制 / 食物敏感：",
            lblNone: "冇",
            lblMsg: "留言：",
            icsSummary: "Martin 同 Lisa 嘅婚禮",
            icsLocation: "巴黎麗茲酒店，巴黎",
            icsDesc: "Martin Chalain 同 Lisa Yang 嘅婚禮：下晝5點舉行儀式，6點雞尾酒會，7點半晚飯。具體場地稍後確認，午夜結束。",
            envHintOpen: "向下碌就可以睇網站",
            openBtnDone: "睇下個網站",
            navAria: "網站導覽",
            navDay: "大日子",
            navStory: "我哋嘅故事",
            navPhotos: "相片集",
            navRegistry: "結婚禮物清單",
            navRsvp: "回覆",
            envAria: "Martin 同 Lisa 婚禮邀請",
            envOpenAria: "打開信封",
            envFor: "你收到一份邀請",
            letterMarry: "要結婚啦",
            letterDate: "2027年10月8日，星期五",
            openBtn: "打開邀請函",
            envHint: "撳下個信封就可以睇到日期",
            heroSave: "記低呢個日子",
            heroDate: "2027年10月8日，星期五",
            heroPlace: "巴黎麗茲酒店",
            heroDiscover: "睇下大日子嘅安排",
            calHero: "加落我嘅日曆",
            scrollCue: "向下碌",
            cdAria: "婚禮倒數",
            cdKicker: "就快到啦…",
            cdTitle: "倒數計時",
            cdLead: "2027年10月8日星期五，我哋會喺巴黎麗茲酒店，喺屋企人同朋友面前交換誓言。而家仲有幾耐先到嗰日呢：",
            cdDays: "日",
            cdHours: "小時",
            cdMins: "分鐘",
            cdSecs: "秒",
            cdDone: "大日子到啦！",
            progKicker: "2027年10月8日星期五 · 巴黎",
            progTitle: "大日子嘅安排",
            progLead: "成日都會喺巴黎麗茲酒店，旺多姆廣場嗰度，唔使轉地方：下晝4點半開始入場，5點喺夏日花園舉行儀式，6點喺夏日沙龍飲嘢，7點半食晚飯，去到午夜12點結束。",
            navVenue: "場地",
            navDress: "衣著要求",
            venueKicker: "場地 · 旺多姆廣場",
            venueTitle: "巴黎麗茲酒店",
            venueLead: "巴黎市中心一個傳奇嘅地方：隱蔽嘅花園、歷史悠久嘅沙龍，同埋旺多姆廣場嘅光。就係喺旺多姆廣場15號呢度，我哋會由儀式慶祝到晚飯。",
            vCap1: "夏日花園 — 喺巴黎市中心、俾綠色植物包圍住舉行儀式",
            altV1: "巴黎麗茲酒店嘅夏日花園，露台周圍種滿綠色植物，喺旺多姆廣場中心",
            vCap2Title: "夏日沙龍",
            vCap2: "飲嘢聚會，喺對住花園、好光猛嘅大沙龍入面",
            altV2: "巴黎麗茲酒店嘅夏日沙龍，有綠色絲絨梳化同玻璃圓頂",
            vCap3Title: "Marie-Antoinette 沙龍同 Psyché 沙龍",
            vCap3: "晚飯，喺酒店其中一個歷史沙龍入面",
            altV3: "巴黎麗茲酒店一個佈置好晒準備食晚飯嘅典雅歷史沙龍",
            vs1: "由 César Ritz 創辦",
            vs2: "巴黎第一區旺多姆廣場",
            vs3: "一日，一個地方",
            t1When: "下晝5點 — 5點45分 · 儀式",
            t1Title: "儀式 — 夏日花園",
            t1Text: "賓客可以由下晝4點半開始入場。去到5點正，我哋會喺巴黎麗茲酒店嘅夏日花園交換誓言，呢度係旺多姆廣場中心一個好靚嘅綠色花園，會有晒我哋最鍾意嘅人陪住我哋。",
            altT1: "巴黎麗茲酒店嘅夏日花園，露台周圍種滿綠色植物",
            mapLink: "喺地圖上面睇麗茲酒店 →",
            t2When: "下晝6點 — 7點15分 · 飲嘢聚會",
            t2Title: "聚會 — 夏日沙龍",
            t2Text: "由6點開始，我哋會去夏日沙龍舉杯慶祝，呢個係麗茲酒店一個好光猛、對住花園嘅大沙龍：飲香檳、影大合照，同朋友敘舊，然後先食晚飯。",
            altT2: "巴黎麗茲酒店嘅夏日沙龍，有綠色絲絨梳化同玻璃圓頂",
            t3When: "夜晚7點半 — 11點半 · 晚飯",
            t3Title: "晚飯 — Marie-Antoinette 沙龍或者 Psyché 沙龍",
            t3Text: "去到7點半，晚飯會喺巴黎麗茲酒店其中一個歷史沙龍入面食 — Marie-Antoinette 沙龍或者 Psyché 沙龍。",
            altT3: "巴黎麗茲酒店一個佈置好晒準備食晚飯嘅典雅歷史沙龍",
            t4When: "午夜12點 · 完場",
            t4Title: "結束 — 午夜",
            t4Text: "食完甜品、飲埋最後一杯之後，夜晚會喺午夜結束，喺麗茲酒店嘅金色裝飾之下。當晚唔會有跳舞派對：會係一個溫柔嘅結束，同成日嘅氣氛一樣。",
            dcKicker: "衣著要求",
            dcTitle: "晚裝 — 正式衣著",
            dcLead: "為咗喺麗茲酒店嘅呢個晚上，請大家著得正式又優雅：長晚裝裙同深色西裝，好似一個巴黎盛大晚會咁。",
            dcWomenTag: "女士",
            dcWomenTitle: "長身晚裝裙",
            dcWomenText: "長晚裝裙或者優雅嘅雞尾酒裙，高踭鞋加手提包。深色同高貴嘅布料 — 緞面、絲絨、縐布 — 喺麗茲酒店嘅金色裝飾之下會好靚。",
            dcMenTag: "男士",
            dcMenTitle: "深色西裝加領呔",
            dcMenText: "深色西裝 — 海軍藍、炭灰或者黑色 — 淺色恤衫、領呔或者煲呔，同埋皮鞋。想著禮服（tuxedo）都好歡迎。",
            dcPaletteTitle: "今晚嘅顏色配搭",
            dcPaletteText: "同場地同季節襯埋一齊，呢啲顏色影相會好靚：",
            pal1: "酒紅色",
            pal2: "午夜藍",
            pal3: "祖母綠",
            pal4: "香檳金",
            pal5: "粉紅色",
            pal6: "炭灰色",
            dcNote: "小小請求：請避免著 <strong>白色、象牙色同奶油色</strong>，嗰啲係留俾新娘嘅 — 同埋唔好著太隨便嘅衫（牛仔褲、波鞋、短褲）。",
            storyKicker: "由勒圖凱去到巴黎",
            storyTitle: "我哋嘅故事",
            storyLead: "第一次喺勒圖凱過情人節、喺海邊求婚、食壽司慶祝生日、一個為研究而設嘅晚會、一個烹飪班、喺梅諾卡踩單車… 好快就到巴黎嘅大日子啦。呢啲就係我哋嘅故事，用相片講俾你聽。",
            s1Date: "勒圖凱 · 第一次情人節",
            s1Title: "我哋第一次情人節",
            s1Text: "呢張菲林相係喺勒圖凱影嘅，係我哋第一次一齊過情人節嗰陣：Lisa 攬住 Martin，嗰一刻好溫馨、好親密，好似預告咗之後所有美好嘅事咁。",
            altS1: "Lisa 喺勒圖凱溫柔咁攬住 Martin，菲林相",
            s2Date: "求婚 · 喺海邊",
            s2Title: "「你願唔願意嫁俾我？」",
            s2Text: "沙灘上面有兩張沙灘椅，一支凍緊嘅酒… 跟住 Martin 單膝跪低，送咗一束紅玫瑰俾 Lisa，然後拎出戒指盒。Lisa 著住藍色裙，開心到笑到喊咁滯。佢應承咗 — 一切就係咁開始。",
            altS2: "喺沙灘上面，Martin 單膝跪低送紅玫瑰俾著藍色裙嘅 Lisa，Lisa 笑得好開心",
            s3Date: "同一日 · 戴戒指",
            s3Title: "佢應承咗",
            s3Text: "冇幾耐之後，戒指就戴咗喺 Lisa 隻手指上面，跟住我哋對住大海乾咗第一杯。自嗰日之後，隻戒指就冇離開過佢隻手。",
            altS3: "特寫：Martin 拎住訂婚戒指，準備戴喺 Lisa 手指上面",
            s4Date: "Martin 生日 · 日本餐廳",
            s4Title: "生日食壽司",
            s4Text: "Martin 生日，我哋去咗日本餐廳：影咗張搞笑自拍，Martin 食緊壽司，Lisa 拎住佢件壽司對住鏡頭，笑得好開心。簡簡單單、開開心心咁食餐飯，就係我哋最鍾意嘅樣。",
            altS4: "喺日本餐廳自拍：Martin 食緊壽司，Lisa 拎住佢件壽司對住鏡頭，係 Martin 嘅生日",
            s5Date: "慈善晚會 · 阿茲海默症研究",
            s5Title: "一個為研究而設嘅晚上",
            s5Text: "喺一個為阿茲海默症研究而設嘅晚會上面，我哋喺 Alzheimer's Drug Discovery Foundation 嘅背景板前面，企喺紫色地氈上面影相：Lisa 著藍色裙，Martin 著淺色西裝，好開心可以支持一個咁重要嘅事。",
            altS5: "Martin 同 Lisa 喺 Alzheimer's Drug Discovery Foundation 背景板前面，企喺紫色地氈上面，喺一個阿茲海默症研究晚會上面",
            s6Date: "烹飪班 · 入廚房",
            s6Title: "兩個人一齊上烹飪班",
            s6Text: "著住黑色圍裙，戴住寫咗名嘅牌，爐上面有一大煲嘢：上烹飪班嗰陣，Lisa 炒緊個鑊，Martin 就介紹個餸。呢個係另一種一齊開心嘅方法 — 又可以食好嘢。",
            altS6: "Martin 同 Lisa 著住黑色圍裙，企喺一煲嘢前面，上緊烹飪班",
            s7Date: "梅諾卡 · 踩單車",
            s7Title: "喺梅諾卡踩單車",
            s7Text: "戴住頭盔，推住單車，我哋喺日落嗰陣沿住梅諾卡海岸踩，望住大海：影咗張金色嘅自拍，遠處有船，黃昏嘅光照住啲石。呢啲簡單嘅時刻，最令人記得。",
            altS7: "Martin 同 Lisa 戴住單車頭盔，喺梅諾卡日落嗰陣對住大海影相",
            galKicker: "相簿",
            galTitle: "我哋嘅相片",
            galLead: "由海邊求婚去到我哋一齊分享嘅溫馨時刻：呢啲相講緊我哋嘅故事。撳一張相就可以放大嚟睇。",
            galNote: "籌備期間，會陸續加多啲相入呢個相簿度。",
            ariaG1: "放大張相：求婚同花束",
            altG1: "Martin 單膝跪低送紅玫瑰俾著藍色裙嘅 Lisa，兩個人都笑緊",
            ariaG2: "放大張相：求婚",
            altG2: "Martin 單膝跪喺沙灘上面，手拎住戒指盒，喺感動嘅 Lisa 面前",
            ariaG3: "放大張相：戒指",
            altG3: "Martin 準備將戒指戴喺 Lisa 手指上面",
            ariaG4: "放大張相：乾杯",
            altG4: "Martin 同 Lisa 碰香檳杯，Lisa 手指上面戴住訂婚戒指",
            ariaG5: "放大張相：喺沙灘上面跑",
            altG5: "Lisa 拎住紅玫瑰花束，同 Martin 手拖手喺沙灘上面跑",
            ariaG6: "放大張相：對住大海嘅沙灘椅",
            altG6: "Martin 同 Lisa 坐喺對住大海嘅沙灘椅上面乾杯",
            ariaG7: "放大張相：勒圖凱，第一次情人節",
            altG7: "Lisa 喺勒圖凱溫柔咁攬住 Martin，係佢哋第一次情人節",
            ariaG8: "放大張相：Martin 生日食壽司",
            altG8: "喺日本餐廳，Martin 食緊壽司，Lisa 拎住佢件壽司笑緊 — Martin 嘅生日",
            ariaG9: "放大張相：阿茲海默症研究晚會",
            altG9: "Martin 同 Lisa 喺白色 Alzheimer's Drug Discovery Foundation 背景板前面，企喺紫色地氈上面",
            ariaG10: "放大張相：烹飪班",
            altG10: "Martin 同 Lisa 著住黑色圍裙，喺烹飪班入面企喺爐後面",
            ariaG11: "放大張相：喺梅諾卡踩單車",
            altG11: "Martin 同 Lisa 喺梅諾卡踩單車，戴住頭盔，日落嗰陣對住大海",
            infosKicker: "你需要知嘅嘢",
            infosTitle: "實用資訊",
            i1Title: "幾時？",
            i1Text: "2027年10月8日，星期五。<br />下晝5點喺巴黎麗茲酒店舉行儀式，夜晚去到午夜。",
            i2Title: "邊度？",
            i2Text: "巴黎麗茲酒店，<br />巴黎第一區旺多姆廣場15號。<br />儀式、飲嘢同晚飯都會喺嗰度舉行。",
            i3Title: "之後呢？",
            i3Text: "記得返嚟睇呢一頁：點去、禮物清單同你嘅問題嘅答案，都會喺籌備期間陸續加喺度。",
            infosCalText: "為咗唔好錯過大日子，而家就將日期加落你嘅日曆度啦：",
            calBtn: "將2027年10月8日加落我嘅日曆",
            rsvpKicker: "請回覆",
            rsvpTitle: "你會唔會嚟同我哋一齊慶祝？",
            rsvpLead: "填寫以下表格，話俾我哋知你可唔可以嚟同我哋一齊慶祝。",
            fName: "姓名",
            fNamePh: "例如：陳大文",
            fPresence: "你會唔會出席？",
            choiceYes: "好開心，會嚟",
            choiceNo: "好可惜，嚟唔到",
            valYes: "好開心，會嚟",
            valNo: "好可惜，嚟唔到",
            fPlus: "你會唔會帶多一位嚟？",
            choiceSolo: "我自己嚟",
            choicePlus: "我會帶多一位 (+1)",
            valSolo: "我自己嚟",
            valPlus: "我會帶多一位",
            fFood: "飲食限制或者食物敏感",
            fFoodPh: "食素、冇麩質、對果仁敏感… (如果冇就留空)",
            fMsg: "俾新人嘅一句說話",
            fMsgPh: "想點唱嘅歌、一個回憶、一句窩心嘅說話…",
            submitBtn: "提交回覆",
            rsvpDeadline: "請喺 <strong>2027年9月1日</strong> 之前回覆我哋。",
            resultTitle: "多謝你！我哋已收到你嘅回覆。",
            resultText: "我哋已經成功儲存你嘅回覆。",
            copyBtn: "複製我嘅回覆",
            giftTitle: "結婚禮物清單",
            giftText: "你嘅出席就係最好嘅禮物。如果你想送禮物，我哋喺 Zola 準備咗一份禮物清單。",
            giftBtn: "查看禮物清單",
            fDate: "2027年10月8日 · 巴黎",
            fNote: "我哋真係好期待同你一齊慶祝呢一日。",
            lbAria: "放大咗嘅相片",
            lbImgAlt: "放大咗嘅 Martin 同 Lisa 嘅相片",
            lbClose: "閂埋",
            lbPrev: "上一張相",
            lbNext: "下一張相"
          }
        };
        var savedLang = '';
        try { savedLang = localStorage.getItem('mlWeddingLanguage') || ''; } catch (e) {}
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
          document.documentElement.setAttribute('lang', l === 'yue' ? 'yue' : l);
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
        var langYueBtn = document.getElementById('langYue');
        if(langYueBtn) langYueBtn.addEventListener('click', function(){ chooseLang('yue'); });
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
            submit.textContent = (lang === 'en') ? 'Sending…' : (lang === 'yue' ? '傳送中…' : 'Envoi en cours…');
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
              rsvpResultTitle.textContent = (lang === 'en') ? 'Thank you — your RSVP has been received.' : (lang === 'yue' ? '多謝你！我哋已收到你嘅回覆。' : 'Merci, votre réponse a bien été envoyée.');
              rsvpResultText.textContent = (lang === 'en') ? 'Your response has been saved.' : (lang === 'yue' ? '你嘅回覆已經成功儲存。' : 'Votre réponse a bien été enregistrée.');
              rsvpResult.hidden = false;
              rsvpForm.reset();
              rsvpResult.scrollIntoView({behavior:'smooth',block:'center'});
            } catch (error) {
              rsvpResultTitle.textContent = (lang === 'en') ? 'We could not send your response.' : (lang === 'yue' ? '暫時未能傳送你嘅回覆。' : 'Votre réponse n’a pas pu être envoyée.');
              rsvpResultText.textContent = (lang === 'en') ? 'Please try again in a moment.' : (lang === 'yue' ? '請稍後再試。' : 'Veuillez réessayer dans quelques instants.');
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
    