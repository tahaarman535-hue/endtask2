
// ======================================
// 1. STUDENT CLASS - ENCAPSULATION
// ======================================

class Student {

    // Private Fields
    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.name = name;
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;

    }

    // Name Setter
    set name(value) {

        if (!value || value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.#name = value.trim();

    }

    // Subject 1 Setter
    set subject1(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الأولى مطلوبة");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100");
        }

        this.#subject1 = grade;

    }

    // Subject 2 Setter
    set subject2(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثانية مطلوبة");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100");
        }

        this.#subject2 = grade;

    }

    // Subject 3 Setter
    set subject3(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثالثة مطلوبة");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100");
        }

        this.#subject3 = grade;

    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("نسبة الحضور مطلوبة");
        }

        let percentage = Number(value);

        if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
        }

        this.#attendance = percentage;

    }

    // Getters

    get name() {
        return this.#name;
    }

    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average

    get average() {

        return (
            this.#subject1 +
            this.#subject2 +
            this.#subject3
        ) / 3;

    }

    // Student Status

    get status() {

        return this.average >= 50 ? "ناجح" : "متعثر";

    }

}


// ======================================
// 2. STUDENTS ARRAY
// ======================================

const studentsList = [];


// ======================================
// 3. GET HTML ELEMENTS
// ======================================

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const subject1 = document.getElementById("subject1");

const subject2 = document.getElementById("subject2");

const subject3 = document.getElementById("subject3");

const attendance = document.getElementById("attendance");

const studentsContainer = document.getElementById("studentsList");

const errorBox = document.getElementById("errorBox");

const successBox = document.getElementById("successBox");

const mercyBtn = document.getElementById("mercyBtn");

const reportBox = document.getElementById("reportBox");

const totalStudents = document.getElementById("totalStudents");

const passedStudents = document.getElementById("passedStudents");

const failedStudents = document.getElementById("failedStudents");


// ======================================
// 4. UPDATE STATISTICS
// ======================================

function updateStatistics() {

    const passed = studentsList.filter(student => {
        return student.average >= 50;
    });

    const failed = studentsList.filter(student => {
        return student.average < 50;
    });

    totalStudents.textContent = studentsList.length;

    passedStudents.textContent = passed.length;

    failedStudents.textContent = failed.length;

}


// ======================================
// 5. DISPLAY STUDENTS
// ======================================

function displayStudents() {

    studentsContainer.innerHTML = "";

    if (studentsList.length === 0) {

        studentsContainer.innerHTML = `
            <tr>
                <td colspan="8" class="empty-row">
                    لا توجد بيانات حتى الآن
                </td>
            </tr>
        `;

        updateStatistics();

        return;

    }

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.subject1,
            student.subject2,
            student.subject3,
            student.attendance + "%",
            student.average.toFixed(2)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.textContent = student.status;

        badge.className = student.status === "ناجح"
            ? "status-pass"
            : "status-fail";

        statusCell.appendChild(badge);

        row.appendChild(statusCell);

        studentsContainer.appendChild(row);

    });

    updateStatistics();

}


// ======================================
// 6. ADD STUDENT - TRY & CATCH
// ======================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    errorBox.classList.add("d-none");

    successBox.classList.add("d-none");

    try {

        // Create New Object

        const student = new Student(

            studentName.value,

            subject1.value,

            subject2.value,

            subject3.value,

            attendance.value

        );

        // Push Student Into Array

        studentsList.push(student);

        // Display Students

        displayStudents();

        // Success Message

        successBox.textContent =
            `تمت إضافة الطالب ${student.name} بنجاح`;

        successBox.classList.remove("d-none");

        // Clear Inputs

        studentForm.reset();

        // Reset Previous Report

        reportBox.innerHTML = `
            <div class="empty-report">
                <div>▤</div>
                <h4>التقرير النهائي</h4>
                <p>قم بتفعيل لجنة الرأفة لعرض النتائج</p>
            </div>
        `;

    }

    catch(error) {

        errorBox.textContent = error.message;

        errorBox.classList.remove("d-none");

    }

});


// ======================================
// 7. MERCY COMMITTEE
// FILTER - MAP - REDUCE
// ======================================

mercyBtn.addEventListener("click", function() {

    // FILTER

    const strugglingStudents = studentsList.filter(student => {

        return student.average >= 40 && student.average <= 49;

    });


    // MAP

    const updatedStudents = strugglingStudents.map(student => {

        return {

            name: student.name,

            oldAverage: student.average,

            newAverage: Math.min(student.average + 5, 100)

        };

    });


    // REDUCE

    const totalAverage = updatedStudents.reduce((total, student) => {

        return total + student.newAverage;

    }, 0);


    // Calculate Final Average

    const finalAverage = updatedStudents.length > 0

        ? totalAverage / updatedStudents.length

        : 0;


    // Check Empty Students

    if (updatedStudents.length === 0) {

        reportBox.innerHTML = `

            <div class="empty-report">

                <div>📭</div>

                <h4>لا يوجد طلاب مستحقون للرأفة</h4>

                <p>
                    لا يوجد طالب متوسط درجاته بين 40 و49.
                </p>

                <div class="report-stat">

                    <p>عدد الطلاب المستحقين للرأفة</p>

                    <h3>0</h3>

                </div>

            </div>

        `;

        return;

    }


    // Create Students Report

    const studentsHTML = updatedStudents.map((student, index) => {

        return `

            <div class="mercy-student">

                <div>

                    <strong>
                        ${index + 1}. ${escapeHTML(student.name)}
                    </strong>

                    <div style="color:#8b9ab3; margin-top:5px">

                        قبل الرأفة:
                        ${student.oldAverage.toFixed(2)}

                    </div>

                </div>

                <div class="mercy-result">

                    ${student.newAverage.toFixed(2)} / 100

                </div>

            </div>

        `;

    }).join("");


    // FINAL REPORT

    reportBox.innerHTML = `

        <h4 class="report-title">
            ✦ التقرير النهائي للجنة الرأفة
        </h4>

        <div class="row g-3">

            <div class="col-md-6">

                <div class="report-stat">

                    <p>عدد الطلاب المستحقين للرأفة</p>

                    <h3>${updatedStudents.length}</h3>

                </div>

            </div>

            <div class="col-md-6">

                <div class="report-stat">

                    <p>المتوسط العام بعد الرأفة</p>

                    <h3>${finalAverage.toFixed(2)}%</h3>

                </div>

            </div>

        </div>

        <h6 class="mt-3 mb-3">
            أسماء الطلاب ودرجاتهم بعد التعديل:
        </h6>

        ${studentsHTML}

        <div class="alert alert-success mt-3 mb-0">

            تم تفعيل لجنة الرأفة بنجاح!

        </div>

    `;

});


// ======================================
// 8. ESCAPE HTML
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#039;"

        };

        return entities[character];

    });

}


// ======================================
// 9. RESET FORM MESSAGES
// ======================================

studentForm.addEventListener("reset", function() {

    errorBox.classList.add("d-none");

    successBox.classList.add("d-none");

});


// ======================================
// 10. INITIAL DISPLAY
// ======================================

displayStudents();
