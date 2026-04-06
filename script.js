let points = 0;
function addPoints() {
    points += 10;
    document.getElementById("points").innerText = points;
}
function openLogin() {
    document.getElementById("loginBox").style.display = "flex";
}
function login() {
    alert("Welcome Player 🔥");
