const yearButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll('.yearButton');
const contentsTest: NodeListOf<HTMLElement> = document.querySelectorAll('.contentsTest');
const testContent = document.querySelectorAll('.contentsTest');
const followButton = document.getElementById('followButton') as HTMLButtonElement;
const container = document.getElementById("postsContainer") as HTMLDivElement;

yearButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        const isActive = button.classList.toggle('active');

        yearButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');
        contentsTest.forEach(post => {
            post.classList.add('active');
        }); 

        if(!isActive) {
            button.classList.remove('active');
            button.setAttribute('aria-selected', 'false');
            contentsTest.forEach(post => {
                post.classList.remove('active');
            });
        };
    });
});

followButton?.addEventListener('click', ()=> {
	console.log("Follow button, CHECK!");
});