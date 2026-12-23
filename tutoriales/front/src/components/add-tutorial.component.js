import React, { Component } from "react";
import TutorialDataService from "../services/tutorial.service";
import { Link } from "react-router-dom";

export default class AddTutorial extends Component {
  constructor(props) {
    super(props);
    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.saveTutorial = this.saveTutorial.bind(this);
    this.newTutorial = this.newTutorial.bind(this);

    this.state = {
      id: null,
      title: "",
      description: "",
      published: false,
      submitted: false,
      error: ""
    };
  }

  onChangeTitle(e) {
    this.setState({
      title: e.target.value
    });
  }

  onChangeDescription(e) {
    this.setState({
      description: e.target.value
    });
  }

  saveTutorial() {
    const title = this.state.title.trim();
    const description = this.state.description;

    if (!title) {
      this.setState({ error: "El título es obligatorio." });
      return;
    }

    var data = {
      title: title,
      description: description,
      published: false
    };

    TutorialDataService.create(data)
      .then(response => {
        this.setState({
          id: response.data.id,
          title: response.data.title,
          description: response.data.description,
          published: response.data.published,
          submitted: true,
          error: ""
        });
      })
      .catch(e => {
        this.setState({
          error: "No se pudo crear el tutorial. Inténtalo de nuevo."
        });
        console.log(e);
      });
  }

  newTutorial() {
    this.setState({
      id: null,
      title: "",
      description: "",
      published: false,
      submitted: false,
      error: ""
    });
  }

  render() {
    return (
      <div className="submit-form">
        {this.state.submitted ? (
          <div>
            <h4>Tutorial creado correctamente</h4>
            <p>Ya está disponible en la lista de tutoriales.</p>
            <button className="btn btn-success" onClick={this.newTutorial}>
              Añadir otro
            </button>{" "}
            <Link to={"/tutorials"} className="btn btn-outline-secondary">
              Ver lista
            </Link>
          </div>
        ) : (
          <div>
            <h4>Añadir tutorial</h4>
            {this.state.error && (
              <div className="alert alert-danger" role="alert">
                {this.state.error}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="title">Título</label>
              <input
                type="text"
                className="form-control"
                id="title"
                required
                value={this.state.title}
                onChange={this.onChangeTitle}
                name="title"
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <input
                type="text"
                className="form-control"
                id="description"
                required
                value={this.state.description}
                onChange={this.onChangeDescription}
                name="description"
              />
            </div>
            <button onClick={this.saveTutorial} className="btn btn-success">
              Guardar
            </button>{" "}
            <Link to={"/tutorials"} className="btn btn-outline-secondary">
              Volver a la lista
            </Link>
          </div>
        )}
      </div>
    );
  }
}
