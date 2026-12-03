import { useState } from "react";

interface CalendarTask {
  id: number;
  title: string;
  subject: string;
  description: string;
  deadline: string;
  priority: string;
  status: string;
}

interface CalendarViewProps {
  tasks: CalendarTask[];
}

// Fixed-date Philippine holidays (month-day). Moving holidays can be added later.
const holidays: Record<string, string> = {
  "01-01": "New Year's Day",
  "04-09": "Araw ng Kagitingan",
  "05-01": "Labor Day",
  "06-12": "Independence Day",
  "08-21": "Ninoy Aquino Day",
  "11-01": "All Saints' Day",
  "11-30": "Bonifacio Day",
  "12-08": "Immaculate Conception",
  "12-24": "Christmas Eve",
  "12-25": "Christmas Day",
  "12-30": "Rizal Day",
  "12-31": "Last Day of the Year",
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Turn a Date into text like 2026-11-18
const pad = (n: number) => String(n).padStart(2, "0");
const makeKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Choose the chip color for a task
const chipClass = (task: CalendarTask) => {
  if (task.status === "Completed") return "chip-done";
  if (task.priority === "High") return "chip-high";
  if (task.priority === "Low") return "chip-low";
  return "chip-medium";
};

function CalendarView({ tasks }: CalendarViewProps) {
  const todayDate = new Date();
  const todayKey = makeKey(todayDate);

  const [viewYear, setViewYear] = useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth());
  const [selectedKey, setSelectedKey] = useState(todayKey);

  // BUTTONS
  const goPrevious = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goNext = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const goToday = () => {
    setViewYear(todayDate.getFullYear());
    setViewMonth(todayDate.getMonth());
    setSelectedKey(todayKey);
  };

  // BUILD THE DAYS OF THE MONTH (week starts on Monday)
  const firstDayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const totalCells = Math.ceil((firstDayOffset + daysInMonth) / 7) * 7;

  const cells = [];
  for (let i = 0; i < totalCells; i++) {
    const date = new Date(viewYear, viewMonth, 1 - firstDayOffset + i);
    cells.push({
      key: makeKey(date),
      day: date.getDate(),
      inMonth: date.getMonth() === viewMonth,
    });
  }

  const getTasksFor = (key: string) =>
    tasks.filter((task) => task.deadline === key);

  const getHoliday = (key: string) => holidays[key.slice(5)];

  // DETAILS OF THE SELECTED DATE
  const [selYear, selMonth, selDay] = selectedKey.split("-").map(Number);
  const selectedLabel = new Date(selYear, selMonth - 1, selDay).toLocaleDateString(
    "en-US",
    { weekday: "long", month: "long", day: "numeric", year: "numeric" }
  );
  const selectedTasks = getTasksFor(selectedKey);
  const selectedHoliday = getHoliday(selectedKey);

  return (
    <section className="calendar-card">

      {/* TOP BAR */}
      <div className="calendar-toolbar">
        <h2>
          {monthNames[viewMonth]} {viewYear}
        </h2>

        <div className="calendar-buttons">
          <button type="button" onClick={goToday}>Today</button>
          <button type="button" onClick={goPrevious} aria-label="Previous month">
            ‹
          </button>
          <button type="button" onClick={goNext} aria-label="Next month">
            ›
          </button>
        </div>
      </div>

      <div className="calendar-layout">

        {/* MONTH GRID */}
        <div>
          <div className="calendar-weekdays">
            {weekDays.map((name) => (
              <div className="weekday" key={name}>{name}</div>
            ))}
          </div>

          <div className="calendar-grid">
            {cells.map((cell) => {
              const cellTasks = getTasksFor(cell.key);
              const holiday = getHoliday(cell.key);

              let cellClass = "calendar-cell";
              if (!cell.inMonth) cellClass += " other-month";
              if (cell.key === todayKey) cellClass += " today";
              if (cell.key === selectedKey) cellClass += " selected";

              return (
                <button
                  type="button"
                  key={cell.key}
                  className={cellClass}
                  onClick={() => setSelectedKey(cell.key)}
                  aria-label={`${cell.key}, ${cellTasks.length} tasks`}
                >
                  <span className="calendar-day">{cell.day}</span>

                  {holiday && (
                    <span className="calendar-holiday">{holiday}</span>
                  )}

                  {cellTasks.slice(0, 2).map((task) => (
                    <span
                      key={task.id}
                      className={`calendar-chip ${chipClass(task)}`}
                    >
                      {task.title}
                    </span>
                  ))}

                  {cellTasks.length > 2 && (
                    <span className="calendar-more">
                      +{cellTasks.length - 2} more
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* LEGEND */}
          <div className="calendar-legend">
            <span><i className="legend-dot chip-high"></i> High priority</span>
            <span><i className="legend-dot chip-medium"></i> Medium priority</span>
            <span><i className="legend-dot chip-low"></i> Low priority</span>
            <span><i className="legend-dot chip-done"></i> Completed</span>
            <span><i className="legend-dot legend-holiday"></i> Holiday</span>
          </div>
        </div>

        {/* SIDE PANEL */}
        <aside className="calendar-side">
          <h3>{selectedLabel}</h3>

          {selectedHoliday && (
            <p className="side-holiday">Holiday: {selectedHoliday}</p>
          )}

          {selectedTasks.length === 0 ? (
            <p className="side-empty">No tasks due on this date.</p>
          ) : (
            selectedTasks.map((task) => (
              <div className="side-task" key={task.id}>
                <h4>{task.title}</h4>
                <p>{task.subject}</p>
                <p>
                  Priority: {task.priority} | Status: {task.status}
                </p>
              </div>
            ))
          )}
        </aside>

      </div>
    </section>
  );
}

export default CalendarView;