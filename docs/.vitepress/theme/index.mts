import DefaultTheme from 'vitepress/theme';
import './custom.css';
import Builder from './components/Builder.vue';
import Home from './components/Home.vue';
import Demo from './components/Demo.vue';
import AgentButton from './components/AgentButton.vue';
import type { App } from 'vue';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    app.component('Builder', Builder);
    app.component('Home', Home);
    app.component('Demo', Demo);
    app.component('AgentButton', AgentButton);
  },
};
