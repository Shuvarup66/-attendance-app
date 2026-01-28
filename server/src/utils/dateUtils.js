export const getTotalDaysInMonth = (month, year) => {
  return new Date(year, month, 0).getDate();
};

export const getWeekendCount = (month, year) => {
  let count = 0;
  const days = getTotalDaysInMonth(month, year);

  for (let d = 1; d <= days; d++) {
    const day = new Date(year, month - 1, d).getDay();
    if (day === 0 || day === 6) count++;
  }
  return count;
};

export const isWeekday = (dateStr) => {
  const day = new Date(dateStr).getDay();
  return day !== 0 && day !== 6;
};
