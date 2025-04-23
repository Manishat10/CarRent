import React, { useState } from 'react';
import Header from './components/Header/Header';
// import { useSelector, RootState } from '@reduxjs/toolkit/query';
const App:React.FC=()=> {
    
    const [name, setName] = useState(''); 
    const [email, setEmail] = useState(''); 
     
    // const user=useSelector((state:RootState)=>state.user.user)
    return (
        <div>
           
            <Header name={name} email={email}/>  
           
        </div>
    );
}

export default App;
