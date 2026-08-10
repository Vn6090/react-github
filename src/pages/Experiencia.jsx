import React from "react";

function Experiencia() {
  const experiencias = [

    {
      titulo:"Projetos Acadêmicos",
      texto:"Desenvolvimento de sistemas utilizando React, JavaScript, HTML e CSS."
    },

    {
      titulo:"Desenvolvimento Front-End",
      texto:"Criação de interfaces responsivas utilizando Bootstrap."
    },

    {
      titulo:"Trabalho em Equipe",
      texto:"Participação em projetos colaborativos utilizando Git e GitHub."
    }
  ];
  return (
    <div className="mt-4">
      <h1 className="text-warning fw-bold">
        Experiência
      </h1>

      <div className="row">
      {
        experiencias.map((exp,index)=>(
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow border-0 h-100">
              <div className="card-body">

                <h4>
                  {exp.titulo}
                </h4>

                <p>
                  {exp.texto}
                </p>
              </div>
            </div>
          </div>
        ))
      }
      </div>
    </div>
  );
}

export default Experiencia;