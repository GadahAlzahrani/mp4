const figure = document.querySelector('.carousel figure');
const images = figure.children;
const imageCount = images.length;
const theta = 360 / imageCount;
let currImage = 0;



for (let i = 0; i < imageCount; i++) {
    images[i].style.transform = `rotateY(${i * theta}deg) translateZ(500px)`;
}




function rotateCarousel() {
    const angle = theta * currImage * -1;
    figure.style.transform = `rotateY(${angle}deg)`;
}


document.querySelector('.next').addEventListener('click', () => {
    currImage++;
    rotateCarousel();
});


document.querySelector('.prev').addEventListener('click', () => {
    currImage--;
    rotateCarousel();
});
