// Fade In Animation

const observer = new IntersectionObserver((entries) => {

entries.forEach((entry) => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

const hiddenElements =
document.querySelectorAll(
".property-card,.stat-box,.box,.fraud-awareness,.cta"
);

hiddenElements.forEach((el) => {
el.classList.add("fade-in");
observer.observe(el);
});

// Navbar Shadow On Scroll

window.addEventListener("scroll", () => {

const navbar =
document.querySelector(".navbar");

if(window.scrollY > 50){

navbar.style.boxShadow =
"0 10px 30px rgba(0,0,0,.25)";

}else{

navbar.style.boxShadow =
"0 5px 15px rgba(0,0,0,.10)";

}

});

// Smooth Button Effect

const buttons =
document.querySelectorAll(
".hero-btn,.btn"
);

buttons.forEach((button)=>{

button.addEventListener("mouseenter",()=>{

button.style.transform =
"translateY(-5px)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform =
"translateY(0px)";

});

});

// Welcome Message

window.addEventListener("load",()=>{

console.log(
"Welcome To Adam's Bryan Property"
);

});

// Current Year Footer

const year =
new Date().getFullYear();

const footers =
document.querySelectorAll("footer p");

footers.forEach((item)=>{

if(item.innerHTML.includes("©")){

item.innerHTML =
`© ${year} Adam's Bryan Property. All Rights Reserved.`;

}




});


const galleryImages =
document.querySelectorAll(".gallery-grid img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

const closeLightbox =
document.querySelector(".close-lightbox");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});