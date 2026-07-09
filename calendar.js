const months = [

    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"

];



function showMonths(){

    calendar.innerHTML = "";


    let title = document.createElement("h2");

    title.innerHTML = "2026";

    calendar.appendChild(title);



    let grid = document.createElement("div");

    grid.className = "month-grid";



    months.forEach((month,index)=>{


        let button = document.createElement("button");

        button.innerHTML = month;



        button.onclick = ()=>{

            showDays(index);

        };


        grid.appendChild(button);


    });



    calendar.appendChild(grid);

}






function showDays(month){


    calendar.innerHTML = "";


    addBackButton(showMonths);



    let title = document.createElement("h2");

    title.innerHTML = months[month] + " 2026";

    calendar.appendChild(title);




    let grid = document.createElement("div");

    grid.className = "week-grid";



    let weekdays = [

        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"

    ];



    weekdays.forEach(day=>{


        let label = document.createElement("div");

        label.innerHTML = day;

        label.className = "weekday";


        grid.appendChild(label);


    });




    let firstDay = new Date(2026, month, 1).getDay();

    let totalDays = new Date(2026, month + 1, 0).getDate();




    for(let i = 0; i < firstDay; i++){

        let empty = document.createElement("div");

        grid.appendChild(empty);

    }




    for(let i = 1; i <= totalDays; i++){


        let button = document.createElement("button");

        button.innerHTML = i;

        button.className = "day";



 button.onclick = ()=>{


    selectedDate.month = month;

    selectedDate.day = i;



    let dateKey = `${month}-${i}-2026`;

    let savedWorkout = getWorkout(dateKey);




    if(savedWorkout){


        if(savedWorkout.type === "Gym"){


            gymExercises = savedWorkout.exercises;


        }



        if(savedWorkout.type === "Run"){


            runWorkout = savedWorkout.workout;


        }



    }

    else{


        gymExercises = [];


        runWorkout = {

            warmup: [],

            workout: [],

            other: [],

            cooldown: []

        };


    }



    showWorkoutChoice();


};



        grid.appendChild(button);


    }



    calendar.appendChild(grid);


}