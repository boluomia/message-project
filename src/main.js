import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

if ('serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		navigator.serviceWorker.register('/sw.js')
			.then(registration => {
				console.log('注册成功，作用域:', registration.scope)
			})
			.catch(error => {
				console.error('注册失败:', error);
			});
	})
}

new Vue({
	render: h => h(App),
}).$mount('#app')