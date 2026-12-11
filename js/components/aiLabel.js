// AI labels after the AI Transparency Standard (AITS, ai-label.science):
// the two-box badge ("[AI]" and the codes) plus the text line the standard
// requires next to every badge. Codes: TXT-G = AI-generated text, IMG-G =
// AI-generated image, COD-G = AI-generated code. The dashboard (index.html)
// uses the same markup and css/components/ai-label.css.
// The site name is plain text, not a link, so participants stay on the page.

export function renderAiBadge(codes = []) {
    return `<span class="aits-badge" aria-hidden="true"><span class="aits-badge-ai">[AI]</span><span class="aits-badge-code">${codes.join(' · ')}</span></span>`;
}

// label: { codes: ['TXT-G'], text: 'AI-generated text, …' } from the story file.
export function renderAiLabel(label) {
    if (!label?.codes?.length || !label.text) return '';
    return `<p class="ai-label">${renderAiBadge(label.codes)}<span class="ai-label-text">${label.text} · [AI] ${label.codes.join(' · ')} · ai-label.science</span></p>`;
}
