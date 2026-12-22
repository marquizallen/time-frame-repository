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
console.log("Kristi");
console.log("Maybe");
console.log("Da");
console.log("Da");
console.log("sss");
var params = new URLSearchParams(window.location.search);
var username = params.get("username");
var currentProfile = null;
var token = document.querySelector('meta[name="_csrf"]').content;
var header = document.querySelector('meta[name="_csrf_header"]').content;
/*
async function fetchProfile(username: string): Promise<UserProfile> {
    const res = await fetch(`/api/users/${username}`, {credentials: 'same-origin'});
    if (!res.ok) {
        throw new Error("User not found: " + res.status);
    }
    const data = await res.json();
    console.log("Fetched profile data: ", data);
    return data;
}
*/
function loadContents() {
    return __awaiter(this, void 0, void 0, function () {
        var params, username, res, posts, container;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    params = new URLSearchParams(window.location.search);
                    username = params.get("username");
                    if (!username) {
                        console.log("Username not found");
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, fetch("/api/otherUserContents?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    posts = _a.sent();
                    if (posts.length === 0) {
                        container = document.getElementById("postsContainer");
                        console.log("Nothing to be seen!");
                        container.innerHTML = "\n\t\t\t\t<div id=\"emptyMessageContainer\">\t\t\t\t\n\t\t\t\t<h1 id=\"emptyLogo\">\uF04B</h1>\n\t\t        <p class=\"empty-message\">No contents to be shown.</p>\n\t\t\t\t</div>\t\n\t\t        ";
                        return [2 /*return*/];
                    }
                    console.log(posts);
                    renderPosts(posts);
                    return [2 /*return*/];
            }
        });
    });
}
function renderPosts(posts) {
    var _this = this;
    var container = document.getElementById("postsContainer");
    var likeButton = document.getElementById('likeButtonId');
    var likersNumber = document.getElementById('likersNumber');
    if (!container)
        return;
    container.innerHTML = "";
    posts.forEach(function (post) {
        var _a, _b, _c, _d;
        var date = (_b = (_a = post.contents) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.date;
        var time = (_d = (_c = post.contents) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.time;
        var formattedDate = new Date(date).toLocaleDateString();
        var formattedTime = time
            ? new Date(time).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            })
            : "";
        var div = document.createElement("div");
        div.className = "contentsTest";
        div.id = "contentsTest-".concat(post.postId);
        div.dataset.postId = String(post.postId);
        likeButton.dataset.postId = String(post.postId);
        likersNumber.dataset.postId = String(post.postId);
        div.innerHTML = "\n            <div class=\"carousel\">\n\t\t\t<p class=\"dateTimeValue\">".concat(formattedDate, "</p>\n\t\t\t<p class=\"dateTimeValue\">").concat(formattedTime, "</p>\n                ").concat(post.contents.map(function (c) {
            if (c.contentType === "TEXT") {
                return "<div class=\"item\" id='item-".concat(post.postId, "' data-post-id=\"").concat(post.postId, "\">").concat(c.values, "</div>");
            }
            if (c.contentType === "IMAGE") {
                return "\n                            <div class=\"item\" id='item-".concat(post.postId, "' data-post-id=\"").concat(post.postId, "\">\n                                <img src=\"").concat(c.values, "\" />\n                            </div>\n                        ");
            }
            return '';
        }).join(''), "\n            </div> \n        ");
        container.appendChild(div);
        div.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
            var postId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.log('clicked');
                        postId = Number(div.dataset.postId);
                        loadLikes(postId);
                        return [4 /*yield*/, loadComments(postId)];
                    case 1:
                        _a.sent();
                        console.log(post);
                        clickedPost(post);
                        return [4 /*yield*/, renderPostCaption(post.postId)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); });
        // ------------------------
        // CAROUSEL LOGIC
        // ------------------------
        // Fade carousel logic
        var items = div.querySelectorAll(".item");
        console.log("items:", items.length);
        var current = 0;
        var interval;
        // 🔥 force first slide visible immediately
        if (items.length > 0) {
            items.forEach(function (i) { return i.classList.remove("active"); });
            items[0].classList.add("active");
        }
        div.addEventListener("mouseenter", function () {
            interval = window.setInterval(function () {
                items[current].classList.remove("active");
                current = (current + 1) % items.length;
                items[current].classList.add("active");
            }, 1500);
        });
        div.addEventListener("mouseleave", function () {
            clearInterval(interval);
            current = 0;
            items.forEach(function (i) { return i.classList.remove("active"); });
            if (items.length > 0) {
                items[0].classList.add("active");
            }
        });
        console.log("Code 123: " + post.contents);
    });
}
;
function clickedPost(post) {
    var container = document.getElementById("contentsClicked");
    if (!container)
        return;
    container.innerHTML = "";
    var div = document.createElement("div");
    div.className = "contentsInside";
    div.dataset.postId = String(post.postId);
    div.innerHTML = "\n\t<button id=\"closeModal\" class=\"closeModal\"> X </button>\n\t    <div class=\"modalCarousel\">\n\t        <div class=\"modalViewport\">\n\t            <div class=\"modalTrack\">\n\t                ".concat(post.contents.map(function (c) {
        if (c.contentType === "TEXT") {
            return "\n\t                            <div class=\"modalSlide\">\n\t                                <div class=\"modalText\">\n\t                                    ".concat(c.values, "\n\t                                </div>\n\t                            </div>\n\t                        ");
        }
        if (c.contentType === "IMAGE") {
            return "\n\t                            <div class=\"modalSlide\">\n\t                                <img src=\"".concat(c.values, "\" />\n\t                            </div>\n\t                        ");
        }
        return '';
    }).join(''), "\n\t            </div>\n\t        </div>\n\t\t\t\n\t\t\t\n\t\t\t<button class=\"modalBtn prev\">\u276E</button>\n\t        <button class=\"modalBtn next\">\u276F</button>\n\t    </div>\n\t");
    container.appendChild(div);
    var carousel = div.querySelector(".modalCarousel");
    if (!carousel)
        return;
    var track = carousel.querySelector(".modalTrack");
    var slides = carousel.querySelectorAll(".modalSlide");
    var prevBtn = carousel.querySelector(".modalBtn.prev");
    var nextBtn = carousel.querySelector(".modalBtn.next");
    if (!track || !prevBtn || !nextBtn || slides.length === 0)
        return;
    var current = 0;
    function updateModalCarousel() {
        track.style.transform = "translateX(-".concat(current * 100, "%)");
    }
    nextBtn.addEventListener("click", function () {
        current = (current + 1) % slides.length;
        updateModalCarousel();
    });
    prevBtn.addEventListener("click", function () {
        current = (current - 1 + slides.length) % slides.length;
        updateModalCarousel();
    });
    console.log("Code: " + post.contents);
    updateModalCarousel();
}
function showSlide(items, index) {
    items.forEach(function (item, i) {
        item.classList.toggle("active", i === index);
    });
}
function isFollowing() {
    return __awaiter(this, void 0, void 0, function () {
        var usernameProfile, followButton, username, res, response, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    usernameProfile = document.getElementById('usernameProfile');
                    followButton = document.querySelector('.followButton');
                    username = usernameProfile.innerText;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, fetch("/api/isFollowing?username=".concat(encodeURIComponent(username)))];
                case 2:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 3:
                    response = _a.sent();
                    followButton.classList.toggle("active", response.followedByCurrentUser);
                    console.log("Response: " + response);
                    console.log("Is following: " + res);
                    if (followButton.classList.contains("active")) {
                        followButton.innerText = "Following";
                    }
                    else {
                        followButton.innerText = "Follow";
                    }
                    return [3 /*break*/, 5];
                case 4:
                    err_1 = _a.sent();
                    console.log(err_1);
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
}
isFollowing();
function loadContentsWhenClicked(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, posts, post, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, fetch('/api/otherUserContents')];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    posts = _a.sent();
                    console.log("API response:", posts);
                    post = posts.find(function (p) { return p.postId === postId; });
                    if (!post) {
                        console.warn("Post not found:", postId);
                        return [2 /*return*/];
                    }
                    clickedPost(post);
                    return [3 /*break*/, 4];
                case 3:
                    err_2 = _a.sent();
                    console.error("Failed to load contents:", err_2);
                    return [3 /*break*/, 4];
                case 4:
                    loadComments(postId);
                    return [2 /*return*/];
            }
        });
    });
}
var contentsContainer = document.querySelectorAll(".item");
contentsContainer.forEach(function (content) {
    var postId = Number(content.dataset.postId);
    loadContentsWhenClicked(postId);
});
document.addEventListener('DOMContentLoaded', function () {
    var contentsContainer = document.querySelectorAll('.contentsTest');
    console.log(contentsContainer.length);
    function loadComments(postId) {
        return __awaiter(this, void 0, void 0, function () {
            var res, comments;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch("/api/displayComments/".concat(postId))];
                    case 1:
                        res = _a.sent();
                        if (!res.ok) {
                            throw new Error("Failed to fetch comments: ".concat(res.status));
                        }
                        return [4 /*yield*/, res.json()];
                    case 2:
                        comments = _a.sent();
                        console.log(comments);
                        return [2 /*return*/];
                }
            });
        });
    }
    contentsContainer.forEach(function (content) {
        content.addEventListener('click', function () {
            console.log('clicked');
            var postId = Number(content.dataset.postId);
            console.log(postId);
            loadComments(postId);
            loadLikes(postId);
        });
    });
});
loadContents();
function loadUserProfilePicture(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, photoUrl;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/otherUserContents/profilePicture?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.text()];
                case 2:
                    photoUrl = _a.sent();
                    renderProfilePicture(photoUrl);
                    return [2 /*return*/];
            }
        });
    });
}
function renderProfilePicture(photoUrl) {
    var profileImage = document.getElementById('profileImage');
    profileImage.src = photoUrl;
}
var userProfile = document.getElementById('usernameProfile');
loadUserProfilePicture(userProfile.innerText);
function loadOtherProfilePicture(username, profileImage) {
    return __awaiter(this, void 0, void 0, function () {
        var res, photoUrl;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/otherUserContents/profilePicture?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.text()];
                case 2:
                    photoUrl = _a.sent();
                    profileImage.src = photoUrl;
                    return [2 /*return*/];
            }
        });
    });
}
function loadPostCaption(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/usercontents/".concat(postId))];
                case 1:
                    res = _a.sent();
                    console.log(res);
                    return [4 /*yield*/, res.text()];
                case 2: return [2 /*return*/, _a.sent()];
            }
        });
    });
}
function renderPostCaption(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var container, caption;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    container = document.querySelector('.contentCaption');
                    if (!container)
                        return [2 /*return*/];
                    return [4 /*yield*/, loadPostCaption(postId)];
                case 1:
                    caption = _a.sent();
                    container.innerHTML = caption;
                    return [2 /*return*/];
            }
        });
    });
}
function renderFollowers(username) {
    return __awaiter(this, void 0, void 0, function () {
        var container, follower;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    container = document.querySelector('.userFollowers');
                    if (!container)
                        return [2 /*return*/];
                    return [4 /*yield*/, loadFollowers(username)];
                case 1:
                    follower = _a.sent();
                    console.log("RENDER FOLLOWER ", follower);
                    container.innerHTML = "";
                    follower.forEach(function (followers) {
                        ;
                        var div = document.createElement("div");
                        div.className = "followerClass";
                        div.innerHTML =
                            "\n\t<div class=\"followerProfilePic\">\n\t<img class=\"profilePicture\">\n\t</div>\n\t\n\t<a id=\"followerUsernameId\" class=\"followerUsername\">\t\t\n\t".concat(followers, "\n\t</a>\n\t");
                        var profilePicture = div.querySelector('.profilePicture');
                        loadOtherProfilePicture(followers, profilePicture);
                        container.appendChild(div);
                    });
                    return [2 /*return*/];
            }
        });
    });
}
function renderFollowing(username) {
    return __awaiter(this, void 0, void 0, function () {
        var container, following;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    container = document.querySelector('.userFollowing');
                    if (!container)
                        return [2 /*return*/];
                    return [4 /*yield*/, loadFollowing(username)];
                case 1:
                    following = _a.sent();
                    container.innerHTML = "";
                    following.forEach(function (followings) {
                        var div = document.createElement("div");
                        div.className = "followingClass";
                        div.innerHTML =
                            "\n\t\t<div class=\"followerProfilePic\">\n\t\t<img class=\"profilePicture\">\n\t\t</div>\n\t\t\n\t\t<a id=\"followingUsernameId\" class=\"followingUsername\">\n\t\t".concat(followings, "\n\t\t</a>\n\t\t");
                        container.appendChild(div);
                        var profilePicture = div.querySelector('.profilePicture');
                        loadOtherProfilePicture(followings, profilePicture);
                    });
                    return [2 /*return*/];
            }
        });
    });
}
var liked = false;
function loadLikes(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, response, likeButton;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/likersFromProfile/".concat(postId), {
                        cache: "no-store"
                    })];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    response = _a.sent();
                    likeButton = document.getElementById("likeButtonId");
                    likeButton.dataset.postId = String(postId);
                    likeButton.classList.toggle("active", response.likedByCurrentUser);
                    renderLikers(response.likers);
                    return [2 /*return*/];
            }
        });
    });
}
function renderLikers(likers) {
    return __awaiter(this, void 0, void 0, function () {
        var likersDiv, likersNumber;
        return __generator(this, function (_a) {
            likersDiv = document.getElementById("likersId");
            likersNumber = document.getElementById("likersNumber");
            if (!likersDiv || !likersNumber)
                return [2 /*return*/];
            likersDiv.innerHTML = "";
            likers.forEach(function (liker) {
                var user = document.createElement("div");
                user.className = "likerDiv";
                user.innerHTML =
                    "\n\t\t<div class=\"likerProfilePicture\">\n\t\t<img class=\"profileImage\">\n\t\t</div>\n\t\t\t\t\n\t\t<a class=\"likerUsername\"> \n\t\t".concat(liker.username, "\n\t\t</a>\n\t\t");
                var profileImage = user.querySelector('.profileImage');
                loadOtherProfilePicture(liker.username, profileImage);
                likersDiv.appendChild(user);
            });
            likersNumber.textContent =
                "".concat(likers.length, " like").concat(likers.length === 1 ? "" : "s");
            return [2 /*return*/];
        });
    });
}
/*
async function isContentLikedByUser(postId: number) {
    const likeWindow = document.getElementById(`likerWindow-${postId}`)!;
    const likeButton = document.getElementById(`likeButtonId-${postId}`);
    const username = document.getElementById("usernameId")?.textContent?.trim();
    const likers = Array.from(likeWindow.querySelectorAll(".likers"));

    const liked = likers.some(label =>
        label.textContent?.trim() === username
    );

    likeButton?.classList.toggle("active", liked);
}
*/
function loadFollowers(username) {
    return __awaiter(this, void 0, void 0, function () {
        var followerLabel, res, followers;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    followerLabel = document.querySelector('.followerCount');
                    return [4 /*yield*/, fetch("/api/userFollowers?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    followers = _a.sent();
                    followerLabel.innerHTML = followers.length.toString();
                    console.log("Followers: ", followers);
                    return [2 /*return*/, followers];
            }
        });
    });
}
function loadFollowing(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, following;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/userFollowing?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    following = _a.sent();
                    console.log("Following: ", following);
                    return [2 /*return*/, following];
            }
        });
    });
}
function followUser(username) {
    return __awaiter(this, void 0, void 0, function () {
        var err_3;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch("/api/followUser?username=".concat(encodeURIComponent(username)), {
                            method: 'POST',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                username: username,
                            }),
                        })];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    err_3 = _b.sent();
                    console.log(err_3);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function unfollowUser(username) {
    return __awaiter(this, void 0, void 0, function () {
        var err_4;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch("/api/unfollowUser?username=".concat(encodeURIComponent(username)), {
                            method: 'DELETE',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                username: username,
                            }),
                        })];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    err_4 = _b.sent();
                    console.log("Error: ", err_4);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
var followButton = document.getElementById("followButton");
followButton.addEventListener("click", function () { return __awaiter(_this, void 0, void 0, function () {
    var isUserFollowed, username, user;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                isUserFollowed = followButton.classList.contains("active");
                username = document.getElementById("usernameProfile");
                user = username.innerText;
                if (!isUserFollowed) return [3 /*break*/, 2];
                return [4 /*yield*/, unfollowUser(user)];
            case 1:
                _a.sent();
                console.log("Unfollowed: " + user);
                followButton.classList.remove("active");
                followButton.innerHTML = "Follow";
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, followUser(user)];
            case 3:
                _a.sent();
                console.log("Followed: " + user);
                followButton.classList.add("active");
                followButton.innerText = "Following";
                _a.label = 4;
            case 4:
                loadFollowers(user);
                return [2 /*return*/];
        }
    });
}); });
var user = document.getElementById("usernameProfile");
var userValue = user.innerText;
loadFollowers(userValue);
renderFollowers(userValue);
loadFollowing(userValue);
renderFollowing(userValue);
function likeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_5;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch('/api/likeContent', {
                            method: 'POST',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                postId: postId
                            })
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error("Failed to like content");
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_5 = _b.sent();
                    console.error(err_5);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function unlikeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_6;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch('/api/unlikeContent', {
                            method: 'DELETE',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                postId: postId
                            })
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error("Failed to unlike content");
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_6 = _b.sent();
                    console.error(err_6);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
document.querySelectorAll(".likeButton").forEach(function (button) {
    button.addEventListener("click", function () { return __awaiter(_this, void 0, void 0, function () {
        var postId, isActive;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    postId = Number(button.dataset.postId);
                    if (!postId)
                        return [2 /*return*/];
                    isActive = button.classList.contains("active");
                    if (!isActive) return [3 /*break*/, 2];
                    return [4 /*yield*/, unlikeContent(postId)];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, likeContent(postId)];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4: return [4 /*yield*/, loadLikes(postId)];
                case 5:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); });
});
function loadComments(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, comments;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/displayComments/".concat(postId))];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch comments: ".concat(res.status));
                    }
                    return [4 /*yield*/, res.json()];
                case 2:
                    comments = _a.sent();
                    console.log(comments);
                    renderComments(comments);
                    return [2 /*return*/];
            }
        });
    });
} /*
async function loadAllComments() {
    const res = await fetch ('/api/displayComments');
    
    if(!res.ok) {
        throw new Error(`Failed: ${res.status}`);
    }
    const comments: Comment[] = await res.json();
    renderComments(comments);
    
}
*/
function submitComment(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var commentInput, res, err_7;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    commentInput = document.getElementById("commentInputId");
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, fetch('/api/submitComment', {
                            method: 'POST',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                comment: commentInput.value,
                                postId: postId
                            })
                        })];
                case 2:
                    res = _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    err_7 = _b.sent();
                    console.log(err_7);
                    return [3 /*break*/, 4];
                case 4:
                    loadComments(postId);
                    return [2 /*return*/];
            }
        });
    });
}
var submitCommentId = document.getElementById("submitCommentId");
submitCommentId.addEventListener("click", function () { return __awaiter(_this, void 0, void 0, function () {
    var commentInput, contentsInside, postId;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                commentInput = document.getElementById("commentInputId");
                contentsInside = document.querySelector(".contentsInside");
                if (!contentsInside)
                    return [2 /*return*/];
                postId = Number(contentsInside.dataset.postId);
                return [4 /*yield*/, submitComment(postId)];
            case 1:
                _a.sent();
                commentInput.value = "";
                return [2 /*return*/];
        }
    });
}); });
function renderComments(comments) {
    var container = document.getElementById("commentsContainerId");
    console.log("Rendering", comments);
    if (!container)
        return;
    container.innerHTML = "";
    comments.forEach(function (comment) {
        var div = document.createElement("div");
        div.className = "comment";
        var date = new Date(comment.date).toLocaleDateString();
        div.innerHTML =
            "\n\t\t<div id=userAndProfile>\n\t\t\t<div class=\"commentProfilePicture\">\n\t\t\t\t<img class=\"profileImage\">\n\t\t\t</div>\n\t\t\t<a id=\"userCommentId\" class=\"userComment\">".concat(comment.username, "</a>\n\t\t</div>\n\t\t\n\t\t<p class=\"profileComment\">").concat(comment.comment, "</p> \n\t\t<p class=\"commentDate\">").concat(date, "</p>\n\t\t\n\t\t\n\t\t");
        var profilePicture = div.querySelector('.profileImage');
        loadOtherProfilePicture(comment.username, profilePicture);
        container.appendChild(div);
        container.appendChild(div);
    });
}
//OLD CODES//
/*
async function likeContent(postId: number) {
    try {
        const res = await fetch('/api/likeContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                [header || '']: token || ''},
                
                body: JSON.stringify({
                    postId,
                }),
            });
            if(!res.ok) {
                throw new Error('Failed to like content');
            }
        } catch (err) {
            console.log(err);
        }
}

async function unlikeContent(postId: number){
    try {
        const res = await fetch('/api/unlikeContent', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                [header || '']: token || ''},
                body: JSON.stringify({
                    postId,
                }),
            });
            if(!res.ok){
                throw new Error('Failed to unlike content');
            }
        }
        catch(err){
            console.error(err);
    }
}
*
function renderLikers(likers: Likes[]) {

    const likersDiv = document.getElementById("likersId");
    const likersNumber = document.getElementById("likersNumber") as HTMLLabelElement;

    if (!likersDiv) return;

    likersDiv.innerHTML = "";
    likers.forEach(liker => {
        
        const user = document.createElement("a");
        user.className = "user";
        user.textContent = liker.username;

        likersDiv.appendChild(user);
    });

    likersNumber.textContent =
        `${likers.length} like${likers.length === 1 ? "" : "s"}`;
} */ 
