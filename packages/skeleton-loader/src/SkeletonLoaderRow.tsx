import React, {PureComponent} from 'react';

interface Props {
    /** Contents of the Skeleton loader. Must be `SkeletonLoaderItem`. */
    children: React.ReactNode | React.ReactNode[];
}

const SkeletonLoaderRow = (props: Props) => {
    const {children} = props;

        return (
            <div className="cmds-skeleton-loader__row">
                {children}
            </div>
        );
}

export {SkeletonLoaderRow};