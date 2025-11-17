import React from 'react'

const CommanHead = (props) => {
  return (
    <div>
        <center>
          <h1 className='text-4xl bg-slate-500 p-5'>{props.name}</h1>   
        </center>
     
    </div>
  )
}

export default CommanHead
