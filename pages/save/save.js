import api from "../../api";

const getURL='https://wish.xju.edu.cn/api/count'
const app = getApp()

Page({
  data: {
    aa:'软件20-33班',
    cc:'刘',
    prov:'',
    blessCount:'9',
    hasUserInfo: false,
  },
onLoad: function () {
    // 页面加载时执行的代码
    this.setData({aa:app.globalData.banji
    })
    this.setData({cc:app.globalData.username
    })
    this.setData({prov:app.globalData.selectedProvince
    })
    api.sendRequest(getURL, 'GET')  
    .then(data => {  
        console.log('get请求发送成功了:', data);  
        if(data){
          //如果祝福总数获取成功了
          this.setData({
            blessCount:data
          })
        }else{
          //如果祝福总数为0或其他情况
          wx.showToast({
            title: '数据异常！',
            icon: 'error',
            duration: 2000
          }) 
        }
    
    })  
    .catch(error => {  
        console.error('get请求失败了:', error); 
        wx.showToast({
          title: '请求失败！',
          icon: 'error',
          duration: 2000
        }) 
    });
  
},
  onReady(){
    console.log('test',this.data.prov);
  },
 
 
})
