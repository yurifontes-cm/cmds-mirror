import React, {useEffect, useState} from 'react';

const LayoutPageTitle = () => {
    return (
        <div style={{paddingLeft: '0'}}>
            <div style={{background: 'var(--cmds-docs-css-library-background)', height: '20px', width: '150px'}}></div>
            <div style={{background: 'var(--cmds-docs-css-library-background)', height: '5px', width: '300px', marginTop: '8px'}}></div>
        </div>
    );
};

export {LayoutPageTitle};
