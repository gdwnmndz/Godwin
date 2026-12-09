const clickPhoto = document.getElementById("clickPhoto");
const clickText = document.querySelector(".click-text");
const song = document.getElementById("song");
const letter = document.getElementById("letter");
const photos = document.querySelectorAll(".photo");

const message = `
Hey my love 💞,

Every time I look at this picture of us,
I remember how you shine brighter than the stars above.

You’re my calm after every storm,
my reason to smile at the end of the day,
and the light that keeps me going through the night.

No moon or star could ever outshine you. 🌙💖
`;

let isPlaying = false;

clickPhoto.addEventListener("click", () => {
    if (!isPlaying) {
        isPlaying = true;

        // 🌙 Fade out the photo and text
        clickPhoto.classList.add("fade-out");
        clickText.classList.add("fade-out");

        // After fade-out ends, start the rest
        setTimeout(() => {
            clickPhoto.style.display = "none";
            clickText.style.display = "none";
            song.play();
            letter.style.display = "block";
            typeWriterEffect(message);
            fadeInPhotos();
        }, 1000); // matches CSS fade duration
    }
});

function typeWriterEffect(text, i = 0) {
    if (i < text.length) {
        letter.textContent += text.charAt(i);
        setTimeout(() => typeWriterEffect(text, i + 1), 50);
    }
}

function fadeInPhotos() {
    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.style.opacity = 1;
        }, index * 1000);
    });
}
