import React, { useState } from "react";

import StatusMessage from "../ui/StatusMessage";
import { rupiah } from "../../utils/format";
import styles from "./WeekChart.module.css";

const LINES = [0, 1, 2, 3];
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });

// The distance between the lines behind the bars: a round amount, with the third line above the highest bar
const lineStep = (highest) => {
  const power = 10 ** Math.max(0, Math.floor(Math.log10(highest / 3)));
  return [1, 2, 5, 10].map((factor) => factor * power).find((step) => step * 3 >= highest);
};

const longDate = (date) => new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

// Money in and out per day; `dashboard` is the result of useApi() on /dashboard.
// The amounts at the top are those of the whole week, or of the day someone points at, taps or reaches with the keyboard.
function WeekChart({ dashboard }) {
  const [active, setActive] = useState(null);

  const totals = dashboard.data?.data;
  const week = totals?.week || [];
  const day = week[active];
  const highest = Math.max(0, ...week.flatMap(({ income, expense }) => [income, expense]));
  const step = highest > 0 ? lineStep(highest) : 0;

  const show = (amount) => (amount === undefined ? "-" : rupiah(amount));
  const barHeight = (amount) => ({ height: `${(amount / (step * 3)) * 100}%` });

  const selectOn = (index) => ({
    onPointerEnter: (event) => event.pointerType === "mouse" && setActive(index),
    onPointerLeave: (event) => event.pointerType === "mouse" && setActive(null),
    // Fingers can't hover: a tap selects a day, a second tap goes back to the week
    onPointerUp: (event) => event.pointerType !== "mouse" && setActive(active === index ? null : index),
    onFocus: (event) => event.target.matches(":focus-visible") && setActive(index),
    onBlur: () => setActive((current) => (current === index ? null : current)),
  });

  return (
    <>
      <p className={styles.period}>{day ? longDate(day.date) : "Last 7 days"}</p>
      <div className={styles.totals}>
        <div>
          <i className={`bi bi-arrow-down ${styles.incomeIcon}`} aria-hidden="true" />
          <p className={styles.label}>Income</p>
          <p className={styles.value}>{show((day || totals)?.[day ? "income" : "totalIncome"])}</p>
        </div>
        <div>
          <i className={`bi bi-arrow-up ${styles.expenseIcon}`} aria-hidden="true" />
          <p className={styles.label}>Expense</p>
          <p className={styles.value}>{show((day || totals)?.[day ? "expense" : "totalExpense"])}</p>
        </div>
      </div>

      {dashboard.loading ? <StatusMessage type="loading" /> : null}
      {dashboard.error ? (
        <StatusMessage type="error" onRetry={dashboard.retry}>
          {dashboard.error}
        </StatusMessage>
      ) : null}
      {totals && highest === 0 ? <StatusMessage type="empty">No money came in or went out in the last 7 days.</StatusMessage> : null}
      {highest > 0 ? (
        <div className={styles.chart}>
          <div className={styles.lines} aria-hidden="true">
            {LINES.map((line) => (
              <div key={line} className={styles.line} style={{ bottom: `${(line / 3) * 100}%` }}>
                <span>{compact.format(line * step)}</span>
              </div>
            ))}
          </div>
          {week.map(({ date, day: name, income, expense }, index) => (
            <button key={date} type="button" className={`${styles.day} ${active === index ? styles.active : ""}`} aria-label={`${longDate(date)}: income ${rupiah(income)}, expense ${rupiah(expense)}`} {...selectOn(index)}>
              <span className={styles.bars}>
                <span className={styles.income} style={barHeight(income)} />
                <span className={styles.expense} style={barHeight(expense)} />
              </span>
              <span className={styles.name}>{name}</span>
            </button>
          ))}
        </div>
      ) : null}
    </>
  );
}

export default WeekChart;
