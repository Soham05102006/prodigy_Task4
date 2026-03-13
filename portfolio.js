const Home = document.querySelector(".home");
const aboutSoham = document.querySelector(".aboutme");
function openInsta() {
    window.open("https://www.instagram.com/sohamghatole15/","_blank");
}
function openLinkedin(){
    window.open("https://www.linkedin.com/in/soham-ghatole-461b30335/");
}
function openTwitter(){
    window.open("https://x.com/home");
}
function openGitHub(){
    window.open("https://github.com/Soham05102006");
}
const aboutBox = document.querySelector(".about_soham");
aboutSoham.addEventListener('click',()=>{
aboutBox.classList.add('active-popup');
});
