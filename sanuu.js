const envelope = document.getElementById('envelope');
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const shayari = document.getElementById('shayari');

envelope.addEventListener('click', () => {
    // Hide lifafa screen
    screen1.style.opacity = 0;
    screen1.style.pointerEvents = 'none';
    
    // Show shayari screen
    screen2.style.opacity = 1;
    screen2.style.pointerEvents = 'all';
    
    // Show shayari line by line
    const lines = shayari.innerHTML.split('<br>');
    shayari.innerHTML = '';
    let i = 0;
    const interval = setInterval(() => {
        if(i < lines.length){
            shayari.innerHTML += lines[i] + '<br>';
            shayari.style.opacity = 1;
            i++;
        } else {
            clearInterval(interval);
        }
    }, 900); // 0.9 sec per line
});