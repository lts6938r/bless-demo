import api from "../../api";
//发送post请求的路径
const postURL='https://wish.xju.edu.cn/api/wish'
let app = getApp();
Page({
  onShareAppMessage: function (res) {
    return {
      title: 'ECharts 可以在微信小程序中使用啦！',  
      path: '/pages/index/index',
      success: function () { },
      fail: function () { }
    }
  },
  save: function(param){
    wx.navigateTo({
      url: '/pages/save/save',
      })
  },
  data: {
    tableData: [],  
    visibleRows: [],  
    isExpanded: false,  
    inputValue:"",
    isShow: false,
    flash: {
      // 华北地区
      "beijing": false,
      "tianjin": false,
      "hebei": false,
      "shanxi": false,
      "neimenggu": false,
      // 东北地区
      "liaoning": false,
      "jilin": false,
      "heilongjiang": false,
      // 华东地区
      "shanghai": false,
      "jiangsu": false,
      "zhejiang": false,
      "anhui": false,
      "fujian": false,
      "jiangxi": false,
      "shandong": false,
      // 华中地区
      "henan": false,
      "hubei": false,
      "hunan": false,
      // 华南地区
      "guangdong": false,
      "guangxi": false,
      "hainan": false,
      // 西南地区
      "chongqing": false,
      "sichuan": false,
      "guizhou": false,
      "yunnan": false,
      "xizang": false,
      // 西北地区
      "shaanxi": false,
      "gansu": false,
      "qinghai": false,
      "ningxia": false,
      "xinjiang": false,
      // 港澳台地区
      "hongkong": false,
      "macao": false,
      "taiwan": false
    },
    selectedProvince:'',
    array:["湖北省","北京市", "天津市", "上海市", "重庆市", "新疆省", "西藏省", "宁夏省", "内蒙古省", "广西省", "黑龙江省", "吉林省", "辽宁省", "河北省", "山东省", "江苏省", "安徽省","浙江省", "福建省", "广东省", "海南省", "云南省", "贵州省", "四川省", "湖南省","湖北省", "河南省", "山西省", "陕西省", "甘肃省", "青海省", "江西省", "台湾省", "香港市", "新疆省","澳门市"],
    index:0,
    zhufuArray: [  
      "岁月如歌，祝新疆大学生日快乐！",  
      "百年风华，育英才无数，愿母校再续华章！",  
      "百年新大，‌薪火相传。峥嵘岁月，青蓝相继。‌ ‌",  
      "新大百年，砥砺前行创伟业；教育千秋，立德树人谱新篇。",  
      "九畹滋盛兰，百年育英才",  
      "百年‌桃李满天下，新大学子心相连！‌ ",  
      "百年新大，正青春年少！‌ ",  
      "百年风华正茂时，‌新大再启新征程。‌ ",  
      "世纪学府耀天山，‌百年新大谱新篇。",  
      "携手共庆新大百年，‌同心共创美好未来！"
    ],
    zhufuIndex:0,
  },
  pickerChange:function(e){
   
    wx.showToast({
      title:'来自' +this.data.array[e.detail.value]+ '的校友您好\r\n'+this.data.array[e.detail.value]+'当前的助力指数为'+this.data.province[this.data.array[e.detail.value]],
      icon: 'none',
      duration: 3500//持续的时间
    })
    app.globalData.shengfen = this.data.array[e.detail.value]
    // console.log(app.globalData.banji)
    this.setData({
      index:e.detail.value
    })
    
  },
//当输入框中的祝福内容发生改变时触发此函数
  getInputValue(e){
    app.globalData.in=e.detail.value
  },  
  changeZhufuPicker(e){
    this.setData({zhufuIndex:e.detail.value })
    const value=this.data.zhufuArray[this.data.zhufuIndex]
    this.setData({  
      inputValue: value // 使用setData更新inputValue的值  
    }) 
    app.globalData.in=value
  },
  setAllValuesToSame: function(newValue) {  
    // 创建一个新的对象来存储更新后的值  
    let updatedFlash = {};  
  
    // 遍历flash对象的所有键  
    Object.keys(this.data.flash).forEach(key => {  
      // 将所有键的值设置为newValue  
      updatedFlash[key] = newValue;  
    });  
  
    // 使用setData更新data中的flash对象  
    this.setData({  
      flash: updatedFlash  
    });  
  },  
//点击发送祝福按钮后
  sendBless: function(){
    let banji=app.globalData.banji
    let parts = banji.split('-');  

    let wish_college = parts[0];
    let wish_grade=parts[1];
    let blessContent=app.globalData.in;
    let wish_province=this.data.selectedProvince
    if(wish_province == '' || ! wish_province){
      wx.showToast({
        title: '请先选择省份！',
        icon: 'error',
        duration: 2000
      })
    }else if(blessContent?.trim().length === 0 || !blessContent){
    console.log('这是有问题的祝福内容',app.globalData.in);
    wx.showToast({
      title: '请输入祝福内容！',
      icon: 'error',
      duration: 2000
    })
    }else if(blessContent && blessContent!==''){
    console.log('这是没问题的祝福内容',app.globalData.in);
    const postData={
      wishUsername : app.globalData.username,
      wishCollege:wish_college,
      wishGrade:wish_grade,
      wishProvince:wish_province,
      wishInfo : blessContent
    }
    console.log('这些是要发到后端的数据',postData);
    this.setData({
      in:'',
      isShow:true})
    api.sendRequest(postURL, 'POST',postData)  
    .then(data => {  
        console.log('post请求发送成功了:', data);  
        if(data){
          //如果新增祝福成功了，那就把返回的所有祝福列表赋给data里的
          console.log('这是拿到的数据',data.blessList);
          this.setData({
            members:data.blessList,
            tableData:data.tableData,
          })

          let map=[]
          let idx=1
          for (const key of this.data.tableData) {  
              if(map[key.rank]==undefined){
                map[key.rank]=idx;
                key.rank=idx++;
                
              }
              else key.rank=map[key.rank]
          }

          this.setData({
            visibleRows: this.data.tableData.slice(0, 5)
          })
          console.log(this.data.visibleRows)
          // 在上面的if语句中对返回的数据做验证,如果返回的data是正确的再显示模态框
          wx.showModal({
            title: '温馨提示',
            content: '您的祝福发送成功！',
            showCancel:false,
            confirmText:'好的',
            success: (res)=>{
              if (res.confirm) {
                this.setData({
                  in:'',
                  isShow:true})
                app.globalData.in=''
                  }
                }
            })
        }
    })  
    .catch(error => {  
        console.error('post请求失败了:', error);  
    });
    }
  },
  back: function(){
    this.setData({
      isShow: false,
      inputValue: '',
      isExpanded: false
    })
    app.globalData.in=''
  },
  removeDashAndBefore:function(s)  {  
    // 使用正则表达式匹配横杠及之前的所有内容，并替换为空字符串  
    return s.replace(/.*-/, '');  
  },
//点击省份按钮后把选择的省份名保存到全局变量
  clickProvince:function(event){
    let provinceName = event.currentTarget.dataset.provinceName;
    this.setAllValuesToSame(false);
    const provinceNamePinYin=this.removeDashAndBefore(event.target.id)
    
    // this.setData({
    //   [`flash.${provinceNamePinYin}`]:true
    // })
    console.log(this.data.flash.xinjiang);
    // app.globalData.selectedProvince=provinceName;
    this.setData({
      //这是给data属性中的变量赋值
      selectedProvince:provinceName
    })
    wx.showToast({
      title:'来自'+provinceName+ '的校友您好！',
      icon: 'none',
      duration: 2000//持续的时间
    })
  //  this.delay(1000)
      // this.setData({
      //   [`flash.${provinceNamePinYin}`]:false
      // })
  },

  onReady() {
    // app.globalData.in=this.data.zhufuArray[this.data.zhufuIndex]
  },

  onload(){
    
  },

  expandTable: function() {  
    this.setData({  
      visibleRows: this.data.tableData,  
      isExpanded: true,  
    });  
  },  

});
