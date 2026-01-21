document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let allTalks = [];

    fetch('/api/talks')
        .then(response => response.json())
        .then(talks => {
            allTalks = talks;
            displaySchedule(allTalks);
        });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTalks = allTalks.filter(talk => 
            talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
        );
        displaySchedule(filteredTalks);
    });

    function displaySchedule(talks) {
        scheduleContainer.innerHTML = '';
        let talkIndex = 0;
        const startTime = new Date();
        startTime.setHours(10, 0, 0, 0);

        function formatTime(date) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function addMinutes(date, minutes) {
            return new Date(date.getTime() + minutes * 60000);
        }

        for (let i = 0; i < 6; i++) {
            if (talks[talkIndex]) {
                const talk = talks[talkIndex];
                const endTime = addMinutes(startTime, 60);
                const timeSlot = document.createElement('div');
                timeSlot.className = 'time-slot';
        
                const timeDiv = document.createElement('div');
                timeDiv.className = 'time';
                timeDiv.textContent = `${formatTime(startTime)} - ${formatTime(endTime)}`;
                timeSlot.appendChild(timeDiv);
        
                const talkDiv = document.createElement('div');
                talkDiv.className = 'talk';
                talkDiv.innerHTML = `
                    <h2>${talk.title}</h2>
                    <div class="speakers">${talk.speakers.join(', ')}</div>
                    <div class="category">${talk.category.map(c => `<span>${c}</span>`).join('')}</div>
                    <p>${talk.description}</p>
                `;
                timeSlot.appendChild(talkDiv);
                scheduleContainer.appendChild(timeSlot);

                startTime.setTime(endTime.getTime());
                talkIndex++;

                if (i === 2) { // Lunch Break
                    const lunchEndTime = addMinutes(startTime, 60);
                    const lunchDiv = document.createElement('div');
                    lunchDiv.className = 'time-slot';
                    const lunchTimeDiv = document.createElement('div');
                    lunchTimeDiv.className = 'time';
                    lunchTimeDiv.textContent = `${formatTime(startTime)} - ${formatTime(lunchEndTime)}`;
                    lunchDiv.appendChild(lunchTimeDiv);
                    const lunchBreakDiv = document.createElement('div');
                    lunchBreakDiv.className = 'break';
                    lunchBreakDiv.textContent = 'Lunch Break';
                    lunchDiv.appendChild(lunchBreakDiv);
                    scheduleContainer.appendChild(lunchDiv);
                    startTime.setTime(lunchEndTime.getTime());
                } else if (i < 5) { // Regular break
                    const breakEndTime = addMinutes(startTime, 10);
                    const breakDiv = document.createElement('div');
                    breakDiv.className = 'time-slot';
                    const breakTimeDiv = document.createElement('div');
                    breakTimeDiv.className = 'time';
                    breakTimeDiv.textContent = `${formatTime(startTime)} - ${formatTime(breakEndTime)}`;
                    breakDiv.appendChild(breakTimeDiv);
                    const breakBreakDiv = document.createElement('div');
                    breakBreakDiv.className = 'break';
                    breakBreakDiv.textContent = 'Break';
                    breakDiv.appendChild(breakBreakDiv);
                    scheduleContainer.appendChild(breakDiv);
                    startTime.setTime(breakEndTime.getTime());
                }
            }
        }
    }
});
