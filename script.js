/* =================================
   STUDENT DATA
================================= */

const students = {

    wahib: {
        name: "Wahib",
        title: "The Energetic Soul",
        qualities: ["Active", "Charming"],
        flower: "✿",

        message:
            "Wahib, tumhari energy aur positive presence ne classroom ko hamesha lively rakha. Tumhari personality mein ek natural confidence hai jo tumhein alag banata hai. In do mahino mein tumhare saath guzra waqt hamesha ek achi yaad rahega."
    },


    bilawal: {
        name: "Bilawal",
        title: "The Gentle Gentleman",
        qualities: ["Respectful", "Obedient"],
        flower: "❀",

        message:
            "Bilawal, tumhari respect, discipline aur calm personality hamesha noticeable rahi. Tumhara way of dealing with people tumhari achi tarbiyat ko reflect karta hai. Tum un students mein se ho jinhein teacher sirf yaad nahi karta, balkay dil se appreciate bhi karta hai."
    },


    sami: {
        name: "Sami",
        title: "The Joyful One",
        qualities: ["Respectful", "Funny"],
        flower: "✿",

        message:
            "Sami, tumhari respect aur tumhara funny nature classroom ki yaadon ka ek khoobsurat hissa rahega. Tum serious moments mein bhi smile lane ka hunar rakhte ho. Tumhare saath guzre hue ye do mahine definitely boring nahi thay."
    },


    bilal: {
        name: "Bilal",
        title: "The Quick Mind",
        qualities: ["Active", "Quick Learner"],
        flower: "❁",

        message:
            "Bilal, tumhari active personality aur cheezon ko jaldi samajhne ki ability tumhari sab se khoobsurat qualities mein se hai. Tumhari learning attitude ne tumhein classroom mein ek memorable student banaya. Keep that curiosity alive."
    },


    sana: {
        name: "Sana",
        title: "The Senior Star",
        qualities: ["Respectful", "Brilliant"],
        flower: "✿",

        message:
            "Sana, as the senior-most among you, tumhari maturity aur respect hamesha special rahi. Tumhari quick learning aur composed personality ne tumhein ek remarkable student banaya. Tumhare saath ye journey mere liye genuinely memorable rahi."
    },


    safa: {
        name: "Safa",
        title: "The Bright Learner",
        qualities: ["Obedient", "Active"],
        flower: "❀",

        message:
            "Safa, tumhari obedience, activity aur seekhne ka jazba tumhari personality ko special banata hai. Tum har cheez ko samajhne aur improve karne ki koshish karti rahi. I hope ye quality tumhein life mein bohat door tak le jaye."
    },


    bareera: {
        name: "Bareera",
        title: "The Quiet Achiever",
        qualities: ["Silent", "Respectful"],
        flower: "❁",

        message:
            "Bareera, tumhari khamoshi ke andar ek bohat khoobsurat learning attitude chhupa hua hai. Tum respectful, obedient aur quick learner rahi. Har student classroom mein loud nahi hota; kuch students apni silence se bhi apni presence feel karwa dete hain."
    },


    manahil: {
        name: "Manahil",
        title: "The Class Voice",
        qualities: ["Talkative", "Respectful"],
        flower: "✿",

        message:
            "Manahil, classroom mein tumhari baatein shayad sab se zyada yaad aayengi. Tumhari talkative personality ne classroom ko kabhi completely quiet nahi hone diya. Lekin tumhari respect aur obedience ne tumhari personality ko aur beautiful banaya."
    },


    ayesha: {
        name: "Ayesha",
        title: "The Lively Learner",
        qualities: ["Talkative", "Brilliant"],
        flower: "❀",

        message:
            "Ayesha, tumhari lively personality aur tumhari endless conversations classroom ki memorable memories ka hissa hain. Tum talkative zaroor ho, lekin tumhari respect aur quick learning tumhari real strengths hain. Tumhare saath ye safar genuinely special raha."
    }

};



/* =================================
   ELEMENTS
================================= */

const introScreen =
    document.getElementById("introScreen");

const enterBtn =
    document.getElementById("enterBtn");

const mainContent =
    document.getElementById("mainContent");

const surprise =
    document.getElementById("surprise");

const closeBtn =
    document.getElementById("closeBtn");

const closeMemory =
    document.getElementById("closeMemory");

const surpriseName =
    document.getElementById("surpriseName");

const surpriseTitle =
    document.getElementById("surpriseTitle");

const surpriseFlower =
    document.getElementById("surpriseFlower");

const qualities =
    document.getElementById("qualities");

const personalMessage =
    document.getElementById("personalMessage");

const flowerLayer =
    document.getElementById("flowerLayer");



/* =================================
   ENTER WEBSITE
================================= */

enterBtn.addEventListener("click", () => {

    introScreen.classList.add("hide");

    setTimeout(() => {

        document.body.style.overflow = "auto";

    }, 1000);

});



/* =================================
   OPEN STUDENT SURPRISE
================================= */

const studentCards =
    document.querySelectorAll(".student-card");


studentCards.forEach(card => {

    card.addEventListener("click", () => {

        const studentID =
            card.dataset.student;

        openSurprise(studentID);

    });

});



function openSurprise(studentID) {

    const student =
        students[studentID];

    if (!student) return;


    /* Name */

    surpriseName.textContent =
        student.name;


    /* Title */

    surpriseTitle.textContent =
        student.title;


    /* Flower */

    surpriseFlower.textContent =
        student.flower;


    /* Qualities */

    qualities.innerHTML = "";

    student.qualities.forEach(quality => {

        const span =
            document.createElement("span");

        span.className = "quality";

        span.textContent = quality;

        qualities.appendChild(span);

    });


    /* Message */

    personalMessage.textContent =
        student.message;


    /* Open */

    surprise.classList.add("open");

    document.body.style.overflow = "hidden";


    /* Flowers */

    createFlowers();

}



/* =================================
   FLOWER ANIMATION
================================= */

function createFlowers() {

    flowerLayer.innerHTML = "";

    const flowers =
        ["✿", "❀", "❁", "✧", "✦"];

    for (
        let i = 0;
        i < 28;
        i++
    ) {

        const flower =
            document.createElement("span");

        flower.className =
            "floating-flower";

        flower.textContent =
            flowers[
                Math.floor(
                    Math.random() *
                    flowers.length
                )
            ];

        flower.style.left =
            Math.random() * 100 + "%";

        flower.style.fontSize =
            (10 + Math.random() * 22) + "px";

        flower.style.animationDuration =
            (5 + Math.random() * 6) + "s";

        flower.style.animationDelay =
            Math.random() * 3 + "s";

        flowerLayer.appendChild(
            flower
        );

    }

}



/* =================================
   CLOSE SURPRISE
================================= */

function closeSurprise() {

    surprise.classList.remove("open");

    document.body.style.overflow = "auto";

}


closeBtn.addEventListener(
    "click",
    closeSurprise
);


closeMemory.addEventListener(
    "click",
    closeSurprise
);


/* =================================
   ESC KEY
================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            surprise.classList.contains("open")
        ) {

            closeSurprise();

        }

    }
);



/* =================================
   SCROLL REVEAL
================================= */

const revealElements =
    document.querySelectorAll(".reveal");


function revealOnScroll() {

    const windowHeight =
        window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (
            elementTop <
            windowHeight - 100
        ) {

            element.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);


window.addEventListener(
    "load",
    revealOnScroll
);


/* =================================
   INITIAL
================================= */

document.body.style.overflow = "hidden";

setTimeout(() => {

    if (
        !introScreen.classList.contains("hide")
    ) {
        document.body.style.overflow = "hidden";
    }

}, 100);
