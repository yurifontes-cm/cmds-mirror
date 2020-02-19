import React from 'react';
import './walkthrough-typography.scss';

interface WalkthroughTypographyProps {
    children: React.ReactNode;
}

const WalkthroughTypography = ({children}: WalkthroughTypographyProps) => {
    return <div className="c-walkthrough-typography">{children}</div>;
};

export {WalkthroughTypography};
