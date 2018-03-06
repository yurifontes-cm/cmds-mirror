import React, {PureComponent} from 'react';
import {Button} from '../../button/src';
import {TickIcon} from '../src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

class TickIconDoc extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <div>
                <div className="doc-o-container">
                    <input type="checkbox" className="c-codeblock-action" id="icon-tick" />
                    <div className="cmds-grid cmds-grid--v-center">
                        <h3 className="doc-h3">Tick Icon</h3>
                        <div className="cmds-grid--split">
                            <label className="c-codeblock-trigger" htmlFor="icon-tick">
                                ＜<span>⁄</span>＞
                            </label>
                        </div>
                    </div>
                    <div className="c-codeblock-target">
                        <CodeBlock>
                            {`import React from 'react';
import {Button} from '@cmds/button';
import {TickIcon} from '@cmds/icon';

<div>
    <div>32</div>
    <div style={{color: '#70a438'}}>
        <TickIcon isActive={this.state.isActive} size="32" />
        <div>
            <Button onClick={this.toggleActive}>Activate</Button>
        </div>
    </div>
</div>`}
                        </CodeBlock>
                    </div>
                </div>
                <div className="cmds-grid--doc">
                    <div>
                        <div>32</div>
                        <div style={{color: '#70a438'}}>
                            <TickIcon isActive={this.state.isActive} size="32" />
                            <div>
                                <Button onClick={this.toggleActive}>Activate</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export {TickIconDoc};
