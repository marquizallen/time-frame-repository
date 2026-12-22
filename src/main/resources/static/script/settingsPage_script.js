console.log("SD");
/*----
USER DASHBOARD
------*/
var searchBar = document.getElementById('searchBarContainer');
var homeDivId = document.getElementById('homeDivId');
var settingsDivId = document.getElementById('settingsDivId');
var logOutDiv = document.getElementById('logOutDiv');
var blackout = document.getElementById('blackout');
homeDivId.addEventListener('click', function () {
    return window.location.href = "mainFeed";
});
settingsDivId.addEventListener('click', function () {
    return window.location.href = "settingsPage";
});
logOutDiv.addEventListener('click', function () {
    var logOutForm = document.getElementById('logoutForm');
    logOutForm.submit();
});
/*------------

Toggle Buttons

--------------*/
console.log("S");
console.log("Hi");
console.log("Ramil");
var changePasswordContainer = document.getElementById('changePasswordContainer');
var changeUsernameToggle = document.getElementById('changeUsernameToggle');
var changeEmailToggle = document.getElementById('changeEmailToggle');
var changePasswordToggle = document.getElementById('changePasswordToggleId');
var changeBioToggle = document.getElementById('changeBioToggle');
var changeBioContainer = document.getElementById('changeBioContainer');
var submitUserBtn = document.querySelector('.submitUsername');
var submitEmail = document.querySelector('.submitEmail');
var profilePicture = document.getElementById('profilePicture');
var profilePicSettings = document.querySelector('.profilePictureSettings');
var changeProfilePicBtn = document.getElementById('changeProfilePicId');
var deleteProfilePicBtn = document.getElementById('deletePicId');
submitUserBtn.classList.add("restricted");
submitEmail.classList.add("restricted");
profilePicture.addEventListener('click', function () {
    changeProfilePicBtn.classList.toggle("active", true);
    deleteProfilePicBtn.classList.toggle("active", true);
});
profilePicSettings.addEventListener('click', function () {
    changeProfilePicBtn.classList.toggle("active", true);
});
changeBioToggle.addEventListener('click', function () {
    var changeBioContainer = document.getElementById('changeBioContainer');
    changeBioContainer.classList.toggle("active");
    enterCurrentPassword.classList.remove("active");
    changePasswordToggle.classList.remove("hidden");
    changeUsernameContainer.classList.remove("active");
    changeEmailContainer.classList.remove("active");
});
changeUsernameToggle.addEventListener('click', function () {
    var changeUsernameContainer = document.getElementById('changeUsernameContainer');
    changeUsernameContainer.classList.toggle("active");
    changeEmailContainer.classList.remove("active");
    enterCurrentPassword.classList.remove("active");
    changePasswordToggle.classList.remove("hidden");
    changeBioContainer.classList.remove("active");
    if (changeUsernameContainer.classList.contains("active")) {
        submitUserBtn.classList.remove("restricted");
    }
    else {
        submitUserBtn.classList.add("restricted");
    }
});
changeEmailToggle.addEventListener('click', function () {
    var changeEmailContainer = document.getElementById('changeEmailContainer');
    changeEmailContainer.classList.toggle("active");
    changeUsernameContainer.classList.remove("active");
    enterCurrentPassword.classList.remove("active");
    changePasswordToggle.classList.remove("hidden");
    changeBioContainer.classList.remove("active");
    if (changeEmailContainer.classList.contains("active")) {
        submitEmail.classList.remove("restricted");
    }
    else {
        submitEmail.classList.add("restricted");
    }
});
changePasswordToggle.addEventListener('click', function () {
    var enterCurrentPassword = document.getElementById('enterCurrentPassword');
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
var thErrors = document.querySelector('.thError');
var changeUsernameContainer = document.getElementById('changeUsernameContainer');
var changeEmailContainer = document.getElementById('changeEmailContainer');
var enterCurrentPassword = document.getElementById('enterCurrentPassword');
function emailError() {
    var hasError = document.getElementById('emailMismatch') ||
        document.getElementById('emailExists') ||
        document.getElementById('emailIsNull');
    if (hasError) {
        changeEmailContainer.classList.add("active");
    }
    else {
        changeEmailContainer.classList.remove("active");
    }
}
function usernameError() {
    var hasError = document.getElementById("usernameIsNull") ||
        document.getElementById("usernameMismatch") ||
        document.getElementById("usernameAlreadyExists");
    if (hasError) {
        changeUsernameContainer.classList.add("active");
    }
    else {
        changeUsernameContainer.classList.remove("active");
    }
}
function currentPasswordError() {
    var hasError = document.getElementById('incorrectPassword');
    if (hasError) {
        enterCurrentPassword.classList.add("active");
        changePasswordToggle.classList.add("hidden");
    }
}
function updateDeleteButton() {
    var profilePicture = document.getElementById('profilePicture');
    var deletePicBtn = document.getElementById('deletePicId');
    deletePicBtn.classList.toggle('restricted', !profilePicture.getAttribute('src'));
}
document.addEventListener("DOMContentLoaded", function () {
    emailError();
    usernameError();
    currentPasswordError();
    isChangePasswordActive();
    restrictEmailButton();
    restrictUserButton();
    updateDeleteButton();
});
function isChangePasswordActive() {
    if (changePasswordContainer.classList.contains("form")) {
        changePasswordToggle.classList.add("hidden");
    }
}
function restrictUserButton() {
    var submitUserButton = document.getElementById('submitUserButton');
    if (!changeUsernameContainer.classList.contains("active")) {
        submitUserButton.disabled = true;
    }
    else {
        submitUserButton.classList.remove("restricted");
    }
}
function restrictEmailButton() {
    var submitEmail = document.querySelector('.submitEmail');
    if (!submitEmail)
        return;
    if (!changeEmailContainer.classList.contains("active")) {
        submitEmail.classList.add("restricted");
    }
    else {
        submitEmail.classList.remove("restricted");
    }
}
