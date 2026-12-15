
let studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let rollNumber = document.getElementById("rollNumber").value;
    let age = Number(document.getElementById("age").value);
    let department = document.getElementById("department").value;
    let semester = document.getElementById("semester").value;
    document.getElementById("studentTableBody").innerHTML += `
        <tr>
            <td>${firstName}</td>
            <td>${lastName}</td>
            <td>${rollNumber}</td>
            <td>${age}</td>
            <td>${department}</td>
            <td>${semester}</td>
        </tr>
    `;
    studentForm.reset();
});

