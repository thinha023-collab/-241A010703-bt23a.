// Lấy các phần tử HTML cần dùng trong trò chơi.
const arena = document.getElementById("arena"); // Lấy khu vực chơi.
const target = document.getElementById("target"); // Lấy mục tiêu hình tròn.
const scoreDisplay = document.getElementById("score"); // Lấy nơi hiển thị điểm hiện tại.
const timeDisplay = document.getElementById("time"); // Lấy nơi hiển thị thời gian còn lại.
const durationInput = document.getElementById("duration"); // Lấy ô nhập thời lượng.
const startButton = document.getElementById("start-btn"); // Lấy nút bắt đầu và chơi lại.
const colorButton = document.getElementById("color-btn"); // Lấy nút đổi màu nền.
const playerButton = document.getElementById("player-btn"); // Lấy nút hiển thị mã người chơi.
const playerInfo = document.getElementById("player-info"); // Lấy nơi hiển thị mã sinh viên.
const validationMessage = document.getElementById("validation-message"); // Lấy nơi hiển thị lỗi nhập thời lượng.
const gameOverMessage = document.getElementById("game-over-msg"); // Lấy khung thông báo hết giờ.
const finalScoreDisplay = document.getElementById("final-score"); // Lấy nơi hiển thị tổng điểm.

// Lưu mã sinh viên được cung cấp cho bài tập.
const studentId = "241A010703"; // Mã này sẽ hiện ra khi bấm nút Người chơi.

// Khai báo các biến lưu trạng thái và các bộ hẹn giờ.
let score = 0; // Lưu điểm hiện tại của ván chơi.
let timeLeft = 30; // Lưu số giây còn lại.
let isPlaying = false; // Đánh dấu trò chơi đang chạy hay đã dừng.
let countdownTimer = null; // Lưu mã bộ hẹn giờ đếm ngược.
let moveTimer = null; // Lưu mã bộ hẹn giờ di chuyển mục tiêu.
let lastBackgroundIndex = -1; // Lưu nền vừa dùng để tránh chọn lại ngay lập tức.

// Danh sách các nền có thể chọn ngẫu nhiên.
const backgrounds = [
    "linear-gradient(135deg, #1e272e, #34495e)",
    "linear-gradient(135deg, #123c69, #2a9d8f)",
    "linear-gradient(135deg, #4b1d3f, #a23e48)",
    "linear-gradient(135deg, #263238, #607d8b)",
    "linear-gradient(135deg, #283618, #606c38)"
]; // Kết thúc danh sách nền.

// Di chuyển mục tiêu đến một vị trí ngẫu nhiên trong khu vực chơi.
function moveTarget() {
    const arenaWidth = arena.clientWidth; // Đọc chiều rộng sử dụng được của khu vực chơi.
    const arenaHeight = arena.clientHeight; // Đọc chiều cao sử dụng được của khu vực chơi.
    const targetWidth = target.offsetWidth; // Đọc chiều rộng thật của mục tiêu.
    const targetHeight = target.offsetHeight; // Đọc chiều cao thật của mục tiêu.
    const maxLeft = Math.max(0, arenaWidth - targetWidth); // Tìm tọa độ left lớn nhất mà mục tiêu không tràn biên.
    const maxTop = Math.max(0, arenaHeight - targetHeight); // Tìm tọa độ top lớn nhất mà mục tiêu không tràn biên.
    let left = Math.floor(Math.random() * (maxLeft + 1)); // Chọn tọa độ left ngẫu nhiên.
    let top = Math.floor(Math.random() * (maxTop + 1)); // Chọn tọa độ top ngẫu nhiên.
    const oldLeft = Number.parseInt(target.style.left, 10); // Đọc tọa độ left trước đó.
    const oldTop = Number.parseInt(target.style.top, 10); // Đọc tọa độ top trước đó.

    // Nếu vị trí ngẫu nhiên trùng vị trí cũ thì dịch chuyển một pixel.
    if (left === oldLeft && top === oldTop) {
        if (left < maxLeft) { // Nếu còn chỗ bên phải thì dịch sang phải.
            left += 1; // Tăng tọa độ left một pixel.
        } else if (left > 0) { // Nếu đang ở biên phải thì dịch sang trái.
            left -= 1; // Giảm tọa độ left một pixel.
        } else if (top < maxTop) { // Nếu chiều ngang không dịch được thì dịch xuống.
            top += 1; // Tăng tọa độ top một pixel.
        } else if (top > 0) { // Nếu đang ở biên dưới thì dịch lên.
            top -= 1; // Giảm tọa độ top một pixel.
        }
    }

    target.style.left = `${left}px`; // Gán tọa độ left mới cho mục tiêu.
    target.style.top = `${top}px`; // Gán tọa độ top mới cho mục tiêu.
}

// Lên lịch di chuyển mục tiêu sau mỗi một giây.
function scheduleTargetMove() {
    window.clearTimeout(moveTimer); // Hủy lịch di chuyển trước đó nếu có.
    moveTimer = window.setTimeout(function () { // Tạo lịch di chuyển mới sau một giây.
        if (!isPlaying) { // Kiểm tra trò chơi có đang chạy không.
            return; // Dừng hàm nếu ván chơi đã kết thúc.
        }
        moveTarget(); // Di chuyển mục tiêu đến vị trí mới.
        scheduleTargetMove(); // Lặp lại lịch di chuyển cho giây tiếp theo.
    }, 1000); // Đặt thời gian chờ là 1000 mili giây.
}

// Xử lý khi người chơi bấm trúng mục tiêu.
target.addEventListener("click", function () {
    if (!isPlaying) { // Kiểm tra trò chơi có đang chạy không.
        return; // Không tính điểm nếu trò chơi đã dừng.
    }
    score += 1; // Cộng thêm một điểm cho lần bấm trúng.
    scoreDisplay.textContent = score; // Cập nhật điểm lên giao diện.
    moveTarget(); // Di chuyển mục tiêu ngay sau khi bấm trúng.
    scheduleTargetMove(); // Bắt đầu lại thời gian chờ mục tiêu di chuyển.
});

// Dừng trò chơi, dừng đồng hồ và hiển thị tổng điểm.
function endGame() {
    isPlaying = false; // Đánh dấu trò chơi đã kết thúc.
    window.clearInterval(countdownTimer); // Dừng bộ hẹn giờ đếm ngược.
    window.clearTimeout(moveTimer); // Dừng bộ hẹn giờ di chuyển mục tiêu.
    target.hidden = true; // Ẩn mục tiêu để không thể tiếp tục bấm.
    startButton.disabled = false; // Cho phép bấm nút để chơi lại.
    durationInput.disabled = false; // Cho phép thay đổi thời lượng cho lần sau.
    colorButton.disabled = false; // Mở lại nút đổi nền sau khi ván chơi xong.
    playerButton.disabled = false; // Mở lại nút Người chơi sau khi ván chơi xong.
    startButton.textContent = "Chơi lại"; // Đổi nhãn nút thành Chơi lại.
    finalScoreDisplay.textContent = score; // Đưa tổng điểm vào thông báo kết thúc.
    gameOverMessage.hidden = false; // Hiện thông báo hết giờ.
}

// Xử lý khi bấm nút bắt đầu hoặc chơi lại.
startButton.addEventListener("click", function () {
    const selectedDuration = Number(durationInput.value); // Chuyển giá trị ô nhập thành số.

    if (!Number.isInteger(selectedDuration) || selectedDuration < 1) { // Kiểm tra thời lượng là số nguyên dương.
        validationMessage.textContent = "Vui lòng nhập số giây là số nguyên lớn hơn 0."; // Giải thích cách sửa lỗi nhập.
        validationMessage.hidden = false; // Hiện thông báo lỗi.
        durationInput.focus(); // Đưa con trỏ về ô nhập để người chơi sửa.
        return; // Không bắt đầu nếu thời lượng không hợp lệ.
    }

    validationMessage.hidden = true; // Ẩn lỗi cũ nếu thời lượng hợp lệ.
    window.clearInterval(countdownTimer); // Hủy đồng hồ cũ nếu có.
    window.clearTimeout(moveTimer); // Hủy lịch di chuyển cũ nếu có.
    score = 0; // Đặt lại điểm cho ván chơi mới.
    timeLeft = selectedDuration; // Dùng thời lượng người chơi đã chọn.
    isPlaying = true; // Bắt đầu trạng thái đang chơi.
    scoreDisplay.textContent = score; // Đưa điểm về 0 trên giao diện.
    timeDisplay.textContent = timeLeft; // Hiện thời lượng vừa chọn.
    gameOverMessage.hidden = true; // Ẩn thông báo kết thúc của ván trước.
    startButton.disabled = true; // Khóa nút bắt đầu trong lúc đang chơi.
    durationInput.disabled = true; // Khóa ô thời lượng trong lúc đang chơi.
    colorButton.disabled = true; // Khóa nút đổi nền trong lúc đang chơi.
    playerButton.disabled = true; // Khóa nút Người chơi trong lúc đang chơi.
    target.hidden = false; // Hiện mục tiêu để người chơi bấm.
    moveTarget(); // Đặt mục tiêu vào vị trí ngẫu nhiên lúc bắt đầu.
    scheduleTargetMove(); // Bắt đầu cho mục tiêu tự di chuyển mỗi giây.

    countdownTimer = window.setInterval(function () { // Tạo bộ đếm ngược cập nhật mỗi giây.
        timeLeft -= 1; // Giảm thời gian còn lại một giây.
        timeDisplay.textContent = timeLeft; // Cập nhật thời gian trên giao diện.
        if (timeLeft <= 0) { // Kiểm tra đã hết thời gian chưa.
            endGame(); // Kết thúc và khóa mục tiêu khi hết giờ.
        }
    }, 1000); // Thực hiện hàm đếm ngược mỗi 1000 mili giây.
});

// Đổi nền khu vực chơi sang một nền ngẫu nhiên.
colorButton.addEventListener("click", function () {
    let nextIndex = Math.floor(Math.random() * backgrounds.length); // Chọn một nền bất kỳ trong danh sách.
    if (backgrounds.length > 1 && nextIndex === lastBackgroundIndex) { // Tránh chọn lại nền vừa hiện.
        nextIndex = (nextIndex + 1) % backgrounds.length; // Chuyển sang nền kế tiếp.
    }
    lastBackgroundIndex = nextIndex; // Lưu lại nền vừa chọn.
    arena.style.background = backgrounds[nextIndex]; // Áp dụng nền mới cho khu vực chơi.
});

// Hiện hoặc ẩn mã sinh viên khi bấm nút Người chơi.
playerButton.addEventListener("click", function () {
    const willShowPlayer = playerInfo.hidden; // Kiểm tra thông tin hiện đang ẩn hay hiện.
    playerInfo.textContent = `Mã sinh viên: ${studentId}`; // Tạo nội dung hiển thị mã sinh viên.
    playerInfo.hidden = !willShowPlayer; // Đảo trạng thái ẩn/hiện thông tin.
    playerButton.textContent = willShowPlayer ? "Ẩn mã người chơi" : "Người chơi"; // Cập nhật nhãn nút.
});
