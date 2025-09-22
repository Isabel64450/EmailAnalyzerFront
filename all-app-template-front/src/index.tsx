import { render } from "solid-js/web";
import { Router } from "@solidjs/router";
import "./index.css";
import App from "./App";
import routes from "@config/routes";

render(
  () => <Router root={App}>{routes}</Router>,
  document.getElementById("root") as HTMLElement
);
