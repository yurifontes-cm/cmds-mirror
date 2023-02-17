import React, {Component} from 'react';
import {ReactPreviewApp} from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '../src/index.scss';
import '@cmds/css-global/dist/cmds.css';
import {CSSInputExample} from './CSSInputExample';
import {CSSTextareaExample} from './CSSTextareaExample';
import {CSSSelectExample} from './CSSSelectExample';
import {CSSRadioExample} from './CSSRadioExample';
import {CSSCheckboxExample} from './CSSCheckboxExample';
import {CSSToggleExample} from './CSSToggleExample';
import {CSSFileInputExample} from './CSSFileInputExample';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const EnvelopeTypographyExample = () => (
    <div>
        <h2 className="cmds-typography-title-xl">Title XL</h2>
        <h2 className="cmds-typography-title-1">Title 1</h2>
        <h2 className="cmds-typography-title-2">Title 2</h2>
        <h3 className="cmds-typography-subtitle">Subtitle</h3>
        <p className="cmds-typography-body">Body</p>
        <p className="cmds-typography-small">Small</p>
        <p className="cmds-typography-mini">Mini</p>
        <code className="cmds-typography-code">codey mccodeoooo</code>
    </div>
);

const LabelExample = () => (
    <div>
        <label className="cmds-label" htmlFor="something">
            How does html work?
        </label>
        <input type="text" value="hi" />
    </div>
);

const BackgroundElement = ({width = '100%', bgcolor = '#666', color = '#fff', children}) => (
    <div style={{backgroundColor: bgcolor, color, width}}>{children}</div>
);

const BorderElement = ({color = '#666', children}) => (
    <div style={{border: `1px solid ${color}`, backgroundColor: '#fff', color}}>{children}</div>
);

const MaxWidthContainer = ({maxWidth = '300px', children}) => <div style={{maxWidth}}>{children}</div>;

const gridLayout2col = () => (
    <div className="cmds-grid">
        <div className="cmds-grid__item cmds-grid-2">2 columns</div>
        <div className="cmds-grid__item cmds-grid-3">3 columns</div>
    </div>
);

const gridLayout2colSplit = () => (
    <div className="cmds-grid">
        <div className="cmds-grid-2">2 columns</div>
        <div className="cmds-grid-3 cmds-grid--split">3 columns</div>
    </div>
);

const gridLayoutCardGrid = () => (
    <div className="cmds-grid cmds-grid--wrap">
        <div className="cmds-grid-3">
            3 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                deserunt mollit anim id est laborum.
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
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
            </p>
        </div>
        <div className="cmds-grid-3">3 columns</div>
        <div className="cmds-grid-3">
            3 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur.
            </p>
        </div>
        <div className="cmds-grid-3">3 columns</div>
    </div>
);

const gridLayoutCardGridSegment = () => (
    <div className="cmds-grid cmds-grid--center">
        <div className="cmds-grid-4">
            4 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
            </p>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
            </p>
        </div>
        <div className="cmds-grid-4">
            4 columns
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
            </p>
        </div>
    </div>
);

const spacingInnerXSmall = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-x-small">
            <BorderElement>Inner x-small</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInnerSmall = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-small">
            <BorderElement>Inner small</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInnerBase = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner">
            <BorderElement>Inner (base)</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInnerLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-large">
            <BorderElement>Inner large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInnerXLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-x-large">
            <BorderElement>Inner x-large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInner2XLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-2x-large">
            <BorderElement>Inner 2x-large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInner3XLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-3x-large">
            <BorderElement>Inner 3x-large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInner4XLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-4x-large">
            <BorderElement>Inner 4x-large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingInner5XLarge = () => (
    <BackgroundElement>
        <div className="cmds-spacing--inner-5x-large">
            <BorderElement>Inner 5x-large</BorderElement>
        </div>
    </BackgroundElement>
);

const spacingOuterXSmall = () => (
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
);

const spacingOuterSmall = () => (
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
);

const spacingOuterBase = () => (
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
);

const spacingOuterLarge = () => (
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
);

const spacingOuterXLarge = () => (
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
);

const spacingOuter2XLarge = () => (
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
);

const spacingOuter3XLarge = () => (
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
);

const spacingOuter4XLarge = () => (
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
);

const spacingOuter5XLarge = () => (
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
);

const spacingAuto = () => (
    <div className="cmds-spacing--auto">
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
    </div>
);

const spacingAutoLarge = () => (
    <div className="cmds-spacing--auto-large">
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
        <BackgroundElement>Spacing Auto</BackgroundElement>
    </div>
);

const spacingUtilVertical = () => (
    <div>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--vertical-only">
                cmds-spacing--inner-large cmds-spacing--vertical-only
            </div>
        </BackgroundElement>
    </div>
);

const spacingUtilHorizontal = () => (
    <div>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
        <BackgroundElement>
            <div className="cmds-spacing--inner-large cmds-spacing--horizontal-only">
                cmds-spacing--inner-large cmds-spacing--horizontal-only
            </div>
        </BackgroundElement>
    </div>
);

const gridGutterHorizontalXSmall = () => (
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
);

const gridGutterHorizontalSmall = () => (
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
);

const gridGutterHorizontalBase = () => (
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
);

const gridGutterHorizontalLarge = () => (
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
);

const gridGutterHorizontalXLarge = () => (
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
);

const gridGutterHorizontal2XLarge = () => (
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
);

const gridGutterHorizontal3XLarge = () => (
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
);

const gridGutterHorizontal4XLarge = () => (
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
);

const gridGutterHorizontal5XLarge = () => (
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
);

const gridGutterVerticalXSmall = () => (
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
);

const gridGutterVerticalSmall = () => (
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
);

const gridGutterVerticalBase = () => (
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
);

const gridGutterVerticalLarge = () => (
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
);

const gridGutterVerticalXLarge = () => (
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
);

const gridGutterVertical2XLarge = () => (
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
);

const gridGutterVertical3XLarge = () => (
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
);

const gridGutterVertical4XLarge = () => (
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
);

const gridGutterVertical5XLarge = () => (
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
);

const gridVerticallyAligned = () => (
    <div>
        <div className="cmds-grid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">
                        Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth
                        tatsoi tomatillo melon azuki bean garlic. Gumbo beet greens corn soko endive gumbo gourd.
                        Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame
                        tomato. Dandelion cucumber earthnut pea peanut soko zucchini.
                    </div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Eat food</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">
                        Jerky prosciutto picanha buffalo. Bresaola ground round strip steak pork capicola. Capicola rump
                        pork chop pancetta sausage, ball tip fatback boudin sirloin chuck burgdoggen. Bresaola capicola
                        pig shankle, chicken turkey corned beef. Chicken ham pancetta capicola spare ribs prosciutto.
                        Chuck frankfurter ribeye, shoulder picanha turducken biltong burgdoggen shankle doner.
                        Tenderloin pork loin short loin bresaola boudin pork. Biltong kevin bresaola capicola beef ribs
                        leberkas sirloin landjaeger tri-tip short loin strip steak picanha pig meatloaf corned beef.
                        Beef ribs bacon short ribs salami pork. Shankle prosciutto capicola, drumstick spare ribs
                        turducken jowl ham bresaola cow. Short ribs pork loin leberkas shoulder ball tip venison
                        meatloaf shank biltong hamburger jerky cupim bacon. Pancetta biltong turducken prosciutto, beef
                        ribs jowl beef pastrami spare ribs.
                    </div>
                </BorderElement>
            </div>
        </div>
    </div>
);

const gridHorizontallyAligned = () => (
    <div>
        <div className="cmds-grid cmds-grid--h-center">
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">
                        Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth
                        tatsoi tomatillo melon azuki bean garlic. Gumbo beet greens corn soko endive gumbo gourd.
                        Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame
                        tomato. Dandelion cucumber earthnut pea peanut soko zucchini.
                    </div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">Eat food</div>
                </BorderElement>
            </div>
            <div className="cmds-grid__item">
                <BorderElement>
                    <div className="cmds-spacing--inner-2x-large">
                        Jerky prosciutto picanha buffalo. Bresaola ground round strip steak pork capicola. Capicola rump
                        pork chop pancetta sausage, ball tip fatback boudin sirloin chuck burgdoggen. Bresaola capicola
                        pig shankle, chicken turkey corned beef. Chicken ham pancetta capicola spare ribs prosciutto.
                        Chuck frankfurter ribeye, shoulder picanha turducken biltong burgdoggen shankle doner.
                        Tenderloin pork loin short loin bresaola boudin pork. Biltong kevin bresaola capicola beef ribs
                        leberkas sirloin landjaeger tri-tip short loin strip steak picanha pig meatloaf corned beef.
                        Beef ribs bacon short ribs salami pork. Shankle prosciutto capicola, drumstick spare ribs
                        turducken jowl ham bresaola cow. Short ribs pork loin leberkas shoulder ball tip venison
                        meatloaf shank biltong hamburger jerky cupim bacon. Pancetta biltong turducken prosciutto, beef
                        ribs jowl beef pastrami spare ribs.
                    </div>
                </BorderElement>
            </div>
        </div>
    </div>
);

const heading = () => (
    <div>
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <h5>Heading 5</h5>
        <h6>Heading 6</h6>
    </div>
);

const titleGroup = () => (
    <div>
        <h1 className="cmds-title-x-large">Heading with class cmds-title-x-large</h1>
        <h2 className="cmds-title-large">Heading with class cmds-title-large</h2>
        <h3 className="cmds-title">Heading with class cmds-title</h3>
    </div>
);

const headingHeadline = () => (
    <div>
        <h1 className="cmds-heading-headline">Heading with class cmds-heading-headline</h1>
    </div>
);

const headingHeadlineLarge = () => (
    <div>
        <h1 className="cmds-heading-headline--large">Heading with class cmds-heading-headline--large</h1>
    </div>
);

const headingTitle = () => (
    <div>
        <h1 className="cmds-heading-title">Heading with class cmds-heading-title</h1>
    </div>
);

const headingSubtitle = () => (
    <div>
        <h1 className="cmds-heading-sub-title">Heading with class cmds-heading-sub-title</h1>
    </div>
);

const headingSuppText = () => (
    <div>
        <h1>Let Me Go Out in Style</h1>
        <p className="cmds-heading-supplementary">Jeremy Neale</p>
    </div>
);

const lineClamp = () => (
    <div className="cmds-g-line-clamp" style={{backgroundColor: 'peachpuff', width: '250px'}}>
        Campaign Monitor is approachable, professional, and friendly, with a can-do attitude. We’re here to help people
        get the job done quickly, make tricky jobs easy, and make sure they’re never stuck at a dead end.
    </div>
);

const singleLineClamp = () => (
    <div className="cmds-g-single-line-clamp" style={{backgroundColor: 'peachpuff', width: '250px'}}>
        Campaign Monitor is approachable, professional, and friendly, with a can-do attitude. We’re here to help people
        get the job done quickly, make tricky jobs easy, and make sure they’re never stuck at a dead end.
    </div>
);

const truncate = () => (
    <div className="cmds-g-truncate" style={{backgroundColor: 'peachpuff', width: '250px'}}>
        Campaign Monitor is approachable, professional, and friendly, with a can-do attitude. We’re here to help people
        get the job done quickly, make tricky jobs easy, and make sure they’re never stuck at a dead end.
    </div>
);

const link = () => (
    <div>
        <a href="https://www.campaignmonitor.com">This is a link</a>
    </div>
);

const linkSecondary = () => (
    <div>
        <a className="cmds-link--secondary" href="https://www.campaignmonitor.com">
            This is a link
        </a>
    </div>
);

const listBulleted = () => (
    <div>
        <ul className="cmds-list">
            <li>Red</li>
            <li>Orange</li>
            <li>Yellow</li>
            <li>Green</li>
            <li>Blue</li>
            <li>Indigo</li>
            <li>Violet</li>
        </ul>
    </div>
);

const listNumbered = () => (
    <div>
        <ol className="cmds-numbered-list">
            <li>Red</li>
            <li>Orange</li>
            <li>Yellow</li>
            <li>Green</li>
            <li>Blue</li>
            <li>Indigo</li>
            <li>Violet</li>
        </ol>
    </div>
);

const listBulletedNested = () => (
    <div>
        <ul className="cmds-list">
            <li>Red</li>
            <li>
                Orange
                <ul className="cmds-list">
                    <li>Tangerine</li>
                    <li>Peach</li>
                </ul>
            </li>
            <li>
                Yellow
                <ul className="cmds-list">
                    <li>Lemon</li>
                </ul>
            </li>
            <li>
                Green
                <ul className="cmds-list">
                    <li>Chartreuse</li>
                    <li>Emerald</li>
                    <li>Lime</li>
                </ul>
            </li>
            <li>
                Blue
                <ul className="cmds-list">
                    <li>Azure</li>
                    <li>Cobalt</li>
                    <li>Cerulean</li>
                </ul>
            </li>
            <li>Indigo</li>
            <li>
                Violet
                <ul className="cmds-list">
                    <li>Lavender</li>
                    <li>Mauve</li>
                    <li>Plum</li>
                </ul>
            </li>
        </ul>
    </div>
);

const listBulletedNestedNumberedAndBulleted = () => (
    <div>
        <ul className="cmds-list">
            <li>Red</li>
            <li>
                Orange
                <ol className="cmds-numbered-list">
                    <li>Amber</li>
                    <li>Apricot</li>
                    <li>Champagne</li>
                    <li>
                        Coral
                        <ul className="cmds-list">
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
                    <li>
                        Salmon
                        <ul className="cmds-list">
                            <li>Hex: #FA8072</li>
                            <li>RGB: (250, 128, 114)</li>
                            <li>CMYK: (0, 45, 69, 0)</li>
                        </ul>
                    </li>
                    <li>Tangerine</li>
                </ol>
            </li>
            <li>
                Yellow
                <ul className="cmds-list">
                    <li>Lemon</li>
                </ul>
            </li>
        </ul>
    </div>
);

const listNumberedNestedBulleted = () => (
    <div>
        <ol className="cmds-numbered-list">
            <li>
                Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken,
                salami tri-tip tenderloin short ribs short loin jowl.
                <ul className="cmds-list">
                    <li>turkey</li>
                    <li>sausage</li>
                    <li>short ribs</li>
                </ul>
            </li>
            <li>
                Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta
                landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage
                pastrami.
            </li>
            <li>
                Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter
                spare ribs kielbasa fatback rump shoulder meatball biltong.
                <ul className="cmds-list">
                    <li>prosciutto</li>
                    <li>porchetta</li>
                    <li>spare ribs</li>
                </ul>
            </li>
            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
        </ol>
    </div>
);

const listNumberedNestedNumbered = () => (
    <div>
        <ol className="cmds-numbered-list">
            <li>
                Alfa
                <ol className="cmds-numbered-list">
                    <li>One</li>
                    <li>Two</li>
                    <li>Three</li>
                </ol>
            </li>
            <li>Bravo</li>
            <li>Charlie</li>
            <li>Delta</li>
            <li>
                Echo
                <ol className="cmds-numbered-list">
                    <li>Four</li>
                    <li>Five</li>
                    <li>Six</li>
                </ol>
            </li>
            <li>Foxtrot</li>
            <li>Golf</li>
            <li>Hotel</li>
            <li>
                India
                <ol className="cmds-numbered-list">
                    <li>Seven</li>
                    <li>Eight</li>
                    <li>Nine</li>
                </ol>
            </li>
            <li>Juliett</li>
            <li>Kilo</li>
        </ol>
    </div>
);

const InteractionClasses = () => (
    <div>
        <div>
            Light
            <div style={{display: 'flex', gap: '12px', padding: '12px'}}>
                <button className="cmds-focus-button">Testing Button</button>
                <a href="/#/default/interaction-classes" className="cmds-focus-button">
                    Testing Anchor as button
                </a>
            </div>
            <div style={{display: 'flex', gap: '12px', padding: '12px'}}>
                <a href="/#/default/interaction-classes" className="cmds-focus-anchor">
                    Testing Anchor
                </a>
                <button className="cmds-focus-anchor">Testing Button as anchor</button>
            </div>
        </div>
        <div class="l-dark">
            Dark
            <div style={{display: 'flex', gap: '12px', padding: '12px'}}>
                <button className="cmds-focus-button">Testing Button</button>
                <a href="/#/default/interaction-classes" className="cmds-focus-button">
                    Testing Anchor as button
                </a>
            </div>
            <div style={{display: 'flex', gap: '12px', padding: '12px'}}>
                <a href="/#/default/interaction-classes" className="cmds-focus-anchor">
                    Testing Anchor
                </a>
                <button className="cmds-focus-anchor">Testing Button as anchor</button>
            </div>
        </div>
    </div>
);

const ButtonComponent = () => {
    return (
        <div style={{display: 'flex', gap: '12px'}}>
            <button className="cmds-g-button cmds-g-button--primary">Create campaign</button>
            <button disabled={true} className="cmds-g-button cmds-g-button--primary">Create campaign</button>
            <button className="cmds-g-button cmds-g-button--secondary">Export</button>
            <button disabled={true} className="cmds-g-button cmds-g-button--secondary">Export</button>

            <button className="cmds-g-button cmds-g-button--primary">
                <span class="cmds-g-button__inner">
                    <span class="cmds-g-button__text">Define details</span>
                    <svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                        <path
                            d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                            fill-rule="evenodd"></path>
                    </svg>
                </span>
            </button>
            <button className="cmds-g-button cmds-g-button--secondary">
                <span class="cmds-g-button__inner">
                    <span class="cmds-g-button__text">Define details</span>
                    <svg aria-hidden="true" class="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                        <path
                            d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                            fill-rule="evenodd"></path>
                    </svg>
                </span>
            </button>

        </div>
    )
}

const IconComponent = () => {
    return (
        <div>
            <svg
                aria-hidden="true"
                className={`cmds-g-icon cmds-g-icon--size-16 cmds-g-icon--block`}
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke={'currentColor'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{}}
                xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
            </svg>
        </div>
    )
}

const examples = [
    {
        name: 'Input',
        component: CSSInputExample,
        category: 'CSS only',
    },
    {
        name: 'Textarea',
        component: CSSTextareaExample,
        category: 'CSS only',
    },
    {
        name: 'Select',
        component: CSSSelectExample,
        category: 'CSS only',
    },
    {
        name: 'Radio',
        component: CSSRadioExample,
        category: 'CSS only',
    },
    {
        name: 'Checkbox',
        component: CSSCheckboxExample,
        category: 'CSS only',
    },
    {
        name: 'Toggle',
        component: CSSToggleExample,
        category: 'CSS only',
    },
    {
        name: 'FileInput',
        component: CSSFileInputExample,
        category: 'CSS only',
    },
    {
        name: 'Button component',
        component: ButtonComponent,
    },
    {
        name: 'Icon component',
        component: IconComponent,
    },
    {
        name: 'Envelope typography',
        component: EnvelopeTypographyExample,
    },
    {
        name: 'Grid layout: 2 column',
        component: gridLayout2col,
    },
    {
        name: 'Grid layout: 2 column split',
        component: gridLayout2colSplit,
    },
    {
        name: 'Grid layout: Card grid',
        component: gridLayoutCardGrid,
    },
    {
        name: 'Grid layout: Card grid for segment',
        component: gridLayoutCardGridSegment,
    },
    {
        name: 'Inner spacing: X Small',
        component: spacingInnerXSmall,
    },
    {
        name: 'Inner spacing: Small',
        component: spacingInnerSmall,
    },
    {
        name: 'Inner spacing: Base',
        component: spacingInnerBase,
    },
    {
        name: 'Inner spacing: Large',
        component: spacingInnerLarge,
    },
    {
        name: 'Inner spacing: X Large',
        component: spacingInnerXLarge,
    },
    {
        name: 'Inner spacing: 2X Large',
        component: spacingInner2XLarge,
    },
    {
        name: 'Inner spacing: 3X Large',
        component: spacingInner3XLarge,
    },
    {
        name: 'Inner spacing: 4X Large',
        component: spacingInner4XLarge,
    },
    {
        name: 'Inner spacing: 5X Large',
        component: spacingInner5XLarge,
    },
    {
        name: 'Outer spacing: X Small',
        component: spacingOuterXSmall,
    },
    {
        name: 'Outer spacing: Small',
        component: spacingOuterSmall,
    },
    {
        name: 'Outer spacing: Base',
        component: spacingOuterBase,
    },
    {
        name: 'Outer spacing: Large',
        component: spacingOuterLarge,
    },
    {
        name: 'Outer spacing: X Large',
        component: spacingOuterXLarge,
    },
    {
        name: 'Outer spacing: 2X Large',
        component: spacingOuter2XLarge,
    },
    {
        name: 'Outer spacing: 3X Large',
        component: spacingOuter3XLarge,
    },
    {
        name: 'Outer spacing: 4X Large',
        component: spacingOuter4XLarge,
    },
    {
        name: 'Outer spacing: 5X Large',
        component: spacingOuter5XLarge,
    },
    {
        name: 'Auto spacing',
        component: spacingAuto,
    },
    {
        name: 'Auto spacing: Large',
        component: spacingAutoLarge,
    },
    {
        name: 'Spacing util: Vertical only',
        component: spacingUtilVertical,
    },
    {
        name: 'Spacing util: Horizontal only',
        component: spacingUtilHorizontal,
    },
    {
        name: 'Grid gutter: Horizontal X Small',
        component: gridGutterHorizontalXSmall,
    },
    {
        name: 'Grid gutter: Horizontal Small',
        component: gridGutterHorizontalSmall,
    },
    {
        name: 'Grid gutter: Horizontal Base',
        component: gridGutterHorizontalBase,
    },
    {
        name: 'Grid gutter: Horizontal Large',
        component: gridGutterHorizontalLarge,
    },
    {
        name: 'Grid gutter: Horizontal X Large',
        component: gridGutterHorizontalXLarge,
    },
    {
        name: 'Grid gutter: Horizontal 2X Large',
        component: gridGutterHorizontal2XLarge,
    },
    {
        name: 'Grid gutter: Horizontal 3X Large',
        component: gridGutterHorizontal3XLarge,
    },
    {
        name: 'Grid gutter: Horizontal 4X Large',
        component: gridGutterHorizontal4XLarge,
    },
    {
        name: 'Grid gutter: Horizontal 5X Large',
        component: gridGutterHorizontal5XLarge,
    },
    {
        name: 'Grid gutter: Vertical X Small',
        component: gridGutterVerticalXSmall,
    },
    {
        name: 'Grid gutter: Vertical Small',
        component: gridGutterVerticalSmall,
    },
    {
        name: 'Grid gutter: Vertical Base',
        component: gridGutterVerticalBase,
    },
    {
        name: 'Grid gutter: Vertical Large',
        component: gridGutterVerticalLarge,
    },
    {
        name: 'Grid gutter: Vertical X Large',
        component: gridGutterVerticalXLarge,
    },
    {
        name: 'Grid gutter: Vertical 2X Large',
        component: gridGutterVertical2XLarge,
    },
    {
        name: 'Grid gutter: Vertical 3X Large',
        component: gridGutterVertical3XLarge,
    },
    {
        name: 'Grid gutter: Vertical 4X Large',
        component: gridGutterVertical4XLarge,
    },
    {
        name: 'Grid gutter: Vertical 5X Large',
        component: gridGutterVertical5XLarge,
    },
    {
        name: 'Grid: Vertically aligned',
        component: gridVerticallyAligned,
    },
    {
        name: 'Grid: Horizontally aligned',
        component: gridHorizontallyAligned,
    },
    {
        name: 'Heading',
        component: heading,
    },
    {
        name: 'Titles',
        component: titleGroup,
    },
    {
        name: 'Heading: Headline',
        component: headingHeadline,
    },
    {
        name: 'Heading: Headline large',
        component: headingHeadlineLarge,
    },
    {
        name: 'Heading: Title',
        component: headingTitle,
    },
    {
        name: 'Heading: Subtitle',
        component: headingSubtitle,
    },
    {
        name: 'Heading: Supplementary text',
        component: headingSuppText,
    },
    {
        name: 'Line clamp: 2 lines',
        component: lineClamp,
    },
    {
        name: 'Line clamp: Single line',
        component: singleLineClamp,
    },
    {
        name: 'Truncate',
        component: truncate,
    },
    {
        name: 'Link secondary',
        component: linkSecondary,
    },
    {
        name: 'List: Bulleted',
        component: listBulleted,
    },
    {
        name: 'List: Numbered',
        component: listNumbered,
    },
    {
        name: 'List: Bulleted nested',
        component: listBulletedNested,
    },
    {
        name: 'List: Bulleted nested numbered and bulleted',
        component: listBulletedNestedNumberedAndBulleted,
    },
    {
        name: 'List: Numbered nested bulleted',
        component: listNumberedNestedBulleted,
    },
    {
        name: 'List: Numbered nested numbered',
        component: listNumberedNestedNumbered,
    },
    {
        name: 'Label for inputs',
        component: LabelExample,
    },
    {
        name: 'Interaction classes',
        component: InteractionClasses,
    },
];

export {Preview};
