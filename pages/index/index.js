// index.js


Page({
  data: {
 
    motto: '',
    banji:"",
    username:"",
    hasUserInfo: false,
    multiArray1:[ 
      '请选择学院', 
      "马克思主义学院",  
      "政治与公共管理学院",  
      "经济与管理学院",  
      "法学院",  
      "中国语言文学学院",  
      "历史学院",  
      "新闻与传播学院",  
      "外国语学院",  
      "商学院",  
      "国际文化交流学院",  
      "旅游学院",  
      "数学与系统科学学院",  
      "物理科学与技术学院",  
      "化学学院",  
      "生命科学与技术学院",  
      "地理与遥感科学学院",  
      "生态与环境学院",  
      "化工学院",  
      "计算机科学与技术学院（网络空间安全学院）",  
      "智能制造现代产业学院（机械工程学院）",  
      "电气工程学院",  
      "交通运输工程学院",  
      "智能科学与技术学院（未来技术学院）",  
      "建筑工程学院",  
      "纺织与服装学院",  
      "地质与矿业工程学院",  
      "软件学院",  
      "材料科学与工程学院",  
      "智慧农业学院（研究所）",  
      "药学院"  
  ], 
    multiArray2:
    ['1924年', '1925年', '1926年', '1927年', '1928年', '1929年', '1930年', '1931年', '1932年', '1933年', '1934年', '1935年', '1936年', '1937年', '1938年', '1939年', '1940年', '1941年', '1942年', '1943年', '1944年', '1945年', '1946年', '1947年', '1948年', '1949年', '1950年', '1951年', '1952年', '1953年', '1954年', '1955年', '1956年', '1957年', '1958年', '1959年', '1960年', '1961年', '1962年', '1963年', '1964年', '1965年', '1966年', '1967年', '1968年', '1969年', '1970年', '1971年', '1972年', '1973年', '1974年', '1975年', '1976年', '1977年', '1978年', '1979年', '1980年', '1981年', '1982年', '1983年', '1984年', '1985年', '1986年', '1987年', '1988年', '1989年', '1990年', '1991年', '1992年', '1993年', '1994年', '1995年', '1996年', '1997年', '1998年', '1999年', '2000年', '2001年', '2002年', '2003年', '2004年', '2005年', '2006年', '2007年', '2008年', '2009年', '2010年', '2011年', '2012年', '2013年', '2014年', '2015年', '2016年', '2017年', '2018年', '2019年', '2020年', '2021年', '2022年', '2023年', '2024年','请选择入学或入职时间'],
    multiIndex1: 0,
    multiIndex2:101
  },
  getInputName:function(e){
    const name = e.detail.value;
    this.data.username=name;
  },
 
  getUsername(){
    const username=this.data.username;
    const app = getApp();
    app.globalData.username = username;
    console.log(app.globalData.username)
  },
  changePicker1(e){
    this.setData({multiIndex1:e.detail.value })
  },
  changePicker2(e){
    this.setData({multiIndex2:e.detail.value })
  },
  bless: function(){

    const index1=this.data.multiIndex1;
    const index2=this.data.multiIndex2;
    const xueyuan=this.data.multiArray1[index1]
    const shijian=this.data.multiArray2[index2]
    console.log(index1)
    const banji=xueyuan+"-"+shijian;
    const app = getApp()
    app.globalData.banji = banji
    console.log(banji)

  
    this.getUsername()
    if(index2==101){
      wx.showToast({
        title: '请输入入学或入职时间！',
        icon: 'error',
        duration: 2000//持续的时间
      })
    }
    else{
      if(index1==0){
        wx.showToast({
          title: '请先输入学院！',
          icon: 'error',
          duration: 2000//持续的时间
        })
      }
      else{
        if(this.data.username=='' || !this.data.username){
          wx.showToast({
            title: '请先输入姓名！',
            icon: 'error',
            duration: 2000//持续的时间
          })
        }else{
          wx.navigateTo({url: '/pages/map/index',})
        }
      }
    }
   
  },
  getInputValue(e){
    const app = getApp();
    app.globalData.banji = e.detail
    console.log(e.detail)
  },  
  
})
