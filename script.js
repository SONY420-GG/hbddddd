const FRIEND = "Namthip";
const imgURL = "friend.jpg";

const bgm = document.getElementById("bgm");
const laugh = document.getElementById("laugh");
const sweet = document.getElementById("sweet");
sweet.volume = 0.8;

const wishCategories = [
    { title: "😈 มุกวันเกิด", text: `Namthip เอ๊ย โตอีกปีแล้วนะ! ถึงจะแก่ขึ้น แต่ก็ขอให้ฉลาดขึ้นนิดนึงนะจ๊ะเพื่อน ห้าห้าห้า`, voice: "นามทิพย์เอ๊ย โตอีกปีแล้วนะ ถึงจะแก่ขึ้น แต่ก็ขอให้ฉลาดขึ้นนิดนึงนะจ๊ะเพื่อน รักนะจ๊ะ ห้าห้าห้า" },
    { title: "💰 การเงิน & การงาน", text: `ขอให้ ${FRIEND} รวยๆ ปังๆ งานเบาเหมือนปุยนุ่น แต่เงินเดือนหนักเหมือนก้อนหินนะจ๊ะ!`, voice: `ขอให้ ${FRIEND} รวยๆ ปังๆ งานเบาเหมือนปุยนุ่น แต่เงินเดือนหนักเหมือนก้อนหินนะจ๊ะ` },
    { title: "💖 ความรัก", text: `ขอให้ปีนี้ ${FRIEND} เจอความรักที่ใจดีต่อใจ มีคนคลั่งรักเราแบบหาทางออกไม่เจอไปเลยนะ!`, voice: `ขอให้ ${FRIEND} เจอความรักที่ใจดีต่อใจ มีคนคลั่งรักเราแบบหาทางออกไม่เจอไปเลยนะจ๊ะ` },
    { title: "🌈 ชีวิตปีนี้", text: `สุขสันต์วันเกิดนะ ${FRIEND} ขอให้ยิ้มได้กว้างในทุกๆ วัน สุขภาพแข็งแรงที่สุดในโลกเลย!`, voice: `สุขสันต์วันเกิดนะ ${FRIEND} ขอให้ยิ้มได้กว้างในทุกวัน สุขภาพแข็งแรงที่สุดในโลกเลยนะจ๊ะ ` }
];

let currentWishIndex = 0;
let correct = 0, time = 20, timer;

function startGame() {
    bgm.play().catch(() => {});
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    
    const puzzle = document.getElementById("puzzle");
    puzzle.innerHTML = ""; correct = 0; time = 20;

    const order = [...Array(9).keys()].sort(() => Math.random() - 0.5);
    order.forEach(i => {
        const d = document.createElement("div");
        d.className = "piece";
        d.style.backgroundPosition = `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`;
        d.onclick = function() {
            if(this.style.opacity === "0.3") return;
            this.style.opacity = "0.3";
            if(++correct === 9) {
                clearInterval(timer);
                setTimeout(() => {
                    document.getElementById("game-screen").classList.add("hidden");
                    document.getElementById("gift-screen").classList.remove("hidden");
                }, 500);
            }
        };
        puzzle.appendChild(d);
    });

    timer = setInterval(() => {
        time--;
        document.getElementById("time").innerText = time;
        document.getElementById("time-progress").style.width = (time/20*100) + "%";
        if (time <= 0) { clearInterval(timer); alert("เวลาหมดแล้ว! ลองใหม่นะ"); location.reload(); }
    }, 1000);
}

function openGift() {
    laugh.play(); // เสียงหัวเราะตอนเปิดของขวัญ
    document.getElementById("gift-screen").classList.add("hidden");
    document.getElementById("wish-screen").classList.remove("hidden");
    startCountdown();
}

function startCountdown() {
    const msgBox = document.getElementById("msg");
    const steps = [
        {t:"Are you ready?", v:"อาร์ยูเรดี้?"}, 
        {t:"3", v:"สาม"}, {t:"2", v:"สอง"}, {t:"1", v:"หนึ่ง"}
    ];
    let i = 0;
    const interval = setInterval(() => {
        if (i < steps.length) {
            msgBox.innerHTML = `<h1 style="font-size:3.5rem; color:var(--primary);">${steps[i].t}</h1>`;
            speak(steps[i].v); // เสียงนับถอยหลัง
            i++;
        } else {
            clearInterval(interval);
            
            // สลับเพลงตามที่คุณต้องการ
            bgm.pause(); 
            sweet.play(); 
            
            spawnCatArmy();
            document.getElementById("msg").classList.add("rgb-border");
            document.getElementById("next-btn").classList.remove("hidden");
            showWish();
        }
    }, 1200);
}

function showWish() {
    const wish = wishCategories[currentWishIndex];
    document.getElementById("wish-title").innerText = wish.title;
    document.getElementById("msg").innerHTML = `<span class="rgb-text">${wish.text}</span>`;
    speak(wish.voice);
}

function nextWish() {
    currentWishIndex++;
    if (currentWishIndex < wishCategories.length) {
        showWish();
    } else {
        showFinalSurprise();
    }
}

function showFinalSurprise() {
    document.getElementById("main-container").classList.add("hidden");
    document.getElementById("final-dance-screen").classList.remove("hidden");
    const finalMsg = "อยากได้อะไรให้แฟนในอนาคตที่ยังไม่มีอีกกี่ปีข้างหน้าไม่รู้ซื้อให้ ห้าห้าห้า";
    document.getElementById("final-msg").innerText = finalMsg;
    
    const catBox = document.getElementById("final-cats-box");
    for(let i=0; i<20; i++) {
        const span = document.createElement("span");
        span.innerText = "🐱"; span.style.fontSize = "2.5rem";
        catBox.appendChild(span);
    }
    speak(finalMsg);
}

function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "th-TH"; u.rate = 0.9;
    speechSynthesis.speak(u);
}

function spawnCatArmy() {
    const container = document.getElementById("cat-army-container");
    const cats = ["🐱", "🐈", "😸", "😽", "😻"];
    for (let i = 0; i < 15; i++) {
        const c = document.createElement("div");
        c.className = "bouncing-cat";
        c.innerText = cats[Math.floor(Math.random()*cats.length)];
        c.style.left = Math.random() * 90 + "vw";
        c.style.top = Math.random() * 90 + "vh";
        container.appendChild(c);
        c.animate([
            { transform: 'translate(0, 0)' },
            { transform: `translate(${Math.random()*100-50}px, ${Math.random()*200-100}px)` },
            { transform: 'translate(0, 0)' }
        ], { duration: 3000, iterations: Infinity });
    }
}

function toggleMusic() {
    // ถ้าหน้าจอกำลังเล่นเพลง sweet อยู่ให้คุม sweet ถ้าไม่คุม bgm
    if (!sweet.paused) { sweet.pause(); }
    else if (!bgm.paused) { bgm.pause(); }
    else {
        if (currentWishIndex > 0 || !document.getElementById("wish-screen").classList.contains("hidden")) {
            sweet.play();
        } else {
            bgm.play();
        }
    }
}