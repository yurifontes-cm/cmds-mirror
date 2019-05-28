import React, {Component} from 'react';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {CodeBlockExample} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleState = () => {
        console.log('toggle state fired');
        this.setState(currentState => {
            const {isActive} = currentState;

            return {
                isActive: !isActive,
            };
        });
    };

    handleClick = event => {
        event.preventDefault();
        setTimeout(this.toggleState, 5000);
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            handleClick: this.handleClick,
        });
    }
}

const ToggleExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Toggle
    id="toggle1"
    onChange={() => {
        console.log('woo');
    }}
    label="Journey"
/>`}
            id="toggle-default"
            title="Default"
        >
            <form>
                <Toggle
                    id="toggle1"
                    name="journey-switch"
                    onChange={() => {
                        console.log('woo');
                    }}
                    label="Journey"
                />
            </form>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StateContainer>
    {({handleClick, isActive}) => (
        <Toggle
            checked={isActive}
            id="toggle2"
            onClick={handleClick}
            label="Journey" />
    )}
</StateContainer>`}
            id="toggle-delay"
            title="Using a click delay"
        >
            <form>
                <StateContainer>
                    {({handleClick, isActive}) => (
                        <Toggle
                            checked={isActive}
                            id="toggle2"
                            name="journey-switch"
                            onChange={() => {}}
                            onClick={handleClick}
                            label="Journey"
                        />
                    )}
                </StateContainer>
                <Spacing type="inside-vertical">
                    This will fire five seconds after clicking (handleClick has a timeout)
                </Spacing>
            </form>
        </CodeBlockExample>
    </React.Fragment>
);

export {ToggleExamples};
