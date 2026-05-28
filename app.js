import { router } from "./js/router.js";

window.addEventListener(
  "hashchange",
  router
);

window.addEventListener(
  "load",
  router
);