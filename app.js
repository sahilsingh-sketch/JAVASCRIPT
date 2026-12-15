
let studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let rollNumber = document.getElementById("rollNumber").value;
    let age = Number(document.getElementById("age").value);
    let department = document.getElementById("department").value;
    let semester = document.getElementById("semester").value;

    document.getElementById("output").innerHTML = `
        <h3>Student Profile</h3>
        <p>First Name: ${firstName}</p>
        <p>Last Name: ${lastName}</p>
        <p>Roll Number: ${rollNumber}</p>
        <p>Age: ${age}</p>
        <p>Department: ${department}</p>
        <p>Semester: ${semester}</p>
    `;

});
