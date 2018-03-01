import React, {PureComponent} from 'react';
import {KeyControls} from '@cmds/key-controls';

class ExampleKeyControls extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            display: '',
        };
    }

    displayKey = key => () => {
        this.setState(() => ({
            display: key,
        }));
    };

    render() {
        const {display} = this.state;

        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Key Controls</h1>
                    <p>This utility provides a convenient way to provide any component with keyboard controls.</p>

                    <h2 className="doc-h2">Output</h2>
                    <p>Press any of the arrow cursor keys</p>
                    <div>Key press: {display}</div>

                    <KeyControls
                        keyMap={{
                            arrowup: this.displayKey('arrow up'),
                            arrowleft: this.displayKey('arrow left'),
                            arrowright: this.displayKey('arrow right'),
                            arrowdown: this.displayKey('arrow down'),
                        }}
                    >
                        <div>Press down or escape</div>
                    </KeyControls>
                </div>
            </div>
        );
    }
}

export {ExampleKeyControls};
