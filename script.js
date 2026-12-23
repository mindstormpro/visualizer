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
        draw();
    }
    audioCtx.resume();
    
}

function draw() { 
    
    analyzer.getByteFrequencyData(data);
    

    
    const count = Math.floor(data.length * 0.65)
    const barWidth = canvas.width / count;
    delay = delay - 1;
    if (delay === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height); 
        ctx.beginPath()
        ctx.moveTo(0, canvas.height)
        for (let i = 0; i < count; i++) { 
            const height = ((lastData[i] - data[i]) * 8) + canvas.height / 2;
            ctx.lineTo(i * barWidth, height)
            console.log(count)
        }
        ctx.lineTo(count * barWidth, canvas.height)
        ctx.stroke()
        lastData.set(data);
        delay = 2;
    }
    requestAnimationFrame(draw);
}
