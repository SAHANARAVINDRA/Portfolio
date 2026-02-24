document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("intro");
    const mainContent = document.getElementById("main-content");

    // If page has no intro (about, skills, contact etc) stop only intro logic
    if (!intro || !mainContent) return;

    // Skip animation if already played
    if (sessionStorage.getItem("introPlayed")) {
        intro.style.display = "none";
        mainContent.style.opacity = "1";
        return;
    }

    const left = document.querySelector(".left-hand");
    const right = document.querySelector(".right-hand");
    const flash = document.querySelector(".flash");
    const nameElement = document.getElementById("intro-name");
    const profileSection = document.querySelector(".profile-section");
    const detailItems = document.querySelectorAll(".detail-item");

    const fullName = "SAHANA RAVINDRA";
    let index = 0;

    /* Step 1 Curtains */
    setTimeout(() => {
        left?.classList.add("open-left");
        right?.classList.add("open-right");
    }, 1000);

    /* Step 2 Flash */
    setTimeout(() => {
        flash?.classList.add("flash-active");
    }, 3000);

    /* Step 3 Typing */
    setTimeout(() => {
        function typeName() {
            if (index < fullName.length) {
                nameElement.textContent += fullName.charAt(index);
                index++;
                setTimeout(typeName, 120);
            }
        }
        typeName();
    }, 3800);

    /* Step 4 Profile */
    setTimeout(() => {
        if(profileSection) profileSection.style.opacity = "1";
    }, 6000);

    /* Step 5 Details */
    setTimeout(() => {
        detailItems.forEach((item, i) => {
            setTimeout(() => {
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
            }, i * 700);
        });
    }, 6500);

    /* Step 6 Finish */
    setTimeout(() => {
        intro.style.opacity = "0";
        mainContent.style.opacity = "1";

        setTimeout(() => {
            intro.style.display = "none";
        }, 1500);

        sessionStorage.setItem("introPlayed", "true");
    }, 9000);

});

/* Sidebar Toggle */
function toggleMenu(){
    document.querySelector(".sidebar").classList.toggle("active");
}

/* Active Link Highlight */
document.querySelectorAll(".nav a").forEach(link=>{
    if(link.href === window.location.href){
        link.classList.add("active");
    }
});

/* Animated Counters */
const counters=document.querySelectorAll(".counter");
counters.forEach(counter=>{
    let target=+counter.dataset.target;
    let count=0;
    let update=()=>{
        count+=Math.ceil(target/80);
        if(count>=target) count=target;
        counter.innerText=count;
        if(count<target) requestAnimationFrame(update);
    }
    update();
});

/* Skill Circle Animation */
document.querySelectorAll(".circle").forEach(circle=>{
    let percent=circle.dataset.percent;
    let deg=percent*3.6;
    setTimeout(()=>{
        circle.style.background=
        `conic-gradient(#00e0ff ${deg}deg,#1a233a ${deg}deg)`
    },400);
});
/* ===== Floating Nature Leaves Animation ===== */

const nCanvas = document.getElementById("natureCanvas");
const nCtx = nCanvas.getContext("2d");

nCanvas.width = window.innerWidth;
nCanvas.height = window.innerHeight;

let leaves = [];
let mouse = {x:null,y:null};

window.addEventListener("mousemove",e=>{
    mouse.x=e.x;
    mouse.y=e.y;
});

class Leaf{
    constructor(){
        this.x=Math.random()*nCanvas.width;
        this.y=Math.random()*nCanvas.height;
        this.size=Math.random()*12+6;
        this.speedY=Math.random()*0.5+0.2;
        this.speedX=(Math.random()-0.5)*0.6;
        this.angle=Math.random()*360;
    }

    update(){
        this.y+=this.speedY;
        this.x+=this.speedX;

        // gentle mouse interaction
        if(mouse.x){
            let dx=this.x-mouse.x;
            let dy=this.y-mouse.y;
            let dist=Math.sqrt(dx*dx+dy*dy);
            if(dist<120){
                this.x+=dx/dist;
                this.y+=dy/dist;
            }
        }

        if(this.y>nCanvas.height){
            this.y=-10;
            this.x=Math.random()*nCanvas.width;
        }
    }

    draw(){
        nCtx.save();
        nCtx.translate(this.x,this.y);
        nCtx.rotate(this.angle*Math.PI/180);

        nCtx.fillStyle="rgba(80,255,150,0.25)";
        nCtx.beginPath();
        nCtx.ellipse(0,0,this.size,this.size/2,0,0,Math.PI*2);
        nCtx.fill();

        nCtx.restore();
    }
}

function initLeaves(){
    leaves=[];
    for(let i=0;i<35;i++){
        leaves.push(new Leaf());
    }
}

function animateLeaves(){
    nCtx.clearRect(0,0,nCanvas.width,nCanvas.height);

    leaves.forEach(l=>{
        l.update();
        l.draw();
    });

    requestAnimationFrame(animateLeaves);
}

initLeaves();
animateLeaves();

window.addEventListener("resize",()=>{
    nCanvas.width=window.innerWidth;
    nCanvas.height=window.innerHeight;
    initLeaves();
});
/* ===== Realistic Butterflies ===== */

const canvas = document.getElementById("butterflyCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* Editable settings */
const COUNT = 14;
const BASE_SPEED = 0.4;

let butterflies = [];

class Butterfly{
    constructor(){
        this.reset();
    }

    reset(){
        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height;
        this.size = Math.random()*12+10;
        this.depth = Math.random()*0.6+0.4;
        this.speed = BASE_SPEED*this.depth;
        this.angle = Math.random()*Math.PI*2;
        this.flap = Math.random()*10;
        this.color = `hsl(${Math.random()*360},70%,75%)`;
    }

    update(){
        this.flap += 0.25;

        // curved natural path
        this.angle += (Math.random()-0.5)*0.05;
        this.x += Math.cos(this.angle)*this.speed*2;
        this.y += Math.sin(this.angle)*this.speed;

        // wrap screen
        if(this.x<-50||this.x>canvas.width+50||this.y<-50||this.y>canvas.height+50){
            this.reset();
            this.x=-20;
        }
    }

    drawWing(side){
        const flapAmount = Math.sin(this.flap)*this.size*0.6;

        ctx.beginPath();
        ctx.moveTo(0,0);

        ctx.bezierCurveTo(
            side*this.size*1.2,-this.size,
            side*this.size*2,flapAmount,
            side*this.size*0.6,this.size*1.2
        );

        ctx.bezierCurveTo(
            side*this.size*0.3,this.size*0.4,
            side*this.size*0.3,-this.size*0.4,
            0,0
        );

        ctx.fill();
    }

    draw(){
        ctx.save();
        ctx.translate(this.x,this.y);
        ctx.scale(this.depth,this.depth);

        // glow
        ctx.shadowColor=this.color;
        ctx.shadowBlur=15*this.depth;

        ctx.fillStyle=this.color;

        this.drawWing(-1);
        this.drawWing(1);

        // body
        ctx.shadowBlur=0;
        ctx.fillStyle="#222";
        ctx.fillRect(-1,-this.size/1.5,2,this.size*1.6);

        ctx.restore();
    }
}

function init(){
    butterflies=[];
    for(let i=0;i<COUNT;i++){
        butterflies.push(new Butterfly());
    }
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    butterflies.forEach(b=>{
        b.update();
        b.draw();
    });

    requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener("resize",()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    init();
});
