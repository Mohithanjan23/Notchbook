
export const analyzeResume = (resumeData) => {
    const suggestions = [];
    const { personalInfo, experience, skills } = resumeData;

    // --- Expert Tips & Basic Checks ---

    // 1. Personal Info Checks
    if (!personalInfo.fullName) {
        suggestions.push({ id: 'missing-name', type: 'critical', message: 'Your resume needs a name.', section: 'personal' });
    }

    if (!personalInfo.email) {
        suggestions.push({ id: 'missing-email', type: 'critical', message: 'Add an email so recruiters can contact you.', section: 'personal' });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalInfo.email)) {
        suggestions.push({ id: 'invalid-email', type: 'warning', message: 'Your email address looks invalid.', section: 'personal' });
    }

    if (!personalInfo.phone) {
        suggestions.push({ id: 'missing-phone', type: 'important', message: 'A phone number is recommended.', section: 'personal' });
    }

    if (!personalInfo.summary) {
        suggestions.push({ id: 'missing-summary', type: 'suggestion', message: 'A professional summary can help tell your story quickly.', section: 'personal' });
    } else if (personalInfo.summary.length < 50) {
        suggestions.push({ id: 'short-summary', type: 'suggestion', message: 'Your summary is a bit short. Aim for 2-3 sentences.', section: 'personal' });
    }

    // 2. Experience Checks - Expert Level
    if (experience.length === 0) {
        suggestions.push({ id: 'missing-experience', type: 'critical', message: 'Add at least one experience entry.', section: 'experience' });
    } else {
        experience.forEach(exp => {
            if (!exp.description || exp.description.length < 30) {
                suggestions.push({
                    id: `short-desc-${exp.id}`,
                    type: 'warning',
                    message: `Description for ${exp.company || 'role'} is too short. Use bullet points and action verbs.`,
                    section: 'experience',
                });
            } else {
                // Check for action verbs
                const actionVerbs = ['led', 'managed', 'created', 'developed', 'designed', 'implemented', 'orchestrated', 'achieved', 'improved', 'increased', 'decreased'];
                const hasActionVerb = actionVerbs.some(verb => exp.description.toLowerCase().includes(verb));
                if (!hasActionVerb) {
                    suggestions.push({
                        id: `no-action-verb-${exp.id}`,
                        type: 'expert',
                        message: `Tip: Start bullet points for ${exp.company} with strong action verbs like "Led", "Developed", or "Improved".`,
                        section: 'experience'
                    });
                }

                // Check for metrics
                if (!/\d+%|\$\d+|\d+/.test(exp.description)) {
                    suggestions.push({
                        id: `no-metrics-${exp.id}`,
                        type: 'expert',
                        message: `Expert Tip: Quantify your impact at ${exp.company} with numbers (e.g., "Increased sales by 20%").`,
                        section: 'experience'
                    });
                }
            }
        });
    }

    // 3. Skills Checks
    if (skills.length < 5) {
        suggestions.push({ id: 'few-skills', type: 'suggestion', message: 'Consider adding more skills (5-10 recommended).', section: 'skills' });
    }

    return suggestions;
};

export const calculateATSScore = (resumeData) => {
    let score = 0;
    const { personalInfo, experience, education, skills } = resumeData;

    // Contact Info (20 pts)
    if (personalInfo.fullName) score += 5;
    if (personalInfo.email) score += 5;
    if (personalInfo.phone) score += 5;
    if (personalInfo.address || personalInfo.website) score += 5;

    // Experience (30 pts)
    if (experience.length >= 1) score += 10;
    if (experience.length >= 2) score += 10;
    const avgDescLength = experience.reduce((acc, curr) => acc + (curr.description?.length || 0), 0) / (experience.length || 1);
    if (avgDescLength > 50) score += 10;

    // Education (15 pts)
    if (education.length >= 1) score += 15;

    // Skills (20 pts)
    if (skills.length >= 5) score += 10;
    if (skills.length >= 8) score += 10;

    // Formatting & Keywords (15 pts)
    // We assume standard formatting since we control the template
    score += 15;

    return Math.min(100, score);
};
