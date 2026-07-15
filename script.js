let questions=JSON.parse(localStorage.getItem("questions"))||[];

renderQuestions();

function addQuestion(){

let q=document.getElementById("question").value;
let a=document.getElementById("answer").value;
let c=document.getElementById("category").value;

if(q==""||a==""){
alert("Fill all fields");
return;
}

questions.push({
question:q,
answer:a,
category:c,
learned:false
});

save();

document.getElementById("question").value="";
document.getElementById("answer").value="";

renderQuestions();

}

function renderQuestions(){

let search=document.getElementById("search").value.toLowerCase();

let box=document.getElementById("questions");

box.innerHTML="";

questions.forEach((item,index)=>{

if(item.question.toLowerCase().includes(search)||item.category.toLowerCase().includes(search)){

box.innerHTML+=`

<div class="card">

<h3>${item.question}</h3>

<small>${item.category}</small>

<p>${item.answer}</p>

<p>Status: ${item.learned?"✅ Learned":"📖 Not Learned"}</p>

<div class="actions">

<button class="learned" onclick="toggleLearned(${index})">

${item.learned?"Undo":"Learned"}

</button>

<button class="delete" onclick="removeQuestion(${index})">

Delete

</button>

</div>

</div>

`;

}

});

document.getElementById("total").innerHTML=questions.length;

document.getElementById("learned").innerHTML=

questions.filter(q=>q.learned).length;

}

function toggleLearned(i){

questions[i].learned=!questions[i].learned;

save();

renderQuestions();

}

function removeQuestion(i){

questions.splice(i,1);

save();

renderQuestions();

}

function save(){

localStorage.setItem("questions",JSON.stringify(questions));

}