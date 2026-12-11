// Paste styled Overview / Timeline / Bookings tables into a Google Sheet.
// Run in the Google Sheet tab with A1 selected on the Overview tab.
// Replace null below with the contents of rooms.json (same data build_room_sheet.py uses).
// After it runs, add a sheet, click A1, run window._esjPaste('timeline'). Repeat for 'bookings'.
  const D = null;
  const toM = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmt = m => { const h = Math.floor(m / 60), mm = m % 60; return `${(h + 11) % 12 + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
  const ES = toM(D.event_start), EE = toM(D.event_end);
  const FONT = 'font-family:Helvetica,Arial;';
  const td = (v, st = '', extra = '') => `<td ${extra} style="${FONT}vertical-align:middle;${st}">${v ?? ''}</td>`;
  const HDR = 'font-size:11px;font-weight:bold;color:#6E6E73;border-bottom:1px solid #D2D2D7;';
  const CELL = 'font-size:12px;color:#1D1D1F;border-bottom:1px solid #D2D2D7;';
  const rooms = D.rooms.map(r => {
    const ends = r.bookings.map(b => toM(b[1]));
    const last = ends.length ? Math.max(...ends) : null;
    const busy = r.bookings.some(b => toM(b[0]) < EE && toM(b[1]) > ES);
    return { ...r, last, busy, url: `https://25live.collegenet.com/pro/umd#!/home/location/${r.id}/availability/daily` };
  });
  const free = rooms.filter(r => !r.busy).length;
  const blank = n => `<tr>${td('', 'height:' + n + 'px')}</tr>`;
  let ov = '<table>';
  ov += blank(10);
  ov += `<tr>${td('')}${td(D.title || 'ESJ Room Availability', 'font-size:24px;font-weight:bold;color:#1D1D1F;')}</tr>`;
  ov += `<tr>${td('')}${td(`${D.date_label}  ·  ${D.event_name}, ${fmt(ES)} – ${fmt(EE)}`, 'font-size:13px;color:#6E6E73;')}</tr>`;
  ov += blank(10);
  ov += `<tr>${td('')}${td(`${free} of ${rooms.length} rooms are free during the event window.`, 'font-size:14px;font-weight:bold;color:#1E7B34;background-color:#E8F8EC;', 'colspan="6"')}</tr>`;
  ov += blank(10);
  ov += `<tr>${td('')}${['Room', 'Seats', 'Last class ends', 'Free from', `${fmt(ES)} – ${fmt(EE)}`, 'Live schedule'].map((h, i) => td(h, HDR + (i ? 'text-align:center;' : ''))).join('')}</tr>`;
  for (const r of rooms) {
    const st = r.busy ? 'background-color:#FDECEA;color:#C4281C;' : 'background-color:#E8F8EC;color:#1E7B34;';
    ov += `<tr>${td('')}${td(r.name, CELL + 'font-size:13px;font-weight:bold;')}${td(r.cap, CELL + 'text-align:center;')}`
      + td(r.last == null ? 'No bookings' : fmt(r.last), CELL + 'text-align:center;')
      + td(r.last == null ? 'All day' : fmt(r.last), CELL + 'text-align:center;font-weight:bold;')
      + td(r.busy ? 'Booked' : 'Available', CELL + 'text-align:center;font-weight:bold;' + st)
      + td(`<a href="${r.url}">Open in 25Live ↗</a>`, CELL + 'text-align:center;color:#0071E3;') + '</tr>';
  }
  ov += blank(10);
  ov += `<tr>${td('')}${td('Timeline tab: color-coded view in half-hour blocks.  Bookings tab: source data.', 'font-size:11px;color:#6E6E73;')}</tr>`;
  ov += `<tr>${td('')}${td('Re-check the 25Live link before booking. Pending requests may not be shown.', 'font-size:10px;font-style:italic;color:#6E6E73;')}</tr></table>`;
  const slots = []; for (let h = 7; h < 22; h++) for (const m of [0, 30]) slots.push(h * 60 + m);
  let tl = '<table>';
  tl += blank(10);
  tl += `<tr>${td('')}${td('Timeline', 'font-size:20px;font-weight:bold;')}</tr>`;
  tl += `<tr>${td('')}${td(`${D.date_label}  ·  each block = 30 minutes  ·  event window highlighted`, 'font-size:11px;color:#6E6E73;')}</tr>`;
  tl += blank(10);
  tl += `<tr>${td('')}${td('')}${slots.map(s => s % 60 ? '' : td(`${(Math.floor(s / 60) + 11) % 12 + 1} ${s < 720 ? 'AM' : 'PM'}`, 'font-size:10px;font-weight:bold;color:#6E6E73;text-align:center;' + (s >= ES && s < EE ? 'background-color:#FFCC00;' : ''), 'colspan="2"')).join('')}</tr>`;
  for (const r of rooms) {
    tl += `<tr>${td('')}${td(r.name, 'font-size:12px;font-weight:bold;height:30px;')}`;
    for (const s of slots) {
      const b = r.bookings.some(x => toM(x[0]) < s + 30 && toM(x[1]) > s);
      const c = b ? '#FF3B30' : (s >= ES && s < EE ? '#34C759' : '#BDEBC8');
      tl += td('', `background-color:${c};border:2px solid #FFFFFF;`);
    }
    tl += '</tr>';
  }
  tl += blank(10);
  for (const [c, t] of [['#FF3B30', 'Booked'], ['#BDEBC8', 'Free'], ['#34C759', 'Free during event'], ['#FFCC00', 'Event window']])
    tl += `<tr>${td('')}${td('')}${td('', 'background-color:' + c + ';')}${td('')}${td(t, 'font-size:11px;color:#6E6E73;', 'colspan="6"')}</tr>`;
  tl += '</table>';
  let bk = '<table>';
  bk += blank(10);
  bk += `<tr>${td('')}${td('Bookings', 'font-size:20px;font-weight:bold;')}</tr>`;
  bk += `<tr>${td('')}${td(`Every reservation on ${D.date_label}.`, 'font-size:11px;color:#6E6E73;')}</tr>`;
  bk += blank(10);
  bk += `<tr>${td('')}${['Room', 'Start', 'End', 'Class / Event'].map((h, i) => td(h, HDR + (i == 1 || i == 2 ? 'text-align:center;' : ''))).join('')}</tr>`;
  for (const r of rooms) for (const [s, e, n] of r.bookings)
    bk += `<tr>${td('')}${td(r.name, CELL + 'font-weight:bold;')}${td(fmt(toM(s)), CELL + 'text-align:center;')}${td(fmt(toM(e)), CELL + 'text-align:center;')}${td(n, CELL)}</tr>`;
  bk += blank(10);
  bk += `<tr>${td('')}${td(`Source: UMD 25Live, pulled ${D.pulled}. Rooms open ${D.hours}.`, 'font-size:10px;font-style:italic;color:#6E6E73;')}</tr></table>`;
  window._esj = { overview: ov, timeline: tl, bookings: bk };
  window._esjPaste = k => {
    const dt = new DataTransfer();
    dt.setData('text/html', window._esj[k]);
    dt.setData('text/plain', window._esj[k].replace(/<[^>]+>/g, ' '));
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    return k + ' pasted';
  };
  window._esjPaste('overview');
