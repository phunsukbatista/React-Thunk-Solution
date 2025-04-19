import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';
import { addToCart } from '../redux/actions/cartActions';  // Corrected import
import axiosInstance from '../services/axiosInstance';

const ProductList = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.products);

    // Fetch product data from Fake Store API
    useEffect(() => {
        dispatch(fetchProducts()); // Dispatch Thunk action to fetch products
    }, [dispatch]);

    return (
        <div>
            {products.length === 0 ? (
                <p>Loading products...</p>
            ) : (
                products.map((product) => (
                    <div key={product.id}>
                        <h3>{product.title}</h3>
                        <p>${product.price}</p>
                        <button onClick={() => dispatch(addToCart(product))}>
                            Add to Cart
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default ProductList;
