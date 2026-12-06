let count1 = 0;
let count2 = 0;
let count3 = 0;
let count4 = 0;
let count5 = 0;
let count6 = 0;
let count7 = 0;
let count8 = 0;

const counttext1 = document.getElementById("fs1");
const counttext2 = document.getElementById("fs2");
const counttext3 = document.getElementById("fs3");
const counttext4 = document.getElementById("fs4");

const counttext5 = document.getElementById("ms1");
const counttext6 = document.getElementById("ms2");
const counttext7 = document.getElementById("ms3");
const counttext8 = document.getElementById("ms4");

const bt1 = document.getElementById("btn1");
const bt2 = document.getElementById("btn2");
const bt3 = document.getElementById("btn3");
const bt4 = document.getElementById("btn4");
const bt5 = document.getElementById("btn5");
const bt6 = document.getElementById("btn6");
const bt7 = document.getElementById("btn7");
const bt8 = document.getElementById("btn8");

bt1.addEventListener("click", () => {
    count1 += 1;
    counttext1.textContent = `הצבעות : ${count1}`;
});

bt2.addEventListener("click", () => {
    count2 += 1;
    counttext2.textContent = `הצבעות : ${count2}`;
});

bt3.addEventListener("click", () => {
    count3 += 1;
    counttext3.textContent = `הצבעות : ${count3}`;
});

bt4.addEventListener("click", () => {
    count4 += 1;
    counttext4.textContent = `הצבעות : ${count4}`;
});

bt5.addEventListener("click", () => {
    count5 += 1;
    counttext5.textContent = `הצבעות : ${count5}`;
});

bt6.addEventListener("click", () => {
    count6 += 1;
    counttext6.textContent = `הצבעות : ${count6}`;
});

bt7.addEventListener("click", () => {
    count7 += 1;
    counttext7.textContent = `הצבעות : ${count7}`;
});

bt8.addEventListener("click", () => {
    count8 += 1;
    counttext8.textContent = `הצבעות : ${count8}`;
});