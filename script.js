// CURSOR

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e)=>{

  cursor.style.left = e.clientX + "px";

  cursor.style.top = e.clientY + "px";

});

// BOTÃO HERO

const botao = document.getElementById("explorar");

botao.addEventListener("click", ()=>{

  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });

});

// EFEITO 3D

const boxes = document.querySelectorAll(".box");

boxes.forEach((box)=>{

  box.addEventListener("mousemove", (e)=>{

    const x = e.offsetX;
    const y = e.offsetY;

    box.style.transform =
    `rotateX(${y/20}deg) rotateY(${x/20}deg)`;

  });

  box.addEventListener("mouseleave", ()=>{

    box.style.transform = "rotateX(0) rotateY(0)";

  });

});