// Bible verses organized by book
const bibleVerses = {
    "Genesis": [
        { number: "1:1", text: "In the beginning God created the heaven and the earth." },
        { number: "1:2", text: "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters." },
        { number: "1:3", text: "And God said, Let there be light: and there was light." },
        { number: "1:27", text: "So God created man in his own image, in the image of God created he him; male and female created he them." },
        { number: "2:18", text: "And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him." },
        { number: "12:1", text: "Now the LORD had said unto Abram, Get thee out of thy country, and from thy kindred, and from thy father's house, unto a land that I will shew thee:" },
        { number: "50:20", text: "But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive." }
    ],
    "Exodus": [
        { number: "14:14", text: "The LORD shall fight for you, and ye shall hold your peace." },
        { number: "20:3", text: "Thou shalt have no other gods before me." },
        { number: "20:12", text: "Honour thy father and thy mother: that thy days may be long upon the land which the LORD thy God giveth thee." },
        { number: "20:13", text: "Thou shalt not kill." },
        { number: "33:14", text: "And he said, My presence shall go with thee, and I will give thee rest." }
    ],
    "Deuteronomy": [
        { number: "6:5", text: "And thou shalt love the LORD thy God with all thine heart, and with all thy soul, and with all thy might." },
        { number: "31:6", text: "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee." },
        { number: "31:8", text: "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed." }
    ],
    "Joshua": [
        { number: "1:8", text: "This book of the law shall not depart out of thy mouth; but thou shalt meditate therein day and night, that thou mayest observe to do according to all that is written therein: for then thou shalt make thy way prosperous, and then thou shalt have good success." },
        { number: "1:9", text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest." },
        { number: "24:15", text: "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; but as for me and my house, we will serve the LORD." }
    ],
    "Psalms": [
        { number: "23:1", text: "The LORD is my shepherd; I shall not want." },
        { number: "23:4", text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me." },
        { number: "27:1", text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?" },
        { number: "34:8", text: "O taste and see that the LORD is good: blessed is the man that trusteth in him." },
        { number: "37:4", text: "Delight thyself also in the LORD; and he shall give thee the desires of thine heart." },
        { number: "46:1", text: "God is our refuge and strength, a very present help in trouble." },
        { number: "46:10", text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth." },
        { number: "91:1", text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty." },
        { number: "91:11", text: "For he shall give his angels charge over thee, to keep thee in all thy ways." },
        { number: "103:12", text: "As far as the east is from the west, so far hath he removed our transgressions from us." },
        { number: "118:24", text: "This is the day which the LORD hath made; we will rejoice and be glad in it." },
        { number: "119:105", text: "Thy word is a lamp unto my feet, and a light unto my path." },
        { number: "139:14", text: "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well." },
        { number: "147:3", text: "He healeth the broken in heart, and bindeth up their wounds." }
    ],
    "Proverbs": [
        { number: "3:5", text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding." },
        { number: "3:6", text: "In all thy ways acknowledge him, and he shall direct thy paths." },
        { number: "4:23", text: "Keep thy heart with all diligence; for out of it are the issues of life." },
        { number: "16:3", text: "Commit thy works unto the LORD, and thy thoughts shall be established." },
        { number: "18:10", text: "The name of the LORD is a strong tower: the righteous runneth into it, and is safe." },
        { number: "22:6", text: "Train up a child in the way he should go: and when he is old, he will not depart from it." },
        { number: "27:17", text: "Iron sharpeneth iron; so a man sharpeneth the countenance of his friend." }
    ],
    "Isaiah": [
        { number: "40:31", text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint." },
        { number: "41:10", text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness." },
        { number: "53:5", text: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed." },
        { number: "55:8", text: "For my thoughts are not your thoughts, neither are your ways my ways, saith the LORD." },
        { number: "58:11", text: "And the LORD shall guide thee continually, and satisfy thy soul in drought, and make fat thy bones: and thou shalt be like a watered garden, and like a spring of water, whose waters fail not." }
    ],
    "Jeremiah": [
        { number: "29:11", text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end." },
        { number: "31:3", text: "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee." },
        { number: "33:3", text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not." }
    ],
    "Matthew": [
        { number: "5:3", text: "Blessed are the poor in spirit: for theirs is the kingdom of heaven." },
        { number: "5:14", text: "Ye are the light of the world. A city that is set on an hill cannot be hid." },
        { number: "5:16", text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven." },
        { number: "6:9", text: "After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name." },
        { number: "6:33", text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you." },
        { number: "7:7", text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you." },
        { number: "11:28", text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest." },
        { number: "28:19", text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:" }
    ],
    "Mark": [
        { number: "10:27", text: "And Jesus looking upon them saith, With men it is impossible, but not with God: for with God all things are possible." },
        { number: "11:24", text: "Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them." }
    ],
    "Luke": [
        { number: "1:37", text: "For with God nothing shall be impossible." },
        { number: "6:31", text: "And as ye would that men should do to you, do ye also to them likewise." },
        { number: "12:34", text: "For where your treasure is, there will your heart be also." }
    ],
    "John": [
        { number: "1:1", text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
        { number: "3:16", text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life." },
        { number: "8:32", text: "And ye shall know the truth, and the truth shall make you free." },
        { number: "10:10", text: "The thief cometh not, but for to steal, and to kill, and to destroy: I am come that they might have life, and that they might have it more abundantly." },
        { number: "13:34", text: "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another." },
        { number: "14:6", text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me." },
        { number: "14:27", text: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid." },
        { number: "15:13", text: "Greater love hath no man than this, that a man lay down his life for his friends." },
        { number: "16:33", text: "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world." }
    ],
    "Acts": [
        { number: "1:8", text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth." }
    ],
    "Romans": [
        { number: "3:23", text: "For all have sinned, and come short of the glory of God;" },
        { number: "5:8", text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us." },
        { number: "6:23", text: "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord." },
        { number: "8:28", text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose." },
        { number: "8:31", text: "What shall we then say to these things? If God be for us, who can be against us?" },
        { number: "8:38-39", text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord." },
        { number: "12:2", text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God." }
    ],
    "1 Corinthians": [
        { number: "10:13", text: "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it." },
        { number: "13:4", text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up," },
        { number: "13:13", text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity." },
        { number: "15:58", text: "Therefore, my beloved brethren, be ye stedfast, unmoveable, always abounding in the work of the Lord, forasmuch as ye know that your labour is not in vain in the Lord." }
    ],
    "2 Corinthians": [
        { number: "5:17", text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new." },
        { number: "12:9", text: "And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness. Most gladly therefore will I rather glory in my infirmities, that the power of Christ may rest upon me." }
    ],
    "Galatians": [
        { number: "5:22-23", text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law." },
        { number: "6:9", text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not." }
    ],
    "Ephesians": [
        { number: "2:8-9", text: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast." },
        { number: "3:20", text: "Now unto him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us," },
        { number: "6:10", text: "Finally, my brethren, be strong in the Lord, and in the power of his might." }
    ],
    "Philippians": [
        { number: "4:6", text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God." },
        { number: "4:7", text: "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus." },
        { number: "4:13", text: "I can do all things through Christ which strengtheneth me." },
        { number: "4:19", text: "But my God shall supply all your need according to his riches in glory by Christ Jesus." }
    ],
    "Colossians": [
        { number: "3:23", text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;" }
    ],
    "2 Timothy": [
        { number: "1:7", text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind." },
        { number: "3:16", text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:" }
    ],
    "Hebrews": [
        { number: "11:1", text: "Now faith is the substance of things hoped for, the evidence of things not seen." },
        { number: "12:1", text: "Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us," },
        { number: "13:5", text: "Let your conversation be without covetousness; and be content with such things as ye have: for he hath said, I will never leave thee, nor forsake thee." }
    ],
    "James": [
        { number: "1:5", text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him." },
        { number: "4:7", text: "Submit yourselves therefore to God. Resist the devil, and he will flee from you." }
    ],
    "1 Peter": [
        { number: "5:7", text: "Casting all your care upon him; for he careth for you." }
    ],
    "1 John": [
        { number: "1:9", text: "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness." },
        { number: "4:18", text: "There is no fear in love; but perfect love casteth out fear: because fear hath torment. He that feareth is not made perfect in love." }
    ],
    "Revelation": [
        { number: "1:8", text: "I am Alpha and Omega, the beginning and the ending, saith the Lord, which is, and which was, and which is to come, the Almighty." },
        { number: "3:20", text: "Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me." },
        { number: "21:4", text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away." }
    ]
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    const bookSelect = document.getElementById('bookSelect');
    const versesContainer = document.getElementById('versesContainer');
    const searchInput = document.getElementById('searchInput');
    const suggestionsContainer = document.getElementById('suggestions');
    const themeToggle = document.getElementById('themeToggle');
    const randomVerseBtn = document.getElementById('randomVerseBtn');

    let selectedSuggestionIndex = -1;
    let currentSuggestions = [];

    // Dark mode functionality
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Random verse functionality
    randomVerseBtn.addEventListener('click', function() {
        const books = Object.keys(bibleVerses);
        const randomBook = books[Math.floor(Math.random() * books.length)];
        const verses = bibleVerses[randomBook];
        const randomVerse = verses[Math.floor(Math.random() * verses.length)];

        const verseData = {
            book: randomBook,
            number: randomVerse.number,
            text: randomVerse.text,
            reference: `${randomBook} ${randomVerse.number}`
        };

        displaySingleVerse(verseData);
        searchInput.value = '';
        bookSelect.value = '';
    });

    // Populate book dropdown
    Object.keys(bibleVerses).forEach(book => {
        const option = document.createElement('option');
        option.value = book;
        option.textContent = book;
        bookSelect.appendChild(option);
    });

    // Handle book selection
    bookSelect.addEventListener('change', function() {
        const selectedBook = this.value;

        if (!selectedBook) {
            versesContainer.innerHTML = '<p class="placeholder">Select a book to view verses</p>';
            return;
        }

        displayVerses(selectedBook);
        searchInput.value = '';
    });

    // Search functionality
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();

        if (query.length === 0) {
            hideSuggestions();
            return;
        }

        const suggestions = searchVerses(query);
        displaySuggestions(suggestions, query);
    });

    // Keyboard navigation
    searchInput.addEventListener('keydown', function(e) {
        if (!suggestionsContainer.classList.contains('active')) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedSuggestionIndex = Math.min(selectedSuggestionIndex + 1, currentSuggestions.length - 1);
            updateSelectedSuggestion();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedSuggestionIndex = Math.max(selectedSuggestionIndex - 1, -1);
            updateSelectedSuggestion();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedSuggestionIndex >= 0) {
                selectSuggestion(currentSuggestions[selectedSuggestionIndex]);
            }
        } else if (e.key === 'Escape') {
            hideSuggestions();
        }
    });

    // Click outside to close suggestions
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            hideSuggestions();
        }
    });

    function searchVerses(query) {
        const results = [];

        Object.keys(bibleVerses).forEach(book => {
            bibleVerses[book].forEach(verse => {
                const reference = `${book} ${verse.number}`;
                const searchText = `${book} ${verse.number} ${verse.text}`.toLowerCase();

                if (searchText.includes(query)) {
                    results.push({
                        book: book,
                        number: verse.number,
                        text: verse.text,
                        reference: reference
                    });
                }
            });
        });

        return results.slice(0, 10); // Limit to 10 suggestions
    }

    function displaySuggestions(suggestions, query) {
        currentSuggestions = suggestions;
        selectedSuggestionIndex = -1;

        if (suggestions.length === 0) {
            hideSuggestions();
            return;
        }

        suggestionsContainer.innerHTML = '';

        suggestions.forEach((suggestion, index) => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.dataset.index = index;

            const highlightedText = highlightMatch(suggestion.text, query);
            const highlightedRef = highlightMatch(suggestion.reference, query);

            item.innerHTML = `
                <span class="suggestion-reference">${highlightedRef}</span>
                <span class="suggestion-text">${highlightedText}</span>
            `;

            item.addEventListener('click', function() {
                selectSuggestion(suggestion);
            });

            suggestionsContainer.appendChild(item);
        });

        suggestionsContainer.classList.add('active');
    }

    function highlightMatch(text, query) {
        const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
        return text.replace(regex, '<span class="highlight">$1</span>');
    }

    function escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function updateSelectedSuggestion() {
        const items = suggestionsContainer.querySelectorAll('.suggestion-item');
        items.forEach((item, index) => {
            if (index === selectedSuggestionIndex) {
                item.classList.add('selected');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('selected');
            }
        });
    }

    function selectSuggestion(suggestion) {
        displaySingleVerse(suggestion);
        hideSuggestions();
        searchInput.value = suggestion.reference;
        bookSelect.value = '';
    }

    function hideSuggestions() {
        suggestionsContainer.classList.remove('active');
        selectedSuggestionIndex = -1;
        currentSuggestions = [];
    }

    function displayVerses(book) {
        const verses = bibleVerses[book];
        versesContainer.innerHTML = '';

        verses.forEach(verse => {
            const verseDiv = document.createElement('div');
            verseDiv.className = 'verse';

            verseDiv.innerHTML = `
                <span class="verse-number">${book} ${verse.number}</span>
                <span class="verse-text">${verse.text}</span>
            `;

            versesContainer.appendChild(verseDiv);
        });
    }

    function displaySingleVerse(verse) {
        versesContainer.innerHTML = '';

        const verseDiv = document.createElement('div');
        verseDiv.className = 'verse';

        verseDiv.innerHTML = `
            <span class="verse-number">${verse.reference}</span>
            <span class="verse-text">${verse.text}</span>
        `;

        versesContainer.appendChild(verseDiv);
    }
});
