document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter-num');
    const speed = 40; 
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / speed;
                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 25);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
                observer.disconnect(); 
            }
        });
    }, { threshold: 0.6 }); 
    
    const statsSection = document.getElementById('statistik');
    if(statsSection) { 
        observer.observe(statsSection); 
    }
});