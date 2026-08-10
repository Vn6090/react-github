import React from "react";

function Sobre() {
  return (

    <div className="mt-4">

      <div className="card shadow border-0 rounded-4">

        <div className="card-body p-5">

          <h1 className="text-success fw-bold">
            Sobre Mim
          </h1>


          <p className="lead">
            Sou estudante de Desenvolvimento de Sistemas,
            focado em programação web e criação de aplicações.
          </p>


          <hr/>


          <h3>
            Formação
          </h3>

          <div className="list-group mb-4">

            <div className="list-group-item">
              Ensino Médio - Em andamento
            </div>

            <div className="list-group-item">
              Técnico em Desenvolvimento de Sistemas - Em andamento
            </div>

            <div className="list-group-item">
              Estudos independentes em programação
            </div>

          </div>



          <h3>
            Tecnologias
          </h3>


          <div className="d-flex flex-wrap gap-2">

            {
              [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React",
                "Bootstrap",
                "Git",
                "GitHub",
                "Vite"
              ].map((item)=>(
                <span 
                  className="badge bg-dark fs-6 p-2"
                  key={item}
                >
                  {item}
                </span>
              ))
            }

          </div>


        </div>

      </div>

    </div>

  );
}

export default Sobre;