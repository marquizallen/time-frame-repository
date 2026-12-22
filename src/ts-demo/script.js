"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const button = document.getElementById('signInButton');
const loadRegister = document.getElementById("signUpLink");
const mainContainer = document.querySelector("#mainContainer");
button === null || button === void 0 ? void 0 : button.addEventListener('click', () => {
    alert('Hello Zaddy');
});
loadRegister === null || loadRegister === void 0 ? void 0 : loadRegister.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield fetch("signUpPage.html");
    const html = yield res.text();
    mainContainer.innerHTML = html;
}));
