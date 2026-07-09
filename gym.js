let gymExercises = [];



function showGym(){


    calendar.innerHTML = "";


    addBackButton(showWorkoutChoice);



    let title = document.createElement("h2");

    title.innerHTML = "GYM WORKOUT";

    calendar.appendChild(title);




    let exercise = document.createElement("input");

    exercise.placeholder = "Exercise";

    exercise.id = "exercise";

    calendar.appendChild(exercise);





    let sets = document.createElement("input");

    sets.placeholder = "Sets";

    sets.type = "number";

    sets.id = "sets";

    calendar.appendChild(sets);





    let reps = document.createElement("input");

    reps.placeholder = "Reps";

    reps.type = "number";

    reps.id = "reps";

    calendar.appendChild(reps);





    let weight = document.createElement("input");

    weight.placeholder = "Weight";

    weight.type = "number";

    weight.id = "weight";

    calendar.appendChild(weight);






    let add = document.createElement("button");

    add.innerHTML = "+ Add Exercise";

    add.className = "form-button";


    add.onclick = addGymExercise;


    calendar.appendChild(add);






    let list = document.createElement("div");

    list.id = "exerciseList";

    calendar.appendChild(list);






    let save = document.createElement("button");

    save.innerHTML = "SAVE WORKOUT";

    save.className = "form-button";



    save.onclick = saveGymWorkout;



    calendar.appendChild(save);





    displayGymExercises();

}








function addGymExercise(){


    let exercise = {

        name: document.getElementById("exercise").value,

        sets: document.getElementById("sets").value,

        reps: document.getElementById("reps").value,

        weight: document.getElementById("weight").value

    };



    gymExercises.push(exercise);



    showGym();

}









function displayGymExercises(){


    let list = document.getElementById("exerciseList");


    if(!list)return;



    gymExercises.forEach((ex,index)=>{


        let box = document.createElement("div");


        box.className = "exercise-box";



        box.innerHTML = `

        <div class="exercise-header">

        <b>${ex.name}</b>

        <input class="exercise-check" type="checkbox">

        </div>


        <p>

        ${ex.sets} sets × ${ex.reps} reps @ ${ex.weight} lbs

        </p>


        <button class="remove-button">

        Remove

        </button>

        `;



        box.querySelector(".remove-button").onclick = ()=>{


            gymExercises.splice(index,1);


            showGym();


        };



        list.appendChild(box);



    });



}









function saveGymWorkout(){


    let dateKey =

    `${selectedDate.month}-${selectedDate.day}-2026`;



    workouts[dateKey] = {


        type:"Gym",

        exercises:gymExercises


    };



    saveWorkouts();



    alert("Workout Saved!");

}