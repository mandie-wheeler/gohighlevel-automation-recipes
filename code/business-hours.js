// Business hours check for a GoHighLevel workflow "Custom Code" step.
//
// Inputs (map them in the step): timezone, e.g. "Europe/Dublin"
// Output: { open: true | false, nextOpen: "Tomorrow 09:00" }
// Use an If/else on `open` to choose which text message to send.

const HOURS = {
  // 0 is Sunday. null means closed all day.
  0: null,
  1: ['08:00', '18:00'],
  2: ['08:00', '18:00'],
  3: ['08:00', '18:00'],
  4: ['08:00', '18:00'],
  5: ['08:00', '17:00'],
  6: ['09:00', '13:00'],
};

function partsInZone(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, time: `${get('hour')}:${get('minute')}` };
}

export function businessHours(date = new Date(), timeZone = 'Europe/Dublin', hours = HOURS) {
  const { day, time } = partsInZone(date, timeZone);
  const today = hours[day];
  const open = Boolean(today && time >= today[0] && time < today[1]);

  if (open) return { open, nextOpen: null };

  // Later today?
  if (today && time < today[0]) return { open, nextOpen: `Today ${today[0]}` };

  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const next = hours[(day + ahead) % 7];
    if (next) {
      const label = ahead === 1 ? 'Tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][(day + ahead) % 7];
      return { open, nextOpen: `${label} ${next[0]}` };
    }
  }
  return { open, nextOpen: null };
}

// In the GoHighLevel Custom Code step, the inputs arrive on `inputData`
// and whatever you return becomes available to later steps:
//
//   const result = businessHours(new Date(), inputData.timezone || 'Europe/Dublin');
//   return result;
