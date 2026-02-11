//rfc 
import React from 'react'
import Sau from './Sau'
import Eng from './Eng'

export default function App() {
  return (
    <div>
      <Sau />
      <h1 style={{textAlign: 'center'}}> Welcome to SAU</h1>
      <hr />
      <h3 style={{textAlign: 'center'}}>ID: 6819H10028</h3>
      <h3 style={{textAlign: 'center'}}>ตะวัน กิจจานลุักษณ์</h3>
      <h3 style={{textAlign: 'center'}}>My First React App</h3>
      <p style={{textAlign: 'center'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Quos blanditiis voluptate officiis, adipisci itaque recusandae 
        commodi unde est quasi amet.
      </p>
      <hr />
      <Eng/>
    </div>
  )
}
