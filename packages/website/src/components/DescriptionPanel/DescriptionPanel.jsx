import React, {PureComponent} from 'react';
import ReactMarkdown from 'react-markdown';
import classNames from 'classnames';

const MAX_DESC_HEIGHT = 150;

class DescriptionPanel extends PureComponent {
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
            maxHeight: !isAccordionToggled ? MAX_DESC_HEIGHT : 'none',
            overflowY: !isAccordionToggled ? 'scroll' : 'none',
        };

        return (
            <div
                className={classNames({
                    'doc-longdesc': true,
                    'doc-longdesc--closed': !isAccordionToggled && height >= MAX_DESC_HEIGHT,
                })}
                ref={elem => (this.divElement = elem)}
            >
                <div className="doc-longdesc__content"
                    style={contentStyle}
                >
                    <ReactMarkdown source={source} />
                </div>
                {height >= MAX_DESC_HEIGHT && (
                    <span className="c-accordion-link"
                        onClick={this.toggleAccordion}
                    >
                        {isAccordionToggled ? '- collapse description' : '+ expand description'}
                    </span>
                )}
            </div>
        );
    }
}

export {DescriptionPanel};
