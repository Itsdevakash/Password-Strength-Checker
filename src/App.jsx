import React, { useState } from 'react'

export default function App() {
  const [strength,setStrength] = useState({
    label : "",
    width:0,
    color:''
  })
  const checkpassword =(e)=>{
    const password = e.target.value.trim()
    const inEmpty = password === ''
    const length = password.length <6
    const  upper = /[A-Z]/.test(password)
    const  lower = /[a-z]/.test(password)
    const Number  = /\d/.test(password)
    const Special = /[@#$%&*!]/.test(password)

       if(inEmpty){
    setStrength({
         label : "",
          width:"0%",
           color:''
    })
    return
   }


   if(length){
    setStrength({
         label : "Poor",
          width:"33%",
           color:'red'
    })
    return
   }

 if(!length && upper && lower && Number && Special){
    setStrength({
         label : "Strong",
          width:"100%",
           color:'green'
    })
    return
   }




 if(!length && (upper || lower )){
    setStrength({
         label : "Average",
          width:"66%",
           color:'yellow'
    })
    return
   }



  setStrength({
         label : "Poor",
          width:"33%",
           color:'red'
    })



  }
  return (

    <div className='bg-gray-200 h-screen flex items-center justify-center '>
      <div className='bg-white w-xl shadow-lg p-8 rounded-xl space-y-5'>
        <h1 className='text-3xl font-bold'>Password Strength Checker</h1>

        <input 
        type="password"
        className='border border-gray-300 rounded-lg p-3 w-full'
        placeholder='Enter your password here ?'
        onChange={checkpassword}
        />

        <div>
          <div className='bg-gray-200 w-full h-3 rounded overflow-hidden' >
            <div
            style={{ 
              width:strength.width,
              background:strength.color,
             }} 
            
            className='h-full transition-all duration-300 '/>
             </div>
            <p className='font-semibold text-lh'> {strength.label}</p>
         


        </div>

      </div>
      


    </div>
  )
}
