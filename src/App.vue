<template>
	<div id="app">
		<!-- <HelloWorld @click.native="handleClick" /> -->
		<!-- <HelloWorld @click="handleClick" /> -->
		<RecycleScroller :items="items"></RecycleScroller>
	</div>
</template>

<script>
	// import HelloWorld from "./components/HelloWorld.vue";
	import RecycleScroller from '@/components/RecycleScroller/index.vue'
	var items = [];
	for (var i = 0; i < 10000; i++) {
		items.push({
			id: i + 1,
			count: i + 1,
		});
	}
	export default {
		components: {
			// HelloWorld
			RecycleScroller,
		},
		data() {
			return {
				items
				// windowHeight: window.innerHeight,
				// currentScale: (window.innerHeight / 1080).toFixed(4)
			}
		},
		mounted() {
			// this.$children[0].test()
			// console.log('parent', this.$children[0].test())
			// window.addEventListener('resize', this.handleResize)
		},
		beforeDestroy() {
			// window.removeEventListener('resize', this.handleResize)
		},
		methods: {
			handleResize() {
				// this.windowHeight = window.innerHeight
				// this.currentScale = (window.innerHeight / 1080).toFixed(4)
			},
			handleClick() {
				// console.log(1);
			},
		}
	}
</script>

<style>
	html,
	body,
	#app {
		margin: 0;
		padding: 0;
		width: 100%;
		height: 100vh;
		overflow: hidden;
		/* background: #2c3e50; */
	}

	.scale-wrapper {}

	.content {
		width: 100%;
		height: 100%;
		/* background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%); */
		color: white;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		font-family: Arial, sans-serif;
		text-align: center;
	}

	h1 {
		font-size: 48px;
		margin-bottom: 20px;
		/* text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3); */
	}

	p {
		font-size: 24px;
		margin: 10px 0;
	}
</style>