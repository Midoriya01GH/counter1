let count = 0;
const countEl = document.getElementById('count');
const indicatorEl = document.getElementById('indicator');
const video = document.getElementById('camera');
const resetBtn = document.getElementById('resetBtn');

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
        detectMotion();
    })
    .catch(err => {
        alert("Gagal akses kamera: " + err);
    });

let lastBrightness = 0;
let canCount = true;

function detectMotion() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    setInterval(() => {
        if (video.videoWidth === 0 || video.videoHeight === 0) return;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let total = 0;
        for (let i = 0; i < frame.data.length; i += 4) {
            total += frame.data[i];
        }
        const brightness = total / (frame.data.length / 4);

        if (brightness < lastBrightness - 20 && canCount) {
            count++;
            countEl.textContent = count;
            updateIndicator();
            canCount = false;
            setTimeout(() => { canCount = true; }, 1500);
        }
        lastBrightness = brightness;
    }, 500);
}

function updateIndicator() {
    if (count === 4) {
        indicatorEl.textContent = "Tahiyat Awal";
    } else {
        indicatorEl.textContent = "";
    }
}

resetBtn.addEventListener('click', () => {
    count = 0;
    countEl.textContent = count;
    indicatorEl.textContent = "";
});
