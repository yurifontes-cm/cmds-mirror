import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '../src/index.scss';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

/*

const BackgroundElement = ({width = '100%', bgcolor = '#666', color = '#fff', children}) => (
    <div style={{backgroundColor: bgcolor, color, width}}>{children}</div>
);

const BorderElement = ({color = '#666', children}) => (
    <div style={{border: `1px solid ${color}`, backgroundColor: '#fff', color}}>{children}</div>
);

const MaxWidthContainer = ({maxWidth = '300px', children}) => <div style={{maxWidth}}>{children}</div>;

storiesOf('Grid Layout', module).add('2 Columns', () => (
    <div className="cmds-grid">
        <div className="cmds-grid__item cmds-grid-2">2 columns</div>
        <div className="cmds-grid__item cmds-grid-3">3 columns</div>
    </div>
));

storiesOf('Grid Layout', module).add('2 Columns - split', () => (
    <div className="cmds-grid">
        <div className="cmds-grid-2">2 columns</div>
        <div className="cmds-grid-3 cmds-grid--split">3 columns</div>
    </div>
));

storiesOf('Grid Layout', module).add('Card grid', () => (
    <div className="cmds-grid cmds-grid--wrap">
        <div className="cmds-grid-3">
            3 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">
            3 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
        </div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">
            3 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
        </div>
        <div className="cmds-grid-3">3 columns</div>
    </div>
));

storiesOf('Grid Layout', module).add('Card grid for Segment', () => (
    <div className="cmds-grid cmds-grid--center">
        <div className="cmds-grid-4">
            4 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
        </div>
        <div className="cmds-grid-4">
            4 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Inner x-small', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-x-small">
            <BorderElement>Inner x-small</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner small', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-small">
            <BorderElement>Inner small</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner (base)', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner">
            <BorderElement>Inner (base)</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-large">
            <BorderElement>Inner large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner x-large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-x-large">
            <BorderElement>Inner x-large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner 2x-large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-2x-large">
            <BorderElement>Inner 2x-large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner 3x-large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-3x-large">
            <BorderElement>Inner 3x-large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner 4x-large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-4x-large">
            <BorderElement>Inner 4x-large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Inner 5x-large', () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-5x-large">
            <BorderElement>Inner 5x-large</BorderElement>
        </div>
    </BackgroundElement>
));

storiesOf('Spacing', module).add('Outer x-small', () => (
    <div>
        <div className="cmds-spacing--outer-x-small">
            <BackgroundElement>Outer Spacing x small</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-x-small">
            <BackgroundElement>Outer Spacing x small</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-x-small">
            <BackgroundElement>Outer Spacing x small</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer small', () => (
    <div>
        <div className="cmds-spacing--outer-small">
            <BackgroundElement>Outer Spacing small</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-small">
            <BackgroundElement>Outer Spacing small</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-small">
            <BackgroundElement>Outer Spacing small</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer (base)', () => (
    <div>
        <div className="cmds-spacing--outer">
            <BackgroundElement>Outer Spacing (base)</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer">
            <BackgroundElement>Outer Spacing (base)</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer">
            <BackgroundElement>Outer Spacing (base)</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer large', () => (
    <div>
        <div className="cmds-spacing--outer-large">
            <BackgroundElement>Outer Spacing large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-large">
            <BackgroundElement>Outer Spacing large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-large">
            <BackgroundElement>Outer Spacing large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer x-large', () => (
    <div>
        <div className="cmds-spacing--outer-x-large">
            <BackgroundElement>Outer Spacing x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-x-large">
            <BackgroundElement>Outer Spacing x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-x-large">
            <BackgroundElement>Outer Spacing x-large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer 2x-large', () => (
    <div>
        <div className="cmds-spacing--outer-2x-large">
            <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-2x-large">
            <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-2x-large">
            <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer 3x-large', () => (
    <div>
        <div className="cmds-spacing--outer-3x-large">
            <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-3x-large">
            <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-3x-large">
            <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer 4x-large', () => (
    <div>
        <div className="cmds-spacing--outer-4x-large">
            <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-4x-large">
            <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-4x-large">
            <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Outer 5x-large', () => (
    <div>
        <div className="cmds-spacing--outer-5x-large">
            <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-5x-large">
            <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
        </div>
        <div className="cmds-spacing--outer-5x-large">
            <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
        </div>
    </div>
));

storiesOf('Spacing', module).add('Spacing auto', () => (
    <div className="cmds-spacing--auto">
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Spacing auto large', () => (
    <div className="cmds-spacing--auto-large">
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Spacing utility vertical only', () => (
    <div>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">cmds-spacing--inner-large cmds-spacing--vertical-only</div>
        </BackgroundElement>
    </div>
));

storiesOf('Spacing', module).add('Spacing utility horizontal only', () => (
    <div>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">cmds-spacing--inner-large cmds-spacing--horizontal-only</div>
        </BackgroundElement>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal x small', () => (
    <div className="cmds-grid cmds-grid--gutter-h-x-small">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-small</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-small</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-small</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal small', () => (
    <div className="cmds-grid cmds-grid--gutter-h-small">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-small</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-small</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-small</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal', () => (
    <div className="cmds-grid cmds-grid--gutter-h">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-large</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal x-large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-x-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-x-large</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal 2x-large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-2x-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-2x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-2x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-2x-large</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal 3x-large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-3x-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-3x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-3x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-3x-large</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal 4x-large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-4x-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-4x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-4x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-4x-large</div>
            </BorderElement>
        </div>
    </div>
));

storiesOf('Grid', module).add('Gutter horizontal 5x-large', () => (
    <div className="cmds-grid cmds-grid--gutter-h-5x-large">
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-5x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-5x-large</div>
            </BorderElement>
        </div>
        <div className="cmds-grid__item">
            <BorderElement width="200px">
                <div className="cmds-spacing--inner-large">cmds-grid--gutter-h-5x-large</div>
            </BorderElement>
        </div>
    </div>
));

// vertical

storiesOf('Grid', module).add('Gutter vertical x small', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-x-small">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-small</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-small</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-small</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical small', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-small">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-small</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-small</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-small</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical x-large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-x-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-x-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical 2x-large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-2x-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-2x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-2x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-2x-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical 3x-large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-3x-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-3x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-3x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-3x-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical 4x-large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-4x-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-4x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-4x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-4x-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Gutter vertical 5x-large', () => (
    <MaxWidthContainer>
        <div className="cmds-grid cmds-grid--wrap cmds-grid--gutter-v-5x-large">
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-5x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-5x-large</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement width="200px">
                    <div className="cmds-spacing--inner-2x-large">cmds-grid--gutter-v-5x-large</div>
                </BorderElement>
            </div>
        </div>
    </MaxWidthContainer>
));

storiesOf('Grid', module).add('Vertically aligned', () => (
    <div>
        <div className="cmds-grid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth tatsoi tomatillo melon azuki bean garlic. Gumbo beet greens corn soko endive gumbo gourd. Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame tomato. Dandelion cucumber earthnut pea peanut soko zucchini.</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Eat food</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Jerky prosciutto picanha buffalo. Bresaola ground round strip steak pork capicola. Capicola rump pork chop pancetta sausage, ball tip fatback boudin sirloin chuck burgdoggen. Bresaola capicola pig shankle, chicken turkey corned beef. Chicken ham pancetta capicola spare ribs prosciutto. Chuck frankfurter ribeye, shoulder picanha turducken biltong burgdoggen shankle doner. Tenderloin pork loin short loin bresaola boudin pork. Biltong kevin bresaola capicola beef ribs leberkas sirloin landjaeger tri-tip short loin strip steak picanha pig meatloaf corned beef. Beef ribs bacon short ribs salami pork. Shankle prosciutto capicola, drumstick spare ribs turducken jowl ham bresaola cow. Short ribs pork loin leberkas shoulder ball tip venison meatloaf shank biltong hamburger jerky cupim bacon. Pancetta biltong turducken prosciutto, beef ribs jowl beef pastrami spare ribs.
                    </div>
                </BorderElement>
            </div>
        </div>
    </div>
));


storiesOf('Grid', module).add('Horizontally aligned', () => (
    <div>
        <div className="cmds-grid cmds-grid--h-center">
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth tatsoi tomatillo melon azuki bean garlic. Gumbo beet greens corn soko endive gumbo gourd. Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame tomato. Dandelion cucumber earthnut pea peanut soko zucchini.</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Eat food</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Jerky prosciutto picanha buffalo. Bresaola ground round strip steak pork capicola. Capicola rump pork chop pancetta sausage, ball tip fatback boudin sirloin chuck burgdoggen. Bresaola capicola pig shankle, chicken turkey corned beef. Chicken ham pancetta capicola spare ribs prosciutto. Chuck frankfurter ribeye, shoulder picanha turducken biltong burgdoggen shankle doner. Tenderloin pork loin short loin bresaola boudin pork. Biltong kevin bresaola capicola beef ribs leberkas sirloin landjaeger tri-tip short loin strip steak picanha pig meatloaf corned beef. Beef ribs bacon short ribs salami pork. Shankle prosciutto capicola, drumstick spare ribs turducken jowl ham bresaola cow. Short ribs pork loin leberkas shoulder ball tip venison meatloaf shank biltong hamburger jerky cupim bacon. Pancetta biltong turducken prosciutto, beef ribs jowl beef pastrami spare ribs.
                    </div>
                </BorderElement>
            </div>
        </div>
    </div>
));


storiesOf('Heading', module).add('Headings 1-6', () => (
    <div>
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <h5>Heading 5</h5>
        <h6>Heading 6</h6>
    </div>
));

storiesOf('Heading', module).add('Headline', () => (
    <div>
        <h1 className="cmds-heading-headline">Heading with class cmds-heading-headline</h1>
    </div>
));

storiesOf('Heading', module).add('Headline Large', () => (
    <div>
        <h1 className="cmds-heading-headline--large">Heading with class cmds-heading-headline--large</h1>
    </div>
));

storiesOf('Heading', module).add('Heading Title', () => (
    <div>
        <h1 className="cmds-heading-title">Heading with class cmds-heading-title</h1>
    </div>
));

storiesOf('Heading', module).add('Heading Subtitle', () => (
    <div>
        <h1 className="cmds-heading-sub-title">Heading with class cmds-heading-sub-title</h1>
    </div>
));

storiesOf('Heading', module).add('Heading with supplementary text', () => (
    <div>
        <h1>Let Me Go Out in Style</h1>
        <p className="cmds-heading-supplementary">Jeremy Neale</p>
    </div>
));

storiesOf('Link', module).add('default', () => (
    <div>
        <a href="https://www.campaignmonitor.com">This is a link</a>
    </div>
));

storiesOf('Link', module).add('secondary', () => (
    <div>
        <a
            className="cmds-link--secondary"
            href="https://www.campaignmonitor.com"
        >
            This is a link
        </a>
    </div>
));

storiesOf('List', module).add('bulleted', () => (
    <div>
        <ul class="cmds-list">
            <li>Red</li>
            <li>Orange</li>
            <li>Yellow</li>
            <li>Green</li>
            <li>Blue</li>
            <li>Indigo</li>
            <li>Violet</li>
        </ul>
    </div>
));

storiesOf('List', module).add('numbered', () => (
    <div>
        <ol class="cmds-numbered-list">
            <li>Red</li>
            <li>Orange</li>
            <li>Yellow</li>
            <li>Green</li>
            <li>Blue</li>
            <li>Indigo</li>
            <li>Violet</li>
        </ol>
    </div>
));

storiesOf('List', module).add('bulleted nested', () => (
    <div>
        <ul class="cmds-list">
            <li>Red</li>
            <li>Orange
                <ul class="cmds-list">
                    <li>Tangerine</li>
                    <li>Peach</li>
                </ul>
            </li>
            <li>Yellow
                <ul class="cmds-list">
                    <li>Lemon</li>
                </ul>
            </li>
            <li>Green
                <ul class="cmds-list">
                    <li>Chartreuse</li>
                    <li>Emerald</li>
                    <li>Lime</li>
                </ul>
            </li>
            <li>Blue
                <ul class="cmds-list">
                    <li>Azure</li>
                    <li>Cobalt</li>
                    <li>Cerulean</li>
                </ul></li>
            <li>Indigo</li>
            <li>Violet
                <ul class="cmds-list">
                    <li>Lavender</li>
                    <li>Mauve</li>
                    <li>Plum</li>
                </ul>
            </li>
        </ul>
    </div>
));

storiesOf('List', module).add('bulleted with nested numbered and nested bulleted', () => (
    <div>
        <ul class="cmds-list">
            <li>Red</li>
            <li>Orange
                <ol class="cmds-numbered-list">
                    <li>Amber</li>
                    <li>Apricot</li>
                    <li>Champagne</li>
                    <li>Coral
                        <ul class="cmds-list">
                            <li>Hex: #FF7F50</li>
                            <li>RGB: (255, 127, 80)</li>
                            <li>CMYK: (0, 50, 69, 0)</li>
                        </ul>
                    </li>
                    <li>Flame</li>
                    <li>Gold</li>
                    <li>Marigold</li>
                    <li>Peach</li>
                    <li>Pumpkin</li>
                    <li>Rust</li>
                    <li>Salmon
                        <ul class="cmds-list">
                            <li>Hex: #FA8072</li>
                            <li>RGB: (250, 128, 114)</li>
                            <li>CMYK: (0, 45, 69, 0)</li>
                        </ul>
                    </li>
                    <li>Tangerine</li>
                </ol>
            </li>
            <li>Yellow
                <ul class="cmds-list">
                    <li>Lemon</li>
                </ul>
            </li>
        </ul>
    </div>
));

storiesOf('List', module).add('numbered with nested bulleted', () => (
    <div>
        <ol class="cmds-numbered-list">
            <li>Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken, salami tri-tip tenderloin short ribs short loin jowl.
                <ul class="cmds-list">
                    <li>turkey</li>
                    <li>sausage</li>
                    <li>short ribs</li>
                </ul>
            </li>
            <li>Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage pastrami.</li>
            <li>Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare ribs kielbasa fatback rump shoulder meatball biltong.
                <ul class="cmds-list">
                    <li>prosciutto</li>
                    <li>porchetta</li>
                    <li>spare ribs</li>
                </ul>
            </li>
            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
        </ol>
    </div>
));

storiesOf('List', module).add('numbered with nested numbered', () => (
    <div>
        <ol class="cmds-numbered-list">
            <li>Alfa
                <ol class="cmds-numbered-list">
                    <li>One</li>
                    <li>Two</li>
                    <li>Three</li>
                </ol>
            </li>
            <li>Bravo</li>
            <li>Charlie</li>
            <li>Delta</li>
            <li>Echo
                <ol class="cmds-numbered-list">
                    <li>Four</li>
                    <li>Five</li>
                    <li>Six</li>
                </ol>
            </li>
            <li>Foxtrot</li>
            <li>Golf</li>
            <li>Hotel</li>
            <li>India
                <ol class="cmds-numbered-list">
                    <li>Seven</li>
                    <li>Eight</li>
                    <li>Nine</li>
                </ol>
            </li>
            <li>Juliett</li>
            <li>Kilo</li>
        </ol>
    </div>
));
*/

const MyWorkingComponent = () => <div>This definitely works</div>;

const examples = [
    {
        name: 'It might work',
        component: MyWorkingComponent
    }
];

export { Preview };
