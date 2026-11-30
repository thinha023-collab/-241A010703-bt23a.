// Lấy các phần tử HTML thông qua ID để thao tác trong JavaScript
const btnBgColor = document.getElementById("btnBgColor");       // Nút đổi màu nền
const btnPlayer = document.getElementById("btnPlayer");         // Nút người chơi
const playerInfo = document.getElementById("playerInfo");       // Thẻ hiển thị mã SV
const timeSelect = document.getElementById("timeSelect");       // Ô chọn thời gian chơi
const btnStart = document.getElementById("btnStart");           // Nút bắt đầu chơi
const timeLeftDisplay = document.getElementById("timeLeft");    // Thẻ hiện giây đếm ngược
const scoreDisplay = document.getElementById("score");          // Thẻ hiện điểm số
const playArea = document.getElementById("playArea");           // Khung sân chơi
const target = document.getElementById("target");               // Mục tiêu hình tròn
const resultMessage = document.getElementById("resultMessage"); // Thẻ báo kết quả cuối

// Khai báo các biến quản lý trạng thái trò chơi
let score = 0;              // Biến lưu điểm số hiện tại, ban đầu bằng 0
let timeLeft = 10;          // Biến lưu thời gian còn lại
let timerInterval = null;   // Biến lưu bộ đếm thời gian chạy ngược
let isPlaying = false;      // Cờ kiểm tra trạng thái game đang chạy hay đã khóa

// Yêu cầu 1: Xử lý sự kiện bấm nút Đổi màu nền ngẫu nhiên
btnBgColor.addEventListener("click", function () {
    // Tạo 3 giá trị màu ngẫu nhiên từ 0 đến 255 theo hệ màu RGB
    const r = Math.floor(Math.random() * 256); // Thành phần màu đỏ
    const g = Math.floor(Math.random() * 256); // Thành phần màu xanh lá
    const b = Math.floor(Math.random() * 256); // Thành phần màu xanh dương
    // Áp dụng màu ngẫu nhiên vừa tạo vào nền của trang web
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

// Yêu cầu 2: Xử lý sự kiện bấm nút Người chơi để hiện mã sinh viên
btnPlayer.addEventListener("click", function () {
    // Gán nội dung văn bản chứa mã sinh viên vào thẻ playerInfo
    playerInfo.textContent = "Mã sinh viên: 241A010703";
});

// Hàm tính toán vị trí ngẫu nhiên cho mục tiêu xuất hiện trong sân chơi
function moveTarget() {
    // Tính tọa độ X tối đa bằng chiều rộng sân trừ chiều rộng mục tiêu (45px)
    const maxX = playArea.clientWidth - target.offsetWidth;
    // Tính tọa độ Y tối đa bằng chiều cao sân trừ chiều cao mục tiêu (45px)
    const maxY = playArea.clientHeight - target.offsetHeight;

    // Sinh tọa độ ngẫu nhiên nằm trong giới hạn sân chơi
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Cập nhật vị trí mới cho mục tiêu trên màn hình
    target.style.left = randomX + "px";
    target.style.top = randomY + "px";
}

// Yêu cầu 3: Xử lý khi bấm nút Bắt đầu chơi
btnStart.addEventListener("click", function () {
    // Đặt lại điểm về 0 và lấy thời gian người dùng đã chọn từ danh sách
    score = 0;
    timeLeft = parseInt(timeSelect.value); // Chuyển chuỗi thời gian sang số nguyên
    isPlaying = true;                      // Bật trạng thái cho phép chơi

    // Cập nhật giao diện ban đầu
    scoreDisplay.textContent = score;           // Hiển thị điểm = 0
    timeLeftDisplay.textContent = timeLeft;     // Hiển thị số giây đã chọn
    resultMessage.textContent = "";             // Xóa thông báo kết quả ván trước
    target.style.display = "block";             // Cho mục tiêu hiện lên

    // Khóa các nút thiết lập trong lúc đang chơi để tránh gian lận
    btnStart.disabled = true;
    timeSelect.disabled = true;

    // Đưa mục tiêu vào vị trí ngẫu nhiên đầu tiên
    moveTarget();

    // Thiết lập bộ đếm ngược mỗi 1000ms (1 giây) chạy 1 lần
    timerInterval = setInterval(function () {
        timeLeft--;                             // Giảm thời gian đi 1 giây
        timeLeftDisplay.textContent = timeLeft; // Cập nhật số giây lên màn hình

        // Kiểm tra nếu đồng hồ đếm ngược về 0
        if (timeLeft <= 0) {
            endGame(); // Gọi hàm kết thúc và khóa trò chơi
        }
    }, 1000);
});

// Xử lý sự kiện khi người chơi click trúng mục tiêu
target.addEventListener("click", function () {
    // Nếu game chưa bắt đầu hoặc đã hết giờ thì không làm gì cả
    if (!isPlaying) return;

    score++;                            // Tăng điểm thêm 1
    scoreDisplay.textContent = score;   // Cập nhật điểm mới lên màn hình
    moveTarget();                       // Di chuyển mục tiêu sang vị trí ngẫu nhiên khác
});

// Hàm xử lý khi hết thời gian: khóa toàn bộ thao tác và báo điểm
function endGame() {
    clearInterval(timerInterval);   // Dừng bộ đếm thời gian lại
    isPlaying = false;              // Chuyển trạng thái sang ngừng chơi (khóa click)
    target.style.display = "none";  // Ẩn mục tiêu khỏi sân chơi

    // Khóa nút đổi màu nền và nút người chơi theo yêu cầu khóa toàn bộ thao tác
    btnBgColor.disabled = true;
    btnPlayer.disabled = true;
    btnStart.disabled = true;
    timeSelect.disabled = true;

    // Hiển thị thông báo tổng số điểm đạt được
    resultMessage.textContent = `Hết giờ! Tổng số điểm bạn đạt được là: ${score} điểm.`;
}