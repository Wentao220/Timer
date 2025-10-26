// ========== 全局变量 ==========
let startTime = 0;              // 开始时间
let elapsedTime = 0;            // 已经过的时间
let timerInterval = null;       // 定时器间隔
let isRunning = false;          // 是否正在运行

// ========== 获取DOM元素 ==========
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const millisecondsElement = document.getElementById('milliseconds');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');
const btnText = document.getElementById('btnText');
const playIcon = document.getElementById('playIcon');

// ========== 开始/暂停按钮事件 ==========
startPauseBtn.addEventListener('click', () => {
    if (!isRunning) {
        // 开始计时
        startTimer();
    } else {
        // 暂停计时
        pauseTimer();
    }
});

// ========== 重置按钮事件 ==========
resetBtn.addEventListener('click', () => {
    resetTimer();
});

// ========== 开始计时函数 ==========
function startTimer() {
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    
    // 每10毫秒更新一次显示
    timerInterval = setInterval(updateTime, 10);
    
    // 更新按钮样式和文字
    btnText.textContent = '暂停';
    startPauseBtn.classList.add('paused');
    
    // 更改图标为暂停图标（两条竖线）
    playIcon.setAttribute('d', 'M6 4h4v16H6V4zm8 0h4v16h-4V4z');
}

// ========== 暂停计时函数 ==========
function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    
    // 更新按钮样式和文字
    btnText.textContent = '继续';
    startPauseBtn.classList.remove('paused');
    
    // 更改图标为播放图标（三角形）
    playIcon.setAttribute('d', 'M8 5v14l11-7L8 5z');
}

// ========== 重置计时函数 ==========
function resetTimer() {
    // 停止计时
    isRunning = false;
    clearInterval(timerInterval);
    
    // 重置所有时间变量
    startTime = 0;
    elapsedTime = 0;
    
    // 重置显示
    hoursElement.textContent = '00';
    minutesElement.textContent = '00';
    secondsElement.textContent = '00';
    millisecondsElement.textContent = '00';
    
    // 重置按钮样式和文字
    btnText.textContent = '开始';
    startPauseBtn.classList.remove('paused');
    
    // 重置图标为播放图标
    playIcon.setAttribute('d', 'M8 5v14l11-7L8 5z');
}

// ========== 更新时间显示函数 ==========
function updateTime() {
    // 计算已经过的时间
    elapsedTime = Date.now() - startTime;
    
    // 将毫秒转换为小时、分钟、秒、毫秒
    const totalMilliseconds = elapsedTime;
    const totalSeconds = Math.floor(totalMilliseconds / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const hours = Math.floor(totalMinutes / 60);
    
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((totalMilliseconds % 1000) / 10);
    
    // 更新DOM显示（补零到两位数）
    hoursElement.textContent = padZero(hours);
    minutesElement.textContent = padZero(minutes);
    secondsElement.textContent = padZero(seconds);
    millisecondsElement.textContent = padZero(milliseconds);
}

// ========== 补零函数（确保数字显示为两位数） ==========
function padZero(number) {
    return number < 10 ? '0' + number : number.toString();
}

// ========== 键盘快捷键支持 ==========
document.addEventListener('keydown', (event) => {
    // 空格键：开始/暂停
    if (event.code === 'Space') {
        event.preventDefault();
        startPauseBtn.click();
    }
    // R键：重置
    if (event.code === 'KeyR') {
        event.preventDefault();
        resetBtn.click();
    }
});

