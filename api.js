function sendRequest(url, method = 'GET', data = {}, header = {}) {  
  return new Promise((resolve, reject) => {   
      if (method.toUpperCase() === 'POST') {  
          header['Content-Type'] = 'application/json';   
          if (typeof data === 'object') {  
              data = JSON.stringify(data);  
          }  
      }  
      wx.request({  
          url: url,  
          method: method.toUpperCase(),  
          data: data,  
          header: header,  
          success: (res) => {  
              resolve(res.data); 
          },  
          fail: (err) => {  
              reject(err);  
          }  
      });  
  });  
}  

// 暴露一个对象，包含sendRequest函数  
export default {  
  sendRequest  
};