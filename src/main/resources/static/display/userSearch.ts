interface UserSearchResult {
	id: string;
	username: string;

}

console.log("ssss");
console.log("Mapping");

const searchInput = document.getElementById("searchBarId") as HTMLInputElement;
const resultsContainer = document.getElementById("usernameResults") as HTMLDivElement;

function renderUserResults(users: any[]) {
    resultsContainer.innerHTML = "";

    if (users.length === 0) {
        resultsContainer.innerHTML =
            "<div class='no-results'>No users found</div>";
        return;
    }

    users.forEach(user => {
        const userDiv = document.createElement("div");
        userDiv.classList.add("user-result");

        userDiv.innerHTML = `
		<div class="searchProfilePic">
		<img class="profileImage">
		</div>
		
          
		 <a class="usernameFromSearch">${user.username}</a>
            
        `;
		
		const profileImage = userDiv.querySelector('.profileImage') as HTMLImageElement;

		
		loadOtherProfilePicture(user.username, profileImage);

        userDiv.addEventListener("click", (e) => {
			const target =e.target as HTMLElement;
			const searchUser = target.closest('.usernameFromSearch') as HTMLAnchorElement;
			const username = document.querySelector('.username') as HTMLAnchorElement;
			
			let searchedUser:string = searchUser.innerText;
			let usernameFromDash: string = username.innerText;
			
			
			if (searchedUser === usernameFromDash) {
				return window.location.href = "/profile";
			} else { 
            return window.location.href = 
			`/otherProfile?username=${encodeURIComponent(user.username)}`
        }	
	});

        resultsContainer.appendChild(userDiv);
    });
}


async function searchUsers(query: string, resultsContainer: HTMLDivElement) {
    try {
        const response = await fetch(`/api/users/search?query=${encodeURIComponent(query)}`);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        renderUserResults(users);
    } catch (error) {
        console.error(error);
        resultsContainer.innerHTML = "<div class='no-results'>Error loading users</div>";
    }
}

function initUserSearch(){
	if (!searchInput || !resultsContainer) return;

	let timeout: number;
	
	searchInput.addEventListener("input", () => {
	    clearTimeout(timeout);
	    const query = searchInput.value.trim();
		console.log("Typing:", query);

	    if (query.length < 2) {
	        resultsContainer.innerHTML = "";
	        return;
	    }

	    timeout = window.setTimeout(() => {
	        searchUsers(query, resultsContainer);
	    }, 300);
	});
	

}
async function loadOtherProfilePicture(username: string,profileImage: HTMLImageElement) {
    const res = await fetch(
        `/api/otherUserContents/profilePicture?username=${encodeURIComponent(username)}`
    );
    const photoUrl = await res.text();
    profileImage.src = photoUrl;
}


document.addEventListener("DOMContentLoaded", () => {
	initUserSearch();
	});