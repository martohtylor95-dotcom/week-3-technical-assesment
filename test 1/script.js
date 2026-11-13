function calculateAverage(mark1, mark2, mark3) {
    return (mark1 + mark2 + mark3) / 3;
}

function calculateGrade(average) {
    if (average >= 80) {
        return "A";
    } else if (average >= 70) {
        return "B";
    } else if (average >= 60) {
        return "C";
    } else if (average >= 50) {
        return "D";
    } else {
        return "E";
    }
}

let name = prompt("Enter student full name:");
let course = prompt("Enter course name:");

let mark1 = Number(prompt("Enter marks for subject 1:"));
let mark2 = Number(prompt("Enter marks for subject 2:"));
let mark3 = Number(prompt("Enter marks for subject 3:"));

if (
    name === "" || course === "" ||
    mark1 < 0 || mark1 > 100 ||
    mark2 < 0 || mark2 > 100 ||
    mark3 < 0 || mark3 > 100
) {
    alert("Invalid input! Check your details and marks.");
} else {
    let average = calculateAverage(mark1, mark2, mark3);
    let grade = calculateGrade(average);

    console.log("Student Name: " + name);
    console.log("Course: " + course);
    console.log("Average: " + average);
    console.log("Grade: " + grade);

    alert("Student: " + name +
          "\nCourse: " + course +
          "\nAverage: " + average.toFixed(2) +
          "\nGrade: " + grade);
}