// ===== SCROLL PROGRESS BAR =====
window.addEventListener('scroll', () => {
  const bar = document.getElementById('progressBar');
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  bar.style.width = pct + '%';
});

// ===== FADE IN ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

// ===== ACCORDION =====
document.addEventListener('click', e => {
  const hdr = e.target.closest('.accordion-header');
  if (!hdr) return;
  const item = hdr.parentElement;
  item.classList.toggle('open');
});

// ===== TABS =====
document.addEventListener('click', e => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  const group = btn.dataset.group;
  const target = btn.dataset.tab;
  document.querySelectorAll('.tab-btn[data-group="' + group + '"]').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content[data-group="' + group + '"]').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(target).classList.add('active');
});

// ===== TERM CARDS =====
document.addEventListener('click', e => {
  const tc = e.target.closest('.term-card');
  if (tc) tc.classList.toggle('open');
});

// ===== NAV ACTIVE =====
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('.section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ===== CHARTS (Chart.js) =====
document.addEventListener('DOMContentLoaded', () => {
  const ctx1 = document.getElementById('chartPassFail');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['Easy', 'Medium', 'Hard'],
        datasets: [
          { label: 'Pass', data: [5, 4, 4], backgroundColor: '#10b981', borderRadius: 6 },
          { label: 'Fail', data: [0, 1, 1], backgroundColor: '#ef4444', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'OpenCoder-1.5B: Pass/Fail by Difficulty (pass@1 = 86.7%)', color: '#f1f5f9', font: { size: 15, weight: 700 } },
          legend: { labels: { color: '#94a3b8' } }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { ticks: { color: '#94a3b8', stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.05)' }, max: 6 }
        }
      }
    });
  }

  const ctx2 = document.getElementById('chartInfTime');
  if (ctx2) {
    var labels = ['01_sum_even', '02_count_vowels', '03_reverse_words', '04_min_max', '05_fizzbuzz',
      '06_ema_smooth', '07_fibonacci', '08_char_freq', '09_hysteresis', '10_bubble_sort',
      '11_state_machine', '12_matrix_trans', '13_adaptive_base', '14_binary_search', '15_tokenize_cmd'];
    var times = [2.4, 2.6, 1.6, 3.1, 3.9, 3.0, 3.7, 2.6, 8.5, 2.9, 6.8, 1.2, 2.7, 6.3, 11.9];
    var colors = times.map(function (t) { return t < 5 ? '#10b981' : t < 10 ? '#f59e0b' : '#ef4444'; });
    var avg = times.reduce(function (a, b) { return a + b; }, 0) / times.length;

    new Chart(ctx2, {
      type: 'bar',
      data: { labels: labels, datasets: [{ label: 'Inference Time (s)', data: times, backgroundColor: colors, borderRadius: 4 }] },
      options: {
        responsive: true,
        plugins: {
          title: { display: true, text: 'Inference Time per Prompt (RTX 4050 Laptop GPU)', color: '#f1f5f9', font: { size: 15, weight: 700 } },
          legend: { display: false },
          annotation: { annotations: { avgLine: { type: 'line', yMin: avg, yMax: avg, borderColor: '#3b82f6', borderWidth: 2, borderDash: [6, 4], label: { display: true, content: 'Avg: ' + avg.toFixed(1) + 's', position: 'end', backgroundColor: '#3b82f6', color: '#fff', font: { size: 11 } } } } }
        },
        scales: {
          x: { ticks: { color: '#94a3b8', maxRotation: 45, font: { size: 9 } }, grid: { color: 'rgba(255,255,255,0.03)' } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' }, title: { display: true, text: 'Seconds', color: '#94a3b8' } }
        }
      }
    });
  }

  const ctx3 = document.getElementById('chartDonut');
  if (ctx3) {
    new Chart(ctx3, {
      type: 'doughnut',
      data: { labels: ['Pass (13)', 'Fail (2)'], datasets: [{ data: [13, 2], backgroundColor: ['#10b981', '#ef4444'], borderWidth: 0, cutout: '70%' }] },
      options: { responsive: true, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 13 } } }, title: { display: true, text: 'Overall pass@1 = 86.7%', color: '#f1f5f9', font: { size: 15, weight: 700 } } } }
    });
  }
});

// ===== SCROLL TO TOP =====
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
