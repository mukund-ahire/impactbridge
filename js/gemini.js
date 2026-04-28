// Gemini AI Integration for ImpactBridge
class GeminiAI {
  constructor() {
    this.apiKey = localStorage.getItem('gemini_api_key') || '';
    this.model = 'gemini-2.0-flash';
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
    this.isConnected = !!this.apiKey;
  }

  setApiKey(key) {
    this.apiKey = key;
    this.isConnected = !!key;
    if (key) localStorage.setItem('gemini_api_key', key);
  }

  getSystemPrompt() {
    return `You are the AI engine powering ImpactBridge, a volunteer coordination platform for NGOs. You help analyze community needs, match volunteers to tasks, and generate impact reports.

Current community data context:
- Active needs: ${SAMPLE_NEEDS.length} (categories: food, shelter, health, education, environment)
- Active volunteers: ${SAMPLE_VOLUNTEERS.length}
- Focus areas: South District flooding recovery, medical camps, education programs
- SDG alignment: Goals 1,2,3,4,5,6,8,10,11,13,14,15,17

Respond with actionable insights. Use markdown formatting. Be specific with data-driven recommendations. Reference volunteer names and specific needs when relevant.`;
  }

  async chat(userMessage) {
    if (!this.isConnected) return this.demoResponse(userMessage);
    try {
      const response = await fetch(
        `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: this.getSystemPrompt() }] },
            contents: [{ parts: [{ text: userMessage }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
          })
        }
      );
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    } catch (err) {
      console.error('Gemini API error:', err);
      return this.demoResponse(userMessage);
    }
  }

  async analyzeNeeds(needs) {
    const prompt = `Analyze these community needs and rank by priority. Consider urgency, people affected, and resource availability:\n${JSON.stringify(needs.map(n => ({ title: n.title, urgency: n.urgency, people: n.people, category: n.category })))}`;
    return this.chat(prompt);
  }

  async matchVolunteers(needs, volunteers) {
    const prompt = `Create optimal volunteer-task matches. For each need, recommend the best volunteer based on skills, location, and availability.\n\nNeeds: ${JSON.stringify(needs.slice(0, 5).map(n => ({ title: n.title, category: n.category, location: n.location })))}\n\nVolunteers: ${JSON.stringify(volunteers.filter(v => v.status === 'available').map(v => ({ name: v.name, skills: v.skills, location: v.location, availability: v.availability })))}`;
    return this.chat(prompt);
  }

  async generateReport() {
    const prompt = 'Generate a comprehensive monthly impact report for our NGO volunteer coordination platform. Include key metrics, achievements, SDG alignment, and recommendations for improvement.';
    return this.chat(prompt);
  }

  demoResponse(query) {
    return new Promise(resolve => {
      const q = query.toLowerCase();
      let response;
      if (q.includes('urgent') || q.includes('priority') || q.includes('critical')) response = DEMO_RESPONSES.urgent;
      else if (q.includes('food') || q.includes('distribution') || q.includes('hunger')) response = DEMO_RESPONSES.food;
      else if (q.includes('report') || q.includes('impact') || q.includes('summary')) response = DEMO_RESPONSES.report;
      else if (q.includes('underserved') || q.includes('gap') || q.includes('area')) response = DEMO_RESPONSES.underserved;
      else response = DEMO_RESPONSES.default;
      setTimeout(() => resolve(response), 800 + Math.random() * 1200);
    });
  }
}

const gemini = new GeminiAI();
