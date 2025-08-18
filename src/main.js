import "./style.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);
const pinia = createPinia();
app.config.warnHandler = () => {}

// if (process.env.NODE_ENV === 'production') {
//   app.config.warnHandler = () => {}
// }
app.use(router);
app.use(pinia);

app.mount("#app");