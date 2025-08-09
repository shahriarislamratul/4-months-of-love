// Fixed countdown timer
function updateLoveTimer() {
    const startDate = new Date('April 10, 2025 00:00:00 GMT+0600').getTime();
    const now = new Date().getTime();
    const distance = now - startDate;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('loveTimer').innerHTML = `
        ${days} দিন ${hours} ঘন্টা ${minutes} মিনিট ${seconds} সেকেন্ড
        <br>যাবৎ আমরা একে অপরকে ভালোবাসি
    `;
}

// Initialize timer immediately
document.addEventListener('DOMContentLoaded', function() {
    updateLoveTimer();
    setInterval(updateLoveTimer, 1000);
});