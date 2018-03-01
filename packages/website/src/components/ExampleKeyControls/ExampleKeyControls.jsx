import React, {PureComponent} from 'react';
import {KeyControls} from '@cmds/key-controls';
import {Lozenge} from '@cmds/lozenge';
import {CodeBlock} from '../CodeBlock';
import './ExampleKeyControls.scss';

class ExampleKeyControls extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            display: '',
        };
    }

    displayKey = key => event => {
        event.preventDefault();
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
                    <p>Press any arrow key to display the name of the key that was pressed.</p>
                    <div className="cmds-spacing--outer-x-large">
                        <KeyControls
                            keyMap={{
                                arrowdown: this.displayKey('arrow down'),
                                arrowleft: this.displayKey('arrow left'),
                                arrowright: this.displayKey('arrow right'),
                                arrowup: this.displayKey('arrow up'),
                            }}
                        >
                            <div>
                                Key press: <Lozenge>{display}</Lozenge>
                            </div>
                        </KeyControls>
                    </div>

                    <div>
                        <CodeBlock>
                            {`<KeyControls keyMap={{
    arrowdown: yourFunction, 
    arrowleft: anotherFunction, 
    arrowright: prettyMuchTheSameFunction, 
    arrowup: yetAnotherFunction
}}>
    <div>
        Wrap your key press here
    </div>
</KeyControls>`}
                        </CodeBlock>
                    </div>
                </div>
            </div>
        );
    }
}

export {ExampleKeyControls};
