import React, {Component} from 'react';

import {
    CloseIcon,
    OverflowIcon,
    StarIcon,
    StepsIcon,
} from '../src';

import {Button} from '@cmds/button';

const sizeStyle = {marginBottom: '8px', textAlign: 'center'};
const colorStyle = {color: 'red'};
const iconContainerStyle = {display: 'flex', justifyContent: 'space-between', maxWidth: '300px'};

type RenderProps = {
    isActive: boolean;
    toggleActive: () => void;
};

type State = {
    isActive: boolean;
};

interface Props {
    children: (args: RenderProps) => JSX.Element;
}

class IconContainer extends React.PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState((state) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive,
        });
    }
}

const closeIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CloseIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CloseIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CloseIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CloseIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CloseIcon size="x-large" />
            </div>
        </div>
    </div>
);

const overflowIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <OverflowIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <OverflowIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <OverflowIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <OverflowIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <OverflowIcon size="x-large" />
            </div>
        </div>
    </div>
);

const starIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <StarIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <StarIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <StarIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <StarIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <StarIcon size="x-large" />
            </div>
        </div>
    </div>
);

const starIconFilled = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <StarIcon isActive={true} size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <StarIcon isActive={true} size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <StarIcon isActive={true} size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <StarIcon isActive={true} size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <StarIcon isActive={true} size="x-large" />
            </div>
        </div>
    </div>
);

const starIconInteractive = () => (
    <IconContainer>
        {({isActive, toggleActive}) => (
            <div style={iconContainerStyle}>
                <div>
                    <StarIcon isActive={isActive} size="medium" />
                    <div style={{marginTop: '2rem'}}>
                        <Button onClick={toggleActive}>{!isActive ? 'Activate' : 'Deactivate'}</Button>
                    </div>
                </div>
            </div>
        )}
    </IconContainer>
);

const stepsIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>28 - default (inactive)</div>
            <div>
                <StepsIcon step={1} />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>28 (active)</div>
            <div>
                <StepsIcon step={2} isActive={true} />
            </div>
        </div>
    </div>
);

const componentIconExamples = [
    {
        name: 'Close Icon',
        category: 'Component icons',
        component: closeIcon,
    },
    {
        name: 'Overflow Icon',
        category: 'Component icons',
        component: overflowIcon,
    },
    {
        name: 'Star Icon',
        category: 'Component icons',
        component: starIcon,
    },
    {
        name: 'Star Icon Filled',
        category: 'Component icons',
        component: starIconFilled,
    },
    {
        name: 'Star Icon Interactive',
        category: 'Component icons',
        component: starIconInteractive,
    },
    {
        name: 'Steps Icon',
        category: 'Component icons',
        component: stepsIcon,
    },
];

export {componentIconExamples};
