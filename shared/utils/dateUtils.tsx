export const getStartOfWeek = (date: Date, weekStartsOn = 0) => {
  const d = new Date(date);
  const day = d.getDay();

  const diff = (day - weekStartsOn + 7) % 7;
  d.setDate(d.getDate() - diff);

  d.setHours(0, 0, 0, 0);
  return d;
};

export const getEndOfWeek = (date: Date, weekStartsOn = 0) => {
  const start = getStartOfWeek(date, weekStartsOn);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return end;
};
