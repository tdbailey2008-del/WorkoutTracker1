let runWorkout = {

    warmup: [],
    workout: [],
    other: [],
    cooldown: []

};




// MAIN RUN MENU

function showRun(){


    calendar.innerHTML="";


    addBackButton(showWorkoutChoice);



    let title=document.createElement("h2");

    title.innerHTML="RUN WORKOUT";

    calendar.appendChild(title);




    createRunButton("Warm Up", showWarmup);

    createRunButton("Workout", showRunWorkout);

    createRunButton("Other", showRunOther);

    createRunButton("Cool Down", showCooldown);




    let save=document.createElement("button");

    save.innerHTML="SAVE RUN";

    save.className="form-button";


    save.onclick=saveRunWorkout;


    calendar.appendChild(save);


}






function createRunButton(text,action){


    let button=document.createElement("button");

    button.innerHTML=text;

    button.className="menu-button";


    button.onclick=action;


    calendar.appendChild(button);


}








// WARM UP


function showWarmup(){


    showSimpleRunList(
        "Warm Up",
        runWorkout.warmup
    );


}








// COOL DOWN


function showCooldown(){


    showSimpleRunList(
        "Cool Down",
        runWorkout.cooldown
    );

}








function showSimpleRunList(title,array){


    calendar.innerHTML="";


    addBackButton(showRun);



    let heading=document.createElement("h2");

    heading.innerHTML=title;

    calendar.appendChild(heading);




    let input=document.createElement("input");

    input.placeholder="Exercise";

    calendar.appendChild(input);





    let add=document.createElement("button");

    add.innerHTML="+ Add";


    add.onclick=()=>{


        if(input.value!=""){

            array.push(input.value);

        }


        showSimpleRunList(title,array);


    };


    calendar.appendChild(add);





    array.forEach((item,index)=>{


        let box=document.createElement("div");

        box.className="exercise-box";


        box.innerHTML=`

        <div class="exercise-header">

        <b>${item}</b>

        <input class="exercise-check" type="checkbox">

        </div>


        <button class="remove-button">
        Remove
        </button>

        `;



        box.querySelector(".remove-button").onclick=()=>{


            array.splice(index,1);


            showSimpleRunList(title,array);


        };



        calendar.appendChild(box);


    });


}









// WORKOUT INTERVALS


function showRunWorkout(){


    calendar.innerHTML="";


    addBackButton(showRun);



    let title=document.createElement("h2");

    title.innerHTML="Workout";

    calendar.appendChild(title);





    let distance=document.createElement("input");

    distance.placeholder="Distance";

    distance.id="distance";

    calendar.appendChild(distance);





    let pace=document.createElement("input");

    pace.placeholder="Pace";

    pace.id="pace";

    calendar.appendChild(pace);





    let rest=document.createElement("input");

    rest.placeholder="Rest";

    rest.id="rest";

    calendar.appendChild(rest);





    let add=document.createElement("button");

    add.innerHTML="+ Add Interval";


    add.onclick=()=>{


        runWorkout.workout.push({

            distance:distance.value,

            pace:pace.value,

            rest:rest.value

        });


        showRunWorkout();


    };


    calendar.appendChild(add);





    runWorkout.workout.forEach((item,index)=>{


        let box=document.createElement("div");

        box.className="exercise-box";


        box.innerHTML=`

        <b>${item.distance}</b>

        <br>

        Pace: ${item.pace}

        <br>

        Rest: ${item.rest}

        <br><br>

        <button>Remove</button>

        `;



        box.querySelector("button").onclick=()=>{


            runWorkout.workout.splice(index,1);


            showRunWorkout();


        };


        calendar.appendChild(box);


    });


}








// OTHER / PLYOS


function showRunOther(){


    calendar.innerHTML="";


    addBackButton(showRun);



    let title=document.createElement("h2");

    title.innerHTML="Other";

    calendar.appendChild(title);





    let exercise=document.createElement("input");

    exercise.placeholder="Exercise";

    calendar.appendChild(exercise);





    let details=document.createElement("input");

    details.placeholder="Details";

    calendar.appendChild(details);





    let add=document.createElement("button");

    add.innerHTML="+ Add";


    add.onclick=()=>{


        runWorkout.other.push({

            exercise:exercise.value,

            details:details.value

        });


        showRunOther();


    };


    calendar.appendChild(add);





    runWorkout.other.forEach((item,index)=>{


        let box=document.createElement("div");


        box.className="exercise-box";


        box.innerHTML=`

        <div class="exercise-header">

        <b>${item.exercise}</b>

        <input class="exercise-check" type="checkbox">

        </div>


        ${item.details}


        <br><br>


        <button class="remove-button">
        Remove
        </button>

        `;



        box.querySelector("button").onclick=()=>{


            runWorkout.other.splice(index,1);


            showRunOther();


        };


        calendar.appendChild(box);


    });


}









// SAVE


function saveRunWorkout(){


    let dateKey=

    `${selectedDate.month}-${selectedDate.day}-2026`;



    workouts[dateKey]={


        type:"Run",

        workout:runWorkout


    };



    saveWorkouts();



    alert("Run Saved!");

}