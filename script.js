// ============================================
// ECOFUTURO - SCRIPT PRINCIPAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------
    // 1. MENU HAMBÚRGUER (MOBILE)
    // ----------------------------------------
    const header = document.querySelector('header');
    const menuToggle = document.createElement('button');
    menuToggle.classList.add('menu-toggle');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.innerHTML = '☰';
    header.appendChild(menuToggle);

    const nav = document.querySelector('nav ul');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.textContent = nav.classList.contains('active') ? '✕' : '☰';
    });

    // Fecha o menu ao clicar em um link (mobile)
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });

    // ----------------------------------------
    // 2. SCROLL SUAVE ENTRE SEÇÕES
    // ----------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ----------------------------------------
    // 3. ANIMAÇÕES AO ROLAR A PÁGINA
    // ----------------------------------------
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    // Aplica a animação aos cards e à seção CTA
    document.querySelectorAll('.card, .cta').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // ----------------------------------------
    // 4. CALCULADORA DE PEGADA DE CARBONO
    // ----------------------------------------
    const calcForm = document.getElementById('calc-form');
    const calcResult = document.getElementById('calc-result');

    if (calcForm) {
        calcForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Coleta os valores (em horas/semana ou vezes/semana)
            const carro = parseFloat(document.getElementById('carro').value) || 0;
            const carne = parseFloat(document.getElementById('carne').value) || 0;
            const recicla = parseFloat(document.getElementById('recicla').value) || 0;
            const energia = parseFloat(document.getElementById('energia').value) || 0;

            // Cálculo aproximado (kg de CO₂ por ano)
            // Baseado em médias de estudos ambientais
            const co2Carro = carro * 52 * 2.3;       // kg CO₂/ano
            const co2Carne = carne * 52 * 3.3;       // kg CO₂/ano
            const co2Recicla = recicla * 52 * 0.5;   // kg CO₂ economizados/ano
            const co2Energia = energia * 12 * 20;    // kg CO₂/ano

            const total = (co2Carro + co2Carne + co2Energia) - co2Recicla;

            // Classifica o resultado
            let nivel = '';
            let cor = '';
            let emoji = '';

            if (total < 1000) {
                nivel = 'Excelente! Você é um guardião do planeta 🌍';
                cor = '#2d6a4f';
                emoji = '🌱';
            } else if (total < 3000) {
                nivel = 'Bom! Mas ainda há espaço para melhorar.';
                cor = '#52b788';
                emoji = '🌿';
            } else if (total < 6000) {
                nivel = 'Atenção! Reduza seu impacto ambiental.';
                cor = '#e9c46a';
                emoji = '⚠️';
            } else {
                nivel = 'Crítico! Hora de repensar seus hábitos.';
                cor = '#e76f51';
                emoji = '🚨';
            }

            calcResult.innerHTML = `
                <h3>Sua pegada estimada: ${emoji}</h3>
                <p class="result-number" style="color: ${cor};">
                    ${total.toFixed(0)} kg de CO₂/ano
                </p>
                <p>${nivel}</p>
                <p class="result-tip">💡 <strong>Dica:</strong> ${getDica(total)}</p>
            `;
            calcResult.style.display = 'block';
            calcResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // Função auxiliar de dicas
    function getDica(total) {
        if (total < 1000) return 'Continue assim e inspire outras pessoas!';
        if (total < 3000) return 'Que tal experimentar um dia sem carne por semana?';
        if (total < 6000) return 'Considere usar transporte público ou bicicleta.';
        return 'Comece reduzindo o uso do carro e consumindo menos carne.';
    }

    // ----------------------------------------
    // 5. FORMULÁRIO DE NEWSLETTER
    // ----------------------------------------
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                alert('⚠️ Por favor, insira um e-mail válido!');
                return;
            }

            alert(`✅ Obrigado! ${email} foi inscrito com sucesso.\nEm breve você receberá dicas de sustentabilidade.`);
            newsletterForm.reset();
        });
    }

    // ----------------------------------------
    // 6. EFEITO NO HEADER AO ROLAR
    // ----------------------------------------
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
            header.style.padding = '0.7rem 2rem';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            header.style.padding = '1rem 2rem';
        }
    });

});
