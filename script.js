function addMovie() {
    var movieTitle = document.getElementById("inputTitle").value;
    var movieYear = document.getElementById("inputYear").value;
    var movieActors = document.getElementById("inputActors").value;
    console.log("Movie has been added:" + " " +  movieTitle + " " + movieYear + " " + movieActors);
    if (movieTitle==""|| movieActors=="" || movieYear=="") {
        alert("Movie data incorrect");
        return
        }
    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li)
    }
function deleteMovies() {
    var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    for (var i = 0 ; i < checkedBoxes.length; i++) {
        document.getElementById("moviesList").removeChild(checkedBoxes[i].parentNode)
    }
}