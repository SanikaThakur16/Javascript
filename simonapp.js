let gameSqe=[];
let userSqe=[];
let high=0;
let highest=0;
let btns = ["red","yellow","purple","green"];
let started = false;
let level = 0;
let h3 = document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started == false){
        started=true;
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function levelUp(){
    userSqe = [];
    level++;
    highest++;
    h3.innerText = `Level ${level}`;
    let index = Math.floor(Math.random()*3);
    let randColor = btns[index];
    gameSqe.push(randColor);
    console.log(gameSqe);
    let randbtn = document.querySelector(`.${randColor}`);
    btnFlash(randbtn);
}
function checkAns(idx){
    
    // console.log(`user sqe ${userSqe}`);
    if(userSqe[idx] === gameSqe[idx]){
        if(userSqe.length == gameSqe.length){
            setTimeout(levelUp,1000);
        }
    }else {
        if(high==0){
        high=highest;
    }
        h3.innerHTML = `Game over! Your score is <b>${level}</b><br> press any key to start game <br>Highest score is ${high}`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        }, 250);
        reset();

    }

}
function btnPress(){
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSqe.push(userColor);

    checkAns(userSqe.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for(b of allbtns){
    b.addEventListener("click",btnPress);
}
function reset(){
    started = false;
    level = 0;
    userSqe =[];
    gameSqe =[];
    if(highest>high){
        high=highest;
    }
}


