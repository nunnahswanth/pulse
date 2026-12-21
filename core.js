function project({ start, new: signups, churn, price }, months) {
    let active = start;
    const rows = [{ month: 0, added: 0, lost: 0, active, mrr: active * price }];
    for (let month = 1; month <= months; month++) {
        const lost = Math.round(active * churn / 100);
        active += signups - lost;
        rows.push({ month, added: signups, lost, active, mrr: active * price });
    }
    return rows;
}
if (typeof module !== 'undefined')
    module.exports = { project };
