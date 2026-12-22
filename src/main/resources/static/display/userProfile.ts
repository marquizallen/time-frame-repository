// ---------------- Interfaces ----------------
interface Post {
	id: number;
	content: string;
	username: string;
	date:string;
	time:string;
}

interface Posts {
	contents:any;
	blockId: number;
	postId: number;
	contentType: string;
	sequenceNumber: number;
	caption: string;
	date: string;
	time: string;
	
	happenedAt: string;
	userId:string;
	values: string;
	username: string;
}

interface UserProfile {
    username: string;
    profileBio: string;
    followers: number;
    following: number;
    isFollowing: boolean;
    posts: Post[];
}

type PostWithContents = {
	postId: number;
	username: string;
	contents: Posts[];
}

interface Comment { 
	username: string;
	comment: string;
	postId: number;
	date: string;
	commentId: number;
}
interface Likes {
	userId: string;
	username: string;
	postId: number;
}

interface Follows {
	username: string;
	following: string;
	follower: string;
	
}
interface DraftPost{
	postId: number;
	userId: string;
	contentType: string;
	sequenceNumber: number;
	caption: string;
	createdAt: string;
	happenedAt: string;
	values: string;
}
interface LikesResponse {
    likers: Likes[];
    likedByCurrentUser: boolean;
}


let currentProfile: UserProfile | null = null;


// ---------------- API ---------------- //

const contentsContainer = document.querySelectorAll<HTMLElement>(".contentsTest");

console.log("SDd");
console.log("Ooo");
console.log("Parn");
console.log("Tea");

const token = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement).content;
const header = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement).content;
async function fetchProfile(username: string): Promise<UserProfile> {
    console.log("Fetching profile for:", username);
    const res = await fetch(`/api/users/${username}`, { credentials: 'same-origin' });

    if (!res.ok) {
        throw new Error("User not found: " + res.status);
    }

    const data = await res.json();
    console.log("Fetched profile data:", data);
    return data;
}
async function loadContents() {
	const res = await fetch ('/api/usercontents')
	const posts : PostWithContents[] = await res.json();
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

async function loadPostCaption(postId: number): Promise<string> {
	const res = await fetch (`/api/usercontents/${postId}`);
	console.log(res);
	return await res.text();
}

async function loadOtherProfilePicture(username: string,profileImage: HTMLImageElement) {
    const res = await fetch(
        `/api/otherUserContents/profilePicture?username=${encodeURIComponent(username)}`
    );
    const photoUrl = await res.text();
    profileImage.src = photoUrl;
}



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
async function loadFollowers(username: string) {
	const res = await fetch(`/api/userFollowers?username=${encodeURIComponent(username)}`);
	const followers = await res.json();
	
	console.log("Followers: ", followers);
	return followers;
}
async function loadFollowing(username: string){
	const res = await fetch(`/api/userFollowing?username=${encodeURIComponent(username)}`);
	const following = await res.json();
	console.log("Following: ", following);
	
	return following;
	
}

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
async function deleteComment(commentId: number){
	const commentDiv = document.querySelector(".comment") as HTMLDivElement;
	
	try {
		if(!commentDiv)return;
		
		
		const res = await fetch('/api/comments/deleteComment', {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
				[header || '']: token || '' },
				body: JSON. stringify({
					commentId
				}),
		});
		if(!res.ok) {
			throw new Error ('Unable to delete comment');
		}
		
		
	} catch(err) {
		console.log(err);
	}
	
	
	
}
async function deletePost(postId: number) {
	try {
		const res = await fetch(`/api/usercontents/${postId}`, {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
				[header || '']: token || ''},
				body: JSON.stringify({
					postId,
				}),
			});
			if(!res.ok) {
				throw new Error('Failed to delete post');
			}
		} catch(err){
			console.error(err);
		}
		loadContents();
		loadContentsWhenClicked(postId);
}

document.addEventListener("click", (e)=>{
	const blackout = document.getElementById('blackout') as HTMLDivElement;
	const postsContainer = document.getElementById('postsContainer') as HTMLDivElement;
	const contentsClicked = document.getElementById('contentsClicked') as HTMLDivElement;
	const interactionModal = document.getElementById('interactionModal') as HTMLDivElement;
	const target = e.target as HTMLElement;
	const contentsInside = document.querySelector<HTMLElement>(".contentsInside");
	
	if(!contentsInside) return;
	if(!postsContainer) return;
		
	if(target.classList.contains('deleteContent')) {
		postsContainer.classList.remove("restricted");
		
		const postId = Number(contentsInside.dataset.postId);
		console.log("Delete Post: " + postId);
		
		deletePost(postId);	
		
		contentsClicked.classList.remove("active");
		interactionModal.classList.remove("active");
		blackout.classList.remove("active");
		
	}	
	
});
	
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

const likeButtonId = document.getElementById("likeButtonId") as HTMLButtonElement;
likeButtonId.addEventListener("click", async (e) =>{
	const contentsInside = document.querySelector<HTMLElement>(".contentsInside");
	const isButtonActive = likeButtonId.classList.contains('active');
	
	if(!contentsInside) return;
	const postId = Number(contentsInside.dataset.postId);
	
	if(isButtonActive) {
		await unlikeContent(postId);
		likeButtonId.classList.remove('active');
		console.log("Post unliked: " + postId);	
	} else {
		await likeContent(postId);
		likeButtonId.classList.toggle('active');
		console.log("Post liked: " + postId);
	}
	loadLikes(postId);

});

const submitCommentId = document.getElementById("submitCommentId") as HTMLButtonElement;
submitCommentId.addEventListener("click", async (e) => {
	const target = e.target as HTMLElement;
	const commentDiv = target.closest<HTMLElement>(".comment");
	
	const contentsInside = document.querySelector<HTMLElement>(".contentsInside");
	const commentInput = document.getElementById('commentInputId') as HTMLTextAreaElement;
	if(!contentsInside) return;
	const postId = Number(contentsInside.dataset.postId);
	
	commentDiv?.classList.add("submitComment");
				commentDiv?.addEventListener("animationstart", ()=> {
						
					
					});
	submitComment(postId);
	
	
	commentInput.value = "";
	
	
	
});



async function loadContentsWhenClicked(postId: number) {
    try {
        const res = await fetch('/api/usercontents');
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
}
contentsContainer.forEach(content => {
	const postId = Number(content.dataset.postId);
	loadContentsWhenClicked(postId);	
});

loadContents();


async function loadComments(postId: number) {
		const res = await fetch(`/api/displayComments/${postId}`);
		if (!res.ok) {
			throw new Error(`Failed to fetch comments: ${res.status}`);
		}
		const comments: Comment[] = await res.json();
		console.log(comments);
		renderComments(comments);		
}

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

// ---------------- Rendering ----------------
function renderProfile(profile: UserProfile) {
    console.log("Rendering profile:", profile);
    const usernameEl = document.getElementById("usernameProfile");
    const bioEl = document.getElementById("userBio");
    const followersEl = document.getElementById("followersCount");
    const followingEl = document.getElementById("followingCount");
    const followBtn = document.getElementById("followButton") as HTMLButtonElement;

    if (!usernameEl || !bioEl || !followersEl || !followingEl || !followBtn) return;

    usernameEl.textContent = `@${profile.username}`;
    bioEl.textContent = profile.profileBio;
    followersEl.textContent = profile.followers.toString();
    followingEl.textContent = profile.following.toString();
    followBtn.textContent = profile.isFollowing ? "Unfollow" : "Follow";
	
	
	
}

async function renderPostCaption(postId: number) {
    const container = document.querySelector('.contentCaption');

    if (!container) return;
    const caption = await loadPostCaption(postId);
    container.innerHTML = caption;
}

function renderPosts(posts: PostWithContents[]) {
    const container = document.getElementById("postsContainer");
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
		console.log("DATE: " + date);
				
        div.innerHTML = `
            <div class="carousel">
				<p class="dateTimeValue">${formattedDate}</p>
				<p class="dateTimeValue">${formattedTime}</p>
			
                ${post.contents.map((c: Posts) => {
					
                    if (c.contentType === "TEXT") {
                        return `
			
						<div class="item" id='item-${post.postId}' data-post-id="${post.postId}">${c.values}</div>`;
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
			console.log(postId);
			loadComments(postId);
			loadLikes(postId);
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
});
}
function clickedPost(post: PostWithContents) {
    const container = document.getElementById("contentsClicked");
    if (!container) return;

    container.innerHTML = "";

    const div = document.createElement("div");
    div.className = "contentsInside";
    div.dataset.postId = String(post.postId);

	div.innerHTML = `
	<div id="toggleDiv">
	<button id="deleteContentId" class="deleteContent">  </button>
	</div>
	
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

	updateModalCarousel();
	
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



function renderComments(comments: Comment[]) {
    const container = document.getElementById("commentsContainerId");
    if (!container) return;

    container.innerHTML = "";

    comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment";
		div.dataset.commentId = String(comment.commentId)
		const date = new Date(comment.date).toLocaleDateString();

        div.innerHTML = `
		<div id="userAndProfile">
			<div class="commentProfilePicture">
			<img class="profilePicture">
			</div>   
		<a id="commentUsername">${comment.username}</a>	
		</div>
		
		
				           
		<p class="profileComment">${comment.comment}</p>
		<p class="commentDate">${date}</p>	
		<button class="deleteComment">x</button>
        `;

	
		const profilePicture = div.querySelector('.profilePicture') as HTMLImageElement;
        loadOtherProfilePicture(comment.username, profilePicture);
		container.appendChild(div);
		
    });
}
async function renderFollowers(username: string) {
	const container = document.querySelector('.userFollowers');
	if(!container) return;
	const follower:string[] = await loadFollowers(username);
	console.log("RENDER FOLLOWER ",follower);
	
	container.innerHTML = "";
	
	follower.forEach(followers =>{ 
		
	const div = document.createElement("div");
	div.className = "followerClass";
	div.innerHTML =
	`
	<div class="followerProfilePic">
	<img class="profilePicture">
	</div>
	
	<a class="followerUsername" id="followerUsernameId">
	${followers}
	</a>
	`;
	
	const profilePicture = div.querySelector('.profilePicture') as HTMLImageElement;
		

	loadOtherProfilePicture(followers ,profilePicture);
	container.appendChild(div);
	
	console.log("FOLLOWERS: " + followers);
	console.log("FOLLOWER: " + follower);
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
		
		<a class="followingUsername" id="followingUsernameId">		
		${followings}
		</a>		
		`
		;
		const profilePicture = div.querySelector('.profilePicture') as HTMLImageElement;
		loadOtherProfilePicture(followings, profilePicture);
		
		container.appendChild(div);	
	});
}
const user = document.getElementById("usernameProfile") as HTMLHeadingElement;
const userValue = user.innerText;

loadFollowers(userValue);
renderFollowers(userValue);

loadFollowing(userValue);
renderFollowing(userValue);

function showSlide(items: NodeListOf<Element>, index: number) {
    items.forEach((item, i) => {
        item.classList.toggle("active", i === index);
    });
}

// ---------------- Event Handler ----------------


// ---------------- Init ----------------
async function init() {
    const params = new URLSearchParams(window.location.search);
    const username = params.get("username");
    if (!username) return;

    try {
        currentProfile = await fetchProfile(username);
        renderProfile(currentProfile);
		
		await loadContents();
    
    } catch (err) {
        console.error("Failed to load profile", err);
    }

    const followBtn = document.getElementById("followButton") as HTMLButtonElement;
  
}

// Wait for DOM to load before running
document.addEventListener("DOMContentLoaded", init);
/*
!!!!
DRAFT AND CONTENT FINALIZATION
!!!!
*/ 


const createStatusContainer = document.getElementById('statusPostContainer') as HTMLSpanElement;
const moreOptions = document.getElementById('moreOptsButtonId') as HTMLButtonElement;
const showComments: NodeListOf<HTMLSpanElement> = document.querySelectorAll('.showCommentsButton');
const feedCells = document.querySelectorAll('.feedCell');
const moreSection = document.getElementById('moreSection') as HTMLDivElement;
const finalizeContentContainer = document.getElementById('finalizeContentId') as HTMLDivElement;
const cancelDraft = document.getElementById('cancelDraft') as HTMLButtonElement;//DRAFTS CODEBLOCKS // 

const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
const draftWrapper = document.getElementById('draftWrapperId') as HTMLDivElement;
const dateOccured = document.getElementById('dateInputId') as HTMLInputElement;

const statusInput = document.getElementById('statusInput') as HTMLTextAreaElement;
const postButton = document.getElementById('postButton') as HTMLButtonElement;

const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement;
const container = document.getElementById("postsContainer") as HTMLDivElement;


async function restrictContents() {
	container.classList.add("restricted");	
}
async function unrestrictContents() {
	container.classList.remove("restricted");
}
async function loadDates() {
    const res = await fetch("/dates/months");
    const months: string[] = await res.json();

    const monthSelection = document.getElementById("monthSelect") as HTMLSelectElement;
    const daySelection = document.getElementById("daySelect") as HTMLSelectElement;

    // Clear existing options
    monthSelection.innerHTML = "";

    // Populate months
    months.forEach(month => {
        const option = document.createElement("option");
        option.value = month;
        option.textContent = month;

        monthSelection.appendChild(option);
    });

    // Function to populate days
    function populateDays() {
        daySelection.innerHTML = "";
        let days = 31;
		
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
        for (let i = 1; i <= days; i++) {
            const option = document.createElement("option");
            option.value = i.toString();
            option.textContent = i.toString();
            daySelection.appendChild(option);
        }
    }

    // Populate days for the initially selected month
    populateDays();

    // Repopulate whenever the month changes
    monthSelection.addEventListener("change", populateDays);
}

const blackout = document.getElementById('blackout') as HTMLDivElement;
async function loadDraft() {
	
	const res = await fetch('/api/showDrafts');
	const draftPosts: DraftPost[] = await res.json();
	
	draftContainer.innerHTML = '';

	console.log("Active");
	
	draftPosts.forEach(draftPost => {
		const draftEl = document.createElement('div');
		draftEl.classList.add('draftContent');
		draftEl.id = `draftContent-${draftPost.postId}`;
		
		draftEl.dataset.postId = String(draftPost.postId);
		
		const deleteButton = document.createElement('button');
		
		deleteButton.classList.add('deleteButton');
		deleteButton.id = `deleteButtonId-${draftPost.postId}`;
		deleteButton.innerText = "x";
		
		deleteButton.dataset.postId = String(draftPost.postId);
		
		const value = draftPost.values;
		
		
		if(
			value.startsWith('http')){
		draftEl.innerHTML =
		`<div id="draftPostId" class="draftPost" draggable="true" data-id="${draftPost.postId}">
		<img src="${value}"/>
		</div>
		`
		
		} else if (!draftPost.values.startsWith('http'))
			{
		createStatusContainer.classList.remove('active');	
		draftEl.innerHTML =
		`<div id="draftPostId" class="draftPost" draggable="true" data-id="${draftPost.postId}">${value}</div>`
		}
		
		draftEl.appendChild(deleteButton);
		draftContainer.appendChild(draftEl);
		
		console.log("Drafts loaded!");	
		console.log("Draft post length: " + draftPosts.length);
		});	
		if(draftPosts.length > 0) {
			restrictContents();
			fullDraftContainer.classList.remove("hide");
			
		} else {
			unrestrictContents();
			fullDraftContainer.classList.add("hide");
			blackout.classList.remove("active");
			
		}	
		
}
async function loadProfilePicture() {
	const res = await fetch('/api/usercontents/profilePicture');
	const photoUrl = await res.text();
	renderProfilePicture(photoUrl);
}
function renderProfilePicture(photoUrl: string) {
    const profilePicture = document.getElementById(
        'profileImage'
    ) as HTMLImageElement;

    profilePicture.src = photoUrl;
}


		
		postButton.addEventListener('click', async()=> {
				const statusInput = document.getElementById('statusInput') as HTMLTextAreaElement;
				const status = statusInput.value;
				
				const csrfToken = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement)?.content;
				const csrfHeader = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement)?.content;
				
				const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
				
				try {
					const response = await fetch('/api/draft', {
						method: 'POST',
						headers: {
							'Content-Type': 'application/json',
							[csrfHeader || '']: csrfToken || '' },
							
							body: JSON.stringify({
								contentType: 'TEXT',
								caption: 'Status Input',
								values: status
							})				
							
						});
						loadDraft();
						
					
						if(!response.ok) {
							console.error('Failed to submit content');
							return;
						}
					} catch (err) {
						console.log("Error");
					
				}
				console.log("Success!");
				fullDraftContainer.classList.remove("hide");
				}
				);
				
	const morePostButton = document.getElementById('morePostButton') as HTMLButtonElement;
	morePostButton.addEventListener('click', async()=> {
			const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement;
			const moreStatusContainer = document.getElementById('moreStatusContainer') as HTMLDivElement;
			const statusInput = document.getElementById('moreStatusInput') as HTMLTextAreaElement;
			const status = statusInput.value;
			const csrfToken = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement)?.content;
			const csrfHeader = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement)?.content;
						
						
				try {
					const response = await fetch('/api/draft', {
						method: 'POST',
						headers: {
							'Content-Type': 'application/json',
							[csrfHeader || '']: csrfToken || '' },
									
							body: JSON.stringify({
							contentType: 'TEXT',
							caption: 'Status Input',
							values: status
							})							
					});
										
					if(!response.ok) {
						console.error('Failed to submit content');
						return;
						}
					} catch (err) {
						console.log("Error");
							
						}
						console.log("Success!");
						moreStatusContainer.classList.remove("active");
						fullDraftContainer.classList.remove("hide");
						
						await loadDraft();	
						} 		
				); 
				
				
		const fileInput = document.getElementById('fileInput') as HTMLInputElement;
		fileInput.addEventListener("change", async(event)=>{
				const csrfToken = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement)?.content;
				const csrfHeader = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement)?.content;
						
				event.preventDefault();	
						
				if (!fileInput.files || fileInput.files.length === 0) return;
						
				const formData = new FormData();
				formData.append("content_type", "IMAGE");
				formData.append("image", fileInput.files[0]);
						
					try {
						const res = await fetch('/api/mediaDraft', {
							method: 'POST',
							headers:{
							[csrfHeader || '']: csrfToken || '' },
									
							body: formData,
							credentials: "same-origin"
								});
									 
							if (res.ok) {
							console.log("Upload successful!");
							loadDraft();
							} 
							else {
								console.error("Upload failed", res.status);
							} 
											
							const data = await res.json(); 
						}catch (err) {
								console.error(err);
						};
					});	
		
		cancelDraft.addEventListener("click", ()=> {
			const blackout = document.getElementById('blackout') as HTMLDivElement;
			const user = document.getElementById('usernameProfile') as HTMLHeadingElement;
			const username = user.innerText;
			
			blackout.classList.remove("active");
			cancelPost(username);
			
			
		});

		async function cancelPost(username: string) {
			try {
				const res = await fetch (`/api/showDrafts/cancel?username=${encodeURIComponent(username)}`, {
					method: 'DELETE',
					headers: {
						'Content-Type': 'application/json',
						[header || '']: token || ''},
						
						body: JSON.stringify({
							username,
						}),
					}
					);
					
					if(!res.ok) {
						throw new Error ('Failed to cancel post');
					}
				} catch (err) {
					console.log("Error: ", err);
				}
				loadDraft();
		}
		async function deleteItem(postId: number){
			try {
				const res = await fetch('/api/showDrafts/deleteItem', {
					method: 'DELETE',
					headers: {
						'Content-Type': 'application/json',
						[header || '']: token || ''},
						body: JSON.stringify({
							postId,
						}),
					});
					if(!res.ok){
						throw new Error('Failed to delete item');
					}
				} catch(err){
					console.log(err);
			} 
			loadDraft(); 
		}

		document.addEventListener('click', async(e)=>{
			const target = e.target as HTMLElement;
	
			if(target.classList.contains('deleteButton')){
				const postId = Number(target.dataset.postId);
				
				unrestrictContents();
				console.log("Delete Button");
				console.log("Post Id: " + postId);
				
				deleteItem(postId);				
			}			
		});
		document.addEventListener("click", async (e) => {
		    const target = e.target as HTMLElement;
		    const commentDiv = target.closest<HTMLElement>(".comment");

		    if (!commentDiv) return;
		    if (!target.closest(".deleteComment")) return;

		    const commentId = Number(commentDiv.dataset.commentId);
			console.log(commentId);

		    if (Number.isNaN(commentId)) {
		        console.error("Invalid comment ID");
		        return;
		    }

		    try {
		        await deleteComment(commentId);
				commentDiv.classList.add("deleteFade");
						commentDiv.addEventListener("animationend", ()=> {
							commentDiv.remove();
						
						});
				
		    } catch (err) {
		        console.error(err);
		    }
		});
		
		
		const postAllBtn = document.getElementById('postContentId'); // "Post All Drafts" button

		postAllBtn?.addEventListener('click', async () => {
			  if (!draftContainer) return;

			    // Get form values once
			const blackout = document.getElementById('blackout') as HTMLDivElement;
				
		
			  const captionInput = document.getElementById('titleInputId') as HTMLInputElement;
			  
			  const moreSection = document.getElementById('moreSection') as HTMLDivElement;

		
			    // Collect all drafts
			    const drafts = Array.from(
			        draftContainer.querySelectorAll<HTMLDivElement>('.draftPost')
			    )
			        .map((draftEl, index) => {
			            const img = draftEl.querySelector('img');

			            const values = img
			                ? img.getAttribute('src')
			                : draftEl.textContent?.trim() || null;

			            const isImage = !!img;

			            return {
			                contentType: isImage ? 'IMAGE' : 'TEXT',
			                sequenceNumber: index + 1,
			                caption: captionInput.value,
			              
			                values
			            };
			        })
			        .filter(d => d.values !== null && d.values !== '');

			    if (drafts.length === 0) {
			        console.error('No drafts to post');
			        return;
			    }

			    const csrfToken = (document.querySelector(
			        'meta[name="_csrf"]'
			    ) as HTMLMetaElement)?.content;

			    const csrfHeader = (document.querySelector(
			        'meta[name="_csrf_header"]'
			    ) as HTMLMetaElement)?.content;

			    try {
			        const response = await fetch('/api/postContent/all', {
			            method: 'POST',
			            headers: {
			                'Content-Type': 'application/json',
			                ...(csrfHeader && csrfToken
			                    ? { [csrfHeader]: csrfToken }
			                    : {})
			            },
			            body: JSON.stringify({ drafts })
			        });

			        if (!response.ok) {
			            throw new Error(`Request failed: ${response.status}`);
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
			        Array.from(
			            draftContainer.querySelectorAll('.draftPost')
			        ).forEach(draftEl => draftEl.remove());

			    } catch (error) {
			        console.error('Error posting drafts:', error);
			    }
				loadContents();
			});				
loadDraft();
loadDates();
loadProfilePicture();		
/*
FUNCTIONS
*/ 
const createBtns = document.querySelectorAll('.createBtn');

async function restrictCreateButtons(){
	createBtns.forEach(createBtn=>{
		createBtn.classList.add("restricted");
	});
}

async function unrestrictCreateButtons(){
	createBtns.forEach(createBtn=>{
		createBtn.classList.remove("restricted");
	});
}
