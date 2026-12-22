var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var currentProfile = null;
// ---------------- API ---------------- //
var contentsContainer = document.querySelectorAll(".contentsTest");
console.log("SDd");
console.log("Ooo");
console.log("Parn");
console.log("Tea");
var token = document.querySelector('meta[name="_csrf"]').content;
var header = document.querySelector('meta[name="_csrf_header"]').content;
function fetchProfile(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, data;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("Fetching profile for:", username);
                    return [4 /*yield*/, fetch("/api/users/".concat(username), { credentials: 'same-origin' })];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("User not found: " + res.status);
                    }
                    return [4 /*yield*/, res.json()];
                case 2:
                    data = _a.sent();
                    console.log("Fetched profile data:", data);
                    return [2 /*return*/, data];
            }
        });
    });
}
function loadContents() {
    return __awaiter(this, void 0, void 0, function () {
        var res, posts, container_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('/api/usercontents')];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    posts = _a.sent();
                    if (posts.length === 0) {
                        container_1 = document.getElementById("postsContainer");
                        console.log("Nothing to be seen!");
                        container_1.innerHTML = "\n\t\t\t\t\t<div id=\"emptyMessageContainer\">\t\t\t\t\n\t\t\t\t\t<h1 id=\"emptyLogo\">\uF04B</h1>\n\t\t\t        <p class=\"empty-message\">No contents to be shown.</p>\n\t\t\t\t\t</div>\t\n\t\t\t        ";
                        return [2 /*return*/];
                    }
                    console.log(posts);
                    renderPosts(posts);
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
function loadFollowers(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, followers;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/api/userFollowers?username=".concat(encodeURIComponent(username)))];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    followers = _a.sent();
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
function likeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_1;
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
                                postId: postId,
                            }),
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Failed to like content');
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_1 = _b.sent();
                    console.log(err_1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function unlikeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_2;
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
                                postId: postId,
                            }),
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Failed to unlike content');
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_2 = _b.sent();
                    console.error(err_2);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
/*
function commentFadeOut() {
    const comment = document.querySelectorAll(".comment");
    if(!comment) return;

    
    
        
    comment.classList.add("deleteFade");
    
    comment.addEventListener("animationend", ()=>{
        comment.remove();
    });
    
}
*/
function deleteComment(commentId) {
    return __awaiter(this, void 0, void 0, function () {
        var commentDiv, res, err_3;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    commentDiv = document.querySelector(".comment");
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    if (!commentDiv)
                        return [2 /*return*/];
                    return [4 /*yield*/, fetch('/api/comments/deleteComment', {
                            method: 'DELETE',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                commentId: commentId
                            }),
                        })];
                case 2:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Unable to delete comment');
                    }
                    return [3 /*break*/, 4];
                case 3:
                    err_3 = _b.sent();
                    console.log(err_3);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function deletePost(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_4;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch("/api/usercontents/".concat(postId), {
                            method: 'DELETE',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                postId: postId,
                            }),
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Failed to delete post');
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_4 = _b.sent();
                    console.error(err_4);
                    return [3 /*break*/, 3];
                case 3:
                    loadContents();
                    loadContentsWhenClicked(postId);
                    return [2 /*return*/];
            }
        });
    });
}
document.addEventListener("click", function (e) {
    var blackout = document.getElementById('blackout');
    var postsContainer = document.getElementById('postsContainer');
    var contentsClicked = document.getElementById('contentsClicked');
    var interactionModal = document.getElementById('interactionModal');
    var target = e.target;
    var contentsInside = document.querySelector(".contentsInside");
    if (!contentsInside)
        return;
    if (!postsContainer)
        return;
    if (target.classList.contains('deleteContent')) {
        postsContainer.classList.remove("restricted");
        var postId = Number(contentsInside.dataset.postId);
        console.log("Delete Post: " + postId);
        deletePost(postId);
        contentsClicked.classList.remove("active");
        interactionModal.classList.remove("active");
        blackout.classList.remove("active");
    }
});
function submitComment(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var commentInput, res, err_5;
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
                    err_5 = _b.sent();
                    console.log(err_5);
                    return [3 /*break*/, 4];
                case 4:
                    loadComments(postId);
                    return [2 /*return*/];
            }
        });
    });
}
var likeButtonId = document.getElementById("likeButtonId");
likeButtonId.addEventListener("click", function (e) { return __awaiter(_this, void 0, void 0, function () {
    var contentsInside, isButtonActive, postId;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                contentsInside = document.querySelector(".contentsInside");
                isButtonActive = likeButtonId.classList.contains('active');
                if (!contentsInside)
                    return [2 /*return*/];
                postId = Number(contentsInside.dataset.postId);
                if (!isButtonActive) return [3 /*break*/, 2];
                return [4 /*yield*/, unlikeContent(postId)];
            case 1:
                _a.sent();
                likeButtonId.classList.remove('active');
                console.log("Post unliked: " + postId);
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, likeContent(postId)];
            case 3:
                _a.sent();
                likeButtonId.classList.toggle('active');
                console.log("Post liked: " + postId);
                _a.label = 4;
            case 4:
                loadLikes(postId);
                return [2 /*return*/];
        }
    });
}); });
var submitCommentId = document.getElementById("submitCommentId");
submitCommentId.addEventListener("click", function (e) { return __awaiter(_this, void 0, void 0, function () {
    var target, commentDiv, contentsInside, commentInput, postId;
    return __generator(this, function (_a) {
        target = e.target;
        commentDiv = target.closest(".comment");
        contentsInside = document.querySelector(".contentsInside");
        commentInput = document.getElementById('commentInputId');
        if (!contentsInside)
            return [2 /*return*/];
        postId = Number(contentsInside.dataset.postId);
        commentDiv === null || commentDiv === void 0 ? void 0 : commentDiv.classList.add("submitComment");
        commentDiv === null || commentDiv === void 0 ? void 0 : commentDiv.addEventListener("animationstart", function () {
        });
        submitComment(postId);
        commentInput.value = "";
        return [2 /*return*/];
    });
}); });
function loadContentsWhenClicked(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, posts, post, err_6;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, fetch('/api/usercontents')];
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
                    err_6 = _a.sent();
                    console.error("Failed to load contents:", err_6);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
contentsContainer.forEach(function (content) {
    var postId = Number(content.dataset.postId);
    loadContentsWhenClicked(postId);
});
loadContents();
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
}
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
// ---------------- Rendering ----------------
function renderProfile(profile) {
    console.log("Rendering profile:", profile);
    var usernameEl = document.getElementById("usernameProfile");
    var bioEl = document.getElementById("userBio");
    var followersEl = document.getElementById("followersCount");
    var followingEl = document.getElementById("followingCount");
    var followBtn = document.getElementById("followButton");
    if (!usernameEl || !bioEl || !followersEl || !followingEl || !followBtn)
        return;
    usernameEl.textContent = "@".concat(profile.username);
    bioEl.textContent = profile.profileBio;
    followersEl.textContent = profile.followers.toString();
    followingEl.textContent = profile.following.toString();
    followBtn.textContent = profile.isFollowing ? "Unfollow" : "Follow";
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
function renderPosts(posts) {
    var _this = this;
    var container = document.getElementById("postsContainer");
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
        console.log("DATE: " + date);
        div.innerHTML = "\n            <div class=\"carousel\">\n\t\t\t\t<p class=\"dateTimeValue\">".concat(formattedDate, "</p>\n\t\t\t\t<p class=\"dateTimeValue\">").concat(formattedTime, "</p>\n\t\t\t\n                ").concat(post.contents.map(function (c) {
            if (c.contentType === "TEXT") {
                return "\n\t\t\t\n\t\t\t\t\t\t<div class=\"item\" id='item-".concat(post.postId, "' data-post-id=\"").concat(post.postId, "\">").concat(c.values, "</div>");
            }
            if (c.contentType === "IMAGE") {
                return "\n                            <div class=\"item\" id='item-".concat(post.postId, "' data-post-id=\"").concat(post.postId, "\">\n                                <img src=\"").concat(c.values, "\" />\n                            </div>\n                        ");
            }
            return '';
        }).join(''), "\n            </div>\n        ");
        container.appendChild(div);
        div.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
            var postId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.log('clicked');
                        postId = Number(div.dataset.postId);
                        console.log(postId);
                        loadComments(postId);
                        loadLikes(postId);
                        clickedPost(post);
                        return [4 /*yield*/, renderPostCaption(post.postId)];
                    case 1:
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
    });
}
function clickedPost(post) {
    var container = document.getElementById("contentsClicked");
    if (!container)
        return;
    container.innerHTML = "";
    var div = document.createElement("div");
    div.className = "contentsInside";
    div.dataset.postId = String(post.postId);
    div.innerHTML = "\n\t<div id=\"toggleDiv\">\n\t<button id=\"deleteContentId\" class=\"deleteContent\"> \uF033 </button>\n\t</div>\n\t\n\t<button id=\"closeModal\" class=\"closeModal\"> X </button>\n\t    <div class=\"modalCarousel\">\n\t        <div class=\"modalViewport\">\n\t            <div class=\"modalTrack\">\n\t                ".concat(post.contents.map(function (c) {
        if (c.contentType === "TEXT") {
            return "\n\t                            <div class=\"modalSlide\">\n\t                                <div class=\"modalText\">\n\t                                    ".concat(c.values, "\n\t                                </div>\n\t                            </div>\n\t                        ");
        }
        if (c.contentType === "IMAGE") {
            return "\n\t                            <div class=\"modalSlide\">\n\t                                <img src=\"".concat(c.values, "\" />\n\t                            </div>\n\t                        ");
        }
        return '';
    }).join(''), "\n\t            </div>\n\t        </div>\n\t\t\t<button class=\"modalBtn prev\">\u276E</button>\n\t        <button class=\"modalBtn next\">\u276F</button>\n\t    </div>\n\t");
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
    updateModalCarousel();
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
                    "\n\t\t<div class=\"likerProfilePicture\">\n\t\t<img class=\"profileImage\">\n\t\t</div>\n\t\t\n\t\t<a class=\"likerUsername\"> \n\t\t".concat(liker.username, "\n\t\t</a>\n\t\t");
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
function renderComments(comments) {
    var container = document.getElementById("commentsContainerId");
    if (!container)
        return;
    container.innerHTML = "";
    comments.forEach(function (comment) {
        var div = document.createElement("div");
        div.className = "comment";
        div.dataset.commentId = String(comment.commentId);
        var date = new Date(comment.date).toLocaleDateString();
        div.innerHTML = "\n\t\t<div id=\"userAndProfile\">\n\t\t\t<div class=\"commentProfilePicture\">\n\t\t\t<img class=\"profilePicture\">\n\t\t\t</div>   \n\t\t<a id=\"commentUsername\">".concat(comment.username, "</a>\t\n\t\t</div>\n\t\t\n\t\t\n\t\t\t\t           \n\t\t<p class=\"profileComment\">").concat(comment.comment, "</p>\n\t\t<p class=\"commentDate\">").concat(date, "</p>\t\n\t\t<button class=\"deleteComment\">x</button>\n        ");
        var profilePicture = div.querySelector('.profilePicture');
        loadOtherProfilePicture(comment.username, profilePicture);
        container.appendChild(div);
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
                        var div = document.createElement("div");
                        div.className = "followerClass";
                        div.innerHTML =
                            "\n\t<div class=\"followerProfilePic\">\n\t<img class=\"profilePicture\">\n\t</div>\n\t\n\t<a class=\"followerUsername\" id=\"followerUsernameId\">\n\t".concat(followers, "\n\t</a>\n\t");
                        var profilePicture = div.querySelector('.profilePicture');
                        loadOtherProfilePicture(followers, profilePicture);
                        container.appendChild(div);
                        console.log("FOLLOWERS: " + followers);
                        console.log("FOLLOWER: " + follower);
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
                            "\n\t\t<div class=\"followerProfilePic\">\n\t\t<img class=\"profilePicture\">\n\t\t</div>\n\t\t\n\t\t<a class=\"followingUsername\" id=\"followingUsernameId\">\t\t\n\t\t".concat(followings, "\n\t\t</a>\t\t\n\t\t");
                        var profilePicture = div.querySelector('.profilePicture');
                        loadOtherProfilePicture(followings, profilePicture);
                        container.appendChild(div);
                    });
                    return [2 /*return*/];
            }
        });
    });
}
var user = document.getElementById("usernameProfile");
var userValue = user.innerText;
loadFollowers(userValue);
renderFollowers(userValue);
loadFollowing(userValue);
renderFollowing(userValue);
function showSlide(items, index) {
    items.forEach(function (item, i) {
        item.classList.toggle("active", i === index);
    });
}
// ---------------- Event Handler ----------------
// ---------------- Init ----------------
function init() {
    return __awaiter(this, void 0, void 0, function () {
        var params, username, err_7, followBtn;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    params = new URLSearchParams(window.location.search);
                    username = params.get("username");
                    if (!username)
                        return [2 /*return*/];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, fetchProfile(username)];
                case 2:
                    currentProfile = _a.sent();
                    renderProfile(currentProfile);
                    return [4 /*yield*/, loadContents()];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    err_7 = _a.sent();
                    console.error("Failed to load profile", err_7);
                    return [3 /*break*/, 5];
                case 5:
                    followBtn = document.getElementById("followButton");
                    return [2 /*return*/];
            }
        });
    });
}
// Wait for DOM to load before running
document.addEventListener("DOMContentLoaded", init);
/*
!!!!
DRAFT AND CONTENT FINALIZATION
!!!!
*/
var createStatusContainer = document.getElementById('statusPostContainer');
var moreOptions = document.getElementById('moreOptsButtonId');
var showComments = document.querySelectorAll('.showCommentsButton');
var feedCells = document.querySelectorAll('.feedCell');
var moreSection = document.getElementById('moreSection');
var finalizeContentContainer = document.getElementById('finalizeContentId');
var cancelDraft = document.getElementById('cancelDraft'); //DRAFTS CODEBLOCKS // 
var draftContainer = document.getElementById('draftContainerId');
var draftWrapper = document.getElementById('draftWrapperId');
var dateOccured = document.getElementById('dateInputId');
var statusInput = document.getElementById('statusInput');
var postButton = document.getElementById('postButton');
var fullDraftContainer = document.querySelector('.draftContainerPositioning');
var container = document.getElementById("postsContainer");
function restrictContents() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            container.classList.add("restricted");
            return [2 /*return*/];
        });
    });
}
function unrestrictContents() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            container.classList.remove("restricted");
            return [2 /*return*/];
        });
    });
}
function loadDates() {
    return __awaiter(this, void 0, void 0, function () {
        // Function to populate days
        function populateDays() {
            daySelection.innerHTML = "";
            var days = 31;
            switch (monthSelection.value) {
                case "February":
                    days = 28;
                    break;
                case "April":
                case "June":
                case "September":
                case "November":
                    days = 30;
                    break;
                default:
                    days = 31;
            }
            for (var i = 1; i <= days; i++) {
                var option = document.createElement("option");
                option.value = i.toString();
                option.textContent = i.toString();
                daySelection.appendChild(option);
            }
        }
        var res, months, monthSelection, daySelection;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch("/dates/months")];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    months = _a.sent();
                    monthSelection = document.getElementById("monthSelect");
                    daySelection = document.getElementById("daySelect");
                    // Clear existing options
                    monthSelection.innerHTML = "";
                    // Populate months
                    months.forEach(function (month) {
                        var option = document.createElement("option");
                        option.value = month;
                        option.textContent = month;
                        monthSelection.appendChild(option);
                    });
                    // Populate days for the initially selected month
                    populateDays();
                    // Repopulate whenever the month changes
                    monthSelection.addEventListener("change", populateDays);
                    return [2 /*return*/];
            }
        });
    });
}
var blackout = document.getElementById('blackout');
function loadDraft() {
    return __awaiter(this, void 0, void 0, function () {
        var res, draftPosts;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('/api/showDrafts')];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    draftPosts = _a.sent();
                    draftContainer.innerHTML = '';
                    console.log("Active");
                    draftPosts.forEach(function (draftPost) {
                        var draftEl = document.createElement('div');
                        draftEl.classList.add('draftContent');
                        draftEl.id = "draftContent-".concat(draftPost.postId);
                        draftEl.dataset.postId = String(draftPost.postId);
                        var deleteButton = document.createElement('button');
                        deleteButton.classList.add('deleteButton');
                        deleteButton.id = "deleteButtonId-".concat(draftPost.postId);
                        deleteButton.innerText = "x";
                        deleteButton.dataset.postId = String(draftPost.postId);
                        var value = draftPost.values;
                        if (value.startsWith('http')) {
                            draftEl.innerHTML =
                                "<div id=\"draftPostId\" class=\"draftPost\" draggable=\"true\" data-id=\"".concat(draftPost.postId, "\">\n\t\t<img src=\"").concat(value, "\"/>\n\t\t</div>\n\t\t");
                        }
                        else if (!draftPost.values.startsWith('http')) {
                            createStatusContainer.classList.remove('active');
                            draftEl.innerHTML =
                                "<div id=\"draftPostId\" class=\"draftPost\" draggable=\"true\" data-id=\"".concat(draftPost.postId, "\">").concat(value, "</div>");
                        }
                        draftEl.appendChild(deleteButton);
                        draftContainer.appendChild(draftEl);
                        console.log("Drafts loaded!");
                        console.log("Draft post length: " + draftPosts.length);
                    });
                    if (draftPosts.length > 0) {
                        restrictContents();
                        fullDraftContainer.classList.remove("hide");
                    }
                    else {
                        unrestrictContents();
                        fullDraftContainer.classList.add("hide");
                        blackout.classList.remove("active");
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function loadProfilePicture() {
    return __awaiter(this, void 0, void 0, function () {
        var res, photoUrl;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('/api/usercontents/profilePicture')];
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
    var profilePicture = document.getElementById('profileImage');
    profilePicture.src = photoUrl;
}
postButton.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var statusInput, status, csrfToken, csrfHeader, draftContainer, response, err_8;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                statusInput = document.getElementById('statusInput');
                status = statusInput.value;
                csrfToken = (_b = document.querySelector('meta[name="_csrf"]')) === null || _b === void 0 ? void 0 : _b.content;
                csrfHeader = (_c = document.querySelector('meta[name="_csrf_header"]')) === null || _c === void 0 ? void 0 : _c.content;
                draftContainer = document.getElementById('draftContainerId');
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, fetch('/api/draft', {
                        method: 'POST',
                        headers: (_a = {
                                'Content-Type': 'application/json'
                            },
                            _a[csrfHeader || ''] = csrfToken || '',
                            _a),
                        body: JSON.stringify({
                            contentType: 'TEXT',
                            caption: 'Status Input',
                            values: status
                        })
                    })];
            case 2:
                response = _d.sent();
                loadDraft();
                if (!response.ok) {
                    console.error('Failed to submit content');
                    return [2 /*return*/];
                }
                return [3 /*break*/, 4];
            case 3:
                err_8 = _d.sent();
                console.log("Error");
                return [3 /*break*/, 4];
            case 4:
                console.log("Success!");
                fullDraftContainer.classList.remove("hide");
                return [2 /*return*/];
        }
    });
}); });
var morePostButton = document.getElementById('morePostButton');
morePostButton.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var fullDraftContainer, moreStatusContainer, statusInput, status, csrfToken, csrfHeader, response, err_9;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                fullDraftContainer = document.querySelector('.draftContainerPositioning');
                moreStatusContainer = document.getElementById('moreStatusContainer');
                statusInput = document.getElementById('moreStatusInput');
                status = statusInput.value;
                csrfToken = (_b = document.querySelector('meta[name="_csrf"]')) === null || _b === void 0 ? void 0 : _b.content;
                csrfHeader = (_c = document.querySelector('meta[name="_csrf_header"]')) === null || _c === void 0 ? void 0 : _c.content;
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, fetch('/api/draft', {
                        method: 'POST',
                        headers: (_a = {
                                'Content-Type': 'application/json'
                            },
                            _a[csrfHeader || ''] = csrfToken || '',
                            _a),
                        body: JSON.stringify({
                            contentType: 'TEXT',
                            caption: 'Status Input',
                            values: status
                        })
                    })];
            case 2:
                response = _d.sent();
                if (!response.ok) {
                    console.error('Failed to submit content');
                    return [2 /*return*/];
                }
                return [3 /*break*/, 4];
            case 3:
                err_9 = _d.sent();
                console.log("Error");
                return [3 /*break*/, 4];
            case 4:
                console.log("Success!");
                moreStatusContainer.classList.remove("active");
                fullDraftContainer.classList.remove("hide");
                return [4 /*yield*/, loadDraft()];
            case 5:
                _d.sent();
                return [2 /*return*/];
        }
    });
}); });
var fileInput = document.getElementById('fileInput');
fileInput.addEventListener("change", function (event) { return __awaiter(_this, void 0, void 0, function () {
    var csrfToken, csrfHeader, formData, res, data, err_10;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                csrfToken = (_b = document.querySelector('meta[name="_csrf"]')) === null || _b === void 0 ? void 0 : _b.content;
                csrfHeader = (_c = document.querySelector('meta[name="_csrf_header"]')) === null || _c === void 0 ? void 0 : _c.content;
                event.preventDefault();
                if (!fileInput.files || fileInput.files.length === 0)
                    return [2 /*return*/];
                formData = new FormData();
                formData.append("content_type", "IMAGE");
                formData.append("image", fileInput.files[0]);
                _d.label = 1;
            case 1:
                _d.trys.push([1, 4, , 5]);
                return [4 /*yield*/, fetch('/api/mediaDraft', {
                        method: 'POST',
                        headers: (_a = {},
                            _a[csrfHeader || ''] = csrfToken || '',
                            _a),
                        body: formData,
                        credentials: "same-origin"
                    })];
            case 2:
                res = _d.sent();
                if (res.ok) {
                    console.log("Upload successful!");
                    loadDraft();
                }
                else {
                    console.error("Upload failed", res.status);
                }
                return [4 /*yield*/, res.json()];
            case 3:
                data = _d.sent();
                return [3 /*break*/, 5];
            case 4:
                err_10 = _d.sent();
                console.error(err_10);
                return [3 /*break*/, 5];
            case 5:
                ;
                return [2 /*return*/];
        }
    });
}); });
cancelDraft.addEventListener("click", function () {
    var blackout = document.getElementById('blackout');
    var user = document.getElementById('usernameProfile');
    var username = user.innerText;
    blackout.classList.remove("active");
    cancelPost(username);
});
function cancelPost(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_11;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch("/api/showDrafts/cancel?username=".concat(encodeURIComponent(username)), {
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
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Failed to cancel post');
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_11 = _b.sent();
                    console.log("Error: ", err_11);
                    return [3 /*break*/, 3];
                case 3:
                    loadDraft();
                    return [2 /*return*/];
            }
        });
    });
}
function deleteItem(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_12;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch('/api/showDrafts/deleteItem', {
                            method: 'DELETE',
                            headers: (_a = {
                                    'Content-Type': 'application/json'
                                },
                                _a[header || ''] = token || '',
                                _a),
                            body: JSON.stringify({
                                postId: postId,
                            }),
                        })];
                case 1:
                    res = _b.sent();
                    if (!res.ok) {
                        throw new Error('Failed to delete item');
                    }
                    return [3 /*break*/, 3];
                case 2:
                    err_12 = _b.sent();
                    console.log(err_12);
                    return [3 /*break*/, 3];
                case 3:
                    loadDraft();
                    return [2 /*return*/];
            }
        });
    });
}
document.addEventListener('click', function (e) { return __awaiter(_this, void 0, void 0, function () {
    var target, postId;
    return __generator(this, function (_a) {
        target = e.target;
        if (target.classList.contains('deleteButton')) {
            postId = Number(target.dataset.postId);
            unrestrictContents();
            console.log("Delete Button");
            console.log("Post Id: " + postId);
            deleteItem(postId);
        }
        return [2 /*return*/];
    });
}); });
document.addEventListener("click", function (e) { return __awaiter(_this, void 0, void 0, function () {
    var target, commentDiv, commentId, err_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                target = e.target;
                commentDiv = target.closest(".comment");
                if (!commentDiv)
                    return [2 /*return*/];
                if (!target.closest(".deleteComment"))
                    return [2 /*return*/];
                commentId = Number(commentDiv.dataset.commentId);
                console.log(commentId);
                if (Number.isNaN(commentId)) {
                    console.error("Invalid comment ID");
                    return [2 /*return*/];
                }
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, deleteComment(commentId)];
            case 2:
                _a.sent();
                commentDiv.classList.add("deleteFade");
                commentDiv.addEventListener("animationend", function () {
                    commentDiv.remove();
                });
                return [3 /*break*/, 4];
            case 3:
                err_13 = _a.sent();
                console.error(err_13);
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
var postAllBtn = document.getElementById('postContentId'); // "Post All Drafts" button
postAllBtn === null || postAllBtn === void 0 ? void 0 : postAllBtn.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var blackout, captionInput, moreSection, drafts, csrfToken, csrfHeader, response, error_1;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                if (!draftContainer)
                    return [2 /*return*/];
                blackout = document.getElementById('blackout');
                captionInput = document.getElementById('titleInputId');
                moreSection = document.getElementById('moreSection');
                drafts = Array.from(draftContainer.querySelectorAll('.draftPost'))
                    .map(function (draftEl, index) {
                    var _a;
                    var img = draftEl.querySelector('img');
                    var values = img
                        ? img.getAttribute('src')
                        : ((_a = draftEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || null;
                    var isImage = !!img;
                    return {
                        contentType: isImage ? 'IMAGE' : 'TEXT',
                        sequenceNumber: index + 1,
                        caption: captionInput.value,
                        values: values
                    };
                })
                    .filter(function (d) { return d.values !== null && d.values !== ''; });
                if (drafts.length === 0) {
                    console.error('No drafts to post');
                    return [2 /*return*/];
                }
                csrfToken = (_b = document.querySelector('meta[name="_csrf"]')) === null || _b === void 0 ? void 0 : _b.content;
                csrfHeader = (_c = document.querySelector('meta[name="_csrf_header"]')) === null || _c === void 0 ? void 0 : _c.content;
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, fetch('/api/postContent/all', {
                        method: 'POST',
                        headers: __assign({ 'Content-Type': 'application/json' }, (csrfHeader && csrfToken
                            ? (_a = {}, _a[csrfHeader] = csrfToken, _a) : {})),
                        body: JSON.stringify({ drafts: drafts })
                    })];
            case 2:
                response = _d.sent();
                if (!response.ok) {
                    throw new Error("Request failed: ".concat(response.status));
                }
                console.log('All drafts posted successfully');
                /*
                draftContainer.classList.remove('active');
                
                finalizeContentContainer.classList.remove('active');
                */
                moreSection.classList.remove("hide");
                fullDraftContainer.classList.add('hide');
                finalizeContentContainer.classList.remove('active');
                blackout.classList.remove("active");
                unrestrictContents();
                // Remove all drafts from the UI
                Array.from(draftContainer.querySelectorAll('.draftPost')).forEach(function (draftEl) { return draftEl.remove(); });
                return [3 /*break*/, 4];
            case 3:
                error_1 = _d.sent();
                console.error('Error posting drafts:', error_1);
                return [3 /*break*/, 4];
            case 4:
                loadContents();
                return [2 /*return*/];
        }
    });
}); });
loadDraft();
loadDates();
loadProfilePicture();
/*
FUNCTIONS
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
