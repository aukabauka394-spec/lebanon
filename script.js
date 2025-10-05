function updateTime() {
  const now = new Date();
  
  // Lebanon timezone (Asia/Beirut)
  const lebanonTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Beirut" }));

  // End of today (Lebanon time)
  const endOfDay = new Date(lebanonTime);
  endOfDay.setHours(23, 59, 59, 999);

  // End of this year (Lebanon time)
  const endOfYear = new Date(lebanonTime.getFullYear(), 11, 31, 23, 59, 59, 999);

  // Calculate remaining time
  const diffDay = endOfDay - lebanonTime;
  const diffYear = endOfYear - lebanonTime;

  // Remaining hours, minutes, seconds
  const hoursToday = Math.floor(diffDay / (1000 * 60 * 60));
  const minutesToday = Math.floor(diffDay / (1000 * 60)); // total minutes remaining today
  const secondsToday = Math.floor(diffDay / 1000); // total seconds remaining today

  const hoursYear = Math.floor(diffYear / (1000 * 60 * 60)); // total hours remaining this year
  const minutesYear = Math.floor(diffYear / (1000 * 60)); // total minutes remaining this year
  const secondsYear = Math.floor(diffYear / 1000); // total seconds remaining this year

  // Display results
  document.getElementById("hoursToday").textContent = hoursToday;
  document.getElementById("minutesToday").textContent = minutesToday;
  document.getElementById("secondsToday").textContent = secondsToday;

  document.getElementById("hoursYear").textContent = hoursYear;
  document.getElementById("minutesYear").textContent = minutesYear;
  document.getElementById("secondsYear").textContent = secondsYear;
}

// Update every second
setInterval(updateTime, 1000);
updateTime();
