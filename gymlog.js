function save() {

    let exercise = document.getElementById("exercise").value;

    let reps = document.getElementById("reps").value;

    let weight = document.getElementById("weight").value;


    let workout = {

        exercise: exercise,
        reps: reps,
        weight: weight

    };


    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.push(workout);

    localStorage.setItem("history", JSON.stringify(history));

    alert("saved!");

}

function log() {

    window.open("history.html");
}