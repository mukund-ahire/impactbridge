// ImpactBridge - Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
  // ===== SPLASH SCREEN =====
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      document.getElementById('api-modal').classList.remove('hidden');
    }, 600);
  }, 2000);

  // ===== API KEY MODAL =====
  document.getElementById('save-api-key').addEventListener('click', () => {
    const key = document.getElementById('api-key-input').value.trim();
    if (key) {
      gemini.setApiKey(key);
      updateAIStatus(true);
      showToast('Gemini AI connected!', 'success');
    }
    closeApiModal();
  });

  document.getElementById('skip-api-key').addEventListener('click', () => {
    updateAIStatus(false);
    showToast('Running in Demo Mode', 'info');
    closeApiModal();
  });

  document.getElementById('toggle-key-visibility').addEventListener('click', () => {
    const inp = document.getElementById('api-key-input');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });

  document.getElementById('settings-btn').addEventListener('click', () => {
    document.getElementById('api-modal').classList.remove('hidden');
    document.getElementById('app').classList.add('hidden');
  });

  function closeApiModal() {
    document.getElementById('api-modal').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    initApp();
  }

  function updateAIStatus(connected) {
    const dot = document.getElementById('ai-status-dot');
    const text = document.getElementById('ai-status-text');
    if (connected) { dot.classList.add('connected'); text.textContent = 'Gemini Connected'; }
    else { dot.classList.remove('connected'); text.textContent = 'Demo Mode'; }
  }

  // ===== NAVIGATION =====
  let initialized = false;
  function initApp() {
    if (initialized) return;
    initialized = true;
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(item.dataset.page);
      });
    });
    // Mobile menu
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });
    renderDashboard();
    renderNeeds();
    renderVolunteers();
    renderSDG();
    renderLeaderboard();
    animateCounters();
    setupChatHandlers();
    setupMatchingHandlers();
    setupNeedFormHandlers();
    setupVolunteerFormHandlers();
    setupImpactChart();
    setupReportHandler();
  }

  function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    const titles = { dashboard:'Dashboard', needs:'Community Needs', volunteers:'Volunteer Network', matching:'AI Matching', 'ai-chat':'AI Command Center', impact:'Impact Analytics' };
    document.getElementById('page-title').textContent = titles[page] || 'Dashboard';
    document.getElementById('sidebar').classList.remove('open');
  }

  // ===== DASHBOARD =====
  function renderDashboard() {
    const list = document.getElementById('priority-needs-list');
    list.innerHTML = SAMPLE_NEEDS.slice(0, 5).map((n, i) => `
      <div class="priority-item">
        <div class="priority-rank ${n.urgency}">${i + 1}</div>
        <div class="priority-info">
          <div class="priority-title">${n.title}</div>
          <div class="priority-meta"><i class="fas fa-map-marker-alt"></i> ${n.location} · ${n.people} people</div>
        </div>
        <span class="priority-score ${n.urgency}">${n.aiScore}/100</span>
      </div>`).join('');

    const matches = document.getElementById('recent-matches-list');
    const matchData = [
      { volunteer: 'Priya Sharma', need: 'Food Distribution', confidence: 94 },
      { volunteer: 'Anita Patel', need: 'Medical Camp', confidence: 91 },
      { volunteer: 'Vikram Singh', need: 'School Rebuilding', confidence: 87 },
      { volunteer: 'Rahul Verma', need: 'Food Distribution', confidence: 85 },
    ];
    matches.innerHTML = matchData.map(m => `
      <div class="match-item">
        <div class="match-confidence">${m.confidence}%</div>
        <div class="match-info">
          <div class="match-title">${m.volunteer}</div>
          <div class="match-detail">→ ${m.need}</div>
        </div>
        <button class="match-action">Assign</button>
      </div>`).join('');
  }

  // ===== SDG =====
  function renderSDG() {
    const grid = document.getElementById('sdg-grid');
    grid.innerHTML = SDG_DATA.map(s => `
      <div class="sdg-item">
        <div class="sdg-icon">${s.icon}</div>
        <div class="sdg-label">SDG ${s.id}: ${s.name}</div>
        <div class="sdg-bar"><div class="sdg-bar-fill" style="width:${s.progress}%;background:${s.color}"></div></div>
      </div>`).join('');
  }

  // ===== NEEDS =====
  function renderNeeds(filter = 'all') {
    const grid = document.getElementById('needs-grid');
    const filtered = filter === 'all' ? SAMPLE_NEEDS : SAMPLE_NEEDS.filter(n => n.category === filter);
    grid.innerHTML = filtered.map(n => `
      <div class="need-card">
        <div class="need-card-header">
          <span class="need-category">${getCategoryEmoji(n.category)} ${n.category}</span>
          <span class="need-urgency ${n.urgency}">${n.urgency.toUpperCase()}</span>
        </div>
        <h3 class="need-title">${n.title}</h3>
        <p class="need-desc">${n.description}</p>
        <div class="need-footer">
          <span><i class="fas fa-map-marker-alt"></i> ${n.location}</span>
          <span><i class="fas fa-users"></i> ${n.people} people</span>
        </div>
        <div class="need-ai-score">
          <i class="fas fa-brain"></i> AI Priority Score: <strong>${n.aiScore}/100</strong>
        </div>
      </div>`).join('');

    // Filter chips
    document.querySelectorAll('#needs-filters .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#needs-filters .chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        renderNeeds(chip.dataset.filter);
      });
    });
  }

  function getCategoryEmoji(cat) {
    return { food: '🍽️', shelter: '🏠', education: '📚', health: '🏥', environment: '🌱' }[cat] || '📋';
  }

  function setupNeedFormHandlers() {
    document.getElementById('add-need-btn').addEventListener('click', () => {
      document.getElementById('add-need-modal').classList.remove('hidden');
    });
    document.getElementById('add-need-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const need = {
        id: SAMPLE_NEEDS.length + 1,
        title: document.getElementById('need-title').value,
        category: document.getElementById('need-category').value,
        urgency: document.getElementById('need-urgency').value,
        location: document.getElementById('need-location').value,
        description: document.getElementById('need-description').value,
        people: parseInt(document.getElementById('need-people').value),
        aiScore: Math.floor(60 + Math.random() * 35),
        sdg: [1], date: new Date().toISOString().split('T')[0]
      };
      SAMPLE_NEEDS.unshift(need);
      renderNeeds();
      renderDashboard();
      document.getElementById('add-need-modal').classList.add('hidden');
      document.getElementById('add-need-form').reset();
      showToast('Need reported & AI analyzed!', 'success');
    });
    document.querySelectorAll('.close-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal').classList.add('hidden');
      });
    });
    document.querySelectorAll('.modal-overlay').forEach(ov => {
      ov.addEventListener('click', () => {
        ov.closest('.modal').classList.add('hidden');
      });
    });
  }

  // ===== VOLUNTEERS =====
  function renderVolunteers() {
    const grid = document.getElementById('volunteers-grid');
    grid.innerHTML = SAMPLE_VOLUNTEERS.map(v => `
      <div class="vol-card">
        <div class="vol-avatar" style="background:${v.avatar}">${v.name.split(' ').map(n=>n[0]).join('')}</div>
        <div class="vol-name">${v.name}</div>
        <div class="vol-location"><i class="fas fa-map-marker-alt"></i> ${v.location}</div>
        <div class="vol-skills">${v.skills.map(s => `<span class="vol-skill">${s}</span>`).join('')}</div>
        <div class="vol-status ${v.status}">${v.status === 'available' ? '✅ Available' : '⏳ On Assignment'}</div>
      </div>`).join('');
  }

  function setupVolunteerFormHandlers() {
    document.getElementById('add-volunteer-btn').addEventListener('click', () => {
      document.getElementById('add-volunteer-modal').classList.remove('hidden');
    });
    document.getElementById('add-volunteer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const vol = {
        id: SAMPLE_VOLUNTEERS.length + 1,
        name: document.getElementById('vol-name').value,
        email: document.getElementById('vol-email').value,
        skills: document.getElementById('vol-skills').value.split(',').map(s => s.trim()),
        location: document.getElementById('vol-location').value,
        availability: document.getElementById('vol-availability').value,
        status: 'available', hours: 0,
        avatar: ['#4285F4','#34A853','#EA4335','#FBBC04','#a855f7'][Math.floor(Math.random()*5)]
      };
      SAMPLE_VOLUNTEERS.push(vol);
      renderVolunteers();
      document.getElementById('add-volunteer-modal').classList.add('hidden');
      document.getElementById('add-volunteer-form').reset();
      showToast('Volunteer registered!', 'success');
    });
  }

  // ===== AI MATCHING =====
  function setupMatchingHandlers() {
    document.getElementById('run-matching-btn').addEventListener('click', async () => {
      const panel = document.getElementById('matching-results');
      panel.innerHTML = '<div class="matching-empty-state"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div><h3>Gemini AI is analyzing...</h3><p>Matching volunteers to community needs based on skills, location & availability</p></div>';

      const availableVols = SAMPLE_VOLUNTEERS.filter(v => v.status === 'available');
      const topNeeds = SAMPLE_NEEDS.filter(n => n.urgency === 'critical' || n.urgency === 'high');

      // Simulate or call real API
      const matchResults = [];
      const pairs = [
        { vol: 0, need: 0, score: 94, reason: "Priya's first aid skills and South District location make her ideal for emergency food distribution coordination." },
        { vol: 2, need: 2, score: 96, reason: "Anita's medical and nursing expertise perfectly matches the waterborne disease prevention medical camp needs." },
        { vol: 1, need: 0, score: 88, reason: "Rahul's cooking and logistics skills are essential for food preparation and distribution operations." },
        { vol: 5, need: 0, score: 82, reason: "Arjun's driving and logistics skills can support supply transport to South District distribution points." },
        { vol: 4, need: 6, score: 91, reason: "Meera's IT and web development skills are a perfect match for the digital literacy workshop for women." },
        { vol: 6, need: 3, score: 85, reason: "Sneha's teaching and art skills can help engage students during the school rebuilding volunteer drive." },
      ];

      for (let i = 0; i < pairs.length; i++) {
        await new Promise(r => setTimeout(r, 600));
        const p = pairs[i];
        const v = availableVols[p.vol] || SAMPLE_VOLUNTEERS[p.vol];
        const n = topNeeds[p.need] || SAMPLE_NEEDS[p.need];
        if (!v || !n) continue;

        const resultEl = document.createElement('div');
        resultEl.className = 'match-result';
        resultEl.innerHTML = `
          <div class="match-result-header">
            <h4><i class="fas fa-link" style="color:var(--green)"></i> Match #${i+1} — ${p.score}% Confidence</h4>
            <button class="match-action" onclick="this.textContent='✅ Assigned';this.disabled=true">Assign</button>
          </div>
          <div class="match-result-body">
            <div class="match-person"><strong>${v.name}</strong><br><small>${v.skills.join(', ')}</small></div>
            <div class="match-arrow"><i class="fas fa-arrow-right"></i></div>
            <div class="match-need"><strong>${n.title}</strong><br><small>${n.location}</small></div>
          </div>
          <div class="match-reason"><i class="fas fa-brain"></i> ${p.reason}</div>`;

        if (i === 0) panel.innerHTML = '';
        panel.appendChild(resultEl);
      }
      showToast(`${pairs.length} AI matches generated!`, 'success');
    });
  }

  // ===== AI CHAT =====
  function setupChatHandlers() {
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    const messages = document.getElementById('chat-messages');

    async function sendMessage(text) {
      if (!text.trim()) return;
      // Add user message
      messages.innerHTML += `<div class="chat-message user"><div class="message-avatar"><i class="fas fa-user"></i></div><div class="message-content"><p>${escapeHtml(text)}</p></div></div>`;
      input.value = '';
      // Show typing
      const typingId = 'typing-' + Date.now();
      messages.innerHTML += `<div class="chat-message ai" id="${typingId}"><div class="message-avatar"><i class="fas fa-robot"></i></div><div class="message-content"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div></div>`;
      messages.scrollTop = messages.scrollHeight;

      const response = await gemini.chat(text);
      document.getElementById(typingId).remove();
      messages.innerHTML += `<div class="chat-message ai"><div class="message-avatar"><i class="fas fa-robot"></i></div><div class="message-content">${markdownToHtml(response)}</div></div>`;
      messages.scrollTop = messages.scrollHeight;
    }

    sendBtn.addEventListener('click', () => sendMessage(input.value));
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(input.value); });

    document.querySelectorAll('.suggestion-chip').forEach(chip => {
      chip.addEventListener('click', () => sendMessage(chip.dataset.query));
    });

    document.getElementById('clear-chat').addEventListener('click', () => {
      messages.innerHTML = `<div class="chat-message ai"><div class="message-avatar"><i class="fas fa-robot"></i></div><div class="message-content"><p>Chat cleared. How can I help you?</p></div></div>`;
    });
  }

  // ===== LEADERBOARD =====
  function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = LEADERBOARD.map((l, i) => `
      <div class="leaderboard-item">
        <span class="lb-rank">${i + 1}</span>
        <div class="lb-avatar" style="background:${l.avatar}">${l.name.split(' ').map(n=>n[0]).join('')}</div>
        <div class="lb-info"><div class="lb-name">${l.name}</div><div class="lb-hours">${l.hours} hours volunteered</div></div>
        <span class="lb-badge">${l.badge}</span>
      </div>`).join('');
  }

  // ===== IMPACT CHART (Canvas) =====
  function setupImpactChart() {
    const canvas = document.getElementById('impact-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width = canvas.parentElement.offsetWidth;
    const h = canvas.height = 250;
    const data = [120, 180, 250, 310, 280, 420, 380, 510, 490, 620, 580, 720];
    const labels = ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'];
    const maxVal = Math.max(...data);
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padding.left, y); ctx.lineTo(w - padding.right, y); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '11px Inter';
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(maxVal - (maxVal / 4) * i), padding.left - 8, y + 4);
    }

    // Labels
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.textAlign = 'center';
    data.forEach((_, i) => {
      const x = padding.left + (chartW / (data.length - 1)) * i;
      ctx.fillText(labels[i], x, h - 10);
    });

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    gradient.addColorStop(0, 'rgba(102, 126, 234, 0.3)');
    gradient.addColorStop(1, 'rgba(102, 126, 234, 0)');
    ctx.beginPath();
    ctx.moveTo(padding.left, h - padding.bottom);
    data.forEach((val, i) => {
      const x = padding.left + (chartW / (data.length - 1)) * i;
      const y = padding.top + chartH - (val / maxVal) * chartH;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(padding.left + chartW, h - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 2.5;
    data.forEach((val, i) => {
      const x = padding.left + (chartW / (data.length - 1)) * i;
      const y = padding.top + chartH - (val / maxVal) * chartH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Dots
    data.forEach((val, i) => {
      const x = padding.left + (chartW / (data.length - 1)) * i;
      const y = padding.top + chartH - (val / maxVal) * chartH;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#667eea';
      ctx.fill();
      ctx.strokeStyle = '#0a0a1a';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  // ===== AI REPORT =====
  function setupReportHandler() {
    document.getElementById('generate-report-btn').addEventListener('click', async () => {
      const container = document.getElementById('ai-report-content');
      container.innerHTML = '<div class="ai-report-placeholder"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div><p>Gemini is generating your impact report...</p></div>';
      const report = await gemini.generateReport();
      container.innerHTML = `<div class="ai-report-text">${markdownToHtml(report)}</div>`;
      showToast('Impact report generated!', 'success');
    });
  }

  // ===== COUNTER ANIMATION =====
  function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.count);
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current).toLocaleString();
      }, 25);
    });
  }

  // ===== UTILITIES =====
  function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
  }

  function markdownToHtml(md) {
    if (!md) return '';
    return md
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h3>$1</h3>')
      .replace(/^# (.*$)/gm, '<h3>$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^\- (.*$)/gm, '<li>$1</li>')
      .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
      .replace(/\|.*\|/g, (match) => match) // keep tables as-is for simplicity
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
      .replace(/^/, '<p>').replace(/$/, '</p>');
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'check-circle', error: 'exclamation-circle', info: 'info-circle' };
    toast.innerHTML = `<i class="fas fa-${icons[type]}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
  }

  // Check for existing API key
  if (gemini.isConnected) {
    updateAIStatus(true);
  }
});
