import React, {Component} from 'react';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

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
        <Spacing type="children" size="large">
            <p>The Toggle’s label is required. In the examples below, the label is hidden.</p>
            <div className="cmds-grid" style={{textAlign: 'center'}}>
                <div className="cmds-grid-3">
                    <Spacing type="children" size="small">
                        <form style={{display: 'flex', justifyContent: 'center'}}>
                            <Toggle
                                checked={false}
                                hideLabel={true}
                                id="toggle-off"
                                label="Toggle off"
                            />
                        </form>
                        <p className="doc-small-text">Default “off” state</p>
                    </Spacing>
                </div>
                <div className="cmds-grid-3">
                    <Spacing type="children" size="small">
                        <form style={{display: 'flex', justifyContent: 'center'}}>
                            <Toggle
                                checked={true}
                                hideLabel={true}
                                id="toggle-on"
                                label="Toggle on"
                            />
                        </form>
                        <p className="doc-small-text">“On” state</p>
                    </Spacing>
                </div>
                <div className="cmds-grid-3">
                    <Spacing type="children" size="small">
                        <form style={{display: 'flex', justifyContent: 'center'}}>
                            <Toggle
                                hideLabel={true}
                                id="toggle"
                                label="Working toggle"
                                onChange={() => {
                                    console.log('You clicked the Toggle!');
                                }}
                            />
                        </form>
                        <p className="doc-small-text">Working example</p>
                    </Spacing>
                </div>
            </div>
            <CodeBlock>
{`<Toggle
    hideLabel={true}
    id="toggle"
    label="Working toggle"
    onChange={() => {
        console.log('You clicked the Toggle!');
    }}
/>`}
            </CodeBlock>
            <h3 className="doc-h3">Using a click delay</h3>
            <p>The following example has its label visible. The Toggle has a timeout on <code>handleClick</code> and will fire five seconds after clicking it.</p>
            <form>
                <StateContainer>
                    {({handleClick, isActive}) => (
                        <Toggle
                            checked={isActive}
                            id="toggle-timeout"
                            label="Email notifications for updates"
                            onChange={() => {}}
                            onClick={handleClick}
                        />
                    )}
                </StateContainer>
            </form>
            <CodeBlock>
{`<StateContainer>
    {({handleClick, isActive}) => (
        <Toggle
            checked={isActive}
            id="toggle-timeout"
            label="Email notifications for updates"
            onClick={handleClick}
        />
    )}
</StateContainer>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {ToggleExamples};
