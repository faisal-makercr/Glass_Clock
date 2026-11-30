const hr = document.querySelector('#hr');
const min = document.querySelector('#min');
const sec = document.querySelector('#sec');
const timeZoneSelect = document.querySelector('#timeZone-select');

const digiTime = document.querySelector('#digiTime');
const digiZone = document.querySelector('#digiZone');
const digiDate = document.querySelector('#digiDate');
const favicon = document.querySelector('#favicon');

function updateClock() {
    const selectedZone = timeZoneSelect.value;
    let date;
    if(selectedZone === 'Local') {
        date = new Date();
    }
    else {
        date = new Date(
            new Date().toLocaleString('en-US', {
                timeZone: selectedZone
            })
        );
    }


const hh = date.getHours();
const mm = date.getMinutes();
const ss = date.getSeconds();

hr.style.transform = `rotateZ(${(hh % 12) * 30 + mm / 2}deg)`;
min.style.transform = `rotateZ(${mm * 6 + ss / 10}deg)`;
sec.style.transform = `rotateZ(${ss * 6}deg)`;

digiTime.textContent = date.toLocaleTimeString('en-US', {
    hour12: true
});
digiDate.textContent = date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
});

if (selectedZone === 'local') {
    digiZone.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
}
else {
    digiZone.textContent = selectedZone;
}

const faviconTime = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill="#222"/>
    <circle cx="50" cy="50" r="42" fill="none"
      stroke="white" stroke-width="3"/>
    <path d="M50 50 L50 22 M50 50 L70 50"
      stroke="#ff3d68" stroke-width="5"
      stroke-linecap="round"/>
      <circle cx="50" cy="50" r="4" fill="white"/>
      </svg>`;
      favicon.href= 'data:image/svg+xml,' + encodeURIComponent(faviconTime);
}
timeZoneSelect.addEventListener('change', updateClock);
updateClock();
setInterval(updateClock, 1000);