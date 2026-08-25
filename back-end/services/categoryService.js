const CATEGORY_RULES = require("../data/categories");

function normalizeText(text = "") {
    return text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s+#.-]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function containsPhrase(text, phrase) {
    const normalizedPhrase = normalizeText(phrase);

    const escapedPhrase = normalizedPhrase.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

    const regex = new RegExp(
        `(^|\\s)${escapedPhrase}(?=\\s|$)`,
        "iu"
    );

    return regex.test(text);
}

function countMatches(text, keywords) {
    let count = 0;
    const matched = [];

    for (const keyword of keywords || []) {
        if (containsPhrase(text, keyword)) {
            count++;
            matched.push(keyword);
        }
    }

    return {
        count,
        matched
    };
}

function scoreCategory(video, rules) {
    const title = normalizeText(video.title || "");

    const tags = normalizeText(
        (video.tags || []).join(" ")
    );

    const description = normalizeText(
        video.description || ""
    );

    const veryStrongTitle = countMatches(
        title,
        rules.veryStrong
    );

    const strongTitle = countMatches(
        title,
        rules.strong
    );

    const mediumTitle = countMatches(
        title,
        rules.medium
    );

    const veryStrongTags = countMatches(
        tags,
        rules.veryStrong
    );

    const strongTags = countMatches(
        tags,
        rules.strong
    );

    const mediumTags = countMatches(
        tags,
        rules.medium
    );

    const veryStrongDescription = countMatches(
        description,
        rules.veryStrong
    );

    const strongDescription = countMatches(
        description,
        rules.strong
    );

    const mediumDescription = countMatches(
        description,
        rules.medium
    );

    const negativeTitle = countMatches(
        title,
        rules.negative
    );

    const negativeTags = countMatches(
        tags,
        rules.negative
    );

    const negativeDescription = countMatches(
        description,
        rules.negative
    );

    /*
        TITLE gets the most weight.
        TAGS are strong metadata.
        DESCRIPTION gets the least weight.

        Very strong phrases are worth more than
        generic medium phrases.
    */

    const score =
        veryStrongTitle.count * 15 +
        strongTitle.count * 9 +
        mediumTitle.count * 3 +

        veryStrongTags.count * 10 +
        strongTags.count * 6 +
        mediumTags.count * 2 +

        veryStrongDescription.count * 5 +
        strongDescription.count * 3 +
        mediumDescription.count * 1 +

        negativeTitle.count * -12 +
        negativeTags.count * -6 +
        negativeDescription.count * -3;

    return {
        score,

        matches: {
            title: {
                veryStrong: veryStrongTitle.matched,
                strong: strongTitle.matched,
                medium: mediumTitle.matched,
                negative: negativeTitle.matched
            },

            tags: {
                veryStrong: veryStrongTags.matched,
                strong: strongTags.matched,
                medium: mediumTags.matched,
                negative: negativeTags.matched
            },

            description: {
                veryStrong: veryStrongDescription.matched,
                strong: strongDescription.matched,
                medium: mediumDescription.matched,
                negative: negativeDescription.matched
            }
        }
    };
}

function classifyVideo(video) {
    const results = [];

    for (const [category, rules] of Object.entries(CATEGORY_RULES)) {
        const result = scoreCategory(video, rules);

        results.push({
            category,
            ...result
        });
    }

    /*
        Multi-label classification:
        a video can belong to multiple categories.

        10 is our initial threshold.
        We'll tune this from the test results.
    */

        const categories = results
    .filter(result => {
        const titleHasStrongSignal =
            result.matches.title.veryStrong.length > 0 ||
            result.matches.title.strong.length > 0;

        const tagHasStrongSignal =
            result.matches.tags.veryStrong.length > 0 ||
            result.matches.tags.strong.length > 0;

        const descriptionHasStrongSignal =
            result.matches.description.veryStrong.length > 0 ||
            result.matches.description.strong.length > 0;

        const totalStrongSignals =
            result.matches.title.veryStrong.length +
            result.matches.title.strong.length +
            result.matches.tags.veryStrong.length +
            result.matches.tags.strong.length +
            result.matches.description.veryStrong.length +
            result.matches.description.strong.length;
        
        const hasMediumEvidence = result.matches.title.medium.length > 0 ||
                                  result.matches.tags.medium.length > 0 ||
                                  result.matches.description.medium.length > 0;

        const hasMultipleSignals =
            totalStrongSignals >= 2 ||
            (tagHasStrongSignal && descriptionHasStrongSignal);
        const qualifies =
            titleHasStrongSignal ||
            hasMultipleSignals ||
            (
                tagHasStrongSignal &&
                hasMediumEvidence
            );


        return (
            result.score >= 6 && qualifies
        );
    })
    .map(result => result.category);
    return categories;
}

module.exports = {
    classifyVideo,
    scoreCategory,
    normalizeText,
    containsPhrase
};