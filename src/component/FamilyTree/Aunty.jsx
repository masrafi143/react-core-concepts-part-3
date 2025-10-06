import React from 'react';
import Cousin from './Cousin';

const Aunty = ({asset}) => {
    return (
        <div>
            <h3>Aunty</h3>
            <section className="flex">
                <Cousin name='Tom' asset={asset}/>
                <Cousin name='Jerry'/>
            </section>
        </div>
    );
};

export default Aunty;