import React, {useState, useEffect} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

interface ComponentProps {
    [key: string]: any;
}

const BoxExamplePreview = ({componentProps}: ComponentProps) => {

    const [isActive, setActive] = useState(true);

    const {appearance, onClose} = componentProps;

    const onCloseFunction = onClose ? () => {
        setActive(!isActive);
    } : undefined;

    return (
        <React.Fragment>
            {isActive ?
                <Box {...componentProps} onClose={onCloseFunction}>
                    <Spacing
                        childrenSize="base"
                        insideHorizontalSize="medium"
                        insideVerticalSize="medium"
                    >
                        <h2 className="cmds-heading-sub-title">{appearance === 'dark' ? `Verify your email address sydney@campaignmonitor.com` : `Send your first email`}</h2>
                        {appearance === 'dark' ? (
                            <div>
                                <p>To complete the sign-up process, click the link in the email we sent you.</p>
                            </div>
                        ) : (
                            <React.Fragment>
                                <div>
                                    <p>Try our {appearance} drag-and-drop email builder, and send an email up to 5 people for free.</p>
                                </div>
                                <Button appearance="primary">Create campaign</Button>
                            </React.Fragment>
                        )}
                    </Spacing>
                </Box>
               : <React.Fragment>
                    <Button
                        appearance="secondary"
                        size="small"
                        onClick={() => {
                            setActive(!isActive);
                        }}
                    >
                        Reset example
                    </Button>
                </React.Fragment>
            }
        </React.Fragment>
    );
}

const BoxExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="box"
            defaultProps={
                {
                    appearance: 'light',
                    onClose: false,
                }
            }
            attributesData={
                {
                    'Appearance': [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'light',
                            displayName: 'Light',
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'dark',
                            displayName: 'Dark',
                        },
                    ],
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'onClose',
                            value: true,
                            displayName: 'Dismissible',
                        }
                    ]
                }
            }
            component={(componentProps) => <BoxExamplePreview {...componentProps} />}
            code={
`<Box appearance="dark">
    <Spacing
        childrenSize="base"
        insideHorizontalSize="medium"
        insideVerticalSize="medium"
    >
        <h2 className="cmds-heading-sub-title">Send your first email</h2>
        <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
        <Button appearance="primary">Create campaign</Button>
    </Spacing>
</Box>

// Create your own wrapper to control state
<BoxWrapper>
    {({isActive, onClose}) => (
        <div>
            {isActive && (
                <Box onClose={onClose}>
                    <Spacing
                        childrenSize="base"
                        insideHorizontalSize="medium"
                        insideVerticalSize="medium"
                    >
                        <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                        <p>To complete the sign-up process, click the link in the email we sent you.</p>
                    </Spacing>
                </Box>
            )}
        </div>
    )}
</BoxWrapper>`
            }
        />
    </React.Fragment>
);

export {BoxExamples};
