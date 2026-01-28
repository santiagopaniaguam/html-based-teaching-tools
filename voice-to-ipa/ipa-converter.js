// IPA Converter with syllable splitting and stress marking
class IPAConverter {
    constructor() {
        // Common word dictionary with IPA, syllables, and stress markers
        // Format: word: { ipa: 'phonetic', syllables: ['syl1', 'syl2'], stress: [0, 1] }
        // stress: 0 = no stress, 1 = primary stress, 2 = secondary stress
        this.dictionary = {
            'hello': { syllables: ['hɛ', 'ˈloʊ'], stress: [0, 1] },
            'world': { syllables: ['ˈwɜrld'], stress: [1] },
            'computer': { syllables: ['kəm', 'ˈpju', 'tər'], stress: [0, 1, 0] },
            'water': { syllables: ['ˈwɔ', 'tər'], stress: [1, 0] },
            'beautiful': { syllables: ['ˈbju', 'tə', 'fəl'], stress: [1, 0, 0] },
            'morning': { syllables: ['ˈmɔr', 'nɪŋ'], stress: [1, 0] },
            'afternoon': { syllables: ['ˌæf', 'tər', 'ˈnun'], stress: [2, 0, 1] },
            'evening': { syllables: ['ˈiv', 'nɪŋ'], stress: [1, 0] },
            'thank': { syllables: ['ˈθæŋk'], stress: [1] },
            'you': { syllables: ['ˈju'], stress: [1] },
            'please': { syllables: ['ˈpliz'], stress: [1] },
            'welcome': { syllables: ['ˈwɛl', 'kəm'], stress: [1, 0] },
            'apple': { syllables: ['ˈæ', 'pəl'], stress: [1, 0] },
            'banana': { syllables: ['bə', 'ˈnæ', 'nə'], stress: [0, 1, 0] },
            'orange': { syllables: ['ˈɔr', 'ɪndʒ'], stress: [1, 0] },
            'phonetic': { syllables: ['fə', 'ˈnɛ', 'tɪk'], stress: [0, 1, 0] },
            'alphabet': { syllables: ['ˈæl', 'fə', 'ˌbɛt'], stress: [1, 0, 2] },
            'international': { syllables: ['ˌɪn', 'tər', 'ˈnæ', 'ʃə', 'nəl'], stress: [2, 0, 1, 0, 0] },
            'transcription': { syllables: ['træn', 'ˈskrɪp', 'ʃən'], stress: [0, 1, 0] },
            'voice': { syllables: ['ˈvɔɪs'], stress: [1] },
            'speech': { syllables: ['ˈspiʧ'], stress: [1] },
            'record': { syllables: ['rɪ', 'ˈkɔrd'], stress: [0, 1] },
            'recording': { syllables: ['rɪ', 'ˈkɔr', 'dɪŋ'], stress: [0, 1, 0] },
            'listen': { syllables: ['ˈlɪ', 'sən'], stress: [1, 0] },
            'listening': { syllables: ['ˈlɪ', 'sə', 'nɪŋ'], stress: [1, 0, 0] },
            'speak': { syllables: ['ˈspik'], stress: [1] },
            'speaking': { syllables: ['ˈspi', 'kɪŋ'], stress: [1, 0] },
            'language': { syllables: ['ˈlæŋ', 'gwɪdʒ'], stress: [1, 0] },
            'english': { syllables: ['ˈɪŋ', 'glɪʃ'], stress: [1, 0] },
            'american': { syllables: ['ə', 'ˈmɛr', 'ɪ', 'kən'], stress: [0, 1, 0, 0] },
            'pronunciation': { syllables: ['prə', 'ˌnʌn', 'si', 'ˈeɪ', 'ʃən'], stress: [0, 2, 0, 1, 0] },
            'syllable': { syllables: ['ˈsɪ', 'lə', 'bəl'], stress: [1, 0, 0] },
            'stress': { syllables: ['ˈstrɛs'], stress: [1] },
            'primary': { syllables: ['ˈpraɪ', 'ˌmɛr', 'i'], stress: [1, 2, 0] },
            'secondary': { syllables: ['ˈsɛ', 'kən', 'ˌdɛr', 'i'], stress: [1, 0, 2, 0] },
            'how': { syllables: ['ˈhaʊ'], stress: [1] },
            'are': { syllables: ['ˈɑr'], stress: [1] },
            'today': { syllables: ['tə', 'ˈdeɪ'], stress: [0, 1] },
            'good': { syllables: ['ˈgʊd'], stress: [1] },
            'great': { syllables: ['ˈgreɪt'], stress: [1] },
            'nice': { syllables: ['ˈnaɪs'], stress: [1] },
            'wonderful': { syllables: ['ˈwʌn', 'dər', 'fəl'], stress: [1, 0, 0] },
            'amazing': { syllables: ['ə', 'ˈmeɪ', 'zɪŋ'], stress: [0, 1, 0] },
            'excellent': { syllables: ['ˈɛk', 'sə', 'lənt'], stress: [1, 0, 0] },
            'perfect': { syllables: ['ˈpɜr', 'fɪkt'], stress: [1, 0] },
            'happy': { syllables: ['ˈhæ', 'pi'], stress: [1, 0] },
            'sad': { syllables: ['ˈsæd'], stress: [1] },
            'angry': { syllables: ['ˈæŋ', 'gri'], stress: [1, 0] },
            'excited': { syllables: ['ɪk', 'ˈsaɪ', 'tɪd'], stress: [0, 1, 0] },
            'tired': { syllables: ['ˈtaɪərd'], stress: [1] },
            'hungry': { syllables: ['ˈhʌŋ', 'gri'], stress: [1, 0] },
            'thirsty': { syllables: ['ˈθɜr', 'sti'], stress: [1, 0] },
        };

        // Basic letter-to-IPA mapping for unknown words (simplified)
        this.letterMap = {
            'a': 'æ', 'b': 'b', 'c': 'k', 'd': 'd', 'e': 'ɛ',
            'f': 'f', 'g': 'g', 'h': 'h', 'i': 'ɪ', 'j': 'dʒ',
            'k': 'k', 'l': 'l', 'm': 'm', 'n': 'n', 'o': 'ɑ',
            'p': 'p', 'q': 'kw', 'r': 'r', 's': 's', 't': 't',
            'u': 'ʌ', 'v': 'v', 'w': 'w', 'x': 'ks', 'y': 'j',
            'z': 'z'
        };
    }

    convertWord(word) {
        const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');

        if (!cleanWord) {
            return null;
        }

        // Check dictionary first
        if (this.dictionary[cleanWord]) {
            return this.dictionary[cleanWord];
        }

        // Fallback: create simple syllable structure for unknown words
        return this.approximateIPA(cleanWord);
    }

    approximateIPA(word) {
        // Simple approximation for unknown words
        // Split into syllables based on vowel clusters
        const syllables = [];
        let currentSyllable = '';

        for (let i = 0; i < word.length; i++) {
            const char = word[i];
            const ipaChar = this.letterMap[char] || char;
            currentSyllable += ipaChar;

            // Simple rule: vowel followed by consonant(s) forms a syllable
            const isVowel = 'aeiou'.includes(char);
            const nextIsConsonant = i < word.length - 1 && !'aeiou'.includes(word[i + 1]);
            const isLastChar = i === word.length - 1;

            if ((isVowel && (nextIsConsonant || isLastChar)) ||
                (currentSyllable.length >= 3 && isLastChar)) {
                // Add consonant to current syllable if next is vowel
                if (i < word.length - 1 && !'aeiou'.includes(word[i + 1])) {
                    i++;
                    currentSyllable += this.letterMap[word[i]] || word[i];
                }
                syllables.push(currentSyllable);
                currentSyllable = '';
            }
        }

        if (currentSyllable) {
            syllables.push(currentSyllable);
        }

        // If no syllables were created, treat whole word as one syllable
        if (syllables.length === 0) {
            syllables.push(word.split('').map(c => this.letterMap[c] || c).join(''));
        }

        // Mark first syllable as stressed by default
        const stress = syllables.map((_, idx) => idx === 0 ? 1 : 0);

        return { syllables, stress };
    }

    convertText(text) {
        const words = text.toLowerCase().split(/\s+/);
        const results = [];

        for (const word of words) {
            const converted = this.convertWord(word);
            if (converted) {
                results.push({
                    word: word,
                    syllables: converted.syllables,
                    stress: converted.stress
                });
            }
        }

        return results;
    }
}
