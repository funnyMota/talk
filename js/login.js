
const loginIdValidator=new FieldValidator('txtLoginId', function(val){
  if(!val){
    return '请输入账号'
  }
});

const loginPwdValidator=new FieldValidator('txtLoginPwd',function(val){
  if(!val){
    return '请输入密码'
  }
});

const form=document.querySelector('.user-form');
form.onsubmit=async function(e){
  e.preventDefault();
  const result=await FieldValidator.validate(loginIdValidator,loginPwdValidator);
  if(!result){
    return;
  }
  const formData=new FormData(form);
  login(Object.fromEntries(formData.entries())).then(res=>{
    if(res.code){
      alert(res.msg);
    }else{
      alert("登录成功");
      window.location.href="./index.html"
    }
  });
}