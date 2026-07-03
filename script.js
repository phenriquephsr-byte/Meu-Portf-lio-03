// ================= MODO CLARO / ESCURO =================

const botao = document.getElementById("tema");

botao.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        botao.innerHTML = "☀️";
    }else{
        botao.innerHTML = "🌙";
    }

});


// ================= ANIMAÇÃO AO ROLAR =================

const secoes = document.querySelectorAll("section");

function revelar(){

    const alturaTela = window.innerHeight;

    secoes.forEach(secao=>{

        const topo = secao.getBoundingClientRect().top;

        if(topo < alturaTela - 100){

            secao.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll", revelar);

revelar();
// ================= PARTÍCULAS =================

const canvas = document.getElementById("particulas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particulas = [];

for(let i=0;i<80;i++){

    particulas.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        raio:Math.random()*3+1,

        dx:(Math.random()-0.5)*0.5,

        dy:(Math.random()-0.5)*0.5

    });

}

function desenhar(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particulas.forEach(p=>{

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.raio,0,Math.PI*2);

        ctx.fillStyle="#8b5cf6";

        ctx.shadowColor="#8b5cf6";

        ctx.shadowBlur=12;

        ctx.fill();

        p.x+=p.dx;
        p.y+=p.dy;

        if(p.x<0||p.x>canvas.width) p.dx*=-1;
        if(p.y<0||p.y>canvas.height) p.dy*=-1;

    });

    requestAnimationFrame(desenhar);

}

desenhar();

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

});