const openingHours = [
  {day: 'Monday', open: 9, close: 21},
  {day: 'Tuesday', open: 9, close: 21},
  {day: 'Wednesday', open: 9, close: 21},
  {day: 'Thursday', open: 9, close: 21},
  {day: 'Friday', open: 9, close: 21},
  {day: 'Saturday', open: 9, close: 22},
  {day: 'Sunday', open: null, close: null}
];

function formatTime(hour){
  const suffix = hour >= 12 
  ? 'PM' 
  : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:00 ${suffix}`;
}

function getTodayIndex(){
  return (new Date().getDay() + 6) % 7;
}

function renderHours(){
  const todayIndex = getTodayIndex();
  let hoursHTML = '';

  openingHours.forEach((entry, index) => {
    const isToday = index === todayIndex;

    hoursHTML += `
      <tr class="${isToday ? 'today' : ''}">
        <th scope="row">${entry.day}${isToday ? ' (today)' : ''}</th>
        <td>${formatTime(entry.open)} - ${formatTime(entry.close)}</td>
      </tr>
    `;
  });

  document.querySelector('.js-hours-body').innerHTML = hoursHTML;
}

function renderStatus(){
  const now = new Date();
  const currentTime = now.getHours() + now.getMinutes()/60;
  const today = openingHours[getTodayIndex()];

  const isOpen = currentTime >= today.open && currentTime < today.close;
  const statusElement = document.querySelector('.js-open-status');

  if (isOpen) {
    statusElement.textContent = `We're open now until ${formatTime(today.close)}`;
    statusElement.classList.add('is-open');
  } else {
    statusElement.textContent = `We're closed right now. Today: ${formatTime(today.open)} - ${formatTime(today.close)}`;
    statusElement.classList.add('is-closed');
  }
}

renderHours();
renderStatus();