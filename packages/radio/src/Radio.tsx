import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './Radio.scss';

interface RadioProps {
    children: React.ReactNode;
    /** Some prop you should define and write about for documentation */
    someProp: string;
}

/**
 * Write your component purpose here.
 */
const Radio = ({children, someProp = 'yep'}: { RadioProps }) => {
    return (
        <div>
            {children}
        </div>
    )
}


export { Radio };
