import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    InfoIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    TickIcon
} from '../src/index.js';

import { Button } from '../../button/src/Button';

const sizeStyle = { fontFamily: 'Helvetica Neue, Arial, Helvetica, sans-serif', marginBottom: '0.5rem', textAlign: 'center' };
const colorStyle = { color: 'red' };
const iconContainerStyle = { display: 'flex', justifyContent: 'space-between', maxWidth: '300px' };

storiesOf('AddIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <AddIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <AddIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <AddIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <AddIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <AddIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('ArrowDownIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <ArrowDownIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <ArrowDownIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <ArrowDownIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <ArrowDownIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <ArrowDownIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('ArrowRightIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <ArrowRightIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <ArrowRightIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <ArrowRightIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <ArrowRightIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <ArrowRightIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('CaretIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CaretIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CaretIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CaretIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CaretIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CaretIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('CautionIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CautionIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CautionIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CautionIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CautionIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CautionIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('CheckIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>16</div>
            <div style={colorStyle}>
                <CheckIcon size="16" />
            </div>
        </div>
    </div>
));

storiesOf('CloseIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CloseIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CloseIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CloseIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CloseIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CloseIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('CloseCircleIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CloseCircleIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CloseCircleIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CloseCircleIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CloseCircleIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CloseCircleIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('DownloadIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <DownloadIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <DownloadIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <DownloadIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <DownloadIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <DownloadIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('InfoIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <InfoIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <InfoIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <InfoIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <InfoIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <InfoIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('RemoveIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <RemoveIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <RemoveIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <RemoveIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <RemoveIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <RemoveIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('ResetIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <ResetIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <ResetIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <ResetIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <ResetIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <ResetIcon size="64" />
            </div>
        </div>
    </div>
));

storiesOf('SearchIcon', module).add('All sizes', () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <SearchIcon size="8" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <SearchIcon size="16" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <SearchIcon size="24" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <SearchIcon size="32" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <SearchIcon size="64" />
            </div>
        </div>
    </div>
));

class TickContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false
        };
    }

    toggleActive = () => {
        this.setState(state => ({ isActive: !state.isActive }));
    };

    render() {
        const { children: render } = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive
        });
    }
}

storiesOf('TickIcon', module).add('Default', () => (<TickIcon isActive={true}
size="32" />));

storiesOf('TickIcon', module).add('Interactive', () => (
    <TickContainer>
        {({ isActive, toggleActive }) => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div style={{ color: '#70a438' }}>
                        <TickIcon isActive={isActive}
size="32" />
                        <div>
                            <Button onClick={toggleActive}>Activate</Button>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </TickContainer>
));
