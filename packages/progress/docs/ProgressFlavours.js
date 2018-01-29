import React, {PureComponent} from 'react';
import {Progress} from '../../progress/src';

import styled from 'styled-components';

const ProgressInner = styled.div`
    margin: 50px auto;
    width: 50%;
`;

const ProgressButton = styled.div`
    display: flex;
    justify-content: center;
    padding: 30px 0;

    button {
        background-color: #eee;
        border: 1px solid #ddd;
        border-radius: 5px;
        margin: 0 20px;
        padding: 10px 20px;

        &:active {
            transform: translate(1px, 1px);
        }
    }
`;

class ProgressFlavours extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            percent: 50.1,
            curStep: 3,
            totalStep: 6,
        };
    }

    updateStep = progress => {
        if (progress) {
            if (this.state.curStep < this.state.totalStep) {
                this.setState(state => ({curStep: state.curStep + 1}));
            }
        } else if (this.state.curStep > 0) {
            this.setState(state => ({curStep: state.curStep - 1}));
        }
    };

    updateProgress = progress => {
        if (progress) {
            if (this.state.percent < 100) {
                this.setState(state => ({percent: state.percent + 16.7}));
            }
        } else if (this.state.percent > 0.5) {
            this.setState(state => ({percent: state.percent - 16.7}));
        }

        this.updateStep(progress);
    };

    render() {
        const text = `You have completed ${this.state.curStep} of ${this.state.totalStep} actions`;

        return (
            <div>
                <ProgressInner>
                    <Progress percent={this.state.percent}
                        text={text}
                    />
                    <ProgressButton>
                        <button onClick={() => this.updateProgress(false)}>-5</button>
                        <button onClick={() => this.updateProgress(true)}>+5</button>
                    </ProgressButton>
                </ProgressInner>
            </div>
        );
    }
}

export {ProgressFlavours};
