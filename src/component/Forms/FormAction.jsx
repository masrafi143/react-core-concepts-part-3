import React from 'react';

const FormAction = () => {
    const handleFormAction = (formData) => {
        console.log(formData.get('name'));
        console.log(formData.get('email'));
    }
    return (
        <div>
            <h2>Form Action</h2>
            <input type="text" name='name' placeholder='Name'/>
            <input type="email" name='email' placeholder='Email'/>
            <input onClick={handleFormAction} type="submit" value="Submit" />
        </div>
    );
};

export default FormAction;