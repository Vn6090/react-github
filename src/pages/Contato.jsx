import React from "react";

function Contato() {

  return (
    <div className="mt-4">
      <div className="card shadow border-0 rounded-4">
        <div className="card-body p-5">

          <h1 className="text-info fw-bold">
            Contato
          </h1>

          <p className="fs-5">
            Entre em contato comigo:
          </p>

          <div className="list-group">

            <div className="list-group-item">
              <i className="bi bi-person"></i>
              &nbsp; Vinicius Filipini de Moura
            </div>

            <div className="list-group-item">
              <i className="bi bi-envelope"></i>
              &nbsp; mouravinicius872@gmail.com
            </div>

            <div className="list-group-item">
              <i className="bi bi-telephone"></i>
              &nbsp; (00) 99999-9999
            </div>

            <div className="list-group-item">
              <i className="bi bi-github"></i>
              &nbsp;
              <a href="https://github.com/Vn6090">
                GitHub
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Contato;