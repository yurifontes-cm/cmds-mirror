import React, {Component} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

class StateContainer extends React.PureComponent<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    render() {
        const {children} = this.props;
        const {isActive} = this.state;
        const render = children as Function;

        return render({
            isActive,
        });
    }
}

const OverflowMenuPreview = () => (
    <React.Fragment>
        <div style={{height: '12rem', paddingLeft: '15rem'}}>
            <StateContainer>
                {({isActive}: any) => {
                    return (
                        <OverflowMenu id="campaigns" isActive={true}>
                            <OverflowMenuItem id="1" onClick={() => console.log('Copy')}>
                                Copy
                            </OverflowMenuItem>
                            <OverflowMenuItem hasDivider={true} id="2" onClick={() => console.log('Rename')}>
                                Rename
                            </OverflowMenuItem>
                            <OverflowMenuItem id="3" isDestructiveAction={true} onClick={() => console.log('Delete!')}>
                                Delete
                            </OverflowMenuItem>
                        </OverflowMenu>
                    );
                }}
            </StateContainer>
        </div>
    </React.Fragment>
);

export {OverflowMenuPreview};
