import React from "react";

function Inicio() {
  return (
    <div className="mt-4">

      <div className="p-5 mb-4 bg-dark text-white rounded-4 shadow">
        <div className="container-fluid py-4">

          <h1 className="display-4 fw-bold">
            Olá, me chamo <span className="text-info">Vinícius Filipini de Moura</span>
          </h1>

          <p className="fs-4">
            Desenvolvedor Web Full Stack (bom d+)
          </p>

          <div>
            <span className="badge bg-primary me-2">
              React
            </span>
            <span className="badge bg-warning text-dark me-2">
              JavaScript
            </span>
            <span className="badge bg-dark me-2">
              Java
            </span>
            <span className="badge bg-info text-dark me-2">
              Bootstrap
            </span>
            <span className="badge bg-success me-2">
              Python
            </span>
            <span className="badge bg-danger me-2">
              Vite
            </span>
            <span className="badge bg-secondary me-2">
              Node.js
            </span>
            <span className="badge bg-primary me-2">
              TypeScript
            </span>
            <span className="badge bg-info text-dark me-2">
              SQL
            </span>
            <span className="badge bg-dark me-2">
              Git
            </span>
          </div>

        </div>
      </div>


      <div className="row">

        <div className="col-md-4">
          <div className="card shadow h-100 border-0">
            <div className="card-body text-center">

              <i className="bi bi-code-slash fs-1 text-primary"></i>

              <h4 className="mt-3">
                Desenvolvimento
              </h4>

              <p>
                Criação de aplicações em modo Full Stack.
              </p>

            </div>
          </div>
        </div>


        <div className="col-md-4">
          <div className="card shadow h-100 border-0">
            <div className="card-body text-center">

              <i className="bi bi-lightbulb fs-1 text-warning"></i>

              <h4 className="mt-3">
                Criatividade
              </h4>

              <p>
                Busco sempre aprender novas ferramentas
                e melhorar minhas habilidades.
              </p>

            </div>
          </div>
        </div>


        <div className="col-md-4">
          <div className="card shadow h-100 border-0">
            <div className="card-body text-center">

              <i className="bi bi-github fs-1"></i>

              <h4 className="mt-3">
                Projetos
              </h4>

              <p>
                Desenvolvimento de projetos acadêmicos
                e pessoais.
              </p>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Inicio;