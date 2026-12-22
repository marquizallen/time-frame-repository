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
var contentsContainer = document.getElementById('postsContainer');
var contentClicked = document.getElementById("contentsClicked");
var commentsSection = document.getElementById("commentsContainerId");
var interactions = document.getElementById("interactionModal");
var commentId = document.getElementById('commentId');
var likersNumber = document.getElementById("likersNumber");
var likersId = document.getElementById("likersId");
var contentCaption = document.querySelector(".contentCaption");
var blackout = document.getElementById('blackout');
console.log("Kristi");
console.log("Soulmate");
console.log("Sadf");
console.log("He");
console.log("Eds");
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
=========================================
=	S	H	O	R	T	C	U	T	S = =
=========================================

*/
var homeButton = document.getElementById('homeButton');
var searchButton = document.getElementById('searchButton');
var searchBar = document.getElementById('searchBarContainer');
homeButton.addEventListener("click", function () {
    return window.location.href = "/mainFeed";
});
searchButton.addEventListener("click", function () {
    var isActive = searchBar.classList.toggle('active');
    if (isActive) {
        contentsContainer.classList.add("restricted");
    }
    else {
        contentsContainer.classList.remove("restricted");
    }
});
// Some functions //
function closeFollowing() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            fullFollowModal.classList.remove("active");
            followersContainer.classList.remove("active");
            followingContainer.classList.remove("active");
            followingModal.classList.remove("active");
            contentsContainer.classList.remove("restricted");
            return [2 /*return*/];
        });
    });
}
function showFollowers() {
    followerBtn.classList.add("active");
    followersContainer.classList.add("active");
    followingModal.classList.add("active");
    contentsContainer.classList.add("restricted");
}
function showFollowing() {
    followingBtn.classList.add("active");
    followingContainer.classList.add("active");
    followingModal.classList.add("active");
    contentsContainer.classList.add("restricted");
}
/**
 *==========================================================
 *DOCUMENT EVENT LISTENERS FOR DYNAMICALLY GENERATED ELEMENTS
 *==========================================================
 */
document.addEventListener("click", function (e) {
    var target = e.target;
    var content = target.closest(".item");
    if (content) {
        contentClicked.classList.toggle("active");
        content.classList.add("active");
        commentsSection === null || commentsSection === void 0 ? void 0 : commentsSection.classList.add("active");
        interactions.classList.toggle("active");
        contentsContainer.classList.toggle("restricted", true);
        blackout.classList.toggle("active", true);
    }
    console.log(contentClicked);
    console.log(commentsSection);
    console.log(interactions);
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var closeBtn = target.closest(".closeModal");
    var contentsInside = target.closest(".contentsInside");
    if (!closeBtn)
        return;
    contentClicked.classList.remove("active");
    commentsSection === null || commentsSection === void 0 ? void 0 : commentsSection.classList.remove("active");
    contentsInside.classList.add("hide");
    interactions.classList.remove("active");
    contentsContainer.classList.toggle("restricted", false);
    blackout.classList.toggle("active", false);
    likersId.classList.remove("active");
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var followerUser = target.closest(".followerUsername");
    var currentUser = document.getElementById("currentUser");
    if (followerUser) {
        var follower = followerUser.innerText;
        var current = currentUser.innerText;
        if (follower === current) {
            return window.location.href = "/profile";
        }
        else {
            return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(follower));
        }
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var followingUser = target.closest(".followingUsername");
    var currentUser = document.getElementById("currentUser");
    if (followingUser) {
        var following = followingUser.innerText;
        var current = currentUser.innerText;
        if (following === current) {
            return window.location.href = "/profile";
        }
        else {
            return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(following));
        }
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var userComment = target.closest('.userComment');
    var currentUser = document.getElementById("currentUser");
    if (userComment) {
        var commentUsername = userComment.innerText;
        var current = currentUser.innerText;
        if (commentUsername === current) {
            return window.location.href = "/profile";
        }
        else {
            return window.location.href = "/otherProfile?username=".concat(encodeURIComponent(commentUsername));
        }
    }
});
document.addEventListener("click", function (e) {
    var target = e.target;
    var likerUsername = target.closest('.likerUsername');
    var usersUsername = document.getElementById('currentUser');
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
// EVENT LISTENERS FOR MORE INTERACTIVITY //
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
