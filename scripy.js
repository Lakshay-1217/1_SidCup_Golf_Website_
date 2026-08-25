document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    const nav = document.getElementById('nav');
    const cursor = document.getElementById('cursor');

    window.addEventListener('mousemove', moveCursor);

    gsap.to(cursor, {
        x: '+900px',
        y: '+200px',
        scrollTrigger: {
            trigger: '.cards-container',
            start: 'top 50%'
        }
    });

    function moveCursor(event) {
        cursor.style.left = event.clientX - 50 + 'px';
        cursor.style.top = event.clientY - 50 + 'px';
    }
});
