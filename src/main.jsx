import React from 'react'
import {createRoot} from 'react-dom/client'
import App from './App.jsx'
import './style.css'
window.addEventListener('error',e=>{document.body.insertAdjacentHTML('afterbegin','<pre style="color:red;padding:12px;white-space:pre-wrap">'+e.message+'</pre>')})
createRoot(document.getElementById('root')).render(<App/>)
