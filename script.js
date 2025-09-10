// script.js
const tips = [
  "Use strong, unique passwords for each account.",
  "Enable two-factor authentication wherever possible.",
  "Never click suspicious links in emails or messages.",
  "Keep your software and antivirus up to date.",
  "Avoid using public Wi-Fi for sensitive transactions."
];

function showTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  document.getElementById("tip").textContent = tips[randomIndex];
}