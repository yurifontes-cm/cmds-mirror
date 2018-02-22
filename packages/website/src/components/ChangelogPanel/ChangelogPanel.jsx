import React, {PureComponent} from 'react';
import ReactMarkdown from 'react-markdown';
import './ChangelogPanel.scss';

const MAX_CHANGELOG_HEIGHT = 150;

class ChangelogPanel extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            height: 0,
            isAccordionToggled: false,
        };
    }

    /* eslint-disable react/no-did-mount-set-state */
    componentDidMount() {
        const height = this.divElement.clientHeight;

        this.setState({height});
    }

    toggleAccordion = () => {
        this.setState({isAccordionToggled: !this.state.isAccordionToggled});
    };

    render() {
        const {source} = this.props;
        const {isAccordionToggled, height} = this.state;
        const contentStyle = {
            maxHeight: !isAccordionToggled ? MAX_CHANGELOG_HEIGHT : 'none',
            overflowY: !isAccordionToggled ? 'scroll' : 'none',
        };

        return (
            <div className="c-changelog"
                ref={elem => (this.divElement = elem)}
            >
                <div className="c-changelog__content"
                    style={contentStyle}
                >
                    <ReactMarkdown source={source} />
                </div>
                {height >= MAX_CHANGELOG_HEIGHT && (
                    <span className="c-accordion-link"
                        onClick={this.toggleAccordion}
                    >
                        {isAccordionToggled ? '- collapse changelog' : '+ expand changelog'}
                    </span>
                )}
            </div>
        );
    }
}

export {ChangelogPanel};
