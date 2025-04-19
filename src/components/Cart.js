import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartItem } from '../redux/actions/cartActions';

const Cart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    return (
        <div>
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                cartItems.map((item) => (
                    <div key={item.id}>
                        <h3>{item.title}</h3>
                        <p>${item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                        <button onClick={() => dispatch(updateCartItem(item.id, item.quantity + 1))}>
                            Increase Quantity
                        </button>
                        <button onClick={() => dispatch(updateCartItem(item.id, item.quantity - 1))}>
                            Decrease Quantity
                        </button>
                        <button onClick={() => dispatch(removeFromCart(item.id))}>
                            Remove from Cart
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default Cart;
