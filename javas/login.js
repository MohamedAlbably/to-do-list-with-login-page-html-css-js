document.getElementById("loginform").addEventListener("submit", function(e){
    e.preventDefault();

    let uesrname = document.getElementById("username").value.trim();
    let location = document.getElementById("location").value.trim();

    localStorage.setItem("currentUser" , uesrname);
    localStorage.setItem(uesrname + "location" , location);

    window.location.href = "todo/index1.html"
})