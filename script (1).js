const PASS_MARK = 60;
const MIN_ATTENDANCE = 75;
const students = [];

function isStruggling(average, attendance) {
  return average < PASS_MARK || attendance < MIN_ATTENDANCE;
}

function renderList() {
  const list = document.getElementById("studentsList");
  list.innerHTML = "";
  students.forEach(function (s) {
    const li = document.createElement("li");
    li.textContent = s.name + " - المتوسط: " + s.average.toFixed(1) + " - الحضور: " + s.attendance + "%";
    list.appendChild(li);
  });
}

document.getElementById("addBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const ids = ["grade1", "grade2", "grade3", "grade4", "attendance"];
  const values = [];

  for (let i = 0; i < ids.length; i++) {
    const raw = document.getElementById(ids[i]).value.trim();
    if (raw === "") {
      alert("من فضلك املأ كل الحقول");
      return;
    }
    const num = Number(raw);
    if (num < 0 || num > 100) {
      alert("القيم لازم تكون من 0 إلى 100");
      return;
    }
    values.push(num);
  }

  if (name === "") {
    alert("اكتبي اسم الطالب");
    return;
  }

  let total = 0;
  for (let i = 0; i < 4; i++) {
    total += values[i];
  }

  students.push({ name: name, average: total / 4, attendance: values[4] });
  renderList();

  document.getElementById("name").value = "";
  ids.forEach(function (id) {
    document.getElementById(id).value = "";
  });
});

document.getElementById("calcBtn").addEventListener("click", function () {
  const reportBox = document.getElementById("reportBox");
  reportBox.style.display = "block";

  if (students.length === 0) {
    reportBox.innerHTML = `<p>أضيفي طلاب الأول.</p>`;
    return;
  }

  const struggling = students.filter(function (s) {
    return isStruggling(s.average, s.attendance);
  });

  if (struggling.length === 0) {
    reportBox.innerHTML = `<p>مفيش طلبة متعثرين.</p>`;
    return;
  }

  let sum = 0;
  for (let i = 0; i < struggling.length; i++) {
    sum += struggling[i].average;
  }
  const avg = sum / struggling.length;
  const names = struggling.map(function (s) { return s.name; }).join("، ");

  reportBox.innerHTML = `
    <h4>تقرير المتعثرين:</h4>
    <p>عدد المتعثرين: <strong>${struggling.length}</strong> من ${students.length}</p>
    <p>الأسماء: <strong>${names}</strong></p>
    <p>متوسط درجاتهم: <strong>${avg.toFixed(1)}</strong></p>
  `;
});
