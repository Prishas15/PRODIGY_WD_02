let startTime, updatedTime, difference, tInterval;
let running = false;
let display = document.getElementById("display");
let laps = document.getElementById("laps");
document.getElementById("start").onclick = function() {
if (!running) {
startTime = new Date().getTime();
tInterval = setInterval(getShowTime, 10); // update every 10ms for precision
running = true;
}
};
document.getElementById("pause").onclick = function() {
if (running) {
clearInterval(tInterval);
running = false;
}
};
document.getElementById("reset").onclick = function() {
clearInterval(tInterval);
display.innerHTML = "00:00:00.000";
laps.innerHTML = "";
running = false;
};
document.getElementById("lap").onclick = function() {
if (running) {
let lapTime = display.innerHTML;
let li = document.createElement("li");
li.innerText = lapTime;
laps.appendChild(li);
}
};
function getShowTime() {
updatedTime = new Date().getTime();
difference = updatedTime - startTime;
let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
let minutes = Math.floor((difference / (1000 * 60)) % 60);
let seconds = Math.floor((difference / 1000) % 60);
let milliseconds = difference % 1000;
display.innerHTML =
(hours < 10 ? "0" + hours : hours) + ":" +
(minutes < 10 ? "0" + minutes : minutes) + ":" +
(seconds < 10 ? "0" + seconds : seconds) + "." +
(milliseconds < 100 ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) :
milliseconds);
}
