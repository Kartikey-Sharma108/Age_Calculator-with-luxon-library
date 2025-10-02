let DateTime = luxon.DateTime;
let dateInput = document.getElementById('startDate');
let showDateBtn = document.getElementById('showDateBtn');
let output = document.getElementById('output');

showDateBtn.addEventListener('click', () => {
  if (dateInput.value) {
    let birthDate = DateTime.fromISO(dateInput.value);
    let now = DateTime.now();
    let age = now.diff(birthDate, 'years').years;
    age = Math.floor(age);
    output.textContent = `Your age is: ${age} years`;
  } else {
    output.textContent = 'No date selected';
  }
});