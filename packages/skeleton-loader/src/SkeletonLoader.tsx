import React, {PureComponent} from 'react';
import './SkeletonLoader.scss';

const I18N = {
    EN_US: {
        LOADING_TEXT: 'Data is loading, please wait.',
    },
};

interface Props {
    /**
     * Contents of the Skeleton loader. Must be `SkeletonLoaderItem` or `SkeletonLoaderRow`.
     */
    children: React.ReactNode | React.ReactNode[];
}

class SkeletonLoader extends PureComponent<Props> {
    render() {
        const {children} = this.props;

        return (
            <div className="cmds-skeleton-loader">
                <p aria-live="polite" className="cmds-g-visuallyhidden" role="status">
                    {I18N.EN_US.LOADING_TEXT}
                </p>
                <div aria-hidden="true">{children}</div>
            </div>
        );
    }
}

export {SkeletonLoader};
