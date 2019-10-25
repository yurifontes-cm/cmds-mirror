import React, {Component} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {OverflowIcon} from '@cmds/icon';

class StateContainer extends React.PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true
        };
    }

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;
        return render({
            isActive,
        });
    }
}

const OverflowMenuPreview = () => (
    <React.Fragment>
        <div style={{height: '12rem', paddingLeft: '15rem'}}>
            <StateContainer>
                {({isActive}) => {
                    console.log(isActive);
                    return (
                        <OverflowMenu id="campaigns"
                        isActive={isActive}>
                            <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                            <OverflowMenuItem
                                isDestructiveAction={true}
                                onClick={() => console.log('Delete!')}
                            >
                                Delete
                            </OverflowMenuItem>
                        </OverflowMenu>
                    )
                }}
            </StateContainer>
        </div>
    </React.Fragment>
);

export {OverflowMenuPreview};
