
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.status(503).render('closed', {
      title: 'Outside Working Hours',
      message: 'Sorry, we are only available Monday to Friday, 9:00 to 17:00.',
    });
  }
}

module.exports = {
  workingHours,
};
