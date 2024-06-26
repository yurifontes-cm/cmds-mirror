import React from 'react';

const Logo = () => {
    return (
        <span style={{color: 'var(--cmds-docs-logo-color)'}}>
            <span className="cmds-docs-visuallyhidden">CMDS home</span>
            <svg height="20" viewBox="0 0 22 14" width="30" xmlns="https://www.w3.org/2000/svg">
                <g fill="currentColor" fillRule="evenodd">
                    <path d="M21.77.344c-.264-.355-.783-.442-1.16-.193L.157 13.64c.15.2.4.334.682.333h20.248c.46 0 .834-.35.834-.785V.782c-.003-.152-.052-.304-.15-.438M1.32.15C.942-.097.423-.01.158.344.058.477.01.63.008.78v12.43L9.745 5.7 1.32.15"></path>
                </g>
            </svg>
        </span>
    );
};

export {Logo};
