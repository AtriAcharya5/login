import { useState } from 'react'

import './App.css'

function App() {
  const [data, setData] = useState('')
const [pass,setPass]=useState('');
const [error,setErrror]=useState('')
const [loginIn,setLoginIn]=useState(false)

const handlechange=(event)=>{
setData(event.target.value)

}

const handlesubmit=(event)=>{
event.preventDefault();

if(data=="atri69@gmail.com" && pass=="anush123"){
setLoginIn(true);
setErrror('')
}
else{
  setErrror("Wrong Password Bro..!")
}
if(data=="" && pass==""){
  alert("Enter the Data you MF!.......")
}
}



if(loginIn){
      alert(`Your Login Email is:${data}
Your Password is:${pass}`)
  return(
    <div className='newHome'>

  
      <p>Bro you Entered in New Page.....</p>
</div>

  )
}
const handlePass=(event)=>{
setPass(event.target.value)

}
  return (
    <div className="container">
<form onSubmit={handlesubmit}>
      <input type="text" className='email' onChange={handlechange}  value={data} placeholder='Enter your email'/> <br></br>
      <input type='text' className='password' onChange={handlePass} value={pass} placeholder='Enter your Password'/><br></br>
      {error && <p className='errorMsg'>{error}</p>}
      {error && <button>Reset</button>}
<button className='btn' >Submit</button>

      </form>
     
    </div>
  )
}

export default App
