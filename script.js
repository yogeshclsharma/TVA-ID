// =====================================
// TEMPORAL IDENTITY SYSTEM
// MAIN JAVASCRIPT
// =====================================


// =====================================
// BOOT SEQUENCE
// =====================================

const bootLines = [

    "INITIALIZING TEMPORAL SYSTEM...",

    "CONNECTING TO TEMPORAL DATABASE...",

    "TIMELINE SCAN ........ COMPLETE",

    "IDENTITY SCAN ........ COMPLETE",

    "VARIANT STATUS ....... VERIFIED"

];


const bootElements = [

    document.getElementById("boot-line-1"),

    document.getElementById("boot-line-2"),

    document.getElementById("boot-line-3"),

    document.getElementById("boot-line-4"),

    document.getElementById("boot-line-5")

];


let currentLine = 0;



// =====================================
// TYPING EFFECT
// =====================================

function typeLine(text, element, callback) {

    let characterIndex = 0;


    function typeCharacter() {


        if (characterIndex < text.length) {


            element.textContent +=
                text.charAt(characterIndex);


            characterIndex++;


            setTimeout(

                typeCharacter,

                25

            );


        }

        else {


            setTimeout(

                callback,

                400

            );


        }

    }


    typeCharacter();

}



// =====================================
// START BOOT SEQUENCE
// =====================================

function startBootSequence() {


    function nextLine() {


        if (

            currentLine
            <
            bootLines.length

        ) {


            typeLine(

                bootLines[currentLine],

                bootElements[currentLine],

                function() {


                    currentLine++;


                    nextLine();


                }

            );


        }

        else {


            finishBoot();


        }

    }


    nextLine();

}



// =====================================
// PROGRESS BAR
// =====================================

function finishBoot() {


    const progressBar =

        document.getElementById(

            "progress-bar"

        );


    const progressText =

        document.getElementById(

            "progress-text"

        );


    const accessGranted =

        document.getElementById(

            "access-granted"

        );


    let progress = 0;



    const progressInterval =

        setInterval(

            function() {


                progress++;


                progressBar.style.width =

                    progress + "%";


                progressText.textContent =

                    progress + "%";



                if (progress >= 100) {


                    clearInterval(

                        progressInterval

                    );


                    accessGranted.style.opacity =

                        "1";



                    setTimeout(

                        function() {


                            document.getElementById(

                                "boot-screen"

                            ).style.display =

                                "none";



                            document.getElementById(

                                "profile-screen"

                            ).style.display =

                                "block";


                        },

                        1500

                    );


                }


            },

            20

        );

}



// =====================================
// SECTION NAVIGATION
// =====================================

function showSection(section) {


    // Hide every section first

    document

        .getElementById(

            "profile-content"

        )

        .classList

        .add("hidden");


    document

        .getElementById(

            "records-content"

        )

        .classList

        .add("hidden");


    document

        .getElementById(

            "projects-content"

        )

        .classList

        .add("hidden");


    document

        .getElementById(

            "research-content"

        )

        .classList

        .add("hidden");



    // Show selected section


    if (section === "profile") {


        document

            .getElementById(

                "profile-content"

            )

            .classList

            .remove("hidden");


    }



    if (section === "records") {


        document

            .getElementById(

                "records-content"

            )

            .classList

            .remove("hidden");


    }



    if (section === "projects") {


        document

            .getElementById(

                "projects-content"

            )

            .classList

            .remove("hidden");


    }



    if (section === "research") {


        document

            .getElementById(

                "research-content"

            )

            .classList

            .remove("hidden");


    }

}



// =====================================
// LINKEDIN
// =====================================

function openLinkedIn() {


    window.open(

        "https://www.linkedin.com/in/yogesh-sharma-630938362/",

        "_blank",

        "noopener,noreferrer"

    );

}



// =====================================
// START SYSTEM
// =====================================

startBootSequence();