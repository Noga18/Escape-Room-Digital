export const gameContent = {
  en: {
    jupiter_questions: [
      { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Utility", "Core Processing Unit"], a: "Central Processing Unit" },
      { q: "What is the speed of light approximately?", options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "500,000 km/s"], a: "300,000 km/s" },
      { q: "What element has atomic number 1?", options: ["Helium", "Oxygen", "Hydrogen", "Carbon"], a: "Hydrogen" },
      { q: "What does DNA stand for?", options: ["Deoxyribonucleic Acid", "Dinucleic Acid", "Deoxyribose Neutral Acid", "Dual Nucleus Acid"], a: "Deoxyribonucleic Acid" },
      { q: "Which planet is the largest?", options: ["Saturn", "Earth", "Jupiter", "Neptune"], a: "Jupiter" },
      { q: "What is photosynthesis?", options: ["Process plants use to make food", "Process of cell division", "Process of breathing", "Process of burning energy"], a: "Process plants use to make food" },
      { q: "What is Newton's first law?", options: ["F = ma", "Every action has an equal opposite reaction", "Object in motion stays in motion", "Gravity attracts all matter"], a: "Object in motion stays in motion" },
      { q: "What does LED stand for?", options: ["Light Emitting Diode", "Low Energy Display", "Light Energy Device", "Linear Emission Diode"], a: "Light Emitting Diode" },
      { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], a: "Mitochondria" },
      { q: "What is binary code based on?", options: ["Base 10", "Base 2, ones and zeros", "Hexadecimal", "Base 8"], a: "Base 2, ones and zeros" },
    ],
    uranus_scenarios: [
      { desc: "Mom has blue eyes (bb), Dad has brown eyes (Bb). What are the possible child eye colors?", options: ["only brown", "only blue", "brown or blue", "green or blue"], answer: "brown or blue" },
      { desc: "Mom has brown eyes (BB), Dad has brown eyes (Bb). What are the possible child eye colors?", options: ["only brown", "only blue", "brown or blue", "green or brown"], answer: "only brown" },
      { desc: "Mom has green eyes (Gg), Dad has blue eyes (bb). What are the possible child eye colors?", options: ["only green", "green or blue", "brown or blue", "only blue"], answer: "green or blue" },
    ],
    neptune: {
      clues: [
        "Fluffy is not black.",
        "Curly is not white and not black.",
        "Spotty is the youngest (1 year).",
        "Woolly has rough wool.",
        "The white sheep has soft wool.",
        "Fluffy is older than Spotty but younger than Woolly.",
      ],
      sheep_names: ["Fluffy", "Curly", "Spotty", "Woolly"],
      colors: { white: "white", black: "black", gray: "gray", brown: "brown" },
      wools: { soft: "soft", rough: "rough", silky: "silky", thick: "thick" },
      hint_answer: "Fluffy=White/Soft/2yrs, Curly=Gray/Silky/3yrs, Spotty=Brown/Thick/1yr, Woolly=Black/Rough/4yrs",
    },
    venus: [
      {
        question: "What animal is hiding in this image?",
        image: "/owl-camouflage.png",
        options: ["Owl", "Snake", "Lizard", "Frog"],
        correct: "Owl",
      },
      {
        question: "What animal is hiding in this image?",
        image: "/chameleon-camouflage.png",
        options: ["Chameleon", "Snake", "Lizard", "Frog"],
        correct: "Chameleon",
      },
      {
        question: "What animal is hiding in this image?",
        image: "/leaf-insect-camouflage.png",
        options: ["Leaf Insect", "Grasshopper", "Stick Insect", "Mantis"],
        correct: "Leaf Insect",
      },
      {
        question: "What animal is hiding in this image?",
        image: "/spider-camouflage.png",
        options: ["Spider", "Beetle", "Moth", "Crab"],
        correct: "Spider",
      },
    ],
    hints: {
      jupiter: {
        small: "Look closely at the options and eliminate the obvious wrong ones.",
        big: "Think about the main science concepts: physics, biology, chemistry, and computing.",
        answer_prefix: "The correct answer is:",
      },
      saturn: {
        small: "Use the table on the left to match each pattern to a letter.",
        big_prefix: "The word starts with the letter",
        answer_prefix: "The translated word is:",
      },
      mars: {
        small: "Think about the atomic numbers (the small numbers). They go in order!",
        big_prefix: "The first element is",
        answer_prefix: "The order is:",
      },
      uranus: {
        small: "Capital letters (B) are dominant, lowercase (b) are recessive. One dominant allele is enough to show that trait.",
        big: "Draw a 2x2 Punnett square to see all possible combinations.",
        answer_prefix: "The correct answer is:",
      },
      earth: {
        small: "Check your spelling and don't forget the parentheses ().",
        big: "The path is: Forward 2, Right, Forward 2, Left, Forward 2",
        answer_prefix: "Use this exact code:",
      },
      neptune: {
        small: "Use elimination. If Curly isn't white or black, and Fluffy isn't black, who must be black?",
        big: "Spotty is 1 year. Woolly is 4 years (oldest). Fluffy must be 2. So Curly is 3.",
        answer: "Fluffy=White/Soft/2yrs, Curly=Gray/Silky/3yrs, Spotty=Brown/Thick/1yr, Woolly=Black/Rough/4yrs",
      },
      venus: {
        small: "Look carefully at the image. The animal is hiding in plain sight.",
        big: "Pay attention to the shape and texture. Look for eyes, legs, or wings.",
        answer: "Keep trying! The animal is well camouflaged.",
      },
    },
  },
  he: {
    jupiter_questions: [
      { q: "מה ראשי התיבות של CPU?", options: ["יחידת עיבוד מרכזית", "יחידה אישית של מחשב", "תשתית עיבוד מרכזית", "ליבת עיבוד מרכזית"], a: "יחידת עיבוד מרכזית" },
      { q: "מה מהירות האור בקירוב?", options: ['300,000 קמ"ש', '150,000 קמ"ש', '1,000,000 קמ"ש', '500,000 קמ"ש'], a: '300,000 קמ"ש' },
      { q: "לאיזה יסוד יש מספר אטומי 1?", options: ["הליום", "חמצן", "מימן", "פחמן"], a: "מימן" },
      { q: "מה ראשי התיבות של DNA?", options: ["חומצה דאוקסיריבונוקלאית", "חומצה דינוקלאית", "חומצה ניטרלית דאוקסיריבוז", "חומצה גרעינית כפולה"], a: "חומצה דאוקסיריבונוקלאית" },
      { q: "איזה כוכב לכת הוא הגדול ביותר?", options: ["שבתאי", "כדור הארץ", "צדק", "נפטון"], a: "צדק" },
      { q: "מה הוא פוטוסינתזה?", options: ["תהליך שבו צמחים מייצרים מזון", "תהליך של חלוקת תאים", "תהליך נשימה", "תהליך שריפת אנרגיה"], a: "תהליך שבו צמחים מייצרים מזון" },
      { q: "מה החוק הראשון של ניוטון?", options: ["F = ma", "לכל פעולה יש תגובה שווה ומנוגדת", "גוף בתנועה ימשיך לנוע", "הכבידה מושכת כל חומר"], a: "גוף בתנועה ימשיך לנוע" },
      { q: "מה ראשי התיבות של LED?", options: ["דיודה פולטת אור", "תצוגת אנרגיה נמוכה", "התקן אנרגיה קלה", "פליטה ליניארית"], a: "דיודה פולטת אור" },
      { q: "מה 'תחנת הכוח' של התא?", options: ["גרעין", "ריבוזום", "מיטוכונדריה", "גוף גולג'י"], a: "מיטוכונדריה" },
      { q: "על מה מבוסס הקוד הבינארי?", options: ["בסיס 10", "בסיס 2, אחדות ואפסים", "הקסדצימלי", "בסיס 8"], a: "בסיס 2, אחדות ואפסים" },
    ],
    uranus_scenarios: [
      { desc: "לאמא יש עיניים כחולות (bb), לאבא יש עיניים חומות (Bb). מהם צבעי העיניים האפשריים של ילדם?", options: ["חום בלבד", "כחול בלבד", "חום או כחול", "ירוק או כחול"], answer: "חום או כחול" },
      { desc: "לאמא יש עיניים חומות (BB), לאבא יש עיניים חומות (Bb). מהם צבעי העיניים האפשריים?", options: ["חום בלבד", "כחול בלבד", "חום או כחול", "ירוק או חום"], answer: "חום בלבד" },
      { desc: "לאמא יש עיניים ירוקות (Gg), לאבא יש עיניים כחולות (bb). מהם צבעי העיניים האפשריים?", options: ["ירוק בלבד", "ירוק או כחול", "חום או כחול", "כחול בלבד"], answer: "ירוק או כחול" },
    ],
    neptune: {
      clues: [
        "פרווה אינה שחורה.",
        "מתולתל אינו לבן ואינו שחור.",
        "מנוקד הוא הצעיר ביותר (שנה אחת).",
        "צמרמורת בעל צמר גס.",
        "לכבשה הלבנה יש צמר רך.",
        "פרווה מבוגרת ממנוקד אך צעירה מצמרמורת.",
      ],
      sheep_names: ["פרווה", "מתולתל", "מנוקד", "צמרמורת"],
      colors: { white: "לבן", black: "שחור", gray: "אפור", brown: "חום" },
      wools: { soft: "רך", rough: "גס", silky: "משי", thick: "עבה" },
      hint_answer: "פרווה=לבן/רך/2 שנים, מתולתל=אפור/משי/3 שנים, מנוקד=חום/עבה/שנה, צמרמורת=שחור/גס/4 שנים",
    },
    venus: [
      {
        question: "איזה חיה מסתתרת בתמונה?",
        image: "/owl-camouflage.png",
        options: ["ינשוף", "נחש", "לטאה", "צפרדע"],
        correct: "ינשוף",
      },
      {
        question: "איזה חיה מסתתרת בתמונה?",
        image: "/chameleon-camouflage.png",
        options: ["זיקית", "נחש", "לטאה", "צפרדע"],
        correct: "זיקית",
      },
      {
        question: "איזה חיה מסתתרת בתמונה?",
        image: "/leaf-insect-camouflage.png",
        options: ["חיפושית עלה", "חגב", "מקלונית", "ציקדה"],
        correct: "חיפושית עלה",
      },
      {
        question: "איזה חיה מסתתרת בתמונה?",
        image: "/spider-camouflage.png",
        options: ["עכביש", "חיפושית", "עש", "סרטן"],
        correct: "עכביש",
      },
    ],
    hints: {
      jupiter: {
        small: "הסתכל בקפידה על האפשרויות וסלק את הלא נכונות.",
        big: "חשוב על מושגי המדע המרכזיים: פיזיקה, ביולוגיה, כימיה ומחשבים.",
        answer_prefix: "התשובה הנכונה היא:",
      },
      saturn: {
        small: "השתמש בטבלה כדי להתאים כל תבנית לאות.",
        big_prefix: "המילה מתחילה באות",
        answer_prefix: "המילה המתורגמת היא:",
      },
      mars: {
        small: "חשוב על המספרים האטומיים. הם בסדר עולה!",
        big_prefix: "היסוד הראשון הוא",
        answer_prefix: "הסדר הוא:",
      },
      uranus: {
        small: "אותיות גדולות (B) הן דומיננטיות, אותיות קטנות (b) הן רצסיביות. אלל אחד דומיננטי מספיק.",
        big: "צייר ריבוע פונט 2x2 לראות את כל הצירופים האפשריים.",
        answer_prefix: "התשובה הנכונה היא:",
      },
      earth: {
        small: "בדוק את האיות ואל תשכח את הסוגריים ().",
        big: "הנתיב: קדימה 2, ימינה, קדימה 2, שמאלה, קדימה 2",
        answer_prefix: "השתמש בקוד המדויק הזה:",
      },
      neptune: {
        small: "השתמש בשיטת הסילוק. אם מתולתל אינו לבן ולא שחור, ופרווה אינה שחורה — מי חייב להיות שחור?",
        big: "מנוקד שנה 1. צמרמורת 4 שנים. פרווה חייבת להיות 2. מתולתל הוא 3.",
        answer: "פרווה=לבן/רך/2, מתולתל=אפור/משי/3, מנוקד=חום/עבה/1, צמרמורת=שחור/גס/4",
      },
      venus: {
        small: "הסתכל בקפידה על התמונה. החיה מסתתרת במבט פשוט.",
        big: "שים לב לצורה ולמרקם. חפש עיניים, רגליים או כנפיים.",
        answer: "המשיך לנסות! החיה מוסתרת היטב.",
      },
    },
  },
  ar: {
    jupiter_questions: [
      { q: "ماذا يعني اختصار CPU؟", options: ["وحدة المعالجة المركزية", "وحدة الحاسوب الشخصي", "بنية تحتية للمعالجة", "نواة المعالجة"], a: "وحدة المعالجة المركزية" },
      { q: "ما هي سرعة الضوء تقريباً؟", options: ["300,000 كم/ث", "150,000 كم/ث", "1,000,000 كم/ث", "500,000 كم/ث"], a: "300,000 كم/ث" },
      { q: "أي عنصر له الرقم الذري 1؟", options: ["هيليوم", "أكسجين", "هيدروجين", "كربون"], a: "هيدروجين" },
      { q: "ماذا يعني اختصار DNA؟", options: ["حمض الديوكسي ريبونيوكليك", "حمض ثنائي النواة", "حمض ريبوز المحايد", "حمض نووي مزدوج"], a: "حمض الديوكسي ريبونيوكليك" },
      { q: "أي كوكب هو الأكبر؟", options: ["زحل", "الأرض", "المشتري", "نبتون"], a: "المشتري" },
      { q: "ما هو التمثيل الضوئي؟", options: ["عملية تصنيع النباتات للغذاء", "عملية انقسام الخلايا", "عملية التنفس", "عملية حرق الطاقة"], a: "عملية تصنيع النباتات للغذاء" },
      { q: "ما هو قانون نيوتن الأول؟", options: ["F = ma", "لكل فعل رد فعل مساوٍ ومعاكس", "الجسم المتحرك يستمر في الحركة", "الجاذبية تجذب كل المادة"], a: "الجسم المتحرك يستمر في الحركة" },
      { q: "ماذا يعني اختصار LED؟", options: ["ثنائي باعث للضوء", "شاشة طاقة منخفضة", "جهاز طاقة ضوئية", "انبعاث خطي"], a: "ثنائي باعث للضوء" },
      { q: "ما هو 'محطة الطاقة' في الخلية؟", options: ["النواة", "الريبوسوم", "الميتوكوندريا", "جهاز غولجي"], a: "الميتوكوندريا" },
      { q: "على ماذا يعتمد الكود الثنائي؟", options: ["الأساس 10", "الأساس 2، الواحد والصفر", "النظام السادس عشري", "الأساس 8"], a: "الأساس 2، الواحد والصفر" },
    ],
    uranus_scenarios: [
      { desc: "أم لديها عيون زرقاء (bb)، أب لديه عيون بنية (Bb). ما هي ألوان العيون الممكنة للطفل؟", options: ["بني فقط", "أزرق فقط", "بني أو أزرق", "أخضر أو أزرق"], answer: "بني أو أزرق" },
      { desc: "أم لديها عيون بنية (BB)، أب لديه عيون بنية (Bb). ما هي ألوان العيون الممكنة؟", options: ["بني فقط", "أزرق فقط", "بني أو أزرق", "أخضر أو بني"], answer: "بني فقط" },
      { desc: "أم لديها عيون خضراء (Gg)، أب لديه عيون زرقاء (bb). ما هي ألوان العيون الممكنة؟", options: ["أخضر فقط", "أخضر أو أزرق", "بني أو أزرق", "أزرق فقط"], answer: "أخضر أو أزرق" },
    ],
    neptune: {
      clues: [
        "فلافي ليست سوداء.",
        "كيرلي ليست بيضاء ولا سوداء.",
        "سبوتي هي الأصغر (سنة واحدة).",
        "وولي لديها صوف خشن.",
        "الخروف الأبيض لديه صوف ناعم.",
        "فلافي أكبر من سبوتي ولكن أصغر من وولي.",
      ],
      sheep_names: ["فلافي", "كيرلي", "سبوتي", "وولي"],
      colors: { white: "أبيض", black: "أسود", gray: "رمادي", brown: "بني" },
      wools: { soft: "ناعم", rough: "خشن", silky: "حريري", thick: "كثيف" },
      hint_answer: "فلافي=أبيض/ناعم/2، كيرلي=رمادي/حريري/3، سبوتي=بني/كثيف/1، وولي=أسود/خشن/4",
    },
    venus: [
      {
        question: "ما الحيوان الذي يختبئ في الصورة؟",
        image: "/owl-camouflage.png",
        options: ["بومة", "ثعبان", "سحلية", "ضفدع"],
        correct: "بومة",
      },
      {
        question: "ما الحيوان الذي يختبئ في الصورة؟",
        image: "/chameleon-camouflage.png",
        options: ["حرباء", "ثعبان", "سحלية", "ضفدع"],
        correct: "حرباء",
      },
      {
        question: "ما الحيوان الذي يختبئ في الصورة؟",
        image: "/leaf-insect-camouflage.png",
        options: ["حشرة الورقة", "جندب", "حشرة العصا", "فرس النبي"],
        correct: "حشرة الورقة",
      },
      {
        question: "ما الحيوان الذي يختبئ في الصورة؟",
        image: "/spider-camouflage.png",
        options: ["عنكبوت", "خنفساء", "عثة", "سرطان"],
        correct: "عنكبوت",
      },
    ],
    hints: {
      jupiter: {
        small: "انظر بعناية إلى الخيارات وتخلص من الواضح الخطأ.",
        big: "فكر في المفاهيم العلمية الرئيسية: الفيزياء والبيولوجيا والكيمياء والحوسبة.",
        answer_prefix: "الإجابة الصحيحة هي:",
      },
      saturn: {
        small: "استخدم الجدول لمطابقة كل نمط مع حرف.",
        big_prefix: "الكلمة تبدأ بالحرف",
        answer_prefix: "الكلمة المترجمة هي:",
      },
      mars: {
        small: "فكر في الأرقام الذرية. إنها بالترتيب!",
        big_prefix: "العنصر الأول هو",
        answer_prefix: "الترتيب هو:",
      },
      uranus: {
        small: "الأحرف الكبيرة (B) مهيمنة والصغيرة (b) متنحية. يكفي أليل مهيمن واحد.",
        big: "ارسم مربع بانيت 2x2 لرؤية جميع التوليفات الممكنة.",
        answer_prefix: "الإجابة الصحيحة هي:",
      },
      earth: {
        small: "تحقق من الإملاء ولا تنسَ الأقواس ().",
        big: "المسار: أمام 2، يمين، أمام 2، يسار، أمام 2",
        answer_prefix: "استخدم هذا الكود بالضبط:",
      },
      neptune: {
        small: "استخدم الاستبعاد. إذا لم تكن كيرلي بيضاء أو سوداء وفلافي ليست سوداء، من يجب أن يكون أسود؟",
        big: "سبوتي 1 سنة. وولي 4 سنوات. فلافي يجب أن تكون 2. كيرلي 3.",
        answer: "فلافي=أبيض/ناعم/2، كيرلي=رمادي/حريري/3، سبوتي=بني/كثيف/1، وولي=أسود/خشن/4",
      },
      venus: {
        small: "انظر بعناية إلى الصورة. الحيوان يختبئ في مكان ظاهر.",
        big: "انتبه إلى الشكل والملمس. ابحث عن العيون أو الأرجل أو الأجنحة.",
        answer: "استمر في المحاولة! الحيوان يتخفى بشكل جيد.",
      },
    },
  },
  fr: {
    jupiter_questions: [
      { q: "Que signifie CPU ?", options: ["Unité centrale de traitement", "Unité personnelle d'ordinateur", "Infrastructure de traitement centrale", "Noyau de traitement central"], a: "Unité centrale de traitement" },
      { q: "Quelle est la vitesse approximative de la lumière ?", options: ["300 000 km/s", "150 000 km/s", "1 000 000 km/s", "500 000 km/s"], a: "300 000 km/s" },
      { q: "Quel élément a le numéro atomique 1 ?", options: ["Hélium", "Oxygène", "Hydrogène", "Carbone"], a: "Hydrogène" },
      { q: "Que signifie ADN ?", options: ["Acide désoxyribonucléique", "Acide dinucléique", "Acide neutre désoxyribose", "Acide nucléique double"], a: "Acide désoxyribonucléique" },
      { q: "Quelle planète est la plus grande ?", options: ["Saturne", "Terre", "Jupiter", "Neptune"], a: "Jupiter" },
      { q: "Qu'est-ce que la photosynthèse ?", options: ["Processus que les plantes utilisent pour produire de la nourriture", "Processus de division cellulaire", "Processus de respiration", "Processus de combustion d'énergie"], a: "Processus que les plantes utilisent pour produire de la nourriture" },
      { q: "Quelle est la première loi de Newton ?", options: ["F = ma", "Toute action a une réaction égale et opposée", "Un objet en mouvement reste en mouvement", "La gravité attire toute matière"], a: "Un objet en mouvement reste en mouvement" },
      { q: "Que signifie LED ?", options: ["Diode électroluminescente", "Affichage à faible énergie", "Dispositif d'énergie lumineuse", "Émission linéaire"], a: "Diode électroluminescente" },
      { q: "Qu'est-ce que la centrale énergétique de la cellule ?", options: ["Noyau", "Ribosome", "Mitochondrie", "Appareil de Golgi"], a: "Mitochondrie" },
      { q: "Sur quoi est basé le code binaire ?", options: ["Base 10", "Base 2, uns et zéros", "Hexadécimal", "Base 8"], a: "Base 2, uns et zéros" },
    ],
    uranus_scenarios: [
      { desc: "Maman a les yeux bleus (bb), Papa a les yeux marrons (Bb). Quelles sont les couleurs d'yeux possibles de leur enfant ?", options: ["seulement marron", "seulement bleu", "marron ou bleu", "vert ou bleu"], answer: "marron ou bleu" },
      { desc: "Maman a les yeux marrons (BB), Papa a les yeux marrons (Bb). Quelles sont les couleurs d'yeux possibles ?", options: ["seulement marron", "seulement bleu", "marron ou bleu", "vert ou marron"], answer: "seulement marron" },
      { desc: "Maman a les yeux verts (Gg), Papa a les yeux bleus (bb). Quelles sont les couleurs d'yeux possibles ?", options: ["seulement vert", "vert ou bleu", "marron ou bleu", "seulement bleu"], answer: "vert ou bleu" },
    ],
    neptune: {
      clues: [
        "Fluffy n'est pas noire.",
        "Curly n'est pas blanche et pas noire.",
        "Spotty est la plus jeune (1 an).",
        "Woolly a une laine rugueuse.",
        "Le mouton blanc a une laine douce.",
        "Fluffy est plus vieille que Spotty mais plus jeune que Woolly.",
      ],
      sheep_names: ["Fluffy", "Curly", "Spotty", "Woolly"],
      colors: { white: "blanc", black: "noir", gray: "gris", brown: "brun" },
      wools: { soft: "douce", rough: "rugueuse", silky: "soyeuse", thick: "épaisse" },
      hint_answer: "Fluffy=Blanc/Douce/2ans, Curly=Gris/Soyeuse/3ans, Spotty=Brun/Épaisse/1an, Woolly=Noir/Rugueuse/4ans",
    },
    venus: [
      {
        question: "Quel animal se cache dans cette image ?",
        image: "/owl-camouflage.png",
        options: ["Hibou", "Serpent", "Lézard", "Grenouille"],
        correct: "Hibou",
      },
      {
        question: "Quel animal se cache dans cette image ?",
        image: "/chameleon-camouflage.png",
        options: ["Caméléon", "Serpent", "Lézard", "Grenouille"],
        correct: "Caméléon",
      },
      {
        question: "Quel animal se cache dans cette image ?",
        image: "/leaf-insect-camouflage.png",
        options: ["Phyllie", "Sauterelle", "Phasme", "Mante religieuse"],
        correct: "Phyllie",
      },
      {
        question: "Quel animal se cache dans cette image ?",
        image: "/spider-camouflage.png",
        options: ["Araignée", "Coléoptère", "Mite", "Crabe"],
        correct: "Araignée",
      },
    ],
    hints: {
      jupiter: {
        small: "Regardez attentivement les options et éliminez les évidement incorrectes.",
        big: "Pensez aux concepts scientifiques clés : physique, biologie, chimie et informatique.",
        answer_prefix: "La bonne réponse est :",
      },
      saturn: {
        small: "Utilisez le tableau pour faire correspondre chaque motif à une lettre.",
        big_prefix: "Le mot commence par la lettre",
        answer_prefix: "Le mot traduit est :",
      },
      mars: {
        small: "Pensez aux numéros atomiques (les petits chiffres). Ils vont dans l'ordre !",
        big_prefix: "Le premier élément est",
        answer_prefix: "L'ordre est :",
      },
      uranus: {
        small: "Les majuscules (B) sont dominantes, les minuscules (b) récessives. Un seul allèle dominant suffit.",
        big: "Dessinez un carré de Punnett 2x2 pour voir toutes les combinaisons possibles.",
        answer_prefix: "La bonne réponse est :",
      },
      earth: {
        small: "Vérifiez l'orthographe et n'oubliez pas les parenthèses ().",
        big: "Le chemin : Avant 2, Droite, Avant 2, Gauche, Avant 2",
        answer_prefix: "Utilisez ce code exact :",
      },
      neptune: {
        small: "Utilisez l'élimination. Si Curly n'est ni blanche ni noire et Fluffy n'est pas noire, qui doit être noire ?",
        big: "Spotty a 1 an. Woolly a 4 ans. Fluffy doit avoir 2 ans. Donc Curly a 3 ans.",
        answer: "Fluffy=Blanc/Douce/2ans, Curly=Gris/Soyeuse/3ans, Spotty=Brun/Épaisse/1an, Woolly=Noir/Rugueuse/4ans",
      },
      venus: {
        small: "Regardez attentivement l'image. L'animal se cache à l'air libre.",
        big: "Faites attention à la forme et à la texture. Cherchez des yeux, des pattes ou des ailes.",
        answer: "Continuez d'essayer ! L'animal est bien camouflé.",
      },
    },
  },
  sv: {
    jupiter_questions: [
      { q: "Vad står CPU för?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Utility", "Core Processing Unit"], a: "Central Processing Unit" },
      { q: "Vad är ljushastigheten ungefär?", options: ["300 000 km/s", "150 000 km/s", "1 000 000 km/s", "500 000 km/s"], a: "300 000 km/s" },
      { q: "Vilket grundämne har atomnummer 1?", options: ["Helium", "Syre", "Väte", "Kol"], a: "Väte" },
      { q: "Vad står DNA för?", options: ["Deoxiribonukleinsyra", "Dinukleinsyra", "Neutral deoxiribossyra", "Dubbel nukleinsyra"], a: "Deoxiribonukleinsyra" },
      { q: "Vilken planet är störst?", options: ["Saturnus", "Jorden", "Jupiter", "Neptunus"], a: "Jupiter" },
      { q: "Vad är fotosyntes?", options: ["Processen växter använder för att tillverka mat", "Process för celldelning", "Andningsprocess", "Energiförbränningsprocess"], a: "Processen växter använder för att tillverka mat" },
      { q: "Vad är Newtons första lag?", options: ["F = ma", "Varje handling har en lika stor och motsatt reaktion", "Ett objekt i rörelse förblir i rörelse", "Tyngdkraften attraherar all materia"], a: "Ett objekt i rörelse förblir i rörelse" },
      { q: "Vad står LED för?", options: ["Lysdiod", "Lågenergisskärm", "Ljusenergienhet", "Linjär emission"], a: "Lysdiod" },
      { q: "Vad är cellens kraftverk?", options: ["Kärna", "Ribosom", "Mitokondrie", "Golgikropp"], a: "Mitokondrie" },
      { q: "Vad är binär kod baserad på?", options: ["Bas 10", "Bas 2, ettor och nollor", "Hexadecimalt", "Bas 8"], a: "Bas 2, ettor och nollor" },
    ],
    uranus_scenarios: [
      { desc: "Mamma har blå ögon (bb), Pappa har bruna ögon (Bb). Vilka ögonfärger är möjliga för barnet?", options: ["bara brun", "bara blå", "brun eller blå", "grön eller blå"], answer: "brun eller blå" },
      { desc: "Mamma har bruna ögon (BB), Pappa har bruna ögon (Bb). Vilka ögonfärger är möjliga?", options: ["bara brun", "bara blå", "brun eller blå", "grön eller brun"], answer: "bara brun" },
      { desc: "Mamma har gröna ögon (Gg), Pappa har blå ögon (bb). Vilka ögonfärger är möjliga?", options: ["bara grön", "grön eller blå", "brun eller blå", "bara blå"], answer: "grön eller blå" },
    ],
    neptune: {
      clues: [
        "Fluffy är inte svart.",
        "Curly är inte vit och inte svart.",
        "Spotty är yngst (1 år).",
        "Woolly har grov ull.",
        "Det vita fåret har mjuk ull.",
        "Fluffy är äldre än Spotty men yngre än Woolly.",
      ],
      sheep_names: ["Fluffy", "Curly", "Spotty", "Woolly"],
      colors: { white: "vit", black: "svart", gray: "grå", brown: "brun" },
      wools: { soft: "mjuk", rough: "grov", silky: "sidenlen", thick: "tjock" },
      hint_answer: "Fluffy=Vit/Mjuk/2år, Curly=Grå/Sidenlen/3år, Spotty=Brun/Tjock/1år, Woolly=Svart/Grov/4år",
    },
    venus: [
      {
        question: "Vilket djur gömmer sig i bilden?",
        image: "/owl-camouflage.png",
        options: ["Uggla", "Orm", "Ödla", "Groda"],
        correct: "Uggla",
      },
      {
        question: "Vilket djur gömmer sig i bilden?",
        image: "/chameleon-camouflage.png",
        options: ["Kameleont", "Orm", "Ödla", "Groda"],
        correct: "Kameleont",
      },
      {
        question: "Vilket djur gömmer sig i bilden?",
        image: "/leaf-insect-camouflage.png",
        options: ["Bladinsekt", "Gräshoppa", "Spökskräcka", "Bönsyrsa"],
        correct: "Bladinsekt",
      },
      {
        question: "Vilket djur gömmer sig i bilden?",
        image: "/spider-camouflage.png",
        options: ["Spindel", "Skalbagge", "Mal", "Krabba"],
        correct: "Spindel",
      },
    ],
    hints: {
      jupiter: {
        small: "Titta noga på alternativen och eliminera de uppenbara felaktiga.",
        big: "Tänk på viktiga vetenskapliga begrepp: fysik, biologi, kemi och datavetenskap.",
        answer_prefix: "Det rätta svaret är:",
      },
      saturn: {
        small: "Använd tabellen för att matcha varje mönster med en bokstav.",
        big_prefix: "Ordet börjar med bokstaven",
        answer_prefix: "Det översatta ordet är:",
      },
      mars: {
        small: "Tänk på atomnumren (de små siffrorna). De är i ordning!",
        big_prefix: "Det första ämnet är",
        answer_prefix: "Ordningen är:",
      },
      uranus: {
        small: "Stora bokstäver (B) är dominanta, små (b) recessiva. En dominant allel räcker.",
        big: "Rita ett 2x2 Punnett-diagram för att se alla möjliga kombinationer.",
        answer_prefix: "Det rätta svaret är:",
      },
      earth: {
        small: "Kontrollera stavningen och glöm inte parenteserna ().",
        big: "Vägen: Framåt 2, Höger, Framåt 2, Vänster, Framåt 2",
        answer_prefix: "Använd exakt denna kod:",
      },
      neptune: {
        small: "Använd eliminering. Om Curly inte är vit eller svart och Fluffy inte är svart — vem måste vara svart?",
        big: "Spotty är 1 år. Woolly är 4 år. Fluffy måste vara 2. Curly är 3.",
        answer: "Fluffy=Vit/Mjuk/2år, Curly=Grå/Sidenlen/3år, Spotty=Brun/Tjock/1år, Woolly=Svart/Grov/4år",
      },
      venus: {
        small: "Titta noga på bilden. Djuret gömmer sig på öppen plats.",
        big: "Var uppmärksam på form och textur. Leta efter ögon, ben eller vingar.",
        answer: "Fortsätt försöka! Djuret är väl kamouflerat.",
      },
    },
  },
  ja: {
    jupiter_questions: [
      { q: "CPUとは何の略ですか？", options: ["中央処理装置", "コンピュータ個人ユニット", "中央プロセッサ施設", "コア処理ユニット"], a: "中央処理装置" },
      { q: "光の速さはおよそどのくらいですか？", options: ["30万km/s", "15万km/s", "100万km/s", "50万km/s"], a: "30万km/s" },
      { q: "原子番号1の元素は何ですか？", options: ["ヘリウム", "酸素", "水素", "炭素"], a: "水素" },
      { q: "DNAとは何の略ですか？", options: ["デオキシリボ核酸", "ジヌクレイン酸", "中性デオキシリボース酸", "二重核酸"], a: "デオキシリボ核酸" },
      { q: "最も大きな惑星はどれですか？", options: ["土星", "地球", "木星", "海王星"], a: "木星" },
      { q: "光合成とは何ですか？", options: ["植物が食物を作るプロセス", "細胞分裂のプロセス", "呼吸のプロセス", "エネルギー燃焼プロセス"], a: "植物が食物を作るプロセス" },
      { q: "ニュートンの第一法則とは何ですか？", options: ["F = ma", "すべての作用には等しく逆向きの反作用がある", "動いている物体は動き続ける", "重力はすべての物質を引き付ける"], a: "動いている物体は動き続ける" },
      { q: "LEDとは何の略ですか？", options: ["発光ダイオード", "低エネルギーディスプレイ", "光エネルギーデバイス", "線形放射"], a: "発光ダイオード" },
      { q: "細胞の発電所とは何ですか？", options: ["核", "リボソーム", "ミトコンドリア", "ゴルジ体"], a: "ミトコンドリア" },
      { q: "バイナリコードは何に基づいていますか？", options: ["10進法", "2進法（1と0）", "16進法", "8進法"], a: "2進法（1と0）" },
    ],
    uranus_scenarios: [
      { desc: "お母さんは青い目（bb）、お父さんは茶色い目（Bb）です。子供の目の色の可能性は？", options: ["茶色のみ", "青のみ", "茶色または青", "緑または青"], answer: "茶色または青" },
      { desc: "お母さんは茶色い目（BB）、お父さんは茶色い目（Bb）です。目の色の可能性は？", options: ["茶色のみ", "青のみ", "茶色または青", "緑または茶色"], answer: "茶色のみ" },
      { desc: "お母さんは緑の目（Gg）、お父さんは青い目（bb）です。目の色の可能性は？", options: ["緑のみ", "緑または青", "茶色または青", "青のみ"], answer: "緑または青" },
    ],
    neptune: {
      clues: [
        "フラフィは黒ではありません。",
        "カーリーは白でも黒でもありません。",
        "スポッティは最も若い（1歳）。",
        "ウーリーは粗い毛を持っています。",
        "白い羊は柔らかい毛を持っています。",
        "フラフィはスポッティより年上ですが、ウーリーより若いです。",
      ],
      sheep_names: ["フラフィ", "カーリー", "スポッティ", "ウーリー"],
      colors: { white: "白", black: "黒", gray: "灰色", brown: "茶色" },
      wools: { soft: "柔らかい", rough: "粗い", silky: "絹のような", thick: "厚い" },
      hint_answer: "フラフィ=白/柔らかい/2歳, カーリー=灰色/絹のような/3歳, スポッティ=茶色/厚い/1歳, ウーリー=黒/粗い/4歳",
    },
    venus: [
      {
        question: "この画像に隠れている動物は何ですか？",
        image: "/owl-camouflage.png",
        options: ["フクロウ", "ヘビ", "トカゲ", "カエル"],
        correct: "フクロウ",
      },
      {
        question: "この画像に隠れている動物は何ですか？",
        image: "/chameleon-camouflage.png",
        options: ["カメレオン", "ヘビ", "トカゲ", "カエル"],
        correct: "カメレオン",
      },
      {
        question: "この画像に隠れている動物は何ですか？",
        image: "/leaf-insect-camouflage.png",
        options: ["コノハムシ", "バッタ", "ナナフシ", "カマキリ"],
        correct: "コノハムシ",
      },
      {
        question: "この画像に隠れている動物は何ですか？",
        image: "/spider-camouflage.png",
        options: ["蜘蛛", "甲虫", "蛾", "カニ"],
        correct: "蜘蛛",
      },
    ],
    hints: {
      jupiter: {
        small: "選択肢をよく見て、明らかに間違っているものを消去してください。",
        big: "物理、生物、化学、コンピューターの主要な科学的概念を考えてください。",
        answer_prefix: "正解は：",
      },
      saturn: {
        small: "表を使って各パターンを文字と照合してください。",
        big_prefix: "この単語は次の文字で始まります：",
        answer_prefix: "翻訳された単語は：",
      },
      mars: {
        small: "原子番号（小さい数字）を考えてください。順番に並んでいます！",
        big_prefix: "最初の元素は",
        answer_prefix: "順序は：",
      },
      uranus: {
        small: "大文字（B）は優性、小文字（b）は劣性です。優性アレルが一つあれば十分です。",
        big: "2×2のパネット方格を描いてすべての組み合わせを確認してください。",
        answer_prefix: "正解は：",
      },
      earth: {
        small: "スペルを確認し、括弧()を忘れないでください。",
        big: "パス：前進2、右、前進2、左、前進2",
        answer_prefix: "このコードを使用してください：",
      },
      neptune: {
        small: "消去法を使ってください。カーリーが白でも黒でもなく、フラフィも黒でなければ、誰が黒ですか？",
        big: "スポッティ1歳。ウーリー4歳。フラフィ2歳。カーリー3歳。",
        answer: "フラフィ=白/柔らかい/2歳, カーリー=灰色/絹のような/3歳, スポッティ=茶色/厚い/1歳, ウーリー=黒/粗い/4歳",
      },
      venus: {
        small: "画像をよく見てください。動物は隠れていますが、見える場所にいます。",
        big: "形と質感に注目してください。目、脚、羽を探してみてください。",
        answer: "続けてみてください！動物はうまく擬態しています。",
      },
    },
  },
  it: {
    jupiter_questions: [
      { q: "Cosa significa CPU?", options: ["Unità di elaborazione centrale", "Unità personale di computer", "Infrastruttura di elaborazione centrale", "Nucleo di elaborazione centrale"], a: "Unità di elaborazione centrale" },
      { q: "Qual è la velocità approssimativa della luce?", options: ["300.000 km/s", "150.000 km/s", "1.000.000 km/s", "500.000 km/s"], a: "300.000 km/s" },
      { q: "Quale elemento ha numero atomico 1?", options: ["Elio", "Ossigeno", "Idrogeno", "Carbonio"], a: "Idrogeno" },
      { q: "Cosa significa DNA?", options: ["Acido desossiribonucleico", "Acido dinucleico", "Acido neutro desossiribosio", "Acido nucleico doppio"], a: "Acido desossiribonucleico" },
      { q: "Quale pianeta è il più grande?", options: ["Saturno", "Terra", "Giove", "Nettuno"], a: "Giove" },
      { q: "Cos'è la fotosintesi?", options: ["Processo usato dalle piante per produrre cibo", "Processo di divisione cellulare", "Processo di respirazione", "Processo di combustione dell'energia"], a: "Processo usato dalle piante per produrre cibo" },
      { q: "Qual è la prima legge di Newton?", options: ["F = ma", "Ogni azione ha una reazione uguale e contraria", "Un oggetto in moto rimane in moto", "La gravità attrae tutta la materia"], a: "Un oggetto in moto rimane in moto" },
      { q: "Cosa significa LED?", options: ["Diodo a emissione di luce", "Display a bassa energia", "Dispositivo di energia luminosa", "Emissione lineare"], a: "Diodo a emissione di luce" },
      { q: "Qual è la centrale energetica della cellula?", options: ["Nucleo", "Ribosoma", "Mitocondrio", "Apparato di Golgi"], a: "Mitocondrio" },
      { q: "Su cosa si basa il codice binario?", options: ["Base 10", "Base 2, uni e zeri", "Esadecimale", "Base 8"], a: "Base 2, uni e zeri" },
    ],
    uranus_scenarios: [
      { desc: "La mamma ha gli occhi azzurri (bb), il papà ha gli occhi marroni (Bb). Quali sono i possibili colori degli occhi del loro figlio?", options: ["solo marrone", "solo azzurro", "marrone o azzurro", "verde o azzurro"], answer: "marrone o azzurro" },
      { desc: "La mamma ha gli occhi marroni (BB), il papà ha gli occhi marroni (Bb). Quali sono i possibili colori degli occhi?", options: ["solo marrone", "solo azzurro", "marrone o azzurro", "verde o marrone"], answer: "solo marrone" },
      { desc: "La mamma ha gli occhi verdi (Gg), il papà ha gli occhi azzurri (bb). Quali sono i possibili colori degli occhi?", options: ["solo verde", "verde o azzurro", "marrone o azzurro", "solo azzurro"], answer: "verde o azzurro" },
    ],
    neptune: {
      clues: [
        "Fluffy non è nera.",
        "Curly non è bianca e non è nera.",
        "Spotty è la più giovane (1 anno).",
        "Woolly ha lana ruvida.",
        "La pecora bianca ha lana morbida.",
        "Fluffy è più vecchia di Spotty ma più giovane di Woolly.",
      ],
      sheep_names: ["Fluffy", "Curly", "Spotty", "Woolly"],
      colors: { white: "bianco", black: "nero", gray: "grigio", brown: "marrone" },
      wools: { soft: "morbida", rough: "ruvida", silky: "setosa", thick: "spessa" },
      hint_answer: "Fluffy=Bianco/Morbida/2anni, Curly=Grigio/Setosa/3anni, Spotty=Marrone/Spessa/1anno, Woolly=Nero/Ruvida/4anni",
    },
    venus: [
      {
        question: "Quale animale si nasconde in questa immagine?",
        image: "/owl-camouflage.png",
        options: ["Gufo", "Serpente", "Lucertola", "Rana"],
        correct: "Gufo",
      },
      {
        question: "Quale animale si nasconde in questa immagine?",
        image: "/chameleon-camouflage.png",
        options: ["Camaleonte", "Serpente", "Lucertola", "Rana"],
        correct: "Camaleonte",
      },
      {
        question: "Quale animale si nasconde in questa immagine?",
        image: "/leaf-insect-camouflage.png",
        options: ["Insetto-foglia", "Cavalletta", "Insetto-stecco", "Mantide religiosa"],
        correct: "Insetto-foglia",
      },
      {
        question: "Quale animale si nasconde in questa immagine?",
        image: "/spider-camouflage.png",
        options: ["Ragno", "Coleottero", "Falena", "Granchio"],
        correct: "Ragno",
      },
    ],
    hints: {
      jupiter: {
        small: "Guarda attentamente le opzioni ed elimina quelle ovviamente errate.",
        big: "Pensa ai concetti scientifici chiave: fisica, biologia, chimica e informatica.",
        answer_prefix: "La risposta corretta è:",
      },
      saturn: {
        small: "Usa la tabella per abbinare ogni schema a una lettera.",
        big_prefix: "La parola inizia con la lettera",
        answer_prefix: "La parola tradotta è:",
      },
      mars: {
        small: "Pensa ai numeri atomici (i piccoli numeri). Sono in ordine!",
        big_prefix: "Il primo elemento è",
        answer_prefix: "L'ordine è:",
      },
      uranus: {
        small: "Le maiuscole (B) sono dominanti, le minuscole (b) recessive. Basta un allele dominante.",
        big: "Disegna un quadrato di Punnett 2x2 per vedere tutte le combinazioni possibili.",
        answer_prefix: "La risposta corretta è:",
      },
      earth: {
        small: "Controlla l'ortografia e non dimenticare le parentesi ().",
        big: "Il percorso: Avanti 2, Destra, Avanti 2, Sinistra, Avanti 2",
        answer_prefix: "Usa esattamente questo codice:",
      },
      neptune: {
        small: "Usa l'eliminazione. Se Curly non è bianca o nera e Fluffy non è nera, chi deve essere nera?",
        big: "Spotty ha 1 anno. Woolly ha 4 anni. Fluffy deve averne 2. Curly ne ha 3.",
        answer: "Fluffy=Bianco/Morbida/2anni, Curly=Grigio/Setosa/3anni, Spotty=Marrone/Spessa/1anno, Woolly=Nero/Ruvida/4anni",
      },
      venus: {
        small: "Guarda attentamente l'immagine. L'animale si nasconde in bella vista.",
        big: "Presta attenzione alla forma e alla consistenza. Cerca occhi, zampe o ali.",
        answer: "Continua a provare! L'animale è ben mimetizzato.",
      },
    },
  },
  ru: {
    jupiter_questions: [
      { q: "Что означает аббревиатура CPU?", options: ["Центральный процессор", "Персональный компьютерный блок", "Инфраструктура обработки", "Ядро обработки"], a: "Центральный процессор" },
      { q: "Какова приблизительная скорость света?", options: ["300 000 км/с", "150 000 км/с", "1 000 000 км/с", "500 000 км/с"], a: "300 000 км/с" },
      { q: "Какой элемент имеет атомный номер 1?", options: ["Гелий", "Кислород", "Водород", "Углерод"], a: "Водород" },
      { q: "Что означает ДНК?", options: ["Дезоксирибонуклеиновая кислота", "Динуклеиновая кислота", "Нейтральная дезоксирибозная кислота", "Двойная нуклеиновая кислота"], a: "Дезоксирибонуклеиновая кислота" },
      { q: "Какая планета самая большая?", options: ["Сатурн", "Земля", "Юпитер", "Нептун"], a: "Юпитер" },
      { q: "Что такое фотосинтез?", options: ["Процесс, с помощью которого растения производят пищу", "Процесс деления клеток", "Процесс дыхания", "Процесс сжигания энергии"], a: "Процесс, с помощью которого растения производят пищу" },
      { q: "Каков первый закон Ньютона?", options: ["F = ma", "Каждое действие имеет равное и противоположное противодействие", "Тело в движении остаётся в движении", "Гравитация притягивает всю материю"], a: "Тело в движении остаётся в движении" },
      { q: "Что означает LED?", options: ["Светодиод", "Дисплей с низким энергопотреблением", "Устройство световой энергии", "Линейное излучение"], a: "Светодиод" },
      { q: "Что является электростанцией клетки?", options: ["Ядро", "Рибосома", "Митохондрия", "Аппарат Гольджи"], a: "Митохондрия" },
      { q: "На чём основан двоичный код?", options: ["Основание 10", "Основание 2, единицы и нули", "Шестнадцатеричная система", "Основание 8"], a: "Основание 2, единицы и нули" },
    ],
    uranus_scenarios: [
      { desc: "У мамы голубые глаза (bb), у папы карие глаза (Bb). Какие возможные цвета глаз у их ребёнка?", options: ["только карий", "только голубой", "карий или голубой", "зелёный или голубой"], answer: "карий или голубой" },
      { desc: "У мамы карие глаза (BB), у папы карие глаза (Bb). Какие возможные цвета глаз?", options: ["только карий", "только голубой", "карий или голубой", "зелёный или карий"], answer: "только карий" },
      { desc: "У мамы зелёные глаза (Gg), у папы голубые глаза (bb). Какие возможные цвета глаз?", options: ["только зелёный", "зелёный или голубой", "карий или голубой", "только голубой"], answer: "зелёный или голубой" },
    ],
    neptune: {
      clues: [
        "Флаффи не чёрная.",
        "Кёрли не белая и не чёрная.",
        "Спотти — самая молодая (1 год).",
        "У Вули грубая шерсть.",
        "У белой овцы мягкая шерсть.",
        "Флаффи старше Спотти, но моложе Вули.",
      ],
      sheep_names: ["Флаффи", "Кёрли", "Спотти", "Вули"],
      colors: { white: "белый", black: "чёрный", gray: "серый", brown: "коричневый" },
      wools: { soft: "мягкая", rough: "грубая", silky: "шелковистая", thick: "толстая" },
      hint_answer: "Флаффи=Белый/Мягкая/2, Кёрли=Серый/Шелковистая/3, Спотти=Коричневый/Толстая/1, Вули=Чёрный/Грубая/4",
    },
    venus: [
      {
        question: "Какое животное прячется на этом изображении?",
        image: "/owl-camouflage.png",
        options: ["Сова", "Змея", "Ящерица", "Лягушка"],
        correct: "Сова",
      },
      {
        question: "Какое животное прячется на этом изображении?",
        image: "/chameleon-camouflage.png",
        options: ["Хамелеон", "Змея", "Ящерица", "Лягушка"],
        correct: "Хамелеон",
      },
      {
        question: "Какое животное прячется на этом изображении?",
        image: "/leaf-insect-camouflage.png",
        options: ["Листовидка", "Кузнечик", "Палочник", "Богомол"],
        correct: "Листовидка",
      },
      {
        question: "Какое животное прячется на этом изображении?",
        image: "/spider-camouflage.png",
        options: ["Паук", "Жук", "Мотылёк", "Краб"],
        correct: "Паук",
      },
    ],
    hints: {
      jupiter: {
        small: "Внимательно посмотрите на варианты и исключите явно неправильные.",
        big: "Подумайте о ключевых научных концепциях: физике, биологии, химии и информатике.",
        answer_prefix: "Правильный ответ:",
      },
      saturn: {
        small: "Используйте таблицу, чтобы сопоставить каждый шаблон с буквой.",
        big_prefix: "Слово начинается с буквы",
        answer_prefix: "Переведённое слово:",
      },
      mars: {
        small: "Подумайте об атомных номерах (маленьких цифрах). Они идут по порядку!",
        big_prefix: "Первый элемент:",
        answer_prefix: "Порядок:",
      },
      uranus: {
        small: "Заглавные буквы (B) — доминантные, строчные (b) — рецессивные. Достаточно одного доминантного аллеля.",
        big: "Нарисуйте квадрат Пеннета 2x2, чтобы увидеть все возможные комбинации.",
        answer_prefix: "Правильный ответ:",
      },
      earth: {
        small: "Проверьте правописание и не забудьте скобки ().",
        big: "Путь: Вперёд 2, Право, Вперёд 2, Лево, Вперёд 2",
        answer_prefix: "Используйте этот точный код:",
      },
      neptune: {
        small: "Используйте исключение. Если Кёрли не белая и не чёрная, а Флаффи не чёрная — кто должен быть чёрным?",
        big: "Спотти 1 год. Вули 4 года. Флаффи 2 года. Кёрли 3 года.",
        answer: "Флаффи=Белый/Мягкая/2, Кёрли=Серый/Шелковистая/3, Спотти=Коричневый/Толстая/1, Вули=Чёрный/Грубая/4",
      },
      venus: {
        small: "Внимательно посмотрите на изображение. Животное прячется на видном месте.",
        big: "Обратите внимание на форму и текстуру. Ищите глаза, ноги или крылья.",
        answer: "Продолжайте попытки! Животное хорошо замаскировано.",
      },
    },
  },
};

export type GameContentLang = keyof typeof gameContent;

export function getGameContent(language: string) {
  return (gameContent as Record<string, typeof gameContent.en>)[language] ?? gameContent.en;
}

export const sheepKeys = ["Fluffy", "Curly", "Spotty", "Woolly"] as const;
export const colorKeys = ["white", "black", "gray", "brown"] as const;
export const woolKeys = ["soft", "rough", "silky", "thick"] as const;
export const ageKeys = ["1", "2", "3", "4"] as const;
