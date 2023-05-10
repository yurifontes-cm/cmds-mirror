import React, {PureComponent} from 'react';

interface Props {
    /** A width for the component. */
    width?: string;
}

const SkeletonLoaderItem = (props: Props) => {
    const {width} = props;

        const itemWidth = {
            width: `${width}`,
        };

        return (
            <div className="cmds-skeleton-loader__row-item" style={itemWidth} />
        );
}

export {SkeletonLoaderItem};