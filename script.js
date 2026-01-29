// --- Başlangıç Ayarları ---
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 1000);
        }
    }, 2000);
});

let progress = 0;
let currentIndex = 0;

// BURAYI GÜNCELLE: Fotoğraflarını ve Buse'ye özel notlarını buraya ekle
const memories = [
    { img: "images/foto1.jpg", text: "Kız dediğin nazlı olur, erkekse mangal yürek." },
    { img: "images/foto2.jpg", text: "Er kişinin yanına hatun gerek." },
    { img: "images/foto3.jpg", text: "Kız olmazsa er kişi kolsuz kanatsız demek." },
    { img: "images/foto4.jpg", text: "Tanrı böyle buyurmuş, dünya böyle kurulmuş. Her ademoğluna bir Havva nasip olmuş." },
    { img: "images/foto5.jpg", text: "Üstte mavi gök çökmedikçe,altta yağız yer delinmedikçe; seni seveceğim." },
    { img: "images/foto6.jpg", text: "Sen, ben ve Şükrü Saracoğlu Stadyumu" },
    { img: "images/foto7.jpg", text: "Mutluyum çünkü hayatıma sen varsın." },
    { img: "images/foto8.jpg", text: "Asaletine kurban, ey Türk kızı!" },
    { img: "images/foto9.jpg", text: "5 Mayıs günü hayatıma girdiğin o an, sanki bin yıllık bir destanın en güzel sayfası yazılmaya başladı." },
    { img: "images/foto10.jpg", text: "Her geçen gün seni daha çok seviyorum." },
    { img: "images/foto11.jpg", text: "Gözlerin, Ötüken ormanları gibi derin ve huzur verici." },
    { img: "images/foto12.jpg", text: "TÜRK'e TÜRK yakışır." }
];

// --- Kalp Doldurma Mekanizması ---
function fillBar(e) {
    if (progress < 100) {
        progress += 10; 
        
        // Sıvı seviyesini güncelle (%100'den %0'a doğru)
        const liquidElement = document.getElementById('liquid');
        if (liquidElement) {
            liquidElement.style.top = (100 - progress) + '%';
        }

        // Tıklanan yerde kalp çıkar
        createTapHeart(e);

        if (progress >= 100) {
            setTimeout(startCelebration, 600);
        }
    }
}

function createTapHeart(e) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.className = "tap-heart";
    
    // Tıklama koordinatlarını hassas alalım
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const y = e.clientY || (e.touches && e.touches[0].clientY);
    
    heart.style.left = (x - 10) + "px"; // Tam merkeze oturtmak için -10
    heart.style.top = (y - 10) + "px";
    
    document.body.appendChild(heart);
    
    // Kalbi 800ms sonra DOM'dan tamamen kaldır
    setTimeout(() => {
        heart.remove();
    }, 800);
}

// --- Kutlama ve Galeriye Geçiş ---
function startCelebration() {
    // 1. Başlık ve Kalbi gizle
    document.getElementById('title').classList.add('hidden');
    const heartCont = document.querySelector('.heart-container');
    if (heartCont) heartCont.classList.add('hidden');

    // 2. Galeriyi göster
    const gallery = document.getElementById('gallery');
    if (gallery) {
        gallery.classList.remove('hidden');
    }

    // 3. SAYACI BAŞLAT (Burayı ekledik)
    updateLoveTimer(); // İlk değerin hemen gelmesi için
    setInterval(updateLoveTimer, 1000); // Saniye saniye akması için

    // 4. İlk fotoğrafı ve metni yükle
    updateCardContent();

    // 5. Müzik ve Konfeti
    const music = document.getElementById('bg-music');
    if (music) {
        music.play().catch(() => console.log("Müzik için kullanıcı etkileşimi bekleniyor."));
    }

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// --- Kart Kontrolleri ---
function flipCard() {
    document.getElementById('main-card').classList.toggle('is-flipped');
}

function updateCardContent() {
    const imgElement = document.getElementById('slideshow-img');
    const textElement = document.getElementById('card-text');
    
    imgElement.src = memories[currentIndex].img;
    textElement.innerText = memories[currentIndex].text;
}

function nextCard() {
    const imgElement = document.getElementById('slideshow-img');
    document.getElementById('main-card').classList.remove('is-flipped');

    // 1. Önce fotoğrafı hafifçe karart (Fade Out)
    imgElement.classList.add('fade-out');

    setTimeout(() => {
        // 2. Fotoğraf tam karardığında içeriği değiştir
        currentIndex = (currentIndex + 1) % memories.length;
        updateCardContent();

        // 3. Yeni fotoğraf gelince tekrar parlat (Fade In)
        imgElement.classList.remove('fade-out');

        // Son fotoğrafa gelindiğinde soruyu göster
        if (currentIndex === memories.length - 1) {
            const finalQ = document.getElementById('final-question');
            if (finalQ) finalQ.classList.remove('hidden');
        }
    }, 400); // CSS'teki transition süresiyle (0.4s) uyumlu olmalı
}
function prevCard() {
    const imgElement = document.getElementById('slideshow-img');
    document.getElementById('main-card').classList.remove('is-flipped');

    imgElement.classList.add('fade-out');

    setTimeout(() => {
        currentIndex = (currentIndex - 1 + memories.length) % memories.length;
        updateCardContent();
        imgElement.classList.remove('fade-out');
    }, 400);
}
// --- İnteraktif Final ---
function moveButton() {
    const btn = document.getElementById('no-btn');
    const padding = 50; 
    const maxWidth = window.innerWidth - btn.clientWidth - padding;
    const maxHeight = window.innerHeight - btn.clientHeight - padding;
    
    const randomX = Math.floor(Math.random() * maxWidth) + (padding / 2);
    const randomY = Math.floor(Math.random() * maxHeight) + (padding / 2);
    
    btn.style.position = "fixed";
    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";
}

function celebrateYes() {
    confetti({
        particleCount: 300,
        spread: 100,
        origin: { y: 0.6 }
    });
    alert("Biliyordum! ❤️ Seni seviyorum Buse!");
}

// --- Arka Plan Animasyonu ---
setInterval(() => {
    const bg = document.getElementById("heart-background");
    if (bg && bg.style.display !== 'none') {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "floating-heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
        bg.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
}, 400);

// --- İlişki Sayacı Ayarları ---
// YIL, AY (0-11 arası), GÜN, SAAT, DAKİKA formatında tanışma tarihinizi yaz
// Önemli: Aylar 0'dan başlar (Ocak=0, Şubat=1, ... Mart=2)
// Tanışma Tarihiniz: 5 Mayıs 2024
// JavaScript'te aylar 0'dan başlar: Ocak=0, ..., Mayıs=4
// 5 Mayıs 2024 tanışma tarihiniz
const startDate = new Date(2024, 4, 5, 0, 0); 

function updateLoveTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const timerElement = document.getElementById('time-counter');
    if (timerElement) {
        // Daha az yer kaplaması için kısa format
        timerElement.innerHTML = `❤️ ${days} Gün ${hours}s ${minutes}d ${seconds}sn ❤️`;
    }
}

// Sayacı her saniye güncellemesi için başlatıyoruz
setInterval(updateLoveTimer, 1000);
updateLoveTimer(); // Sayfa açıldığında beklememesi için hemen bir kez çalıştır