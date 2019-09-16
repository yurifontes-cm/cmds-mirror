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

export const examples = [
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
    }
];
