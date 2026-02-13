document.addEventListener("DOMContentLoaded", function() {
    const members = document.querySelectorAll('.team .member');

    function checkScroll() {
        let triggerBottom = window.innerHeight * 0.85;

        members.forEach(member => {
            let boxTop = member.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                member.classList.add('visible');
            }
        });
    }

    window.addEventListener("scroll", checkScroll);
    checkScroll();
});
