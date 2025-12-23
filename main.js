// Tạo các modals động
document.addEventListener('DOMContentLoaded', function() {
  const authModalsHTML = `
    <!-- LOGIN MODAL -->
    <div id="loginModal" class="modal">
      <div class="modal-content">
        <span class="close" onclick="closeLoginModal()">&times;</span>
        <div class="modal-header">
          <i class="fa-solid fa-bicycle modal-icon"></i>
          <h2>Đăng nhập TNGo</h2>
          <p>Chào mừng bạn quay trở lại!</p>
        </div>
        
        <form class="auth-form" id="loginForm" onsubmit="handleLogin(event)">
          <div class="form-group">
            <label><i class="fa-solid fa-phone"></i> Số điện thoại</label>
            <input type="tel" id="loginPhone" placeholder="Nhập số điện thoại" required>
          </div>
          
          <div class="form-group">
            <label><i class="fa-solid fa-lock"></i> Mật khẩu</label>
            <input type="password" id="loginPassword" placeholder="Nhập mật khẩu" required>
          </div>
          
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-right-to-bracket"></i> Đăng nhập
          </button>
          
          <div class="form-footer">
            <p>Chưa có tài khoản? <a href="#" onclick="switchToRegister(event)">Đăng ký ngay</a></p>
          </div>
        </form>
      </div>
    </div>

    <!-- REGISTER MODAL -->
    <div id="registerModal" class="modal">
      <div class="modal-content">
        <span class="close" onclick="closeRegisterModal()">&times;</span>
        <div class="modal-header">
          <i class="fa-solid fa-user-plus modal-icon"></i>
          <h2>Đăng ký tài khoản TNGo</h2>
          <p>Tham gia cộng đồng xanh của chúng tôi!</p>
        </div>
        
        <form class="auth-form" id="registerForm" onsubmit="handleRegister(event)">
          <div class="form-group">
            <label><i class="fa-solid fa-user"></i> Họ và tên</label>
            <input type="text" id="fullName" placeholder="Nguyễn Văn A" required>
          </div>
          
          <div class="form-group">
            <label><i class="fa-solid fa-venus-mars"></i> Giới tính</label>
            <div class="gender-group">
              <label class="radio-label">
                <input type="radio" name="gender" value="male" required>
                <span><i class="fa-solid fa-mars"></i> Nam</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="gender" value="female" required>
                <span><i class="fa-solid fa-venus"></i> Nữ</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="gender" value="other" required>
                <span><i class="fa-solid fa-genderless"></i> Khác</span>
              </label>
            </div>
          </div>
          
          <div class="form-group">
            <label><i class="fa-solid fa-phone"></i> Số điện thoại</label>
            <input type="tel" id="phone" placeholder="0901234567" pattern="[0-9]{10}" required>
          </div>
          
          <div class="form-group">
            <label><i class="fa-solid fa-lock"></i> Mật khẩu</label>
            <input type="password" id="password" placeholder="Tối thiểu 6 ký tự" minlength="6" required>
          </div>
          
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-check-circle"></i> Đăng ký ngay
          </button>
          
          <div class="form-footer">
            <p>Đã có tài khoản? <a href="#" onclick="switchToLogin(event)">Đăng nhập</a></p>
          </div>
        </form>
      </div>
    </div>

    <!-- SUCCESS MODAL -->
    <div id="successModal" class="modal">
      <div class="modal-content success-content">
        <span class="close" onclick="closeSuccessModal()">&times;</span>
        <div class="success-animation">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <h2>Đăng ký thành công!</h2>
        <div class="customer-id">
          <p>Mã khách hàng của bạn:</p>
          <div class="id-box" id="customerIdDisplay"></div>
        </div>
        <p class="success-message">Vui lòng lưu lại mã khách hàng để sử dụng dịch vụ TNGo</p>
        <button class="btn-submit" onclick="closeSuccessModalAndLogin()">Đăng nhập ngay</button>
      </div>
    </div>
  `;
  
  // Tạo container nếu chưa có
  let authModalsContainer = document.getElementById('authModals');
  if (!authModalsContainer) {
    authModalsContainer = document.createElement('div');
    authModalsContainer.id = 'authModals';
    document.body.appendChild(authModalsContainer);
  }
  
  authModalsContainer.innerHTML = authModalsHTML;
  
  // Thêm sự kiện cho nút Đăng nhập trong header
  const loginBtn = document.querySelector('.btn-login');
  if (loginBtn) {
    loginBtn.addEventListener('click', openLoginModal);
  }
  
  // Thêm sự kiện cho nút Đăng ký trong header
  const registerBtn = document.querySelector('.btn-register');
  if (registerBtn) {
    registerBtn.addEventListener('click', openRegisterModal);
  }
  
  // Thêm sự kiện cho các bước (nếu có)
  const steps = document.querySelectorAll('.step');
  steps.forEach(step => {
    step.style.cursor = 'pointer';
    step.addEventListener('click', function() {
      openLoginModal();
    });
  });

  // ✅ THÊM SMOOTH SCROLL CHO MENU
  const menuLinks = document.querySelectorAll('.menu a[href^="#"]');
  menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        // Tính toán vị trí cần scroll (trừ đi chiều cao header)
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20; // 20px padding thêm
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});

// Các hàm quản lý modals
function openLoginModal() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeLoginModal() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function openRegisterModal() {
  const modal = document.getElementById('registerModal');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeRegisterModal() {
  const modal = document.getElementById('registerModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function closeSuccessModalAndLogin() {
  closeSuccessModal();
  openLoginModal();
}

function switchToRegister(e) {
  e.preventDefault();
  closeLoginModal();
  openRegisterModal();
}

function switchToLogin(e) {
  e.preventDefault();
  closeRegisterModal();
  openLoginModal();
}

// Tạo mã khách hàng duy nhất
function generateCustomerId() {
  const prefix = 'TNG';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
}

// Xử lý đăng ký
function handleRegister(e) {
  e.preventDefault();
  
  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const password = document.getElementById('password').value;
  const genderInput = document.querySelector('input[name="gender"]:checked');
  
  // Kiểm tra giới tính đã được chọn
  if (!genderInput) {
    alert('Vui lòng chọn giới tính!');
    return;
  }
  
  const gender = genderInput.value;
  const customerId = generateCustomerId();
  
  // Kiểm tra số điện thoại đã tồn tại
  if (localStorage.getItem('tngo_user_' + phone)) {
    alert('Số điện thoại này đã được đăng ký!');
    return;
  }
  
  // Lưu vào localStorage
  const userData = {
    id: customerId,
    name: fullName,
    phone: phone,
    password: password,
    gender: gender,
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('tngo_user_' + phone, JSON.stringify(userData));
  
  // Khởi tạo số dư ví ban đầu = 0
  localStorage.setItem('tngo_wallet_' + phone, '0');
  
  // Hiển thị modal thành công
  document.getElementById('customerIdDisplay').textContent = customerId;
  closeRegisterModal();
  document.getElementById('successModal').style.display = 'flex';
  
  // Reset form
  document.getElementById('registerForm').reset();
}

// Xử lý đăng nhập
function handleLogin(e) {
  e.preventDefault();
  
  const phone = document.getElementById('loginPhone').value;
  const password = document.getElementById('loginPassword').value;
  
  // Kiểm tra thông tin đăng nhập
  const userData = localStorage.getItem('tngo_user_' + phone);
  
  if (userData) {
    const user = JSON.parse(userData);
    if (user.password === password) {
      // Lưu trạng thái đăng nhập
      sessionStorage.setItem('tngo_current_user', JSON.stringify(user));
      
      // Chuyển hướng đến trang dashboard
      window.location.href = 'dashboard.html';
    } else {
      alert('Mật khẩu không đúng!');
    }
  } else {
    alert('Số điện thoại chưa được đăng ký!');
  }
}

// Đóng modal khi click bên ngoài
window.onclick = function(event) {
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');
  const successModal = document.getElementById('successModal');
  
  if (event.target == loginModal) {
    closeLoginModal();
  }
  if (event.target == registerModal) {
    closeRegisterModal();
  }
  if (event.target == successModal) {
    closeSuccessModal();
  }
}

