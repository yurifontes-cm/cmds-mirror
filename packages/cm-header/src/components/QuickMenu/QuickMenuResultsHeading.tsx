import React from 'react';

interface QuickMenuResultsHeadingProps {
    children: React.ReactNode;
}
const QuickMenuResultsHeading = ({children}: QuickMenuResultsHeadingProps) => {
    return <div className="c-quick-menu-results__heading">{children}</div>;
};

export {QuickMenuResultsHeading};
