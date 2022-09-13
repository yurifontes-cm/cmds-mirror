import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Checkbox.scss';

interface CheckboxProps {
    children: React.ReactNode;
    /** Some prop you should define and write about for documentation */
    someProp: string;
}

/**
 * Write your component purpose here.
 */
const Checkbox = ({children, someProp = 'yep'}: { CheckboxProps }) => {
    return (
        <div>
            {children}
        </div>
    )
}


export { Checkbox };
