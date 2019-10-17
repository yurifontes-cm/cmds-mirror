import React, {PureComponent} from 'react';

interface Props {
    /** Child elements. */
    children: React.ReactNode | React.ReactNode[];
}

class SkeletonLoaderRow extends PureComponent<Props> {
    render() {
        const {children} = this.props;

        return (
            <div className="cmds-skeleton-loader__row">
                {children}
            </div>
        );
    }
}

export {SkeletonLoaderRow};