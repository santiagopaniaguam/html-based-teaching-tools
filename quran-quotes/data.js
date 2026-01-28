// Comprehensive Quran verses database
// This is an expanded collection of meaningful verses from across the Quran
const quranData = [
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 1,
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 2,
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "All praise is due to Allah, Lord of the worlds."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 255,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
        translation: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 286,
        arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        translation: "Allah does not burden a soul beyond that it can bear."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 159,
        arabic: "فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ",
        translation: "So pardon them and ask forgiveness for them and consult them in the matter."
    },
    {
        surah: "An-Nisa",
        surahNumber: 4,
        ayah: 135,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ",
        translation: "O you who have believed, be persistently standing firm in justice, witnesses for Allah."
    },
    {
        surah: "Al-Ma'idah",
        surahNumber: 5,
        ayah: 2,
        arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ",
        translation: "And cooperate in righteousness and piety, but do not cooperate in sin and aggression."
    },
    {
        surah: "Al-An'am",
        surahNumber: 6,
        ayah: 162,
        arabic: "قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "Say: Indeed, my prayer, my sacrifice, my living and my dying are for Allah, Lord of the worlds."
    },
    {
        surah: "Al-A'raf",
        surahNumber: 7,
        ayah: 180,
        arabic: "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا",
        translation: "And to Allah belong the best names, so invoke Him by them."
    },
    {
        surah: "At-Tawbah",
        surahNumber: 9,
        ayah: 51,
        arabic: "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا",
        translation: "Say: Never will we be struck except by what Allah has decreed for us."
    },
    {
        surah: "Ar-Ra'd",
        surahNumber: 13,
        ayah: 28,
        arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        translation: "Unquestionably, by the remembrance of Allah hearts are assured."
    },
    {
        surah: "Ibrahim",
        surahNumber: 14,
        ayah: 7,
        arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        translation: "If you are grateful, I will surely increase you in favor."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 23,
        arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
        translation: "And your Lord has decreed that you not worship except Him, and to parents, good treatment."
    },
    {
        surah: "Al-Kahf",
        surahNumber: 18,
        ayah: 29,
        arabic: "وَقُلِ الْحَقُّ مِن رَّبِّكُمْ فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ",
        translation: "And say: The truth is from your Lord, so whoever wills - let him believe; and whoever wills - let him disbelieve."
    },
    {
        surah: "Maryam",
        surahNumber: 19,
        ayah: 96,
        arabic: "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ سَيَجْعَلُ لَهُمُ الرَّحْمَٰنُ وُدًّا",
        translation: "Indeed, those who have believed and done righteous deeds - the Most Merciful will appoint for them affection."
    },
    {
        surah: "Ta-Ha",
        surahNumber: 20,
        ayah: 14,
        arabic: "إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
        translation: "Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance."
    },
    {
        surah: "Al-Anbiya",
        surahNumber: 21,
        ayah: 107,
        arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
        translation: "And We have not sent you, [O Muhammad], except as a mercy to the worlds."
    },
    {
        surah: "Al-Mu'minun",
        surahNumber: 23,
        ayah: 118,
        arabic: "وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ",
        translation: "And say: My Lord, forgive and have mercy, and You are the best of the merciful."
    },
    {
        surah: "An-Nur",
        surahNumber: 24,
        ayah: 35,
        arabic: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ",
        translation: "Allah is the Light of the heavens and the earth."
    },
    {
        surah: "Al-Furqan",
        surahNumber: 25,
        ayah: 63,
        arabic: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا",
        translation: "And the servants of the Most Merciful are those who walk upon the earth easily."
    },
    {
        surah: "Ash-Shu'ara",
        surahNumber: 26,
        ayah: 89,
        arabic: "إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ",
        translation: "Except he who comes to Allah with a sound heart."
    },
    {
        surah: "Al-Ankabut",
        surahNumber: 29,
        ayah: 69,
        arabic: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا",
        translation: "And those who strive for Us - We will surely guide them to Our ways."
    },
    {
        surah: "Luqman",
        surahNumber: 31,
        ayah: 19,
        arabic: "وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِن صَوْتِكَ",
        translation: "And be moderate in your pace and lower your voice."
    },
    {
        surah: "Al-Ahzab",
        surahNumber: 33,
        ayah: 41,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا",
        translation: "O you who have believed, remember Allah with much remembrance."
    },
    {
        surah: "Fatir",
        surahNumber: 35,
        ayah: 3,
        arabic: "يَا أَيُّهَا النَّاسُ اذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ",
        translation: "O mankind, remember the favor of Allah upon you."
    },
    {
        surah: "Ya-Sin",
        surahNumber: 36,
        ayah: 82,
        arabic: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ",
        translation: "His command is only when He intends a thing that He says to it: Be, and it is."
    },
    {
        surah: "Az-Zumar",
        surahNumber: 39,
        ayah: 53,
        arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
        translation: "Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah."
    },
    {
        surah: "Fussilat",
        surahNumber: 41,
        ayah: 34,
        arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ",
        translation: "And not equal are the good deed and the bad. Repel [evil] by that which is better."
    },
    {
        surah: "Ash-Shura",
        surahNumber: 42,
        ayah: 30,
        arabic: "وَمَا أَصَابَكُم مِّن مُّصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ وَيَعْفُو عَن كَثِيرٍ",
        translation: "And whatever strikes you of disaster - it is for what your hands have earned; but He pardons much."
    },
    {
        surah: "Al-Hujurat",
        surahNumber: 49,
        ayah: 13,
        arabic: "إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ",
        translation: "Indeed, the most noble of you in the sight of Allah is the most righteous of you."
    },
    {
        surah: "Adh-Dhariyat",
        surahNumber: 51,
        ayah: 56,
        arabic: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",
        translation: "And I did not create the jinn and mankind except to worship Me."
    },
    {
        surah: "Ar-Rahman",
        surahNumber: 55,
        ayah: 13,
        arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
        translation: "So which of the favors of your Lord would you deny?"
    },
    {
        surah: "Al-Hadid",
        surahNumber: 57,
        ayah: 20,
        arabic: "اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا لَعِبٌ وَلَهْوٌ وَزِينَةٌ",
        translation: "Know that the life of this world is but amusement and diversion and adornment."
    },
    {
        surah: "Al-Hashr",
        surahNumber: 59,
        ayah: 7,
        arabic: "وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا",
        translation: "And whatever the Messenger has given you - take; and what he has forbidden you - refrain from."
    },
    {
        surah: "Al-Jumu'ah",
        surahNumber: 62,
        ayah: 10,
        arabic: "فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ",
        translation: "And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah."
    },
    {
        surah: "At-Taghabun",
        surahNumber: 64,
        ayah: 11,
        arabic: "مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ",
        translation: "No disaster strikes except by permission of Allah."
    },
    {
        surah: "Al-Mulk",
        surahNumber: 67,
        ayah: 2,
        arabic: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا",
        translation: "Who created death and life to test you as to which of you is best in deed."
    },
    {
        surah: "Al-Qalam",
        surahNumber: 68,
        ayah: 4,
        arabic: "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ",
        translation: "And indeed, you are of a great moral character."
    },
    {
        surah: "Al-Insan",
        surahNumber: 76,
        ayah: 3,
        arabic: "إِنَّا هَدَيْنَاهُ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا",
        translation: "Indeed, We guided him to the way, be he grateful or be he ungrateful."
    },
    {
        surah: "Al-A'la",
        surahNumber: 87,
        ayah: 14,
        arabic: "قَدْ أَفْلَحَ مَن تَزَكَّىٰ",
        translation: "He has certainly succeeded who purifies himself."
    },
    {
        surah: "Ash-Sharh",
        surahNumber: 94,
        ayah: 5,
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "For indeed, with hardship will be ease."
    },
    {
        surah: "Ash-Sharh",
        surahNumber: 94,
        ayah: 6,
        arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "Indeed, with hardship will be ease."
    },
    {
        surah: "At-Tin",
        surahNumber: 95,
        ayah: 4,
        arabic: "لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ",
        translation: "We have certainly created man in the best of stature."
    },
    {
        surah: "Al-Asr",
        surahNumber: 103,
        ayah: 1,
        arabic: "وَالْعَصْرِ",
        translation: "By time."
    },
    {
        surah: "Al-Asr",
        surahNumber: 103,
        ayah: 2,
        arabic: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ",
        translation: "Indeed, mankind is in loss."
    },
    {
        surah: "Al-Asr",
        surahNumber: 103,
        ayah: 3,
        arabic: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
        translation: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience."
    },
    {
        surah: "Al-Kafirun",
        surahNumber: 109,
        ayah: 6,
        arabic: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ",
        translation: "For you is your religion, and for me is my religion."
    },
    {
        surah: "Al-Ikhlas",
        surahNumber: 112,
        ayah: 1,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        translation: "Say: He is Allah, the One."
    },
    {
        surah: "Al-Ikhlas",
        surahNumber: 112,
        ayah: 2,
        arabic: "اللَّهُ الصَّمَدُ",
        translation: "Allah, the Eternal Refuge."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 3,
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "The Entirely Merciful, the Especially Merciful."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 4,
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        translation: "Sovereign of the Day of Recompense."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 5,
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        translation: "It is You we worship and You we ask for help."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 6,
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        translation: "Guide us to the straight path."
    },
    {
        surah: "Al-Fatiha",
        surahNumber: 1,
        ayah: 7,
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        translation: "The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 2,
        arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ",
        translation: "This is the Book about which there is no doubt, a guidance for those conscious of Allah."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 3,
        arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
        translation: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 21,
        arabic: "يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ",
        translation: "O mankind, worship your Lord."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 45,
        arabic: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ",
        translation: "And seek help through patience and prayer."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 152,
        arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
        translation: "So remember Me; I will remember you. And be grateful to Me and do not deny Me."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 153,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        translation: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 155,
        arabic: "وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ",
        translation: "And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 156,
        arabic: "الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
        translation: "Who, when disaster strikes them, say: Indeed we belong to Allah, and indeed to Him we will return."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 177,
        arabic: "لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ",
        translation: "Righteousness is not that you turn your faces toward the east or the west."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 186,
        arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        translation: "And when My servants ask you concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 195,
        arabic: "وَأَنفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ",
        translation: "And spend in the way of Allah and do not throw yourselves into destruction."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 216,
        arabic: "وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ",
        translation: "But perhaps you hate a thing and it is good for you."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 233,
        arabic: "لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَّهُ بِوَلَدِهِ",
        translation: "No mother should be harmed through her child, and no father through his child."
    },
    {
        surah: "Al-Baqarah",
        surahNumber: 2,
        ayah: 267,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِن طَيِّبَاتِ مَا كَسَبْتُمْ",
        translation: "O you who have believed, spend from the good things which you have earned."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 7,
        arabic: "وَمَا يَعْلَمُ تَأْوِيلَهُ إِلَّا اللَّهُ وَالرَّاسِخُونَ فِي الْعِلْمِ",
        translation: "And no one knows its interpretation except Allah and those firm in knowledge."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 31,
        arabic: "قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ",
        translation: "Say: If you should love Allah, then follow me, so Allah will love you."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 54,
        arabic: "وَمَكَرُوا وَمَكَرَ اللَّهُ وَاللَّهُ خَيْرُ الْمَاكِرِينَ",
        translation: "And they planned, but Allah planned. And Allah is the best of planners."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 104,
        arabic: "وَلْتَكُن مِّنكُمْ أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ",
        translation: "And let there be arising from you a nation inviting to all that is good."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 134,
        arabic: "الَّذِينَ يُنفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
        translation: "Who spend in prosperity and adversity and who restrain anger and who pardon the people."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 190,
        arabic: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ",
        translation: "Indeed, in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding."
    },
    {
        surah: "Al-Imran",
        surahNumber: 3,
        ayah: 191,
        arabic: "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ",
        translation: "Who remember Allah while standing or sitting or lying on their sides."
    },
    {
        surah: "An-Nisa",
        surahNumber: 4,
        ayah: 1,
        arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ",
        translation: "O mankind, fear your Lord, who created you from one soul."
    },
    {
        surah: "An-Nisa",
        surahNumber: 4,
        ayah: 36,
        arabic: "وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا",
        translation: "Worship Allah and associate nothing with Him, and to parents do good."
    },
    {
        surah: "An-Nisa",
        surahNumber: 4,
        ayah: 58,
        arabic: "إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا",
        translation: "Indeed, Allah commands you to render trusts to whom they are due."
    },
    {
        surah: "An-Nisa",
        surahNumber: 4,
        ayah: 114,
        arabic: "لَّا خَيْرَ فِي كَثِيرٍ مِّن نَّجْوَاهُمْ إِلَّا مَنْ أَمَرَ بِصَدَقَةٍ أَوْ مَعْرُوفٍ",
        translation: "No good is there in much of their private conversation, except for those who enjoin charity or that which is right."
    },
    {
        surah: "Al-Ma'idah",
        surahNumber: 5,
        ayah: 8,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ",
        translation: "O you who have believed, be persistently standing firm for Allah, witnesses in justice."
    },
    {
        surah: "Al-Ma'idah",
        surahNumber: 5,
        ayah: 35,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَابْتَغُوا إِلَيْهِ الْوَسِيلَةَ",
        translation: "O you who have believed, fear Allah and seek the means of nearness to Him."
    },
    {
        surah: "Al-Ma'idah",
        surahNumber: 5,
        ayah: 90,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ",
        translation: "O you who have believed, indeed, intoxicants, gambling, stone alters and divining arrows are but defilement from the work of Satan."
    },
    {
        surah: "Al-An'am",
        surahNumber: 6,
        ayah: 54,
        arabic: "وَإِذَا جَاءَكَ الَّذِينَ يُؤْمِنُونَ بِآيَاتِنَا فَقُلْ سَلَامٌ عَلَيْكُمْ",
        translation: "And when those come to you who believe in Our verses, say: Peace be upon you."
    },
    {
        surah: "Al-An'am",
        surahNumber: 6,
        ayah: 151,
        arabic: "قُلْ تَعَالَوْا أَتْلُ مَا حَرَّمَ رَبُّكُمْ عَلَيْكُمْ أَلَّا تُشْرِكُوا بِهِ شَيْئًا",
        translation: "Say: Come, I will recite what your Lord has prohibited to you. That you not associate anything with Him."
    },
    {
        surah: "Al-A'raf",
        surahNumber: 7,
        ayah: 31,
        arabic: "يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا",
        translation: "O children of Adam, take your adornment at every place of prayer, and eat and drink, but be not excessive."
    },
    {
        surah: "Al-A'raf",
        surahNumber: 7,
        ayah: 55,
        arabic: "ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً إِنَّهُ لَا يُحِبُّ الْمُعْتَدِينَ",
        translation: "Call upon your Lord in humility and privately; indeed, He does not like transgressors."
    },
    {
        surah: "Al-A'raf",
        surahNumber: 7,
        ayah: 56,
        arabic: "وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا",
        translation: "And cause not corruption upon the earth after its reformation."
    },
    {
        surah: "Al-A'raf",
        surahNumber: 7,
        ayah: 199,
        arabic: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ",
        translation: "Take what is given freely, enjoin what is good, and turn away from the ignorant."
    },
    {
        surah: "Al-Anfal",
        surahNumber: 8,
        ayah: 29,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَتَّقُوا اللَّهَ يَجْعَل لَّكُمْ فُرْقَانًا",
        translation: "O you who have believed, if you fear Allah, He will grant you a criterion."
    },
    {
        surah: "At-Tawbah",
        surahNumber: 9,
        ayah: 40,
        arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
        translation: "Do not grieve; indeed Allah is with us."
    },
    {
        surah: "Yunus",
        surahNumber: 10,
        ayah: 62,
        arabic: "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
        translation: "Unquestionably, for the allies of Allah there will be no fear concerning them, nor will they grieve."
    },
    {
        surah: "Hud",
        surahNumber: 11,
        ayah: 114,
        arabic: "وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ",
        translation: "And establish prayer at the two ends of the day and at the approach of the night. Indeed, good deeds do away with misdeeds."
    },
    {
        surah: "Yusuf",
        surahNumber: 12,
        ayah: 87,
        arabic: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
        translation: "And despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people."
    },
    {
        surah: "Ar-Ra'd",
        surahNumber: 13,
        ayah: 11,
        arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ",
        translation: "Indeed, Allah will not change the condition of a people until they change what is in themselves."
    },
    {
        surah: "Ibrahim",
        surahNumber: 14,
        ayah: 34,
        arabic: "وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا",
        translation: "And if you should count the favors of Allah, you could not enumerate them."
    },
    {
        surah: "Al-Hijr",
        surahNumber: 15,
        ayah: 99,
        arabic: "وَاعْبُدْ رَبَّكَ حَتَّىٰ يَأْتِيَكَ الْيَقِينُ",
        translation: "And worship your Lord until there comes to you the certainty."
    },
    {
        surah: "An-Nahl",
        surahNumber: 16,
        ayah: 90,
        arabic: "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ",
        translation: "Indeed, Allah orders justice and good conduct and giving to relatives."
    },
    {
        surah: "An-Nahl",
        surahNumber: 16,
        ayah: 97,
        arabic: "مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً",
        translation: "Whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life."
    },
    {
        surah: "An-Nahl",
        surahNumber: 16,
        ayah: 125,
        arabic: "ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ",
        translation: "Invite to the way of your Lord with wisdom and good instruction."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 7,
        arabic: "إِنْ أَحْسَنتُمْ أَحْسَنتُمْ لِأَنفُسِكُمْ وَإِنْ أَسَأْتُمْ فَلَهَا",
        translation: "If you do good, you do good for yourselves; and if you do evil, you do it to yourselves."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 24,
        arabic: "وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
        translation: "And say: My Lord, have mercy upon them as they brought me up when I was small."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 26,
        arabic: "وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ",
        translation: "And give the relative his right, and also the poor and the traveler."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 36,
        arabic: "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ",
        translation: "And do not pursue that of which you have no knowledge."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 53,
        arabic: "وَقُل لِّعِبَادِي يَقُولُوا الَّتِي هِيَ أَحْسَنُ",
        translation: "And tell My servants to say that which is best."
    },
    {
        surah: "Al-Isra",
        surahNumber: 17,
        ayah: 80,
        arabic: "وَقُل رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ",
        translation: "And say: My Lord, cause me to enter a sound entrance and to exit a sound exit."
    },
    {
        surah: "Al-Kahf",
        surahNumber: 18,
        ayah: 10,
        arabic: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً",
        translation: "When the youths retreated to the cave and said: Our Lord, grant us from Yourself mercy."
    },
    {
        surah: "Al-Kahf",
        surahNumber: 18,
        ayah: 28,
        arabic: "وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ",
        translation: "And keep yourself patient with those who call upon their Lord in the morning and the evening, seeking His countenance."
    },
    {
        surah: "Al-Kahf",
        surahNumber: 18,
        ayah: 46,
        arabic: "الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ",
        translation: "Wealth and children are the adornment of worldly life. But the enduring good deeds are better."
    },
    {
        surah: "Taha",
        surahNumber: 20,
        ayah: 25,
        arabic: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي",
        translation: "Moses said: My Lord, expand for me my breast."
    },
    {
        surah: "Taha",
        surahNumber: 20,
        ayah: 46,
        arabic: "قَالَ لَا تَخَافَا إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ",
        translation: "Allah said: Fear not. Indeed, I am with you both; I hear and I see."
    },
    {
        surah: "Taha",
        surahNumber: 20,
        ayah: 130,
        arabic: "فَاصْبِرْ عَلَىٰ مَا يَقُولُونَ وَسَبِّحْ بِحَمْدِ رَبِّكَ",
        translation: "So be patient over what they say and exalt with praise of your Lord."
    },
    {
        surah: "Al-Anbiya",
        surahNumber: 21,
        ayah: 87,
        arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
        translation: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."
    },
    {
        surah: "Al-Hajj",
        surahNumber: 22,
        ayah: 77,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا وَاعْبُدُوا رَبَّكُمْ وَافْعَلُوا الْخَيْرَ",
        translation: "O you who have believed, bow and prostrate and worship your Lord and do good."
    },
    {
        surah: "Al-Mu'minun",
        surahNumber: 23,
        ayah: 1,
        arabic: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ",
        translation: "Certainly will the believers have succeeded."
    },
    {
        surah: "An-Nur",
        surahNumber: 24,
        ayah: 21,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ",
        translation: "O you who have believed, do not follow the footsteps of Satan."
    },
    {
        surah: "Al-Furqan",
        surahNumber: 25,
        ayah: 67,
        arabic: "وَالَّذِينَ إِذَا أَنفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا",
        translation: "And those who, when they spend, do so not excessively or sparingly but are ever, between that, justly moderate."
    },
    {
        surah: "Al-Furqan",
        surahNumber: 25,
        ayah: 74,
        arabic: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
        translation: "And those who say: Our Lord, grant us from among our wives and offspring comfort to our eyes."
    },
    {
        surah: "Ash-Shu'ara",
        surahNumber: 26,
        ayah: 80,
        arabic: "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
        translation: "And when I am ill, it is He who cures me."
    },
    {
        surah: "An-Naml",
        surahNumber: 27,
        ayah: 62,
        arabic: "أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ",
        translation: "Is He not best who responds to the desperate one when he calls upon Him and removes evil."
    },
    {
        surah: "Al-Qasas",
        surahNumber: 28,
        ayah: 77,
        arabic: "وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا",
        translation: "But seek, through that which Allah has given you, the home of the Hereafter; and do not forget your share of the world."
    },
    {
        surah: "Al-Qasas",
        surahNumber: 28,
        ayah: 88,
        arabic: "وَلَا تَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ لَا إِلَٰهَ إِلَّا هُوَ",
        translation: "And do not invoke with Allah another deity. There is no deity except Him."
    },
    {
        surah: "Al-Ankabut",
        surahNumber: 29,
        ayah: 2,
        arabic: "أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ",
        translation: "Do the people think that they will be left to say: We believe, and they will not be tried?"
    },
    {
        surah: "Ar-Rum",
        surahNumber: 30,
        ayah: 21,
        arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
        translation: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy."
    },
    {
        surah: "Luqman",
        surahNumber: 31,
        ayah: 14,
        arabic: "أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ",
        translation: "Be grateful to Me and to your parents; to Me is the final destination."
    },
    {
        surah: "Luqman",
        surahNumber: 31,
        ayah: 17,
        arabic: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ",
        translation: "O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you."
    },
    {
        surah: "As-Sajdah",
        surahNumber: 32,
        ayah: 17,
        arabic: "فَلَا تَعْلَمُ نَفْسٌ مَّا أُخْفِيَ لَهُم مِّن قُرَّةِ أَعْيُنٍ",
        translation: "And no soul knows what has been hidden for them of comfort for eyes."
    },
    {
        surah: "Al-Ahzab",
        surahNumber: 33,
        ayah: 35,
        arabic: "إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
        translation: "Indeed, the Muslim men and Muslim women, the believing men and believing women."
    },
    {
        surah: "Al-Ahzab",
        surahNumber: 33,
        ayah: 56,
        arabic: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ",
        translation: "Indeed, Allah confers blessing upon the Prophet, and His angels ask Him to do so."
    },
    {
        surah: "Saba",
        surahNumber: 34,
        ayah: 39,
        arabic: "قُلْ إِنَّ رَبِّي يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ مِنْ عِبَادِهِ وَيَقْدِرُ لَهُ",
        translation: "Say: Indeed, my Lord extends provision for whom He wills of His servants and restricts it for him."
    },
    {
        surah: "Fatir",
        surahNumber: 35,
        ayah: 2,
        arabic: "مَّا يَفْتَحِ اللَّهُ لِلنَّاسِ مِن رَّحْمَةٍ فَلَا مُمْسِكَ لَهَا",
        translation: "Whatever Allah grants to people of mercy - none can withhold it."
    },
    {
        surah: "Ya-Sin",
        surahNumber: 36,
        ayah: 40,
        arabic: "لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ",
        translation: "It is not allowable for the sun to reach the moon, nor does the night overtake the day."
    },
    {
        surah: "Az-Zumar",
        surahNumber: 39,
        ayah: 10,
        arabic: "قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا رَبَّكُمْ لِلَّذِينَ أَحْسَنُوا فِي هَٰذِهِ الدُّنْيَا حَسَنَةٌ",
        translation: "Say: O My servants who have believed, fear your Lord. For those who do good in this world is good."
    },
    {
        surah: "Ghafir",
        surahNumber: 40,
        ayah: 60,
        arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
        translation: "And your Lord says: Call upon Me; I will respond to you."
    },
    {
        surah: "Fussilat",
        surahNumber: 41,
        ayah: 33,
        arabic: "وَمَنْ أَحْسَنُ قَوْلًا مِّمَّن دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا",
        translation: "And who is better in speech than one who invites to Allah and does righteousness."
    },
    {
        surah: "Ash-Shura",
        surahNumber: 42,
        ayah: 38,
        arabic: "وَالَّذِينَ اسْتَجَابُوا لِرَبِّهِمْ وَأَقَامُوا الصَّلَاةَ وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ",
        translation: "And those who have responded to their lord and established prayer and whose affair is consultation among themselves."
    },
    {
        surah: "Az-Zukhruf",
        surahNumber: 43,
        ayah: 36,
        arabic: "وَمَن يَعْشُ عَن ذِكْرِ الرَّحْمَٰنِ نُقَيِّضْ لَهُ شَيْطَانًا فَهُوَ لَهُ قَرِينٌ",
        translation: "And whoever is blinded from remembrance of the Most Merciful - We appoint for him a devil, and he is to him a companion."
    },
    {
        surah: "Muhammad",
        surahNumber: 47,
        ayah: 7,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَنصُرُوا اللَّهَ يَنصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ",
        translation: "O you who have believed, if you support Allah, He will support you and plant firmly your feet."
    },
    {
        surah: "Al-Hujurat",
        surahNumber: 49,
        ayah: 10,
        arabic: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ",
        translation: "The believers are but brothers, so make settlement between your brothers."
    },
    {
        surah: "Al-Hujurat",
        surahNumber: 49,
        ayah: 12,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ",
        translation: "O you who have believed, avoid much assumption. Indeed, some assumption is sin."
    },
    {
        surah: "Qaf",
        surahNumber: 50,
        ayah: 16,
        arabic: "وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
        translation: "And We have already created man and know what his soul whispers to him, and We are closer to him than his jugular vein."
    },
    {
        surah: "Adh-Dhariyat",
        surahNumber: 51,
        ayah: 50,
        arabic: "فَفِرُّوا إِلَى اللَّهِ إِنِّي لَكُم مِّنْهُ نَذِيرٌ مُّبِينٌ",
        translation: "So flee to Allah. Indeed, I am to you from Him a clear warner."
    },
    {
        surah: "At-Tur",
        surahNumber: 52,
        ayah: 48,
        arabic: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا",
        translation: "And be patient for the decision of your Lord, for indeed, you are in Our eyes."
    },
    {
        surah: "An-Najm",
        surahNumber: 53,
        ayah: 39,
        arabic: "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ",
        translation: "And that there is not for man except that for which he strives."
    },
    {
        surah: "Al-Qamar",
        surahNumber: 54,
        ayah: 17,
        arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
        translation: "And We have certainly made the Quran easy for remembrance, so is there any who will remember?"
    },
    {
        surah: "Ar-Rahman",
        surahNumber: 55,
        ayah: 1,
        arabic: "الرَّحْمَٰنُ",
        translation: "The Most Merciful."
    },
    {
        surah: "Al-Waqi'ah",
        surahNumber: 56,
        ayah: 79,
        arabic: "لَّا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ",
        translation: "None touch it except the purified."
    },
    {
        surah: "Al-Hadid",
        surahNumber: 57,
        ayah: 3,
        arabic: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ",
        translation: "He is the First and the Last, the Ascendant and the Intimate, and He is, of all things, Knowing."
    },
    {
        surah: "Al-Hadid",
        surahNumber: 57,
        ayah: 23,
        arabic: "لِّكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ",
        translation: "In order that you not despair over what has eluded you and not exult over what He has given you."
    },
    {
        surah: "Al-Mujadila",
        surahNumber: 58,
        ayah: 11,
        arabic: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
        translation: "Allah will raise those who have believed among you and those who were given knowledge, by degrees."
    },
    {
        surah: "Al-Hashr",
        surahNumber: 59,
        ayah: 18,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ",
        translation: "O you who have believed, fear Allah. And let every soul look to what it has put forth for tomorrow."
    },
    {
        surah: "Al-Mumtahina",
        surahNumber: 60,
        ayah: 8,
        arabic: "لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ",
        translation: "Allah does not forbid you from those who do not fight you because of religion."
    },
    {
        surah: "As-Saff",
        surahNumber: 61,
        ayah: 13,
        arabic: "وَأُخْرَىٰ تُحِبُّونَهَا نَصْرٌ مِّنَ اللَّهِ وَفَتْحٌ قَرِيبٌ",
        translation: "And you will have another favor that you love - victory from Allah and an imminent conquest."
    },
    {
        surah: "Al-Jumu'ah",
        surahNumber: 62,
        ayah: 9,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ",
        translation: "O you who have believed, when the call is made for prayer on the day of Jumu'ah, then proceed to the remembrance of Allah."
    },
    {
        surah: "At-Taghabun",
        surahNumber: 64,
        ayah: 15,
        arabic: "إِنَّمَا أَمْوَالُكُمْ وَأَوْلَادُكُمْ فِتْنَةٌ وَاللَّهُ عِندَهُ أَجْرٌ عَظِيمٌ",
        translation: "Your wealth and your children are but a trial, and Allah has with Him a great reward."
    },
    {
        surah: "At-Talaq",
        surahNumber: 65,
        ayah: 3,
        arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        translation: "And whoever relies upon Allah - then He is sufficient for him."
    },
    {
        surah: "At-Tahrim",
        surahNumber: 66,
        ayah: 8,
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَّصُوحًا",
        translation: "O you who have believed, repent to Allah with sincere repentance."
    },
    {
        surah: "Al-Qalam",
        surahNumber: 68,
        ayah: 51,
        arabic: "وَإِن يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ",
        translation: "And indeed, those who disbelieve would almost make you slip with their eyes."
    },
    {
        surah: "Al-Ma'arij",
        surahNumber: 70,
        ayah: 19,
        arabic: "إِنَّ الْإِنسَانَ خُلِقَ هَلُوعًا",
        translation: "Indeed, mankind was created anxious."
    },
    {
        surah: "Nuh",
        surahNumber: 71,
        ayah: 10,
        arabic: "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا",
        translation: "And said: Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver."
    },
    {
        surah: "Al-Qiyamah",
        surahNumber: 75,
        ayah: 2,
        arabic: "وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ",
        translation: "And I swear by the reproaching soul."
    },
    {
        surah: "Al-Insan",
        surahNumber: 76,
        ayah: 2,
        arabic: "إِنَّا خَلَقْنَا الْإِنسَانَ مِن نُّطْفَةٍ أَمْشَاجٍ نَّبْتَلِيهِ",
        translation: "Indeed, We created man from a sperm-drop mixture that We may try him."
    },
    {
        surah: "Al-Balad",
        surahNumber: 90,
        ayah: 4,
        arabic: "لَقَدْ خَلَقْنَا الْإِنسَانَ فِي كَبَدٍ",
        translation: "We have certainly created man into hardship."
    },
    {
        surah: "Ash-Shams",
        surahNumber: 91,
        ayah: 9,
        arabic: "قَدْ أَفْلَحَ مَن زَكَّاهَا",
        translation: "He has succeeded who purifies it."
    },
    {
        surah: "Al-Lail",
        surahNumber: 92,
        ayah: 4,
        arabic: "إِنَّ سَعْيَكُمْ لَشَتَّىٰ",
        translation: "Indeed, your efforts are diverse."
    },
    {
        surah: "Ad-Duha",
        surahNumber: 93,
        ayah: 4,
        arabic: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ",
        translation: "And the Hereafter is better for you than the first life."
    },
    {
        surah: "Ad-Duha",
        surahNumber: 93,
        ayah: 5,
        arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        translation: "And your Lord is going to give you, and you will be satisfied."
    },
    {
        surah: "Ad-Duha",
        surahNumber: 93,
        ayah: 11,
        arabic: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
        translation: "But as for the favor of your Lord, report it."
    },
    {
        surah: "Al-Bayyinah",
        surahNumber: 98,
        ayah: 5,
        arabic: "وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ",
        translation: "And they were not commanded except to worship Allah, being sincere to Him in religion."
    },
    {
        surah: "Al-Zalzalah",
        surahNumber: 99,
        ayah: 7,
        arabic: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ",
        translation: "So whoever does an atom's weight of good will see it."
    },
    {
        surah: "Al-Zalzalah",
        surahNumber: 99,
        ayah: 8,
        arabic: "وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ",
        translation: "And whoever does an atom's weight of evil will see it."
    },
    {
        surah: "Al-Adiyat",
        surahNumber: 100,
        ayah: 6,
        arabic: "إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ",
        translation: "Indeed mankind, to his Lord, is ungrateful."
    },
    {
        surah: "Al-Qari'ah",
        surahNumber: 101,
        ayah: 1,
        arabic: "الْقَارِعَةُ",
        translation: "The Striking Calamity."
    },
    {
        surah: "At-Takathur",
        surahNumber: 102,
        ayah: 1,
        arabic: "أَلْهَاكُمُ التَّكَاثُرُ",
        translation: "Competition in worldly increase diverts you."
    },
    {
        surah: "Al-Maun",
        surahNumber: 107,
        ayah: 1,
        arabic: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ",
        translation: "Have you seen the one who denies the Recompense?"
    },
    {
        surah: "Al-Kawthar",
        surahNumber: 108,
        ayah: 2,
        arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        translation: "So pray to your Lord and sacrifice."
    },
    {
        surah: "An-Nasr",
        surahNumber: 110,
        ayah: 3,
        arabic: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا",
        translation: "Then exalt Him with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance."
    },
    {
        surah: "Al-Ikhlas",
        surahNumber: 112,
        ayah: 3,
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        translation: "He neither begets nor is born."
    },
    {
        surah: "Al-Ikhlas",
        surahNumber: 112,
        ayah: 4,
        arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        translation: "Nor is there to Him any equivalent."
    },
    {
        surah: "Al-Falaq",
        surahNumber: 113,
        ayah: 1,
        arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
        translation: "Say: I seek refuge in the Lord of daybreak."
    },
    {
        surah: "An-Nas",
        surahNumber: 114,
        ayah: 1,
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        translation: "Say: I seek refuge in the Lord of mankind."
    }
];
