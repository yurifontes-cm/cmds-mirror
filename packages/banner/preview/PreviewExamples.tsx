import React, {PureComponent} from 'react';
import {Banner} from '../src/index';

type State = {
    isActive: boolean;
};

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isActive: boolean;
    onClose: () => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class BannerContainer extends PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    onClose = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            onClose: this.onClose,
        });
    }
}

const infoBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="info" heading="Your card has been saved" onClose={onClose}>
                        <p>Make sure you purchase a ticket for the lottery.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="info" heading="Your card has been saved" />

                <br />
                <br />
                <br />

                <Banner appearance="info">
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const successBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="success" heading="Your card has been saved" onClose={() => {}}>
                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="success" heading="Your card has been saved" />

                <br />
                <br />
                <br />

                <Banner appearance="success">
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const errorBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="error" heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="error" heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="error">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const cautionBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="caution" heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="caution" heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="caution">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const noIcon = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner hasIcon={false} heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="success" heading="With Icon" />

                <br />
                <br />
                <br />

                <Banner hasIcon={false} appearance="caution">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const simpleTypeCaution = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <Banner appearance="caution" type="simple">
                <p>Oh no, something has gone wrong.</p>
            </Banner>
        )}
    </BannerContainer>
);

const simpleTypeInfo = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <Banner appearance="info" type="simple">
                <p>Oh no, something has gone wrong.</p>
            </Banner>
        )}
    </BannerContainer>
);

export const examples = [
    {
        name: 'Default',
        component: () => <Banner>Good morning.</Banner>,
    },
    {
        name: 'Info',
        component: infoBanner,
    },
    {
        name: 'Success',
        component: successBanner,
    },
    {
        name: 'Error',
        component: errorBanner,
    },
    {
        name: 'Caution',
        component: cautionBanner,
    },
    {
        name: 'No Icon',
        component: noIcon,
    },
    {
        name: 'Info',
        category: 'Simple',
        component: simpleTypeInfo,
    },
    {
        name: 'Caution',
        category: 'Simple',
        component: simpleTypeCaution,
    },
];
