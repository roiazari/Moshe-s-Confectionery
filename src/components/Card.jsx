import React, { useState } from 'react';

const Card = (props) => {

    const [showTooltip, setShowTooltip] = useState(false);

    const addItem = (item) => {
        const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

        const itemIndex = existingCart.findIndex(cartItem => cartItem.desert === item.desert);

        if (itemIndex > -1) {
            existingCart[itemIndex].quantity += 1;
        } else {
            existingCart.push({ ...item, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(existingCart));

        setShowTooltip(true);

        setTimeout(() => {
            setShowTooltip(false);
        }, 1000); 

        window.dispatchEvent(new Event('cartUpdated'));
    };

    const item = {
        desert: props.desert,
        price: props.price,
        image: props.image
    };

    return (
        <div className="product-card">
            <div className="product-media">
                <img src={props.image} alt={props.desert} />
            </div>

            <div className="product-content">
                <h5 className="product-title">{props.desert}</h5>

                <h6 className="product-ingredients-title">ingredients</h6>
                <div className="product-ingredients">
                    <ul>
                        {props.ingredients?.map((ing, i) => (
                            <li key={i}>{ing}</li>
                        ))}
                    </ul>
                </div>

                <div className="product-price">price: {props.price}</div>
                <p className="product-desc">{props.description}</p>
            </div>

            <button className="add-btn" onClick={() => addItem(item)}>
                Add to cart
            </button>

            {showTooltip && <div className="tooltip-floating">Added to cart!</div>}
        </div>
    );
};

export default Card;