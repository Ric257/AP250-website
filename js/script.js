document.getElementById('home').addEventListener('click', ()=>{
    showHome()
})
document.getElementById('sf-button').addEventListener('click', ()=>{
    showSf()  
})
document.getElementById('md-button').addEventListener('click', ()=>{
    showMd()
})
document.getElementById('xt-button').addEventListener('click', ()=>{
    showXt()
})
showHome();


function showHome(){
    let rutaArchivo = "views/home.html"

    fetch(rutaArchivo)
    .then(response => response.text())
    .then(data => {
    document.getElementById("contents").innerHTML = data
    showNumbers();
})
}

function showSf(){
    let rutaArchivo = "../views/SoundFonts.html"

    fetch(rutaArchivo)
    .then(response => response.text())
    .then(data => {
    document.getElementById("contents").innerHTML = data 
})
}
function showMd(){
    let rutaArchivo = "../views/MIDIs.html"

    fetch(rutaArchivo)
    .then(response => response.text())
    .then(data => {
    document.getElementById("contents").innerHTML = data 
})
}

function showXt(){
    let rutaArchivo = "../views/Specs.html"

    fetch(rutaArchivo)
    .then(response => response.text())
    .then(data => {
    document.getElementById("contents").innerHTML = data
})
}
function showV(){
    const button = document.getElementById("toggleBtn");
    const section = document.getElementById("v");
        section.hidden = !section.hidden;
        button.textContent = section.hidden ? "Show Section" : "Hide Section";
}

function showNumbers(){
    
    let date = new Date();
    var actualYear = date.getFullYear();
    var age = 19;
    let year = date.getFullYear();
    let time = year - 2018;
    var actualDay = date.getDay();
    var actualDate = date.getDate();
    var actualMonth = date.getMonth();
    if (actualMonth == 5 && actualDate == 14){
        age = actualYear - 2007;
    }

    switch(actualDay){
        case 1:
        actualDay = "Monday"
        break;
        case 2:
        actualDay = "Tuesday"
        break;
        case 3:
        actualDay = "Wednesday"
        break;
        case 4:
        actualDay = "Thursday"
        break;
        case 5:
        actualDay = "Friday"
        break;
        case 6:
        actualDay = "Saturday"
        break;
        default:
        actualDay = "Sunday"
        break;
    }

    switch(actualMonth){
		case 0:
		actualMonth = "January"
		break;
		case 1:
		actualMonth = "February"
		break;
		case 2:
		actualMonth = "March"
		break;
		case 3:
		actualMonth = "April"
		break;
		case 4:
		actualMonth = "May"
		break;
		case 5:
		actualMonth = "June"
		break;
		case 6:
		actualMonth = "July"
		break;
		case 7:
		actualMonth = "August"
		break;
		case 8:
		actualMonth = "September"
		break;
		case 9:
		actualMonth = "October"
		break;
		case 10:
		actualMonth = "November"
		break;
		case 11:
		actualMonth = "December"
		break;
    }
    
    document.getElementById("age").innerHTML = age;
    document.getElementById("time").innerHTML = time;
    document.getElementById("year").innerHTML = year;
    document.getElementById("currentday").innerHTML = actualDay + ", " + actualMonth + " " + actualDate + " " + year;

}
