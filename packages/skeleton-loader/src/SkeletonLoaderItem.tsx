import React, {PureComponent} from 'react';

interface Props {
    /** A width for the component. */
    width?: string;
}

class SkeletonLoaderItem extends PureComponent<Props> {
    render() {
        const {width} = this.props;

        const itemWidth = {
            width: `${width}`,
        };

        return (
            <div className="cmds-skeleton-loader__row-item" style={itemWidth} />
        );
    }
}

export {SkeletonLoaderItem};