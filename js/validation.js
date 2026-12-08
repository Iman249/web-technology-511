$(document).ready(function(){

//The Live Preview
$("#name").on("input", function(){
    $("#previewName").text($(this).val());
});

$("#bio").on("input", function(){
    $("#previewBio").text($(this).val());
});

//The Interests Preview
$("#interests").on("input", function(){
    let items = $(this).val().split(",");
    let result = "";
    for(let i = 0; i<items.length; i++){
        if(items[i].trim() != ""){
            result += "<span style='background:blue;color:white;padding:3px;margin:2px;'>"
            + items[i].trim() + "</span>";
        }
    }
    $("#previewInterests").html(result);
});

//The error functions
function setError(input, errorId, message){
    $(input).addClass("input-error");
    $(errorId).text(message);
}

function clearError(input, errorId){
    $(input).removeClass("input-error");
    $(errorId).text("");
}
 //Vlidation of Emails
$("#email").on("input", function(){
    let email = $(this).val();

    if(email === ""){
        setError(this, "#emailError", "An Email Address is Required");
    } else if(!email.includes("@")){
        setError(this, "#emailError", "Email must contain @ sign");
    } else if(!email.includes(".")){
        setError(this, "#emailError", "The Email must Contain a Domain (.)");
    } else {
        clearError(this, "#emailError");
    }
});

//Validation for Passwords (Minimun of 8 characters)
$("#password").on("input", function(){
    let password = $(this).val();

    if(password.length < 8){
        setError(this, "#passwordError", "Password must be at least 8 characters");
        valid=false;
    } else {
        clearError("#password", "#passwordError");
    }
});

//Confirmation of Passwords
$("#confirmPassword").on("input", function(){
    let password = $("#password").val();
    let confirm = $(this).val();

    if(password != confirm){
        setError("#confirmPassword","#confirmError", "Passwords must match");
        valid=false;
    } else {
        clearError("#confirmPassword","#confirmError");
    }
});

//Submit
$("#signupForm").submit(function(e){
    e.preventDefault();

    let valid = true;

    let name = $("#name").val().trim();
    let student = $("#studentNumber").val().trim();
    let email = $("#email").val().trim();
    let password = $("#password").val();
    let confirm = $("#confirmPassword").val();
    let campus = $("#campus").val();

    if(name === ""){
        setError("#name", "#nameError", "Name Required");
        valid = false;
    }

    if(student === "" || isNaN(student)){
        setError("#studentNumber", "#studentError", "Only Numbers");
        valid = false;
    }

    if(email === ""){
        setError("#email", "#emailError", "Email is Required");
        valid = false;
    } else if(!email.includes("@")){
        setError("#email", "#emailError", "Email must contain an @");
        valid = false;
    } else if(!email.includes(".")){
        setError("#email", "#emailError", "Email must contain a domain (.)");
        valid = false;
    }

    if(campus === ""){
        $("#campusError").text("Select a campus");
        $("#campus").addClass("input-error");
        valid = false;
    }

    if(password.length < 8){
        setError("#password", "#passwordError", "Password is too short");
        valid = false;
    }

    if(password !== confirm){
        setError("#confirmPassword", "#confirmError", "Passwords do not match");
        valid = false;
    }

    if(valid){
        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = {
            name: name,
            student: student,
            email: email,
            campus: campus,
            bio: $("#bio").val(),
            interests: $("#interests").val()
        };

        users.push(user);
        localStorage.setItem("users", JSON.stringify(users));

        window.location.href = "profile.html";
    }
});
});