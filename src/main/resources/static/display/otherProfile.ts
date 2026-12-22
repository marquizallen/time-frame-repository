interface UserProfile {
    username: string;
    profileBio: string;
    followers: number;
    following: number;
    isFollowing: boolean;
}
interface Posts {
	contents:any;
	blockId: number;
	postId: number;
	contentType: string;
	sequenceNumber: number;
	caption: string;
	time: string;
	date: string;
	userId:string;
	values: string;
	username: string;
}


type PostWithContents = {
	postId: number;
	username: string;
	contents: Posts[];
}

interface Likes {
	userId: string;
	username: string;
	postId: number;
}
interface LikesResponse {
    likers: Likes[];
    likedByCurrentUser: boolean;
}

interface FollowResponse {
	following: Follows[];
	followedByCurrentUser: boolean;
}

interface Follows {
	following: string;
	follower: string;
	
}


interface Comment { 
	username: string;
	comment: string;
	postId: number;
	date: string;
}

console.log("Kristi");
console.log("Maybe");
console.log("Da");
console.log("Da");
console.log("sss");


const params = new URLSearchParams(window.location.search);
const username = params.get("username");
let currentProfile: UserProfile | null = null;

const token = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement).content;
const header = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement).content;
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


async function loadContents() {
    const params = new URLSearchParams(window.location.search);
    const username = params.get("username");
	if(!username) {
		console.log("Username not found");
		return;
	}
    const res = await fetch(
        `/api/otherUserContents?username=${encodeURIComponent(username)}`
    );
	
    const posts = await res.json();
	if (posts.length === 0) {
		const container = document.getElementById("postsContainer") as HTMLDivElement;
		        console.log("Nothing to be seen!");
		        container.innerHTML = `
				<div id="emptyMessageContainer">				
				<h1 id="emptyLogo"></h1>
		        <p class="empty-message">No contents to be shown.</p>
				</div>	
		        `; 
		        return;
		    }
    console.log(posts);
	renderPosts(posts);
	
}

function renderPosts(posts: PostWithContents[]) {
    const container = document.getElementById("postsContainer");
	const likeButton = document.getElementById('likeButtonId') as HTMLButtonElement;
	const likersNumber = document.getElementById('likersNumber') as HTMLLabelElement;
	
    if (!container) return;
    container.innerHTML = "";
    posts.forEach(post => {

		const date = post.contents?.[0]?.date;
		const time = post.contents?.[0]?.time;

		const formattedDate = new Date(date).toLocaleDateString();
		const formattedTime = time
				  ? new Date(time).toLocaleTimeString([], {
				      hour: "numeric",
				      minute: "2-digit",
				      hour12: true
				    })
				  : "";

		const div = document.createElement("div");
        div.className = "contentsTest";
		div.id = `contentsTest-${post.postId}`
		
		div.dataset.postId = String(post.postId);	
		likeButton.dataset.postId = String(post.postId);
		likersNumber.dataset.postId = String(post.postId);
		
        div.innerHTML = `
            <div class="carousel">
			<p class="dateTimeValue">${formattedDate}</p>
			<p class="dateTimeValue">${formattedTime}</p>
                ${post.contents.map((c: Posts) => {
                    if (c.contentType === "TEXT") {
                        return `<div class="item" id='item-${post.postId}' data-post-id="${post.postId}">${c.values}</div>`;
                    }

                    if (c.contentType === "IMAGE") {
                        return `
                            <div class="item" id='item-${post.postId}' data-post-id="${post.postId}">
                                <img src="${c.values}" />
                            </div>
                        `;
                    }
                    return '';
                }).join('')}
            </div> 
        `;
		
		
        container.appendChild(div);
		
		
		div.addEventListener('click', async () => {
			console.log('clicked');
			const postId = Number(div.dataset.postId);
			loadLikes(postId);
			await loadComments(postId);
			console.log(post);	
			clickedPost(post);		
			
			
			await renderPostCaption(post.postId);
	});
        // ------------------------
        // CAROUSEL LOGIC
        // ------------------------

		// Fade carousel logic
		const items = div.querySelectorAll<HTMLElement>(".item");

		console.log("items:", items.length);

		let current = 0;
		let interval: number;

		// 🔥 force first slide visible immediately
		if (items.length > 0) {
		    items.forEach(i => i.classList.remove("active"));
		    items[0].classList.add("active");
		}

		div.addEventListener("mouseenter", () => {
		    interval = window.setInterval(() => {
		        items[current].classList.remove("active");

		        current = (current + 1) % items.length;

		        items[current].classList.add("active");
		    }, 1500);
		});

		div.addEventListener("mouseleave", () => {
		    clearInterval(interval);

		    current = 0;

		    items.forEach(i => i.classList.remove("active"));
		    if (items.length > 0) {
		        items[0].classList.add("active");
		    }
		});
		console.log("Code 123: " + post.contents);
     })
};




function clickedPost(post: PostWithContents) {
    const container = document.getElementById("contentsClicked");
    if (!container) return;

    container.innerHTML = "";

    const div = document.createElement("div");
    div.className = "contentsInside";
    div.dataset.postId = String(post.postId);

	div.innerHTML = `
	<button id="closeModal" class="closeModal"> X </button>
	    <div class="modalCarousel">
	        <div class="modalViewport">
	            <div class="modalTrack">
	                ${post.contents.map((c: Posts) => {
	                    if (c.contentType === "TEXT") {
	                        return `
	                            <div class="modalSlide">
	                                <div class="modalText">
	                                    ${c.values}
	                                </div>
	                            </div>
	                        `;
	                    }

	                    if (c.contentType === "IMAGE") {
	                        return `
	                            <div class="modalSlide">
	                                <img src="${c.values}" />
	                            </div>
	                        `;
	                    }

	                    return '';
	                }).join('')}
	            </div>
	        </div>
			
			
			<button class="modalBtn prev">❮</button>
	        <button class="modalBtn next">❯</button>
	    </div>
	`;

    container.appendChild(div);

	const carousel = div.querySelector(".modalCarousel");
	if (!carousel) return;

	const track = carousel.querySelector<HTMLElement>(".modalTrack");
	const slides = carousel.querySelectorAll<HTMLElement>(".modalSlide");

	const prevBtn = carousel.querySelector<HTMLButtonElement>(".modalBtn.prev");
	const nextBtn = carousel.querySelector<HTMLButtonElement>(".modalBtn.next");

	if (!track || !prevBtn || !nextBtn || slides.length === 0) return;

	let current = 0;

	function updateModalCarousel() {
	    track!.style.transform = `translateX(-${current * 100}%)`;
	}

	nextBtn.addEventListener("click", () => {
	    current = (current + 1) % slides.length;
	    updateModalCarousel();
	});

	prevBtn.addEventListener("click", () => {
	    current = (current - 1 + slides.length) % slides.length;
	    updateModalCarousel();
	});
	console.log("Code: " + post.contents);

	updateModalCarousel();	
}
function showSlide(items: NodeListOf<Element>, index: number) {
    items.forEach((item, i) => {
        item.classList.toggle("active", i === index);
    });
}

async function isFollowing() {
	const usernameProfile = document.getElementById('usernameProfile') as HTMLHeadingElement;
	const followButton = document.querySelector('.followButton') as HTMLButtonElement;
	let username:string = usernameProfile.innerText;
	
	try {
		const res = await fetch(`/api/isFollowing?username=${encodeURIComponent(username)}`);
		const response:FollowResponse = await res.json();
		
		followButton.classList.toggle("active", response.followedByCurrentUser);
		
		console.log("Response: " + response);
		console.log("Is following: " + res);
		
		if(followButton.classList.contains("active")){
			followButton.innerText = "Following";
			} else {
			followButton.innerText = "Follow";
			}
		} catch(err) {
			console.log(err);
		}
	
}
isFollowing();

async function loadContentsWhenClicked(postId: number) {
    try {
        const res = await fetch('/api/otherUserContents');
        const posts: PostWithContents[] = await res.json();

        console.log("API response:", posts);

        const post = posts.find(p => p.postId === postId);

        if (!post) {
            console.warn("Post not found:", postId);
            return;
        }

        clickedPost(post);

    } catch (err) {
        console.error("Failed to load contents:", err);
    }
	loadComments(postId);
}

const contentsContainer = document.querySelectorAll<HTMLElement>(".item");
contentsContainer.forEach(content => {
	const postId = Number(content.dataset.postId);
	loadContentsWhenClicked(postId);
	}
);

document.addEventListener('DOMContentLoaded', () => {
	const contentsContainer: NodeListOf<HTMLDivElement> = document.querySelectorAll('.contentsTest');
	console.log(contentsContainer.length);
	
	async function loadComments(postId: number) {
		const res = await fetch(`/api/displayComments/${postId}`);
		if (!res.ok) {
			throw new Error(`Failed to fetch comments: ${res.status}`);
		}
		const comments: Comment[] = await res.json();
		console.log(comments);
	}
	contentsContainer.forEach(content => {
		content.addEventListener('click', () => {
			console.log('clicked');

			const postId = Number(content.dataset.postId);
			console.log(postId);		
			loadComments(postId);
			loadLikes(postId);
					
		});
	});

});
loadContents();

async function loadUserProfilePicture (username: string) {
	const res = await fetch(
	     `/api/otherUserContents/profilePicture?username=${encodeURIComponent(username)}`
	 );
	 const photoUrl = await res.text();
	 renderProfilePicture(photoUrl);
}
function renderProfilePicture(photoUrl: string) {
	const profileImage = document.getElementById('profileImage') as HTMLImageElement;
	profileImage.src = photoUrl;
}
const userProfile = document.getElementById('usernameProfile') as HTMLHeadingElement;
loadUserProfilePicture(userProfile.innerText);

async function loadOtherProfilePicture(username:string,profileImage: HTMLImageElement) {
    const res = await fetch(
        `/api/otherUserContents/profilePicture?username=${encodeURIComponent(username)}`
    );
    const photoUrl = await res.text();
    profileImage.src = photoUrl;
}




async function loadPostCaption(postId: number): Promise<string> {
	const res = await fetch (`/api/usercontents/${postId}`);
	console.log(res);
	return await res.text();
}

async function renderPostCaption(postId: number) {
    const container = document.querySelector('.contentCaption');

    if (!container) return;
    const caption = await loadPostCaption(postId);
    container.innerHTML = caption;
}

async function renderFollowers(username: string) {
	const container = document.querySelector('.userFollowers');
	if(!container) return;
	const follower:string[] = await loadFollowers(username);
	console.log("RENDER FOLLOWER ",follower);
	
	container.innerHTML = "";
	
	follower.forEach(followers =>{; 
	const div = document.createElement("div");
	div.className = "followerClass";
	div.innerHTML =
	`
	<div class="followerProfilePic">
	<img class="profilePicture">
	</div>
	
	<a id="followerUsernameId" class="followerUsername">		
	${followers}
	</a>
	`;
	const profilePicture = div.querySelector('.profilePicture') as HTMLImageElement;
	loadOtherProfilePicture(followers, profilePicture);
	
	
	container.appendChild(div);
	});
	
	
	
			
}

async function renderFollowing(username: string){
	const container = document.querySelector('.userFollowing');
	if(!container) return;
	
	const following:string[] = await loadFollowing(username);
	container.innerHTML = "";
	
	following.forEach(followings =>{
		const div = document.createElement("div");
		div.className = "followingClass";
		div.innerHTML = 
		`
		<div class="followerProfilePic">
		<img class="profilePicture">
		</div>
		
		<a id="followingUsernameId" class="followingUsername">
		${followings}
		</a>
		`;
		container.appendChild(div);	
		
		const profilePicture = div.querySelector('.profilePicture') as HTMLImageElement;
		loadOtherProfilePicture(followings, profilePicture);
	});
}


let liked = false;

async function loadLikes(postId: number) {

    const res = await fetch(`/api/likersFromProfile/${postId}`, {
        cache: "no-store"
    });

    const response: LikesResponse = await res.json();

    const likeButton = document.getElementById(
        "likeButtonId"
    ) as HTMLButtonElement;

    likeButton.dataset.postId = String(postId);

    likeButton.classList.toggle(
        "active",
        response.likedByCurrentUser
    );

    renderLikers(response.likers);
}
async function renderLikers(likers: Likes[]) {
    const likersDiv = document.getElementById("likersId");
    const likersNumber = document.getElementById("likersNumber") as HTMLLabelElement;

    if (!likersDiv || !likersNumber) return;

    likersDiv.innerHTML = "";

    likers.forEach(liker => {
        const user = document.createElement("div");
        user.className = "likerDiv";
        user.innerHTML = 
		`
		<div class="likerProfilePicture">
		<img class="profileImage">
		</div>
				
		<a class="likerUsername"> 
		${liker.username}
		</a>
		`
		const profileImage = user.querySelector('.profileImage') as HTMLImageElement;
		loadOtherProfilePicture(liker.username, profileImage)

        likersDiv.appendChild(user);
    });

    likersNumber.textContent =
        `${likers.length} like${likers.length === 1 ? "" : "s"}`;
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
async function loadFollowers(username: string) {
	const followerLabel = document.querySelector('.followerCount') as HTMLLabelElement;
	
	const res = await fetch(`/api/userFollowers?username=${encodeURIComponent(username)}`);
	const followers = await res.json();
	
	followerLabel.innerHTML = followers.length.toString();
	
	console.log("Followers: ", followers);
	return followers;
}

async function loadFollowing(username: string){
	const res = await fetch(`/api/userFollowing?username=${encodeURIComponent(username)}`);
	const following = await res.json();
	console.log("Following: ", following);
	
	return following;
	
}

async function followUser(username: string){
	try {
		await fetch(`/api/followUser?username=${encodeURIComponent(username)}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				[header || '']: token || ''}, 
				
				body: JSON.stringify({
					username,
				}),
			});
		
			} catch (err) {
				console.log(err);
		}
}
async function unfollowUser(username: string){
	try {
		await fetch(`/api/unfollowUser?username=${encodeURIComponent(username)}`,{
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
				[header || '']: token || ''},
				
				body: JSON.stringify ({
					username,
				}),	
			}	
		)		
	} catch (err) {
		console.log("Error: ", err);
		
	}
}
const followButton = document.getElementById("followButton") as HTMLButtonElement;
followButton.addEventListener("click", async() =>{
	const isUserFollowed = followButton.classList.contains("active");
	
	const username = document.getElementById("usernameProfile") as HTMLHeadingElement;
	const user = username.innerText;
	
	if(isUserFollowed) {
		await unfollowUser(user);
		console.log("Unfollowed: " + user);
		followButton.classList.remove("active");
		followButton.innerHTML = "Follow";
		} else {
		await followUser(user);
		console.log("Followed: " + user);
		followButton.classList.add("active");
		followButton.innerText = "Following";
	}
	
	loadFollowers(user);

	
});

const user = document.getElementById("usernameProfile") as HTMLHeadingElement;
const userValue = user.innerText;

loadFollowers(userValue);
renderFollowers(userValue);

loadFollowing(userValue);
renderFollowing(userValue);

async function likeContent(postId: number) {
    try {
        const res = await fetch('/api/likeContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                [header || '']: token || ''
            },
            body: JSON.stringify({
                postId
            })
        });

        if (!res.ok) {
            throw new Error("Failed to like content");
        }

    } catch (err) {
        console.error(err);
    }
}


async function unlikeContent(postId: number) {
    try {
        const res = await fetch('/api/unlikeContent', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                [header || '']: token || ''
            },
            body: JSON.stringify({
                postId
            })
        });

        if (!res.ok) {
            throw new Error("Failed to unlike content");
        }

    } catch (err) {
        console.error(err);
    }
}
document.querySelectorAll<HTMLButtonElement>(".likeButton"
).forEach(button => {
	button.addEventListener("click", async () => {
	    const postId = Number(button.dataset.postId);

	    if (!postId) return;
	    const isActive = button.classList.contains("active");
		
	    if (isActive) {
	        await unlikeContent(postId);
	    } else {
	        await likeContent(postId);
	    }
	    await loadLikes(postId);
	});
 });



async function loadComments(postId: number) {
		const res = await fetch(`/api/displayComments/${postId}`);
		if (!res.ok) {
			throw new Error(`Failed to fetch comments: ${res.status}`);
		}
		const comments: Comment[] = await res.json();
		console.log(comments);
		renderComments(comments);		
}/*
async function loadAllComments() {
	const res = await fetch ('/api/displayComments');
	
	if(!res.ok) {
		throw new Error(`Failed: ${res.status}`);
	}
	const comments: Comment[] = await res.json();
	renderComments(comments);
	
}
*/
async function submitComment(postId: number){
	const commentInput = document.getElementById("commentInputId") as HTMLTextAreaElement;
	try {
		const res = await fetch('/api/submitComment', {
			method: 'POST',
			headers: {
				'Content-Type' : 'application/json',
				[header || '']: token || ''},
				
				body: JSON.stringify ({
					comment: commentInput.value,
					postId: postId	
				})
				
			});
		} catch (err) {
			console.log(err);
		}
		loadComments(postId);
	
}


const submitCommentId = document.getElementById("submitCommentId") as HTMLButtonElement;
submitCommentId.addEventListener("click", async () => {
	const commentInput = document.getElementById("commentInputId") as HTMLTextAreaElement;
	const contentsInside = document.querySelector<HTMLElement>(".contentsInside");
	if(!contentsInside) return;
	const postId = Number(contentsInside.dataset.postId);
	await submitComment(postId);
	
	commentInput.value = "";

	
});
function renderComments(comments: Comment[]) {
	const container = document.getElementById("commentsContainerId");
	console.log("Rendering", comments);
	if (!container) return;

	container.innerHTML = "";
	comments.forEach(comment => {
		const div = document.createElement("div");
		div.className = "comment";
		const date = new Date(comment.date).toLocaleDateString();
		div.innerHTML = 
		`
		<div id=userAndProfile>
			<div class="commentProfilePicture">
				<img class="profileImage">
			</div>
			<a id="userCommentId" class="userComment">${comment.username}</a>
		</div>
		
		<p class="profileComment">${comment.comment}</p> 
		<p class="commentDate">${date}</p>
		
		
		`;
		const profilePicture = div.querySelector('.profileImage') as HTMLImageElement;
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