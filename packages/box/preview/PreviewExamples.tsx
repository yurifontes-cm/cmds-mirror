import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Box} from '../src/index';

class BoxWrapper extends PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true
        };
    }

    onClose = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            onClose: this.onClose
        });
    }
}


const sizeValues = [
    {
        name: 'None',
        id: 'none',
    },
    {
        name: 'Tiny',
        id: 'tiny',
    },
    {
        name: 'Small',
        id: 'small',
    },
    {
        name: 'Base',
        id: 'base',
    },
    {
        name: 'Medium',
        id: 'medium',
    },
    {
        name: 'Large',
        id: 'large',
    },
    {
        name: 'X-large',
        id: 'x-large',
    },
    {
        name: 'XX-large',
        id: 'xx-large',
    },
];

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'isDismissible',
            },
        ],
    },
    {
        name: 'Inside spacing',
        id: 'spacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Top spacing',
        id: 'topSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Right spacing',
        id: 'rightSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Bottom spacing',
        id: 'bottomSpacing',
        type: 'select',
        values: sizeValues,
    },
    {
        name: 'Left spacing',
        id: 'leftSpacing',
        type: 'select',
        values: sizeValues,
    },
];


const appearanceContent = {
    dark: {
        children: `<Spacing between="base">
            <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </Spacing>`,
        },
    light: {
        children: `<Spacing between="base">
            <h2 className="cmds-heading-sub-title">Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button id="create" onClick={() => {}} appearance="primary">Create campaign</Button>
        </Spacing>`,
    },
}

const LightContent = () => {
    return (
        <React.Fragment>
            <h2 className="cmds-heading-sub-title">Send your first email</h2>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            <Button id="create" onClick={() => {}} appearance="primary">
                Create campaign
            </Button>
        </React.Fragment>
    );
};

const DarkContent = () => {
    return (
        <React.Fragment>
            <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
            <p>To complete the sign-up process, click the link in the email we sent you.</p>
        </React.Fragment>
    );
};

const interactiveBox = ({controlState: exampleState}) => {
    return (
        <Box
            {...{
                appearance: exampleState.appearance,
                spacing: exampleState.spacing,
                topSpacing: exampleState.topSpacing,
                rightSpacing: exampleState.rightSpacing,
                bottomSpacing: exampleState.bottomSpacing,
                leftSpacing: exampleState.leftSpacing,
            }}
            onClose={exampleState.isDismissible ? () => {} : undefined}>
            <Spacing between="base">
                {exampleState.appearance === 'light' ? <LightContent /> : <DarkContent />}
            </Spacing>
        </Box>
    )
}

export const examples = [

    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveBox,
        controlSetup: {
            controls,
            defaultState: {
                appearance: 'light',
                spacing: 'medium',
                isDismissible: false,
            }
        },
        codeSample: ({controlState}) => {

            const exampleState = controlState;
            
            const boxChildren = appearanceContent[exampleState.appearance];

            return `<Box${exampleState.spacing !== 'medium' ? `
    spacing="${exampleState.spacing}" // specific top/left/bottom/right override this` : ``}${exampleState.topSpacing !== undefined ? `
    topSpacing="${exampleState.topSpacing}"` : ``}${exampleState.bottomSpacing !== undefined ? `
    bottomSpacing="${exampleState.bottomSpacing}"` : ``}${exampleState.leftSpacing !== undefined ? `
    leftSpacing="${exampleState.leftSpacing}"` : ``}${exampleState.rightSpacing !== undefined ? `
    rightSpacing="${exampleState.rightSpacing}"` : ``}
    appearance="${exampleState.appearance}"${exampleState.isDismissible ? `
    onClose={() => {setActive(!isActive)}} // use a hook` : ''
                }
    >
        ${boxChildren.children}
    </Box>`;
        },
    },
    {
        name: 'Original',
        component: () => <Box className="cmds-spacing--inner-x-large cmds-spacing--outer-large">This is some text</Box>
    },
    {
        name: 'Dark',
        component: () => (
            <Box appearance="dark" className="cmds-spacing--inner-x-large cmds-spacing--outer-large">
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Dismissible',
        component: () => (
            <BoxWrapper>
                {({isActive, onClose}) => (
                    <div>
                        {isActive && (
                            <Box
                                appearance="dark"
                                className="cmds-spacing--inner-x-large cmds-spacing--outer-large"
                                onClose={onClose}
                            >
                                <p>Send your first email</p>
                                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                            </Box>
                        )}
                    </div>
                )}
            </BoxWrapper>
        )
    },
    {
        name: 'Default – none',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'None',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="none"
                rightSpacing="none"
                bottomSpacing="none"
                leftSpacing="none"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Tiny',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="tiny"
                rightSpacing="tiny"
                bottomSpacing="tiny"
                leftSpacing="tiny"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Small',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="small"
                rightSpacing="small"
                bottomSpacing="small"
                leftSpacing="small"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Base',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="base"
                rightSpacing="base"
                bottomSpacing="base"
                leftSpacing="base"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Medium',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="medium"
                rightSpacing="medium"
                bottomSpacing="medium"
                leftSpacing="medium"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Large',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="large"
                rightSpacing="large"
                bottomSpacing="large"
                leftSpacing="large"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'X-Large',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="x-large"
                rightSpacing="x-large"
                bottomSpacing="x-large"
                leftSpacing="x-large"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'XX-Large',
        category: 'Spacing',
        component: () => (
            <Box
                appearance="dark"
                topSpacing="xx-large"
                rightSpacing="xx-large"
                bottomSpacing="xx-large"
                leftSpacing="xx-large"
            >
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    },
    {
        name: 'Mixed',
        category: 'Spacing',
        component: () => (
            <div style={{width: '400px'}}>
                <Box
                    appearance="dark"
                    topSpacing="x-large"
                    rightSpacing="medium"
                    bottomSpacing="large"
                    leftSpacing="x-large"
                >
                    <p>Send your first email</p>
                    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                </Box>
            </div>
        )
    },
    {
        name: 'All sides',
        category: 'Spacing',
        component: () => (
            <div style={{width: '400px'}}>
                <Box
                    appearance="dark"
                    spacing="large"
                >
                    <p>Send your first email</p>
                    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                </Box>
            </div>
        )
    }
];
