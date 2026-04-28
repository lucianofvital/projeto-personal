tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
            },
            colors: {
                brandBlue: '#0B0F19',
                brandRed: '#dc2626',
                brandRedHover: '#b91c1c'
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
            const counters = document.querySelectorAll('.js-counter');
            
            // Intersection Observer garante que a animação só ocorra quando a seção estiver visível
            const startCounting = (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const target = +counter.getAttribute('data-target');
                        const duration = 2000; // Tempo da animação em milissegundos
                        const increment = target / (duration / 16); // Calcula o incremento por frame (~60fps)
                        
                        let currentCount = 0;
                        const updateCounter = () => {
                            currentCount += increment;
                            if (currentCount < target) {
                                counter.innerText = Math.ceil(currentCount);
                                requestAnimationFrame(updateCounter);
                            } else {
                                // Garante que o número final seja exato e formata para 'k' se for 1000 ou mais
                                counter.innerText = target >= 1000 ? (target / 1000) + 'k' : target;
                            }
                        };
                        
                        updateCounter();
                        observer.unobserve(counter); // Roda a animação apenas uma vez
                    }
                });
            };

            const observer = new IntersectionObserver(startCounting, { threshold: 0.5 });
            counters.forEach(counter => observer.observe(counter));
        });


    
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // CONTROLE DO HEADER STICKY E BOTÃO DE VOLTAR AO TOPO
    // ==========================================
    const mainCta = document.getElementById('main-cta');
    const footer = document.getElementById('footer');
    const stickyHeader = document.getElementById('sticky-header');
    const backToTop = document.getElementById('back-to-top');

    // Variáveis de estado para saber onde o usuário está na página
    let isCtaVisible = true;
    let isFooterVisible = false;

    // Função que decide se mostra ou esconde os elementos flutuantes
    const updateStickyElements = () => {
        if (!isCtaVisible && !isFooterVisible) {
            // Se o CTA da Hero já sumiu E o Footer ainda não apareceu -> MOSTRAR
            stickyHeader.classList.remove('translate-y-[-100%]', 'opacity-0', 'pointer-events-none');
            backToTop?.classList.remove('translate-y-[150%]', 'opacity-0', 'pointer-events-none');
        } else {
            // Caso contrário -> ESCONDER
            stickyHeader.classList.add('translate-y-[-100%]', 'opacity-0', 'pointer-events-none');
            backToTop?.classList.add('translate-y-[150%]', 'opacity-0', 'pointer-events-none');
        }
    };

    // Observador 1: Vigia o botão principal da Seção Hero
    if (mainCta && stickyHeader) {
        const ctaObserver = new IntersectionObserver((entries) => {
            isCtaVisible = entries[0].isIntersecting;
            updateStickyElements();
        }, { threshold: 0 });
        ctaObserver.observe(mainCta);
    }

    // Observador 2: Vigia o Footer para esconder o Header no final da página
    if (footer && stickyHeader) {
        const footerObserver = new IntersectionObserver((entries) => {
            isFooterVisible = entries[0].isIntersecting;
            updateStickyElements();
        }, { threshold: 0.1 }); // 0.1 significa que reage quando 10% do footer aparecer
        footerObserver.observe(footer);
    }

    
});

// ==========================================
    // INICIALIZAÇÃO DO AOS (ANIMAÇÕES DE SCROLL)
    // ==========================================
    AOS.init({
        duration: 800,       // Duração da animação (0.8 segundos)
        once: true,          // A animação acontece apenas uma vez quando o usuário desce a tela
        offset: 120,         // Distância em pixels antes do elemento aparecer na tela para disparar
        easing: 'ease-out-cubic' // Movimento de desaceleração chique e suave
    });