import React, {PureComponent} from 'react';

class BreadCrumbArrowIcon extends PureComponent {
    render() {
        return (
            <svg
                className="c-nav-main__link-breadcrumb-arrow"
                height="100%"
                height="9"
                id="nav-main-breadcrumb-arrow"
                viewBox="0 0 5 8"
                width="4"
                width="100%"
            >
                {/* eslint-disable-next-line max-len */}
                <path d="M2.6,4L0.3,1.7c-0.4-0.4-0.4-1,0-1.4C0.5,0.1,0.7,0,1,0c0.3,0,0.5,0.1,0.7,0.3l3,3c0.4,0.4,0.4,1,0,1.4l-3,3c-0.4,0.4-1,0.4-1.4,0c-0.4-0.4-0.4-1,0-1.4L2.6,4" />
            </svg>
        );
    }
}

export {BreadCrumbArrowIcon};

