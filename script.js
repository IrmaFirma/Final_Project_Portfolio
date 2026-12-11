/* sounds play when we are hovering over the stickers */

// listing each sticker and the 
// sound file that goes with it
const stickerSounds = [
    { selector: '.sticker_cat', file: 'assets/meow.mp3' },
    { selector: '.facts_yogurt', file: 'assets/bite.mp3' },
    { selector: '.sticker_bear', file: 'assets/cute.mp3' }
];

stickerSounds.forEach(function (item) {
    const sticker = document.querySelector(item.selector);

    // load the sound once so it plays immediately when needed
    const sound = new Audio(item.file);
    sound.preload = 'auto';
    sound.volume = 0.6;

    // pointerenter works for mouse hover and for taps on phones
    // learned about pointerenter from https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerenter_event 
    sticker.addEventListener('pointerenter', function () {
        
        // don't restart the sound if it's still playing
        if (!sound.paused) return;

        // learned about currentTime from https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/currentTime
        sound.currentTime = 0;

        // the browser can refuse to play the sound if the 
        // user hasn't interacted with the page yet,
        // so we catch that error
        sound.play().catch(function () { });
    });
});

/* live clocks for my favorite cities */

// each clock, the id of its <time> element and its time zone
const cityClocks = [
    { id: 'clock-abudhabi', timeZone: 'Asia/Dubai' },
    { id: 'clock-newyork', timeZone: 'America/New_York' },
    { id: 'clock-berlin', timeZone: 'Europe/Berlin' }
];

// finds the current time in each city and writes it into the page
// watched this video about Date() https://youtu.be/GmwNPEZict4?si=LQyQCuu3qxkjezcv 
function updateClocks() {

    // learned about Date() from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date 
    const now = new Date();

    cityClocks.forEach(function (city) {
        const element = document.getElementById(city.id);

        // en-GB gives a 24 hour format like 16:00
        // learned about toLocaleTimeString() from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString
        element.textContent = now.toLocaleTimeString('en-GB', {
            timeZone: city.timeZone,
            hour: '2-digit',
            minute: '2-digit'
        });
    });
}

// run once right away so the dashes disappear immediately,
// then again every second so the minute changes on time
updateClocks();

// learned about setinterval() from https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
setInterval(updateClocks, 1000);