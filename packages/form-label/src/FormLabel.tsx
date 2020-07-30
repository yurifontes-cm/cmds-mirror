import React from 'react';
import PropTypes from 'prop-types';
import './FormLabel.scss';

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
    const Tag = type === LabelTypes.Single ? 'label' : 'legend';

    return React.createElement(
        Tag,
        {
            className: 'cmds-label',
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
};
