import React, {PureComponent} from 'react';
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

export const staticExamples = [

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
