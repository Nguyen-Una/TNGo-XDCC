document.addEventListener('DOMContentLoaded', () => {

  const $ = id => document.getElementById(id);

  // ===== LẤY USER ĐÚNG NGUỒN =====
  let user = JSON.parse(sessionStorage.getItem('tngo_current_user'));

  if (!user || !user.phone) {
    window.location.href = 'index.html';
    return;
  }

  // 🔥 LUÔN ĐỒNG BỘ TỪ localStorage (NGUỒN CHUẨN)
  const storedUser = JSON.parse(
    localStorage.getItem(`tngo_user_${user.phone}`)
  );

  if (storedUser) {
    user = storedUser;
    sessionStorage.setItem('tngo_current_user', JSON.stringify(user));
  }

  const editableFields = [
    'name',
    'gender',
    'currentPassword',
    'newPassword',
    'confirmPassword'
  ];

  function loadProfile() {
    $('profile-name').textContent = user.name || '';
    $('profile-id').textContent = user.id || '';

    $('name').value = user.name || '';
    $('phone').value = user.phone || '';

    // ✅ FIX DỨT ĐIỂM: GÁN ĐÚNG VALUE
    $('gender').value =
      ['male', 'female', 'other'].includes(user.gender)
        ? user.gender
        : '';

    $('phone').disabled = true;

    ['currentPassword', 'newPassword', 'confirmPassword']
      .forEach(id => $(id).value = '');

    setEditMode(false);
  }

  function setEditMode(editing) {
    editableFields.forEach(id => {
      const el = $(id);
      if (!el) return;
      el.disabled = !editing;
    });

    $('editBtn').classList.toggle('hidden', editing);
    $('saveBtn').classList.toggle('hidden', !editing);
    $('cancelBtn').classList.toggle('hidden', !editing);
  }

  function saveProfile() {
    const cur = $('currentPassword').value.trim();
    const neu = $('newPassword').value.trim();
    const conf = $('confirmPassword').value.trim();

    if (cur || neu || conf) {
      if (!cur || !neu || !conf) {
        alert('Vui lòng nhập đủ thông tin đổi mật khẩu');
        return;
      }
      if (cur !== user.password) {
        alert('Mật khẩu hiện tại không đúng');
        return;
      }
      if (neu.length < 6) {
        alert('Mật khẩu mới phải ≥ 6 ký tự');
        return;
      }
      if (neu !== conf) {
        alert('Xác nhận mật khẩu không khớp');
        return;
      }
      user.password = neu;
    }

    user.name = $('name').value.trim();
    user.gender = $('gender').value;

    // 🔥 LƯU CẢ 2 NƠI
    localStorage.setItem(`tngo_user_${user.phone}`, JSON.stringify(user));
    sessionStorage.setItem('tngo_current_user', JSON.stringify(user));

    alert('✅ Cập nhật thông tin thành công');
    loadProfile();
  }

  $('editBtn').onclick = () => setEditMode(true);
  $('cancelBtn').onclick = loadProfile;
  $('saveBtn').onclick = saveProfile;

  loadProfile();
});
