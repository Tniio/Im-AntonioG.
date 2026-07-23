document.addEventListener('DOMContentLoaded', () => {
    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');
    
    // Función para cambiar el idioma
    function setLanguage(lang) {
        // Encontrar todos los elementos que tienen los atributos de traducción
        const elements = document.querySelectorAll('[data-es][data-en]');
        
        elements.forEach(el => {
            // Reemplazar el contenido HTML si el elemento tiene HTML interno original o usar texto plano
            if (lang === 'en') {
                el.innerHTML = el.getAttribute('data-en');
            } else {
                el.innerHTML = el.getAttribute('data-es');
            }
        });

        // Actualizar el atributo lang del HTML
        document.documentElement.lang = lang;

        // Actualizar clases activas en los botones
        if (lang === 'en') {
            btnEn.classList.add('active');
            btnEs.classList.remove('active');
        } else {
            btnEs.classList.add('active');
            btnEn.classList.remove('active');
        }
    }

    // Event listeners para los botones
    btnEs.addEventListener('click', () => setLanguage('es'));
    btnEn.addEventListener('click', () => setLanguage('en'));

    // Actualizar el año en el footer dinámicamente
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
