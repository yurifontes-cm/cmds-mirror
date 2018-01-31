import React, {PureComponent} from 'react';
import {Button} from '../../button/src';
import {TickIcon} from '../../Icon/src';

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
                <div>
                    <div>
                        <div>32</div>
                        <div style={{color: '#70a438'}}>
                            <TickIcon isActive={this.state.isActive}
                                size="32"
                            />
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
