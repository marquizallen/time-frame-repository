/**
 * PROFILE PICTURE UPLOAD 
 * 
 */
interface Profile {
	userId: string;
	photoUrl: string;
}


console.log("Shelly");
console.log("ssss");

const changeProfilePicId = document.getElementById('changeProfilePicId') as HTMLButtonElement;
const fileInput = document.getElementById('fileInput') as HTMLInputElement;

changeProfilePicId.addEventListener("click", ()=>{
	fileInput.click();
});

		
fileInput.addEventListener("change", async(event)=>{
				
	const csrfToken = (document.querySelector('meta[name="_csrf"]') as HTMLMetaElement)?.content;				
	const csrfHeader = (document.querySelector('meta[name="_csrf_header"]') as HTMLMetaElement)?.content;
				
	event.preventDefault();				
	if (!fileInput.files || fileInput.files.length === 0) return;
											
	const formData = new FormData();							
	formData.append("image", fileInput.files[0]);
											
	try {						
		const res = await fetch('/api/uploadProfilePic', {							
			method: 'POST',							
			headers:{							
				[csrfHeader || '']: csrfToken || '' },																
				body: formData,							
				credentials: "same-origin"
								
			});
									 							
			if (res.ok) {
							
				console.log("Upload successful!");						
			} 
							
			else {							
				console.error("Upload failed", res.status);
				} 
																		
			const data = await res.json(); 
						
		}catch (err) {								
			console.error(err);						
		};			
		
		loadProfilePicture();		
});

const deleteProfilePicButton = document.getElementById('deleteProfilePic') as HTMLButtonElement;
	

async function loadProfilePicture(){
	const res = await fetch('/api/usercontents/profilePicture');	
	const photoUrl = await res.text();
	
	renderProfilePicture(photoUrl);
	
}
function renderProfilePicture(photoUrl: string) {
    const profilePicture = document.getElementById(
        'profilePicture'
    ) as HTMLImageElement;

    profilePicture.src = photoUrl;
}


loadProfilePicture();