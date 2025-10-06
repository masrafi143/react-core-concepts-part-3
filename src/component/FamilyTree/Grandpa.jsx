import React from 'react';
import Father from './Father';
import Uncle from './Uncle';
import Aunty from './Aunty';

const Grandpa = ({asset}) => {
    return (
        <div>
            <h3>GrandPa</h3>
            <section className='flex'>
                <Father asset={asset}/>
                <Uncle/>
                <Aunty asset={asset}/>
            </section>
        </div>
    );
};

export default Grandpa;