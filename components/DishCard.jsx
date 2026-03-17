import React from 'react';

const DishCard = ({ dish }) => {
    return (
        <div className="dish-card">
            <h2>{dish.name}</h2>
            <p>{dish.description}</p>
            <p>Price: ${dish.price}</p>
        </div>
    );
};

export default DishCard;