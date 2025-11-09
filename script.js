
function tema() {
    document.body.classList.toggle("dark");
    console.log("click")
  }

  document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(
    "#main, #sobre, #skills, #projetos, #contato"
  );

  const navLinks = document.querySelectorAll("header nav ul li a");

  function setActive() {
    let atual = "";
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 200;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        atual = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + atual) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActive);
  setActive();
});


function mascara_numero() {
  var tel_formatado = document.getElementById("numero").value;
  if (tel_formatado[0] != "(") {
    if (tel_formatado[0] != undefined) {
      document.getElementById("numero").value = "(" + tel_formatado[0];
    }
  }

  if (tel_formatado[3] != ")") {
    if (tel_formatado[3] != undefined) {
      document.getElementById("numero").value =
        tel_formatado.slice(0, 3) + ")" + tel_formatado[3];
    }
  }

  if (tel_formatado[9] != "-") {
    if (tel_formatado[9] != undefined) {
      document.getElementById("numero").value =
        tel_formatado.slice(0, 9) + "-" + tel_formatado[9];
    }
  }
}

const links = document.querySelectorAll(".abre-modal");
const fecharBtns = document.querySelectorAll(".fechar");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const modalId = link.dataset.modal;
    document.getElementById(modalId).style.display = "flex";
  });
});

fecharBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", e => {
  if (e.target.classList.contains("modal")) {
    e.target.style.display = "none";
  }
});