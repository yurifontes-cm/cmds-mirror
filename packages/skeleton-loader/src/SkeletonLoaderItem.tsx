import React from 'react';

interface SkeletonLoaderItemProps {
    /** A width for the component. */
    width?: string;
}

const SkeletonLoaderItem = ({width}: SkeletonLoaderItemProps) => {
    const itemWidth = {
        width: `${width}`,
    };

    return (
        <div className="cmds-skeleton-loader__row-item" style={itemWidth} />
    );
}

export {SkeletonLoaderItem};