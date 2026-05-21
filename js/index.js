(async function(){
  const res=await profile();
  const user=res.data;
  if(!user){
    alert('未登录或登录已过期,请重新登录');
    location.href='./login.html';
    return;
  }
  const doms={
    aside:{
      nickName:document.querySelector('#nickname'),
      loginId:document.querySelector('#loginId'),
    },
    close:document.querySelector('.close'),
    container:document.querySelector('.chat-container'),
    msgcontainer:document.querySelector('.msg-container'),
    txtMsg:document.querySelector('#txtMsg')
  }
  function setUserInfo(){
    doms.aside.nickName.innerText=user.nickname;
    doms.aside.loginId.innerText=user.loginId
    doms.close.addEventListener('click',()=>{
      loginOut();
      location.reload();
    });
    doms.msgcontainer.onsubmit=(e)=>{
      e.preventDefault();
      btnsendChat();
    }
  }
  function addChat(chatInfo){
    const div=document.createElement('div');
    div.classList.add('chat-item');
    if(chatInfo.from){
      div.classList.add('me');
    }
    const img=document.createElement('img');
    img.className='chat-avatar';
    img.src=chatInfo.from?'./asset/avatar.png':'./asset/robot-avatar.jpg';

    const content=document.createElement('div');
    content.className='chat-content';
    content.innerText=chatInfo.content;

    const date=document.createElement('div');
    date.className='chat-date';
    date.innerText=formatDate(chatInfo.createAt);

    div.appendChild(img);
    div.appendChild(content);
    div.appendChild(date);
    doms.container.appendChild(div);
  }
  function formatDate(timestamp){
    const date=new Date(timestamp);
    const year=date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hour = date.getHours().toString().padStart(2, '0');
    const minute = date.getMinutes().toString().padStart(2, '0');
    const second = date.getSeconds().toString().padStart(2, '0');
    return `${year}-${month}-${day} ${hour}:${minute}:${second}`
  }
  async function getHistoryInfo(){
    const res=await getHistory();
    for(let i of res.data){
      addChat({
        createAt:i.createdAt,
        content:i.content,
        from:i.from,
        to:i.to
      })
    }
    scrollBottom();
  }
  function scrollBottom(){
    doms.container.scrollTop=doms.container.scrollHeight;
  }
  async function btnsendChat(){
    const content=doms.txtMsg.value.trim();
    if(!content){
      return;
    }
    addChat({
      from:user.loginId,
      to:null,
      createAt:Date.now(),
      content
    })
    const res=await sendChat({content});
    addChat({
      from:null,
      to:user.loginId,
      createAt:Date.now(),
      content:res.data.content
    })
    scrollBottom();
  }
  
  getHistoryInfo();
  setUserInfo();
})();


// const txtMsg=document.querySelector('#txtMsg');
// const form=document.querySelector('.msg-container');
// const nickname=document.querySelector('#nickname');
// const loginId=document.querySelector('#loginId');
// form.onsubmit=function(e){
//   e.preventDefault();
//   sendMsg();
// }
// window.onload=async function(){
//   if(!localStorage.getItem('TOKEN_KEY')){
//   getInfo();
// }
// async function getInfo(){
//   const res=await profile();
//   const result=res.data;
//   loginId.innerText=result.nickname;
//   nickname.innerText=result.loginId;
// }
// async function sendMsg(){
//   const content=txtMsg.value
//   const obj={
//     content
//   }
//   const res=await sendChat(obj);
//   if(res.code){
//     alert("发送成功");
//     console.log(res);
//   }
// }
/* <div class="chat-item me">
<img class="chat-avatar" src="./asset/avatar.png" />
<div class="chat-content">你几岁啦？</div>
<div class="chat-date">2022-04-29 14:18:13</div>
</div>
<div class="chat-item">
<img class="chat-avatar" src="./asset/robot-avatar.jpg" />
<div class="chat-content">讨厌，不要随便问女生年龄知道不</div>
<div class="chat-date">2022-04-29 14:18:16</div>
</div> */