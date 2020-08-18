import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './ActionBar.scss';

interface ActionBarProps {
    children: React.ReactNode | React.ReactNode[];
    someProp: string;
}

/**
 * Write your component purpose here.
 */

const ActionBar = () => {
    return <div className="c-action-bar">actionbar</div>;
};

export {ActionBar};
