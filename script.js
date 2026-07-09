// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// ===============================
// Video Settings
// ===============================

const videos = document.querySelectorAll("video");

videos.forEach(video => {

    // لا يبدأ إلا عند الضغط على Play
    video.autoplay = false;

    // تحميل بيانات الفيديو فقط
    video.preload = "metadata";

    // يعمل داخل الموبايل
    video.playsInline = true;

    // إظهار جميع أدوات التحكم
    video.controls = true;

    // منع تشغيل أكثر من فيديو في نفس الوقت
    video.addEventListener("play", () => {

        videos.forEach(v => {

            if (v !== video) {

                v.pause();

            }

        });

    });

});


// ===============================
// Fade In Animation
// ===============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

cards.forEach(card => {

    observer.observe(card);

});


// ===============================
// Keyboard Shortcuts
// ===============================

document.addEventListener("keydown", e => {

    const activeVideo = document.querySelector("video:hover");

    if (!activeVideo) return;

    switch (e.code) {

        case "Space":

            e.preventDefault();

            if (activeVideo.paused) {

                activeVideo.play();

            } else {

                activeVideo.pause();

            }

            break;

        case "ArrowRight":

            activeVideo.currentTime += 5;

            break;

        case "ArrowLeft":

            activeVideo.currentTime -= 5;

            break;

        case "KeyM":

            activeVideo.muted = !activeVideo.muted;

            break;

        case "KeyF":

            if (activeVideo.requestFullscreen) {

                activeVideo.requestFullscreen();

            }

            break;

    }

});


// ===============================
// Remember Volume
// ===============================

videos.forEach(video => {

    const savedVolume = localStorage.getItem("videoVolume");

    if (savedVolume !== null) {

        video.volume = savedVolume;

    }

    video.addEventListener("volumechange", () => {

        localStorage.setItem("videoVolume", video.volume);

    });

});


// ===============================
// Console Message
// ===============================

console.log("بطل القصة - Ready ✅");