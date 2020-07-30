import React, {useEffect, useState} from 'react';
import './InteractiveDemo.css';

interface InteractiveDemo {
    children: React.ReactNode;
}
const InteractiveDemo = ({children}: InteractiveDemo) => {
    return <div className="cmds-docs-interactive-demo">{children}</div>;
};

export {InteractiveDemo};
