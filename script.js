let length=document.querySelector("#length");
// let passlen=Number(length.value);
let finalpassword=document.querySelector("#Password");
let checks=document.querySelectorAll(".check");
let button=document.querySelector("#button");

let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+";
// let allowch="";
button.addEventListener("click",()=>
{
    let password="";
    let allowch="";
    let passlen=Number(length.value);
for(let check of checks) 
{
    if(check.checked)
    {
        if(check.id=="Uppercase")
        {
         allowch=allowch+uppercase;
        }
        else if(check.id=="Lowercase")
        {
        allowch=allowch+lowercase;
        }
       else if(check.id=="Number")
        {
        allowch=allowch+numbers;
        }
        else if(check.id=="SpecialCharacter")
        {
        allowch=allowch+symbols;
        }
    }
    else{
        finalpassword.innerText="Please Select Above Options";
        finalpassword.style.backgroundColor="lightred";
    }
}
  for(let i=0;i<passlen;i++)
  {
    let index=Math.random() * allowch.length;
    index=Math.floor(index);
    password=password+allowch[index];
   }
   finalpassword.innerText=password;
   finalpassword.style.backgroundColor="green";
   let text=finalpassword.innerText;
  

});
let copyBtn = document.querySelector("#copy");

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(finalpassword.innerText);
    alert("Password copied!");
    console.log(finalpassword.innerText);
});



