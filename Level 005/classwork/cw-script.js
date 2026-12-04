const bill = document.getElementById("bill");
const custom = document.getElementById("custom");
const amount = document.getElementById("amount");

const per5 = document.getElementById("per5");
const per10 = document.getElementById("per10");
const per15 = document.getElementById("per15");
const per25 = document.getElementById("per25");
const per50 = document.getElementById("per50");

const perArr = [per5, per10, per15, per25, per50];

const amountStats = document.getElementById("amount-stats");
const totalStats = document.getElementById("total-stats");

const resetBtn = document.getElementById("reset-btn");

const calcTemplate = (s, n = 0) => {
    if(s !== Math.floor(s)) {
        n = String(s).split(".");
        n = n[0] + "." + n[1][0] + (n[1][1] ? n[1][1] : "");
    } else {n = s}
    return `$${n}`;
};

const tipCalc = (b, p, a) => {
    if(b > 0 && p > 0 && a > 0 && a === Math.floor(a)) {
        amountStats.textContent = calcTemplate(b * p / a);
        totalStats.textContent = calcTemplate((b + b*p) / a);
    } else {
        amountStats.textContent = "$0.00";
        totalStats.textContent = "$0.00";
    }
};

custom.addEventListener("click", e => {
    let cusPer = e.target.value / 100;
    tipCalc(Number(bill.value), cusPer, Number(amount.value));
    resetBtn.style.backgroundColor = "#26C2AE";
});

perArr.forEach(p => {
    p.addEventListener("click", e => {
        let per = perArr.find(x => x.textContent === e.target.textContent);
        per = parseInt(per.textContent) / 100;
        tipCalc(Number(bill.value), per, Number(amount.value));
        perArr.forEach(b => {
            b.style.backgroundColor = "#00474B";
            b.style.color = "white";
        });
        e.target.style.backgroundColor = "#26C2AE";
        e.target.style.color = "#00474B";
        resetBtn.style.backgroundColor = "#26C2AE";
    })
});

resetBtn.addEventListener("click", () => {
    bill.value = "";
    custom.value = "";
    amount.value = "";
    amountStats.textContent = "$0.00";
    totalStats.textContent = "$0.00";
    perArr.forEach(b => {
        b.style.backgroundColor = "#00474B";
        b.style.color = "white";
    });
    resetBtn.style.backgroundColor = "#0D686D";
});