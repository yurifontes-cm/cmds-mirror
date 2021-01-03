import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import './{{Name}}.scss';

interface {{Name}}Props {
    children: React.ReactNode;
    /** Some prop you should define and write about for documentation */
    someProp: string;
}

/**
 * Write your component purpose here.
 */
const {{Name}} = ({children, someProp = 'yep'}: { {{Name}}Props }) => {
    return (
        <div>
            {children}
        </div>
    )
}


export { {{Name}} };
