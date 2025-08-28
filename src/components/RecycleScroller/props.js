export default{
	props: {
		// 列表
		items: {
			type: Array,
			default: () => []
		},
		// 每项高度
		itemHeight: {
			type: Number,
			default: 50
		}
	}
}