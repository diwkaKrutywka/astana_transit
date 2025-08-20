import "./style.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);
const pinia = createPinia();
app.config.warnHandler = () => {}
// Hide only the router-view transition warning
const originalWarn = console.warn;
console.warn = function(...args) {
  if (args[0] && args[0].includes('<router-view> can no longer be used directly inside')) {
    return; // Don't log this specific warning
  }
  originalWarn.apply(console, args);
};
// if (process.env.NODE_ENV === 'production') {
//   app.config.warnHandler = () => {}
// }
app.use(router);
app.use(pinia);

app.mount("#app");