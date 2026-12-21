import "./App.css";
import logo from "./assets/logo.jpeg";
import cftv from "./assets/cftv.jpeg";
import alarme from "./assets/alarme.jpg";
import cerca from "./assets/cerca.jpg";
import fechadura from "./assets/fechadura.jpg";
import computadores from "./assets/computadores.jpg";
import redes from "./assets/redes.jpg";
import miguel from "./assets/miguel.jpeg";

function App() {
  function handleContactSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = [
      "Olá! Gostaria de solicitar um retorno.",
      `Nome: ${String(formData.get("nome") ?? "").trim()}`,
      `WhatsApp: ${String(formData.get("whatsapp") ?? "").trim()}`,
      `Serviço de interesse: ${String(formData.get("servico") ?? "").trim()}`,
      `Mensagem: ${String(formData.get("mensagem") ?? "").trim()}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/5515981026128?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer",
    );

    if (!whatsappWindow) {
      window.location.assign(whatsappUrl);
    }
  }

  return (
    /* Início do app */
    <div className="App" id="inicio">
      {/* Início do menu de navegação */}
      <nav className="navbar navbar-expand-lg p-3 navbar-dark bg-black bg-gradient bg-opacity-80 sticky-top shadow-xl">
        <div className="container-fluid ">
          <div className="navbar-header">
            <a
              className="navbar-brand navbar-logo-link d-flex align-items-center m-0"
              href="#inicio"
              aria-label="M&D Soluções - início"
            >
              <img
                src={logo}
                alt="Logo da M&D Soluções"
                className="navbar-logo rounded-circle"
              />
            </a>
            <button
              className="navbar-toggler ms-auto"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#menu"
              aria-controls="menu"
              aria-expanded="false"
              aria-label="Abrir menu"
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          {/*  Início do Navbar */}
          <div
            className="collapse navbar-collapse justify-content-center align-items-center"
            id="menu"
          >
            <ul className="navbar-nav  gap-5">
              <li className="nav-item">
                <a className="nav-link" href="#inicio">
                  Início
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#serviços">
                  Serviços
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#sobre">
                  Sobre
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contato">
                  Contato
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#nossa-funçao">
                  Nossa Funçao
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="btn btn-warning btn-orcamento"
                  id="orcamento-button"
                  href="#orçamento"
                  style={{
                    height: "40px",
                    width: "180px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    color: "#000",
                    textDecoration: "none",
                  }}
                >
                  Pedir Orçamento
                </a>
              </li>
            </ul>
          </div>
          {/* Fim do Navbar */}
        </div>
      </nav>

      {/* Fim do menu de navegação*/}

      {/*INICIO DO TEXTO*/}
      <div className="container-fluid hero-background p-3 text-white">
        <h1
          className="mb-4 text-white  fw-bold w-100 ps-3"
          style={{
            fontFamily: "Arial",
            fontWeight: "bold",
            fontSize: "clamp(32px, 8vw, 64px)",
          }}
        >
          Sua casa ou empresa protegida,
          <br /> <span className="text-warning">com a melhor segurança!</span>
        </h1>

        <p className="mb-4 w-100 ps-3 fs-6 text-white">
          Câmeras, alarmes, cerca elétrica, fechaduras elétricas e manutenção
          de computadores e notebooks para Sorocaba/SP.
          <br />{" "}
          <span className="text-light ">
            Segurança e tecnologia de ponta para sua casa ou empresa.
          </span>
        </p>
        {/*FIM DO TEXTOS */}

        {/* INICIO DOS BOTOES ORÇAMENTO E SERVIÇOS */}
        <div className="d-flex gap-1 ps-1">
          <a
            className="btn btn-warning btn-orcamento btn-fale-conosco"
            href="https://wa.me/5515981026128"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            Fale Conosco
          </a>
          <a
            className=" btn-serviços btn btn-black text-white border-warning "
            id="ver-servicos-button"
            href="#serviços"
          >
            Ver serviços
          </a>
        </div>

        {/* FIM DOS BOTOES */}

        {/* Início do minicard */}
        <div
          className="d-flex align-items-center justify-content-center gap-4  ps-2 mini-card"
          style={{ marginTop: "60px" }}
        >
          <div className="d-flex align-items-center gap-2 p-2 border border-warning rounded-3 text-white bg-dark bg-gradient">
            <i
              className="bi bi-check2-circle text-warning"
              aria-hidden="true"
            ></i>
            <h5 className="mb-0 fs-6 fw-bold">Instalação profissional</h5>
          </div>
          <div className="d-flex align-items-center gap-2 p-2 border border-warning rounded-3 text-white bg-dark bg-gradient">
            <i className="bi bi-geo-alt text-warning" aria-hidden="true"></i>
            <h5 className="mb-0 fs-6 fw-bold">Suporte local em Sorocaba</h5>
          </div>
          <div className="d-flex align-items-center gap-2 p-2 border border-warning rounded-3 text-white bg-dark bg-gradient">
            <i
              className="bi bi-lightning-charge text-warning"
              aria-hidden="true"
            ></i>
            <h5 className="mb-0 fs-6 fw-bold">
              Atendimento rápido e eficiente
            </h5>
          </div>
        </div>

        {/* Fim do minicard */}
      </div>

      {/* Fim dos textos e botões da página inicial */}

      {/* INICIO NOSSOS SERVIÇOS */}
      <div
        className="container-fluid p-5 p-3 mb-2 bg-white fg-black  text-white"
        id="serviços"
      >
        {/* INICIO NOSSO CABEÇALHO */}
        <h1 className="text-center  text-black mb-2 fw-bold">
          Nossos Serviços
        </h1>
        <h4 className="text-center  text-black mb-5 ">
          Soluções de segurança para sua casa ou empresa
        </h4>
        {/* FIM NOSSO CABEÇALHO */}

        {/* INICIO DAS CARDS */}

        {/* INICIO DO CARD1 */}
        <div className="row row-cols-1 row-cols-md-3 gx-2 gy-5">
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={cftv}
                className="card-img-top "
                alt="Câmeras de segurança"
              />
              <div className="card-body">
                <h5 className="card-title text-white">Câmeras de Segurança</h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de câmeras de segurança para sua casa
                  ou empresa.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD1 */}

          {/* INICIO DO CARD2 */}
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={alarme}
                className="card-img-top"
                alt="Alarmes"
              />
              <div className="card-body">
                <h5 className="card-title"> Sistemas de Alarme</h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de sistemas de alarme para proteger o
                  que é mais importante para você.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD2 */}

          {/* INICIO DO CARD3 */}
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={cerca}
                className="card-img-top"
                alt="Cerca elétrica"
              />
              <div className="card-body">
                <h5 className="card-title">Cerca Elétrica</h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de cercas elétricas para aumentar a
                  segurança do seu imóvel.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD3 */}

          {/* INICIO DO CARD4 */}
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={fechadura}
                className="card-img-top"
                alt="Fechadura elétrica"
              />
              <div className="card-body">
                <h5 className="card-title">Fechadura Elétrica</h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de fechaduras elétricas,controle de
                  acesso inteligente.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD4 */}

          {/* INICIO DO CARD5 */}
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={computadores}
                className="card-img-top"
                alt="Computadores"
              />
              <div className="card-body">
                <h5 className="card-title">Computadores</h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de sistemas de computação para
                  otimizar a produtividade da sua empresa.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD5 */}

          {/* INICIO DO CARD6 */}
          <div className="col">
            <div className="card h-100 bg-dark bg-gradient text-white">
              <img
                src={redes}
                className="card-img-top"
                alt="Notebooks"
              />
              <div className="card-body">
                <h5 className="card-title">
                  Serviço de Infraestrutura de Redes
                </h5>
                <p className="card-text text-secondary">
                  Instalação e manutenção de infraestrutura de redes para
                  garantir conectividade e desempenho otimizado.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD6 */}
        </div>
        {/* FIM DAS CARDS */}
      </div>
      {/* FIM NOSSOS SERVIÇOS */}

      {/* INICIO COMO FUNCIONAMOS */}
      <div className="container-fluid p-3  p-3 mb-2 bg-4 " id="nossa-funçao">
        {/* INICIO NOSSO CABEÇALHO */}
        <h1 className="text-center  text-black  fw-bold ps-5">
          Como Trabalhamos
        </h1>
        <h5 className="text-center  text-black mb-5 ps-5">
          Processo simples em 3 passos para garantir sua segurança
        </h5>
        {/* FIM NOSSO CABEÇALHO */}

        {/* INICIO DAS CARDS */}

        {/* INICIO DO CARD1 */}
        <div className="row row-cols-1 row-cols-md-3 gx-5 gy-5">
          <div className="col">
            <div className="card1 text-black bg-white shadow-lg rounded-3">
              <div className="card-body d-flex flex-column justify-content-center align-items-center">
                <h5 className="card-title text-black d-flex align-items-center gap-2 mt-2 fw-bold">
                  <i className="bi bi-1-circle-fill" aria-hidden="true"></i>
                  Contato e Diagnóstico
                </h5>
                <p className="card-text text-black mt-2">
                  Entramos em contato com você para diagnosticar a situação.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD1 */}

          {/* INICIO DO CARD2 */}
          <div className="col">
            <div className="card1 text-black  bg-white shadow-lg rounded-3">
              <div className="card-body d-flex flex-column justify-content-center align-items-center">
                <h5 className="card-title text-black d-flex align-items-center gap-2 mt-2 fw-bold">
                  <i className="bi bi-2-circle-fill" aria-hidden="true"></i>
                  Proposta e Instalação
                </h5>
                <p className="card-text text-black">
                  Orçamento claro e instalação profissional.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD2 */}

          {/* INICIO DO CARD3 */}
          <div className="col">
            <div className="card1 text-black  bg-white shadow-lg rounded-3 ">
              <div className="card-body d-flex flex-column justify-content-center align-items-center">
                <h5 className="card-title text-black  gap-2 mt-2 d-flex align-items-center fw-bold">
                  <i className="bi bi-3-circle-fill " aria-hidden="true"></i>
                  Suporte e Manutenção
                </h5>
                <p className="card-text text-black">
                  Acompanhamento e suporte contínuo.
                </p>
              </div>
            </div>
          </div>
          {/* FIM DO CARD3 */}
        </div>
        {/* FIM DAS CARDS */}
      </div>
      {/* FIM NOSSOS SERVIÇOS */}

      {/* INICIO DE SOBRE-NOS */}
      <div className="container-fluid bg-black py-4 mt-5" id="sobre">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-md-4">
              <div className="d-flex flex-column align-items-center text-center">
                <img
                  src={miguel}
                  alt="Miguel"
                  className="footer-profile-image"
                />
                <h6 className="text-white mt-3 mb-0">
                  Técnico em Segurança Eletrônica
                </h6>
              </div>
            </div>
            <div className="col-12 col-md-8 text-white">
              <h2 className="h3 mb-3">Sobre a M&D Soluções</h2>
              <p className="mb-0">
                Somos especialistas em soluções de segurança eletrônica e
                suporte técnico. <br /> Atendemos residências e empresas com
                soluções confiáveis, rápidas e com suporte próximo.
              </p>

              <div className="card-body d-flex  align-items-center text-center mt-4  gap-4 ">
                <h2 className=" card2  text-black bg-warning shadow-lg rounded-3 d-flex justify-content-center">
                  Sorocaba/SP
                </h2>
                <h2 className=" card2  text-black bg-primary shadow-lg rounded-3 d-flex justify-content-center">
                 Seg a Sex, 8h às 18h
                </h2>
                <h2 className=" card2  text-black bg-danger shadow-lg rounded-3 d-flex justify-content-center">
                 Atendimento no local
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FIM DE SOBRE-NOS */}

      {/*  Início secao de contato */}
      <section className="contact-section" id="contato">
        <div className="contact-container">
          <div className="contact-details">
            <h2>Fale direto comigo</h2>
            <p className="contact-hours">
              Atendimento de segunda a sexta, das 08h às 18h, e sábados das 08h
              às 12h.
            </p>
            <dl className="contact-list">
              <div className="contact-item">
                <dt>
                  <i className="bi bi-telephone-inbound"></i> Telefone/WhatsApp
                </dt>
                <dd>(15) 98102-6128</dd>
              </div>
              <div className="contact-item">
                <dt>
                  <i className="bi bi-envelope-at"></i> E-mail
                </dt>
                <dd>mjborg04@hotmail.com</dd>
              </div>
              <div className="contact-item">
                <dt>
                  <i className="bi bi-geo-alt"></i> Região de atendimento
                </dt>
                <dd>São Paulo, Sorocaba</dd>
              </div>
            </dl>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <h3>Solicitar retorno</h3>
            <div className="contact-form-row">
              <label>
                <span>Nome</span>
                <input
                  type="text"
                  name="nome"
                  placeholder="Seu nome"
                  required
                />
              </label>
              <label>
                <span>WhatsApp</span>
                <input
                  type="tel"
                  name="whatsapp"
                  placeholder="(15) 99999-0000"
                  required
                />
              </label>
            </div>
            <label>
              <span>Serviço de interesse</span>
              <select name="servico" required>
                <option>CFTV e Câmeras</option>
                <option>Sistema de Alarme</option>
                <option>Cerca Elétrica</option>
                <option>Fechadura Elétrica </option>
                <option>Computadores e Notebooks</option>
              </select>
            </label>
            <label>
              <span>Mensagem</span>
              <textarea
                rows="3"
                name="mensagem"
                placeholder="Descreva o local e o que precisa instalar ou revisar."
                required
              ></textarea>
            </label>
            <div className="contact-form-actions" id="orçamento">
              <button className="contact-form-button" type="submit">
                Enviar solicitação
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-container">
          <span>
            M&amp;D Segurança Eletrônica — Técnico Autônomo
          </span>
          <span>Sorocaba, SP</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
