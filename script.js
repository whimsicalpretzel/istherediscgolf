const answerBtn = document.getElementById("btn")
const question = document.getElementById("question-container")
const answer = document.getElementById("answer-container")
const countdownEl = document.getElementById("countdown")
const imageHolder = document.getElementById("image-holder")
const endDate = new Date("2026-02-27T08:45:00-05:00").getTime();

const x = setInterval(function() {

    const now = new Date().getTime()
    const distance = Math.max(0, endDate - Date.now());

    const daysC = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hoursC = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutesC = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secondsC = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
        <div class="timer">
            <div id="days">
                <p class="timenum">${daysC}</p>
                <p class="timelabel">days</p>
            </div>

            <div id="hours">
                <p class="timenum">${hoursC}</p>
                <p class="timelabel">hours</p>
            </div>

            <div id="minutes">
                <p class="timenum">${minutesC}</p>
                <p class="timelabel">minutes</p>
            </div>

            <div id="seconds">
                <p class="timenum">${secondsC}</p>
                <p class="timelabel">seconds</p>
            </div>
        </div>    
        `

    if (distance <= 0) {
        clearInterval(x)
        imageHolder.innerHTML = `<img src="letswatch.jpg" alt="Let's Watch Some Disc Golf" id="happy">`
    }
}, 1000)


answerBtn.addEventListener("click", (e) => {
    question.style.display = "none";
    answer.style.display = "contents"
})