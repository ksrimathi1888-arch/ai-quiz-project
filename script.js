const bank = {

Python: [

{
q:"What is the output of 2 ** 3?",
o:["6","8","9","5"],
a:1,
t:"Operators"
},

{
q:"Which data type is immutable?",
o:["List","Dictionary","Tuple","Set"],
a:2,
t:"Data Types"
},

{
q:"What does len([10,20,30]) return?",
o:["2","4","30","3"],
a:3,
t:"Functions"
},

{
q:"What is the output of 10 // 3?",
o:["3","3.33","4","1"],
a:0,
t:"Operators"
},

{
q:"Which keyword defines a function?",
o:["function","def","fun","define"],
a:1,
t:"Functions"
},

{
q:"What does range(3) generate?",
o:["1,2,3","0,1,2,3","0,1,2","3"],
a:2,
t:"Loops"
},

{
q:"Which symbol starts a comment?",
o:["//","#","/*","--"],
a:1,
t:"Syntax"
},

{
q:"What is the output of bool(0)?",
o:["True","None","1","False"],
a:3,
t:"Data Types"
},

{
q:"Which method adds an item to a list?",
o:["append()","remove()","pop()","clear()"],
a:0,
t:"Lists"
},

{
q:"What is the output of 5 % 2?",
o:["2","2.5","1","0"],
a:2,
t:"Operators"
}

],

Java: [

{
q:"Which method starts a Java application?",
o:["start()","main()","run()","init()"],
a:1,
t:"Basics"
},

{
q:"Which keyword is used for inheritance?",
o:["implements","import","extends","package"],
a:2,
t:"OOP"
},

{
q:"What is the output of 10 / 3?",
o:["3.33","4","1","3"],
a:3,
t:"Operators"
},

{
q:"Which type stores true or false?",
o:["boolean","int","char","String"],
a:0,
t:"Data Types"
},

{
q:"Which keyword creates an object?",
o:["class","static","new","void"],
a:2,
t:"OOP"
},

{
q:"Default value of an int instance field?",
o:["1","0","null","Undefined"],
a:1,
t:"Data Types"
},

{
q:"Which loop executes at least once?",
o:["for","while","for-each","do-while"],
a:3,
t:"Loops"
},

{
q:"Which operator checks equality?",
o:["=","==","+=","!="],
a:1,
t:"Operators"
},

{
q:"Which modifier is accessible everywhere?",
o:["public","private","protected","default"],
a:0,
t:"Access Modifiers"
},

{
q:"Which keyword refers to current object?",
o:["super","self","this","object"],
a:2,
t:"OOP"
}

]

};

const $ = id =>
document.getElementById(id);

let name="";
let subject="";
let questions=[];
let index=0;
let answers=[];

function show(id){

["login","quiz","result"].forEach(x=>{
$(x).hidden=x!==id;
});

}

function start(){

name=$("studentName").value.trim();
subject=$("subject").value;

if(!name){

$("error").textContent=
"Please enter your name";

return;

}

$("error").textContent="";

questions=bank[subject];

index=0;

answers=Array(questions.length).fill(null);

show("quiz");

render();

}

function render(){

const item=questions[index];

$("studentInfo").textContent=
name+" - "+subject;

$("progress").textContent=
"Question "+(index+1)+"/"+questions.length;

$("bar").style.width=
((index+1)/questions.length*100)+"%";

$("topic").textContent=
"Topic: "+item.t;

$("question").textContent=item.q;

$("options").innerHTML="";

item.o.forEach((option,i)=>{

const button=document.createElement("button");

button.className=
"option"+(answers[index]===i?" selected":"");

const letter=document.createElement("span");

letter.className="letter";

letter.textContent=
String.fromCharCode(65+i);

const text=document.createElement("span");

text.textContent=option;

button.append(letter,text);

button.onclick=()=>{

answers[index]=i;

render();

};

$("options").appendChild(button);

});

$("nextBtn").disabled=
answers[index]===null;

if(index===questions.length-1){

$("nextBtn").textContent="Submit Quiz";

}else{

$("nextBtn").textContent="Next Question";

}

}

function finish(){

let correct=0;

let topics={};

questions.forEach((item,i)=>{

let ok=answers[i]===item.a;

if(ok) correct++;

if(!topics[item.t]){

topics[item.t]={c:0,n:0};

}

topics[item.t].n++;

if(ok) topics[item.t].c++;

});

let total=questions.length;

let wrong=total-correct;

let percent=Math.round(correct/total*100);

if(correct===total){

$("message").textContent=
"🎉 Congratulations! Perfect Score!";

}else if(percent>=60){

$("message").textContent=
"👏 Good Job!";

}else{

$("message").textContent=
"Keep Learning! You Can Improve!";

}

$("greeting").textContent=
name+", here is your "+subject+" result.";

$("percentage").textContent=percent+"%";

$("correct").textContent=correct;

$("wrong").textContent=wrong;

$("total").textContent=total;

$("analysis").innerHTML="";

let weak=[];

Object.entries(topics).forEach(([topic,s])=>{

let pct=Math.round(s.c/s.n*100);

let row=document.createElement("div");

row.className="analysisrow";

row.textContent=
topic+" : "+s.c+"/"+s.n+" ("+pct+"%)";

$("analysis").appendChild(row);

if(s.c<s.n){

weak.push(topic);

}

});

if(weak.length){

$("advice").textContent=
"Revise these topics: "+weak.join(", ");

}else{

$("advice").textContent=
"Excellent! You answered every topic correctly.";

}

show("result");

}

$("startBtn").onclick=start;

$("nextBtn").onclick=()=>{

if(answers[index]===null) return;

if(index===questions.length-1){

finish();

}else{

index++;

render();

}

};

$("retryBtn").onclick=start;

$("homeBtn").onclick=()=>{

show("login");

};
