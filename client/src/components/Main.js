import React from 'react'

export default function Main() {
  return (
    <div className='container py-5'>
        <nav className='d-flex justify-content-between align-items-center mb-4'>     
             <h3 className='m-0'>Facebook</h3>
             <button className='btn btn-outline-danger'>Logout</button>
        </nav>
      <div className='text-center'>
        <h4>welcome user</h4>
        <p className='text-muted'>you are logged in.this page protect yout JWT</p>
      </div>
    </div>
  )
}
