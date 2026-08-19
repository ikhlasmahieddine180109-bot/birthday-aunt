const cake = document.getElementById("cakeButton");
const welcome = document.getElementById("welcome");
const celebration = document.getElementById("celebration");
const letter = document.getElementById("letterSection");

cake.addEventListener("click", function () {

    welcome.style.display = "none";

    celebration.classList.remove("hidden");

    createBalloons();

    createFireworks();


    setTimeout(function(){

        celebration.classList.add("hidden");

        letter.classList.remove("hidden");

        animateLetter();

    }, 2200);

});


// بالونات تصعد فقط

function createBalloons(){

    let box = document.getElementById("balloons");


    for(let i = 0; i < 25; i++){

        let b = document.createElement("div");

        b.className = "newBalloon";


        b.style.left =
        Math.random()*100 + "%";


        b.style.animationDelay =
        Math.random()*2 + "s";


        box.appendChild(b);

    }

}



// ألعاب نارية قصيرة

function createFireworks(){

    for(let i = 0; i < 6; i++){

        let f = document.createElement("div");

        f.className = "newFirework";


        f.style.left =
        Math.random()*80 + 10 + "%";


        f.style.top =
        Math.random()*40 + 10 + "%";


        document.body.appendChild(f);


        setTimeout(()=>{

            f.remove();

        },1000);

    }

}



// ظهور الرسالة تدريجيا

function animateLetter(){

    let parts =
    document.querySelectorAll(".letterText p");


    parts.forEach((p,i)=>{

        p.style.opacity="0";

        setTimeout(()=>{

            p.style.transition="1.5s";

            p.style.opacity="1";

        },i*900);

    });

}