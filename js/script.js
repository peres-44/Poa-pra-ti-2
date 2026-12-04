const botoesFiltro = document.querySelectorAll(".filtro");
const cardsEvento = document.querySelectorAll(".card-evento");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {

    botoesFiltro.forEach((item) => {
      item.classList.remove("ativo");
    });

    botao.classList.add("ativo");

    const categoria = botao.dataset.filtro;

    cardsEvento.forEach((card) => {
      const mostrar =
        categoria === "todos" ||
        card.dataset.categoria === categoria;

      card.hidden = !mostrar;
    });

  });
});