$(document).ready(function(){

    // obtaining the saved data (if nothing exists yet then just empty arrays)
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // The last user is the current user 
    let currentUser=users.length > 0 ? users[users.length - 1] : null;

    // This function is to display the posts
    function displayPosts() {
        $("#feedContainer").html("");

        for(let i = 0; i < posts.length; i++){
            let p = posts[i];

            if(typeof p.likes === "undefined") p.likes = 0;
            if(typeof p.liked === "undefined") p.liked = false;

            let postHtml = `
            <div class="post">
                <h4>${p.user}</h4>
                <small>${p.date}</small>
                <p>${p.text}</p>

                <!--The like button with the number of likes -->
                <button class="likeBtn ${p.liked ? "liked" : ""}"
                data-index="${i}">
                    👍 ${p.likes}
                </button>

                <!-- The delete button -->              
                <button class="deleteBtn" data-index="${i}">
                    Delete
                </button>
            </div>
            `;

            $("#feedContainer").append(postHtml);
        }
    }

    displayPosts();

    //The like button
    $(document).on("click", ".likeBtn", function() {
        let index = $(this).data("index");

        // Toggle Like
        posts[index].liked = !posts[index].liked;

        if(posts[index].liked) {
            posts[index].likes++;
        } else {
            posts[index].likes--;
        }
        localStorage.setItem("posts", JSON.stringify(posts));
        displayPosts();  //This refreshes
    });

//This deletes any post
$(document).on("click", ".deleteBtn", function() {
    let index = $(this).data("index");

    //A Simple Confirmation
    if(confirm("Delete this post?")) {
        posts.splice(index, 1);
        localStorage.setItem("posts", JSON.stringify(posts));
        displayPosts();
    }
});

//The addition of a new posts
$("#postBtn").click(function(){

    //Small animation just for feel
    $(this)
        .animate({marginTop: "5px"}, 100)
        .animate({marginTop: "0px"}, 100)
        .animate({marginTop: "3px"}, 100)
        .animate({marginTop: "0px"}, 100)
    let text=$("#postText").val();

    if(text.trim() === ""){
        alert("Please type something first...");
        return;
    }

    let post={
        user: currentUser ? currentUser.name : "Anonymous",
        text: text,
        likes: 0,
        liked: false,
        date: new Date().toLocaleString()
    };

    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    $("#postText").val(""); //Clear box 
    displayPosts();
});
});