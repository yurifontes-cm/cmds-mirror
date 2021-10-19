import React, {useEffect, useState} from 'react';
import {ExampleControl} from '../ExampleControls/ExampleControls';
import {CodeSample} from '../CodeSample';

export interface ConditionalProperty {
    prop: string;
    value: any;
    override: {
        [key: string]: any;
    };
}

interface ExampleCode {
    /** state used by the example */
    exampleState: {[key: string]: any};
    /** controls code for the example */
    controls: ExampleControl[];
    /* used to render the component name in the tag */
    name: string;
    /* What should render differently when a certain property has a specific value */
    conditionalProperties?: ConditionalProperty[];
    /**
     * Allows you to add your own childProps in the code output
     */
    customChildProps?: string;
    /* What strings should render to the tag when certain props are turned on */
    mappedOptions?: {[key: string]: (state: any) => void};
    /* Prefix for a wrapping function */
    wrappingCodePrefix?: string;
    /* Suffix for a wrapping function */
    wrappingCodeSuffix?: string;
    /* String for props that will always appear in the tag, such as an onClick */
    alwaysRenderProps?: string;
    /**
     * Props that we don't want to render
     */
    hiddenProps?: string[];
    /**
     * Completely overrides the output code
     */
    overrideOutput?: string;
    cssCode?: string;
}
/**
 * Component in charge of outputting the code sample
 */
const ExampleCode = ({
    overrideOutput,
    cssCode,
    customChildProps,
    hiddenProps = [],
    exampleState,
    controls,
    name,
    conditionalProperties = [],
    mappedOptions = {},
    wrappingCodePrefix,
    wrappingCodeSuffix,
    alwaysRenderProps,
}: ExampleCode) => {
    // TODO: if you receive a prop that isn't in the controls dont use it.
    const mergedExampleConditionalState = conditionalProperties.reduce((acc: any, curr: any) => {
        if (exampleState[curr.prop] === curr.value || exampleState[curr] === curr.prop) {
            return {
                ...acc,
                ...curr.override,
            };
        }

        return {
            ...acc,
        };
    }, exampleState);

    const controlsToTypes = controls.reduce((acc: any, curr: any) => {
        return {
            ...acc,
            [curr.id]: curr.type,
        };
    }, {});

    const rawMappedOptions =
        mappedOptions &&
        mappedOptions !== undefined &&
        Object.keys(mappedOptions).reduce((acc: any, curr: any) => {
            const optionFunction = mappedOptions[curr];

            const optionString = optionFunction(mergedExampleConditionalState);

            return [...acc, optionString];
        }, []);

    // construct a list values to construct the final string
    const exampleStateToValues = Object.keys(mergedExampleConditionalState).reduce((acc: any, curr: any) => {
        const value = mergedExampleConditionalState[curr];

        const type = controlsToTypes[curr];

        const isDocumentedType = type === 'union' || type === 'select' || type === undefined;

        const isExcludedFromRender = value === null || hiddenProps.includes(curr);

        if (isDocumentedType && !isExcludedFromRender && curr !== 'children') {
            const parsedValue = typeof value === 'string' ? `"${value}"` : `{${value}}`;

            return [...acc, `\n\t${curr}=${parsedValue}`];
        }

        return [...acc];
    }, []);

    const generatedNonOptions = exampleStateToValues.join(' ');

    const generatedMappedOptions = rawMappedOptions && rawMappedOptions !== undefined && rawMappedOptions.join(' ');

    const childrenCode = `${mergedExampleConditionalState.children || ''}${customChildProps || ''}`;

    const propsString = `${generatedNonOptions} ${generatedMappedOptions} ${alwaysRenderProps || ''}`.trim();

    const tagOpen =
        generatedNonOptions.length === 0 ? `<${name}>` : `<${name}\n\t${propsString !== '' ? `${propsString}` : ''}\n>`;

    const tagClose = `</${name}>`;

    const generatedCode =
        mergedExampleConditionalState.children || customChildProps
            ? `${tagOpen}\n\t${childrenCode}\n${tagClose}`
            : `<${name}\n\t${propsString !== '' ? `${propsString}` : ''}\n/>`;

    const parsedAndGeneratedCode =
        wrappingCodePrefix || wrappingCodeSuffix
            ? `${wrappingCodePrefix || ''}${generatedCode}${wrappingCodeSuffix || ''}`
            : `${generatedCode}`;

    return (
        <React.Fragment>
            <CodeSample>{overrideOutput || parsedAndGeneratedCode}</CodeSample>
            {cssCode && <CodeSample language="css" maxHeight="240px">{cssCode}</CodeSample>}
        </React.Fragment>
    );
};

export {ExampleCode};
