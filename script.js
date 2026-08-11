/* =========================================================
   ANIME COUPLE — MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const loadingScreen = document.getElementById("loadingScreen");
    const startButton = document.getElementById("startButton");
    const replayButton = document.getElementById("replayButton");

    const introScene = document.querySelector(".intro-scene");
    const coupleScene = document.querySelector(".couple-scene");
    const finalScene = document.querySelector(".final-scene");

    const girl = document.querySelector(".girl");
    const boy = document.querySelector(".boy");

    const dialogueBox = document.getElementById("dialogueBox");
    const dialogueText = document.getElementById("dialogueText");

    const particles = document.getElementById("particles");
    const petals = document.getElementById("petals");
    const stars = document.getElementById("stars");


    /* =====================================================
       SETTINGS
    ===================================================== */

    const dialogueSpeed = 45;

    let animationStarted = false;

    let dialogueTimeout;


    /* =====================================================
       LOADING SCREEN
    ===================================================== */

    window.addEventListener("load", () => {

        setTimeout(() => {

            loadingScreen.style.opacity = "0";
            loadingScreen.style.visibility = "hidden";

        }, 2300);

    });


    /* =====================================================
       CREATE STARS
    ===================================================== */

    function createStars() {

        stars.innerHTML = "";

        for (let i = 0; i < 70; i++) {

            const star = document.createElement("span");

            star.className = "star";

            star.style.left =
                Math.random() * 100 + "%";

            star.style.top =
                Math.random() * 65 + "%";

            star.style.setProperty(
                "--duration",
                (2 + Math.random() * 4) + "s"
            );

            star.style.animationDelay =
                Math.random() * 4 + "s";

            stars.appendChild(star);
        }
    }


    /* =====================================================
       CREATE SPARKLES
    ===================================================== */

    function createSparkles() {

        particles.innerHTML = "";

        for (let i = 0; i < 45; i++) {

            const sparkle = document.createElement("span");

            sparkle.className = "sparkle";

            sparkle.style.left =
                Math.random() * 100 + "%";

            sparkle.style.top =
                Math.random() * 100 + "%";

            sparkle.style.setProperty(
                "--duration",
                (2 + Math.random() * 3) + "s"
            );

            sparkle.style.animationDelay =
                Math.random() * 5 + "s";

            particles.appendChild(sparkle);
        }
    }


    /* =====================================================
       CREATE SAKURA PETALS
    ===================================================== */

    function createPetals() {

        petals.innerHTML = "";

        for (let i = 0; i < 35; i++) {

            const petal = document.createElement("span");

            petal.className = "petal";

            petal.style.left =
                Math.random() * 100 + "%";

            petal.style.setProperty(
                "--sway",
                (Math.random() * 250 - 125) + "px"
            );

            petal.style.setProperty(
                "--rotation",
                Math.random() * 360 + "deg"
            );

            petal.style.setProperty(
                "--fall-duration",
                (6 + Math.random() * 7) + "s"
            );

            petal.style.animationDelay =
                Math.random() * 8 + "s";

            const size =
                7 + Math.random() * 8;

            petal.style.width = size + "px";
            petal.style.height = size * 0.7 + "px";

            petals.appendChild(petal);
        }
    }


    /* =====================================================
       TYPEWRITER EFFECT
    ===================================================== */

    function typeDialogue(text) {

        clearTimeout(dialogueTimeout);

        dialogueText.textContent = "";

        let index = 0;

        function typeCharacter() {

            if (index < text.length) {

                dialogueText.textContent +=
                    text.charAt(index);

                index++;

                dialogueTimeout =
                    setTimeout(
                        typeCharacter,
                        dialogueSpeed
                    );
            }
        }

        typeCharacter();
    }


    /* =====================================================
       SHOW DIALOGUE
    ===================================================== */

    function showDialogue(text, delay = 0) {

        setTimeout(() => {

            gsap.to(dialogueBox, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            typeDialogue(text);

        }, delay);
    }


    /* =====================================================
       HIDE DIALOGUE
    ===================================================== */

    function hideDialogue() {

        gsap.to(dialogueBox, {
            opacity: 0,
            y: 30,
            duration: 0.5
        });
    }


    /* =====================================================
       RESET SCENES
    ===================================================== */

    function resetScenes() {

        introScene.style.opacity = "1";
        introScene.style.visibility = "visible";

        coupleScene.style.opacity = "0";
        coupleScene.style.visibility = "hidden";

        finalScene.style.opacity = "0";
        finalScene.style.visibility = "hidden";

        girl.style.transform =
            "translateX(-120%)";

        boy.style.transform =
            "translateX(120%)";

        dialogueBox.style.opacity = "0";

        dialogueText.textContent = "";

        document.querySelector(".final-content")
            .style.opacity = "0";

        document.querySelector(".final-content")
            .style.transform =
            "translateY(30px)";
    }


    /* =====================================================
       INTRO → COUPLE SCENE
    ===================================================== */

    function startStory() {

        if (animationStarted) return;

        animationStarted = true;

        /* Fade intro */

        gsap.to(introScene, {

            opacity: 0,

            duration: 1,

            ease: "power2.inOut",

            onComplete: () => {

                introScene.style.visibility =
                    "hidden";

                coupleScene.style.visibility =
                    "visible";

                runCoupleScene();

            }

        });
    }


    /* =====================================================
       COUPLE ANIMATION
    ===================================================== */

    function runCoupleScene() {

        /* Girl enters */

        gsap.to(girl, {

            x: "0%",

            duration: 1.8,

            ease: "power4.out"

        });


        /* Boy enters */

        gsap.to(boy, {

            x: "0%",

            duration: 1.8,

            delay: 0.35,

            ease: "power4.out"

        });


        /* Title */

        gsap.fromTo(
            ".scene-title",

            {
                opacity: 0,
                y: -25
            },

            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                delay: 0.7,
                ease: "power3.out"
            }
        );


        /* Dialogue 1 */

        showDialogue(
            "Somewhere between two ordinary days...",
            2200
        );


        /* Dialogue 2 */

        setTimeout(() => {

            showDialogue(
                "two characters found themselves in the same story.",
                0
            );

        }, 6000);


        /* Dialogue 3 */

        setTimeout(() => {

            hideDialogue();

        }, 10000);


        /* Move toward center */

        setTimeout(() => {

            gsap.to(girl, {

                x: "20%",

                duration: 1.5,

                ease: "power2.inOut"

            });

            gsap.to(boy, {

                x: "-20%",

                duration: 1.5,

                ease: "power2.inOut"

            });

        }, 10500);


        /* Final dialogue */

        setTimeout(() => {

            showDialogue(
                "And this was only the beginning...",
                0
            );

        }, 12500);


        /* Move to final scene */

        setTimeout(() => {

            hideDialogue();

            transitionToFinal();

        }, 16000);
    }


    /* =====================================================
       FINAL SCENE
    ===================================================== */

    function transitionToFinal() {

        gsap.to(coupleScene, {

            opacity: 0,

            duration: 1.3,

            ease: "power2.inOut",

            onComplete: () => {

                coupleScene.style.visibility =
                    "hidden";

                finalScene.style.visibility =
                    "visible";

                gsap.to(finalScene, {

                    opacity: 1,

                    duration: 1.5,

                    ease: "power2.out"

                });


                /* Final content */

                gsap.to(".final-content", {

                    opacity: 1,

                    y: 0,

                    duration: 1.5,

                    delay: 0.5,

                    ease: "power3.out"

                });


                /* Final symbol */

                gsap.fromTo(
                    ".final-symbol",

                    {
                        scale: 0,
                        opacity: 0
                    },

                    {
                        scale: 1,
                        opacity: 1,
                        duration: 1.2,
                        delay: 0.7,
                        ease: "back.out(1.7)"
                    }
                );

            }

        });
    }


    /* =====================================================
       REPLAY
    ===================================================== */

    function replayStory() {

        animationStarted = false;

        clearTimeout(dialogueTimeout);

        gsap.killTweensOf("*");

        resetScenes();

        window.scrollTo(0, 0);

        setTimeout(() => {

            startStory();

        }, 500);
    }


    /* =====================================================
       BUTTON EVENTS
    ===================================================== */

    startButton.addEventListener(
        "click",
        startStory
    );

    replayButton.addEventListener(
        "click",
        replayStory
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    createStars();

    createSparkles();

    createPetals();

    resetScenes();

});