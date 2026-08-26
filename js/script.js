const navToggle=document.querySelector('.navbar-toggle');


navToggle.addEventListener('click',navTog);

function navTog(){
    navToggle.classList.toggle('active');
    const nav=document.querySelector('.nav');
    nav.classList.toggle('open');

     if(nav.classList.contains('open')){
         nav.style.height= nav.scrollHeight + "px";
     }else{
         nav.style.height= "";
     }

}


