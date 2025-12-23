// ================= WALLET.JS – CLEAN (NO DEBT) =================

// ===== AUTH =====
const user = JSON.parse(sessionStorage.getItem('tngo_current_user'));
if (!user) location.href = 'index.html';

const TX_KEY = `tngo_transactions_${user.phone}`;
let selectedAmount = null;

// ===== CALCULATE WALLET =====
function calculateWallet() {
  const txs = JSON.parse(localStorage.getItem(TX_KEY) || '[]');
  let balance = 0;

  txs.forEach(tx => {
    balance += Number(tx.amount || 0);
  });

  return { balance };
}

function formatMoney(v) {
  return new Intl.NumberFormat('vi-VN').format(v) + ' đ';
}

// ===== SELECT AMOUNT =====
function initAmountSelection() {
  document.querySelectorAll('.amount-box').forEach(box => {
    box.onclick = () => {
      selectedAmount = Number(box.dataset.amount);
      document.querySelectorAll('.amount-box')
        .forEach(b => b.classList.remove('selected'));
      box.classList.add('selected');
    };
  });
}

// ===== TOP UP =====
function confirmTopUp() {
  if (!selectedAmount) {
    alert('Vui lòng chọn mệnh giá');
    return;
  }

  const txs = JSON.parse(localStorage.getItem(TX_KEY) || '[]');

  txs.unshift({
    type: 'topup',
    amount: selectedAmount,
    date: new Date().toISOString()
  });

  localStorage.setItem(TX_KEY, JSON.stringify(txs));
  updateWalletUI();
}

// ===== UI RENDER =====
function updateWalletUI() {
  const wallet = calculateWallet();
  const balanceEl = document.getElementById('balance');
  if (balanceEl) {
    balanceEl.textContent = formatMoney(wallet.balance);
  }
  renderHistory();
}

function renderHistory() {
  const el = document.getElementById('transactionList');
  if (!el) return;

  const list = JSON.parse(localStorage.getItem(TX_KEY) || '[]');

  if (!list.length) {
    el.innerHTML = `
      <div class="empty-transactions">
        <p>Chưa có giao dịch</p>
      </div>
    `;
    return;
  }

  el.innerHTML = list.map(tx => {
    const isTopup = tx.amount > 0;
    return `
      <div class="transaction-item ${isTopup ? 'topup' : 'payment'}">
        <div class="transaction-info">
          <strong>${isTopup ? 'Nạp tiền' : 'Thuê xe'}</strong>
          <div class="transaction-time">
            ${new Date(tx.date).toLocaleString('vi-VN')}
          </div>
        </div>
        <div class="transaction-amount">
          ${isTopup ? '+' : ''}${formatMoney(tx.amount)}
        </div>
      </div>
    `;
  }).join('');
}

// ===== DASHBOARD HOOK =====
window.onShowWallet = function () {
  setTimeout(() => {
    updateWalletUI();
    initAmountSelection();
  }, 0);
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initAmountSelection();
  const btn = document.getElementById('btnTopup');
  if (btn) btn.addEventListener('click', confirmTopUp);
});
