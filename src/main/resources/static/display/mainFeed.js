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
var _a;
var _this = this;
var fileInput = document.getElementById('fileInput');
var file = (_a = fileInput.files) === null || _a === void 0 ? void 0 : _a[0]; // from your hidden input
var draftInput = document.getElementById('draftInput');
var feedContainer = document.getElementById('feedContainer');
var contentMenuSelection = document.getElementById('contentMenuSelectionId');
var statusForm = document.getElementById('statusForm');
var statusInput = document.getElementById('statusInput');
var postButton = document.getElementById('postButton');
var token = document.querySelector('meta[name="_csrf"]').content;
var header = document.querySelector('meta[name="_csrf_header"]').content;
var draftContainer = document.getElementById('draftContainerId');
var draftWrapper = document.getElementById('draftWrapperId');
var dateOccured = document.getElementById('dateInputId');
var createStatusContainer = document.getElementById('statusPostContainer');
var moreOptions = document.getElementById('moreOptsButtonId');
var showComments = document.querySelectorAll('.showCommentsButton');
var feedCells = document.querySelectorAll('.feedCell');
var moreSection = document.getElementById('moreSection');
var finalizeContentContainer = document.getElementById('finalizeContentId');
var cancelDraft = document.getElementById('cancelDraft');
var rightSide = document.getElementById('rightSide');
var middleSide = document.getElementById('middleSide');
var fullFeed = document.getElementById('fullFeed');
var createBtns = document.querySelectorAll('.createBtn');
var fullDraftContainer = document.querySelector('.draftContainerPositioning');
var params = new URLSearchParams(window.location.search);
var username = params.get("username");
console.log("Maybe");
console.log("Dff");
console.log("Maybe this time");
console.log("Toothbrushh");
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
function restrictContainers() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            fullFeed.classList.add("restricted");
            return [2 /*return*/];
        });
    });
}
function unrestrictContainers() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            fullFeed.classList.remove("restricted");
            return [2 /*return*/];
        });
    });
}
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
var currentUserId = "";
function loadCurrentUser() {
    return __awaiter(this, void 0, void 0, function () {
        var res, user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('/api/me')];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error('Failed to load current user');
                    }
                    return [4 /*yield*/, res.json()];
                case 2:
                    user = _a.sent();
                    currentUserId = user.userId;
                    return [2 /*return*/];
            }
        });
    });
}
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
                    });
                    if (draftPosts.length > 0) {
                        blurTheFeed();
                        fullDraftContainer.classList.remove("hide");
                        restrictContainers();
                        restrictCreateButtons();
                    }
                    else {
                        fullDraftContainer.classList.add("hide");
                        unrestrictContainers();
                        unblurTheFeed();
                        unrestrictCreateButtons();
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
function renderOtherProfilePicture(photoUrl) {
    var profileImage = document.getElementById('otherProfileImage');
    profileImage.src = (photoUrl);
}
function loadContents() {
    return __awaiter(this, void 0, void 0, function () {
        var res, posts;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch('/api/contents/mainFeed')];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 2:
                    posts = _a.sent();
                    feedContainer.innerHTML = '';
                    posts.forEach(function (post) {
                        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
                        var postElem = document.createElement('div');
                        postElem.className = 'postContainer';
                        var username = (_c = (_b = (_a = post.contents) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.username) !== null && _c !== void 0 ? _c : '';
                        var title = (_e = (_d = post.contents) === null || _d === void 0 ? void 0 : _d[0]) === null || _e === void 0 ? void 0 : _e.caption;
                        var date = (_g = (_f = post.contents) === null || _f === void 0 ? void 0 : _f[0]) === null || _g === void 0 ? void 0 : _g.date;
                        var time = (_j = (_h = post.contents) === null || _h === void 0 ? void 0 : _h[0]) === null || _j === void 0 ? void 0 : _j.time;
                        var formattedTime = time
                            ? new Date(time).toLocaleTimeString([], {
                                hour: "numeric",
                                minute: "2-digit",
                                hour12: true
                            })
                            : "";
                        var formattedDate = new Date(date).toLocaleDateString();
                        postElem.innerHTML = "\n\t\t<div id=\"profileAndUser\">\n\t\t<div class=\"postDisplayedPhoto\">\n\t\t<img class=\"otherProfileImage\" alt=\"Profile Image\">\n\t\t</div>\n\t\t<a class=\"usernamePost\">\n\t\t   ".concat(username, "\n\t\t</a>\n\t\t</div>\n\t\t<br><br><br>\n\t\t<label class=\"dateTimeLabel\">Date:</label>\n\t\t<span class=\"dateTimeValue\">").concat(formattedDate, "</span><br><br>\n\t\t<label class=\"dateTimeLabel\">Time:</label>\n\t\t<span class=\"dateTimeValue\">").concat(formattedTime, "</span><br><br>\n\t\t<span class=\"contentTitle\">").concat(title, "</span> <br><br><br><br>\n\t\t<div class=\"carousel\">\n\t\t<div class=\"track\">\n\t\t    \n\t\t\t\t").concat(post.contents.map(function (c) {
                            if (c.contentType === "TEXT") {
                                return "<div class=\"item\">".concat(c.values, "</div>");
                            }
                            if (c.contentType === "IMAGE") {
                                return "<div class=\"item\">\n\t\t\t\t\t\t<img src=\"".concat(c.values, "\"/>\n\t\t\t\t\t\t</div>");
                            }
                            return '';
                        }).join(''), "\n\t\t\t\t\n\t\t\t\t\n\t\t\t\t\n\t\t</div>\t\n\t\t</div>\n\t\t\t\n\t\t<div id=\"prevAndNextDiv\">\n\t\t\t<button class=\"previousButton\"> \uF074 </button>\n\t\t\t<button class=\"nextButton\"> \uF075 </button>\n\t\t</div>\n\t\t\t\n\t\t\t<br>\n\t\t\t<br>\n\t\t\t\n\t\t\t<div id=\"interactionWindow\">\n\n\t\t\t\n\t\t\t<div class=\"likerWindow\" id=\"likerWindow-").concat(post.postId, "\">\n\t\t\t<button id=\"closeLikerWindow\" class=\"closeLikerWindow\">x</button>\n\t\t\t<h1 id=\"likerWindowHeader\"> Likes </h1>\n\t\t\t</div>\n\t\t\t\n\t\t\t\n\t\t\t<div class=\"interactionContainer\" id=\"interactionId\">\n\t\t\t<button class=\"likeButton\" data-post-id=\"").concat(post.postId, "\" id=\"likeButtonId-").concat(post.postId, "\">\uF0EA</button> \n\t\t\t<label class=\"likesNumber\" data-post-id=\"").concat(post.postId, "\" id=\"likesNumber-").concat(post.postId, "\"></label>\n\t\t\t<button class=\"commentsButton\">\uF05E</button>\n\t\t\t\n\t\t\t</div>\n\t\t\t\n\t\t\t<div class=\"commentSection\" data-post-id=\"").concat(post.postId, "\">\n\t\t\t    <span class=\"showCommentsButton\" id=\"showCommentsButton\" data-post-id=\"").concat(post.postId, "\">Comments</span>\n\t\t\t\t<br>\n\t\t\t\t<div class=\"commentsContainer\"\t\n\t\t\t\t  id=\"commentsContainer-").concat(post.postId, "\"\n\t\t\t\t  data-post-id=\"").concat(post.postId, "\">\n\t\t\t\t</div>\n\t\t\t\t\t<div class=\"createComment\">\n\t\t\t         <textarea class=\"commentInput\" placeholder=\"Write a comment...\" data-post-id=\"").concat(post.postId, "\"></textarea>\n\t\t\t         <button class=\"submitCommentButton restricted\" data-post-id=\"").concat(post.postId, "\">Submit</button>\n\t\t\t\t\t </div>\n\t\t\t    </div>\n\t\t\t</div>\t\n\t\t\t\t<br>\n\t\t\t\t<br>\n\t\t\t\t<br>\n\t\t\t\t\n\t\t\t\n\t\t\n\t\t");
                        var profileImage = postElem.querySelector('.otherProfileImage');
                        loadOtherProfilePicture(username, profileImage);
                        feedContainer.appendChild(postElem);
                        loadLikers(post.postId);
                        loadComments(post.postId);
                        var carousel = postElem.querySelector(".carousel");
                        if (!carousel)
                            return;
                        var items = carousel.querySelectorAll(".item");
                        var nextButton = postElem.querySelector(".nextButton");
                        var prevButton = postElem.querySelector(".previousButton");
                        var track = carousel.querySelector(".track");
                        if (!nextButton || !prevButton)
                            return;
                        var current = 0;
                        function showCurrent() {
                            if (!track)
                                return;
                            track.style.transform = "translateX(-".concat(current * 100, "%)");
                        }
                        showCurrent();
                        if (items.length === 1) {
                            nextButton.classList.add("restricted");
                            prevButton.classList.add("restricted");
                        }
                        else {
                            nextButton.addEventListener("click", function () {
                                current++;
                                if (current >= items.length) {
                                    current = 0;
                                }
                                showCurrent();
                            });
                            prevButton.addEventListener("click", function () {
                                current--;
                                if (current < 0) {
                                    current = items.length - 1;
                                }
                                showCurrent();
                            });
                        }
                    });
                    return [2 /*return*/];
            }
        });
    });
}
function loadComments(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var commentsContainer_1, res, comments, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    commentsContainer_1 = document.getElementById("commentsContainer-".concat(postId));
                    if (!commentsContainer_1) {
                        console.error("Container not found for postId: ".concat(postId));
                        return [2 /*return*/];
                    }
                    // Clear previous comments (optional but usually desired)
                    commentsContainer_1.innerHTML = '';
                    return [4 /*yield*/, fetch("/api/displayComments/".concat(postId))];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch comments: ".concat(res.status));
                    }
                    return [4 /*yield*/, res.json()];
                case 2:
                    comments = _a.sent();
                    if (!comments.length) {
                        commentsContainer_1.innerHTML = "<p style=\"color: gray;\">No comments yet.</p>";
                        return [2 /*return*/];
                    }
                    comments.forEach(function (comment) {
                        var text = comment.comment;
                        var username = comment.username;
                        var date = new Date(comment.date).toLocaleDateString();
                        var commentElem = document.createElement('div');
                        commentElem.className = 'commentCreated';
                        // Replace these fields with your actual Comment properties
                        commentElem.innerHTML = "\n\t\t\t<div id=\"commentUserAndPic\">\n\t\t\t\t<div class=\"commentProfilePic\">\n\t\t\t\t\t<img class=\"profileImage\">\n\t\t\t\t</div>\n\t\t\t\t<a class=\"commentUsername\">".concat(username, "</a>\n\t\t\t</div>\t \n\t\t\t<label style=\"color:white;\" id='commentValueId'>").concat(text, "</label>\n\t\t\t<label style=\"color:gray;\">").concat(date, "</label>\n\t\t\t");
                        var profileImage = commentElem.querySelector('.profileImage');
                        loadOtherProfilePicture(username, profileImage);
                        commentsContainer_1.appendChild(commentElem);
                    });
                    console.log('Success!');
                    console.log('Slime');
                    console.log('Loaded comments:', comments);
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _a.sent();
                    console.error('Error loading comments:', err_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
/*
document.addEventListener('click', (e)=>{
    const target = e.target as HTMLElement;
    const postId = Number(target.dataset.postId);

    const showComments = target.closest<HTMLButtonElement>('.showCommentsButton');
    const commentsContainer = target.closest<HTMLDivElement>('.commentsContainer');
    
    if(showComments) {
        commentsContainer?.classList.add("active");
        
        console.log("Show comments button initiated! " + postId );
        
    }
    
    
});



/*
showComments.forEach(button =>{
    button.addEventListener('click' ,()=>{
    console.log("Show Comments initiate!");
    /*
    const postId = Number(button.dataset.postId);
    const commentsContainer = document.getElementById(`commentsContainer${postId}`) as HTMLDivElement;
    loadComments(postId);
    
    button.addEventListener('click', ()=> {
        button.classList.toggle('active');
        if(button.classList.contains('active')) {
            commentsContainer.classList.add('active');
            console.log("Main Feed.ts is active!");
        } else {
            commentsContainer.classList.remove('active');
        }
        
        
    });
    
    });
});
*/
/*
showComments.forEach(button => {
    button.addEventListener('click', () => {
        const postId = Number(button.dataset.postId);

        const isActive = button.classList.toggle('active');
        console.log("Button clicked for post:", postId);

        const commentsContainer = document.getElementById(
            `commentsContainer-${postId}`
        ) as HTMLDivElement;

        if (isActive) {
            commentsContainer.classList.add('active');

            // 🔥 THIS WAS MISSING
            loadComments(postId);

        } else {
            commentsContainer?.classList.remove('active');
        }
    });
});
*/
console.log("David Benavifez");
document.addEventListener('DOMContentLoaded', function () {
    loadCurrentUser();
    //   loadFeed();   // populates the feed
    loadContents();
    loadDraft();
    loadProfilePicture();
});
function likeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_2;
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
                    return [2 /*return*/, true];
                case 2:
                    err_2 = _b.sent();
                    console.error(err_2);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function unlikeContent(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_3;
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
                    return [2 /*return*/, true];
                case 2:
                    err_3 = _b.sent();
                    console.error(err_3);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
document.addEventListener('click', function (e) { return __awaiter(_this, void 0, void 0, function () {
    var target, postId, isActive, err_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                target = e.target.closest('.likeButton');
                if (!target)
                    return [2 /*return*/];
                postId = Number(target.dataset.postId);
                isActive = target.classList.contains('active');
                _a.label = 1;
            case 1:
                _a.trys.push([1, 7, , 8]);
                if (!isActive) return [3 /*break*/, 3];
                return [4 /*yield*/, unlikeContent(postId)];
            case 2:
                _a.sent();
                target.classList.remove('active');
                console.log('Post unliked!');
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, likeContent(postId)];
            case 4:
                _a.sent();
                target.classList.add('active');
                console.log('Post liked!');
                _a.label = 5;
            case 5: return [4 /*yield*/, loadLikers(postId)];
            case 6:
                _a.sent();
                return [3 /*break*/, 8];
            case 7:
                err_4 = _a.sent();
                console.error(err_4);
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/];
        }
    });
}); });
function loadLikers(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var likeWindow_1, likeButton, res, likes, likesNumber, err_5;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    likeWindow_1 = document.getElementById("likerWindow-".concat(postId));
                    likeButton = document.getElementById("likeButtonId-".concat(postId));
                    if (!likeButton) {
                        console.error("Not Found For Post Id: ".concat(postId));
                        return [2 /*return*/];
                    }
                    likeWindow_1
                        .querySelectorAll(".testElement")
                        .forEach(function (el) { return el.remove(); });
                    return [4 /*yield*/, fetch("/api/retrieveLikers/".concat(postId))];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch likes");
                    }
                    return [4 /*yield*/, res.json()];
                case 2:
                    likes = _a.sent();
                    // ------------------
                    // Render likers
                    // ------------------
                    likes.forEach(function (liker) {
                        var testElem = document.createElement("div");
                        testElem.className = "testElement";
                        testElem.innerHTML = "\n\t\t\t<div id=\"likerProfilePicId\" class=\"likerProfilePic\">\n\t\t\t<img id=\"profilePictureId\" class=\"profilePicture\">\n\t\t\t</div>                \n\t\t\t<label class=\"likers\">".concat(liker.username, "</label>\n            ");
                        var profilePicture = testElem.querySelector('.profilePicture');
                        loadOtherProfilePicture(liker.username, profilePicture);
                        likeWindow_1.appendChild(testElem);
                    });
                    likesNumber = document.getElementById("likesNumber-".concat(postId));
                    if (likesNumber) {
                        likesNumber.textContent = likes.length.toString();
                    }
                    isContentLikedByUser(postId);
                    return [3 /*break*/, 4];
                case 3:
                    err_5 = _a.sent();
                    console.error(err_5);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function isContentLikedByUser(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var likeWindow, likeButton, username, likers, liked;
        var _a, _b;
        return __generator(this, function (_c) {
            likeWindow = document.getElementById("likerWindow-".concat(postId));
            likeButton = document.getElementById("likeButtonId-".concat(postId));
            username = (_b = (_a = document.getElementById("usernameId")) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.trim();
            likers = Array.from(likeWindow.querySelectorAll(".likers"));
            liked = likers.some(function (label) { var _a; return ((_a = label.textContent) === null || _a === void 0 ? void 0 : _a.trim()) === username; });
            likeButton === null || likeButton === void 0 ? void 0 : likeButton.classList.toggle("active", liked);
            return [2 /*return*/];
        });
    });
}
cancelDraft.addEventListener("click", function () {
    var fullDraftContainer = document.querySelector('.draftContainerPositioning');
    var user = document.querySelector('.username');
    var username = user.innerText;
    cancelPost(username);
    fullDraftContainer.classList.add('hide');
    unblurTheFeed();
    unrestrictContainers();
    loadDraft();
});
function cancelPost(username) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_6;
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
                    err_6 = _b.sent();
                    console.log("Error: ", err_6);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function deleteItem(postId) {
    return __awaiter(this, void 0, void 0, function () {
        var res, err_7;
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
                    err_7 = _b.sent();
                    console.log(err_7);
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
            console.log("Delete Button");
            console.log("Post Id: " + postId);
            deleteItem(postId);
        }
        unrestrictCreateButtons();
        return [2 /*return*/];
    });
}); });
/*SubmitComment*/
document.addEventListener('click', function (e) { return __awaiter(_this, void 0, void 0, function () {
    var target, postId, postIdNumber, textarea, response, err_8;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                target = e.target;
                postId = target.dataset.postId;
                postIdNumber = Number(target.dataset.postId);
                if (!target.classList.contains('submitCommentButton')) return [3 /*break*/, 5];
                textarea = document.querySelector(".commentInput[data-post-id=\"".concat(postId, "\"]"));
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
                            comment: textarea.value,
                            postId: postId
                        })
                    })];
            case 2:
                response = _b.sent();
                if (!response.ok) {
                    console.error('Failed to submit content');
                    return [2 /*return*/];
                }
                return [3 /*break*/, 4];
            case 3:
                err_8 = _b.sent();
                console.log("Error");
                return [3 /*break*/, 4];
            case 4:
                console.log(textarea.value);
                console.log("".concat(postId));
                console.log("Suuuu");
                loadComments(postIdNumber);
                _b.label = 5;
            case 5: return [2 /*return*/];
        }
    });
}); });
/*
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;

        if (target.classList.contains('showCommentsButton')) {
            const postId = Number(target.dataset.postId);

            loadComments(postId);
        }
    });
    
*/
var postAllBtn = document.getElementById('postContentId'); // "Post All Drafts" button
postAllBtn === null || postAllBtn === void 0 ? void 0 : postAllBtn.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var captionInput, fullDraftContainer, moreSection, drafts, csrfToken, csrfHeader, response, error_1;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                console.log("Bn");
                if (!draftContainer)
                    return [2 /*return*/];
                captionInput = document.getElementById('titleInputId');
                fullDraftContainer = document.querySelector(".draftContainerPositioning");
                moreSection = document.getElementById('moreSection');
                if (!fullDraftContainer)
                    return [2 /*return*/];
                if (!moreSection)
                    return [2 /*return*/];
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
                moreSection.classList.remove('active');
                finalizeContentContainer.classList.remove('active');
                */
                moreSection.classList.remove("hide");
                fullDraftContainer.classList.add('hide');
                finalizeContentContainer.classList.remove('active');
                unblurTheFeed();
                unrestrictContainers();
                unrestrictCreateButtons();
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
postButton.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var statusInput, status, csrfToken, csrfHeader, fullDraftContainer, draftContainer, response, err_9;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                statusInput = document.getElementById('statusInput');
                status = statusInput.value;
                csrfToken = (_b = document.querySelector('meta[name="_csrf"]')) === null || _b === void 0 ? void 0 : _b.content;
                csrfHeader = (_c = document.querySelector('meta[name="_csrf_header"]')) === null || _c === void 0 ? void 0 : _c.content;
                fullDraftContainer = document.querySelector(".draftContainerPositioning");
                draftContainer = document.getElementById('draftContainerId');
                if (!fullDraftContainer)
                    return [2 /*return*/];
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
                loadDraft();
                fullDraftContainer.classList.remove("hide");
                return [2 /*return*/];
        }
    });
}); });
var morePostButton = document.getElementById('morePostButton');
morePostButton.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
    var moreSection, fullDraftContainer, moreStatusContainer, statusInput, status, csrfToken, csrfHeader, response, err_10;
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                moreSection = document.getElementById('moreSection');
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
                err_10 = _d.sent();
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
fileInput.addEventListener("change", function (event) { return __awaiter(_this, void 0, void 0, function () {
    var csrfToken, csrfHeader, formData, res, data, err_11;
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
                err_11 = _d.sent();
                console.error(err_11);
                return [3 /*break*/, 5];
            case 5:
                ;
                return [2 /*return*/];
        }
    });
}); });
// Select the container and posts
var draftPostsSelector = '.draftPost';
var dragged = null;
if (draftContainer) {
    // 1️⃣ Make each post draggable
    draftContainer.querySelectorAll(draftPostsSelector).forEach(function (post) {
        post.setAttribute('draggable', 'true');
        post.addEventListener('dragstart', function (e) {
            var _a;
            dragged = post;
            post.classList.add('dragging');
            console.log('Drag started:', post.dataset.id);
            // Required for Firefox
            (_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.setData('text/plain', '');
            e.dataTransfer.effectAllowed = 'move';
        });
        post.addEventListener('dragend', function () {
            post.classList.remove('dragging');
            dragged = null;
            draftContainer.querySelectorAll('.drag-over').forEach(function (el) {
                return el.classList.remove('drag-over');
            });
        });
    });
    // 2️⃣ Handle dragover
    draftContainer.addEventListener('dragover', function (e) {
        e.preventDefault(); // Allow drop
        var target = e.target.closest(draftPostsSelector);
        // Remove previous drag-over classes
        draftContainer.querySelectorAll('.drag-over').forEach(function (el) { return el.classList.remove('drag-over'); });
        if (target && target !== dragged) {
            target.classList.add('drag-over');
        }
    });
    // 3️⃣ Handle drop
    draftContainer.addEventListener('drop', function (e) {
        e.preventDefault();
        var targetEl = e.target.closest(draftPostsSelector);
        if (!dragged)
            return;
        if (!targetEl || targetEl === dragged) {
            draftContainer.appendChild(dragged);
        }
        else {
            draftContainer.insertBefore(dragged, targetEl);
            targetEl.classList.remove('drag-over');
        }
        dragged.classList.remove('dragging');
        // 4️⃣ Get new order
        var postIds = [];
        draftContainer.querySelectorAll(draftPostsSelector).forEach(function (el) {
            var id = el.dataset.id;
            if (id)
                postIds.push(Number(id));
        });
        console.log('New order:', postIds);
        // 5️⃣ Send updated order to backend
        fetch('/api/update-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postIds)
        })
            .then(function (res) {
            if (!res.ok)
                throw new Error('Failed to update order');
            console.log('Order updated on server!');
        })
            .catch(function (err) { return console.error('Error updating order:', err); });
    });
}
/*
ALL COMMENTED CODES

async function loadLikers(postId: number) {
    try {
        const likeButtonId = document.getElementById(`likeButtonId-${postId}`);
        
        if (!likeButtonId) {
            console.error(`Not Found For Post Id: ${postId}`);
            return;
        }
        
        const res = await fetch (`/api/retrieveLikers/${postId}`);
        
        if(!res.ok) {
            throw new Error(`Failed to fetch likes: ${res.status}`);
        }
        
        const like : Likes[] = await res.json();
        
        like.forEach(likers => {
            const testElem = document.createElement("div");
            const likesNumber = document.getElementById(`likesNumber-${likers.postId}`) as HTMLLabelElement;
            testElem.className = 'testElement';
            testElem.innerHTML =
            `
            <label class="likers">${likers}</label>
            `;
            
        /*	if (testElem.querySelector("likers")) {
                likeButtonId.classList.toggle("active");
            }
            else {
                console.log("Nuh");
            
            
            likesNumber.textContent = likerElements.length.toString();
            
        const likerElements = document.querySelector(".likers");
            console.log(likerElements);
            console.log(likesNumber);
            console.log(testElem);
        });
                
        console.log(like);
        
    } catch (err) {
    }
}  */
/* LIKE and UNLIKE logic*/
/*
document.addEventListener('click', async (e) => {
  const target = e.target as HTMLElement;

  if (!target.classList.contains('likeButton')) return;

  const postId = Number(target.dataset.postId);
  const isLiked = target.classList.contains('active');

  try {
    const response = await fetch('/api/likeContent', {
      method: isLiked ? 'DELETE' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        [header || '']: token || ''
      },
      body: JSON.stringify({ postId })
    });

    if (!response.ok) {
      console.log('Request failed');
      return;
    }

    // only toggle AFTER success (important)
    target.classList.toggle("active");
  //  loadLikers(postId);

  } catch (err) {
    console.error(err);
  }
});
*/
