import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

if ('serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		navigator.serviceWorker.register('/sw.js')
			.then(registration => {
				console.log('注册成功，作用域:', registration.scope)
				console.log('Active:', registration.active); // 当前激活的
				console.log('Waiting:', registration.waiting); // 等待中的
				console.log('Installing:', registration.installing); // 正在安装的
				console.log('---');
			})
			.catch(error => {
				console.error('注册失败:', error);
			});
	})
}

new Vue({
	render: h => h(App),
}).$mount('#app')