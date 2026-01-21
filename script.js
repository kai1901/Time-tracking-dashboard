// ĐÂY LÀ DATA ĐẦY ĐỦ CHO 6 ACTIVITY
const data = [
  {
    title: "Work",
    timeframes: {
      daily: { current: 5, previous: 7 },
      weekly: { current: 32, previous: 36 },
      monthly: { current: 103, previous: 128 }
    }
  },
  {
    title: "Play",
    timeframes: {
      daily: { current: 1, previous: 2 },
      weekly: { current: 10, previous: 8 },
      monthly: { current: 23, previous: 29 }
    }
  },
  {
    title: "Study",
    timeframes: {
      daily: { current: 0, previous: 1 },
      weekly: { current: 4, previous: 7 },
      monthly: { current: 13, previous: 19 }
    }
  },
  {
    title: "Exercise",
    timeframes: {
      daily: { current: 1, previous: 1 },
      weekly: { current: 4, previous: 5 },
      monthly: { current: 11, previous: 18 }
    }
  },
  {
    title: "Social",
    timeframes: {
      daily: { current: 1, previous: 3 },
      weekly: { current: 5, previous: 10 },
      monthly: { current: 21, previous: 23 }
    }
  },
  {
    title: "Self Care",
    timeframes: {
      daily: { current: 0, previous: 1 },
      weekly: { current: 2, previous: 2 },
      monthly: { current: 7, previous: 11 }
    }
  }
];

const timeText = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month"
};

// Lấy nút control
const btns = document.querySelectorAll('.profile-card-btn');

// Xác định lần đầu đang mở là weekly
let currentView = 'weekly';

// Hàm render lại card
function render(view = 'weekly') {
  const cards = document.querySelectorAll('.activities-grid .card');
  data.forEach((item, idx) => {
    const card = cards[idx];
    if (!card) return;
    const current = item.timeframes[view].current;
    const previous = item.timeframes[view].previous;

    // Thay đổi số giờ hiện tại
    card.querySelector('.card-current').textContent = current + 'hrs';
    // Thay đổi số giờ tuần trước/ngày trước/tháng trước
    card.querySelector('.card-previous').textContent = `${timeText[view]} - ${previous}hrs`;
  });
}

// Gắn event click cho các nút
btns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Bỏ trạng thái active cũ
    btns.forEach(b => b.classList.remove('profile-card-btn-active'));
    // Add trạng thái active mới
    btn.classList.add('profile-card-btn-active');

    // Lấy text nút để xác định
    const view = btn.textContent.toLowerCase();
    currentView = view;

    // Render lại dữ liệu
    render(view);
  });
});

// Chạy lần đầu load trang
render(currentView);