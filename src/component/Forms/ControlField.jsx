import React, { useState } from 'react';

const ControlField = () => {
    const [password, setPassword] = useState('');
    const [passError, SetPassError] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("submitted")
    }
    const handlePasswordOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);
        if(password.length < 6){
            SetPassError('Password must be 6 characters or longer');
        } else{
            SetPassError('');
        }
    }
    return (
        <div>
            <h2>Control field</h2>
            <form action="" onSubmit={handleSubmit}>
                <input type="email" name="email" id="" placeholder='email'required/>
                <input type="password" name="password" id="" placeholder='password' onChange={handlePasswordOnChange} defaultValue={password} required/>
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}>
                <small>{passError}</small>
            </p>
        </div>
    );
};

export default ControlField;