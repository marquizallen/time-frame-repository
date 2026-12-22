const container = document.getElementById("postsContainer") as HTMLDivElement;
const contentClicked = document.getElementById("contentsClicked") as HTMLDivElement;
const contentModal = document.getElementById('contentsModal') as HTMLDivElement;
const interactionModal = document.getElementById('interactionModal') as HTMLDivElement;
const carousel = document.querySelector('.carousel') as HTMLDivElement;


const profilePage = document.getElementById("profilePageId");
const commentsSection = document.getElementById("commentsContainerId") as HTMLDivElement;
const commentId = document.getElementById('commentId') as HTMLDivElement;

const wrapper = document.getElementById("modalWrapperId") as HTMLDivElement;
const closeButton = document.getElementById("closeModal") as HTMLButtonElement;
const interactions = document.getElementById("interactionModal") as HTMLDivElement;

const likersNumber = document.getElementById("likersNumber") as HTMLLabelElement;
const likersId = document.getElementById("likersId") as HTMLDivElement;
const contentCaption = document.querySelector<HTMLDivElement>(".contentCaption");

const blackout = document.getElementById('blackout') as HTMLDivElement;


console.log("waon");
console.log("Affection");
console.log("Sss");
console.log("Led");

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


container?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const content = target.closest(".contentsTest") as HTMLDivElement;
	
	if(content) {
	contentClicked.classList.toggle("active");
    content.classList.add("active");
    commentsSection?.classList.add("active");
	interactions.classList.toggle("active");
	blackout.classList.toggle("active");
	
	container.classList.add("restricted");
	
	}
	
	if(!content.classList.contains("active")){
		blackout.classList.remove("active");
	}
	
	console.log(contentClicked);
	console.log(commentsSection);
	console.log(interactions);
});



document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	
	const carousel = target.closest('.carousel');
	if(!carousel) return;
	
	restrictCreateButtons();
	
	
})

document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    const closeBtn = target.closest(".closeModal");
	const contentsInside = target.closest(".contentsInside") as HTMLDivElement;
	

    if (!closeBtn) return;

	const content = target.closest(".contentsTest") as HTMLDivElement;
    contentClicked.classList.remove("active");
    commentsSection?.classList.remove("active");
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
const createStatus = document.getElementById('createStatus') as HTMLButtonElement;
const createMedia = document.getElementById('createMedia') as HTMLButtonElement;
const fileInput = document.getElementById('fileInput') as HTMLInputElement;
const statusPostContainer = document.getElementById('statusPostContainer') as HTMLDivElement;
const cancelButton = document.getElementById('cancelButton') as HTMLButtonElement;
const showFinalizedButton = document.getElementById('showFinalizeContentId') as HTMLButtonElement;
const finalizeContentContainer = document.getElementById('finalizeContentId') as HTMLDivElement;

const moreSection = document.getElementById('moreSection') as HTMLDivElement;
const moreCreateStatus = document.getElementById('moreCreateStatus') as HTMLButtonElement;
const moreCreateMedia = document.getElementById('moreCreateMedia') as HTMLButtonElement;
const moreStatusCancel = document.getElementById('moreStatusCancel') as HTMLButtonElement;

const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement;
const moreStatusContainer = document.getElementById('moreStatusContainer') as HTMLDivElement;
const finalizeContainer = document.getElementById('finalizeContentId') as HTMLDivElement;
const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
const isDraftContainerActive = draftContainer.classList.toggle("active");
const finalizeCancelBtn = document.getElementById('cancelButtonId') as HTMLButtonElement;

const timeframeId = document.getElementById('timeframeId') as HTMLSelectElement;
const bcadTimeframe = document.getElementById('bcadTimeframe') as HTMLDivElement;
const gregorianTimeframe = document.getElementById('gregorianTimeframe') as HTMLDivElement;

console.log("Merci!");
console.log("Thinking obo");
console.log("Baton Rouge");


if(isDraftContainerActive) {
	moreSection.classList.add("active");
} else {
	moreSection.classList.remove("active");
}

if(!draftContainer.classList.contains("hide")) {
	console.log("Not Hidden")
} else {
	console.log("Hidden");
}


createStatus.addEventListener("click", ()=> {
	statusPostContainer.classList.add("active");
	if(statusPostContainer.classList.contains("active")) {
		container.classList.add("restricted");
		contentClicked.classList.remove("active");
		interactionModal.classList.remove("active");
		blackout.classList.add("active");
		
		restrictCreateButtons();
	}
		
});

createMedia.addEventListener("click", ()=> {
	
	
	contentClicked.classList.remove("active");
	interactionModal.classList.remove("active");
	fileInput.click();
	
});

cancelButton.addEventListener("click", ()=> {
	statusPostContainer.classList.remove("active");
	container.classList.remove("restricted");
	blackout.classList.remove("active");
	unrestrictCreateButtons();
	
});

moreCreateStatus.addEventListener('click', ()=> {
	moreStatusContainer.classList.add("active");
	fullDraftContainer.classList.add("hide");
	
});

moreCreateMedia.addEventListener("click", ()=> {
	fileInput.click();
});


moreStatusCancel.addEventListener('click', ()=> {
	fullDraftContainer.classList.remove("hide");
	moreStatusContainer.classList.remove("active");	
});


showFinalizedButton.addEventListener('click', ()=>{
	finalizeContentContainer.classList.toggle('active');
	moreSection.classList.add("hide");
	
	
});
finalizeCancelBtn.addEventListener('click', ()=> {
	console.log("My huuurt");
	moreSection.classList.remove("hide");
	
	finalizeContentContainer.classList.remove('active');
	
});

if(draftContainer.classList.contains("active")){
	moreSection.classList.add("active");
} else {
	moreSection.classList.remove("active");
}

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
=======================================
=	D	A	S	H	B	O	A	R	D =
=======================================
*/
const homeButton = document.getElementById('homeButton') as HTMLButtonElement;
const searchButton = document.getElementById('searchButton') as HTMLButtonElement;
const editProfile = document.getElementById("editProfile") as HTMLButtonElement;
const logoutButton = document.getElementById('logoutButton') as HTMLButtonElement;
const searchBar = document.getElementById('searchBarContainer') as HTMLDivElement;


homeButton.addEventListener("click", ()=> {
	console.log("Home");
	return window.location.href = "/mainFeed";
	
});

editProfile.addEventListener("click", ()=> {
	return window.location.href = "/settingsPage";
});

searchButton.addEventListener("click", ()=> {
	const isActive = searchBar.classList.toggle('active');
	
	if(isActive) {
		container.classList.add("restricted");
	} else {
		container.classList.remove("restricted");
	}
	
});




/*
----------------------------------------
---F	U	N	C	T	I	O	N	S---	
----------------------------------------
*/ 
async function closeFollowing () {
	fullFollowModal.classList.remove("active");
	container.classList.remove("restricted");
	unrestrictCreateButtons();
}

function showFollowers () {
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

const commentInput = document.getElementById('commentInputId') as HTMLTextAreaElement;
const submitCommentBtn = document.getElementById('submitCommentId') as HTMLButtonElement;

commentInput.addEventListener("input", ()=>{
	if(commentInput.value.trim()==="") {
		submitCommentBtn.classList.toggle("restricted", true);
	} else {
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
document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const commentUsername = target.closest('#commentUsername') as HTMLAnchorElement;
	const usersUsername = document.getElementById('usernameProfile') as HTMLHeadingElement;
	
	if(commentUsername) {
		let commentUser : string = commentUsername.innerText;
		let usersUser: string = usersUsername.innerText;
		
		if(commentUser === usersUser) {
			return window.location.href = "/profile";
		} else {
			return window.location.href=`/otherProfile?username=${encodeURIComponent(commentUser)}`;
			
		}		
		
	}
	
	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const followerUsername = target.closest('.followerUsername') as HTMLAnchorElement;

	if(followerUsername) {
		let followerUser:string = followerUsername.innerText;
		return window.location.href=`/otherProfile?username=${encodeURIComponent(followerUser)}`;
	}	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const followingUsername = target.closest(".followingUsername") as HTMLAnchorElement;	
	
	if(followingUsername) {
		let followingUser:string = followingUsername.innerText;
		return window.location.href=`/otherProfile?username=${encodeURIComponent(followingUser)}`;	
	}
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const likerUsername = target.closest('.likerUsername') as HTMLElement;
	const usersUsername = document.getElementById('usernameProfile') as HTMLHeadingElement;
	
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


