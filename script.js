function submitAssignment() {
    let name = document.getElementById("name").value;
    let file = document.getElementById("file").value;

    if (name && file) {
        document.getElementById("message").innerText =
            "Assignment Submitted Successfully!";
    } else {
        document.getElementById("message").innerText =
            "Please fill all details.";
    }
}