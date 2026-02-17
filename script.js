let index = 0;
const track = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");

function moveSlide(direction) {
    index += direction;

    if(index < 0) index = slides.length - 1;
    if(index >= slides.length) index = 0;

    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
}

function openNav(){
    document.getElementById("mySidebar").style.width="220px";
}
function closeNav(){
    document.getElementById("mySidebar").style.width="0";
}
