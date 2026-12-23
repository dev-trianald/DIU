import React, { Component } from "react";
import TutorialDataService from "../services/tutorial.service";
import { Link } from "react-router-dom";

export default class Tutorial extends Component {
  constructor(props) {
    super(props);
    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.onChangePublished = this.onChangePublished.bind(this);
    this.getTutorial = this.getTutorial.bind(this);
    this.updateTutorial = this.updateTutorial.bind(this);
    this.deleteTutorial = this.deleteTutorial.bind(this);

    this.state = {
      id: null,
      title: "",
      description: "",
      published: false,
      message: "",
      error: ""
    };
  }

  componentDidMount() {
    this.getTutorial(this.props.match.params.id);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.match.params.id !== this.props.match.params.id) {
      this.getTutorial(this.props.match.params.id);
    }
  }

  getTutorial(id) {
    TutorialDataService.get(id)
      .then(response => {
        const tutorial = response.data && response.data.id ? response.data : null;
        if (!tutorial) {
          this.setState({
            id: null,
            message: "",
            error: "Tutorial no encontrado."
          });
          return;
        }
        this.setState({
          id: tutorial.id,
          title: tutorial.title,
          description: tutorial.description,
          published: !!tutorial.published,
          message: "",
          error: ""
        });
      })
      .catch(e => {
        this.setState({
          message: "",
          error: "No se pudo cargar el tutorial."
        });
        console.log(e);
      });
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

  onChangePublished(e) {
    this.setState({
      published: e.target.checked
    });
  }

  updateTutorial() {
    const title = this.state.title.trim();

    if (!title) {
      this.setState({ error: "El título es obligatorio.", message: "" });
      return;
    }

    var data = {
      id: this.state.id,
      title: title,
      description: this.state.description,
      published: this.state.published
    };

    TutorialDataService.update(this.state.id, data)
      .then(response => {
        this.setState({
          message: "Tutorial actualizado correctamente.",
          error: ""
        });
      })
      .catch(e => {
        this.setState({
          message: "",
          error: "No se pudo actualizar el tutorial. Inténtalo de nuevo."
        });
        console.log(e);
      });
  }

  deleteTutorial() {
    if (!window.confirm("¿Seguro que quieres eliminar este tutorial?")) {
      return;
    }

    TutorialDataService.delete(this.state.id)
      .then(() => {
        this.props.history.push("/tutorials");
      })
      .catch(e => {
        this.setState({
          message: "",
          error: "No se pudo eliminar el tutorial."
        });
        console.log(e);
      });
  }

  render() {
    const { id, title, description, published, message, error } = this.state;

    return (
      <div className="edit-form">
        <h4>Editar tutorial</h4>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        {message && (
          <div className="alert alert-success" role="alert">
            {message}
          </div>
        )}

        {id ? (
          <div>
            <div className="form-group">
              <label htmlFor="title">Título</label>
              <input
                type="text"
                className="form-control"
                id="title"
                value={title}
                onChange={this.onChangeTitle}
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <input
                type="text"
                className="form-control"
                id="description"
                value={description}
                onChange={this.onChangeDescription}
              />
            </div>
            <div className="form-group form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="published"
                checked={published}
                onChange={this.onChangePublished}
              />
              <label className="form-check-label" htmlFor="published">
                Publicado
              </label>
            </div>

            <button className="btn btn-danger mr-2" onClick={this.deleteTutorial}>
              Eliminar
            </button>
            <button className="btn btn-success" onClick={this.updateTutorial}>
              Actualizar
            </button>{" "}
            <Link to={"/tutorials"} className="btn btn-outline-secondary">
              Volver a la lista
            </Link>
          </div>
        ) : (
          !error && (
            <div>
              <p>Cargando tutorial...</p>
            </div>
          )
        )}

        {!id && error && (
          <Link to={"/tutorials"} className="btn btn-outline-secondary">
            Volver a la lista
          </Link>
        )}
      </div>
    );
  }
}
