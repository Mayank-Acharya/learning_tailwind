let modebtn=document.querySelector("#clickBtn");
let mode1="light";
modebtn.addEventListener("click",function () {
    console.log("you will change mode here");
    
    if(mode1==="light"){
        mode1="dark";
        document.querySelector("body").style.backgroundColor="black";
    }
    else{
        mode1="light";
        document.querySelector("body").style.backgroundColor="white";
    }
    
});
const scrollTopBtn = document.getElementById('scrollTopBtn');

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

let count=0;
const e=document.getElementById('clickCount');
e.style.color="red";
e.addEventListener('click',() =>{
    count++;
    e.textContent = `You clicked ${count} times!`;
})