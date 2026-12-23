const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

file.onchange = () => {
    if (!file.files.length) return;

    audio.src = URL.createObjectURL(file.files[0]); 
};

let audioCtx;
let analyzer;
let data;
let lastData;
let delay = 1;
let history = [];

const gradient1 = ctx.createLinearGradient(0, 0, 0, canvas.height);
gradient1.addColorStop(0, "rgb(255, 0, 0)");
gradient1.addColorStop(1, "rgb(255, 0, 0)")

const gradient2 = ctx.createLinearGradient(0, 0, 0, canvas.height);
gradient2.addColorStop(0, "rgb(0, 255, 0)");
gradient2.addColorStop(1, "rgb(0, 255, 0)")

audio.onplay = () => {
    if (!audioCtx) {
        audioCtx = new AudioContext();
        const source = audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();
        source.connect(analyzer);
        analyzer.connect(audioCtx.destination);
        analyzer.fftSize = 256;
        data = new Uint8Array(analyzer.frequencyBinCount);
        lastData = new Uint8Array(analyzer.frequencyBinCount);
        history = Array.from({ length: 5 }, () => new Uint8Array(analyzer.frequencyBinCount));
        draw();
    }
    audioCtx.resume();
    
}

function draw() { 
    
    analyzer.getByteFrequencyData(data);
    
    for (let i = history.length - 1; i > 0; i --) {
        history[i].set(history[i - 1])
    }
    history[0].set(data)
    const count = Math.floor(data.length * 0.65)
    const barWidth = canvas.width / count;
    delay = delay - 1;
    if (delay === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath()
        ctx.moveTo(0, canvas.height)
        for (let i = 0; i < count; i++) { 
            let best = 0;
            for (let x = 0; x < 5; x++) {
                if (history[x][i] > best) {
                    best = history[x][i];
                } 
            }
            const height = canvas.height - (best / 255) * canvas.height
            ctx.lineTo(i * barWidth, height);
            console.log(count);
        }
        ctx.lineTo((count - 1) * barWidth, canvas.height)
        ctx.closePath();
        ctx.fillStyle = gradient2;
        ctx.fill();
        ctx.stroke(); 
        ctx.beginPath()
        ctx.moveTo(0, canvas.height)
        for (let i = 0; i < count; i++) { 
            const height = ((lastData[i] - data[i]) * 8) + canvas.height / 2;
            ctx.lineTo(i * barWidth, height);
            console.log(count);
        }
        ctx.lineTo((count - 1) * barWidth, canvas.height)
        ctx.closePath();
        ctx.fillStyle = gradient1;
        ctx.fill();
        ctx.stroke();
        lastData.set(data);
        delay = 3;
    }

    requestAnimationFrame(draw);
}
