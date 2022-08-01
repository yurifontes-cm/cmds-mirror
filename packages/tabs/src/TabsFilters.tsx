import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tabs.scss';

interface TabFiltersProps {
    ariaLabel: string;
    children: React.ReactNode;
    tabs: React.ReactNode;

}
const TabFilters = ({children, ariaLabel, tabs}: TabFiltersProps) => {
    return (
        <div>
             <ul aria-label={ariaLabel} role="tablist">
                {React.Children.toArray(tabs).map((tab, index: number) => {
                    return (
                        <li>1</li>
                    );
                })}
             </ul>
            {children}
        </div>
    )
}

export {TabFilters};