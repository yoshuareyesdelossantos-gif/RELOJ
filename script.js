const hourHand = document.getElementById('hour');
const minuteHand = document.getElementById('minute');
const secondHand = document.getElementById('second');

function updateClock() {
    const now = new Date();
    
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    // Cálculo de grados
    // 360 grados / 60 unidades = 6 grados por segundo/minuto
    // 360 grados / 12 unidades = 30 grados por hora
    const secondsDegrees = (seconds * 6);
    const minutesDegrees = (minutes * 6) + (seconds * 0.1); // El 0.1 hace que se mueva fluido
    const hoursDegrees = (hours * 30) + (minutes * 0.5);

    secondHand.style.transform = `translate(-50%, -100%) rotate(${secondsDegrees}deg)`;
    minuteHand.style.transform = `translate(-50%, -100%) rotate(${minutesDegrees}deg)`;
    hourHand.style.transform = `translate(-50%, -100%) rotate(${hoursDegrees}deg)`;
}

// Actualizar cada segundo
setInterval(updateClock, 1000);

// Llamada inicial para que no salte al cargar
updateClock();