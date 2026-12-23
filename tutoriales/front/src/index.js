import React from "react";
import ReactDOM from "react-dom";
import { HashRouter } from "react-router-dom";

import App from "./App";
import * as serviceWorker from "./serviceWorker";

ReactDOM.render(
  /* HashRouter: las rutas se guardan en el hash (#/add, #/tutorials/:id), por lo
     que funcionan al recargar la página en GitHub Pages sin configuración extra
     en el servidor. */
  <HashRouter>
    <App />
  </HashRouter>,
  document.getElementById("root")
);

serviceWorker.unregister();
