$(document).ready(function() {

    // Home page animation
    $(".home-content").hide();
    $(".home-content").fadeIn(1200);

    // Smooth scrolling
    $("a").on("click", function(event) {
        let target = $(this).attr("href");

        if (target && target.startsWith("#")) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 800);
        }
    });

    // Contact form validation and confirmation
    $("#contactForm").submit(function(event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let subject = $("#subject").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            $("#result").text("Please fill in all the fields.");
        } else {
            $("#result").text("Thank you, " + name + "! Your message has been received.");
            $("#contactForm")[0].reset();
        }
    });

});