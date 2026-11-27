/* ============================================================
   app.js — Inventaris Lab Jaringan TKJ
   Setiadi Pamungkas | Absen 30 | 12 TKJ 2
   SMK Negeri 2 Pekalongan
   Default Data: 14 Perangkat | Items Per Page: 10
   Theme: Dark Slate Charcoal (Dark Abu)
   ============================================================ */

'use strict';

// ===================== DEFAULT 14 PERANGKAT =====================
const DEFAULT_INVENTORY = [
  {
    "id": 1,
    "nama_alat": "Switch Cisco Catalyst 2960",
    "kategori": "Networking",
    "merk": "Cisco",
    "kondisi": "Baik",
    "nomor_rak": "R1-S1",
    "tahun_pengadaan": 2021
  },
  {
    "id": 2,
    "nama_alat": "Router MikroTik RB951",
    "kategori": "Networking",
    "merk": "MikroTik",
    "kondisi": "Baik",
    "nomor_rak": "R1-S2",
    "tahun_pengadaan": 2020
  },
  {
    "id": 3,
    "nama_alat": "Laptop Lenovo IdeaPad 3",
    "kategori": "Komputer",
    "merk": "Lenovo",
    "kondisi": "Baik",
    "nomor_rak": "M1",
    "tahun_pengadaan": 2022
  },
  {
    "id": 4,
    "nama_alat": "Crimping Tool RJ45",
    "kategori": "Tools",
    "merk": "No Brand",
    "kondisi": "Baik",
    "nomor_rak": "R2-S1",
    "tahun_pengadaan": 2019
  },
  {
    "id": 5,
    "nama_alat": "Patch Panel 24 Port",
    "kategori": "Networking",
    "merk": "Panduit",
    "kondisi": "Rusak Ringan",
    "nomor_rak": "R1-S3",
    "tahun_pengadaan": 2018
  },
  {
    "id": 6,
    "nama_alat": "UPS APC 650VA",
    "kategori": "Power",
    "merk": "APC",
    "kondisi": "Baik",
    "nomor_rak": "R2-S2",
    "tahun_pengadaan": 2021
  },
  {
    "id": 7,
    "nama_alat": "Kabel UTP CAT6 (Rol 305m)",
    "kategori": "Kabel",
    "merk": "Belden",
    "kondisi": "Baik",
    "nomor_rak": "R3-S1",
    "tahun_pengadaan": 2023
  },
  {
    "id": 8,
    "nama_alat": "Access Point TP-Link EAP245",
    "kategori": "Networking",
    "merk": "TP-Link",
    "kondisi": "Rusak Berat",
    "nomor_rak": "R1-S4",
    "tahun_pengadaan": 2019
  },
  {
    "id": 9,
    "nama_alat": "Server Rack 12U",
    "kategori": "Rack",
    "merk": "Dafon",
    "kondisi": "Baik",
    "nomor_rak": "R1",
    "tahun_pengadaan": 2020
  },
  {
    "id": 10,
    "nama_alat": "Tester Kabel LAN",
    "kategori": "Tools",
    "merk": "Generic",
    "kondisi": "Baik",
    "nomor_rak": "R2-S1",
    "tahun_pengadaan": 2022
  },
  {
    "id": 11,
    "nama_alat": "Monitor 21\" LG",
    "kategori": "Komputer",
    "merk": "LG",
    "kondisi": "Baik",
    "nomor_rak": "M2",
    "tahun_pengadaan": 2021
  },
  {
    "id": 12,
    "nama_alat": "Keyboard + Mouse Logitech",
    "kategori": "Peripheral",
    "merk": "Logitech",
    "kondisi": "Rusak Ringan",
    "nomor_rak": "M2",
    "tahun_pengadaan": 2020
  },
  {
    "id": 13,
    "nama_alat": "Optical Time Domain Reflectometer (OTDR)",
    "kategori": "Tools",
    "merk": "Anritsu",
    "kondisi": "Baik",
    "nomor_rak": "R2-S3",
    "tahun_pengadaan": 2023
  },
  {
    "id": 14,
    "nama_alat": "Fusion Splicer Fiber Optik",
    "kategori": "Tools",
    "merk": "Ilsintech",
    "kondisi": "Baik",
    "nomor_rak": "R2-S3",
    "tahun_pengadaan": 2022
  }
];

// ===================== STATE =====================
let inventory = [];
let filteredData = [];
let sortKey = '';
let sortDir = 'asc';
let currentPage = 1;
const ITEMS_PER_PAGE = 10;
let deleteTargetId = null;
let formOpen = true;

// Palette for visual donuts (Clean Tech / Slate Harmonized)
const KONDISI_COLORS = {
  'Baik':         '#10b981',
  'Rusak Ringan': '#f59e0b',
  'Rusak Berat':  '#ef4444'
};

const KATEGORI_COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899', '#64748b', '#14b8a6'
];

const TAHUN_COLORS = [
  '#3b82f6', '#06b6d4', '#10b981', '#8b5cf6', '#f59e0b', '#64748b', '#ec4899', '#6366f1'
];

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadData(true);
  startLiveClock();
  initGlobalListeners();

  // Subtle entrance preloader fade out
  setTimeout(hidePreloader, 400);
});

// Fallback to guarantee preloader is always dismissed
window.addEventListener('load', () => {
  setTimeout(hidePreloader, 350);
});
setTimeout(hidePreloader, 900);

// ===================== PRELOADER DISMISSAL =====================
function hidePreloader() {
  const preloader = document.getElementById('appPreloader');
  if (preloader && !preloader.classList.contains('fade-out')) {
    preloader.classList.add('fade-out');
    setTimeout(() => {
      if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
    }, 450);
  }
}

// ===================== NUMBER COUNTER ANIMATION =====================
function animateCounter(id, endVal, suffix = '', duration = 600) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = 0;
  const end = parseInt(endVal, 10) || 0;
  if (end === 0) {
    el.textContent = '0' + suffix;
    return;
  }
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * ease);
    el.textContent = current + suffix;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = end + suffix;
    }
  }
  requestAnimationFrame(update);
}

// ===================== THEME TOGGLE (DARK / LIGHT) =====================
function initTheme() {
  const saved = localStorage.getItem('labtkj_theme') || 'dark';
  setTheme(saved, false);
}

function setTheme(theme, notify = true) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('labtkj_theme', theme);

  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');

  if (theme === 'light') {
    if (icon) icon.className = 'fa-solid fa-sun';
    if (text) text.textContent = 'Light';
  } else {
    if (icon) icon.className = 'fa-solid fa-moon';
    if (text) text.textContent = 'Dark';
  }

  if (notify) {
    showToast(`Mode ${theme === 'light' ? 'Terang' : 'Gelap'} diaktifkan.`, 'info');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  setTheme(next, true);
}

// ===================== LIVE CLOCK (WIB) =====================
function startLiveClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const clockEl = document.getElementById('liveClock');
  if (!clockEl) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s} WIB`;
}

function initGlobalListeners() {
  // ESC to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDeleteModal();
    }
  });

  // Backdrop click to dismiss delete modal
  window.addEventListener('click', (e) => {
    const delModal = document.getElementById('deleteModal');
    if (e.target === delModal) closeDeleteModal();
  });
}

// ===================== DATA STORAGE =====================
function loadData(initial = false) {
  const saved = localStorage.getItem('labtkj_inventory_v3');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      inventory = Array.isArray(parsed) && parsed.length > 0 ? parsed : JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    } catch {
      inventory = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    }
  } else {
    inventory = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    saveData();
  }
  applyFilters();
  updateStats(initial);
  renderDonuts(initial);
}

function saveData() {
  localStorage.setItem('labtkj_inventory_v3', JSON.stringify(inventory));
}

// Reset data back to default 14 items
function confirmResetData() {
  if (confirm('Kembalikan semua data inventaris ke 14 data bawaan? Perubahan CRUD yang telah Anda buat akan di-reset.')) {
    inventory = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    saveData();
    resetForm();
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    const filterCat = document.getElementById('filterKategori');
    if (filterCat) filterCat.value = '';
    const filterKon = document.getElementById('filterKondisi');
    if (filterKon) filterKon.value = '';
    sortKey = '';
    currentPage = 1;
    applyFilters();
    updateStats();
    renderDonuts();
    showToast('Data berhasil dikembalikan ke 14 perangkat bawaan.', 'success');
  }
}

// ===================== ACCORDION & FORM ACTIONS =====================
function toggleForm() {
  formOpen = !formOpen;
  const body = document.getElementById('formBody');
  const toggleBtn = document.getElementById('accordionToggle');
  if (body) body.classList.toggle('collapsed', !formOpen);
  if (toggleBtn) toggleBtn.parentElement.classList.toggle('collapsed', !formOpen);
}

function focusAddForm() {
  resetForm();
  if (!formOpen) {
    toggleForm();
  }
  const panel = document.getElementById('formPanel');
  if (panel) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  setTimeout(() => {
    const input = document.getElementById('fNamaAlat');
    if (input) input.focus();
  }, 250);
}

function resetForm() {
  document.getElementById('editId').value = '';
  document.getElementById('fNamaAlat').value = '';
  document.getElementById('fKategori').value = '';
  document.getElementById('fKondisi').value = '';
  document.getElementById('fMerk').value = '';
  document.getElementById('fRak').value = '';
  document.getElementById('fTahun').value = '';

  document.getElementById('formHeaderTitle').textContent = 'Tambah Perangkat';
  document.getElementById('formHeaderIcon').className = 'fa-solid fa-circle-plus';
  document.getElementById('btnSubmitForm').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Simpan Perangkat';

  const panel = document.getElementById('formPanel');
  if (panel) panel.classList.remove('edit-active');
}

function editItem(id) {
  const item = inventory.find(d => Number(d.id) === Number(id));
  if (!item) return;

  document.getElementById('editId').value = item.id;
  document.getElementById('fNamaAlat').value = item.nama_alat || '';
  document.getElementById('fKategori').value = item.kategori || '';
  document.getElementById('fKondisi').value = item.kondisi || 'Baik';
  document.getElementById('fMerk').value = item.merk === '-' ? '' : (item.merk || '');
  document.getElementById('fRak').value = item.nomor_rak === '-' ? '' : (item.nomor_rak || '');
  document.getElementById('fTahun').value = item.tahun_pengadaan === '-' ? '' : (item.tahun_pengadaan || '');

  document.getElementById('formHeaderTitle').textContent = 'Edit Perangkat';
  document.getElementById('formHeaderIcon').className = 'fa-solid fa-pen-to-square';
  document.getElementById('btnSubmitForm').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Perbarui Perangkat';

  const panel = document.getElementById('formPanel');
  if (panel) {
    panel.classList.add('edit-active');
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (!formOpen) {
    toggleForm();
  }

  setTimeout(() => {
    document.getElementById('fNamaAlat').focus();
  }, 250);
}

function handleFormSubmit(event) {
  event.preventDefault();

  const editIdVal = document.getElementById('editId').value.trim();
  const namaAlat = document.getElementById('fNamaAlat').value.trim();
  const kategori = document.getElementById('fKategori').value.trim();
  const kondisi = document.getElementById('fKondisi').value.trim();
  const merk = document.getElementById('fMerk').value.trim();
  const nomorRak = document.getElementById('fRak').value.trim();
  const tahunRaw = document.getElementById('fTahun').value.trim();
  const tahunPengadaan = tahunRaw ? parseInt(tahunRaw, 10) : '-';

  if (!namaAlat || !kategori || !kondisi) {
    showToast('Nama Alat, Kategori, dan Kondisi wajib diisi.', 'error');
    return;
  }

  if (editIdVal) {
    // Mode EDIT
    const targetId = Number(editIdVal);
    const index = inventory.findIndex(d => Number(d.id) === targetId);
    if (index !== -1) {
      inventory[index] = {
        ...inventory[index],
        nama_alat: namaAlat,
        kategori: kategori,
        kondisi: kondisi,
        merk: merk || '-',
        nomor_rak: nomorRak || '-',
        tahun_pengadaan: tahunPengadaan
      };
      saveData();
      applyFilters();
      updateStats();
      renderDonuts();
      resetForm();
      showToast('Perangkat berhasil diperbarui.', 'success');
    }
  } else {
    // Mode TAMBAH BARU: Prepend ke index 0 (paling atas di Page 1)
    const newId = inventory.length > 0 ? Math.max(...inventory.map(d => Number(d.id) || 0)) + 1 : 1;
    const newItem = {
      id: newId,
      nama_alat: namaAlat,
      kategori: kategori,
      kondisi: kondisi,
      merk: merk || '-',
      nomor_rak: nomorRak || '-',
      tahun_pengadaan: tahunPengadaan
    };

    inventory.unshift(newItem);

    // Reset filter & pencarian agar item langsung muncul di baris 1 Halaman 1
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    const filterCat = document.getElementById('filterKategori');
    if (filterCat) filterCat.value = '';
    const filterKon = document.getElementById('filterKondisi');
    if (filterKon) filterKon.value = '';
    sortKey = '';
    currentPage = 1;

    saveData();
    applyFilters();
    updateStats();
    renderDonuts();
    resetForm();
    showToast(`"${namaAlat}" berhasil ditambahkan di urutan pertama!`, 'success');
  }
}

// ===================== MODAL: HAPUS =====================
function openDeleteModal(id) {
  const item = inventory.find(d => Number(d.id) === Number(id));
  if (!item) return;

  deleteTargetId = Number(id);
  const textEl = document.getElementById('deleteModalText');
  if (textEl) {
    textEl.textContent = `Apakah Anda yakin ingin menghapus "${item.nama_alat}"? Data yang dihapus tidak dapat dipulihkan.`;
  }

  const modal = document.getElementById('deleteModal');
  if (modal) modal.classList.add('show');
}

function closeDeleteModal() {
  const modal = document.getElementById('deleteModal');
  if (modal) modal.classList.remove('show');
  deleteTargetId = null;
}

function executeDelete() {
  if (deleteTargetId === null) return;

  const item = inventory.find(d => Number(d.id) === deleteTargetId);
  const name = item ? item.nama_alat : 'Perangkat';

  inventory = inventory.filter(d => Number(d.id) !== deleteTargetId);
  saveData();

  // Validate pagination
  const totalPages = Math.ceil(inventory.length / ITEMS_PER_PAGE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  applyFilters();
  updateStats();
  renderDonuts();
  closeDeleteModal();
  showToast(`"${name}" berhasil dihapus.`, 'info');
}

// ===================== STATS & DONUT CHARTS =====================
function updateStats(animate = false) {
  const total = inventory.length;
  const baik = inventory.filter(d => d.kondisi === 'Baik').length;
  const ringan = inventory.filter(d => d.kondisi === 'Rusak Ringan').length;
  const berat = inventory.filter(d => d.kondisi === 'Rusak Berat').length;

  if (animate) {
    animateCounter('statTotal', total);
    animateCounter('statBaik', baik);
    animateCounter('statRingan', ringan);
    animateCounter('statBerat', berat);
  } else {
    const statTotal = document.getElementById('statTotal');
    const statBaik = document.getElementById('statBaik');
    const statRingan = document.getElementById('statRingan');
    const statBerat = document.getElementById('statBerat');

    if (statTotal) statTotal.textContent = total;
    if (statBaik) statBaik.textContent = baik;
    if (statRingan) statRingan.textContent = ringan;
    if (statBerat) statBerat.textContent = berat;
  }
}

function renderDonuts(animate = false) {
  renderKondisiDonut(animate);
  renderKategoriDonut();
  renderTahunDonut();
}

function renderKondisiDonut(animate = false) {
  const total = inventory.length || 1;
  const baik = inventory.filter(d => d.kondisi === 'Baik').length;
  const ringan = inventory.filter(d => d.kondisi === 'Rusak Ringan').length;
  const berat = inventory.filter(d => d.kondisi === 'Rusak Berat').length;

  const pctBaik = Math.round((baik / total) * 100);
  if (animate) {
    animateCounter('donutKondisiPct', pctBaik, '%');
  } else {
    const pctEl = document.getElementById('donutKondisiPct');
    if (pctEl) pctEl.textContent = `${pctBaik}%`;
  }

  const segments = [
    { value: baik, color: KONDISI_COLORS['Baik'] },
    { value: ringan, color: KONDISI_COLORS['Rusak Ringan'] },
    { value: berat, color: KONDISI_COLORS['Rusak Berat'] }
  ];

  drawDonut('donutKondisi', segments, total);

  const lgEl = document.getElementById('lgKondisi');
  if (lgEl) {
    lgEl.innerHTML = `
      <div class="legend-row">
        <div class="legend-label-group">
          <span class="legend-dot" style="background: ${KONDISI_COLORS['Baik']};"></span>
          <span class="legend-text">Baik</span>
        </div>
        <span class="legend-badge">${baik}</span>
      </div>
      <div class="legend-row">
        <div class="legend-label-group">
          <span class="legend-dot" style="background: ${KONDISI_COLORS['Rusak Ringan']};"></span>
          <span class="legend-text">Rusak Ringan</span>
        </div>
        <span class="legend-badge">${ringan}</span>
      </div>
      <div class="legend-row">
        <div class="legend-label-group">
          <span class="legend-dot" style="background: ${KONDISI_COLORS['Rusak Berat']};"></span>
          <span class="legend-text">Rusak Berat</span>
        </div>
        <span class="legend-badge">${berat}</span>
      </div>
    `;
  }
}

function renderKategoriDonut() {
  const map = {};
  inventory.forEach(i => {
    const k = i.kategori || 'Lainnya';
    map[k] = (map[k] || 0) + 1;
  });

  const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
  const total = inventory.length || 1;

  const segments = entries.map(([label, value], idx) => ({
    value,
    color: KATEGORI_COLORS[idx % KATEGORI_COLORS.length]
  }));

  drawDonut('donutKategori', segments, total);

  const totalKatCount = entries.length;
  const pctEl = document.getElementById('donutKategoriPct');
  if (pctEl) pctEl.textContent = totalKatCount;

  const lgEl = document.getElementById('lgKategori');
  if (lgEl) {
    lgEl.innerHTML = entries.slice(0, 4).map(([label, value], idx) => `
      <div class="legend-row">
        <div class="legend-label-group">
          <span class="legend-dot" style="background: ${KATEGORI_COLORS[idx % KATEGORI_COLORS.length]};"></span>
          <span class="legend-text">${escapeHtml(label)}</span>
        </div>
        <span class="legend-badge">${value}</span>
      </div>
    `).join('');
  }
}

function renderTahunDonut() {
  const map = {};
  inventory.forEach(i => {
    const y = i.tahun_pengadaan || 'N/A';
    map[y] = (map[y] || 0) + 1;
  });

  const entries = Object.entries(map).sort((a, b) => parseInt(b[0]) - parseInt(a[0]));
  const total = inventory.length || 1;

  const segments = entries.map(([label, value], idx) => ({
    value,
    color: TAHUN_COLORS[idx % TAHUN_COLORS.length]
  }));

  drawDonut('donutTahun', segments, total);

  const latestYear = entries[0]?.[0] || '-';
  const pctEl = document.getElementById('donutTahunPct');
  if (pctEl) pctEl.textContent = latestYear;

  const lgEl = document.getElementById('lgTahun');
  if (lgEl) {
    lgEl.innerHTML = entries.slice(0, 4).map(([label, value], idx) => `
      <div class="legend-row">
        <div class="legend-label-group">
          <span class="legend-dot" style="background: ${TAHUN_COLORS[idx % TAHUN_COLORS.length]};"></span>
          <span class="legend-text">${escapeHtml(String(label))}</span>
        </div>
        <span class="legend-badge">${value}</span>
      </div>
    `).join('');
  }
}

function drawDonut(svgId, segments, total) {
  const svg = document.getElementById(svgId);
  if (!svg) return;

  const cx = 48, cy = 48, r = 35;
  const circumference = 2 * Math.PI * r; // ~219.91

  // Remove existing segments
  const oldSegments = svg.querySelectorAll('.donut-segment');
  oldSegments.forEach(el => el.remove());

  let accumulated = 0;
  segments.forEach(seg => {
    if (seg.value <= 0) return;
    const ratio = seg.value / total;
    const strokeDash = ratio * circumference;
    const strokeOffset = accumulated * circumference;

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', cx);
    circle.setAttribute('cy', cy);
    circle.setAttribute('r', r);
    circle.setAttribute('class', 'donut-segment');
    circle.setAttribute('stroke', seg.color);
    circle.setAttribute('stroke-dasharray', `${strokeDash} ${circumference}`);
    circle.setAttribute('stroke-dashoffset', `-${strokeOffset}`);

    svg.appendChild(circle);
    accumulated += ratio;
  });
}

// ===================== SEARCH, FILTER & SORT =====================
function handleSearch() {
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  const searchInput = document.getElementById('searchInput');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  const filterKon = document.getElementById('filterKondisi');
  const selectedKon = filterKon ? filterKon.value : '';

  const filterCat = document.getElementById('filterKategori');
  const selectedCat = filterCat ? filterCat.value : '';

  filteredData = inventory.filter(item => {
    if (query) {
      const matchNama = (item.nama_alat || '').toLowerCase().includes(query);
      const matchMerk = (item.merk || '').toLowerCase().includes(query);
      const matchRak = (item.nomor_rak || '').toLowerCase().includes(query);
      const matchKat = (item.kategori || '').toLowerCase().includes(query);
      const matchKon = (item.kondisi || '').toLowerCase().includes(query);
      const matchThn = String(item.tahun_pengadaan || '').includes(query);
      if (!matchNama && !matchMerk && !matchRak && !matchKat && !matchKon && !matchThn) {
        return false;
      }
    }

    if (selectedKon && item.kondisi !== selectedKon) return false;
    if (selectedCat && item.kategori !== selectedCat) return false;

    return true;
  });

  // Sorting
  if (sortKey) {
    filteredData.sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const tableCount = document.getElementById('tableCount');
  if (tableCount) {
    tableCount.textContent = `${filteredData.length} Item`;
  }

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  renderTable();
  renderPagination();
}

function sortTable(key) {
  if (sortKey === key) {
    sortDir = sortDir === 'asc' ? 'desc' : 'asc';
  } else {
    sortKey = key;
    sortDir = 'asc';
  }
  applyFilters();
}

// ===================== RENDER TABLE =====================
function renderTable() {
  const tbody = document.getElementById('tableBody');
  const emptyState = document.getElementById('emptyState');
  const footerInfo = document.getElementById('footerInfo');

  if (!tbody) return;
  tbody.innerHTML = '';

  if (filteredData.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    if (footerInfo) footerInfo.textContent = 'Menampilkan 0 dari 0 perangkat';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length);
  const pageItems = filteredData.slice(startIndex, endIndex);

  if (footerInfo) {
    footerInfo.textContent = `Menampilkan ${startIndex + 1}–${endIndex} dari ${filteredData.length} perangkat`;
  }

  pageItems.forEach((item, idx) => {
    const rowNum = startIndex + idx + 1;
    const tr = document.createElement('tr');

    let badgeClass = 'baik';
    let iconClass = 'fa-check';
    if (item.kondisi === 'Rusak Ringan') {
      badgeClass = 'ringan';
      iconClass = 'fa-triangle-exclamation';
    } else if (item.kondisi === 'Rusak Berat') {
      badgeClass = 'berat';
      iconClass = 'fa-xmark';
    }

    tr.innerHTML = `
      <td style="color: var(--text-subtle); font-weight: 600;">${rowNum}</td>
      <td>
        <span class="device-name-text">${escapeHtml(item.nama_alat)}</span>
      </td>
      <td>
        <span class="badge-kat">${escapeHtml(item.kategori || '-')}</span>
      </td>
      <td>${escapeHtml(item.merk || '-')}</td>
      <td>
        <i class="fa-solid fa-box-archive" style="color: var(--text-subtle); margin-right: 5px; font-size: 11px;"></i>
        ${escapeHtml(item.nomor_rak || '-')}
      </td>
      <td>${item.tahun_pengadaan || '-'}</td>
      <td>
        <span class="badge-kondisi ${badgeClass}">
          <i class="fa-solid ${iconClass}"></i>
          ${escapeHtml(item.kondisi)}
        </span>
      </td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn-icon-action" onclick="editItem(${item.id})" title="Edit Perangkat">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button class="btn-icon-action delete" onclick="openDeleteModal(${item.id})" title="Hapus Perangkat">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ===================== PAGINATION =====================
function renderPagination() {
  const container = document.getElementById('pagination');
  if (!container) return;
  container.innerHTML = '';

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  if (totalPages <= 1) return;

  // Prev Button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'page-btn';
  prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
      renderPagination();
    }
  };
  container.appendChild(prevBtn);

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement('button');
    pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
    pageBtn.textContent = i;
    pageBtn.onclick = () => {
      currentPage = i;
      renderTable();
      renderPagination();
    };
    container.appendChild(pageBtn);
  }

  // Next Button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'page-btn';
  nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderTable();
      renderPagination();
    }
  };
  container.appendChild(nextBtn);
}

// ===================== IMPORT & EXPORT =====================
function triggerImport() {
  const input = document.getElementById('importFileInput');
  if (input) input.click();
}

function handleFileImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data) && data.length > 0) {
        inventory = data;
        saveData();
        currentPage = 1;
        applyFilters();
        updateStats();
        renderDonuts();
        showToast(`Berhasil mengimpor ${data.length} perangkat!`, 'success');
      } else {
        showToast('Format JSON tidak sesuai: Harus berupa daftar array perangkat.', 'error');
      }
    } catch (err) {
      showToast('Gagal membaca file JSON: ' + err.message, 'error');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function exportCSV() {
  if (inventory.length === 0) {
    showToast('Tidak ada data inventaris untuk diekspor.', 'error');
    return;
  }

  const headers = ['ID', 'Nama Alat', 'Kategori', 'Merk', 'Kondisi', 'Nomor Rak / Meja', 'Tahun Pengadaan'];
  const rows = inventory.map(d => [
    d.id,
    `"${(d.nama_alat || '').replace(/"/g, '""')}"`,
    `"${(d.kategori || '').replace(/"/g, '""')}"`,
    `"${(d.merk || '').replace(/"/g, '""')}"`,
    `"${(d.kondisi || '').replace(/"/g, '""')}"`,
    `"${(d.nomor_rak || '').replace(/"/g, '""')}"`,
    d.tahun_pengadaan || ''
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `inventaris_lab_tkj_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('File CSV berhasil diunduh.', 'success');
}

// ===================== TOAST NOTIFICATION =====================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-msg toast-${type}`;

  let icon = 'fa-circle-info';
  if (type === 'success') icon = 'fa-circle-check';
  if (type === 'error') icon = 'fa-circle-exclamation';

  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3200);
}

// ===================== UTILITY =====================
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
