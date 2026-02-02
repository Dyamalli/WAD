document.addEventListener('DOMContentLoaded', () => {

    const calendarContainer = document.getElementById('calendar-container');
    const monthNames = ["January", "February", "March", "April", "May", "June", "July",
                        "August", "September", "October", "November", "December"];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    function generateCalendar(year) {
        for (let month = 0; month < 12; month++) {

            let date = new Date(year, month, 1);
            let firstDayIndex = date.getDay();
            let daysInMonth = new Date(year, month + 1, 0).getDate();

            let monthDiv = document.createElement('div');   
            monthDiv.classList.add('month');  
    

            let monthName = document.createElement('h3');
            monthName.textContent = monthNames[month] + " " + year;
            monthDiv.appendChild(monthName);

            let calendarGrid = document.createElement('div');
            calendarGrid.classList.add('calendar');

            dayNames.forEach(day => {
                let header = document.createElement('div');
                header.classList.add('header');
                header.textContent = day;
                calendarGrid.appendChild(header);
            });

            for (let i = 0; i < firstDayIndex; i++) {
                let blankDay = document.createElement('div');
                blankDay.classList.add('day');
                calendarGrid.appendChild(blankDay);
            }

            for (let day = 1; day <= daysInMonth; day++) {
                let dayDiv = document.createElement('div');
                dayDiv.classList.add('day');
                dayDiv.textContent = day;
                calendarGrid.appendChild(dayDiv);
            }

            monthDiv.appendChild(calendarGrid);
            calendarContainer.appendChild(monthDiv);
        }
    }

    let year = prompt("Enter the year:");
    generateCalendar(year);

});
