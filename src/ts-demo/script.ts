const button = document.getElementById('signInButton');
const loadRegister = document.getElementById("signUpLink");
const mainContainer = document.querySelector("#mainContainer");


button?.addEventListener('click', () => {
    alert('Hello Zaddy');
});

loadRegister?.addEventListener("click", async () => {
    const res = await fetch("signUpPage.html");
    const html = await res.text();
  
    mainContainer!.innerHTML = html;
  });