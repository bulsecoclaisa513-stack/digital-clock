https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css        const ms = Math.floor((sw_elapsed % 1000) / 10);
        sw_m.innerText = String(m).padStart(2, '0');
        sw_s.innerText = String(s).padStart(2, '0');
        sw_ms.innerText = String(ms).padStart(2, '0');
    }

    document.querySelector('.stopwatch .btn-start').addEventListener('click', () => {
        if (sw_interval) return;
        sw_startTime = Date.now() - sw_elapsed;
        sw_interval = setInterval(() => {
            sw_elapsed = Date.now() - sw_startTime;
            updateStopwatch();
        }, 30);
    });

    document.querySelector('.stopwatch .btn-pause').addEventListener('click', () => {
        clearInterval(sw_interval);
        sw_interval = null;
    });

    document.querySelector('.stopwatch .btn-restart').addEventListener('click', () => {
        clearInterval(sw_interval);
        sw_interval = null;
        sw_elapsed = 0;
        document.getElementById('laps-list').innerHTML = '';
        updateStopwatch();
    });

    let laps = []; // Array to store lap times
    const lapsList = document.getElementById('laps-list'); // The <ul> or <div> for display

    function recordLap(){
        if (sw_elapsed === 0) return; // Don't record if not started

        // 1. Calculate the current lap time
        const currentLapTime = sw_elapsed;

        // 2. Calculate the difference from the last lap (optional)
        const lastLapTime = laps.length > 0 ? laps[laps.length - 1] : 0;
        const lapDifference = currentLapTime - lastLapTime;

        // 3. Store it
        laps.push(currentLapTime);

        // 4. Update the UI
        const li = document.createElement('li');
        li.innerHTML = `
        <span>Lap ${laps.length}</span>
        <span>${formatTime(lapDifference)}</span>
        <span style="color: gray;">Total: ${formatTime(currentLapTime)}</span>
    `;
        lapsList.prepend(li); // Put newest lap at the top
    }

    // Helper function to format ms into 00:00:00
    function formatTime(ms) {
        const m = Math.floor(ms / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        const mil = Math.floor((ms % 1000) / 10);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(mil).padStart(2, '0')}`;
    }

    document.querySelector('.stopwatch .btn-lapse').addEventListener('click', recordLap);
});
