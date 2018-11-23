import React, {Component} from 'react';
import {Toggle} from '@cmds/toggle';
import {CodeBlock} from '~components/CodeBlock';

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
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Toggle
                            inputName="journey-switch"
                            onChange={() => {
                                console.log('woo');
                            }}
                            title="Journey"
                        />`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <form>
                    <form>
                        <Toggle
                            id="toggle1"
                            inputName="journey-switch"
                            onChange={() => {
                                console.log('woo');
                            }}
                            title="Journey"
                        />
                    </form>
                </form>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-click-delay"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Using a click delay</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-click-delay">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<StateContainer>
                            {({handleClick, isActive}) => (
                                <Toggle checked={isActive}
                                    inputName="journey-switch"
                                    onClick={handleClick}
                                    title="Journey" />
                            )}
                        </StateContainer>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <form>
                    <form>
                        <StateContainer>
                            {({handleClick, isActive}) => (
                                <Toggle
                                    checked={isActive}
                                    id="toggle2"
                                    inputName="journey-switch"
                                    onChange={() => {}}
                                    onClick={handleClick}
                                    title="Journey"
                                />
                            )}
                        </StateContainer>
                        This will fire five seconds after clicking (handleClick has a timeout)
                    </form>
                </form>
            </div>
        </div>
    </React.Fragment>
);

export {ToggleExamples};
