import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import * as serviceWorker from "./serviceWorker";

ReactDOM.render(
  /* BrowserRouter
     Envoltorio de react-router que nos da acceso al API de historia de HTML5
     para mantener la interfaz en sincronía con la URL actual. El basename
     permite publicar la app en /DIU/tutoriales en GitHub Pages. */
  <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
    <App />
  </BrowserRouter>,
  document.getElementById("root")
);

serviceWorker.unregister();
