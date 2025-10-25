// Compartilhar
const shareOptions = document.getElementById('shareOptions');

function toggleShare() {
    shareOptions.classList.toggle('show');
}

function shareWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://wa.me/?text=${url}`, '_blank');
}

function shareInstagram() {
    alert("O Instagram não permite compartilhamento direto de links via web. Você pode copiar o link e colar no Instagram.");
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert("Link copiado!");
    }).catch(() => {
        alert("Não foi possível copiar o link.");
    });
}

// PIX
var pixKey = "38196552807";
var qrcode = new QRCode(document.getElementById("qrcode"), {
    text: pixKey,
    width: 200,
    height: 200
});

function copyPix() {
    navigator.clipboard.writeText(pixKey).then(() => {
        alert("Chave PIX copiada!");
    }).catch(() => {
        alert("Não foi possível copiar a chave.");
    });
}

// Scroll suave para animações
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('main p, main h2, form, #pix').forEach(el => observer.observe(el));