/* =========================
   SKILLS LIST
========================= */

// Skills ko store karne ke liye empty array
let skills = [];


/* =========================
   GENERATE CV
========================= */

// Ye function form se data le kar CV preview me show karta hai

function generateCV(){

// Form fields se values lena

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const phone = document.getElementById("phone").value;
const summary = document.getElementById("summary").value;

const degree = document.getElementById("degree").value;
const university = document.getElementById("university").value;
const year = document.getElementById("year").value;

const job = document.getElementById("job").value;
const company = document.getElementById("company").value;
const duration = document.getElementById("duration").value;

const project = document.getElementById("project").value;
const projectDesc = document.getElementById("projectDesc").value;

const location = document.getElementById("location").value;


/* ===== PERSONAL INFO ===== */
// CV preview me personal info update karna

document.getElementById("cvName").innerText = name || "Your Name";
document.getElementById("cvEmail").innerText = email || "email@example.com";
document.getElementById("cvPhone").innerText = phone || "+92 000000000";
document.getElementById("cvSummary").innerText = summary || "Write your professional summary here.";


/* ===== LOCATION ===== */
// User ki location CV me show karna

document.getElementById("cvLocation").innerText = location || "Pakistan";

// Agar location enter ki ho to map update karna

if(location){

document.querySelector(".map").src =
`https://maps.google.com/maps?q=${location}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

}


/* ===== EDUCATION ===== */
// Education section update karna

document.getElementById("cvDegree").innerText = degree || "BS Computer Science";
document.getElementById("cvUniversity").innerText = university || "University Name";
document.getElementById("cvYear").innerText = year || "2024";


/* ===== EXPERIENCE ===== */
// Work experience update karna

document.getElementById("cvJob").innerText = job || "Web Developer";
document.getElementById("cvCompany").innerText = company || "Company Name";
document.getElementById("cvDuration").innerText = duration || "2022 - 2024";


/* ===== PROJECT ===== */
// Project details update karna

document.getElementById("cvProject").innerText = project || "Project Name";
document.getElementById("cvProjectDesc").innerText = projectDesc || "Project Description";


/* ===== IMAGE PREVIEW ===== */
// Uploaded image ko CV preview me show karna

const file = document.getElementById("imgInput").files[0];

if(file){

const reader = new FileReader();

// Jab image load ho jaye to CV image update karo
reader.onload = function(e){
document.getElementById("cvImage").src = e.target.result;
};

// File ko read karna
reader.readAsDataURL(file);

}

}



/* =========================
   LIVE PREVIEW
========================= */

// Form me koi bhi input change ho to CV automatically update ho

document.querySelectorAll("input, textarea, select").forEach(field=>{
field.addEventListener("input", generateCV);
});



/* =========================
   SKILL SYSTEM
========================= */

// Skill add karne ka function

function addSkill(){

// Skill input field
let skillInput = document.getElementById("skillInput");

// Input se skill lena
let skill = skillInput.value.trim();

// Agar input empty ho to function stop
if(skill === "") return;

// Skill ko array me add karna
skills.push(skill);

// Input field clear karna
skillInput.value = "";

// Skills display update karna
displaySkills();

}


// Skills ko screen par show karne ka function

function displaySkills(){

let html = "";

// Skills array loop karna
skills.forEach((skill,index)=>{

// Har skill ke liye chip design create karna
html += `
<span class="skill-chip">
${skill}
<i class="fa fa-times" onclick="removeSkill(${index})"></i>
</span>
`;

});

// Skills form section me show karna
document.getElementById("skillsList").innerHTML = html;

// CV preview me bhi show karna
document.getElementById("cvSkills").innerHTML = html;

}


// Skill remove karne ka function

function removeSkill(index){

// Array se skill remove karna
skills.splice(index,1);

// List refresh karna
displaySkills();

}


/* ===== ENTER KEY SKILL ADD ===== */
// Enter key press karne par bhi skill add ho

document.getElementById("skillInput").addEventListener("keypress",function(e){

if(e.key === "Enter"){

e.preventDefault(); // Page refresh rokna
addSkill(); // Skill add function call

}

});



/* =========================
   TEMPLATE SWITCH
========================= */

// Template change karne ka function

function changeTemplate(num){

// CV preview element
let cv = document.getElementById("cvPreview");

// Template class change karna
cv.className = "cv-card template" + num;

// Sab template cards select karna
let cards = document.querySelectorAll(".template-card");

// Sab se active class remove karna
cards.forEach(card=>card.classList.remove("active"));

// Selected template ko active banana
cards[num-1].classList.add("active");

}



/* =========================
   PDF DOWNLOAD
========================= */

// CV ko PDF me download karne ka function

function downloadPDF(){

// CV preview element
let element = document.getElementById("cvPreview");

// PDF settings
let opt = {
margin:0.5,
filename:"My_CV.pdf",
image:{ type:'jpeg', quality:0.98 },
html2canvas:{ scale:2 },
jsPDF:{ unit:'in', format:'a4', orientation:'portrait' }
};

// html2pdf library se PDF generate karna
html2pdf().set(opt).from(element).save();

}



/* =========================
   WORD DOWNLOAD
========================= */

// CV ko Word file me download karne ka function

function downloadWord(){

// CV preview ka HTML content lena
let content = document.getElementById("cvPreview").innerHTML;

// Word compatible HTML structure banana
let html = `
<html>
<head>
<meta charset="utf-8">
<title>My CV</title>
</head>
<body>
${content}
</body>
</html>
`;

// Blob object create karna (Word file)
let blob = new Blob(['\ufeff', html],{
type:'application/msword'
});

// File ka temporary URL create karna
let url = URL.createObjectURL(blob);

// Download link create karna
let a = document.createElement("a");

a.href = url;
a.download = "My_CV.doc";

// Link ko page me add karna
document.body.appendChild(a);

// Download start karna
a.click();

// Link remove karna
document.body.removeChild(a);

}