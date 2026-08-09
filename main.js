const tableHeader = document.getElementById("tableHeader");
const tableBody = document.getElementById("tableBody");
const monthTitle = document.getElementById("monthTitle");

const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const todayBtn = document.getElementById("todayBtn");

let currentDate = new Date();
const STORAGE_KEY = "monthlyRoutineData";

let savedData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

 let activities = [
    "🌻 Get out of bed (8:00 am)",
    "🐢 Take 3 deep breaths",
    "🪥 Brush teeth",
    "🥤 Drink water",
    "🏋️ Exercise",
    "🧼 Wash my face",
    "🍽️ Breakfast",
    "😊 Do one thing that makes me happy",
    "🍽️ Lunch",
    "⛳ SQL (1 hr)",
    "⛳ Python (1 hr)",
    "🦒 Take a stretch break",
    "⛳ Project",
    "🍽️ Dinner",
    "⛳ Interview prep",
    "⛳ English prep",
    "⛳ Burger king",
    "⛳ Snap"
];
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
}
function saveActivities() {
    localStorage.setItem(
        "activities",
        JSON.stringify(activities)
    );
}
function addActivity() {

    const input = document.getElementById("newActivity");

    const name = input.value.trim();

    if (name === "") {
        return;
    }

    activities.push(name);

    saveActivities();

    input.value = "";

    generateTable();

    updateStats();
}
function updateStats() {

    const today = new Date();

    const todayKey =
        `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

    let todayCompleted = 0;
    let completedCount = 0;
    let notCompletedCount = 0;

    const totalActivities = activities.length;

    // Today's progress
    if (savedData[todayKey]) {

        Object.values(savedData[todayKey]).forEach(state => {

            if (state === "done") {
                todayCompleted++;
            }

        });
    }

    // Current month's statistics
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {

        const dateKey = `${year}-${month + 1}-${day}`;

        if (savedData[dateKey]) {

            Object.values(savedData[dateKey]).forEach(state => {

                if (state === "done") {
                    completedCount++;
                }

                if (state === "not-done") {
                    notCompletedCount++;
                }

            });
        }
    }

    document.getElementById("todayProgress").textContent =
        `${todayCompleted} / ${totalActivities}`;

    document.getElementById("completedCount").textContent =
        completedCount;

    document.getElementById("notCompletedCount").textContent =
        notCompletedCount;
}
function generateTable() {

    tableHeader.innerHTML = "";
    tableBody.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    monthTitle.textContent = currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    // S.No column
    const slHeader = document.createElement("th");
    slHeader.textContent = "S.No";
    tableHeader.appendChild(slHeader);

    // Activity column
    const activityHeader = document.createElement("th");
    activityHeader.textContent = "Activity";
    tableHeader.appendChild(activityHeader);

    // Date columns
    for (let day = 1; day <= daysInMonth; day++) {

        const th = document.createElement("th");
        th.textContent = day;

        if (
            day === new Date().getDate() &&
            month === new Date().getMonth() &&
            year === new Date().getFullYear()
        ) {
            th.classList.add("today");
        }

        tableHeader.appendChild(th);
    }

    // Activity rows
    activities.forEach((activity, index) => {

        const row = document.createElement("tr");

        const slCell = document.createElement("td");
        
        slCell.textContent = index + 1;

        const activityCell = document.createElement("td");

const activityName = document.createElement("span");

activityName.textContent = activity;

activityName.contentEditable = true;

activityName.classList.add("activity-name");

activityName.addEventListener("blur", function() {

    const newName = activityName.textContent.trim();

    if (newName !== "") {
        activities[index] = newName;
        saveActivities();
    }

});

const deleteButton = document.createElement("button");

deleteButton.textContent = "🗑️";

deleteButton.classList.add("delete-activity");

deleteButton.addEventListener("click", function(event) {

    event.stopPropagation();

    if (confirm("Delete this activity?")) {

        activities.splice(index, 1);

        saveActivities();

        generateTable();

        updateStats();
    }

});

activityCell.appendChild(activityName);
activityCell.appendChild(deleteButton);

row.appendChild(slCell);
row.appendChild(activityCell);

        for (let day = 1; day <= daysInMonth; day++) {

            const cell = document.createElement("td");

            cell.dataset.state = "blank";

            cell.classList.add("activity");

            cell.textContent = "☐";

            const dateKey = `${year}-${month + 1}-${day}`;
const activityKey = index;

if (savedData[dateKey] && savedData[dateKey][activityKey] === "done") {

    cell.dataset.state = "done";
    cell.textContent = "✅";
    cell.classList.add("completed");

} else if (savedData[dateKey] && savedData[dateKey][activityKey] === "not-done") {

    cell.dataset.state = "not-done";
    cell.textContent = "❌";
    cell.classList.add("not-completed");
}

           cell.addEventListener("click", function () {

    const dateKey = `${year}-${month + 1}-${day}`;
    const activityKey = index;

    if (!savedData[dateKey]) {
        savedData[dateKey] = {};
    }

    if (cell.dataset.state === "blank") {

        cell.dataset.state = "done";
        cell.textContent = "✅";
        cell.classList.add("completed");

        savedData[dateKey][activityKey] = "done";

    } else if (cell.dataset.state === "done") {

        cell.dataset.state = "not-done";
        cell.textContent = "❌";
        cell.classList.remove("completed");
        cell.classList.add("not-completed");

        savedData[dateKey][activityKey] = "not-done";

    } else {

        cell.dataset.state = "blank";
        cell.textContent = "☐";
        cell.classList.remove("completed", "not-completed");

        delete savedData[dateKey][activityKey];
    }

    saveData();
    updateStats();
});
            if (
                day === new Date().getDate() &&
                month === new Date().getMonth() &&
                year === new Date().getFullYear()
            ) {
                cell.classList.add("today");
            }

            row.appendChild(cell);
        }

        tableBody.appendChild(row);
    });
}

prevMonthBtn.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateTable();
});

nextMonthBtn.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateTable();
});

todayBtn.addEventListener("click", function () {
    currentDate = new Date();
    generateTable();
});
document
    .getElementById("addActivity")
    .addEventListener("click", addActivity);

document
    .getElementById("newActivity")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {
            addActivity();
        }

    });

generateTable();
updateStats();
