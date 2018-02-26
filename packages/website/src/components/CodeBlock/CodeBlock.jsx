import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/themes/prism-tomorrow.css';
import './CodeBlock.scss';

const MAX_CODEBLOCK_HEIGHT = 250;

class CodeBlock extends PureComponent {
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
        const {children, title} = this.props;
        const {isAccordionToggled, height} = this.state;
        const contentStyle = {
            maxHeight: !isAccordionToggled ? MAX_CODEBLOCK_HEIGHT : 'none',
            overflowY: !isAccordionToggled ? 'scroll' : 'none',
        };

        return (
            <div className="cmds-spacing--auto">
                {title && (
                    <h2 className="cmds-heading-title">{title}</h2>
                )}
                <div
                    className="c-codeblock"
                    ref={elem => (this.divElement = elem)}
                    style={contentStyle}
                >
                    <pre>
                        <code
                            dangerouslySetInnerHTML={{
                                __html: Prism.highlight(children, Prism.languages.jsx),
                            }}
                        />
                    </pre>
                </div>
                {height >= MAX_CODEBLOCK_HEIGHT && (
                    <span className="c-accordion-link"
                        onClick={this.toggleAccordion}
                    >
                        {isAccordionToggled ? '- collapse code' : '+ expand code'}
                    </span>
                )}
            </div>
        );
    }
}

CodeBlock.propTypes = {
    /**
     * Child elements.
     */
    children: PropTypes.string.isRequired,
};

export {CodeBlock};
