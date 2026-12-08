$(document).ready(function(){

    //The hover effect (it makes the navigation a bit more interactive)
    $("nav a").hover(
        function(){
            $(this).animate({
                fontSize: "18px"
            }, 200);
        },
        function(){
            $(this).animate({
                fontSize: "16px"
            }, 200);
        }
    );
});