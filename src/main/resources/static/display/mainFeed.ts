interface ContentCreated {
    statusText: string;
    username: string;
    date: string;  // ISO string
    time: string;  // ISO string
    idNumber: number;
	bgColor: string;
}

interface BlockDto {
	blockId: number;
	postId: number;
	contentType: string;
	sequenceNumber: number;
	catpion: string;
	createdAt: string;
	happenedAt: string;
}

interface Posts {
	contents:any;
	blockId: number;
	postId: number;
	contentType: string;
	sequenceNumber: number;
	caption: string;
	

	userId:string;
	values: string;
	date: string;
	time: string;
	
	username: string;
}

type PostWithContents = {
	postId: number;
	username: string;
	contents: Posts[];	
}

interface Post {
	id: number;
	content: string;
	username: string;
	date:string;
	time:string;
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


interface Comment {
    username: string;
    comment: string;
    postId: number;
	date: string;
}

interface CommentDto {
	userId: string;
	comments: string;
	postId: number;
}

interface Likes {
	userId: string;
	username: string;
	postId: number;
}
interface Months {
	months: string;
}



const fileInput = document.getElementById('fileInput') as HTMLInputElement;
const file = fileInput.files?.[0]; // from your hidden input

const draftInput = document.getElementById('draftInput') as HTMLTextAreaElement;
const feedContainer = document.getElementById('feedContainer') as HTMLDivElement;

const contentMenuSelection = document.getElementById('contentMenuSelectionId') as HTMLDivElement;
const statusForm = document.getElementById('statusForm') as HTMLFormElement;
const statusInput = document.getElementById('statusInput') as HTMLTextAreaElement;
const postButton = document.getElementById('postButton') as HTMLButtonElement;

const token = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement).content;
const header = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement).content;

const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
const draftWrapper = document.getElementById('draftWrapperId') as HTMLDivElement;
const dateOccured = document.getElementById('dateInputId') as HTMLInputElement;

const createStatusContainer = document.getElementById('statusPostContainer') as HTMLSpanElement;
const moreOptions = document.getElementById('moreOptsButtonId') as HTMLButtonElement;
const showComments: NodeListOf<HTMLSpanElement> = document.querySelectorAll('.showCommentsButton');
const feedCells = document.querySelectorAll('.feedCell');
const moreSection = document.getElementById('moreSection') as HTMLDivElement;
const finalizeContentContainer = document.getElementById('finalizeContentId') as HTMLDivElement;
const cancelDraft = document.getElementById('cancelDraft') as HTMLButtonElement;

const rightSide = document.getElementById('rightSide') as HTMLDivElement;
const middleSide = document.getElementById('middleSide') as HTMLDivElement;
const fullFeed = document.getElementById('fullFeed') as HTMLDivElement;

const createBtns = document.querySelectorAll('.createBtn');
const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement;

const params = new URLSearchParams(window.location.search);
const username = params.get("username");

console.log("Maybe");
console.log("Dff");
console.log("Maybe this time");
console.log("Toothbrushh");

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
async function restrictContainers() {
	fullFeed.classList.add("restricted");
}
async function unrestrictContainers() {
	fullFeed.classList.remove("restricted");	
}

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


let currentUserId = "";
async function loadCurrentUser() {
    const res = await fetch('/api/me');
    if (!res.ok) {
        throw new Error('Failed to load current user');
    }
    const user = await res.json();
    currentUserId = user.userId;
}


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
		});	
		if(draftPosts.length > 0) {
			blurTheFeed();
			fullDraftContainer.classList.remove("hide");
			restrictContainers();
			restrictCreateButtons();
		} else {
			fullDraftContainer.classList.add("hide");
			unrestrictContainers();
			unblurTheFeed();
			unrestrictCreateButtons();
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

async function loadOtherProfilePicture(username: string,profileImage: HTMLImageElement) {
    const res = await fetch(
        `/api/otherUserContents/profilePicture?username=${encodeURIComponent(username)}`
    );
    const photoUrl = await res.text();
    profileImage.src = photoUrl;
}
function renderOtherProfilePicture(photoUrl: string){
	const profileImage = document.getElementById('otherProfileImage') as HTMLImageElement;
	profileImage.src = (photoUrl);
	
}


async function loadContents() {
	const res = await fetch ('/api/contents/mainFeed')
	const posts : PostWithContents[] = await res.json();
	feedContainer.innerHTML = '';
	
	posts.forEach(post => {
		
		const postElem = document.createElement('div');
		postElem.className = 'postContainer';
		const username = post.contents?.[0]?.username ?? '';
		const title = post.contents?.[0]?.caption;
		const date = post.contents?.[0]?.date;
		const time = post.contents?.[0]?.time;
		
		const formattedTime = time
		  ? new Date(time).toLocaleTimeString([], {
		      hour: "numeric",
		      minute: "2-digit",
		      hour12: true
		    })
		  : "";
		const formattedDate = new Date(date).toLocaleDateString();		  
		postElem.innerHTML = `
		<div id="profileAndUser">
		<div class="postDisplayedPhoto">
		<img class="otherProfileImage" alt="Profile Image">
		</div>
		<a class="usernamePost">
		   ${username}
		</a>
		</div>
		<br><br><br>
		<label class="dateTimeLabel">Date:</label>
		<span class="dateTimeValue">${formattedDate}</span><br><br>
		<label class="dateTimeLabel">Time:</label>
		<span class="dateTimeValue">${formattedTime}</span><br><br>
		<span class="contentTitle">${title}</span> <br><br><br><br>
		<div class="carousel">
		<div class="track">
		    
				${post.contents.map((c: Posts) => {
					if (c.contentType === "TEXT") {
						return `<div class="item">${c.values}</div>`;
					}
					
					if(c.contentType === "IMAGE") {
						return `<div class="item">
						<img src="${c.values}"/>
						</div>`;
					}

					return '';
				}).join('')}
				
				
				
		</div>	
		</div>
			
		<div id="prevAndNextDiv">
			<button class="previousButton">  </button>
			<button class="nextButton">  </button>
		</div>
			
			<br>
			<br>
			
			<div id="interactionWindow">

			
			<div class="likerWindow" id="likerWindow-${post.postId}">
			<button id="closeLikerWindow" class="closeLikerWindow">x</button>
			<h1 id="likerWindowHeader"> Likes </h1>
			</div>
			
			
			<div class="interactionContainer" id="interactionId">
			<button class="likeButton" data-post-id="${post.postId}" id="likeButtonId-${post.postId}"></button> 
			<label class="likesNumber" data-post-id="${post.postId}" id="likesNumber-${post.postId}"></label>
			<button class="commentsButton"></button>
			
			</div>
			
			<div class="commentSection" data-post-id="${post.postId}">
			    <span class="showCommentsButton" id="showCommentsButton" data-post-id="${post.postId}">Comments</span>
				<br>
				<div class="commentsContainer"	
				  id="commentsContainer-${post.postId}"
				  data-post-id="${post.postId}">
				</div>
					<div class="createComment">
			         <textarea class="commentInput" placeholder="Write a comment..." data-post-id="${post.postId}"></textarea>
			         <button class="submitCommentButton restricted" data-post-id="${post.postId}">Submit</button>
					 </div>
			    </div>
			</div>	
				<br>
				<br>
				<br>
				
			
		
		`;
		
		const profileImage =
		        postElem.querySelector('.otherProfileImage') as HTMLImageElement;

		    loadOtherProfilePicture(username, profileImage);
		
		
		feedContainer.appendChild(postElem);
		loadLikers(post.postId);
		loadComments(post.postId);
		
		
		const carousel = postElem.querySelector(".carousel")
		if(!carousel) return;
		const items = carousel.querySelectorAll<HTMLElement>(".item");
		const nextButton = postElem.querySelector<HTMLButtonElement>(".nextButton");
		const prevButton = postElem.querySelector<HTMLButtonElement>(".previousButton");
		const track = carousel.querySelector<HTMLDivElement>(".track");
		
		if(!nextButton || !prevButton) return;	
		let current = 0;
		
		function showCurrent() {
			if(!track) return;
		    track.style.transform = `translateX(-${current * 100}%)`;
		}
		
		showCurrent();
		
		if(items.length === 1) {
			nextButton.classList.add("restricted");
			prevButton.classList.add("restricted");
		} else {
			
		nextButton.addEventListener("click", ()=>{
			current++;
			
			if(current >= items.length) {
				current = 0;
			}
			showCurrent();
			
		});
		
		prevButton.addEventListener("click", ()=>{
			current--;
			
			if(current < 0) {
				current = items.length - 1;
			}
			showCurrent();
		});
		
	}
		
	});
	
	
}


async function loadComments(postId: number) {	
	try {
		const commentsContainer = document.getElementById(`commentsContainer-${postId}`) as HTMLDivElement;

		if (!commentsContainer) {
			console.error(`Container not found for postId: ${postId}`);
			return;
		}

		// Clear previous comments (optional but usually desired)
		commentsContainer.innerHTML = '';

		const res = await fetch(`/api/displayComments/${postId}`);
		
		if (!res.ok) {
			throw new Error(`Failed to fetch comments: ${res.status}`);
		}

		const comments: Comment[] = await res.json();
		

		if (!comments.length) {
			commentsContainer.innerHTML = `<p style="color: gray;">No comments yet.</p>`;
			return;
		}

		comments.forEach(comment => {
			const text = comment.comment;
			const username = comment.username;
			const date = new Date(comment.date).toLocaleDateString();
			
			
			
			const commentElem = document.createElement('div');
			commentElem.className = 'commentCreated';

			// Replace these fields with your actual Comment properties
			commentElem.innerHTML = `
			<div id="commentUserAndPic">
				<div class="commentProfilePic">
					<img class="profileImage">
				</div>
				<a class="commentUsername">${username}</a>
			</div>	 
			<label style="color:white;" id='commentValueId'>${text}</label>
			<label style="color:gray;">${date}</label>
			`;
			const profileImage = commentElem.querySelector('.profileImage') as HTMLImageElement;	
			
			loadOtherProfilePicture(username, profileImage);

			commentsContainer.appendChild(commentElem);

			
		});
		console.log('Success!');
		console.log('Slime');
		console.log('Loaded comments:', comments);

	} catch (err) {
		console.error('Error loading comments:', err);
	}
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
document.addEventListener('DOMContentLoaded', () => {



	loadCurrentUser();
 //   loadFeed();   // populates the feed
	loadContents();	

	loadDraft();
	loadProfilePicture();

	
});  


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

    if (!res.ok) {
      throw new Error('Failed to like content');
    }
	
	return true;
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
		[header || '']: token || ''},
      
      body: JSON.stringify({		
        postId,
      }),
    });

    if (!res.ok) {
      throw new Error('Failed to unlike content');
    }
	
	return true;
  } catch (err) {
    console.error(err);
  }
}
document.addEventListener('click', async (e) => {
    const target = (e.target as HTMLElement).closest('.likeButton') as HTMLElement | null;

    if (!target) return;

    const postId = Number(target.dataset.postId);
    const isActive = target.classList.contains('active');

    try {
        if (isActive) {
            await unlikeContent(postId);
            target.classList.remove('active');
            console.log('Post unliked!');
        } else {
            await likeContent(postId);
            target.classList.add('active');
            console.log('Post liked!');
        }
        await loadLikers(postId);
		

    } catch (err) {
        console.error(err);
    } 
});

async function loadLikers(postId: number) {
    try {
		const likeWindow = document.getElementById(`likerWindow-${postId}`) as HTMLDivElement;
        const likeButton = document.getElementById(`likeButtonId-${postId}`) as HTMLButtonElement | null;

        if (!likeButton) {
            console.error(`Not Found For Post Id: ${postId}`);
            return;
        }

        likeWindow
            .querySelectorAll(".testElement")
            .forEach(el => el.remove());	

        const res = await fetch(`/api/retrieveLikers/${postId}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch likes`);
        }

        const likes: Likes[] = await res.json();
		
        // ------------------
        // Render likers
        // ------------------

        likes.forEach((liker) => {
		
			
            const testElem = document.createElement("div");
            testElem.className = "testElement";
            testElem.innerHTML = `
			<div id="likerProfilePicId" class="likerProfilePic">
			<img id="profilePictureId" class="profilePicture">
			</div>                
			<label class="likers">${liker.username}</label>
            `;
			const profilePicture = testElem.querySelector('.profilePicture') as HTMLImageElement;
			loadOtherProfilePicture(liker.username, profilePicture);
			likeWindow.appendChild(testElem);		
        });
		
		
		
		

        const likesNumber = document.getElementById(
            `likesNumber-${postId}`
        );

        if (likesNumber) {
            likesNumber.textContent = likes.length.toString();
        }
		
		isContentLikedByUser(postId);
		
    } catch (err) {
        console.error(err);
    }
}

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



cancelDraft.addEventListener("click", ()=> {
	const fullDraftContainer = document.querySelector('.draftContainerPositioning') as HTMLDivElement
	const user = document.querySelector('.username') as HTMLAnchorElement;
	const username = user.innerText;
	
	cancelPost(username);
	
	fullDraftContainer.classList.add('hide');
	unblurTheFeed();
	unrestrictContainers();
	
	loadDraft();
	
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
		
		console.log("Delete Button");
		console.log("Post Id: " + postId);
		
		deleteItem(postId);
		
	}
	unrestrictCreateButtons();	
});
	
	

	
	

/*SubmitComment*/
document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement;
	const postId = target.dataset.postId;
	
	const postIdNumber = Number(target.dataset.postId);
    if (target.classList.contains('submitCommentButton')) {
		const textarea = document.querySelector(`.commentInput[data-post-id="${postId}"]`) as HTMLTextAreaElement;
		
		try {
			const response = await fetch('/api/submitComment', {
				method: 'POST',
				headers: {
					'Content-Type' : 'application/json',
					[header || '']: token || ''},
					
					body: JSON.stringify ({
						comment: textarea.value,
						postId: postId
						})
				});
				
				if(!response.ok) {
				console.error('Failed to submit content');
				return;
			}
				
				
			} catch(err){
				console.log("Error");
			}
			
			
		
		      console.log(textarea.value);
			  console.log(`${postId}`);
			  console.log("Suuuu");
			  loadComments(postIdNumber);
		
			} 
  });
  
  
/*
	document.addEventListener('click', (e) => {
	    const target = e.target as HTMLElement;

	    if (target.classList.contains('showCommentsButton')) {
	        const postId = Number(target.dataset.postId);

	        loadComments(postId);
	    }
	});
	
*/	
	
	const postAllBtn = document.getElementById('postContentId'); // "Post All Drafts" button

	postAllBtn?.addEventListener('click', async () => {
	    console.log("Bn");

	    if (!draftContainer) return;

	    const captionInput = document.getElementById('titleInputId') as HTMLInputElement;
		
		const fullDraftContainer = document.querySelector(".draftContainerPositioning") as HTMLDivElement;
		const moreSection = document.getElementById('moreSection') as HTMLDivElement;
		
		if(!fullDraftContainer) return;
		if(!moreSection) return;
		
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
	        Array.from(
	            draftContainer.querySelectorAll('.draftPost')
	        ).forEach(draftEl => draftEl.remove());

	    } catch (error) {
	        console.error('Error posting drafts:', error);
	    }
		loadContents();
	});
	
	
	postButton.addEventListener('click', async()=> {
		const statusInput = document.getElementById('statusInput') as HTMLTextAreaElement;
		const status = statusInput.value;
		
		const csrfToken = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement)?.content;
		const csrfHeader = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement)?.content;
		
		const fullDraftContainer = document.querySelector(".draftContainerPositioning") as HTMLDivElement;
		const draftContainer = document.getElementById('draftContainerId') as HTMLDivElement;
		
		if(!fullDraftContainer) return;		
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
		
		loadDraft();
		fullDraftContainer.classList.remove("hide");
		}
		);
		
		
		
		const morePostButton = document.getElementById('morePostButton') as HTMLButtonElement;
		morePostButton.addEventListener('click', async()=> {
			const moreSection = document.getElementById('moreSection') as HTMLDivElement;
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
					        } else {
					            console.error("Upload failed", res.status);
					        } 
							
							const data = await res.json(); 
					    } catch (err) {
					        console.error(err);
					    };
					
						
						
				});
		


// Select the container and posts
const draftPostsSelector = '.draftPost';
let dragged: HTMLElement | null = null;

if (draftContainer) {
    // 1️⃣ Make each post draggable
    draftContainer.querySelectorAll<HTMLElement>(draftPostsSelector).forEach(post => {
        post.setAttribute('draggable', 'true');

        post.addEventListener('dragstart', (e: DragEvent) => {
            dragged = post;
            post.classList.add('dragging');
            console.log('Drag started:', post.dataset.id);

            // Required for Firefox
            e.dataTransfer?.setData('text/plain', '');
            e.dataTransfer!.effectAllowed = 'move';
        });

        post.addEventListener('dragend', () => {
            post.classList.remove('dragging');
            dragged = null;

            draftContainer.querySelectorAll('.drag-over').forEach(el =>
                el.classList.remove('drag-over')
            );
        });
  });

    // 2️⃣ Handle dragover
    draftContainer.addEventListener('dragover', (e: DragEvent) => {
        e.preventDefault(); // Allow drop
        const target = (e.target as HTMLElement).closest(draftPostsSelector) as HTMLElement | null;

        // Remove previous drag-over classes
        draftContainer.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));

        if (target && target !== dragged) {
            target.classList.add('drag-over');
        }
    });

    // 3️⃣ Handle drop
    draftContainer.addEventListener('drop', (e: DragEvent) => {
        e.preventDefault();

        const targetEl = (e.target as HTMLElement).closest(draftPostsSelector) as HTMLElement | null;

        if (!dragged) return;

        if (!targetEl || targetEl === dragged) {
            draftContainer.appendChild(dragged);
        } else {
            draftContainer.insertBefore(dragged, targetEl);
            targetEl.classList.remove('drag-over');
        }

        dragged.classList.remove('dragging');

        // 4️⃣ Get new order
        const postIds: number[] = [];
        draftContainer.querySelectorAll<HTMLElement>(draftPostsSelector).forEach(el => {
            const id = el.dataset.id;
            if (id) postIds.push(Number(id));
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
        .then(res => {
            if (!res.ok) throw new Error('Failed to update order');
            console.log('Order updated on server!');
        })
        .catch(err => console.error('Error updating order:', err));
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
