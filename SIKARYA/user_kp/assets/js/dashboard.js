// ============ DASHBOARD ADMIN ============

function badgeClassKondisi(label) {
  const l = String(label || '').trim().toLowerCase();
  if (l === 'baik') return 'b-baik';
  if (l === 'rusak ringan') return 'b-ringan';
  if (l === 'rusak sedang') return 'b-sedang';
  if (l === 'rusak berat') return 'b-berat';
  return 'b-na';
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* =========================================================
   DONUT CHART: Distribusi Kondisi Pasca Banjir
   Menampilkan tingkat kerusakan setelah banjir:
   Rusak Ringan, Rusak Sedang, dan Rusak Berat.
========================================================= */
function renderChartKondisi(ringan, sedang, berat, totalAset) {
  const body = document.getElementById('chartKondisiBody');
  const totalEl = document.getElementById('chartKondisiTotal');
  if (!body) return;

  ringan = Number(ringan) || 0;
  sedang = Number(sedang) || 0;
  berat = Number(berat) || 0;
  const totalRusak = ringan + sedang + berat;

  if (totalRusak <= 0) {
    body.innerHTML = '<div class="donut-empty">Belum ada data kerusakan setelah banjir.</div>';
    if (totalEl) totalEl.textContent = '0 data';
    return;
  }

  const persenRingan = (ringan / totalRusak) * 100;
  const persenSedang = (sedang / totalRusak) * 100;
  const persenBerat = (berat / totalRusak) * 100;

  const degRingan = persenRingan * 3.6;
  const degSedang = degRingan + (persenSedang * 3.6);

  const donutBackground = [
    `var(--warn) 0deg ${degRingan}deg`,
    `#E97412 ${degRingan}deg ${degSedang}deg`,
    `var(--danger) ${degSedang}deg 360deg`
  ].join(', ');

  body.innerHTML = `
    <div class="donut-wrapper">
      <div class="donut-chart" role="img" aria-label="Distribusi ${totalRusak} aset rusak" style="background:conic-gradient(${donutBackground});">
        <div class="donut-hole">
          <strong>${totalRusak}</strong>
          <span>Total Rusak</span>
        </div>
      </div>

      <div class="donut-legend">
        <div class="legend-item">
          <span class="legend-dot ringan"></span>
          <div>
            <strong>Rusak Ringan</strong>
            <span>${ringan} data (${persenRingan.toFixed(1)}%)</span>
          </div>
        </div>

        <div class="legend-item">
          <span class="legend-dot sedang"></span>
          <div>
            <strong>Rusak Sedang</strong>
            <span>${sedang} data (${persenSedang.toFixed(1)}%)</span>
          </div>
        </div>

        <div class="legend-item">
          <span class="legend-dot berat"></span>
          <div>
            <strong>Rusak Berat</strong>
            <span>${berat} data (${persenBerat.toFixed(1)}%)</span>
          </div>
        </div>
      </div>
    </div>
  `;

  if (totalEl) totalEl.textContent = `${totalRusak} data`;
}

/* =========================================================
   BAR CHART: Jenis Infrastruktur Terbanyak Rusak
========================================================= */
function renderChartJenis(jenisTerbanyak) {
  const body = document.getElementById('chartJenisBody');
  if (!body) return;

  if (!Array.isArray(jenisTerbanyak) || !jenisTerbanyak.length) {
    body.innerHTML = '<div class="chart-empty">Belum ada data kerusakan.</div>';
    return;
  }

  const max = Math.max(1, ...jenisTerbanyak.map(j => Number(j.total) || 0));

  body.innerHTML = jenisTerbanyak.map(j => {
    const total = Number(j.total) || 0;
    const width = Math.min(100, Math.max(4, (total / max) * 100));
    const r = Number(j.ringan) || 0;
    const s = Number(j.sedang) || 0;
    const b = Number(j.berat) || 0;
    const breakdown = `Ringan: ${r} | Sedang: ${s} | Berat: ${b}`;

    return `
      <div class="chart-row chart-row-jenis" title="${escapeHtml(j.nama)} (${breakdown})">
        <span class="chart-label label-wide" title="${escapeHtml(j.nama)}">${escapeHtml(j.nama)}</span>
        <div class="chart-track">
          <div class="chart-fill fill-mid" style="width:${width}%"></div>
        </div>
        <span class="chart-value">${total}</span>
      </div>
    `;
  }).join('');
}

/* =========================================================
   BAR CHART: Kerusakan Aset Berdasarkan Kecamatan
   3 Batang Berdampingan per Kecamatan:
   - Rusak Ringan (RR)
   - Rusak Sedang (RS)
   - Rusak Berat (RB)
========================================================= */
function renderChartKecamatan(kerusakanKecamatan) {
  const body = document.getElementById('chartKecamatanBody') || document.getElementById('chartTahunBody');
  const totalEl = document.getElementById('chartKecamatanTotal') || document.getElementById('chartTahunTotal');
  if (!body) return;

  if (!Array.isArray(kerusakanKecamatan) || !kerusakanKecamatan.length) {
    body.innerHTML = `
      <div class="chart-empty">
        Belum ada data kerusakan berdasarkan kecamatan.
      </div>
    `;
    if (totalEl) totalEl.textContent = '0 kecamatan';
    return;
  }

  const data = kerusakanKecamatan
    .map(item => ({
      kecamatan: String(item.kecamatan || '-').trim(),
      ringan: Number(item.ringan) || 0,
      sedang: Number(item.sedang) || 0,
      berat: Number(item.berat) || 0,
      total: Number(item.total) || 0
    }))
    .filter(item => item.total > 0)
    .sort((a, b) => b.total - a.total);

  if (!data.length) {
    body.innerHTML = `
      <div class="chart-empty">
        Belum ada aset yang mengalami kerusakan.
      </div>
    `;
    if (totalEl) totalEl.textContent = '0 kecamatan';
    return;
  }

  const width = Math.max(900, data.length * 110);
  const height = 470;

  const padLeft = 55;
  const padRight = 20;
  const padTop = 55;
  const padBottom = 95;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const nilaiMaks = Math.max(
    ...data.map(item => Math.max(item.ringan, item.sedang, item.berat))
  );

  const max = Math.max(
    10,
    Math.ceil(nilaiMaks / 5) * 5
  );

  const slotWidth = chartWidth / data.length;
  const barWidth = Math.min(22, slotWidth * 0.22);
  const barGap = 4;
  const totalBarsWidth = (3 * barWidth) + (2 * barGap);

  // Sumbu Y dan Garis Grid
  const grid = [];
  const step = max <= 10 ? 2 : (max <= 30 ? 5 : 10);
  for (let value = 0; value <= max; value += step) {
    const ratio = value / max;
    const y = padTop + chartHeight - (ratio * chartHeight);

    grid.push(`
      <line
        x1="${padLeft}"
        y1="${y}"
        x2="${width - padRight}"
        y2="${y}"
        class="bar-grid-line"
      />
      <text
        x="${padLeft - 12}"
        y="${y + 4}"
        text-anchor="end"
        class="bar-axis-value"
      >
        ${value}
      </text>
    `);
  }

  // Batang per Kecamatan
  const bars = data.map((item, index) => {
    const centerX = padLeft + (slotWidth * index) + (slotWidth / 2);
    const startX = centerX - (totalBarsWidth / 2);

    // 1. Rusak Ringan
    const ringanHeight = max > 0 ? (item.ringan / max) * chartHeight : 0;
    const ringanX = startX;
    const ringanY = padTop + chartHeight - ringanHeight;

    // 2. Rusak Sedang
    const sedangHeight = max > 0 ? (item.sedang / max) * chartHeight : 0;
    const sedangX = startX + barWidth + barGap;
    const sedangY = padTop + chartHeight - sedangHeight;

    // 3. Rusak Berat
    const beratHeight = max > 0 ? (item.berat / max) * chartHeight : 0;
    const beratX = startX + 2 * (barWidth + barGap);
    const beratY = padTop + chartHeight - beratHeight;

    // Label Kecamatan
    const kata = item.kecamatan.split(' ');
    const label = kata
      .map((word, i) => `
        <tspan
          x="${centerX}"
          dy="${i === 0 ? 0 : 14}"
        >
          ${escapeHtml(word)}
        </tspan>
      `)
      .join('');

    return `
      <!-- RUSAK RINGAN -->
      <rect
        x="${ringanX}"
        y="${ringanY}"
        width="${barWidth}"
        height="${ringanHeight}"
        rx="3"
        class="bar-ringan"
      >
        <title>${escapeHtml(item.kecamatan)}: ${item.ringan} Rusak Ringan</title>
      </rect>
      ${item.ringan > 0 ? `
        <text
          x="${ringanX + barWidth / 2}"
          y="${ringanY - 8}"
          text-anchor="middle"
          class="bar-value bar-value-ringan"
        >
          ${item.ringan}
        </text>
      ` : ''}

      <!-- RUSAK SEDANG -->
      <rect
        x="${sedangX}"
        y="${sedangY}"
        width="${barWidth}"
        height="${sedangHeight}"
        rx="3"
        class="bar-sedang"
      >
        <title>${escapeHtml(item.kecamatan)}: ${item.sedang} Rusak Sedang</title>
      </rect>
      ${item.sedang > 0 ? `
        <text
          x="${sedangX + barWidth / 2}"
          y="${sedangY - 8}"
          text-anchor="middle"
          class="bar-value bar-value-sedang"
        >
          ${item.sedang}
        </text>
      ` : ''}

      <!-- RUSAK BERAT -->
      <rect
        x="${beratX}"
        y="${beratY}"
        width="${barWidth}"
        height="${beratHeight}"
        rx="3"
        class="bar-berat"
      >
        <title>${escapeHtml(item.kecamatan)}: ${item.berat} Rusak Berat</title>
      </rect>
      ${item.berat > 0 ? `
        <text
          x="${beratX + barWidth / 2}"
          y="${beratY - 8}"
          text-anchor="middle"
          class="bar-value bar-value-berat"
        >
          ${item.berat}
        </text>
      ` : ''}

      <!-- NAMA KECAMATAN -->
      <text
        x="${centerX}"
        y="${padTop + chartHeight + 28}"
        text-anchor="middle"
        class="bar-kecamatan-label"
      >
        ${label}
      </text>
    `;
  }).join('');

  body.innerHTML = `
    <div class="bar-chart-wrapper">
      <!-- LEGEND -->
      <div class="bar-chart-legend">
        <div class="bar-legend-item">
          <span class="bar-legend-color ringan"></span>
          <span>Rusak Ringan (RR)</span>
        </div>

        <div class="bar-legend-item">
          <span class="bar-legend-color sedang"></span>
          <span>Rusak Sedang (RS)</span>
        </div>

        <div class="bar-legend-item">
          <span class="bar-legend-color berat"></span>
          <span>Rusak Berat (RB)</span>
        </div>
      </div>

      <!-- CHART SCROLL -->
      <div class="bar-chart-scroll">
        <svg
          viewBox="0 0 ${width} ${height}"
          width="100%"
          height="${height}"
          preserveAspectRatio="xMinYMin meet"
          aria-label="Grafik kerusakan aset berdasarkan kecamatan"
        >
          ${grid.join('')}
          ${bars}
          <text
            x="${padLeft - 50}"
            y="${padTop - 25}"
            class="bar-y-title"
          >
            Jumlah Aset
          </text>
        </svg>
      </div>
    </div>
  `;

  if (totalEl) {
    totalEl.textContent = `${data.length} kecamatan`;
  }
}

/* =========================================================
   TABEL DATA TERBARU
========================================================= */
function renderTabelTerbaru(terbaru) {
  const tbody = document.getElementById('tabelTerbaru');
  if (!tbody) return;

  if (!Array.isArray(terbaru) || !terbaru.length) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="5">Belum ada data.</td></tr>';
    return;
  }

  tbody.innerHTML = terbaru.map(t => `
    <tr>
      <td class="col-no">${escapeHtml(t.no)}</td>
      <td>${escapeHtml(t.nama)}</td>
      <td>${escapeHtml(t.lokasi || '-')}</td>
      <td><span class="badge ${badgeClassKondisi(t.kondisiSebelum)}">${escapeHtml(t.kondisiSebelum)}</span></td>
      <td><span class="badge ${badgeClassKondisi(t.kondisiSetelah)}">${escapeHtml(t.kondisiSetelah)}</span></td>
    </tr>
  `).join('');
}

/* =========================================================
   FETCH & RENDER DASHBOARD
========================================================= */
fetch('../api/dashboard.php', {
  credentials: 'same-origin',
  cache: 'no-store'
})
  .then(async res => {
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${text}`);
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error('Respons dashboard.php bukan JSON:', text);
      throw new Error('dashboard.php tidak mengembalikan JSON yang valid.');
    }
    return data;
  })
  .then(data => {
    // Stat Cards
    const elTotal = document.getElementById('statTotalAset');
    const elRingan = document.getElementById('statRingan');
    const elSedang = document.getElementById('statSedang');
    const elBerat = document.getElementById('statBerat');

    if (elTotal) elTotal.textContent = Number(data.totalAset) || 0;
    if (elRingan) elRingan.textContent = Number(data.ringan) || 0;
    if (elSedang) elSedang.textContent = Number(data.sedang) || 0;
    if (elBerat) elBerat.textContent = Number(data.berat) || 0;

    // Charts
    renderChartKondisi(data.ringan, data.sedang, data.berat, data.totalAset);
    renderChartJenis(data.jenisTerbanyak || []);
    renderChartKecamatan(data.kerusakanKecamatan || []);
    renderTabelTerbaru(data.terbaru || []);
  })
  .catch(err => {
    console.error('Gagal mengambil data dashboard:', err);

    ['statTotalAset', 'statRingan', 'statSedang', 'statBerat'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '—';
    });

    const kondisi = document.getElementById('chartKondisiBody');
    const jenis = document.getElementById('chartJenisBody');
    const kecamatan = document.getElementById('chartKecamatanBody') || document.getElementById('chartTahunBody');

    if (kondisi) kondisi.innerHTML = '<div class="chart-error">Data dashboard gagal dimuat.</div>';
    if (jenis) jenis.innerHTML = '<div class="chart-error">Data dashboard gagal dimuat.</div>';
    if (kecamatan) kecamatan.innerHTML = '<div class="chart-error">Data dashboard gagal dimuat.</div>';
  });
