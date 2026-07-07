


const adElementi = document.querySelector("#ad");
const pesheElementi = document.querySelector(".peshe");
const sheherElementi = document.querySelector(".sheher");

adElementi.textContent = "Elnur Zeynalov";
pesheElementi.textContent = "Frontend Developer";
sheherElementi.textContent = "Bakı";


console.log("Ad elementi:", adElementi);
console.log("Peşə elementi:", pesheElementi);
console.log("Şəhər elementi:", sheherElementi);



const liList = document.querySelectorAll("#is-siyahisi li");


liList.forEach((li) => {
    li.textContent += " ✅"; 
});


liList[0].style.color = "blue";  
liList[1].style.color = "blue";
liList[2].style.color = "red";
liList[liList.length - 2].style.color = "#00FF00"; 
liList[liList.length - 1].style.color = "#00FF00";

console.log("Siyahıdakı elementlərin sayı:", liList.length);