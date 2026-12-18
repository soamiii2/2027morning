const field = document.getElementById('note');
const status = document.getElementById('note-status');
const key = 'lcaustin-dawn-2027-expectation';
try {
  field.value = localStorage.getItem(key) || '';
} catch {
  status.textContent = '이 브라우저에서는 메모를 불러올 수 없습니다.';
}
document.getElementById('save-note').addEventListener('click', () => {
  try {
    if (field.value.trim()) {
      localStorage.setItem(key, field.value);
      status.textContent = '이 브라우저에 저장했습니다.';
    } else {
      localStorage.removeItem(key);
      status.textContent = '메모를 지웠습니다.';
    }
  } catch {
    status.textContent = '브라우저 저장 공간을 확인해 주세요.';
  }
});
