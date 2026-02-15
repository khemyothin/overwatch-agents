/**
 * Translates Thai keywords in incident data to 3 languages (TH, EN, CN).
 * @param {Object} incidentData - The incident payload.
 * @returns {Object} Translated incident data with 3-language strings.
 */
function translate(incidentData) {
    const translated = { ...incidentData };

    const dictionary = {
        'ไฟไหม้': { en: 'FIRE', cn: '火灾' },
        'ระเบิด': { en: 'EXPLOSION', cn: '爆炸' },
        'ชน': { en: 'CRASH', cn: '撞车' },
        'อุบัติเหตุ': { en: 'ACCIDENT', cn: '事故' },
        'ทะเลาะวิวาท': { en: 'FIGHT', cn: '打架' },
        'จลาจล': { en: 'RIOT', cn: '暴乱' },
        'ขโมย': { en: 'THEFT', cn: '偷窃' },
        'ปล้น': { en: 'ROBBERY', cn: '抢劫' }
    };

    // 1. Translate Type (Unified format: [TH] | [EN] | [CN])
    if (translated.type && dictionary[translated.type]) {
        const entry = dictionary[translated.type];
        translated.type = `${translated.type} | ${entry.en} | ${entry.cn}`;
    }

    // 2. Translate Description/Text
    if (translated.text) {
        let thText = translated.text;
        let enText = translated.text;
        let cnText = translated.text;

        Object.keys(dictionary).forEach(thaiKey => {
            const entry = dictionary[thaiKey];
            const regex = new RegExp(thaiKey, 'g');

            enText = enText.replace(regex, entry.en);
            cnText = cnText.replace(regex, entry.cn);
        });

        // Combine into 3-language format
        translated.text = `[TH] ${thText}\n[EN] ${enText}\n[CN] ${cnText}`;
    }

    return translated;
}

module.exports = { translate };
