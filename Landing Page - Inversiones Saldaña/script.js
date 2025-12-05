document.addEventListener('DOMContentLoaded', () => {
    
    // HEADER PEGAJOSO (Sticky Header)
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.height = '70px';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            header.style.height = '90px';
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.08)';
        }
    });

    // SCROLL SUAVE
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // SIMULACIÓN DE BOTONES
    const btns = document.querySelectorAll('.btn-card, .btn-primary-hero, .btn-register');
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if(!e.target.classList.contains('disabled')) {
                alert('Redirigiendo al formulario de cotización de Inversiones Saldaña...');
            }
        });
    });
});