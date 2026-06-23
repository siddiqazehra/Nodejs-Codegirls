const student = {
  name: "Ali Hassan",
  age: 19,
  department: "CS",
  documents: {
    idCard: "42101-1234567-8",
    transcript: "Matric Certificate",
    photo: "Passport Size Photo"
  },
  fee: {
    amount: "PKR 25,000",
    method: "Bank Transfer",
    receipt: "REC-58372"
  },
  rollNumber: {
    number: "CS-2025-101",
    section: "A",
    room: "Block-3, Room 101"
  },
  classes: {
    subjects: ["Math", "Physics", "OOP", "English"],
    timing: "8:00 AM - 2:00 PM"
  }
};
 
const registerStudent = (student, callback) => {
  console.log("Registering Student...");
  console.log("Name    :", student.name);
  console.log("Age     :", student.age);
  console.log("Dept    :", student.department);
  console.log("Student Registered\n");
  callback();
};
 
const verifyDocuments = (docs, callback) => {
  console.log("Verifying Documents...");
  console.log("ID Card    :", docs.idCard);
  console.log("Transcript :", docs.transcript);
  console.log("Photo      :", docs.photo);
  console.log("Documents Verified\n");
  callback();
};
 
const processFee = (fee, callback) => {
  console.log("Processing Fee...");
  console.log("Amount  :", fee.amount);
  console.log("Method  :", fee.method);
  console.log("Receipt :", fee.receipt);
  console.log("Fee Submitted\n");
  callback();
};
 
const generateRollNumber = (roll, callback) => {
  console.log("Generating Roll Number...");
  console.log("Roll No :", roll.number);
  console.log("Section :", roll.section);
  console.log("Room    :", roll.room);
  console.log("Roll Number Generated\n");
  callback();
};
 
const startClasses = (classes) => {
  console.log("Classes Started...");
  console.log("Subjects :", classes.subjects.join(", "));
  console.log("Timing   :", classes.timing);
  console.log("Classes Started");
};
 
// Callback Hell
registerStudent(student, () => {
  verifyDocuments(student.documents, () => {
    processFee(student.fee, () => {
      generateRollNumber(student.rollNumber, () => {
        startClasses(student.classes);
      });
    });
  });
});