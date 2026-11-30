const hr = document.querySelector('#hr');
const min = document.querySelector('#min');
const sec = document.querySelector('#sec');
const timeZoneSelect = document.querySelector('#timeZone-select');

const digiTime = document.querySelector('#digiTime');
const digiZone = document.querySelector('#digiZone');
const digiDate = document.querySelector('#digiDate');
const favicon = document.querySelector('#favicon');

function updateClock() {
    const selectZone = timeZoneSelect.value;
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
digiDate.textContent = date.toLocaeDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
});

if (selectedZone === 'local') {
    digiZone.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
}
else {
    digiZone.textContent = selectZone;
}
