import React from 'react';

const SimpleForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(e.target.name.value);
        console.log(e.target.email.value);
    }
    return (
        <div>
            <h2>Simple Form</h2>
            <form onSubmit={handleSubmit} action="">
                <input type="text" name='name' placeholder='your name'/>
                <input type="text" name='email' placeholder='your email'/>
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleForm;