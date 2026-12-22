var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var mainFeed = document.getElementById('mainFeedContainer');
var toggleBtn = document.getElementById('toggleBtn');
var menuSelection = document.getElementById('menuSelection');
var statusPost = document.getElementById('statusPost');
var statusPostContainer = document.getElementById('statusPostContainer');
var statusTextArea = document.getElementById('statusInput');
var postButton = document.getElementById('postButton');
var feedCells = document.querySelectorAll('.feedCell');
var cancelButton = document.getElementById('cancelButton');
var commentsTestId = document.getElementById('commentsTestId');
var postCommentButton = document.getElementById('commentButton');
var showComments = document.querySelectorAll('.showCommentsButton');
var commentsContainer = document.querySelector('.commentsContainer');
var postCommentContainer = document.getElementById('commentPostContainer');
var submitCommentButton = document.querySelector('.submitCommentButton');
var searchBar = document.getElementById('searchBarContainer');
var mediaPost = document.getElementById('mediaPost');
var fileInput = document.getElementById('fileInput');
var contentMenuSelection = document.getElementById('contentMenuSelection');
var createNewContent = document.getElementById('createNewContent');
var createStatus = document.getElementById('createStatus');
var createBtns = document.querySelectorAll('.createBtn');
var createMedia = document.getElementById('createMedia');
var closeTheMenu = document.getElementById('closeMenuSelection');
var cancelDraft = document.getElementById('cancelDraft');
var draftContainer = document.getElementById('draftContainerId');
var finalizeContent = document.getElementById('finalizeContentId');
var moreOptsSection = document.getElementById('moreSection');
var showFinalizedButton = document.getElementById('showFinalizeContentId');
var finalizeContentContainer = document.getElementById('finalizeContentId');
var finalizeCancelBtn = document.getElementById('cancelButtonId');
var commentSection = document.querySelectorAll('.commentSection');
var moreSection = document.getElementById('moreSection');
var moreCreateStatus = document.getElementById('moreCreateStatus');
var moreCreateMedia = document.getElementById('moreCreateMedia');
var moreStatusCancel = document.getElementById('moreStatusCancel');
var fullDraftContainer = document.querySelector('.draftContainerPositioning');
var moreStatusContainer = document.getElementById('moreStatusContainer');
var timeframeId = document.getElementById('timeframeId');
var bcadTimeframe = document.getElementById('bcadTimeframe');
var gregorianTimeframe = document.getElementById('gregorianTimeframe');
var isDraftContainerActive = draftContainer.classList.toggle("active");
var draftPost = document.querySelectorAll('.draftPost');
var homeButton = document.getElementById('homeLogo');
var settingsButton = document.getElementById('settingsLogo');
var searchButton = document.getElementById('searchLogo');
var logoutDiv = document.getElementById('logOutLogo');
var logoutForm = document.getElementById('logoutForm');
var allNavButtons = document.querySelectorAll('.innerContents');
console.log("Sad");
console.log("Clicky");
console.log("Sddd");
if (isDraftContainerActive) {
    moreSection.classList.add("active");
}
else {
    moreSection.classList.remove("active");
}
if (!draftContainer.classList.contains("hide")) {
    console.log("Not Hidden");
}
else {
    console.log("Hidden");
    createBtns.forEach(function (createBtn) {
        createBtn.classList.remove("restricted");
    });
}
function blurTheFeed() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            feedCells.forEach(function (cell) {
                cell.classList.add('blurred');
            });
            return [2 /*return*/];
        });
    });
}
function unblurTheFeed() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            feedCells.forEach(function (cell) {
                cell.classList.remove('blurred');
            });
            return [2 /*return*/];
        });
    });
}
homeButton.addEventListener("click", function () {
    return window.location.href = "/mainFeed";
});
settingsButton.addEventListener("click", function () {
    return window.location.href = "/settingsPage";
});
logoutDiv.addEventListener("click", function () {
    logoutForm.submit();
});
function redirectToProfile() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, window.location.href = "/profilePage"];
        });
    });
}
/*
finalizeCancelBtn.addEventListener('click', ()=> {
    finalizeContent.classList.remove('active');
});
*/
moreCreateStatus.addEventListener('click', function () {
    moreStatusContainer.classList.add("active");
    fullDraftContainer.classList.add("hide");
});
moreStatusCancel.addEventListener('click', function () {
    fullDraftContainer.classList.remove("hide");
    moreStatusContainer.classList.remove("active");
});
moreCreateMedia.addEventListener('click', function () {
    fileInput.click();
});
/*
addNewContentButton.addEventListener('click', ()=> {
    const isActive = addNewContentButton.classList.toggle('active');
    console.log("daf");
    if(isActive) {
        draftContainer.classList.add('hide');
        contentMenuSelection.classList.add('active');
    } else {
        draftContainer.classList.remove('active');
        contentMenuSelection.classList.remove('active');
    }
});

createNewContent.addEventListener('click', () => {
    contentMenuSelection.classList.add('active');
    blurTheFeed();
});
*/
createStatus.addEventListener('click', function () {
    console.log("Create status");
    statusPostContainer.classList.toggle("active");
    if (statusPostContainer.classList.contains("active")) {
        allNavButtons.forEach(function (navButton) {
            navButton.classList.add('restricted');
        });
        createBtns.forEach(function (createBtn) {
            createBtn.classList.add('restricted');
        });
        blurTheFeed();
    }
    else {
        allNavButtons.forEach(function (navButton) {
            navButton.classList.remove('restricted');
        });
        unblurTheFeed();
    }
});
cancelButton === null || cancelButton === void 0 ? void 0 : cancelButton.addEventListener('click', function () {
    console.log("Check");
    statusPostContainer.classList.remove('active');
    allNavButtons.forEach(function (navButton) {
        navButton.classList.remove('restricted');
    });
    createBtns.forEach(function (createBtn) {
        createBtn.classList.remove("restricted");
    });
    unblurTheFeed();
});
createMedia.addEventListener('click', function () {
    var isActive = createMedia.classList.toggle('active');
    fileInput.click();
});
cancelDraft.addEventListener('click', function () {
    createBtns.forEach(function (createBtn) {
        createBtn.classList.remove("restricted");
    });
});
/*
toggleBtn.addEventListener('click', () => {
    const isActive = toggleBtn.classList.toggle('active');
    menuSelection.classList.toggle('active', isActive);
    toggleBtn.setAttribute('aria-expanded', isActive.toString());

    if(!isActive){
        statusPost.classList.remove('active');
        statusPostContainer.classList.remove('active');
        statusPost.setAttribute('aria-expanded', 'false');

    }
 });

closeTheMenu.addEventListener('click', ()=> {
    contentMenuSelection.classList.remove('active');
    addNewContentButton.classList.remove('active');
    draftContainer.classList.remove('hide');
    unblurTheFeed();
    
});

*/
showFinalizedButton.addEventListener('click', function () {
    console.log("Finalize!");
    finalizeContentContainer.classList.toggle('active');
    moreSection.classList.add('hide');
});
finalizeCancelBtn.addEventListener('click', function () {
    console.log("My huuurt");
    moreSection.classList.remove('hide');
    finalizeContentContainer.classList.remove('active');
});
/*
statusPost.addEventListener('click', () => {
    const isActive = statusPost.classList.toggle('active');
    statusPostContainer.classList.toggle('active', isActive);
    statusPost.setAttribute('aria-expanded', isActive.toString());

});


postButton.addEventListener('click', ()=> {
    statusPost.classList.remove('active');
    statusPostContainer.classList.remove('active');
    statusPost.setAttribute('aria-expanded', 'false');

    feedCells.forEach((cell) => {
        cell.classList.remove('blurred');
    })
    
});



searchButton.addEventListener('click', ()=> {
    const isActive = searchBar.classList.toggle('active');

    if(isActive){
        feedCells.forEach((cells) => {
            cells.classList.add('blurred');
        });
    } else {
        searchBar.classList.remove('active');
        feedCells.forEach((cells) => {
            cells.classList.remove('blurred');
        });

    }
    
});

/*
document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    
    
    
    if (target.classList.contains("commentsButton")) {
        
    
    

        const parent = target.closest(".postContainer"); // wrapper div
        const commentSection = parent?.querySelector(".commentSection") as HTMLDivElement;
        commentSection?.classList.add("active");
        
    }
});
*/
document.addEventListener("click", function (e) {
    var target = e.target;
    var postId = Number(target.dataset.postId);
    var likesNumber = document.getElementById("likesNumber-".concat(postId));
    if (target.classList.contains("closeLikerWindow")) {
        var likerWindow = target.closest(".likerWindow");
        likerWindow === null || likerWindow === void 0 ? void 0 : likerWindow.classList.remove("active");
    }
    else {
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var commentSection = target.closest(".commentsSection");
    var commentsButton = target.closest(".commentsButton");
    console.log("Comments Button: CHECK!");
    if (!commentsButton)
        return;
    commentSection.classList.add("active");
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var usernamePost = target.closest('.usernamePost');
    var username = document.querySelector('.username');
    var usernameDash = username.innerText;
    var usernameFromPost = usernamePost.innerText;
    if (usernameDash === usernameFromPost) {
        return window.location.href = "/profile";
    }
    else {
        return window.location.href =
            "/otherProfile?username=".concat(encodeURIComponent(usernameFromPost));
    }
});
document.addEventListener("input", function (e) {
    var target = e.target;
    var commentInput = target.closest(".commentInput");
    if (!commentInput)
        return;
    var comment = commentInput.closest(".createComment");
    if (!comment)
        return;
    var submitCommentBtn = comment.querySelector(".submitCommentButton");
    if (!submitCommentBtn)
        return;
    submitCommentBtn.classList.toggle("restricted", commentInput.value.trim() === "");
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var commentUsername = target.closest('.commentUsername');
    if (!commentUsername)
        return;
    var usernameId = document.getElementById('usernameId');
    if (!usernameId)
        return;
    var username = commentUsername.innerText.trim();
    if (username === usernameId.innerText.trim()) {
        window.location.href = "/profile";
    }
    else {
        window.location.href = "/otherProfile?username=".concat(encodeURIComponent(username));
    }
});
/*
mediaPost.addEventListener('click', (event: MouseEvent) => {
    event.preventDefault();
    console.log("Media Post, check!");
    fileInput.click();
});
*/
