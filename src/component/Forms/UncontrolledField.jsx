import React, { useRef } from 'react';

const UncontrolledField = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("submitted");
        console.log(emailRef.current.value);
        const email = emailRef.current.value;
        console.log(passwordRef.current.value);
        const password = passwordRef.current.value;
        console.log(email, password);
    }
    return (
        <div>
            <h2>Uncontrolled filed</h2>
            <form action="" onSubmit={handleSubmit}>
                <input ref={emailRef} type="email" name="" id="" placeholder='email'/>
                <input ref={passwordRef} type="password" name="" id="" placeholder='password'/>
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default UncontrolledField;