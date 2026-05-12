function playSound() {
    const audio = new Audio("./assets/smash.mp3");
    audio.play();
}

$(window).on("mousemove", function (e) {

    const follower = document.getElementById('hammer');
    // have the hammer follow the cursor
    // use "e.originalEvent.offsetX" and "e.originalEvent.offsetY" for mouse position
    // using this alone will put the element on the bottom right so u might need to + 100 or - 100



        $(".hammer").css({
            left: e.originalEvent.clientX -100,
            top: e.originalEvent.clientY - 100
        })




});

$(window).on("click", function (e) {
    // rotate the hammer and hit the mole
    // using setTimeout, rotate it back 100ms later


        $(".hammer").css({
            "transform": "rotate(90deg)"
        })

        setTimeout(function() {
            $(".hammer").css({
                "transform": "rotate(0deg)"
            });
        }, 100);


        console.log(e.originalEvent.clientX)
        console.log(e.originalEvent.clientY)




});

$(".hole").on("click", function (e) {
    const mole = $(this).find(".mole");
    const moleHit = $(this).find(".mole-hit");


    // Do nothing if no mole or already hit

     if (mole.is(":visible") && moleHit.is(":hidden")) {



        // play the hit sound

        playSound();


        mole.hide();
        moleHit.show();


        setTimeout(function() {
            $(".hammer").css({
                "transform": "rotate(0deg)"
            });
        }, 100);

        setTimeout(function() {
            moleHit.hide();
        }, 500);


    



    

    // hide the mole, show the hit mole

    // 500ms later hide the hit mole

}
});





// add a function that every second randomly shows a mole from the list of moles

const showRandomMole = setInterval(function(){
    


    const $moles = $(".hole");

    const $randomMole = $moles.eq(Math.floor(Math.random() * $moles.length)).find(".mole");

    $randomMole.show();

}, 1000

)
