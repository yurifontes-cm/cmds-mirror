import React from 'react';
import './SkeletonLoader.scss';

const I18N = {
    EN_US: {
        LOADING_TEXT: 'Data is loading, please wait.',
    },
};

interface SkeletonLoaderProps {
    /**
     * Contents of the Skeleton loader. Must be `SkeletonLoaderItem` or `SkeletonLoaderRow`.
     */
    children: React.ReactNode | React.ReactNode[];
}

const SkeletonLoader = ({children}: SkeletonLoaderProps) => {
    return (
        <div className="cmds-skeleton-loader">
            <p className="cmds-g-visuallyhidden">{I18N.EN_US.LOADING_TEXT}</p>
            <div aria-hidden="true">{children}</div>
        </div>
    );
};

export {SkeletonLoader};
