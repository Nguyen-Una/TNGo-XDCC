
// Kiểm tra đăng nhập
const currentUser = JSON.parse(sessionStorage.getItem('tngo_current_user'));
if (!currentUser) {
  window.location.href = 'index.html';
}

// Hiển thị tên & ID
document.getElementById('userName').textContent = currentUser.name;
document.getElementById('customerId').textContent = 'ID: ' + currentUser.id;

// Đăng xuất
function logout() {
  const isRenting = sessionStorage.getItem('tngo_is_renting');

  if (isRenting === 'true') {
    alert('🚫 Bạn đang trong chuyến đi, vui lòng trả xe trước khi đăng xuất!');
    return;
  }

  sessionStorage.clear();
  window.location.href = 'index.html';
}


// Điều hướng section
function showSection(id) {
  const isRenting = sessionStorage.getItem('tngo_is_renting');

  if (isRenting === 'true' && id === 'profile') {
    alert('🚫 Bạn đang thuê xe, không thể vào tài khoản cá nhân!');
    return;
  }

  document.querySelectorAll('.feature-section')
    .forEach(sec => sec.classList.remove('active'));

  const target = document.getElementById(id);
  if (!target) return;

  target.classList.add('active');
  target.scrollIntoView({ behavior: 'smooth' });

  if (id === 'profile' && typeof loadProfile === 'function') {
    loadProfile();
  }

  if (id === 'wallet' && window.onShowWallet) {
    window.onShowWallet();
  }
}

function goToReturnBike() {
  // Mở section thuê / trả xe
  showSection('rent');

  // Đảm bảo quay về bước đang thuê (step 2)
  setTimeout(() => {
    document.getElementById('rentStep2')?.classList.remove('hidden');
    document.getElementById('rentStep1')?.classList.add('hidden');
    document.getElementById('rentStep3')?.classList.add('hidden');
  }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
  const isRenting = sessionStorage.getItem('tngo_is_renting');

  if (isRenting === 'true') {
    document.getElementById('btnLogout')?.classList.add('disabled');
    document.getElementById('btnProfile')?.classList.add('disabled');
  }
});

