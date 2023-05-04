import React from 'react';
import {ColorSwatch} from './ColorSwatch';

interface InputSwatchProps {
    color: string;
    onClick: () => void;
    onFocus: () => void;
    onSelect: () => void;
    id: string;
}

const InputSwatch = ({color, onClick, onFocus, onSelect, id}: InputSwatchProps) => {
    return (
        <div>
            <ColorSwatch color={color} onClick={onClick} />

        </div>
    )
}

export {InputSwatch};