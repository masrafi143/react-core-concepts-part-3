import React from 'react';
import useInputField from '../../hooks/useInputField';

const HookForm = () => {
    const [name, nameOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');
    const [pass, passOnchange] = useInputField('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted', name, email, pass);
    }
    return (
        <div>
            <h2>Hook form (Created custom hook)</h2>
            <form onSubmit={handleSubmit}>
            <input type="text" placeholder='name' onChange={nameOnChange}/>
            <input type="email" name="email"  placeholder='email' onChange={emailOnChange}/>
            <input type="password" name="" placeholder='password' onChange={passOnchange}/>
            <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;