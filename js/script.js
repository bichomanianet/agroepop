// Adicione seu JavaScript aqui

document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de funcionalidade: rolagem suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Exemplo de funcionalidade: Formulário de contato (apenas demonstração)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso!');
            this.reset();
        });
    }

    // Exemplo de funcionalidade: Formulário de lista de espera (apenas demonstração)
    const waitingListForm = document.querySelector('.waiting-list-form');
    if (waitingListForm) {
        waitingListForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('E-mail cadastrado na lista de espera!');
            this.reset();
        });
    }

    const homeContactForm = document.querySelector('#contact-form form');
    if (homeContactForm) {
        homeContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('E-mail cadastrado na lista de espera!');
            this.reset();
        });
    }
});

