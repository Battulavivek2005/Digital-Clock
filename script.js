function updateClock() {
  const now = new Date();
  document.getElementById("time").innerText =
    now.toLocaleTimeString();
  document.getElementById("date").innerText =
    now.toDateString();
}

setInterval(updateClock, 1000);
updateClock();
