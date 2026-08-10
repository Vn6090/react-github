import React from "react";

function Projetos() {

  const projetos = [

    {
      nome: "Sistema de Cadastro de Alunos",
      tecnologias: "React + Bootstrap"
    },

    {
      nome: "Calculadora JavaScript",
      tecnologias: "HTML + CSS + JS"
    },

    {
      nome: "Currículo Online",
      tecnologias: "React + Router DOM"
    },

    {
      nome: "Lista de Tarefas",
      tecnologias: "JavaScript"
    }

  ];

  return (
    <div className="mt-4">

      <h1 className="text-danger fw-bold">
        Meus Projetos
      </h1>

      <div className="row">

        {
          projetos.map((proj, index) => (
            <div className="col-md-6 mb-3" key={index}>
              <div className="card shadow border-0">

                <div className="card-body">

                  <h4>
                    {proj.nome}
                  </h4>

                  <p>
                    Tecnologias:
                  </p>

                  <span className="badge bg-primary">
                    {proj.tecnologias}
                  </span>

                  <br />

                  <button className="btn btn-outline-dark mt-3">
                    Ver Projeto
                  </button>

                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default Projetos;