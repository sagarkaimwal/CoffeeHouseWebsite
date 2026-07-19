const menuToggle=document.querySelector(".menu-toggle");
const navlinks=document.querySelector(".nav-links");

menuToggle.addEventListener("click",function(){
    navlinks.classList.toggle("active");
});

//   Theme 
const themeToggle=document.querySelector(".theme-toggle");
if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark-mode");
}

themeToggle.addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }
});
//    Form 
const form=document.getElementById("contactForm");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();
    if(name===""|| email===""|| message===""){
        alert("Please fill all fields.");
        return ;
    }
    alert("Message Sent Successfully!");
    form.reset();
});


//  Top Button 
const topBtn=document.getElementById("topBtn");
window.addEventListener("scroll", ()=>{
    if(window.scrollY>300){
        topBtn.style.display="block";
    }
    else{
        topBtn.style.display="none";
    }
});
topBtn.addEventListener("click", ()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});