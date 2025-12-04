
var quiz;
var result = 0;
var correct_answer;
var right_answers = 0;

var quiz_screens = {

    quiz_questions: `<h3>Simple Quiz</h3>
                    <hr>

                    <p id="question"></p>

                    <div class="answers-holder">
                    </div>

                    <div class="info-holder">

                        <button class="next-button" onclick="nextQuestion()">Next</button>
                        <p class="questions-remaining">1 of 20 questions</p>

                    </div>`,
    
    start_screen: ` <div class="start-screen-holder">

                        <h1 style="margin-bottom: 100px;">Quiz Website</h1>
                        <p>Test your knowledge!</p>

                        <button class="next-button" onclick="startQuiz()">Start Quiz</button>
                        
                    </div>`
                    ,
    result_page: function () {
                        return `
                            <div class="start-screen-holder">
                                <h1 style="margin-bottom: 100px;">Results</h1>
                                <p>${right_answers}/20</p>
                                <button class="next-button" onclick="startQuiz()">Restart Quiz</button>
                            </div>
                        `;
                    }
                    
}

function startQuiz(){

    var holder = document.getElementsByClassName("quiz-holder")[0];
    holder.innerHTML = quiz_screens.quiz_questions;
    holder.style.padding = "10px 20px";

    result = 0;
    right_answers = 0;

    changeQuestion();

}

function loadQuiz(){

    fetch('https://opentdb.com/api.php?amount=20&category=10&difficulty=medium')
    .then(r => r.json())
    .then(data => {

        quiz = data;
        //changeQuestion();
    });
    var holder = document.getElementsByClassName("quiz-holder")[0];
    holder.innerHTML = quiz_screens.start_screen;
    holder.style.padding = "0";


}

function nextQuestion(){

    result++;
    changeQuestion();

    document.getElementsByClassName("questions-remaining")[0].innerHTML = (result+1) + " of 20 questions";
    //console.log(result+1);
    
    if(result >= 19){
        document.getElementsByClassName("next-button")[0].onclick = endQuiz;
        document.getElementsByClassName("next-button")[0].innerHTML = "Results";
    }
    
}

function endQuiz(){

    var holder = document.getElementsByClassName("quiz-holder")[0];
    holder.innerHTML = quiz_screens.result_page();
    holder.style.padding = "0";
}

function showAnswer(ans){

    var answers = document.querySelectorAll(".answers-button");

    var txt = document.createElement("textarea");
    txt.innerHTML = correct_answer;

    for (let i = 0; i < answers.length; i++){
        if(answers[i].innerHTML === txt.innerHTML){
            answers[i].style.backgroundColor = "rgb(0, 255, 102)";
        }
        else{
            answers[i].style.backgroundColor = "rgb(251, 29, 29)";
        }
    }


    if(ans === txt.innerHTML){
        right_answers+=1;
    }

}

function changeQuestion(){

    const {question, incorrect_answers} = quiz.results[result];
    correct_answer = quiz.results[result].correct_answer;

    document.getElementById("question").innerHTML = question;

    let answers = Object.values(incorrect_answers);
    answers.push(correct_answer);

    answers.sort(() => Math.random() - 0.5);

    let html = ``;

    for (let i = 0; i < answers.length; i++) {
        html += `<button class="answers-button" onclick="showAnswer('${answers[i]}')">${answers[i]}</button><br>`;
    }
    

    document.getElementsByClassName("answers-holder")[0].innerHTML = html;
    
}