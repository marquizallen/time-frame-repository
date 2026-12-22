const contentsContainer = document.getElementById('postsContainer') as HTMLDivElement;
const contentClicked = document.getElementById("contentsClicked") as HTMLDivElement;
const commentsSection = document.getElementById("commentsContainerId") as HTMLDivElement;
const interactions = document.getElementById("interactionModal") as HTMLDivElement;
const commentId = document.getElementById('commentId') as HTMLDivElement;

const likersNumber = document.getElementById("likersNumber") as HTMLLabelElement;
const likersId = document.getElementById("likersId") as HTMLDivElement;
const contentCaption = document.querySelector<HTMLDivElement>(".contentCaption");

const blackout = document.getElementById('blackout') as HTMLDivElement;


console.log("Kristi");
console.log("Soulmate");
console.log("Sadf");
console.log("He");
console.log("Eds");

likersNumber.addEventListener("click", (e)=> {
	likersId.classList.toggle("active");
	if(!contentCaption) return;
	
	if(likersId.classList.contains("active")) {
		commentsSection.classList.remove("active");
		commentId.classList.add("hide");
		contentCaption.classList.add("hide");
	} else {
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
const followingLabel = document.querySelector('.followingLabel');
const followerLabel = document.querySelector('.followerLabel');

const followersContainer = document.getElementById("userFollowersId") as HTMLDivElement;
const followingContainer = document.getElementById("userFollowingId") as HTMLDivElement;

const followingModal = document.getElementById("followingModal") as HTMLDivElement;
const fullFollowModal = document.getElementById('fullFollowModal') as HTMLDivElement;

const followerBtn = document.getElementById('followerBtn') as HTMLButtonElement;
const followingBtn = document.getElementById('followingBtn') as HTMLButtonElement;

const closeFollow = document.getElementById('closeFollowBtn') as HTMLButtonElement;

closeFollow.addEventListener("click", async()=> {
	closeFollowing();
});


followingLabel?.addEventListener("click", ()=> {
	fullFollowModal.classList.add("active");
	followerBtn.classList.remove("active");
	followersContainer.classList.remove("active");
	showFollowing();
	
	
});
followerLabel?.addEventListener("click", ()=> {
	fullFollowModal.classList.add("active");
	followingBtn.classList.remove("active");		
	followingContainer.classList.remove("active");
	showFollowers();	
});

followingBtn.addEventListener("click", (e)=> {
	if(followingBtn.classList.contains("active")){
		e.stopPropagation();	
	} else {
		showFollowing();
		followerBtn.classList.remove("active");
		followersContainer.classList.remove("active");
			
	}	
});

followerBtn.addEventListener("click", (e)=> {
	if(followerBtn.classList.contains("active")){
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
const homeButton = document.getElementById('homeButton') as HTMLButtonElement;
const searchButton = document.getElementById('searchButton') as HTMLButtonElement;
const searchBar = document.getElementById('searchBarContainer') as HTMLButtonElement;

homeButton.addEventListener("click", ()=> {
	return window.location.href = "/mainFeed";
	
});

searchButton.addEventListener("click", ()=>{
	const isActive = searchBar.classList.toggle('active');
	
	if(isActive){
		contentsContainer.classList.add("restricted");
	} else {
		contentsContainer.classList.remove("restricted");
	}
});




// Some functions //

async function closeFollowing () {
	fullFollowModal.classList.remove("active");
	followersContainer.classList.remove("active");
	followingContainer.classList.remove("active");
	followingModal.classList.remove("active");	
	
	contentsContainer.classList.remove("restricted");
}

function showFollowers () {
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


document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const content = target.closest(".item") as HTMLDivElement;
	
	if(content) {
	
	contentClicked.classList.toggle("active");
    content.classList.add("active");
    commentsSection?.classList.add("active");
	interactions.classList.toggle("active");
	
	contentsContainer.classList.toggle("restricted", true);
	blackout.classList.toggle("active", true);
	
}
	console.log(contentClicked);
	console.log(commentsSection);
	console.log(interactions);
});

document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    const closeBtn = target.closest(".closeModal");
	const contentsInside = target.closest(".contentsInside") as HTMLDivElement;
	

    if (!closeBtn) return;
	
    contentClicked.classList.remove("active");
    commentsSection?.classList.remove("active");
	contentsInside.classList.add("hide");
	interactions.classList.remove("active");
	
	contentsContainer.classList.toggle("restricted", false);
	blackout.classList.toggle("active", false);
	
	likersId.classList.remove("active");
	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const followerUser = target.closest(".followerUsername") as HTMLAnchorElement;
	const currentUser = document.getElementById("currentUser") as HTMLParagraphElement;
	
	if(followerUser){
		let follower:string = followerUser.innerText;
		let current:string = currentUser.innerText;
		
		if(follower === current) {
			return window.location.href = "/profile";
		} else {
			return window.location.href=`/otherProfile?username=${encodeURIComponent(follower)}`;
		}	
	}	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const followingUser = target.closest(".followingUsername") as HTMLAnchorElement;
	const currentUser = document.getElementById("currentUser") as HTMLParagraphElement;
	
	if(followingUser){
		let following:string = followingUser.innerText;
		let current:string = currentUser.innerText;
		
		if(following === current) {
			return window.location.href ="/profile";
			
		} else {
			return window.location.href=`/otherProfile?username=${encodeURIComponent(following)}`;
		}
		
		
	}
	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const userComment = target.closest('.userComment') as HTMLAnchorElement;
	const currentUser = document.getElementById("currentUser") as HTMLParagraphElement;
	
	if(userComment){
		let commentUsername:string = userComment.innerText;
		let current:string = currentUser.innerText;
		
		if(commentUsername === current) {
			return window.location.href = "/profile";
		} else {
			return window.location.href=`/otherProfile?username=${encodeURIComponent(commentUsername)}`;
		}
	}
	
	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const likerUsername = target.closest('.likerUsername') as HTMLElement;
	const usersUsername = document.getElementById('currentUser') as HTMLHeadingElement;
	
	if(likerUsername){
		let likerUser: string = likerUsername.innerText;
		let usersUser: string = usersUsername.innerText;
		
		if(likerUser === usersUser) {
			return window.location.href = "/profile";
				} else {
					return window.location.href=`/otherProfile?username=${encodeURIComponent(likerUser)}`;
					
				}		
			
		}
	}
);


// EVENT LISTENERS FOR MORE INTERACTIVITY //

const commentInput = document.getElementById('commentInputId') as HTMLTextAreaElement;
const submitCommentBtn = document.getElementById('submitCommentId') as HTMLButtonElement;

commentInput.addEventListener("input", ()=>{
	if(commentInput.value.trim()==="") {
		submitCommentBtn.classList.toggle("restricted", true);
	} else {
		submitCommentBtn.classList.toggle("restricted", false);	
	
	}
	
});




