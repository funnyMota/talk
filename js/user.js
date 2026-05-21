class FieldValidator{
  /**
   * @param {string} txtId 要验证的元素的id
   * @param {function} validatorFunc 验证函数，当需要验证时，调用函数并传入当前文本框的值
   */
  constructor(txtId,validatorFunc){
    this.input=document.querySelector('#'+txtId);
    this.p=this.input.nextElementSibling;
    this.validatorFunc=validatorFunc;
    this.input.onblur=()=>{
      this.validate();
    }
  }
  /**
   * 验证,成功返回true,失败返回false
   */
  async validate(){
    const err=await this.validatorFunc(this.input.value);
    if(err){
      this.p.innerText=err;
      return false;
    }     
    this.p.innerText='';
    return true
  }

  static async validate(...validators){
    const proms=validators.map((v)=>v.validate());
    const results=await Promise.all(proms);
    return results.every(r=>r);
  }
}
