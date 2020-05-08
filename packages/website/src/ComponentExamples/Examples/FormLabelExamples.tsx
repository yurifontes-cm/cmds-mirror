import React, {Component, useState} from 'react';
import {FormLabel} from '@cmds/form-label';

import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

enum FormLabelTypes {
    single = 'single',
    multi = 'multi',
}

interface ComponentProps {
    [key: string]: any;
}

const FormLabelExamplePreview = ({componentProps}: ComponentProps) => {
    const {type} = componentProps;

    const formLabelText = (type: string) => {
        let labelText = '';
        console.log(type);
        switch (type) {
            case FormLabelTypes.single:
                labelText = 'This is label.';
                break;
            case FormLabelTypes.multi:
                labelText = 'This is legend';
                break;
            default:
                labelText = 'This is label.';
        }

        return labelText;
    };

    return <FormLabel {...componentProps}>{formLabelText(type)}</FormLabel>;
};

const codeSampleConfig = {
    componentName: `FormLabel`,
    children: 'This is label',
    implicitProperties: {},
    conditionalProperties: {
        type: {
            single: {
                children: `This is label`,
            },
            multi: {
                children: `This is legend`,
            },
        },
    },
    properties: {
        type: {
            type: 'string',
            disabledBy: {},
        },
        htmlFor: {
            type: 'string',
            disabledBy: {
                type: ['multi'],
            },
        },
    },
};

interface FormLabelStateProps {
    type: FormLabelTypes.single | FormLabelTypes.multi;
    htmlFor: string;
}

const FormLabelExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {type, htmlFor} = stateProps as FormLabelStateProps;

    const bridgingStateProps = {
        ...stateProps,
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            id="button"
            onPropChange={(change) => onSetStateProps(change)}
            defaultProps={{
                type: 'single',
                htmlFor: 'single-id',
            }}
            attributesData={{
                Types: [
                    {
                        type: 'choice',
                        propName: 'type',
                        value: FormLabelTypes.single,
                        displayName: 'Single',
                        disabledByProps: {},
                    },
                    {
                        type: 'choice',
                        propName: 'type',
                        value: FormLabelTypes.multi,
                        displayName: 'Multi',
                        disabledByProps: {},
                    },
                ],
            }}
            component={(componentProps) => <FormLabelExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
};

export {FormLabelExamples};
