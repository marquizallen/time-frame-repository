

console.log("SD");

/*----
USER DASHBOARD 
------*/ 
const searchBar = document.getElementById('searchBarContainer') as HTMLDivElement;

const homeDivId = document.getElementById('homeDivId') as HTMLDivElement;
const settingsDivId = document.getElementById('settingsDivId') as HTMLDivElement;
const logOutDiv = document.getElementById('logOutDiv') as HTMLDivElement;

const blackout = document.getElementById('blackout') as HTMLDivElement;

homeDivId.addEventListener('click', ()=>{
	return window.location.href = "mainFeed";
	
});


settingsDivId.addEventListener('click', ()=>{
	return window.location.href ="settingsPage";
});

logOutDiv.addEventListener('click', ()=>{
	const logOutForm = document.getElementById('logoutForm') as HTMLFormElement;
	logOutForm.submit();
	
});


/*------------

Toggle Buttons

--------------*/ 
console.log("S");
console.log("Hi");
console.log("Ramil");


const changePasswordContainer = document.getElementById('changePasswordContainer') as HTMLFormElement;

const changeUsernameToggle = document.getElementById('changeUsernameToggle') as HTMLButtonElement;
const changeEmailToggle = document.getElementById('changeEmailToggle') as HTMLButtonElement;
const changePasswordToggle = document.getElementById('changePasswordToggleId') as HTMLButtonElement;
const changeBioToggle = document.getElementById('changeBioToggle') as HTMLButtonElement;
const changeBioContainer = document.getElementById('changeBioContainer') as HTMLDivElement;

const submitUserBtn = document.querySelector('.submitUsername') as HTMLButtonElement;
const submitEmail = document.querySelector('.submitEmail') as HTMLButtonElement;

const profilePicture = document.getElementById('profilePicture') as HTMLImageElement;
const profilePicSettings = document.querySelector('.profilePictureSettings') as HTMLDivElement;
const changeProfilePicBtn = document.getElementById('changeProfilePicId') as HTMLButtonElement;
const deleteProfilePicBtn = document.getElementById('deletePicId') as HTMLButtonElement;


submitUserBtn.classList.add("restricted");
submitEmail.classList.add("restricted");

profilePicture.addEventListener('click', ()=>{
	changeProfilePicBtn.classList.toggle("active", true);
	deleteProfilePicBtn.classList.toggle("active", true);
	
});
profilePicSettings.addEventListener('click',()=>{
	changeProfilePicBtn.classList.toggle("active", true);
	
});


changeBioToggle.addEventListener('click', ()=>{
	const changeBioContainer = document.getElementById('changeBioContainer') as HTMLDivElement;
	changeBioContainer.classList.toggle("active");
	enterCurrentPassword.classList.remove("active");
	changePasswordToggle.classList.remove("hidden");
	changeUsernameContainer.classList.remove("active");
	changeEmailContainer.classList.remove("active");
	

	
});

changeUsernameToggle.addEventListener('click', ()=>{
	const changeUsernameContainer = document.getElementById('changeUsernameContainer') as HTMLFormElement;
	changeUsernameContainer.classList.toggle("active");
	changeEmailContainer.classList.remove("active");
	enterCurrentPassword.classList.remove("active");
	changePasswordToggle.classList.remove("hidden");
	changeBioContainer.classList.remove("active");
	
	if(changeUsernameContainer.classList.contains("active")) {
		submitUserBtn.classList.remove("restricted");
	} else {
		submitUserBtn.classList.add("restricted");
	}

	
});

changeEmailToggle.addEventListener('click', ()=>{
	const changeEmailContainer = document.getElementById('changeEmailContainer') as HTMLFormElement;
	changeEmailContainer.classList.toggle("active");
	changeUsernameContainer.classList.remove("active");
	enterCurrentPassword.classList.remove("active");
	changePasswordToggle.classList.remove("hidden");
	changeBioContainer.classList.remove("active");
	
	if(changeEmailContainer.classList.contains("active")) {
		submitEmail.classList.remove("restricted");
	} else {
		submitEmail.classList.add("restricted");
	}
});

changePasswordToggle.addEventListener('click', ()=>{
	const enterCurrentPassword = document.getElementById('enterCurrentPassword') as HTMLFormElement;
	changePasswordToggle.classList.add("hidden");
	enterCurrentPassword.classList.add("active");
	changeUsernameContainer.classList.remove("active");
	changeEmailContainer.classList.remove("active");
	changeBioContainer.classList.remove("active");
});

/* 
TH Error Checkers:
To keep the containers active if there are any errors

*/

const thErrors = document.querySelector('.thError') as HTMLParagraphElement;
const changeUsernameContainer = document.getElementById('changeUsernameContainer') as HTMLFormElement;
const changeEmailContainer = document.getElementById('changeEmailContainer') as HTMLFormElement;
const enterCurrentPassword = document.getElementById('enterCurrentPassword') as HTMLFormElement;


function emailError(){
	const hasError = 
	document.getElementById('emailMismatch') || 
	document.getElementById('emailExists') || 
	document.getElementById('emailIsNull');
	
	if(hasError) {
		changeEmailContainer.classList.add("active");
	} else {
		changeEmailContainer.classList.remove("active");
	}
	
}

function usernameError() {
    const hasError =
        document.getElementById("usernameIsNull") ||
        document.getElementById("usernameMismatch") ||
        document.getElementById("usernameAlreadyExists");

    if (hasError) {
        changeUsernameContainer.classList.add("active");
    } else {
        changeUsernameContainer.classList.remove("active");
    }
}
function currentPasswordError() {
	const hasError = document.getElementById('incorrectPassword');
	
	if(hasError) {
		enterCurrentPassword.classList.add("active");
		changePasswordToggle.classList.add("hidden");
	}
	
}

function updateDeleteButton() {
    const profilePicture = document.getElementById('profilePicture') as HTMLImageElement;
    const deletePicBtn = document.getElementById('deletePicId') as HTMLButtonElement;

    deletePicBtn.classList.toggle(
        'restricted',
        !profilePicture.getAttribute('src')
    );
}

document.addEventListener("DOMContentLoaded", ()=>{
	emailError();
	usernameError();
	currentPasswordError();
	isChangePasswordActive();
	
	restrictEmailButton();
	restrictUserButton();
	updateDeleteButton();
	
	
});


function isChangePasswordActive() {
	if(changePasswordContainer.classList.contains("form")) {
		changePasswordToggle.classList.add("hidden");
	}
}

function restrictUserButton(){
	const submitUserButton = document.getElementById('submitUserButton') as HTMLButtonElement;
	
	
	if(!changeUsernameContainer.classList.contains("active")) {
		submitUserButton.disabled = true;
		
		
	} else {
		submitUserButton.classList.remove("restricted");
	}
	
}
function restrictEmailButton(){
	const submitEmail = document.querySelector('.submitEmail');
	if(!submitEmail) return;
	
	if(!changeEmailContainer.classList.contains("active")){
		submitEmail.classList.add("restricted");
	} else {
		submitEmail.classList.remove("restricted");
	}
}





