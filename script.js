const timeEl = document.getElementById('userTime');


    function updateTime() {
      timeEl.textContent = "Time updated in miliseconds: " + String(Date.now());
    }

    // updating time in miliseconds
    updateTime()
    setInterval(updateTime, 1000)