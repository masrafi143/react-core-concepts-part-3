import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

const ProductManagement = () => {
    const [products, setproducts] = useState([]);
    const handleAddProduct = newProduct => {
        const newProducts = [...products, newProduct];
        setproducts(newProducts);
    }
    return (
        <div>
            <h2>Product Management</h2>
            <ProductForm handleAddProduct={handleAddProduct}/>
            <ProductTable products={products}/>
        </div>
    );
};

export default ProductManagement;