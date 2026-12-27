let count = 0
const countval = document.getElementById("count");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

increase.addEventListener("click",()=> {
    count++;
    countval.textContent= count;
});
decrease.addEventListener("click", ()=> {
    count--;
    countval.textContent= count;
});
reset.addEventListener("click", ()=> {
    count = 0;
    countval.textContent= count;
});