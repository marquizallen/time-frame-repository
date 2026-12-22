const mainFeed = document.getElementById('mainFeedContainer');

const toggleBtn = document.getElementById('toggleBtn')as HTMLButtonElement;
const menuSelection = document.getElementById('menuSelection') as HTMLDivElement;

const statusPost = document.getElementById('statusPost') as HTMLDivElement;
const statusPostContainer = document.getElementById('statusPostContainer') as HTMLDivElement;

const statusTextArea = document.getElementById('statusInput') as HTMLInputElement;
const postButton = document.getElementById('postButton') as HTMLButtonElement;

const feedCells = document.querySelectorAll('.feedCell');
const cancelButton = document.getElementById('cancelButton');
const commentsTestId = document.getElementById('commentsTestId');

const postCommentButton = document.getElementById('commentButton') as HTMLSpanElement;
const showComments: NodeListOf<HTMLSpanElement> = document.querySelectorAll('.showCommentsButton');

const commentsContainer = document.querySelector('.commentsContainer') as HTMLElement | null;
const postCommentContainer = document.getElementById('commentPostContainer') as HTMLDivElement;
const submitCommentButton = document.querySelector('.submitCommentButton') as HTMLButtonElement;

const searchBar = document.getElementById('searchBarContainer') as HTMLDivElement;


const mediaPost = document.getElementById('mediaPost') as HTMLSpanElement;
const fileInput = document.getElementById('fileInput') as HTMLInputElement;

const contentMenuSelection = document.getElementById('contentMenuSelection') as HTMLDivElement;
const createNewContent = document.getElementById('createNewContent') as HTMLSpanElement;
const createStatus = document.getElementById('createStatus') as HTMLButtonElement;
const createBtns = document.querySelectorAll('.createBtn');
const createMedia = document.getElementById('createMedia') as HTMLButtonElement;
const closeTheMenu = document.getElementById('closeMenuSelection') as HTMLSpanElement;
const cancelDraft = document.getElementById('cancelDraft') as HTMLButtonElement;

const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
const finalizeContent = document.getElementById('finalizeContentId') as HTMLDivElement;

const moreOptsSection = document.getElementById('moreSection') as HTMLDivElement;


const showFinalizedButton = document.getElementById('showFinalizeContentId') as HTMLButtonElement;
const finalizeContentContainer = document.getElementById('finalizeContentId') as HTMLDivElement;

const finalizeCancelBtn = document.getElementById('cancelButtonId') as HTMLButtonElement;
const commentSection: NodeListOf<HTMLDivElement> = document.querySelectorAll('.commentSection');

const moreSection = document.getElementById('moreSection') as HTMLDivElement;
const moreCreateStatus = document.getElementById('moreCreateStatus') as HTMLButtonElement;
const moreCreateMedia = document.getElementById('moreCreateMedia') as HTMLButtonElement;
const moreStatusCancel = document.getElementById('moreStatusCancel') as HTMLButtonElement;
const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement;
const moreStatusContainer = document.getElementById('moreStatusContainer') as HTMLDivElement;

const timeframeId = document.getElementById('timeframeId') as HTMLSelectElement;
const bcadTimeframe = document.getElementById('bcadTimeframe') as HTMLDivElement;
const gregorianTimeframe = document.getElementById('gregorianTimeframe') as HTMLDivElement;

const isDraftContainerActive = draftContainer.classList.toggle("active");
const draftPost = document.querySelectorAll<HTMLDivElement>('.draftPost');

const homeButton = document.getElementById('homeLogo') as HTMLButtonElement;
const settingsButton = document.getElementById('settingsLogo') as HTMLButtonElement;
const searchButton = document.getElementById('searchLogo') as HTMLButtonElement;
const logoutDiv = document.getElementById('logOutLogo') as HTMLButtonElement;
const logoutForm = document.getElementById('logoutForm') as HTMLFormElement;

const allNavButtons = document.querySelectorAll('.innerContents');

console.log("Sad");
console.log("Clicky");
console.log("Sddd");

if(isDraftContainerActive) {
	moreSection.classList.add("active");
} else {
	moreSection.classList.remove("active");
}

if(!draftContainer.classList.contains("hide")) {
	console.log("Not Hidden")
} else {
	console.log("Hidden");
	createBtns.forEach(createBtn=>{
		createBtn.classList.remove("restricted");
	});
}


async function blurTheFeed(){
	feedCells.forEach((cell) => {
		cell.classList.add('blurred');
	});	
}

async function unblurTheFeed(){
	feedCells.forEach((cell)=> {
		cell.classList.remove('blurred');
		
	});
	
}

homeButton.addEventListener("click", ()=> {
	return window.location.href = "/mainFeed";
	
});

settingsButton.addEventListener("click", ()=> {
	return window.location.href ="/settingsPage";
});

logoutDiv.addEventListener("click", ()=>{
	logoutForm.submit();
});


async function redirectToProfile() {
	return window.location.href ="/profilePage"
	
}

/*
finalizeCancelBtn.addEventListener('click', ()=> {
	finalizeContent.classList.remove('active');	
});
*/

moreCreateStatus.addEventListener('click', ()=> {
	moreStatusContainer.classList.add("active");
	fullDraftContainer.classList.add("hide");
	
});

moreStatusCancel.addEventListener('click', ()=> {
	fullDraftContainer.classList.remove("hide");
	moreStatusContainer.classList.remove("active");	
});

moreCreateMedia.addEventListener('click', ()=> {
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
createStatus.addEventListener('click', ()=>{
	console.log("Create status");
	statusPostContainer.classList.toggle("active");
	

	
	if(statusPostContainer.classList.contains("active")) {

		allNavButtons.forEach((navButton)=>{
			navButton.classList.add('restricted');
		}); 
		
		createBtns.forEach((createBtn)=>{
			createBtn.classList.add('restricted');
		});
		
		blurTheFeed();
	} else {
		allNavButtons.forEach((navButton)=>{
			navButton.classList.remove('restricted');
		}); 
		unblurTheFeed();
	}
	
	
});

cancelButton?.addEventListener('click', ()=> {
    console.log("Check");
    statusPostContainer.classList.remove('active');
	
	allNavButtons.forEach((navButton)=>{
		navButton.classList.remove('restricted');		
	}); 
	
	createBtns.forEach(createBtn =>{
		createBtn.classList.remove("restricted");
		
	});

	
	unblurTheFeed();
});

createMedia.addEventListener('click', ()=>{
    const isActive = createMedia.classList.toggle('active');
    fileInput.click();
});

cancelDraft.addEventListener('click', ()=> {
	createBtns.forEach(createBtn=>{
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


showFinalizedButton.addEventListener('click', ()=>{
	console.log("Finalize!");
	finalizeContentContainer.classList.toggle('active');
	moreSection.classList.add('hide');
	
	
});


finalizeCancelBtn.addEventListener('click', ()=> {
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

document.addEventListener("click", (e) => {
	const target = e.target as HTMLElement;
	const postId = Number(target.dataset.postId);
	const likesNumber = document.getElementById(`likesNumber-${postId}`) as HTMLLabelElement;
	
	if(target.classList.contains("closeLikerWindow")) {
		const likerWindow = target.closest(".likerWindow");
		likerWindow?.classList.remove("active");
					
	} else {
		
	} 
});
	
document.addEventListener("click", (e)=> {
	const target = e.target as HTMLElement;
	const commentSection = target.closest(".commentsSection") as HTMLDivElement;
	const commentsButton = target.closest(".commentsButton") as HTMLButtonElement;
	
	
	console.log("Comments Button: CHECK!");
	
	
	if(!commentsButton) return;
	
	commentSection.classList.add("active");
			
	
});

document.addEventListener("click", (e)=>{
	const target = e.target as HTMLElement;
	const usernamePost = target.closest('.usernamePost') as HTMLAnchorElement;
	const username = document.querySelector('.username') as HTMLAnchorElement;
	
	let usernameDash:string = username.innerText;
	let usernameFromPost:string = usernamePost.innerText;

	
	if(usernameDash === usernameFromPost){
		return window.location.href = "/profile";
				
	} else {
		return window.location.href =
		`/otherProfile?username=${encodeURIComponent(usernameFromPost)}`
	}
	
});

document.addEventListener("input", (e) => {
    const target = e.target as HTMLElement;

    const commentInput = target.closest(".commentInput") as HTMLTextAreaElement;
    if (!commentInput) return;

    const comment = commentInput.closest(".createComment");
    if (!comment) return;

    const submitCommentBtn =
        comment.querySelector(".submitCommentButton") as HTMLButtonElement;

    if (!submitCommentBtn) return;

    submitCommentBtn.classList.toggle(
        "restricted",
        commentInput.value.trim() === ""
    );
});

document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    const commentUsername = target.closest('.commentUsername') as HTMLAnchorElement | null;

    if (!commentUsername) return;

    const usernameId = document.getElementById('usernameId');

    if (!usernameId) return;

    const username = commentUsername.innerText.trim();

    if (username === usernameId.innerText.trim()) {
        window.location.href = "/profile";
    } else {
        window.location.href = `/otherProfile?username=${encodeURIComponent(username)}`;
    }
});
/*
mediaPost.addEventListener('click', (event: MouseEvent) => {
	event.preventDefault();
    console.log("Media Post, check!");
    fileInput.click();
});
*/




