import React, {useContext} from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import './FormLabel.scss';
import {DarkModeContext} from '@cmds/dark-mode-provider';

type FormLabelProps =
    | {
          children: React.ReactNode | React.ReactNode[];
          htmlFor: string;
          type: 'single';
      }
    | {
          children: React.ReactNode | React.ReactNode[];
          htmlFor?: string;
          type: 'multi';
      };

enum LabelTypes {
    Single = 'single',
    Multi = 'multi',
}

export const FormLabel = ({children, htmlFor, type, ...props}: FormLabelProps) => {
    const {theme} = useContext(DarkModeContext);

    const Tag = type === LabelTypes.Single ? 'label' : 'legend';

    const classList = classNames({
        'cmds-label': true,
        [`cmds-label--theme-${theme}`]: theme,
    });

    return React.createElement(
        Tag,
        {
            className: classList,
            htmlFor,
            ...props,
        },
        children
    );
};

FormLabel.propTypes = {
    /**
     * Contents of the Form label.
     */
    children: PropTypes.node,
    /**
     * The id of a form-related element in the same document to provide association with that element. Only required for `single` type.
     */
    htmlFor: PropTypes.string,
    /**
     * Either single for `label`, or multi for `legend`.
     */
    type: PropTypes.oneOf(['single', 'multi']),
    /**
     * Sets the theme for the component.
     */
    theme: PropTypes.oneOf(['light', 'dark']),
};
