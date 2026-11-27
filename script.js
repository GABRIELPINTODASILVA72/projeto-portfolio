// Espera todo o HTML carregar antes de rodar o código
document.addEventListener("DOMContentLoaded", () => {

  // ==================================================
  // 1. BOTÕES DE NAVEGAÇÃO (Hero, Sobre e Rodapé)
  // ==================================================
  const btnProjetos = document.querySelector(".button-projeto");
  const btnContatoHero = document.querySelector(".button-contato");
  const btnContatoSobre = document.querySelector(".about-button");
  const btnVoltar = document.querySelector(".FooterButton");

  if (btnProjetos) {
    btnProjetos.addEventListener("click", () => {
      document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (btnContatoHero) {
    btnContatoHero.addEventListener("click", () => {
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (btnContatoSobre) {
    btnContatoSobre.addEventListener("click", () => {
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (btnVoltar) {
    btnVoltar.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==================================================
  // 2. FILTRO DOS PROJETOS
  // ==================================================
  const filterButtons = document.querySelectorAll(".proj-filter-btn");
  const projectCards = document.querySelectorAll(".proj-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove a classe ativa de todos os botões e coloca no clicado
      filterButtons.forEach((btn) => btn.classList.remove("proj-filter-btn--active"));
      button.classList.add("proj-filter-btn--active");

      const filtro = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const categoria = card.getAttribute("data-category");

        if (filtro === "todos" || filtro === categoria) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ==================================================
  // 3. FORMULÁRIO DE CONTATO
  // ==================================================
  const contactForm = document.querySelector(".contact-card");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault(); // Evita que a página recarregue

      const nome = document.querySelector("#contact-name").value.trim();
      const email = document.querySelector("#contact-email").value.trim();
      const mensagem = document.querySelector("#contact-message").value.trim();

      if (!nome || !email || !mensagem) {
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
      }

      alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi recebida.`);
      contactForm.reset(); // Limpa os campos do formulário
    });
  }

});

// ==================================================
// 4. BOTÃO VOLTAR AO TOPO E NAVBAR AO ROLAR A PÁGINA
// ==================================================
const btnVoltarTopo = document.querySelector(".FooterButton");
const headerNav = document.querySelector(".contain-header");

function atualizarScrollUI() {
  const rolouPagina = window.scrollY > 80; // Quando rolar mais de 80px para baixo

  // Esconde ou mostra o botão de voltar ao topo
  if (btnVoltarTopo) {
    if (rolouPagina) {
      btnVoltarTopo.classList.remove("is-hidden");
    } else {
      btnVoltarTopo.classList.add("is-hidden");
    }
  }

  // Controla a borda/fundo da navbar quando está no topo ou quando rola
  if (headerNav) {
    if (rolouPagina) {
      headerNav.classList.add("is-scrolled");
    } else {
      headerNav.classList.remove("is-scrolled");
    }
  }
}

// Executa ao carregar a página e sempre que o usuário rolar
atualizarScrollUI();
window.addEventListener("scroll", atualizarScrollUI, { passive: true });