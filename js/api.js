const BASE_URL='https://study.duyiedu.com';
const TOKEN_KEY='token';
async function reg(parms) {
  const res=await post('/api/user/reg',parms);
  return await res.json();
}
async function login(parms){
  const res=await post('/api/user/login',parms);
  const result=await res.json();
  if(result.code===0){
    const token=res.headers.get('authorization');
    localStorage.setItem(TOKEN_KEY,token);
  }
  return result;
}
async function profile(){
  const res=await get('/api/user/profile');
  return await res.json();
}
async function exists(loginId){
  const res=await get('/api/user/exists?loginId='+loginId);
  return await res.json();
}
async function sendChat(parms){
  const res=await post('/api/chat',parms);
  return await res.json();
}
async function getHistory(){
  const res=await get('/api/chat/history');
  return await res.json();
}
async function get(url) {
  const headers={};
  const token=localStorage.getItem(TOKEN_KEY);
  if(token){
    headers.authorization=`Bearer ${token}`;
  }
  return fetch(BASE_URL+url,{headers});
}
async function post(url,parms){
  const headers={
    'Content-type':'application/json',
  };
  const token=localStorage.getItem(TOKEN_KEY);
  if(token){
    headers.authorization=`Bearer ${token}`;
  }
  return fetch(BASE_URL+url,{headers,method:'POST',body:JSON.stringify(parms)});
}
function loginOut(){
  localStorage.removeItem(TOKEN_KEY);
}