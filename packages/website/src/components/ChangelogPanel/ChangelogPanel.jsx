import React, {PureComponent} from 'react';
import ReactMarkdown from 'react-markdown';
import './ChangelogPanel.scss';

class ChangelogPanel extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            isAccordionToggled: false,
        };
    }

    toggleAccordion = () => {
        this.setState({isAccordionToggled: !this.state.isAccordionToggled});
    };

    render() {
        const {source} = this.props;
        const {isAccordionToggled} = this.state;
        const contentStyle = {
            maxHeight: !isAccordionToggled ? 100 : 'none',
            overflowY: !isAccordionToggled ? 'scroll' : 'none',
        };

        return (
            <div>
                <div style={contentStyle}>
                    <ReactMarkdown source={source} />
                </div>
                <span className="c-accordion-link"
                    onClick={this.toggleAccordion}
                >
                    {isAccordionToggled ? '-' : '+'}
                </span>
            </div>
        );
    }
}

export {ChangelogPanel};
