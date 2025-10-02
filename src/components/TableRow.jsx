import React from 'react';

const TableRow = ({ item, index, onDelete, onUpdateQuantity }) => {
    const price = parseFloat(item.price.replace('$', '')) || 0;
    return (
        <tr>
            <th scope="row">{index + 1}</th>
            <td>{item.desert}</td>
            <td>${(price * item.quantity).toFixed(2)}</td> 
            <td>
                <div className="d-flex align-items-center">
                    <button 
                        className="btn btn-sm btn-outline-secondary me-2" 
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button 
                        className="btn btn-sm btn-outline-secondary ms-2" 
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                    >+</button>
                </div>
            </td>
            <td>
                <button onClick={() => onDelete(index)} className='btn btn-danger btn-sm'>remove</button>
            </td>
        </tr>
    );
};

export default TableRow;