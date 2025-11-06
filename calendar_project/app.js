
const monthYearEl = document.getElementById('monthYear');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const calendarGrid = document.getElementById('calendarGrid');
const eventTemplate = document.getElementById('eventTemplate');

let current = new Date();
let events = [];

async function loadEvents(){
  try{
    const resp = await fetch('events.json');
    events = await resp.json();
    // normalize events: ensure date string -> Date and compute end time
    events = events.map((e, idx) => {
      const start = new Date(e.date + ' ' + (e.time || '00:00'));
      const durationMin = e.durationMinutes || 60;
      const end = new Date(start.getTime() + durationMin*60000);
      return {...e, start, end, _colorIdx: idx % 5};
    });
  }catch(err){
    console.error('Failed to load events.json', err);
    events = [];
  }
}

function startOfMonth(d){
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function endOfMonth(d){
  return new Date(d.getFullYear(), d.getMonth()+1, 0);
}

function render(){
  calendarGrid.innerHTML = '';
  const first = startOfMonth(current);
  const last = endOfMonth(current);
  const startDay = new Date(first);
  startDay.setDate(first.getDate() - first.getDay()); // start from sunday

  const today = new Date();
  const cells = [];

  // show 6 weeks (42 cells) to keep grid consistent
  for(let i=0;i<42;i++){
    const date = new Date(startDay);
    date.setDate(startDay.getDate() + i);
    const cell = document.createElement('div');
    cell.className = 'day';
    if(date.getMonth() !== current.getMonth()){
      cell.classList.add('other-month');
    }
    const num = document.createElement('div');
    num.className = 'date-num';
    num.innerText = date.getDate();
    cell.appendChild(num);

    if(date.toDateString() === today.toDateString()){
      cell.classList.add('today');
    }

    const eventsContainer = document.createElement('div');
    eventsContainer.className = 'events';
    cell.appendChild(eventsContainer);

    // attach date metadata
    cell._date = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    cells.push({date: cell._date, el: cell, eventsContainer});
    calendarGrid.appendChild(cell);
  }

  // place events into cells
  // for each event, find matching day cell and append
  events.forEach(ev=>{
    const evDateStr = ev.start.toDateString();
    const matching = cells.find(c => c.date.toDateString() === ev.start.toDateString());
    if(matching){
      const evEl = eventTemplate.content.firstElementChild.cloneNode(true);
      evEl.classList.add('event-color-' + (ev._colorIdx % 5));
      const timeTxt = ev.time ? (' ' + ev.time) : '';
      evEl.innerHTML = '<span class="event-time">'+ (ev.time || '') +'</span>' + ev.title;
      evEl.title = ev.title + '\n' + (ev.time || '') + ' • ' + (ev.durationMinutes || 60) + 'm';
      matching.eventsContainer.appendChild(evEl);
    } else {
      // events not in current view - ignore
    }
  });

  monthYearEl.innerText = current.toLocaleString(undefined,{month:'long', year:'numeric'});
}

prevBtn.addEventListener('click', ()=>{
  current = new Date(current.getFullYear(), current.getMonth()-1, 1);
  render();
});
nextBtn.addEventListener('click', ()=>{
  current = new Date(current.getFullYear(), current.getMonth()+1, 1);
  render();
});

(async function init(){
  await loadEvents();
  render();
})();
