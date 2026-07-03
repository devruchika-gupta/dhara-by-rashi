// DHARA BY RASHI MAIN JS


document.addEventListener("DOMContentLoaded", () => {


    // =====================
    // MOBILE MENU
    // =====================

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");


    if(menuToggle && navMenu){

        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });


        document.querySelectorAll(".nav-menu a").forEach(link => {

            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
            });

        });

    }



    // =====================
    // GSAP CHECK
    // =====================

    if(typeof gsap === "undefined"){
        console.log("GSAP not loaded");
        return;
    }


    gsap.registerPlugin(ScrollTrigger);



    // =====================
    // LOADER
    // =====================

    gsap.to(".loader", {

        opacity: 0,

        duration: 1,

        delay: 1,

        onComplete: () => {

            const loader = document.querySelector(".loader");

            if(loader){
                loader.style.display = "none";
            }

        }

    });




    // =====================
    // HERO
    // =====================


    gsap.from(".badge",{
        y:40,
        duration:1,
        opacity:0
    });


    gsap.from(".hero h1",{
        y:50,
        duration:1,
        delay:.2,
        opacity:0
    });


    gsap.from(".hero p",{
        y:30,
        duration:1,
        delay:.4,
        opacity:0
    });



    gsap.from(".hero-buttons",{
        y:30,
        duration:1,
        delay:.6,
        opacity:0
    });





    // =====================
    // SCROLL ANIMATION
    // =====================


    function animateCards(selector){


        document.querySelectorAll(selector).forEach(card=>{


            gsap.from(card,{

                scrollTrigger:{
                    trigger:card,
                    start:"top 85%",
                    once:true
                },


                y:50,

                opacity:0,

                duration:.8,

                ease:"power2.out"

            });


        });


    }



    animateCards(".collection-card");

    animateCards(".story-card");

    animateCards(".review-card");

    animateCards(".moment-card");

    animateCards(".gallery-grid img");




    // =====================
    // FOUNDER
    // =====================


    gsap.from(".founder-image",{

        scrollTrigger:{
            trigger:".founder",
            start:"top 80%",
            once:true
        },

        x:-50,
        opacity:0,
        duration:1

    });



    gsap.from(".founder-content",{

        scrollTrigger:{
            trigger:".founder",
            start:"top 80%",
            once:true
        },

        x:50,
        opacity:0,
        duration:1

    });





    // =====================
    // GLOW
    // =====================


    gsap.to(".glow-1",{

        x:60,

        y:40,

        duration:6,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });



    gsap.to(".glow-2",{

        x:-60,

        y:-40,

        duration:8,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });





    // =====================
    // WHATSAPP
    // =====================


    gsap.to(".whatsapp-float",{

        scale:1.08,

        duration:1.5,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });



});