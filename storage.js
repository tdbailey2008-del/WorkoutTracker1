let workouts = JSON.parse(localStorage.getItem("workouts")) || {};


function saveWorkouts(){

    localStorage.setItem(
        "workouts",
        JSON.stringify(workouts)
    );

}


function getWorkout(dateKey){

    return workouts[dateKey];

}


function deleteWorkout(dateKey){

    delete workouts[dateKey];

    saveWorkouts();

}