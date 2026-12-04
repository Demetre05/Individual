const theme = document.getElementById("theme-div2");
const ball = theme.children[0];
const body = document.body;
const sec2 = document.getElementById("sec2");
const sec3 = document.getElementById("sec3");
const col = document.querySelectorAll(".col")
const blueBtns = document.querySelectorAll(".blue");
const orangeBtn = document.querySelector(".orange");

const calcBtns = document.querySelectorAll(".calc-btn");

let bool = true;
theme.addEventListener("click", () => {
    if(bool) {
        ball.style.transform = "translateX(19px)";
        bool = false;
        theme.style.backgroundColor = "#D2CDCD";
        body.style.backgroundColor = "#E6E6E6";
        col.forEach(c => c.style.color = "#36362C");
        sec2.style.backgroundColor = "#EEEEEE";
        sec3.style.backgroundColor = "#D2CDCD";
        blueBtns.forEach(b => {
            b.style.backgroundColor = "#378187";
            b.style.boxShadow = "0 4px 0 0 #1B6066";
        })
    } else {
        ball.style.transform = "translateX(0px)";
        bool = true;
        theme.style.backgroundColor = "#242D44";
        body.style.backgroundColor = "#3A4663";
        col.forEach(c => c.style.color = "white");
        sec2.style.backgroundColor = "#181F33";
        sec3.style.backgroundColor = "#242D44";
        blueBtns.forEach(b => {
            b.style.backgroundColor = "#647198";
            b.style.boxShadow = "0 4px 0 0 #414E73";
        })
    }
});

let str = "";

calcBtns.forEach(c => {
    c.addEventListener("click", e => {
        str += e.target.textContent;
        sec2.textContent = str;
    })
});

blueBtns[0].addEventListener("click", () => {
    let arr = [...str];
    str = "";
    arr.pop();
    arr.forEach(a => str += a);
    sec2.textContent = str;
});

blueBtns[1].addEventListener("click", () => {
    str = "";
    sec2.textContent = str;
});

orangeBtn.addEventListener("click", () => {
    let arr = [...str];
    str = "";
    arr = arr.map(a => a === "x" ? "*" : a);
    arr.forEach(a => str += a);
    str = String(eval(str));
    sec2.textContent = str;
});