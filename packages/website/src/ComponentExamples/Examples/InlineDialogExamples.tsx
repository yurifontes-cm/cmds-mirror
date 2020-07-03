import React, {Component, useState, useEffect} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import { ViewportData } from '@cmds/inline-dialog/dist/InlineDialog';

interface ComponentProps {
    [key: string]: any;
}

const InlineDialogExamplePreview = ({componentProps}: ComponentProps) => {

    const {offset} = componentProps;

    const baseOffset = {
        'top-viewport': {
            top: '38px',
            bottom: 'auto',
        },
        'top': {
            top: '40px',
        },
        'bottom': {
            bottom: '60px',
        },
        'left': {
            left: '60px',
        },
        'right': {
            right: '60px',
        },
    }
   
    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState(baseOffset[offset] || baseOffset['top-viewport']);

    useEffect(() => {
        setDialogOffset(baseOffset[offset] || baseOffset['top-viewport']);
    }, [offset]);

    const viewportCheck = (viewportData: ViewportData) => {
        const {availableSpaceBottom} = viewportData;

        if (availableSpaceBottom < 0 && offset === 'top-viewport') {
            setDialogOffset({
                bottom: '38px',
                top: 'auto',
            });
        }
    }


    return (<InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}

            onOpenViewportCheck={viewportCheck}
            isDialogControlledOpen={isDialogOpen}
               id="dialog-examplepreview"
               triggerButtonSlot={
                <button
                    type="button"
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={dialogOffset}
               contentSlot={
               <div style={{padding: '2rem'}}>
                  Hokay
               </div>
            }
           />);
};

const codeSampleConfig = {
    componentName: `InlineDialog`,
    children: undefined,
    implicitProperties: {},
    defaultProperties: `onClose={() => {
                setDialogOpen(false);
            }} 
            onTriggerClick={(openState) => {
                setDialogOpen(openState);
            }} 
            triggerButtonSlot={
                <button
                    type="button"
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
            } 
            contentSlot={
               <div style={{padding: '2rem'}}>
                  Hokay
               </div>
            }`,
    wrapper: `const InlineDialogWrapper = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState({
        top: '38px',
        bottom: 'auto',
    });

    const viewportCheck = (viewportData: ViewportData) => {
        const {availableSpaceBottom} = viewportData;

        if (availableSpaceBottom < 0) {
            setDialogOffset({
                bottom: '38px',
                top: 'auto',
            });
        }
    }
`,
    conditionalProperties: {
        offset: {
            'top-viewport': {
                offset: `dialogOffset`,
            },
            'top': {
                offset: `{top: '40px'}`
            },
            'bottom': {
                offset: `{bottom: '60px'}`
            },
            'left': {
                offset: `{left: '60px'}`
            },
            'right': {
                offset: `{right: '60px'}`
            },
        },
        triggerButtonSlot: {
            true: 'wat',
        },
        contentSlot: {
            true: 'hokay'
        }
    },
    properties: {
        offset: {
            type: 'object',
            disabledBy: {},
        },
        isDialogControlledOpen: {
            type: 'boolean',
            disabledBy: {},
        },
        onOpenViewportCheck: {
            type: 'function',
            disabledBy: {},
        },
        id: {
            type: 'string',
            disabledBy: {},
        },
        onTriggerClick: {
            type: 'function',
            disabledBy: {},
        },
        onClose: {
            type: 'function',
            disabledBy: {},
        },
        triggerButtonSlot: {
            type: 'object',
            disabledBy: {},
        },
        contentSlot: {
            type: 'object',
            disabledBy: {},
        }
    },
};



const InlineDialogExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const bridgingStateProps = {
        ...stateProps,
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            id="button"
            onPropChange={(change) => onSetStateProps(change)}
            defaultProps={{
                offset: 'dialogOffset',
                isDialogControlledOpen: 'isDialogOpen',
                onOpenViewportCheck: 'viewportCheck',
                id:'dialog-examplepreview',
            }}
            attributesData={{
                Offsets: [
                    {
                        type: 'choice',
                        propName: 'offset',
                        value: 'top-viewport',
                        displayName: 'Top w/ viewport detect',
                        disabledByProps: {},
                    },
                    {
                        type: 'choice',
                        propName: 'offset',
                        value: 'top',
                        displayName: 'Top',
                        disabledByProps: {},
                    },
                    {
                        type: 'choice',
                        propName: 'offset',
                        value: 'bottom',
                        displayName: 'Bottom',
                        disabledByProps: {},
                    },
                    {
                        type: 'choice',
                        propName: 'offset',
                        value: 'left',
                        displayName: 'Left',
                        disabledByProps: {},
                    },
                    {
                        type: 'choice',
                        propName: 'offset',
                        value: 'right',
                        displayName: 'Right',
                        disabledByProps: {},
                    },
                ],
            }}
            component={(componentProps) => <InlineDialogExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
};

export {InlineDialogExamples};
