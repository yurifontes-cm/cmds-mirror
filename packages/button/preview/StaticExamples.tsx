import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ThumbnailIcon, ListIcon} from '@cmds/icon';

type State = {
    isLoading: boolean;
}

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isLoading: boolean;
    onClick: () => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class StateContainer extends React.PureComponent<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            isLoading: false,
        };
    }

    onClick = () => {
        this.setState(currentState => {
            const {isLoading} = currentState;

            return {
                isLoading: !isLoading,
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {isLoading} = this.state;

        return render({
            isLoading,
            onClick: this.onClick,
        });
    }
}

const buttonLinkBlank = () => (
    <Button id="secondarylinkbutton" appearance="secondary" href="http://campaignmonitor.com" target="_blank">
        Hello Button.
    </Button>
);

const iconOnly = () => (
    <Button id="noneaddicon" iconTitle="Add icon" isIconOnly={true}>
        <CloseCircleIcon size="32" />
    </Button>
);

const linkDestructive = () => <Button id="link-destructive" appearance="link-destructive">Delete</Button>;

const refTest = () => {
    const focusRef = useRef(null);

    return (
        <div>
            <Button ref={focusRef} id="focus">
                Test button
            </Button>
            <button
                type="button" onClick={() => {
                console.log('focusref: ', focusRef);
                focusRef.current.focus();
            }}>Focus test button</button>
        </div>
    );
};

export const staticExamples = [
    {
        name: 'Button Link _blank',
        category: 'Button link',
        component: buttonLinkBlank,
    },
    {
        name: 'Button Icon only',
        category: 'Icon variants',
        component: iconOnly,
    },
    {
        name: 'Link destructive',
        category: 'Button link',
        component: linkDestructive,
    },
    {
        name: 'Ref focus test',
        category: 'Refs',
        component: refTest,
    },
];
