const q = document.querySelectorAll(".q-div");

q.forEach(x => {
    x.addEventListener("click", e => {
        let deg = e.currentTarget.querySelector(".btn").style;
        deg.transform = deg.transform === "rotate(180deg)" ? "rotate(0deg)" : "rotate(180deg)";
        let a = e.currentTarget.parentElement.querySelector(".answer");
        a.style.display = a.style.display === "block" ? "none" : "block";
        let p = e.currentTarget.querySelector("p").style;
        p.fontWeight = p.fontWeight === "bold" ? 400 : "bold";
    });
});