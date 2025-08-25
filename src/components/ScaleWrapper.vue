<template>
	<div id="scale-wrapper" :style="wrapperStyle">
		<slot></slot>
	</div>
</template>

<script>
	export default {
		name: 'ScaleWrapper',
		props: {
			designWidth: {
				type: Number,
				default: 1920
			},
			designHeight: {
				type: Number,
				default: 1080
			}
		},
		data() {
			return {
				scale: 1
			}
		},
		computed: {
			wrapperStyle() {
				return {
					transform: `translateX(-50%) scale(${this.scale})`,
					transformOrigin: 'top center',
					width: `${this.designWidth}px`,
					height: `${this.designHeight}px`,
					position: 'fixed',
					top: '0',
					left: '50%',
					overflow: 'hidden'
				}
			}
		},
		mounted() {
			this.updateScale()
			window.addEventListener('resize', this.updateScale)
		},
		beforeDestroy() {
			window.removeEventListener('resize', this.updateScale)
		},
		methods: {
			updateScale() {
				const windowHeight = window.innerHeight

				// 只根据高度计算缩放比例
				this.scale = windowHeight / this.designHeight
			}
		}
	}
</script>