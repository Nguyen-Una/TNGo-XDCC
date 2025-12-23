// ================= RENT.JS – FIXED & STABLE =================

// ===== AUTH =====
const rentUser = JSON.parse(sessionStorage.getItem('tngo_current_user'));
if (!rentUser) window.location.href = 'index.html';

// ===== WALLET (CHỈ SỐ DƯ – KHÔNG GHI NỢ) =====
function calculateWallet(phone) {
  const key = `tngo_transactions_${phone}`;
  const txs = JSON.parse(localStorage.getItem(key) || '[]');

  let balance = 0;
  txs.forEach(tx => {
    balance += Number(tx.amount || 0);
  });

  return { balance };
}

function formatMoney(v) {
  return new Intl.NumberFormat('vi-VN').format(v) + ' đ';
}

function formatDateTime(d) {
  return new Date(d).toLocaleString('vi-VN');
}

// ===== STATE =====
let rentData = {};
let rentTimer = null;

// ===== STATIONS =====
const stations = [
  'Trạm Hồ Gươm',
  'Trạm Văn Miếu',
  'Trạm Hồ Tây',
  'Trạm Bách Khoa'
];

function resetRentData() {
  rentData = {
    bikeCode: '',
    startStation: '',
    endStation: '',
    rentTime: null,
    returnTime: null,
    durationSeconds: 0,
    price: 0
  };
}

// =================================================
// STEP 1 – CHỌN TRẠM THUÊ
// =================================================
function renderStartStations() {
  const list = document.getElementById('startStationList');
  if (!list) return;

  list.innerHTML = '';
  stations.forEach(st => {
    const div = document.createElement('div');
    div.className = 'station-item';
    div.textContent = st;

    div.onclick = () => {
      document
        .querySelectorAll('#startStationList .station-item')
        .forEach(i => i.classList.remove('selected'));

      div.classList.add('selected');
      rentData.startStation = st;
    };

    list.appendChild(div);
  });
}

// =================================================
// START RENT
// =================================================
function startRent() {
  const wallet = calculateWallet(rentUser.phone);

  // ❗ KHÔNG CHO THUÊ KHI SỐ DƯ = 0
  if (wallet.balance <= 0) {
    alert('Số dư của bạn hiện bằng 0. Vui lòng nạp tiền trước khi thuê xe.');
    return;
  }

  const codeInput = document.getElementById('bikeCode');
  if (!codeInput?.value.trim() || !rentData.startStation) {
    alert('Vui lòng nhập mã xe và chọn trạm thuê');
    return;
  }

  rentData.bikeCode = codeInput.value.trim();
  rentData.rentTime = new Date();
  rentData.durationSeconds = 0;

  document.getElementById('displayBikeCode').textContent = rentData.bikeCode;
  document.getElementById('displayRentTime').textContent =
    formatDateTime(rentData.rentTime);
  document.getElementById('displayDuration').textContent = '00:00:00';

  toggleRentStep(1, 2);
  startTimer();

  // ✅ HIỆN POPUP
  showRentPopup();
  // 🔒 ĐÁNH DẤU ĐANG THUÊ XE
sessionStorage.setItem('tngo_is_renting', 'true');
}

// =================================================
// TIMER – HH:MM:SS (REAL TIME)
// =================================================
function startTimer() {
  clearInterval(rentTimer);

  rentTimer = setInterval(() => {
    const diff = Math.floor(
      (Date.now() - rentData.rentTime.getTime()) / 1000
    );
    rentData.durationSeconds = diff;

    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');

    document.getElementById('displayDuration').textContent =
      `${h}:${m}:${s}`;

    // ✅ CẬP NHẬT TIMER POPUP
    updateRentPopupTimer(diff);

  }, 1000);
}

// =================================================
// STEP 2 → STEP 3 (TRẢ XE)
// =================================================
function returnBike() {
  renderEndStations();
  toggleRentStep(2, 3);
}

// QUAY LẠI ĐANG THUÊ
function backToRiding() {
  toggleRentStep(3, 2);
}

// =================================================
// STEP 3 – CHỌN TRẠM TRẢ
// =================================================
function renderEndStations() {
  const list = document.getElementById('stationList');
  const btn = document.getElementById('confirmStationBtn');
  if (!list || !btn) return;

  btn.disabled = true;
  list.innerHTML = '';

  stations.forEach(st => {
    const div = document.createElement('div');
    div.className = 'station-item';
    div.textContent = st;

    div.onclick = () => {
      document
        .querySelectorAll('#stationList .station-item')
        .forEach(i => i.classList.remove('selected'));

      div.classList.add('selected');
      rentData.endStation = st;
      btn.disabled = false;
    };

    list.appendChild(div);
  });
}

// =================================================
// CONFIRM STATION + BILL
// =================================================
function confirmStation() {
  // ✅ CHỈ DỪNG TIMER Ở ĐÂY
  clearInterval(rentTimer);
  // 🔓 KẾT THÚC THUÊ XE
sessionStorage.removeItem('tngo_is_renting');


  // ✅ Chốt thời điểm trả xe
  rentData.returnTime = new Date();

  // ===== TÍNH THỜI GIAN THUÊ =====
  const totalSeconds = rentData.durationSeconds;

  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  const durationText = `${hours}:${minutes}:${seconds}`;

  // ===== TÍNH TIỀN =====
  const billMinutes = Math.ceil(totalSeconds / 60);
  rentData.price = 5000 + Math.max(0, billMinutes - 30) * 200;

  // ===== HIỂN THỊ HÓA ĐƠN =====
  document.getElementById('paymentBikeCode').textContent = rentData.bikeCode;

  document.getElementById('paymentStation').textContent =
    `${rentData.startStation} → ${rentData.endStation}`;

  document.getElementById('paymentDuration').textContent = durationText;

  document.getElementById('paymentRentTime').textContent =
    formatDateTime(rentData.rentTime);

  document.getElementById('paymentReturnTime').textContent =
    formatDateTime(rentData.returnTime);

  document.getElementById('totalPrice').textContent =
    formatMoney(rentData.price);

  // ===== SỐ DƯ =====
  const wallet = calculateWallet(rentUser.phone);
  document.getElementById('currentBalance').textContent =
    formatMoney(wallet.balance);

  // ===== CHUYỂN SANG STEP HÓA ĐƠN =====
  toggleRentStep(3, 4);
  
  updatePaymentAvailability();

}


// =================================================
// PAYMENT
// =================================================
function processPayment() {
  const wallet = calculateWallet(rentUser.phone);

  if (wallet.balance < rentData.price) {
    updatePaymentAvailability();
    alert('❗ Vui lòng nạp thêm tiền để thanh toán.');
    return;
  }

  const key = `tngo_transactions_${rentUser.phone}`;
  const txs = JSON.parse(localStorage.getItem(key) || '[]');

  txs.unshift({
    type: 'rent',
    amount: -rentData.price,
    bike: rentData.bikeCode,
    from: rentData.startStation,
    to: rentData.endStation,
    duration: rentData.durationSeconds,
    date: new Date().toISOString()
  });

  localStorage.setItem(key, JSON.stringify(txs));

  const updated = calculateWallet(rentUser.phone);
  document.getElementById('remainingBalance').textContent =
    formatMoney(updated.balance);

  hideRentPopup();
  toggleRentStep(4, 5);
}


// =================================================
// POPUP CONTROL
// =================================================
function showRentPopup() {
  const popup = document.getElementById('rentPopup');
  if (popup) popup.classList.remove('hidden');
}

function hideRentPopup() {
  const popup = document.getElementById('rentPopup');
  if (popup) popup.classList.add('hidden');
}

function updateRentPopupTimer(seconds) {
  const el = document.getElementById('rentPopupTimer');
  if (!el) return;

  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');

  el.textContent = `${h}:${m}:${s}`;
}

// =================================================
// NEW RENT
// =================================================
function newRent() {
  resetRentData();
  hideRentPopup();
  toggleRentStep(5, 1);
  renderStartStations();
}

// =================================================
// STEP CONTROL
// =================================================
function toggleRentStep(from, to) {
  document.getElementById(`rentStep${from}`)?.classList.add('hidden');
  document.getElementById(`rentStep${to}`)?.classList.remove('hidden');
}

// ===== EXPOSE =====
window.startRent = startRent;
window.returnBike = returnBike;
window.backToRiding = backToRiding;
window.confirmStation = confirmStation;
window.processPayment = processPayment;
window.newRent = newRent;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  resetRentData();
  renderStartStations();
});

function updatePaymentAvailability() {
  const wallet = calculateWallet(rentUser.phone);
  const payBtn = document.getElementById('payBtn');
  const notice = document.getElementById('paymentNotice');

  if (!payBtn) return;

  if (wallet.balance < rentData.price) {
    payBtn.disabled = true;
    payBtn.classList.add('disabled');

    if (notice) {
      notice.textContent =
        `⚠️ Số dư không đủ. Cần thêm ${formatMoney(
          rentData.price - wallet.balance
        )} để thanh toán.`;
      notice.classList.remove('hidden');
    }
  } else {
    payBtn.disabled = false;
    payBtn.classList.remove('disabled');

    if (notice) {
      notice.textContent = '';
      notice.classList.add('hidden');
    }
  }
}
