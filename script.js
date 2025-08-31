const meals = JSON.parse(localStorage.getItem('meals') || '{}');

function getDate() {
  return document.getElementById('date').value || new Date().toISOString().split('T')[0];
}

function addMeal(type) {
  const date = getDate();
  if (!meals[date]) meals[date] = {};
  const name = document.getElementById(type.toLowerCase() + '-name').value;
  const calories = document.getElementById(type.toLowerCase() + '-calories').value;
  const note = document.getElementById(type.toLowerCase() + '-note').value;
  const done = document.getElementById(type.toLowerCase() + '-done').checked;
  meals[date][type] = { name, calories, note, done };
  localStorage.setItem('meals', JSON.stringify(meals));
  alert(type + ' saved for ' + date);
}

function resetDay() {
  const date = getDate();
  delete meals[date];
  localStorage.setItem('meals', JSON.stringify(meals));
  alert('Meals reset for ' + date);
}

function exportExcel() {
  const month = prompt('Enter month (YYYY-MM):');
  if (!month) return;
  const XLSX = window.XLSX;
  const data = [['Date', 'Meal', 'Name', 'Calories', 'Note', 'Done']];
  for (const date in meals) {
    if (date.startsWith(month)) {
      for (const meal in meals[date]) {
        const m = meals[date][meal];
        data.push([date, meal, m.name, m.calories, m.note, m.done ? 'Yes' : 'No']);
      }
    }
  }
  const ws = XLSX.utils.aoa_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Meals');
  XLSX.writeFile(wb, 'meal-tracker-' + month + '.xlsx');
}
