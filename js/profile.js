$(document).ready(function(){

    let users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Users:", users); 

    if(users.length === 0){
        $("#usersContainer").html("<p>No users found</p>");
        return;
    }

    $("#usersContainer").hide(); //It is hidden by default

    //Loop through users
    for(let i = 0; i < users.length; i++){

        let user=users[i];

        let card= `
        <div class="user-card" style="border:1px solid #ccc; padding:15px; margin:15px;">
            <h3>${user.name}</h3>
            <p><b>Student:</b> ${user.student}</p>
            <p><b>Email:</b> ${user.email}</p>
            <p><b>Campus:</b> ${user.campus}</p>
            <p>${user.bio || "No bio added"}</p>
        </div>
        `;
        
        $("#usersContainer").append(card);
    }
    
    $("#toggleProfile").click(function(){
        $("#usersContainer").slideToggle();
    });
});