const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const file = "students.json";

if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([]));
}

function getStudents() {
    const data = fs.readFileSync(file);
    return JSON.parse(data);
}

function saveStudents(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function generateId() {
    return Date.now();
}

function menu() {
    console.log(`
1. Add Student
2. View All Students
3. Search Student by Name
4. Update Student Marks
5. Delete Student
6. Exit
`);

    rl.question("Choose option: ", (choice) => {
        switch (choice) {
            case "1":
                addStudent();
                break;
            case "2":
                viewStudents();
                break;
            case "3":
                searchStudent();
                break;
            case "4":
                updateMarks();
                break;
            case "5":
                deleteStudent();
                break;
            case "6":
                rl.close();
                break;
            default:
                console.log("Invalid choice");
                menu();
        }
    });
}

function addStudent() {
    rl.question("Enter name: ", (name) => {
        rl.question("Enter marks: ", (marks) => {
            const students = getStudents();

            const newStudent = {
                id: generateId(),
                name,
                marks: Number(marks)
            };

            students.push(newStudent);
            saveStudents(students);

            console.log("Student added!");
            menu();
        });
    });
}

function viewStudents() {
    const students = getStudents();
    console.log("\nAll Students:");
    console.table(students);
    menu();
}

function searchStudent() {
    rl.question("Enter name to search: ", (name) => {
        const students = getStudents();

        const result = students.filter(s =>
            s.name.toLowerCase().includes(name.toLowerCase())
        );

        console.table(result);
        menu();
    });
}

function updateMarks() {
    rl.question("Enter student ID: ", (id) => {
        const students = getStudents();

        const student = students.find(s => s.id == id);

        if (!student) {
            console.log("Student not found!");
            return menu();
        }

        rl.question("Enter new marks: ", (marks) => {
            student.marks = Number(marks);
            saveStudents(students);

            console.log("Marks updated!");
            menu();
        });
    });
}

function deleteStudent() {
    rl.question("Enter student ID: ", (id) => {
        let students = getStudents();

        const newList = students.filter(s => s.id != id);

        saveStudents(newList);

        console.log("Student deleted!");
        menu();
    });
}

menu();