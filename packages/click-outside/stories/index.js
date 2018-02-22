import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';
import {ClickOutside} from '../src/index.js';

class VisibilityContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };

        this.toggleActive = this.toggleActive.bind(this);
    }

    toggleActive() {
        this.setState((state, props) => ({isActive: !state.isActive}));
    }

    render() {
        const {isActive} = this.state;
        const {children: render} = this.props;

        return render({
            isActive,
            toggleActive: this.toggleActive,
        });
    }
}

storiesOf('ClickOutside', module).add('With a callback', () => (
    <VisibilityContainer>
        {({isActive, toggleActive}) =>
            (isActive ? (
                <ClickOutside callback={toggleActive}>
                    <div style={{padding: '1rem', border: '1px solid #ccc', maxWidth: '200px'}}>I am visible</div>
                </ClickOutside>
            ) : (
                <button onClick={toggleActive}>Toggle active</button>
            ))
        }
    </VisibilityContainer>
));

storiesOf('ClickOutside', module).add('Exclude an id', () => (
    <VisibilityContainer>
        {({isActive, toggleActive}) => (
            <div>
                <button onClick={toggleActive}>Toggle active</button>
                <button id="yep">Clicking me shouldn't close it</button>
                {isActive && (
                    <ClickOutside callback={toggleActive}
                        excludeIds={['yep']}
                    >
                        <div style={{padding: '1rem', border: '1px solid #ccc', maxWidth: '200px'}}>I am visible</div>
                    </ClickOutside>
                )}
            </div>
        )}
    </VisibilityContainer>
));

storiesOf('ClickOutside', module).add('Exclude an id (complex)', () => (
    <VisibilityContainer>
        {({isActive, toggleActive}) => (
            <div>
                <button onClick={toggleActive}>Toggle active</button>
                <button id="yep">
                    <span id="nope">Clicking me shouldn't close it</span>
                </button>
                {isActive && (
                    <ClickOutside callback={toggleActive}
                        excludeIds={['yep']}
                    >
                        <div style={{padding: '1rem', border: '1px solid #ccc', maxWidth: '200px'}}>I am visible</div>
                    </ClickOutside>
                )}
            </div>
        )}
    </VisibilityContainer>
));
