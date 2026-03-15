// app.js
App({
  InnerAudioContext: wx.createInnerAudioContext(),
  
  onShow(){
    const window=this;
    window.InnerAudioContext.onEnded(()=>{
      window.InnerAudioContext.play()
    })
    wx.downloadFile({
      url: 'https://wish.xju.edu.cn/api/song', 
      success (res) {
        if (res.statusCode === 200) {
          window.InnerAudioContext.src = res.tempFilePath;
          window.InnerAudioContext.play();
        }
      }
    })
  },
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)
    
    
  },
  setGlobalData: function(value) {  
    this.banji = value;  
  },  
  
  // 获取全局变量的方法  
  getGlobalData: function() {  
    return this.banji;  
  }, 
  globalData: {
    userInfo: null,
    banji:'',
    username:'',
    selectedProvince:'',
    in:''
  },
  
  playAudio() {  
    //将临时缓存地址赋值给src
    this.InnerAudioContext.play();//播放音频
  },  
    
  pauseAudio() {  
    this.InnerAudioContext.pause();  
    // ... 其他暂停相关的逻辑  
  },  
})
