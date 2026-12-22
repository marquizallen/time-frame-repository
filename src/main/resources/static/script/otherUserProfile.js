var yearButtons = document.querySelectorAll('.yearButton');
var contentsTest = document.querySelectorAll('.contentsTest');
var testContent = document.querySelectorAll('.contentsTest');
var followButton = document.getElementById('followButton');
yearButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        var isActive = button.classList.toggle('active');
        yearButtons.forEach(function (btn) {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');
        contentsTest.forEach(function (post) {
            post.classList.add('active');
        });
        if (!isActive) {
            button.classList.remove('active');
            button.setAttribute('aria-selected', 'false');
            contentsTest.forEach(function (post) {
                post.classList.remove('active');
            });
        }
        ;
    });
});
followButton === null || followButton === void 0 ? void 0 : followButton.addEventListener('click', function () {
    console.log("Follow button, CHECK!");
});
