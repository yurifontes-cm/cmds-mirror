import React, {PureComponent} from 'react';
import {Button} from '../../button/src';
import {Modal} from '../../modal/src';

class ModalFlavours extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const actions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.toggleActive},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        return (
            <React.Fragment>
                <h2 className="cmds-heading-title">Default</h2>
                <Button onClick={this.toggleActive}>Open modal dialog</Button>
                {this.state.isActive && (
                    <Modal actions={actions}
                        heading="Are you sure you want to skip?"
                        toggleActive={this.toggleActive}
                        width="665"
                    >
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </React.Fragment>
        );
    }
}

export {ModalFlavours};
