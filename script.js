// script.js
function nextLevel(level) {
  if (level === 1) {
    document.getElementById('response1').innerText = "Uff, you’re too hot to handle 🔥";
    document.getElementById('level2').classList.remove('hidden');
  } else if (level === 2) {
    document.getElementById('response2').innerText = "Aww! That’s why I’m yours forever 💘";
    document.getElementById('level3').classList.remove('hidden');
  }
}

function showBouquet() {
  document.getElementById('bouquet').classList.remove('hidden');
}