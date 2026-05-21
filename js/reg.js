
const loginIdValidator=new FieldValidator('txtLoginId',async function(val){
  if(!val){
    return '请输入账号'
  }
  const resp=await exists(val);
  if(resp.data){
    return '该账号已经被占用,请重新选择'
  }
});

const nickNameValidator=new FieldValidator('txtNickname',function(val){
  if(!val){
    return '请输入昵称'
  }
});

const loginPwdValidator=new FieldValidator('txtLoginPwd',function(val){
  if(!val){
    return '请输入密码'
  }
});


const LoginPwdConfirmValidator=new FieldValidator('txtLoginPwdConfirm',function(val){
  if(!val){
    return '请再次确认密码'
  }
  if(val!==loginPwdValidator.input.value){
    return '两次密码不一致'
  }
});

const form=document.querySelector('.user-form');
form.onsubmit=async function(e){
  e.preventDefault();
  const result=await FieldValidator.validate(loginIdValidator,nickNameValidator,loginPwdValidator,LoginPwdConfirmValidator);
  if(!result){
    return;
  }
  const formData=new FormData(form);;

  
  reg(Object.fromEntries(formData.entries())).then(res=>{
    if(res.code){
      alert(res.msg);
    }else{
      alert("注册成功");
      window.location.href="./login.html"
    }
  });
}