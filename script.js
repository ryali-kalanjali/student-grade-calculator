function calculateGrade() {

    let m1 = Number(document.getElementById("sub1").value);
    let m2 = Number(document.getElementById("sub2").value);
    let m3 = Number(document.getElementById("sub3").value);
    let m4 = Number(document.getElementById("sub4").value);
    let m5 = Number(document.getElementById("sub5").value);

    let total = m1 + m2 + m3 + m4 + m5;
    let average = total / 5;

    let grade;

    if (average >= 90)
        grade = "A";
    else if (average >= 80)
        grade = "B";
    else if (average >= 70)
        grade = "C";
    else if (average >= 60)
        grade = "D";
    else
        grade = "F";

    document.getElementById("total").innerHTML =
        "Total Marks: " + total;

    document.getElementById("average").innerHTML =
        "Average Marks: " + average;

    document.getElementById("grade").innerHTML =
        "Grade: " + grade;
}