import React from 'react';
import classNames from 'classnames';

const CategoryHeading = ({children, ariaControls, activeKey, onClick}) => (
    <h4 className="c-category-heading">
        <button
            aria-controls={ariaControls}
            aria-expanded={activeKey}
            className={classNames({
                'c-sidebar__category-button': true,
                'c-sidebar__category-button--is-open': activeKey,
            })}
            onClick={onClick}
            style={{color: 'currentColor'}}>
            {children}
            {/* <svg
                aria-hidden="true"
                className="c-sidebar__category-button-caret"
                fill="currentColor"
                focusable="false"
                viewBox="0 0 8 4">
                <path d="M0 0l4 4 4-4" fillRule="evenodd" />
            </svg> */}
        </button>
    </h4>
);

export {CategoryHeading};
