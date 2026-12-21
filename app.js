const $ = id => document.getElementById(id);
function notify(message) {
    $('notice').textContent = message;
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => $('notice').textContent = '', 3400);
}
function download(blob, name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
const defaults = { start: 240, new: 44, price: 29, churn: 3 };
let rows;
const usd = n => '$' + n.toLocaleString('en-US');
function update() {
    const months = +$('months').value, model = {};
    for (const k of Object.keys(defaults)) {
        const n = model[k] = +$(k).value;
        $(k + 'Out').textContent = k === 'price' ? usd(n) : k === 'churn' ? n + '%' : n;
    }
    rows = project(model, months);
    const baseline = project(defaults, months), last = rows.at(-1);
    $('mrr').textContent = usd(last.mrr);
    $('arr').textContent = usd(last.mrr * 12);
    $('count').textContent = last.active.toLocaleString('en-US');
    $('end').textContent = months;
    const show = $('compare').checked;
    const peak = Math.max(1, ...rows.map(r => r.mrr), ...baseline.map(r => show ? r.mrr : 0));
    const max = Math.ceil(peak / 4) * 4;
    const x = m => 85 + 600 * m / months, y = n => 254 - 225 * n / max;
    const line = list => list.map(r => x(r.month) + ',' + y(r.mrr)).join(' ');
    let svg = '<defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#d7ff75" stop-opacity=".32"/><stop offset="1" stop-color="#d7ff75" stop-opacity=".01"/></linearGradient></defs>';
    for (let i = 0; i <= 4; i++) {
        const amount = max * i / 4;
        svg += `<path d="M85 ${y(amount)}h600" stroke="#364038"/><text x="0" y="${y(amount) + 5}" fill="#abb3a8" font-size="14">${usd(amount)}</text>`;
    }
    for (let i = 0; i <= months; i += months / 6)
        svg += `<text x="${x(i)}" y="285" text-anchor="middle" fill="#abb3a8" font-size="14">M${i}</text>`;
    svg += `<polygon points="85,254 ${line(rows)} 685,254" fill="url(#wash)"/>`;
    if (show)
        svg += `<polyline points="${line(baseline)}" stroke="#a5ada6" stroke-dasharray="5 5" fill="none" stroke-width="2"/>`;
    svg += `<polyline points="${line(rows)}" stroke="#e4ff84" stroke-width="3" fill="none"/>`;
    for (const r of rows)
        svg += `<circle cx="${x(r.month)}" cy="${y(r.mrr)}" fill="#e4ff84" r="4"><title>Month ${r.month} · ${usd(r.mrr)}</title></circle>`;
    $('chart').innerHTML = svg;
    $('table').innerHTML = rows.map(r => `<tr><td>${r.month}</td><td>${r.added}</td><td>${r.lost}</td><td>${r.active}</td><td>${usd(r.mrr)}</td></tr>`).join('');
}
document.addEventListener('input', update);
$('reset').onclick = () => { for (const [key, n] of Object.entries(defaults))
    $(key).value = n; update(); };
$('save').onclick = () => download(new Blob([['month,new,lost,active,mrr_usd', ...rows.map(r => Object.values(r).join(','))].join('\r\n')], { type: 'text/csv' }), 'forecast.csv');
update();
