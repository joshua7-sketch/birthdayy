const message = `Happy Birthday, my babi.

Meeting you is one of the unexpected moments of my life, i'm grateful
to have you and always remember that you are loved and appreciated.

I love you babii, i love you for being you,i love how independent you are babii,
i love how genuine you are, your sense of humor,your dedication in life,
our connection, how you understand me, i love everything about you babi,
i love you for exactly who you are, including your flaws,ILOVEYOUU Dennise my babii<3.

On your special day, i just want you to know how deeply i love you and how grateful
i am to have you in my life, you've become my safe haven in this chaotic world babii,
i wish you all the best, you deserve all the happiness, success, and love the life can give,
i'm always here to support you, care for you, and love you more every single day babii,ILOVEYOUSOMUCHIEE:>.

Happy Birthday My Dennise, My Babi, My Lablab ❤️
Forever yours.
`;

let i = 0;

function typeLetter() {
    if (i < message.length) {
        document.getElementById("typedText").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeLetter, 40);
    }
}

function openLetter() {

    document.getElementById("letter").style.display = "block";

    typeLetter();

    startFireworks();
}

/* floating hearts */

function createHeart() {

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 10) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => { heart.remove(); }, 6000);
}

setInterval(createHeart, 500);

/* simple fireworks */

function startFireworks() {

    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    function createFirework() {

        for (let i = 0; i < 50; i++) {

            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height / 2,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                life: 100
            });

        }
    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {

            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            ctx.fillStyle = "white";
            ctx.fillRect(p.x, p.y, 3, 3);

            if (p.life <= 0) {
                particles.splice(index, 1);
            }

        });

        requestAnimationFrame(animate);

    }

    createFirework();
    animate();

}