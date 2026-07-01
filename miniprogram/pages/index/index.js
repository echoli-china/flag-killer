Page({
  data: {
    url: 'https://echoli-china.github.io/flag-killer/index.html'
  },

  onLoad() {
    // 从小程序进入时，可以带上参数
    const options = this.options || {}
    // 如果需要传参数给网页，拼到 URL 上
    // 例如: url += '?from=miniprogram'
  },

  onShareAppMessage() {
    return {
      title: '消灭FLAG — 目标追踪打卡',
      path: '/pages/index/index'
    }
  }
})
