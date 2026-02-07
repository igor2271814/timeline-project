import "./styles/main.scss";
import { TimeLine } from "./components/TimeLine/timeline";

const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
    const timeline = new TimeLine(app);
}