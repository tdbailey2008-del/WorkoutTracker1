const calendar = document.getElementById("calendar");


let selectedDate = {

    month:null,

    day:null

};


function addBackButton(action){

    let back = document.createElement("button");

    back.innerHTML = "Back";

    back.className = "back-button";

    back.onclick = action;

    calendar.appendChild(back);

}


function showWorkoutChoice(){

    calendar.innerHTML = "";

    addBackButton(()=>{

        showDays(selectedDate.month);

    });


    let title = document.createElement("h2");

    title.innerHTML =
    months[selectedDate.month] + " " + selectedDate.day + ", 2026";

    calendar.appendChild(title);


    let choice = document.createElement("h3");

    choice.innerHTML = "Choose Workout";

    calendar.appendChild(choice);


    let gym = document.createElement("button");

    gym.innerHTML = "GYM";

    gym.className = "menu-button";

    gym.onclick = showGym;

    calendar.appendChild(gym);


    let run = document.createElement("button");

    run.innerHTML = "RUN";

    run.className = "menu-button";

    run.onclick = showRun;

    calendar.appendChild(run);

}


showMonths();