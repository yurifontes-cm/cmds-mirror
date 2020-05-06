import React from 'react';
import './FormLabel.scss';

type FormLabelProps =
    | {
          /**
           * Child elements.
           */
          children: React.ReactNode | React.ReactNode[];
          /**
           * The id of a labelable form-related element in the same document.
           */
          htmlFor: string;
          /**
           * Either single for label or multi for legend.
           */
          type: 'single';
      }
    | {
          /**
           * Child elements.
           */
          children: React.ReactNode | React.ReactNode[];
          /**
           * The id of a labelable form-related element in the same document.
           */
          htmlFor?: string;
          /**
           * Either single for label or multi for legend.
           */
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
