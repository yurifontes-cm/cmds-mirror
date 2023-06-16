import React from 'react';

interface SkeletonLoaderRowProps {
    /** Contents of the Skeleton loader. Must be `SkeletonLoaderItem`. */
    children: React.ReactNode | React.ReactNode[];
}

const SkeletonLoaderRow = ({children}: SkeletonLoaderRowProps) => {
    return (
        <div className="cmds-skeleton-loader__row">
            {children}
        </div>
    );
}

export {SkeletonLoaderRow};