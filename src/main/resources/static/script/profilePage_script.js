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
var _this = this;
var container = document.getElementById("postsContainer");
var contentClicked = document.getElementById("contentsClicked");
var contentModal = document.getElementById('contentsModal');
var interactionModal = document.getElementById('interactionModal');
var carousel = document.querySelector('.carousel');
var profilePage = document.getElementById("profilePageId");
var commentsSection = document.getElementById("commentsContainerId");
var commentId = document.getElementById('commentId');
var wrapper = document.getElementById("modalWrapperId");
var closeButton = document.getElementById("closeModal");
var interactions = document.getElementById("interactionModal");
var likersNumber = document.getElementById("likersNumber");
var likersId = document.getElementById("likersId");
var contentCaption = document.querySelector(".contentCaption");
var blackout = document.getElementById('blackout');
console.log("waon");
console.log("Affection");
console.log("Sss");
console.log("Led");
likersNumber.addEventListener("click", function (e) {
    likersId.classList.toggle("active");
    if (!contentCaption)
        return;
    if (likersId.classList.contains("active")) {
        commentsSection.classList.remove("active");
        commentId.classList.add("hide");
        contentCaption.classList.add("hide");
    }
    else {
        commentsSection.classList.add("active");
        commentId.classList.remove("hide");
        contentCaption.classList.remove("hide");
    }
});
container === null || container === void 0 ? void 0 : container.addEventListener("click", function (e) {
    var target = e.target;
    var content = target.closest(".contentsTest");
    if (content) {
        contentClicked.classList.toggle("active");
        content.classList.add("active");
        commentsSection === null || commentsSection === void 0 ? void 0 : commentsSection.classList.add("active");
        interactions.classList.toggle("active");
        blackout.classList.toggle("active");
        container.classList.add("restricted");
    }
    if (!content.classList.contains("active")) {
        blackout.classList.remove("active");
    }
    console.log(contentClicked);
    console.log(commentsSection);
    console.log(interactions);
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var carousel = target.closest('.carousel');
    if (!carousel)
        return;
    restrictCreateButtons();
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var closeBtn = target.closest(".closeModal");
    var contentsInside = target.closest(".contentsInside");
    if (!closeBtn)
        return;
    var content = target.closest(".contentsTest");
    contentClicked.classList.remove("active");
    commentsSection === null || commentsSection === void 0 ? void 0 : commentsSection.classList.remove("active");
    contentsInside.classList.add("hide");
    interactions.classList.remove("active");
    blackout.classList.remove("active");
    unrestrictCreateButtons();
    container.classList.remove("restricted");
    likersId.classList.remove("active");
});
/*
~~~~~~~~~
~~~ CONTENT CREATION and DRAFT SECTION FROM PROFILE
~~~~~~~~~
*/
var createStatus = document.getElementById('createStatus');
var createMedia = document.getElementById('createMedia');
var fileInput = document.getElementById('fileInput');
var statusPostContainer = document.getElementById('statusPostContainer');
var cancelButton = document.getElementById('cancelButton');
var showFinalizedButton = document.getElementById('showFinalizeContentId');
var finalizeContentContainer = document.getElementById('finalizeContentId');
var moreSection = document.getElementById('moreSection');
var moreCreateStatus = document.getElementById('moreCreateStatus');
var moreCreateMedia = document.getElementById('moreCreateMedia');
var moreStatusCancel = document.getElementById('moreStatusCancel');
var fullDraftContainer = document.querySelector('.draftContainerPositioning');
var moreStatusContainer = document.getElementById('moreStatusContainer');
var finalizeContainer = document.getElementById('finalizeContentId');
var draftContainer = document.getElementById('draftContainerId');
var isDraftContainerActive = draftContainer.classList.toggle("active");
var finalizeCancelBtn = document.getElementById('cancelButtonId');
var timeframeId = document.getElementById('timeframeId');
var bcadTimeframe = document.getElementById('bcadTimeframe');
var gregorianTimeframe = document.getElementById('gregorianTimeframe');
console.log("Merci!");
console.log("Thinking obo");
console.log("Baton Rouge");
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
}
createStatus.addEventListener("click", function () {
    statusPostContainer.classList.add("active");
    if (statusPostContainer.classList.contains("active")) {
        container.classList.add("restricted");
        contentClicked.classList.remove("active");
        interactionModal.classList.remove("active");
        blackout.classList.add("active");
        restrictCreateButtons();
    }
});
createMedia.addEventListener("click", function () {
    contentClicked.classList.remove("active");
    interactionModal.classList.remove("active");
    fileInput.click();
});
cancelButton.addEventListener("click", function () {
    statusPostContainer.classList.remove("active");
    container.classList.remove("restricted");
    blackout.classList.remove("active");
    unrestrictCreateButtons();
});
moreCreateStatus.addEventListener('click', function () {
    moreStatusContainer.classList.add("active");
    fullDraftContainer.classList.add("hide");
});
moreCreateMedia.addEventListener("click", function () {
    fileInput.click();
});
moreStatusCancel.addEventListener('click', function () {
    fullDraftContainer.classList.remove("hide");
    moreStatusContainer.classList.remove("active");
});
showFinalizedButton.addEventListener('click', function () {
    finalizeContentContainer.classList.toggle('active');
    moreSection.classList.add("hide");
});
finalizeCancelBtn.addEventListener('click', function () {
    console.log("My huuurt");
    moreSection.classList.remove("hide");
    finalizeContentContainer.classList.remove('active');
});
if (draftContainer.classList.contains("active")) {
    moreSection.classList.add("active");
}
else {
    moreSection.classList.remove("active");
}
/*
FOLLOWERS CONTAINERS/UIs LISTENERS
~~~~~~~~~~~~~~~~~~~~
~~~~~~~~~~~~~~~~~~~~~~~~~~~~
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
*/
var followingLabel = document.querySelector('.followingLabel');
var followerLabel = document.querySelector('.followerLabel');
var followersContainer = document.getElementById("userFollowersId");
var followingContainer = document.getElementById("userFollowingId");
var followingModal = document.getElementById("followingModal");
var fullFollowModal = document.getElementById('fullFollowModal');
var followerBtn = document.getElementById('followerBtn');
var followingBtn = document.getElementById('followingBtn');
var closeFollow = document.getElementById('closeFollowBtn');
closeFollow.addEventListener("click", function () { return __awaiter(_this, void 0, void 0, function () {
    return __generator(this, function (_a) {
        closeFollowing();
        return [2 /*return*/];
    });
}); });
followingLabel === null || followingLabel === void 0 ? void 0 : followingLabel.addEventListener("click", function () {
    fullFollowModal.classList.add("active");
    followerBtn.classList.remove("active");
    followersContainer.classList.remove("active");
    showFollowing();
});
followerLabel === null || followerLabel === void 0 ? void 0 : followerLabel.addEventListener("click", function () {
    fullFollowModal.classList.add("active");
    followingBtn.classList.remove("active");
    followingContainer.classList.remove("active");
    showFollowers();
});
followingBtn.addEventListener("click", function (e) {
    if (followingBtn.classList.contains("active")) {
        e.stopPropagation();
    }
    else {
        showFollowing();
        followerBtn.classList.remove("active");
        followersContainer.classList.remove("active");
    }
});
followerBtn.addEventListener("click", function (e) {
    if (followerBtn.classList.contains("active")) {
        e.stopPropagation();
    }
    else {
        showFollowers();
        followingBtn.classList.remove("active");
        followingContainer.classList.remove("active");
    }
});
/*
=======================================
=	D	A	S	H	B	O	A	R	D =
=======================================
*/
var homeButton = document.getElementById('homeButton');
var searchButton = document.getElementById('searchButton');
var editProfile = document.getElementById("editProfile");
var logoutButton = document.getElementById('logoutButton');
var searchBar = document.getElementById('searchBarContainer');
homeButton.addEventListener("click", function () {
    console.log("Home");
    return window.location.href = "/mainFeed";
});
editProfile.addEventListener("click", function () {
    return window.location.href = "/settingsPage";
});
searchButton.addEventListener("click", function () {
    var isActive = searchBar.classList.toggle('active');
    if (isActive) {
        container.classList.add("restricted");
    }
    else {
        container.classList.remove("restricted");
    }
});
/*
----------------------------------------
---F	U	N	C	T	I	O	N	S---
----------------------------------------
*/
function closeFollowing() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            fullFollowModal.classList.remove("active");
            container.classList.remove("restricted");
            unrestrictCreateButtons();
            return [2 /*return*/];
        });
    });
}
function showFollowers() {
    followerBtn.classList.add("active");
    followersContainer.classList.add("active");
    followingModal.classList.add("active");
    container.classList.add("restricted");
    restrictCreateButtons();
}
function showFollowing() {
    followingBtn.classList.add("active");
    followingContainer.classList.add("active");
    followingModal.classList.add("active");
    container.classList.add("restricted");
    restrictCreateButtons();
}
function toggleFinalizeContent() {
    finalizeContainer.classList.add("active");
    moreSection.classList.remove("active");
}
/*
----
---OTHER FUNCTIONS and CODES FOR MORE INTERACTIVITY
----
*/
var createBtns = document.querySelectorAll('.createBtn');
function restrictCreateButtons() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            createBtns.forEach(function (createBtn) {
                createBtn.classList.add("restricted");
            });
            return [2 /*return*/];
        });
    });
}
function unrestrictCreateButtons() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            createBtns.forEach(function (createBtn) {
                createBtn.classList.remove("restricted");
            });
            return [2 /*return*/];
        });
    });
}
var commentInput = document.getElementById('commentInputId');
var submitCommentBtn = document.getElementById('submitCommentId');
commentInput.addEventListener("input", function () {
    if (commentInput.value.trim() === "") {
        submitCommentBtn.classList.toggle("restricted", true);
    }
    else {
        submitCommentBtn.classList.toggle("restricted", false);
    }
});
console.log("Wao");
console.log("sss");
console.log("We ahh the worl");
/*
--------------------------------------------------------------
---DOCUMENT LISTENERS (FOR DYNAMICALLY GENERATED DIVS)------===
--------------------------------------------------------------
*/
document.addEventListener("click", function (e) {
    var target = e.target;
    var commentUsername = target.closest('#commentUsername');
    var usersUsername = document.getElementById('usernameProfile');
    if (commentUsername) {
        var commentUser = commentUsername.innerText;
        var usersUser = usersUsername.innerText;
        if (commentUser === usersUser) {
            return window.location.href = "/profile";
        }
        else {
            return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(commentUser));
        }
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var followerUsername = target.closest('.followerUsername');
    if (followerUsername) {
        var followerUser = followerUsername.innerText;
        return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(followerUser));
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var followingUsername = target.closest(".followingUsername");
    if (followingUsername) {
        var followingUser = followingUsername.innerText;
        return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(followingUser));
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var likerUsername = target.closest('.likerUsername');
    var usersUsername = document.getElementById('usernameProfile');
    if (likerUsername) {
        var likerUser = likerUsername.innerText;
        var usersUser = usersUsername.innerText;
        if (likerUser === usersUser) {
            return window.location.href = "/profile";
        }
        else {
            return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(likerUser));
        }
    }
});
