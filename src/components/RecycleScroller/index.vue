<template>
	<div class="recycle-scroller-container">
		111
		222
		333
		444
		<img src="@/assets/map.png" alt="" />
	</div>
</template>

<script>
	import props from './props.js';
	export default {
		name: 'RecycleScroller',
		mixins: [props]
	}
</script>

<style scoped lang="scss">
	img{
		width: 50%;
	}
</style>